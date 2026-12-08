import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpDown,
  Cake,
  ChevronDown,
  Clock,
  GitMerge,
  Phone,
  RefreshCw,
  Search,
  Tag,
  Upload,
  User,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { ContactAvatar } from '@/src/components/ContactAvatar';
import { CustomSelect } from '@/src/components/CustomSelect';
import { FlaticonIcon } from '@/src/components/FlaticonIcon';
import { QuickScheduleModal } from '@/src/components/QuickScheduleModal';
import { SavedContactFormModal } from '@/src/components/SavedContactFormModal';
import {
  canSyncAllPhoneContacts,
  cleanContactNote,
  daysUntilAnnualDate,
  findDuplicateContactCandidates,
  findUnsavedFrequentCallers,
  groupSavedContactsByPerson,
  loadAllPhoneContacts,
  mergeTagOptions,
  parseCsvContacts,
  parseVCardContacts,
  readUploadedTextFile,
  type DuplicateContactCandidate,
  type UnsavedFrequentCaller,
} from '@/src/lib/contacts';
import { detectCarrier } from '@/src/lib/ethiopia';
import { getEthiopianMonthName, getHolidaysInGregorianYearOrUpcoming } from '@/src/lib/ethiopianCalendar';
import { formatDateTime, formatDuration, isPhoneLikeName } from '@/src/lib/format';
import { triggerHaptic } from '@/src/lib/haptics';
import { formatDisplayNameOrPhone } from '@/src/lib/security';
import { contactStats } from '@/src/lib/stats';
import { useCalls } from '@/src/store/CallsContext';
import type { ContactProfile } from '@/src/types/call';

const UNSAVED_QUICK_TAGS = ['Client', 'Delivery', 'Spam'] as const;
type UnsavedQuickTag = (typeof UNSAVED_QUICK_TAGS)[number];

type TagFilter = string;
type ContactSort = 'name' | 'calls' | 'recent';

const CONTACT_COLLATOR = new Intl.Collator(undefined, { sensitivity: 'base' });
const CONTACTS_PAGE_SIZE = 40;

export function SavedContactsSection({
  onSelectContact,
}: {
  onSelectContact: (number: string) => void;
}) {
  const {
    calls,
    contacts,
    availableTags,
    contactStatuses,
    authUser,
    cachedSession,
    isGuest,
    openAuthPrompt,
    calendarPrefs,
    savedContactsLayout,
    openWishComposer,
    addCustomTag,
    upsertContactProfile,
    importContactProfiles,
    mergeContacts,
    showNotice,
  } = useCalls();

  const activeAccount =
    authUser ?? (cachedSession?.emailVerified ? cachedSession : null);

  const [search, setSearch] = useState('');
  const [tagFilter, setTagFilter] = useState<TagFilter>('all');
  const [tagsOpen, setTagsOpen] = useState(false);
  const [sortBy, setSortBy] = useState<ContactSort>('name');
  const [visibleCount, setVisibleCount] = useState(CONTACTS_PAGE_SIZE);
  const [addOpen, setAddOpen] = useState(false);
  const [prefillContact, setPrefillContact] = useState<{
    number: string;
    name?: string;
  } | null>(null);
  const [unsavedOpen, setUnsavedOpen] = useState(false);
  const [showAllUnsaved, setShowAllUnsaved] = useState(false);
  const [duplicatesOpen, setDuplicatesOpen] = useState(false);
  const [dismissedDupIds, setDismissedDupIds] = useState<string[]>([]);
  const [mergeOpen, setMergeOpen] = useState(false);
  const [mergeSource, setMergeSource] = useState('');
  const [mergeTarget, setMergeTarget] = useState('');
  const [mergeName, setMergeName] = useState('');
  const [scheduleTarget, setScheduleTarget] = useState<ContactProfile | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const tagDrawerId = useId();
  const unsavedDrawerId = useId();
  const duplicatesDrawerId = useId();
  const mergeDrawerId = useId();

  const bulkSyncAvailable = useMemo(() => canSyncAllPhoneContacts(), []);
  const [syncingPhoneContacts, setSyncingPhoneContacts] = useState(false);
  const upcomingHoliday = useMemo(
    () => getHolidaysInGregorianYearOrUpcoming(new Date(), 366, calendarPrefs.defaultLang)[0] ?? null,
    [calendarPrefs.defaultLang],
  );

  const rawProfiles = useMemo(() => Object.values(contacts), [contacts]);

  const duplicateCandidates = useMemo(
    () =>
      findDuplicateContactCandidates(rawProfiles).filter(
        (cand) => !dismissedDupIds.includes(cand.id),
      ),
    [rawProfiles, dismissedDupIds],
  );

  const unsavedFrequentCallers = useMemo(
    () => findUnsavedFrequentCallers(calls, contacts, { minCalls: 3, maxResults: 30 }),
    [calls, contacts],
  );

  const handleMergeDuplicateCandidate = (candidate: DuplicateContactCandidate) => {
    if (isGuest || !activeAccount) {
      openAuthPrompt('signin', 'Login or create an account to merge contacts.');
      return;
    }
    triggerHaptic('tap');
    const unifiedName = candidate.suggestedName.trim();
    const sharedBirthday =
      candidate.profiles.find((p) => p.birthday)?.birthday ?? null;
    const sharedTag =
      candidate.profiles.find((p) => p.tag.trim())?.tag.trim() ?? '';
    const sharedTelegram =
      candidate.profiles.find((p) => p.telegramUsername)?.telegramUsername;
    const sharedInstagram =
      candidate.profiles.find((p) => p.instagramUsername)?.instagramUsername;
    const mergedNotes = Array.from(
      new Set(
        candidate.profiles
          .map((p) => cleanContactNote(p.notes))
          .filter(Boolean),
      ),
    ).join(' · ');

    const seenEvents = new Set<string>();
    const mergedEvents = candidate.profiles.flatMap((p) => p.events).filter((evt) => {
      const sig = `${evt.title.toLowerCase()}|${evt.calendar}|${evt.month}|${evt.day}`;
      if (seenEvents.has(sig)) return false;
      seenEvents.add(sig);
      return true;
    });

    const now = Date.now();
    candidate.profiles.forEach((profile, index) => {
      const isPrimaryProfile = index === 0;
      const next: ContactProfile = {
        ...profile,
        name: unifiedName,
        tag: profile.tag.trim() || sharedTag,
        birthday: isPrimaryProfile ? sharedBirthday : profile.birthday,
        events: isPrimaryProfile ? mergedEvents : profile.events,
        notes: isPrimaryProfile ? mergedNotes : profile.notes,
        telegramUsername: profile.telegramUsername || sharedTelegram,
        instagramUsername: profile.instagramUsername || sharedInstagram,
        updatedAt: now,
      };
      if (isPrimaryProfile) {
        next.isPrimary = true;
      } else {
        delete next.isPrimary;
      }
      upsertContactProfile(next);
    });

    showNotice(
      `Combined ${candidate.profiles.length} numbers under ${unifiedName}.`,
      'success',
    );
  };

  const handleQuickTagUnsaved = (
    caller: UnsavedFrequentCaller,
    quickTag: UnsavedQuickTag,
  ) => {
    if (isGuest || !activeAccount) {
      openAuthPrompt('signin', 'Login or create an account to save and tag contacts.');
      return;
    }
    triggerHaptic('tap');
    addCustomTag(quickTag);
    const displayName = caller.callerNameHint || caller.number;
    upsertContactProfile({
      key: caller.key,
      number: caller.number,
      name: displayName,
      tag: quickTag,
      notes:
        quickTag === 'Spam'
          ? 'Flagged from frequent unsaved callers'
          : '',
      birthday: null,
      events: [],
      updatedAt: Date.now(),
    });
    showNotice(`Saved ${displayName} as ${quickTag}.`, 'success');
  };

  const allSavedGroups = useMemo(() => {
    const groups = groupSavedContactsByPerson(rawProfiles, calls);
    if (sortBy === 'calls') {
      return [...groups].sort((a, b) => {
        const diff = b.totalCalls - a.totalCalls;
        return diff !== 0 ? diff : CONTACT_COLLATOR.compare(a.primary.name, b.primary.name);
      });
    }
    if (sortBy === 'recent') {
      return [...groups].sort((a, b) => {
        const diff = b.latestUpdatedAt - a.latestUpdatedAt;
        return diff !== 0 ? diff : CONTACT_COLLATOR.compare(a.primary.name, b.primary.name);
      });
    }
    return [...groups].sort((a, b) =>
      CONTACT_COLLATOR.compare(a.primary.name, b.primary.name),
    );
  }, [rawProfiles, calls, sortBy]);

  const mergeCallContacts = useMemo(
    () => (mergeOpen ? contactStats(calls).sort((a, b) => b.count - a.count) : []),
    [calls, mergeOpen],
  );

  const taggedPhoneOnlyCount = useMemo(
    () =>
      allSavedGroups.filter((group) =>
        group.profiles.every((p) => isPhoneLikeName(p.name, p.number)),
      ).length,
    [allSavedGroups],
  );

  const filteredContacts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allSavedGroups.filter((group) => {
      if (tagFilter === '__named__') {
        if (!group.profiles.some((p) => Boolean(p.name.trim()) && !isPhoneLikeName(p.name, p.number))) {
          return false;
        }
      } else if (tagFilter === '__phone_only__') {
        if (!group.profiles.every((p) => isPhoneLikeName(p.name, p.number))) {
          return false;
        }
      } else if (tagFilter === 'events') {
        if (!group.profiles.some((p) => Boolean(p.birthday) || p.events.length > 0)) return false;
      } else if (tagFilter !== 'all') {
        if (!group.profiles.some((p) => p.tag.toLowerCase() === tagFilter.toLowerCase())) {
          return false;
        }
      }
      if (!q) return true;
      return group.profiles.some(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.number.toLowerCase().includes(q) ||
          p.tag.toLowerCase().includes(q) ||
          p.notes.toLowerCase().includes(q),
      );
    });
  }, [allSavedGroups, tagFilter, search]);

  useEffect(() => {
    setVisibleCount(CONTACTS_PAGE_SIZE);
  }, [search, tagFilter, sortBy]);

  const visibleContacts = useMemo(
    () => filteredContacts.slice(0, visibleCount),
    [filteredContacts, visibleCount],
  );
  const hasMoreContacts = visibleContacts.length < filteredContacts.length;
  const filterTags = useMemo(
    () => mergeTagOptions(availableTags, rawProfiles.map((p) => p.tag)),
    [rawProfiles, availableTags],
  );

  useEffect(() => {
    if (!hasMoreContacts) return;
    const target = loadMoreRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisibleCount((prev) => prev + CONTACTS_PAGE_SIZE);
        }
      },
      { rootMargin: '220px' },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [hasMoreContacts, visibleContacts.length]);

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await readUploadedTextFile(file);
      const lower = file.name.toLowerCase();
      const parsed =
        lower.endsWith('.csv') && !text.includes('BEGIN:VCARD')
          ? parseCsvContacts(text)
          : parseVCardContacts(text);
      if (parsed.length === 0) {
        showNotice('No valid contacts found in that file.');
        return;
      }
      const res = importContactProfiles(parsed);
      showNotice(`Imported ${res.added} new and updated ${res.updated} contacts.`);
    } catch {
      showNotice('Could not read that contact file.');
    }
  };

  const triggerContactFileImport = () => {
    if (isGuest || !activeAccount) {
      openAuthPrompt('signin', 'Login or create an account to import phone contacts.');
      return;
    }
    fileInputRef.current?.click();
  };

  const handleLoadAllFromPhone = async () => {
    if (isGuest || !activeAccount) {
      openAuthPrompt('signin', 'Login or create an account to load phone contacts.');
      return;
    }
    triggerHaptic('tap');
    setSyncingPhoneContacts(true);
    try {
      const res = await loadAllPhoneContacts();
      if (!res.supported || !res.granted) {
        showNotice(res.error ?? 'Could not load phone contacts.');
        return;
      }
      if (res.contacts.length === 0) {
        showNotice('No saved phone contacts with numbers found on this device.');
        return;
      }
      const counts = importContactProfiles(res.contacts);
      showNotice(
        `Loaded ${res.contacts.length} phone contact${res.contacts.length === 1 ? '' : 's'} (${counts.added} added, ${counts.updated} updated).`,
        'success',
      );
    } finally {
      setSyncingPhoneContacts(false);
    }
  };

  return (
    <div className="space-y-4">
      <input
        ref={fileInputRef}
        type="file"
        accept=".vcf,.vcard,.csv,text/vcard,text/csv"
        onChange={(e) => void handleImportFile(e)}
        className="hidden"
      />

      {/* Toolbar */}
      <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div>
            <h2 className="text-sm font-semibold text-[#08246B] dark:text-white">
              Saved contacts directory
            </h2>
            <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
              {allSavedGroups.length} saved contact{allSavedGroups.length === 1 ? '' : 's'}
              {rawProfiles.length > allSavedGroups.length
                ? ` (${rawProfiles.length} numbers)`
                : ''}{' '}
              for scheduling &amp; wishes
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {bulkSyncAvailable && (
              <button
                type="button"
                disabled={syncingPhoneContacts}
                onClick={() => void handleLoadAllFromPhone()}
                className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#08246B] hover:bg-[#0B308E] disabled:opacity-60 text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
              >
                <RefreshCw size={14} className={syncingPhoneContacts ? 'animate-spin' : ''} />
                {syncingPhoneContacts ? 'Loading contacts...' : 'Load phone contacts'}
              </button>
            )}
            <button
              type="button"
              onClick={triggerContactFileImport}
              className="min-h-[42px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Upload size={14} className="text-[#FF6A00]" />
              Import .vcf / CSV
            </button>
            <button
              type="button"
              onClick={() => setAddOpen(true)}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <UserPlus size={14} />
              Add contact
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-2.5">
          <div className="relative flex-1 min-w-0">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A93A0] pointer-events-none"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search saved contacts by name, phone, tag, or note..."
              className="w-full min-h-[42px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] pl-9 pr-9 py-2 text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
            />
            {search && (
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('tap');
                  setSearch('');
                }}
                aria-label="Clear saved contacts search"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[32px] min-w-[32px] flex items-center justify-center text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 shrink-0">
            <button
              type="button"
              aria-expanded={tagsOpen}
              aria-controls={tagDrawerId}
              onClick={() => {
                triggerHaptic('tap');
                setTagsOpen((prev) => !prev);
              }}
              className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center justify-between gap-1.5 whitespace-nowrap transition-colors ${
                tagsOpen || tagFilter !== 'all'
                  ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#08246B] dark:text-white'
                  : 'bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00]/50 text-[#08246B] dark:text-white'
              }`}
            >
              <span className="flex items-center gap-1.5 min-w-0">
                <Tag size={13} className="text-[#FF6A00] shrink-0" />
                <span className="truncate">
                  {tagFilter === 'all'
                    ? 'Filter: All'
                    : tagFilter === '__named__'
                      ? 'Filter: Named'
                      : tagFilter === '__phone_only__'
                        ? 'Filter: Numbers'
                        : tagFilter === 'events'
                          ? 'Filter: Birthdays'
                          : `Tag: ${tagFilter}`}
                </span>
              </span>
              <ChevronDown
                size={14}
                className={`text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform duration-200 ${
                  tagsOpen ? 'rotate-180 text-[#FF6A00]' : ''
                }`}
              />
            </button>

            <CustomSelect
              value={sortBy}
              icon={ArrowUpDown}
              ariaLabel="Sort saved contacts"
              variant="inset"
              compact
              fullWidth
              className="sm:w-auto shrink-0"
              activeHighlight={sortBy !== 'name'}
              options={[
                { value: 'name', label: 'Sort: A–Z' },
                { value: 'calls', label: 'Most Calls' },
                { value: 'recent', label: 'Recent' },
              ]}
              onChange={(val) => {
                triggerHaptic('tap');
                setSortBy(val as ContactSort);
              }}
            />
          </div>
        </div>

        <AnimatePresence initial={false}>
          {tagsOpen && (
            <motion.div
              id={tagDrawerId}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.1 : 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                {(
                  [
                    { value: 'all', label: 'All' },
                    { value: '__named__', label: 'Named only' },
                    ...(taggedPhoneOnlyCount > 0
                      ? [{ value: '__phone_only__', label: `Tagged numbers (${taggedPhoneOnlyCount})` }]
                      : []),
                    ...filterTags.map((t) => ({ value: t, label: t })),
                    { value: 'events', label: 'Birthdays' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      triggerHaptic('tap');
                      setTagFilter(opt.value);
                    }}
                    className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                      tagFilter === opt.value
                        ? 'bg-[#FF6A00] text-white'
                        : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Collapsible Smart Duplicate Contact Merger */}
      {duplicateCandidates.length > 0 && (
        <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#FF6A00]/35 overflow-hidden">
          <button
            type="button"
            aria-expanded={duplicatesOpen}
            aria-controls={duplicatesDrawerId}
            onClick={() => {
              triggerHaptic('tap');
              setDuplicatesOpen((prev) => !prev);
            }}
            className="w-full min-h-[52px] px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#FFF0E6]/40 dark:hover:bg-[#FF6A00]/10 transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                <GitMerge size={15} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#08246B] dark:text-white tabular-nums">
                  Possible duplicate contacts ({duplicateCandidates.length})
                </p>
                <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  Combine carrier or slot entries into one Primary + Secondary contact
                </p>
              </div>
            </div>
            <ChevronDown
              size={16}
              className={`text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform duration-150 ${
                duplicatesOpen ? 'rotate-180 text-[#FF6A00]' : ''
              }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {duplicatesOpen && (
              <motion.div
                id={duplicatesDrawerId}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.1 : 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="overflow-hidden border-t border-[#DDE4EA] dark:border-[var(--dark-border)]"
              >
                <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] px-4">
                  {duplicateCandidates.map((candidate) => (
                    <div
                      key={candidate.id}
                      className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                    >
                      <div className="min-w-0 space-y-1">
                        <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                          Merge as {candidate.suggestedName}
                        </p>
                        <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums break-words">
                          {candidate.profiles
                            .map((p) => `${p.name} (${detectCarrier(p.number)} · ${p.number})`)
                            .join('  +  ')}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            triggerHaptic('tap');
                            setDismissedDupIds((prev) => [...prev, candidate.id]);
                          }}
                          className="min-h-[36px] px-2.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white whitespace-nowrap"
                        >
                          Ignore
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMergeDuplicateCandidate(candidate)}
                          className="min-h-[36px] px-3 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap flex items-center gap-1 transition-colors"
                        >
                          <GitMerge size={12} />
                          <span>Merge ({candidate.profiles.length})</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Collapsible Manual Merge Two Numbers Into One Contact */}
      <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden">
        <button
          type="button"
          aria-expanded={mergeOpen}
          aria-controls={mergeDrawerId}
          onClick={() => {
            triggerHaptic('tap');
            setMergeOpen((v) => !v);
          }}
          className="w-full min-h-[52px] px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-elevated)]/60 transition-colors"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
              <GitMerge size={15} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                Merge Two Numbers Into One Contact
              </p>
              <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                Combine two numbers under one name
              </p>
            </div>
          </div>
          <ChevronDown
            size={16}
            className={`text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform duration-150 ${
              mergeOpen ? 'rotate-180 text-[#FF6A00]' : ''
            }`}
          />
        </button>

        <AnimatePresence initial={false}>
          {mergeOpen && (
            <motion.div
              id={mergeDrawerId}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0.1 : 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="overflow-hidden border-t border-[#DDE4EA] dark:border-[var(--dark-border)]"
            >
              <div className="px-4 pb-4 pt-3 space-y-3">
                {mergeCallContacts.length < 2 ? (
                  <p className="text-xs text-[#8A93A0] dark:text-[var(--dark-text-muted)]">
                    Need at least 2 callers in your call history to merge.
                  </p>
                ) : (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <CustomSelect
                        ariaLabel="Source number to merge from"
                        value={mergeSource || mergeCallContacts[0]?.number || ''}
                        variant="inset"
                        fullWidth
                        searchable
                        searchPlaceholder="Search caller..."
                        options={mergeCallContacts.map((c) => ({
                          value: c.number,
                          label: `From: ${formatDisplayNameOrPhone(c.name, c.number)}`,
                          sublabel: c.number,
                        }))}
                        onChange={setMergeSource}
                      />
                      <CustomSelect
                        ariaLabel="Target number to keep"
                        value={mergeTarget || mergeCallContacts[1]?.number || ''}
                        variant="inset"
                        fullWidth
                        searchable
                        searchPlaceholder="Search target..."
                        options={mergeCallContacts.map((c) => ({
                          value: c.number,
                          label: `Into: ${formatDisplayNameOrPhone(c.name, c.number)}`,
                          sublabel: c.number,
                        }))}
                        onChange={(val) => {
                          setMergeTarget(val);
                          const found = mergeCallContacts.find((c) => c.number === val);
                          if (found && found.name !== found.number) setMergeName(found.name);
                        }}
                      />
                      <input
                        type="text"
                        value={mergeName}
                        onChange={(e) => setMergeName(e.target.value)}
                        placeholder="Unified contact name"
                        className="rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2.5 text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0]"
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {(() => {
                        const src = mergeSource || mergeCallContacts[0]?.number || '';
                        const tgt = mergeTarget || mergeCallContacts[1]?.number || '';
                        const srcEntry = mergeCallContacts.find((c) => c.number === src);
                        return (
                          <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                            {src && tgt && src !== tgt && srcEntry
                              ? `Moves ${srcEntry.count} call${srcEntry.count === 1 ? '' : 's'} into ${tgt}`
                              : 'Select two different numbers to combine'}
                          </p>
                        );
                      })()}
                      <button
                        type="button"
                        disabled={
                          (mergeSource || mergeCallContacts[0]?.number) ===
                          (mergeTarget || mergeCallContacts[1]?.number)
                        }
                        onClick={() => {
                          const src = mergeSource || mergeCallContacts[0]?.number || '';
                          const tgt = mergeTarget || mergeCallContacts[1]?.number || '';
                          if (!src || !tgt || src === tgt) return;
                          mergeContacts(src, tgt, mergeName);
                          setMergeSource('');
                          setMergeTarget('');
                          setMergeName('');
                        }}
                        className="min-h-[42px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-40 text-xs font-semibold text-white whitespace-nowrap"
                      >
                        Merge contact history
                      </button>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Collapsible Unsaved Frequent Callers (3+ calls, not yet in Saved Contacts) */}
      {unsavedFrequentCallers.length > 0 && (
        <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden">
          <button
            type="button"
            aria-expanded={unsavedOpen}
            aria-controls={unsavedDrawerId}
            onClick={() => {
              triggerHaptic('tap');
              setUnsavedOpen((prev) => !prev);
            }}
            className="w-full min-h-[52px] px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#EEF2F6]/60 dark:hover:bg-[var(--dark-elevated)]/60 transition-colors"
          >
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#08246B] dark:text-white tabular-nums">
                Unsaved frequent callers ({unsavedFrequentCallers.length})
              </p>
              <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                Unnamed numbers with 3+ calls · Tap to quick-tag or save
              </p>
            </div>
            <ChevronDown
              size={16}
              className={`text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0 transition-transform duration-150 ${
                unsavedOpen ? 'rotate-180 text-[#FF6A00]' : ''
              }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {unsavedOpen && (
              <motion.div
                id={unsavedDrawerId}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.1 : 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="overflow-hidden border-t border-[#DDE4EA] dark:border-[var(--dark-border)]"
              >
                <div className="divide-y divide-[#DDE4EA] dark:divide-[var(--dark-border)] px-4">
                  {(showAllUnsaved
                    ? unsavedFrequentCallers
                    : unsavedFrequentCallers.slice(0, 6)
                  ).map((caller) => {
                    const carrierLabel =
                      caller.carrier === 'ETC'
                        ? 'Ethio Telecom'
                        : caller.carrier === 'SFC'
                          ? 'Safaricom'
                          : 'Other';
                    const headline = caller.callerNameHint
                      ? `${caller.callerNameHint} · ${caller.number}`
                      : caller.number;
                    return (
                      <div
                        key={caller.key}
                        className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                      >
                        <button
                          type="button"
                          onClick={() => onSelectContact(caller.number)}
                          className="min-w-0 text-left flex-1"
                        >
                          <p className="text-xs font-semibold text-[#08246B] dark:text-white truncate tabular-nums">
                            {headline}
                          </p>
                          <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                            {caller.totalCalls} calls · {carrierLabel}
                            {caller.totalDuration > 0
                              ? ` · ${formatDuration(caller.totalDuration)}`
                              : ''}
                            {` · Last ${formatDateTime(caller.lastTimestamp)}`}
                          </p>
                        </button>

                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                          {UNSAVED_QUICK_TAGS.map((quickTag) => (
                            <button
                              key={quickTag}
                              type="button"
                              onClick={() => handleQuickTagUnsaved(caller, quickTag)}
                              className={`min-h-[34px] px-2.5 rounded-lg border text-xs font-semibold whitespace-nowrap active:scale-[0.97] transition-transform duration-150 ${
                                quickTag === 'Spam'
                                  ? 'border-[#EF4444]/40 text-[#DC2626] dark:text-[#F87171] hover:bg-[#EF4444]/10'
                                  : 'border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]'
                              }`}
                            >
                              {quickTag}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              triggerHaptic('tap');
                              setPrefillContact({
                                number: caller.number,
                                name: caller.callerNameHint || undefined,
                              });
                              setAddOpen(true);
                            }}
                            className="min-h-[34px] px-2.5 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold whitespace-nowrap flex items-center gap-1 active:scale-[0.97] transition-transform duration-150"
                          >
                            <UserPlus size={12} />
                            Save
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {unsavedFrequentCallers.length > 6 && (
                  <div className="px-4 py-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        triggerHaptic('tap');
                        setShowAllUnsaved((prev) => !prev);
                      }}
                      className="min-h-[36px] px-3 text-xs font-semibold text-[#FF6A00] hover:underline tabular-nums"
                    >
                      {showAllUnsaved
                        ? 'Show fewer'
                        : `Show all ${unsavedFrequentCallers.length} unsaved callers`}
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Contact List / Empty State */}
      {allSavedGroups.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center mx-auto">
            <Users size={22} />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h3 className="text-base font-semibold text-[#08246B] dark:text-white">
              No saved contacts yet
            </h3>
            <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
              Save contacts here with birthdays, tags, and notes so you can schedule calls or send Ethiopian holiday wishes anytime.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setAddOpen(true)}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white whitespace-nowrap"
            >
              Add first contact
            </button>
          </div>
        </div>
      ) : filteredContacts.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-6 text-center">
          <p className="text-sm text-[#8A93A0] dark:text-[var(--dark-text-muted)]">
            No saved contacts match your current search or filter.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="relative rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden">
            {visibleContacts.map((group) => {
              const profile = group.primary;
              const linkedCount = group.profiles.length;
              const birthdayProfile = group.profiles.find((p) => Boolean(p.birthday)) ?? profile;
              const eventsCount = group.profiles.reduce((sum, p) => sum + p.events.length, 0);
              const bdayDays = birthdayProfile.birthday
                ? daysUntilAnnualDate(
                    birthdayProfile.birthday.month,
                    birthdayProfile.birthday.day,
                    birthdayProfile.birthday.calendar,
                  )
                : null;

              const bdayLabel = birthdayProfile.birthday
                ? birthdayProfile.birthday.calendar === 'ethiopian'
                  ? `${getEthiopianMonthName(birthdayProfile.birthday.month, 'english')} ${birthdayProfile.birthday.day} EC`
                  : `${birthdayProfile.birthday.month}/${birthdayProfile.birthday.day} GC`
                : null;
              const contactStatus = group.profiles
                .map((p) => contactStatuses[p.key])
                .filter(Boolean)
                .sort(
                  (a, b) =>
                    Number(b.hasDaySpecialRecognition || b.hasSpecialRecognition) -
                      Number(a.hasDaySpecialRecognition || a.hasSpecialRecognition) ||
                    b.currentStreak - a.currentStreak ||
                    b.totalTalkSeconds - a.totalTalkSeconds ||
                    b.earnedDayBadgesCount +
                      b.earnedBadgesCount -
                      (a.earnedDayBadgesCount + a.earnedBadgesCount) ||
                    b.contactScore - a.contactScore,
                )[0];
              const hasStatusMeta =
                contactStatus &&
                (contactStatus.currentStreak > 0 ||
                  contactStatus.totalTalkSeconds > 0 ||
                  contactStatus.contactScore > 0);

              const displayNote =
                cleanContactNote(profile.notes) ||
                group.profiles.map((p) => cleanContactNote(p.notes)).find(Boolean) ||
                '';
              const displayTag =
                profile.tag || group.profiles.map((p) => p.tag).find(Boolean) || '';
              const handleOpenWish = () => {
                triggerHaptic('tap');
                const isBirthdaySoon = bdayDays !== null && bdayDays <= 7;
                openWishComposer({
                  contactKey: profile.key,
                  contactName: profile.name || profile.number,
                  contactNumber: profile.number,
                  tag: displayTag,
                  telegramUsername: profile.telegramUsername,
                  instagramUsername: profile.instagramUsername,
                  occasionType: isBirthdaySoon
                    ? 'birthday'
                    : upcomingHoliday
                      ? 'holiday'
                      : 'reconnect',
                  occasionKey: isBirthdaySoon
                    ? 'birthday'
                    : upcomingHoliday
                      ? upcomingHoliday.key
                      : 'reconnect',
                  occasionName: isBirthdaySoon
                    ? 'Birthday'
                    : upcomingHoliday
                      ? upcomingHoliday.name
                      : 'Check-in',
                });
              };
              const isCompactLayout = savedContactsLayout === 'compact';
              const totalContactBadges = contactStatus
                ? contactStatus.earnedDayBadgesCount + contactStatus.earnedBadgesCount
                : 0;
              const hasAnySpecial = Boolean(
                contactStatus &&
                  (contactStatus.hasDaySpecialRecognition || contactStatus.hasSpecialRecognition),
              );
              const statusSummary = hasStatusMeta
                ? contactStatus.hasDaySpecialRecognition && contactStatus.hasSpecialRecognition
                  ? '★ 1+ mo · 3+ hrs'
                  : contactStatus.hasDaySpecialRecognition
                    ? '★ 1+ mo Special'
                    : contactStatus.hasSpecialRecognition
                      ? '★ 3+ hrs Special'
                      : contactStatus.currentStreak > 0 && contactStatus.currentTierLabel
                        ? `${contactStatus.currentStreak}d · ${contactStatus.currentTierLabel}`
                        : contactStatus.currentStreak > 0
                          ? `${contactStatus.currentStreak}d streak`
                          : contactStatus.currentTierLabel
                            ? `${contactStatus.currentTierLabel} tier`
                            : contactStatus.totalTalkSeconds > 0
                              ? formatDuration(contactStatus.totalTalkSeconds)
                              : `${contactStatus.contactScore} pts`
                : null;
              const statusTone = hasAnySpecial
                ? 'text-amber-600 dark:text-amber-400'
                : contactStatus && (contactStatus.currentStreak >= 3 || totalContactBadges > 0)
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-[#FF6A00]';
              const handleDirectDial = (phoneNumber: string) => {
                triggerHaptic('tap');
                const cleaned = phoneNumber.replace(/[^\d+*#]/g, '');
                if (!cleaned) return;
                window.location.href = `tel:${cleaned}`;
              };

              return (
                <div
                  key={group.id}
                  className={
                    isCompactLayout
                      ? 'px-3.5 py-3 flex items-center justify-between gap-2.5 bg-white dark:bg-[var(--dark-surface)] border-b border-[#DDE4EA] dark:border-[var(--dark-border)] last:border-b-0'
                      : 'px-4 py-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-2.5 bg-white dark:bg-[var(--dark-surface)] border-b border-[#DDE4EA] dark:border-[var(--dark-border)] last:border-b-0'
                  }
                >
                  <div className="min-w-0 flex-1 space-y-2">
                    <button
                      type="button"
                      onClick={() => onSelectContact(profile.number)}
                      className="w-full flex items-start gap-3 min-w-0 text-left touch-manipulation"
                    >
                      <ContactAvatar
                        name={profile.name}
                        number={profile.number}
                        size="md"
                        className="mt-0.5 shrink-0"
                      />
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="text-sm font-semibold text-[#08246B] dark:text-white break-words">
                            {formatDisplayNameOrPhone(profile.name, profile.number)}
                          </span>
                          {statusSummary && (
                            <span className={`text-[11px] font-semibold font-mono tabular-nums shrink-0 ${statusTone}`}>
                              · {statusSummary}
                            </span>
                          )}
                          {displayTag && (
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#FF6A00] shrink-0">
                              <Tag size={11} className="shrink-0" />
                              <span>{displayTag}</span>
                            </span>
                          )}
                        </div>

                        {(linkedCount === 1 || isCompactLayout) && (
                          <p className="text-xs font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] break-words">
                            {linkedCount === 1
                              ? `${profile.number} · ${detectCarrier(profile.number)}`
                              : `${profile.number} · ${detectCarrier(profile.number)} · +${linkedCount - 1} more`}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] tabular-nums">
                          {bdayLabel && bdayDays !== null && (
                            <span className="inline-flex items-center gap-1 text-[#FF6A00] font-medium">
                              <Cake size={12} />
                              {bdayLabel} ({bdayDays === 0 ? 'Today!' : `in ${bdayDays}d`})
                            </span>
                          )}
                          {eventsCount > 0 && (
                            <span>
                              {bdayLabel ? '· ' : ''}
                              {eventsCount} event{eventsCount === 1 ? '' : 's'}
                            </span>
                          )}
                          {group.totalCalls > 0 ? (
                            <span>
                              {bdayLabel || eventsCount > 0 ? '· ' : ''}
                              {group.totalCalls} call{group.totalCalls === 1 ? '' : 's'} ({formatDuration(group.totalDuration)})
                            </span>
                          ) : (
                            <span>
                              {bdayLabel || eventsCount > 0 ? '· ' : ''}
                              No calls logged yet
                            </span>
                          )}
                          {hasStatusMeta && totalContactBadges > 0 && (
                            <span className="text-[#8A93A0] dark:text-[var(--dark-text-muted)] font-mono tabular-nums">
                              · {totalContactBadges} badge{totalContactBadges === 1 ? '' : 's'}
                            </span>
                          )}
                        </div>

                        {displayNote && (
                          <p className="text-[11px] leading-relaxed text-[#8A93A0] dark:text-[var(--dark-text-muted)] break-words">
                            {displayNote}
                          </p>
                        )}
                      </div>
                    </button>

                    {!isCompactLayout && linkedCount > 1 && (
                      <div className="pl-12">
                        <div className="divide-y divide-[#DDE4EA]/80 dark:divide-[var(--dark-border)] rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden">
                          {group.profiles.map((p, idx) => {
                            const carrier = detectCarrier(p.number);
                            const carrierTone =
                              carrier === 'ETC'
                                ? 'text-[#FF6A00]'
                                : carrier === 'SFC'
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : 'text-[#4FA3F7]';
                            return (
                              <div
                                key={p.key}
                                className="px-2.5 py-1.5 flex items-center justify-between gap-2"
                              >
                                <button
                                  type="button"
                                  onClick={() => onSelectContact(p.number)}
                                  className="min-w-0 flex-1 flex items-center gap-2 text-left py-1 touch-manipulation"
                                >
                                  <span className={`text-[11px] font-bold uppercase tracking-wide shrink-0 ${carrierTone}`}>
                                    {carrier}
                                  </span>
                                  <span className="text-xs font-mono tabular-nums text-[#08246B] dark:text-white truncate">
                                    {p.number}
                                  </span>
                                  <span
                                    className={`text-[10px] font-semibold shrink-0 ${
                                      idx === 0
                                        ? 'text-[#FF6A00]'
                                        : 'text-[#8A93A0] dark:text-[var(--dark-text-muted)]'
                                    }`}
                                  >
                                    {idx === 0 ? 'Primary' : 'Secondary'}
                                  </span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDirectDial(p.number)}
                                  aria-label={`Call ${p.number}`}
                                  className="min-h-[34px] px-2.5 py-1 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] hover:bg-[#FF6A00] hover:text-white text-[11px] font-semibold inline-flex items-center gap-1 shrink-0 transition-colors touch-manipulation"
                                >
                                  <Phone size={11} />
                                  <span>Call</span>
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {isCompactLayout ? (
                    <div className="shrink-0 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handleOpenWish}
                        title="Wish"
                        aria-label={`Send wish to ${profile.name || profile.number}`}
                        className="w-9 h-9 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/10 flex items-center justify-center transition-colors touch-manipulation"
                      >
                        <FlaticonIcon name="fi-rr-gift" className="text-[14px] text-[#FF6A00]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          triggerHaptic('tap');
                          setScheduleTarget(profile);
                        }}
                        title="Schedule"
                        aria-label={`Schedule call with ${profile.name || profile.number}`}
                        className="w-9 h-9 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/10 flex items-center justify-center transition-colors touch-manipulation"
                      >
                        <Clock size={14} className="text-[#FF6A00]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectContact(profile.number)}
                        title="Details"
                        aria-label={`View ${profile.name || profile.number} details`}
                        className="w-9 h-9 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] flex items-center justify-center transition-colors touch-manipulation"
                      >
                        <User size={14} className="text-[#FF6A00]" />
                      </button>
                    </div>
                  ) : (
                    <div className="w-full sm:w-auto min-w-0 flex flex-wrap items-center gap-1.5 sm:pl-2">
                      <button
                        type="button"
                        onClick={handleOpenWish}
                        className="min-h-[36px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 whitespace-nowrap shrink-0 touch-manipulation"
                      >
                        <FlaticonIcon name="fi-rr-gift" className="text-[13px] text-[#FF6A00]" />
                        Wish
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          triggerHaptic('tap');
                          setScheduleTarget(profile);
                        }}
                        className="min-h-[36px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 whitespace-nowrap shrink-0 touch-manipulation"
                      >
                        <Clock size={13} className="text-[#FF6A00]" />
                        Schedule
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectContact(profile.number)}
                        aria-label={`View ${profile.name || profile.number} details`}
                        className="min-h-[36px] px-3 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center gap-1.5 whitespace-nowrap shrink-0 touch-manipulation"
                      >
                        <User size={13} className="text-[#FF6A00]" />
                        Details
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {hasMoreContacts && (
            <div ref={loadMoreRef} className="flex items-center justify-center pt-1">
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('tap');
                  setVisibleCount((prev) => prev + CONTACTS_PAGE_SIZE);
                }}
                className="min-h-[40px] px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] tabular-nums"
              >
                Show more ({filteredContacts.length - visibleContacts.length} remaining)
              </button>
            </div>
          )}
        </div>
      )}

      <SavedContactFormModal
        open={addOpen}
        initialNumber={prefillContact?.number}
        initialName={prefillContact?.name}
        onClose={() => {
          setAddOpen(false);
          setPrefillContact(null);
        }}
      />
      <QuickScheduleModal contact={scheduleTarget} onClose={() => setScheduleTarget(null)} />
    </div>
  );
}
