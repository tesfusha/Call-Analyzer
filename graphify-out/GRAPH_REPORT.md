# Graph Report - Call-Analyzer  (2026-12-21)

## Corpus Check
- 265 files · ~466,568 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 40 file(s) not represented in the graph (top: .xml 23, (none) 8, .example 2)

## Summary
- 3400 nodes · 10390 edges · 127 communities (88 shown, 39 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 115 edges (avg confidence: 0.86)
- Token cost: 191,153 input · 0 output

## Graph Freshness
- Built from commit: `959a27fe`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Calls Context API
- State Store & Sanitizers
- Capacitor Bridge & Provider
- Telegram Support Bot
- ethiopianCalendar.ts
- Back Navigation & Hooks
- Native App Notification Store
- Call Records & Wrapped
- Promo Audio & TTS
- Missed Call Alarm Engine
- Android Notification Helper
- AdminCallsHeaderLab.tsx
- apkUploader.ts
- AnalyticsTab.tsx
- Career Hub Tab
- Wish & Quick Reply Composer
- Call Log Import Parser
- Contact Import & Insights
- Notifications Native Plugin
- App Shell & Tab Prefetch
- Promo Video Studio
- Agent Rules & Spec Templates
- Admin Tab & Broadcasts
- ContactDetailModal.tsx
- Preview Lab Call Screens
- App Info & Promo Kit
- career.ts
- Ethiopia Carriers & i18n
- Android Call Log Reader
- useCalls
- Call Log Sync Plugin
- package.json
- AdminPopToastStyleLab.tsx
- Spec Kit Shell Scripts
- Help & FAQ Bot
- Background Sync Workers
- Spec Kit Workflow Config
- ShotCraft Promo Renderer
- Background Call Alerts
- Promo Scene Renderer
- Promo Reference Analyzer (Gemini)
- Compact Settings Controls
- Gamification & Milestones
- AuthForm.tsx
- Settings Tab
- dependencies
- Promo Tests & UI Sounds
- Call Log Cloud Sync
- Biometric Auth Plugin
- Milestone Share Cards
- apiBase.ts
- File Export Plugin
- Home Screen Widget
- Career Profile Editing
- Dev Dependencies & Lint
- HomeWidgetBridgePlugin.kt
- APK Hosting Routes
- Phases
- Phone Contacts Plugin
- IndexedDB Storage
- Explainer Promo Renderer
- Design Version Switcher
- triggerHaptic
- Date Time Picker
- Plan: Splitting `src/store/CallsContext.tsx`
- Firebase Auth Native Plugin
- APK Update Download
- Higgsfield Promo Renderer
- ReportRange.tsx
- Product Roadmap Phases
- TypeScript Config
- Native Theme Bars Plugin
- Cloud Run Backend Docs
- Privacy & Data Invariants
- Server Auth & Config
- Screen Recorder
- Update Checker
- Call Log Sync TS Interface
- Vite Build Config
- Server Startup & Rate Limits
- Notifications TS Interface
- Trend Chart (Preview)
- Android Main Activity
- Career Hub Docs
- homeWidget.ts
- PIN Lock Security
- README Feature Overview
- Boot Receiver & Sync Engine
- Android Example Tests
- Addis TTS Proxy
- Settings Tab Props
- Notification Alarm Receiver
- Notification Trigger Tests
- Bottom Nav & Scroll
- npm Scripts
- Error Boundary
- PWA Install & Offline
- Android Signing & Release
- Promo SFX Licences
- Biometric TS Interface
- index.html Boot Scripts
- AnalyticsTabProps
- dispatchBackNavigation
- signInWithGooglePopupSync
- Call Log Listener Interface
- File Export TS Interface
- Capacitor Config
- Bilingual & Widget Roadmap
- Capacitor Global API
- Firebase Auth TS Interface
- Home Widget TS Interface
- Status Bar TS Interface
- firebase.ts
- Calendar View Props
- Usage Tab Props
- Back Handler Entry
- Vercel Config
- @capacitor/android@^8.6.2
- recharts

## God Nodes (most connected - your core abstractions)
1. `CallsProvider()` - 155 edges
2. `CallsContextValue` - 133 edges
3. `triggerHaptic()` - 118 edges
4. `useCalls()` - 105 edges
5. `react` - 89 edges
6. `lucide-react` - 81 edges
7. `AppShell()` - 78 edges
8. `getContactKey()` - 77 edges
9. `getCapacitor()` - 61 edges
10. `useBackHandler()` - 61 edges

## Surprising Connections (you probably didn't know these)
- `Phase 5: Clean up` --references--> `useCalls()`  [INFERRED]
  docs/CALLS_CONTEXT_SPLIT_PLAN.md → src/store/CallsContext.tsx
- `Why` --references--> `CallsContextValue`  [INFERRED]
  docs/CALLS_CONTEXT_SPLIT_PLAN.md → src/store/CallsContext.tsx
- `Why` --references--> `CallsProvider()`  [INFERRED]
  docs/CALLS_CONTEXT_SPLIT_PLAN.md → src/store/CallsContext.tsx
- `Why` --references--> `useCalls()`  [INFERRED]
  docs/CALLS_CONTEXT_SPLIT_PLAN.md → src/store/CallsContext.tsx
- `Constraints the split must respect` --references--> `getContactKey()`  [INFERRED]
  docs/CALLS_CONTEXT_SPLIT_PLAN.md → src/lib/contacts.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Cloud Run backend services** — docs_cloud_run_deploy_express_backend_server, docs_cloud_run_deploy_api_health_endpoint, docs_cloud_run_deploy_telegram_support_bot, docs_cloud_run_deploy_promo_tts_routes, docs_cloud_run_deploy_secret_manager [EXTRACTED 1.00]
- **Screen lock PIN protection across docs** — readme_screen_lock_pin, security_spec_screen_lock_erasure, walkthrough_pin_bruteforce_protection, walkthrough_biometric_prelock_gate [INFERRED 0.85]
- **On-device privacy & Firestore minimization model** — readme_privacy_first_local_storage, security_spec_local_only_storage_invariant, security_spec_admin_pii_isolation, security_spec_global_default_deny, walkthrough_firestore_rules_pii_isolation [INFERRED 0.85]
- **Spec-Kit SDD Workflow Artifacts** — _specify_memory_constitution_project_constitution, _specify_templates_spec_template_feature_specification_template, _specify_templates_plan_template_implementation_plan_template, _specify_templates_tasks_template_tasks_template, _specify_templates_checklist_template_checklist_template [INFERRED 0.95]

## Communities (127 total, 39 thin omitted)

### Community 1 - "State Store & Sanitizers"
Cohesion: 0.04
Nodes (93): Phase 0: Safety net, BackgroundAlertPlan, DeviceCallLogStats, NativeActiveSimInfo, NativeAlarmReliabilityStatus, NativeBiometricStatus, NotificationActionEvent, decodeIfQuotedPrintableText() (+85 more)

### Community 2 - "Capacitor Bridge & Provider"
Cohesion: 0.05
Nodes (89): AndroidPermissionsModal(), handleBatteryExemption(), handleOpenExactAlarm(), handleRequestAll(), handleRequestCallsRow(), handleRequestContactsRow(), handleRequestNotificationsRow(), SetupStep (+81 more)

### Community 3 - "Telegram Support Bot"
Cohesion: 0.06
Nodes (85): AdminMiddleware, adminReplyTargetMap, allowSlidingWindow(), buildLoginExpiredReply(), buildLoginStartPromptReply(), callTelegramApi(), chatFeedbackModeMap, chatLanguageMap (+77 more)

### Community 4 - "ethiopianCalendar.ts"
Cohesion: 0.10
Nodes (32): CallWrappedModal(), DateRangePicker(), PRESETS, CALENDAR_META, CalendarCategory, CalendarContextSlice, MONTHS_1_TO_13, buildCallWrappedCaption() (+24 more)

### Community 5 - "Back Navigation & Hooks"
Cohesion: 0.06
Nodes (63): lucide-react, motion, react, react-dom, AchievementsModal(), BadgeIcon(), ContactMilestoneModal, AppGuideModal() (+55 more)

### Community 6 - "Native App Notification Store"
Cohesion: 0.10
Nodes (4): AppNotificationDisplay, AppNotificationStore, MorningSummaryConfig, ScheduledNotificationRecord

### Community 7 - "Call Records & Wrapped"
Cohesion: 0.06
Nodes (51): hasNativeFileExportPlugin(), runNativeFileExport(), isLegacySampleCall(), isLegacySampleContactProfile(), isLegacySampleScheduledCall(), buildAdmin2DemoShowcase(), DEMO_RECORDING_SCENE_PLAN, DemoRecordingSceneItem (+43 more)

### Community 8 - "Promo Audio & TTS"
Cohesion: 0.06
Nodes (64): PromoAudioPanel(), handleAuditionEnglishScene(), handleGenerateAddisVoice(), synthesizeSingleChunk(), handleGenerateAllEnglishScenes(), handleMusicFileChange(), handleStartMicRecording(), handleVoiceFileChange() (+56 more)

### Community 9 - "Missed Call Alarm Engine"
Cohesion: 0.10
Nodes (4): CallLogSyncEngine, CallLogSyncStore, RecentCallSim, PendingMissedAlarm

### Community 10 - "Android Notification Helper"
Cohesion: 0.07
Nodes (5): CallbackActionActivity, MissedCallActionReceiver, NotificationHelper, AppNotificationActionActivity, AppNotificationActionReceiver

### Community 11 - "AdminCallsHeaderLab.tsx"
Cohesion: 0.13
Nodes (19): AdminCallsHeaderLab(), handleSelectWinner(), CallsHeaderLayoutOptionId, DirFilterKey, LAYOUT_META, loadSavedWinner(), SAMPLE_PREVIEW_CALLS, saveWinner() (+11 more)

### Community 12 - "apkUploader.ts"
Cohesion: 0.20
Nodes (21): TelegramStatusResponse, getConfiguredApiBaseUrl(), isStaticOnlyClient(), resolveApiUrl(), deleteHostedApk(), fetchLatestHostedApk(), listHostedApks(), MAX_CLIENT_APK_BYTES (+13 more)

### Community 13 - "AnalyticsTab.tsx"
Cohesion: 0.05
Nodes (96): AnalyticsContextSlice, AnalyticsTab, AnalyticsTabContent, CallWrappedModal, SUB_TAB_META, SubTab, CarrierUssdModal(), EmergencyIcon() (+88 more)

### Community 14 - "Career Hub Tab"
Cohesion: 0.08
Nodes (44): AvailabilityBadge(), CAREER_CATEGORIES, CAREER_CATEGORY_KEY_MAP, CareerAvatar(), CareerChatModal(), handleDeleteMsg(), handleSend(), CareerContextSlice (+36 more)

### Community 15 - "Wish & Quick Reply Composer"
Cohesion: 0.08
Nodes (45): QuickReplyModal(), handleCopy(), handleSelectLang(), handleSelectTemplate(), buildTemplateKey(), ComposerCategory, getInitials(), getTemplateCategory() (+37 more)

### Community 16 - "Call Log Import Parser"
Cohesion: 0.08
Nodes (43): buildCallDedupKey(), buildSampleCalls(), Column, COLUMN_ALIASES, CURRENT_BACKUP_SCHEMA_VERSION, detectTextDelimiter(), evaluateTable(), fnv1a() (+35 more)

### Community 17 - "Contact Import & Insights"
Cohesion: 0.06
Nodes (48): RFC-2426, CONTACT_COLLATOR, ContactSort, handleImportFile(), TagFilter, UNSAVED_QUICK_TAGS, UnsavedQuickTag, BestCallTimeInsight (+40 more)

### Community 19 - "App Shell & Tab Prefetch"
Cohesion: 0.09
Nodes (36): AdminTab, AnalyticsTab, AndroidPermissionsModal, AppGuideModal, AppShell(), AppShellV106, AppShellV107, AppShellV110 (+28 more)

### Community 20 - "Promo Video Studio"
Cohesion: 0.05
Nodes (63): ActiveScene, ALL_FEATURE_IDS, ASPECT_CONFIG, AspectKey, canvasToPngBlob(), ExportQualityKey, FEATURE_CATALOG, FeatureSceneTemplate (+55 more)

### Community 21 - "Agent Rules & Spec Templates"
Cohesion: 0.06
Nodes (31): Project Constitution (unfilled placeholder), Checklist Template, Constitution Template, Implementation Plan Template, Project Structure Options (single, web, mobile+API), Technical Context, Feature Specification Template, Functional Requirements (FR-xxx) (+23 more)

### Community 22 - "Admin Tab & Broadcasts"
Cohesion: 0.08
Nodes (43): ADMIN_QUICK_REPLIES, AdminCategory, AdminTabContent, AdminTabContentProps, AdminTabProps, BROADCAST_SAMPLES, broadcastKindMeta(), BroadcastSamplePreset (+35 more)

### Community 23 - "ContactDetailModal.tsx"
Cohesion: 0.07
Nodes (75): AdminCompactSettingsLab(), PreviewWidthMode, CallDetailModal(), CallModalCategory, CategoryPanel(), CompactSegmentedPillOption, CompactSegmentedPills(), CompactSegmentedPillsProps (+67 more)

### Community 24 - "Preview Lab Call Screens"
Cohesion: 0.06
Nodes (53): AutoScrollText(), AchievementsModal, CALLS_META, CallsCategory, CallsTabContent, CallsTabContentProps, callStatusTextClass(), DirectionIcon() (+45 more)

### Community 25 - "App Info & Promo Kit"
Cohesion: 0.06
Nodes (43): ADMIN_RELEASE_NOTES, APP_FEATURES, APP_PRIVACY_NOTE, APP_RELEASE_LABEL, APP_TELEGRAM_HANDLE, APP_TELEGRAM_URL, APP_VERSION, APP_VERSION_CODE (+35 more)

### Community 26 - "career.ts"
Cohesion: 0.22
Nodes (19): clearCloudCallLogBatches(), fetchMyCareerProfile(), parseCareerMessageDoc(), parseCareerProfileDoc(), rateCareerProfile(), saveCareerProfile(), sendCareerMessage(), setCareerProfileVerified() (+11 more)

### Community 27 - "Ethiopia Carriers & i18n"
Cohesion: 0.08
Nodes (26): applyDetectedSimsToConfig(), BundleAlertItem, BundleSavingsRecommendation, BundleStatus, CarrierName, CarrierPreset, DEFAULT_SIM_LABELS, DEFAULT_VOICE_BUNDLES (+18 more)

### Community 28 - "Android Call Log Reader"
Cohesion: 0.15
Nodes (6): CallLogReader, ActiveSimInfo, CallLogPageResult, CallLogStats, SimLookup, NativeCallEntry

### Community 29 - "useCalls"
Cohesion: 0.07
Nodes (76): AdminTab, BrandLogo(), ContactAvatar(), ContactAvatarSize, ICON_SIZES, SIZE_CLASSES, DarkModeToggle(), EthiopianCalendarView (+68 more)

### Community 31 - "package.json"
Cohesion: 0.12
Nodes (16): @flaticon/flaticon-uicons@^3.3.1, jspdf@^4.2.1, jspdf-autotable@^5.0.9, kenat@^4.0.0, qrcode@^1.5.4, tsx@^4.23.15, name, private (+8 more)

### Community 32 - "AdminPopToastStyleLab.tsx"
Cohesion: 0.18
Nodes (15): AdminPopToastStyleLab(), handlePopLive(), buildSamplePop(), SAMPLE_TABS, SampleKey, TOAST_OPTIONS, accentBarColor(), DEFAULT_POP_TOAST_STYLE (+7 more)

### Community 33 - "Spec Kit Shell Scripts"
Cohesion: 0.12
Nodes (32): check-prerequisites.sh script, check_dir(), check_file(), find_specify_root(), format_speckit_command(), get_current_branch(), get_feature_paths(), get_invoke_separator() (+24 more)

### Community 34 - "Help & FAQ Bot"
Cohesion: 0.11
Nodes (27): ADMIN_STARTER_PROMPTS, BotChatItem, createInitialBotMessages(), getCategoryIcon(), HelpSupportInitialTab, HelpSupportModal(), handleActionClick(), handleBotSubmit() (+19 more)

### Community 35 - "Background Sync Workers"
Cohesion: 0.09
Nodes (3): CallLogSyncWorker, PhoneStateReceiver, ScheduledNotificationWorker

### Community 36 - "Spec Kit Workflow Config"
Cohesion: 0.05
Nodes (37): args, inputs, integration, spec, speckit_review_plan_verdict, speckit_review_spec_verdict, default, prompt (+29 more)

### Community 37 - "ShotCraft Promo Renderer"
Cohesion: 0.29
Nodes (31): clamp01(), computeDeckDealCueNormalized(), drawBrushedGraphiteStage(), drawCaptionOverlay(), drawFittedText(), drawRecipeTag(), drawShotBillSlider(), drawShotCalendarCrane() (+23 more)

### Community 38 - "Background Call Alerts"
Cohesion: 0.12
Nodes (3): PhoneNormalizer, BackgroundAlerts, BackgroundAlertsTest

### Community 39 - "Promo Scene Renderer"
Cohesion: 0.17
Nodes (27): isPromoExplainerSceneId(), isPromoHiggsfieldSceneId(), APP_TABS, clamp01(), computeTouchMotion(), drawCallDirectionIcon(), drawFittedLine(), drawNavIcon() (+19 more)

### Community 40 - "Promo Reference Analyzer (Gemini)"
Cohesion: 0.07
Nodes (30): express@^5.3.0, @google/genai@^3.6.1, express, @google/genai, ALLOWED_IMAGE_MIMES, AnalyzedReferenceShot, analyzeRateWindow, AuthedRequest (+22 more)

### Community 41 - "Compact Settings Controls"
Cohesion: 0.11
Nodes (25): AppearanceCompactPanel(), AppearanceSubTab, BOTTOM_NAV_OPTIONS, DATE_HEADER_OPTIONS, FONT_STYLE_OPTIONS, QUICK_ACTION_OPTIONS, SAVED_CONTACTS_LAYOUT_OPTIONS, CompactToggleSwitch() (+17 more)

### Community 42 - "Gamification & Milestones"
Cohesion: 0.06
Nodes (51): applyDailyAppOpen(), computeContactStatuses(), createTagOrNotePointEntry(), detectContactMilestonePoints(), detectQuickMissedCallbacks(), eatDateDiffDays(), formatCompactTalkTime(), getEffectiveStreak() (+43 more)

### Community 43 - "AuthForm.tsx"
Cohesion: 0.17
Nodes (8): AuthForm(), handleTelegram(), AuthFormMode, COMPACT_HIGHLIGHTS, LandingHero(), PrivacyPolicyModal(), LandingHeroV105(), LEDGER_PILLARS

### Community 44 - "Settings Tab"
Cohesion: 0.08
Nodes (39): ACCORDION_SECTIONS, AccordionSectionMeta, AchievementsModal, ALERT_TYPE_OPTIONS, AlertTypeToggleKey, AutoBackupFrequency, CALLBACK_DELAY_OPTIONS, EVENT_LEAD_OPTIONS (+31 more)

### Community 45 - "dependencies"
Cohesion: 0.09
Nodes (22): dependencies, @capacitor/app@^8.1.2, @capacitor/core@^8.6.2, @capacitor/filesystem@^8.1.5, @capacitor/share@^8.0.3, firebase@^13.4.0, lucide-react@^0.546.0, motion@^12.23.24 (+14 more)

### Community 46 - "Promo Tests & UI Sounds"
Cohesion: 0.12
Nodes (18): AMHARIC_SCENE_LINES, ENGLISH_SCENE_LINES, MixPromoAudioOptions, AMHARIC_EXPLAINER_SCENE_LINES, ENGLISH_EXPLAINER_SCENE_LINES, getPromoExplainerPackById(), PROMO_EXPLAINER_PACKS, PROMO_EXPLAINER_SCENE_CATALOG (+10 more)

### Community 47 - "Call Log Cloud Sync"
Cohesion: 0.12
Nodes (22): chunkCallsForCloud(), ChunkedCloudBatch, CLOUD_CALL_SYNC_PULL_PAGE_SIZE, CloudCallSyncProgress, CloudWriteOp, CompactCloudCall, computeCallsSyncFingerprint(), computeChunkHash() (+14 more)

### Community 49 - "Milestone Share Cards"
Cohesion: 0.10
Nodes (30): handleDownload(), handleShare(), handleDownload(), handleShare(), fitSvgFontSize(), MilestoneShareCardPreview(), RADAR_RINGS, RING_CIRCUMFERENCE (+22 more)

### Community 50 - "apiBase.ts"
Cohesion: 0.32
Nodes (11): handleSaveServerUrl(), VercelBackendCard(), handleResetSameOrigin(), handleSaveAndTest(), ApiServerHealthResult, clearConfiguredApiBaseUrl(), getEnvApiBaseUrl(), getSavedApiBaseUrl() (+3 more)

### Community 53 - "Career Profile Editing"
Cohesion: 0.12
Nodes (16): CareerPhotoCropModal(), handleApplyCrop(), handlePointerMove(), handleZoomChange(), CareerProfileEditModal(), handleJumpToStep(), handleNext(), handleSave() (+8 more)

### Community 54 - "Dev Dependencies & Lint"
Cohesion: 0.11
Nodes (17): devDependencies, eslint@^10.15.0, @firebase/eslint-plugin-security-rules@^0.0.2, tailwindcss@^4.3.3, @types/node@^22.14.0, @types/react@^19.3.0, @types/react-dom@^19.3.0, typescript@^7.0.2 (+9 more)

### Community 56 - "APK Hosting Routes"
Cohesion: 0.17
Nodes (20): activeUploads, APK_UPLOAD_CHUNK_BYTES, AuthedRequest, cleanupExpiredUploads(), computeFileSha256(), ensureApkStorageDir(), getApkStorageDir(), getStatsFilePath() (+12 more)

### Community 57 - "Phases"
Cohesion: 0.25
Nodes (8): Phase 1: Move the pure code out (no React changes), Phase 2: Split the published value, not the state, Phase 4: Move state into slice modules, behind one hydration coordinator, Phase 5: Clean up, Phases, AutoLockMinutes, ImportCounts, ThemePreference

### Community 59 - "IndexedDB Storage"
Cohesion: 0.14
Nodes (24): Constraints the split must respect, clearLegacyUserLocalStorage(), getScopedWithLegacyMigration(), idbClearUser(), idbDeleteScoped(), idbGetAllScopedForUser(), idbGetScoped(), idbSetScoped() (+16 more)

### Community 60 - "Explainer Promo Renderer"
Cohesion: 0.33
Nodes (22): clamp01(), drawDefaultDemo(), drawExplainerCaption(), drawExplainerOutro(), drawFittedText(), drawGridStage(), drawHighEnergySignature(), drawHighEnergySpark() (+14 more)

### Community 61 - "Design Version Switcher"
Cohesion: 0.13
Nodes (18): App(), Window, applyDomAttribute(), currentVersion, DesignVersion, getDesignVersion(), initDesignVersion(), listeners (+10 more)

### Community 62 - "triggerHaptic"
Cohesion: 0.10
Nodes (24): InteractiveHeaderPreview(), resetFilters(), toggleFilters(), toggleSearch(), SampleCallRows(), ViewDropdownPill(), AppLockOverlay(), closeRecovery() (+16 more)

### Community 63 - "Date Time Picker"
Cohesion: 0.15
Nodes (18): buildCalendarCells(), DatePickerField(), DateTimePicker(), commitDate(), selectDay(), setHour12(), setMinuteVal(), setPeriod() (+10 more)

### Community 64 - "Plan: Splitting `src/store/CallsContext.tsx`"
Cohesion: 0.29
Nodes (6): Effort estimate, Plan: Splitting `src/store/CallsContext.tsx`, Risks and mitigations, Target shape, Verification after each phase, Why

### Community 66 - "APK Update Download"
Cohesion: 0.16
Nodes (13): UpdateNoticeModal(), handleCancelDownload(), handleInstallApk(), handlePauseClick(), handleStartDownload(), UpdateNoticeModalProps, ApkDownloader, bytesToHex() (+5 more)

### Community 67 - "Higgsfield Promo Renderer"
Cohesion: 0.27
Nodes (22): clamp01(), drawChannelMotionScene(), drawEditorialCollageScene(), drawFittedText(), drawHiggsfieldCaption(), drawPaperDioramaScene(), drawPaperTexture(), drawQrBlock() (+14 more)

### Community 68 - "ReportRange.tsx"
Cohesion: 0.40
Nodes (5): ReportRange, ReportRangeProvider(), useRangeState(), DateRangeFilter, TimeRange

### Community 69 - "Product Roadmap Phases"
Cohesion: 0.12
Nodes (19): Dual-SIM Usage & ETB Spend Tracking (Ethio Telecom / Safaricom), Missed-Call Heads-up Notifications, Streaks, Score, Badges & Milestone Cards, Best Time to Call & 30-Day Airtime Savings Advisor, Smart Ethio Telecom & Safaricom Bundle Alerts, Bundle, CSS & APK Speed Trim, Monthly Call Wrapped Share Card, One-Tap Callback Quick-Reply (+11 more)

### Community 70 - "TypeScript Config"
Cohesion: 0.11
Nodes (18): compilerOptions, allowImportingTsExtensions, allowJs, experimentalDecorators, isolatedModules, jsx, lib, module (+10 more)

### Community 72 - "Cloud Run Backend Docs"
Cohesion: 0.13
Nodes (17): GET /api/health, Hosting Backend on Google Cloud Run, Express backend (server.ts) on port 8080, Promo TTS routes (Gemini / Addis), Google Secret Manager secrets, Telegram Support Bot (webhook), VITE_API_BASE_URL build-time backend URL, robots.txt (disallow /api/) (+9 more)

### Community 73 - "Privacy & Data Invariants"
Cohesion: 0.17
Nodes (16): Admin Setup (Firestore Console), Firestore /admins/{uid} allowlist, Firestore /dailyActive/{yyyy-MM-dd}_{uid}, Firestore /userRegistry/{uid}, Firestore /users/{uid}, Admin Customer-PII Isolation, Minimal Daily Active Client Pings, Data Invariants (+8 more)

### Community 74 - "Server Auth & Config"
Cohesion: 0.12
Nodes (12): ALLOWED_AUDIO_HOSTS, ALLOWED_LANGUAGES, AuthedRequest, AuthenticatedUser, FALLBACK_VOICES_BY_LANG, FIREBASE_CONFIG, FirebaseAppletConfig, tokenVerifyCache (+4 more)

### Community 75 - "Screen Recorder"
Cohesion: 0.22
Nodes (17): createMediaRecorderWithFallback(), RecordScreenButton(), RecordScreenButtonProps, ScreenRecorderController, ScreenRecorderPolicyPromptProps, ScreenRecordingPill(), ScreenRecordingPillProps, useScreenRecorder() (+9 more)

### Community 76 - "Update Checker"
Cohesion: 0.18
Nodes (18): UPDATE_CHECK_INTERVAL_MS, UPDATE_VERSION_URL, checkForAppUpdate(), checkForAppUpdateDetailed(), clearSessionPausedUpdate(), evaluateNoticeAgainstCurrentBuild(), fetchFirestoreReleaseConfig(), getDismissedUpdateCode() (+10 more)

### Community 78 - "Vite Build Config"
Cohesion: 0.13
Nodes (8): @tailwindcss/vite@^4.3.3, vite@^8.3.0, @vitejs/plugin-react@^6.1.1, @tailwindcss/vite, vite, @vitejs/plugin-react, collectUsedFlaticonClasses(), trimFlaticonUicons()

### Community 79 - "Server Startup & Rate Limits"
Cohesion: 0.15
Nodes (9): checkRateLimit(), getAddisApiKey(), normalizeVoicesResponse(), startServer(), ensureWavBuffer(), extractGeminiAudioBuffer(), shutdown(), validateAddisGenerateInput() (+1 more)

### Community 81 - "Trend Chart (Preview)"
Cohesion: 0.25
Nodes (13): buildTrendSeries(), computePreviousPeriodDelta(), valueOf(), formatMetricAxis(), formatMetricValue(), getMetricValue(), InsightsRangeKey, monthKey() (+5 more)

### Community 83 - "Career Hub Docs"
Cohesion: 0.32
Nodes (13): Career Chat (CareerChatModal), Career Hub Next Features Roadmap, Shareable Digital Business Card & QR Code, Ethiopian Talent Hub (CareerTab), Job / Gig Board, Languages & Years of Experience, Profile Photo Crop & Resize (CareerPhotoCropModal), Portfolio Image Gallery (+5 more)

### Community 84 - "homeWidget.ts"
Cohesion: 0.14
Nodes (20): getTimeGreeting(), WelcomeHero(), DEFAULT_SIM_SYNC_PREFS, CalendarLang, UpcomingHoliday, buildHomeWidgetSnapshot(), HomeWidgetSnapshot, WidgetBundleStatusLevel (+12 more)

### Community 85 - "PIN Lock Security"
Cohesion: 0.24
Nodes (12): bytesToHex(), clearPinLockoutState(), derivePinBits(), getPinLockoutDelayMs(), hashPin(), hexToBytes(), isValidPinHash(), isWebCryptoAvailable() (+4 more)

### Community 86 - "README Feature Overview"
Cohesion: 0.17
Nodes (12): Interactive Analytics & PDF/HTML/CSV/JSON Exports, Call Analyzer - ETH (README), CallLogSync Capacitor plugin, Emil Kowalski Design Engineering Skills, Ethiopian Calendar (kenat), Graphify knowledge-graph skill, Matt Pocock Engineering Skills, Quiet Contacts & Weekly Reconnect Goal (+4 more)

### Community 89 - "Addis TTS Proxy"
Cohesion: 0.25
Nodes (11): decodeInlineAudioBuffer(), detectAudioMimeStrict(), extractStringField(), extractUpstreamErrorSummary(), isTrustedAudioDownloadUrl(), callAddisTtsEndpoint(), callEasyVoiceSingle(), attemptCall() (+3 more)

### Community 90 - "Settings Tab Props"
Cohesion: 0.11
Nodes (3): Phase 3: Move consumers to the narrow hooks, CallsTabProps, SettingsTabProps

### Community 93 - "Bottom Nav & Scroll"
Cohesion: 0.29
Nodes (9): MobileBottomNav, MobileBottomNavProps, MobileNavTabItem, computeNextScrollHideState(), INITIAL_SCROLL_DIRECTION_STATE, ScrollDirectionState, useScrollHideOnScroll(), BottomNavStyle (+1 more)

### Community 94 - "npm Scripts"
Cohesion: 0.22
Nodes (9): scripts, build, clean, dev, lint, lint:rules, preview, start (+1 more)

### Community 95 - "Error Boundary"
Cohesion: 0.25
Nodes (3): ErrorBoundary, Props, State

### Community 96 - "PWA Install & Offline"
Cohesion: 0.33
Nodes (5): OfflineIndicator(), PWAInstallButton(), BeforeInstallPromptEvent, useOnlineStatus(), usePWAInstall()

### Community 97 - "Android Signing & Release"
Cohesion: 0.25
Nodes (8): Fixed applicationId com.callanalyzer.eth, google-services.json & Google Sign-In OAuth SHA-1, Android Release Signing & Package Identity, Single Release Keystore (call-analyzer-release.jks), Android APK & Physical Phone Checklist, Per-user IndexedDB (${uid}::*), Versioned JSON Backups (duplicate-safe import), Google Sign-In & Session Validation

### Community 98 - "Promo SFX Licences"
Cohesion: 0.29
Nodes (7): CC0 bundled sound effects, Freesound CC0 sounds, Kenney audio packs, Mixkit runtime-only sources, Promo SFX Licences, Sources checked but not bundled (Pixabay, Sonniss, YouTube Audio Library, CC-BY/NC), Sound-pass approach (credited to Vox)

### Community 100 - "index.html Boot Scripts"
Cohesion: 0.40
Nodes (6): Boot error watchdog (__markAppMounted / __reportBootError), Defaults migration v109 (localStorage), Deferred Google Fonts loader, index.html app entry, /src/main.tsx module entry, Pre-boot theme & font-scale script

### Community 102 - "dispatchBackNavigation"
Cohesion: 0.67
Nodes (3): dispatchBackNavigation(), getTopBackEntry(), setDiscardPrompt()

### Community 103 - "signInWithGooglePopupSync"
Cohesion: 1.00
Nodes (3): signInWithGooglePopupSync(), restoreOpen(), wrappedOpen()

### Community 107 - "Capacitor Config"
Cohesion: 0.50
Nodes (3): config, @capacitor/cli@^8.6.2, @capacitor/cli

### Community 108 - "Bilingual & Widget Roadmap"
Cohesion: 0.50
Nodes (4): Bilingual & Accessibility Checks, English / Amharic UI Language Toggle, Native Android Home-Screen Widget (CallSummaryWidgetProvider), Phase 4 - Native Retention & Full Reach

### Community 113 - "firebase.ts"
Cohesion: 0.08
Nodes (26): firebase, app, db, FirestoreErrorInfo, googleProvider, hasValidFirebaseConfig(), isFirestoreDatabaseMisconfigured(), OperationType (+18 more)

## Knowledge Gaps
- **59 isolated node(s):** `RFC-2426`, `CREATE`, `DELETE`, `GET`, `LIST` (+54 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 976 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **39 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `CallsContextValue` connect `Calls Context API` to `State Store & Sanitizers`, `Plan: Splitting `src/store/CallsContext.tsx``?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `CallsProvider()` (e.g. with `Phase 2: Split the published value, not the state` and `Why`) actually correct?**
  _`CallsProvider()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-2426`, `CREATE`, `DELETE` to the rest of the system?**
  _59 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Calls Context API` be split into smaller, more focused modules?**
  _Cohesion score 0.015151515151515152 - nodes in this community are weakly interconnected._
- **Why does `useCalls()` connect `useCalls` to `State Store & Sanitizers`, `Capacitor Bridge & Provider`, `ethiopianCalendar.ts`, `Back Navigation & Hooks`, `AnalyticsTab.tsx`, `Career Hub Tab`, `Wish & Quick Reply Composer`, `Contact Import & Insights`, `App Shell & Tab Prefetch`, `Promo Video Studio`, `Admin Tab & Broadcasts`, `ContactDetailModal.tsx`, `Preview Lab Call Screens`, `Help & FAQ Bot`, `Compact Settings Controls`, `AuthForm.tsx`, `Settings Tab`, `Career Profile Editing`, `Phases`, `Design Version Switcher`, `Plan: Splitting `src/store/CallsContext.tsx``, `homeWidget.ts`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `useCalls()` (e.g. with `Phase 2: Split the published value, not the state` and `Phase 5: Clean up`) actually correct?**
  _`useCalls()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `State Store & Sanitizers` be split into smaller, more focused modules?**
  _Cohesion score 0.0390893470790378 - nodes in this community are weakly interconnected._