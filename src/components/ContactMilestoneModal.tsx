import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Award, Check, Crown, Download, Flame, Share2, ShieldCheck, Trophy, X } from 'lucide-react';
import { getContactKey } from '@/src/lib/contacts';
import {
  formatContactDayStreakLabel,
  formatContactMilestoneLabel,
} from '@/src/lib/gamificationConstants';
import { triggerHaptic } from '@/src/lib/haptics';
import { CompactToggleRow } from '@/src/components/CompactToggleRow';
import { MilestoneShareCardPreview } from '@/src/components/MilestoneShareCardPreview';
import {
  downloadMilestoneCardPng,
  drawMilestoneCardCanvas,
  formatMilestoneDateRange,
  looksLikePhoneNumber,
  shareMilestoneCardImage,
  type MilestoneCardRenderOptions,
} from '@/src/lib/milestoneShare';
import { formatDisplayNameOrPhone } from '@/src/lib/security';
import { useBackHandler } from '@/src/lib/backNavigation';
import { useLockBodyScroll } from '@/src/lib/useLockBodyScroll';

import type { ContactMilestoneRecord } from '@/src/types/call';

import { useNotice, useCallsData, useContacts, useEngagement } from '@/src/store/callsSlices';
export function ContactMilestoneModal({
  milestone,
  onClose,
}: {
  milestone: ContactMilestoneRecord | null;
  onClose: () => void;
}) {
  useLockBodyScroll(Boolean(milestone));
  const prefersReducedMotion = useReducedMotion();
  const { showNotice } = useNotice();
  const { calls } = useCallsData();
  const { contacts } = useContacts();
  const { contactStatuses } = useEngagement();

  // Contact name is selected by default when available; user can toggle off for privacy
  const [includeName, setIncludeName] = useState(true);
  const [nickname, setNickname] = useState('');
  const [sharing, setSharing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [forceStaticCard, setForceStaticCard] = useState(false);
  const [openCycle, setOpenCycle] = useState(0);
  const savedTimerRef = useRef<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const contactStatus = milestone ? contactStatuses[milestone.contactKey] ?? null : null;
  const contactProfile = milestone ? contacts[milestone.contactKey] ?? null : null;

  const { totalDurationSeconds, dateRangeLabel, latestCallName } = useMemo(() => {
    if (!milestone) {
      return { totalDurationSeconds: 0, dateRangeLabel: '', latestCallName: '' };
    }
    let durationSum = 0;
    let minTs: number | null = null;
    let maxTs: number | null = null;
    let newestNamedTs = -1;
    let foundCallName = '';

    for (const call of calls) {
      if (getContactKey(call.number) !== milestone.contactKey) continue;
      durationSum += Math.max(0, call.duration);
      if (minTs === null || call.timestamp < minTs) minTs = call.timestamp;
      if (maxTs === null || call.timestamp > maxTs) maxTs = call.timestamp;
      const trimmedName = call.name?.trim() ?? '';
      if (trimmedName && !looksLikePhoneNumber(trimmedName) && call.timestamp > newestNamedTs) {
        newestNamedTs = call.timestamp;
        foundCallName = trimmedName;
      }
    }

    return {
      totalDurationSeconds: durationSum,
      dateRangeLabel: formatMilestoneDateRange(
        minTs,
        maxTs,
        milestone.streakStartDate,
        milestone.reachedDate,
      ),
      latestCallName: foundCallName,
    };
  }, [calls, milestone]);

  const relationshipTag = useMemo(() => {
    return (contactProfile?.tag || contactStatus?.tag || '').trim();
  }, [contactProfile?.tag, contactStatus?.tag]);

  const rawSavedName = useMemo(() => {
    const candidate = (
      contactProfile?.name ||
      contactStatus?.displayName ||
      latestCallName ||
      ''
    ).trim();
    if (!candidate || looksLikePhoneNumber(candidate)) return '';
    return candidate;
  }, [contactProfile?.name, contactStatus?.displayName, latestCallName]);

  const headerContactLabel = useMemo(() => {
    if (!milestone) return '';
    const rawDisplay =
      contactProfile?.name || contactStatus?.displayName || latestCallName || milestone.contactKey;
    const rawNum = contactProfile?.number || contactStatus?.number || milestone.contactKey;
    return formatDisplayNameOrPhone(rawDisplay, rawNum);
  }, [
    contactProfile?.name,
    contactProfile?.number,
    contactStatus?.displayName,
    contactStatus?.number,
    latestCallName,
    milestone,
  ]);

  useEffect(() => {
    if (savedTimerRef.current !== null) {
      window.clearTimeout(savedTimerRef.current);
      savedTimerRef.current = null;
    }
    if (!milestone) {
      setSavedFeedback(false);
      setForceStaticCard(false);
      return;
    }
    setIncludeName(true);
    setNickname('');
    setSavedFeedback(false);
    setForceStaticCard(false);
    setOpenCycle((prev) => prev + 1);
  }, [milestone?.id]);

  useEffect(() => {
    return () => {
      if (savedTimerRef.current !== null) {
        window.clearTimeout(savedTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!milestone) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [milestone, onClose]);

  useBackHandler({
    id: 'contact-milestone-modal',
    active: Boolean(milestone),
    priority: 75,
    onBack: onClose,
  });

  const isStreakOnly = Boolean(milestone?.badgeId.startsWith('streak-'));
  const isDays =
    milestone?.milestoneKind === 'days' ||
    Boolean(milestone?.badgeId.startsWith('contact_day_'));
  const isSpecial = Boolean(milestone?.isSpecialRecognition);
  const milestoneLabel = milestone
    ? milestone.shortLabel ||
      (isDays
        ? formatContactDayStreakLabel(milestone.days, milestone.isSpecialRecognition)
        : formatContactMilestoneLabel(
            milestone.minutes ?? milestone.days,
            milestone.isSpecialRecognition,
          ))
    : '';
  const milestoneKind: 'talk_time' | 'days' = isDays ? 'days' : 'talk_time';
  const milestoneFileSlug = isSpecial
    ? isDays
      ? '1plus-month-special'
      : '3plus-hrs-special'
    : milestoneLabel
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || `${milestone?.days ?? 0}${isDays ? 'd' : 'm'}`;

  const cardRenderOptions: MilestoneCardRenderOptions | null = useMemo(() => {
    if (!milestone) return null;
    return {
      milestoneDays: milestone.days,
      milestoneLabel,
      milestoneKind,
      isSpecialRecognition: isSpecial,
      milestoneTitle: milestone.badgeTitle,
      reachedDate: milestone.reachedDate,
      pointsAwarded: milestone.points,
      includeName,
      contactName: rawSavedName,
      nickname,
      relationshipTag,
      totalDurationSeconds,
      dateRangeLabel,
      isStreakOnly,
    };
  }, [
    milestone,
    milestoneLabel,
    milestoneKind,
    isSpecial,
    includeName,
    rawSavedName,
    nickname,
    relationshipTag,
    totalDurationSeconds,
    dateRangeLabel,
    isStreakOnly,
  ]);

  useEffect(() => {
    if (!cardRenderOptions || !canvasRef.current) return;
    drawMilestoneCardCanvas(canvasRef.current, cardRenderOptions);
  }, [cardRenderOptions]);

  const handleShare = async () => {
    if (!milestone || !cardRenderOptions || !canvasRef.current || sharing) return;
    triggerHaptic('tap');
    // Force-complete any active preview animations into crisp final static frame before capture
    setForceStaticCard(true);
    setSharing(true);
    try {
      drawMilestoneCardCanvas(canvasRef.current, cardRenderOptions);
      const filename = `call-analyzer-${milestoneFileSlug}-milestone.png`;
      const trackWord = isDays ? 'day streak' : 'talk time';
      const result = await shareMilestoneCardImage(canvasRef.current, {
        filename,
        title: isSpecial
          ? `Special Recognition — ${milestoneLabel}`
          : `${milestone.badgeTitle} — ${milestoneLabel}`,
        text: isSpecial
          ? `Earned Special Recognition (${milestoneLabel} ${trackWord}, +${milestone.points} pts) on Call Analyzer - ETH.`
          : `Unlocked ${milestone.badgeTitle} (${milestoneLabel} ${trackWord}, +${milestone.points} pts) on Call Analyzer - ETH.`,
      });
      if (result === 'capacitor-share' || result === 'web-share') {
        showNotice('Milestone card shared.', 'success');
      } else if (result === 'downloaded') {
        showNotice('Milestone card PNG saved.', 'success');
      }
    } catch {
      showNotice('Could not share milestone card.');
    } finally {
      setSharing(false);
    }
  };

  const handleDownload = async () => {
    if (!milestone || !cardRenderOptions || !canvasRef.current || saving) return;
    triggerHaptic('tap');
    // Force-complete any active preview animations into crisp final static frame before capture
    setForceStaticCard(true);
    setSaving(true);
    try {
      drawMilestoneCardCanvas(canvasRef.current, cardRenderOptions);
      const delivery = await downloadMilestoneCardPng(
        canvasRef.current,
        `call-analyzer-${milestoneFileSlug}-milestone.png`,
      );
      setSavedFeedback(true);
      if (savedTimerRef.current !== null) {
        window.clearTimeout(savedTimerRef.current);
      }
      savedTimerRef.current = window.setTimeout(() => {
        setSavedFeedback(false);
        savedTimerRef.current = null;
      }, 2200);
      showNotice(
        delivery === 'native'
          ? 'PNG saved to Pictures/Call Analyzer - ETH.'
          : 'Milestone card image saved.',
        'success',
      );
    } catch {
      showNotice('Could not save milestone card image.', 'warning');
    } finally {
      setSaving(false);
    }
  };

  const canIncludeRealName = Boolean(rawSavedName);

  const modalContent = (
    <AnimatePresence>
      {milestone && (
        <motion.div
          key="contact-milestone-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.24, ease: [0.16, 1, 0.3, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-[#08246B]/60 dark:bg-black/75 backdrop-blur-sm p-0 sm:p-4 overscroll-contain"
        >
          <motion.div
            key="contact-milestone-dialog"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: prefersReducedMotion ? 0.12 : 0.32, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${milestone.badgeTitle} celebration`}
            className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] flex flex-col max-h-[90vh] max-h-[90dvh] overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-b border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                    isSpecial
                      ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                      : 'bg-[#FFF0E6] dark:bg-[#FF6A00]/20 text-[#FF6A00]'
                  }`}
                >
                  {isSpecial ? <Crown size={21} /> : <Trophy size={21} />}
                </div>
                <div className="min-w-0">
                  <p
                    className={`text-[11px] font-semibold tabular-nums leading-snug break-words ${
                      isSpecial ? 'text-amber-600 dark:text-amber-400' : 'text-[#FF6A00]'
                    }`}
                  >
                    {isSpecial
                      ? 'Special Recognition'
                      : isDays
                        ? `${milestoneLabel} Day Streak`
                        : `${milestoneLabel} Talk Milestone`}{' '}
                    · {dateRangeLabel || milestone.reachedDate}
                  </p>
                  <h2 className="text-base font-bold text-[#08246B] dark:text-white leading-snug break-words">
                    {isSpecial
                      ? isDays
                        ? 'Over 1 month consecutive! Keep it going!'
                        : 'Over 3 hours together!'
                      : isDays
                        ? `You hit a ${milestoneLabel} streak!`
                        : `You reached ${milestoneLabel}!`}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close milestone celebration"
                className="min-h-[44px] min-w-[44px] rounded-xl text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 sm:p-5 overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] space-y-4 flex-1 min-h-0">
              {/* Earned Points & Badge Summary */}
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#DDE4EA] dark:border-[var(--dark-border)]">
                <div className="min-w-0 space-y-0.5">
                  <p className="text-sm font-bold text-[#08246B] dark:text-white leading-snug break-words">
                    {milestone.badgeTitle}
                  </p>
                  <p className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                    Status with {headerContactLabel}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-mono font-bold tabular-nums text-[#FF6A00] flex items-center justify-end gap-1">
                    <Flame size={14} />
                    <span>+{milestone.points} pts</span>
                  </p>
                  <p
                    className={`text-[11px] font-semibold flex items-center justify-end gap-1 ${
                      isSpecial ? 'text-amber-600 dark:text-amber-400' : 'text-[#10B981]'
                    }`}
                  >
                    {isSpecial ? <Crown size={12} /> : <Award size={12} />}
                    <span>
                      {isSpecial
                        ? 'Special Recognition'
                        : isStreakOnly
                          ? isDays
                            ? 'Streak summary'
                            : 'Talk summary'
                          : isDays
                            ? 'Day streak unlocked'
                            : 'Milestone unlocked'}
                    </span>
                  </p>
                </div>
              </div>

              {/* Motion-Graphics Share Card Preview + Offscreen Static 1080x1080 PNG Canvas */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#08246B] dark:text-white">
                    Share Card Preview
                  </span>
                  <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex items-center gap-1">
                    <ShieldCheck size={12} className="text-[#10B981] shrink-0" />
                    <span>Phone number never shown</span>
                  </span>
                </div>
                <div className="rounded-2xl overflow-hidden border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#0D1B3E] flex items-center justify-center relative">
                  {cardRenderOptions && (
                    <MilestoneShareCardPreview
                      options={cardRenderOptions}
                      animationKey={`${milestone.id}-${openCycle}`}
                      forceStatic={forceStaticCard}
                      reducedMotion={Boolean(prefersReducedMotion)}
                      ariaLabel={`${milestone.badgeTitle} share card preview`}
                    />
                  )}
                  <canvas
                    ref={canvasRef}
                    aria-hidden="true"
                    className="hidden"
                  />
                </div>
              </div>

              {/* Card Customization & Privacy Toggle */}
              <div className="space-y-2.5 pt-1">
                <CompactToggleRow
                  label="Include name"
                  infoTooltip={
                    !rawSavedName
                      ? 'No saved contact name — using tag or nickname instead.'
                      : 'Picked by default — toggle off to hide the contact name on the card.'
                  }
                  checked={includeName && canIncludeRealName}
                  disabled={!canIncludeRealName}
                  ariaLabel="Include contact name on share card"
                  onChange={setIncludeName}
                />

                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Nickname or relationship label (optional)
                  </span>
                  <input
                    type="text"
                    maxLength={36}
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    placeholder={
                      relationshipTag
                        ? `${relationshipTag} Connection`
                        : 'e.g. Best Friend, Mom, Team Partner'
                    }
                    className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:border-[#FF6A00]"
                  />
                </label>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-4 sm:px-5 pt-3.5 pb-[calc(1.25rem+var(--ca-inset-bottom))] sm:pb-4 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA]/90 dark:bg-[var(--dark-canvas)]/85 grid grid-cols-3 gap-2 sm:flex sm:items-center sm:justify-between shrink-0">
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleDownload()}
                className={`min-h-[44px] px-2.5 sm:px-3.5 py-2 rounded-xl border text-xs font-semibold disabled:opacity-50 flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-all duration-200 ${
                  savedFeedback
                    ? 'border-[#10B981] bg-[#10B981]/10 text-[#10B981]'
                    : 'border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white hover:border-[#FF6A00]'
                }`}
              >
                {savedFeedback ? (
                  <motion.span
                    key="saved-check"
                    initial={prefersReducedMotion ? false : { scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Check size={14} className="text-[#10B981] shrink-0" />
                    <span>Saved</span>
                  </motion.span>
                ) : (
                  <>
                    <Download size={14} className="text-[#FF6A00] shrink-0" />
                    <span>{saving ? 'Saving…' : 'Save PNG'}</span>
                  </>
                )}
              </button>

              <div className="contents sm:flex sm:items-center sm:gap-2 sm:ml-auto">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] px-2.5 sm:px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                >
                  <Check size={14} className="shrink-0" />
                  <span>Done</span>
                </button>
                <button
                  type="button"
                  disabled={sharing}
                  onClick={() => void handleShare()}
                  className="min-h-[44px] px-2.5 sm:px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                >
                  <Share2 size={14} className="shrink-0" />
                  <span>{sharing ? 'Sharing…' : 'Share Card'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return modalContent;
  return createPortal(modalContent, document.body);
}
