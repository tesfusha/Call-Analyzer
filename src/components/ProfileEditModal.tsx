import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Check,
  Eye,
  EyeOff,
  FileText,
  KeyRound,
  Lock,
  Mail,
  Phone,
  Share2,
  Sparkles,
  User as UserIcon,
  X,
} from 'lucide-react';
import { ALOHE_AVATARS, AVATAR_COLLECTIONS, type AvatarCollection } from '@/src/lib/avatars';
import { useBackHandler } from '@/src/lib/backNavigation';
import { shareContactVcard } from '@/src/lib/export';
import { useLockBodyScroll } from '@/src/lib/useLockBodyScroll';

import { CategoryTabs, type CategoryItem } from '@/src/components/CategoryTabs';

import { useNotice, useAuth } from '@/src/store/callsSlices';
type ProfileTab = 'profile' | 'avatar' | 'password';

const MAX_BIO_LENGTH = 120;

export const ProfileEditModal = memo(function ProfileEditModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { showNotice } = useNotice();
  const {
    authUser,
    authProvider,
    isTelegramSession,
    telegramAccount,
    profileName,
    userPhone,
    userBio,
    userPhotoUrl,
    updateUserProfile,
    changeUserPassword,
    sendPasswordReset,
  } = useAuth();

  useLockBodyScroll(open);
  const prefersReducedMotion = useReducedMotion();
  const bodyScrollRef = useRef<HTMLDivElement>(null);
  const prevOpenRef = useRef(false);

  const resolvedCurrentName =
    profileName?.trim() ||
    authUser?.displayName?.trim() ||
    authUser?.email?.split('@')[0] ||
    telegramAccount?.displayName ||
    '';
  const resolvedCurrentPhoto = userPhotoUrl ?? null;
  const resolvedCurrentBio = userBio?.trim() || '';

  const [activeTab, setActiveTab] = useState<ProfileTab>('profile');
  const [displayName, setDisplayName] = useState('');
  const [phone, setPhone] = useState('');
  const [bio, setBio] = useState('');
  const [selectedPhotoUrl, setSelectedPhotoUrl] = useState<string | null>(null);
  const [avatarCollection, setAvatarCollection] = useState<AvatarCollection | 'all'>('vibrent');
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);
  const [sendingResetEmail, setSendingResetEmail] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordInfo, setPasswordInfo] = useState<string | null>(null);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Only initialize draft fields when transitioning from closed -> open so background
  // cloud syncs never wipe the user's unsaved avatar or bio selections mid-edit.
  useEffect(() => {
    const wasOpen = prevOpenRef.current;
    prevOpenRef.current = open;
    if (!open || wasOpen) return;
    setActiveTab('profile');
    setDisplayName(resolvedCurrentName);
    setPhone(userPhone ?? '');
    setBio(resolvedCurrentBio);
    setSelectedPhotoUrl(resolvedCurrentPhoto);
    setProfileError(null);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPasswordError(null);
    setPasswordInfo(null);
  }, [open, resolvedCurrentName, userPhone, resolvedCurrentBio, resolvedCurrentPhoto]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useBackHandler({
    id: 'profile-edit-modal',
    active: open,
    priority: 55,
    onBack: onClose,
    hasUnsavedChanges: () =>
      displayName !== resolvedCurrentName ||
      phone !== (userPhone ?? '') ||
      bio !== resolvedCurrentBio ||
      selectedPhotoUrl !== resolvedCurrentPhoto ||
      Boolean(currentPassword || newPassword || confirmPassword),
    unsavedMessage: 'Discard unsaved profile changes?',
  });

  useEffect(() => {
    if (bodyScrollRef.current) {
      bodyScrollRef.current.scrollTop = 0;
    }
  }, [activeTab, open]);

  const filteredAvatars = useMemo(() => {
    if (avatarCollection === 'all') return ALOHE_AVATARS;
    return ALOHE_AVATARS.filter((item) => item.collection === avatarCollection);
  }, [avatarCollection]);

  const handleSaveProfile = async () => {
    setProfileError(null);
    if (!displayName.trim()) {
      setProfileError('Enter a username.');
      return;
    }
    setSavingProfile(true);
    try {
      const res = await updateUserProfile({
        displayName: displayName.trim(),
        phone: phone.trim() || null,
        bio: bio.trim() || null,
        photoURL: selectedPhotoUrl,
      });
      if (!res.ok) {
        setProfileError(res.error || 'Could not update profile.');
        return;
      }
      onClose();
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    setSavingPassword(true);
    try {
      const res = await changeUserPassword({
        currentPassword,
        newPassword,
        confirmPassword,
      });
      if (!res.ok) {
        setPasswordError(res.error || 'Could not change password.');
        return;
      }
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      onClose();
    } finally {
      setSavingPassword(false);
    }
  };

  const handleSendResetEmail = async () => {
    if (!authUser?.email) return;
    setPasswordError(null);
    setPasswordInfo(null);
    setSendingResetEmail(true);
    try {
      const res = await sendPasswordReset(authUser.email);
      if (!res.ok) {
        setPasswordError(res.error || 'Could not send reset email.');
      } else {
        setPasswordInfo(`Password reset link sent to ${authUser.email}.`);
      }
    } finally {
      setSendingResetEmail(false);
    }
  };

  const handleQuickShareMyCard = async () => {
    const shareName = displayName.trim() || resolvedCurrentName || 'My Contact';
    const sharePhone = phone.trim() || userPhone?.trim() || '';
    if (!sharePhone && !authUser?.email) {
      showNotice('Add a phone number first to share your contact card.');
      return;
    }
    const mode = await shareContactVcard({
      name: shareName,
      number: sharePhone,
      email: authUser?.email ?? null,
      note: bio.trim() || 'Shared from Call Analyzer - ETH',
    });
    if (mode === 'copied') {
      showNotice('Your contact card was copied to clipboard.', 'success');
    } else if (mode === 'native') {
      showNotice('Contact card ready to share.', 'success');
    } else {
      showNotice('Your contact card was shared.', 'success');
    }
  };

  const initials = (displayName || resolvedCurrentName || authUser?.email || 'U')
    .trim()
    .slice(0, 2)
    .toUpperCase();

  const tabs: Array<CategoryItem<ProfileTab>> = [
    { key: 'profile', label: 'Profile', icon: UserIcon },
    { key: 'avatar', label: 'Avatar', icon: Sparkles },
    { key: 'password', label: 'Password', icon: KeyRound },
  ];

  const modalContent = (
    <AnimatePresence>
      {open && (
        <motion.div
          key="profile-edit-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.08 : 0.14 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain"
          onClick={onClose}
        >
          <motion.div
            key="profile-edit-dialog"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.985 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: prefersReducedMotion ? 0.08 : 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="w-full sm:max-w-xl rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col h-[82vh] h-[82dvh] sm:h-[600px] max-h-[90vh] max-h-[90dvh] overflow-hidden shadow-xl will-change-transform"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Edit profile"
          >
            {/* Pinned Header + Tabs (fixed vertical position across all tabs) */}
            <div className="shrink-0 p-5 pb-3.5 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-3.5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  {selectedPhotoUrl ? (
                    <img
                      src={selectedPhotoUrl}
                      alt={displayName || 'Profile avatar'}
                      referrerPolicy="no-referrer"
                      decoding="async"
                      className="w-12 h-12 rounded-full object-cover border border-[#DDE4EA] dark:border-[var(--dark-border)] shrink-0 bg-[#EEF2F6] dark:bg-[var(--dark-canvas)]"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-[#FFF0E6] dark:bg-[#FF6A00]/20 text-[#FF6A00] font-bold text-sm flex items-center justify-center shrink-0">
                      {initials}
                    </div>
                  )}
                  <div className="min-w-0">
                    <h2 className="text-base font-bold text-[#08246B] dark:text-white leading-snug truncate">
                      Edit Profile
                    </h2>
                    <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate">
                      {displayName.trim() || resolvedCurrentName || authUser?.email || 'Manage your account'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close edit profile"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] shrink-0 touch-manipulation"
                >
                  <X size={18} />
                </button>
              </div>

              <CategoryTabs
                items={tabs}
                activeKey={activeTab}
                onChange={setActiveTab}
                ariaLabel="Profile editor sections"
                variant="inset"
              />
            </div>

            {/* Scrollable Body (flex-1 so modal height stays locked in place) */}
            <div
              ref={bodyScrollRef}
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-5"
            >
              <div key={activeTab} className="space-y-4">
                {activeTab === 'profile' && (
                  <div className="space-y-4">
                    <label className="block space-y-1.5">
                      <span className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                        Username
                      </span>
                      <input
                        type="text"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        maxLength={120}
                        placeholder="e.g. Tesfish"
                        className="w-full min-h-[44px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2 text-sm text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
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
                        className="w-full min-h-[44px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2 text-sm font-mono tabular-nums text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex items-center gap-1.5">
                          <FileText size={13} className="text-[#FF6A00]" />
                          Short BIO
                        </span>
                        <span className="text-[11px] font-mono tabular-nums text-[#8A93A0]">
                          {bio.length}/{MAX_BIO_LENGTH}
                        </span>
                      </div>
                      <textarea
                        rows={2}
                        value={bio}
                        onChange={(e) => setBio(e.target.value.slice(0, MAX_BIO_LENGTH))}
                        maxLength={MAX_BIO_LENGTH}
                        placeholder="A short line about you (shown on your profile & future Call ID)"
                        className="w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-2.5 text-sm text-[#08246B] dark:text-white resize-none focus:outline-none focus:border-[#FF6A00]"
                      />
                    </label>

                    <div className="rounded-2xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                          Quick Contact Share (.vcf)
                        </p>
                        <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                          Share your username, phone number, and bio as a contact card.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleQuickShareMyCard()}
                        className="min-h-[42px] px-4 py-2 rounded-xl bg-[#08246B] hover:bg-[#0D328E] dark:bg-[#FF6A00] dark:hover:bg-[#E65F00] text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 touch-manipulation"
                      >
                        <Share2 size={14} />
                        Share Contact
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'avatar' && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {AVATAR_COLLECTIONS.map((col) => {
                          const active = avatarCollection === col.key;
                          return (
                            <button
                              key={col.key}
                              type="button"
                              onClick={() => setAvatarCollection(col.key)}
                              className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap touch-manipulation transition-colors ${
                                active
                                  ? 'bg-[#FF6A00] text-white'
                                  : 'bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                              }`}
                            >
                              {col.label}
                            </button>
                          );
                        })}
                      </div>

                      {selectedPhotoUrl && (
                        <button
                          type="button"
                          onClick={() => setSelectedPhotoUrl(null)}
                          className="min-h-[36px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#DC2626] whitespace-nowrap touch-manipulation"
                        >
                          Use initials
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
                      {filteredAvatars.map((avatar) => {
                        const selected = selectedPhotoUrl === avatar.url;
                        return (
                          <button
                            key={avatar.id}
                            type="button"
                            onClick={() => setSelectedPhotoUrl(avatar.url)}
                            aria-label={`Select ${avatar.label} avatar`}
                            className={`relative aspect-square rounded-2xl p-1.5 border transition-colors flex items-center justify-center bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] touch-manipulation ${
                              selected
                                ? 'border-[#FF6A00] ring-2 ring-[#FF6A00]/30'
                                : 'border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00]/60'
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
                              <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#FF6A00] text-white flex items-center justify-center shadow">
                                <Check size={12} />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <p className="text-[11px] text-[#8A93A0] dark:text-[var(--dark-text-muted)]">
                      Tap an avatar and press Save Profile below to apply across your account.
                    </p>
                  </div>
                )}

                {activeTab === 'password' && (
                  <div className="space-y-4">
                    {isTelegramSession ? (
                      <div className="rounded-2xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 flex items-start gap-3">
                        <Lock size={18} className="text-[#0088CC] shrink-0 mt-0.5" />
                        <div className="space-y-1 text-xs">
                          <p className="font-semibold text-[#08246B] dark:text-white">
                            Signed in with Telegram
                          </p>
                          <p className="text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed">
                            Your workspace is unlocked via Telegram{' '}
                            {telegramAccount?.username ? `(@${telegramAccount.username})` : 'on this device'}.
                            No password is required. Connect a Google account in Settings anytime for Cloud Sync.
                          </p>
                        </div>
                      </div>
                    ) : authProvider === 'google' ? (
                      <div className="rounded-2xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 flex items-start gap-3">
                        <Lock size={18} className="text-[#FF6A00] shrink-0 mt-0.5" />
                        <div className="space-y-1 text-xs">
                          <p className="font-semibold text-[#08246B] dark:text-white">
                            Signed in with Google
                          </p>
                          <p className="text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed">
                            Your password is managed directly by your Google Account ({authUser?.email}). Visit Google Account security settings if you want to change it.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={(e) => void handleChangePassword(e)} className="space-y-3.5">
                        <label className="block space-y-1">
                          <span className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                            Current password
                          </span>
                          <div className="relative">
                            <input
                              type={showCurrentPassword ? 'text' : 'password'}
                              required
                              autoComplete="current-password"
                              value={currentPassword}
                              onChange={(e) => setCurrentPassword(e.target.value)}
                              placeholder="Enter current password"
                              className="w-full min-h-[44px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] pl-3.5 pr-11 py-2 text-sm text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                            />
                            <button
                              type="button"
                              onClick={() => setShowCurrentPassword((prev) => !prev)}
                              aria-label={showCurrentPassword ? 'Hide current password' : 'Show current password'}
                              className="absolute right-1 top-1/2 -translate-y-1/2 min-h-[38px] min-w-[38px] flex items-center justify-center text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white"
                            >
                              {showCurrentPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                            </button>
                          </div>
                        </label>

                        <label className="block space-y-1">
                          <span className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                            New password
                          </span>
                          <div className="relative">
                            <input
                              type={showNewPassword ? 'text' : 'password'}
                              required
                              minLength={6}
                              autoComplete="new-password"
                              value={newPassword}
                              onChange={(e) => setNewPassword(e.target.value)}
                              placeholder="At least 6 characters"
                              className="w-full min-h-[44px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] pl-3.5 pr-11 py-2 text-sm text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                            />
                            <button
                              type="button"
                              onClick={() => setShowNewPassword((prev) => !prev)}
                              aria-label={showNewPassword ? 'Hide new password' : 'Show new password'}
                              className="absolute right-1 top-1/2 -translate-y-1/2 min-h-[38px] min-w-[38px] flex items-center justify-center text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white"
                            >
                              {showNewPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                            </button>
                          </div>
                        </label>

                        <label className="block space-y-1">
                          <span className="text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                            Confirm new password
                          </span>
                          <div className="relative">
                            <input
                              type={showConfirmPassword ? 'text' : 'password'}
                              required
                              minLength={6}
                              autoComplete="new-password"
                              value={confirmPassword}
                              onChange={(e) => setConfirmPassword(e.target.value)}
                              placeholder="Re-enter new password"
                              className="w-full min-h-[44px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] pl-3.5 pr-11 py-2 text-sm text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                            />
                            <button
                              type="button"
                              onClick={() => setShowConfirmPassword((prev) => !prev)}
                              aria-label={showConfirmPassword ? 'Hide confirm new password' : 'Show confirm new password'}
                              className="absolute right-1 top-1/2 -translate-y-1/2 min-h-[38px] min-w-[38px] flex items-center justify-center text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white"
                            >
                              {showConfirmPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                            </button>
                          </div>
                        </label>

                        {passwordError && (
                          <p className="rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 px-3 py-2 text-xs font-medium text-[#DC2626] dark:text-[#F28B82]">
                            {passwordError}
                          </p>
                        )}

                        {passwordInfo && (
                          <p className="rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 px-3 py-2 text-xs font-medium text-[#059669] dark:text-[#34D399]">
                            {passwordInfo}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <button
                            type="submit"
                            disabled={savingPassword}
                            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white whitespace-nowrap touch-manipulation"
                          >
                            {savingPassword ? 'Updating...' : 'Update Password'}
                          </button>
                          <button
                            type="button"
                            disabled={sendingResetEmail}
                            onClick={() => void handleSendResetEmail()}
                            className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center gap-1.5 whitespace-nowrap touch-manipulation"
                          >
                            <Mail size={14} className="text-[#FF6A00]" />
                            {sendingResetEmail ? 'Sending...' : 'Email Reset Link'}
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                )}

                {profileError && activeTab !== 'password' && (
                  <p className="rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 px-3 py-2 text-xs font-medium text-[#DC2626] dark:text-[#F28B82]">
                    {profileError}
                  </p>
                )}
              </div>
            </div>

            {/* Pinned Footer (consistent height on every tab so modal never shifts vertically) */}
            <div className="shrink-0 px-5 pt-4 pb-[calc(1.125rem+var(--ca-inset-bottom))] sm:pb-4 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-end gap-2 bg-white dark:bg-[var(--dark-surface)]">
              {activeTab !== 'password' ? (
                <>
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white whitespace-nowrap touch-manipulation"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={savingProfile}
                    onClick={() => void handleSaveProfile()}
                    className="min-h-[44px] px-5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white whitespace-nowrap touch-manipulation"
                  >
                    {savingProfile ? 'Saving...' : 'Save Profile'}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] px-5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] whitespace-nowrap touch-manipulation"
                >
                  Done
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
