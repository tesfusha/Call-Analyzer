import { useState, useEffect, useMemo } from 'react';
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
import { useCalls } from '@/src/store/CallsContext';
import { CustomSelect } from '@/src/components/CustomSelect';

const CAREER_CATEGORIES = [
  'All',
  'Design & Creative',
  'Software & Tech',
  'Business & Finance',
  'Marketing & Media',
  'Engineering & Trades',
  'Education & Consulting',
];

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

const SUGGESTED_SKILLS = [
  'Photoshop',
  'Figma',
  'React',
  'TypeScript',
  'Video Editing',
  'Accounting',
  'Digital Marketing',
  'AutoCAD',
  'Amharic / English',
  'UI/UX',
  'Python',
  'Project Management',
];

const SAVED_CAREER_PROFILES_KEY = 'callanalyzer.careerSaved.v1';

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
}: {
  availability?: CareerAvailability;
  label: string;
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
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg border text-[10px] font-semibold whitespace-nowrap ${cfg.pill}`}>
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${cfg.dot}`} />
      {label}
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

export function CareerTab() {
  const { authUser, isAdmin, t, showNotice, openAuthPrompt } = useCalls();
  const [profiles, setProfiles] = useState<CareerProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCity, setSelectedCity] = useState('All');
  const [selectedWorkMode, setSelectedWorkMode] = useState<'all' | CareerWorkMode>('all');
  const [selectedAvailability, setSelectedAvailability] = useState<'all' | CareerAvailability>('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [savedUids, setSavedUids] = useState<string[]>(() => loadSavedCareerUids());
  const [sortBy, setSortBy] = useState<'rating' | 'newest' | 'verified'>('rating');

  const [myProfile, setMyProfile] = useState<CareerProfile | null>(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [viewProfileUid, setViewProfileUid] = useState<string | null>(null);
  const [messages, setMessages] = useState<CareerMessage[]>([]);
  const [messagesModalOpen, setMessagesModalOpen] = useState(false);
  const [sendMessageTo, setSendMessageTo] = useState<{ uid: string; name: string } | null>(null);

  useEffect(() => {
    const unsub = subscribePublishedCareerProfiles(
      (list) => {
        setProfiles(list);
        setLoading(false);
      },
      () => {
        setLoading(false);
      },
    );
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!authUser || !authUser.emailVerified) {
      setMyProfile(null);
      setMessages([]);
      return;
    }
    fetchMyCareerProfile(authUser.uid).then((p) => {
      setMyProfile(p);
    });
    const unsubMsg = subscribeCareerMessages((list) => {
      setMessages(list);
    });
    return () => unsubMsg();
  }, [authUser]);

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
    if (!authUser) return 0;
    return messages.filter((m) => m.recipientUid === authUser.uid && !m.read).length;
  }, [messages, authUser]);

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
    if (!authUser || !authUser.emailVerified) {
      openAuthPrompt('signin');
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

        <div className="flex items-center gap-2 shrink-0 ml-auto md:ml-0">
          {authUser && authUser.emailVerified && (
            <button
              type="button"
              onClick={() => setMessagesModalOpen(true)}
              className="min-h-[38px] px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/25 text-white text-xs font-semibold flex items-center gap-1.5 backdrop-blur-sm transition-colors relative"
            >
              <MessageCircle size={15} className="text-[#FF6A00]" />
              {t('career.messages')}
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 px-1.5 py-0.5 rounded-full bg-[#FF6A00] text-[10px] font-bold text-white shadow">
                  {unreadCount}
                </span>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={handleOpenCreateOrEdit}
            className="min-h-[38px] px-3.5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold flex items-center gap-1.5 shadow-md transition-colors whitespace-nowrap"
          >
            <Plus size={14} />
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

          <div className="flex items-center gap-2 shrink-0">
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
              {cat === 'All' ? t('common.all') : cat}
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filteredProfiles.map((profile) => {
            const isSaved = savedUidSet.has(profile.uid);
            const skills = profile.skills ?? [];
            return (
              <div
                key={profile.uid}
                onClick={() => setViewProfileUid(profile.uid)}
                className="group rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 flex flex-col justify-between hover:border-[#FF6A00]/60 hover:shadow-md transition-all cursor-pointer"
              >
                <div className="space-y-3">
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
                        <span className="text-xs font-mono font-bold text-[#08246B] dark:text-white">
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

                  {/* Availability + Work Mode Row */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <AvailabilityBadge
                      availability={profile.availability}
                      label={availabilityLabel(profile.availability)}
                    />
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#F1F5F9] dark:bg-[var(--dark-elevated)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] text-[10px] font-semibold">
                      <Laptop size={10} />
                      {workModeLabel(profile.workMode)}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    <span>{profile.category}</span>
                    {profile.location && (
                      <>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <MapPin size={11} />
                          {profile.location}
                        </span>
                      </>
                    )}
                  </div>

                  <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] line-clamp-2 leading-relaxed">
                    {profile.bio}
                  </p>

                  {skills.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1">
                      {skills.slice(0, 4).map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded-md bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[10px] font-medium text-[#08246B] dark:text-slate-200"
                        >
                          {skill}
                        </span>
                      ))}
                      {skills.length > 4 && (
                        <span className="text-[10px] font-mono text-[#8A93A0]">
                          +{skills.length - 4}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between text-xs font-semibold text-[#08246B] dark:text-white">
                  <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    {t('career.experienceCount', { count: profile.experience.length })}
                  </span>
                  <span className="text-[#FF6A00] group-hover:underline">{t('career.viewProfile')} &rarr;</span>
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
          onClose={() => setEditModalOpen(false)}
          onSaved={(updated) => {
            setMyProfile(updated);
            setEditModalOpen(false);
          }}
        />
      )}

      {/* View Profile Modal */}
      {viewProfile && (
        <CareerProfileDetailModal
          profile={viewProfile}
          onClose={() => setViewProfileUid(null)}
          isOwner={authUser?.uid === viewProfile.uid}
          isAdmin={isAdmin}
          isSaved={savedUidSet.has(viewProfile.uid)}
          onToggleSave={() => toggleSavedUid(viewProfile.uid)}
          onEdit={() => {
            setViewProfileUid(null);
            setEditModalOpen(true);
          }}
          onSendMessage={(uid, name) => {
            setViewProfileUid(null);
            setSendMessageTo({ uid, name });
          }}
        />
      )}

      {/* Messages Center Modal */}
      {messagesModalOpen && (
        <CareerMessagesCenterModal
          messages={messages}
          onClose={() => setMessagesModalOpen(false)}
          onReply={(recipientUid, recipientName) => {
            setSendMessageTo({ uid: recipientUid, name: recipientName });
          }}
        />
      )}

      {/* Send Message Modal */}
      {sendMessageTo && (
        <CareerMessageModal
          recipientUid={sendMessageTo.uid}
          recipientName={sendMessageTo.name}
          onClose={() => setSendMessageTo(null)}
        />
      )}
    </div>
  );
}

const PROFILE_WIZARD_STEPS = [
  { id: 0, label: 'Identity', title: 'Basic Identity & Photo', subtitle: 'How clients recognize you at a glance', icon: User },
  { id: 1, label: 'About', title: 'Bio & Portfolio', subtitle: 'Highlight your services and showcase your work', icon: FileText },
  { id: 2, label: 'Experience', title: 'Work Experience', subtitle: 'Add past roles, clients, or projects (optional)', icon: Briefcase },
  { id: 3, label: 'Publish', title: 'Contacts & Publish', subtitle: 'Choose how people reach you and review your card', icon: Send },
] as const;

function CareerProfileEditModal({
  initialProfile,
  onClose,
  onSaved,
}: {
  initialProfile: CareerProfile | null;
  onClose: () => void;
  onSaved: (p: CareerProfile) => void;
}) {
  const { authUser, showNotice, t } = useCalls();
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

  const addSkillTag = (rawSkill: string) => {
    const clean = rawSkill.trim().slice(0, 40);
    if (!clean) return;
    if (skills.some((s) => s.toLowerCase() === clean.toLowerCase())) {
      setSkillInput('');
      return;
    }
    if (skills.length >= 10) {
      showNotice('You can add up to 10 skill tags.');
      return;
    }
    setSkills((prev) => [...prev, clean]);
    setSkillInput('');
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
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showNotice('Image file size must be under 2MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxSize = 250;
        let width = img.width;
        let height = img.height;
        if (width > height) {
          if (width > maxSize) {
            height *= maxSize / width;
            width = maxSize;
          }
        } else {
          if (height > maxSize) {
            width *= maxSize / height;
            height = maxSize;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        setPhotoURL(dataUrl);
        showNotice('Profile picture uploaded successfully!', 'success');
      };
      img.src = event.target?.result as string;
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

      const updatedProfile: CareerProfile = {
        uid: authUser!.uid,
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
        published ? 'Career profile published successfully!' : 'Career profile draft saved!',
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
                  className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-[11px] font-semibold transition-all border ${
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
                  <span className="truncate">{s.label}</span>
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
                        {photoURL && (
                          <button
                            type="button"
                            onClick={() => setPhotoURL('')}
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
                      options={CAREER_CATEGORIES.filter((c) => c !== 'All').map((c) => ({ value: c, label: c }))}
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

                {/* Skills Tag Input */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      Key Skills & Tools (Up to 10)
                    </label>
                    <span className="text-[11px] font-mono tabular-nums text-[#8A93A0]">
                      {skills.length} / 10
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ',') {
                          e.preventDefault();
                          addSkillTag(skillInput);
                        }
                      }}
                      placeholder="Type a skill (e.g. Photoshop, React, Accounting) & press Enter"
                      maxLength={40}
                      className="flex-1 min-h-[38px] px-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                    />
                    <button
                      type="button"
                      onClick={() => addSkillTag(skillInput)}
                      className="min-h-[38px] px-3.5 rounded-xl bg-[#08246B] dark:bg-[#FF6A00] text-white text-xs font-semibold shrink-0"
                    >
                      Add
                    </button>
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

                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {SUGGESTED_SKILLS.filter(
                      (s) => !skills.some((existing) => existing.toLowerCase() === s.toLowerCase()),
                    )
                      .slice(0, 8)
                      .map((suggested) => (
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
          <div className="px-5 py-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] flex items-center justify-between gap-2.5 shrink-0">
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
                  type="button"
                  onClick={handleNext}
                  className="px-5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-xs font-semibold text-white inline-flex items-center gap-1.5 shadow-sm transition-colors"
                >
                  <span>{step === 2 && experienceList.length === 0 ? 'Skip / Next' : 'Next'}</span>
                  <ArrowRight size={14} />
                </button>
              ) : (
                <button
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
    </div>
  );
}

function CareerProfileDetailModal({
  profile,
  onClose,
  isOwner,
  isAdmin,
  isSaved,
  onToggleSave,
  onEdit,
  onSendMessage,
}: {
  profile: CareerProfile;
  onClose: () => void;
  isOwner: boolean;
  isAdmin: boolean;
  isSaved: boolean;
  onToggleSave: () => void;
  onEdit: () => void;
  onSendMessage: (uid: string, name: string) => void;
}) {
  const { authUser, t, showNotice, openAuthPrompt } = useCalls();
  const [ratings, setRatings] = useState<CareerRatingRecord[]>([]);
  const [myRating, setMyRating] = useState<number>(5);
  const [myReview, setMyReview] = useState<string>('');
  const [hasExistingRating, setHasExistingRating] = useState(false);
  const [submittingRating, setSubmittingRating] = useState(false);
  const [togglingVerify, setTogglingVerify] = useState(false);

  useEffect(() => {
    const unsub = subscribeProfileRatings(profile.uid, (list) => {
      setRatings(list);
      if (authUser) {
        const existing = list.find((r) => r.raterUid === authUser.uid);
        if (existing) {
          setHasExistingRating(true);
          setMyRating(existing.rating);
          setMyReview(existing.review || '');
        } else {
          setHasExistingRating(false);
        }
      }
    });
    return () => unsub();
  }, [profile.uid, authUser]);

  const handleToggleVerify = async () => {
    if (!isAdmin) return;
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
    if (!authUser || !authUser.emailVerified) {
      openAuthPrompt('signin');
      return;
    }
    if (isOwner) {
      showNotice('You cannot rate your own profile.');
      return;
    }

    setSubmittingRating(true);
    try {
      await rateCareerProfile({
        profileUid: profile.uid,
        rating: myRating,
        review: myReview,
      });
      showNotice(
        hasExistingRating ? 'Rating updated successfully!' : 'Rating submitted successfully!',
        'success',
      );
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Failed to submit rating');
    } finally {
      setSubmittingRating(false);
    }
  };

  const handleShare = async () => {
    const shareText = `Check out ${profile.name} (${profile.title}) on Call Analyzer - ETH Career Directory! ★ ${profile.ratingAvg.toFixed(1)}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: profile.name, text: shareText, url: window.location.href });
        return;
      } catch {
        // Fallback
      }
    }
    await navigator.clipboard.writeText(window.location.href);
    showNotice('Profile link copied to clipboard!', 'success');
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
                  if (!authUser || !authUser.emailVerified) {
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
              className="w-8 h-8 rounded-xl flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="p-5 overflow-y-auto space-y-5 flex-1">
          {/* Quick Stats & Contacts */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
            <div className="flex items-center gap-4">
              <div>
                <span className="text-[10px] font-semibold text-[#4B5563] uppercase tracking-wider block">
                  Category
                </span>
                <span className="text-xs font-bold text-[#08246B] dark:text-white">{profile.category}</span>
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
            <div className="flex items-center gap-2">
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
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#08246B] dark:text-white">{t('career.rateTitle')}:</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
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

function CareerMessageModal({
  recipientUid,
  recipientName,
  onClose,
}: {
  recipientUid: string;
  recipientName: string;
  onClose: () => void;
}) {
  const { showNotice } = useCalls();
  const [subject, setSubject] = useState('');
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !text.trim()) {
      showNotice('Subject and message text are required.');
      return;
    }
    setSending(true);
    try {
      await sendCareerMessage({
        recipientUid,
        recipientName,
        subject: subject.trim(),
        text: text.trim(),
      });
      showNotice('Message sent successfully!', 'success');
      onClose();
    } catch (err: any) {
      showNotice(err?.message || 'Failed to send message.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-[#FF6A00]/10 text-[#FF6A00] flex items-center justify-center font-bold">
              <MessageCircle size={18} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#08246B] dark:text-white">Message Professional</h2>
              <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">To: {recipientName}</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="p-1 text-[#8A93A0] hover:text-[#08246B]">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Design Project Inquiry"
              maxLength={100}
              required
              className="w-full min-h-[40px] px-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">Message</label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write your professional inquiry or project details here..."
              rows={4}
              maxLength={800}
              required
              className="w-full p-3 rounded-xl bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00] resize-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={sending}
              className="px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-xs font-semibold shadow-md disabled:opacity-50"
            >
              {sending ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function CareerMessagesCenterModal({
  messages,
  onClose,
  onReply,
}: {
  messages: CareerMessage[];
  onClose: () => void;
  onReply: (recipientUid: string, recipientName: string) => void;
}) {
  const { authUser, showNotice } = useCalls();
  const [activeTab, setActiveTab] = useState<'inbox' | 'outbox'>('inbox');
  const myUid = authUser?.uid;

  const inbox = messages.filter((m) => m.recipientUid === myUid);
  const outbox = messages.filter((m) => m.senderUid === myUid);
  const currentList = activeTab === 'inbox' ? inbox : outbox;

  useEffect(() => {
    if (activeTab === 'inbox') {
      inbox.forEach((m) => {
        if (!m.read) {
          markCareerMessageRead(m.id);
        }
      });
    }
  }, [activeTab, messages]);

  const handleDelete = async (id: string) => {
    try {
      await deleteCareerMessage(id);
      showNotice('Message deleted.');
    } catch {
      showNotice('Failed to delete message.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 shadow-2xl space-y-4 max-h-[85vh] flex flex-col">
        <div className="flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#08246B]/10 text-[#08246B] dark:text-white flex items-center justify-center font-bold">
              <MessageCircle size={18} className="text-[#FF6A00]" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#08246B] dark:text-white">Career Messages Center</h2>
              <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">Manage your inquiries (Inbox & Outbox)</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="p-1 text-[#8A93A0] hover:text-[#08246B]">
            <X size={18} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] pb-3 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('inbox')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center gap-2 ${
              activeTab === 'inbox'
                ? 'bg-[#08246B] text-white dark:bg-[#FF6A00]'
                : 'bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-slate-100'
            }`}
          >
            Inbox ({inbox.length})
            {inbox.filter((m) => !m.read).length > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-[#FF6A00] text-[10px] text-white font-bold">
                {inbox.filter((m) => !m.read).length}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('outbox')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
              activeTab === 'outbox'
                ? 'bg-[#08246B] text-white dark:bg-[#FF6A00]'
                : 'bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-slate-100'
            }`}
          >
            Outbox ({outbox.length})
          </button>
        </div>

        {/* Message List */}
        <div className="space-y-3 overflow-y-auto flex-1 pr-1">
          {currentList.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <MessageCircle size={32} className="mx-auto text-[#8A93A0]" />
              <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] italic">
                No messages in {activeTab}.
              </p>
            </div>
          ) : (
            currentList.map((m) => (
              <div
                key={m.id}
                className={`p-3.5 rounded-xl border transition-all space-y-2 ${
                  !m.read && activeTab === 'inbox'
                    ? 'bg-[#FFF0E6]/40 dark:bg-[#FF6A00]/10 border-[#FF6A00]/50'
                    : 'bg-[#F8FAFC] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#08246B] dark:text-white">
                      {activeTab === 'inbox' ? `From: ${m.senderName}` : `To: ${m.recipientName}`}
                    </span>
                    {!m.read && activeTab === 'inbox' && (
                      <span className="px-1.5 py-0.5 rounded bg-[#FF6A00] text-[9px] font-bold text-white uppercase">
                        New
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-mono text-[#4B5563]">
                    {new Date(m.createdAtMs).toLocaleString()}
                  </span>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[#FF6A00]">{m.subject}</h4>
                  <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] pt-1 whitespace-pre-wrap leading-relaxed">
                    {m.text}
                  </p>
                </div>

                <div className="flex items-center justify-end gap-2 pt-1 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]">
                  {activeTab === 'inbox' && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onReply(m.senderUid, m.senderName);
                      }}
                      className="px-3 py-1 rounded-lg bg-[#08246B] text-white text-[11px] font-semibold flex items-center gap-1 hover:bg-[#061847]"
                    >
                      <Send size={11} /> Reply
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDelete(m.id)}
                    className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg transition-colors"
                    title="Delete Message"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
