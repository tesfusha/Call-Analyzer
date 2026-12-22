import { useCallback, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Share } from '@capacitor/share';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertTriangle,
  BookmarkCheck,
  Cake,
  Check,
  Copy,
  Instagram,
  MessageCircle,
  MessageSquare,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { CustomSelect } from '@/src/components/CustomSelect';
import { FlaticonIcon } from '@/src/components/FlaticonIcon';
import { useBackHandler } from '@/src/lib/backNavigation';
import {
  getInstalledMessagingApps,
  isNativeCapacitor,
  type InstalledMessagingApps,
} from '@/src/lib/capacitor';
import { getContactKey } from '@/src/lib/contacts';
import { toWhatsAppPhoneDigits } from '@/src/lib/ethiopia';
import {
  OTHER_WISH_PRESETS,
  getDefaultWishTemplate,
  getHolidaysInGregorianYearOrUpcoming,
  resolveWishTemplatePlaceholders,
  type CalendarLang,
  type OtherWishPresetKey,
} from '@/src/lib/ethiopianCalendar';
import { triggerHaptic } from '@/src/lib/haptics';
import {
  buildSmsReplyHref,
  buildTelegramReplyHref,
  buildWhatsAppReplyHref,
} from '@/src/lib/quickReply';
import { measureSmsLength } from '@/src/lib/smsUtils';
import { useLockBodyScroll } from '@/src/lib/useLockBodyScroll';

import type { WishChannel, WishOccasionType } from '@/src/types/call';

import { useNotice, useSettings, useContacts, useEngagement } from '@/src/store/callsSlices';
type ComposerCategory = 'holiday' | 'birthday' | 'other';
type SelectableWishPlatform = 'telegram' | 'whatsapp' | 'sms' | 'instagram';

const WISH_PLATFORM_STORAGE_KEY = 'callanalyzer.wishPlatform.v1';

function openDeepLinkSync(url: string): void {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function getTemplateCategory(tag?: string): string {
  const lower = (tag ?? '').trim().toLowerCase();
  if (lower.includes('family')) return 'family';
  if (lower.includes('business') || lower.includes('work') || lower.includes('coworker')) {
    return 'business';
  }
  return 'general';
}

function buildTemplateKey(
  category: ComposerCategory,
  tag: string | undefined,
  lang: CalendarLang,
  otherPreset?: OtherWishPresetKey,
): string {
  if (category === 'other' && otherPreset) {
    return `other:${otherPreset}:${getTemplateCategory(tag)}:${lang}`;
  }
  return `${category}:${getTemplateCategory(tag)}:${lang}`;
}

function getInitials(name: string): string {
  const clean = name.trim();
  if (!clean) return '?';
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0] ?? ''}${words[1][0] ?? ''}`.toUpperCase();
  }
  return clean.slice(0, 2).toUpperCase();
}

function toComposerCategory(t: WishOccasionType): ComposerCategory {
  if (t === 'birthday') return 'birthday';
  if (t === 'holiday') return 'holiday';
  return 'other';
}

export function WishComposerModal() {
  const { showNotice } = useNotice();
  const { calendarPrefs } = useSettings();
  const { contacts } = useContacts();
  const {
    wishComposerRequest,
    closeWishComposer,
    wishTemplates,
    sentWishes,
    saveWishTemplate,
    recordWishOpened,
    recordQuietReconnect,
  } = useEngagement();

  const isOpen = Boolean(wishComposerRequest);
  useLockBodyScroll(isOpen);
  const prefersReducedMotion = useReducedMotion();

  const [lang, setLang] = useState<CalendarLang>(calendarPrefs.defaultLang);
  const [category, setCategory] = useState<ComposerCategory>('holiday');
  const [selectedHolidayUid, setSelectedHolidayUid] = useState<string>('');
  const [otherPreset, setOtherPreset] = useState<OtherWishPresetKey>('greeting');
  const [customOccasionTitle, setCustomOccasionTitle] = useState('');
  const [message, setMessage] = useState('');
  const [baselineMessage, setBaselineMessage] = useState('');
  const [isDirty, setIsDirty] = useState(false);
  const [confirmDiscardOpen, setConfirmDiscardOpen] = useState(false);
  const [copiedBanner, setCopiedBanner] = useState<string | null>(null);
  const [savedTemplateFeedback, setSavedTemplateFeedback] = useState(false);
  const [installedApps, setInstalledApps] = useState<InstalledMessagingApps>({
    whatsapp: true,
    telegram: true,
    instagram: true,
  });
  const [selectedPlatform, setSelectedPlatform] = useState<SelectableWishPlatform>(() => {
    try {
      const saved = localStorage.getItem(WISH_PLATFORM_STORAGE_KEY);
      if (saved === 'telegram' || saved === 'whatsapp' || saved === 'sms' || saved === 'instagram') {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return 'telegram';
  });

  const currentYear = new Date().getFullYear();

  const holidays = useMemo(
    () => getHolidaysInGregorianYearOrUpcoming(new Date(), 366, lang),
    [lang],
  );

  const holidayUid = (h: (typeof holidays)[number]) =>
    `${h.key}-${h.ethiopian.year}-${h.ethiopian.month}-${h.ethiopian.day}`;

  const activeHoliday = useMemo(
    () => holidays.find((h) => holidayUid(h) === selectedHolidayUid) ?? holidays[0] ?? null,
    [holidays, selectedHolidayUid],
  );

  const contactKey = useMemo(() => {
    if (!wishComposerRequest) return '';
    return wishComposerRequest.contactKey || getContactKey(wishComposerRequest.contactNumber);
  }, [wishComposerRequest]);

  const matchedProfile = contactKey ? contacts[contactKey] : undefined;
  const resolvedTag = wishComposerRequest?.tag || matchedProfile?.tag || '';
  const telegramUsername =
    wishComposerRequest?.telegramUsername || matchedProfile?.telegramUsername || '';
  const instagramUsername =
    wishComposerRequest?.instagramUsername || matchedProfile?.instagramUsername || '';

  const activeOtherMeta = useMemo(
    () => OTHER_WISH_PRESETS.find((p) => p.key === otherPreset) ?? OTHER_WISH_PRESETS[0],
    [otherPreset],
  );

  const effectiveOccasionName = useMemo(() => {
    if (category === 'holiday') {
      return activeHoliday?.name || wishComposerRequest?.occasionName || 'Holiday';
    }
    if (category === 'birthday') {
      return wishComposerRequest?.occasionType === 'birthday' && wishComposerRequest.occasionName
        ? wishComposerRequest.occasionName
        : 'Birthday';
    }
    if (otherPreset === 'custom') {
      return customOccasionTitle.trim() || (lang === 'amharic' ? activeOtherMeta.occasionAm : activeOtherMeta.occasionEn);
    }
    return lang === 'amharic' ? activeOtherMeta.occasionAm : activeOtherMeta.occasionEn;
  }, [
    activeHoliday,
    activeOtherMeta,
    category,
    customOccasionTitle,
    lang,
    otherPreset,
    wishComposerRequest,
  ]);

  const effectiveOccasionKey = useMemo(() => {
    if (category === 'holiday') {
      return activeHoliday?.key || wishComposerRequest?.occasionKey || 'holiday';
    }
    if (category === 'birthday') {
      return wishComposerRequest?.occasionType === 'birthday'
        ? wishComposerRequest.occasionKey
        : `bday-${contactKey || 'wish'}`;
    }
    if (otherPreset === 'checkin' && wishComposerRequest?.occasionType === 'reconnect') {
      return wishComposerRequest.occasionKey;
    }
    return `other:${otherPreset}`;
  }, [activeHoliday, category, contactKey, otherPreset, wishComposerRequest]);

  const templateKey = useMemo(() => {
    if (!wishComposerRequest) return '';
    return buildTemplateKey(category, resolvedTag, lang, category === 'other' ? otherPreset : undefined);
  }, [wishComposerRequest, category, resolvedTag, lang, otherPreset]);

  const resolveAutoText = useCallback(
    (opts: {
      targetCategory: ComposerCategory;
      targetLang: CalendarLang;
      targetHolidayName?: string;
      targetOtherPreset?: OtherWishPresetKey;
      targetCustomTitle?: string;
      preferExplicitInitial?: boolean;
    }) => {
      if (!wishComposerRequest) return '';
      const {
        targetCategory,
        targetLang,
        targetHolidayName,
        targetOtherPreset = 'greeting',
        targetCustomTitle = '',
        preferExplicitInitial = false,
      } = opts;

      const key = buildTemplateKey(
        targetCategory,
        resolvedTag,
        targetLang,
        targetCategory === 'other' ? targetOtherPreset : undefined,
      );
      const savedTpl = wishTemplates[key];

      const occasionLabel =
        targetCategory === 'holiday'
          ? targetHolidayName || 'Holiday'
          : targetCategory === 'birthday'
            ? wishComposerRequest.occasionType === 'birthday' && wishComposerRequest.occasionName
              ? wishComposerRequest.occasionName
              : 'Birthday'
            : targetOtherPreset === 'custom' && targetCustomTitle.trim()
              ? targetCustomTitle.trim()
              : (() => {
                  const p =
                    OTHER_WISH_PRESETS.find((x) => x.key === targetOtherPreset) ??
                    OTHER_WISH_PRESETS[0];
                  return targetLang === 'amharic' ? p.occasionAm : p.occasionEn;
                })();

      const tpl =
        savedTpl ||
        (preferExplicitInitial && wishComposerRequest.initialText?.trim()
          ? wishComposerRequest.initialText.trim()
          : getDefaultWishTemplate({
              occasionType: targetCategory,
              tag: resolvedTag,
              lang: targetLang,
              otherPreset: targetOtherPreset,
            }));

      return resolveWishTemplatePlaceholders(tpl, {
        name: wishComposerRequest.contactName,
        occasion: occasionLabel,
      });
    },
    [resolvedTag, wishComposerRequest, wishTemplates],
  );

  useEffect(() => {
    if (!wishComposerRequest) return;
    const startLang = calendarPrefs.defaultLang;
    const startCat = toComposerCategory(wishComposerRequest.occasionType);
    const startOtherPreset: OtherWishPresetKey =
      wishComposerRequest.occasionType === 'reconnect' ? 'checkin' : 'greeting';

    const langHolidays = getHolidaysInGregorianYearOrUpcoming(new Date(), 366, startLang);
    const matchedHoliday =
      langHolidays.find(
        (h) =>
          h.key === wishComposerRequest.occasionKey ||
          h.name.toLowerCase() === wishComposerRequest.occasionName.toLowerCase(),
      ) ?? langHolidays[0];

    setLang(startLang);
    setCategory(startCat);
    setSelectedHolidayUid(matchedHoliday ? holidayUid(matchedHoliday) : '');
    setOtherPreset(startOtherPreset);
    setCustomOccasionTitle('');

    const initial = resolveAutoText({
      targetCategory: startCat,
      targetLang: startLang,
      targetHolidayName: matchedHoliday?.name ?? wishComposerRequest.occasionName,
      targetOtherPreset: startOtherPreset,
      preferExplicitInitial: true,
    });
    setMessage(initial);
    setBaselineMessage(initial);
    setIsDirty(false);
    setConfirmDiscardOpen(false);
    setCopiedBanner(null);
    setSavedTemplateFeedback(false);

    const resolveInitialPlatform = (apps: InstalledMessagingApps): SelectableWishPlatform => {
      if (wishComposerRequest.telegramUsername && apps.telegram) return 'telegram';
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(WISH_PLATFORM_STORAGE_KEY);
      } catch {
        saved = null;
      }
      if (saved === 'telegram' && apps.telegram) return 'telegram';
      if (saved === 'whatsapp' && apps.whatsapp) return 'whatsapp';
      if (saved === 'instagram' && apps.instagram) return 'instagram';
      if (saved === 'sms') return 'sms';
      if (apps.telegram) return 'telegram';
      if (apps.whatsapp) return 'whatsapp';
      return 'sms';
    };

    if (isNativeCapacitor()) {
      void getInstalledMessagingApps().then((apps) => {
        setInstalledApps(apps);
        setSelectedPlatform(resolveInitialPlatform(apps));
      });
    } else {
      const webApps = { whatsapp: true, telegram: true, instagram: true };
      setInstalledApps(webApps);
      setSelectedPlatform(resolveInitialPlatform(webApps));
    }
    // Only re-initialize when a new composer request arrives
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wishComposerRequest]);

  const requestClose = useCallback(() => {
    if (isDirty) {
      setConfirmDiscardOpen(true);
      return;
    }
    closeWishComposer();
  }, [closeWishComposer, isDirty]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (confirmDiscardOpen) {
          setConfirmDiscardOpen(false);
        } else {
          requestClose();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [confirmDiscardOpen, isOpen, requestClose]);

  useBackHandler({
    id: 'wish-composer-modal',
    active: isOpen,
    priority: 72,
    onBack: closeWishComposer,
    hasUnsavedChanges: () => isDirty,
    unsavedMessage: 'Discard your edited wish message?',
  });

  const handleCategoryChange = (nextCat: ComposerCategory) => {
    if (nextCat === category) return;
    triggerHaptic('tap');
    setCategory(nextCat);
    const nextText = resolveAutoText({
      targetCategory: nextCat,
      targetLang: lang,
      targetHolidayName: activeHoliday?.name,
      targetOtherPreset: otherPreset,
      targetCustomTitle: customOccasionTitle,
    });
    setMessage(nextText);
    setBaselineMessage(nextText);
    setIsDirty(false);
  };

  const handleHolidayChange = (uid: string) => {
    triggerHaptic('tap');
    setSelectedHolidayUid(uid);
    const found = holidays.find((h) => holidayUid(h) === uid);
    const nextText = resolveAutoText({
      targetCategory: 'holiday',
      targetLang: lang,
      targetHolidayName: found?.name ?? 'Holiday',
    });
    setMessage(nextText);
    setBaselineMessage(nextText);
    setIsDirty(false);
  };

  const handleOtherPresetChange = (presetKey: OtherWishPresetKey) => {
    triggerHaptic('tap');
    setOtherPreset(presetKey);
    const nextText = resolveAutoText({
      targetCategory: 'other',
      targetLang: lang,
      targetOtherPreset: presetKey,
      targetCustomTitle: customOccasionTitle,
    });
    setMessage(nextText);
    setBaselineMessage(nextText);
    setIsDirty(false);
  };

  const handleCustomTitleChange = (title: string) => {
    setCustomOccasionTitle(title);
    if (!isDirty && category === 'other' && otherPreset === 'custom') {
      const nextText = resolveAutoText({
        targetCategory: 'other',
        targetLang: lang,
        targetOtherPreset: 'custom',
        targetCustomTitle: title,
      });
      setMessage(nextText);
      setBaselineMessage(nextText);
    }
  };

  const handleLangChange = (nextLang: CalendarLang) => {
    if (nextLang === lang) return;
    triggerHaptic('tap');
    setLang(nextLang);
    const nextHolidays = getHolidaysInGregorianYearOrUpcoming(new Date(), 366, nextLang);
    const matched =
      (activeHoliday
        ? nextHolidays.find((h) => h.key === activeHoliday.key)
        : undefined) ?? nextHolidays[0];
    if (matched) {
      setSelectedHolidayUid(holidayUid(matched));
    }
    if (!isDirty) {
      const nextText = resolveAutoText({
        targetCategory: category,
        targetLang: nextLang,
        targetHolidayName: matched?.name ?? activeHoliday?.name,
        targetOtherPreset: otherPreset,
        targetCustomTitle: customOccasionTitle,
      });
      setMessage(nextText);
      setBaselineMessage(nextText);
    }
  };

  const handleResetTemplate = () => {
    if (!wishComposerRequest) return;
    triggerHaptic('tap');
    const resetText = resolveWishTemplatePlaceholders(
      getDefaultWishTemplate({
        occasionType: category,
        tag: resolvedTag,
        lang,
        otherPreset,
      }),
      {
        name: wishComposerRequest.contactName,
        occasion: effectiveOccasionName,
      },
    );
    setMessage(resetText);
    setBaselineMessage(resetText);
    setIsDirty(false);
  };

  const handleSaveTemplate = () => {
    if (!wishComposerRequest || !templateKey || !message.trim()) return;
    const nameClean = wishComposerRequest.contactName.trim();
    const firstName = nameClean.split(/\s+/)[0] || '';
    const occasionClean = effectiveOccasionName.trim();
    let tokenized = message.trim();
    if (nameClean) {
      tokenized = tokenized.split(nameClean).join('{name}');
    }
    if (firstName && firstName.length >= 2 && firstName !== nameClean) {
      tokenized = tokenized.split(firstName).join('{name}');
    }
    if (occasionClean && occasionClean.length >= 2) {
      tokenized = tokenized.split(occasionClean).join('{occasion}');
    }
    saveWishTemplate(templateKey, tokenized);
    setSavedTemplateFeedback(true);
    setBaselineMessage(message);
    setIsDirty(false);
    window.setTimeout(() => setSavedTemplateFeedback(false), 2200);
  };

  const existingWishThisYear = useMemo(() => {
    if (!wishComposerRequest || !contactKey) return null;
    return (
      sentWishes.find(
        (w) =>
          w.contactKey === contactKey &&
          w.occasionKey === effectiveOccasionKey &&
          w.year === currentYear,
      ) ?? null
    );
  }, [contactKey, currentYear, effectiveOccasionKey, sentWishes, wishComposerRequest]);

  const smsStats = useMemo(() => measureSmsLength(message), [message]);
  const waDigits = wishComposerRequest ? toWhatsAppPhoneDigits(wishComposerRequest.contactNumber) : '';
  const hasSavedCustomTemplate = Boolean(templateKey && wishTemplates[templateKey]);

  const finalizeChannelTap = (channel: WishChannel) => {
    if (!wishComposerRequest) return;
    const wishRes = recordWishOpened({
      contactKey,
      occasionKey: effectiveOccasionKey,
      year: currentYear,
      channel,
      occasionName: effectiveOccasionName,
      contactName: wishComposerRequest.contactName,
    });
    let reconnectAward = 0;
    if (
      wishComposerRequest.occasionType === 'reconnect' ||
      (category === 'other' && otherPreset === 'checkin')
    ) {
      reconnectAward = recordQuietReconnect(contactKey, wishComposerRequest.contactName).awardedPoints;
    }
    const totalAward = wishRes.awardedPoints + reconnectAward;
    if (totalAward > 0) {
      showNotice(`+${totalAward} pts earned!`, 'success');
    }
  };

  const copyToClipboard = async (text: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  };

  const handleSelectPlatform = (platform: SelectableWishPlatform) => {
    triggerHaptic('tap');
    setSelectedPlatform(platform);
    setCopiedBanner(null);
    try {
      localStorage.setItem(WISH_PLATFORM_STORAGE_KEY, platform);
    } catch {
      // ignore storage errors
    }
  };

  const handleSmsSend = () => {
    if (!wishComposerRequest || !message.trim()) return;
    finalizeChannelTap('sms');
    const url = buildSmsReplyHref(wishComposerRequest.contactNumber, message);
    window.location.href = url;
    closeWishComposer();
  };

  const handleWhatsAppSend = () => {
    if (!wishComposerRequest || !message.trim()) return;
    void copyToClipboard(message);
    finalizeChannelTap('whatsapp');
    const url = buildWhatsAppReplyHref(wishComposerRequest.contactNumber, message);
    openDeepLinkSync(url);
    closeWishComposer();
  };

  const handleTelegramSend = () => {
    if (!wishComposerRequest || !message.trim()) return;
    const url = buildTelegramReplyHref(
      wishComposerRequest.contactNumber,
      message,
      telegramUsername,
    );
    void copyToClipboard(message);
    finalizeChannelTap('telegram');
    openDeepLinkSync(url);
    setCopiedBanner('Opened Telegram with your message pre-filled.');
    showNotice('Opening Telegram with message pre-filled.', 'success');
    closeWishComposer();
  };

  const handleInstagramSend = async () => {
    if (!wishComposerRequest || !message.trim()) return;
    finalizeChannelTap('instagram');
    if (instagramUsername) {
      void copyToClipboard(message);
      openDeepLinkSync(`https://ig.me/m/${instagramUsername}`);
      setCopiedBanner('Text copied — paste it in the chat');
      showNotice('Text copied — paste in Instagram DM.');
      return;
    }
    await copyToClipboard(message);
    setCopiedBanner('Text copied, paste it in the chat');
    if (isNativeCapacitor()) {
      try {
        await Share.share({
          title: effectiveOccasionName,
          text: message,
          dialogTitle: 'Share wish via Instagram',
        });
        return;
      } catch {
        // Fallback banner shown above
      }
    }
    showNotice('Text copied, paste it in the chat.');
  };

  const handleSendSelected = () => {
    if (!wishComposerRequest || !message.trim()) return;
    triggerHaptic('tap');
    if (selectedPlatform === 'telegram') {
      handleTelegramSend();
      return;
    }
    if (selectedPlatform === 'whatsapp') {
      handleWhatsAppSend();
      return;
    }
    if (selectedPlatform === 'instagram') {
      void handleInstagramSend();
      return;
    }
    handleSmsSend();
  };

  const handleCopyOnly = async () => {
    if (!wishComposerRequest || !message.trim()) return;
    const ok = await copyToClipboard(message);
    finalizeChannelTap('copy');
    if (ok) {
      setCopiedBanner('Wish copied to clipboard!');
      showNotice(`Copied message for ${wishComposerRequest.contactName}.`, 'success');
    } else {
      showNotice('Clipboard unavailable in this browser.', 'warning');
    }
  };

  const modalContent = (
    <AnimatePresence>
      {wishComposerRequest && (
        <motion.div
          key="wish-composer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.08 : 0.12 }}
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-[#08246B]/55 dark:bg-black/75 p-0 sm:p-4 overscroll-contain"
          onClick={requestClose}
        >
          <motion.div
            key="wish-composer-dialog"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.985 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: prefersReducedMotion ? 0.08 : 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-5 pb-[calc(1.25rem+var(--ca-inset-bottom))] sm:pb-5 space-y-4 max-h-[92dvh] overflow-y-auto overscroll-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`Compose wish for ${wishComposerRequest.contactName}`}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-[#FFF0E6] dark:bg-[#FF6A00]/15 text-[#FF6A00] flex items-center justify-center shrink-0 font-bold text-sm">
                  {getInitials(wishComposerRequest.contactName)}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-base font-bold text-[#08246B] dark:text-white leading-snug break-words">
                      {wishComposerRequest.contactName}
                    </h2>
                    {existingWishThisYear && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/12 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                        <Check size={11} />
                        Sent · {currentYear}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                    <span className="font-mono tabular-nums">{wishComposerRequest.contactNumber}</span>
                    {resolvedTag ? ` · ${resolvedTag}` : ''}
                    {` · ${effectiveOccasionName}`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={requestClose}
                aria-label="Close wish composer"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            {/* 3-Tab Wish Occasion Type Selector */}
            <div
              role="tablist"
              aria-label="Wish occasion type"
              className="grid grid-cols-3 gap-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] p-1 border border-[#DDE4EA] dark:border-[var(--dark-border)]"
            >
              {(
                [
                  { key: 'holiday', label: 'Holiday', icon: null, flaticon: 'fi-rr-calendar-star' },
                  { key: 'birthday', label: 'Birthday', icon: Cake, flaticon: null },
                  { key: 'other', label: 'Other', icon: MessageSquare, flaticon: null },
                ] as const
              ).map(({ key, label, icon: Icon, flaticon }) => {
                const active = category === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleCategoryChange(key)}
                    className={`min-h-[40px] px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#FF6A00] text-white shadow-sm'
                        : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                    }`}
                  >
                    {flaticon ? (
                      <FlaticonIcon name={flaticon} className="text-[13px] shrink-0" />
                    ) : (
                      Icon && <Icon size={13} className="shrink-0" />
                    )}
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Occasion Sub-controls */}
            {category === 'holiday' && holidays.length > 0 && (
              <div className="space-y-1">
                <span className="block text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  Select holiday
                </span>
                <CustomSelect
                  ariaLabel="Choose Ethiopian holiday"
                  value={activeHoliday ? holidayUid(activeHoliday) : ''}
                  variant="inset"
                  fullWidth
                  options={holidays.map((h) => ({
                    value: holidayUid(h),
                    label: h.name,
                    sublabel: h.isToday ? 'Today' : `In ${h.daysUntil}d`,
                  }))}
                  onChange={handleHolidayChange}
                />
              </div>
            )}

            {category === 'other' && (
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {OTHER_WISH_PRESETS.map((preset) => {
                    const active = otherPreset === preset.key;
                    return (
                      <button
                        key={preset.key}
                        type="button"
                        onClick={() => handleOtherPresetChange(preset.key)}
                        className={`min-h-[34px] px-3 py-1 rounded-xl border text-xs font-semibold whitespace-nowrap transition-colors ${
                          active
                            ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00] text-[#FF6A00]'
                            : 'bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00]/70'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
                {otherPreset === 'custom' && (
                  <input
                    type="text"
                    value={customOccasionTitle}
                    onChange={(e) => handleCustomTitleChange(e.target.value)}
                    placeholder="Occasion name (e.g. Graduation, New Baby, Safe Trip)"
                    aria-label="Custom occasion name"
                    className="w-full min-h-[40px] rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
                  />
                )}
              </div>
            )}

            {/* Language switcher + template actions */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label="Message language"
                className="inline-flex rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] p-1 border border-[#DDE4EA] dark:border-[var(--dark-border)]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={lang === 'english'}
                  onClick={() => handleLangChange('english')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    lang === 'english'
                      ? 'bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white shadow-sm'
                      : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={lang === 'amharic'}
                  onClick={() => handleLangChange('amharic')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    lang === 'amharic'
                      ? 'bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white shadow-sm'
                      : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                  }`}
                >
                  አማርኛ
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetTemplate}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]"
                  title="Restore default message template"
                >
                  <RotateCcw size={13} />
                  Default
                </button>
                <button
                  type="button"
                  onClick={handleSaveTemplate}
                  disabled={!message.trim()}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] disabled:opacity-50"
                >
                  {savedTemplateFeedback ? (
                    <>
                      <Check size={13} className="text-emerald-600" />
                      Saved
                    </>
                  ) : (
                    <>
                      <BookmarkCheck size={13} className="text-[#FF6A00]" />
                      Save template
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Message Editor */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                <span className="inline-flex items-center gap-1 font-medium">
                  <FlaticonIcon name="fi-rr-envelope-heart" className="text-[12px] text-[#FF6A00]" />
                  {hasSavedCustomTemplate ? 'Using your saved template' : 'Default text · edit freely'}
                </span>
                <span className="font-mono tabular-nums">
                  {smsStats.charCount} chars · {smsStats.smsSegments} SMS ({smsStats.encoding})
                </span>
              </div>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => {
                  const nextVal = e.target.value;
                  setMessage(nextVal);
                  setIsDirty(nextVal !== baselineMessage);
                }}
                placeholder="Write or edit your wish message..."
                className="w-full rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3.5 py-3 text-sm text-[#08246B] dark:text-white leading-relaxed resize-y focus:outline-none focus:border-[#FF6A00]"
              />
              {smsStats.isMultiSmsUnicode && (
                <div className="flex items-center gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-800 dark:text-amber-300">
                  <AlertTriangle size={14} className="shrink-0" />
                  <span>
                    Amharic / Unicode SMS uses <strong>{smsStats.smsSegments} parts</strong> ({smsStats.remainingInSegment} chars left in current part).
                  </span>
                </div>
              )}
              {copiedBanner && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  <Check size={14} className="shrink-0" />
                  <span>{copiedBanner}</span>
                </div>
              )}
            </div>

            {/* Platform Selector + Send CTA */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                  Send via
                </p>
                {(telegramUsername || instagramUsername) && (
                  <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate">
                    {[
                      telegramUsername ? `@${telegramUsername}` : '',
                      instagramUsername ? `IG @${instagramUsername}` : '',
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                )}
              </div>

              <div
                role="radiogroup"
                aria-label="Choose messaging platform"
                className="grid grid-flow-col auto-cols-fr gap-1.5 w-full"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={selectedPlatform === 'sms'}
                  onClick={() => handleSelectPlatform('sms')}
                  className={`min-w-0 min-h-[46px] px-1.5 py-2 rounded-xl border text-[11px] font-semibold flex flex-col items-center justify-center gap-1 transition-colors ${
                    selectedPlatform === 'sms'
                      ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/18 border-[#FF6A00] text-[#FF6A00]'
                      : 'border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:border-[#FF6A00]/60'
                  }`}
                >
                  <MessageSquare size={15} className="shrink-0" />
                  <span className="leading-none whitespace-nowrap">SMS</span>
                </button>

                {installedApps.whatsapp && (
                  <button
                    type="button"
                    role="radio"
                    aria-checked={selectedPlatform === 'whatsapp'}
                    onClick={() => handleSelectPlatform('whatsapp')}
                    className={`min-w-0 min-h-[46px] px-1.5 py-2 rounded-xl border text-[11px] font-semibold flex flex-col items-center justify-center gap-1 transition-colors ${
                      selectedPlatform === 'whatsapp'
                        ? 'bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-300'
                        : 'border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:border-emerald-500/50'
                    }`}
                  >
                    <MessageCircle size={15} className="shrink-0" />
                    <span className="leading-none whitespace-nowrap">WhatsApp</span>
                  </button>
                )}

                {installedApps.telegram && (
                  <button
                    type="button"
                    role="radio"
                    aria-checked={selectedPlatform === 'telegram'}
                    onClick={() => handleSelectPlatform('telegram')}
                    className={`min-w-0 min-h-[46px] px-1.5 py-2 rounded-xl border text-[11px] font-semibold flex flex-col items-center justify-center gap-1 transition-colors ${
                      selectedPlatform === 'telegram'
                        ? 'bg-sky-500/15 border-sky-500 text-sky-700 dark:text-sky-300'
                        : 'border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:border-sky-500/50'
                    }`}
                  >
                    <Send size={15} className="shrink-0" />
                    <span className="leading-none whitespace-nowrap">Telegram</span>
                  </button>
                )}

                {installedApps.instagram && (
                  <button
                    type="button"
                    role="radio"
                    aria-checked={selectedPlatform === 'instagram'}
                    onClick={() => handleSelectPlatform('instagram')}
                    className={`min-w-0 min-h-[46px] px-1.5 py-2 rounded-xl border text-[11px] font-semibold flex flex-col items-center justify-center gap-1 transition-colors ${
                      selectedPlatform === 'instagram'
                        ? 'bg-pink-500/15 border-pink-500 text-pink-700 dark:text-pink-300'
                        : 'border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F7F9FB] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:border-pink-500/50'
                    }`}
                  >
                    <Instagram size={15} className="shrink-0" />
                    <span className="leading-none whitespace-nowrap">Instagram</span>
                  </button>
                )}
              </div>

              <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                {selectedPlatform === 'instagram'
                  ? 'Instagram blocks URL text pre-fill — tapping Send copies the text so you can paste in 1 tap.'
                  : selectedPlatform === 'telegram'
                    ? 'Opens Telegram with your wish message pre-filled — just tap Send.'
                    : selectedPlatform === 'whatsapp'
                      ? waDigits
                        ? 'Opens WhatsApp chat with your wish message pre-filled.'
                        : 'Opens WhatsApp share picker with your wish message pre-filled.'
                      : 'Opens SMS with the recipient and wish message pre-filled.'}
              </p>

              <div className="flex items-center gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => void handleCopyOnly()}
                  disabled={!message.trim()}
                  title="Copy wish text"
                  aria-label="Copy wish text"
                  className="min-h-[46px] px-4 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] text-xs font-semibold text-[#08246B] dark:text-white flex items-center justify-center gap-1.5 shrink-0 disabled:opacity-50 active:scale-[0.97] transition-[background-color,transform] duration-150"
                >
                  <Copy size={15} className="shrink-0" />
                  <span>Copy</span>
                </button>
                <button
                  type="button"
                  onClick={handleSendSelected}
                  disabled={!message.trim()}
                  aria-label={`Send via ${selectedPlatform === 'sms' ? 'SMS' : selectedPlatform === 'whatsapp' ? 'WhatsApp' : selectedPlatform === 'telegram' ? 'Telegram' : 'Instagram'}`}
                  className="flex-1 min-h-[46px] px-4 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] text-white text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50 active:scale-[0.98] transition-[background-color,transform] duration-150"
                >
                  <Send size={15} className="shrink-0" />
                  <span>
                    Send{selectedPlatform === 'sms'
                      ? ' via SMS'
                      : selectedPlatform === 'whatsapp'
                        ? ' via WhatsApp'
                        : selectedPlatform === 'telegram'
                          ? ' via Telegram'
                          : ' via Instagram'}
                  </span>
                </button>
              </div>
            </div>

            {/* Inline unsaved-changes confirmation when closing via backdrop/X */}
            {confirmDiscardOpen && (
              <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-amber-900 dark:text-amber-200">
                  Discard your edited wish message?
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setConfirmDiscardOpen(false)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white"
                  >
                    Keep editing
                  </button>
                  <button
                    type="button"
                    onClick={closeWishComposer}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-600 text-white"
                  >
                    Discard
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return modalContent;
  return createPortal(modalContent, document.body);
}
