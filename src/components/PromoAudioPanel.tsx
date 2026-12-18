import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Globe,
  Loader2,
  Mic,
  Music,
  Pause,
  Play,
  RefreshCw,
  Server,
  Sliders,
  Square,
  Trash2,
  Upload,
  Users,
  Volume2,
} from 'lucide-react';
import { CustomSelect } from '@/src/components/CustomSelect';
import { FlaticonIcon } from '@/src/components/FlaticonIcon';
import {
  clearConfiguredApiBaseUrl,
  getConfiguredApiBaseUrl,
  isStaticOnlyClient,
  resolveApiUrl,
  setConfiguredApiBaseUrl,
  testApiServerHealth,
  type ApiServerHealthResult,
} from '@/src/lib/apiBase';
import { auth } from '@/src/lib/firebase';
import { triggerHaptic } from '@/src/lib/haptics';
import {
  AMHARIC_DELIVERY_STYLES,
  buildAmharicSsml,
  convertAmharicNumbersAndAcronymsToFidel,
  polishAmharicForExpressiveTts,
  type AmharicDeliveryStyle,
} from '@/src/lib/amharicTtsPolish';
import {
  ADDIS_LANGUAGES,
  EASYVOICE_SPEEDS,
  EASYVOICE_VOICES,
  ELEVENLABS_FALLBACK_VOICES,
  ELEVENLABS_MODELS,
  ENGLISH_NARRATION_STYLES,
  ENGLISH_VOICES,
  PROMO_MUSIC_PRESETS,
  PROMO_SCENE_VOICE_LEAD_IN_SEC,
  audioBufferToWavBlob,
  buildAutoPromoScript,
  buildInteractiveEnglishSceneScripts,
  computeSyncedSceneDuration,
  concatAudioBuffers,
  decodeAudioBlobToBuffer,
  parseSceneScriptLines,
  renderScheduledNarrationTrack,
  splitScriptIntoTtsChunks,
  trimAudioBufferSilence,
  type AddisLanguageCode,
  type AddisVoiceOption,
  type EasyVoiceId,
  type ElevenLabsModelId,
  type ElevenLabsVoiceOption,
  type EnglishNarrationMode,
  type EnglishNarrationStyleId,
  type EnglishTtsProvider,
  type EnglishVoiceName,
  type PromoMusicPresetId,
  type ScheduledNarrationClip,
} from '@/src/lib/promoAudio';

type VoiceSourceTab = 'english' | 'addis' | 'mic' | 'upload';

export interface PromoAudioSceneMeta {
  id: string;
  indexLabel: string;
  shortTitle: string;
}

export interface PromoAudioPanelProps {
  disabled: boolean;
  /** When true, renders directly inside the Audio studio tab without an outer collapsible accordion */
  embedded?: boolean;
  /** Controls lazy loading of cloud voices when embedded inside a tab */
  active?: boolean;
  uiSfxEnabled?: boolean;
  onUiSfxEnabledChange?: (val: boolean) => void;
  selectedFeatureIds: string[];
  scenes?: PromoAudioSceneMeta[];
  onJumpToScene?: (sceneId: string) => void;
  videoDurationSec: number;
  musicPreset: PromoMusicPresetId;
  onMusicPresetChange: (preset: PromoMusicPresetId) => void;
  customMusicName: string | null;
  onCustomMusicLoaded: (buffer: AudioBuffer, name: string) => void;
  onClearCustomMusic: () => void;
  musicVolume: number;
  onMusicVolumeChange: (val: number) => void;
  autoDuck: boolean;
  onAutoDuckChange: (val: boolean) => void;
  syncVideoToVoice: boolean;
  onSyncVideoToVoiceChange: (val: boolean) => void;
  isSceneSyncedVoice: boolean;
  narrationBuffer: AudioBuffer | null;
  narrationLabel: string | null;
  onNarrationLoaded: (
    buffer: AudioBuffer,
    label: string,
    audioBlob: Blob,
    sceneClips?: Record<string, AudioBuffer> | null,
  ) => void;
  onClearNarration: () => void;
  narrationVolume: number;
  onNarrationVolumeChange: (val: number) => void;
  onCaptionScriptsChange?: (scripts: {
    en: Record<string, string>;
    am: Record<string, string>;
  }) => void;
  analyzedScripts?: {
    version: number;
    en: Record<string, string>;
    am: Record<string, string>;
  } | null;
  onNotify: (msg: string, haptic?: 'success' | false) => void;
}

export function PromoAudioPanel({
  disabled,
  embedded = false,
  active = true,
  uiSfxEnabled,
  onUiSfxEnabledChange,
  selectedFeatureIds,
  scenes,
  onJumpToScene,
  videoDurationSec,
  musicPreset,
  onMusicPresetChange,
  customMusicName,
  onCustomMusicLoaded,
  onClearCustomMusic,
  musicVolume,
  onMusicVolumeChange,
  autoDuck,
  onAutoDuckChange,
  syncVideoToVoice,
  onSyncVideoToVoiceChange,
  isSceneSyncedVoice,
  narrationBuffer,
  narrationLabel,
  onNarrationLoaded,
  onClearNarration,
  narrationVolume,
  onNarrationVolumeChange,
  onCaptionScriptsChange,
  analyzedScripts,
  onNotify,
}: PromoAudioPanelProps) {
  const [open, setOpen] = useState(false);
  const [audioSection, setAudioSection] = useState<'voice' | 'music'>('voice');
  const [openAudioDrawer, setOpenAudioDrawer] = useState<'api' | 'voice_config' | 'scripts' | null>(
    () => (isStaticOnlyClient() && !getConfiguredApiBaseUrl() ? 'api' : null),
  );
  const [openEnglishSceneId, setOpenEnglishSceneId] = useState<string | null>(null);
  const [openAmharicSceneId, setOpenAmharicSceneId] = useState<string | null>(null);
  const [amharicFullEditor, setAmharicFullEditor] = useState(false);
  const [showAmharicTools, setShowAmharicTools] = useState(false);
  const [voiceTab, setVoiceTab] = useState<VoiceSourceTab>('english');
  const isPanelActive = embedded ? active : open;
  const [addisLang, setAddisLang] = useState<AddisLanguageCode>('am');
  const [voices, setVoices] = useState<AddisVoiceOption[]>([
    { id: 'am-hamen', name: 'Hamen (Amharic)', language: 'am' },
  ]);
  const [voiceId, setVoiceId] = useState<string>('am-hamen');
  const [addisConfigured, setAddisConfigured] = useState<boolean | null>(null);
  const [loadingVoices, setLoadingVoices] = useState(false);
  const [generatingVoice, setGeneratingVoice] = useState(false);
  const [generatingSeconds, setGeneratingSeconds] = useState(0);
  const [generatingPart, setGeneratingPart] = useState<{
    current: number;
    total: number;
    kind: 'Scene' | 'Part';
  } | null>(null);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [voiceErrorReport, setVoiceErrorReport] = useState<string | null>(null);
  const [showErrorReport, setShowErrorReport] = useState(false);
  const [copiedErrorReport, setCopiedErrorReport] = useState(false);
  const [scriptLang, setScriptLang] = useState<'am' | 'en'>('am');
  const scriptManuallyEditedRef = useRef(false);
  const [scriptText, setScriptText] = useState<string>(() =>
    buildAutoPromoScript(selectedFeatureIds, 'am'),
  );
  const [amharicProvider, setAmharicProvider] = useState<'addis' | 'elevenlabs'>('addis');
  const [amharicDeliveryStyle, setAmharicDeliveryStyle] = useState<AmharicDeliveryStyle>('expressive');
  const [amharicStability, setAmharicStability] = useState<number>(0.36);
  const [copiedSsml, setCopiedSsml] = useState<boolean>(false);
  const addisTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  // Interactive English Narrator state (ElevenLabs + EasyVoice Kokoro-82M + Gemini 3.8 TTS)
  const [englishProvider, setEnglishProvider] = useState<EnglishTtsProvider>('elevenlabs');
  const [easyVoiceConfigured, setEasyVoiceConfigured] = useState<boolean | null>(null);
  const [elevenLabsConfigured, setElevenLabsConfigured] = useState<boolean | null>(null);
  const [elevenLabsVoices, setElevenLabsVoices] = useState<ElevenLabsVoiceOption[]>(() => [
    ...ELEVENLABS_FALLBACK_VOICES,
  ]);
  const [elevenLabsVoiceA, setElevenLabsVoiceA] = useState<string>(ELEVENLABS_FALLBACK_VOICES[0].id);
  const [elevenLabsVoiceB, setElevenLabsVoiceB] = useState<string>(ELEVENLABS_FALLBACK_VOICES[1].id);
  const [elevenLabsModelId, setElevenLabsModelId] = useState<ElevenLabsModelId>('eleven_flash_v2_5');
  const [loadingElevenLabsVoices, setLoadingElevenLabsVoices] = useState(false);
  const [englishMode, setEnglishMode] = useState<EnglishNarrationMode>('duo');
  const [englishVoiceA, setEnglishVoiceA] = useState<EnglishVoiceName>('Kore');
  const [englishVoiceB, setEnglishVoiceB] = useState<EnglishVoiceName>('Puck');
  const [englishStyleId, setEnglishStyleId] = useState<EnglishNarrationStyleId>('conversational');
  const [easyVoiceA, setEasyVoiceA] = useState<EasyVoiceId>('af_aoede');
  const [easyVoiceB, setEasyVoiceB] = useState<EasyVoiceId>('am_adam');
  const [easyVoiceSpeed, setEasyVoiceSpeed] = useState<string>('1.0');
  const [englishSceneScripts, setEnglishSceneScripts] = useState<Record<string, string>>(() =>
    buildInteractiveEnglishSceneScripts(selectedFeatureIds, 'duo'),
  );
  const [englishSceneClips, setEnglishSceneClips] = useState<Record<string, AudioBuffer>>({});
  const [regeneratingSceneId, setRegeneratingSceneId] = useState<string | null>(null);
  const [auditioningSceneId, setAuditioningSceneId] = useState<string | null>(null);
  const sceneAuditionAudioRef = useRef<HTMLAudioElement | null>(null);
  const sceneAuditionUrlRef = useRef<string | null>(null);
  const englishManuallyEditedRef = useRef<Set<string>>(new Set());

  // Backend Voice Server connection (required on Android APK / static hosts where local /api/* returns HTML)
  const staticOnlyClient = isStaticOnlyClient();
  const [apiBaseUrl, setApiBaseUrl] = useState<string>(() => getConfiguredApiBaseUrl());
  const [apiServerInput, setApiServerInput] = useState<string>(() => getConfiguredApiBaseUrl());
  const [testingApiServer, setTestingApiServer] = useState(false);
  const [apiServerResult, setApiServerResult] = useState<ApiServerHealthResult | null>(null);

  // Keep auto-generated Addis script aligned when switching stories/presets
  useEffect(() => {
    if (!scriptManuallyEditedRef.current) {
      setScriptText(buildAutoPromoScript(selectedFeatureIds, scriptLang));
    }
  }, [scriptLang, selectedFeatureIds]);

  // Keep interactive English scene scripts synced when switching story/preset/mode
  useEffect(() => {
    const defaults = buildInteractiveEnglishSceneScripts(selectedFeatureIds, englishMode);
    setEnglishSceneScripts((prev) => {
      const next: Record<string, string> = {};
      for (const id of selectedFeatureIds) {
        next[id] =
          englishManuallyEditedRef.current.has(id) && prev[id] !== undefined
            ? prev[id]
            : defaults[id];
      }
      return next;
    });
  }, [englishMode, selectedFeatureIds]);

  // Reset cached scene clips if parent clears narration
  useEffect(() => {
    if (!narrationBuffer) {
      setEnglishSceneClips({});
    }
  }, [narrationBuffer]);

  // Apply storyboard scripts generated from Reference Video Analyzer
  const lastAppliedAnalysisVersionRef = useRef<number>(0);
  useEffect(() => {
    if (!analyzedScripts || analyzedScripts.version <= lastAppliedAnalysisVersionRef.current) {
      return;
    }
    lastAppliedAnalysisVersionRef.current = analyzedScripts.version;

    const enEntries = Object.entries(analyzedScripts.en);
    if (enEntries.length > 0) {
      englishManuallyEditedRef.current = new Set([
        ...englishManuallyEditedRef.current,
        ...enEntries.map(([id]) => id),
      ]);
      setEnglishSceneScripts((prev) => ({
        ...prev,
        ...analyzedScripts.en,
      }));
    }

    const amEntries = Object.entries(analyzedScripts.am);
    if (amEntries.length > 0) {
      scriptManuallyEditedRef.current = true;
      setScriptText(
        amEntries.map(([sceneId, line]) => `[${sceneId}] ${line}`).join('\n'),
      );
    }
  }, [analyzedScripts]);

  // Sync live edited English & Amharic scene scripts up to PromoVideoStudio for burned-in captions
  useEffect(() => {
    if (!onCaptionScriptsChange) return;
    const amMap: Record<string, string> = {};
    if (scriptLang === 'am') {
      const parsedAm = parseSceneScriptLines(scriptText, selectedFeatureIds);
      if (parsedAm && parsedAm.length === selectedFeatureIds.length) {
        selectedFeatureIds.forEach((id, idx) => {
          amMap[id] = parsedAm[idx];
        });
      }
    }
    onCaptionScriptsChange({
      en: englishSceneScripts,
      am: amMap,
    });
  }, [englishSceneScripts, onCaptionScriptsChange, scriptLang, scriptText, selectedFeatureIds]);

  // Mic recording state
  const [recordingMic, setRecordingMic] = useState(false);
  const [micSeconds, setMicSeconds] = useState(0);
  const micRecorderRef = useRef<MediaRecorder | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const micTimerRef = useRef<number | null>(null);

  // Voice-only quick preview playback
  const [previewingVoice, setPreviewingVoice] = useState(false);
  const voicePreviewAudioRef = useRef<HTMLAudioElement | null>(null);
  const voicePreviewUrlRef = useRef<string | null>(null);

  const musicFileRef = useRef<HTMLInputElement | null>(null);
  const voiceFileRef = useRef<HTMLInputElement | null>(null);

  const getBearerHeader = useCallback(async (): Promise<string | null> => {
    const user = auth.currentUser;
    if (!user) return null;
    try {
      const token = await user.getIdToken();
      return token ? `Bearer ${token}` : null;
    } catch {
      return null;
    }
  }, []);

  // Load Addis AI voices when panel opens or language changes
  useEffect(() => {
    if (!isPanelActive || voiceTab !== 'addis') return;
    let cancelled = false;
    const loadVoices = async () => {
      const bearer = await getBearerHeader();
      if (!bearer || cancelled) return;
      const needsRemoteBackend = staticOnlyClient && !apiBaseUrl;
      if (needsRemoteBackend) return;
      setLoadingVoices(true);
      try {
        const res = await fetch(
          resolveApiUrl(`/api/tts/addis/voices?language=${encodeURIComponent(addisLang)}`),
          {
            headers: { Authorization: bearer },
          },
        );
        const contentType = (res.headers.get('content-type') ?? '').toLowerCase();
        if (!res.ok || !contentType.includes('application/json') || cancelled) return;
        const data = (await res.json()) as {
          configured?: boolean;
          voices?: AddisVoiceOption[];
        };
        if (cancelled) return;
        if (typeof data.configured === 'boolean') {
          setAddisConfigured(data.configured);
        }
        if (Array.isArray(data.voices) && data.voices.length > 0) {
          setVoices(data.voices);
          setVoiceId((prev) =>
            data.voices?.some((v) => v.id === prev) ? prev : data.voices![0].id,
          );
        }
      } catch {
        // Keep fallback voice list silently
      } finally {
        if (!cancelled) setLoadingVoices(false);
      }
    };
    void loadVoices();
    return () => {
      cancelled = true;
    };
  }, [addisLang, apiBaseUrl, getBearerHeader, isPanelActive, staticOnlyClient, voiceTab]);

  // Check EasyVoice & ElevenLabs status + load ElevenLabs voices when English or Amharic ElevenLabs opens
  useEffect(() => {
    const needsElevenLabs =
      isPanelActive && (voiceTab === 'english' || (voiceTab === 'addis' && amharicProvider === 'elevenlabs'));
    if (!needsElevenLabs) return;
    let cancelled = false;
    const loadEnglishProviders = async () => {
      if (staticOnlyClient && !apiBaseUrl) return;
      const bearer = await getBearerHeader();
      if (!bearer || cancelled) return;

      try {
        const [evRes, elRes] = await Promise.all([
          voiceTab === 'english'
            ? fetch(resolveApiUrl('/api/tts/easyvoice/status'), {
                headers: { Authorization: bearer },
                cache: 'no-store',
              }).catch(() => null)
            : Promise.resolve(null),
          fetch(resolveApiUrl('/api/tts/elevenlabs/voices'), {
            headers: { Authorization: bearer },
            cache: 'no-store',
          }).catch(() => null),
        ]);

        if (cancelled) return;

        if (
          evRes?.ok &&
          (evRes.headers.get('content-type') ?? '').toLowerCase().includes('application/json')
        ) {
          const evData = (await evRes.json()) as { configured?: boolean };
          if (!cancelled && typeof evData.configured === 'boolean') {
            setEasyVoiceConfigured(evData.configured);
          }
        }

        if (
          elRes?.ok &&
          (elRes.headers.get('content-type') ?? '').toLowerCase().includes('application/json')
        ) {
          setLoadingElevenLabsVoices(true);
          const elData = (await elRes.json()) as {
            configured?: boolean;
            voices?: ElevenLabsVoiceOption[];
          };
          if (!cancelled) {
            if (typeof elData.configured === 'boolean') {
              setElevenLabsConfigured(elData.configured);
            }
            if (Array.isArray(elData.voices) && elData.voices.length > 0) {
              setElevenLabsVoices(elData.voices);
              setElevenLabsVoiceA((prev) =>
                elData.voices!.some((v) => v.id === prev) ? prev : elData.voices![0].id,
              );
              setElevenLabsVoiceB((prev) =>
                elData.voices!.some((v) => v.id === prev)
                  ? prev
                  : (elData.voices![1]?.id ?? elData.voices![0].id),
              );
            }
            setLoadingElevenLabsVoices(false);
          }
        }
      } catch {
        if (!cancelled) setLoadingElevenLabsVoices(false);
      }
    };
    void loadEnglishProviders();
    return () => {
      cancelled = true;
    };
  }, [amharicProvider, apiBaseUrl, getBearerHeader, isPanelActive, staticOnlyClient, voiceTab]);

  // Cleanup mic & preview audio on unmount
  useEffect(() => {
    return () => {
      if (micTimerRef.current !== null) window.clearInterval(micTimerRef.current);
      if (micRecorderRef.current && micRecorderRef.current.state !== 'inactive') {
        micRecorderRef.current.stop();
      }
      micStreamRef.current?.getTracks().forEach((t) => t.stop());
      if (voicePreviewAudioRef.current) {
        voicePreviewAudioRef.current.pause();
        voicePreviewAudioRef.current = null;
      }
      if (voicePreviewUrlRef.current) {
        URL.revokeObjectURL(voicePreviewUrlRef.current);
        voicePreviewUrlRef.current = null;
      }
      if (sceneAuditionAudioRef.current) {
        sceneAuditionAudioRef.current.pause();
        sceneAuditionAudioRef.current = null;
      }
      if (sceneAuditionUrlRef.current) {
        URL.revokeObjectURL(sceneAuditionUrlRef.current);
        sceneAuditionUrlRef.current = null;
      }
    };
  }, []);

  const stopSceneAudition = useCallback(() => {
    if (sceneAuditionAudioRef.current) {
      sceneAuditionAudioRef.current.pause();
      sceneAuditionAudioRef.current.currentTime = 0;
      sceneAuditionAudioRef.current = null;
    }
    if (sceneAuditionUrlRef.current) {
      URL.revokeObjectURL(sceneAuditionUrlRef.current);
      sceneAuditionUrlRef.current = null;
    }
    setAuditioningSceneId(null);
  }, []);

  const stopVoicePreview = useCallback(() => {
    stopSceneAudition();
    if (voicePreviewAudioRef.current) {
      voicePreviewAudioRef.current.pause();
      voicePreviewAudioRef.current.currentTime = 0;
    }
    setPreviewingVoice(false);
  }, [stopSceneAudition]);

  const setVoicePreviewBlob = useCallback(
    (blob: Blob | null) => {
      stopVoicePreview();
      if (voicePreviewUrlRef.current) {
        URL.revokeObjectURL(voicePreviewUrlRef.current);
        voicePreviewUrlRef.current = null;
      }
      if (blob) {
        voicePreviewUrlRef.current = URL.createObjectURL(blob);
      }
    },
    [stopVoicePreview],
  );

  const handleToggleVoicePreview = useCallback(() => {
    if (!voicePreviewUrlRef.current) return;
    if (previewingVoice) {
      stopVoicePreview();
      return;
    }
    const audio = new Audio(voicePreviewUrlRef.current);
    audio.onended = () => setPreviewingVoice(false);
    audio.onerror = () => setPreviewingVoice(false);
    voicePreviewAudioRef.current = audio;
    setPreviewingVoice(true);
    void audio.play().catch(() => setPreviewingVoice(false));
  }, [previewingVoice, stopVoicePreview]);

  const handleMusicFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setVoiceError(null);
    try {
      const buffer = await decodeAudioBlobToBuffer(file);
      onCustomMusicLoaded(buffer, file.name);
      onMusicPresetChange('custom');
      onNotify(`Loaded music track: ${file.name} (${buffer.duration.toFixed(1)}s)`, 'success');
    } catch {
      onNotify('Could not decode that audio file. Try an MP3, WAV, or M4A track.');
    }
  };

  const handleVoiceFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setVoiceError(null);
    try {
      const buffer = await decodeAudioBlobToBuffer(file);
      setVoicePreviewBlob(file);
      onNarrationLoaded(buffer, file.name, file, null);
      onNotify(`Loaded narration: ${file.name} (${buffer.duration.toFixed(1)}s)`, 'success');
    } catch {
      setVoiceError('Could not decode that voice file. Try MP3, WAV, or M4A.');
    }
  };

  const handleGenerateAddisVoice = async () => {
    const text = scriptText.trim();
    if (!text) {
      setVoiceError('Write or auto-fill a script first.');
      return;
    }
    const bearer = await getBearerHeader();
    if (!bearer) {
      setVoiceError('Sign in to generate Addis AI voice narration.');
      return;
    }

    const matchedSceneLines = parseSceneScriptLines(text, selectedFeatureIds);
    const isSceneLocked = Boolean(matchedSceneLines && matchedSceneLines.length > 0);
    const units: Array<{ sceneId: string | null; text: string }> = isSceneLocked
      ? matchedSceneLines!.map((line, idx) => ({ sceneId: selectedFeatureIds[idx], text: line }))
      : splitScriptIntoTtsChunks(text, 200).map((chunk) => ({ sceneId: null, text: chunk }));

    if (units.length === 0) {
      setVoiceError('Write or auto-fill a script first.');
      return;
    }

    triggerHaptic('tap');
    setVoiceError(null);
    setVoiceErrorReport(null);
    setShowErrorReport(false);
    setCopiedErrorReport(false);
    setGeneratingVoice(true);
    setGeneratingSeconds(0);
    setGeneratingPart(
      units.length > 1
        ? { current: 1, total: units.length, kind: isSceneLocked ? 'Scene' : 'Part' }
        : null,
    );

    const startedAt = Date.now();
    const tickId = window.setInterval(() => {
      setGeneratingSeconds(Math.max(1, Math.floor((Date.now() - startedAt) / 1000)));
    }, 1000);

    type ChunkOutcome =
      | { ok: true; buffer: AudioBuffer; blob: Blob }
      | { ok: false; error: string; report: string };

    const synthesizeSingleChunk = async (
      chunkText: string,
      partTag: string,
    ): Promise<ChunkOutcome> => {
      // Ensure pure Fidel phonetics (no flat robotic digits or mid-sentence Latin accents) for Amharic
      const preparedText =
        scriptLang === 'am' ? convertAmharicNumbersAndAcronymsToFidel(chunkText) : chunkText;

      if (amharicProvider === 'elevenlabs') {
        const mappedStyle: EnglishNarrationStyleId =
          amharicDeliveryStyle === 'dramatic'
            ? 'dramatic'
            : amharicDeliveryStyle === 'energetic'
              ? 'energetic'
              : amharicDeliveryStyle === 'natural'
                ? 'warm'
                : 'conversational';
        const res = await fetch(resolveApiUrl('/api/tts/elevenlabs/generate'), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: bearer,
          },
          body: JSON.stringify({
            text: preparedText,
            mode: 'solo',
            voiceA: elevenLabsVoiceA,
            modelId: 'eleven_multilingual_v2',
            styleId: mappedStyle,
            stability: amharicStability,
          }),
        });
        const resType = (res.headers.get('content-type') ?? '').toLowerCase();
        if (!res.ok || !resType.includes('application/json')) {
          const errBody = resType.includes('application/json')
            ? ((await res.json().catch(() => null)) as {
                error?: string;
                code?: string;
                diagnostics?: Record<string, unknown>;
              } | null)
            : null;
          if (errBody?.code === 'KEY_NOT_CONFIGURED') {
            setElevenLabsConfigured(false);
          }
          const isMissingBackend = resType.includes('text/html') && staticOnlyClient && !apiBaseUrl;
          if (isMissingBackend) {
            setOpenAudioDrawer('api');
          }
          return {
            ok: false,
            error: isMissingBackend
              ? 'Connect your Voice Backend Server URL above (e.g. Cloud Run) to generate AI voices inside the Android APK, or use Record Mic / Upload File.'
              : errBody?.error || `ElevenLabs Multilingual v2 failed (${res.status}).`,
            report: JSON.stringify(
              errBody?.diagnostics ?? {
                provider: 'ElevenLabs Multilingual v2 (Amharic)',
                part: partTag,
                status: res.status,
                contentType: resType,
                stability: amharicStability,
                apiBaseUrl: apiBaseUrl || '(relative)',
              },
              null,
              2,
            ),
          };
        }
        const data = (await res.json()) as {
          ok?: boolean;
          audioBase64?: string;
          mimeType?: string;
          error?: string;
        };
        if (!data.ok || !data.audioBase64) {
          return {
            ok: false,
            error: data.error || 'ElevenLabs returned no audio.',
            report: JSON.stringify({ part: partTag, data }, null, 2),
          };
        }
        const bin = atob(data.audioBase64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
        const blob = new Blob([bytes], { type: data.mimeType || 'audio/mpeg' });
        const decoded = await decodeAudioBlobToBuffer(blob);
        return { ok: true, buffer: trimAudioBufferSilence(decoded), blob };
      }

      // Step 1: Start background Addis AI TTS job
      const createRes = await fetch(resolveApiUrl('/api/tts/addis/jobs'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: bearer,
        },
        body: JSON.stringify({
          text: preparedText,
          language: addisLang,
          voiceId,
        }),
      });

      const createType = (createRes.headers.get('content-type') ?? '').toLowerCase();
      if (!createRes.ok || !createType.includes('application/json')) {
        let msg = `Voice generation could not start (${createRes.status}).`;
        let reportText: string;
        if (createType.includes('application/json')) {
          const errBody = (await createRes.json()) as {
            error?: string;
            code?: string;
            diagnostics?: Record<string, unknown>;
          };
          if (errBody.code === 'KEY_NOT_CONFIGURED') {
            setAddisConfigured(false);
          }
          if (errBody.error) msg = errBody.error;
          reportText = JSON.stringify(
            errBody.diagnostics ?? {
              stage: 'create_job',
              part: partTag,
              status: createRes.status,
              body: errBody,
              request: { language: addisLang, voiceId, chunkLength: chunkText.length, totalLength: text.length },
            },
            null,
            2,
          );
        } else {
          const rawText = (await createRes.text()).trim();
          const titleMatch = /<title[^>]*>([^<]{1,120})<\/title>/i.exec(rawText);
          const isMissingBackend = staticOnlyClient && !apiBaseUrl;
          if (isMissingBackend) {
            setOpenAudioDrawer('api');
          }
          msg = isMissingBackend
            ? 'Connect your Voice Backend Server URL above (e.g. Cloud Run) to generate AI voices inside the Android APK, or use Record Mic / Upload File.'
            : 'Server returned an unexpected HTML page instead of JSON. Refresh the page and retry.';
          reportText = JSON.stringify(
            {
              stage: 'create_job_non_json',
              part: partTag,
              status: createRes.status,
              contentType: createType,
              redirected: createRes.redirected,
              htmlTitle: titleMatch?.[1]?.trim() ?? null,
              apiBaseUrl: apiBaseUrl || '(relative)',
              bodyLength: rawText.length,
              request: { language: addisLang, voiceId, chunkLength: chunkText.length, totalLength: text.length },
            },
            null,
            2,
          );
        }
        return { ok: false, error: msg, report: reportText };
      }

      const { jobId } = (await createRes.json()) as { jobId?: string };
      if (!jobId) {
        return {
          ok: false,
          error: 'Could not start voice generation job. Please retry.',
          report: JSON.stringify({ stage: 'missing_job_id', part: partTag }, null, 2),
        };
      }

      // Step 2: Poll short status requests until Addis AI finishes this chunk
      const deadline = Date.now() + 80_000;
      let ready = false;
      while (Date.now() < deadline) {
        await new Promise((resolve) => window.setTimeout(resolve, 1000));
        const pollRes = await fetch(
          resolveApiUrl(`/api/tts/addis/jobs/${encodeURIComponent(jobId)}`),
          {
            method: 'GET',
            headers: { Authorization: bearer },
            cache: 'no-store',
          },
        );
        const pollType = (pollRes.headers.get('content-type') ?? '').toLowerCase();
        if (!pollRes.ok || !pollType.includes('application/json')) {
          if (pollRes.status >= 500 || pollRes.status === 404) {
            const pollErr = pollType.includes('application/json')
              ? ((await pollRes.json()) as { error?: string })
              : null;
            return {
              ok: false,
              error: pollErr?.error || `Voice status check failed (${pollRes.status}).`,
              report: JSON.stringify(
                {
                  stage: 'poll_job',
                  part: partTag,
                  status: pollRes.status,
                  contentType: pollType,
                  body: pollErr,
                  elapsedSec: Math.round((Date.now() - startedAt) / 1000),
                },
                null,
                2,
              ),
            };
          }
          continue;
        }

        const pollData = (await pollRes.json()) as {
          status?: 'pending' | 'ready' | 'error';
          error?: string;
          errorStatus?: number;
          diagnostics?: Record<string, unknown>;
        };

        if (pollData.status === 'ready') {
          ready = true;
          break;
        }
        if (pollData.status === 'error') {
          const isUpstreamProviderFail =
            (pollData.errorStatus === 502 || pollData.errorStatus === 504) &&
            (JSON.stringify(pollData.diagnostics ?? '').includes('TTS_PROVIDER_FAILED') ||
              JSON.stringify(pollData.diagnostics ?? '').includes('upstream_timeout'));
          const friendlyErr = isUpstreamProviderFail
            ? `Addis AI's voice servers are currently failing (${pollData.errorStatus}). You can copy the report below for Addis AI support, or use Record Mic / Upload File right away.`
            : pollData.error || `Voice generation failed (${pollData.errorStatus ?? 502}).`;
          return {
            ok: false,
            error: friendlyErr,
            report: JSON.stringify(
              pollData.diagnostics
                ? { part: partTag, ...pollData.diagnostics }
                : {
                    stage: 'job_failed',
                    part: partTag,
                    errorStatus: pollData.errorStatus,
                    error: pollData.error,
                    request: { language: addisLang, voiceId, chunkLength: chunkText.length, totalLength: text.length },
                  },
              null,
              2,
            ),
          };
        }
      }

      if (!ready) {
        return {
          ok: false,
          error: `Addis AI timed out while generating part ${partTag}. Please retry.`,
          report: JSON.stringify(
            {
              stage: 'poll_timeout',
              part: partTag,
              elapsedSec: Math.round((Date.now() - startedAt) / 1000),
              request: { language: addisLang, voiceId, chunkLength: chunkText.length, totalLength: text.length },
            },
            null,
            2,
          ),
        };
      }

      // Step 3: Download and decode this chunk's verified audio buffer
      const audioRes = await fetch(
        resolveApiUrl(`/api/tts/addis/jobs/${encodeURIComponent(jobId)}/audio`),
        {
          method: 'GET',
          headers: { Authorization: bearer },
          cache: 'no-store',
        },
      );
      const contentType = (audioRes.headers.get('content-type') ?? '').toLowerCase();
      if (!audioRes.ok || !contentType.startsWith('audio/')) {
        const rawText = (await audioRes.text()).trim();
        const titleMatch = /<title[^>]*>([^<]{1,120})<\/title>/i.exec(rawText);
        return {
          ok: false,
          error: contentType.includes('text/html')
            ? 'Received an HTML page instead of audio. Refresh the app and retry.'
            : `Audio download failed (${audioRes.status}).`,
          report: JSON.stringify(
            {
              stage: 'download_job_audio',
              part: partTag,
              status: audioRes.status,
              contentType,
              redirected: audioRes.redirected,
              htmlTitle: titleMatch?.[1]?.trim() ?? null,
              bodyPreview: rawText.slice(0, 300),
            },
            null,
            2,
          ),
        };
      }

      const chunkBlob = await audioRes.blob();
      try {
        const chunkBuffer = await decodeAudioBlobToBuffer(chunkBlob);
        return { ok: true, buffer: trimAudioBufferSilence(chunkBuffer), blob: chunkBlob };
      } catch (decodeErr) {
        const decodeMsg =
          decodeErr instanceof Error ? decodeErr.message : 'Unable to decode audio data';
        let firstBytesHex = '';
        try {
          const head = new Uint8Array(await chunkBlob.slice(0, 16).arrayBuffer());
          firstBytesHex = Array.from(head)
            .map((b) => b.toString(16).padStart(2, '0'))
            .join('');
        } catch {
          // ignore
        }
        return {
          ok: false,
          error: `Audio decode failed on part ${partTag}: ${decodeMsg}`,
          report: JSON.stringify(
            {
              error: decodeMsg,
              stage: 'browser_decodeAudioData',
              part: partTag,
              timestamp: new Date().toISOString(),
              responseContentType: contentType,
              blobSize: chunkBlob.size,
              blobType: chunkBlob.type,
              firstBytesHex,
              request: { language: addisLang, voiceId, chunkLength: chunkText.length, totalLength: text.length },
            },
            null,
            2,
          ),
        };
      }
    };

    try {
      const results: Array<{ buffer: AudioBuffer; blob: Blob } | null> = new Array(units.length).fill(null);
      let firstFailure: { error: string; report: string } | null = null;
      let nextIdx = 0;
      let completedCount = 0;

      const worker = async () => {
        while (!firstFailure) {
          const idx = nextIdx;
          if (idx >= units.length) break;
          nextIdx += 1;

          const unit = units[idx];
          const subChunks = splitScriptIntoTtsChunks(unit.text, 200);
          const partPrefix = `${idx + 1}/${units.length}`;

          if (subChunks.length === 1) {
            const outcome = await synthesizeSingleChunk(subChunks[0], partPrefix);
            if (!outcome.ok) {
              if (!firstFailure) firstFailure = { error: outcome.error, report: outcome.report };
              return;
            }
            results[idx] = { buffer: outcome.buffer, blob: outcome.blob };
          } else {
            const subBuffers: AudioBuffer[] = [];
            for (let s = 0; s < subChunks.length; s += 1) {
              if (firstFailure) return;
              const outcome = await synthesizeSingleChunk(subChunks[s], `${partPrefix}.${s + 1}`);
              if (!outcome.ok) {
                if (!firstFailure) firstFailure = { error: outcome.error, report: outcome.report };
                return;
              }
              subBuffers.push(outcome.buffer);
            }
            const merged = await concatAudioBuffers(subBuffers, 0.12);
            results[idx] = { buffer: trimAudioBufferSilence(merged), blob: audioBufferToWavBlob(merged) };
          }

          completedCount += 1;
          if (units.length > 1) {
            setGeneratingPart({
              current: Math.min(units.length, completedCount + 1),
              total: units.length,
              kind: isSceneLocked ? 'Scene' : 'Part',
            });
          }
        }
      };

      // Run up to 2 concurrent Addis AI jobs for fast per-scene generation without overloading upstream
      const concurrency = Math.min(2, units.length);
      await Promise.all(Array.from({ length: concurrency }, () => worker()));

      if (firstFailure) {
        const fail = firstFailure as { error: string; report: string };
        setVoiceError(fail.error);
        setVoiceErrorReport(fail.report);
        setShowErrorReport(true);
        return;
      }

      const readyResults = results.filter((r): r is { buffer: AudioBuffer; blob: Blob } => Boolean(r));
      if (readyResults.length !== units.length) {
        setVoiceError('Some voice segments did not finish. Please retry.');
        return;
      }

      const langName = ADDIS_LANGUAGES.find((l) => l.code === addisLang)?.label ?? addisLang.toUpperCase();
      const elVoiceName =
        elevenLabsVoices.find((v) => v.id === elevenLabsVoiceA)?.name ?? 'Multilingual v2';
      const label =
        amharicProvider === 'elevenlabs'
          ? `ElevenLabs v2 · ${elVoiceName} (${Math.round(amharicStability * 100)}%)`
          : `Addis AI · ${langName}`;

      if (isSceneLocked) {
        const sceneClips: Record<string, AudioBuffer> = {};
        const scheduled: ScheduledNarrationClip[] = [];
        let cursor = 0;
        for (let i = 0; i < units.length; i += 1) {
          const sid = units[i].sceneId;
          const clipBuf = readyResults[i].buffer;
          if (sid) sceneClips[sid] = clipBuf;
          const sceneDur = computeSyncedSceneDuration(clipBuf.duration);
          scheduled.push({
            startSec: cursor + PROMO_SCENE_VOICE_LEAD_IN_SEC,
            buffer: clipBuf,
          });
          cursor += sceneDur;
        }
        const combinedBuffer = await renderScheduledNarrationTrack(scheduled, cursor);
        const combinedBlob = audioBufferToWavBlob(combinedBuffer);
        if (amharicProvider === 'elevenlabs') {
          setElevenLabsConfigured(true);
        } else {
          setAddisConfigured(true);
        }
        setVoicePreviewBlob(combinedBlob);
        onSyncVideoToVoiceChange(true);
        onNarrationLoaded(combinedBuffer, label, combinedBlob, sceneClips);
        onNotify(
          `Synced ${units.length} ${langName} voice scenes (${cursor.toFixed(1)}s total).`,
          'success',
        );
      } else {
        const decodedChunks = readyResults.map((r) => r.buffer);
        const finalBuffer =
          decodedChunks.length === 1 ? decodedChunks[0] : await concatAudioBuffers(decodedChunks, 0.16);
        const finalBlob =
          readyResults.length === 1 ? readyResults[0].blob : audioBufferToWavBlob(finalBuffer);
        if (amharicProvider === 'elevenlabs') {
          setElevenLabsConfigured(true);
        } else {
          setAddisConfigured(true);
        }
        setVoicePreviewBlob(finalBlob);
        onSyncVideoToVoiceChange(true);
        onNarrationLoaded(finalBuffer, label, finalBlob, null);
        onNotify(`Generated ${langName} narration (${finalBuffer.duration.toFixed(1)}s) and synced video.`, 'success');
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not generate Addis AI voice right now.';
      setVoiceError(msg);
      setVoiceErrorReport(
        JSON.stringify(
          {
            error: msg,
            timestamp: new Date().toISOString(),
            request: { language: addisLang, voiceId, textLength: text.length },
          },
          null,
          2,
        ),
      );
      setShowErrorReport(true);
    } finally {
      window.clearInterval(tickId);
      setGeneratingVoice(false);
      setGeneratingSeconds(0);
      setGeneratingPart(null);
    }
  };

  const decodeBase64ToAudioBuffer = useCallback(
    async (audioBase64: string, mimeType?: string): Promise<AudioBuffer> => {
      const binaryStr = window.atob(audioBase64);
      const bytes = new Uint8Array(binaryStr.length);
      for (let i = 0; i < binaryStr.length; i += 1) {
        bytes[i] = binaryStr.charCodeAt(i);
      }
      const audioBlob = new Blob([bytes], { type: mimeType || 'audio/mpeg' });
      const decoded = await decodeAudioBlobToBuffer(audioBlob);
      return trimAudioBufferSilence(decoded);
    },
    [],
  );

  const synthesizeEnglishScene = useCallback(
    async (
      sceneText: string,
      bearer: string,
    ): Promise<
      | { ok: true; buffer: AudioBuffer }
      | { ok: false; error: string; report?: string }
    > => {
      const endpoint =
        englishProvider === 'elevenlabs'
          ? '/api/tts/elevenlabs/generate'
          : englishProvider === 'easyvoice'
            ? '/api/tts/easyvoice/generate'
            : '/api/tts/english/generate';
      const payload =
        englishProvider === 'elevenlabs'
          ? {
              text: sceneText,
              mode: englishMode,
              modelId: elevenLabsModelId,
              styleId: englishStyleId,
              voiceA: elevenLabsVoiceA,
              voiceB: elevenLabsVoiceB,
            }
          : englishProvider === 'easyvoice'
            ? {
                text: sceneText,
                mode: englishMode,
                voiceA: easyVoiceA,
                voiceB: easyVoiceB,
                speed: Number(easyVoiceSpeed) || 1.0,
              }
            : {
                text: sceneText,
                mode: englishMode,
                styleId: englishStyleId,
                voiceA: englishVoiceA,
                voiceB: englishVoiceB,
              };

      const res = await fetch(resolveApiUrl(endpoint), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: bearer,
        },
        body: JSON.stringify(payload),
      });
      const contentType = (res.headers.get('content-type') ?? '').toLowerCase();

      if (contentType.includes('application/json')) {
        const data = (await res.json()) as {
          ok?: boolean;
          audioBase64?: string;
          mimeType?: string;
          turns?: Array<{ speaker?: string; audioBase64: string; mimeType?: string }>;
          error?: string;
          code?: string;
          diagnostics?: Record<string, unknown>;
        };
        if (data.code === 'KEY_NOT_CONFIGURED') {
          if (englishProvider === 'easyvoice') setEasyVoiceConfigured(false);
          if (englishProvider === 'elevenlabs') setElevenLabsConfigured(false);
        }
        if (res.ok && data.ok !== false && Array.isArray(data.turns) && data.turns.length > 0) {
          const decodedTurns: AudioBuffer[] = [];
          for (const turn of data.turns) {
            if (!turn.audioBase64) continue;
            decodedTurns.push(await decodeBase64ToAudioBuffer(turn.audioBase64, turn.mimeType));
          }
          if (decodedTurns.length > 0) {
            const stitched =
              decodedTurns.length === 1
                ? decodedTurns[0]
                : await concatAudioBuffers(decodedTurns, 0.14);
            if (englishProvider === 'easyvoice') setEasyVoiceConfigured(true);
            if (englishProvider === 'elevenlabs') setElevenLabsConfigured(true);
            return { ok: true, buffer: trimAudioBufferSilence(stitched) };
          }
        }
        if (res.ok && data.ok !== false && typeof data.audioBase64 === 'string' && data.audioBase64.length > 0) {
          const decoded = await decodeBase64ToAudioBuffer(data.audioBase64, data.mimeType || 'audio/wav');
          if (englishProvider === 'easyvoice') setEasyVoiceConfigured(true);
          if (englishProvider === 'elevenlabs') setElevenLabsConfigured(true);
          return { ok: true, buffer: decoded };
        }
        return {
          ok: false,
          error: data.error || `English voice generation failed (${res.status}).`,
          report: JSON.stringify(
            {
              stage: `${englishProvider}_tts_json_error`,
              status: res.status,
              code: data.code ?? null,
              error: data.error ?? null,
              diagnostics: data.diagnostics ?? null,
            },
            null,
            2,
          ),
        };
      }

      if (res.ok && contentType.startsWith('audio/')) {
        const wavBlob = await res.blob();
        const decoded = await decodeAudioBlobToBuffer(wavBlob);
        return { ok: true, buffer: trimAudioBufferSilence(decoded) };
      }

      const rawText = (await res.text()).trim();
      const titleMatch = /<title[^>]*>([^<]{1,120})<\/title>/i.exec(rawText);
      const htmlTitle = titleMatch?.[1]?.trim() ?? null;
      const isMissingBackend = contentType.includes('text/html') && staticOnlyClient && !apiBaseUrl;
      if (isMissingBackend) {
        setOpenAudioDrawer('api');
      }
      return {
        ok: false,
        error: isMissingBackend
          ? 'Android APK needs your Voice Backend Server URL (for example Cloud Run) to run Gemini AI, ElevenLabs, EasyVoice & Addis AI. Set it above and tap Save & Test, or use Record Mic / Upload File.'
          : contentType.includes('text/html')
            ? 'Server returned an HTML page instead of voice audio. Check your Voice Backend Server URL or refresh once and retry.'
            : `English voice generation failed (${res.status}). Please retry.`,
        report: JSON.stringify(
          {
            stage: `${englishProvider}_tts_unexpected_response`,
            status: res.status,
            contentType,
            redirected: res.redirected,
            htmlTitle,
            apiBaseUrl: apiBaseUrl || '(relative)',
            bodyPreview: rawText.slice(0, 240),
          },
          null,
          2,
        ),
      };
    },
    [
      apiBaseUrl,
      decodeBase64ToAudioBuffer,
      easyVoiceA,
      easyVoiceB,
      easyVoiceSpeed,
      elevenLabsModelId,
      elevenLabsVoiceA,
      elevenLabsVoiceB,
      englishMode,
      englishProvider,
      englishStyleId,
      englishVoiceA,
      englishVoiceB,
      staticOnlyClient,
    ],
  );

  const publishSyncedEnglishClips = useCallback(
    async (clipsMap: Record<string, AudioBuffer>, notifyMsg: string) => {
      const scheduled: ScheduledNarrationClip[] = [];
      let cursor = 0;
      for (const sid of selectedFeatureIds) {
        const clip = clipsMap[sid];
        if (clip) {
          const sceneDur = computeSyncedSceneDuration(clip.duration);
          scheduled.push({
            startSec: cursor + PROMO_SCENE_VOICE_LEAD_IN_SEC,
            buffer: clip,
          });
          cursor += sceneDur;
        } else {
          cursor += 3.6;
        }
      }
      if (scheduled.length === 0) return;
      const combinedBuffer = await renderScheduledNarrationTrack(scheduled, cursor);
      const combinedBlob = audioBufferToWavBlob(combinedBuffer);
      const activeVoiceALabel =
        englishProvider === 'elevenlabs'
          ? (elevenLabsVoices.find((v) => v.id === elevenLabsVoiceA)?.name ?? 'Voice 1')
          : englishProvider === 'easyvoice'
            ? (EASYVOICE_VOICES.find((v) => v.id === easyVoiceA)?.name ?? easyVoiceA)
            : englishVoiceA;
      const activeVoiceBLabel =
        englishProvider === 'elevenlabs'
          ? (elevenLabsVoices.find((v) => v.id === elevenLabsVoiceB)?.name ?? 'Voice 2')
          : englishProvider === 'easyvoice'
            ? (EASYVOICE_VOICES.find((v) => v.id === easyVoiceB)?.name ?? easyVoiceB)
            : englishVoiceB;
      const providerPrefix =
        englishProvider === 'elevenlabs'
          ? 'ElevenLabs'
          : englishProvider === 'easyvoice'
            ? 'EasyVoice'
            : 'Gemini AI';
      const modeLabel =
        englishMode === 'duo'
          ? `${providerPrefix} Duo · ${activeVoiceALabel} & ${activeVoiceBLabel}`
          : `${providerPrefix} · ${activeVoiceALabel}`;
      setEnglishSceneClips(clipsMap);
      setVoicePreviewBlob(combinedBlob);
      onSyncVideoToVoiceChange(true);
      onNarrationLoaded(combinedBuffer, modeLabel, combinedBlob, clipsMap);
      onNotify(notifyMsg, 'success');
    },
    [
      easyVoiceA,
      easyVoiceB,
      elevenLabsVoiceA,
      elevenLabsVoiceB,
      elevenLabsVoices,
      englishMode,
      englishProvider,
      englishVoiceA,
      englishVoiceB,
      onNarrationLoaded,
      onNotify,
      onSyncVideoToVoiceChange,
      selectedFeatureIds,
      setVoicePreviewBlob,
    ],
  );

  const handleGenerateAllEnglishScenes = async () => {
    const bearer = await getBearerHeader();
    if (!bearer) {
      setVoiceError('Sign in to generate free interactive English narration.');
      return;
    }

    const units = selectedFeatureIds.map((id) => ({
      id,
      text: (englishSceneScripts[id] ?? '').trim(),
    }));
    if (units.some((u) => !u.text)) {
      setVoiceError('Every scene needs a short narration line before generating.');
      return;
    }

    triggerHaptic('tap');
    stopSceneAudition();
    setVoiceError(null);
    setVoiceErrorReport(null);
    setGeneratingVoice(true);
    setGeneratingSeconds(0);
    setGeneratingPart({ current: 1, total: units.length, kind: 'Scene' });

    const startedAt = Date.now();
    const tickId = window.setInterval(() => {
      setGeneratingSeconds(Math.max(1, Math.floor((Date.now() - startedAt) / 1000)));
    }, 1000);

    try {
      const nextClips: Record<string, AudioBuffer> = {};
      let firstError: { error: string; report?: string } | null = null;
      let nextIdx = 0;
      let doneCount = 0;

      const worker = async () => {
        while (!firstError) {
          const idx = nextIdx;
          if (idx >= units.length) break;
          nextIdx += 1;
          const item = units[idx];
          const outcome = await synthesizeEnglishScene(item.text, bearer);
          if (!outcome.ok) {
            if (!firstError) firstError = { error: outcome.error, report: outcome.report };
            return;
          }
          nextClips[item.id] = outcome.buffer;
          doneCount += 1;
          setGeneratingPart({
            current: Math.min(units.length, doneCount + 1),
            total: units.length,
            kind: 'Scene',
          });
        }
      };

      const concurrency = Math.min(2, units.length);
      await Promise.all(Array.from({ length: concurrency }, () => worker()));

      if (firstError) {
        const fail = firstError as { error: string; report?: string };
        setVoiceError(fail.error);
        if (fail.report) {
          setVoiceErrorReport(fail.report);
          setShowErrorReport(true);
        }
        return;
      }

      const totalSec = units.reduce(
        (sum, u) => sum + (nextClips[u.id] ? computeSyncedSceneDuration(nextClips[u.id].duration) : 0),
        0,
      );
      await publishSyncedEnglishClips(
        nextClips,
        `Generated ${units.length} interactive English scenes (${totalSec.toFixed(1)}s synced).`,
      );
    } catch (err) {
      setVoiceError(
        err instanceof Error ? err.message : 'Could not generate English narration right now.',
      );
    } finally {
      window.clearInterval(tickId);
      setGeneratingVoice(false);
      setGeneratingSeconds(0);
      setGeneratingPart(null);
    }
  };

  const handleRegenerateSingleEnglishScene = async (sceneId: string, sceneLabel: string) => {
    const line = (englishSceneScripts[sceneId] ?? '').trim();
    if (!line) {
      setVoiceError(`Enter a narration line for ${sceneLabel} first.`);
      return;
    }
    const bearer = await getBearerHeader();
    if (!bearer) {
      setVoiceError('Sign in to generate free interactive English narration.');
      return;
    }

    triggerHaptic('tap');
    stopSceneAudition();
    setVoiceError(null);
    setVoiceErrorReport(null);
    setRegeneratingSceneId(sceneId);
    try {
      const outcome = await synthesizeEnglishScene(line, bearer);
      if (!outcome.ok) {
        setVoiceError(outcome.error);
        if (outcome.report) {
          setVoiceErrorReport(outcome.report);
          setShowErrorReport(true);
        }
        return;
      }
      const mergedClips: Record<string, AudioBuffer> = {
        ...englishSceneClips,
        [sceneId]: outcome.buffer,
      };
      await publishSyncedEnglishClips(
        mergedClips,
        `Updated ${sceneLabel} (${outcome.buffer.duration.toFixed(1)}s) and re-synced video.`,
      );
      onJumpToScene?.(sceneId);
    } catch (err) {
      setVoiceError(
        err instanceof Error ? err.message : `Could not update voice for ${sceneLabel}.`,
      );
    } finally {
      setRegeneratingSceneId(null);
    }
  };

  const handleAuditionEnglishScene = (sceneId: string) => {
    const clip = englishSceneClips[sceneId];
    if (!clip) return;
    triggerHaptic('tap');
    if (auditioningSceneId === sceneId) {
      stopSceneAudition();
      return;
    }
    stopVoicePreview();
    const wavBlob = audioBufferToWavBlob(clip);
    const url = URL.createObjectURL(wavBlob);
    const audio = new Audio(url);
    audio.onended = () => stopSceneAudition();
    audio.onerror = () => stopSceneAudition();
    sceneAuditionUrlRef.current = url;
    sceneAuditionAudioRef.current = audio;
    setAuditioningSceneId(sceneId);
    onJumpToScene?.(sceneId);
    void audio.play().catch(() => stopSceneAudition());
  };

  const handleInsertEnglishCue = (sceneId: string, cue: string) => {
    triggerHaptic('tap');
    englishManuallyEditedRef.current.add(sceneId);
    setEnglishSceneScripts((prev) => {
      const current = (prev[sceneId] ?? '').trim();
      const updated = current ? `${current} ${cue}` : cue;
      return { ...prev, [sceneId]: updated };
    });
  };

  const handleCopyErrorReport = async () => {
    if (!voiceErrorReport) return;
    try {
      await navigator.clipboard.writeText(voiceErrorReport);
      setCopiedErrorReport(true);
      onNotify('Copied full voice error report.', 'success');
      window.setTimeout(() => setCopiedErrorReport(false), 2200);
    } catch {
      onNotify('Could not copy automatically — select the text inside the error box.');
    }
  };

  const handleStartMicRecording = async () => {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setVoiceError('Microphone recording is not supported in this browser.');
      return;
    }
    setVoiceError(null);
    triggerHaptic('tap');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;
      const chunks: Blob[] = [];
      const recorder = new MediaRecorder(stream);
      micRecorderRef.current = recorder;

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        micStreamRef.current = null;
        if (micTimerRef.current !== null) {
          window.clearInterval(micTimerRef.current);
          micTimerRef.current = null;
        }
        setRecordingMic(false);
        const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
        if (blob.size === 0) return;
        void decodeAudioBlobToBuffer(blob)
          .then((buffer) => {
            setVoicePreviewBlob(blob);
            onNarrationLoaded(buffer, 'Mic Recording', blob, null);
            onNotify(`Recorded voiceover (${buffer.duration.toFixed(1)}s).`, 'success');
          })
          .catch(() => {
            setVoiceError('Could not decode microphone recording.');
          });
      };

      setMicSeconds(0);
      setRecordingMic(true);
      recorder.start(250);
      micTimerRef.current = window.setInterval(() => {
        setMicSeconds((s) => s + 1);
      }, 1000);
    } catch {
      setVoiceError('Microphone permission was denied or unavailable.');
    }
  };

  const handleStopMicRecording = () => {
    triggerHaptic('tap');
    if (micRecorderRef.current && micRecorderRef.current.state !== 'inactive') {
      micRecorderRef.current.stop();
    }
  };

  const summaryLabel = (() => {
    const parts: string[] = [];
    if (musicPreset === 'custom' && customMusicName) {
      parts.push('Custom music');
    } else if (musicPreset !== 'none') {
      const found = PROMO_MUSIC_PRESETS.find((p) => p.id === musicPreset);
      if (found) parts.push(found.label);
    }
    if (narrationBuffer) {
      parts.push(`Voice ${narrationBuffer.duration.toFixed(1)}s`);
    }
    return parts.length > 0 ? parts.join(' · ') : 'Optional';
  })();

  const matchedSceneLines = parseSceneScriptLines(scriptText, selectedFeatureIds);

  const narrationOverflows = Boolean(
    !syncVideoToVoice &&
      narrationBuffer &&
      narrationBuffer.duration + 0.25 > videoDurationSec + 0.4,
  );

  const musicActiveLabel =
    musicPreset === 'custom' && customMusicName
      ? 'Custom'
      : musicPreset !== 'none'
        ? (PROMO_MUSIC_PRESETS.find((p) => p.id === musicPreset)?.label ?? 'On')
        : uiSfxEnabled
          ? 'SFX On'
          : 'Off';

  const voiceActiveLabel = narrationBuffer
    ? `${narrationBuffer.duration.toFixed(0)}s`
    : 'None';

  const showMusicSection = !embedded || audioSection === 'music';
  const showVoiceSection = !embedded || audioSection === 'voice';

  return (
    <div
      className={
        embedded
          ? 'space-y-3.5'
          : 'rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden'
      }
    >
      <input
        ref={musicFileRef}
        type="file"
        accept="audio/*"
        className="hidden"
        onChange={(e) => void handleMusicFileChange(e)}
      />
      <input
        ref={voiceFileRef}
        type="file"
        accept="audio/*"
        className="hidden"
        onChange={(e) => void handleVoiceFileChange(e)}
      />

      {!embedded && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => {
            triggerHaptic('tap');
            setOpen((v) => !v);
          }}
          className="w-full min-h-[44px] px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
        >
          <span className="text-xs font-semibold text-[#08246B] dark:text-white flex items-center gap-1.5">
            <Music size={14} className="text-[#FF6A00]" />
            Music &amp; Voice Narration
          </span>
          <span className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
              {summaryLabel}
            </span>
            <ChevronDown
              size={15}
              className={`text-[#4B5563] dark:text-[var(--dark-text-secondary)] transition-transform ${
                open ? 'rotate-180' : ''
              }`}
            />
          </span>
        </button>
      )}

      {(embedded || open) && (
        <div
          className={
            embedded
              ? 'space-y-3.5'
              : 'px-3.5 pb-3.5 pt-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-4 bg-white dark:bg-[var(--dark-surface)]'
          }
        >
          {embedded && (
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
              <button
                type="button"
                disabled={disabled}
                onClick={() => {
                  triggerHaptic('tap');
                  setAudioSection('voice');
                }}
                className={`min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors ${
                  audioSection === 'voice'
                    ? 'bg-[#08246B] text-white'
                    : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                }`}
              >
                <Mic size={13} />
                <span>Voiceover</span>
                <span className="text-[10px] font-mono tabular-nums opacity-75">· {voiceActiveLabel}</span>
              </button>
              <button
                type="button"
                disabled={disabled}
                onClick={() => {
                  triggerHaptic('tap');
                  setAudioSection('music');
                }}
                className={`min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors ${
                  audioSection === 'music'
                    ? 'bg-[#08246B] text-white'
                    : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                }`}
              >
                <Music size={13} />
                <span>Music &amp; SFX</span>
                <span className="text-[10px] font-mono tabular-nums opacity-75">· {musicActiveLabel}</span>
              </button>
            </div>
          )}

          {/* Background Music & Phone UI Sound FX */}
          {showMusicSection && (
            <div className="space-y-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#08246B] dark:text-white">
                    Background Music
                  </span>
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => musicFileRef.current?.click()}
                    className="text-[11px] font-semibold text-[#FF6A00] hover:underline inline-flex items-center gap-1 disabled:opacity-50"
                  >
                    <Upload size={12} />
                    Upload MP3/WAV
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  {PROMO_MUSIC_PRESETS.map((preset) => {
                    const activePreset = musicPreset === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        disabled={disabled}
                        onClick={() => {
                          triggerHaptic('tap');
                          onMusicPresetChange(preset.id);
                        }}
                        className={`min-h-[38px] px-2.5 py-1.5 rounded-lg text-left transition-colors border ${
                          activePreset
                            ? 'bg-[#FFF0E6] dark:bg-[#FF6A00]/15 border-[#FF6A00]/50 text-[#08246B] dark:text-white'
                            : 'bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                        }`}
                      >
                        <p className="text-[11px] font-semibold leading-tight">{preset.label}</p>
                        <p className="text-[10px] opacity-80 leading-snug break-words">{preset.hint}</p>
                      </button>
                    );
                  })}
                </div>

                {customMusicName && (
                  <div className="flex items-center justify-between gap-2 rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/12 border border-[#FF6A00]/35 px-2.5 py-1.5 text-[11px]">
                    <span className="font-medium text-[#08246B] dark:text-white leading-snug break-all">
                      Custom: {customMusicName}
                    </span>
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={onClearCustomMusic}
                      aria-label="Remove custom music"
                      className="text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#EF4444] p-1"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                )}

                {musicPreset !== 'none' && (
                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      <span className="inline-flex items-center gap-1">
                        <Volume2 size={12} />
                        Music Volume
                      </span>
                      <span className="font-mono tabular-nums">{Math.round(musicVolume * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      aria-label="Music volume"
                      min={0.05}
                      max={1}
                      step={0.05}
                      disabled={disabled}
                      value={musicVolume}
                      onChange={(e) => onMusicVolumeChange(Number(e.target.value))}
                      className="w-full accent-[#FF6A00] cursor-pointer"
                    />
                    <label className="flex items-center gap-2 text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={autoDuck}
                        disabled={disabled}
                        onChange={(e) => onAutoDuckChange(e.target.checked)}
                        className="rounded border-[#DDE4EA] accent-[#FF6A00]"
                      />
                      <span>Auto-duck music softly while narrator speaks</span>
                    </label>
                  </div>
                )}
              </div>

              {onUiSfxEnabledChange && (
                <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)]">
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                      CC0 Studio &amp; Phone Sound FX
                    </span>
                    <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      CC0 impacts, risers, whooshes, pops, ticks &amp; typing + vibrate, ringtone &amp; DTMF cues
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={Boolean(uiSfxEnabled)}
                    disabled={disabled}
                    onClick={() => {
                      triggerHaptic('tap');
                      onUiSfxEnabledChange(!uiSfxEnabled);
                    }}
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                      uiSfxEnabled ? 'bg-[#FF6A00]' : 'bg-[#CBD5E1] dark:bg-[var(--dark-border)]'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        uiSfxEnabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Voice Narration */}
          {showVoiceSection && (
          <div className={embedded ? 'space-y-3' : 'pt-3 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2.5'}>
            {!embedded && (
              <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                Voice Narration
              </span>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
              {(
                [
                  { id: 'english', label: 'English AI' },
                  { id: 'addis', label: 'Amharic / Addis' },
                  { id: 'mic', label: 'Record Mic' },
                  { id: 'upload', label: 'Upload File' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => {
                    triggerHaptic('tap');
                    setVoiceError(null);
                    setVoiceTab(tab.id);
                  }}
                  className={`min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${
                    voiceTab === tab.id
                      ? 'bg-[#FF6A00] text-white'
                      : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {(staticOnlyClient || openAudioDrawer === 'api') && (voiceTab === 'english' || voiceTab === 'addis') && (
              <div className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden">
                <button
                  type="button"
                  aria-expanded={openAudioDrawer === 'api'}
                  onClick={() => {
                    triggerHaptic('tap');
                    setOpenAudioDrawer((prev) => (prev === 'api' ? null : 'api'));
                  }}
                  className="w-full min-h-[38px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <Server
                      size={14}
                      className={apiBaseUrl ? 'text-[#10B981] shrink-0' : 'text-[#FF6A00] shrink-0'}
                    />
                    <span className="min-w-0">
                      <span className="block text-[11.5px] font-semibold text-[#08246B] dark:text-white leading-tight">
                        Voice Backend Server
                      </span>
                      <span className="block text-[10.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] truncate">
                        {apiBaseUrl
                          ? apiBaseUrl
                          : 'Not connected — set Cloud Run / Web server URL for APK voice'}
                      </span>
                    </span>
                  </span>
                  <ChevronDown
                    size={14}
                    className={`shrink-0 text-[#4B5563] dark:text-[var(--dark-text-secondary)] transition-transform duration-200 ${
                      openAudioDrawer === 'api' ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openAudioDrawer === 'api' && (
                  <div className="p-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-2">
                    <p className="text-[11px] leading-relaxed text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      AI voice providers run on your Node backend (<span className="font-mono">server.ts</span>).
                      Paste your deployed HTTPS server URL (e.g. Cloud Run) so Gemini AI, ElevenLabs, EasyVoice &amp;
                      Addis AI work directly inside the Android APK.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-1.5">
                      <input
                        type="url"
                        value={apiServerInput}
                        onChange={(e) => setApiServerInput(e.target.value)}
                        placeholder="https://your-service.run.app"
                        aria-label="Voice backend server HTTPS URL"
                        className="flex-1 min-w-0 min-h-[36px] px-2.5 py-1.5 rounded-lg bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white placeholder:text-[#8A93A0] focus:outline-none focus:ring-2 focus:ring-[#FF6A00]"
                      />
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          disabled={testingApiServer || !apiServerInput.trim()}
                          onClick={async () => {
                            triggerHaptic('tap');
                            setTestingApiServer(true);
                            setApiServerResult(null);
                            setVoiceError(null);
                            try {
                              const check = await testApiServerHealth(apiServerInput);
                              setApiServerResult(check);
                              if (check.ok) {
                                const saved = setConfiguredApiBaseUrl(check.origin);
                                setApiBaseUrl(saved);
                                setApiServerInput(saved);
                                onNotify('Voice server connected.', 'success');
                              }
                            } catch (err) {
                              setApiServerResult({
                                ok: false,
                                origin: '',
                                error: err instanceof Error ? err.message : 'Invalid HTTPS URL.',
                              });
                            } finally {
                              setTestingApiServer(false);
                            }
                          }}
                          className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-[11px] font-semibold text-white inline-flex items-center gap-1.5 transition-colors"
                        >
                          {testingApiServer && <Loader2 size={12} className="animate-spin" />}
                          <span>Save &amp; Test</span>
                        </button>
                        {apiBaseUrl && (
                          <button
                            type="button"
                            onClick={() => {
                              triggerHaptic('tap');
                              clearConfiguredApiBaseUrl();
                              setApiBaseUrl('');
                              setApiServerInput('');
                              setApiServerResult(null);
                            }}
                            className="min-h-[36px] px-2.5 py-1.5 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white transition-colors"
                          >
                            Clear
                          </button>
                        )}
                      </div>
                    </div>

                    {apiServerResult && (
                      <div
                        className={`rounded-lg px-2.5 py-1.5 text-[11px] leading-snug ${
                          apiServerResult.ok
                            ? 'bg-[#ECFDF5] dark:bg-[#10B981]/12 border border-[#10B981]/35 text-[#065F46] dark:text-[#6EE7B7]'
                            : 'bg-[#FEF2F2] dark:bg-[#EF4444]/12 border border-[#EF4444]/35 text-[#991B1B] dark:text-[#FCA5A5]'
                        }`}
                      >
                        {apiServerResult.ok ? (
                          <span>
                            Connected to <span className="font-mono">{apiServerResult.origin}</span> · Ready:{' '}
                            {[
                              apiServerResult.ttsConfigured?.gemini ? 'Gemini AI' : null,
                              apiServerResult.ttsConfigured?.elevenlabs ? 'ElevenLabs' : null,
                              apiServerResult.ttsConfigured?.easyvoice ? 'EasyVoice' : null,
                              apiServerResult.ttsConfigured?.addis ? 'Addis AI' : null,
                            ]
                              .filter(Boolean)
                              .join(', ') || 'No TTS keys set on server yet'}
                          </span>
                        ) : (
                          <span>{apiServerResult.error}</span>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {voiceTab === 'english' && (
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[#08246B] dark:text-white">
                    Interactive English Studio
                  </span>
                  <span className="text-[10.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    2-voice dialogue · Per-scene edit &amp; audition
                  </span>
                </div>

                {/* Engine selector: ElevenLabs vs EasyVoice vs Gemini AI */}
                <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                  {(
                    [
                      { id: 'elevenlabs', label: 'ElevenLabs' },
                      { id: 'easyvoice', label: 'EasyVoice' },
                      { id: 'gemini', label: 'Gemini AI' },
                    ] as const
                  ).map((eng) => (
                    <button
                      key={eng.id}
                      type="button"
                      disabled={disabled || generatingVoice || Boolean(regeneratingSceneId)}
                      onClick={() => {
                        triggerHaptic('tap');
                        setVoiceError(null);
                        setVoiceErrorReport(null);
                        setEnglishProvider(eng.id);
                      }}
                      className={`min-h-[32px] px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${
                        englishProvider === eng.id
                          ? 'bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white border border-[#DDE4EA] dark:border-[var(--dark-border)]'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      {eng.label}
                    </button>
                  ))}
                </div>

                {englishProvider === 'elevenlabs' && elevenLabsConfigured === false && (
                  <p className="rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/12 border border-[#FF6A00]/35 px-2.5 py-2 text-[11px] text-[#08246B] dark:text-white leading-relaxed">
                    Add <span className="font-mono font-semibold">ELEVENLABS_API_KEY</span> in{' '}
                    <strong>Settings → Secrets</strong> to generate ElevenLabs voices, or switch to{' '}
                    <strong>Gemini AI</strong> above.
                  </p>
                )}

                {englishProvider === 'easyvoice' && easyVoiceConfigured === false && (
                  <p className="rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/12 border border-[#FF6A00]/35 px-2.5 py-2 text-[11px] text-[#08246B] dark:text-white leading-relaxed">
                    Add <span className="font-mono font-semibold">EASYVOICE_API_KEY</span> in{' '}
                    <strong>Settings → Secrets</strong> to generate EasyVoice narration, or switch to{' '}
                    <strong>ElevenLabs</strong> / <strong>Gemini AI</strong> above.
                  </p>
                )}

                {/* Duo Dialogue vs Solo Narrator */}
                <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                  {(
                    [
                      { id: 'duo', label: 'Duo Dialogue (2 Voices)' },
                      { id: 'solo', label: 'Solo Narrator' },
                    ] as const
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      disabled={disabled || generatingVoice || Boolean(regeneratingSceneId)}
                      onClick={() => {
                        triggerHaptic('tap');
                        englishManuallyEditedRef.current.clear();
                        setEnglishMode(m.id);
                      }}
                      className={`min-h-[34px] px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${
                        englishMode === m.id
                          ? 'bg-[#08246B] text-white'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                {/* Collapsible Voice & Style Settings (collapsed by default) */}
                <div className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={openAudioDrawer === 'voice_config'}
                    onClick={() => {
                      triggerHaptic('tap');
                      setOpenAudioDrawer((prev) =>
                        prev === 'voice_config' ? null : 'voice_config',
                      );
                    }}
                    className="w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                  >
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                        Voices &amp; Style
                      </span>
                      {openAudioDrawer !== 'voice_config' && (
                        <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                          {englishProvider === 'elevenlabs'
                            ? elevenLabsVoices.find((v) => v.id === elevenLabsVoiceA)?.name ?? 'ElevenLabs'
                            : englishProvider === 'easyvoice'
                              ? EASYVOICE_VOICES.find((v) => v.id === easyVoiceA)?.name ?? 'EasyVoice'
                              : ENGLISH_VOICES.find((v) => v.id === englishVoiceA)?.name ?? englishVoiceA}
                          {englishMode === 'duo' ? ' + Co-Host' : ''} ·{' '}
                          {englishProvider === 'easyvoice'
                            ? `${easyVoiceSpeed}x`
                            : ENGLISH_NARRATION_STYLES.find((s) => s.id === englishStyleId)?.label ?? 'Conversational'}
                        </span>
                      )}
                    </span>
                    <span className="flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      <span>{openAudioDrawer === 'voice_config' ? 'Hide' : 'Options'}</span>
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${openAudioDrawer === 'voice_config' ? 'rotate-180' : ''}`}
                      />
                    </span>
                  </button>

                  {openAudioDrawer === 'voice_config' && (
                    <div className="p-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-2.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <span className="block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                            {englishMode === 'duo' ? 'Host Voice' : 'Narrator'}
                            {englishProvider === 'elevenlabs' && loadingElevenLabsVoices ? ' …' : ''}
                          </span>
                          <CustomSelect
                            fullWidth
                            compact
                            variant="inset"
                            icon={Mic}
                            disabled={disabled || generatingVoice || Boolean(regeneratingSceneId)}
                            ariaLabel="Select English narrator voice"
                            value={
                              englishProvider === 'elevenlabs'
                                ? elevenLabsVoiceA
                                : englishProvider === 'easyvoice'
                                  ? easyVoiceA
                                  : englishVoiceA
                            }
                            onChange={(val) => {
                              triggerHaptic('tap');
                              if (englishProvider === 'elevenlabs') {
                                setElevenLabsVoiceA(val);
                              } else if (englishProvider === 'easyvoice') {
                                setEasyVoiceA(val as EasyVoiceId);
                              } else {
                                setEnglishVoiceA(val as EnglishVoiceName);
                              }
                            }}
                            options={(
                              englishProvider === 'elevenlabs'
                                ? elevenLabsVoices
                                : englishProvider === 'easyvoice'
                                  ? EASYVOICE_VOICES
                                  : ENGLISH_VOICES
                            ).map((v) => ({
                              value: v.id,
                              label: v.name,
                              sublabel: v.tone,
                            }))}
                          />
                        </div>

                        {englishMode === 'duo' ? (
                          <div className="space-y-1">
                            <span className="block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                              Co-Host Voice
                            </span>
                            <CustomSelect
                              fullWidth
                              compact
                              variant="inset"
                              icon={Users}
                              disabled={disabled || generatingVoice || Boolean(regeneratingSceneId)}
                              ariaLabel="Select co-host voice"
                              value={
                                englishProvider === 'elevenlabs'
                                  ? elevenLabsVoiceB
                                  : englishProvider === 'easyvoice'
                                    ? easyVoiceB
                                    : englishVoiceB
                              }
                              onChange={(val) => {
                                triggerHaptic('tap');
                                if (englishProvider === 'elevenlabs') {
                                  setElevenLabsVoiceB(val);
                                } else if (englishProvider === 'easyvoice') {
                                  setEasyVoiceB(val as EasyVoiceId);
                                } else {
                                  setEnglishVoiceB(val as EnglishVoiceName);
                                }
                              }}
                              options={(
                                englishProvider === 'elevenlabs'
                                  ? elevenLabsVoices
                                  : englishProvider === 'easyvoice'
                                    ? EASYVOICE_VOICES
                                    : ENGLISH_VOICES
                              ).map((v) => ({
                                value: v.id,
                                label: v.name,
                                sublabel: v.tone,
                              }))}
                            />
                          </div>
                        ) : englishProvider === 'easyvoice' ? (
                          <div className="space-y-1">
                            <span className="block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                              Speaking Pace
                            </span>
                            <CustomSelect
                              fullWidth
                              compact
                              variant="inset"
                              icon={Sliders}
                              disabled={disabled || generatingVoice || Boolean(regeneratingSceneId)}
                              ariaLabel="Select EasyVoice speaking pace"
                              value={easyVoiceSpeed}
                              onChange={(val) => {
                                triggerHaptic('tap');
                                setEasyVoiceSpeed(val);
                              }}
                              options={EASYVOICE_SPEEDS.map((sp) => ({
                                value: sp.id,
                                label: sp.label,
                                sublabel: sp.hint,
                              }))}
                            />
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <span className="block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                              Delivery Style
                            </span>
                            <CustomSelect
                              fullWidth
                              compact
                              variant="inset"
                              icon={Sliders}
                              disabled={disabled || generatingVoice || Boolean(regeneratingSceneId)}
                              ariaLabel="Select narration style"
                              value={englishStyleId}
                              onChange={(val) => {
                                triggerHaptic('tap');
                                setEnglishStyleId(val as EnglishNarrationStyleId);
                              }}
                              options={ENGLISH_NARRATION_STYLES.map((st) => ({
                                value: st.id,
                                label: st.label,
                                sublabel: st.hint,
                              }))}
                            />
                          </div>
                        )}
                      </div>

                      {englishProvider === 'elevenlabs' && (
                        <div className={englishMode === 'duo' ? 'grid grid-cols-1 sm:grid-cols-2 gap-2' : 'space-y-1'}>
                          <div className="space-y-1">
                            <span className="block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                              ElevenLabs Model
                            </span>
                            <CustomSelect
                              fullWidth
                              compact
                              variant="inset"
                              icon={Sliders}
                              disabled={disabled || generatingVoice || Boolean(regeneratingSceneId)}
                              ariaLabel="Select ElevenLabs voice model"
                              value={elevenLabsModelId}
                              onChange={(val) => {
                                triggerHaptic('tap');
                                setElevenLabsModelId(val as ElevenLabsModelId);
                              }}
                              options={ELEVENLABS_MODELS.map((m) => ({
                                value: m.id,
                                label: m.label,
                                sublabel: m.hint,
                              }))}
                            />
                          </div>
                          {englishMode === 'duo' && (
                            <div className="space-y-1">
                              <span className="block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                                Conversation Vibe
                              </span>
                              <CustomSelect
                                fullWidth
                                compact
                                variant="inset"
                                icon={Sliders}
                                disabled={disabled || generatingVoice || Boolean(regeneratingSceneId)}
                                ariaLabel="Select conversation vibe"
                                value={englishStyleId}
                                onChange={(val) => {
                                  triggerHaptic('tap');
                                  setEnglishStyleId(val as EnglishNarrationStyleId);
                                }}
                                options={ENGLISH_NARRATION_STYLES.map((st) => ({
                                  value: st.id,
                                  label: st.label,
                                  sublabel: st.hint,
                                }))}
                              />
                            </div>
                          )}
                        </div>
                      )}

                      {englishMode === 'duo' && englishProvider !== 'elevenlabs' && (
                        <div className="space-y-1">
                          <span className="block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                            {englishProvider === 'easyvoice' ? 'Dialogue Pace' : 'Conversation Vibe'}
                          </span>
                          {englishProvider === 'easyvoice' ? (
                            <CustomSelect
                              fullWidth
                              compact
                              variant="inset"
                              icon={Sliders}
                              disabled={disabled || generatingVoice || Boolean(regeneratingSceneId)}
                              ariaLabel="Select EasyVoice dialogue pace"
                              value={easyVoiceSpeed}
                              onChange={(val) => {
                                triggerHaptic('tap');
                                setEasyVoiceSpeed(val);
                              }}
                              options={EASYVOICE_SPEEDS.map((sp) => ({
                                value: sp.id,
                                label: sp.label,
                                sublabel: sp.hint,
                              }))}
                            />
                          ) : (
                            <CustomSelect
                              fullWidth
                              compact
                              variant="inset"
                              icon={Sliders}
                              disabled={disabled || generatingVoice || Boolean(regeneratingSceneId)}
                              ariaLabel="Select conversation vibe"
                              value={englishStyleId}
                              onChange={(val) => {
                                triggerHaptic('tap');
                                setEnglishStyleId(val as EnglishNarrationStyleId);
                              }}
                              options={ENGLISH_NARRATION_STYLES.map((st) => ({
                                value: st.id,
                                label: st.label,
                                sublabel: st.hint,
                              }))}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Collapsible Interactive Scene-by-Scene Scripts (outer + every scene collapsed by default) */}
                <div className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={openAudioDrawer === 'scripts'}
                    onClick={() => {
                      triggerHaptic('tap');
                      setOpenAudioDrawer((prev) => (prev === 'scripts' ? null : 'scripts'));
                    }}
                    className="w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                  >
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                        Scene Scripts
                      </span>
                      <span className="block text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                        {selectedFeatureIds.length} scenes
                        {Object.keys(englishSceneClips).length > 0
                          ? ` · ${Object.keys(englishSceneClips).length} voiced`
                          : ''}
                      </span>
                    </span>
                    <span className="flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      <span>{openAudioDrawer === 'scripts' ? 'Hide' : 'Expand'}</span>
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${openAudioDrawer === 'scripts' ? 'rotate-180' : ''}`}
                      />
                    </span>
                  </button>

                  {openAudioDrawer === 'scripts' && (
                    <div className="p-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-1.5">
                      <div className="flex items-center justify-between gap-2 px-1 pb-0.5">
                        <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                          Tap any scene to edit
                        </span>
                        {openEnglishSceneId !== null && (
                          <button
                            type="button"
                            onClick={() => {
                              triggerHaptic('tap');
                              setOpenEnglishSceneId(null);
                            }}
                            className="text-[11px] font-semibold text-[#FF6A00] hover:underline whitespace-nowrap"
                          >
                            Collapse
                          </button>
                        )}
                      </div>

                      {selectedFeatureIds.map((sceneId, idx) => {
                        const meta = scenes?.find((s) => s.id === sceneId);
                        const indexLabel = meta?.indexLabel ?? String(idx + 1).padStart(2, '0');
                        const titleLabel = meta?.shortTitle ?? `Scene ${idx + 1}`;
                        const clip = englishSceneClips[sceneId];
                        const isRegenThis = regeneratingSceneId === sceneId;
                        const isPlayingThis = auditioningSceneId === sceneId;
                        const lineVal = englishSceneScripts[sceneId] ?? '';
                        const isSceneOpen = openEnglishSceneId === sceneId;

                        return (
                          <div
                            key={sceneId}
                            className="rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden"
                          >
                            <div className="min-h-[38px] px-2.5 py-1.5 flex items-center justify-between gap-2">
                              <button
                                type="button"
                                aria-expanded={isSceneOpen}
                                onClick={() => {
                                  triggerHaptic('tap');
                                  setOpenEnglishSceneId((prev) =>
                                    prev === sceneId ? null : sceneId,
                                  );
                                }}
                                className="min-w-0 flex-1 text-left flex flex-col items-start gap-0.5"
                              >
                                <span className="text-[11px] font-semibold text-[#08246B] dark:text-white leading-snug break-words">
                                  {indexLabel}. {titleLabel}
                                </span>
                                {!isSceneOpen && lineVal && (
                                  <span className="text-[10.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                                    {lineVal}
                                  </span>
                                )}
                              </button>

                              <div className="flex items-center gap-1 shrink-0">
                                {clip && (
                                  <span className="text-[10px] font-mono tabular-nums text-[#059669] dark:text-[#34D399]">
                                    {clip.duration.toFixed(1)}s
                                  </span>
                                )}
                                {clip && (
                                  <button
                                    type="button"
                                    disabled={disabled || generatingVoice}
                                    onClick={() => handleAuditionEnglishScene(sceneId)}
                                    aria-label={isPlayingThis ? `Stop ${titleLabel}` : `Play ${titleLabel}`}
                                    className="w-7 h-7 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-[#08246B] dark:text-white flex items-center justify-center transition-colors"
                                  >
                                    {isPlayingThis ? <Pause size={12} /> : <Play size={12} />}
                                  </button>
                                )}
                                <button
                                  type="button"
                                  aria-label={isSceneOpen ? `Collapse ${titleLabel}` : `Expand ${titleLabel}`}
                                  onClick={() => {
                                    triggerHaptic('tap');
                                    setOpenEnglishSceneId((prev) =>
                                      prev === sceneId ? null : sceneId,
                                    );
                                  }}
                                  className="w-7 h-7 rounded-lg flex items-center justify-center text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white transition-colors"
                                >
                                  <ChevronDown
                                    size={14}
                                    className={`transition-transform duration-200 ${isSceneOpen ? 'rotate-180 text-[#FF6A00]' : ''}`}
                                  />
                                </button>
                              </div>
                            </div>

                            {isSceneOpen && (
                              <div className="p-2.5 pt-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2">
                                <textarea
                                  rows={2}
                                  maxLength={1200}
                                  disabled={disabled || generatingVoice || isRegenThis}
                                  value={lineVal}
                                  onChange={(e) => {
                                    englishManuallyEditedRef.current.add(sceneId);
                                    const nextVal = e.target.value;
                                    setEnglishSceneScripts((prev) => ({ ...prev, [sceneId]: nextVal }));
                                  }}
                                  placeholder={
                                    englishMode === 'duo'
                                      ? 'Host: Your line... || CoHost: |yeah| Reaction...'
                                      : 'Write what the narrator says during this scene...'
                                  }
                                  className="w-full p-2 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11.5px] text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00] resize-y leading-relaxed"
                                />

                                <div className="flex flex-wrap items-center justify-between gap-1.5">
                                  <div className="flex flex-wrap items-center gap-1">
                                    {(
                                      [
                                        { label: '+ Laugh', token: '<laugh>' },
                                        { label: '+ Gasp', token: '<gasp>' },
                                        { label: '+ Yeah', token: '|yeah|' },
                                      ] as const
                                    ).map((cue) => (
                                      <button
                                        key={cue.token}
                                        type="button"
                                        disabled={disabled || generatingVoice || isRegenThis}
                                        onClick={() => handleInsertEnglishCue(sceneId, cue.token)}
                                        className="px-2 py-0.5 rounded-md bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-[10px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white transition-colors"
                                      >
                                        {cue.label}
                                      </button>
                                    ))}
                                  </div>

                                  <div className="flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      disabled={disabled || generatingVoice || Boolean(regeneratingSceneId) || !lineVal.trim()}
                                      onClick={() => void handleRegenerateSingleEnglishScene(sceneId, `${indexLabel}. ${titleLabel}`)}
                                      className="h-7 px-2 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-[10.5px] font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1 disabled:opacity-50 transition-colors"
                                    >
                                      {isRegenThis ? (
                                        <Loader2 size={11} className="animate-spin text-[#FF6A00]" />
                                      ) : (
                                        <RefreshCw size={11} className="text-[#FF6A00]" />
                                      )}
                                      <span>{clip ? 'Re-voice' : 'Voice'}</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        triggerHaptic('tap');
                                        onJumpToScene?.(sceneId);
                                      }}
                                      className="h-7 px-2 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-[10.5px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white transition-colors"
                                    >
                                      Preview
                                    </button>
                                    <button
                                      type="button"
                                      disabled={disabled || generatingVoice || isRegenThis}
                                      onClick={() => {
                                        triggerHaptic('tap');
                                        englishManuallyEditedRef.current.delete(sceneId);
                                        const fresh = buildInteractiveEnglishSceneScripts([sceneId], englishMode)[sceneId];
                                        setEnglishSceneScripts((prev) => ({ ...prev, [sceneId]: fresh }));
                                      }}
                                      className="text-[10px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#FF6A00] transition-colors px-1"
                                    >
                                      Reset
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    disabled={disabled || generatingVoice || Boolean(regeneratingSceneId)}
                    onClick={() => void handleGenerateAllEnglishScenes()}
                    className="w-full sm:w-auto min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#08246B] hover:bg-[#0B308E] disabled:opacity-50 text-xs font-semibold text-white inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    {generatingVoice ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <FlaticonIcon name="fi-rr-waveform-path" className="text-[14px] text-[#FF6A00]" />
                    )}
                    {generatingVoice
                      ? generatingPart
                        ? `Voicing ${generatingPart.kind} ${generatingPart.current}/${generatingPart.total}${generatingSeconds > 0 ? ` · ${generatingSeconds}s` : '...'}`
                        : `Generating... ${generatingSeconds}s`
                      : englishMode === 'duo'
                        ? `Generate Interactive Duo (${selectedFeatureIds.length} Scenes)`
                        : `Generate English Voice (${selectedFeatureIds.length} Scenes)`}
                  </button>
                </div>
              </div>
            )}

            {voiceTab === 'addis' && (
              <div className="space-y-2.5">
                {/* Amharic Voice Engine Switcher: Addis AI (Native Ethiopian) vs ElevenLabs Multilingual v2 */}
                <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EEF2F6] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)]">
                  {(
                    [
                      { id: 'addis', label: 'Addis AI (Native)' },
                      { id: 'elevenlabs', label: 'ElevenLabs v2 (Expressive)' },
                    ] as const
                  ).map((eng) => (
                    <button
                      key={eng.id}
                      type="button"
                      disabled={disabled || generatingVoice}
                      onClick={() => {
                        triggerHaptic('tap');
                        setVoiceError(null);
                        setVoiceErrorReport(null);
                        setAmharicProvider(eng.id);
                      }}
                      className={`min-h-[32px] px-2 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors ${
                        amharicProvider === eng.id
                          ? 'bg-white dark:bg-[var(--dark-surface)] text-[#08246B] dark:text-white border border-[#DDE4EA] dark:border-[var(--dark-border)]'
                          : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white'
                      }`}
                    >
                      {eng.label}
                    </button>
                  ))}
                </div>

                {amharicProvider === 'addis' && addisConfigured === false && (
                  <p className="rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/12 border border-[#FF6A00]/35 px-2.5 py-2 text-[11px] text-[#08246B] dark:text-white leading-relaxed">
                    Add <span className="font-mono font-semibold">ADDIS_API_KEY</span> in{' '}
                    <strong>Settings → Secrets</strong> for native Addis AI voices, or switch to{' '}
                    <strong>ElevenLabs v2</strong> above.
                  </p>
                )}

                {amharicProvider === 'elevenlabs' && elevenLabsConfigured === false && (
                  <p className="rounded-lg bg-[#FFF0E6] dark:bg-[#FF6A00]/12 border border-[#FF6A00]/35 px-2.5 py-2 text-[11px] text-[#08246B] dark:text-white leading-relaxed">
                    Add <span className="font-mono font-semibold">ELEVENLABS_API_KEY</span> in{' '}
                    <strong>Settings → Secrets</strong> to use ElevenLabs Multilingual v2 for expressive Amharic.
                  </p>
                )}

                {/* Collapsible Amharic Voice & Expressiveness (collapsed by default) */}
                <div className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={openAudioDrawer === 'voice_config'}
                    onClick={() => {
                      triggerHaptic('tap');
                      setOpenAudioDrawer((prev) =>
                        prev === 'voice_config' ? null : 'voice_config',
                      );
                    }}
                    className="w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                  >
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                        Voice &amp; Delivery
                      </span>
                      {openAudioDrawer !== 'voice_config' && (
                        <span className="block text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                          {amharicProvider === 'addis'
                            ? `${ADDIS_LANGUAGES.find((l) => l.code === addisLang)?.label ?? 'Amharic'} · ${voices.find((v) => v.id === voiceId)?.name ?? voiceId}`
                            : `${elevenLabsVoices.find((v) => v.id === elevenLabsVoiceA)?.name ?? 'ElevenLabs'} · ${Math.round(amharicStability * 100)}% stability`}
                        </span>
                      )}
                    </span>
                    <span className="flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      <span>{openAudioDrawer === 'voice_config' ? 'Hide' : 'Options'}</span>
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${openAudioDrawer === 'voice_config' ? 'rotate-180' : ''}`}
                      />
                    </span>
                  </button>

                  {openAudioDrawer === 'voice_config' && (
                    <div className="p-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-2.5">
                      {amharicProvider === 'addis' ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <div className="space-y-1">
                            <span className="block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                              Language
                            </span>
                            <CustomSelect
                              fullWidth
                              compact
                              variant="inset"
                              icon={Globe}
                              disabled={disabled || generatingVoice}
                              ariaLabel="Select narration language"
                              value={addisLang}
                              onChange={(val) => {
                                triggerHaptic('tap');
                                setAddisLang(val as AddisLanguageCode);
                              }}
                              options={ADDIS_LANGUAGES.map((lang) => ({
                                value: lang.code,
                                label: lang.label,
                                sublabel: lang.nativeLabel !== lang.label ? lang.nativeLabel : undefined,
                              }))}
                            />
                          </div>

                          <div className="space-y-1">
                            <span className="block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                              Narrator {loadingVoices ? '…' : ''}
                            </span>
                            <CustomSelect
                              fullWidth
                              compact
                              variant="inset"
                              icon={Mic}
                              disabled={disabled || generatingVoice || loadingVoices}
                              ariaLabel="Select voice narrator"
                              value={voiceId}
                              onChange={(val) => {
                                triggerHaptic('tap');
                                setVoiceId(val);
                              }}
                              options={voices.map((v) => ({
                                value: v.id,
                                label: v.name,
                                sublabel: v.gender ? v.gender : undefined,
                              }))}
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-2.5">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <div className="space-y-1">
                              <span className="block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                                ElevenLabs Voice {loadingElevenLabsVoices ? '…' : ''}
                              </span>
                              <CustomSelect
                                fullWidth
                                compact
                                variant="inset"
                                icon={Mic}
                                disabled={disabled || generatingVoice}
                                ariaLabel="Select ElevenLabs multilingual voice"
                                value={elevenLabsVoiceA}
                                onChange={(val) => {
                                  triggerHaptic('tap');
                                  setElevenLabsVoiceA(val);
                                }}
                                options={elevenLabsVoices.map((v) => ({
                                  value: v.id,
                                  label: v.name,
                                  sublabel: v.tone,
                                }))}
                              />
                            </div>

                            <div className="space-y-1">
                              <span className="block text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                                Delivery Style
                              </span>
                              <CustomSelect
                                fullWidth
                                compact
                                variant="inset"
                                icon={Sliders}
                                disabled={disabled || generatingVoice}
                                ariaLabel="Select Amharic delivery pacing style"
                                value={amharicDeliveryStyle}
                                onChange={(val) => {
                                  triggerHaptic('tap');
                                  const nextStyle = val as AmharicDeliveryStyle;
                                  setAmharicDeliveryStyle(nextStyle);
                                  const preset = AMHARIC_DELIVERY_STYLES.find((s) => s.id === nextStyle);
                                  if (preset) setAmharicStability(preset.recommendedStability);
                                }}
                                options={AMHARIC_DELIVERY_STYLES.map((st) => ({
                                  value: st.id,
                                  label: st.label,
                                  sublabel: st.hint,
                                }))}
                              />
                            </div>
                          </div>

                          <div className="rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-3 py-2 space-y-1">
                            <div className="flex items-center justify-between gap-2 text-[11px]">
                              <span className="font-semibold text-[#08246B] dark:text-white">
                                Voice Stability
                              </span>
                              <span className="font-mono tabular-nums text-[#FF6A00] font-semibold">
                                {Math.round(amharicStability * 100)}%
                                {amharicStability >= 0.3 && amharicStability <= 0.45 ? ' · Sweet Spot' : ''}
                              </span>
                            </div>
                            <input
                              type="range"
                              aria-label="ElevenLabs voice stability for Amharic expressiveness"
                              min={0.25}
                              max={0.75}
                              step={0.01}
                              disabled={disabled || generatingVoice}
                              value={amharicStability}
                              onChange={(e) => setAmharicStability(Number(e.target.value))}
                              className="w-full accent-[#FF6A00] cursor-pointer"
                            />
                            <p className="text-[10.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                              30%–45% gives warmer, expressive speech.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Collapsible Narration Script (outer + per-scene collapsible rows by default) */}
                <div className="rounded-xl border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={openAudioDrawer === 'scripts'}
                    onClick={() => {
                      triggerHaptic('tap');
                      setOpenAudioDrawer((prev) => (prev === 'scripts' ? null : 'scripts'));
                    }}
                    className="w-full min-h-[40px] px-3 py-2 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                  >
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold text-[#08246B] dark:text-white">
                        Narration Script
                      </span>
                      <span className="block text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                        {scriptLang === 'am' ? 'Pure Fidel' : 'English'} ·{' '}
                        {matchedSceneLines
                          ? `${matchedSceneLines.length}/${selectedFeatureIds.length} scenes`
                          : `${scriptText.trim().length} chars`}
                      </span>
                    </span>
                    <span className="flex items-center gap-1.5 shrink-0 text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      <span>{openAudioDrawer === 'scripts' ? 'Hide' : 'Expand'}</span>
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${openAudioDrawer === 'scripts' ? 'rotate-180' : ''}`}
                      />
                    </span>
                  </button>

                  {openAudioDrawer === 'scripts' && (
                    <div className="p-2.5 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] space-y-2.5">
                      {/* Quick Language + View Switcher */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={disabled || generatingVoice}
                            onClick={() => {
                              triggerHaptic('tap');
                              scriptManuallyEditedRef.current = false;
                              setAddisLang('am');
                              setScriptLang('am');
                              setScriptText(buildAutoPromoScript(selectedFeatureIds, 'am'));
                            }}
                            className={`text-[11px] font-semibold ${
                              scriptLang === 'am' ? 'text-[#FF6A00]' : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B]'
                            }`}
                          >
                            Auto-fill Amharic
                          </button>
                          <span className="text-[#DDE4EA] dark:text-[var(--dark-border)]">|</span>
                          <button
                            type="button"
                            disabled={disabled || generatingVoice}
                            onClick={() => {
                              triggerHaptic('tap');
                              scriptManuallyEditedRef.current = false;
                              setScriptLang('en');
                              setScriptText(buildAutoPromoScript(selectedFeatureIds, 'en'));
                            }}
                            className={`text-[11px] font-semibold ${
                              scriptLang === 'en' ? 'text-[#FF6A00]' : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B]'
                            }`}
                          >
                            English
                          </button>
                        </div>

                        {matchedSceneLines && (
                          <div className="flex items-center gap-2">
                            {!amharicFullEditor && openAmharicSceneId !== null && (
                              <button
                                type="button"
                                onClick={() => {
                                  triggerHaptic('tap');
                                  setOpenAmharicSceneId(null);
                                }}
                                className="text-[11px] font-semibold text-[#FF6A00] hover:underline whitespace-nowrap"
                              >
                                Collapse
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                triggerHaptic('tap');
                                setAmharicFullEditor((v) => !v);
                              }}
                              className="text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white whitespace-nowrap"
                            >
                              {amharicFullEditor ? 'Scene view' : 'Full text'}
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Expressive Amharic Polish Bar (Pure Fidel + Pacing + SSML Export) */}
                      {scriptLang === 'am' && (
                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] px-2.5 py-2">
                          <div className="flex items-center gap-1.5 min-w-0">
                            {amharicProvider === 'addis' && (
                              <CustomSelect
                                compact
                                variant="inset"
                                icon={Sliders}
                                disabled={disabled || generatingVoice}
                                ariaLabel="Choose Amharic pacing style"
                                value={amharicDeliveryStyle}
                                onChange={(val) => {
                                  triggerHaptic('tap');
                                  const nextStyle = val as AmharicDeliveryStyle;
                                  setAmharicDeliveryStyle(nextStyle);
                                  const preset = AMHARIC_DELIVERY_STYLES.find((s) => s.id === nextStyle);
                                  if (preset) setAmharicStability(preset.recommendedStability);
                                }}
                                options={AMHARIC_DELIVERY_STYLES.map((st) => ({
                                  value: st.id,
                                  label: st.label,
                                  sublabel: st.hint,
                                }))}
                              />
                            )}
                            <button
                              type="button"
                              disabled={disabled || generatingVoice || !scriptText.trim()}
                              onClick={() => {
                                triggerHaptic('tap');
                                scriptManuallyEditedRef.current = true;
                                const polished = polishAmharicForExpressiveTts(scriptText, amharicDeliveryStyle);
                                setScriptText(polished);
                                onNotify('Polished Amharic script to pure Fidel.', 'success');
                              }}
                              className="min-h-[32px] px-2.5 py-1 rounded-lg bg-[#08246B] hover:bg-[#0B308E] disabled:opacity-50 text-[11px] font-semibold text-white whitespace-nowrap transition-colors"
                            >
                              Polish Fidel
                            </button>
                          </div>

                          <button
                            type="button"
                            disabled={disabled || !scriptText.trim()}
                            onClick={async () => {
                              triggerHaptic('tap');
                              const ssml = buildAmharicSsml(scriptText, amharicDeliveryStyle);
                              try {
                                if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                                  await navigator.clipboard.writeText(ssml);
                                }
                                setCopiedSsml(true);
                                onNotify('Copied Amharic SSML.', 'success');
                                window.setTimeout(() => setCopiedSsml(false), 1800);
                              } catch {
                                onNotify('Could not copy SSML automatically.');
                              }
                            }}
                            className="min-h-[32px] px-2.5 py-1 rounded-lg border border-[#DDE4EA] dark:border-[var(--dark-border)] bg-white dark:bg-[var(--dark-surface)] hover:border-[#FF6A00] text-[11px] font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                          >
                            {copiedSsml ? <Check size={12} className="text-[#059669]" /> : <Copy size={12} />}
                            {copiedSsml ? 'Copied' : 'Copy SSML'}
                          </button>
                        </div>
                      )}

                      {matchedSceneLines && !amharicFullEditor ? (
                        <div className="space-y-1.5">
                          {selectedFeatureIds.map((sceneId, idx) => {
                            const meta = scenes?.find((s) => s.id === sceneId);
                            const indexLabel = meta?.indexLabel ?? String(idx + 1).padStart(2, '0');
                            const titleLabel = meta?.shortTitle ?? `Scene ${idx + 1}`;
                            const lineVal = matchedSceneLines[idx] ?? '';
                            const isSceneOpen = openAmharicSceneId === sceneId;

                            const updateSceneLine = (nextLine: string) => {
                              scriptManuallyEditedRef.current = true;
                              const sanitized = nextLine.replace(/\r?\n/g, ' ');
                              const nextLines = matchedSceneLines.map((l, i) => (i === idx ? sanitized : l));
                              setScriptText(nextLines.join('\n'));
                            };

                            return (
                              <div
                                key={sceneId}
                                className="rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] overflow-hidden"
                              >
                                <button
                                  type="button"
                                  aria-expanded={isSceneOpen}
                                  onClick={() => {
                                    triggerHaptic('tap');
                                    setOpenAmharicSceneId((prev) =>
                                      prev === sceneId ? null : sceneId,
                                    );
                                  }}
                                  className="w-full min-h-[38px] px-2.5 py-1.5 flex items-center justify-between gap-2 text-left hover:bg-[#EEF2F6] dark:hover:bg-[var(--dark-elevated)] transition-colors"
                                >
                                  <span className="min-w-0 flex-1 flex flex-col items-start gap-0.5">
                                    <span className="text-[11px] font-semibold text-[#08246B] dark:text-white leading-snug break-words">
                                      {indexLabel}. {titleLabel}
                                    </span>
                                    {!isSceneOpen && lineVal && (
                                      <span className="text-[10.5px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] leading-snug break-words">
                                        {lineVal}
                                      </span>
                                    )}
                                  </span>
                                  <ChevronDown
                                    size={14}
                                    className={`shrink-0 text-[#4B5563] dark:text-[var(--dark-text-secondary)] transition-transform duration-200 ${
                                      isSceneOpen ? 'rotate-180 text-[#FF6A00]' : ''
                                    }`}
                                  />
                                </button>

                                {isSceneOpen && (
                                  <div className="p-2.5 pt-2 border-t border-[#DDE4EA] dark:border-[var(--dark-border)] space-y-2">
                                    <textarea
                                      rows={2}
                                      maxLength={400}
                                      disabled={disabled || generatingVoice}
                                      value={lineVal}
                                      onChange={(e) => updateSceneLine(e.target.value)}
                                      placeholder="የዚህን ክፍል ማብራሪያ እዚህ ይጻፉ..."
                                      className="w-full p-2 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[11.5px] text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00] resize-y leading-relaxed"
                                    />
                                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                                      {scriptLang === 'am' ? (
                                        <div className="flex flex-wrap items-center gap-1">
                                          {(
                                            [
                                              { label: '+ ፣', token: '፣ ' },
                                              { label: '+ ።', token: '። ' },
                                              { label: '+ ...', token: '... ' },
                                              { label: '+ !', token: '! ' },
                                              { label: '+ ?', token: '? ' },
                                            ] as const
                                          ).map((cue) => (
                                            <button
                                              key={cue.label}
                                              type="button"
                                              disabled={disabled || generatingVoice}
                                              onClick={() =>
                                                updateSceneLine(
                                                  lineVal.trim() ? `${lineVal.trimEnd()} ${cue.token.trim()}` : cue.token.trim(),
                                                )
                                              }
                                              className="px-2 py-0.5 rounded-md bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-[10.5px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white transition-colors"
                                            >
                                              {cue.label}
                                            </button>
                                          ))}
                                        </div>
                                      ) : (
                                        <span />
                                      )}
                                      <div className="flex items-center gap-2">
                                        <button
                                          type="button"
                                          onClick={() => {
                                            triggerHaptic('tap');
                                            onJumpToScene?.(sceneId);
                                          }}
                                          className="text-[10.5px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white"
                                        >
                                          Preview
                                        </button>
                                        <button
                                          type="button"
                                          disabled={disabled || generatingVoice}
                                          onClick={() => {
                                            triggerHaptic('tap');
                                            const freshLine = buildAutoPromoScript([sceneId], scriptLang);
                                            updateSceneLine(freshLine);
                                          }}
                                          className="text-[10.5px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#FF6A00]"
                                        >
                                          Reset
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <>
                          <textarea
                            ref={addisTextareaRef}
                            rows={6}
                            maxLength={2500}
                            disabled={disabled || generatingVoice}
                            value={scriptText}
                            onChange={(e) => {
                              scriptManuallyEditedRef.current = true;
                              setScriptText(e.target.value);
                            }}
                            placeholder="የቪዲዮውን ማብራሪያ እዚህ ይጻፉ..."
                            className="w-full p-2.5 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-xs text-[#08246B] dark:text-white focus:outline-none focus:border-[#FF6A00] resize-y leading-relaxed"
                          />

                          {scriptLang === 'am' && (
                            <div className="space-y-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  triggerHaptic('tap');
                                  setShowAmharicTools((v) => !v);
                                }}
                                className="text-[11px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white inline-flex items-center gap-1 transition-colors"
                              >
                                <ChevronDown
                                  size={13}
                                  className={`transition-transform ${showAmharicTools ? 'rotate-180' : ''}`}
                                />
                                {showAmharicTools ? 'Hide pacing marks' : 'Pacing marks (፣ ። ... ! ?)'}
                              </button>
                              {showAmharicTools && (
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {(
                                    [
                                      { label: '+ ፣ Breath', token: '፣ ' },
                                      { label: '+ ። Drop', token: '። ' },
                                      { label: '+ ... Pause', token: '... ' },
                                      { label: '+ ! Energy', token: '! ' },
                                      { label: '+ ? Pitch', token: '? ' },
                                    ] as const
                                  ).map((cue) => (
                                    <button
                                      key={cue.label}
                                      type="button"
                                      disabled={disabled || generatingVoice}
                                      onClick={() => {
                                        triggerHaptic('tap');
                                        scriptManuallyEditedRef.current = true;
                                        const el = addisTextareaRef.current;
                                        if (el && typeof el.selectionStart === 'number') {
                                          const start = el.selectionStart;
                                          const end = el.selectionEnd ?? start;
                                          const next = `${scriptText.slice(0, start)}${cue.token}${scriptText.slice(end)}`;
                                          setScriptText(next);
                                          window.requestAnimationFrame(() => {
                                            el.focus();
                                            const pos = start + cue.token.length;
                                            el.setSelectionRange(pos, pos);
                                          });
                                        } else {
                                          setScriptText((prev) => `${prev}${cue.token}`);
                                        }
                                      }}
                                      className="px-2 py-1 rounded-md bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-[10.5px] font-semibold text-[#4B5563] dark:text-[var(--dark-text-secondary)] hover:text-[#08246B] dark:hover:text-white transition-colors"
                                    >
                                      {cue.label}
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px]">
                        <span className={matchedSceneLines ? 'font-semibold text-[#059669] dark:text-[#34D399]' : 'text-[#4B5563] dark:text-[var(--dark-text-secondary)]'}>
                          {matchedSceneLines
                            ? `Synced to ${matchedSceneLines.length} scenes`
                            : 'Freeform timing'}
                        </span>
                        <span className="font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                          {scriptText.trim().length} / 2500
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    disabled={disabled || generatingVoice || !scriptText.trim()}
                    onClick={() => void handleGenerateAddisVoice()}
                    className="w-full sm:w-auto min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#08246B] hover:bg-[#0B308E] disabled:opacity-50 text-xs font-semibold text-white inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    {generatingVoice ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <FlaticonIcon name="fi-rr-waveform-path" className="text-[14px] text-[#FF6A00]" />
                    )}
                    {generatingVoice
                      ? generatingPart
                        ? `${generatingPart.kind} ${generatingPart.current}/${generatingPart.total}${generatingSeconds > 0 ? ` · ${generatingSeconds}s` : '...'}`
                        : generatingSeconds > 0
                          ? `Generating Voice... ${generatingSeconds}s`
                          : 'Generating Voice...'
                      : matchedSceneLines
                        ? amharicProvider === 'elevenlabs'
                          ? `Generate Expressive Amharic (${matchedSceneLines.length} Scenes)`
                          : `Generate Synced Voice (${matchedSceneLines.length} Scenes)`
                        : amharicProvider === 'elevenlabs'
                          ? 'Generate ElevenLabs Amharic'
                          : 'Generate Addis AI Voice'}
                  </button>
                </div>
              </div>
            )}

            {voiceTab === 'mic' && (
              <div className="flex items-center justify-between gap-2 rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-3">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#08246B] dark:text-white">
                    {recordingMic
                      ? `Recording... ${String(Math.floor(micSeconds / 60)).padStart(2, '0')}:${String(micSeconds % 60).padStart(2, '0')}`
                      : 'Record your own voiceover'}
                  </p>
                  <p className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                    Speak in Amharic or English — mixed automatically on export.
                  </p>
                </div>
                {recordingMic ? (
                  <button
                    type="button"
                    onClick={handleStopMicRecording}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] text-xs font-semibold text-white inline-flex items-center gap-1.5 shrink-0"
                  >
                    <Square size={13} />
                    Stop
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => void handleStartMicRecording()}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-[#FF6A00] hover:bg-[#E65F00] disabled:opacity-50 text-xs font-semibold text-white inline-flex items-center gap-1.5 shrink-0"
                  >
                    <Mic size={14} />
                    Record
                  </button>
                )}
              </div>
            )}

            {voiceTab === 'upload' && (
              <button
                type="button"
                disabled={disabled}
                onClick={() => voiceFileRef.current?.click()}
                className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-dashed border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-xs font-semibold text-[#08246B] dark:text-white inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                <Upload size={14} className="text-[#FF6A00]" />
                Choose Voiceover File (MP3, WAV, M4A)
              </button>
            )}

            {voiceError && (
              <div className="rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 px-2.5 py-2 space-y-2">
                <p className="text-[11px] font-medium text-[#DC2626] dark:text-[#F28B82] leading-relaxed break-words">
                  {voiceError}
                </p>
                {voiceErrorReport && (
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setShowErrorReport((prev) => !prev)}
                        className="text-[10.5px] font-semibold text-[#08246B] dark:text-white underline underline-offset-2"
                      >
                        {showErrorReport ? 'Hide developer error details' : 'View full error details'}
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleCopyErrorReport()}
                        className="min-h-[28px] px-2.5 py-1 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] hover:border-[#FF6A00] text-[10.5px] font-semibold text-[#08246B] dark:text-white inline-flex items-center gap-1 transition-colors"
                      >
                        {copiedErrorReport ? <Check size={12} className="text-[#10B981]" /> : <Copy size={12} />}
                        {copiedErrorReport ? 'Copied' : 'Copy for Developers'}
                      </button>
                    </div>
                    {showErrorReport && (
                      <pre className="max-h-48 overflow-auto rounded-lg bg-white/90 dark:bg-[var(--dark-canvas)] border border-[#EF4444]/25 p-2 text-[10px] font-mono leading-relaxed text-[#08246B] dark:text-[var(--dark-text-secondary)] whitespace-pre-wrap break-all select-all">
                        {voiceErrorReport}
                      </pre>
                    )}
                  </div>
                )}
              </div>
            )}

            {narrationBuffer && (
              <div className="rounded-xl bg-[#F5F7FA] dark:bg-[var(--dark-canvas)] border border-[#DDE4EA] dark:border-[var(--dark-border)] p-2.5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#08246B] dark:text-white leading-snug break-words">
                      {narrationLabel || 'Voice Narration'}
                    </p>
                    <p className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)]">
                      {isSceneSyncedVoice
                        ? `${selectedFeatureIds.length} scenes synced · ${videoDurationSec.toFixed(1)}s`
                        : `Voice ${narrationBuffer.duration.toFixed(1)}s · Video ${videoDurationSec.toFixed(1)}s`}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={handleToggleVoicePreview}
                      aria-label={previewingVoice ? 'Stop voice preview' : 'Play voice preview'}
                      className="w-8 h-8 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#08246B] dark:text-white hover:border-[#FF6A00] flex items-center justify-center"
                    >
                      {previewingVoice ? <Pause size={13} /> : <Play size={13} />}
                    </button>
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => {
                        setVoicePreviewBlob(null);
                        onClearNarration();
                      }}
                      aria-label="Remove narration"
                      className="w-8 h-8 rounded-lg bg-white dark:bg-[var(--dark-surface)] border border-[#DDE4EA] dark:border-[var(--dark-border)] text-[#4B5563] hover:text-[#EF4444] flex items-center justify-center"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] shrink-0">
                    Voice Vol
                  </span>
                  <input
                    type="range"
                    aria-label="Narration volume"
                    min={0.2}
                    max={1.25}
                    step={0.05}
                    disabled={disabled}
                    value={narrationVolume}
                    onChange={(e) => onNarrationVolumeChange(Number(e.target.value))}
                    className="flex-1 accent-[#FF6A00] cursor-pointer"
                  />
                  <span className="text-[11px] font-mono tabular-nums text-[#4B5563] dark:text-[var(--dark-text-secondary)] w-9 text-right">
                    {Math.round(narrationVolume * 100)}%
                  </span>
                </div>

                <label className="flex items-center justify-between gap-2 pt-1 border-t border-[#DDE4EA]/70 dark:border-[var(--dark-border)] text-[11px] text-[#4B5563] dark:text-[var(--dark-text-secondary)] cursor-pointer select-none">
                  <span className="inline-flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={syncVideoToVoice}
                      disabled={disabled}
                      onChange={(e) => onSyncVideoToVoiceChange(e.target.checked)}
                      className="rounded border-[#DDE4EA] accent-[#FF6A00]"
                    />
                    <span className="font-medium text-[#08246B] dark:text-white">
                      Sync video timing to voice
                    </span>
                  </span>
                  {syncVideoToVoice && (
                    <span className="text-[10.5px] font-semibold text-[#059669] dark:text-[#34D399] shrink-0">
                      {isSceneSyncedVoice ? 'Per-scene locked' : 'Duration synced'}
                    </span>
                  )}
                </label>

                {narrationOverflows && (
                  <p className="text-[11px] text-[#FF6A00]">
                    Voice is longer than the fixed video ({videoDurationSec.toFixed(0)}s) — turn on Sync video timing to voice so the end isn&apos;t clipped.
                  </p>
                )}
              </div>
            )}
          </div>
          )}
        </div>
      )}
    </div>
  );
}
