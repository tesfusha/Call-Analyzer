import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Share } from '@capacitor/share';
import { ArrayBufferTarget, Muxer } from 'mp4-muxer';
import {
  ArrowRight,
  BookOpen,
  Camera,
  Check,
  ChevronDown,
  Copy,
  Download,
  Film,
  Image as ImageIcon,
  Loader2,
  Maximize2,
  Minimize2,
  Music,
  Palette,
  Pause,
  Play,
  QrCode,
  RotateCcw,
  Share2,
  Shield,
  Sparkles,
  Trash2,
  Upload,
  Video,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { CustomSelect } from '@/src/components/CustomSelect';
import { PromoAudioPanel } from '@/src/components/PromoAudioPanel';
import { APP_NAME, APP_TELEGRAM_URL, APP_VERSION, APP_VERSION_CODE } from '@/src/lib/appInfo';
import { isNativeCapacitor } from '@/src/lib/capacitor';
import { saveAndShareBytes } from '@/src/lib/export';
import { triggerHaptic } from '@/src/lib/haptics';
import {
  AMHARIC_SCENE_LINES,
  ENGLISH_INTERACTIVE_DUO_LINES,
  ENGLISH_SCENE_LINES,
  PROMO_CONTINUOUS_VOICE_LEAD_IN_SEC,
  PROMO_CONTINUOUS_VOICE_TAIL_PAD_SEC,
  PROMO_SCENE_VOICE_LEAD_IN_SEC,
  computeSyncedSceneDuration,
  encodeAudioBufferToMuxer,
  findSupportedWebCodecsAudio,
  mixPromoAudioToBuffer,
  type PromoMusicPresetId,
  type ScheduledNarrationClip,
} from '@/src/lib/promoAudio';
import {
  buildPromoQrMatrix,
  buildPromoSfxTimeline,
  buildSocialPostCaption,
  formatPromoQrDisplayLabel,
  sanitizePromoQrUrl,
  type PromoCaptionMode,
  type SocialCaptionLang,
} from '@/src/lib/promoKit';
import {
  getActiveSceneProgress,
  renderPromoFrame,
  type PromoActiveScene,
  type PromoFeatureId,
  type PromoPalette,
  type PromoPaletteKey,
  type PromoSceneId,
} from '@/src/lib/promoSceneRenderer';
import {
  buildRecordingShotListText,
  computeSceneRecordingTargetSec,
  formatSceneTimeRange,
  isPromoOutroSceneId,
  resolveSceneScreenPlayback,
  type SceneScreenClipMeta,
} from '@/src/lib/promoScreenClips';
import {
  PROMO_SHOTCRAFT_PACKS,
  getPromoShotCraftPackById,
  type PromoShotCraftPackId,
} from '@/src/lib/promoShotCraftRenderer';
import {
  PROMO_EXPLAINER_PACKS,
  getPromoExplainerPackById,
  type PromoExplainerPackId,
} from '@/src/lib/promoExplainerRenderer';
import {
  PROMO_HIGGSFIELD_PACKS,
  buildHiggsfieldCliPack,
  getPromoHiggsfieldPackById,
  type PromoHiggsfieldPackId,
} from '@/src/lib/promoHiggsfieldRenderer';
import {
  PROMO_STORIES,
  getPromoStoryById,
  type PromoStoryId,
} from '@/src/lib/promoStories';
import {
  analyzeReferenceVideoWithGemini,
  extractReferenceKeyframes,
  type ExtractedReferenceVideo,
  type ReferenceStoryboardResult,
} from '@/src/lib/promoVideoAnalyzer';


import { useNotice } from '@/src/store/callsSlices';
type AspectKey = '19.5:9' | '9:16' | '1:1' | '16:9';
type ExportQualityKey = '720p' | '1080p';
type PromoContentType = 'story' | 'features' | 'shotcraft' | 'explainer' | 'higgsfield';
type StudioTabKey = 'story' | 'visuals' | 'audio' | 'export';

type FeatureSceneTemplate = {
  id: PromoSceneId;
  shortTitle: string;
  durationSec: number;
};

type ActiveScene = PromoActiveScene;

const FEATURE_CATALOG: Array<{ id: PromoFeatureId; shortTitle: string; durationSec: number }> = [
  { id: 'hook', shortTitle: 'Brand Hook', durationSec: 3.5 },
  { id: 'tariffs', shortTitle: 'Dual-SIM & Birr', durationSec: 3.6 },
  { id: 'topCallers', shortTitle: 'Top Callers', durationSec: 3.8 },
  { id: 'trends', shortTitle: 'Talk-Time Trends', durationSec: 3.8 },
  { id: 'ussd', shortTitle: 'Carrier USSD', durationSec: 3.6 },
  { id: 'hotlines', shortTitle: 'Emergency 991/907', durationSec: 3.8 },
  { id: 'streaks', shortTitle: 'Streaks & Badges', durationSec: 3.8 },
  { id: 'calendar', shortTitle: 'Ethiopian Calendar', durationSec: 3.8 },
  { id: 'birthdayWish', shortTitle: 'Birthday & Wishes', durationSec: 4.0 },
  { id: 'missedReminders', shortTitle: 'Callback & Quiet', durationSec: 4.0 },
  { id: 'reports', shortTitle: 'PDF, CSV & Backup', durationSec: 3.6 },
  { id: 'profileSetup', shortTitle: 'Profile & Auto Lock', durationSec: 3.8 },
  { id: 'savedContacts', shortTitle: 'Saved Contacts UI', durationSec: 3.8 },
  { id: 'privacy', shortTitle: 'Privacy, PIN & CTA', durationSec: 3.8 },
];

const ALL_FEATURE_IDS: PromoFeatureId[] = FEATURE_CATALOG.map((f) => f.id);
const DEFAULT_FEATURE_HEADLINE = 'Know every call. Track every Birr.';

const PROMO_PRESETS: Array<{
  id: string;
  label: string;
  features: PromoFeatureId[];
}> = [
  { id: 'all', label: `All (${FEATURE_CATALOG.length})`, features: ALL_FEATURE_IDS },
  {
    id: 'topPicks',
    label: 'Top Picks (26s)',
    features: ['hook', 'topCallers', 'tariffs', 'ussd', 'missedReminders', 'birthdayWish', 'privacy'],
  },
  {
    id: 'v109',
    label: `v${APP_VERSION} B${APP_VERSION_CODE} New (19s)`,
    features: ['hook', 'tariffs', 'ussd', 'birthdayWish', 'privacy'],
  },
  {
    id: 'quick',
    label: 'Quick Reel (15s)',
    features: ['hook', 'tariffs', 'calendar', 'privacy'],
  },
  {
    id: 'highlights',
    label: 'Highlights (26s)',
    features: ['hook', 'tariffs', 'topCallers', 'calendar', 'birthdayWish', 'missedReminders', 'privacy'],
  },
  {
    id: 'analytics',
    label: 'Calls & Birr',
    features: ['hook', 'tariffs', 'topCallers', 'trends', 'ussd', 'privacy'],
  },
  {
    id: 'relationships',
    label: 'Calendar & Wishes',
    features: ['hook', 'calendar', 'birthdayWish', 'missedReminders', 'streaks', 'privacy'],
  },
  {
    id: 'safety',
    label: 'Safety & Export',
    features: ['hook', 'hotlines', 'missedReminders', 'reports', 'privacy'],
  },
];

const ASPECT_CONFIG: Record<
  AspectKey,
  { label: string; shortLabel: string; platformHint: string; width: number; height: number }
> = {
  '19.5:9': {
    label: '19.5:9 Phone',
    shortLabel: 'Phone',
    platformHint: 'Real Android Phone (1080×2340)',
    width: 1080,
    height: 2340,
  },
  '9:16': {
    label: '9:16 Vertical',
    shortLabel: '9:16',
    platformHint: 'TikTok, Reels, Shorts, Telegram Story',
    width: 1080,
    height: 1920,
  },
  '1:1': {
    label: '1:1 Square',
    shortLabel: '1:1',
    platformHint: 'Telegram Post, Instagram Feed, Facebook',
    width: 1080,
    height: 1080,
  },
  '16:9': {
    label: '16:9 Wide',
    shortLabel: '16:9',
    platformHint: 'YouTube, LinkedIn, X',
    width: 1920,
    height: 1080,
  },
};

const PALETTES: Record<PromoPaletteKey, PromoPalette> = {
  navy: {
    label: 'Brand Navy',
    bgTop: '#08246B',
    bgBottom: '#06153D',
    shellBg: '#F5F7FA',
    shellBorder: 'rgba(255, 255, 255, 0.22)',
    cardBg: '#FFFFFF',
    cardBorder: '#DDE4EA',
    elevatedBg: '#F1F5F9',
    tabTrackBg: '#EEF2F6',
    textPrimary: '#08246B',
    textSecondary: '#4B5563',
    textMuted: '#8A93A0',
    accent: '#FF6A00',
    navy: '#08246B',
    blue: '#4FA3F7',
    emerald: '#10B981',
    danger: '#EF4444',
    isLightShell: true,
  },
  obsidian: {
    label: 'Obsidian Dark',
    bgTop: '#111214',
    bgBottom: '#16181D',
    shellBg: '#111214',
    shellBorder: '#2A2F3A',
    cardBg: '#1B1D22',
    cardBorder: '#242830',
    elevatedBg: '#23262D',
    tabTrackBg: '#16181D',
    textPrimary: '#FFFFFF',
    textSecondary: '#A1A9B8',
    textMuted: '#6B7280',
    accent: '#FF6A00',
    navy: '#08246B',
    blue: '#4FA3F7',
    emerald: '#10B981',
    danger: '#F87171',
    isLightShell: false,
  },
  bright: {
    label: 'Clean Bright',
    bgTop: '#F5F7FA',
    bgBottom: '#E7EDF4',
    shellBg: '#F5F7FA',
    shellBorder: '#DDE4EA',
    cardBg: '#FFFFFF',
    cardBorder: '#DDE4EA',
    elevatedBg: '#F1F5F9',
    tabTrackBg: '#EEF2F6',
    textPrimary: '#08246B',
    textSecondary: '#4B5563',
    textMuted: '#8A93A0',
    accent: '#FF6A00',
    navy: '#08246B',
    blue: '#2563EB',
    emerald: '#059669',
    danger: '#DC2626',
    isLightShell: true,
  },
};


function getSupportedRecorderMimeCandidates(): Array<{ mimeType: string; ext: 'mp4' | 'webm' }> {
  if (typeof MediaRecorder === 'undefined') {
    return [{ mimeType: '', ext: 'webm' }];
  }
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const isSafari = /Safari/i.test(ua) && !/Chrome|Chromium|CriOS|Edg|OPR|Android/i.test(ua);
  const candidates: Array<{ mime: string; ext: 'mp4' | 'webm' }> = isSafari
    ? [
        { mime: 'video/mp4;codecs=avc1', ext: 'mp4' },
        { mime: 'video/mp4', ext: 'mp4' },
        { mime: 'video/webm;codecs=vp8', ext: 'webm' },
        { mime: 'video/webm', ext: 'webm' },
      ]
    : [
        { mime: 'video/webm;codecs=vp8', ext: 'webm' },
        { mime: 'video/webm', ext: 'webm' },
        { mime: 'video/webm;codecs=vp9', ext: 'webm' },
        { mime: 'video/mp4;codecs=avc1', ext: 'mp4' },
        { mime: 'video/mp4', ext: 'mp4' },
      ];
  const supported = candidates
    .filter(
      (c) => typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported(c.mime),
    )
    .map((c) => ({ mimeType: c.mime, ext: c.ext }));

  return supported.length > 0 ? [...supported, { mimeType: '', ext: 'webm' }] : [{ mimeType: '', ext: 'webm' }];
}

async function findSupportedAvcConfig(
  width: number,
  height: number,
  framerate: number,
  bitrate: number,
): Promise<VideoEncoderConfig | null> {
  if (typeof VideoEncoder === 'undefined' || typeof VideoFrame === 'undefined') {
    return null;
  }
  // Ensure even dimensions required by H.264 encoders
  const safeW = width % 2 === 0 ? width : width - 1;
  const safeH = height % 2 === 0 ? height : height - 1;
  const codecs = [
    'avc1.640032',
    'avc1.4d0032',
    'avc1.420028',
    'avc1.4d002a',
    'avc1.64002a',
    'avc1.42E01F',
    'avc1.42001f',
    'avc1.4D401F',
  ];
  const hardwareModes: Array<'no-preference' | 'prefer-software'> = [
    'no-preference',
    'prefer-software',
  ];

  for (const hardwareAcceleration of hardwareModes) {
    for (const codec of codecs) {
      const config: VideoEncoderConfig = {
        codec,
        width: safeW,
        height: safeH,
        bitrate,
        framerate,
        hardwareAcceleration,
        avc: { format: 'avc' },
      };
      try {
        const res = await VideoEncoder.isConfigSupported(config);
        if (res.supported) {
          return res.config ?? config;
        }
      } catch {
        // try next config
      }
    }
  }
  return null;
}

function triggerDirectWebDownload(url: string, filename: string): void {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function canvasToPngBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const fallbackToDataUrl = () => {
      try {
        const dataUrl = canvas.toDataURL('image/png');
        const base64 = dataUrl.split(',')[1] ?? '';
        if (!base64) {
          reject(new Error('Could not encode PNG cover.'));
          return;
        }
        const binary = atob(base64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i += 1) {
          bytes[i] = binary.charCodeAt(i);
        }
        resolve(new Blob([bytes], { type: 'image/png' }));
      } catch (err) {
        reject(err instanceof Error ? err : new Error('Could not encode PNG cover.'));
      }
    };

    if (typeof canvas.toBlob === 'function') {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else fallbackToDataUrl();
      }, 'image/png');
    } else {
      fallbackToDataUrl();
    }
  });
}

function formatBytesLabel(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

type ReadyExportAsset = {
  kind: 'video' | 'image';
  url: string;
  blob: Blob;
  filename: string;
  mimeType: string;
  sizeLabel: string;
};

export function PromoVideoStudio() {
  const { showNotice } = useNotice();

  const [studioTab, setStudioTab] = useState<StudioTabKey>('story');
  const [contentType, setContentType] = useState<PromoContentType>('story');
  const [selectedStoryId, setSelectedStoryId] = useState<PromoStoryId>('interview');
  const [selectedShotCraftPackId, setSelectedShotCraftPackId] =
    useState<PromoShotCraftPackId>('launchHero');
  const [selectedExplainerPackId, setSelectedExplainerPackId] =
    useState<PromoExplainerPackId>('highEnergy');
  const [selectedHiggsfieldPackId, setSelectedHiggsfieldPackId] =
    useState<PromoHiggsfieldPackId>('editorialCollage');
  const [openStageDrawer, setOpenStageDrawer] = useState<'scenes' | 'screens' | null>(null);
  const [openStudioDrawer, setOpenStudioDrawer] = useState<
    'higgsfield_cli' | 'checklist' | 'copy' | 'reference' | 'covers' | 'social_caption' | null
  >(null);
  const [copiedHiggsfieldKey, setCopiedHiggsfieldKey] = useState<
    'thumbnail' | 'photoshoot' | 'script' | null
  >(null);
  const [aspect, setAspect] = useState<AspectKey>('9:16');
  const [exportQuality, setExportQuality] = useState<ExportQualityKey>(() =>
    isNativeCapacitor() || (typeof window !== 'undefined' && window.innerWidth < 768) ? '720p' : '1080p',
  );
  const [paletteKey, setPaletteKey] = useState<PromoPaletteKey>('navy');
  const [selectedFeatures, setSelectedFeatures] = useState<PromoFeatureId[]>(ALL_FEATURE_IDS);
  const [headline, setHeadline] = useState(() => getPromoStoryById('interview').defaultHeadline);
  const [ctaText, setCtaText] = useState(`Download v${APP_VERSION} for Android`);
  const [socialHandle, setSocialHandle] = useState('@callanalyzer_eth');
  const [playing, setPlaying] = useState<boolean>(false);
  const [currentTimeSec, setCurrentTimeSec] = useState<number>(0);
  const [exporting, setExporting] = useState<boolean>(false);
  const [exportProgress, setExportProgress] = useState<number>(0);
  const [exportStageLabel, setExportStageLabel] = useState<'Mixing Audio' | 'Encoding MP4' | 'Recording'>('Encoding MP4');
  const [exportError, setExportError] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [readyExport, setReadyExport] = useState<ReadyExportAsset | null>(null);

  // Audio studio state (background music + Addis AI / mic / uploaded narration)
  const [musicPreset, setMusicPreset] = useState<PromoMusicPresetId>('none');
  const [customMusicBuffer, setCustomMusicBuffer] = useState<AudioBuffer | null>(null);
  const [customMusicName, setCustomMusicName] = useState<string | null>(null);
  const [musicVolume, setMusicVolume] = useState<number>(0.38);
  const [autoDuck, setAutoDuck] = useState<boolean>(true);
  const [narrationBuffer, setNarrationBuffer] = useState<AudioBuffer | null>(null);
  const [narrationLabel, setNarrationLabel] = useState<string | null>(null);
  const [sceneNarrationClips, setSceneNarrationClips] = useState<Record<string, AudioBuffer> | null>(null);
  const [syncVideoToVoice, setSyncVideoToVoice] = useState<boolean>(true);
  const [narrationVolume, setNarrationVolume] = useState<number>(1);
  const [previewMuted, setPreviewMuted] = useState<boolean>(false);
  const [mixedPreviewBuffer, setMixedPreviewBuffer] = useState<AudioBuffer | null>(null);

  // Promo polish upgrades: synced burned-in captions (off by default), subtle UI SFX, scannable end-card QR & social post kit
  const [captionMode, setCaptionMode] = useState<PromoCaptionMode>('off');
  const [uiSfxEnabled, setUiSfxEnabled] = useState<boolean>(true);
  const [showEndCardQr, setShowEndCardQr] = useState<boolean>(true);
  const [ctaUrl, setCtaUrl] = useState<string>(APP_TELEGRAM_URL);
  const [socialCaptionLang, setSocialCaptionLang] = useState<SocialCaptionLang>('both');
  const [copiedSocialCaption, setCopiedSocialCaption] = useState<boolean>(false);
  const [liveCaptionScripts, setLiveCaptionScripts] = useState<{
    en: Record<string, string>;
    am: Record<string, string>;
  }>({ en: {}, am: {} });

  // Reference Video -> Auto Storyboard analyzer (MAD keyframe extraction + Gemini multimodal)
  const [refFile, setRefFile] = useState<File | null>(null);
  const [refLang, setRefLang] = useState<'en' | 'am' | 'both'>('both');
  const [refGoal, setRefGoal] = useState<string>('');
  const [refAnalyzing, setRefAnalyzing] = useState<boolean>(false);
  const [refProgressPct, setRefProgressPct] = useState<number>(0);
  const [refStatusText, setRefStatusText] = useState<string>('');
  const [refError, setRefError] = useState<string | null>(null);
  const [refExtracted, setRefExtracted] = useState<ExtractedReferenceVideo | null>(null);
  const [refResult, setRefResult] = useState<ReferenceStoryboardResult | null>(null);
  const [analyzedAudioScripts, setAnalyzedAudioScripts] = useState<{
    version: number;
    en: Record<string, string>;
    am: Record<string, string>;
  } | null>(null);

  // Optional real Android app screenshots or screen recordings (continuous walkthrough + per-scene clips)
  const [realScreenName, setRealScreenName] = useState<string | null>(null);
  const [realScreenKind, setRealScreenKind] = useState<'image' | 'video' | null>(null);
  const [realScreenDurationSec, setRealScreenDurationSec] = useState<number | null>(null);
  const [realScreenTrimStartSec, setRealScreenTrimStartSec] = useState<number>(0);
  const [realScreenEnabled, setRealScreenEnabled] = useState<boolean>(true);
  const [realScreenMaskPrivacy, setRealScreenMaskPrivacy] = useState<boolean>(true);
  const [realScreenVersion, setRealScreenVersion] = useState<number>(0);
  const [sceneScreenClips, setSceneScreenClips] = useState<Record<string, SceneScreenClipMeta>>({});
  const [disabledGlobalSceneIds, setDisabledGlobalSceneIds] = useState<Record<string, boolean>>({});
  const [shotListLang, setShotListLang] = useState<'en' | 'am'>('en');
  const [copiedShotList, setCopiedShotList] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const readyCardRef = useRef<HTMLDivElement | null>(null);
  const logoImgRef = useRef<HTMLImageElement | null>(null);
  const realScreenObjectUrlRef = useRef<string | null>(null);
  const realScreenImageRef = useRef<HTMLImageElement | null>(null);
  const realScreenVideoRef = useRef<HTMLVideoElement | null>(null);
  const realScreenInputRef = useRef<HTMLInputElement | null>(null);
  const sceneScreenAssetsRef = useRef<
    Record<
      string,
      {
        url: string;
        kind: 'image' | 'video';
        image: HTMLImageElement | null;
        video: HTMLVideoElement | null;
      }
    >
  >({});
  const sceneScreenInputRef = useRef<HTMLInputElement | null>(null);
  const pendingSceneUploadIdRef = useRef<string | null>(null);
  const [logoLoaded, setLogoLoaded] = useState<boolean>(false);
  const timeRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const lastFrameTsRef = useRef<number | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const stopTimeoutRef = useRef<number | null>(null);
  const activeEncoderRef = useRef<VideoEncoder | null>(null);
  const exportCancelledRef = useRef<boolean>(false);
  const readyExportUrlRef = useRef<string | null>(null);
  const mountedRef = useRef<boolean>(true);
  const previewAudioCtxRef = useRef<AudioContext | null>(null);
  const previewAudioSrcRef = useRef<AudioBufferSourceNode | null>(null);
  const audioClockAnchorRef = useRef<{ ctxStartTime: number; trackOffsetSec: number } | null>(null);
  const pendingRestartOnMixRef = useRef<boolean>(false);
  const exportAudioCtxRef = useRef<AudioContext | null>(null);
  const exportAudioSrcRef = useRef<AudioBufferSourceNode | null>(null);

  const activeStory = useMemo(() => getPromoStoryById(selectedStoryId), [selectedStoryId]);
  const activeShotCraftPack = useMemo(
    () => getPromoShotCraftPackById(selectedShotCraftPackId),
    [selectedShotCraftPackId],
  );
  const activeExplainerPack = useMemo(
    () => getPromoExplainerPackById(selectedExplainerPackId),
    [selectedExplainerPackId],
  );
  const activeHiggsfieldPack = useMemo(
    () => getPromoHiggsfieldPackById(selectedHiggsfieldPackId),
    [selectedHiggsfieldPackId],
  );
  const higgsfieldCliPack = useMemo(
    () =>
      buildHiggsfieldCliPack({
        packId: selectedHiggsfieldPackId,
        aspectRatio: aspect === '19.5:9' ? '9:16' : aspect,
        headline,
        ctaText,
        socialHandle,
      }),
    [aspect, ctaText, headline, selectedHiggsfieldPackId, socialHandle],
  );

  const exportFileStem = useMemo(() => {
    const aspectSlug = aspect.replace(':', 'x').replace('.', '-');
    if (contentType === 'story') {
      return `call-analyzer-story-${activeStory.id}-${aspectSlug}`;
    }
    if (contentType === 'shotcraft') {
      return `call-analyzer-shotcraft-${activeShotCraftPack.id}-${aspectSlug}`;
    }
    if (contentType === 'explainer') {
      return `call-analyzer-explainer-${activeExplainerPack.id}-${aspectSlug}`;
    }
    if (contentType === 'higgsfield') {
      return `call-analyzer-higgsfield-${activeHiggsfieldPack.id}-${aspectSlug}`;
    }
    return `call-analyzer-promo-${aspectSlug}`;
  }, [activeExplainerPack.id, activeHiggsfieldPack.id, activeShotCraftPack.id, activeStory.id, aspect, contentType]);

  const safeQrUrl = useMemo(() => sanitizePromoQrUrl(ctaUrl), [ctaUrl]);
  const qrMatrix = useMemo(
    () => (showEndCardQr && safeQrUrl ? buildPromoQrMatrix(safeQrUrl) : null),
    [safeQrUrl, showEndCardQr],
  );
  const qrDisplayLabel = useMemo(
    () => (safeQrUrl ? formatPromoQrDisplayLabel(safeQrUrl) : ''),
    [safeQrUrl],
  );

  const captionLinesByScene = useMemo<Record<string, string>>(() => {
    if (captionMode === 'off') return {};
    if (captionMode === 'am') {
      return { ...AMHARIC_SCENE_LINES, ...liveCaptionScripts.am };
    }
    return { ...ENGLISH_SCENE_LINES, ...ENGLISH_INTERACTIVE_DUO_LINES, ...liveCaptionScripts.en };
  }, [captionMode, liveCaptionScripts]);

  const socialPostCaption = useMemo(
    () =>
      buildSocialPostCaption({
        contentType,
        storyId: selectedStoryId,
        shotCraftPackId: selectedShotCraftPackId,
        explainerPackId: selectedExplainerPackId,
        higgsfieldPackId: selectedHiggsfieldPackId,
        ctaText,
        downloadUrl: ctaUrl,
        socialHandle,
        lang: socialCaptionLang,
      }),
    [
      contentType,
      ctaText,
      ctaUrl,
      selectedExplainerPackId,
      selectedHiggsfieldPackId,
      selectedShotCraftPackId,
      selectedStoryId,
      socialCaptionLang,
      socialHandle,
    ],
  );

  const hasActiveAudio =
    uiSfxEnabled ||
    (musicPreset === 'custom' ? Boolean(customMusicBuffer) : musicPreset !== 'none') ||
    Boolean(narrationBuffer) ||
    Boolean(sceneNarrationClips && Object.keys(sceneNarrationClips).length > 0);

  const { activeScenes, totalDurationSec, isSceneSyncedVoice } = useMemo(() => {
    let list: FeatureSceneTemplate[];
    if (contentType === 'story') {
      list = activeStory.scenes;
    } else if (contentType === 'shotcraft') {
      list = activeShotCraftPack.scenes.map((s) => ({
        id: s.id,
        shortTitle: s.shortTitle,
        durationSec: s.durationSec,
      }));
    } else if (contentType === 'explainer') {
      list = activeExplainerPack.scenes.map((s) => ({
        id: s.id,
        shortTitle: s.shortTitle,
        durationSec: s.durationSec,
      }));
    } else if (contentType === 'higgsfield') {
      list = activeHiggsfieldPack.scenes.map((s) => ({
        id: s.id,
        shortTitle: s.shortTitle,
        durationSec: s.durationSec,
      }));
    } else {
      const selectedSet = new Set(selectedFeatures);
      const ordered = FEATURE_CATALOG.filter((f) => selectedSet.has(f.id));
      list = ordered.length > 0 ? ordered : [FEATURE_CATALOG[0]];
    }

    const hasMatchedSceneClips = Boolean(
      syncVideoToVoice &&
        sceneNarrationClips &&
        list.some((tpl) => Boolean(sceneNarrationClips[tpl.id])),
    );

    let durations: number[];
    if (hasMatchedSceneClips && sceneNarrationClips) {
      durations = list.map((tpl) => {
        const clip = sceneNarrationClips[tpl.id];
        return clip ? computeSyncedSceneDuration(clip.duration) : tpl.durationSec;
      });
    } else if (syncVideoToVoice && narrationBuffer) {
      const baseTotal = list.reduce((acc, tpl) => acc + tpl.durationSec, 0);
      const targetTotal = Math.max(
        list.length * 1.6,
        Number(
          (
            narrationBuffer.duration +
            PROMO_CONTINUOUS_VOICE_LEAD_IN_SEC +
            PROMO_CONTINUOUS_VOICE_TAIL_PAD_SEC
          ).toFixed(2),
        ),
      );
      let running = 0;
      durations = list.map((tpl, idx) => {
        if (idx === list.length - 1) {
          return Math.max(1.4, Number((targetTotal - running).toFixed(2)));
        }
        const scaled = Math.max(1.4, Number(((tpl.durationSec / baseTotal) * targetTotal).toFixed(2)));
        running += scaled;
        return scaled;
      });
    } else {
      durations = list.map((tpl) => tpl.durationSec);
    }

    let cursor = 0;
    const built: ActiveScene[] = list.map((tpl, idx) => {
      const durationSec = durations[idx];
      const startSec = cursor;
      const endSec = Number((cursor + durationSec).toFixed(3));
      cursor = endSec;
      return {
        ...tpl,
        durationSec,
        indexLabel: String(idx + 1).padStart(2, '0'),
        startSec,
        endSec,
      };
    });
    return { activeScenes: built, totalDurationSec: cursor, isSceneSyncedVoice: hasMatchedSceneClips };
  }, [
    activeExplainerPack.scenes,
    activeHiggsfieldPack.scenes,
    activeShotCraftPack.scenes,
    activeStory.scenes,
    contentType,
    narrationBuffer,
    sceneNarrationClips,
    selectedFeatures,
    syncVideoToVoice,
  ]);

  const activeSceneIds = useMemo(() => activeScenes.map((s) => s.id), [activeScenes]);

  const handleSelectContentType = useCallback(
    (nextType: PromoContentType) => {
      if (nextType === contentType) return;
      triggerHaptic('tap');
      setPlaying(false);
      setContentType(nextType);
      setHeadline(
        nextType === 'story'
          ? activeStory.defaultHeadline
          : nextType === 'shotcraft'
            ? activeShotCraftPack.defaultHeadline
            : nextType === 'explainer'
              ? activeExplainerPack.defaultHeadline
              : nextType === 'higgsfield'
                ? activeHiggsfieldPack.defaultHeadline
                : DEFAULT_FEATURE_HEADLINE,
      );
      setNarrationBuffer(null);
      setNarrationLabel(null);
      setSceneNarrationClips(null);
      timeRef.current = 0;
      setCurrentTimeSec(0);
    },
    [
      activeExplainerPack.defaultHeadline,
      activeHiggsfieldPack.defaultHeadline,
      activeShotCraftPack.defaultHeadline,
      activeStory.defaultHeadline,
      contentType,
    ],
  );

  const handleSelectStory = useCallback((nextStoryId: PromoStoryId) => {
    triggerHaptic('tap');
    setPlaying(false);
    const story = getPromoStoryById(nextStoryId);
    setSelectedStoryId(nextStoryId);
    setHeadline(story.defaultHeadline);
    setNarrationBuffer(null);
    setNarrationLabel(null);
    setSceneNarrationClips(null);
    timeRef.current = 0;
    setCurrentTimeSec(0);
  }, []);

  const handleSelectShotCraftPack = useCallback((nextPackId: PromoShotCraftPackId) => {
    triggerHaptic('tap');
    setPlaying(false);
    const pack = getPromoShotCraftPackById(nextPackId);
    setSelectedShotCraftPackId(nextPackId);
    setHeadline(pack.defaultHeadline);
    setNarrationBuffer(null);
    setNarrationLabel(null);
    setSceneNarrationClips(null);
    timeRef.current = 0;
    setCurrentTimeSec(0);
  }, []);

  const handleSelectExplainerPack = useCallback((nextPackId: PromoExplainerPackId) => {
    triggerHaptic('tap');
    setPlaying(false);
    const pack = getPromoExplainerPackById(nextPackId);
    setSelectedExplainerPackId(nextPackId);
    setHeadline(pack.defaultHeadline);
    setNarrationBuffer(null);
    setNarrationLabel(null);
    setSceneNarrationClips(null);
    timeRef.current = 0;
    setCurrentTimeSec(0);
  }, []);

  const handleSelectHiggsfieldPack = useCallback((nextPackId: PromoHiggsfieldPackId) => {
    triggerHaptic('tap');
    setPlaying(false);
    const pack = getPromoHiggsfieldPackById(nextPackId);
    setSelectedHiggsfieldPackId(nextPackId);
    setHeadline(pack.defaultHeadline);
    setNarrationBuffer(null);
    setNarrationLabel(null);
    setSceneNarrationClips(null);
    timeRef.current = 0;
    setCurrentTimeSec(0);
  }, []);

  const handleCopyHiggsfieldCli = useCallback(
    async (kind: 'thumbnail' | 'photoshoot' | 'script', text: string) => {
      triggerHaptic('tap');
      try {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        setCopiedHiggsfieldKey(kind);
        showNotice(
          kind === 'thumbnail'
            ? 'Copied Higgsfield Thumbnail CLI prompt.'
            : kind === 'photoshoot'
              ? 'Copied Higgsfield Product Photoshoot CLI command.'
              : 'Copied Higgsfield Faceless Video script.json.',
        );
        window.setTimeout(() => {
          setCopiedHiggsfieldKey((prev) => (prev === kind ? null : prev));
        }, 1800);
      } catch {
        showNotice('Could not copy to clipboard.');
      }
    },
    [showNotice],
  );

  const handleAnalyzeReferenceVideo = useCallback(async () => {
    if (!refFile || refAnalyzing) return;
    triggerHaptic('tap');
    setRefAnalyzing(true);
    setRefError(null);
    setRefResult(null);
    setRefProgressPct(5);
    setRefStatusText('Extracting scene keyframes...');

    try {
      const extracted = await extractReferenceKeyframes(refFile, {
        maxFrames: 8,
        candidateSamples: 14,
        onProgress: (pct, status) => {
          if (!mountedRef.current) return;
          setRefProgressPct(pct);
          setRefStatusText(status);
        },
      });
      if (!mountedRef.current) return;
      setRefExtracted(extracted);
      setRefProgressPct(82);
      setRefStatusText('Analyzing hooks, pacing & writing storyboard...');

      const catalogMap = new Map<string, string>();
      for (const f of FEATURE_CATALOG) catalogMap.set(f.id, f.shortTitle);
      for (const sc of activeScenes) {
        if (!catalogMap.has(sc.id)) catalogMap.set(sc.id, sc.shortTitle);
      }

      const storyboard = await analyzeReferenceVideoWithGemini({
        extracted,
        language: refLang,
        goal: refGoal,
        sceneCatalog: Array.from(catalogMap.entries())
          .slice(0, 36)
          .map(([id, shortTitle]) => ({ id, shortTitle })),
      });
      if (!mountedRef.current) return;
      setRefResult(storyboard);
      setRefProgressPct(100);
      setRefStatusText('Storyboard ready.');
      triggerHaptic('success');
    } catch (err) {
      if (!mountedRef.current) return;
      setRefError(err instanceof Error ? err.message : 'Reference video analysis failed.');
    } finally {
      if (mountedRef.current) {
        setRefAnalyzing(false);
      }
    }
  }, [activeScenes, refAnalyzing, refFile, refGoal, refLang]);

  const handleApplyReferenceStoryboard = useCallback(() => {
    if (!refResult) return;
    triggerHaptic('tap');
    setPlaying(false);

    const mode = refResult.recommendedMode;
    setContentType(mode);

    if (mode === 'story' && PROMO_STORIES.some((s) => s.id === refResult.recommendedPackId)) {
      setSelectedStoryId(refResult.recommendedPackId as PromoStoryId);
    } else if (
      mode === 'shotcraft' &&
      PROMO_SHOTCRAFT_PACKS.some((p) => p.id === refResult.recommendedPackId)
    ) {
      setSelectedShotCraftPackId(refResult.recommendedPackId as PromoShotCraftPackId);
    } else if (
      mode === 'explainer' &&
      PROMO_EXPLAINER_PACKS.some((p) => p.id === refResult.recommendedPackId)
    ) {
      setSelectedExplainerPackId(refResult.recommendedPackId as PromoExplainerPackId);
    } else if (
      mode === 'higgsfield' &&
      PROMO_HIGGSFIELD_PACKS.some((p) => p.id === refResult.recommendedPackId)
    ) {
      setSelectedHiggsfieldPackId(refResult.recommendedPackId as PromoHiggsfieldPackId);
    }

    if (refResult.recommendedFeatureIds.length > 0) {
      const validIds = refResult.recommendedFeatureIds.filter((id) =>
        ALL_FEATURE_IDS.includes(id as PromoFeatureId),
      ) as PromoFeatureId[];
      if (validIds.length > 0) {
        setSelectedFeatures(validIds);
      }
    }

    setHeadline(refResult.hookHeadline);
    setCtaText(refResult.ctaText);
    setPaletteKey(refResult.recommendedPalette);
    setAspect(refResult.recommendedAspect);

    setNarrationBuffer(null);
    setNarrationLabel(null);
    setSceneNarrationClips(null);

    if (
      Object.keys(refResult.sceneScriptsEn).length > 0 ||
      Object.keys(refResult.sceneScriptsAm).length > 0
    ) {
      setLiveCaptionScripts((prev) => ({
        en: { ...prev.en, ...refResult.sceneScriptsEn },
        am: { ...prev.am, ...refResult.sceneScriptsAm },
      }));
      setAnalyzedAudioScripts((prev) => ({
        version: (prev?.version ?? 0) + 1,
        en: refResult.sceneScriptsEn,
        am: refResult.sceneScriptsAm,
      }));
    }

    if (captionMode === 'off') {
      setCaptionMode(refLang === 'am' ? 'am' : 'en');
    }

    timeRef.current = 0;
    setCurrentTimeSec(0);
    triggerHaptic('success');
    showNotice('Applied reference storyboard to Studio & Audio scripts!', 'success');
  }, [captionMode, refLang, refResult, showNotice]);

  const scheduledNarrationClips = useMemo<ScheduledNarrationClip[] | null>(() => {
    if (!isSceneSyncedVoice || !sceneNarrationClips) return null;
    const clips: ScheduledNarrationClip[] = [];
    for (const sc of activeScenes) {
      const clip = sceneNarrationClips[sc.id];
      if (clip) {
        clips.push({
          startSec: sc.startSec + PROMO_SCENE_VOICE_LEAD_IN_SEC,
          buffer: clip,
        });
      }
    }
    return clips.length > 0 ? clips : null;
  }, [activeScenes, isSceneSyncedVoice, sceneNarrationClips]);

  useEffect(() => {
    if (timeRef.current >= totalDurationSec) {
      timeRef.current = 0;
      setCurrentTimeSec(0);
    }
  }, [totalDurationSec]);

  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      logoImgRef.current = img;
      setLogoLoaded(true);
    };
    img.src = '/logo.png';
  }, []);

  const baseAspectCfg = ASPECT_CONFIG[aspect];
  const aspectCfg = useMemo(() => {
    const scale = exportQuality === '720p' ? 2 / 3 : 1;
    return {
      ...baseAspectCfg,
      width: Math.round(baseAspectCfg.width * scale),
      height: Math.round(baseAspectCfg.height * scale),
    };
  }, [baseAspectCfg, exportQuality]);
  const palette = PALETTES[paletteKey];

  const toggleFeature = useCallback(
    (id: PromoFeatureId) => {
      triggerHaptic('tap');
      setSelectedFeatures((prev) => {
        if (prev.includes(id)) {
          if (prev.length <= 1) {
            showNotice('Keep at least one feature scene selected.');
            return prev;
          }
          return prev.filter((item) => item !== id);
        }
        return ALL_FEATURE_IDS.filter((f) => f === id || prev.includes(f));
      });
    },
    [showNotice],
  );

  const applyPreset = useCallback((features: PromoFeatureId[]) => {
    triggerHaptic('tap');
    setSelectedFeatures(features);
    timeRef.current = 0;
    setCurrentTimeSec(0);
  }, []);

  const globalScreenClipMeta = useMemo(
    () =>
      realScreenName && realScreenKind
        ? {
            kind: realScreenKind,
            name: realScreenName,
            durationSec: realScreenDurationSec,
            trimStartSec: realScreenTrimStartSec,
            enabled: realScreenEnabled,
          }
        : null,
    [realScreenDurationSec, realScreenEnabled, realScreenKind, realScreenName, realScreenTrimStartSec],
  );

  const activePerSceneClipCount = useMemo(
    () => activeScenes.filter((sc) => Boolean(sceneScreenClips[sc.id])).length,
    [activeScenes, sceneScreenClips],
  );

  const recordableSceneCount = useMemo(
    () => activeScenes.filter((sc) => !isPromoOutroSceneId(sc.id)).length,
    [activeScenes],
  );

  const englishSceneScripts = useMemo(
    () => ({ ...ENGLISH_SCENE_LINES, ...ENGLISH_INTERACTIVE_DUO_LINES, ...liveCaptionScripts.en }),
    [liveCaptionScripts.en],
  );

  const amharicSceneScripts = useMemo(
    () => ({ ...AMHARIC_SCENE_LINES, ...liveCaptionScripts.am }),
    [liveCaptionScripts.am],
  );

  const pauseAllScreenVideos = useCallback((exceptKey?: string | null) => {
    if (exceptKey !== '__global__' && realScreenVideoRef.current && !realScreenVideoRef.current.paused) {
      try {
        realScreenVideoRef.current.pause();
      } catch {
        // ignore pause errors
      }
    }
    for (const [sceneId, asset] of Object.entries(sceneScreenAssetsRef.current)) {
      if (sceneId !== exceptKey && asset.video && !asset.video.paused) {
        try {
          asset.video.pause();
        } catch {
          // ignore pause errors
        }
      }
    }
  }, []);

  const clearRealScreenMedia = useCallback(() => {
    const prevVideo = realScreenVideoRef.current;
    if (prevVideo) {
      try {
        prevVideo.pause();
        prevVideo.removeAttribute('src');
        prevVideo.load();
      } catch {
        // ignore video cleanup errors
      }
      realScreenVideoRef.current = null;
    }
    realScreenImageRef.current = null;
    if (realScreenObjectUrlRef.current) {
      URL.revokeObjectURL(realScreenObjectUrlRef.current);
      realScreenObjectUrlRef.current = null;
    }
    setRealScreenName(null);
    setRealScreenKind(null);
    setRealScreenDurationSec(null);
    setRealScreenTrimStartSec(0);
    setRealScreenVersion((v) => v + 1);
  }, []);

  const removeSceneScreenClip = useCallback((sceneId: string) => {
    const prev = sceneScreenAssetsRef.current[sceneId];
    if (prev) {
      if (prev.video) {
        try {
          prev.video.pause();
          prev.video.removeAttribute('src');
          prev.video.load();
        } catch {
          // ignore cleanup errors
        }
      }
      if (prev.url) {
        URL.revokeObjectURL(prev.url);
      }
      delete sceneScreenAssetsRef.current[sceneId];
    }
    setSceneScreenClips((curr) => {
      if (!curr[sceneId]) return curr;
      const next = { ...curr };
      delete next[sceneId];
      return next;
    });
    setRealScreenVersion((v) => v + 1);
  }, []);

  const clearAllSceneScreenClips = useCallback(() => {
    for (const sceneId of Object.keys(sceneScreenAssetsRef.current)) {
      const prev = sceneScreenAssetsRef.current[sceneId];
      if (prev?.video) {
        try {
          prev.video.pause();
          prev.video.removeAttribute('src');
          prev.video.load();
        } catch {
          // ignore cleanup errors
        }
      }
      if (prev?.url) {
        URL.revokeObjectURL(prev.url);
      }
    }
    sceneScreenAssetsRef.current = {};
    setSceneScreenClips({});
    setDisabledGlobalSceneIds({});
    clearRealScreenMedia();
  }, [clearRealScreenMedia]);

  const getVideoElementForSourceKey = useCallback((sourceKey: string): HTMLVideoElement | null => {
    if (sourceKey === '__global__') {
      return realScreenVideoRef.current;
    }
    return sceneScreenAssetsRef.current[sourceKey]?.video ?? null;
  }, []);

  const getMediaSourceForKey = useCallback(
    (sourceKey: string, kind: 'image' | 'video'): CanvasImageSource | null => {
      if (sourceKey === '__global__') {
        if (kind === 'video') {
          return realScreenVideoRef.current && realScreenVideoRef.current.readyState >= 2
            ? realScreenVideoRef.current
            : null;
        }
        return realScreenImageRef.current;
      }
      const asset = sceneScreenAssetsRef.current[sourceKey];
      if (!asset) return null;
      if (kind === 'video') {
        return asset.video && asset.video.readyState >= 2 ? asset.video : null;
      }
      return asset.image;
    },
    [],
  );

  const seekRealScreenVideoTo = useCallback(
    async (targetSec: number): Promise<void> => {
      const resolved = resolveSceneScreenPlayback({
        tSec: targetSec,
        activeScenes,
        sceneClips: sceneScreenClips,
        globalClip: globalScreenClipMeta,
        disabledGlobalSceneIds,
      });
      if (!resolved || resolved.kind !== 'video') return;
      const video = getVideoElementForSourceKey(resolved.sourceKey);
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
      const desired = Math.max(0, Math.min(Math.max(0, video.duration - 0.02), resolved.targetVideoSec));
      if (Math.abs(video.currentTime - desired) < 0.014 && video.readyState >= 2) return;
      await new Promise<void>((resolve) => {
        let settled = false;
        const finish = () => {
          if (settled) return;
          settled = true;
          video.removeEventListener('seeked', finish);
          window.clearTimeout(timer);
          resolve();
        };
        const timer = window.setTimeout(finish, 140);
        video.addEventListener('seeked', finish, { once: true });
        try {
          video.currentTime = desired;
        } catch {
          finish();
        }
      });
    },
    [activeScenes, disabledGlobalSceneIds, getVideoElementForSourceKey, globalScreenClipMeta, sceneScreenClips],
  );

  const syncActiveScreenVideoForPlayback = useCallback(
    (tSec: number, forceSeek = false) => {
      const resolved = resolveSceneScreenPlayback({
        tSec,
        activeScenes,
        sceneClips: sceneScreenClips,
        globalClip: globalScreenClipMeta,
        disabledGlobalSceneIds,
      });
      if (!resolved || resolved.kind !== 'video') {
        pauseAllScreenVideos(null);
        return;
      }
      pauseAllScreenVideos(resolved.sourceKey);
      const video = getVideoElementForSourceKey(resolved.sourceKey);
      if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
      const desired = Math.max(0, Math.min(Math.max(0, video.duration - 0.02), resolved.targetVideoSec));
      if (forceSeek || Math.abs(video.currentTime - desired) > 0.36) {
        try {
          video.currentTime = desired;
        } catch {
          // ignore seek errors
        }
      }
      if (video.paused) {
        void video.play().catch(() => undefined);
      }
    },
    [
      activeScenes,
      disabledGlobalSceneIds,
      getVideoElementForSourceKey,
      globalScreenClipMeta,
      pauseAllScreenVideos,
      sceneScreenClips,
    ],
  );

  const handleUploadRealScreenMedia = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file) return;
      const mime = (file.type || '').toLowerCase();
      const isVideo = mime.startsWith('video/') || /\.(mp4|webm|mov|m4v)$/i.test(file.name);
      const isImage = mime.startsWith('image/') || /\.(png|jpe?g|webp)$/i.test(file.name);
      if (!isVideo && !isImage) {
        showNotice('Select a PNG/JPG screenshot or MP4/WebM screen recording.');
        return;
      }
      clearRealScreenMedia();
      const url = URL.createObjectURL(file);
      realScreenObjectUrlRef.current = url;

      if (isImage) {
        const img = new window.Image();
        img.onload = () => {
          if (!mountedRef.current || realScreenObjectUrlRef.current !== url) return;
          realScreenImageRef.current = img;
          setRealScreenName(file.name);
          setRealScreenKind('image');
          setRealScreenDurationSec(null);
          setRealScreenTrimStartSec(0);
          setRealScreenEnabled(true);
          setRealScreenVersion((v) => v + 1);
          showNotice(`Loaded walkthrough screenshot: ${file.name}`, 'success');
        };
        img.onerror = () => {
          clearRealScreenMedia();
          showNotice('Could not read that image file.');
        };
        img.src = url;
        return;
      }

      const video = document.createElement('video');
      video.muted = true;
      video.playsInline = true;
      video.loop = true;
      video.preload = 'auto';
      video.onloadeddata = () => {
        if (!mountedRef.current || realScreenObjectUrlRef.current !== url) return;
        realScreenVideoRef.current = video;
        const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : null;
        setRealScreenName(file.name);
        setRealScreenKind('video');
        setRealScreenDurationSec(dur);
        setRealScreenTrimStartSec(0);
        setRealScreenEnabled(true);
        setRealScreenVersion((v) => v + 1);
        showNotice(
          `Loaded walkthrough video: ${file.name}${dur ? ` (${dur.toFixed(1)}s)` : ''}`,
          'success',
        );
      };
      video.onerror = () => {
        clearRealScreenMedia();
        showNotice('Could not decode that screen recording.');
      };
      video.src = url;
      video.load();
    },
    [clearRealScreenMedia, showNotice],
  );

  const handleUploadSceneScreenClip = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      e.target.value = '';
      const targetSceneId = pendingSceneUploadIdRef.current;
      pendingSceneUploadIdRef.current = null;
      if (!file || !targetSceneId) return;

      const mime = (file.type || '').toLowerCase();
      const isVideo = mime.startsWith('video/') || /\.(mp4|webm|mov|m4v)$/i.test(file.name);
      const isImage = mime.startsWith('image/') || /\.(png|jpe?g|webp)$/i.test(file.name);
      if (!isVideo && !isImage) {
        showNotice('Select a PNG/JPG screenshot or MP4/WebM screen recording.');
        return;
      }

      removeSceneScreenClip(targetSceneId);
      const url = URL.createObjectURL(file);
      const targetScene = activeScenes.find((sc) => sc.id === targetSceneId);
      const sceneTitle = targetScene ? `${targetScene.indexLabel}. ${targetScene.shortTitle}` : targetSceneId;

      if (isImage) {
        const img = new window.Image();
        img.onload = () => {
          if (!mountedRef.current) {
            URL.revokeObjectURL(url);
            return;
          }
          sceneScreenAssetsRef.current[targetSceneId] = {
            url,
            kind: 'image',
            image: img,
            video: null,
          };
          setSceneScreenClips((curr) => ({
            ...curr,
            [targetSceneId]: {
              kind: 'image',
              name: file.name,
              durationSec: null,
              trimStartSec: 0,
            },
          }));
          setRealScreenVersion((v) => v + 1);
          showNotice(`Assigned screenshot to ${sceneTitle}`, 'success');
        };
        img.onerror = () => {
          URL.revokeObjectURL(url);
          showNotice('Could not read that image file.');
        };
        img.src = url;
        return;
      }

      const video = document.createElement('video');
      video.muted = true;
      video.playsInline = true;
      video.loop = true;
      video.preload = 'auto';
      video.onloadeddata = () => {
        if (!mountedRef.current) {
          URL.revokeObjectURL(url);
          return;
        }
        const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : null;
        sceneScreenAssetsRef.current[targetSceneId] = {
          url,
          kind: 'video',
          image: null,
          video,
        };
        setSceneScreenClips((curr) => ({
          ...curr,
          [targetSceneId]: {
            kind: 'video',
            name: file.name,
            durationSec: dur,
            trimStartSec: 0,
          },
        }));
        setRealScreenVersion((v) => v + 1);
        showNotice(
          `Assigned ${file.name}${dur ? ` (${dur.toFixed(1)}s)` : ''} to ${sceneTitle}`,
          'success',
        );
      };
      video.onerror = () => {
        URL.revokeObjectURL(url);
        showNotice('Could not decode that screen recording.');
      };
      video.src = url;
      video.load();
    },
    [activeScenes, removeSceneScreenClip, showNotice],
  );

  const handleCopyRecordingShotList = useCallback(async () => {
    triggerHaptic('tap');
    const title =
      contentType === 'story'
        ? activeStory.title
        : contentType === 'shotcraft'
          ? activeShotCraftPack.title
          : contentType === 'explainer'
            ? activeExplainerPack.title
            : contentType === 'higgsfield'
              ? activeHiggsfieldPack.title
              : `${APP_NAME} Feature Tour`;
    const text = buildRecordingShotListText({
      title,
      totalDurationSec,
      activeScenes,
      englishScripts: englishSceneScripts,
      amharicScripts: amharicSceneScripts,
      sceneClips: sceneScreenClips,
    });
    try {
      await navigator.clipboard.writeText(text);
      setCopiedShotList(true);
      showNotice('Copied per-scene recording timing & script list.', 'success');
      window.setTimeout(() => {
        if (mountedRef.current) setCopiedShotList(false);
      }, 2200);
    } catch {
      showNotice('Could not copy automatically — try again from HTTPS.');
    }
  }, [
    activeExplainerPack.title,
    activeHiggsfieldPack.title,
    activeScenes,
    activeShotCraftPack.title,
    activeStory.title,
    amharicSceneScripts,
    contentType,
    englishSceneScripts,
    sceneScreenClips,
    showNotice,
    totalDurationSec,
  ]);

  const renderFrame = useCallback(
    (tSec: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const W = aspectCfg.width;
      const H = aspectCfg.height;
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }

      const resolvedScreen = resolveSceneScreenPlayback({
        tSec,
        activeScenes,
        sceneClips: sceneScreenClips,
        globalClip: globalScreenClipMeta,
        disabledGlobalSceneIds,
      });
      const activeRealScreenSource = resolvedScreen
        ? getMediaSourceForKey(resolvedScreen.sourceKey, resolvedScreen.kind)
        : null;

      renderPromoFrame({
        ctx,
        width: W,
        height: H,
        tSec,
        activeScenes,
        totalDurationSec,
        paletteKey,
        palette,
        headline,
        ctaText,
        socialHandle,
        logoImage: logoLoaded ? logoImgRef.current : null,
        captionMode,
        captionLinesByScene,
        showEndCardQr,
        qrMatrix,
        qrLabel: qrDisplayLabel,
        realScreenMedia: activeRealScreenSource,
        realScreenMaskPrivacy,
      });
    },
    [
      activeScenes,
      aspectCfg.height,
      aspectCfg.width,
      captionLinesByScene,
      captionMode,
      ctaText,
      disabledGlobalSceneIds,
      getMediaSourceForKey,
      globalScreenClipMeta,
      headline,
      logoLoaded,
      palette,
      paletteKey,
      qrDisplayLabel,
      qrMatrix,
      realScreenMaskPrivacy,
      realScreenVersion,
      sceneScreenClips,
      showEndCardQr,
      socialHandle,
      totalDurationSec,
    ],
  );

  const ensurePreviewAudioUnlocked = useCallback(() => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!previewAudioCtxRef.current || previewAudioCtxRef.current.state === 'closed') {
      previewAudioCtxRef.current = new AudioCtx();
    }
    const ctx = previewAudioCtxRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => undefined);
    }
    return ctx;
  }, []);

  const stopPreviewAudio = useCallback(() => {
    audioClockAnchorRef.current = null;
    if (previewAudioSrcRef.current) {
      try {
        previewAudioSrcRef.current.stop();
        previewAudioSrcRef.current.disconnect();
      } catch {
        // ignore stop errors
      }
      previewAudioSrcRef.current = null;
    }
  }, []);

  const startPreviewAudioAt = useCallback(
    (offsetSec: number) => {
      stopPreviewAudio();
      if (previewMuted || !mixedPreviewBuffer || exporting) return;
      const ctx = ensurePreviewAudioUnlocked();
      if (!ctx) return;
      try {
        const src = ctx.createBufferSource();
        src.buffer = mixedPreviewBuffer;
        src.connect(ctx.destination);
        const safeOffset = Math.max(0, Math.min(Math.max(0, mixedPreviewBuffer.duration - 0.04), offsetSec));
        const anchorCtxTime = ctx.currentTime;
        src.start(0, safeOffset);
        previewAudioSrcRef.current = src;
        audioClockAnchorRef.current = {
          ctxStartTime: anchorCtxTime,
          trackOffsetSec: safeOffset,
        };
      } catch {
        // Browser may block autoplay before user interaction
      }
    },
    [ensurePreviewAudioUnlocked, exporting, mixedPreviewBuffer, previewMuted, stopPreviewAudio],
  );

  const promoSfxEvents = useMemo(
    () => (uiSfxEnabled ? buildPromoSfxTimeline(activeScenes) : undefined),
    [activeScenes, uiSfxEnabled],
  );

  // Re-mix preview audio whenever audio controls, voice clips, UI SFX, or scene durations change
  useEffect(() => {
    if (!hasActiveAudio) {
      stopPreviewAudio();
      setMixedPreviewBuffer(null);
      return;
    }
    let cancelled = false;
    const timer = window.setTimeout(() => {
      void mixPromoAudioToBuffer({
        durationSec: totalDurationSec,
        musicPreset,
        customMusicBuffer,
        musicVolume,
        narrationBuffer,
        scheduledNarrationClips,
        narrationVolume,
        autoDuck,
        sfxEvents: promoSfxEvents,
        sfxVolume: uiSfxEnabled ? 0.52 : 0,
      })
        .then((buf) => {
          if (cancelled) return;
          if (pendingRestartOnMixRef.current) {
            pendingRestartOnMixRef.current = false;
            timeRef.current = 0;
            setCurrentTimeSec(0);
          }
          setMixedPreviewBuffer(buf);
        })
        .catch(() => {
          if (!cancelled) setMixedPreviewBuffer(null);
        });
    }, 90);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [
    autoDuck,
    customMusicBuffer,
    hasActiveAudio,
    musicPreset,
    musicVolume,
    narrationBuffer,
    narrationVolume,
    promoSfxEvents,
    scheduledNarrationClips,
    stopPreviewAudio,
    totalDurationSec,
    uiSfxEnabled,
  ]);

  useEffect(() => {
    renderFrame(timeRef.current);
  }, [renderFrame]);

  useEffect(() => {
    if (!playing || exporting) {
      stopPreviewAudio();
      pauseAllScreenVideos(null);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastFrameTsRef.current = null;
      return;
    }

    startPreviewAudioAt(timeRef.current);
    syncActiveScreenVideoForPlayback(timeRef.current, true);

    const tick = (now: number) => {
      const prev = lastFrameTsRef.current ?? now;
      const dtSec = Math.min(0.1, Math.max(0, (now - prev) / 1000));
      lastFrameTsRef.current = now;

      // Lock video frames directly to the Web Audio hardware clock whenever preview audio is running
      const audioCtx = previewAudioCtxRef.current;
      const anchor = audioClockAnchorRef.current;
      let rawNext: number;
      if (previewAudioSrcRef.current && audioCtx && anchor && audioCtx.state === 'running') {
        rawNext = anchor.trackOffsetSec + Math.max(0, audioCtx.currentTime - anchor.ctxStartTime);
      } else {
        rawNext = timeRef.current + dtSec;
      }

      const wrapped = rawNext >= totalDurationSec;
      const next = wrapped ? rawNext % totalDurationSec : rawNext;
      timeRef.current = next;
      setCurrentTimeSec(next);
      syncActiveScreenVideoForPlayback(next, wrapped);
      renderFrame(next);
      if (wrapped) {
        startPreviewAudioAt(0);
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      stopPreviewAudio();
      pauseAllScreenVideos(null);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastFrameTsRef.current = null;
    };
  }, [
    exporting,
    pauseAllScreenVideos,
    playing,
    renderFrame,
    startPreviewAudioAt,
    stopPreviewAudio,
    syncActiveScreenVideoForPlayback,
    totalDurationSec,
  ]);

  const handleSeek = useCallback(
    (nextSec: number) => {
      const clamped = Math.max(0, Math.min(totalDurationSec - 0.01, nextSec));
      timeRef.current = clamped;
      setCurrentTimeSec(clamped);
      if (!playing) {
        void seekRealScreenVideoTo(clamped).then(() => {
          if (mountedRef.current) renderFrame(clamped);
        });
      } else {
        syncActiveScreenVideoForPlayback(clamped, true);
        renderFrame(clamped);
      }
      if (playing && !exporting) {
        startPreviewAudioAt(clamped);
      }
    },
    [
      exporting,
      playing,
      renderFrame,
      seekRealScreenVideoTo,
      startPreviewAudioAt,
      syncActiveScreenVideoForPlayback,
      totalDurationSec,
    ],
  );

  const setReadyExportAsset = useCallback((next: ReadyExportAsset | null) => {
    if (readyExportUrlRef.current && readyExportUrlRef.current !== next?.url) {
      URL.revokeObjectURL(readyExportUrlRef.current);
    }
    readyExportUrlRef.current = next?.url ?? null;
    setReadyExport(next);
    if (next) {
      window.setTimeout(() => {
        readyCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 80);
    }
  }, []);

  const deliverExportBlob = useCallback(
    async (asset: ReadyExportAsset, openShareOnNative: boolean) => {
      setExportError(null);
      if (!isNativeCapacitor()) {
        try {
          triggerDirectWebDownload(asset.url, asset.filename);
          showNotice(
            `${asset.kind === 'video' ? 'Video' : 'PNG'} ready (${asset.sizeLabel}). If your browser blocked auto-download, tap Save below.`,
            'success',
          );
          return;
        } catch {
          // fall through to saveAndShareBytes
        }
      }
      try {
        const bytes = new Uint8Array(await asset.blob.arrayBuffer());
        const result = await saveAndShareBytes(
          asset.filename,
          bytes,
          asset.mimeType,
          asset.filename,
          openShareOnNative,
        );
        if (result === 'native') {
          const folderLabel =
            asset.kind === 'video' ? 'Movies / Gallery' : 'Pictures / Gallery';
          showNotice(`Saved ${asset.filename} to ${folderLabel}.`, 'success');
        } else if (result === 'shared') {
          showNotice(`Ready to share ${asset.filename}.`, 'success');
        } else {
          showNotice(
            `${asset.kind === 'video' ? 'Promo video' : 'Poster PNG'} ready (${asset.sizeLabel}). If it didn't auto-save, tap Save below.`,
            'success',
          );
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Could not save file.';
        setExportError(`${msg} Use Save or Share below.`);
        showNotice(`${msg} Use Save below.`);
      }
    },
    [showNotice],
  );

  const handleShareReadyExport = useCallback(async () => {
    if (!readyExport) return;
    triggerHaptic('tap');
    if (isNativeCapacitor()) {
      await deliverExportBlob(readyExport, true);
      return;
    }
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        const file = new File([readyExport.blob], readyExport.filename, {
          type: readyExport.mimeType.split(';')[0] || readyExport.mimeType,
        });
        if (typeof navigator.canShare !== 'function' || navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: `${APP_NAME} Promo`,
          });
          return;
        }
      } catch (err) {
        if ((err as { name?: string })?.name === 'AbortError') return;
      }
    }
    try {
      await Share.share({
        title: `${APP_NAME} Promo`,
        text: `${APP_NAME} social promo (${aspect})`,
      });
    } catch {
      showNotice('Tap Save File to download to your device.');
    }
  }, [aspect, deliverExportBlob, readyExport, showNotice]);

  const handleDownloadPoster = useCallback(
    async (mode: 'current' | 'hero' = 'current') => {
      triggerHaptic('tap');
      setExportError(null);
      const canvas = canvasRef.current;
      if (!canvas) return;
      const restoreSec = timeRef.current;
      try {
        const firstScene = activeScenes[0];
        const targetSec =
          mode === 'hero' && firstScene
            ? Math.min(totalDurationSec - 0.05, firstScene.startSec + firstScene.durationSec * 0.48)
            : restoreSec;
        renderFrame(targetSec);
        const blob = await canvasToPngBlob(canvas);
        if (mode === 'hero') {
          renderFrame(restoreSec);
        }
        const url = URL.createObjectURL(blob);
        const suffix = mode === 'hero' ? '-cover' : '-frame';
        const filename = `${exportFileStem}${suffix}.png`;
        const asset: ReadyExportAsset = {
          kind: 'image',
          url,
          blob,
          filename,
          mimeType: 'image/png',
          sizeLabel: formatBytesLabel(blob.size),
        };
        setReadyExportAsset(asset);
        await deliverExportBlob(asset, true);
      } catch (err) {
        if (mode === 'hero') {
          renderFrame(restoreSec);
        }
        const msg = err instanceof Error ? err.message : 'Could not export PNG cover.';
        setExportError(msg);
        showNotice(msg);
      }
    },
    [activeScenes, deliverExportBlob, exportFileStem, renderFrame, setReadyExportAsset, showNotice, totalDurationSec],
  );

  const handleCopySocialCaption = useCallback(async () => {
    triggerHaptic('tap');
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(socialPostCaption);
      } else {
        const ta = document.createElement('textarea');
        ta.value = socialPostCaption;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedSocialCaption(true);
      showNotice('Social caption & hashtags copied.', 'success');
      window.setTimeout(() => setCopiedSocialCaption(false), 1800);
    } catch {
      showNotice('Could not copy automatically — select the text box to copy.');
    }
  }, [showNotice, socialPostCaption]);

  const handleCancelExport = useCallback(() => {
    exportCancelledRef.current = true;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (stopTimeoutRef.current !== null) {
      window.clearTimeout(stopTimeoutRef.current);
      stopTimeoutRef.current = null;
    }
    if (activeEncoderRef.current) {
      try {
        if (activeEncoderRef.current.state !== 'closed') {
          activeEncoderRef.current.close();
        }
      } catch {
        // ignore close error
      }
      activeEncoderRef.current = null;
    }
    if (exportAudioSrcRef.current) {
      try {
        exportAudioSrcRef.current.stop();
        exportAudioSrcRef.current.disconnect();
      } catch {
        // ignore
      }
      exportAudioSrcRef.current = null;
    }
    if (exportAudioCtxRef.current) {
      void exportAudioCtxRef.current.close().catch(() => undefined);
      exportAudioCtxRef.current = null;
    }
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      recorderRef.current.stop();
    } else {
      setExporting(false);
      setExportProgress(0);
    }
    showNotice('Promo video export cancelled.');
  }, [showNotice]);

  const startMediaRecorderExport = useCallback(
    (
      canvas: HTMLCanvasElement,
      durationSnapshot: number,
      captureFps: number,
      targetBitrate: number,
      mixedAudio: AudioBuffer | null,
    ) => {
      if (typeof canvas.captureStream !== 'function' || typeof MediaRecorder === 'undefined') {
        setExporting(false);
        const msg =
          'Direct video recording is not supported in this browser/WebView. Open in Chrome or use Save PNG Cover.';
        setExportError(msg);
        showNotice(msg);
        return;
      }

      setExportStageLabel('Recording');
      const candidates = getSupportedRecorderMimeCandidates();

      let canvasStream: MediaStream;
      try {
        canvasStream = canvas.captureStream(captureFps);
      } catch {
        setExporting(false);
        const msg = 'Could not capture canvas video stream on this device. Try Save PNG Cover or Screen Record.';
        setExportError(msg);
        showNotice(msg);
        return;
      }

      // Attach mixed audio stream when music or narration is active
      let combinedStream = canvasStream;
      let audioCtxForExport: AudioContext | null = null;
      let audioSrcForExport: AudioBufferSourceNode | null = null;

      if (mixedAudio) {
        try {
          const AudioCtx =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
          if (AudioCtx) {
            audioCtxForExport = new AudioCtx();
            const dest = audioCtxForExport.createMediaStreamDestination();
            audioSrcForExport = audioCtxForExport.createBufferSource();
            audioSrcForExport.buffer = mixedAudio;
            audioSrcForExport.connect(dest);
            combinedStream = new MediaStream([
              ...canvasStream.getVideoTracks(),
              ...dest.stream.getAudioTracks(),
            ]);
            exportAudioCtxRef.current = audioCtxForExport;
            exportAudioSrcRef.current = audioSrcForExport;
          }
        } catch {
          audioCtxForExport = null;
          audioSrcForExport = null;
          combinedStream = canvasStream;
        }
      }

      const cleanupStreams = () => {
        pauseAllScreenVideos(null);
        combinedStream.getTracks().forEach((tr) => tr.stop());
        canvasStream.getTracks().forEach((tr) => tr.stop());
        if (audioSrcForExport) {
          try {
            audioSrcForExport.stop();
            audioSrcForExport.disconnect();
          } catch {
            // ignore
          }
          audioSrcForExport = null;
        }
        exportAudioSrcRef.current = null;
        if (audioCtxForExport) {
          void audioCtxForExport.close().catch(() => undefined);
          audioCtxForExport = null;
        }
        exportAudioCtxRef.current = null;
      };

      let recorder: MediaRecorder | null = null;
      let chosenMime = '';
      for (const candidate of candidates) {
        try {
          recorder = candidate.mimeType
            ? new MediaRecorder(combinedStream, { mimeType: candidate.mimeType, videoBitsPerSecond: targetBitrate })
            : new MediaRecorder(combinedStream);
          chosenMime = recorder.mimeType || candidate.mimeType;
          break;
        } catch {
          if (candidate.mimeType) {
            try {
              recorder = new MediaRecorder(combinedStream, { mimeType: candidate.mimeType });
              chosenMime = recorder.mimeType || candidate.mimeType;
              break;
            } catch {
              // try next candidate
            }
          }
        }
      }

      if (!recorder) {
        cleanupStreams();
        setExporting(false);
        const msg =
          'Video encoder could not initialize on this device. Try 720p quality or Fullscreen + Screen Record.';
        setExportError(msg);
        showNotice(msg);
        return;
      }

      const activeRecorder = recorder;
      const chunks: Blob[] = [];
      recorderRef.current = activeRecorder;

      activeRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };
      activeRecorder.onerror = () => {
        if (stopTimeoutRef.current !== null) {
          window.clearTimeout(stopTimeoutRef.current);
          stopTimeoutRef.current = null;
        }
        cleanupStreams();
        recorderRef.current = null;
        if (!mountedRef.current) return;
        setExporting(false);
        setExportProgress(0);
        const msg =
          'Video encoding failed on this device. Try 720p quality, Chrome browser, or Fullscreen + Screen Record.';
        setExportError(msg);
        showNotice(msg);
      };
      activeRecorder.onstop = () => {
        if (stopTimeoutRef.current !== null) {
          window.clearTimeout(stopTimeoutRef.current);
          stopTimeoutRef.current = null;
        }
        cleanupStreams();
        recorderRef.current = null;
        if (!mountedRef.current) return;
        setExporting(false);
        if (exportCancelledRef.current) {
          setExportProgress(0);
          return;
        }
        setExportProgress(100);
        if (chunks.length === 0) {
          const msg =
            'No video frames were captured in this browser/WebView. Try Quick Reel (15s) or Chrome.';
          setExportError(msg);
          showNotice(msg);
          return;
        }
        const actualMime = activeRecorder.mimeType || chosenMime || 'video/webm';
        const actualExt: 'mp4' | 'webm' = actualMime.toLowerCase().includes('mp4') ? 'mp4' : 'webm';
        const blob = new Blob(chunks, { type: actualMime });
        const url = URL.createObjectURL(blob);
        const filename = `${exportFileStem}.${actualExt}`;
        const asset: ReadyExportAsset = {
          kind: 'video',
          url,
          blob,
          filename,
          mimeType: actualMime,
          sizeLabel: formatBytesLabel(blob.size),
        };
        setReadyExportAsset(asset);
        void deliverExportBlob(asset, true);
      };

      timeRef.current = 0;
      setCurrentTimeSec(0);
      syncActiveScreenVideoForPlayback(0, true);
      renderFrame(0);

      let audioStartCtxTime: number | null = null;
      try {
        activeRecorder.start(250);
        if (audioSrcForExport && audioCtxForExport) {
          void audioCtxForExport.resume().catch(() => undefined);
          audioStartCtxTime = audioCtxForExport.currentTime;
          audioSrcForExport.start(0);
        }
      } catch {
        cleanupStreams();
        recorderRef.current = null;
        setExporting(false);
        const msg = 'Could not start video recording in this browser.';
        setExportError(msg);
        showNotice(msg);
        return;
      }

      const videoTrack = canvasStream.getVideoTracks()[0] as
        | (MediaStreamTrack & { requestFrame?: () => void })
        | undefined;

      const startWall = performance.now();
      const pump = (now: number) => {
        if (!mountedRef.current || exportCancelledRef.current) return;
        const elapsedSec =
          audioCtxForExport && audioStartCtxTime !== null && audioCtxForExport.state === 'running'
            ? Math.max(0, audioCtxForExport.currentTime - audioStartCtxTime)
            : (now - startWall) / 1000;
        const clamped = Math.min(durationSnapshot, elapsedSec);
        timeRef.current = clamped;
        setCurrentTimeSec(clamped);
        setExportProgress(Math.round((clamped / durationSnapshot) * 100));
        syncActiveScreenVideoForPlayback(clamped, false);
        renderFrame(clamped);
        videoTrack?.requestFrame?.();

        if (elapsedSec < durationSnapshot) {
          rafRef.current = requestAnimationFrame(pump);
        } else if (activeRecorder.state === 'recording') {
          try {
            activeRecorder.requestData();
          } catch {
            // ignore requestData errors
          }
          stopTimeoutRef.current = window.setTimeout(() => {
            stopTimeoutRef.current = null;
            if (activeRecorder.state !== 'inactive') {
              activeRecorder.stop();
            }
          }, 60);
        }
      };
      rafRef.current = requestAnimationFrame(pump);
    },
    [
      deliverExportBlob,
      exportFileStem,
      pauseAllScreenVideos,
      renderFrame,
      setReadyExportAsset,
      showNotice,
      syncActiveScreenVideoForPlayback,
    ],
  );

  const handleExportVideo = useCallback(async () => {
    setExportError(null);
    const canvas = canvasRef.current;
    if (!canvas) return;

    triggerHaptic('tap');
    stopPreviewAudio();
    exportCancelledRef.current = false;
    setPlaying(false);
    setExporting(true);
    setExportProgress(0);

    const durationSnapshot = totalDurationSec;
    const captureFps = exportQuality === '720p' ? 24 : 30;
    const targetBitrate = exportQuality === '720p' ? 1_400_000 : 2_800_000;

    timeRef.current = 0;
    setCurrentTimeSec(0);
    renderFrame(0);

    // Step 1: Mix music + narration + subtle phone UI SFX into exact-duration stereo AudioBuffer
    let mixedAudio: AudioBuffer | null = null;
    if (hasActiveAudio) {
      setExportStageLabel('Mixing Audio');
      try {
        mixedAudio = await mixPromoAudioToBuffer({
          durationSec: durationSnapshot,
          musicPreset,
          customMusicBuffer,
          musicVolume,
          narrationBuffer,
          scheduledNarrationClips,
          narrationVolume,
          autoDuck,
          sfxEvents: promoSfxEvents,
          sfxVolume: uiSfxEnabled ? 0.52 : 0,
          sampleRate: 48000,
        });
      } catch {
        mixedAudio = null;
      }
    }

    if (!mountedRef.current || exportCancelledRef.current) {
      setExporting(false);
      setExportProgress(0);
      return;
    }

    setExportStageLabel('Encoding MP4');

    // Primary fast offline MP4 engine (WebCodecs + mp4-muxer, ~10x faster than real-time)
    const avcConfig = await findSupportedAvcConfig(
      canvas.width,
      canvas.height,
      captureFps,
      targetBitrate,
    );

    const webCodecsAudioCfg = mixedAudio
      ? await findSupportedWebCodecsAudio(
          mixedAudio.sampleRate,
          Math.min(2, Math.max(1, mixedAudio.numberOfChannels)),
        )
      : null;

    if (!mountedRef.current || exportCancelledRef.current) {
      setExporting(false);
      setExportProgress(0);
      return;
    }

    // Use fast WebCodecs MP4 whenever video codec is supported AND (no audio OR audio codec is supported)
    if (avcConfig && (!mixedAudio || webCodecsAudioCfg)) {
      let encoder: VideoEncoder | null = null;
      let encoderError: Error | null = null;
      let encodedChunkCount = 0;

      try {
        const muxer = new Muxer({
          target: new ArrayBufferTarget(),
          video: {
            codec: 'avc',
            width: avcConfig.width,
            height: avcConfig.height,
            frameRate: captureFps,
          },
          ...(mixedAudio && webCodecsAudioCfg
            ? {
                audio: {
                  codec: webCodecsAudioCfg.muxerCodec,
                  numberOfChannels: Math.min(2, Math.max(1, mixedAudio.numberOfChannels)),
                  sampleRate: mixedAudio.sampleRate,
                },
              }
            : {}),
          fastStart: 'in-memory',
          firstTimestampBehavior: 'offset',
        });

        encoder = new VideoEncoder({
          output: (chunk, meta) => {
            encodedChunkCount += 1;
            muxer.addVideoChunk(chunk, meta);
          },
          error: (err) => {
            encoderError = err instanceof Error ? err : new Error(String(err));
          },
        });
        activeEncoderRef.current = encoder;
        encoder.configure(avcConfig);

        const totalFrames = Math.max(1, Math.round(durationSnapshot * captureFps));
        const frameDurationUs = Math.round(1_000_000 / captureFps);
        const keyframeInterval = captureFps * 2;
        let lastUiYield = performance.now();
        const videoProgressCap = mixedAudio ? 90 : 98;

        for (let frameIdx = 0; frameIdx < totalFrames; frameIdx += 1) {
          if (!mountedRef.current || exportCancelledRef.current || encoderError) break;

          while (encoder.encodeQueueSize >= 6) {
            if (!mountedRef.current || exportCancelledRef.current || encoderError) break;
            await new Promise((r) => window.setTimeout(r, 8));
          }
          if (!mountedRef.current || exportCancelledRef.current || encoderError) break;

          const tSec = Math.min(durationSnapshot, frameIdx / captureFps);
          await seekRealScreenVideoTo(tSec);
          renderFrame(tSec);

          const frame = new VideoFrame(canvas, {
            timestamp: Math.round(frameIdx * frameDurationUs),
            duration: frameDurationUs,
          });
          try {
            encoder.encode(frame, { keyFrame: frameIdx % keyframeInterval === 0 });
          } finally {
            frame.close();
          }

          if (frameIdx % 4 === 0 || frameIdx === totalFrames - 1 || performance.now() - lastUiYield > 28) {
            timeRef.current = tSec;
            setCurrentTimeSec(tSec);
            setExportProgress(Math.min(videoProgressCap, Math.round(((frameIdx + 1) / totalFrames) * videoProgressCap)));
            await new Promise((r) => window.setTimeout(r, 0));
            lastUiYield = performance.now();
          }
        }

        if (!mountedRef.current || exportCancelledRef.current) {
          try {
            if (encoder.state !== 'closed') encoder.close();
          } catch {
            // ignore
          }
          activeEncoderRef.current = null;
          if (mountedRef.current) {
            setExporting(false);
            setExportProgress(0);
          }
          return;
        }

        await encoder.flush();
        try {
          if (encoder.state !== 'closed') encoder.close();
        } catch {
          // ignore
        }
        activeEncoderRef.current = null;

        if (encoderError || encodedChunkCount === 0) {
          throw encoderError ?? new Error('No video chunks encoded.');
        }

        // Encode & mux mixed audio track into the MP4
        if (mixedAudio && webCodecsAudioCfg) {
          setExportProgress(94);
          await encodeAudioBufferToMuxer(mixedAudio, webCodecsAudioCfg, (chunk, meta) => {
            muxer.addAudioChunk(chunk, meta);
          });
        }

        if (!mountedRef.current || exportCancelledRef.current) {
          if (mountedRef.current) {
            setExporting(false);
            setExportProgress(0);
          }
          return;
        }

        muxer.finalize();
        const blob = new Blob([muxer.target.buffer], { type: 'video/mp4' });
        if (blob.size <= 0) {
          throw new Error('Generated MP4 file was empty.');
        }

        const url = URL.createObjectURL(blob);
        const filename = `${exportFileStem}.mp4`;
        const asset: ReadyExportAsset = {
          kind: 'video',
          url,
          blob,
          filename,
          mimeType: 'video/mp4',
          sizeLabel: formatBytesLabel(blob.size),
        };
        setExportProgress(100);
        setExporting(false);
        setReadyExportAsset(asset);
        await deliverExportBlob(asset, true);
        return;
      } catch {
        if (encoder) {
          try {
            if (encoder.state !== 'closed') encoder.close();
          } catch {
            // ignore
          }
        }
        activeEncoderRef.current = null;
        if (!mountedRef.current || exportCancelledRef.current) {
          if (mountedRef.current) {
            setExporting(false);
            setExportProgress(0);
          }
          return;
        }
        // Fall through cleanly to MediaRecorder if WebCodecs fails
      }
    }

    startMediaRecorderExport(canvas, durationSnapshot, captureFps, targetBitrate, mixedAudio);
  }, [
    autoDuck,
    customMusicBuffer,
    deliverExportBlob,
    exportFileStem,
    exportQuality,
    hasActiveAudio,
    musicPreset,
    musicVolume,
    narrationBuffer,
    narrationVolume,
    promoSfxEvents,
    renderFrame,
    scheduledNarrationClips,
    seekRealScreenVideoTo,
    setReadyExportAsset,
    startMediaRecorderExport,
    stopPreviewAudio,
    totalDurationSec,
    uiSfxEnabled,
  ]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      exportCancelledRef.current = true;
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (stopTimeoutRef.current !== null) {
        window.clearTimeout(stopTimeoutRef.current);
        stopTimeoutRef.current = null;
      }
      if (activeEncoderRef.current) {
        try {
          if (activeEncoderRef.current.state !== 'closed') {
            activeEncoderRef.current.close();
          }
        } catch {
          // ignore
        }
        activeEncoderRef.current = null;
      }
      if (previewAudioSrcRef.current) {
        try {
          previewAudioSrcRef.current.stop();
          previewAudioSrcRef.current.disconnect();
        } catch {
          // ignore
        }
        previewAudioSrcRef.current = null;
      }
      if (previewAudioCtxRef.current) {
        void previewAudioCtxRef.current.close().catch(() => undefined);
        previewAudioCtxRef.current = null;
      }
      if (exportAudioSrcRef.current) {
        try {
          exportAudioSrcRef.current.stop();
          exportAudioSrcRef.current.disconnect();
        } catch {
          // ignore
        }
        exportAudioSrcRef.current = null;
      }
      if (exportAudioCtxRef.current) {
        void exportAudioCtxRef.current.close().catch(() => undefined);
        exportAudioCtxRef.current = null;
      }
      if (recorderRef.current && recorderRef.current.state !== 'inactive') {
        recorderRef.current.stop();
      }
      if (readyExportUrlRef.current) {
        URL.revokeObjectURL(readyExportUrlRef.current);
        readyExportUrlRef.current = null;
      }
      if (realScreenVideoRef.current) {
        try {
          realScreenVideoRef.current.pause();
          realScreenVideoRef.current.removeAttribute('src');
        } catch {
          // ignore
        }
        realScreenVideoRef.current = null;
      }
      if (realScreenObjectUrlRef.current) {
        URL.revokeObjectURL(realScreenObjectUrlRef.current);
        realScreenObjectUrlRef.current = null;
      }
      for (const asset of Object.values(sceneScreenAssetsRef.current)) {
        if (asset.video) {
          try {
            asset.video.pause();
            asset.video.removeAttribute('src');
          } catch {
            // ignore
          }
        }
        if (asset.url) {
          URL.revokeObjectURL(asset.url);
        }
      }
      sceneScreenAssetsRef.current = {};
    };
  }, []);

  const currentSceneIdx = useMemo(
    () => getActiveSceneProgress(currentTimeSec, activeScenes, totalDurationSec).sceneIndex,
    [activeScenes, currentTimeSec, totalDurationSec],
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Preview Stage (sticky on desktop so live canvas stays visible while editing) */}
        <div
          className={
            isFullscreen
              ? 'fixed inset-0 z-50 bg-[#0B0D12] p-4 sm:p-6 flex flex-col items-center justify-center gap-4'
              : 'lg:col-span-7 lg:sticky lg:top-4 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 sm:p-5 space-y-4'
          }
        >
          <div className="w-full flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
              <span className="font-semibold text-[#08246B] dark:text-white">
                {aspectCfg.label}
              </span>
              <span className="mx-1.5" aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {aspectCfg.width}×{aspectCfg.height}
              </span>
              <span className="mx-1.5 hidden sm:inline" aria-hidden="true">·</span>
              <span className="hidden sm:inline">{aspectCfg.platformHint}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                triggerHaptic('tap');
                setIsFullscreen((v) => !v);
              }}
              aria-label={isFullscreen ? 'Exit fullscreen preview' : 'Open fullscreen preview'}
              className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] inline-flex items-center gap-1.5 transition-colors"
            >
              {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            </button>
          </div>

          <div className="w-full flex justify-center items-center rounded-xl bg-[#0B0D12] p-3 overflow-hidden">
            <div
              className="w-full flex items-center justify-center"
              style={{
                height: isFullscreen
                  ? '72vh'
                  : aspect === '16:9'
                    ? '340px'
                    : aspect === '1:1'
                      ? '430px'
                      : aspect === '19.5:9'
                        ? '560px'
                        : '520px',
              }}
            >
              <canvas
                ref={canvasRef}
                className="rounded-lg shadow-lg max-w-full max-h-full block"
                style={{
                  aspectRatio: `${aspectCfg.width} / ${aspectCfg.height}`,
                  width: 'auto',
                  height: 'auto',
                  objectFit: 'contain',
                }}
              />
            </div>
          </div>

          {/* Playback & Timeline */}
          <div className="w-full max-w-2xl mx-auto space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => {
                    triggerHaptic('tap');
                    ensurePreviewAudioUnlocked();
                    setPlaying((p) => !p);
                  }}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors"
                >
                  {playing ? <Pause size={14} /> : <Play size={14} />}
                  {playing ? 'Pause' : 'Play'}
                </button>
                <button
                  type="button"
                  disabled={exporting}
                  onClick={() => {
                    triggerHaptic('tap');
                    ensurePreviewAudioUnlocked();
                    handleSeek(0);
                    setPlaying(true);
                  }}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-50 inline-flex items-center gap-1.5 transition-colors"
                >
                  <RotateCcw size={14} />
                  Restart
                </button>
              </div>

              <div className="flex items-center gap-2">
                {hasActiveAudio && (
                  <button
                    type="button"
                    disabled={exporting}
                    onClick={() => {
                      triggerHaptic('tap');
                      ensurePreviewAudioUnlocked();
                      setPreviewMuted((m) => !m);
                    }}
                    aria-label={previewMuted ? 'Unmute preview audio' : 'Mute preview audio'}
                    className="min-h-[34px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] inline-flex items-center gap-1 transition-colors"
                  >
                    {previewMuted ? (
                      <VolumeX size={14} className="text-[#4B5563]" />
                    ) : (
                      <Volume2 size={14} className="text-[#FF6A00]" />
                    )}
                    <span className="hidden sm:inline">{previewMuted ? 'Muted' : 'Audio On'}</span>
                  </button>
                )}
                <span className="text-xs font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  {currentTimeSec.toFixed(1)}s / {totalDurationSec.toFixed(1)}s
                </span>
              </div>
            </div>

            <input
              type="range"
              aria-label="Promo timeline scrubber"
              min={0}
              max={Math.max(0.1, totalDurationSec - 0.05)}
              step={0.05}
              disabled={exporting}
              value={Math.min(currentTimeSec, totalDurationSec)}
              onChange={(e) => {
                setPlaying(false);
                handleSeek(Number(e.target.value));
              }}
              className="w-full accent-[#FF6A00] cursor-pointer"
            />

            {/* Collapsible Scene Chapters (default collapsed for a clean preview stage) */}
            {(() => {
              const currentScene = activeScenes[currentSceneIdx] ?? activeScenes[0];
              return (
                <div className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={openStageDrawer === 'scenes'}
                    onClick={() => {
                      triggerHaptic('tap');
                      setOpenStageDrawer((prev) => (prev === 'scenes' ? null : 'scenes'));
                    }}
                    className="w-full min-h-[38px] px-3 py-1.5 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span className="px-1.5 py-0.5 rounded-md bg-[#FF6A00] text-white text-[10px] font-mono tabular-nums font-bold shrink-0">
                        {currentScene?.indexLabel ?? '01'}
                      </span>
                      <span className="text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words">
                        {currentScene?.shortTitle ?? 'Scene'}
                      </span>
                    </span>
                    <span className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                        {currentSceneIdx + 1}/{activeScenes.length} · {(currentScene?.durationSec ?? 0).toFixed(1)}s
                      </span>
                      <ChevronDown
                        size={14}
                        className={`text-[#4B5563] dark:text-[var(--dark-text-secondary)] transition-transform duration-200 ${
                          openStageDrawer === 'scenes' ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>

                  {openStageDrawer === 'scenes' && (
                    <div className="p-1.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] grid grid-cols-2 sm:grid-cols-4 gap-1">
                      {activeScenes.map((sc, idx) => {
                        const active = currentSceneIdx === idx;
                        return (
                          <button
                            key={sc.id}
                            type="button"
                            disabled={exporting}
                            onClick={() => {
                              triggerHaptic('tap');
                              ensurePreviewAudioUnlocked();
                              const jumpTo = playing
                                ? sc.startSec + 0.05
                                : Math.min(sc.endSec - 0.05, sc.startSec + Math.min(sc.durationSec * 0.42, 1.35));
                              handleSeek(jumpTo);
                            }}
                            className={`min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-semibold flex items-center justify-between gap-1 text-left transition-colors ${
                              active
                                ? 'bg-[#FF6A00] text-white'
                                : 'bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                            }`}
                          >
                            <span className="leading-snug break-words">
                              {sc.indexLabel}. {sc.shortTitle}
                            </span>
                            <span className="text-[9.5px] font-mono tabular-nums opacity-80 shrink-0">
                              {sc.durationSec.toFixed(1)}s
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Quick Real Screen Recording Bar & Collapsible Per-Scene Timing Manager (visible on every tab) */}
            <div className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden">
              <input
                ref={realScreenInputRef}
                type="file"
                accept="image/*,video/*"
                disabled={exporting}
                onChange={handleUploadRealScreenMedia}
                className="hidden"
              />
              <input
                ref={sceneScreenInputRef}
                type="file"
                accept="image/*,video/*"
                disabled={exporting}
                onChange={handleUploadSceneScreenClip}
                className="hidden"
              />

              <div className="min-h-[42px] px-3 py-1.5 flex items-center justify-between gap-2">
                <button
                  type="button"
                  aria-expanded={openStageDrawer === 'screens'}
                  onClick={() => {
                    triggerHaptic('tap');
                    setOpenStageDrawer((prev) => (prev === 'screens' ? null : 'screens'));
                  }}
                  className="flex-1 min-w-0 flex items-center justify-between gap-2 text-left"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <Video size={14} className="text-[#FF6A00] shrink-0" />
                    <span className="text-xs font-semibold text-[#08246B] dark:text-white truncate">
                      Screen Recordings
                    </span>
                  </span>
                  <span className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap shrink-0">
                    {activePerSceneClipCount}/{recordableSceneCount} scenes
                    {realScreenName && realScreenEnabled ? ' · Walkthrough' : ''}
                  </span>
                </button>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    disabled={exporting}
                    onClick={() => {
                      triggerHaptic('tap');
                      setOpenStageDrawer('screens');
                    }}
                    className="min-h-[30px] px-2.5 py-1 rounded-lg bg-[#FF6A00] hover:bg-[#e55f00] text-white text-[11px] font-semibold whitespace-nowrap transition-colors"
                  >
                    {activePerSceneClipCount > 0 || realScreenName ? 'Manage Clips' : 'Import Clips'}
                  </button>
                  <button
                    type="button"
                    aria-label={openStageDrawer === 'screens' ? 'Collapse screen recording manager' : 'Expand screen recording manager'}
                    onClick={() => {
                      triggerHaptic('tap');
                      setOpenStageDrawer((prev) => (prev === 'screens' ? null : 'screens'));
                    }}
                    className="p-1.5 rounded-lg text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)]"
                  >
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${openStageDrawer === 'screens' ? 'rotate-180' : ''}`}
                    />
                  </button>
                </div>
              </div>

              {openStageDrawer === 'screens' && (
                <div className="p-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-3">
                  {/* Top action row: continuous walkthrough + privacy mask + copy shot list */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#EEF2F6] dark:border-[var(--dark-border)]">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        disabled={exporting}
                        onClick={() => {
                          triggerHaptic('tap');
                          realScreenInputRef.current?.click();
                        }}
                        className="min-h-[32px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-[11px] font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
                      >
                        <Upload size={12} className="text-[#FF6A00]" />
                        {realScreenName ? 'Replace Full Video' : '1 Continuous Video'}
                      </button>

                      <button
                        type="button"
                        disabled={exporting}
                        onClick={() => {
                          triggerHaptic('tap');
                          setRealScreenMaskPrivacy((v) => !v);
                        }}
                        className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap transition-colors ${
                          realScreenMaskPrivacy
                            ? 'bg-[#08246B] text-white'
                            : 'bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                        }`}
                      >
                        <Shield size={12} />
                        Mask Top Contact
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <div className="inline-flex items-center p-0.5 rounded-lg bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                        {(['en', 'am'] as const).map((langKey) => (
                          <button
                            key={langKey}
                            type="button"
                            onClick={() => {
                              triggerHaptic('tap');
                              setShotListLang(langKey);
                            }}
                            className={`px-2 py-0.5 rounded-md text-[10.5px] font-semibold transition-colors ${
                              shotListLang === langKey
                                ? 'bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white'
                                : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                            }`}
                          >
                            {langKey === 'en' ? 'EN' : 'አማ'}
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={handleCopyRecordingShotList}
                        className="min-h-[32px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] hover:border-[#FF6A00] text-[11px] font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                      >
                        {copiedShotList ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                        {copiedShotList ? 'Copied' : 'Shot List'}
                      </button>

                      {(activePerSceneClipCount > 0 || realScreenName) && (
                        <button
                          type="button"
                          disabled={exporting}
                          onClick={() => {
                            triggerHaptic('tap');
                            clearAllSceneScreenClips();
                            showNotice('Cleared all imported screen recordings.');
                          }}
                          className="min-h-[32px] px-2 py-1 rounded-lg text-[11px] font-semibold text-[#EF4444] hover:bg-[#FEF2F2] dark:hover:bg-red-950/30 whitespace-nowrap transition-colors"
                        >
                          Clear All
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Continuous Walkthrough Trim Strip (shown when a full walkthrough is loaded) */}
                  {realScreenName && (
                    <div className="px-2.5 py-2 rounded-lg bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-[#08246B] dark:text-white truncate">
                          Full Walkthrough: {realScreenName}
                          {realScreenDurationSec ? ` · ${realScreenDurationSec.toFixed(1)}s` : ''}
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            disabled={exporting}
                            onClick={() => {
                              triggerHaptic('tap');
                              setRealScreenEnabled((v) => !v);
                            }}
                            className={`px-2 py-0.5 rounded-md text-[10.5px] font-semibold transition-colors ${
                              realScreenEnabled
                                ? 'bg-[#FF6A00] text-white'
                                : 'bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                            }`}
                          >
                            {realScreenEnabled ? 'Active' : 'Paused'}
                          </button>
                          <button
                            type="button"
                            disabled={exporting}
                            aria-label="Remove continuous walkthrough recording"
                            onClick={() => {
                              triggerHaptic('tap');
                              clearRealScreenMedia();
                            }}
                            className="p-1 rounded-md text-[#EF4444] hover:bg-[#FEF2F2] dark:hover:bg-red-950/30"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                      {realScreenKind === 'video' && realScreenDurationSec && realScreenDurationSec > 1 && (
                        <div className="flex items-center gap-2 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                          <span className="font-mono tabular-nums whitespace-nowrap">
                            Start at {realScreenTrimStartSec.toFixed(1)}s
                          </span>
                          <input
                            type="range"
                            aria-label="Continuous walkthrough start offset"
                            min={0}
                            max={Math.max(0, Number((realScreenDurationSec - 1).toFixed(1)))}
                            step={0.5}
                            disabled={exporting}
                            value={realScreenTrimStartSec}
                            onChange={(e) => {
                              const nextStart = Number(e.target.value);
                              setRealScreenTrimStartSec(nextStart);
                              setRealScreenVersion((v) => v + 1);
                            }}
                            className="flex-1 accent-[#FF6A00] cursor-pointer"
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {/* Per-Scene Recording Checklist & Upload Slots */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      <span className="font-semibold text-[#08246B] dark:text-white">
                        Per-Scene Recording Guide &amp; Clips
                      </span>
                      <span className="font-mono tabular-nums">
                        Total {totalDurationSec.toFixed(1)}s · Muted for voiceover
                      </span>
                    </div>

                    <div className="divide-y divide-[#EEF2F6] dark:divide-[var(--dark-border)] border border-[#DDE4EA] dark:border-[var(--dark-border)] rounded-lg max-h-[300px] overflow-y-auto">
                      {activeScenes.map((sc, idx) => {
                        const isOutro = isPromoOutroSceneId(sc.id);
                        const clip = sceneScreenClips[sc.id];
                        const isCurrent = currentSceneIdx === idx;
                        const recTargetSec = computeSceneRecordingTargetSec(sc.durationSec);
                        const timeRange = formatSceneTimeRange(sc.startSec, sc.endSec);
                        const scriptLine =
                          shotListLang === 'am'
                            ? amharicSceneScripts[sc.id] || englishSceneScripts[sc.id] || ''
                            : englishSceneScripts[sc.id] || amharicSceneScripts[sc.id] || '';
                        const usesGlobalWalkthrough =
                          !clip && !isOutro && Boolean(realScreenName && realScreenEnabled && !disabledGlobalSceneIds[sc.id]);
                        const clipTooShort =
                          clip?.kind === 'video' &&
                          clip.durationSec !== null &&
                          clip.durationSec - clip.trimStartSec < sc.durationSec - 0.15;

                        return (
                          <div
                            key={sc.id}
                            className={`p-2.5 space-y-1.5 transition-colors ${
                              isCurrent
                                ? 'bg-[#FFF7F2] dark:bg-[#FF6A00]/10'
                                : 'bg-white dark:bg-[var(--dark-surface)]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <button
                                type="button"
                                disabled={exporting}
                                onClick={() => {
                                  triggerHaptic('tap');
                                  const jumpTo = playing
                                    ? sc.startSec + 0.05
                                    : Math.min(sc.endSec - 0.05, sc.startSec + Math.min(sc.durationSec * 0.35, 1.0));
                                  handleSeek(jumpTo);
                                }}
                                className="min-w-0 text-left flex-1"
                              >
                                <div className="text-xs font-semibold text-[#08246B] dark:text-white leading-snug">
                                  {sc.indexLabel}. {sc.shortTitle}
                                </div>
                                <div className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] mt-0.5">
                                  {sc.durationSec.toFixed(1)}s · {timeRange} ·{' '}
                                  {isOutro ? 'Auto QR Outro' : `Record ~${recTargetSec}s`}
                                </div>
                              </button>

                              <div className="flex items-center gap-1 shrink-0">
                                {!clip && !isOutro && realScreenName && realScreenEnabled && (
                                  <button
                                    type="button"
                                    disabled={exporting}
                                    onClick={() => {
                                      triggerHaptic('tap');
                                      setDisabledGlobalSceneIds((curr) => ({
                                        ...curr,
                                        [sc.id]: !curr[sc.id],
                                      }));
                                      setRealScreenVersion((v) => v + 1);
                                    }}
                                    className={`min-h-[30px] px-2 py-1 rounded-md text-[10.5px] font-semibold whitespace-nowrap transition-colors ${
                                      usesGlobalWalkthrough
                                        ? 'bg-[#08246B] text-white'
                                        : 'bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                                    }`}
                                  >
                                    {usesGlobalWalkthrough ? 'Walkthrough' : 'Animated'}
                                  </button>
                                )}

                                {!isOutro && (
                                  <button
                                    type="button"
                                    disabled={exporting}
                                    onClick={() => {
                                      triggerHaptic('tap');
                                      pendingSceneUploadIdRef.current = sc.id;
                                      sceneScreenInputRef.current?.click();
                                    }}
                                    className={`min-h-[30px] px-2.5 py-1 rounded-md text-[11px] font-semibold inline-flex items-center gap-1 whitespace-nowrap transition-colors ${
                                      clip
                                        ? 'border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-canvas)] text-[#08246B] dark:text-white hover:border-[#FF6A00]'
                                        : 'bg-[#FF6A00] hover:bg-[#e55f00] text-white'
                                    }`}
                                  >
                                    <Upload size={11} />
                                    {clip ? 'Replace' : 'Upload'}
                                  </button>
                                )}

                                {clip && (
                                  <button
                                    type="button"
                                    disabled={exporting}
                                    aria-label={`Remove clip for ${sc.shortTitle}`}
                                    onClick={() => {
                                      triggerHaptic('tap');
                                      removeSceneScreenClip(sc.id);
                                    }}
                                    className="p-1.5 rounded-md text-[#EF4444] hover:bg-[#FEF2F2] dark:hover:bg-red-950/30"
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                )}
                              </div>
                            </div>

                            {scriptLine && (
                              <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug line-clamp-2">
                                {scriptLine}
                              </p>
                            )}

                            {clip && (
                              <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                                <span className="font-medium text-emerald-700 dark:text-emerald-400 truncate max-w-[68%]">
                                  {clip.kind === 'video' ? 'Video: ' : 'Photo: '}
                                  {clip.name}
                                  {clip.durationSec !== null ? ` (${clip.durationSec.toFixed(1)}s)` : ''}
                                </span>
                                {clipTooShort && (
                                  <span className="text-amber-700 dark:text-amber-400 font-mono tabular-nums whitespace-nowrap">
                                    Loops to fill {sc.durationSec.toFixed(1)}s
                                  </span>
                                )}
                                {clip.kind === 'video' && clip.durationSec && clip.durationSec > 1 && (
                                  <div className="w-full flex items-center gap-2 text-[10.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                                    <span className="font-mono tabular-nums whitespace-nowrap">
                                      Start {clip.trimStartSec.toFixed(1)}s
                                    </span>
                                    <input
                                      type="range"
                                      aria-label={`Trim start offset for ${sc.shortTitle}`}
                                      min={0}
                                      max={Math.max(0, Number((clip.durationSec - 0.5).toFixed(1)))}
                                      step={0.5}
                                      disabled={exporting}
                                      value={clip.trimStartSec}
                                      onChange={(e) => {
                                        const nextTrim = Number(e.target.value);
                                        setSceneScreenClips((curr) => {
                                          const prevClip = curr[sc.id];
                                          if (!prevClip) return curr;
                                          return {
                                            ...curr,
                                            [sc.id]: { ...prevClip, trimStartSec: nextTrim },
                                          };
                                        });
                                        setRealScreenVersion((v) => v + 1);
                                      }}
                                      className="flex-1 accent-[#FF6A00] cursor-pointer"
                                    />
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Organized 4-Step Studio Workspace */}
        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-4 sm:p-5 space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#08246B] dark:text-white flex items-center gap-2">
                <Film size={16} className="text-[#FF6A00]" />
                Promo Studio
              </h3>
              <span className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                {activeScenes.length} scenes · {totalDurationSec.toFixed(1)}s
              </span>
            </div>

            {/* 4-Step Studio Navigation */}
            <div
              role="tablist"
              aria-label="Promo Studio sections"
              className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]"
            >
              {(
                [
                  { id: 'story', label: 'Story', icon: BookOpen },
                  { id: 'visuals', label: 'Visuals', icon: Palette },
                  { id: 'audio', label: 'Audio', icon: Music },
                  { id: 'export', label: 'Export', icon: Download },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const isSelected = studioTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      triggerHaptic('tap');
                      setStudioTab(tab.id);
                    }}
                    className={`min-h-[38px] px-1.5 py-1.5 rounded-lg text-[11.5px] font-semibold inline-flex items-center justify-center gap-1 whitespace-nowrap transition-colors ${
                      isSelected
                        ? 'bg-[#FF6A00] text-white'
                        : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                    }`}
                  >
                    <Icon size={13} className="shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* TAB 1: STORY & ON-SCREEN COPY */}
          {studioTab === 'story' && (
            <div className="space-y-4">
              {/* Content Type Switcher */}
              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                  Video Mode
                </span>
                <div
                  role="tablist"
                  aria-label="Promo video mode"
                  className="grid grid-cols-2 sm:grid-cols-6 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]"
                >
                  {(
                    [
                      { id: 'story', label: `Stories (${PROMO_STORIES.length})`, span: 'sm:col-span-2' },
                      { id: 'features', label: `Tour (${FEATURE_CATALOG.length})`, span: 'sm:col-span-2' },
                      { id: 'shotcraft', label: `ShotCraft (${PROMO_SHOTCRAFT_PACKS.length})`, span: 'sm:col-span-2' },
                      { id: 'explainer', label: `Explainers (${PROMO_EXPLAINER_PACKS.length})`, span: 'sm:col-span-3' },
                      { id: 'higgsfield', label: `Higgsfield (${PROMO_HIGGSFIELD_PACKS.length})`, span: 'col-span-2 sm:col-span-3' },
                    ] as const
                  ).map((tab) => {
                    const isSelected = contentType === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        disabled={exporting}
                        onClick={() => handleSelectContentType(tab.id)}
                        className={`min-h-[36px] min-w-0 px-2 py-1.5 rounded-lg text-[11.5px] font-semibold truncate text-center transition-colors ${tab.span} ${
                          isSelected
                            ? 'bg-[#08246B] dark:bg-[#1E3A8A] text-white shadow-sm ring-1 ring-[#3B82F6]/30'
                            : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white hover:bg-white/60 dark:hover:bg-[var(--dark-elevated)]/60'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Story Picker OR ShotCraft Packs OR Explainers OR Feature Tour Checklist */}
              {contentType === 'story' ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                      Scenario
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      {activeScenes.length} Acts · {totalDurationSec.toFixed(1)}s
                    </span>
                  </div>
                  <CustomSelect
                    fullWidth
                    variant="inset"
                    icon={BookOpen}
                    disabled={exporting}
                    ariaLabel="Choose storytelling video scenario"
                    value={selectedStoryId}
                    onChange={(val) => handleSelectStory(val as PromoStoryId)}
                    options={PROMO_STORIES.map((story) => ({
                      value: story.id,
                      label: story.title,
                      sublabel: story.tagline,
                    }))}
                  />
                  <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed">
                    {activeStory.tagline}
                  </p>
                </div>
              ) : contentType === 'shotcraft' ? (
                <div className="space-y-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                      ShotCraft Promo Campaign
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      {activeShotCraftPack.scenes.length} Shots · {totalDurationSec.toFixed(1)}s
                    </span>
                  </div>
                  <CustomSelect
                    fullWidth
                    variant="inset"
                    icon={Film}
                    disabled={exporting}
                    ariaLabel="Choose ShotCraft promotional campaign"
                    value={selectedShotCraftPackId}
                    onChange={(val) => handleSelectShotCraftPack(val as PromoShotCraftPackId)}
                    options={PROMO_SHOTCRAFT_PACKS.map((pack) => ({
                      value: pack.id,
                      label: pack.title,
                      sublabel: pack.tagline,
                    }))}
                  />
                  <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed">
                    {activeShotCraftPack.tagline} — tap any shot below to jump &amp; preview its motion recipe:
                  </p>
                  <div className="grid grid-cols-1 gap-1.5">
                    {activeShotCraftPack.scenes.map((shot, idx) => {
                      const sceneTiming = activeScenes[idx];
                      const isCurrent =
                        sceneTiming &&
                        currentTimeSec >= sceneTiming.startSec &&
                        currentTimeSec < sceneTiming.endSec;
                      return (
                        <button
                          key={shot.id}
                          type="button"
                          disabled={exporting}
                          onClick={() => {
                            if (!sceneTiming) return;
                            triggerHaptic('tap');
                            const jumpTo = playing
                              ? sceneTiming.startSec + 0.05
                              : Math.min(sceneTiming.endSec - 0.05, sceneTiming.startSec + Math.min(sceneTiming.durationSec * 0.42, 1.35));
                            timeRef.current = jumpTo;
                            setCurrentTimeSec(jumpTo);
                            renderFrame(jumpTo);
                          }}
                          className={`w-full text-left px-2.5 py-2 rounded-lg border transition-colors ${
                            isCurrent
                              ? 'border-[#FF6A00] bg-[#FF6A00]/10 dark:bg-[#FF6A00]/15'
                              : 'border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#08246B]/40'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                              {String(idx + 1).padStart(2, '0')}. {shot.shortTitle}
                            </span>
                            <span className="text-[10px] font-mono text-[#FF6A00]">
                              {shot.recipeName}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                            {shot.summary}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : contentType === 'explainer' ? (
                <div className="space-y-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                      Motion-Graphics Explainer
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      {activeExplainerPack.scenes.length} Scenes · {totalDurationSec.toFixed(1)}s
                    </span>
                  </div>
                  <CustomSelect
                    fullWidth
                    variant="inset"
                    icon={Film}
                    disabled={exporting}
                    ariaLabel="Choose Motion-Graphics explainer style"
                    value={selectedExplainerPackId}
                    onChange={(val) => handleSelectExplainerPack(val as PromoExplainerPackId)}
                    options={PROMO_EXPLAINER_PACKS.map((pack) => ({
                      value: pack.id,
                      label: pack.title,
                      sublabel: pack.tagline,
                    }))}
                  />
                  <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed">
                    {activeExplainerPack.tagline} — tap any scene below to jump &amp; preview:
                  </p>
                  <div className="grid grid-cols-1 gap-1.5">
                    {activeExplainerPack.scenes.map((shot, idx) => {
                      const sceneTiming = activeScenes[idx];
                      const isCurrent =
                        sceneTiming &&
                        currentTimeSec >= sceneTiming.startSec &&
                        currentTimeSec < sceneTiming.endSec;
                      return (
                        <button
                          key={shot.id}
                          type="button"
                          disabled={exporting}
                          onClick={() => {
                            if (!sceneTiming) return;
                            triggerHaptic('tap');
                            const jumpTo = playing
                              ? sceneTiming.startSec + 0.05
                              : Math.min(sceneTiming.endSec - 0.05, sceneTiming.startSec + Math.min(sceneTiming.durationSec * 0.42, 1.35));
                            timeRef.current = jumpTo;
                            setCurrentTimeSec(jumpTo);
                            renderFrame(jumpTo);
                          }}
                          className={`w-full text-left px-2.5 py-2 rounded-lg border transition-colors ${
                            isCurrent
                              ? 'border-[#FF6A00] bg-[#FF6A00]/10 dark:bg-[#FF6A00]/15'
                              : 'border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#08246B]/40'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                              {String(idx + 1).padStart(2, '0')}. {shot.shortTitle}
                            </span>
                            <span className="text-[10px] font-mono text-[#FF6A00]">
                              {shot.styleTag}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                            {shot.summary}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : contentType === 'higgsfield' ? (
                <div className="space-y-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                      Higgsfield Creative Studio
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      {activeHiggsfieldPack.scenes.length} Shots · {totalDurationSec.toFixed(1)}s
                    </span>
                  </div>
                  <CustomSelect
                    fullWidth
                    variant="inset"
                    icon={Film}
                    disabled={exporting}
                    ariaLabel="Choose Higgsfield creative promo style"
                    value={selectedHiggsfieldPackId}
                    onChange={(val) => handleSelectHiggsfieldPack(val as PromoHiggsfieldPackId)}
                    options={PROMO_HIGGSFIELD_PACKS.map((pack) => ({
                      value: pack.id,
                      label: pack.title,
                      sublabel: pack.tagline,
                    }))}
                  />
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed flex-1">
                      {activeHiggsfieldPack.tagline} — tap any shot below to jump &amp; preview:
                    </p>
                    <button
                      type="button"
                      disabled={exporting}
                      onClick={() => void handleDownloadPoster('hero')}
                      className="shrink-0 inline-flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors"
                    >
                      <Camera className="w-3.5 h-3.5 text-[#FF6A00]" />
                      Cover PNG
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    {activeHiggsfieldPack.scenes.map((shot, idx) => {
                      const sceneTiming = activeScenes[idx];
                      const isCurrent =
                        sceneTiming &&
                        currentTimeSec >= sceneTiming.startSec &&
                        currentTimeSec < sceneTiming.endSec;
                      return (
                        <button
                          key={shot.id}
                          type="button"
                          disabled={exporting}
                          onClick={() => {
                            if (!sceneTiming) return;
                            triggerHaptic('tap');
                            const jumpTo = playing
                              ? sceneTiming.startSec + 0.05
                              : Math.min(sceneTiming.endSec - 0.05, sceneTiming.startSec + Math.min(sceneTiming.durationSec * 0.42, 1.35));
                            timeRef.current = jumpTo;
                            setCurrentTimeSec(jumpTo);
                            renderFrame(jumpTo);
                          }}
                          className={`w-full text-left px-2.5 py-2 rounded-lg border transition-colors ${
                            isCurrent
                              ? 'border-[#FF6A00] bg-[#FF6A00]/10 dark:bg-[#FF6A00]/15'
                              : 'border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#08246B]/40'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                              {String(idx + 1).padStart(2, '0')}. {shot.shortTitle}
                            </span>
                            <span className="text-[10px] font-mono text-[#FF6A00]">
                              {shot.styleTag}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                            {shot.summary}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Collapsible Higgsfield CLI Prompt & Script Pack */}
                  <div className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] overflow-hidden">
                    <button
                      type="button"
                      aria-expanded={openStudioDrawer === 'higgsfield_cli'}
                      onClick={() => {
                        triggerHaptic('tap');
                        setOpenStudioDrawer((prev) =>
                          prev === 'higgsfield_cli' ? null : 'higgsfield_cli',
                        );
                      }}
                      className="w-full min-h-[38px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#F5F7FA] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                          Higgsfield CLI Prompt &amp; Script Pack
                        </span>
                        {openStudioDrawer !== 'higgsfield_cli' && (
                          <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate">
                            Copy ready-to-run Thumbnail, Photoshoot &amp; script.json commands
                          </span>
                        )}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-[#4B5563] dark:text-[var(--dark-text-secondary)] transition-transform duration-200 ${
                          openStudioDrawer === 'higgsfield_cli' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {openStudioDrawer === 'higgsfield_cli' && (
                      <div className="px-3 pb-3 pt-1 space-y-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]">
                        <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed">
                          Pre-filled with your current headline, CTA &amp; aspect ratio for running{' '}
                          <code className="font-mono text-[#08246B] dark:text-white">higgsfield</code> CLI locally on your PC:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              void handleCopyHiggsfieldCli('thumbnail', higgsfieldCliPack.thumbnailPrompt)
                            }
                            className="inline-flex items-center justify-center gap-1 min-w-0 min-h-[36px] px-2 py-1.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors"
                          >
                            {copiedHiggsfieldKey === 'thumbnail' ? (
                              <Check className="w-3.5 h-3.5 shrink-0 text-emerald-500" />
                            ) : (
                              <Copy className="w-3.5 h-3.5 shrink-0 text-[#FF6A00]" />
                            )}
                            <span className="truncate">Cover Prompt</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              void handleCopyHiggsfieldCli('photoshoot', higgsfieldCliPack.photoshootCmd)
                            }
                            className="inline-flex items-center justify-center gap-1 min-w-0 min-h-[36px] px-2 py-1.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors"
                          >
                            {copiedHiggsfieldKey === 'photoshoot' ? (
                              <Check className="w-3.5 h-3.5 shrink-0 text-emerald-500" />
                            ) : (
                              <Copy className="w-3.5 h-3.5 shrink-0 text-[#FF6A00]" />
                            )}
                            <span className="truncate">Photoshoot</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              void handleCopyHiggsfieldCli('script', higgsfieldCliPack.facelessScriptJson)
                            }
                            className="inline-flex items-center justify-center gap-1 min-w-0 min-h-[36px] px-2 py-1.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] text-[11px] font-semibold text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors"
                          >
                            {copiedHiggsfieldKey === 'script' ? (
                              <Check className="w-3.5 h-3.5 shrink-0 text-emerald-500" />
                            ) : (
                              <Copy className="w-3.5 h-3.5 shrink-0 text-[#FF6A00]" />
                            )}
                            <span className="truncate">script.json</span>
                          </button>
                        </div>
                        <pre className="max-h-36 overflow-auto rounded-lg bg-[#0B1220] text-[#E2E8F0] p-2.5 text-[10px] font-mono leading-relaxed whitespace-pre-wrap break-words">
                          {higgsfieldCliPack.photoshootCmd}
                        </pre>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={openStudioDrawer === 'checklist'}
                    onClick={() => {
                      triggerHaptic('tap');
                      setOpenStudioDrawer((prev) => (prev === 'checklist' ? null : 'checklist'));
                    }}
                    className="w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                        Scenes &amp; Presets
                      </span>
                      {openStudioDrawer !== 'checklist' && (
                        <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words tabular-nums">
                          {activeScenes.length}/{FEATURE_CATALOG.length} selected · {totalDurationSec.toFixed(0)}s total
                        </span>
                      )}
                    </span>
                    <span className="flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      <span>{openStudioDrawer === 'checklist' ? 'Hide' : 'Pick'}</span>
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${openStudioDrawer === 'checklist' ? 'rotate-180' : ''}`}
                      />
                    </span>
                  </button>

                  {openStudioDrawer === 'checklist' && (
                    <div className="p-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-2.5">
                      <div className="grid grid-cols-3 gap-1.5">
                        {PROMO_PRESETS.map((preset) => {
                          const isMatch =
                            preset.features.length === selectedFeatures.length &&
                            preset.features.every((id) => selectedFeatures.includes(id));
                          return (
                            <button
                              key={preset.id}
                              type="button"
                              disabled={exporting}
                              onClick={() => applyPreset(preset.features)}
                              className={`min-h-[34px] px-1.5 py-1 rounded-lg text-[10.5px] font-semibold leading-tight text-center break-words transition-colors ${
                                isMatch
                                  ? 'bg-[#08246B] text-white'
                                  : 'bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                              }`}
                            >
                              {preset.label}
                            </button>
                          );
                        })}
                      </div>

                      <div className="grid grid-cols-2 gap-1.5">
                        {FEATURE_CATALOG.map((feat) => {
                          const checked = selectedFeatures.includes(feat.id);
                          return (
                            <button
                              key={feat.id}
                              type="button"
                              aria-pressed={checked}
                              disabled={exporting}
                              onClick={() => toggleFeature(feat.id)}
                              className={`min-h-[36px] px-2.5 py-1.5 rounded-lg text-[11px] font-semibold flex items-center justify-between gap-1.5 text-left transition-colors border ${
                                checked
                                  ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00]/50 text-[#08246B] dark:text-white'
                                  : 'bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] opacity-75 hover:opacity-100'
                              }`}
                            >
                              <span className="leading-snug break-words">{feat.shortTitle}</span>
                              <span
                                className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                                  checked
                                    ? 'bg-[#FF6A00] text-white'
                                    : 'bg-[#DDE4EA] dark:bg-[var(--dark-border)] text-transparent'
                                }`}
                              >
                                <Check size={11} strokeWidth={3} />
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Collapsible On-Screen Copy (Hook, CTA & Channel — collapsed by default) */}
              <div className="pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]">
                <div className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={openStudioDrawer === 'copy'}
                    onClick={() => {
                      triggerHaptic('tap');
                      setOpenStudioDrawer((prev) => (prev === 'copy' ? null : 'copy'));
                    }}
                    className="w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                        Hook, CTA &amp; Channel
                      </span>
                      {openStudioDrawer !== 'copy' && (
                        <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                          {headline || 'Opening hook'} · {socialHandle || '@handle'}
                        </span>
                      )}
                    </span>
                    <span className="flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      <span>{openStudioDrawer === 'copy' ? 'Hide' : 'Edit'}</span>
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${openStudioDrawer === 'copy' ? 'rotate-180' : ''}`}
                      />
                    </span>
                  </button>

                  {openStudioDrawer === 'copy' && (
                    <div className="p-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-2.5">
                      <div className="space-y-1">
                        <label
                          htmlFor="promo-headline"
                          className="block text-xs font-semibold text-[#08246B] dark:text-white"
                        >
                          Opening Hook Headline
                        </label>
                        <input
                          id="promo-headline"
                          type="text"
                          maxLength={80}
                          disabled={exporting}
                          value={headline}
                          onChange={(e) => setHeadline(e.target.value)}
                          className="w-full min-h-[40px] px-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label
                            htmlFor="promo-cta"
                            className="block text-xs font-semibold text-[#08246B] dark:text-white"
                          >
                            CTA Button Text
                          </label>
                          <input
                            id="promo-cta"
                            type="text"
                            maxLength={48}
                            disabled={exporting}
                            value={ctaText}
                            onChange={(e) => setCtaText(e.target.value)}
                            className="w-full min-h-[40px] px-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label
                            htmlFor="promo-handle"
                            className="block text-xs font-semibold text-[#08246B] dark:text-white"
                          >
                            Channel Handle
                          </label>
                          <input
                            id="promo-handle"
                            type="text"
                            maxLength={48}
                            disabled={exporting}
                            value={socialHandle}
                            onChange={(e) => setSocialHandle(e.target.value)}
                            className="w-full min-h-[40px] px-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Collapsible Watch Reference Video -> Auto Storyboard */}
                <div className="mt-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={openStudioDrawer === 'reference'}
                    onClick={() => {
                      triggerHaptic('tap');
                      setOpenStudioDrawer((prev) => (prev === 'reference' ? null : 'reference'));
                    }}
                    className="w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5">
                        <Sparkles size={13} className="text-[#FF6A00] shrink-0" />
                        Watch Reference Video → Storyboard
                      </span>
                      {openStudioDrawer !== 'reference' && (
                        <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug truncate">
                          Upload a reference clip to extract keyframes, pacing &amp; scripts
                        </span>
                      )}
                    </span>
                    <span className="flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      <span>{openStudioDrawer === 'reference' ? 'Hide' : 'Open'}</span>
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${openStudioDrawer === 'reference' ? 'rotate-180' : ''}`}
                      />
                    </span>
                  </button>

                  {openStudioDrawer === 'reference' && (
                    <div className="p-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-3">
                      <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-relaxed">
                        Upload any short promo or app recording (`.mp4`, `.mov`, `.webm`). Smart scene detection extracts key frames and builds a matching storyboard + voiceover scripts for Call Analyzer - ETH.
                      </p>

                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          id="promo-ref-video-input"
                          type="file"
                          accept="video/mp4,video/quicktime,video/webm,.mp4,.mov,.webm"
                          className="hidden"
                          disabled={refAnalyzing || exporting}
                          onChange={(e) => {
                            const f = e.target.files?.[0] ?? null;
                            e.target.value = '';
                            if (!f) return;
                            setRefFile(f);
                            setRefResult(null);
                            setRefExtracted(null);
                            setRefError(null);
                          }}
                        />
                        <label
                          htmlFor="promo-ref-video-input"
                          className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] text-[#08246B] dark:text-white hover:border-[#FF6A00] transition-colors ${
                            refAnalyzing || exporting ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
                          }`}
                        >
                          <Upload size={13} className="text-[#FF6A00]" />
                          <span className="truncate max-w-[180px]">
                            {refFile ? refFile.name : 'Choose Video Clip'}
                          </span>
                        </label>

                        <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                          {(
                            [
                              { id: 'both', label: 'EN + AM' },
                              { id: 'en', label: 'EN' },
                              { id: 'am', label: 'AM' },
                            ] as const
                          ).map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              disabled={refAnalyzing}
                              onClick={() => setRefLang(item.id)}
                              className={`min-h-[30px] px-2 rounded-md text-[11px] font-semibold transition-colors ${
                                refLang === item.id
                                  ? 'bg-[#08246B] text-white'
                                  : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                              }`}
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <input
                          type="text"
                          value={refGoal}
                          onChange={(e) => setRefGoal(e.target.value)}
                          maxLength={240}
                          disabled={refAnalyzing}
                          placeholder="Optional focus (e.g. Copy hook pace, highlight Dual-SIM Birr savings & APK)"
                          className="w-full min-h-[38px] px-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                        />
                      </div>

                      <button
                        type="button"
                        disabled={!refFile || refAnalyzing || exporting}
                        onClick={() => void handleAnalyzeReferenceVideo()}
                        className="w-full min-h-[38px] px-3.5 py-2 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white inline-flex items-center justify-center gap-2 transition-colors"
                      >
                        {refAnalyzing ? (
                          <>
                            <Loader2 size={14} className="animate-spin" />
                            <span>{refStatusText || `Analyzing (${refProgressPct}%)`}</span>
                          </>
                        ) : (
                          <>
                            <Sparkles size={14} />
                            <span>Analyze Video Frames</span>
                          </>
                        )}
                      </button>

                      {refAnalyzing && (
                        <div className="w-full h-1.5 rounded-full bg-[#E5E7EB] dark:bg-[var(--dark-canvas)] overflow-hidden">
                          <div
                            className="h-full bg-[#FF6A00] transition-all duration-200 rounded-full"
                            style={{ width: `${refProgressPct}%` }}
                          />
                        </div>
                      )}

                      {refError && (
                        <p className="text-xs text-[#DC2626] dark:text-[#FCA5A5] rounded-lg bg-[#FEF2F2] dark:bg-[#EF4444]/10 border border-[#EF4444]/30 px-2.5 py-2">
                          {refError}
                        </p>
                      )}

                      {refExtracted && refExtracted.frames.length > 0 && (
                        <div className="space-y-1">
                          <p className="text-[10px] font-mono text-[#64748B] dark:text-[var(--dark-text-muted)]">
                            {refExtracted.frames.length} deduplicated scenes from {refExtracted.durationSec}s clip
                          </p>
                          <div className="flex gap-1.5 overflow-x-auto pb-1">
                            {refExtracted.frames.map((fr, idx) => (
                              <div key={`${fr.timestampSec}-${idx}`} className="shrink-0 space-y-0.5">
                                <img
                                  src={fr.previewDataUrl}
                                  alt={`Frame ${idx + 1} at ${fr.timestampSec}s`}
                                  className="w-14 h-20 object-cover rounded-md border border-[#DDE4EA] dark:border-[var(--dark-border)]"
                                />
                                <p className="text-[9px] font-mono text-center text-[#64748B] dark:text-[var(--dark-text-muted)]">
                                  {fr.timestampSec}s
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {refResult && (
                        <div className="rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/25 p-3 space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span className="text-xs font-bold text-[#08246B] dark:text-white">
                              Storyboard Ready
                            </span>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white">
                              {refResult.recommendedMode} · {refResult.recommendedPalette} · {refResult.recommendedAspect}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#08246B] dark:text-white leading-snug">
                            <span className="font-semibold">Hook:</span> {refResult.hookHeadline}
                          </p>
                          <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug">
                            {refResult.summary}
                          </p>
                          {refResult.shots.length > 0 && (
                            <div className="space-y-1 max-h-40 overflow-y-auto pr-0.5">
                              {refResult.shots.map((sh, i) => (
                                <div
                                  key={`${sh.timestampLabel}-${i}`}
                                  className="rounded-lg bg-white/90 dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-1.5 text-[11px]"
                                >
                                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-[#FF6A00]">
                                    <span>{sh.timestampLabel}</span>
                                    <span>→ {sh.mappedSceneId}</span>
                                  </div>
                                  <p className="text-[#08246B] dark:text-white font-medium leading-snug">
                                    {sh.visualCue}
                                  </p>
                                  {(sh.voiceoverEn || sh.voiceoverAm) && (
                                    <p className="text-[10px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] mt-0.5 leading-snug">
                                      {sh.voiceoverEn || sh.voiceoverAm}
                                    </p>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                          <button
                            type="button"
                            onClick={handleApplyReferenceStoryboard}
                            className="w-full min-h-[38px] px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-xs font-semibold text-white inline-flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <Check size={14} />
                            <span>Apply Storyboard to Studio &amp; Audio</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: VISUALS, FORMAT, CAPTIONS & END-CARD QR */}
          {studioTab === 'visuals' && (
            <div className="space-y-4">
              {/* Real App Screen Media (Optional Screenshot / Screen Recording) */}
              <div className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] p-3 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5">
                      <ImageIcon size={13} className="text-[#FF6A00] shrink-0" />
                      Real App Screen (Photo / Recording)
                    </span>
                    <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] mt-0.5 leading-snug">
                      Use 1 continuous recording or assign a separate phone clip per scene aligned to exact script times.
                    </p>
                  </div>
                  <span className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] whitespace-nowrap shrink-0">
                    {activePerSceneClipCount}/{recordableSceneCount} scenes
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    disabled={exporting}
                    onClick={() => {
                      triggerHaptic('tap');
                      setOpenStageDrawer('screens');
                    }}
                    className="min-h-[36px] px-2.5 py-1.5 rounded-lg bg-[#FF6A00] hover:bg-[#e55f00] text-white text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
                  >
                    <Video size={13} />
                    Per-Scene Manager
                  </button>
                  <button
                    type="button"
                    disabled={exporting}
                    onClick={() => {
                      triggerHaptic('tap');
                      realScreenInputRef.current?.click();
                    }}
                    className="min-h-[36px] px-2.5 py-1.5 rounded-lg border border-[#CBD5E1] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#FF6A00] text-[11px] font-semibold text-[#08246B] dark:text-white inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
                  >
                    <Upload size={13} className="text-[#FF6A00]" />
                    {realScreenName ? 'Replace Full Video' : '1 Full Video'}
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  {realScreenName && (
                    <button
                      type="button"
                      disabled={exporting}
                      onClick={() => {
                        triggerHaptic('tap');
                        setRealScreenEnabled((v) => !v);
                      }}
                      className={`flex-1 min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                        realScreenEnabled
                          ? 'bg-[#FF6A00] text-white'
                          : 'bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                      }`}
                    >
                      {realScreenEnabled ? 'Walkthrough Active' : 'Walkthrough Paused'}
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={exporting}
                    onClick={() => {
                      triggerHaptic('tap');
                      setRealScreenMaskPrivacy((v) => !v);
                    }}
                    className={`${realScreenName ? '' : 'flex-1'} min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-semibold inline-flex items-center justify-center gap-1 transition-colors ${
                      realScreenMaskPrivacy
                        ? 'bg-[#08246B] text-white'
                        : 'bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)]'
                    }`}
                  >
                    <Shield size={12} />
                    Mask Top Contact
                  </button>
                </div>
              </div>

              {/* Format & Resolution */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                    Aspect Ratio &amp; Quality
                  </span>
                  <span className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    {aspectCfg.width}×{aspectCfg.height}
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                  {(['19.5:9', '9:16', '1:1', '16:9'] as const).map((k) => (
                    <button
                      key={k}
                      type="button"
                      disabled={exporting}
                      onClick={() => {
                        triggerHaptic('tap');
                        setAspect(k);
                      }}
                      className={`min-h-[36px] px-1.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                        aspect === k
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      {ASPECT_CONFIG[k].shortLabel}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                  {(
                    [
                      { key: '720p', label: '720p Fast (Mobile)' },
                      { key: '1080p', label: '1080p Full HD' },
                    ] as const
                  ).map((q) => (
                    <button
                      key={q.key}
                      type="button"
                      disabled={exporting}
                      onClick={() => {
                        triggerHaptic('tap');
                        setExportQuality(q.key);
                      }}
                      className={`min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${
                        exportQuality === q.key
                          ? 'bg-[#08246B] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      {q.label}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  Best for: {aspectCfg.platformHint}
                </p>
              </div>

              {/* Color Theme */}
              <div className="pt-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-1.5">
                <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                  Color Theme
                </span>
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                  {(['navy', 'obsidian', 'bright'] as const).map((pk) => (
                    <button
                      key={pk}
                      type="button"
                      disabled={exporting}
                      onClick={() => {
                        triggerHaptic('tap');
                        setPaletteKey(pk);
                      }}
                      className={`min-h-[36px] px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                        paletteKey === pk
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      {PALETTES[pk].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Burned-In Captions */}
              <div className="pt-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                    Burned-In Captions
                  </span>
                  <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    {captionMode === 'off' ? 'Off by default' : 'Synced to scenes'}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                  {(
                    [
                      { id: 'off', label: 'Off' },
                      { id: 'en', label: 'English' },
                      { id: 'am', label: 'አማርኛ' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={exporting}
                      onClick={() => {
                        triggerHaptic('tap');
                        setCaptionMode(opt.id);
                      }}
                      className={`min-h-[36px] px-2 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                        captionMode === opt.id
                          ? 'bg-[#FF6A00] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scannable End-Card QR */}
              <div className="pt-3.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5">
                      <QrCode size={13} className="text-[#FF6A00]" />
                      Scannable QR on End Card
                    </span>
                    <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      Shown on closing screen
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={showEndCardQr}
                    disabled={exporting}
                    onClick={() => {
                      triggerHaptic('tap');
                      setShowEndCardQr((v) => !v);
                    }}
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                      showEndCardQr ? 'bg-[#FF6A00]' : 'bg-[#CBD5E1] dark:bg-[var(--dark-border)]'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        showEndCardQr ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {showEndCardQr && (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="promo-qr-url"
                        className="text-[11px] font-semibold text-[#08246B] dark:text-white"
                      >
                        Download / QR Link (https://)
                      </label>
                      <button
                        type="button"
                        disabled={exporting}
                        onClick={() => {
                          const lastScene = activeScenes[activeScenes.length - 1];
                          if (lastScene) {
                            triggerHaptic('tap');
                            setPlaying(false);
                            handleSeek(lastScene.startSec + lastScene.durationSec * 0.72);
                          }
                        }}
                        className="text-[11px] font-semibold text-[#FF6A00] hover:underline whitespace-nowrap"
                      >
                        Preview End Card
                      </button>
                    </div>
                    <input
                      id="promo-qr-url"
                      type="url"
                      maxLength={240}
                      disabled={exporting}
                      value={ctaUrl}
                      onChange={(e) => setCtaUrl(e.target.value)}
                      placeholder={APP_TELEGRAM_URL}
                      className="w-full min-h-[38px] px-3 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-mono text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00]"
                    />
                    {!safeQrUrl && (
                      <p className="text-[11px] text-[#DC2626] dark:text-[#F28B82]">
                        Enter a valid https:// link (for example, {APP_TELEGRAM_URL}) to render the QR code.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: AUDIO STUDIO (kept mounted so voice scripts, clips & active generation persist across tab switches) */}
          <div className={studioTab === 'audio' ? 'block' : 'hidden'}>
            <PromoAudioPanel
              embedded
              active={studioTab === 'audio'}
              uiSfxEnabled={uiSfxEnabled}
              onUiSfxEnabledChange={setUiSfxEnabled}
              disabled={exporting}
              selectedFeatureIds={activeSceneIds}
              scenes={activeScenes.map((sc) => ({
                id: sc.id,
                indexLabel: sc.indexLabel,
                shortTitle: sc.shortTitle,
              }))}
              onJumpToScene={(sceneId) => {
                const target = activeScenes.find((sc) => sc.id === sceneId);
                if (target) {
                  setPlaying(false);
                  handleSeek(
                    Math.min(target.endSec - 0.05, target.startSec + Math.min(target.durationSec * 0.42, 1.35)),
                  );
                }
              }}
              videoDurationSec={totalDurationSec}
              musicPreset={musicPreset}
              onMusicPresetChange={setMusicPreset}
              customMusicName={customMusicName}
              onCustomMusicLoaded={(buf, name) => {
                setCustomMusicBuffer(buf);
                setCustomMusicName(name);
              }}
              onClearCustomMusic={() => {
                setCustomMusicBuffer(null);
                setCustomMusicName(null);
                if (musicPreset === 'custom') setMusicPreset('none');
              }}
              musicVolume={musicVolume}
              onMusicVolumeChange={setMusicVolume}
              autoDuck={autoDuck}
              onAutoDuckChange={setAutoDuck}
              syncVideoToVoice={syncVideoToVoice}
              onSyncVideoToVoiceChange={setSyncVideoToVoice}
              isSceneSyncedVoice={isSceneSyncedVoice}
              narrationBuffer={narrationBuffer}
              narrationLabel={narrationLabel}
              onNarrationLoaded={(buf, label, _blob, sceneClips) => {
                ensurePreviewAudioUnlocked();
                pendingRestartOnMixRef.current = true;
                setNarrationBuffer(buf);
                setNarrationLabel(label);
                setSceneNarrationClips(sceneClips ?? null);
                setPreviewMuted(false);
                timeRef.current = 0;
                setCurrentTimeSec(0);
                setPlaying(false);
              }}
              onClearNarration={() => {
                setNarrationBuffer(null);
                setNarrationLabel(null);
                setSceneNarrationClips(null);
              }}
              narrationVolume={narrationVolume}
              onNarrationVolumeChange={setNarrationVolume}
              onCaptionScriptsChange={setLiveCaptionScripts}
              analyzedScripts={analyzedAudioScripts}
              onNotify={showNotice}
            />
          </div>

          {/* TAB 4: EXPORT, COVERS & SOCIAL CAPTION KIT */}
          {studioTab === 'export' && (
            <div className="space-y-4">
              {/* Quiet unboxed summary of active render configuration */}
              <div className="text-xs text-[#4B5563] dark:text-[var(--dark-text-secondary)] flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-semibold text-[#08246B] dark:text-white">
                  {contentType === 'story'
                    ? activeStory.title
                    : contentType === 'shotcraft'
                      ? activeShotCraftPack.title
                      : contentType === 'explainer'
                        ? activeExplainerPack.title
                        : contentType === 'higgsfield'
                          ? activeHiggsfieldPack.title
                          : `Feature Tour (${activeScenes.length})`}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {aspect} {exportQuality}
                </span>
                <span aria-hidden="true">·</span>
                <span>{captionMode === 'off' ? 'No Captions' : captionMode === 'am' ? 'CC አማርኛ' : 'CC English'}</span>
                {narrationBuffer && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Voice {narrationBuffer.duration.toFixed(0)}s</span>
                  </>
                )}
                {uiSfxEnabled && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>UI SFX</span>
                  </>
                )}
                {showEndCardQr && qrMatrix && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>End QR</span>
                  </>
                )}
              </div>

              {/* Primary Video Export */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={exporting}
                    onClick={() => void handleExportVideo()}
                    className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-70 text-xs font-semibold text-white flex items-center justify-center gap-2 transition-colors"
                  >
                    <Download size={15} />
                    {exporting
                      ? `${exportStageLabel} (${exportProgress}%)`
                      : `Export ${totalDurationSec.toFixed(0)}s Video (${aspect})`}
                  </button>

                  {exporting && (
                    <button
                      type="button"
                      onClick={handleCancelExport}
                      aria-label="Cancel video export"
                      className="min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] inline-flex items-center gap-1 transition-colors"
                    >
                      <X size={14} />
                      Cancel
                    </button>
                  )}
                </div>

                <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                  MP4 export ({exportQuality === '720p' ? '720p · 24fps' : '1080p · 30fps'}
                  {hasActiveAudio ? ' · Mixed Audio' : ''}). Switch to Feature Tour → Quick Reel (15s) for ~2.5 MB.
                </p>

                {exportError && (
                  <div className="rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 px-3 py-2 text-xs text-[#DC2626] dark:text-[#F28B82]">
                    {exportError}
                  </div>
                )}

                {readyExport && (
                  <div
                    ref={readyCardRef}
                    className="rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#08246B] dark:text-white leading-snug break-all">
                        {readyExport.filename}
                      </span>
                      <span className="font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0">
                        {readyExport.sizeLabel}
                      </span>
                    </div>

                    {readyExport.kind === 'video' ? (
                      <video
                        src={readyExport.url}
                        controls
                        playsInline
                        loop
                        className="w-full max-h-48 rounded-lg bg-black"
                      />
                    ) : (
                      <img
                        src={readyExport.url}
                        alt="Exported promo poster preview"
                        className="w-full max-h-44 object-contain rounded-lg bg-[#0B0D12]"
                      />
                    )}

                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={readyExport.url}
                        download={readyExport.filename}
                        onClick={(e) => {
                          if (isNativeCapacitor()) {
                            e.preventDefault();
                            void deliverExportBlob(readyExport, false);
                          }
                        }}
                        className="min-h-[40px] px-3 py-2 rounded-lg bg-[#08246B] hover:bg-[#0B308E] text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Download size={14} />
                        {readyExport.kind === 'video' ? 'Save Video' : 'Save PNG'}
                      </a>
                      <button
                        type="button"
                        onClick={() => void handleShareReadyExport()}
                        className="min-h-[40px] px-3 py-2 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Share2 size={14} className="text-[#FF6A00]" />
                        Share
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Collapsible Cover Poster PNG */}
              <div className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden">
                <button
                  type="button"
                  aria-expanded={openStudioDrawer === 'covers'}
                  onClick={() => {
                    triggerHaptic('tap');
                    setOpenStudioDrawer((prev) => (prev === 'covers' ? null : 'covers'));
                  }}
                  className="w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                      Cover Poster PNG
                    </span>
                    {openStudioDrawer !== 'covers' && (
                      <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                        Hero cover &amp; current frame
                      </span>
                    )}
                  </span>
                  <span className="flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    <span>{openStudioDrawer === 'covers' ? 'Hide' : 'Open'}</span>
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${openStudioDrawer === 'covers' ? 'rotate-180' : ''}`}
                    />
                  </span>
                </button>

                {openStudioDrawer === 'covers' && (
                  <div className="p-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={exporting}
                      onClick={() => void handleDownloadPoster('hero')}
                      className="min-h-[40px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-50 flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
                    >
                      <Camera size={14} className="text-[#FF6A00] shrink-0" />
                      Hero Cover
                    </button>

                    <button
                      type="button"
                      disabled={exporting}
                      onClick={() => void handleDownloadPoster('current')}
                      className="min-h-[40px] px-3 py-2 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs font-semibold text-[#08246B] dark:text-white hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] disabled:opacity-50 flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors"
                    >
                      <Camera size={14} className="text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0" />
                      Current Frame
                    </button>
                  </div>
                )}
              </div>

              {/* Collapsible Ready-to-Post Social Caption & Hashtags */}
              <div className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden">
                <button
                  type="button"
                  aria-expanded={openStudioDrawer === 'social_caption'}
                  onClick={() => {
                    triggerHaptic('tap');
                    setOpenStudioDrawer((prev) =>
                      prev === 'social_caption' ? null : 'social_caption',
                    );
                  }}
                  className="w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                      Social Caption &amp; Hashtags
                    </span>
                    {openStudioDrawer !== 'social_caption' && (
                      <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                        {socialCaptionLang === 'both' ? 'AM+EN' : socialCaptionLang === 'am' ? 'አማርኛ' : 'English'} ready to copy
                      </span>
                    )}
                  </span>
                  <span className="flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    <span>{openStudioDrawer === 'social_caption' ? 'Hide' : 'Open'}</span>
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${openStudioDrawer === 'social_caption' ? 'rotate-180' : ''}`}
                    />
                  </span>
                </button>

                {openStudioDrawer === 'social_caption' && (
                  <div className="p-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-2.5">
                    <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                      {(
                        [
                          { id: 'both', label: 'AM+EN' },
                          { id: 'am', label: 'አማርኛ' },
                          { id: 'en', label: 'EN' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            triggerHaptic('tap');
                            setSocialCaptionLang(opt.id);
                          }}
                          className={`min-h-[32px] px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${
                            socialCaptionLang === opt.id
                              ? 'bg-[#08246B] text-white'
                              : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    <textarea
                      readOnly
                      aria-label="Ready-to-post social media caption and hashtags"
                      rows={5}
                      value={socialPostCaption}
                      className="w-full p-2.5 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] leading-relaxed text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00] resize-none"
                    />

                    <button
                      type="button"
                      onClick={() => void handleCopySocialCaption()}
                      className="w-full min-h-[40px] px-3.5 py-2 rounded-xl bg-[#08246B] hover:bg-[#0B308E] text-xs font-semibold text-white flex items-center justify-center gap-1.5 transition-colors"
                    >
                      {copiedSocialCaption ? <Check size={14} /> : <Copy size={14} />}
                      {copiedSocialCaption ? 'Copied Caption & Hashtags' : 'Copy Caption & Hashtags'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Compact Step Footer on Tabs 1–3 */}
          {studioTab !== 'export' && (
            <div className="pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={exporting}
                onClick={() => {
                  triggerHaptic('tap');
                  setStudioTab('export');
                  void handleExportVideo();
                }}
                className="min-h-[38px] px-3 py-1.5 rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-xs font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1.5 whitespace-nowrap transition-colors disabled:opacity-50"
              >
                <Download size={13} className="text-[#FF6A00]" />
                {exporting ? `Exporting (${exportProgress}%)` : `Export ${totalDurationSec.toFixed(0)}s`}
              </button>

              <button
                type="button"
                onClick={() => {
                  triggerHaptic('tap');
                  const nextMap: Record<Exclude<StudioTabKey, 'export'>, StudioTabKey> = {
                    story: 'visuals',
                    visuals: 'audio',
                    audio: 'export',
                  };
                  setStudioTab(nextMap[studioTab]);
                }}
                className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#08246B] hover:bg-[#0B308E] text-xs font-semibold text-white inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
              >
                <span>
                  {studioTab === 'story'
                    ? 'Next: Visuals'
                    : studioTab === 'visuals'
                      ? 'Next: Audio'
                      : 'Next: Export'}
                </span>
                <ArrowRight size={13} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
