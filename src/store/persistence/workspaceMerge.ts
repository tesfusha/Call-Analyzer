// Merges a Telegram workspace into a Google account without overwriting the target.
// Moved unchanged from src/store/CallsContext.tsx (Phase 1 of docs/CALLS_CONTEXT_SPLIT_PLAN.md).

import {
  isPhoneLikeName,
} from '@/src/lib/format';
import {
  mergePointsHistory,
} from '@/src/lib/gamification';
import {
  idbGetAllScopedForUser,
  idbSetScopedBatch,
} from '@/src/lib/idbStorage';
import {
  buildCallDedupKey,
  mergeCallWithoutOverwrite,
} from '@/src/lib/import';
import {
  healCallRecord,
} from '@/src/store/sanitizers';
import type {
  ContactProfile,
  ScheduledCall,
} from '@/src/types/call';
import {
  readScopedUserStateAsync,
} from './scopedSnapshot';
import type {
  LinkedTelegramMeta,
} from './sessionCache';

export async function mergeTelegramWorkspaceIntoGoogleUid(
  fromUid: string,
  toUid: string,
  telegramMeta?: LinkedTelegramMeta | null,
): Promise<{ callsAdded: number; contactsMerged: number }> {
  if (!fromUid || !toUid || fromUid === toUid) {
    return { callsAdded: 0, contactsMerged: 0 };
  }
  const [sourceData, targetData, rawTargetMap] = await Promise.all([
    readScopedUserStateAsync(fromUid),
    readScopedUserStateAsync(toUid),
    idbGetAllScopedForUser(toUid),
  ]);
  const src = sourceData.snapshot;
  const tgt = targetData.snapshot;

  const mergedCalls = [...tgt.calls];
  const byId = new Map<string, number>();
  const byDedup = new Map<string, number>();
  mergedCalls.forEach((c, idx) => {
    byId.set(c.id, idx);
    byDedup.set(buildCallDedupKey(c), idx);
  });
  let callsAdded = 0;
  src.calls.forEach((rawSrc) => {
    const rec = healCallRecord(rawSrc);
    const dedup = buildCallDedupKey(rec);
    const matchIdx = byId.get(rec.id) ?? byDedup.get(dedup);
    if (matchIdx !== undefined) {
      const { merged, changed } = mergeCallWithoutOverwrite(mergedCalls[matchIdx], rec);
      if (changed) mergedCalls[matchIdx] = merged;
    } else {
      const nextIdx = mergedCalls.length;
      mergedCalls.push(rec);
      byId.set(rec.id, nextIdx);
      byDedup.set(dedup, nextIdx);
      callsAdded += 1;
    }
  });
  mergedCalls.sort((a, b) => b.timestamp - a.timestamp);

  const mergedContacts: Record<string, ContactProfile> = { ...src.contacts };
  let contactsMerged = 0;
  Object.entries(tgt.contacts).forEach(([k, tProf]) => {
    const sProf = mergedContacts[k];
    if (!sProf) {
      mergedContacts[k] = tProf;
      return;
    }
    mergedContacts[k] = {
      ...sProf,
      ...tProf,
      name:
        tProf.name && !isPhoneLikeName(tProf.name)
          ? tProf.name
          : sProf.name || tProf.name,
      tag: tProf.tag || sProf.tag,
      notes: tProf.notes || sProf.notes,
      events: tProf.events?.length ? tProf.events : sProf.events,
      birthday: tProf.birthday || sProf.birthday,
      telegramUsername: tProf.telegramUsername || sProf.telegramUsername,
      instagramUsername: tProf.instagramUsername || sProf.instagramUsername,
      updatedAt: Math.max(sProf.updatedAt ?? 0, tProf.updatedAt ?? 0),
    };
  });
  contactsMerged = Math.max(0, Object.keys(mergedContacts).length - Object.keys(tgt.contacts).length);

  const schedMap = new Map<string, ScheduledCall>();
  src.scheduledCalls.forEach((s) => schedMap.set(s.id, s));
  tgt.scheduledCalls.forEach((s) => schedMap.set(s.id, s));

  const resolvedLinkedTelegram = telegramMeta ?? tgt.linkedTelegram ?? src.linkedTelegram ?? null;

  const entries: Array<{ key: string; value: unknown }> = [
    ...(resolvedLinkedTelegram ? [{ key: 'linkedTelegram', value: resolvedLinkedTelegram }] : []),
    { key: 'calls', value: mergedCalls },
    { key: 'contacts', value: mergedContacts },
    { key: 'scheduledCalls', value: Array.from(schedMap.values()) },
    { key: 'favorites', value: Array.from(new Set([...tgt.favoritesArray, ...src.favoritesArray])) },
    {
      key: 'dismissedMissed',
      value: Array.from(new Set([...tgt.dismissedMissedArray, ...src.dismissedMissedArray])),
    },
    {
      key: 'mutedAlerts',
      value: Array.from(new Set([...tgt.mutedAlertKeys, ...src.mutedAlertKeys])),
    },
    {
      key: 'readAlertKeys',
      value: Array.from(new Set([...tgt.readAlertKeys, ...src.readAlertKeys])).slice(0, 600),
    },
  ];

  const hasTargetKey = (k: string) =>
    Object.prototype.hasOwnProperty.call(rawTargetMap, k) && rawTargetMap[k] !== undefined;

  if (!tgt.profileName.trim() && src.profileName.trim()) {
    entries.push({ key: 'profile', value: src.profileName });
  }
  if (!tgt.userPhone && src.userPhone) {
    entries.push({ key: 'userPhone', value: src.userPhone });
  }
  if (!tgt.userPhotoUrl && src.userPhotoUrl) {
    entries.push({ key: 'photoUrl', value: src.userPhotoUrl });
  }
  if (!tgt.userBio.trim() && src.userBio.trim()) {
    entries.push({ key: 'userBio', value: src.userBio });
  }
  if (!hasTargetKey('tariffs')) entries.push({ key: 'tariffs', value: src.tariffs });
  if (!hasTargetKey('simLabels')) entries.push({ key: 'simLabels', value: src.simLabels });
  if (!hasTargetKey('simCarriers')) entries.push({ key: 'simCarriers', value: src.simCarriers });
  if (!hasTargetKey('simSyncPrefs')) entries.push({ key: 'simSyncPrefs', value: src.simSyncPrefs });
  if (!hasTargetKey('calendarPrefs')) entries.push({ key: 'calendarPrefs', value: src.calendarPrefs });
  if (!hasTargetKey('reminderPrefs')) entries.push({ key: 'reminderPrefs', value: src.reminderPrefs });
  if (!hasTargetKey('alertTypePrefs')) entries.push({ key: 'alertTypePrefs', value: src.alertTypePrefs });
  if (!hasTargetKey('voiceBundles')) entries.push({ key: 'voiceBundles', value: src.voiceBundles });
  if (!hasTargetKey('pinHash') && src.pinHash) {
    entries.push({ key: 'pinHash', value: src.pinHash });
    entries.push({ key: 'autoLockMinutes', value: src.autoLockMinutes });
  }
  if (src.pointsHistory.length > 0) {
    entries.push({
      key: 'pointsHistory',
      value: mergePointsHistory(tgt.pointsHistory, src.pointsHistory),
    });
  }
  if (Object.keys(src.wishTemplates).length > 0) {
    entries.push({
      key: 'wishTemplates',
      value: { ...src.wishTemplates, ...tgt.wishTemplates },
    });
  }

  await idbSetScopedBatch(toUid, entries);
  return { callsAdded, contactsMerged };
}
