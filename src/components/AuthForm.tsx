import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Eye,
  EyeOff,
  HelpCircle,
  Lock,
  LogIn,
  Mail,
  Phone,
  ShieldCheck,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { hasNativeGoogleAuth, isNativeCapacitor } from '@/src/lib/capacitor';
import { useCalls } from '@/src/store/CallsContext';
import { PrivacyPolicyModal } from '@/src/components/PrivacyPolicyModal';

type AuthFormMode = 'signin' | 'signup';

export function AuthForm({
  allowGuest = true,
  initialMode = 'signin',
  reason,
  onClose,
  onOpenGuide,
}: {
  allowGuest?: boolean;
  initialMode?: AuthFormMode;
  reason?: string | null;
  onClose?: () => void;
  onOpenGuide?: () => void;
}) {
  const {
    signInWithGoogle,
    signInWithEmail,
    createAccountWithEmail,
    sendPasswordReset,
    enterGuestMode,
    uiLang,
  } = useCalls();

  const isAm = uiLang === 'am';
  const prefersReducedMotion = useReducedMotion();
  const isNative = isNativeCapacitor();
  const showGoogleButton = !isNative || hasNativeGoogleAuth();
  const [mode, setMode] = useState<AuthFormMode>(initialMode);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [emailBusy, setEmailBusy] = useState(false);
  const [resetBusy, setResetBusy] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formInfo, setFormInfo] = useState<string | null>(null);

  useEffect(() => {
    setMode(initialMode);
    setFormError(null);
    setFormInfo(null);
    setGoogleBusy(false);
  }, [initialMode]);

  // Recover automatically if an OAuth popup fails to resolve after returning to the app
  useEffect(() => {
    if (!googleBusy) return;
    let recoveryTimer: number | null = null;
    const scheduleReset = () => {
      if (recoveryTimer) window.clearTimeout(recoveryTimer);
      recoveryTimer = window.setTimeout(() => {
        setGoogleBusy(false);
      }, 2500);
    };
    const onFocus = () => scheduleReset();
    const onVisibility = () => {
      if (document.visibilityState === 'visible') scheduleReset();
    };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      if (recoveryTimer) window.clearTimeout(recoveryTimer);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [googleBusy]);

  const handleGoogle = async () => {
    setFormError(null);
    setFormInfo(null);
    setGoogleBusy(true);
    try {
      const res = await signInWithGoogle();
      if (!res.ok && res.error) setFormError(res.error);
    } finally {
      setGoogleBusy(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormInfo(null);
    setGoogleBusy(false);
    setEmailBusy(true);
    try {
      if (mode === 'signin') {
        const res = await signInWithEmail(email, password);
        if (!res.ok && res.error) setFormError(res.error);
      } else {
        const res = await createAccountWithEmail({
          email,
          phone,
          password,
          confirmPassword,
          agreedToTerms,
        });
        if (!res.ok && res.error) setFormError(res.error);
      }
    } finally {
      setEmailBusy(false);
    }
  };

  const handleForgotPassword = async () => {
    setFormError(null);
    setFormInfo(null);
    setResetBusy(true);
    try {
      const res = await sendPasswordReset(email);
      if (!res.ok && res.error) {
        setFormError(res.error);
      } else {
        setFormInfo(
          isAm
            ? `የይለፍ ቃል ዳግም ማስጀመሪያ ሊንክ ወደ ${email.trim()} ተልኳል። ኢሜይልዎን ያረጋግጡ።`
            : `Password reset link sent to ${email.trim()}. Check your inbox.`,
        );
      }
    } finally {
      setResetBusy(false);
    }
  };

  return (
    <div className="w-full max-w-[392px] sm:max-w-[408px] rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 sm:p-5 space-y-3 shadow-sm">
      <div className="flex items-start justify-between gap-2.5">
        <div className="space-y-0.5 min-w-0">
          <h2 className="text-[17px] sm:text-lg font-bold tracking-tight text-[#08246B] dark:text-white leading-snug">
            {mode === 'signin'
              ? isAm
                ? 'ግባ'
                : 'Sign in'
              : isAm
                ? 'መለያ ፍጠር'
                : 'Create account'}
          </h2>
          <p className="text-[11.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
            {mode === 'signin'
              ? isAm
                ? 'የግል የጥሪ ታሪክዎን፣ እውቂያዎችዎን እና ማስታወሻዎችዎን ይድረሱ።'
                : 'Access your private call history, contacts & reminders.'
              : isAm
                ? 'በስልክዎ ላይ የሚቀመጥ የግል የጥሪ መለያዎን ያዘጋጁ።'
                : 'Set up your private on-device call workspace.'}
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={isAm ? 'የመግቢያ መስኮቱን ዝጋ' : 'Close login prompt'}
            className="min-h-[36px] min-w-[36px] rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0"
          >
            <X size={17} />
          </button>
        )}
      </div>

      {reason && (
        <div className="rounded-xl bg-[#FFF0E6] dark:bg-[#FF6A00]/12 border border-[#FF6A00]/35 px-3 py-2 text-[11.5px] font-medium text-[#08246B] dark:text-white">
          {reason}
        </div>
      )}

      {/* Organized Top Mode Switcher: Sign In vs Create Account */}
      <div
        role="tablist"
        aria-label="Account sign-in or registration"
        className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'signin'}
          onClick={() => {
            setMode('signin');
            setFormError(null);
            setFormInfo(null);
            setGoogleBusy(false);
          }}
          className={`relative min-h-[38px] px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
            mode === 'signin'
              ? 'text-[#08246B] dark:text-white'
              : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
          }`}
        >
          {mode === 'signin' && (
            <motion.span
              layoutId="auth-mode-active-pill"
              transition={
                prefersReducedMotion
                  ? { duration: 0.05 }
                  : { type: 'spring', stiffness: 680, damping: 44, mass: 0.5 }
              }
              aria-hidden="true"
              className="absolute inset-0 rounded-lg bg-white dark:bg-[var(--dark-surface)] shadow-xs"
            />
          )}
          <LogIn size={13} className="relative z-10" />
          <span className="relative z-10">{isAm ? 'ግባ' : 'Sign In'}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'signup'}
          onClick={() => {
            setMode('signup');
            setFormError(null);
            setFormInfo(null);
            setGoogleBusy(false);
          }}
          className={`relative min-h-[38px] px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
            mode === 'signup'
              ? 'text-[#08246B] dark:text-white'
              : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
          }`}
        >
          {mode === 'signup' && (
            <motion.span
              layoutId="auth-mode-active-pill"
              transition={
                prefersReducedMotion
                  ? { duration: 0.05 }
                  : { type: 'spring', stiffness: 680, damping: 44, mass: 0.5 }
              }
              aria-hidden="true"
              className="absolute inset-0 rounded-lg bg-white dark:bg-[var(--dark-surface)] shadow-xs"
            />
          )}
          <UserPlus size={13} className="relative z-10" />
          <span className="relative z-10">{isAm ? 'መለያ ፍጠር' : 'Create Account'}</span>
        </button>
      </div>

      {/* Quick Google Sign-In (compact secondary styling so primary submit remains the single orange CTA) */}
      {showGoogleButton && (
        <>
          <button
            type="button"
            disabled={googleBusy || emailBusy}
            onClick={() => void handleGoogle()}
            className="w-full min-h-[42px] px-4 py-2 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] disabled:opacity-50 text-[13px] font-semibold text-[#08246B] dark:text-white flex items-center justify-center gap-2 transition-colors"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="w-4 h-4 shrink-0"
            >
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
            <span>
              {googleBusy
                ? isAm
                  ? 'Google በማገናኘት ላይ...'
                  : 'Connecting Google...'
                : isAm
                  ? 'በGoogle ይቀጥሉ'
                  : 'Continue with Google'}
            </span>
          </button>

          <div className="flex items-center gap-2.5 text-[10.5px] font-medium text-[#8A93A0] dark:text-[var(--dark-text-muted)]">
            <span className="h-px flex-1 bg-[#DDE4EA] dark:bg-[var(--dark-border)]" />
            <span>{isAm ? 'ወይም በኢሜይል ይግቡ' : 'or use email'}</span>
            <span className="h-px flex-1 bg-[#DDE4EA] dark:bg-[var(--dark-border)]" />
          </div>
        </>
      )}

      <motion.div
        key={mode}
        initial={prefersReducedMotion ? false : { opacity: 0.75 }}
        animate={{ opacity: 1 }}
        transition={{ duration: prefersReducedMotion ? 0.04 : 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-2.5">
          <label className="block space-y-1">
            <span className="text-[11.5px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
              {isAm ? 'ኢሜይል' : 'Email'}
            </span>
            <div className="relative">
              <Mail
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A93A0] pointer-events-none"
              />
              <input
                type="email"
                required
                autoComplete="email"
                maxLength={254}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full min-h-[40px] pl-9 pr-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[13px] text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
              />
            </div>
          </label>

          {mode === 'signup' && (
            <label className="block space-y-1">
              <span className="text-[11.5px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                {isAm ? 'ስልክ ቁጥር' : 'Phone'}
              </span>
              <div className="relative">
                <Phone
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A93A0] pointer-events-none"
                />
                <input
                  type="tel"
                  required
                  autoComplete="tel"
                  maxLength={40}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+251 911 248 890"
                  className="w-full min-h-[40px] pl-9 pr-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[13px] text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
                />
              </div>
            </label>
          )}

          <label className="block space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11.5px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                {isAm ? 'የይለፍ ቃል' : 'Password'}
              </span>
              {mode === 'signin' && (
                <button
                  type="button"
                  disabled={resetBusy || emailBusy}
                  onClick={() => void handleForgotPassword()}
                  className="min-h-[36px] px-1 -my-1.5 inline-flex items-center text-[11px] font-semibold text-[#FF6A00] hover:underline disabled:opacity-50"
                >
                  {resetBusy
                    ? isAm
                      ? 'በመላክ ላይ...'
                      : 'Sending...'
                    : isAm
                      ? 'የይለፍ ቃል ረሱ?'
                      : 'Forgot password?'}
                </button>
              )}
            </div>
            <div className="relative">
              <Lock
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A93A0] pointer-events-none"
              />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={
                  mode === 'signup'
                    ? isAm
                      ? 'ቢያንስ 6 ፊደላት'
                      : 'At least 6 characters'
                    : isAm
                      ? 'የይለፍ ቃልዎን ያስገቡ'
                      : 'Enter your password'
                }
                className="w-full min-h-[42px] pl-9 pr-11 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[13px] text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword
                    ? isAm
                      ? 'የይለፍ ቃል ደብቅ'
                      : 'Hide password'
                    : isAm
                      ? 'የይለፍ ቃል አሳይ'
                      : 'Show password'
                }
                className="absolute right-0.5 top-1/2 -translate-y-1/2 min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white"
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </label>

          {mode === 'signup' && (
            <>
              <label className="block space-y-1">
                <span className="text-[11.5px] font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  {isAm ? 'የይለፍ ቃል ያረጋግጡ' : 'Confirm Password'}
                </span>
                <div className="relative">
                  <Lock
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8A93A0] pointer-events-none"
                  />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    autoComplete="new-password"
                    minLength={6}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder={isAm ? 'የይለፍ ቃል እንደገና ያስገቡ' : 'Re-enter password'}
                    className="w-full min-h-[42px] pl-9 pr-11 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[13px] text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={
                      showConfirmPassword
                        ? isAm
                          ? 'ማረጋገጫ የይለፍ ቃል ደብቅ'
                          : 'Hide confirm password'
                        : isAm
                          ? 'ማረጋገጫ የይለፍ ቃል አሳይ'
                          : 'Show confirm password'
                    }
                    className="absolute right-0.5 top-1/2 -translate-y-1/2 min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg text-[#8A93A0] hover:text-[#08246B] dark:hover:text-white"
                  >
                    {showConfirmPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </label>

              <label className="flex items-start gap-2 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="mt-0.5 h-3.5 w-3.5 rounded accent-[#FF6A00] shrink-0"
                />
                <span className="text-[11px] leading-snug text-[#08246B] dark:text-white">
                  <strong className="font-semibold">
                    {isAm ? 'በውሉ ተስማምቻለሁ:' : 'Agreed to terms:'}
                  </strong>{' '}
                  <span className="text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    {isAm
                      ? 'የጥሪ ታሪክዎ በግል መለያዎ ውስጥ ብቻ ይቀመጣል፣ ለሶስተኛ ወገን አይጋራም። '
                      : 'Call logs stay private to your account with zero 3rd-party sharing. '}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setPrivacyOpen(true);
                    }}
                    className="font-semibold text-[#FF6A00] hover:underline"
                  >
                    {isAm ? 'የግላዊነት ፖሊሲ ያንብቡ' : 'Read Privacy Policy'}
                  </button>
                </span>
              </label>
            </>
          )}

          {formError && (
            <p className="rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 px-3 py-2 text-[11.5px] font-medium text-[#DC2626] dark:text-[#F28B82]">
              {formError}
            </p>
          )}

          {formInfo && (
            <p className="rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 px-3 py-2 text-[11.5px] font-medium text-[#059669] dark:text-[#34D399]">
              {formInfo}
            </p>
          )}

          <button
            type="submit"
            disabled={emailBusy}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white disabled:opacity-50 text-[13.5px] font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors"
          >
            {mode === 'signin' ? <LogIn size={16} /> : <UserPlus size={16} />}
            {emailBusy
              ? mode === 'signin'
                ? isAm
                  ? 'በመግባት ላይ...'
                  : 'Signing in...'
                : isAm
                  ? 'መለያ በመፍጠር ላይ...'
                  : 'Creating account...'
              : mode === 'signin'
                ? isAm
                  ? 'ግባ'
                  : 'Sign In'
                : isAm
                  ? 'መለያ ፍጠር'
                  : 'Create Account'}
          </button>
        </form>
      </motion.div>

      {allowGuest && (
        <div className="pt-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-1.5">
          <button
            type="button"
            disabled={emailBusy}
            onClick={enterGuestMode}
            className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center gap-1.5 transition-colors"
          >
            <Users size={14} className="text-[#FF6A00]" />
            {isAm ? 'በእንግዳ ይቀጥሉ' : 'Continue as Guest'}
          </button>
          <p className="text-[10.5px] text-center text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
            {isAm
              ? 'የሙከራ ጥሪዎች — ሲገቡ በራስ-ሰር ይጠፋሉ።'
              : 'Demo preview calls — automatically cleared when you sign in.'}
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
        <span className="inline-flex items-center gap-1 min-h-[36px] px-1">
          <ShieldCheck size={12} className="text-[#10B981] shrink-0" />
          <span>{isAm ? '100% በስልክ ላይ' : '100% On-Device'}</span>
        </span>
        <span aria-hidden="true" className="opacity-50">·</span>
        <button
          type="button"
          onClick={() => setPrivacyOpen(true)}
          className="min-h-[36px] px-1.5 inline-flex items-center font-semibold text-[#FF6A00] hover:underline"
        >
          {isAm ? 'የግላዊነት ፖሊሲ' : 'Privacy Policy'}
        </button>
        {onOpenGuide && (
          <>
            <span aria-hidden="true" className="opacity-50">·</span>
            <button
              type="button"
              onClick={onOpenGuide}
              className="min-h-[36px] px-1.5 inline-flex items-center gap-1 font-semibold text-[#08246B] dark:text-white hover:text-[#FF6A00] transition-colors"
            >
              <HelpCircle size={12} className="text-[#FF6A00]" />
              {isAm ? 'የመተግበሪያ መመሪያ' : 'App Guide'}
            </button>
          </>
        )}
      </div>

      <PrivacyPolicyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
