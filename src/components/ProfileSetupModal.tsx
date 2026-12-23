import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Cloud,
  FileText,
  Lock,
  LogOut,
  Phone,
  ShieldCheck,
  Sparkles,
  User as UserIcon,
  X,
} from 'lucide-react';
import { ALOHE_AVATARS, AVATAR_COLLECTIONS, type AvatarCollection } from '@/src/lib/avatars';
import { useBackHandler } from '@/src/lib/backNavigation';
import { triggerHaptic } from '@/src/lib/haptics';
import { useLockBodyScroll } from '@/src/lib/useLockBodyScroll';


import { useI18n, useAuth, useSecurity } from '@/src/store/callsSlices';
type SetupStepKey = 'identity' | 'bio' | 'avatar' | 'pin' | 'google';

const MAX_BIO_LENGTH = 120;
const QUICK_COLLECTIONS: AvatarCollection[] = ['vibrent', '3d', 'memo', 'toon'];

export const ProfileSetupModal = memo(function ProfileSetupModal({
  open,
  onComplete,
}: {
  open: boolean;
  onComplete: () => void;
}) {
  const { uiLang } = useI18n();
  const {
    authUser,
    isTelegramSession,
    telegramAccount,
    profileName,
    userPhone,
    userBio,
    userPhotoUrl,
    updateUserProfile,
    connectGoogleFromTelegram,
    signOutAccount,
  } = useAuth();
  const { biometricAvailable, pinEnabled, setAppPin } = useSecurity();

  const isAm = uiLang === 'am';
  useLockBodyScroll(open);
  const prefersReducedMotion = useReducedMotion();
  const prevOpenRef = useRef(false);

  const resolvedName =
    profileName?.trim() ||
    telegramAccount?.displayName?.trim() ||
    authUser?.displayName?.trim() ||
    authUser?.email?.split('@')[0] ||
    '';

  const needsPinStep = !biometricAvailable && !pinEnabled;

  const steps = useMemo<SetupStepKey[]>(() => {
    const base: SetupStepKey[] = needsPinStep
      ? ['identity', 'bio', 'avatar', 'pin']
      : ['identity', 'bio', 'avatar'];
    if (isTelegramSession) {
      base.push('google');
    }
    return base;
  }, [needsPinStep, isTelegramSession]);

  const [stepIdx, setStepIdx] = useState(0);
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [bio, setBio] = useState('');
  const [selectedPhotoUrl, setSelectedPhotoUrl] = useState<string | null>(null);
  const [avatarCollection, setAvatarCollection] = useState<AvatarCollection>('vibrent');
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [saving, setSaving] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const wasOpen = prevOpenRef.current;
    prevOpenRef.current = open;
    if (!open || wasOpen) return;
    setStepIdx(0);
    setUsername(resolvedName);
    setPhone(userPhone ?? '');
    setBio(userBio?.trim() || '');
    setSelectedPhotoUrl(userPhotoUrl ?? null);
    setAvatarCollection('vibrent');
    setPin('');
    setConfirmPin('');
    setGoogleBusy(false);
    setError(null);
  }, [open, resolvedName, userPhone, userBio, userPhotoUrl]);

  // If the user started in Telegram and finished Google Sign-In while this modal was open,
  // mark setup complete and close cleanly.
  useEffect(() => {
    if (open && !isTelegramSession && authUser?.emailVerified && googleBusy) {
      setGoogleBusy(false);
      onComplete();
    }
  }, [open, isTelegramSession, authUser?.emailVerified, googleBusy, onComplete]);

  const currentStep = steps[Math.min(stepIdx, steps.length - 1)] ?? 'identity';
  const isLastStep = stepIdx >= steps.length - 1;
  const isMandatoryGoogleStep = isTelegramSession && currentStep === 'google';

  useBackHandler({
    id: 'profile-setup-modal',
    active: open,
    priority: 52,
    onBack: () => {
      if (stepIdx > 0) {
        setError(null);
        setStepIdx((prev) => Math.max(0, prev - 1));
      } else if (!isTelegramSession) {
        onComplete();
      }
    },
  });

  const filteredAvatars = useMemo(
    () => ALOHE_AVATARS.filter((item) => item.collection === avatarCollection).slice(0, 16),
    [avatarCollection],
  );

  const initials = (username || resolvedName || authUser?.email || 'U')
    .trim()
    .slice(0, 2)
    .toUpperCase();

  const saveProfileDraft = async (): Promise<boolean> => {
    const cleanName = username.trim() || resolvedName || authUser?.email?.split('@')[0] || 'User';
    setSaving(true);
    try {
      const res = await updateUserProfile({
        displayName: cleanName,
        phone: phone.trim() || null,
        bio: bio.trim() || null,
        photoURL: selectedPhotoUrl,
      });
      if (!res.ok) {
        setError(res.error || (isAm ? 'መገለጫውን ማስቀመጥ አልተቻለም።' : 'Could not save profile.'));
        return false;
      }
      return true;
    } finally {
      setSaving(false);
    }
  };

  const handleConnectGoogleStep = async () => {
    setError(null);
    triggerHaptic('tap');
    setGoogleBusy(true);
    try {
      // Ensure latest profile draft is persisted to the Telegram scope before merging into Google
      await saveProfileDraft();
      const res = await connectGoogleFromTelegram();
      if (!res.ok) {
        setError(
          res.error ||
            (isAm
              ? 'Google መለያ ማገናኘት አልተቻለም። እባክዎ እንደገና ይሞክሩ።'
              : 'Could not connect Google account. Please try again.'),
        );
        return;
      }
      onComplete();
    } finally {
      setGoogleBusy(false);
    }
  };

  const handleNextOrDone = async () => {
    setError(null);
    triggerHaptic('tap');

    if (currentStep === 'identity') {
      if (!username.trim()) {
        setError(
          isAm
            ? 'እባክዎ ስምዎን ያስገቡ (ለምሳሌ Tesfish)።'
            : 'Enter your username (e.g. Tesfish) or tap Skip.',
        );
        return;
      }
      setStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
      return;
    }

    if (currentStep === 'bio') {
      setStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
      return;
    }

    if (currentStep === 'avatar') {
      const ok = await saveProfileDraft();
      if (!ok) return;
      if (isLastStep) {
        onComplete();
      } else {
        setStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
      }
      return;
    }

    if (currentStep === 'pin') {
      if (!/^\d{4}$/.test(pin)) {
        setError(
          isAm ? 'ባለ 4 አሃዝ PIN ያስገቡ ወይም ዝለል ይጫኑ።' : 'Enter a 4-digit PIN or tap Skip.',
        );
        return;
      }
      if (pin !== confirmPin) {
        setError(
          isAm ? 'ሁለቱም ባለ 4 አሃዝ PIN ተመሳሳይ መሆን አለባቸው።' : 'Both 4-digit PIN fields must match.',
        );
        return;
      }
      setSaving(true);
      try {
        await setAppPin(pin);
        if (isLastStep) {
          onComplete();
        } else {
          setStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
        }
      } finally {
        setSaving(false);
      }
      return;
    }

    if (currentStep === 'google') {
      await handleConnectGoogleStep();
    }
  };

  const handleSkipStep = async () => {
    if (isMandatoryGoogleStep) return;
    setError(null);
    triggerHaptic('tap');

    if (isLastStep) {
      if (
        username.trim() !== resolvedName ||
        phone.trim() !== (userPhone ?? '') ||
        bio.trim() !== (userBio?.trim() || '') ||
        selectedPhotoUrl !== (userPhotoUrl ?? null)
      ) {
        void saveProfileDraft();
      }
      onComplete();
      return;
    }

    if (currentStep === 'avatar') {
      if (
        username.trim() !== resolvedName ||
        phone.trim() !== (userPhone ?? '') ||
        bio.trim() !== (userBio?.trim() || '')
      ) {
        void saveProfileDraft();
      }
    }

    setStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
  };

  const stepMeta: Record<
    SetupStepKey,
    { title: string; subtitle: string; icon: typeof UserIcon }
  > = {
    identity: {
      title: isAm ? 'መገለጫዎን ያዘጋጁ' : 'Set up your profile',
      subtitle: isAm
        ? 'ስምዎን እና ስልክ ቁጥርዎን ያስገቡ — ለፈጣን ማጋራት እና መገለጫዎ ይጠቅማል።'
        : 'Add your username and phone number for quick sharing and future Call ID.',
      icon: UserIcon,
    },
    bio: {
      title: isAm ? 'አጭር መግለጫ (BIO) ያክሉ' : 'Add a short BIO',
      subtitle: isAm
        ? 'በመገለጫ ካርድዎ ላይ የሚታይ አጭር መግለጫ።'
        : 'A quick one-liner shown on your profile card.',
      icon: FileText,
    },
    avatar: {
      title: isAm ? 'አቫታርዎን ይምረጡ' : 'Choose your avatar',
      subtitle: isAm
        ? 'ለመገለጫዎ የሚመች ምስል ይምረጡ — በማንኛውም ጊዜ መቀየር ይችላሉ።'
        : 'Pick a look for your profile — you can change it anytime.',
      icon: Sparkles,
    },
    pin: {
      title: isAm ? 'ባለ 5 ደቂቃ App Lock PIN ያብሩ' : 'Enable 5-min App Lock PIN',
      subtitle: isAm
        ? 'ይህ ስልክ የጣት አሻራ መቆለፊያ የለውም። የጥሪ ታሪክዎን ለመጠበቅ ባለ 4 አሃዝ PIN ያዘጋጁ።'
        : 'This device has no fingerprint lock. Set a 4-digit PIN to protect your call log automatically after 5 minutes.',
      icon: ShieldCheck,
    },
    google: {
      title: isAm ? 'Google መለያዎን ያገናኙ' : 'Connect your Google Account',
      subtitle: isAm
        ? 'መገለጫዎን ለማጠናቀቅ፣ ውሂብዎን ለመጠበቅ (Cloud Backup) እና Career Hub / Support Chat ለመጠቀም Google መለያ ማገናኘት አስፈላጊ ነው።'
        : 'Final step to finish your profile — connects Cloud Backup, Career Hub & Support Chat while preserving your Telegram profile.',
      icon: Cloud,
    },
  };

  const meta = stepMeta[currentStep];
  const StepIcon = meta.icon;
  const progressPct = Math.round(((stepIdx + 1) / steps.length) * 100);

  const modalContent = (
    <AnimatePresence>
      {open && (
        <motion.div
          key="profile-setup-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.08 : 0.14 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain"
        >
          <motion.div
            key="profile-setup-dialog"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.985 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: prefersReducedMotion ? 0.08 : 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col h-[76vh] h-[76dvh] sm:h-[550px] max-h-[88vh] max-h-[88dvh] overflow-hidden shadow-xl will-change-transform"
            role="dialog"
            aria-modal="true"
            aria-label="Profile setup"
          >
            {/* Header & Progress */}
            <div className="shrink-0 p-5 pb-4 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0">
                    <StepIcon size={19} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-[#FF6A00] tabular-nums">
                      {isAm
                        ? `ደረጃ ${stepIdx + 1} ከ ${steps.length}`
                        : `Step ${stepIdx + 1} of ${steps.length}`}
                    </p>
                    <h2 className="text-base font-bold text-[#08246B] dark:text-white leading-snug">
                      {meta.title}
                    </h2>
                  </div>
                </div>
                {!isTelegramSession && (
                  <button
                    type="button"
                    onClick={onComplete}
                    aria-label={isAm ? 'መገለጫ ዝግጅቱን ዝጋ' : 'Close profile setup'}
                    className="min-h-[40px] min-w-[40px] rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0 touch-manipulation"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>

              <div className="h-1.5 w-full rounded-full bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#FF6A00] transition-[width] duration-200 ease-out"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed">
                {meta.subtitle}
              </p>
            </div>

            {/* Fixed-height Step Body */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5">
              <motion.div
                key={currentStep}
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: prefersReducedMotion ? 0.06 : 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                {currentStep === 'identity' && (
                  <>
                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                        {isAm ? 'ስም (Username)' : 'Username'}
                      </span>
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        maxLength={120}
                        placeholder="e.g. Tesfish"
                        autoFocus
                        className="w-full min-h-[46px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2.5 text-sm text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex items-center gap-1.5">
                        <Phone size={13} className="text-[#FF6A00]" />
                        {isAm ? 'ስልክ ቁጥር' : 'Phone number'}
                      </span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        maxLength={40}
                        placeholder="+251 9XX XXX XXX"
                        className="w-full min-h-[46px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                      />
                    </label>
                  </>
                )}

                {currentStep === 'bio' && (
                  <label className="block space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                        {isAm ? 'አጭር መግለጫ (Short BIO)' : 'Short BIO'}
                      </span>
                      <span className="text-[11px] font-mono tabular-nums text-[#8A93A0]">
                        {bio.length}/{MAX_BIO_LENGTH}
                      </span>
                    </div>
                    <textarea
                      rows={3}
                      value={bio}
                      onChange={(e) => setBio(e.target.value.slice(0, MAX_BIO_LENGTH))}
                      maxLength={MAX_BIO_LENGTH}
                      placeholder={
                        isAm ? 'ለምሳሌ፡ ሥራ ፈጣሪ · አዲስ አበባ' : 'e.g. Business owner · Addis Ababa'
                      }
                      autoFocus
                      className="w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2.5 text-sm text-[#08246B] dark:text-white resize-none focus:outline-none focus:border-[#FF6A00]"
                    />
                  </label>
                )}

                {currentStep === 'avatar' && (
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        {selectedPhotoUrl ? (
                          <img
                            src={selectedPhotoUrl}
                            alt="Selected avatar"
                            referrerPolicy="no-referrer"
                            decoding="async"
                            className="w-11 h-11 rounded-full object-cover border border-[#FF6A00]/60 bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] shrink-0"
                          />
                        ) : (
                          <div className="w-11 h-11 rounded-full bg-[#FFF0E6] dark:bg-[#FF6A00]/20 text-[#FF6A00] font-bold text-sm flex items-center justify-center shrink-0">
                            {initials}
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#08246B] dark:text-white truncate">
                            {username.trim() || resolvedName || (isAm ? 'አቫታርዎ' : 'Your avatar')}
                          </p>
                          <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                            {selectedPhotoUrl
                              ? isAm
                                ? 'ምስል ተመርጧል'
                                : 'Custom avatar selected'
                              : isAm
                                ? 'ፊደላት በመጠቀም ላይ'
                                : 'Using initials'}
                          </p>
                        </div>
                      </div>
                      {selectedPhotoUrl && (
                        <button
                          type="button"
                          onClick={() => setSelectedPhotoUrl(null)}
                          className="min-h-[34px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap touch-manipulation"
                        >
                          {isAm ? 'ፊደላት ተጠቀም' : 'Use initials'}
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                      {AVATAR_COLLECTIONS.filter((c) => QUICK_COLLECTIONS.includes(c.key)).map((col) => {
                        const active = avatarCollection === col.key;
                        return (
                          <button
                            key={col.key}
                            type="button"
                            onClick={() => setAvatarCollection(col.key)}
                            className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap touch-manipulation transition-colors ${
                              active
                                ? 'bg-[#FF6A00] text-white'
                                : 'bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                            }`}
                          >
                            {col.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-4 gap-2">
                      {filteredAvatars.map((avatar) => {
                        const selected = selectedPhotoUrl === avatar.url;
                        return (
                          <button
                            key={avatar.id}
                            type="button"
                            onClick={() => setSelectedPhotoUrl(avatar.url)}
                            aria-label={`Select ${avatar.label}`}
                            className={`relative aspect-square rounded-2xl p-1 border transition-colors bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] touch-manipulation ${
                              selected
                                ? 'border-[#FF6A00] ring-2 ring-[#FF6A00]/30'
                                : 'border-[#DDE4EA] dark:border-[var(--dark-border)]'
                            }`}
                          >
                            <img
                              src={avatar.url}
                              alt={avatar.label}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="w-full h-full rounded-xl object-cover"
                            />
                            {selected && (
                              <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#FF6A00] text-white flex items-center justify-center shadow">
                                <Check size={12} />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {currentStep === 'pin' && (
                  <div className="space-y-3.5">
                    <div className="grid grid-cols-2 gap-2.5">
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex items-center gap-1.5">
                          <Lock size={13} className="text-[#FF6A00]" />
                          {isAm ? 'ባለ 4 አሃዝ PIN' : '4-Digit PIN'}
                        </span>
                        <input
                          type="password"
                          inputMode="numeric"
                          maxLength={4}
                          value={pin}
                          onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                          placeholder="••••"
                          autoFocus
                          className="w-full min-h-[46px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2.5 text-center text-base font-mono tracking-[0.35em] text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                        />
                      </label>
                      <label className="block space-y-1.5">
                        <span className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                          {isAm ? 'PIN ያረጋግጡ' : 'Confirm PIN'}
                        </span>
                        <input
                          type="password"
                          inputMode="numeric"
                          maxLength={4}
                          value={confirmPin}
                          onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                          placeholder="••••"
                          className="w-full min-h-[46px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2.5 text-center text-base font-mono tracking-[0.35em] text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                        />
                      </label>
                    </div>
                    <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      {isAm
                        ? 'መቆለፊያው ከ5 ደቂቃ እንቅስቃሴ-አልባነት በኋላ ይሰራል። በቅንብሮች → ደህንነት ውስጥ መቀየር ይችላሉ።'
                        : 'Auto-lock is set to 5 minutes of inactivity. You can change or remove it anytime in Settings → Security.'}
                    </p>
                  </div>
                )}

                {currentStep === 'google' && (
                  <div className="space-y-4">
                    <div className="rounded-2xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 space-y-3">
                      <div className="flex items-center gap-3">
                        {selectedPhotoUrl ? (
                          <img
                            src={selectedPhotoUrl}
                            alt={username || 'Profile'}
                            referrerPolicy="no-referrer"
                            className="w-11 h-11 rounded-full object-cover border border-[#FF6A00]/60 shrink-0"
                          />
                        ) : (
                          <div className="w-11 h-11 rounded-full bg-[#FFF0E6] dark:bg-[#FF6A00]/20 text-[#FF6A00] font-bold text-sm flex items-center justify-center shrink-0">
                            {initials}
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#08246B] dark:text-white truncate">
                            {username.trim() || resolvedName || 'Telegram User'}
                          </p>
                          <p className="text-[11.5px] text-[#0088CC] font-medium truncate">
                            {telegramAccount?.username
                              ? `@${telegramAccount.username} · Telegram verified`
                              : isAm
                                ? 'Telegram ተረጋግጧል'
                                : 'Telegram verified'}
                          </p>
                        </div>
                      </div>

                      <ul className="space-y-1.5 text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                        <li className="flex items-start gap-2">
                          <Check size={14} className="text-[#10B981] shrink-0 mt-0.5" />
                          <span>
                            {isAm
                              ? 'የመገለጫ መረጃዎ፣ ስምዎ፣ ባዮ እና አቫታርዎ በራስ-ሰር ይቀመጣሉ።'
                              : 'Your profile name, phone, BIO, avatar & PIN carry over automatically.'}
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check size={14} className="text-[#10B981] shrink-0 mt-0.5" />
                          <span>
                            {isAm
                              ? 'በስልክ እና በድር መካከል Cloud Backup፣ Career Hub እና Support Chat ይከፍታል።'
                              : 'Activates encrypted Cloud Backup, Career Hub, and live Support Chat.'}
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check size={14} className="text-[#10B981] shrink-0 mt-0.5" />
                          <span>
                            {isAm
                              ? 'የጥሪ ታሪክዎ በስልክዎ ላይ በግል ይቆያል — ካልፈቀዱ በስተቀር አይጫንም።'
                              : 'Call logs stay 100% private on-device unless you turn on Cloud Sync.'}
                          </span>
                        </li>
                      </ul>
                    </div>

                    <button
                      type="button"
                      disabled={googleBusy || saving}
                      onClick={() => void handleConnectGoogleStep()}
                      className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-sm font-semibold text-white flex items-center justify-center gap-2.5 shadow-sm transition-colors touch-manipulation"
                    >
                      <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0">
                        <svg aria-hidden="true" viewBox="0 0 24 24" className="w-3.5 h-3.5">
                          <path
                            fill="#4285F4"
                            d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                          />
                          <path
                            fill="#34A853"
                            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                          />
                          <path
                            fill="#FBBC05"
                            d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                          />
                          <path
                            fill="#EA4335"
                            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                          />
                        </svg>
                      </span>
                      <span>
                        {googleBusy || saving
                          ? isAm
                            ? 'Google በማገናኘት ላይ...'
                            : 'Connecting Google...'
                          : isAm
                            ? 'Google መለያ ያገናኙ እና ጨርስ'
                            : 'Connect Google & Finish'}
                      </span>
                    </button>
                  </div>
                )}

                {error && (
                  <p className="rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 px-3 py-2 text-xs font-medium text-[#DC2626] dark:text-[#F28B82]">
                    {error}
                  </p>
                )}
              </motion.div>
            </div>

            {/* Pinned Footer Actions */}
            <div className="shrink-0 px-5 pt-4 pb-[calc(1.125rem+var(--ca-inset-bottom))] sm:pb-4 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between gap-2 bg-white dark:bg-[var(--dark-surface)]">
              <div className="flex items-center gap-2">
                {stepIdx > 0 && (
                  <button
                    type="button"
                    disabled={saving || googleBusy}
                    onClick={() => {
                      setError(null);
                      setStepIdx((prev) => Math.max(0, prev - 1));
                    }}
                    className="min-h-[44px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1 whitespace-nowrap touch-manipulation"
                  >
                    <ArrowLeft size={14} />
                    {isAm ? 'ተመለስ' : 'Back'}
                  </button>
                )}
                {!isMandatoryGoogleStep ? (
                  <button
                    type="button"
                    disabled={saving || googleBusy}
                    onClick={() => void handleSkipStep()}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white whitespace-nowrap touch-manipulation"
                  >
                    {isAm ? 'ዝለል' : 'Skip'}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={saving || googleBusy}
                    onClick={() => {
                      onComplete();
                      void signOutAccount();
                    }}
                    className="min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#DC2626] dark:hover:text-[#F28B82] flex items-center gap-1.5 whitespace-nowrap touch-manipulation"
                  >
                    <LogOut size={13} />
                    {isAm ? 'ውጣ' : 'Sign out'}
                  </button>
                )}
              </div>

              {!isMandatoryGoogleStep && (
                <button
                  type="button"
                  disabled={saving || googleBusy}
                  onClick={() => void handleNextOrDone()}
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap touch-manipulation"
                >
                  {saving ? (
                    isAm ? (
                      'በማስቀመጥ ላይ...'
                    ) : (
                      'Saving...'
                    )
                  ) : isLastStep ? (
                    <>
                      <Check size={15} />
                      {isAm ? 'ጨርስ' : 'Done'}
                    </>
                  ) : (
                    <>
                      {isAm ? 'ቀጣይ' : 'Next'}
                      <ArrowRight size={15} />
                    </>
                  )}
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(modalContent, document.body);
});
