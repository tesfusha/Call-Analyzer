import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  Lock,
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
import { useCalls } from '@/src/store/CallsContext';

type SetupStepKey = 'identity' | 'bio' | 'avatar' | 'pin';

const MAX_BIO_LENGTH = 120;
const QUICK_COLLECTIONS: AvatarCollection[] = ['vibrent', '3d', 'memo', 'toon'];

export const ProfileSetupModal = memo(function ProfileSetupModal({
  open,
  onComplete,
}: {
  open: boolean;
  onComplete: () => void;
}) {
  const {
    authUser,
    profileName,
    userPhone,
    userBio,
    userPhotoUrl,
    biometricAvailable,
    pinEnabled,
    updateUserProfile,
    setAppPin,
  } = useCalls();

  useLockBodyScroll(open);
  const prefersReducedMotion = useReducedMotion();
  const prevOpenRef = useRef(false);

  const resolvedName =
    profileName?.trim() || authUser?.displayName?.trim() || authUser?.email?.split('@')[0] || '';

  const needsPinStep = !biometricAvailable && !pinEnabled;

  const steps = useMemo<SetupStepKey[]>(
    () => (needsPinStep ? ['identity', 'bio', 'avatar', 'pin'] : ['identity', 'bio', 'avatar']),
    [needsPinStep],
  );

  const [stepIdx, setStepIdx] = useState(0);
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [bio, setBio] = useState('');
  const [selectedPhotoUrl, setSelectedPhotoUrl] = useState<string | null>(null);
  const [avatarCollection, setAvatarCollection] = useState<AvatarCollection>('vibrent');
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [saving, setSaving] = useState(false);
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
    setError(null);
  }, [open, resolvedName, userPhone, userBio, userPhotoUrl]);

  useBackHandler({
    id: 'profile-setup-modal',
    active: open,
    priority: 52,
    onBack: () => {
      if (stepIdx > 0) {
        setError(null);
        setStepIdx((prev) => Math.max(0, prev - 1));
      } else {
        onComplete();
      }
    },
  });

  const currentStep = steps[Math.min(stepIdx, steps.length - 1)] ?? 'identity';
  const isLastStep = stepIdx >= steps.length - 1;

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
        setError(res.error || 'Could not save profile.');
        return false;
      }
      return true;
    } finally {
      setSaving(false);
    }
  };

  const handleNextOrDone = async () => {
    setError(null);
    triggerHaptic('tap');

    if (currentStep === 'identity') {
      if (!username.trim()) {
        setError('Enter your username (e.g. Tesfish) or tap Skip.');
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
        setError('Enter a 4-digit PIN or tap Skip.');
        return;
      }
      if (pin !== confirmPin) {
        setError('Both 4-digit PIN fields must match.');
        return;
      }
      setSaving(true);
      try {
        await setAppPin(pin);
        onComplete();
      } finally {
        setSaving(false);
      }
    }
  };

  const handleSkipStep = async () => {
    setError(null);
    triggerHaptic('tap');

    if (isLastStep) {
      // Save whatever earlier steps the user already filled out before closing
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
      // Persist identity/bio collected in steps 1-2 even when avatar step is skipped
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
      title: 'Set up your profile',
      subtitle: 'Add your username and phone number for quick sharing and future Call ID.',
      icon: UserIcon,
    },
    bio: {
      title: 'Add a short BIO',
      subtitle: 'A quick one-liner shown on your profile card.',
      icon: FileText,
    },
    avatar: {
      title: 'Choose your avatar',
      subtitle: 'Pick a look for your profile — you can change it anytime.',
      icon: Sparkles,
    },
    pin: {
      title: 'Enable 5-min App Lock PIN',
      subtitle: 'This device has no fingerprint lock. Set a 4-digit PIN to protect your call log automatically after 5 minutes.',
      icon: ShieldCheck,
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
                      Step {stepIdx + 1} of {steps.length}
                    </p>
                    <h2 className="text-base font-bold text-[#08246B] dark:text-white leading-snug">
                      {meta.title}
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onComplete}
                  aria-label="Close profile setup"
                  className="min-h-[40px] min-w-[40px] rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0 touch-manipulation"
                >
                  <X size={18} />
                </button>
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
                        Username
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
                        Phone number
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
                        Short BIO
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
                      placeholder="e.g. Business owner · Addis Ababa"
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
                            {username.trim() || resolvedName || 'Your avatar'}
                          </p>
                          <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                            {selectedPhotoUrl ? 'Custom avatar selected' : 'Using initials'}
                          </p>
                        </div>
                      </div>
                      {selectedPhotoUrl && (
                        <button
                          type="button"
                          onClick={() => setSelectedPhotoUrl(null)}
                          className="min-h-[34px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap touch-manipulation"
                        >
                          Use initials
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
                          4-Digit PIN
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
                          Confirm PIN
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
                      Auto-lock is set to 5 minutes of inactivity. You can change or remove it anytime in Settings → Security.
                    </p>
                  </div>
                )}

                {error && (
                  <p className="rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 px-3 py-2 text-xs font-medium text-[#DC2626] dark:text-[#F28B82]">
                    {error}
                  </p>
                )}
              </motion.div>
            </div>

            {/* Pinned Footer Actions: Back, Skip, Next / Done */}
            <div className="shrink-0 px-5 pt-4 pb-[calc(1.125rem+env(safe-area-inset-bottom))] sm:pb-4 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between gap-2 bg-white dark:bg-[var(--dark-surface)]">
              <div className="flex items-center gap-2">
                {stepIdx > 0 && (
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => {
                      setError(null);
                      setStepIdx((prev) => Math.max(0, prev - 1));
                    }}
                    className="min-h-[44px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1 whitespace-nowrap touch-manipulation"
                  >
                    <ArrowLeft size={14} />
                    Back
                  </button>
                )}
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleSkipStep()}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white whitespace-nowrap touch-manipulation"
                >
                  Skip
                </button>
              </div>

              <button
                type="button"
                disabled={saving}
                onClick={() => void handleNextOrDone()}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap touch-manipulation"
              >
                {saving ? (
                  'Saving...'
                ) : isLastStep ? (
                  <>
                    <Check size={15} />
                    Done
                  </>
                ) : (
                  <>
                    Next
                    <ArrowRight size={15} />
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(modalContent, document.body);
});
