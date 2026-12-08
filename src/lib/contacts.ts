import {
  hasNativeBulkContactsSync,
  hasNativePhoneContactsPlugin,
  isNativeCapacitor,
  pickNativePhoneContacts,
  syncAllNativePhoneContacts,
  syncAllNativePhoneContactsIfGranted,
} from '@/src/lib/capacitor';
import {
  detectCarrier,
  estimateCallCostEtb,
  isHiddenCallerNumber,
  normaliseEthPhone,
  type TariffConfig,
} from '@/src/lib/ethiopia';
import { toEthiopianDate, toGregorianJsDate } from '@/src/lib/ethiopianCalendar';
import { isPhoneLikeName } from '@/src/lib/format';
import { contactStats } from '@/src/lib/stats';
import type {
  CalendarKind,
  CallRecord,
  ContactBirthday,
  ContactEvent,
  ContactProfile,
  ScheduledCall,
} from '@/src/types/call';

export const DEFAULT_RELATIONSHIP_TAGS = ['Family', 'Friends', 'Coworkers'] as const;

/**
 * Formats a contact/call tag into a compact label for dense call log rows
 * (e.g. "Graphics Designer" -> "Graphics") while keeping short tags intact.
 */
export function formatShortTag(tag: string): string {
  const clean = tag.trim();
  if (!clean) return '';
  if (clean.length <= 12) return clean;
  const firstWord = clean.split(/\s+/)[0] ?? clean;
  if (firstWord.length >= 3 && firstWord.length <= 12) {
    return firstWord;
  }
  return `${clean.slice(0, 11).trimEnd()}…`;
}

export function mergeTagOptions(...sources: Array<Iterable<string | null | undefined>>): string[] {
  const seen = new Map<string, string>();
  for (const src of sources) {
    for (const raw of src) {
      const clean = typeof raw === 'string' ? raw.trim() : '';
      if (!clean) continue;
      const key = clean.toLowerCase();
      if (!seen.has(key)) {
        seen.set(key, clean);
      }
    }
  }
  return [...seen.values()];
}

const MS_PER_DAY = 86_400_000;

export function getContactKey(number: string): string {
  const norm = normaliseEthPhone(number);
  return norm || number.trim();
}

/**
 * Finds other saved contact profiles that share the exact same real (non-phone)
 * contact name (e.g. a friend "Amane" who has two phone numbers saved).
 */
export function findSiblingContactProfiles(
  contacts: Record<string, ContactProfile>,
  currentKey: string,
  contactName: string | null | undefined,
): ContactProfile[] {
  const cleanName = contactName?.trim() ?? '';
  if (!cleanName || isPhoneLikeName(cleanName)) return [];
  const lower = cleanName.toLowerCase();
  return Object.values(contacts).filter((profile) => {
    if (profile.key === currentKey) return false;
    const pName = profile.name?.trim() ?? '';
    return pName.toLowerCase() === lower && !isPhoneLikeName(pName, profile.number);
  });
}

/**
 * Returns a map from normalized lowercase contact name -> count of saved phone numbers
 * for names that appear more than once in the contacts directory.
 */
export function countLinkedNumbersByName(
  profiles: ContactProfile[],
): Map<string, number> {
  const counts = new Map<string, number>();
  profiles.forEach((p) => {
    const clean = p.name?.trim();
    if (!clean || isPhoneLikeName(clean, p.number)) return;
    const key = clean.toLowerCase();
    counts.set(key, (counts.get(key) ?? 0) + 1);
  });
  return counts;
}

export type LinkedContactPhone = {
  key: string;
  number: string;
  profile?: ContactProfile;
  carrier: string;
};

export type LinkedPhoneStatsSummary = LinkedContactPhone & {
  totalCalls: number;
  incoming: number;
  outgoing: number;
  missed: number;
  totalDuration: number;
  avgDuration: number;
  spendEtb: number;
  lastTimestamp: number;
  sims: string[];
};

export function resolveLinkedContactPhones(
  primaryNumber: string,
  contacts: Record<string, ContactProfile>,
  calls: readonly CallRecord[] = [],
  resolvedNameHint?: string | null,
): LinkedContactPhone[] {
  const primaryKey = getContactKey(primaryNumber);
  if (!primaryKey) return [];

  const primaryProfile = contacts[primaryKey];
  const callNameForPrimary =
    calls.find(
      (c) =>
        getContactKey(c.number) === primaryKey &&
        c.name?.trim() &&
        !isPhoneLikeName(c.name, c.number),
    )?.name?.trim() ?? '';

  const candidateName =
    (primaryProfile?.name?.trim() && !isPhoneLikeName(primaryProfile.name, primaryProfile.number)
      ? primaryProfile.name.trim()
      : '') ||
    (resolvedNameHint?.trim() && !isPhoneLikeName(resolvedNameHint, primaryNumber)
      ? resolvedNameHint.trim()
      : '') ||
    callNameForPrimary;

  const entries: LinkedContactPhone[] = [];
  const seenKeys = new Set<string>();

  const pushEntry = (key: string, number: string, profile?: ContactProfile) => {
    if (!key || seenKeys.has(key)) return;
    seenKeys.add(key);
    const displayNum = profile?.number?.trim() || number.trim() || key;
    entries.push({
      key,
      number: displayNum,
      profile,
      carrier: detectCarrier(displayNum),
    });
  };

  pushEntry(primaryKey, primaryProfile?.number || primaryNumber, primaryProfile);

  if (candidateName && !isPhoneLikeName(candidateName, primaryNumber)) {
    const lowerName = candidateName.toLowerCase();
    Object.values(contacts).forEach((profile) => {
      const key = profile.key || getContactKey(profile.number);
      const pName = profile.name?.trim() ?? '';
      if (pName.toLowerCase() === lowerName && !isPhoneLikeName(pName, profile.number)) {
        pushEntry(key, profile.number, profile);
      }
    });

    // Also link any additional call-log numbers whose saved name or caller name matches exactly.
    calls.forEach((call) => {
      if (isHiddenCallerNumber(call.number)) return;
      const cKey = getContactKey(call.number);
      if (!cKey || seenKeys.has(cKey)) return;
      const saved = contacts[cKey];
      const cName = saved?.name?.trim() || call.name?.trim() || '';
      if (cName.toLowerCase() === lowerName && !isPhoneLikeName(cName, call.number)) {
        pushEntry(cKey, saved?.number || call.number, saved);
      }
    });
  }

  // If any linked profile is explicitly marked primary, sort it first while preserving relative order.
  const explicitPrimaryIdx = entries.findIndex((entry) => entry.profile?.isPrimary === true);
  if (explicitPrimaryIdx > 0) {
    const [primaryEntry] = entries.splice(explicitPrimaryIdx, 1);
    entries.unshift(primaryEntry);
  }

  return entries;
}

export function summarizeLinkedPhoneCalls(
  linkedPhones: readonly LinkedContactPhone[],
  calls: readonly CallRecord[],
  tariffs: TariffConfig,
): LinkedPhoneStatsSummary[] {
  const buckets = new Map<
    string,
    {
      totalCalls: number;
      incoming: number;
      outgoing: number;
      missed: number;
      totalDuration: number;
      answered: number;
      spendEtb: number;
      lastTimestamp: number;
      sims: Set<string>;
      latestRawNumber: string;
    }
  >();

  linkedPhones.forEach((phone) => {
    buckets.set(phone.key, {
      totalCalls: 0,
      incoming: 0,
      outgoing: 0,
      missed: 0,
      totalDuration: 0,
      answered: 0,
      spendEtb: 0,
      lastTimestamp: 0,
      sims: new Set<string>(),
      latestRawNumber: phone.number,
    });
  });

  calls.forEach((call) => {
    const key = getContactKey(call.number);
    const bucket = buckets.get(key);
    if (!bucket) return;
    bucket.totalCalls += 1;
    bucket.totalDuration += call.duration;
    if (call.direction === 'incoming') {
      bucket.incoming += 1;
      if (call.duration > 0) bucket.answered += 1;
    } else if (call.direction === 'outgoing') {
      bucket.outgoing += 1;
      if (call.duration > 0) bucket.answered += 1;
    } else if (call.direction === 'missed') {
      bucket.missed += 1;
    }
    bucket.spendEtb += estimateCallCostEtb(call, tariffs);
    if (call.sim) bucket.sims.add(call.sim);
    if (call.timestamp >= bucket.lastTimestamp) {
      bucket.lastTimestamp = call.timestamp;
      if (call.number.trim()) bucket.latestRawNumber = call.number.trim();
    }
  });

  return linkedPhones.map((phone) => {
    const bucket = buckets.get(phone.key)!;
    const displayNum = phone.profile?.number || bucket.latestRawNumber || phone.number;
    return {
      ...phone,
      number: displayNum,
      carrier: detectCarrier(displayNum),
      totalCalls: bucket.totalCalls,
      incoming: bucket.incoming,
      outgoing: bucket.outgoing,
      missed: bucket.missed,
      totalDuration: bucket.totalDuration,
      avgDuration: bucket.answered > 0 ? Math.round(bucket.totalDuration / bucket.answered) : 0,
      spendEtb: Number(bucket.spendEtb.toFixed(2)),
      lastTimestamp: bucket.lastTimestamp,
      sims: [...bucket.sims],
    };
  });
}

export type GroupedSavedContact = {
  id: string;
  primary: ContactProfile;
  profiles: ContactProfile[];
  totalCalls: number;
  totalDuration: number;
  latestUpdatedAt: number;
};

/**
 * Merges saved contacts that share the same real (non-phone) contact name (e.g. "Abel" with 3 phones)
 * into one unified directory item while keeping distinct phone-only entries separate.
 */
export function groupSavedContactsByPerson(
  profiles: readonly ContactProfile[],
  calls: readonly CallRecord[],
): GroupedSavedContact[] {
  const callSummaryByKey = new Map<string, { count: number; duration: number }>();
  calls.forEach((c) => {
    const k = getContactKey(c.number);
    const existing = callSummaryByKey.get(k);
    if (!existing) {
      callSummaryByKey.set(k, { count: 1, duration: c.duration });
    } else {
      existing.count += 1;
      existing.duration += c.duration;
    }
  });

  const groups: GroupedSavedContact[] = [];
  const byPersonName = new Map<string, GroupedSavedContact>();

  profiles.forEach((profile) => {
    const cleanName = profile.name?.trim() ?? '';
    const hasRealName = Boolean(cleanName) && !isPhoneLikeName(cleanName, profile.number);
    const personKey = hasRealName ? `name:${cleanName.toLowerCase()}` : '';
    const stat = callSummaryByKey.get(profile.key);
    const count = stat?.count ?? 0;
    const duration = stat?.duration ?? 0;

    if (personKey && byPersonName.has(personKey)) {
      const existing = byPersonName.get(personKey)!;
      existing.profiles.push(profile);
      existing.totalCalls += count;
      existing.totalDuration += duration;
      if ((profile.updatedAt || 0) > existing.latestUpdatedAt) {
        existing.latestUpdatedAt = profile.updatedAt || 0;
      }
      // Prefer explicit primary flag first, then birthday/events/tag richness
      const currentScore =
        (existing.primary.isPrimary ? 100 : 0) +
        (existing.primary.birthday ? 4 : 0) +
        (existing.primary.events.length > 0 ? 2 : 0) +
        (existing.primary.tag ? 1 : 0);
      const nextScore =
        (profile.isPrimary ? 100 : 0) +
        (profile.birthday ? 4 : 0) +
        (profile.events.length > 0 ? 2 : 0) +
        (profile.tag ? 1 : 0);
      if (nextScore > currentScore) {
        existing.primary = profile;
      }
      return;
    }

    const entry: GroupedSavedContact = {
      id: personKey || `key:${profile.key}`,
      primary: profile,
      profiles: [profile],
      totalCalls: count,
      totalDuration: duration,
      latestUpdatedAt: profile.updatedAt || 0,
    };
    groups.push(entry);
    if (personKey) {
      byPersonName.set(personKey, entry);
    }
  });

  // Always place the primary phone first in each person's profiles list.
  groups.forEach((group) => {
    if (group.profiles.length > 1) {
      const pIdx = group.profiles.findIndex((p) => p.key === group.primary.key);
      if (pIdx > 0) {
        const [primaryProfile] = group.profiles.splice(pIdx, 1);
        group.profiles.unshift(primaryProfile);
      }
    }
  });

  return groups;
}

function startOfDayMs(d: Date): number {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

export function daysUntilAnnualDate(
  month: number,
  day: number,
  calendar: CalendarKind,
  now: Date = new Date(),
): number {
  const todayStart = startOfDayMs(now);

  if (calendar === 'ethiopian') {
    const currentEc = toEthiopianDate(now);
    for (const yearOffset of [0, 1]) {
      const targetYear = currentEc.year + yearOffset;
      const safeDay = month === 13 ? Math.min(day, targetYear % 4 === 3 ? 6 : 5) : Math.min(day, 30);
      try {
        const gcDate = toGregorianJsDate(targetYear, month, safeDay);
        const diff = Math.round((startOfDayMs(gcDate) - todayStart) / MS_PER_DAY);
        if (diff >= 0) return diff;
      } catch {
        // try next year
      }
    }
    return 365;
  }

  const currentYear = now.getFullYear();
  for (const yearOffset of [0, 1]) {
    const targetYear = currentYear + yearOffset;
    const maxDaysInMonth = new Date(targetYear, month, 0).getDate();
    const safeDay = Math.min(day, maxDaysInMonth);
    const candidate = new Date(targetYear, month - 1, safeDay);
    const diff = Math.round((startOfDayMs(candidate) - todayStart) / MS_PER_DAY);
    if (diff >= 0) return diff;
  }
  return 365;
}

export type UpcomingContactEvent = {
  id: string;
  contactKey: string;
  number: string;
  name: string;
  tag: string;
  title: string;
  kind: 'birthday' | 'event';
  month: number;
  day: number;
  calendar: CalendarKind;
  daysUntil: number;
  isToday: boolean;
};

export function getUpcomingContactEvents(
  profiles: Record<string, ContactProfile>,
  calls: CallRecord[],
  withinDays = 45,
  now: Date = new Date(),
): UpcomingContactEvent[] {
  const profilesWithDates = Object.values(profiles).filter(
    (p) => Boolean(p.birthday) || p.events.length > 0,
  );
  if (profilesWithDates.length === 0) return [];

  const statsByKey = new Map<string, { number: string; name: string }>();
  calls.forEach((c) => {
    const key = getContactKey(c.number);
    const existing = statsByKey.get(key);
    if (!existing) {
      statsByKey.set(key, { number: c.number, name: c.name?.trim() || c.number });
    } else if (existing.name === existing.number && c.name?.trim()) {
      existing.name = c.name.trim();
    }
  });

  const upcoming: UpcomingContactEvent[] = [];

  profilesWithDates.forEach((profile) => {
    const fallback = statsByKey.get(profile.key);
    const name = profile.name.trim() || fallback?.name || profile.number;
    const number = profile.number || fallback?.number || profile.key;
    const tag = profile.tag || '';

    if (profile.birthday) {
      const daysUntil = daysUntilAnnualDate(
        profile.birthday.month,
        profile.birthday.day,
        profile.birthday.calendar,
        now,
      );
      if (daysUntil <= withinDays) {
        upcoming.push({
          id: `${profile.key}-birthday`,
          contactKey: profile.key,
          number,
          name,
          tag,
          title: 'Birthday',
          kind: 'birthday',
          month: profile.birthday.month,
          day: profile.birthday.day,
          calendar: profile.birthday.calendar,
          daysUntil,
          isToday: daysUntil === 0,
        });
      }
    }

    profile.events.forEach((evt) => {
      const daysUntil = daysUntilAnnualDate(evt.month, evt.day, evt.calendar, now);
      if (daysUntil <= withinDays) {
        upcoming.push({
          id: `${profile.key}-${evt.id}`,
          contactKey: profile.key,
          number,
          name,
          tag,
          title: evt.title,
          kind: 'event',
          month: evt.month,
          day: evt.day,
          calendar: evt.calendar,
          daysUntil,
          isToday: daysUntil === 0,
        });
      }
    });
  });

  return upcoming.sort((a, b) => a.daysUntil - b.daysUntil || a.name.localeCompare(b.name));
}

export type HighlightedCaller = {
  key: string;
  number: string;
  name: string;
  tag: string;
  count: number;
  duration: number;
  avgDuration: number;
  lastTimestamp: number;
  reason: 'frequent' | 'long-time' | 'both';
};

export function getFrequentAndLongCallers(
  calls: CallRecord[],
  profiles: Record<string, ContactProfile>,
): HighlightedCaller[] {
  const byKey = new Map<
    string,
    {
      key: string;
      number: string;
      name: string;
      count: number;
      duration: number;
      answered: number;
      lastTimestamp: number;
    }
  >();

  contactStats(calls, profiles).forEach((stat) => {
    const key =
      stat.numbers && stat.numbers.length > 1
        ? `person:${stat.name.trim().toLowerCase()}`
        : getContactKey(stat.number);
    const existing = byKey.get(key);
    const answered = stat.calls.filter((c) => c.duration > 0).length;
    if (!existing) {
      byKey.set(key, {
        key,
        number: stat.number,
        name: stat.name,
        count: stat.count,
        duration: stat.duration,
        answered,
        lastTimestamp: stat.lastTimestamp,
      });
    } else {
      existing.count += stat.count;
      existing.duration += stat.duration;
      existing.answered += answered;
      if (stat.lastTimestamp > existing.lastTimestamp) existing.lastTimestamp = stat.lastTimestamp;
      if (existing.name === existing.number && stat.name !== stat.number) {
        existing.name = stat.name;
      }
    }
  });

  const merged = [...byKey.values()].map((item) => {
    const profile = profiles[item.key];
    const tagFromCalls = calls.find(
      (c) => getContactKey(c.number) === item.key && c.tag?.trim(),
    )?.tag;
    return {
      key: item.key,
      number: profile?.number || item.number,
      name: profile?.name?.trim() || item.name,
      tag: profile?.tag || tagFromCalls || '',
      count: item.count,
      duration: item.duration,
      avgDuration: item.answered > 0 ? Math.round(item.duration / item.answered) : 0,
      lastTimestamp: item.lastTimestamp,
    };
  });

  return merged
    .filter((item) => item.count >= 2 || item.duration >= 300)
    .map((item) => {
      const isFrequent = item.count >= 3;
      const isLong = item.duration >= 450 || item.avgDuration >= 240;
      const reason: HighlightedCaller['reason'] =
        isFrequent && isLong ? 'both' : isFrequent ? 'frequent' : 'long-time';
      return { ...item, reason };
    })
    .sort((a, b) => b.count * 120 + b.duration - (a.count * 120 + a.duration));
}

function parseDateTuple(raw: string): ContactBirthday | null {
  const clean = raw.trim();
  if (!clean) return null;
  // Handle --MM-DD or --MMDD (vCard yearless birthday)
  const yearless = clean.match(/^--(\d{2})-?(\d{2})$/);
  if (yearless) {
    const month = Number(yearless[1]);
    const day = Number(yearless[2]);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return { month, day, calendar: 'gregorian' };
    }
  }
  // Handle YYYY-MM-DD or YYYYMMDD
  const fullCompact = clean.match(/^(\d{4})-?(\d{2})-?(\d{2})/);
  if (fullCompact) {
    const year = Number(fullCompact[1]);
    const month = Number(fullCompact[2]);
    const day = Number(fullCompact[3]);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return { year, month, day, calendar: 'gregorian' };
    }
  }
  const parsed = new Date(clean);
  if (!Number.isNaN(parsed.getTime())) {
    return {
      year: parsed.getFullYear(),
      month: parsed.getMonth() + 1,
      day: parsed.getDate(),
      calendar: 'gregorian',
    };
  }
  return null;
}

function normaliseRelationshipTag(raw: string): string {
  const lower = raw.toLowerCase();
  if (lower.includes('family')) return 'Family';
  if (lower.includes('friend')) return 'Friends';
  if (lower.includes('coworker') || lower.includes('work') || lower.includes('colleague')) {
    return 'Coworkers';
  }
  return raw.split(/[,;]/)[0]?.trim() || '';
}

export async function readUploadedTextFile(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);

  let text: string;
  if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xfe) {
    text = new TextDecoder('utf-16le').decode(bytes.subarray(2));
  } else if (bytes.length >= 2 && bytes[0] === 0xfe && bytes[1] === 0xff) {
    text = new TextDecoder('utf-16be').decode(bytes.subarray(2));
  } else if (bytes.length >= 3 && bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
    text = new TextDecoder('utf-8').decode(bytes.subarray(3));
  } else if (bytes.length >= 4 && bytes.length % 2 === 0) {
    const sampleLen = Math.min(bytes.length, 128);
    let evenZeros = 0;
    let oddZeros = 0;
    for (let i = 0; i < sampleLen; i += 2) {
      if (bytes[i] === 0) evenZeros += 1;
      if (bytes[i + 1] === 0) oddZeros += 1;
    }
    const pairs = sampleLen / 2;
    if (oddZeros >= pairs * 0.4 && evenZeros === 0) {
      text = new TextDecoder('utf-16le').decode(bytes);
    } else if (evenZeros >= pairs * 0.4 && oddZeros === 0) {
      text = new TextDecoder('utf-16be').decode(bytes);
    } else {
      text = decodeUtf8OrFallback(bytes);
    }
  } else {
    text = decodeUtf8OrFallback(bytes);
  }

  return text.replace(/^\uFEFF/, '');
}

function decodeUtf8OrFallback(bytes: Uint8Array): string {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    try {
      return new TextDecoder('windows-1252').decode(bytes);
    } catch {
      return new TextDecoder('utf-8').decode(bytes);
    }
  }
}

const qpUtf8Encoder = new TextEncoder();

function findUnquotedColon(line: string): number {
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === ':' && !inQuotes) {
      return i;
    }
  }
  return -1;
}

function isQuotedPrintableLine(line: string): boolean {
  const colonIdx = findUnquotedColon(line);
  if (colonIdx === -1) return false;
  const header = line.slice(0, colonIdx).toUpperCase();
  return /(?:^|;)[ \t]*(?:ENCODING=[ \t]*)?QUOTED-PRINTABLE[ \t]*(?:;|$)/.test(header);
}

function unfoldVCardLines(vcfText: string): string[] {
  const rawLines = vcfText.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  const logicalLines: string[] = [];
  let current = '';

  for (const rawLine of rawLines) {
    if (current) {
      if (isQuotedPrintableLine(current) && /=[ \t]*$/.test(current)) {
        // vCard 2.1 Quoted-Printable soft line break ("=\n")
        current = current.replace(/=[ \t]*$/, '') + rawLine;
        continue;
      }
      if (rawLine.startsWith(' ') || rawLine.startsWith('\t')) {
        // RFC 2426 / 6350 continuation line folding
        current += rawLine.slice(1);
        continue;
      }
      logicalLines.push(current);
    }
    current = rawLine;
  }

  if (current) {
    logicalLines.push(current);
  }

  return logicalLines;
}

function safeTextDecode(bytes: Uint8Array, charset: string): string {
  const normalized = charset.trim().toLowerCase() || 'utf-8';
  try {
    return new TextDecoder(normalized, { fatal: false }).decode(bytes);
  } catch {
    return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
  }
}

function decodeQuotedPrintable(raw: string, charset: string): string {
  const isUtf8 = !charset || charset.toLowerCase().replace(/[^a-z0-9]/g, '') === 'utf8';
  const bytes: number[] = [];

  for (let i = 0; i < raw.length; ) {
    if (raw[i] === '=' && /^[0-9A-Fa-f]{2}/.test(raw.slice(i + 1, i + 3))) {
      bytes.push(Number.parseInt(raw.slice(i + 1, i + 3), 16));
      i += 3;
    } else {
      const codePoint = raw.codePointAt(i) ?? raw.charCodeAt(i);
      const ch = String.fromCodePoint(codePoint);
      if (isUtf8) {
        const encoded = qpUtf8Encoder.encode(ch);
        for (const b of encoded) bytes.push(b);
      } else {
        bytes.push(codePoint & 0xff);
      }
      i += ch.length;
    }
  }

  return safeTextDecode(new Uint8Array(bytes), charset || 'utf-8');
}

export function decodeIfQuotedPrintableText(value: string): string {
  if (!value || !value.includes('=')) return value;
  const hasConsecutiveHex = /(?:=[0-9A-Fa-f]{2}){2,}/.test(value);
  const allHex = value.match(/=[0-9A-Fa-f]{2}/g);
  if (!hasConsecutiveHex && (!allHex || allHex.length < 3)) {
    return value;
  }

  const cleaned = value.replace(/=[ \t]*$/, '');
  const decoded = decodeQuotedPrintable(cleaned, 'utf-8');
  if (decoded && !decoded.includes('\uFFFD')) {
    return decoded;
  }

  // Handle strings that were previously truncated mid-UTF8-sequence on import
  const trimmedIncomplete = cleaned
    .replace(/(?:=[89ABab][0-9A-Fa-f])+$/, '')
    .replace(/=[C-Fc-f][0-9A-Fa-f]$/, '');
  if (trimmedIncomplete && trimmedIncomplete !== cleaned) {
    const recovered = decodeQuotedPrintable(trimmedIncomplete, 'utf-8');
    if (recovered && !recovered.includes('\uFFFD')) {
      return recovered.trim();
    }
  }

  const stripped = decoded.replace(/\uFFFD+/g, '').trim();
  return stripped || value;
}

function decodeBase64Text(raw: string, charset: string): string {
  try {
    const cleaned = raw.replace(/\s+/g, '');
    const binary = atob(cleaned);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return safeTextDecode(bytes, charset || 'utf-8');
  } catch {
    return raw;
  }
}

function unescapeVCardValue(val: string, preserveNewlines = false): string {
  let out = '';
  for (let i = 0; i < val.length; i += 1) {
    if (val[i] === '\\' && i + 1 < val.length) {
      const next = val[i + 1];
      if (next === 'n' || next === 'N') {
        out += preserveNewlines ? '\n' : ' ';
        i += 1;
        continue;
      }
      if (next === ',' || next === ';' || next === ':' || next === '\\') {
        out += next;
        i += 1;
        continue;
      }
    }
    out += val[i];
  }
  return out;
}

function splitUnescapedSemicolons(val: string): string[] {
  const parts: string[] = [];
  let current = '';
  for (let i = 0; i < val.length; i += 1) {
    if (val[i] === '\\' && i + 1 < val.length) {
      current += val[i] + val[i + 1];
      i += 1;
      continue;
    }
    if (val[i] === ';') {
      parts.push(current);
      current = '';
    } else {
      current += val[i];
    }
  }
  parts.push(current);
  return parts;
}

export function parseVCardContacts(vcfText: string): ContactProfile[] {
  const lines = unfoldVCardLines(vcfText);
  const cards: string[][] = [];
  let currentCard: string[] | null = null;

  for (const line of lines) {
    const upper = line.trim().toUpperCase();
    if (upper === 'BEGIN:VCARD') {
      currentCard = [];
      continue;
    }
    if (upper === 'END:VCARD') {
      if (currentCard) cards.push(currentCard);
      currentCard = null;
      continue;
    }
    if (currentCard) {
      currentCard.push(line);
    }
  }
  if (currentCard && currentCard.length > 0) {
    cards.push(currentCard);
  }

  const profiles: ContactProfile[] = [];

  cards.forEach((cardLines) => {
    let fnName = '';
    let structuredName = '';
    const phones: string[] = [];
    let birthday: ContactBirthday | null = null;
    const events: ContactEvent[] = [];
    let tag = '';
    let notes = '';

    cardLines.forEach((line) => {
      const colonIdx = findUnquotedColon(line);
      if (colonIdx === -1) return;

      const rawHeader = line.slice(0, colonIdx);
      const rawValue = line.slice(colonIdx + 1);
      if (!rawValue.trim()) return;

      const headerParts = rawHeader.split(';');
      const propName = headerParts[0].replace(/^[^.]+\./, '').trim().toUpperCase();

      let encoding: '' | 'QP' | 'BASE64' = '';
      let charset = 'utf-8';

      for (const param of headerParts.slice(1)) {
        const cleanParam = param.trim();
        const eqIdx = cleanParam.indexOf('=');
        if (eqIdx === -1) {
          const bare = cleanParam.toUpperCase();
          if (bare === 'QUOTED-PRINTABLE') encoding = 'QP';
          else if (bare === 'B' || bare === 'BASE64') encoding = 'BASE64';
        } else {
          const pKey = cleanParam.slice(0, eqIdx).trim().toUpperCase();
          const pVal = cleanParam.slice(eqIdx + 1).trim().replace(/^"(.*)"$/, '$1');
          if (pKey === 'ENCODING') {
            const upVal = pVal.toUpperCase();
            if (upVal === 'QUOTED-PRINTABLE') encoding = 'QP';
            else if (upVal === 'B' || upVal === 'BASE64') encoding = 'BASE64';
          } else if (pKey === 'CHARSET') {
            charset = pVal;
          }
        }
      }

      const decodeSegment = (seg: string): string => {
        if (encoding === 'QP') return decodeQuotedPrintable(seg, charset);
        if (encoding === 'BASE64') return decodeBase64Text(seg, charset);
        return decodeIfQuotedPrintableText(seg);
      };

      if (propName === 'FN') {
        const decoded = unescapeVCardValue(decodeSegment(rawValue)).trim();
        if (decoded) fnName = decoded;
      } else if (propName === 'N' && !structuredName) {
        const rawParts = splitUnescapedSemicolons(rawValue);
        const decodedParts = rawParts.map((part) =>
          unescapeVCardValue(decodeSegment(part)).trim(),
        );
        // N format: Family;Given;Additional;Prefix;Suffix
        const formatted = [
          decodedParts[3],
          decodedParts[1],
          decodedParts[2],
          decodedParts[0],
          decodedParts[4],
        ]
          .filter(Boolean)
          .join(' ')
          .trim();
        if (formatted) structuredName = formatted;
      } else if (propName === 'TEL') {
        const cleanedTel = decodeSegment(rawValue).trim().replace(/^tel:/i, '').trim();
        if (cleanedTel) phones.push(cleanedTel);
      } else if (propName === 'BDAY') {
        birthday = parseDateTuple(decodeSegment(rawValue).trim());
      } else if (propName === 'ANNIVERSARY' || propName === 'X-ANNIVERSARY') {
        const parsed = parseDateTuple(decodeSegment(rawValue).trim());
        if (parsed) {
          events.push({
            id: `evt-${events.length + 1}`,
            title: 'Anniversary',
            month: parsed.month,
            day: parsed.day,
            year: parsed.year,
            calendar: 'gregorian',
          });
        }
      } else if (propName === 'CATEGORIES') {
        tag = normaliseRelationshipTag(unescapeVCardValue(decodeSegment(rawValue)));
      } else if (propName === 'NOTE') {
        notes = unescapeVCardValue(decodeSegment(rawValue), true).trim();
      }
    });

    const uniquePhones: string[] = [];
    const seenKeys = new Set<string>();
    phones.forEach((rawPhone) => {
      const key = getContactKey(rawPhone);
      if (!key || seenKeys.has(key)) return;
      seenKeys.add(key);
      uniquePhones.push(rawPhone);
    });
    if (uniquePhones.length === 0) return;

    const now = Date.now();
    uniquePhones.forEach((phone, idx) => {
      const key = getContactKey(phone);
      const resolvedName = fnName || structuredName || phone;
      profiles.push({
        key,
        number: phone,
        name: resolvedName,
        tag,
        birthday,
        events: events.map((ev, eIdx) => ({ ...ev, id: `${ev.id}-${idx}-${eIdx}` })),
        notes,
        updatedAt: now,
      });
    });
  });

  return profiles;
}

function parseCsvRows(source: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < source.length; i += 1) {
    const ch = source[i];
    if (inQuotes) {
      if (ch === '"') {
        if (source[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell.trim());
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && source[i + 1] === '\n') i += 1;
      row.push(cell.trim());
      if (row.some((v) => v !== '')) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }

  row.push(cell.trim());
  if (row.some((v) => v !== '')) rows.push(row);
  return rows;
}

function isPhoneCsvHeader(normalizedHeader: string): boolean {
  if (!normalizedHeader) return false;
  if (
    normalizedHeader.includes('phonetic') ||
    normalizedHeader.includes('type') ||
    normalizedHeader.includes('label') ||
    normalizedHeader.includes('country')
  ) {
    return false;
  }
  return (
    normalizedHeader === 'phone' ||
    normalizedHeader === 'mobile' ||
    normalizedHeader === 'number' ||
    normalizedHeader === 'phonenumber' ||
    normalizedHeader === 'cell' ||
    normalizedHeader === 'tel' ||
    normalizedHeader === 'telephone' ||
    /^phone\d*value$/.test(normalizedHeader) ||
    /^phone\d+$/.test(normalizedHeader) ||
    /^mobile\d+$/.test(normalizedHeader) ||
    /^(secondary|other|work|home|alt|alternate)phone\d*$/.test(normalizedHeader)
  );
}

export function parseCsvContacts(csvText: string): ContactProfile[] {
  const rows = parseCsvRows(csvText.replace(/^\uFEFF/, ''));
  if (rows.length < 2) return [];

  const headers = rows[0].map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
  const findCol = (aliases: string[]) =>
    headers.findIndex((h) => aliases.some((alias) => h === alias || h.includes(alias)));

  const nameIdx = findCol(['name', 'fullname', 'displayname']);
  const firstIdx = findCol(['givenname', 'firstname']);
  const lastIdx = findCol(['familyname', 'lastname']);
  const phoneColIndices = headers
    .map((h, idx) => (isPhoneCsvHeader(h) ? idx : -1))
    .filter((idx) => idx >= 0);
  if (phoneColIndices.length === 0) {
    const fallbackIdx = findCol(['phone1value', 'phone', 'mobile', 'number', 'phonenumber']);
    if (fallbackIdx >= 0) phoneColIndices.push(fallbackIdx);
  }
  const bdayIdx = findCol(['birthday', 'bday', 'dob']);
  const tagIdx = findCol(['groupmembership', 'tag', 'category', 'relationship']);
  const noteIdx = findCol(['notes', 'note']);

  if (phoneColIndices.length === 0) return [];

  const profiles: ContactProfile[] = [];
  const now = Date.now();
  rows.slice(1).forEach((row) => {
    const rawName = decodeIfQuotedPrintableText(
      (nameIdx >= 0 ? row[nameIdx] : '') ||
        [firstIdx >= 0 ? row[firstIdx] : '', lastIdx >= 0 ? row[lastIdx] : '']
          .filter(Boolean)
          .join(' '),
    );
    const birthday = bdayIdx >= 0 ? parseDateTuple(row[bdayIdx] ?? '') : null;
    const tag = tagIdx >= 0 ? normaliseRelationshipTag(decodeIfQuotedPrintableText(row[tagIdx] ?? '')) : '';
    const notes = noteIdx >= 0 ? decodeIfQuotedPrintableText(row[noteIdx] ?? '') : '';

    const seenKeys = new Set<string>();
    phoneColIndices.forEach((colIdx) => {
      const cellValue = row[colIdx]?.trim();
      if (!cellValue) return;
      // Google Contacts CSV sometimes puts multiple numbers in one cell separated by " ::: "
      const candidates = cellValue.split(/\s*:::\s*/).map((s) => s.trim()).filter(Boolean);
      candidates.forEach((phone) => {
        const key = getContactKey(phone);
        if (!key || seenKeys.has(key)) return;
        seenKeys.add(key);
        profiles.push({
          key,
          number: phone,
          name: rawName.trim() || phone,
          tag,
          birthday,
          events: [],
          notes,
          updatedAt: now,
        });
      });
    });
  });

  return profiles;
}

type ContactPickerEntry = {
  name?: string[];
  tel?: string[];
};

type NavigatorContacts = {
  select: (
    properties: string[],
    options?: { multiple?: boolean },
  ) => Promise<ContactPickerEntry[]>;
  getProperties?: () => Promise<string[]>;
};

export function isContactPickerSupported(): boolean {
  if (hasNativePhoneContactsPlugin()) return true;
  // Android System WebView exposes navigator.contacts.select as a non-functional stub;
  // only allow the web Contact Picker API outside native WebView shells.
  if (isNativeCapacitor()) return false;
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & { contacts?: NavigatorContacts };
  return Boolean(nav.contacts && typeof nav.contacts.select === 'function');
}

export async function pickPhoneContacts(): Promise<{
  supported: boolean;
  contacts: ContactProfile[];
  error?: string;
}> {
  if (hasNativePhoneContactsPlugin()) {
    try {
      const res = await pickNativePhoneContacts();
      if (res.cancelled || res.contacts.length === 0) {
        return { supported: true, contacts: [] };
      }
      const profiles: ContactProfile[] = res.contacts.map((entry) => ({
        key: getContactKey(entry.number),
        number: entry.number,
        name: entry.name || entry.number,
        tag: '',
        birthday: null,
        events: [],
        notes: 'Imported from phone contacts',
        updatedAt: Date.now(),
      }));
      return { supported: true, contacts: profiles };
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Could not open the phone contacts picker.';
      return { supported: true, contacts: [], error: message };
    }
  }

  if (!isContactPickerSupported()) {
    return {
      supported: false,
      contacts: [],
      error: isNativeCapacitor()
        ? 'Native phone contact picker requires the latest app build. Use Import .vcf / CSV in the meantime.'
        : 'Direct phone contact picker is supported on Android Chrome or the Android app. Use .vcf or CSV import on this browser.',
    };
  }
  const nav = navigator as Navigator & { contacts: NavigatorContacts };
  try {
    const entries = await nav.contacts.select(['name', 'tel'], { multiple: true });
    const profiles: ContactProfile[] = [];
    const now = Date.now();
    entries.forEach((entry) => {
      const tels = (entry.tel ?? []).map((t) => t?.trim()).filter(Boolean) as string[];
      if (tels.length === 0) return;
      const seenKeys = new Set<string>();
      const baseName = entry.name?.[0]?.trim() || '';
      tels.forEach((tel) => {
        const key = getContactKey(tel);
        if (!key || seenKeys.has(key)) return;
        seenKeys.add(key);
        profiles.push({
          key,
          number: tel,
          name: baseName || tel,
          tag: '',
          birthday: null,
          events: [],
          notes: 'Imported from phone contacts',
          updatedAt: now,
        });
      });
    });
    return { supported: true, contacts: profiles };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Contact picker was cancelled.';
    return { supported: true, contacts: [], error: message };
  }
}

export function canSyncAllPhoneContacts(): boolean {
  return hasNativeBulkContactsSync();
}

export function cleanContactNote(note?: string | null): string {
  const trimmed = (note ?? '').trim();
  if (!trimmed || trimmed.toLowerCase() === 'loaded from phone contacts') {
    return '';
  }
  return trimmed;
}

function mapNativeContactsToProfiles(
  rawContacts: Array<{ name: string; number: string; birthday: string | null }>,
): ContactProfile[] {
  const now = Date.now();
  return rawContacts.map((entry) => {
    const parsedBday = entry.birthday ? parseDateTuple(entry.birthday) : null;
    return {
      key: getContactKey(entry.number),
      number: entry.number,
      name: entry.name || entry.number,
      tag: '',
      birthday: parsedBday,
      events: [],
      notes: '',
      updatedAt: now,
    };
  });
}

export async function loadAllPhoneContacts(): Promise<{
  supported: boolean;
  granted: boolean;
  contacts: ContactProfile[];
  error?: string;
}> {
  if (!hasNativeBulkContactsSync()) {
    return {
      supported: false,
      granted: false,
      contacts: [],
      error: isNativeCapacitor()
        ? 'Bulk phone contact loading requires the latest Android APK build. Use Pick phone contacts or Import .vcf / CSV.'
        : 'Bulk phone contact loading is available in the Android app. On web, use Import .vcf / CSV.',
    };
  }

  try {
    const res = await syncAllNativePhoneContacts();
    if (!res.granted) {
      return {
        supported: true,
        granted: false,
        contacts: [],
        error: 'Contacts permission was denied. Allow Contacts permission in Android settings to load saved contacts.',
      };
    }
    return { supported: true, granted: true, contacts: mapNativeContactsToProfiles(res.contacts) };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Could not load saved contacts from your phone.';
    return { supported: true, granted: false, contacts: [], error: message };
  }
}

export async function loadAllPhoneContactsIfGranted(): Promise<{
  granted: boolean;
  contacts: ContactProfile[];
}> {
  if (!hasNativeBulkContactsSync()) {
    return { granted: false, contacts: [] };
  }
  try {
    const res = await syncAllNativePhoneContactsIfGranted();
    if (!res.granted) return { granted: false, contacts: [] };
    return { granted: true, contacts: mapNativeContactsToProfiles(res.contacts) };
  } catch {
    return { granted: false, contacts: [] };
  }
}

const LEGACY_SAMPLE_PROFILES: Record<string, string> = {
  '911248890': 'dawit bekele',
  '941505775': 'melek',
  '912904411': 'hanna girma',
  '945001872': 'abel tesfaye',
  '933801122': 'yonas alemu',
  '922310442': 'sara tadesse',
};

const LEGACY_ABELA_TEST_KEYS = new Set<string>(
  Array.from({ length: 20 }, (_, i) => `9117788${80 + i}`),
);

export const LEGACY_SAMPLE_FAVORITE_KEYS = new Set<string>([
  '911248890',
  '922310442',
]);

/** Identifies legacy sample contact profiles previously seeded by demo/test helpers. */
export function isLegacySampleContactProfile(profile: ContactProfile): boolean {
  const key = getContactKey(profile.key || profile.number);
  const name = (profile.name || '').trim().toLowerCase();
  if (!key) return false;
  const expected = LEGACY_SAMPLE_PROFILES[key];
  if (expected && name === expected) return true;
  if (LEGACY_ABELA_TEST_KEYS.has(key) && name === 'abela') return true;
  return false;
}

/** Identifies legacy sample calls previously seeded into signed-in accounts. */
export function isLegacySampleCall(call: CallRecord): boolean {
  const key = getContactKey(call.number);
  if (!key) return false;
  const name = (call.name || '').trim().toLowerCase();
  const note = (call.note || '').trim().toLowerCase();
  const expected = LEGACY_SAMPLE_PROFILES[key];
  if (expected && name === expected) return true;
  if (key === '918440219' && !name && note === 'courier delivery call') return true;
  if (LEGACY_ABELA_TEST_KEYS.has(key) && name === 'abela') return true;
  return false;
}

/** Identifies legacy sample scheduled calls previously seeded into signed-in accounts. */
export function isLegacySampleScheduledCall(sched: ScheduledCall): boolean {
  return sched.id === 'sched-sample-1' || sched.id === 'sched-sample-2';
}

export type UnsavedFrequentCaller = {
  key: string;
  number: string;
  callerNameHint: string;
  carrier: string;
  totalCalls: number;
  incoming: number;
  outgoing: number;
  missed: number;
  totalDuration: number;
  lastTimestamp: number;
};

/**
 * Surfaces genuinely unnamed/unknown phone numbers that appear at least `minCalls` times
 * in call history without an existing profile in the saved contacts directory or a saved
 * contact name on the call log.
 */
export function findUnsavedFrequentCallers(
  calls: readonly CallRecord[],
  contacts: Record<string, ContactProfile>,
  options: { minCalls?: number; maxResults?: number } = {},
): UnsavedFrequentCaller[] {
  const minCalls = Math.max(2, Math.round(options.minCalls ?? 3));
  const maxResults = Math.max(1, Math.round(options.maxResults ?? 30));

  const savedKeys = new Set<string>();
  const savedTail9 = new Set<string>();
  Object.entries(contacts).forEach(([mapKey, profile]) => {
    if (mapKey) savedKeys.add(mapKey);
    if (profile.key) savedKeys.add(profile.key);
    const normalized = getContactKey(profile.number);
    if (normalized) savedKeys.add(normalized);
    const digits = (profile.number || '').replace(/\D/g, '');
    if (digits.length >= 9) {
      savedTail9.add(digits.slice(-9));
    }
  });

  const buckets = new Map<
    string,
    {
      number: string;
      callerNameHint: string;
      hasRealContactName: boolean;
      totalCalls: number;
      incoming: number;
      outgoing: number;
      missed: number;
      totalDuration: number;
      lastTimestamp: number;
    }
  >();

  calls.forEach((call) => {
    if (isHiddenCallerNumber(call.number)) return;
    const key = getContactKey(call.number);
    if (!key || savedKeys.has(key)) return;
    const digits = call.number.replace(/\D/g, '');
    if (digits.length >= 9 && savedTail9.has(digits.slice(-9))) return;

    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = {
        number: call.number.trim() || key,
        callerNameHint: '',
        hasRealContactName: false,
        totalCalls: 0,
        incoming: 0,
        outgoing: 0,
        missed: 0,
        totalDuration: 0,
        lastTimestamp: 0,
      };
      buckets.set(key, bucket);
    }

    bucket.totalCalls += 1;
    bucket.totalDuration += call.duration;
    if (call.direction === 'incoming') bucket.incoming += 1;
    else if (call.direction === 'outgoing') bucket.outgoing += 1;
    else if (call.direction === 'missed') bucket.missed += 1;

    if (call.timestamp >= bucket.lastTimestamp) {
      bucket.lastTimestamp = call.timestamp;
      if (call.number.trim()) bucket.number = call.number.trim();
    }

    const cleanName = call.name?.trim() ?? '';
    if (cleanName && !isPhoneLikeName(cleanName, call.number)) {
      bucket.hasRealContactName = true;
    }
  });

  const results: UnsavedFrequentCaller[] = [];
  buckets.forEach((bucket, key) => {
    if (bucket.hasRealContactName || bucket.totalCalls < minCalls) return;
    results.push({
      key,
      number: bucket.number,
      callerNameHint: '',
      carrier: detectCarrier(bucket.number),
      totalCalls: bucket.totalCalls,
      incoming: bucket.incoming,
      outgoing: bucket.outgoing,
      missed: bucket.missed,
      totalDuration: bucket.totalDuration,
      lastTimestamp: bucket.lastTimestamp,
    });
  });

  return results
    .sort((a, b) => b.totalCalls - a.totalCalls || b.lastTimestamp - a.lastTimestamp)
    .slice(0, maxResults);
}

export type DuplicateContactCandidate = {
  id: string;
  suggestedName: string;
  profiles: ContactProfile[];
  reason: string;
};

const DUPLICATE_SUFFIX_RE =
  /(?:[\s\-_/·()]+(?:sfc|etc|safaricom|ethio(?:\s*telecom)?|ethiotel|telecom|sim\s*[12]|work|office|home|mobile|cell|personal|business|new|old|alt|2nd|second|line\s*[12]|#\s*[12]|[12]))+\s*$/i;

function normaliseDuplicateBaseName(raw: string): string {
  let cleaned = raw
    .trim()
    .replace(/^(?:dr|mr|mrs|ms|eng|ato|w\/ro|w\/t)\.?\s+/i, '')
    .replace(/[()[\]]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  // Iteratively strip trailing carrier/slot suffixes like "Abebe SFC (2)"
  for (let i = 0; i < 3; i += 1) {
    const next = cleaned.replace(DUPLICATE_SUFFIX_RE, '').trim();
    if (!next || next === cleaned) break;
    cleaned = next;
  }
  return cleaned
    .toLowerCase()
    .replace(/[^a-z0-9\u1200-\u137f\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Detects saved contacts that likely belong to the same person under slightly
 * different names (e.g. "Abebe" + "Abebe SFC", "Selam Work" + "Selam 2").
 * Exact identical names are already grouped by `groupSavedContactsByPerson`.
 */
export function findDuplicateContactCandidates(
  profiles: readonly ContactProfile[],
): DuplicateContactCandidate[] {
  const byBase = new Map<string, ContactProfile[]>();

  profiles.forEach((profile) => {
    const rawName = profile.name?.trim() ?? '';
    if (!rawName || isPhoneLikeName(rawName, profile.number)) return;
    const base = normaliseDuplicateBaseName(rawName);
    if (base.length < 3) return;
    const list = byBase.get(base) ?? [];
    list.push(profile);
    byBase.set(base, list);
  });

  const candidates: DuplicateContactCandidate[] = [];

  byBase.forEach((group, baseKey) => {
    if (group.length < 2) return;
    // Only surface if there are at least 2 distinct phone keys AND at least 2 distinct lowercased names
    // (identical names are already auto-linked as one multi-number contact).
    const distinctKeys = new Set(group.map((p) => p.key));
    const distinctNames = new Set(group.map((p) => p.name.trim().toLowerCase()));
    if (distinctKeys.size < 2 || distinctNames.size < 2) return;

    // Pick the cleanest display name: shortest name that doesn't end with a carrier/slot suffix.
    const sortedForName = [...group].sort((a, b) => {
      const aHasSuffix = DUPLICATE_SUFFIX_RE.test(a.name.trim()) ? 1 : 0;
      const bHasSuffix = DUPLICATE_SUFFIX_RE.test(b.name.trim()) ? 1 : 0;
      if (aHasSuffix !== bHasSuffix) return aHasSuffix - bHasSuffix;
      return a.name.trim().length - b.name.trim().length;
    });
    const bestRaw = sortedForName[0].name.trim();
    const suggestedName =
      bestRaw.replace(DUPLICATE_SUFFIX_RE, '').trim() || bestRaw;

    const hasCarrierVariant = group.some((p) => DUPLICATE_SUFFIX_RE.test(p.name.trim()));
    const reason = hasCarrierVariant
      ? 'Matching name with carrier or slot suffix'
      : 'Matching contact name variation';

    const orderedProfiles = [...group].sort((a, b) => {
      if (a.isPrimary && !b.isPrimary) return -1;
      if (!a.isPrimary && b.isPrimary) return 1;
      return a.name.length - b.name.length;
    });

    candidates.push({
      id: `dup:${baseKey}:${orderedProfiles.map((p) => p.key).sort().join(',')}`,
      suggestedName,
      profiles: orderedProfiles,
      reason,
    });
  });

  return candidates.sort((a, b) => b.profiles.length - a.profiles.length || a.suggestedName.localeCompare(b.suggestedName));
}

export type TimeOfDayBucket = 'morning' | 'afternoon' | 'evening' | 'night';

export type BestCallTimeInsight = {
  bestWindow: TimeOfDayBucket;
  windowLabel: string;
  windowHours: string;
  windowAnswerRate: number;
  overallAnswerRate: number;
  answeredCount: number;
  totalCalls: number;
  bestCarrierHint: string | null;
  summaryText: string;
};

const TIME_WINDOWS: Record<TimeOfDayBucket, { label: string; hours: string }> = {
  morning: { label: 'Morning', hours: '6 AM–12 PM' },
  afternoon: { label: 'Afternoon', hours: '12–5 PM' },
  evening: { label: 'Evening', hours: '5–9 PM' },
  night: { label: 'Night', hours: '9 PM–6 AM' },
};

function getTimeOfDayBucket(timestamp: number): TimeOfDayBucket {
  const hr = new Date(timestamp).getHours();
  if (hr >= 6 && hr < 12) return 'morning';
  if (hr >= 12 && hr < 17) return 'afternoon';
  if (hr >= 17 && hr < 21) return 'evening';
  return 'night';
}

/**
 * Computes the best time of day to reach a contact based on historical answered vs missed calls,
 * plus the most responsive carrier line when the contact has 2+ numbers.
 */
export function computeBestCallTimeInsight(
  calls: readonly CallRecord[],
  linkedPhones: readonly LinkedContactPhone[] = [],
): BestCallTimeInsight | null {
  if (calls.length < 3) return null;

  const buckets: Record<TimeOfDayBucket, { answered: number; total: number }> = {
    morning: { answered: 0, total: 0 },
    afternoon: { answered: 0, total: 0 },
    evening: { answered: 0, total: 0 },
    night: { answered: 0, total: 0 },
  };

  let totalAnswered = 0;
  let totalAttempts = 0;
  const answeredByKey = new Map<string, number>();

  calls.forEach((call) => {
    const isAnswered =
      (call.direction === 'incoming' || call.direction === 'outgoing') && call.duration > 0;
    const isAttempt =
      isAnswered || call.direction === 'missed' || call.direction === 'rejected' || call.direction === 'outgoing';
    if (!isAttempt) return;

    const bucket = getTimeOfDayBucket(call.timestamp);
    buckets[bucket].total += 1;
    totalAttempts += 1;
    if (isAnswered) {
      buckets[bucket].answered += 1;
      totalAnswered += 1;
      const k = getContactKey(call.number);
      if (k) answeredByKey.set(k, (answeredByKey.get(k) ?? 0) + 1);
    }
  });

  if (totalAttempts < 3 || totalAnswered === 0) return null;

  // Score each window using Laplace-smoothed answer rate + log volume bonus so reliable windows win
  let bestWindow: TimeOfDayBucket = 'afternoon';
  let bestScore = -1;
  (Object.keys(buckets) as TimeOfDayBucket[]).forEach((win) => {
    const b = buckets[win];
    if (b.answered === 0) return;
    const smoothedRate = (b.answered + 0.5) / (b.total + 1);
    const volumeBoost = Math.log2(b.answered + 1) * 0.18;
    const score = smoothedRate + volumeBoost;
    if (score > bestScore) {
      bestScore = score;
      bestWindow = win;
    }
  });

  const bestBucket = buckets[bestWindow];
  const windowAnswerRate =
    bestBucket.total > 0 ? Math.round((bestBucket.answered / bestBucket.total) * 100) : 0;
  const overallAnswerRate = Math.round((totalAnswered / totalAttempts) * 100);

  let bestCarrierHint: string | null = null;
  if (linkedPhones.length > 1) {
    const ranked = linkedPhones
      .map((p) => ({ phone: p, answered: answeredByKey.get(p.key) ?? 0 }))
      .sort((a, b) => b.answered - a.answered);
    if (ranked[0] && ranked[0].answered >= 2 && ranked[0].answered > (ranked[1]?.answered ?? 0)) {
      bestCarrierHint =
        ranked[0].phone.carrier === 'ETC' || ranked[0].phone.carrier === 'SFC'
          ? `Best on ${ranked[0].phone.carrier}`
          : null;
    }
  }

  const meta = TIME_WINDOWS[bestWindow];
  const parts = [
    `${meta.label} (${meta.hours})`,
    `${windowAnswerRate}% answered`,
    bestCarrierHint,
  ].filter(Boolean);

  return {
    bestWindow,
    windowLabel: meta.label,
    windowHours: meta.hours,
    windowAnswerRate,
    overallAnswerRate,
    answeredCount: totalAnswered,
    totalCalls: totalAttempts,
    bestCarrierHint,
    summaryText: parts.join(' · '),
  };
}


