import { memo, useState, useEffect, useMemo, useRef } from 'react';
import {
  Briefcase,
  Star,
  Search,
  Plus,
  Edit3,
  Share2,
  Phone,
  Send,
  MessageCircle,
  Mail,
  ExternalLink,
  MapPin,
  CheckCircle2,
  Trash2,
  X,
  ArrowLeft,
  ArrowRight,
  Check,
  Upload,
  User,
  FileText,
  Bookmark,
  ShieldCheck,
  Sparkles,
  Laptop,
  Crop,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  LayoutGrid,
  List,
  CheckCheck,
} from 'lucide-react';
import {
  subscribePublishedCareerProfiles,
  fetchMyCareerProfile,
  saveCareerProfile,
  setCareerProfileVerified,
  rateCareerProfile,
  subscribeProfileRatings,
  sendCareerMessage,
  subscribeCareerMessages,
  markCareerMessageRead,
  deleteCareerMessage,
} from '@/src/lib/career';
import type {
  CareerAvailability,
  CareerExperience,
  CareerMessage,
  CareerProfile,
  CareerRatingRecord,
  CareerWorkMode,
} from '@/src/types/call';
import { areActiveTabPropsEqual } from '@/src/lib/tabPerformance';
import type { CallsContextValue } from '@/src/store/CallsContext';
import { useNotice, useI18n, useAuth, useBroadcasts } from '@/src/store/callsSlices';
import { CustomSelect } from '@/src/components/CustomSelect';
import {
  getCategoryQuickSkills,
  suggestCareerSkills,
  computeSquareCropGeometry,
  computeSourceCropRect,
} from '@/src/lib/careerSkills';
import {
  buildCareerChatThreads,
  buildCareerShareText,
  filterCareerChatThreads,
  formatChatTimestamp,
  DEFAULT_CHAT_SUBJECT,
  type CareerChatFilter,
  type CareerChatPeer,
} from '@/src/lib/careerChat';
import { APP_TELEGRAM_URL } from '@/src/lib/appInfo';

import type { UiStringKey } from '@/src/lib/i18n';
import {
  GUEST_DEMO_UID,
  buildGuestCareerMessages,
  buildGuestCareerProfiles,
  buildGuestCareerRatings,
} from '@/src/lib/careerGuestDemo';

const CAREER_CATEGORIES = [
  'All',
  'Design & Creative',
  'Software & Tech',
  'Business & Finance',
  'Marketing & Media',
  'Engineering & Trades',
  'Education & Consulting',
];

const CAREER_CATEGORY_KEY_MAP: Record<string, UiStringKey> = {
  All: 'common.all',
  'Design & Creative': 'career.catDesign',
  'Software & Tech': 'career.catTech',
  'Business & Finance': 'career.catBusiness',
  'Marketing & Media': 'career.catMarketing',
  'Engineering & Trades': 'career.catEngineering',
  'Education & Consulting': 'career.catEducation',
};

function getCareerCategoryLabel(
  category: string,
  t: (key: UiStringKey, vars?: Record<string, string | number>) => string,
): string {
  const key = CAREER_CATEGORY_KEY_MAP[category];
  return key ? t(key) : category;
}

const ETHIOPIAN_CITIES = [
  'Addis Ababa',
  'Hawassa',
  'Bahir Dar',
  'Adama',
  'Dire Dawa',
  'Mekelle',
  'Gondar',
  'Jimma',
  'Remote',
];

const SAVED_CAREER_PROFILES_KEY = 'callanalyzer.careerSaved.v1';
const CAREER_GRID_COLS_KEY = 'callanalyzer.careerGridCols.v1';

function loadSavedCareerUids(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SAVED_CAREER_PROFILES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function loadCareerGridCols(): '2' | '1' {
  if (typeof window === 'undefined') return '2';
  try {
    return window.localStorage.getItem(CAREER_GRID_COLS_KEY) === '1' ? '1' : '2';
  } catch {
    return '2';
  }
}

function computeProfileCompleteness(p: CareerProfile): { pct: number; nextHint: string } {
  let score = 0;
  const missing: string[] = [];

  if (p.name.trim() && p.title.trim() && p.bio.trim()) score += 30;
  else missing.push('bio & title');

  if (p.photoURL && p.photoURL.trim()) score += 15;
  else missing.push('a profile photo');

  if ((p.skills?.length ?? 0) >= 2) score += 15;
  else missing.push('2+ skill tags');

  if (p.portfolioLinks.length >= 1) score += 15;
  else missing.push('a portfolio link');

  if (p.experience.length >= 1) score += 15;
  else missing.push('work experience');

  const hasContact = Boolean(
    p.contacts?.phone || p.contacts?.telegram || p.contacts?.whatsapp || p.contacts?.email,
  );
  if (hasContact) score += 10;
  else missing.push('a contact channel');

  return {
    pct: Math.min(100, score),
    nextHint: missing.length > 0 ? `Add ${missing.slice(0, 2).join(' & ')} to stand out` : 'Profile complete!',
  };
}

function AvailabilityBadge({
  availability = 'available',
  label,
  compact = false,
}: {
  availability?: CareerAvailability;
  label: string;
  compact?: boolean;
}) {
  const styles: Record<CareerAvailability, { dot: string; pill: string }> = {
    available: {
      dot: 'bg-emerald-500',
      pill: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    },
    freelance: {
      dot: 'bg-amber-500',
      pill: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25',
    },
    busy: {
      dot: 'bg-slate-400',
      pill: 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20',
    },
  };
  const cfg = styles[availability] ?? styles.available;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-lg border font-semibold whitespace-nowrap ${
        compact ? 'px-1.5 py-0.5 text-[9px] sm:text-[10px]' : 'px-2 py-0.5 text-[10px]'
      } ${cfg.pill}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${cfg.dot}`} />
      <span className="truncate">{label}</span>
    </span>
  );
}

function CareerAvatar({
  photoURL,
  name,
  className = "w-10 h-10 rounded-xl",
  textClassName = "text-base",
}: {
  photoURL?: string;
  name: string;
  className?: string;
  textClassName?: string;
}) {
  const [imgError, setImgError] = useState(false);
  useEffect(() => {
    setImgError(false);
  }, [photoURL]);

  const validUrl = photoURL && typeof photoURL === 'string' && (photoURL.startsWith('http://') || photoURL.startsWith('https://') || photoURL.startsWith('data:image/'));

  if (validUrl && !imgError) {
    return (
      <img
        src={photoURL}
        alt={name}
        onError={() => setImgError(true)}
        className={`${className} object-cover shrink-0 border border-[#DDE4EA] dark:border-[var(--dark-border)]`}
      />
    );
  }

  return (
    <div className={`${className} bg-[#08246B]/10 dark:bg-white/10 text-[#08246B] dark:text-white font-bold flex items-center justify-center shrink-0 ${textClassName}`}>
      {name ? name.charAt(0).toUpperCase() : 'U'}
    </div>
  );
}

type CareerTabProps = {
  isActive?: boolean;
};

type CareerContextSlice = Pick<
  CallsContextValue,
  | 'authUser'
  | 'isTelegramSession'
  | 'connectGoogleFromTelegram'
  | 'isAdmin'
  | 'isGuest'
  | 't'
  | 'showNotice'
  | 'openAuthPrompt'
  | 'pendingCareerChatPeer'
  | 'setPendingCareerChatPeer'
>;

export const CareerTab = memo(function CareerTab({ isActive = true }: CareerTabProps) {
  const { showNotice } = useNotice();
  const { t } = useI18n();
  const {
    authUser,
    isTelegramSession,
    connectGoogleFromTelegram,
    isAdmin,
    isGuest,
    openAuthPrompt,
  } = useAuth();
  const { pendingCareerChatPeer, setPendingCareerChatPeer } = useBroadcasts();

  return (
    <CareerTabContent
      isActive={isActive}
      authUser={authUser}
      isTelegramSession={isTelegramSession}
      connectGoogleFromTelegram={connectGoogleFromTelegram}
      isAdmin={isAdmin}
      isGuest={isGuest}
      t={t}
      showNotice={showNotice}
      openAuthPrompt={openAuthPrompt}
      pendingCareerChatPeer={pendingCareerChatPeer}
      setPendingCareerChatPeer={setPendingCareerChatPeer}
    />
  );
});

const CareerTabContent = memo(function CareerTabContent({
  isActive: _isActive,
  authUser,
  isTelegramSession,
  connectGoogleFromTelegram,
  isAdmin,
  isGuest,
  t,
  showNotice,
  openAuthPrompt,
  pendingCareerChatPeer,
  setPendingCareerChatPeer,
}: { isActive: boolean } & CareerContextSlice) {
  const isVerifiedSignedIn = Boolean(authUser && authUser.emailVerified && !isGuest);
  const activeUid = isVerifiedSignedIn ? authUser!.uid : isGuest ? GUEST_DEMO_UID : null;

  const [profiles, setProfiles] = useState<CareerProfile[]>([]);
  const [guestRatingsByUid, setGuestRatingsByUid] = useState<Record<string, CareerRatingRecord[]>>({});
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCity, setSelectedCity] = useState('All');
  const [selectedWorkMode, setSelectedWorkMode] = useState<'all' | CareerWorkMode>('all');
  const [selectedAvailability, setSelectedAvailability] = useState<'all' | CareerAvailability>('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [savedUids, setSavedUids] = useState<string[]>(() => loadSavedCareerUids());
  const [gridCols, setGridCols] = useState<'2' | '1'>(() => loadCareerGridCols());
  const [sortBy, setSortBy] = useState<'rating' | 'newest' | 'verified'>('rating');

  const handleSetGridCols = (cols: '2' | '1') => {
    setGridCols(cols);
    try {
      window.localStorage.setItem(CAREER_GRID_COLS_KEY, cols);
    } catch {
      // Ignore storage quota errors
    }
  };

  const [myProfile, setMyProfile] = useState<CareerProfile | null>(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [viewProfileUid, setViewProfileUid] = useState<string | null>(null);
  const [messages, setMessages] = useState<CareerMessage[]>([]);
  const [messagesModalOpen, setMessagesModalOpen] = useState(false);
  const [activeChatPeer, setActiveChatPeer] = useState<CareerChatPeer | null>(null);

  const openChatWithPeer = (peer: CareerChatPeer) => {
    if (!isVerifiedSignedIn && !isGuest) {
      if (isTelegramSession) {
        void connectGoogleFromTelegram();
      } else {
        openAuthPrompt('signin');
      }
      return;
    }
    setActiveChatPeer(peer);
    setMessagesModalOpen(true);
  };

  useEffect(() => {
    if (!pendingCareerChatPeer) return;
    const target =
      profiles.find((p) => p.uid === pendingCareerChatPeer.uid) ??
      (myProfile?.uid === pendingCareerChatPeer.uid ? myProfile : undefined);
    setActiveChatPeer({
      uid: pendingCareerChatPeer.uid,
      name: target?.name || pendingCareerChatPeer.name,
      photoURL: target?.photoURL,
      title: target?.title,
    });
    setMessagesModalOpen(true);
    setPendingCareerChatPeer(null);
  }, [pendingCareerChatPeer, profiles, myProfile, setPendingCareerChatPeer]);

  useEffect(() => {
    if (isGuest) {
      setProfiles(buildGuestCareerProfiles());
      setMessages(buildGuestCareerMessages());
      setGuestRatingsByUid(buildGuestCareerRatings());
      setMyProfile(null);
      setLoading(false);
      return;
    }

    if (!isVerifiedSignedIn || !authUser) {
      setProfiles([]);
      setMyProfile(null);
      setMessages([]);
      setGuestRatingsByUid({});
      setLoading(false);
      return;
    }

    setLoading(true);
    let cancelled = false;
    const unsubProfiles = subscribePublishedCareerProfiles(
      (list) => {
        if (!cancelled) {
          setProfiles(list);
          setLoading(false);
        }
      },
      () => {
        if (!cancelled) setLoading(false);
      },
    );

    fetchMyCareerProfile(authUser.uid).then((p) => {
      if (!cancelled) setMyProfile(p);
    });

    const unsubMsg = subscribeCareerMessages((list) => {
      if (!cancelled) setMessages(list);
    });

    return () => {
      cancelled = true;
      unsubProfiles();
      unsubMsg();
    };
  }, [authUser, isGuest, isVerifiedSignedIn]);

  const savedUidSet = useMemo(() => new Set(savedUids), [savedUids]);

  const toggleSavedUid = (uid: string) => {
    setSavedUids((prev) => {
      const exists = prev.includes(uid);
      const next = exists ? prev.filter((id) => id !== uid) : [...prev, uid];
      try {
        window.localStorage.setItem(SAVED_CAREER_PROFILES_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      showNotice(exists ? 'Removed from saved talents.' : 'Saved to your talent shortlist!', 'success');
      return next;
    });
  };

  // Merge user's own draft profile into directory view so they can preview & edit it easily
  const allVisibleProfiles = useMemo(() => {
    if (!myProfile) return profiles;
    const exists = profiles.some((p) => p.uid === myProfile.uid);
    return exists ? profiles : [myProfile, ...profiles];
  }, [profiles, myProfile]);

  const viewProfile = useMemo(() => {
    if (!viewProfileUid) return null;
    return allVisibleProfiles.find((p) => p.uid === viewProfileUid) ?? null;
  }, [allVisibleProfiles, viewProfileUid]);

  const unreadCount = useMemo(() => {
    if (!activeUid) return 0;
    return messages.filter((m) => m.recipientUid === activeUid && !m.read).length;
  }, [messages, activeUid]);

  const availabilityLabel = (a?: CareerAvailability) => {
    if (a === 'freelance') return t('career.availFreelance');
    if (a === 'busy') return t('career.availBusy');
    return t('career.availAvailable');
  };

  const workModeLabel = (m?: CareerWorkMode) => {
    if (m === 'onsite') return t('career.modeOnsite');
    if (m === 'remote') return t('career.modeRemote');
    return t('career.modeHybrid');
  };

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    selectedCity !== 'All' ||
    selectedWorkMode !== 'all' ||
    selectedAvailability !== 'all' ||
    savedOnly ||
    Boolean(searchQuery.trim());

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedCity('All');
    setSelectedWorkMode('all');
    setSelectedAvailability('all');
    setSavedOnly(false);
  };

  const filteredProfiles = useMemo(() => {
    let result = [...allVisibleProfiles];
    if (savedOnly) {
      result = result.filter((p) => savedUidSet.has(p.uid));
    }
    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());
    }
    if (selectedCity !== 'All') {
      const cityLower = selectedCity.toLowerCase();
      result = result.filter((p) => (p.location || '').toLowerCase().includes(cityLower));
    }
    if (selectedWorkMode !== 'all') {
      result = result.filter((p) => (p.workMode || 'hybrid') === selectedWorkMode);
    }
    if (selectedAvailability !== 'all') {
      result = result.filter((p) => (p.availability || 'available') === selectedAvailability);
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.title.toLowerCase().includes(q) ||
          p.bio.toLowerCase().includes(q) ||
          (p.location && p.location.toLowerCase().includes(q)) ||
          (p.skills && p.skills.some((s) => s.toLowerCase().includes(q))),
      );
    }
    if (sortBy === 'verified') {
      result.sort(
        (a, b) =>
          Number(Boolean(b.verified)) - Number(Boolean(a.verified)) ||
          b.ratingAvg - a.ratingAvg ||
          b.ratingCount - a.ratingCount,
      );
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.ratingAvg - a.ratingAvg || b.ratingCount - a.ratingCount);
    } else {
      result.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
    }
    return result;
  }, [
    allVisibleProfiles,
    savedOnly,
    savedUidSet,
    selectedCategory,
    selectedCity,
    selectedWorkMode,
    selectedAvailability,
    searchQuery,
    sortBy,
  ]);

  const myCompleteness = useMemo(
    () => (myProfile ? computeProfileCompleteness(myProfile) : null),
    [myProfile],
  );

  const handleOpenCreateOrEdit = () => {
    if (!isVerifiedSignedIn && !isGuest) {
      if (isTelegramSession) {
        void connectGoogleFromTelegram();
      } else {
        openAuthPrompt('signin');
      }
      return;
    }
    setEditModalOpen(true);
  };

  return (
    <div className="space-y-4 pb-20">
      {/* Top Header & Search Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-[#08246B] to-[#123896] text-white p-4 sm:p-5 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/10 text-[11px] font-semibold backdrop-blur-sm">
            <Briefcase size={12} className="text-[#FF6A00]" />
            {t('career.eyebrow')}
          </div>
          <h1 className="text-lg sm:text-xl font-bold tracking-tight">
            {t('career.title')}
          </h1>
          <p className="text-xs text-slate-200 max-w-lg">
            {t('career.subtitle')}
          </p>
        </div>

        <div className="w-full md:w-auto flex items-center justify-between gap-2.5 pt-1 md:pt-0 shrink-0">
          {isVerifiedSignedIn || isGuest ? (
            <button
              type="button"
              onClick={() => {
                setActiveChatPeer(null);
                setMessagesModalOpen(true);
              }}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-white/12 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold flex items-center gap-1.5 backdrop-blur-sm transition-colors relative whitespace-nowrap"
            >
              <MessageCircle size={15} className="text-[#FF6A00]" />
              {t('career.messages')}
              {unreadCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF6A00] text-[10px] font-mono tabular-nums font-bold text-white shadow flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={handleOpenCreateOrEdit}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1.5 shadow-md transition-colors whitespace-nowrap ml-auto md:ml-0"
          >
            {myProfile ? <Edit3 size={14} /> : <Plus size={14} />}
            {myProfile ? t('career.editProfile') : t('career.createProfile')}
          </button>
        </div>
      </div>

      {/* Profile Completeness Meter (for signed-in user with < 100% profile) */}
      {myProfile && myCompleteness && myCompleteness.pct < 100 && (
        <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-bold text-[#08246B] dark:text-white inline-flex items-center gap-1.5">
                <Sparkles size={14} className="text-[#FF6A00]" />
                {t('career.profileStrength', { pct: myCompleteness.pct })}
              </span>
              <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate">
                {myCompleteness.nextHint}
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#EEF2F6] dark:bg-[var(--dark-elevated)] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#FF6A00] transition-all duration-300"
                style={{ width: `${myCompleteness.pct}%` }}
              />
            </div>
          </div>
          <button
            type="button"
            onClick={handleOpenCreateOrEdit}
            className="min-h-[34px] px-3.5 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] hover:bg-[#FF6A00] hover:text-white text-xs font-semibold transition-colors shrink-0"
          >
            {t('career.completeProfile')}
          </button>
        </div>
      )}

      {/* Search & Smart Filters Bar */}
      <div className="bg-white dark:bg-[var(--dark-surface)] p-3.5 rounded-2xl border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A93A0]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('career.searchPlaceholder')}
              className="w-full min-h-[42px] pl-10 pr-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 min-w-0">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setSavedOnly((v) => !v)}
                className={`min-h-[42px] px-3 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-colors ${
                  savedOnly
                    ? 'bg-[#FF6A00] text-white border-[#FF6A00]'
                    : 'bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]'
                }`}
              >
                <Bookmark size={14} className={savedOnly ? 'fill-white' : ''} />
                <span>{t('career.savedOnly')}</span>
                {savedUids.length > 0 && (
                  <span className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md ${savedOnly ? 'bg-white/20 text-white' : 'bg-[#FFF0E6] dark:bg-[#FF6A00]/20 text-[#FF6A00]'}`}>
                    {savedUids.length}
                  </span>
                )}
              </button>

              <CustomSelect
                value={sortBy}
                options={[
                  { value: 'rating', label: t('career.sortTopRated') },
                  { value: 'verified', label: t('career.sortVerified') },
                  { value: 'newest', label: t('career.sortNewest') },
                ]}
                onChange={(v) => setSortBy(v as 'rating' | 'newest' | 'verified')}
                ariaLabel="Sort profiles"
              />
            </div>

            <div
              className="inline-flex items-center p-1 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shrink-0"
              role="group"
              aria-label="Directory layout"
            >
              <button
                type="button"
                onClick={() => handleSetGridCols('2')}
                title={t('career.layoutGrid2')}
                aria-label={t('career.layoutGrid2')}
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                  gridCols === '2'
                    ? 'bg-[#08246B] dark:bg-[#FF6A00] text-white shadow-sm'
                    : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                }`}
              >
                <LayoutGrid size={14} />
              </button>
              <button
                type="button"
                onClick={() => handleSetGridCols('1')}
                title={t('career.layoutList1')}
                aria-label={t('career.layoutList1')}
                className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                  gridCols === '1'
                    ? 'bg-[#08246B] dark:bg-[#FF6A00] text-white shadow-sm'
                    : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                }`}
              >
                <List size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* City, Work Mode & Availability Filter Strip */}
        <div className="flex flex-wrap items-center gap-2">
          <CustomSelect
            value={selectedCity}
            options={[
              { value: 'All', label: t('career.allCities') },
              ...ETHIOPIAN_CITIES.map((city) => ({ value: city, label: city })),
            ]}
            onChange={(v) => setSelectedCity(v)}
            ariaLabel="Filter by city"
          />

          <CustomSelect
            value={selectedWorkMode}
            options={[
              { value: 'all', label: t('career.allWorkModes') },
              { value: 'onsite', label: t('career.modeOnsite') },
              { value: 'remote', label: t('career.modeRemote') },
              { value: 'hybrid', label: t('career.modeHybrid') },
            ]}
            onChange={(v) => setSelectedWorkMode(v as 'all' | CareerWorkMode)}
            ariaLabel="Filter by work mode"
          />

          <CustomSelect
            value={selectedAvailability}
            options={[
              { value: 'all', label: t('career.allAvailability') },
              { value: 'available', label: t('career.availAvailable') },
              { value: 'freelance', label: t('career.availFreelance') },
            ]}
            onChange={(v) => setSelectedAvailability(v as 'all' | CareerAvailability)}
            ariaLabel="Filter by availability"
          />

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="min-h-[38px] px-3 rounded-xl text-xs font-semibold text-[#FF6A00] hover:bg-[#FFF0E6] dark:hover:bg-[#FF6A00]/15 transition-colors"
            >
              {t('career.clearFilters')}
            </button>
          )}
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 touch-pan-x scroll-smooth [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:bg-[#DDE4EA] dark:[&::-webkit-scrollbar-thumb]:bg-[#25272C] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent">
        {CAREER_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[36px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                active
                  ? 'bg-[#08246B] text-white dark:bg-[#FF6A00]'
                  : 'bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:border-[#FF6A00]'
              }`}
            >
              {getCareerCategoryLabel(cat, t)}
            </button>
          );
        })}
      </div>

      {/* Profiles Grid */}
      {loading ? (
        <div className="py-16 text-center text-xs text-[#4B5563]">{t('career.loading')}</div>
      ) : filteredProfiles.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-10 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center mx-auto">
            {savedOnly ? <Bookmark size={24} /> : <Briefcase size={24} />}
          </div>
          <h3 className="text-sm font-bold text-[#08246B] dark:text-white">{t('career.emptyTitle')}</h3>
          <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] max-w-sm mx-auto">
            {savedOnly ? t('career.emptySavedBody') : t('career.emptyBody')}
          </p>
          <div className="flex items-center justify-center gap-2">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white"
              >
                {t('career.clearFilters')}
              </button>
            )}
            <button
              type="button"
              onClick={handleOpenCreateOrEdit}
              className="px-4 py-2 rounded-xl bg-[#FF6A00] text-white text-xs font-semibold"
            >
              {myProfile ? t('career.editProfile') : t('career.createProfile')}
            </button>
          </div>
        </div>
      ) : (
        <div
          className={
            gridCols === '2'
              ? 'grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5'
              : 'grid grid-cols-1 gap-3.5'
          }
        >
          {filteredProfiles.map((profile) => {
            const isSaved = savedUidSet.has(profile.uid);
            const skills = profile.skills ?? [];
            const isCompact2Col = gridCols === '2';
            const visibleSkillLimit = isCompact2Col ? 2 : 4;
            return (
              <div
                key={profile.uid}
                onClick={() => setViewProfileUid(profile.uid)}
                className={`group rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col justify-between hover:border-[#FF6A00]/60 hover:shadow-md transition-all cursor-pointer min-w-0 overflow-hidden ${
                  isCompact2Col ? 'p-3 sm:p-4' : 'p-4'
                }`}
              >
                <div className={isCompact2Col ? 'space-y-2 sm:space-y-2.5' : 'space-y-3'}>
                  {isCompact2Col ? (
                    <>
                      {/* 2-Column Mobile-Friendly Header: Avatar left, Rating + Bookmark right */}
                      <div className="flex flex-wrap items-center justify-between gap-1.5 min-w-0">
                        <CareerAvatar
                          photoURL={profile.photoURL}
                          name={profile.name}
                          className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl"
                          textClassName="text-sm sm:text-base"
                        />
                        <div className="flex items-center gap-1 shrink-0">
                          <div className="flex items-center gap-0.5 bg-[#FFF0E6] dark:bg-[#FF6A00]/15 px-1.5 py-0.5 rounded-lg">
                            <Star size={11} className="text-[#FF6A00] fill-[#FF6A00]" />
                            <span className="text-[11px] font-mono tabular-nums font-bold text-[#08246B] dark:text-white">
                              {profile.ratingAvg.toFixed(1)}
                            </span>
                            <span className="hidden sm:inline text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                              ({profile.ratingCount})
                            </span>
                          </div>
                          <button
                            type="button"
                            aria-label={isSaved ? 'Remove bookmark' : 'Save talent'}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleSavedUid(profile.uid);
                            }}
                            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                              isSaved
                                ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/20 text-[#FF6A00]'
                                : 'text-[#8A93A0] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] hover:text-[#08246B] dark:hover:text-white'
                            }`}
                          >
                            <Bookmark size={13} className={isSaved ? 'fill-[#FF6A00]' : ''} />
                          </button>
                        </div>
                      </div>

                      <div className="min-w-0">
                        <h2 className="text-xs sm:text-sm font-bold text-[#08246B] dark:text-white group-hover:text-[#FF6A00] transition-colors flex items-center gap-1 min-w-0">
                          <span className="truncate">{profile.name}</span>
                          {profile.verified && (
                            <span title={t('career.verifiedBadge')} className="shrink-0">
                              <CheckCircle2 size={13} className="text-blue-500 fill-blue-500/15" />
                            </span>
                          )}
                          {!profile.published && (
                            <span className="px-1 py-0.5 rounded bg-slate-500/15 text-slate-500 dark:text-slate-300 text-[8px] font-bold uppercase shrink-0">
                              Draft
                            </span>
                          )}
                        </h2>
                        <p className="text-[11px] sm:text-xs font-semibold text-[#FF6A00] truncate">
                          {profile.title}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <CareerAvatar photoURL={profile.photoURL} name={profile.name} className="w-10 h-10 rounded-xl" />
                        <div className="min-w-0">
                          <h2 className="text-sm font-bold text-[#08246B] dark:text-white truncate group-hover:text-[#FF6A00] transition-colors flex items-center gap-1.5">
                            <span className="truncate">{profile.name}</span>
                            {profile.verified && (
                              <span title={t('career.verifiedBadge')}>
                                <CheckCircle2 size={14} className="text-blue-500 fill-blue-500/15 shrink-0" />
                              </span>
                            )}
                            {!profile.published && (
                              <span className="px-1.5 py-0.5 rounded bg-slate-500/15 text-slate-500 dark:text-slate-300 text-[9px] font-bold uppercase shrink-0">
                                Draft
                              </span>
                            )}
                          </h2>
                          <p className="text-xs font-semibold text-[#FF6A00] truncate">{profile.title}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <div className="flex items-center gap-1 bg-[#FFF0E6] dark:bg-[#FF6A00]/15 px-2 py-1 rounded-lg">
                          <Star size={13} className="text-[#FF6A00] fill-[#FF6A00]" />
                          <span className="text-xs font-mono tabular-nums font-bold text-[#08246B] dark:text-white">
                            {profile.ratingAvg.toFixed(1)}
                          </span>
                          <span className="text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                            ({profile.ratingCount})
                          </span>
                        </div>
                        <button
                          type="button"
                          aria-label={isSaved ? 'Remove bookmark' : 'Save talent'}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSavedUid(profile.uid);
                          }}
                          className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                            isSaved
                              ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/20 text-[#FF6A00]'
                              : 'text-[#8A93A0] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] hover:text-[#08246B] dark:hover:text-white'
                          }`}
                        >
                          <Bookmark size={14} className={isSaved ? 'fill-[#FF6A00]' : ''} />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Availability + Work Mode Row */}
                  <div className="flex flex-wrap items-center gap-1">
                    <AvailabilityBadge
                      availability={profile.availability}
                      label={availabilityLabel(profile.availability)}
                      compact={isCompact2Col}
                    />
                    <span
                      className={`inline-flex items-center gap-1 rounded-lg bg-[#F1F5F9] dark:bg-[var(--dark-elevated)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] font-semibold whitespace-nowrap ${
                        isCompact2Col ? 'px-1.5 py-0.5 text-[9px] sm:text-[10px]' : 'px-2 py-0.5 text-[10px]'
                      }`}
                    >
                      <Laptop size={10} />
                      {workModeLabel(profile.workMode)}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-[10px] sm:text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] min-w-0">
                    <span className="truncate">{getCareerCategoryLabel(profile.category, t)}</span>
                    {profile.location && (
                      <>
                        <span className="shrink-0">·</span>
                        <span className="inline-flex items-center gap-0.5 truncate min-w-0">
                          <MapPin size={10} className="shrink-0" />
                          <span className="truncate">{profile.location}</span>
                        </span>
                      </>
                    )}
                  </div>

                  <p className="text-[11px] sm:text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] line-clamp-2 leading-snug sm:leading-relaxed">
                    {profile.bio}
                  </p>

                  {skills.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1">
                      {skills.slice(0, visibleSkillLimit).map((skill) => (
                        <span
                          key={skill}
                          className="px-1.5 sm:px-2 py-0.5 rounded-md bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[9px] sm:text-[10px] font-medium text-[#08246B] dark:text-slate-200 max-w-full truncate"
                        >
                          {skill}
                        </span>
                      ))}
                      {skills.length > visibleSkillLimit && (
                        <span className="text-[9px] sm:text-[10px] font-mono text-[#8A93A0]">
                          +{skills.length - visibleSkillLimit}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between gap-1.5 font-semibold text-[#08246B] dark:text-white">
                  <span className="text-[10px] sm:text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate">
                    {t('career.experienceCount', { count: profile.experience.length })}
                  </span>
                  <span className="text-[11px] sm:text-xs text-[#FF6A00] group-hover:underline whitespace-nowrap shrink-0">
                    {t('career.viewProfile')} &rarr;
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Edit / Create Modal */}
      {editModalOpen && (
        <CareerProfileEditModal
          initialProfile={myProfile}
          isGuestMode={isGuest}
          onClose={() => setEditModalOpen(false)}
          onSaved={(updated) => {
            setMyProfile(updated);
            if (isGuest) {
              setProfiles((prev) => {
                const rest = prev.filter((p) => p.uid !== updated.uid);
                return updated.published ? [updated, ...rest] : rest;
              });
            }
            setEditModalOpen(false);
          }}
        />
      )}

      {/* View Profile Modal */}
      {viewProfile && (
        <CareerProfileDetailModal
          profile={viewProfile}
          isGuestMode={isGuest}
          guestRatings={isGuest ? guestRatingsByUid[viewProfile.uid] ?? [] : undefined}
          onGuestRate={(ratingVal, reviewText) => {
            if (!isGuest) return;
            const cleanReview = reviewText.trim();
            setGuestRatingsByUid((prev) => {
              const existingList = prev[viewProfile.uid] ?? [];
              const prevMine = existingList.find((r) => r.raterUid === GUEST_DEMO_UID);
              const nextRecord: CareerRatingRecord = {
                raterUid: GUEST_DEMO_UID,
                profileUid: viewProfile.uid,
                rating: ratingVal,
                review: cleanReview || undefined,
                createdAtMs: Date.now(),
              };
              const nextList = prevMine
                ? existingList.map((r) => (r.raterUid === GUEST_DEMO_UID ? nextRecord : r))
                : [nextRecord, ...existingList];

              setProfiles((prevProfiles) =>
                prevProfiles.map((p) => {
                  if (p.uid !== viewProfile.uid) return p;
                  const count = prevMine ? p.ratingCount : p.ratingCount + 1;
                  const total =
                    p.ratingAvg * p.ratingCount - (prevMine ? prevMine.rating : 0) + ratingVal;
                  return {
                    ...p,
                    ratingCount: count,
                    ratingAvg: Number((total / Math.max(count, 1)).toFixed(2)),
                  };
                }),
              );
              return { ...prev, [viewProfile.uid]: nextList };
            });
          }}
          onClose={() => setViewProfileUid(null)}
          isOwner={activeUid === viewProfile.uid}
          isAdmin={isAdmin && !isGuest}
          isSaved={savedUidSet.has(viewProfile.uid)}
          onToggleSave={() => toggleSavedUid(viewProfile.uid)}
          onEdit={() => {
            setViewProfileUid(null);
            setEditModalOpen(true);
          }}
          onSendMessage={(uid, name) => {
            const targetProfile = allVisibleProfiles.find((p) => p.uid === uid);
            setViewProfileUid(null);
            openChatWithPeer({
              uid,
              name,
              photoURL: targetProfile?.photoURL,
              title: targetProfile?.title,
            });
          }}
        />
      )}

      {/* Real-Time Career Chat Modal */}
      {messagesModalOpen && (
        <CareerChatModal
          messages={messages}
          profiles={allVisibleProfiles}
          myProfileName={myProfile?.name || (isGuest ? 'Guest Preview' : undefined)}
          initialPeer={activeChatPeer}
          isGuestMode={isGuest}
          onGuestSendMessage={(recipientUid, recipientName, text) => {
            const msg: CareerMessage = {
              id: `guest-msg-${Date.now()}`,
              senderUid: GUEST_DEMO_UID,
              senderName: myProfile?.name || 'Guest Preview',
              recipientUid,
              recipientName,
              subject: DEFAULT_CHAT_SUBJECT,
              text,
              read: true,
              createdAtMs: Date.now(),
            };
            setMessages((prev) => [msg, ...prev]);
          }}
          onGuestMarkRead={(msgId) => {
            setMessages((prev) => prev.map((m) => (m.id === msgId ? { ...m, read: true } : m)));
          }}
          onGuestDeleteMessage={(msgId) => {
            setMessages((prev) => prev.filter((m) => m.id !== msgId));
          }}
          onViewProfile={(uid) => {
            setMessagesModalOpen(false);
            setViewProfileUid(uid);
          }}
          onClose={() => {
            setMessagesModalOpen(false);
            setActiveChatPeer(null);
          }}
        />
      )}
    </div>
  );
}, areActiveTabPropsEqual);

const PROFILE_WIZARD_STEPS = [
  { id: 0, label: 'Identity', title: 'Basic Identity & Photo', subtitle: 'How clients recognize you at a glance', icon: User },
  { id: 1, label: 'About', title: 'Bio & Portfolio', subtitle: 'Highlight your services and showcase your work', icon: FileText },
  { id: 2, label: 'Experience', title: 'Work Experience', subtitle: 'Add past roles, clients, or projects (optional)', icon: Briefcase },
  { id: 3, label: 'Publish', title: 'Contacts & Publish', subtitle: 'Choose how people reach you and review your card', icon: Send },
] as const;

function CareerProfileEditModal({
  initialProfile,
  isGuestMode = false,
  onClose,
  onSaved,
}: {
  initialProfile: CareerProfile | null;
  isGuestMode?: boolean;
  onClose: () => void;
  onSaved: (p: CareerProfile) => void;
}) {
  const { showNotice } = useNotice();
  const { t } = useI18n();
  const { authUser } = useAuth();
  const [step, setStep] = useState(0);
  const [name, setName] = useState(initialProfile?.name || authUser?.displayName || '');
  const [title, setTitle] = useState(initialProfile?.title || '');
  const [category, setCategory] = useState(initialProfile?.category || 'Design & Creative');
  const [bio, setBio] = useState(initialProfile?.bio || '');
  const [location, setLocation] = useState(initialProfile?.location || 'Addis Ababa');
  const [photoURL, setPhotoURL] = useState(initialProfile?.photoURL || authUser?.photoURL || '');
  const [skills, setSkills] = useState<string[]>(initialProfile?.skills || []);
  const [skillInput, setSkillInput] = useState('');
  const [availability, setAvailability] = useState<CareerAvailability>(
    initialProfile?.availability || 'available',
  );
  const [workMode, setWorkMode] = useState<CareerWorkMode>(initialProfile?.workMode || 'hybrid');
  const [published, setPublished] = useState(initialProfile ? initialProfile.published : true);

  const [portfolioInput, setPortfolioInput] = useState(initialProfile?.portfolioLinks.join('\n') || '');
  const [phone, setPhone] = useState(initialProfile?.contacts?.phone || '');
  const [telegram, setTelegram] = useState(initialProfile?.contacts?.telegram || '');
  const [whatsapp, setWhatsapp] = useState(initialProfile?.contacts?.whatsapp || '');
  const [email, setEmail] = useState(initialProfile?.contacts?.email || authUser?.email || '');

  const [experienceList, setExperienceList] = useState<CareerExperience[]>(
    initialProfile?.experience || [],
  );
  const [saving, setSaving] = useState(false);
  const [cropModalSrc, setCropModalSrc] = useState<string | null>(null);
  const [rawUploadedPhotoSrc, setRawUploadedPhotoSrc] = useState<string | null>(null);
  const [skillHighlightIdx, setSkillHighlightIdx] = useState(0);
  const [skillDropdownOpen, setSkillDropdownOpen] = useState(false);

  const typedSkillSuggestions = useMemo(
    () => suggestCareerSkills(skillInput, category, skills, 8),
    [skillInput, category, skills],
  );

  const categoryQuickSkills = useMemo(
    () => getCategoryQuickSkills(category, skills, 8),
    [category, skills],
  );

  useEffect(() => {
    setSkillHighlightIdx(0);
  }, [skillInput, category]);

  const addSkillTag = (rawSkill: string) => {
    const clean = rawSkill.trim().slice(0, 40);
    if (!clean) return;
    if (skills.some((s) => s.toLowerCase() === clean.toLowerCase())) {
      setSkillInput('');
      setSkillDropdownOpen(false);
      return;
    }
    if (skills.length >= 10) {
      showNotice('You can add up to 10 skill tags.');
      return;
    }
    setSkills((prev) => [...prev, clean]);
    setSkillInput('');
    setSkillDropdownOpen(false);
  };

  const removeSkillTag = (target: string) => {
    setSkills((prev) => prev.filter((s) => s !== target));
  };

  const isUploadedDataPhoto = photoURL.startsWith('data:image/');
  const currentStepMeta = PROFILE_WIZARD_STEPS[step];
  const isLastStep = step === PROFILE_WIZARD_STEPS.length - 1;

  const validateStep = (targetStep: number): boolean => {
    if (targetStep === 0) {
      if (!name.trim()) {
        showNotice('Please enter your full name to continue.');
        return false;
      }
      if (!title.trim()) {
        showNotice('Please enter your professional title to continue.');
        return false;
      }
    }
    if (targetStep === 1) {
      if (!bio.trim()) {
        showNotice('Please write a short bio or services summary to continue.');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    setStep((prev) => Math.min(prev + 1, PROFILE_WIZARD_STEPS.length - 1));
  };

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 0));
  };

  const handleJumpToStep = (targetIdx: number) => {
    if (targetIdx === step) return;
    if (targetIdx > step) {
      for (let i = step; i < targetIdx; i++) {
        if (!validateStep(i)) return;
      }
    }
    setStep(targetIdx);
  };

  const handleAddExperience = () => {
    if (experienceList.length >= 8) {
      showNotice('You can add up to 8 experience entries.');
      return;
    }
    setExperienceList([
      ...experienceList,
      {
        id: Math.random().toString(36).slice(2, 8),
        role: '',
        company: '',
        period: '',
        highlights: '',
      },
    ]);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showNotice('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      showNotice('Image file size must be under 8MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result === 'string' && result.startsWith('data:image/')) {
        setRawUploadedPhotoSrc(result);
        setCropModalSrc(result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLastStep) {
      handleNext();
      return;
    }
    if (!name.trim() || !title.trim()) {
      setStep(0);
      showNotice('Name and professional title are required.');
      return;
    }
    if (!bio.trim()) {
      setStep(1);
      showNotice('Bio / services summary is required.');
      return;
    }
    setSaving(true);
    try {
      const portfolioLinks = portfolioInput
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);

      const cleanedExperience = experienceList.filter(
        (ex) => ex.role.trim() || ex.company.trim() || ex.period.trim(),
      );

      if (!isGuestMode) {
        await saveCareerProfile({
          name: name.trim(),
          title: title.trim(),
          category,
          bio: bio.trim(),
          location: location.trim(),
          photoURL: photoURL.trim(),
          skills,
          availability,
          workMode,
          portfolioLinks,
          experience: cleanedExperience,
          contacts: { phone, telegram, whatsapp, email },
          published,
        });
      }

      const updatedProfile: CareerProfile = {
        uid: isGuestMode ? GUEST_DEMO_UID : authUser!.uid,
        name: name.trim(),
        title: title.trim(),
        category,
        bio: bio.trim(),
        location: location.trim(),
        photoURL: photoURL.trim(),
        skills,
        availability,
        workMode,
        verified: initialProfile?.verified ?? false,
        portfolioLinks,
        experience: cleanedExperience,
        contacts: { phone, telegram, whatsapp, email },
        published,
        ratingAvg: initialProfile?.ratingAvg || 0,
        ratingCount: initialProfile?.ratingCount || 0,
        updatedAtMs: Date.now(),
      };
      onSaved(updatedProfile);
      showNotice(
        isGuestMode
          ? 'Guest demo profile saved locally — sign in to publish live.'
          : published
            ? 'Career profile published successfully!'
            : 'Career profile draft saved!',
        'success',
      );
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overscroll-contain">
      <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-xl overflow-hidden flex flex-col max-h-[90dvh]">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3 shrink-0">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-[#08246B] dark:text-white">
                {initialProfile ? 'Edit Career Profile' : 'Create Career Profile'}
              </h2>
              <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                Step {step + 1} of {PROFILE_WIZARD_STEPS.length} · {currentStepMeta.title}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="w-8 h-8 rounded-xl flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]"
            >
              <X size={16} />
            </button>
          </div>

          {/* Stepper Bar */}
          <div className="grid grid-cols-4 gap-1.5">
            {PROFILE_WIZARD_STEPS.map((s, idx) => {
              const Icon = s.icon;
              const isCurrent = idx === step;
              const isDone = idx < step;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleJumpToStep(idx)}
                  className={`flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 py-1.5 sm:py-2 px-1 sm:px-2 rounded-xl text-[10px] sm:text-[11px] font-semibold transition-all border min-w-0 ${
                    isCurrent
                      ? 'bg-[#FF6A00] text-white border-[#FF6A00] shadow-sm'
                      : isDone
                        ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] border-[#FF6A00]/30 hover:bg-[#FFE3D1] dark:hover:bg-[#FF6A00]/20'
                        : 'bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00]/50'
                  }`}
                >
                  {isDone ? (
                    <Check size={13} className="shrink-0" />
                  ) : (
                    <Icon size={13} className="shrink-0" />
                  )}
                  <span className="truncate max-w-full">{s.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step Body */}
        <form onSubmit={handleSave} className="flex flex-col flex-1 min-h-0">
          <div className="p-5 overflow-y-auto space-y-4 flex-1">
            <div className="space-y-0.5">
              <h3 className="text-sm font-bold text-[#08246B] dark:text-white">
                {currentStepMeta.title}
              </h3>
              <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                {currentStepMeta.subtitle}
              </p>
            </div>

            {/* Step 1: Identity & Photo */}
            {step === 0 && (
              <div className="space-y-4">
                <div className="p-3.5 rounded-2xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2.5">
                  <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Profile Picture (Optional)
                  </label>
                  <div className="flex items-center gap-3.5">
                    <CareerAvatar
                      photoURL={photoURL}
                      name={name || 'User'}
                      className="w-16 h-16 rounded-2xl"
                      textClassName="text-xl"
                    />
                    <div className="flex-1 min-w-0 space-y-2">
                      {isUploadedDataPhoto ? (
                        <div className="min-h-[38px] px-3 rounded-xl bg-[#ECFDF5] dark:bg-[#10B981]/15 border border-[#A7F3D0] dark:border-[#10B981]/30 text-xs text-[#065F46] dark:text-[#34D399] font-medium flex items-center gap-2">
                          <CheckCircle2 size={14} className="shrink-0" />
                          <span className="truncate">Uploaded photo ready</span>
                        </div>
                      ) : (
                        <input
                          type="text"
                          value={photoURL}
                          onChange={(e) => setPhotoURL(e.target.value)}
                          placeholder="Paste image URL (https://...) or upload below"
                          className="w-full min-h-[38px] px-3 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                        />
                      )}
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="cursor-pointer px-3.5 py-1.5 rounded-xl bg-[#08246B] hover:bg-[#061847] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm transition-colors">
                          <Upload size={13} />
                          <span>{photoURL ? 'Change Photo' : 'Upload from Device'}</span>
                          <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                        </label>
                        {(rawUploadedPhotoSrc || isUploadedDataPhoto) && (
                          <button
                            type="button"
                            onClick={() => setCropModalSrc(rawUploadedPhotoSrc || photoURL)}
                            className="px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white hover:border-[#FF6A00] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                          >
                            <Crop size={13} className="text-[#FF6A00]" />
                            <span>{t('career.cropAction')}</span>
                          </button>
                        )}
                        {photoURL && (
                          <button
                            type="button"
                            onClick={() => {
                              setPhotoURL('');
                              setRawUploadedPhotoSrc(null);
                            }}
                            className="px-3 py-1.5 rounded-xl border border-red-200 dark:border-red-500/30 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 text-xs font-semibold transition-colors"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Abebe Kebede"
                      maxLength={120}
                      className="w-full min-h-[42px] px-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      Professional Title *
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Senior Graphic Designer"
                      maxLength={120}
                      className="w-full min-h-[42px] px-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      Category
                    </label>
                    <CustomSelect
                      value={category}
                      options={CAREER_CATEGORIES.filter((c) => c !== 'All').map((c) => ({
                        value: c,
                        label: getCareerCategoryLabel(c, t),
                      }))}
                      onChange={(v) => setCategory(v)}
                      ariaLabel="Category"
                      fullWidth
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      Location
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Addis Ababa / Remote"
                      maxLength={100}
                      className="w-full min-h-[42px] px-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                    />
                    <div className="flex flex-wrap gap-1 pt-1">
                      {ETHIOPIAN_CITIES.slice(0, 6).map((city) => (
                        <button
                          key={city}
                          type="button"
                          onClick={() => setLocation(city)}
                          className={`px-2 py-0.5 rounded-md text-[10px] font-semibold transition-colors ${
                            location.toLowerCase() === city.toLowerCase()
                              ? 'bg-[#FF6A00] text-white'
                              : 'bg-[#EEF2F6] dark:bg-[var(--dark-elevated)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                          }`}
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      Availability Status
                    </label>
                    <CustomSelect
                      value={availability}
                      options={[
                        { value: 'available', label: 'Available for Hire' },
                        { value: 'freelance', label: 'Freelance / Part-Time' },
                        { value: 'busy', label: 'Currently Busy' },
                      ]}
                      onChange={(v) => setAvailability(v as CareerAvailability)}
                      ariaLabel="Availability Status"
                      fullWidth
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      Work Mode
                    </label>
                    <CustomSelect
                      value={workMode}
                      options={[
                        { value: 'hybrid', label: 'Hybrid (On-site & Remote)' },
                        { value: 'onsite', label: 'On-site' },
                        { value: 'remote', label: 'Remote Only' },
                      ]}
                      onChange={(v) => setWorkMode(v as CareerWorkMode)}
                      ariaLabel="Work Mode"
                      fullWidth
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: About, Skills & Portfolio */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      Bio / Services Summary *
                    </label>
                    <span className="text-[11px] font-mono tabular-nums text-[#8A93A0]">
                      {bio.length} / 600
                    </span>
                  </div>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Describe your expertise, tools & skills, years of experience, and what kind of projects or clients you help..."
                    rows={4}
                    maxLength={600}
                    className="w-full p-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00] leading-relaxed"
                  />
                </div>

                {/* Skills Tag Input with Category-Aware Typeahead Suggestions */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      Key Skills & Tools (Up to 10)
                    </label>
                    <span className="text-[11px] font-mono tabular-nums text-[#8A93A0]">
                      {skills.length} / 10
                    </span>
                  </div>
                  <div className="relative">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={skillInput}
                        onFocus={() => setSkillDropdownOpen(true)}
                        onBlur={() => {
                          window.setTimeout(() => setSkillDropdownOpen(false), 140);
                        }}
                        onChange={(e) => {
                          setSkillInput(e.target.value);
                          setSkillDropdownOpen(true);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'ArrowDown' && typedSkillSuggestions.length > 0) {
                            e.preventDefault();
                            setSkillHighlightIdx((prev) => (prev + 1) % typedSkillSuggestions.length);
                          } else if (e.key === 'ArrowUp' && typedSkillSuggestions.length > 0) {
                            e.preventDefault();
                            setSkillHighlightIdx(
                              (prev) => (prev - 1 + typedSkillSuggestions.length) % typedSkillSuggestions.length,
                            );
                          } else if (e.key === 'Escape') {
                            setSkillDropdownOpen(false);
                          } else if (e.key === 'Enter' || e.key === ',') {
                            e.preventDefault();
                            if (
                              e.key === 'Enter' &&
                              skillDropdownOpen &&
                              typedSkillSuggestions.length > 0 &&
                              typedSkillSuggestions[skillHighlightIdx]
                            ) {
                              addSkillTag(typedSkillSuggestions[skillHighlightIdx].skill);
                            } else {
                              addSkillTag(skillInput);
                            }
                          }
                        }}
                        placeholder={`Type a skill for ${category} (e.g. ${categoryQuickSkills[0] || 'Illustrator'})...`}
                        maxLength={40}
                        className="flex-1 min-w-0 min-h-[38px] px-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                      />
                      <button
                        type="button"
                        onClick={() => addSkillTag(skillInput)}
                        className="min-h-[38px] px-3.5 rounded-xl bg-[#08246B] dark:bg-[#FF6A00] text-white text-xs font-semibold shrink-0"
                      >
                        Add
                      </button>
                    </div>

                    {skillDropdownOpen && skillInput.trim().length > 0 && typedSkillSuggestions.length > 0 && (
                      <div className="mt-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] shadow-lg overflow-hidden divide-y divide-[#EEF2F6] dark:divide-[var(--dark-border)]">
                        {typedSkillSuggestions.map((item, idx) => {
                          const isHighlighted = idx === skillHighlightIdx;
                          return (
                            <button
                              key={item.skill}
                              type="button"
                              onMouseDown={(e) => {
                                e.preventDefault();
                              }}
                              onClick={() => addSkillTag(item.skill)}
                              onMouseEnter={() => setSkillHighlightIdx(idx)}
                              className={`w-full px-3 py-2 text-left flex items-center justify-between gap-2 text-xs transition-colors ${
                                isHighlighted
                                  ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#08246B] dark:text-white'
                                  : 'text-[#08246B] dark:text-white hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-canvas)]'
                              }`}
                            >
                              <span className="font-semibold flex items-center gap-1.5 truncate">
                                <Plus size={12} className="text-[#FF6A00] shrink-0" />
                                <span className="truncate">{item.skill}</span>
                              </span>
                              <span
                                className={`text-[10px] shrink-0 ${
                                  item.isActiveCategory
                                    ? 'text-[#FF6A00] font-semibold'
                                    : 'text-[#8A93A0]'
                                }`}
                              >
                                {item.category}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] text-xs font-semibold"
                        >
                          {skill}
                          <button
                            type="button"
                            onClick={() => removeSkillTag(skill)}
                            aria-label={`Remove ${skill}`}
                            className="hover:text-red-500"
                          >
                            <X size={12} />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}

                  {categoryQuickSkills.length > 0 && (
                    <div className="space-y-1 pt-0.5">
                      <div className="text-[10px] font-semibold text-[#8A93A0]">
                        {t('career.skillsSuggestedFor', { category })}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {categoryQuickSkills.map((suggested) => (
                          <button
                            key={suggested}
                            type="button"
                            onClick={() => addSkillTag(suggested)}
                            className="px-2 py-0.5 rounded-md border border-dashed border-[#DDE4EA] dark:border-[var(--dark-border)] text-[10px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:border-[#FF6A00] hover:text-[#FF6A00] transition-colors"
                          >
                            + {suggested}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Portfolio Links (Optional · one per line, starting with https://)
                  </label>
                  <textarea
                    value={portfolioInput}
                    onChange={(e) => setPortfolioInput(e.target.value)}
                    placeholder={'https://behance.net/username\nhttps://github.com/username\nhttps://yourportfolio.com'}
                    rows={3}
                    className="w-full p-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-mono text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                  />
                  <p className="text-[11px] text-[#8A93A0]">
                    Up to 6 links. Only valid https:// links are shown on your public profile.
                  </p>
                </div>
              </div>
            )}

            {/* Step 3: Experience */}
            {step === 2 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    {experienceList.length} / 8 entries added
                  </span>
                  <button
                    type="button"
                    onClick={handleAddExperience}
                    disabled={experienceList.length >= 8}
                    className="px-3 py-1.5 rounded-xl bg-[#08246B] dark:bg-[#FF6A00] text-white text-xs font-semibold hover:opacity-90 disabled:opacity-50 inline-flex items-center gap-1 transition-opacity"
                  >
                    <Plus size={13} />
                    <span>Add Experience</span>
                  </button>
                </div>

                {experienceList.length === 0 ? (
                  <div className="p-6 rounded-2xl border border-dashed border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-center space-y-2.5">
                    <div className="w-10 h-10 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center mx-auto">
                      <Briefcase size={18} />
                    </div>
                    <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                      No experience entries yet
                    </p>
                    <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] max-w-xs mx-auto">
                      Adding past jobs, freelance clients, or notable projects builds trust. You can also skip this step and add them later.
                    </p>
                    <button
                      type="button"
                      onClick={handleAddExperience}
                      className="px-4 py-2 rounded-xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors"
                    >
                      + Add First Experience
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {experienceList.map((ex, idx) => (
                      <div
                        key={ex.id}
                        className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A93A0]">
                            Experience #{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => setExperienceList(experienceList.filter((_, i) => i !== idx))}
                            aria-label="Remove experience"
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <input
                            type="text"
                            value={ex.role}
                            onChange={(e) => {
                              const updated = [...experienceList];
                              updated[idx] = { ...updated[idx], role: e.target.value };
                              setExperienceList(updated);
                            }}
                            placeholder="Role (e.g. Lead Designer)"
                            maxLength={100}
                            className="min-h-[38px] px-2.5 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                          />
                          <input
                            type="text"
                            value={ex.company}
                            onChange={(e) => {
                              const updated = [...experienceList];
                              updated[idx] = { ...updated[idx], company: e.target.value };
                              setExperienceList(updated);
                            }}
                            placeholder="Company / Client"
                            maxLength={100}
                            className="min-h-[38px] px-2.5 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                          />
                          <input
                            type="text"
                            value={ex.period}
                            onChange={(e) => {
                              const updated = [...experienceList];
                              updated[idx] = { ...updated[idx], period: e.target.value };
                              setExperienceList(updated);
                            }}
                            placeholder="2023 – Present"
                            maxLength={60}
                            className="min-h-[38px] px-2.5 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                          />
                        </div>
                        <input
                          type="text"
                          value={ex.highlights || ''}
                          onChange={(e) => {
                            const updated = [...experienceList];
                            updated[idx] = { ...updated[idx], highlights: e.target.value };
                            setExperienceList(updated);
                          }}
                          placeholder="Key achievement or highlight (optional)"
                          maxLength={300}
                          className="w-full min-h-[36px] px-2.5 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Step 4: Contacts & Publish */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Public Contact Channels (Optional — only share what you want visible)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div className="relative">
                      <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A93A0]" />
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone (e.g. +251 9...)"
                        maxLength={40}
                        className="w-full min-h-[40px] pl-9 pr-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>
                    <div className="relative">
                      <Send size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A93A0]" />
                      <input
                        type="text"
                        value={telegram}
                        onChange={(e) => setTelegram(e.target.value)}
                        placeholder="Telegram @handle"
                        maxLength={60}
                        className="w-full min-h-[40px] pl-9 pr-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>
                    <div className="relative">
                      <MessageCircle size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A93A0]" />
                      <input
                        type="text"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder="WhatsApp number"
                        maxLength={40}
                        className="w-full min-h-[40px] pl-9 pr-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>
                    <div className="relative">
                      <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A93A0]" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Work email"
                        maxLength={254}
                        className="w-full min-h-[40px] pl-9 pr-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                      />
                    </div>
                  </div>
                </div>

                {/* Live Card Preview */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A93A0]">
                    Directory Card Preview
                  </span>
                  <div className="rounded-2xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <CareerAvatar photoURL={photoURL} name={name || 'User'} className="w-11 h-11 rounded-xl" />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <h4 className="text-sm font-bold text-[#08246B] dark:text-white truncate">
                              {name.trim() || 'Your Name'}
                            </h4>
                            {initialProfile?.verified && (
                              <CheckCircle2 size={14} className="text-[#3B82F6] shrink-0" />
                            )}
                          </div>
                          <p className="text-xs font-medium text-[#FF6A00] truncate">
                            {title.trim() || 'Professional Title'}
                          </p>
                        </div>
                      </div>
                      <span className="px-2 py-1 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] text-[11px] font-semibold shrink-0">
                        {published ? 'Public' : 'Draft'}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      <span>{category}</span>
                      {location.trim() && (
                        <>
                          <span>·</span>
                          <span className="inline-flex items-center gap-0.5">
                            <MapPin size={11} />
                            {location.trim()}
                          </span>
                        </>
                      )}
                      <AvailabilityBadge
                        availability={availability}
                        label={
                          availability === 'available'
                            ? t('career.availAvailable')
                            : availability === 'freelance'
                              ? t('career.availFreelance')
                              : t('career.availBusy')
                        }
                      />
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#08246B]/8 dark:bg-white/10 text-[#08246B] dark:text-[#D1D5DB] text-[10px] font-semibold">
                        <Laptop size={10} />
                        {workMode === 'remote'
                          ? t('career.modeRemote')
                          : workMode === 'onsite'
                            ? t('career.modeOnsite')
                            : t('career.modeHybrid')}
                      </span>
                    </div>
                    <p className="text-xs text-[#374151] dark:text-[#D1D5DB] line-clamp-2">
                      {bio.trim() || 'Your bio will appear here...'}
                    </p>
                    {skills.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {skills.slice(0, 4).map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 rounded-md bg-[#EEF2F6] dark:bg-[var(--dark-elevated)] text-[10px] font-semibold text-[#08246B] dark:text-white"
                          >
                            {skill}
                          </span>
                        ))}
                        {skills.length > 4 && (
                          <span className="px-1.5 py-0.5 text-[10px] font-semibold text-[#8A93A0]">
                            +{skills.length - 4}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] cursor-pointer">
                  <div>
                    <div className="text-xs font-bold text-[#08246B] dark:text-white">
                      Publish to Ethiopian Talent Hub
                    </div>
                    <div className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      Make your profile searchable and visible to verified community members
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={published}
                    onChange={(e) => setPublished(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#FF6A00] shrink-0"
                  />
                </label>
              </div>
            )}
          </div>

          {/* Sticky Wizard Footer */}
          <div className="px-5 pt-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom,0px))] border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] flex items-center justify-between gap-2.5 shrink-0">
            <div>
              {step === 0 ? (
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                >
                  Cancel
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] inline-flex items-center gap-1.5 transition-colors"
                >
                  <ArrowLeft size={14} />
                  <span>Back</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              {!isLastStep ? (
                <button
                  key="wizard-next-btn"
                  type="button"
                  onClick={handleNext}
                  className="px-5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white inline-flex items-center gap-1.5 shadow-sm transition-colors"
                >
                  <span>{step === 2 && experienceList.length === 0 ? 'Skip / Next' : 'Next'}</span>
                  <ArrowRight size={14} />
                </button>
              ) : (
                <button
                  key="wizard-submit-btn"
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white inline-flex items-center gap-1.5 shadow-sm disabled:opacity-50 transition-colors"
                >
                  <span>{saving ? 'Saving...' : published ? 'Save & Publish' : 'Save Draft'}</span>
                </button>
              )}
            </div>
          </div>
        </form>
      </div>

      {cropModalSrc && (
        <CareerPhotoCropModal
          imageSrc={cropModalSrc}
          onCancel={() => setCropModalSrc(null)}
          onApply={(croppedDataUrl) => {
            setPhotoURL(croppedDataUrl);
            setCropModalSrc(null);
            showNotice('Profile picture cropped and ready!', 'success');
          }}
        />
      )}
    </div>
  );
}

const CROP_FRAME_SIZE = 240;
const CROP_OUTPUT_SIZES = [180, 240, 320] as const;

function CareerPhotoCropModal({
  imageSrc,
  onCancel,
  onApply,
}: {
  imageSrc: string;
  onCancel: () => void;
  onApply: (dataUrl: string) => void;
}) {
  const { showNotice } = useNotice();
  const { t } = useI18n();
  const imgRef = useRef<HTMLImageElement | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    origOffsetX: number;
    origOffsetY: number;
  }>({ active: false, startX: 0, startY: 0, origOffsetX: 0, origOffsetY: 0 });

  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number }>({ w: 240, h: 240 });
  const [imageReady, setImageReady] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [outputSize, setOutputSize] = useState<number>(240);
  const [dragging, setDragging] = useState(false);

  const geom = useMemo(
    () =>
      computeSquareCropGeometry({
        naturalWidth: naturalSize.w,
        naturalHeight: naturalSize.h,
        frameSize: CROP_FRAME_SIZE,
        zoom,
        offsetX: offset.x,
        offsetY: offset.y,
      }),
    [naturalSize, zoom, offset],
  );

  const handleReset = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const handleZoomChange = (nextZoomRaw: number) => {
    const nextZoom = Math.min(3, Math.max(1, Number(nextZoomRaw.toFixed(2))));
    const clamped = computeSquareCropGeometry({
      naturalWidth: naturalSize.w,
      naturalHeight: naturalSize.h,
      frameSize: CROP_FRAME_SIZE,
      zoom: nextZoom,
      offsetX: offset.x,
      offsetY: offset.y,
    });
    setZoom(nextZoom);
    setOffset({ x: clamped.offsetX, y: clamped.offsetY });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origOffsetX: geom.offsetX,
      origOffsetY: geom.offsetY,
    };
    setDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    const clamped = computeSquareCropGeometry({
      naturalWidth: naturalSize.w,
      naturalHeight: naturalSize.h,
      frameSize: CROP_FRAME_SIZE,
      zoom,
      offsetX: dragStateRef.current.origOffsetX + dx,
      offsetY: dragStateRef.current.origOffsetY + dy,
    });
    setOffset({ x: clamped.offsetX, y: clamped.offsetY });
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
    setDragging(false);
  };

  const handleApplyCrop = () => {
    const imgEl = imgRef.current;
    if (!imgEl || !imageReady) {
      showNotice('Image is still loading, please wait a moment.');
      return;
    }
    const { sx, sy, sWidth, sHeight } = computeSourceCropRect({
      naturalWidth: naturalSize.w,
      naturalHeight: naturalSize.h,
      frameSize: CROP_FRAME_SIZE,
      zoom,
      offsetX: geom.offsetX,
      offsetY: geom.offsetY,
    });

    const canvas = document.createElement('canvas');
    canvas.width = outputSize;
    canvas.height = outputSize;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, outputSize, outputSize);
    ctx.drawImage(imgEl, sx, sy, sWidth, sHeight, 0, 0, outputSize, outputSize);

    // Keep encoded base64 comfortably under Firestore 100k char limit
    let dataUrl = canvas.toDataURL('image/jpeg', 0.86);
    if (dataUrl.length > 85000) {
      dataUrl = canvas.toDataURL('image/jpeg', 0.72);
    }
    if (dataUrl.length > 90000) {
      dataUrl = canvas.toDataURL('image/jpeg', 0.58);
    }
    onApply(dataUrl);
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/75 flex items-center justify-center p-3 sm:p-4 overscroll-contain">
      <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-2xl overflow-hidden flex flex-col">
        <div className="px-4 py-3.5 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-[#08246B] dark:text-white flex items-center gap-1.5">
              <Crop size={15} className="text-[#FF6A00]" />
              {t('career.cropTitle')}
            </h3>
            <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
              {t('career.cropHint')}
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close cropper"
            className="w-8 h-8 rounded-xl flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {/* Interactive Square Crop Box */}
          <div className="flex justify-center">
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`relative rounded-2xl overflow-hidden bg-[#0F172A] border-2 border-[#FF6A00]/60 touch-none select-none ${
                dragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
              style={{ width: CROP_FRAME_SIZE, height: CROP_FRAME_SIZE }}
            >
              <img
                ref={imgRef}
                src={imageSrc}
                alt="Crop preview"
                draggable={false}
                onLoad={(e) => {
                  const target = e.currentTarget;
                  setNaturalSize({
                    w: target.naturalWidth || 240,
                    h: target.naturalHeight || 240,
                  });
                  setImageReady(true);
                  setZoom(1);
                  setOffset({ x: 0, y: 0 });
                }}
                style={{
                  position: 'absolute',
                  left: (CROP_FRAME_SIZE - geom.scaledWidth) / 2 + geom.offsetX,
                  top: (CROP_FRAME_SIZE - geom.scaledHeight) / 2 + geom.offsetY,
                  width: geom.scaledWidth,
                  height: geom.scaledHeight,
                  maxWidth: 'none',
                  pointerEvents: 'none',
                }}
              />

              {/* Alignment Grid & Avatar Guide */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-3 rounded-2xl border border-white/45 shadow-[0_0_0_999px_rgba(0,0,0,0.28)]" />
                <div className="absolute inset-y-0 left-1/3 w-px bg-white/20" />
                <div className="absolute inset-y-0 left-2/3 w-px bg-white/20" />
                <div className="absolute inset-x-0 top-1/3 h-px bg-white/20" />
                <div className="absolute inset-x-0 top-2/3 h-px bg-white/20" />
              </div>
            </div>
          </div>

          {/* Zoom Slider */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
              <span className="font-mono tabular-nums">Zoom: {zoom.toFixed(2)}x</span>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-[#FF6A00] hover:underline"
              >
                <RotateCcw size={11} />
                {t('career.cropReset')}
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleZoomChange(zoom - 0.2)}
                aria-label="Zoom out"
                className="w-8 h-8 rounded-lg bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-center text-[#08246B] dark:text-white"
              >
                <ZoomOut size={14} />
              </button>
              <input
                type="range"
                min={1}
                max={3}
                step={0.05}
                value={zoom}
                onChange={(e) => handleZoomChange(Number(e.target.value))}
                aria-label="Zoom level"
                className="flex-1 accent-[#FF6A00]"
              />
              <button
                type="button"
                onClick={() => handleZoomChange(zoom + 0.2)}
                aria-label="Zoom in"
                className="w-8 h-8 rounded-lg bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-center text-[#08246B] dark:text-white"
              >
                <ZoomIn size={14} />
              </button>
            </div>
          </div>

          {/* Output Resolution Size Selector */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
              {t('career.cropSizeLabel')}
            </span>
            <div className="flex items-center gap-1">
              {CROP_OUTPUT_SIZES.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setOutputSize(sz)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono tabular-nums font-semibold border transition-colors ${
                    outputSize === sz
                      ? 'bg-[#08246B] dark:bg-[#FF6A00] text-white border-[#08246B] dark:border-[#FF6A00]'
                      : 'bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                  }`}
                >
                  {sz}px
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer with Safe Area Padding */}
        <div className="px-4 pt-3 pb-[calc(0.875rem+env(safe-area-inset-bottom,0px))] border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]"
          >
            {t('common.cancel')}
          </button>
          <button
            type="button"
            onClick={handleApplyCrop}
            disabled={!imageReady}
            className="px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-50"
          >
            <Check size={14} />
            {t('career.cropApply')}
          </button>
        </div>
      </div>
    </div>
  );
}

function CareerProfileDetailModal({
  profile,
  isGuestMode = false,
  guestRatings,
  onGuestRate,
  onClose,
  isOwner,
  isAdmin,
  isSaved,
  onToggleSave,
  onEdit,
  onSendMessage,
}: {
  profile: CareerProfile;
  isGuestMode?: boolean;
  guestRatings?: CareerRatingRecord[];
  onGuestRate?: (rating: number, review: string) => void;
  onClose: () => void;
  isOwner: boolean;
  isAdmin: boolean;
  isSaved: boolean;
  onToggleSave: () => void;
  onEdit: () => void;
  onSendMessage: (uid: string, name: string) => void;
}) {
  const { showNotice } = useNotice();
  const { t } = useI18n();
  const { authUser, openAuthPrompt } = useAuth();
  const [ratings, setRatings] = useState<CareerRatingRecord[]>([]);
  const [myRating, setMyRating] = useState<number>(5);
  const [myReview, setMyReview] = useState<string>('');
  const [hasExistingRating, setHasExistingRating] = useState(false);
  const [submittingRating, setSubmittingRating] = useState(false);
  const [togglingVerify, setTogglingVerify] = useState(false);

  useEffect(() => {
    if (isGuestMode) {
      const list = guestRatings ?? [];
      setRatings(list);
      const existing = list.find((r) => r.raterUid === GUEST_DEMO_UID);
      if (existing) {
        setHasExistingRating(true);
        setMyRating(existing.rating);
        setMyReview(existing.review || '');
      } else {
        setHasExistingRating(false);
      }
      return;
    }

    if (!authUser || !authUser.emailVerified) {
      setRatings([]);
      return;
    }

    const unsub = subscribeProfileRatings(profile.uid, (list) => {
      setRatings(list);
      const existing = list.find((r) => r.raterUid === authUser.uid);
      if (existing) {
        setHasExistingRating(true);
        setMyRating(existing.rating);
        setMyReview(existing.review || '');
      } else {
        setHasExistingRating(false);
      }
    });
    return () => unsub();
  }, [profile.uid, authUser, isGuestMode, guestRatings]);

  const handleToggleVerify = async () => {
    if (!isAdmin || isGuestMode) return;
    setTogglingVerify(true);
    try {
      const next = !profile.verified;
      await setCareerProfileVerified(profile.uid, next);
      showNotice(
        next ? `${profile.name} is now verified!` : `Verification removed for ${profile.name}.`,
        'success',
      );
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Failed to update verification');
    } finally {
      setTogglingVerify(false);
    }
  };

  const handleRateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isGuestMode && (!authUser || !authUser.emailVerified)) {
      openAuthPrompt('signin');
      return;
    }
    if (isOwner) {
      showNotice('You cannot rate your own profile.');
      return;
    }

    setSubmittingRating(true);
    try {
      if (isGuestMode) {
        onGuestRate?.(myRating, myReview);
        showNotice(
          hasExistingRating
            ? 'Guest demo rating updated!'
            : 'Guest demo rating submitted!',
          'success',
        );
      } else {
        await rateCareerProfile({
          profileUid: profile.uid,
          rating: myRating,
          review: myReview,
        });
        showNotice(
          hasExistingRating ? 'Rating updated successfully!' : 'Rating submitted successfully!',
          'success',
        );
      }
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Failed to submit rating');
    } finally {
      setSubmittingRating(false);
    }
  };

  const availabilityText =
    profile.availability === 'freelance'
      ? t('career.availFreelance')
      : profile.availability === 'busy'
        ? t('career.availBusy')
        : t('career.availAvailable');

  const workModeText =
    profile.workMode === 'onsite'
      ? t('career.modeOnsite')
      : profile.workMode === 'remote'
        ? t('career.modeRemote')
        : t('career.modeHybrid');

  const handleShare = async () => {
    const shareText = buildCareerShareText(profile, {
      categoryLabel: getCareerCategoryLabel(profile.category, t),
      availabilityLabel: availabilityText,
      workModeLabel: workModeText,
      ctaLine: t('career.shareCta'),
      telegramUrl: APP_TELEGRAM_URL,
    });
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${profile.name} — ${profile.title}`,
          text: shareText,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
      }
    }
    await navigator.clipboard.writeText(shareText);
    showNotice(t('career.shareCopied'), 'success');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overscroll-contain">
      <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-xl overflow-hidden flex flex-col max-h-[90dvh]">
        <div className="px-5 py-4 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-wrap items-center justify-between gap-2 shrink-0 bg-[#F8FAFC] dark:bg-[var(--dark-canvas)]">
          <div className="flex items-center gap-3 min-w-0">
            <CareerAvatar photoURL={profile.photoURL} name={profile.name} className="w-11 h-11 rounded-2xl" textClassName="text-base" />
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-[#08246B] dark:text-white flex items-center gap-1.5 truncate">
                <span className="truncate">{profile.name}</span>
                {profile.verified && (
                  <span title={t('career.verifiedBadge')}>
                    <CheckCircle2 size={15} className="text-blue-500 fill-blue-500/15 shrink-0" />
                  </span>
                )}
              </h2>
              <p className="text-xs font-semibold text-[#FF6A00] truncate">{profile.title}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            {isAdmin && (
              <button
                type="button"
                disabled={togglingVerify}
                onClick={handleToggleVerify}
                className={`min-h-[36px] px-3 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50 ${
                  profile.verified
                    ? 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/30 hover:bg-blue-500/25'
                    : 'bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-blue-500'
                }`}
              >
                <ShieldCheck size={14} />
                {profile.verified ? 'Verified' : 'Verify Pro'}
              </button>
            )}
            <button
              type="button"
              onClick={onToggleSave}
              aria-label={isSaved ? 'Remove bookmark' : 'Save talent'}
              className={`min-h-[36px] w-9 rounded-xl border flex items-center justify-center transition-colors ${
                isSaved
                  ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/20 border-[#FF6A00]/40 text-[#FF6A00]'
                  : 'bg-white dark:bg-[var(--dark-surface)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:border-[#FF6A00]'
              }`}
            >
              <Bookmark size={14} className={isSaved ? 'fill-[#FF6A00]' : ''} />
            </button>
            {!isOwner && (
              <button
                type="button"
                onClick={() => {
                  if (!isGuestMode && (!authUser || !authUser.emailVerified)) {
                    openAuthPrompt('signin');
                    return;
                  }
                  onSendMessage(profile.uid, profile.name);
                }}
                className="min-h-[36px] px-3.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center gap-1.5 shadow-sm"
              >
                <MessageCircle size={14} />
                {t('career.sendMessage')}
              </button>
            )}
            <button
              type="button"
              onClick={handleShare}
              className="min-h-[36px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5 hover:border-[#FF6A00]"
            >
              <Share2 size={14} />
              {t('career.share')}
            </button>
            {isOwner && (
              <button
                type="button"
                onClick={onEdit}
                className="min-h-[36px] px-3 rounded-xl bg-[#FF6A00] text-xs font-semibold text-white flex items-center gap-1.5"
              >
                <Edit3 size={14} />
                {t('career.edit')}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="w-8 h-8 rounded-xl flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="p-5 overflow-y-auto space-y-5 flex-1">
          {/* Quick Stats & Contacts */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
            <div className="flex flex-wrap items-center gap-4">
              <div>
                <span className="text-[10px] font-semibold text-[#4B5563] uppercase tracking-wider block">
                  Category
                </span>
                <span className="text-xs font-bold text-[#08246B] dark:text-white">
                  {getCareerCategoryLabel(profile.category, t)}
                </span>
              </div>
              {profile.location && (
                <div>
                  <span className="text-[10px] font-semibold text-[#4B5563] uppercase tracking-wider block">
                    Location
                  </span>
                  <span className="text-xs font-bold text-[#08246B] dark:text-white">{profile.location}</span>
                </div>
              )}
              <div>
                <span className="text-[10px] font-semibold text-[#4B5563] uppercase tracking-wider block">
                  Rating
                </span>
                <span className="text-xs font-bold text-[#FF6A00] flex items-center gap-1">
                  <Star size={13} className="fill-[#FF6A00]" />
                  {profile.ratingAvg.toFixed(1)} ({profile.ratingCount} ratings)
                </span>
              </div>
            </div>

            {/* Direct Contact Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              {profile.contacts?.phone && (
                <a
                  href={`tel:${profile.contacts.phone}`}
                  className="min-h-[36px] px-3 rounded-xl bg-[#08246B] text-white text-xs font-semibold flex items-center gap-1.5 hover:bg-[#061847]"
                >
                  <Phone size={13} />
                  Call
                </a>
              )}
              {profile.contacts?.telegram && (
                <a
                  href={`https://t.me/${profile.contacts.telegram.replace(/^@/, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[36px] px-3 rounded-xl bg-[#229ED9] text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <Send size={13} />
                  Telegram
                </a>
              )}
              {profile.contacts?.whatsapp && (
                <a
                  href={`https://wa.me/${profile.contacts.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[36px] px-3 rounded-xl bg-[#25D366] text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <MessageCircle size={13} />
                  WhatsApp
                </a>
              )}
              {profile.contacts?.email && (
                <a
                  href={`mailto:${profile.contacts.email}`}
                  className="min-h-[36px] px-3 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5"
                >
                  <Mail size={13} />
                  Email
                </a>
              )}
            </div>
          </div>

          {/* Status & Skills Strip */}
          <div className="flex flex-wrap items-center gap-2">
            <AvailabilityBadge availability={profile.availability} label={availabilityText} />
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#F1F5F9] dark:bg-[var(--dark-elevated)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] text-[11px] font-semibold">
              <Laptop size={12} />
              {workModeText}
            </span>
          </div>

          {/* Bio */}
          <div className="space-y-1.5">
            <h3 className="text-xs font-bold text-[#08246B] dark:text-white uppercase tracking-wider">
              About / Services
            </h3>
            <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed whitespace-pre-wrap">
              {profile.bio}
            </p>
          </div>

          {/* Skills */}
          {profile.skills && profile.skills.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-[#08246B] dark:text-white uppercase tracking-wider">
                Skills &amp; Tools
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {profile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Portfolio Links */}
          {profile.portfolioLinks.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-[#08246B] dark:text-white uppercase tracking-wider">
                Portfolio & Works
              </h3>
              <div className="flex flex-wrap gap-2">
                {profile.portfolioLinks.map((link) => (
                  <a
                    key={link}
                    href={link}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-[36px] px-3.5 py-2 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] text-xs font-semibold flex items-center gap-2 hover:underline"
                  >
                    <ExternalLink size={13} />
                    {link.replace(/^https?:\/\//, '')}
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Experience */}
          {profile.experience.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="text-xs font-bold text-[#08246B] dark:text-white uppercase tracking-wider">
                Professional Experience
              </h3>
              <div className="space-y-2">
                {profile.experience.map((ex) => (
                  <div
                    key={ex.id}
                    className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-bold text-[#08246B] dark:text-white">{ex.role}</h4>
                      <span className="text-[11px] font-mono text-[#FF6A00]">{ex.period}</span>
                    </div>
                    <p className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      {ex.company}
                    </p>
                    {ex.highlights && (
                      <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] pt-1">
                        {ex.highlights}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Ratings & Reviews Section */}
          <div className="space-y-3 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]">
            <h3 className="text-xs font-bold text-[#08246B] dark:text-white uppercase tracking-wider">
              Ratings & Reviews ({ratings.length})
            </h3>

            {!isOwner && (
              <form
                onSubmit={handleRateSubmit}
                className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#08246B] dark:text-white">{t('career.rateTitle')}:</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        aria-label={`Rate ${star} stars`}
                        onClick={() => setMyRating(star)}
                        className="p-1 text-[#FF6A00]"
                      >
                        <Star size={18} className={star <= myRating ? 'fill-[#FF6A00]' : 'text-[#CBD5E1]'} />
                      </button>
                    ))}
                  </div>
                </div>

                <input
                  type="text"
                  value={myReview}
                  onChange={(e) => setMyReview(e.target.value)}
                  placeholder="Leave a short review (optional)..."
                  maxLength={300}
                  className="w-full min-h-[38px] px-3 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white"
                />

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={submittingRating}
                    className="px-4 py-1.5 rounded-lg bg-[#FF6A00] text-white text-xs font-semibold disabled:opacity-50"
                  >
                    {submittingRating
                      ? 'Submitting...'
                      : hasExistingRating
                        ? t('career.updateRating')
                        : t('career.submitRating')}
                  </button>
                </div>
              </form>
            )}

            {ratings.length === 0 ? (
              <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] italic">
                No ratings or reviews yet. Be the first to rate!
              </p>
            ) : (
              <div className="space-y-2">
                {ratings.map((r) => (
                  <div
                    key={r.raterUid}
                    className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            size={12}
                            className={s <= r.rating ? 'text-[#FF6A00] fill-[#FF6A00]' : 'text-[#CBD5E1]'}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] font-mono text-[#4B5563]">
                        {new Date(r.createdAtMs).toLocaleDateString()}
                      </span>
                    </div>
                    {r.review && (
                      <p className="text-xs text-[#08246B] dark:text-white pt-0.5">{r.review}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function CareerChatModal({
  messages,
  profiles,
  myProfileName,
  initialPeer,
  isGuestMode = false,
  onGuestSendMessage,
  onGuestMarkRead,
  onGuestDeleteMessage,
  onViewProfile,
  onClose,
}: {
  messages: CareerMessage[];
  profiles: CareerProfile[];
  myProfileName?: string;
  initialPeer: CareerChatPeer | null;
  isGuestMode?: boolean;
  onGuestSendMessage?: (recipientUid: string, recipientName: string, text: string) => void;
  onGuestMarkRead?: (msgId: string) => void;
  onGuestDeleteMessage?: (msgId: string) => void;
  onViewProfile: (uid: string) => void;
  onClose: () => void;
}) {
  const { showNotice } = useNotice();
  const { t } = useI18n();
  const { authUser } = useAuth();
  const { setActiveCareerChatPeerUid } = useBroadcasts();
  const myUid = isGuestMode ? GUEST_DEMO_UID : authUser?.uid;

  const profilesByUid = useMemo(() => {
    const map = new Map<string, CareerProfile>();
    for (const p of profiles) {
      map.set(p.uid, p);
    }
    return map;
  }, [profiles]);

  const threads = useMemo(
    () => buildCareerChatThreads(messages, myUid, profilesByUid),
    [messages, myUid, profilesByUid],
  );

  const [filterMode, setFilterMode] = useState<CareerChatFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPeer, setSelectedPeer] = useState<CareerChatPeer | null>(initialPeer);
  const [draftText, setDraftText] = useState('');
  const [sending, setSending] = useState(false);
  const [showNewChatPicker, setShowNewChatPicker] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const composerRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (initialPeer) {
      setSelectedPeer(initialPeer);
      setShowNewChatPicker(false);
    }
  }, [initialPeer]);

  const filteredThreads = useMemo(
    () => filterCareerChatThreads(threads, filterMode, searchQuery),
    [threads, filterMode, searchQuery],
  );

  const activeThread = useMemo(() => {
    if (!selectedPeer) return null;
    return threads.find((th) => th.peerUid === selectedPeer.uid) ?? null;
  }, [threads, selectedPeer]);

  const resolvedPeer = useMemo<CareerChatPeer | null>(() => {
    if (!selectedPeer) return null;
    if (activeThread) {
      return {
        uid: activeThread.peerUid,
        name: activeThread.peerName,
        photoURL: activeThread.peerPhotoURL,
        title: activeThread.peerTitle,
      };
    }
    const p = profilesByUid.get(selectedPeer.uid);
    return {
      uid: selectedPeer.uid,
      name: p?.name || selectedPeer.name,
      photoURL: p?.photoURL || selectedPeer.photoURL,
      title: p?.title || selectedPeer.title,
    };
  }, [selectedPeer, activeThread, profilesByUid]);

  const availablePeers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return profiles
      .filter((p) => p.uid !== myUid && p.published)
      .filter((p) => {
        if (!q) return true;
        return (
          p.name.toLowerCase().includes(q) ||
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      })
      .slice(0, 12);
  }, [profiles, myUid, searchQuery]);

  // Mark incoming messages in the active conversation as read automatically
  useEffect(() => {
    if (!activeThread || !myUid) return;
    const unreadIncoming = activeThread.messages.filter(
      (m) => m.recipientUid === myUid && !m.read,
    );
    if (unreadIncoming.length === 0) return;
    unreadIncoming.forEach((m) => {
      if (isGuestMode) {
        onGuestMarkRead?.(m.id);
      } else {
        markCareerMessageRead(m.id);
      }
    });
  }, [activeThread, myUid, isGuestMode, onGuestMarkRead]);

  // Auto-scroll to newest message when thread changes or messages arrive
  useEffect(() => {
    if (!resolvedPeer) return;
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [resolvedPeer?.uid, activeThread?.messages.length]);

  useEffect(() => {
    setActiveCareerChatPeerUid(resolvedPeer?.uid ?? null);
    return () => {
      setActiveCareerChatPeerUid(null);
    };
  }, [resolvedPeer?.uid, setActiveCareerChatPeerUid]);

  const totalIncoming = useMemo(
    () => messages.filter((m) => m.recipientUid === myUid).length,
    [messages, myUid],
  );
  const totalOutgoing = useMemo(
    () => messages.filter((m) => m.senderUid === myUid).length,
    [messages, myUid],
  );
  const totalUnread = useMemo(
    () => messages.filter((m) => m.recipientUid === myUid && !m.read).length,
    [messages, myUid],
  );

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!resolvedPeer || sending) return;
    const text = draftText.trim();
    if (!text) return;

    setSending(true);
    try {
      if (isGuestMode) {
        onGuestSendMessage?.(resolvedPeer.uid, resolvedPeer.name, text);
      } else {
        await sendCareerMessage({
          recipientUid: resolvedPeer.uid,
          recipientName: resolvedPeer.name,
          senderName: myProfileName || authUser?.displayName || undefined,
          subject: DEFAULT_CHAT_SUBJECT,
          text,
        });
      }
      setDraftText('');
      composerRef.current?.focus();
    } catch (err: any) {
      showNotice(err?.message || 'Failed to send message.');
    } finally {
      setSending(false);
    }
  };

  const handleDeleteMsg = async (id: string) => {
    try {
      if (isGuestMode) {
        onGuestDeleteMessage?.(id);
      } else {
        await deleteCareerMessage(id);
      }
      showNotice('Message deleted.');
    } catch {
      showNotice('Failed to delete message.');
    }
  };

  const handleSelectProfileToChat = (p: CareerProfile) => {
    setSelectedPeer({
      uid: p.uid,
      name: p.name,
      photoURL: p.photoURL,
      title: p.title,
    });
    setShowNewChatPicker(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overscroll-contain">
      <div className="w-full max-w-4xl h-[88dvh] sm:h-[82dvh] rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] shadow-2xl overflow-hidden flex flex-col">
        {/* Top Modal Bar */}
        <div className="px-4 py-3 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between gap-2 shrink-0 bg-[#F8FAFC] dark:bg-[var(--dark-canvas)]">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#08246B] text-white flex items-center justify-center shrink-0">
              <MessageCircle size={17} className="text-[#FF6A00]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-[#08246B] dark:text-white truncate">
                  {t('career.chatTitle')}
                </h2>
                {totalUnread > 0 && (
                  <span className="px-1.5 py-0.5 rounded-md bg-[#FF6A00] text-[10px] font-mono tabular-nums font-bold text-white">
                    {totalUnread}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate">
                {t('career.chatSubtitle')} · {totalIncoming} {t('career.chatFilterIncoming')} · {totalOutgoing} {t('career.chatFilterOutgoing')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setShowNewChatPicker((v) => !v);
                setSelectedPeer(null);
              }}
              className={`min-h-[34px] px-3 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                showNewChatPicker
                  ? 'bg-[#FF6A00] text-white'
                  : 'bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]'
              }`}
            >
              <Plus size={13} />
              <span className="hidden sm:inline">{t('career.chatStartNew')}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close chat"
              className="w-8 h-8 rounded-xl flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Two-Pane Chat Body */}
        <div className="flex-1 min-h-0 flex overflow-hidden">
          {/* Left Pane: Conversations List */}
          <div
            className={`${
              resolvedPeer ? 'hidden md:flex' : 'flex'
            } w-full md:w-80 lg:w-[340px] flex-col border-r border-[#DDE4EA] dark:border-[var(--dark-border)] min-h-0 bg-white dark:bg-[var(--dark-surface)] shrink-0`}
          >
            {/* Search & Incoming/Outgoing Filter */}
            <div className="p-3 space-y-2.5 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] shrink-0">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A93A0]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('career.chatSearch')}
                  className="w-full min-h-[36px] pl-8 pr-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                />
              </div>

              {!showNewChatPicker && (
                <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                  {(
                    [
                      { id: 'all', label: t('career.chatFilterAll') },
                      { id: 'incoming', label: t('career.chatFilterIncoming') },
                      { id: 'outgoing', label: t('career.chatFilterOutgoing') },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setFilterMode(tab.id)}
                      className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold transition-colors whitespace-nowrap ${
                        filterMode === tab.id
                          ? 'bg-[#08246B] dark:bg-[#FF6A00] text-white shadow-sm'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Thread List OR New Chat Peer Picker */}
            <div className="flex-1 overflow-y-auto divide-y divide-[#EEF2F6] dark:divide-[var(--dark-border)]">
              {showNewChatPicker ? (
                <div className="p-2 space-y-1">
                  <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#8A93A0]">
                    {t('career.chatStartNew')}
                  </div>
                  {availablePeers.length === 0 ? (
                    <p className="px-3 py-6 text-center text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      {t('career.emptyTitle')}
                    </p>
                  ) : (
                    availablePeers.map((p) => (
                      <button
                        key={p.uid}
                        type="button"
                        onClick={() => handleSelectProfileToChat(p)}
                        className="w-full p-2.5 rounded-xl flex items-center gap-2.5 text-left hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-canvas)] transition-colors"
                      >
                        <CareerAvatar photoURL={p.photoURL} name={p.name} className="w-9 h-9 rounded-xl" />
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-[#08246B] dark:text-white truncate">
                            {p.name}
                          </div>
                          <div className="text-[11px] text-[#FF6A00] truncate">{p.title}</div>
                        </div>
                        <Send size={13} className="text-[#8A93A0] shrink-0" />
                      </button>
                    ))
                  )}
                </div>
              ) : filteredThreads.length === 0 ? (
                <div className="p-6 text-center space-y-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center mx-auto">
                    <MessageCircle size={20} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-[#08246B] dark:text-white">
                      {t('career.chatEmptyTitle')}
                    </p>
                    <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed">
                      {t('career.chatEmptyBody')}
                    </p>
                  </div>
                  {availablePeers.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setShowNewChatPicker(true)}
                      className="px-3.5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <Plus size={13} />
                      {t('career.chatStartNew')}
                    </button>
                  )}
                </div>
              ) : (
                filteredThreads.map((thread) => {
                  const isActive = resolvedPeer?.uid === thread.peerUid;
                  const lastIsOutgoing = thread.lastMessage.senderUid === myUid;
                  return (
                    <button
                      key={thread.peerUid}
                      type="button"
                      onClick={() =>
                        setSelectedPeer({
                          uid: thread.peerUid,
                          name: thread.peerName,
                          photoURL: thread.peerPhotoURL,
                          title: thread.peerTitle,
                        })
                      }
                      className={`w-full p-3 text-left flex items-start gap-2.5 transition-colors ${
                        isActive
                          ? 'bg-[#FFF0E6]/70 dark:bg-[#FF6A00]/15'
                          : thread.unreadCount > 0
                            ? 'bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] hover:bg-[#FFF0E6]/40 dark:hover:bg-[#FF6A00]/10'
                            : 'hover:bg-[#F8FAFC] dark:hover:bg-[var(--dark-canvas)]'
                      }`}
                    >
                      <CareerAvatar
                        photoURL={thread.peerPhotoURL}
                        name={thread.peerName}
                        className="w-10 h-10 rounded-xl"
                      />
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="text-xs font-bold text-[#08246B] dark:text-white truncate">
                            {thread.peerName}
                          </span>
                          <span className="text-[10px] font-mono tabular-nums text-[#8A93A0] shrink-0">
                            {formatChatTimestamp(thread.lastMessage.createdAtMs)}
                          </span>
                        </div>

                        {thread.peerTitle && (
                          <div className="text-[10px] font-medium text-[#FF6A00] truncate">
                            {thread.peerTitle}
                          </div>
                        )}

                        <div className="flex items-center justify-between gap-2 pt-0.5">
                          <p
                            className={`text-[11px] truncate ${
                              thread.unreadCount > 0
                                ? 'font-semibold text-[#08246B] dark:text-white'
                                : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                            }`}
                          >
                            {lastIsOutgoing ? `${t('career.chatYou')}: ` : ''}
                            {thread.lastMessage.text}
                          </p>
                          {thread.unreadCount > 0 ? (
                            <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF6A00] text-[10px] font-mono tabular-nums font-bold text-white flex items-center justify-center shrink-0">
                              {thread.unreadCount}
                            </span>
                          ) : lastIsOutgoing ? (
                            thread.lastMessage.read ? (
                              <CheckCheck size={13} className="text-blue-500 shrink-0" />
                            ) : (
                              <Check size={13} className="text-[#8A93A0] shrink-0" />
                            )
                          ) : null}
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Pane: Active Chat Thread */}
          <div
            className={`${
              resolvedPeer ? 'flex' : 'hidden md:flex'
            } flex-1 flex-col min-w-0 min-h-0 bg-[#F8FAFC] dark:bg-[var(--dark-canvas)]`}
          >
            {!resolvedPeer ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-2.5">
                <div className="w-12 h-12 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#FF6A00] flex items-center justify-center shadow-sm">
                  <MessageCircle size={22} />
                </div>
                <p className="text-xs font-semibold text-[#08246B] dark:text-white max-w-xs">
                  {t('career.chatSelectThread')}
                </p>
              </div>
            ) : (
              <>
                {/* Thread Header */}
                <div className="px-3.5 py-2.5 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] flex items-center justify-between gap-2 shrink-0">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <button
                      type="button"
                      onClick={() => setSelectedPeer(null)}
                      aria-label="Back to conversations"
                      className="md:hidden w-8 h-8 rounded-xl flex items-center justify-center text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] shrink-0"
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <CareerAvatar
                      photoURL={resolvedPeer.photoURL}
                      name={resolvedPeer.name}
                      className="w-9 h-9 rounded-xl"
                    />
                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-sm font-bold text-[#08246B] dark:text-white truncate">
                        {resolvedPeer.name}
                      </h3>
                      <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate">
                        {resolvedPeer.title || 'Career Directory Member'}
                      </p>
                    </div>
                  </div>

                  {profilesByUid.has(resolvedPeer.uid) && (
                    <button
                      type="button"
                      onClick={() => onViewProfile(resolvedPeer.uid)}
                      className="px-2.5 py-1.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] whitespace-nowrap shrink-0"
                    >
                      {t('career.viewProfile')}
                    </button>
                  )}
                </div>

                {/* Chat Messages Stream */}
                <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-2.5">
                  {!activeThread || activeThread.messages.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-2">
                      <CareerAvatar
                        photoURL={resolvedPeer.photoURL}
                        name={resolvedPeer.name}
                        className="w-12 h-12 rounded-2xl"
                        textClassName="text-lg"
                      />
                      <p className="text-xs font-bold text-[#08246B] dark:text-white">
                        {resolvedPeer.name}
                      </p>
                      <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] max-w-xs">
                        {t('career.chatSayHello')}
                      </p>
                    </div>
                  ) : (
                    activeThread.messages.map((m) => {
                      const isOutgoing = m.senderUid === myUid;
                      const showSubject =
                        Boolean(m.subject) &&
                        m.subject.trim().toLowerCase() !== DEFAULT_CHAT_SUBJECT.toLowerCase();
                      return (
                        <div
                          key={m.id}
                          className={`group flex items-end gap-1.5 ${
                            isOutgoing ? 'justify-end' : 'justify-start'
                          }`}
                        >
                          {isOutgoing && (
                            <button
                              type="button"
                              onClick={() => handleDeleteMsg(m.id)}
                              aria-label="Delete message"
                              title="Delete"
                              className="opacity-60 sm:opacity-0 sm:group-hover:opacity-100 p-1 rounded-lg text-[#8A93A0] hover:text-red-500 transition-opacity shrink-0"
                            >
                              <Trash2 size={12} />
                            </button>
                          )}

                          <div
                            className={`max-w-[82%] sm:max-w-[75%] px-3.5 py-2.5 rounded-2xl shadow-xs space-y-1 ${
                              isOutgoing
                                ? 'bg-[#FF6A00] text-white rounded-br-md'
                                : 'bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white border border-[#DDE4EA] dark:border-[var(--dark-border)] rounded-bl-md'
                            }`}
                          >
                            {showSubject && (
                              <div
                                className={`text-[10px] font-bold ${
                                  isOutgoing ? 'text-white/85' : 'text-[#FF6A00]'
                                }`}
                              >
                                {m.subject}
                              </div>
                            )}
                            <p className="text-xs whitespace-pre-wrap break-words leading-relaxed">
                              {m.text}
                            </p>
                            <div
                              className={`flex items-center justify-end gap-1 text-[10px] font-mono tabular-nums ${
                                isOutgoing ? 'text-white/80' : 'text-[#8A93A0]'
                              }`}
                            >
                              <span>{formatChatTimestamp(m.createdAtMs)}</span>
                              {isOutgoing &&
                                (m.read ? (
                                  <CheckCheck size={12} className="text-white" />
                                ) : (
                                  <Check size={12} className="text-white/75" />
                                ))}
                            </div>
                          </div>

                          {!isOutgoing && (
                            <button
                              type="button"
                              onClick={() => handleDeleteMsg(m.id)}
                              aria-label="Delete message"
                              title="Delete"
                              className="opacity-60 sm:opacity-0 sm:group-hover:opacity-100 p-1 rounded-lg text-[#8A93A0] hover:text-red-500 transition-opacity shrink-0"
                            >
                              <Trash2 size={12} />
                            </button>
                          )}
                        </div>
                      );
                    })
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Chat Composer Bar */}
                <form
                  onSubmit={handleSend}
                  className="px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom,0px))] border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] flex items-end gap-2 shrink-0"
                >
                  <textarea
                    ref={composerRef}
                    value={draftText}
                    onChange={(e) => setDraftText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSend();
                      }
                    }}
                    placeholder={t('career.chatPlaceholder')}
                    rows={1}
                    maxLength={800}
                    className="flex-1 min-h-[40px] max-h-28 px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00] resize-none leading-snug"
                  />
                  <button
                    type="submit"
                    disabled={sending || !draftText.trim()}
                    aria-label={t('career.chatSend')}
                    className="min-h-[40px] px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm disabled:opacity-45 transition-colors shrink-0"
                  >
                    <Send size={14} />
                    <span className="hidden sm:inline">{t('career.chatSend')}</span>
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
