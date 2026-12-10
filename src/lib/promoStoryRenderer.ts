import { APP_VERSION, APP_VERSION_CODE } from '@/src/lib/appInfo';
import type { PromoQrMatrix } from '@/src/lib/promoKit';
import type { PromoStorySceneId } from '@/src/lib/promoStories';
import type { AppTabName, PromoPalette } from '@/src/lib/promoSceneRenderer';

export interface StoryRenderHelpers {
  ctx: CanvasRenderingContext2D;
  sx: number;
  sy: number;
  sw: number;
  sh: number;
  u: number;
  p: number;
  tSec: number;
  statusH: number;
  gestureH: number;
  palette: PromoPalette;
  ctaText: string;
  socialHandle: string;
  showEndCardQr?: boolean;
  qrMatrix?: PromoQrMatrix | null;
  qrLabel?: string;
  drawQrCode?: (
    ctx: CanvasRenderingContext2D,
    matrix: PromoQrMatrix,
    x: number,
    y: number,
    size: number,
  ) => void;
  clamp01: (v: number) => number;
  easeOutCubic: (t: number) => number;
  easeInOutCubic: (t: number) => number;
  easeOutBack: (t: number) => number;
  lerp: (a: number, b: number, t: number) => number;
  roundRectPath: (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
  ) => void;
  drawFittedLine: (
    ctx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    weight: number,
    sizePx: number,
    fontFamily?: string,
  ) => void;
  drawWrappedBlock: (
    ctx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    lineHeight: number,
    maxLines: number,
  ) => number;
  drawCallDirectionIcon: (
    ctx: CanvasRenderingContext2D,
    type: 'incoming' | 'outgoing' | 'missed',
    cx: number,
    cy: number,
    size: number,
    color: string,
  ) => void;
  drawTouchPointer: (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    u: number,
    opts: { visibleAlpha: number; pressProgress: number; rippleColor: string },
  ) => void;
  computeTouchMotion: (
    p: number,
    startX: number,
    startY: number,
    targetX: number,
    targetY: number,
    moveStart: number,
    tapAt: number,
    fadeOutEnd?: number,
  ) => { x: number; y: number; alpha: number; press: number };
  drawPhoneAppChrome: (opts: {
    activeTab: AppTabName;
    pageTitle: string;
    pageSub: string;
    subTabs?: string[];
    activeSubTabFloat?: number;
    bellCount?: number;
  }) => {
    bodyX: number;
    bodyY: number;
    bodyW: number;
    bodyH: number;
    subTabRects: Array<{ x: number; y: number; w: number; h: number }>;
    headerBottomY: number;
  };
  drawBottomNavAndGesture: (activeTab: AppTabName) => void;
  drawBottomSheet: (
    progress: number,
    sheetH: number,
    renderSheetBody: (rect: { x: number; y: number; w: number; h: number }) => void,
  ) => void;
}

const SANS = '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, monospace';

function drawStoryOutcomeCtaScreen(
  h: StoryRenderHelpers,
  opts: {
    eyebrow: string;
    headline: string;
    highlightValue: string;
    highlightSub: string;
    detailLine: string;
    accentColor: string;
  },
) {
  const {
    ctx,
    sx,
    sy,
    sw,
    sh,
    u,
    p,
    tSec,
    gestureH,
    palette,
    ctaText,
    socialHandle,
    showEndCardQr,
    qrMatrix,
    qrLabel,
    drawQrCode,
    clamp01,
    easeOutCubic,
    easeOutBack,
    roundRectPath,
    drawFittedLine,
    drawWrappedBlock,
  } = h;

  const hasQr = Boolean(showEndCardQr && qrMatrix && drawQrCode);

  const bg = ctx.createLinearGradient(sx, sy, sx, sy + sh);
  bg.addColorStop(0, '#08246B');
  bg.addColorStop(1, '#051238');
  ctx.fillStyle = bg;
  ctx.fillRect(sx, sy, sw, sh);

  const cx = sx + sw / 2;
  const introP = easeOutCubic(clamp01(p / 0.28));
  const checkPop = easeOutBack(clamp01((p - 0.08) / 0.24));

  // Crisp emblem check circle
  const badgeR = u * (hasQr ? 0.084 : 0.115) * Math.max(0.2, checkPop);
  const badgeY = sy + sh * (hasQr ? 0.15 : 0.22);
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, badgeY, badgeR, 0, Math.PI * 2);
  ctx.fillStyle = opts.accentColor;
  ctx.fill();
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = Math.max(3, u * 0.01);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - badgeR * 0.34, badgeY + badgeR * 0.02);
  ctx.lineTo(cx - badgeR * 0.08, badgeY + badgeR * 0.28);
  ctx.lineTo(cx + badgeR * 0.38, badgeY - badgeR * 0.24);
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.globalAlpha *= introP;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillStyle = '#FFB37A';
  drawFittedLine(
    ctx,
    opts.eyebrow,
    cx,
    badgeY + u * (hasQr ? 0.105 : 0.145),
    sw * 0.84,
    700,
    u * 0.028,
    MONO,
  );

  ctx.fillStyle = '#FFFFFF';
  drawFittedLine(
    ctx,
    opts.headline,
    cx,
    badgeY + u * (hasQr ? 0.15 : 0.195),
    sw * 0.86,
    800,
    u * (hasQr ? 0.048 : 0.052),
    SANS,
  );

  // Outcome summary card
  const cardW = sw * 0.86;
  const cardH = u * (hasQr ? 0.23 : 0.265);
  const cardX = cx - cardW / 2;
  const cardY = badgeY + u * (hasQr ? 0.228 : 0.29) + (1 - introP) * u * 0.04;
  roundRectPath(ctx, cardX, cardY, cardW, cardH, Math.round(u * 0.042));
  ctx.fillStyle = 'rgba(255,255,255,0.09)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  drawFittedLine(
    ctx,
    opts.highlightValue,
    cx,
    cardY + u * (hasQr ? 0.032 : 0.04),
    cardW - u * 0.08,
    800,
    u * (hasQr ? 0.04 : 0.044),
    SANS,
  );
  ctx.fillStyle = '#93C5FD';
  drawFittedLine(
    ctx,
    opts.highlightSub,
    cx,
    cardY + u * (hasQr ? 0.09 : 0.105),
    cardW - u * 0.08,
    600,
    u * 0.028,
    MONO,
  );

  ctx.fillStyle = 'rgba(226,232,240,0.84)';
  ctx.font = `500 ${Math.round(u * 0.027)}px ${SANS}`;
  drawWrappedBlock(
    ctx,
    opts.detailLine,
    cx,
    cardY + u * (hasQr ? 0.135 : 0.155),
    cardW - u * 0.08,
    Math.round(u * 0.038),
    2,
  );

  const btnY = sy + sh - gestureH - u * 0.27;

  // Scannable End-Card QR Code (centered in the clean vertical gap between outcome card and CTA button)
  if (hasQr && qrMatrix && drawQrCode) {
    const qrReveal = easeOutCubic(clamp01((p - 0.18) / 0.24));
    if (qrReveal > 0.02) {
      const gapTop = cardY + cardH + u * 0.032;
      const gapBottom = btnY - u * 0.032;
      const availH = Math.max(u * 0.36, gapBottom - gapTop);
      const qrBoxSize = Math.min(u * 0.44, Math.max(u * 0.28, availH - u * 0.11));
      const qrBlockH = qrBoxSize + u * 0.095;
      const qrTopY = gapTop + Math.max(0, (availH - qrBlockH) / 2) + (1 - qrReveal) * u * 0.025;

      ctx.save();
      ctx.globalAlpha *= qrReveal;
      drawQrCode(ctx, qrMatrix, cx - qrBoxSize / 2, qrTopY, qrBoxSize);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = '#FFB37A';
      drawFittedLine(
        ctx,
        'SCAN TO DOWNLOAD',
        cx,
        qrTopY + qrBoxSize + u * 0.024,
        sw * 0.82,
        700,
        u * 0.024,
        MONO,
      );
      if (qrLabel) {
        ctx.fillStyle = 'rgba(226,232,240,0.85)';
        drawFittedLine(
          ctx,
          qrLabel,
          cx,
          qrTopY + qrBoxSize + u * 0.056,
          sw * 0.82,
          600,
          u * 0.025,
          MONO,
        );
      }
      ctx.restore();
    }
  }

  // Pulsing Download CTA button
  const ctaP = easeOutCubic(clamp01((p - 0.26) / 0.24));
  if (ctaP > 0.01) {
    ctx.save();
    ctx.globalAlpha *= ctaP;
    const pulse = 1 + Math.sin(tSec * 5) * 0.018;
    const btnW = sw * 0.82;
    const btnH = u * 0.13;
    const btnX = cx - btnW / 2;
    ctx.translate(cx, btnY + btnH / 2);
    ctx.scale(pulse, pulse);
    ctx.translate(-cx, -(btnY + btnH / 2));
    roundRectPath(ctx, btnX, btnY, btnW, btnH, Math.round(u * 0.034));
    ctx.fillStyle = palette.accent;
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    drawFittedLine(
      ctx,
      ctaText.trim() || `Download v${APP_VERSION} for Android`,
      cx,
      btnY + btnH / 2,
      btnW - 20,
      800,
      u * 0.038,
      SANS,
    );
    ctx.restore();

    if (socialHandle.trim()) {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = 'rgba(226,232,240,0.78)';
      drawFittedLine(
        ctx,
        socialHandle.trim(),
        cx,
        sy + sh - gestureH - u * 0.115,
        sw * 0.84,
        600,
        u * 0.03,
        MONO,
      );
    }
  }
  ctx.restore();

  // Samsung One UI 3-button system navigation bar (|||  ○  <)
  const navCy = sy + sh - gestureH * 0.52;
  const strokeW = Math.max(1.4, u * 0.0042);
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.58)';
  ctx.lineWidth = strokeW;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const recX = sx + sw * 0.24;
  const recH = u * 0.026;
  const recGap = u * 0.01;
  for (let i = -1; i <= 1; i += 1) {
    const lx = recX + i * recGap;
    ctx.beginPath();
    ctx.moveTo(lx, navCy - recH / 2);
    ctx.lineTo(lx, navCy + recH / 2);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(sx + sw * 0.5, navCy, u * 0.0135, 0, Math.PI * 2);
  ctx.stroke();
  const backX = sx + sw * 0.76;
  const backW = u * 0.011;
  const backH = u * 0.024;
  ctx.beginPath();
  ctx.moveTo(backX + backW * 0.5, navCy - backH / 2);
  ctx.lineTo(backX - backW * 0.5, navCy);
  ctx.lineTo(backX + backW * 0.5, navCy + backH / 2);
  ctx.stroke();
  ctx.restore();
}

export function renderStorySceneContent(sceneId: PromoStorySceneId, h: StoryRenderHelpers): void {
  const {
    ctx,
    sx,
    sy,
    sw,
    sh,
    u,
    p,
    tSec,
    statusH,
    palette,
    clamp01,
    easeOutCubic,
    easeOutBack,
    roundRectPath,
    drawFittedLine,
    drawWrappedBlock,
    drawCallDirectionIcon,
    drawTouchPointer,
    computeTouchMotion,
    drawPhoneAppChrome,
    drawBottomNavAndGesture,
    drawBottomSheet,
  } = h;

  // =========================================================================
  // STORY 1: JOB INTERVIEW SAVED
  // =========================================================================
  if (sceneId === 'story_interview_call') {
    const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
      activeTab: 'Calls',
      pageTitle: 'Recent Calls',
      pageSub: 'Monday · 2:15 PM · SIM 1 Active',
      subTabs: ['All (12)', 'Work', 'Scheduled'],
      activeSubTabFloat: 0,
      bellCount: 1,
    });

    // Featured incoming HR call card
    const heroH = Math.round(u * 0.34);
    const slideIn = easeOutCubic(clamp01(p / 0.24));
    const cardY = bodyY + (1 - slideIn) * u * 0.04;
    roundRectPath(ctx, bodyX, cardY, bodyW, heroH, Math.round(u * 0.04));
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.accent;
    ctx.lineWidth = 2;
    ctx.stroke();

    const avR = u * 0.054;
    const avX = bodyX + u * 0.036 + avR;
    const avY = cardY + u * 0.085;
    ctx.beginPath();
    ctx.arc(avX, avY, avR, 0, Math.PI * 2);
    ctx.fillStyle = palette.navy;
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    drawFittedLine(ctx, 'HR', avX, avY, avR * 1.6, 800, u * 0.034, SANS);

    const tx = avX + avR + u * 0.028;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = palette.textPrimary;
    drawFittedLine(ctx, 'Ethio Tech HR', tx, cardY + u * 0.038, bodyW * 0.56, 800, u * 0.038, SANS);
    ctx.fillStyle = palette.textSecondary;
    drawFittedLine(ctx, '+251 11 662 4400 · SIM 1 · 3m 12s', tx, cardY + u * 0.088, bodyW * 0.64, 500, u * 0.024, MONO);

    // Call note bubble inside card
    const noteY = cardY + u * 0.145;
    const noteH = u * 0.088;
    roundRectPath(ctx, bodyX + u * 0.032, noteY, bodyW - u * 0.064, noteH, Math.round(u * 0.022));
    ctx.fillStyle = palette.isLightShell ? '#FFF0E6' : 'rgba(255,106,0,0.16)';
    ctx.fill();
    ctx.fillStyle = palette.textPrimary;
    drawFittedLine(
      ctx,
      '“Final Job Interview — Next Tuesday 10:00 AM”',
      bodyX + u * 0.052,
      noteY + noteH * 0.32,
      bodyW - u * 0.1,
      700,
      u * 0.026,
      SANS,
    );

    // Action button: Schedule Follow-Up
    const tapped = p > 0.62;
    const btnY = cardY + heroH - u * 0.095;
    const btnH = u * 0.072;
    roundRectPath(ctx, bodyX + u * 0.032, btnY, bodyW - u * 0.064, btnH, Math.round(u * 0.022));
    ctx.fillStyle = tapped ? palette.emerald : palette.accent;
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    drawFittedLine(
      ctx,
      tapped ? 'Opening Call Scheduler…' : 'Schedule Interview Reminder',
      bodyX + bodyW / 2,
      btnY + btnH / 2,
      bodyW - u * 0.12,
      800,
      u * 0.03,
      SANS,
    );

    // Secondary call rows below
    const others = [
      { name: 'Mom (እማዬ)', sub: 'Incoming · 11:40 AM · 4m 05s', type: 'incoming' as const },
      { name: 'Dawit Bekele', sub: 'Outgoing · 09:22 AM · 1m 48s', type: 'outgoing' as const },
    ];
    let ry = cardY + heroH + u * 0.034;
    const rowH = u * 0.115;
    others.forEach((row) => {
      roundRectPath(ctx, bodyX, ry, bodyW, rowH, Math.round(u * 0.028));
      ctx.fillStyle = palette.cardBg;
      ctx.fill();
      ctx.strokeStyle = palette.cardBorder;
      ctx.lineWidth = 1;
      ctx.stroke();
      drawCallDirectionIcon(
        ctx,
        row.type,
        bodyX + u * 0.055,
        ry + rowH / 2,
        u * 0.032,
        row.type === 'incoming' ? palette.emerald : palette.blue,
      );
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, row.name, bodyX + u * 0.105, ry + rowH * 0.2, bodyW * 0.72, 700, u * 0.032, SANS);
      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(ctx, row.sub, bodyX + u * 0.105, ry + rowH * 0.57, bodyW * 0.74, 500, u * 0.023, MONO);
      ry += rowH + u * 0.022;
    });

    drawBottomNavAndGesture('Calls');

    const touch = computeTouchMotion(
      p,
      bodyX + bodyW * 0.78,
      ry + u * 0.06,
      bodyX + bodyW * 0.52,
      btnY + btnH / 2,
      0.26,
      0.56,
      0.88,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.alpha,
      pressProgress: touch.press,
      rippleColor: palette.accent,
    });
    return;
  }

  if (sceneId === 'story_interview_schedule') {
    drawPhoneAppChrome({
      activeTab: 'Calendar',
      pageTitle: 'Schedule Call',
      pageSub: 'Hidar 2019 EC · Call Reminders',
      bellCount: 1,
    });
    drawBottomNavAndGesture('Calendar');

    const sheetP = easeOutCubic(clamp01(p / 0.24));
    const saved = p > 0.68;
    let saveBtnCenter = { x: sx + sw / 2, y: sy + sh * 0.82 };

    drawBottomSheet(sheetP, sh * 0.72, (rect) => {
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = palette.accent;
      drawFittedLine(ctx, 'NEW SCHEDULED CALL', rect.x, rect.y, rect.w, 700, u * 0.024, MONO);
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, 'Ethio Tech HR', rect.x, rect.y + u * 0.038, rect.w, 800, u * 0.046, SANS);

      const fields = [
        { label: 'DATE', value: 'Next Tuesday · Hidar 22 EC (Dec 1)' },
        { label: 'TIME', value: '10:00 AM (EAT) · 15 min early alert' },
      ];
      let fy = rect.y + u * 0.115;
      fields.forEach((f) => {
        const fh = u * 0.115;
        roundRectPath(ctx, rect.x, fy, rect.w, fh, Math.round(u * 0.026));
        ctx.fillStyle = palette.elevatedBg;
        ctx.fill();
        ctx.strokeStyle = palette.cardBorder;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = palette.textSecondary;
        drawFittedLine(ctx, f.label, rect.x + u * 0.032, fy + u * 0.02, rect.w - u * 0.064, 700, u * 0.022, MONO);
        ctx.fillStyle = palette.textPrimary;
        drawFittedLine(ctx, f.value, rect.x + u * 0.032, fy + u * 0.056, rect.w - u * 0.064, 700, u * 0.03, SANS);
        fy += fh + u * 0.026;
      });

      // Typing note box
      const noteText = 'Final interview call — bring CV & portfolio';
      const typedCount = Math.floor(clamp01((p - 0.18) / 0.34) * noteText.length);
      const visibleNote = noteText.slice(0, typedCount) + (p < 0.56 && Math.floor(tSec * 4) % 2 === 0 ? '|' : '');
      const noteH = u * 0.13;
      roundRectPath(ctx, rect.x, fy, rect.w, noteH, Math.round(u * 0.026));
      ctx.fillStyle = palette.cardBg;
      ctx.fill();
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(ctx, 'CALL NOTE', rect.x + u * 0.032, fy + u * 0.02, rect.w - u * 0.064, 700, u * 0.022, MONO);
      ctx.fillStyle = palette.textPrimary;
      ctx.font = `600 ${Math.round(u * 0.028)}px ${SANS}`;
      drawWrappedBlock(ctx, visibleNote, rect.x + u * 0.032, fy + u * 0.054, rect.w - u * 0.064, Math.round(u * 0.036), 2);
      fy += noteH + u * 0.036;

      // Save CTA button
      const btnH = u * 0.098;
      roundRectPath(ctx, rect.x, fy, rect.w, btnH, Math.round(u * 0.028));
      ctx.fillStyle = saved ? palette.emerald : palette.accent;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(
        ctx,
        saved ? 'Interview Reminder Saved ✓' : 'Save Call Reminder',
        rect.x + rect.w / 2,
        fy + btnH / 2,
        rect.w - u * 0.06,
        800,
        u * 0.034,
        SANS,
      );
      saveBtnCenter = { x: rect.x + rect.w / 2, y: fy + btnH / 2 };
    });

    const touch = computeTouchMotion(
      p,
      sx + sw * 0.78,
      sy + sh * 0.52,
      saveBtnCenter.x,
      saveBtnCenter.y,
      0.46,
      0.64,
      0.92,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.alpha,
      pressProgress: touch.press,
      rippleColor: palette.emerald,
    });
    return;
  }

  if (sceneId === 'story_interview_saved') {
    const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
      activeTab: 'Calendar',
      pageTitle: 'Tuesday · 9:45 AM',
      pageSub: 'Hidar 22, 2019 EC · Scheduled Calls',
      bellCount: 1,
    });

    const connected = p > 0.54;

    // Background calendar summary card
    const cardH = u * 0.22;
    roundRectPath(ctx, bodyX, bodyY + u * 0.18, bodyW, cardH, Math.round(u * 0.034));
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.cardBorder;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = palette.textPrimary;
    drawFittedLine(ctx, 'Today’s Schedule', bodyX + u * 0.036, bodyY + u * 0.21, bodyW - u * 0.072, 800, u * 0.034, SANS);
    ctx.fillStyle = palette.textSecondary;
    drawFittedLine(ctx, '10:00 AM · Ethio Tech HR (Final Interview)', bodyX + u * 0.036, bodyY + u * 0.265, bodyW - u * 0.072, 600, u * 0.027, SANS);
    ctx.fillStyle = palette.emerald;
    drawFittedLine(ctx, '15 min early reminder triggered ✓', bodyX + u * 0.036, bodyY + u * 0.315, bodyW - u * 0.072, 700, u * 0.025, MONO);

    drawBottomNavAndGesture('Calendar');

    // Android Heads-Up Reminder Banner drops cleanly from top
    const bannerDrop = easeOutBack(clamp01(p / 0.22));
    const bW = sw - u * 0.07;
    const bH = u * 0.19;
    const bX = sx + u * 0.035;
    const bY = sy + statusH + u * 0.02 - (1 - bannerDrop) * bH;
    roundRectPath(ctx, bX, bY, bW, bH, Math.round(u * 0.036));
    ctx.fillStyle = '#08246B';
    ctx.fill();
    ctx.strokeStyle = palette.accent;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#FFB37A';
    drawFittedLine(ctx, 'CALL REMINDER · IN 15 MIN', bX + u * 0.036, bY + u * 0.024, bW * 0.65, 800, u * 0.022, MONO);
    ctx.fillStyle = '#FFFFFF';
    drawFittedLine(ctx, 'Final Interview · Ethio Tech HR', bX + u * 0.036, bY + u * 0.06, bW - u * 0.072, 800, u * 0.034, SANS);

    const callBtnW = u * 0.24;
    const callBtnH = u * 0.062;
    const callBtnX = bX + bW - callBtnW - u * 0.032;
    const callBtnY = bY + bH - callBtnH - u * 0.024;
    roundRectPath(ctx, callBtnX, callBtnY, callBtnW, callBtnH, Math.round(u * 0.018));
    ctx.fillStyle = connected ? palette.emerald : palette.accent;
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    drawFittedLine(ctx, connected ? 'Calling…' : 'Call Now', callBtnX + callBtnW / 2, callBtnY + callBtnH / 2, callBtnW - 10, 800, u * 0.025, SANS);

    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(226,232,240,0.82)';
    drawFittedLine(ctx, '10:00 AM · Bring CV & portfolio', bX + u * 0.036, callBtnY + callBtnH / 2, bW - callBtnW - u * 0.09, 500, u * 0.024, SANS);

    // Connected Call Bottom Sheet slides up after tap
    const callSheetP = easeOutCubic(clamp01((p - 0.5) / 0.22));
    drawBottomSheet(callSheetP, sh * 0.5, (rect) => {
      const cx = rect.x + rect.w / 2;
      const ringY = rect.y + u * 0.13;
      const pulse = (tSec * 1.4) % 1;
      ctx.beginPath();
      ctx.arc(cx, ringY, u * (0.08 + pulse * 0.06), 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(16, 185, 129, ${(1 - pulse) * 0.55})`;
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, ringY, u * 0.078, 0, Math.PI * 2);
      ctx.fillStyle = palette.emerald;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(ctx, 'HR', cx, ringY, u * 0.11, 800, u * 0.044, SANS);

      ctx.textBaseline = 'top';
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, 'Ethio Tech HR', cx, ringY + u * 0.105, rect.w, 800, u * 0.044, SANS);
      const callSec = Math.max(1, Math.floor((p - 0.52) * 18));
      ctx.fillStyle = palette.emerald;
      drawFittedLine(
        ctx,
        `Connected · 00:${String(callSec).padStart(2, '0')} · On Time ✓`,
        cx,
        ringY + u * 0.165,
        rect.w,
        700,
        u * 0.03,
        MONO,
      );
      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(ctx, '“Good morning! Ready for my final interview.”', cx, ringY + u * 0.22, rect.w, 500, u * 0.026, SANS);
    });

    const touch = computeTouchMotion(
      p,
      sx + sw * 0.5,
      sy + sh * 0.55,
      callBtnX + callBtnW / 2,
      callBtnY + callBtnH / 2,
      0.22,
      0.46,
      0.66,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.alpha,
      pressProgress: touch.press,
      rippleColor: palette.emerald,
    });
    return;
  }

  if (sceneId === 'story_interview_cta') {
    drawStoryOutcomeCtaScreen(h, {
      eyebrow: 'INTERVIEW SAVED · ON TIME',
      headline: 'Schedule Every Big Call',
      highlightValue: 'Ethio Tech HR · Completed ✓',
      highlightSub: '15-min early alert · Dual EC/GC calendar',
      detailLine: 'Lock in job interviews, client callbacks, and family calls privately on your phone.',
      accentColor: palette.emerald,
    });
    return;
  }

  // =========================================================================
  // STORY 2: FRIEND'S BIRTHDAY REMINDER
  // =========================================================================
  if (sceneId === 'story_birthday_alert') {
    const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
      activeTab: 'Calendar',
      pageTitle: 'Today · Hidar 15 EC',
      pageSub: 'Morning 8:00 AM · 1 Birthday Today',
      bellCount: 1,
    });

    const tapped = p > 0.62;
    const drop = easeOutBack(clamp01(p / 0.25));
    const cardY = bodyY + (1 - drop) * u * 0.06;
    const cardH = u * 0.42;
    roundRectPath(ctx, bodyX, cardY, bodyW, cardH, Math.round(u * 0.044));
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.accent;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Warm celebratory header band
    roundRectPath(ctx, bodyX, cardY, bodyW, u * 0.13, Math.round(u * 0.042));
    ctx.fillStyle = palette.isLightShell ? '#FFF0E6' : 'rgba(255,106,0,0.18)';
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = palette.accent;
    drawFittedLine(ctx, '8:00 AM BIRTHDAY REMINDER', bodyX + u * 0.038, cardY + u * 0.028, bodyW - u * 0.076, 800, u * 0.024, MONO);
    ctx.fillStyle = palette.textPrimary;
    drawFittedLine(ctx, 'Today is Dawit Bekele’s Birthday!', bodyX + u * 0.038, cardY + u * 0.068, bodyW - u * 0.076, 800, u * 0.036, SANS);

    ctx.fillStyle = palette.textSecondary;
    drawFittedLine(ctx, 'Close Friend · Hidar 15 EC (Nov 24)', bodyX + u * 0.038, cardY + u * 0.16, bodyW - u * 0.076, 600, u * 0.027, SANS);
    drawFittedLine(ctx, 'Last talked 3 days ago · 48 calls together', bodyX + u * 0.038, cardY + u * 0.205, bodyW - u * 0.076, 500, u * 0.024, MONO);

    const btnY = cardY + cardH - u * 0.115;
    const btnH = u * 0.084;
    const halfW = (bodyW - u * 0.092) / 2;
    roundRectPath(ctx, bodyX + u * 0.034, btnY, halfW, btnH, Math.round(u * 0.024));
    ctx.fillStyle = tapped ? palette.emerald : palette.accent;
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    drawFittedLine(ctx, tapped ? 'Opening Wish…' : 'Send Wish', bodyX + u * 0.034 + halfW / 2, btnY + btnH / 2, halfW - 10, 800, u * 0.03, SANS);

    const callX = bodyX + u * 0.058 + halfW;
    roundRectPath(ctx, callX, btnY, halfW, btnH, Math.round(u * 0.024));
    ctx.fillStyle = palette.elevatedBg;
    ctx.fill();
    ctx.fillStyle = palette.textPrimary;
    drawFittedLine(ctx, 'Call Dawit', callX + halfW / 2, btnY + btnH / 2, halfW - 10, 700, u * 0.03, SANS);

    drawBottomNavAndGesture('Calendar');

    const touch = computeTouchMotion(
      p,
      bodyX + bodyW * 0.72,
      cardY + cardH + u * 0.12,
      bodyX + u * 0.034 + halfW / 2,
      btnY + btnH / 2,
      0.28,
      0.56,
      0.88,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.alpha,
      pressProgress: touch.press,
      rippleColor: palette.accent,
    });
    return;
  }

  if (sceneId === 'story_birthday_compose') {
    const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
      activeTab: 'Calendar',
      pageTitle: 'Birthday Wish Composer',
      pageSub: 'To: Dawit Bekele (Close Friend)',
      subTabs: ['አማርኛ', 'English'],
      activeSubTabFloat: 0,
      bellCount: 1,
    });

    const msg = 'መልካም ልደት ዳዊት! ረጅም ዕድሜ፣ ጤና እና ስኬት እመኝልሃለሁ።';
    const typedLen = Math.floor(clamp01((p - 0.08) / 0.44) * msg.length);
    const shown = msg.slice(0, typedLen) + (p < 0.56 && Math.floor(tSec * 4) % 2 === 0 ? '|' : '');

    const boxH = u * 0.3;
    roundRectPath(ctx, bodyX, bodyY, bodyW, boxH, Math.round(u * 0.036));
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.accent;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = palette.accent;
    drawFittedLine(ctx, 'WARM AMHARIC TEMPLATE', bodyX + u * 0.036, bodyY + u * 0.028, bodyW - u * 0.072, 700, u * 0.022, MONO);
    ctx.fillStyle = palette.textPrimary;
    ctx.font = `700 ${Math.round(u * 0.034)}px ${SANS}`;
    drawWrappedBlock(ctx, shown, bodyX + u * 0.036, bodyY + u * 0.075, bodyW - u * 0.072, Math.round(u * 0.05), 4);

    // Share buttons row
    const shareY = bodyY + boxH + u * 0.036;
    const shareH = u * 0.095;
    const sent = p > 0.7;
    const btnW = (bodyW - u * 0.024) / 2;

    roundRectPath(ctx, bodyX, shareY, btnW, shareH, Math.round(u * 0.026));
    ctx.fillStyle = sent ? palette.emerald : '#229ED9';
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    drawFittedLine(ctx, sent ? 'Sent ✓' : 'Telegram', bodyX + btnW / 2, shareY + shareH / 2, btnW - 12, 800, u * 0.032, SANS);

    roundRectPath(ctx, bodyX + btnW + u * 0.024, shareY, btnW, shareH, Math.round(u * 0.026));
    ctx.fillStyle = palette.elevatedBg;
    ctx.fill();
    ctx.fillStyle = palette.textPrimary;
    drawFittedLine(ctx, 'WhatsApp / SMS', bodyX + btnW + u * 0.024 + btnW / 2, shareY + shareH / 2, btnW - 12, 700, u * 0.028, SANS);

    drawBottomNavAndGesture('Calendar');

    const touch = computeTouchMotion(
      p,
      bodyX + bodyW * 0.72,
      shareY + shareH + u * 0.1,
      bodyX + btnW / 2,
      shareY + shareH / 2,
      0.46,
      0.66,
      0.92,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.alpha,
      pressProgress: touch.press,
      rippleColor: palette.emerald,
    });
    return;
  }

  if (sceneId === 'story_birthday_sent') {
    const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
      activeTab: 'Calendar',
      pageTitle: 'Birthday Greeted',
      pageSub: 'Dawit Bekele · 8:02 AM · First to Wish',
      bellCount: 0,
    });

    // Emerald delivered confirmation card
    const c1H = u * 0.21;
    roundRectPath(ctx, bodyX, bodyY, bodyW, c1H, Math.round(u * 0.036));
    ctx.fillStyle = palette.emerald;
    ctx.fill();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#FFFFFF';
    drawFittedLine(ctx, 'Wish Delivered via Telegram ✓', bodyX + u * 0.038, bodyY + u * 0.038, bodyW - u * 0.076, 800, u * 0.036, SANS);
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    drawFittedLine(ctx, '“መልካም ልደት ዳዊት! ረጅም ዕድሜና ጤና…”', bodyX + u * 0.038, bodyY + u * 0.098, bodyW - u * 0.076, 600, u * 0.027, SANS);
    drawFittedLine(ctx, 'Sent at 8:02 AM · +50 PTS Greeter Streak', bodyX + u * 0.038, bodyY + u * 0.145, bodyW - u * 0.076, 600, u * 0.023, MONO);

    // Incoming friend reply card pops in
    const replyP = easeOutBack(clamp01((p - 0.26) / 0.28));
    if (replyP > 0.01) {
      const rY = bodyY + c1H + u * 0.04 + (1 - replyP) * u * 0.05;
      const rH = u * 0.26;
      ctx.save();
      ctx.globalAlpha *= clamp01(replyP);
      roundRectPath(ctx, bodyX, rY, bodyW, rH, Math.round(u * 0.036));
      ctx.fillStyle = palette.cardBg;
      ctx.fill();
      ctx.strokeStyle = palette.cardBorder;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.fillStyle = palette.accent;
      drawFittedLine(ctx, 'DAWIT BEKELE REPLIED · JUST NOW', bodyX + u * 0.038, rY + u * 0.03, bodyW - u * 0.076, 800, u * 0.022, MONO);
      ctx.fillStyle = palette.textPrimary;
      ctx.font = `700 ${Math.round(u * 0.033)}px ${SANS}`;
      drawWrappedBlock(
        ctx,
        '“Wow thank you brother!! You remembered first before everyone else!”',
        bodyX + u * 0.038,
        rY + u * 0.075,
        bodyW - u * 0.076,
        Math.round(u * 0.046),
        3,
      );
      ctx.restore();
    }

    drawBottomNavAndGesture('Calendar');
    return;
  }

  if (sceneId === 'story_birthday_cta') {
    drawStoryOutcomeCtaScreen(h, {
      eyebrow: '8:00 AM BIRTHDAY ALERTS',
      headline: 'Remember Every Friend',
      highlightValue: 'Dawit Bekele · Greeted ✓',
      highlightSub: 'Dual EC/GC dates · Amharic & English wishes',
      detailLine: 'Save birthdays once and send heartfelt greetings in one tap every single year.',
      accentColor: palette.accent,
    });
    return;
  }

  // =========================================================================
  // STORY 3: URGENT EMERGENCY CALL
  // =========================================================================
  if (sceneId === 'story_emergency_panic') {
    const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
      activeTab: 'Usage',
      pageTitle: 'Quick Carrier & Safety',
      pageSub: '11:18 PM · Offline Ready · Ethiopia',
      subTabs: ['SIM Usage', 'USSD', 'Emergency'],
      activeSubTabFloat: easeOutCubic(clamp01((p - 0.56) / 0.22)) * 2,
      bellCount: 0,
    });

    // Urgent safety shortcut card
    const cardH = u * 0.34;
    const pulseBorder = 0.65 + Math.sin(tSec * 7) * 0.35;
    roundRectPath(ctx, bodyX, bodyY, bodyW, cardH, Math.round(u * 0.04));
    ctx.fillStyle = palette.isLightShell ? '#FEF2F2' : 'rgba(239,68,68,0.16)';
    ctx.fill();
    ctx.strokeStyle = `rgba(239, 68, 68, ${pulseBorder})`;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = palette.danger;
    drawFittedLine(ctx, 'URGENT HELP · WORKS OFFLINE', bodyX + u * 0.038, bodyY + u * 0.034, bodyW - u * 0.076, 800, u * 0.024, MONO);
    ctx.fillStyle = palette.textPrimary;
    drawFittedLine(ctx, 'Ethiopian Emergency Hotlines', bodyX + u * 0.038, bodyY + u * 0.076, bodyW - u * 0.076, 800, u * 0.04, SANS);
    ctx.fillStyle = palette.textSecondary;
    drawFittedLine(ctx, '991 Police · 907 Ambulance · 939 Fire · 905 Power', bodyX + u * 0.038, bodyY + u * 0.136, bodyW - u * 0.076, 600, u * 0.025, SANS);

    const btnY = bodyY + cardH - u * 0.115;
    const btnH = u * 0.086;
    roundRectPath(ctx, bodyX + u * 0.036, btnY, bodyW - u * 0.072, btnH, Math.round(u * 0.026));
    ctx.fillStyle = palette.danger;
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    drawFittedLine(ctx, 'Open Emergency Dialer', bodyX + bodyW / 2, btnY + btnH / 2, bodyW - u * 0.12, 800, u * 0.032, SANS);

    // Offline reassurance note
    const noteY = bodyY + cardH + u * 0.038;
    roundRectPath(ctx, bodyX, noteY, bodyW, u * 0.13, Math.round(u * 0.03));
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.cardBorder;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = palette.textPrimary;
    drawFittedLine(ctx, 'No internet needed', bodyX + u * 0.036, noteY + u * 0.028, bodyW - u * 0.072, 700, u * 0.03, SANS);
    ctx.fillStyle = palette.textSecondary;
    drawFittedLine(ctx, 'Verified Addis Ababa & national toll-free codes.', bodyX + u * 0.036, noteY + u * 0.072, bodyW - u * 0.072, 500, u * 0.024, SANS);

    drawBottomNavAndGesture('Usage');

    const touch = computeTouchMotion(
      p,
      bodyX + bodyW * 0.78,
      noteY + u * 0.08,
      bodyX + bodyW * 0.5,
      btnY + btnH / 2,
      0.24,
      0.52,
      0.86,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.alpha,
      pressProgress: touch.press,
      rippleColor: palette.danger,
    });
    return;
  }

  if (sceneId === 'story_emergency_dial') {
    const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
      activeTab: 'Usage',
      pageTitle: 'Emergency Hotlines',
      pageSub: 'Tap any service to dial immediately',
      bellCount: 0,
    });

    const hotlines = [
      { code: '991', title: 'Federal Police', am: 'ፌዴራል ፖሊስ · 24/7', color: palette.navy },
      { code: '907', title: 'Ambulance / Red Cross', am: 'አምቡላንስ · Emergency Medical', color: palette.danger },
      { code: '939', title: 'Fire & Rescue', am: 'እሳት እና ድንገተኛ አደጋ', color: palette.accent },
      { code: '905', title: 'Electric Utility', am: 'የኢትዮጵያ ኤሌክትሪክ አገልግሎት', color: palette.blue },
    ];

    let ry = bodyY;
    const rowH = u * 0.132;
    let ambCenter = { x: bodyX + bodyW / 2, y: ry + rowH * 1.5 };
    const tappedAmb = p > 0.6;

    hotlines.forEach((item, idx) => {
      const isAmb = item.code === '907';
      roundRectPath(ctx, bodyX, ry, bodyW, rowH, Math.round(u * 0.03));
      ctx.fillStyle = isAmb && tappedAmb ? '#FEF2F2' : palette.cardBg;
      ctx.fill();
      ctx.strokeStyle = isAmb && tappedAmb ? palette.danger : palette.cardBorder;
      ctx.lineWidth = isAmb && tappedAmb ? 2.4 : 1.1;
      ctx.stroke();

      const pillW = u * 0.155;
      const pillH = rowH * 0.66;
      roundRectPath(ctx, bodyX + u * 0.026, ry + (rowH - pillH) / 2, pillW, pillH, Math.round(u * 0.022));
      ctx.fillStyle = item.color;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(ctx, item.code, bodyX + u * 0.026 + pillW / 2, ry + rowH / 2, pillW - 8, 800, u * 0.038, MONO);

      const tx = bodyX + u * 0.048 + pillW;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, item.title, tx, ry + rowH * 0.2, bodyW - pillW - u * 0.18, 800, u * 0.033, SANS);
      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(ctx, item.am, tx, ry + rowH * 0.56, bodyW - pillW - u * 0.18, 500, u * 0.024, SANS);

      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = isAmb ? palette.danger : palette.accent;
      drawFittedLine(ctx, 'CALL', bodyX + bodyW - u * 0.032, ry + rowH / 2, u * 0.11, 800, u * 0.024, MONO);

      if (idx === 1) {
        ambCenter = { x: bodyX + bodyW * 0.62, y: ry + rowH / 2 };
      }
      ry += rowH + u * 0.024;
    });

    drawBottomNavAndGesture('Usage');

    const touch = computeTouchMotion(
      p,
      bodyX + bodyW * 0.78,
      bodyY + rowH * 3.4,
      ambCenter.x,
      ambCenter.y,
      0.24,
      0.56,
      0.9,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.alpha,
      pressProgress: touch.press,
      rippleColor: palette.danger,
    });
    return;
  }

  if (sceneId === 'story_emergency_connected') {
    drawPhoneAppChrome({
      activeTab: 'Usage',
      pageTitle: 'Emergency Hotlines',
      pageSub: 'Direct 1-Tap Native Call',
      bellCount: 0,
    });
    drawBottomNavAndGesture('Usage');

    const connected = p > 0.42;
    const sheetP = easeOutCubic(clamp01(p / 0.22));
    drawBottomSheet(sheetP, sh * 0.66, (rect) => {
      const cx = rect.x + rect.w / 2;
      const ringY = rect.y + u * 0.19;
      const ringColor = connected ? palette.emerald : palette.danger;

      for (let k = 0; k < 2; k += 1) {
        const wave = ((tSec * 1.3 + k * 0.5) % 1);
        ctx.beginPath();
        ctx.arc(cx, ringY, u * (0.095 + wave * 0.095), 0, Math.PI * 2);
        ctx.strokeStyle = connected
          ? `rgba(16, 185, 129, ${(1 - wave) * 0.55})`
          : `rgba(239, 68, 68, ${(1 - wave) * 0.55})`;
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(cx, ringY, u * 0.095, 0, Math.PI * 2);
      ctx.fillStyle = ringColor;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(ctx, '907', cx, ringY, u * 0.14, 800, u * 0.056, MONO);

      ctx.textBaseline = 'top';
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, 'Ambulance · አምቡላንስ', cx, ringY + u * 0.135, rect.w, 800, u * 0.044, SANS);

      const sec = Math.max(1, Math.floor((p - 0.42) * 14));
      ctx.fillStyle = ringColor;
      drawFittedLine(
        ctx,
        connected ? `Connected · 00:${String(sec).padStart(2, '0')} · Help Dispatched ✓` : 'Dialing 907 Toll-Free…',
        cx,
        ringY + u * 0.198,
        rect.w,
        800,
        u * 0.029,
        MONO,
      );

      // Status detail box
      const boxY = ringY + u * 0.265;
      const boxH = u * 0.135;
      roundRectPath(ctx, rect.x, boxY, rect.w, boxH, Math.round(u * 0.03));
      ctx.fillStyle = palette.elevatedBg;
      ctx.fill();
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, 'Connected in 2 seconds — Zero searching', cx, boxY + u * 0.032, rect.w - u * 0.06, 700, u * 0.029, SANS);
      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(ctx, '24/7 Ethiopian Red Cross & Emergency Medical', cx, boxY + u * 0.078, rect.w - u * 0.06, 500, u * 0.024, SANS);
    });
    return;
  }

  if (sceneId === 'story_emergency_cta') {
    drawStoryOutcomeCtaScreen(h, {
      eyebrow: 'EMERGENCY DIALER · OFFLINE',
      headline: 'Help Always 1 Tap Away',
      highlightValue: '991 · 907 · 939 · 905',
      highlightSub: 'Verified Ethiopian shortcodes · Works offline',
      detailLine: 'Keep every critical emergency number ready inside Call Analyzer - ETH.',
      accentColor: palette.danger,
    });
    return;
  }

  // =========================================================================
  // STORY 4: QUIET CONTACT — SELAM & HER UNIVERSITY FRIEND MERON
  // =========================================================================
  if (sceneId === 'story_selam_quiet') {
    const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
      activeTab: 'Calls',
      pageTitle: 'Quiet Contacts',
      pageSub: 'Selam’s Circle · People You Miss Calling',
      subTabs: ['Quiet (3)', 'Callbacks', 'Weekly Goal'],
      activeSubTabFloat: 0,
      bellCount: 3,
    });

    // Featured Quiet Contact card: Meron Tadesse
    const cardH = u * 0.34;
    const tapped = p > 0.62;
    roundRectPath(ctx, bodyX, bodyY, bodyW, cardH, Math.round(u * 0.04));
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.accent;
    ctx.lineWidth = 2;
    ctx.stroke();

    const avR = u * 0.056;
    const avX = bodyX + u * 0.038 + avR;
    const avY = bodyY + u * 0.09;
    ctx.beginPath();
    ctx.arc(avX, avY, avR, 0, Math.PI * 2);
    ctx.fillStyle = '#08246B';
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    drawFittedLine(ctx, 'MT', avX, avY, avR * 1.6, 800, u * 0.036, SANS);

    const tx = avX + avR + u * 0.028;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = palette.textPrimary;
    drawFittedLine(ctx, 'Meron Tadesse', tx, bodyY + u * 0.042, bodyW * 0.58, 800, u * 0.038, SANS);
    ctx.fillStyle = palette.textSecondary;
    drawFittedLine(ctx, 'University Friend · AAU Classmate', tx, bodyY + u * 0.092, bodyW * 0.64, 600, u * 0.025, SANS);

    // Silence alert strip
    const alertY = bodyY + u * 0.155;
    const alertH = u * 0.072;
    roundRectPath(ctx, bodyX + u * 0.034, alertY, bodyW - u * 0.068, alertH, Math.round(u * 0.02));
    ctx.fillStyle = palette.isLightShell ? '#FFF0E6' : 'rgba(255,106,0,0.16)';
    ctx.fill();
    ctx.fillStyle = palette.accent;
    drawFittedLine(
      ctx,
      '45 days quiet · Usually every 14 days',
      bodyX + u * 0.052,
      alertY + alertH * 0.28,
      bodyW - u * 0.1,
      800,
      u * 0.025,
      MONO,
    );

    const btnY = bodyY + cardH - u * 0.094;
    const btnH = u * 0.07;
    roundRectPath(ctx, bodyX + u * 0.034, btnY, bodyW - u * 0.068, btnH, Math.round(u * 0.022));
    ctx.fillStyle = tapped ? palette.emerald : palette.accent;
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    drawFittedLine(
      ctx,
      tapped ? 'Opening Meron’s Rhythm…' : 'Reconnect with Meron',
      bodyX + bodyW / 2,
      btnY + btnH / 2,
      bodyW - u * 0.12,
      800,
      u * 0.03,
      SANS,
    );

    // Other quiet friend below
    const r2Y = bodyY + cardH + u * 0.03;
    const r2H = u * 0.12;
    roundRectPath(ctx, bodyX, r2Y, bodyW, r2H, Math.round(u * 0.028));
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.cardBorder;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = palette.textPrimary;
    drawFittedLine(ctx, 'Uncle Girma (አጎቴ)', bodyX + u * 0.036, r2Y + u * 0.024, bodyW * 0.65, 700, u * 0.031, SANS);
    ctx.fillStyle = palette.textSecondary;
    drawFittedLine(ctx, '21 days quiet · Usually every 10 days', bodyX + u * 0.036, r2Y + u * 0.068, bodyW * 0.8, 500, u * 0.023, MONO);

    drawBottomNavAndGesture('Calls');

    const touch = computeTouchMotion(
      p,
      bodyX + bodyW * 0.78,
      r2Y + r2H * 0.6,
      bodyX + bodyW * 0.5,
      btnY + btnH / 2,
      0.26,
      0.56,
      0.88,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.alpha,
      pressProgress: touch.press,
      rippleColor: palette.accent,
    });
    return;
  }

  if (sceneId === 'story_selam_insight') {
    drawPhoneAppChrome({
      activeTab: 'Calls',
      pageTitle: 'Quiet Contacts',
      pageSub: 'Selam’s Friendship Rhythm',
      bellCount: 3,
    });
    drawBottomNavAndGesture('Calls');

    const sheetP = easeOutCubic(clamp01(p / 0.24));
    const calling = p > 0.66;
    let callBtnCenter = { x: sx + sw / 2, y: sy + sh * 0.8 };

    drawBottomSheet(sheetP, sh * 0.68, (rect) => {
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = palette.accent;
      drawFittedLine(ctx, 'UNIVERSITY FRIEND · AAU', rect.x, rect.y, rect.w, 800, u * 0.023, MONO);
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, 'Meron Tadesse', rect.x, rect.y + u * 0.038, rect.w, 800, u * 0.048, SANS);

      // 3 KPI rhythm tiles
      const tileY = rect.y + u * 0.115;
      const gap = u * 0.02;
      const tileW = (rect.w - gap * 2) / 3;
      const tileH = u * 0.135;
      const tiles = [
        { k: 'QUIET FOR', v: '45 Days', c: palette.accent },
        { k: 'USUAL PACE', v: '14 Days', c: palette.blue },
        { k: 'ALL TIME', v: '64 Calls', c: palette.emerald },
      ];
      tiles.forEach((tile, idx) => {
        const tx = rect.x + idx * (tileW + gap);
        roundRectPath(ctx, tx, tileY, tileW, tileH, Math.round(u * 0.026));
        ctx.fillStyle = palette.elevatedBg;
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillStyle = palette.textSecondary;
        drawFittedLine(ctx, tile.k, tx + tileW / 2, tileY + u * 0.024, tileW - 8, 700, u * 0.019, MONO);
        ctx.fillStyle = tile.c;
        drawFittedLine(ctx, tile.v, tx + tileW / 2, tileY + u * 0.064, tileW - 8, 800, u * 0.032, MONO);
      });

      // Warm nudge message
      const msgY = tileY + tileH + u * 0.032;
      const msgH = u * 0.135;
      roundRectPath(ctx, rect.x, msgY, rect.w, msgH, Math.round(u * 0.028));
      ctx.fillStyle = palette.isLightShell ? '#FFF0E6' : 'rgba(255,106,0,0.14)';
      ctx.fill();
      ctx.textAlign = 'left';
      ctx.fillStyle = palette.textPrimary;
      ctx.font = `600 ${Math.round(u * 0.029)}px ${SANS}`;
      drawWrappedBlock(
        ctx,
        'You and Meron used to catch up every 2 weeks. A quick 5-minute hello goes a long way.',
        rect.x + u * 0.034,
        msgY + u * 0.026,
        rect.w - u * 0.068,
        Math.round(u * 0.04),
        3,
      );

      // Call Meron Now button
      const btnY = msgY + msgH + u * 0.036;
      const btnH = u * 0.098;
      roundRectPath(ctx, rect.x, btnY, rect.w, btnH, Math.round(u * 0.028));
      ctx.fillStyle = calling ? palette.emerald : palette.accent;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(
        ctx,
        calling ? 'Calling Meron Now…' : 'Call Meron Now',
        rect.x + rect.w / 2,
        btnY + btnH / 2,
        rect.w - u * 0.06,
        800,
        u * 0.034,
        SANS,
      );
      callBtnCenter = { x: rect.x + rect.w / 2, y: btnY + btnH / 2 };
    });

    const touch = computeTouchMotion(
      p,
      sx + sw * 0.78,
      sy + sh * 0.5,
      callBtnCenter.x,
      callBtnCenter.y,
      0.38,
      0.62,
      0.92,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.alpha,
      pressProgress: touch.press,
      rippleColor: palette.emerald,
    });
    return;
  }

  if (sceneId === 'story_selam_reconnect') {
    const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
      activeTab: 'Calls',
      pageTitle: 'Reconnected!',
      pageSub: 'Selam & Meron · Friendship Restored',
      bellCount: 0,
    });

    // Emerald live-call → completed catch-up card
    const mins = Math.min(28, Math.max(1, Math.round(easeOutCubic(clamp01(p / 0.62)) * 28)));
    const finished = p > 0.65;
    const cardH = u * 0.34;
    roundRectPath(ctx, bodyX, bodyY, bodyW, cardH, Math.round(u * 0.04));
    ctx.fillStyle = palette.emerald;
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    drawFittedLine(
      ctx,
      finished ? 'CATCH-UP COMPLETE ✓' : 'CONNECTED · CATCHING UP',
      bodyX + bodyW / 2,
      bodyY + u * 0.036,
      bodyW - u * 0.06,
      800,
      u * 0.024,
      MONO,
    );
    ctx.fillStyle = '#FFFFFF';
    drawFittedLine(ctx, 'Meron Tadesse', bodyX + bodyW / 2, bodyY + u * 0.082, bodyW - u * 0.06, 800, u * 0.048, SANS);
    drawFittedLine(
      ctx,
      `${String(mins).padStart(2, '0')}:14 min`,
      bodyX + bodyW / 2,
      bodyY + u * 0.155,
      bodyW - u * 0.06,
      800,
      u * 0.056,
      MONO,
    );
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    drawFittedLine(
      ctx,
      '“Selam!! I missed you so much! Tell me everything!”',
      bodyX + bodyW / 2,
      bodyY + u * 0.252,
      bodyW - u * 0.07,
      600,
      u * 0.025,
      SANS,
    );

    // Weekly Reconnect Goal card completes 2/3 -> 3/3
    const gY = bodyY + cardH + u * 0.036;
    const gH = u * 0.175;
    roundRectPath(ctx, bodyX, gY, bodyW, gH, Math.round(u * 0.032));
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = finished ? palette.emerald : palette.cardBorder;
    ctx.lineWidth = finished ? 2 : 1.2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = palette.textPrimary;
    drawFittedLine(ctx, 'Weekly Reconnect Goal', bodyX + u * 0.036, gY + u * 0.028, bodyW * 0.65, 800, u * 0.032, SANS);
    ctx.textAlign = 'right';
    ctx.fillStyle = finished ? palette.emerald : palette.accent;
    drawFittedLine(ctx, finished ? '3 / 3 Done ✓' : '2 / 3', bodyX + bodyW - u * 0.036, gY + u * 0.028, bodyW * 0.3, 800, u * 0.03, MONO);

    const barX = bodyX + u * 0.036;
    const barY = gY + u * 0.095;
    const barW = bodyW - u * 0.072;
    const barH = u * 0.028;
    const prog = 0.66 + easeOutCubic(clamp01((p - 0.45) / 0.3)) * 0.34;
    roundRectPath(ctx, barX, barY, barW, barH, barH / 2);
    ctx.fillStyle = palette.elevatedBg;
    ctx.fill();
    roundRectPath(ctx, barX, barY, barW * prog, barH, barH / 2);
    ctx.fillStyle = finished ? palette.emerald : palette.accent;
    ctx.fill();

    drawBottomNavAndGesture('Calls');
    return;
  }

  if (sceneId === 'story_selam_cta') {
    drawStoryOutcomeCtaScreen(h, {
      eyebrow: 'QUIET CONTACTS · SMART NUDGES',
      headline: 'Keep Friendships Alive',
      highlightValue: 'Selam + Meron · Reconnected ✓',
      highlightSub: '45 days quiet → 28-minute catch-up',
      detailLine: 'Private on-device rhythm reminders so busy weeks never break real friendships.',
      accentColor: palette.emerald,
    });
    return;
  }

  // =========================================================================
  // STORY 5: HOLIDAY CALENDAR CHECK & WISHES
  // =========================================================================
  if (sceneId === 'story_holiday_calendar') {
    const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
      activeTab: 'Calendar',
      pageTitle: 'Tahsas 2019 EC · ታኅሣሥ',
      pageSub: 'Dec 2026 – Jan 2027 · Ethiopian Holidays',
      bellCount: 2,
    });

    const cardH = u * 0.56;
    roundRectPath(ctx, bodyX, bodyY, bodyW, cardH, Math.round(u * 0.038));
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.cardBorder;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const pad = u * 0.028;
    const colW = (bodyW - pad * 2) / 7;
    days.forEach((d, idx) => {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(ctx, d, bodyX + pad + colW * (idx + 0.5), bodyY + u * 0.042, colW, 700, u * 0.022, MONO);
    });

    const selected29 = p > 0.56;
    let day29Center = { x: bodyX + bodyW * 0.5, y: bodyY + u * 0.42 };
    const startRowY = bodyY + u * 0.075;
    const rowStep = u * 0.092;

    for (let day = 1; day <= 30; day += 1) {
      const idx = day - 1;
      const col = idx % 7;
      const row = Math.floor(idx / 7);
      const cx = bodyX + pad + colW * (col + 0.5);
      const cy = startRowY + row * rowStep + rowStep * 0.42;
      const is27 = day === 27;
      const is29 = day === 29;
      if (is29) day29Center = { x: cx, y: cy };

      const active = (is29 && selected29) || (is27 && !selected29);
      if (active) {
        ctx.beginPath();
        ctx.arc(cx, cy, colW * 0.42, 0, Math.PI * 2);
        ctx.fillStyle = palette.accent;
        ctx.fill();
      } else if (is29) {
        ctx.beginPath();
        ctx.arc(cx, cy, colW * 0.42, 0, Math.PI * 2);
        ctx.fillStyle = palette.isLightShell ? '#FFF0E6' : 'rgba(255,106,0,0.22)';
        ctx.fill();
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = active ? '#FFFFFF' : is29 ? palette.accent : palette.textPrimary;
      drawFittedLine(ctx, String(day), cx, cy - u * 0.005, colW, active || is29 ? 800 : 600, u * 0.026, MONO);

      if (is29) {
        ctx.beginPath();
        ctx.arc(cx, cy + colW * 0.28, 3, 0, Math.PI * 2);
        ctx.fillStyle = active ? '#FFFFFF' : palette.emerald;
        ctx.fill();
      }
    }

    // Legend strip below grid
    const legY = bodyY + cardH + u * 0.028;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = palette.accent;
    drawFittedLine(
      ctx,
      selected29 ? 'Tahsas 29 EC · Genna (ገና) Selected' : 'Upcoming: Tahsas 29 EC · Genna (Jan 7)',
      bodyX + u * 0.01,
      legY,
      bodyW,
      700,
      u * 0.027,
      SANS,
    );

    drawBottomNavAndGesture('Calendar');

    const touch = computeTouchMotion(
      p,
      bodyX + bodyW * 0.78,
      bodyY + u * 0.16,
      day29Center.x,
      day29Center.y,
      0.22,
      0.52,
      0.88,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.alpha,
      pressProgress: touch.press,
      rippleColor: palette.accent,
    });
    return;
  }

  if (sceneId === 'story_holiday_detail') {
    drawPhoneAppChrome({
      activeTab: 'Calendar',
      pageTitle: 'Tahsas 29, 2019 EC',
      pageSub: 'Ethiopian Public Holiday',
      bellCount: 2,
    });
    drawBottomNavAndGesture('Calendar');

    const sheetP = easeOutCubic(clamp01(p / 0.24));
    const openingWish = p > 0.66;
    let wishBtnCenter = { x: sx + sw / 2, y: sy + sh * 0.8 };

    drawBottomSheet(sheetP, sh * 0.68, (rect) => {
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = palette.emerald;
      drawFittedLine(ctx, 'PUBLIC HOLIDAY · IN 2 DAYS', rect.x, rect.y, rect.w, 800, u * 0.023, MONO);
      ctx.fillStyle = palette.textPrimary;
      drawFittedLine(ctx, 'Genna · የገና በዓል', rect.x, rect.y + u * 0.04, rect.w, 800, u * 0.048, SANS);
      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(ctx, 'Tahsas 29, 2019 EC · January 7, 2027 GC', rect.x, rect.y + u * 0.104, rect.w, 600, u * 0.026, MONO);

      // Family & Friends list to greet
      const listY = rect.y + u * 0.165;
      const listH = u * 0.24;
      roundRectPath(ctx, rect.x, listY, rect.w, listH, Math.round(u * 0.03));
      ctx.fillStyle = palette.elevatedBg;
      ctx.fill();
      ctx.fillStyle = palette.textSecondary;
      drawFittedLine(ctx, 'PEOPLE TO GREET (5)', rect.x + u * 0.032, listY + u * 0.024, rect.w - u * 0.064, 700, u * 0.022, MONO);

      const people = ['Mom (እማዬ) · Family', 'Dawit Bekele · Close Friend', 'Meron Tadesse · University'];
      people.forEach((person, idx) => {
        ctx.fillStyle = palette.textPrimary;
        drawFittedLine(
          ctx,
          `✓  ${person}`,
          rect.x + u * 0.032,
          listY + u * 0.068 + idx * u * 0.052,
          rect.w - u * 0.064,
          600,
          u * 0.028,
          SANS,
        );
      });

      const btnY = listY + listH + u * 0.042;
      const btnH = u * 0.098;
      roundRectPath(ctx, rect.x, btnY, rect.w, btnH, Math.round(u * 0.028));
      ctx.fillStyle = openingWish ? palette.emerald : palette.accent;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(
        ctx,
        openingWish ? 'Opening Wish Composer…' : 'Send Holiday Wishes',
        rect.x + rect.w / 2,
        btnY + btnH / 2,
        rect.w - u * 0.06,
        800,
        u * 0.034,
        SANS,
      );
      wishBtnCenter = { x: rect.x + rect.w / 2, y: btnY + btnH / 2 };
    });

    const touch = computeTouchMotion(
      p,
      sx + sw * 0.78,
      sy + sh * 0.5,
      wishBtnCenter.x,
      wishBtnCenter.y,
      0.38,
      0.62,
      0.92,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.alpha,
      pressProgress: touch.press,
      rippleColor: palette.accent,
    });
    return;
  }

  if (sceneId === 'story_holiday_wishes') {
    const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
      activeTab: 'Calendar',
      pageTitle: 'Holiday Wish Composer',
      pageSub: 'Genna (ገና) · 5 Loved Ones Selected',
      subTabs: ['አማርኛ', 'English'],
      activeSubTabFloat: 0,
      bellCount: 0,
    });

    const wish = 'እንኳን ለብርሃነ ልደቱ በሰላም አደረሳችሁ! መልካም የገና በዓል ይሁንልዎ።';
    const typedLen = Math.floor(clamp01((p - 0.06) / 0.44) * wish.length);
    const shown = wish.slice(0, typedLen) + (p < 0.54 && Math.floor(tSec * 4) % 2 === 0 ? '|' : '');

    const boxH = u * 0.31;
    roundRectPath(ctx, bodyX, bodyY, bodyW, boxH, Math.round(u * 0.036));
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.accent;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = palette.emerald;
    drawFittedLine(ctx, 'GENNA HOLIDAY GREETING · AMHARIC', bodyX + u * 0.036, bodyY + u * 0.028, bodyW - u * 0.072, 700, u * 0.021, MONO);
    ctx.fillStyle = palette.textPrimary;
    ctx.font = `700 ${Math.round(u * 0.034)}px ${SANS}`;
    drawWrappedBlock(ctx, shown, bodyX + u * 0.036, bodyY + u * 0.074, bodyW - u * 0.072, Math.round(u * 0.05), 4);

    const sent = p > 0.68;
    const btnY = bodyY + boxH + u * 0.038;
    const btnH = u * 0.098;
    roundRectPath(ctx, bodyX, btnY, bodyW, btnH, Math.round(u * 0.028));
    ctx.fillStyle = sent ? palette.emerald : palette.accent;
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    drawFittedLine(
      ctx,
      sent ? 'Holiday Wishes Sent to 5 Loved Ones ✓' : 'Send via Telegram / SMS',
      bodyX + bodyW / 2,
      btnY + btnH / 2,
      bodyW - u * 0.08,
      800,
      u * 0.031,
      SANS,
    );

    drawBottomNavAndGesture('Calendar');

    const touch = computeTouchMotion(
      p,
      bodyX + bodyW * 0.78,
      btnY + btnH + u * 0.1,
      bodyX + bodyW / 2,
      btnY + btnH / 2,
      0.44,
      0.64,
      0.92,
    );
    drawTouchPointer(ctx, touch.x, touch.y, u, {
      visibleAlpha: touch.alpha,
      pressProgress: touch.press,
      rippleColor: palette.emerald,
    });
    return;
  }

  if (sceneId === 'story_v109_widget') {
    const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
      activeTab: 'Usage',
      pageTitle: 'Ride & Delivery',
      pageSub: '1-Tap Ethiopian Short Calls',
      subTabs: ['Packages', 'Carrier'],
      activeSubTabFloat: 1,
      bellCount: 0,
    });

    const cardY = bodyY + u * 0.03;
    const cardH = u * 0.38;
    roundRectPath(ctx, bodyX, cardY, bodyW, cardH, Math.round(u * 0.04));
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.accent;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = palette.accent;
    drawFittedLine(ctx, 'RIDE · YANGO · FOOD DELIVERY', bodyX + u * 0.04, cardY + u * 0.035, bodyW - u * 0.08, 700, u * 0.022, MONO);
    ctx.fillStyle = palette.textPrimary;
    drawFittedLine(ctx, 'Ride 8294 · Yango 8610', bodyX + u * 0.04, cardY + u * 0.075, bodyW - u * 0.08, 800, u * 0.044, SANS);

    ctx.fillStyle = palette.textSecondary;
    drawFittedLine(ctx, 'Plus Addis Food Delivery & Couriers', bodyX + u * 0.04, cardY + u * 0.13, bodyW - u * 0.08, 600, u * 0.026, SANS);

    const btnY = cardY + cardH + u * 0.04;
    const btnH = u * 0.1;
    roundRectPath(ctx, bodyX, btnY, bodyW, btnH, Math.round(u * 0.028));
    ctx.fillStyle = palette.accent;
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#FFFFFF';
    drawFittedLine(ctx, 'Tap to Dial 8294 Instantly ✓', bodyX + bodyW / 2, btnY + btnH / 2, bodyW - u * 0.08, 800, u * 0.032, SANS);

    drawBottomNavAndGesture('Usage');
    return;
  }

  if (sceneId === 'story_v109_bilingual') {
    const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
      activeTab: 'Usage',
      pageTitle: 'Voice Packages · ፓኬጆች',
      pageSub: 'SIM 1 ETC & SIM 2 Safaricom',
      subTabs: ['Packages', 'Carrier'],
      activeSubTabFloat: 0,
      bellCount: 0,
    });

    const boxY = bodyY + u * 0.04;
    const boxH = u * 0.34;
    roundRectPath(ctx, bodyX, boxY, bodyW, boxH, Math.round(u * 0.036));
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.emerald;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = palette.emerald;
    drawFittedLine(ctx, 'SIM 1 & SIM 2 · COLLAPSIBLE BUDGETS', bodyX + u * 0.04, boxY + u * 0.035, bodyW - u * 0.08, 700, u * 0.021, MONO);
    ctx.fillStyle = palette.textPrimary;
    drawFittedLine(ctx, 'ETC 100 Min · 42m left', bodyX + u * 0.04, boxY + u * 0.075, bodyW - u * 0.08, 800, u * 0.038, SANS);
    ctx.fillStyle = palette.textSecondary;
    drawWrappedBlock(ctx, 'Filtered Dual-SIM stats, per-contact search, and instant English / አማርኛ parity.', bodyX + u * 0.04, boxY + u * 0.13, bodyW - u * 0.08, Math.round(u * 0.044), 3);

    drawBottomNavAndGesture('Usage');
    return;
  }

  if (sceneId === 'story_v109_bundles') {
    const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
      activeTab: 'Calendar',
      pageTitle: 'Wishes & Alerts Hub',
      pageSub: 'Instant Bell · Horizontal Holidays',
      subTabs: ['Follow-ups', 'Wishes', 'Reconnect'],
      activeSubTabFloat: 1,
      bellCount: 2,
    });

    const boxY = bodyY + u * 0.03;
    const boxH = u * 0.36;
    roundRectPath(ctx, bodyX, boxY, bodyW, boxH, Math.round(u * 0.036));
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.accent;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = palette.accent;
    drawFittedLine(ctx, 'PRE-FILLED SOCIAL WISHES', bodyX + u * 0.04, boxY + u * 0.035, bodyW - u * 0.08, 700, u * 0.022, MONO);
    ctx.fillStyle = palette.textPrimary;
    drawFittedLine(ctx, 'SMS · WhatsApp · TG · IG', bodyX + u * 0.04, boxY + u * 0.075, bodyW - u * 0.08, 800, u * 0.04, SANS);
    ctx.fillStyle = palette.textSecondary;
    drawFittedLine(ctx, 'Plus Ethiopian Talent Hub & Career Chat', bodyX + u * 0.04, boxY + u * 0.13, bodyW - u * 0.08, 600, u * 0.026, SANS);

    drawBottomNavAndGesture('Calendar');
    return;
  }

  if (sceneId === 'story_curiosity_daily') {
    const { bodyX, bodyY, bodyW, bodyH } = drawPhoneAppChrome({
      activeTab: 'Analytics',
      pageTitle: 'Daily Calls & Talk Time',
      pageSub: 'Today: 14 calls · 1h 12m · Dual-SIM Usage',
      subTabs: ['Today (14)', 'Talk Time', 'Usage'],
      activeSubTabFloat: p > 0.45 ? 1 : 0,
      bellCount: 2,
    });

    const boxY = bodyY + u * 0.02;
    const cardH = Math.min(u * 0.25, bodyH * 0.44);
    roundRectPath(ctx, bodyX, boxY, bodyW, cardH, Math.round(u * 0.036));
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.accent;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = palette.accent;
    drawFittedLine(ctx, 'EXACT TIME TALKED · MILESTONE 1H+', bodyX + u * 0.036, boxY + u * 0.028, bodyW - u * 0.072, 700, u * 0.021, MONO);
    ctx.fillStyle = palette.textPrimary;
    drawFittedLine(ctx, 'Dawit Bekele · 42m 10s', bodyX + u * 0.036, boxY + u * 0.072, bodyW - u * 0.072, 800, u * 0.042, SANS);
    ctx.fillStyle = palette.textSecondary;
    drawFittedLine(ctx, 'Selamawit Tadesse · 31m 40s · 14d Streak', bodyX + u * 0.036, boxY + u * 0.132, bodyW - u * 0.072, 600, u * 0.026, SANS);

    const useY = boxY + cardH + u * 0.024;
    const useH = Math.min(u * 0.22, bodyH - cardH - u * 0.05);
    roundRectPath(ctx, bodyX, useY, bodyW, useH, Math.round(u * 0.034));
    ctx.fillStyle = palette.navy;
    ctx.fill();
    ctx.fillStyle = '#38BDF8';
    drawFittedLine(ctx, 'CALL USAGE · ETC & SAFARICOM', bodyX + u * 0.036, useY + u * 0.026, bodyW - u * 0.072, 700, u * 0.021, MONO);
    ctx.fillStyle = '#FFFFFF';
    drawFittedLine(ctx, 'SIM 1: 142 min left · SIM 2: 84 min left', bodyX + u * 0.036, useY + u * 0.072, bodyW - u * 0.072, 800, u * 0.031, SANS);
    ctx.fillStyle = '#FF9B42';
    drawFittedLine(ctx, 'Total Today: 24.80 ETB tracked privately', bodyX + u * 0.036, useY + u * 0.124, bodyW - u * 0.072, 600, u * 0.024, MONO);

    drawBottomNavAndGesture('Analytics');
    return;
  }

  if (sceneId === 'story_curiosity_recap') {
    const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
      activeTab: 'Calls',
      pageTitle: 'Recap, Ride & Delivery',
      pageSub: '8 AM Summary + Instant Short Calls',
      subTabs: ['Summary', 'Ride / Food'],
      activeSubTabFloat: p > 0.5 ? 1 : 0,
      bellCount: 1,
    });

    // Option A Compact Dark Banner for Yesterday Summary
    const bY = bodyY + u * 0.02;
    const bH = u * 0.145;
    roundRectPath(ctx, bodyX, bY, bodyW, bH, Math.round(u * 0.028));
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    roundRectPath(ctx, bodyX, bY + 6, 4, bH - 12, 2);
    ctx.fillStyle = '#38BDF8';
    ctx.fill();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#38BDF8';
    drawFittedLine(ctx, '8:00 AM · YESTERDAY CALL SUMMARY', bodyX + u * 0.032, bY + u * 0.024, bodyW - u * 0.064, 800, u * 0.02, MONO);
    ctx.fillStyle = '#FFFFFF';
    drawFittedLine(ctx, '25 calls · 11m · ~2.00 ETB · 5 missed', bodyX + u * 0.032, bY + u * 0.066, bodyW - u * 0.064, 800, u * 0.031, SANS);

    // Ride & Delivery card grid
    const rY = bY + bH + u * 0.032;
    const rH = u * 0.25;
    roundRectPath(ctx, bodyX, rY, bodyW, rH, Math.round(u * 0.034));
    ctx.fillStyle = palette.cardBg;
    ctx.fill();
    ctx.strokeStyle = palette.accent;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.fillStyle = palette.accent;
    drawFittedLine(ctx, 'RIDE · YANGO · ADDIS DELIVERY', bodyX + u * 0.036, rY + u * 0.028, bodyW - u * 0.072, 700, u * 0.021, MONO);
    ctx.fillStyle = palette.textPrimary;
    drawFittedLine(ctx, 'Ride 8294 · Yango 8610', bodyX + u * 0.036, rY + u * 0.072, bodyW - u * 0.072, 800, u * 0.04, SANS);
    ctx.fillStyle = palette.textSecondary;
    drawFittedLine(ctx, 'BeU / Zmall Delivery · Instant 1-tap dialer', bodyX + u * 0.036, rY + u * 0.132, bodyW - u * 0.072, 600, u * 0.025, SANS);

    drawBottomNavAndGesture('Calls');
    return;
  }

  if (sceneId === 'story_curiosity_alerts') {
    const { bodyX, bodyY, bodyW } = drawPhoneAppChrome({
      activeTab: 'Calendar',
      pageTitle: 'Smart Alerts & Wishes',
      pageSub: 'Quiet contacts, schedules & missed check-ins',
      subTabs: ['Check-In', 'Wishes', 'Quiet'],
      activeSubTabFloat: 1,
      bellCount: 3,
    });

    const rows = [
      { accent: '#F59E0B', tag: 'UNANSWERED 10M CHECK-IN', text: 'Dawit Bekele — Call / +15m Schedule', cta: '+15m' },
      { accent: palette.blue, tag: 'QUIET CONTACT · 28 DAYS', text: 'Selamawit Tadesse — Reconnect', cta: 'Call' },
      { accent: palette.emerald, tag: '7 AM HOLIDAY · PRE-FILLED WISH', text: 'Hanna Girma — SMS / WA / TG / IG', cta: 'Wish' },
    ];
    const gap = u * 0.022;
    const rowH = u * 0.148;
    rows.forEach((row, idx) => {
      const ry = bodyY + u * 0.014 + idx * (rowH + gap);
      const rev = easeOutCubic(clamp01((p - idx * 0.12) / 0.3));
      ctx.save();
      ctx.globalAlpha *= rev;
      roundRectPath(ctx, bodyX, ry, bodyW, rowH, Math.round(u * 0.026));
      ctx.fillStyle = '#0F172A';
      ctx.fill();
      roundRectPath(ctx, bodyX, ry + 5, 4, rowH - 10, 2);
      ctx.fillStyle = row.accent;
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = row.accent;
      drawFittedLine(ctx, row.tag, bodyX + u * 0.03, ry + u * 0.022, bodyW - u * 0.2, 800, u * 0.02, MONO);
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(ctx, row.text, bodyX + u * 0.03, ry + u * 0.068, bodyW - u * 0.2, 700, u * 0.028, SANS);

      const chipW = u * 0.12;
      const chipH = rowH * 0.5;
      roundRectPath(ctx, bodyX + bodyW - u * 0.022 - chipW, ry + (rowH - chipH) / 2, chipW, chipH, chipH / 2);
      ctx.fillStyle = row.accent;
      ctx.fill();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#FFFFFF';
      drawFittedLine(ctx, row.cta, bodyX + bodyW - u * 0.022 - chipW / 2, ry + rowH / 2, chipW - 8, 800, u * 0.022, SANS);
      ctx.restore();
    });

    drawBottomNavAndGesture('Calendar');
    return;
  }

  if (sceneId === 'story_curiosity_cta') {
    drawStoryOutcomeCtaScreen(h, {
      eyebrow: `ALL-IN-ONE ETHIOPIAN CALL COMPANION`,
      headline: 'Every Answer in 1 App',
      highlightValue: 'Talk Time · Ride 8294 · Yesterday Recap',
      highlightSub: 'Quiet contacts · 7 AM wishes · Scheduling · Missed alerts',
      detailLine: '100% private on-device — demo names are sample Ethiopian contacts.',
      accentColor: palette.accent,
    });
    return;
  }

  // story_holiday_cta or story_v109_cta
  if (sceneId === 'story_v109_cta') {
    drawStoryOutcomeCtaScreen(h, {
      eyebrow: `V${APP_VERSION} BUILD ${APP_VERSION_CODE} RELEASED`,
      headline: 'Ride, Packages & Social Wishes',
      highlightValue: 'Ride 8294 · Usage Packages · Pre-Filled Wishes',
      highlightSub: 'Horizontal Ethiopian holidays · Talent Hub & Career Chat',
      detailLine: 'Experience the upgraded Ethiopian Dual-SIM call companion on Android.',
      accentColor: palette.accent,
    });
    return;
  }

  // story_holiday_cta
  drawStoryOutcomeCtaScreen(h, {
    eyebrow: '13-MONTH ETHIOPIAN CALENDAR',
    headline: 'Calendar & Wishes in 1 App',
    highlightValue: 'Enkutatash · Meskel · Genna · Timket',
    highlightSub: 'Dual EC/GC dates · Instant Amharic greetings',
    detailLine: 'Check every Ethiopian holiday and greet your loved ones without switching apps.',
    accentColor: palette.accent,
  });
}
