# Graph Report - Call-Analyzer  (2026-12-21)

## Corpus Check
- 266 files · ~464,972 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 40 file(s) not represented in the graph (top: .xml 23, (none) 8, .example 2)

## Summary
- 3385 nodes · 10358 edges · 126 communities (86 shown, 40 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 97 edges (avg confidence: 0.84)
- Token cost: 191,153 input · 0 output

## Community Hubs (Navigation)
- Calls Context API
- State Store & Sanitizers
- Capacitor Bridge & Provider
- Telegram Support Bot
- Contacts & Ethiopian Calendar UI
- Back Navigation & Hooks
- Native App Notification Store
- Call Records & Wrapped
- Promo Audio & TTS
- Missed Call Alarm Engine
- Android Notification Helper
- Admin UI Labs & Icons
- Auth Form & API Base
- Analytics Tab & Stats
- Career Hub Tab
- Wish & Quick Reply Composer
- Call Log Import Parser
- Contact Import & Insights
- Notifications Native Plugin
- App Shell & Tab Prefetch
- Promo Video Studio
- Agent Rules & Spec Templates
- Admin Tab & Broadcasts
- Reminders & Scheduling
- Preview Lab Call Screens
- App Info & Promo Kit
- Firebase & Career Data
- Ethiopia Carriers & i18n
- Android Call Log Reader
- Business Mode Store
- Call Log Sync Plugin
- Preview Lab App Shells
- Usage Tab & Carrier USSD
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
- Calls Tab & Formatting
- Settings Tab
- Runtime Dependencies
- Promo Tests & UI Sounds
- Call Log Cloud Sync
- Biometric Auth Plugin
- Milestone Share Cards
- Missed Call Triage
- File Export Plugin
- Home Screen Widget
- Career Profile Editing
- Dev Dependencies & Lint
- PDF & HTML Reports
- APK Hosting Routes
- Charts Components
- Phone Contacts Plugin
- IndexedDB Storage
- Explainer Promo Renderer
- Design Version Switcher
- Lock Screen, Guide & What's New
- Date Time Picker
- Amharic TTS Polish
- Firebase Auth Native Plugin
- APK Update Download
- Higgsfield Promo Renderer
- Daily Digest Summary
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
- Landing & Welcome Hero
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
- Calls Tab Props
- Phone Contacts TS Interface
- Biometric Prompt Callback
- Call Log Listener Interface
- File Export TS Interface
- Capacitor Config
- Bilingual & Widget Roadmap
- Capacitor Global API
- Firebase Auth TS Interface
- Home Widget TS Interface
- Status Bar TS Interface
- Firebase Connection Checks
- Calendar View Props
- Usage Tab Props
- Back Handler Entry
- Vercel Config
- Capacitor App Package

## God Nodes (most connected - your core abstractions)
1. `CallsProvider()` - 153 edges
2. `CallsContextValue` - 132 edges
3. `triggerHaptic()` - 118 edges
4. `useCalls()` - 102 edges
5. `react` - 89 edges
6. `lucide-react` - 81 edges
7. `AppShell()` - 78 edges
8. `getContactKey()` - 76 edges
9. `useBackHandler()` - 61 edges
10. `getCapacitor()` - 61 edges

## Surprising Connections (you probably didn't know these)
- `Shareable Digital Business Card & QR Code` --semantically_similar_to--> `Streaks, Score, Badges & Milestone Cards`  [INFERRED] [semantically similar]
  docs/CAREER_ROADMAP.md → README.md
- `Secrets & Environment Boundaries` --semantically_similar_to--> `Google Secret Manager secrets`  [INFERRED] [semantically similar]
  walkthrough.md → docs/CLOUD_RUN_DEPLOY.md
- `robots.txt (disallow /api/)` --conceptually_related_to--> `Express backend (server.ts) on port 8080`  [INFERRED]
  public/robots.txt → docs/CLOUD_RUN_DEPLOY.md
- `startServer()` --calls--> `registerApkHostingRoutes()`  [EXTRACTED]
  server.ts → server/apkHosting.ts
- `startServer()` --calls--> `registerPromoReferenceRoutes()`  [EXTRACTED]
  server.ts → server/promoReferenceAnalyzer.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Spec-Kit SDD Workflow Artifacts** — _specify_memory_constitution_project_constitution, _specify_templates_spec_template_feature_specification_template, _specify_templates_plan_template_implementation_plan_template, _specify_templates_tasks_template_tasks_template, _specify_templates_checklist_template_checklist_template [INFERRED 0.95]
- **On-device privacy & Firestore minimization model** — readme_privacy_first_local_storage, security_spec_local_only_storage_invariant, security_spec_admin_pii_isolation, security_spec_global_default_deny, walkthrough_firestore_rules_pii_isolation [INFERRED 0.85]
- **Screen lock PIN protection across docs** — readme_screen_lock_pin, security_spec_screen_lock_erasure, walkthrough_pin_bruteforce_protection, walkthrough_biometric_prelock_gate [INFERRED 0.85]
- **Cloud Run backend services** — docs_cloud_run_deploy_express_backend_server, docs_cloud_run_deploy_api_health_endpoint, docs_cloud_run_deploy_telegram_support_bot, docs_cloud_run_deploy_promo_tts_routes, docs_cloud_run_deploy_secret_manager [EXTRACTED 1.00]

## Communities (126 total, 40 thin omitted)

### Community 1 - "State Store & Sanitizers"
Cohesion: 0.03
Nodes (101): GUIDE_SEEN_KEY, WHATS_NEW_SEEN_KEY, BackgroundAlertPlan, DeviceCallLogStats, NativeActiveSimInfo, NativeAlarmReliabilityStatus, NativeBiometricStatus, NotificationActionEvent (+93 more)

### Community 2 - "Capacitor Bridge & Provider"
Cohesion: 0.05
Nodes (89): AndroidPermissionsModal(), handleBatteryExemption(), handleOpenExactAlarm(), handleRequestAll(), handleRequestCallsRow(), handleRequestContactsRow(), handleRequestNotificationsRow(), SetupStep (+81 more)

### Community 3 - "Telegram Support Bot"
Cohesion: 0.06
Nodes (84): AdminMiddleware, adminReplyTargetMap, allowSlidingWindow(), buildLoginExpiredReply(), buildLoginStartPromptReply(), callTelegramApi(), chatFeedbackModeMap, chatLanguageMap (+76 more)

### Community 4 - "Contacts & Ethiopian Calendar UI"
Cohesion: 0.06
Nodes (65): AutoScrollText(), ContactDetailModal, DirectionIcon(), formatCallDirectionLabel(), GREGORIAN_MONTHS, CustomSelect(), CustomSelectOption, MenuCoords (+57 more)

### Community 5 - "Back Navigation & Hooks"
Cohesion: 0.08
Nodes (48): lucide-react, motion, react, react-dom, AchievementsModal(), BadgeIcon(), ContactMilestoneModal, CallWrappedModal() (+40 more)

### Community 6 - "Native App Notification Store"
Cohesion: 0.10
Nodes (4): AppNotificationDisplay, AppNotificationStore, MorningSummaryConfig, ScheduledNotificationRecord

### Community 7 - "Call Records & Wrapped"
Cohesion: 0.06
Nodes (57): DEMO_RECORDING_ADMIN_EMAIL, MonthlyCallWrappedData, parseIsoDayEndMs(), parseIsoDayStartMs(), WEEKDAYS_AM, WEEKDAYS_EN, WrappedLang, bytesToBase64() (+49 more)

### Community 8 - "Promo Audio & TTS"
Cohesion: 0.07
Nodes (56): PromoAudioPanel(), handleAuditionEnglishScene(), handleGenerateAddisVoice(), synthesizeSingleChunk(), handleGenerateAllEnglishScenes(), handleInsertEnglishCue(), handleMusicFileChange(), handleRegenerateSingleEnglishScene() (+48 more)

### Community 9 - "Missed Call Alarm Engine"
Cohesion: 0.09
Nodes (4): CallLogSyncEngine, CallLogSyncStore, RecentCallSim, PendingMissedAlarm

### Community 10 - "Android Notification Helper"
Cohesion: 0.07
Nodes (5): CallbackActionActivity, MissedCallActionReceiver, NotificationHelper, AppNotificationActionActivity, AppNotificationActionReceiver

### Community 11 - "Admin UI Labs & Icons"
Cohesion: 0.08
Nodes (43): AdminCallsHeaderLab(), handleSelectWinner(), CallsHeaderLayoutOptionId, DirFilterKey, InteractiveHeaderPreview(), resetFilters(), toggleFilters(), toggleSearch() (+35 more)

### Community 12 - "Auth Form & API Base"
Cohesion: 0.09
Nodes (39): AuthForm(), handleSaveServerUrl(), handleTelegram(), AuthFormMode, TelegramBotAdminCard(), handleActivateWebhook(), handleCopyCloudRunCmd(), handleTogglePolling() (+31 more)

### Community 13 - "Analytics Tab & Stats"
Cohesion: 0.07
Nodes (40): AnalyticsContextSlice, AnalyticsLaunchRequest, AnalyticsTab, AnalyticsTabContent, AnalyticsTabProps, CallWrappedModal, SUB_TAB_META, SubTab (+32 more)

### Community 14 - "Career Hub Tab"
Cohesion: 0.08
Nodes (44): AvailabilityBadge(), CAREER_CATEGORIES, CAREER_CATEGORY_KEY_MAP, CareerAvatar(), CareerChatModal(), handleDeleteMsg(), handleSend(), CareerContextSlice (+36 more)

### Community 15 - "Wish & Quick Reply Composer"
Cohesion: 0.08
Nodes (43): QuickReplyModal(), handleSelectLang(), handleSelectTemplate(), QuickReplyTarget, buildTemplateKey(), ComposerCategory, getInitials(), getTemplateCategory() (+35 more)

### Community 16 - "Call Log Import Parser"
Cohesion: 0.08
Nodes (44): buildCallDedupKey(), buildSampleCalls(), Column, COLUMN_ALIASES, CURRENT_BACKUP_SCHEMA_VERSION, detectTextDelimiter(), evaluateTable(), fnv1a() (+36 more)

### Community 17 - "Contact Import & Insights"
Cohesion: 0.06
Nodes (41): RFC-2426, handleImportFile(), BestCallTimeInsight, computeBestCallTimeInsight(), ContactPickerEntry, countLinkedNumbersByName(), decodeBase64Text(), decodeQuotedPrintable() (+33 more)

### Community 19 - "App Shell & Tab Prefetch"
Cohesion: 0.08
Nodes (42): AdminTab, AnalyticsTab, AndroidPermissionsModal, AppGuideModal, AppShell(), AppShellV106, AppShellV107, AppShellV110 (+34 more)

### Community 20 - "Promo Video Studio"
Cohesion: 0.08
Nodes (42): ActiveScene, ALL_FEATURE_IDS, ASPECT_CONFIG, AspectKey, canvasToPngBlob(), ExportQualityKey, FEATURE_CATALOG, FeatureSceneTemplate (+34 more)

### Community 21 - "Agent Rules & Spec Templates"
Cohesion: 0.06
Nodes (31): Project Constitution (unfilled placeholder), Checklist Template, Constitution Template, Implementation Plan Template, Project Structure Options (single, web, mobile+API), Technical Context, Feature Specification Template, Functional Requirements (FR-xxx) (+23 more)

### Community 22 - "Admin Tab & Broadcasts"
Cohesion: 0.08
Nodes (42): ADMIN_QUICK_REPLIES, AdminCategory, AdminTabContent, AdminTabContentProps, AdminTabProps, BROADCAST_SAMPLES, broadcastKindMeta(), BroadcastSamplePreset (+34 more)

### Community 23 - "Reminders & Scheduling"
Cohesion: 0.13
Nodes (33): CallDetailModal(), CallModalCategory, CompactSegmentedPills(), QuickScheduleModal(), handleSubmit(), formatMutedAlertLabel(), REMINDERS_META, RemindersCategory (+25 more)

### Community 24 - "Preview Lab Call Screens"
Cohesion: 0.08
Nodes (36): PendingImportState, CallCluster, CallSection, editDistance(), filterCalls(), groupCalls(), normalizeSearchDigits(), decodeUtf8OrFallback() (+28 more)

### Community 25 - "App Info & Promo Kit"
Cohesion: 0.07
Nodes (39): ADMIN_RELEASE_NOTES, APP_NAME, APP_TELEGRAM_HANDLE, APP_TELEGRAM_URL, APP_VERSION, APP_VERSION_CODE, APP_VERSION_NAME, LATEST_RELEASE_NOTES (+31 more)

### Community 26 - "Firebase & Career Data"
Cohesion: 0.10
Nodes (35): firebase@^13.4.0, firebase, clearCloudCallLogBatches(), fetchMyCareerProfile(), parseCareerMessageDoc(), parseCareerProfileDoc(), rateCareerProfile(), saveCareerProfile() (+27 more)

### Community 27 - "Ethiopia Carriers & i18n"
Cohesion: 0.06
Nodes (38): applyDetectedSimsToConfig(), BundleAlertItem, BundleSavingsRecommendation, BundleStatus, CarrierName, CarrierPreset, DEFAULT_SIM_LABELS, DEFAULT_SIM_SYNC_PREFS (+30 more)

### Community 28 - "Android Call Log Reader"
Cohesion: 0.12
Nodes (6): CallLogReader, ActiveSimInfo, CallLogPageResult, CallLogStats, SimLookup, NativeCallEntry

### Community 29 - "Business Mode Store"
Cohesion: 0.12
Nodes (36): formatEtb(), downloadTextFile(), quietContacts(), quietMessage(), filterCallsForInsightsRange(), BizCallFilter, buildSmsHref(), BusinessLeadsV107() (+28 more)

### Community 31 - "Preview Lab App Shells"
Cohesion: 0.13
Nodes (30): AdminTab, BroadcastBanners(), DarkModeToggle(), EthiopianCalendarView, SettingsTab, computeBundleStatus(), firstGraphemes(), simStats() (+22 more)

### Community 32 - "Usage Tab & Carrier USSD"
Cohesion: 0.11
Nodes (30): CarrierUssdModal(), EmergencyIcon(), USSD_META, UssdCategory, CategoryItem, CategoryPanel(), CategoryTabs(), GRID_CLASS (+22 more)

### Community 33 - "Spec Kit Shell Scripts"
Cohesion: 0.12
Nodes (32): check-prerequisites.sh script, check_dir(), check_file(), find_specify_root(), format_speckit_command(), get_current_branch(), get_feature_paths(), get_invoke_separator() (+24 more)

### Community 34 - "Help & FAQ Bot"
Cohesion: 0.09
Nodes (35): ADMIN_STARTER_PROMPTS, BotChatItem, createInitialBotMessages(), getCategoryIcon(), HelpSupportInitialTab, HelpSupportModal(), handleActionClick(), handleBotSubmit() (+27 more)

### Community 35 - "Background Sync Workers"
Cohesion: 0.08
Nodes (4): CallLogSyncWorker, MissedCallAlarmReceiver, PhoneStateReceiver, ScheduledNotificationWorker

### Community 36 - "Spec Kit Workflow Config"
Cohesion: 0.05
Nodes (37): args, inputs, integration, spec, speckit_review_plan_verdict, speckit_review_spec_verdict, default, prompt (+29 more)

### Community 37 - "ShotCraft Promo Renderer"
Cohesion: 0.23
Nodes (36): AMHARIC_SHOTCRAFT_SCENE_LINES, clamp01(), computeDeckDealCueNormalized(), drawBrushedGraphiteStage(), drawCaptionOverlay(), drawFittedText(), drawRecipeTag(), drawShotBillSlider() (+28 more)

### Community 38 - "Background Call Alerts"
Cohesion: 0.13
Nodes (3): PhoneNormalizer, BackgroundAlerts, BackgroundAlertsTest

### Community 39 - "Promo Scene Renderer"
Cohesion: 0.12
Nodes (34): isPromoExplainerSceneId(), PromoExplainerSceneId, isPromoHiggsfieldSceneId(), PromoHiggsfieldSceneId, APP_TABS, clamp01(), computeTouchMotion(), drawCallDirectionIcon() (+26 more)

### Community 40 - "Promo Reference Analyzer (Gemini)"
Cohesion: 0.07
Nodes (30): express@^5.3.0, @google/genai@^3.6.1, express, @google/genai, ALLOWED_IMAGE_MIMES, AnalyzedReferenceShot, analyzeRateWindow, AuthedRequest (+22 more)

### Community 41 - "Compact Settings Controls"
Cohesion: 0.11
Nodes (22): AdminCompactSettingsLab(), PreviewWidthMode, AppearanceCompactPanel(), AppearanceSubTab, BOTTOM_NAV_OPTIONS, DATE_HEADER_OPTIONS, FONT_STYLE_OPTIONS, QUICK_ACTION_OPTIONS (+14 more)

### Community 42 - "Gamification & Milestones"
Cohesion: 0.11
Nodes (31): applyDailyAppOpen(), createTagOrNotePointEntry(), detectContactMilestonePoints(), detectQuickMissedCallbacks(), formatCompactTalkTime(), getEffectiveStreak(), mergePointsHistory(), parseEatDateToUtcMidnight() (+23 more)

### Community 43 - "Calls Tab & Formatting"
Cohesion: 0.12
Nodes (27): AchievementsModal, CALLS_META, CallsCategory, CallsTabContent, CallsTabContentProps, callStatusTextClass(), DirectionIcon(), formatCallStatus() (+19 more)

### Community 44 - "Settings Tab"
Cohesion: 0.09
Nodes (31): ACCORDION_SECTIONS, AccordionSectionMeta, AchievementsModal, ALERT_TYPE_OPTIONS, AlertTypeToggleKey, AutoBackupFrequency, CALLBACK_DELAY_OPTIONS, EVENT_LEAD_OPTIONS (+23 more)

### Community 45 - "Runtime Dependencies"
Cohesion: 0.06
Nodes (31): dependencies, @capacitor/android@^8.6.2, @capacitor/share@^8.0.3, @flaticon/flaticon-uicons@^3.3.1, jspdf@^4.2.1, jspdf-autotable@^5.0.9, kenat@^4.0.0, lucide-react@^0.546.0 (+23 more)

### Community 46 - "Promo Tests & UI Sounds"
Cohesion: 0.10
Nodes (24): AMHARIC_SCENE_LINES, ENGLISH_SCENE_LINES, MixPromoAudioOptions, preloadPromoSfxSamples(), AMHARIC_EXPLAINER_SCENE_LINES, ENGLISH_EXPLAINER_SCENE_LINES, getPromoExplainerPackById(), PROMO_EXPLAINER_PACKS (+16 more)

### Community 47 - "Call Log Cloud Sync"
Cohesion: 0.09
Nodes (28): chunkCallsForCloud(), ChunkedCloudBatch, CLOUD_CALL_SYNC_BATCH_SIZE, CLOUD_CALL_SYNC_COMMIT_MAX_BYTES, CLOUD_CALL_SYNC_COMMIT_MAX_OPS, CLOUD_CALL_SYNC_MAX_BATCHES, CLOUD_CALL_SYNC_MAX_CALLS, CLOUD_CALL_SYNC_MAX_DOC_BYTES (+20 more)

### Community 49 - "Milestone Share Cards"
Cohesion: 0.11
Nodes (26): @capacitor/filesystem@^8.1.5, @capacitor/filesystem, fitSvgFontSize(), MilestoneShareCardPreview(), RADAR_RINGS, RING_CIRCUMFERENCE, blobToBase64(), buildMilestoneCardDisplayModel() (+18 more)

### Community 50 - "Missed Call Triage"
Cohesion: 0.16
Nodes (25): findUnsavedFrequentCallers(), getContactKey(), isHiddenCallerNumber(), computeContactStatuses(), eatDateDiffDays(), backgroundContacts(), detectSpamOrFlashCallers(), DORMANT_DAYS (+17 more)

### Community 53 - "Career Profile Editing"
Cohesion: 0.12
Nodes (16): CareerPhotoCropModal(), handleApplyCrop(), handlePointerMove(), handleZoomChange(), CareerProfileEditModal(), handleJumpToStep(), handleNext(), handleSave() (+8 more)

### Community 54 - "Dev Dependencies & Lint"
Cohesion: 0.11
Nodes (23): @capacitor/core@^8.6.2, devDependencies, eslint@^10.15.0, @firebase/eslint-plugin-security-rules@^0.0.2, tailwindcss@^4.3.3, @types/node@^22.14.0, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+15 more)

### Community 55 - "PDF & HTML Reports"
Cohesion: 0.20
Nodes (22): estimateCallCostEtb(), callsToHtmlReport(), escapeHtml(), ExportDeliveryResult, createHiDpiCanvas(), drawCardShell(), drawRoundedRect(), exportCallHistoryPdfReport() (+14 more)

### Community 56 - "APK Hosting Routes"
Cohesion: 0.17
Nodes (20): activeUploads, APK_UPLOAD_CHUNK_BYTES, AuthedRequest, cleanupExpiredUploads(), computeFileSha256(), ensureApkStorageDir(), getApkStorageDir(), getStatsFilePath() (+12 more)

### Community 57 - "Charts Components"
Cohesion: 0.12
Nodes (23): CARRIER_COLORS, CarrierTooltip(), CarrierUsageChart(), CustomTooltipProps, DAYS, DirectionSegment, DirectionSplitChart(), DirectionTooltip() (+15 more)

### Community 59 - "IndexedDB Storage"
Cohesion: 0.16
Nodes (22): clearLegacyUserLocalStorage(), getScopedWithLegacyMigration(), idbClearUser(), idbDeleteScoped(), idbGetAllScopedForUser(), idbGetScoped(), idbSetScoped(), idbSetScopedBatch() (+14 more)

### Community 60 - "Explainer Promo Renderer"
Cohesion: 0.31
Nodes (22): clamp01(), drawDefaultDemo(), drawExplainerCaption(), drawExplainerOutro(), drawFittedText(), drawGridStage(), drawHighEnergySignature(), drawHighEnergySpark() (+14 more)

### Community 61 - "Design Version Switcher"
Cohesion: 0.13
Nodes (18): App(), Window, applyDomAttribute(), currentVersion, DesignVersion, getDesignVersion(), initDesignVersion(), listeners (+10 more)

### Community 62 - "Lock Screen, Guide & What's New"
Cohesion: 0.12
Nodes (16): AppGuideModal(), GUIDE_STEPS, GuideStep, StepPreview(), AppLockOverlay(), closeRecovery(), handleBackspace(), handleDigit() (+8 more)

### Community 63 - "Date Time Picker"
Cohesion: 0.15
Nodes (18): buildCalendarCells(), DatePickerField(), DateTimePicker(), commitDate(), selectDay(), setHour12(), setMinuteVal(), setPeriod() (+10 more)

### Community 64 - "Amharic TTS Polish"
Cohesion: 0.12
Nodes (20): AMHARIC_DELIVERY_STYLES, AMHARIC_ONES, AMHARIC_TEENS, AMHARIC_TENS, AmharicDeliveryStyle, buildAmharicSsml(), convertAmharicNumbersAndAcronymsToFidel(), escapeXml() (+12 more)

### Community 66 - "APK Update Download"
Cohesion: 0.16
Nodes (13): UpdateNoticeModal(), handleCancelDownload(), handleInstallApk(), handlePauseClick(), handleStartDownload(), UpdateNoticeModalProps, ApkDownloader, bytesToHex() (+5 more)

### Community 67 - "Higgsfield Promo Renderer"
Cohesion: 0.33
Nodes (20): clamp01(), drawChannelMotionScene(), drawEditorialCollageScene(), drawFittedText(), drawHiggsfieldCaption(), drawPaperDioramaScene(), drawPaperTexture(), drawQrBlock() (+12 more)

### Community 68 - "Daily Digest Summary"
Cohesion: 0.17
Nodes (17): buildHolidayUserGreeting(), buildYesterdayCallSummary(), clampMorningSummaryHour(), computeHolidayMorningTriggerMs(), computeNextMorningTriggerMs(), DEFAULT_HOLIDAY_NOTIFICATION_HOUR, DEFAULT_MORNING_SUMMARY_HOUR, extractSafeFirstName() (+9 more)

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
Cohesion: 0.25
Nodes (14): createMediaRecorderWithFallback(), RecordScreenButtonProps, ScreenRecorderController, ScreenRecorderPolicyPromptProps, ScreenRecordingPillProps, useScreenRecorder(), formatRecordingFilename(), isDisplayCaptureBlockedByPolicy() (+6 more)

### Community 76 - "Update Checker"
Cohesion: 0.21
Nodes (16): UPDATE_CHECK_INTERVAL_MS, UPDATE_VERSION_URL, checkForAppUpdateDetailed(), evaluateNoticeAgainstCurrentBuild(), fetchFirestoreReleaseConfig(), getDismissedUpdateCode(), getLastUpdateCheckAt(), getSessionPausedUpdateCode() (+8 more)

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

### Community 84 - "Landing & Welcome Hero"
Cohesion: 0.27
Nodes (10): COMPACT_HIGHLIGHTS, LandingHero(), getTimeGreeting(), WelcomeHero(), UpcomingHoliday, buildHomeWidgetSnapshot(), translateUi(), uiLangToCalendarLang() (+2 more)

### Community 85 - "PIN Lock Security"
Cohesion: 0.24
Nodes (12): bytesToHex(), clearPinLockoutState(), derivePinBits(), getPinLockoutDelayMs(), hashPin(), hexToBytes(), isValidPinHash(), isWebCryptoAvailable() (+4 more)

### Community 86 - "README Feature Overview"
Cohesion: 0.17
Nodes (12): Interactive Analytics & PDF/HTML/CSV/JSON Exports, Call Analyzer - ETH (README), CallLogSync Capacitor plugin, Emil Kowalski Design Engineering Skills, Ethiopian Calendar (kenat), Graphify knowledge-graph skill, Matt Pocock Engineering Skills, Quiet Contacts & Weekly Reconnect Goal (+4 more)

### Community 89 - "Addis TTS Proxy"
Cohesion: 0.25
Nodes (11): decodeInlineAudioBuffer(), detectAudioMimeStrict(), extractStringField(), extractUpstreamErrorSummary(), isTrustedAudioDownloadUrl(), callAddisTtsEndpoint(), callEasyVoiceSingle(), attemptCall() (+3 more)

### Community 93 - "Bottom Nav & Scroll"
Cohesion: 0.31
Nodes (8): MobileBottomNavProps, MobileNavTabItem, computeNextScrollHideState(), INITIAL_SCROLL_DIRECTION_STATE, ScrollDirectionState, useScrollHideOnScroll(), BottomNavStyle, TabKey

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

### Community 107 - "Capacitor Config"
Cohesion: 0.50
Nodes (3): config, @capacitor/cli@^8.6.2, @capacitor/cli

### Community 108 - "Bilingual & Widget Roadmap"
Cohesion: 0.50
Nodes (4): Bilingual & Accessibility Checks, English / Amharic UI Language Toggle, Native Android Home-Screen Widget (CallSummaryWidgetProvider), Phase 4 - Native Retention & Full Reach

### Community 113 - "Firebase Connection Checks"
Cohesion: 0.67
Nodes (3): hasValidFirebaseConfig(), isFirestoreDatabaseMisconfigured(), testConnection()

## Knowledge Gaps
- **59 isolated node(s):** `RFC-2426`, `CREATE`, `UPDATE`, `DELETE`, `LIST` (+54 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 973 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **40 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `CallsContextValue` connect `Calls Context API` to `State Store & Sanitizers`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **What connects `RFC-2426`, `CREATE`, `UPDATE` to the rest of the system?**
  _59 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Calls Context API` be split into smaller, more focused modules?**
  _Cohesion score 0.015151515151515152 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Back Navigation & Hooks` to `State Store & Sanitizers`, `Capacitor Bridge & Provider`, `Contacts & Ethiopian Calendar UI`, `Promo Audio & TTS`, `Admin UI Labs & Icons`, `Auth Form & API Base`, `Analytics Tab & Stats`, `Career Hub Tab`, `Wish & Quick Reply Composer`, `App Shell & Tab Prefetch`, `Promo Video Studio`, `Admin Tab & Broadcasts`, `Reminders & Scheduling`, `Preview Lab Call Screens`, `Business Mode Store`, `Preview Lab App Shells`, `Usage Tab & Carrier USSD`, `Help & FAQ Bot`, `Compact Settings Controls`, `Calls Tab & Formatting`, `Settings Tab`, `Runtime Dependencies`, `Milestone Share Cards`, `Dev Dependencies & Lint`, `Charts Components`, `Design Version Switcher`, `Lock Screen, Guide & What's New`, `Date Time Picker`, `APK Update Download`, `Screen Recorder`, `Trend Chart (Preview)`, `Landing & Welcome Hero`, `Bottom Nav & Scroll`, `Error Boundary`, `PWA Install & Offline`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Should `State Store & Sanitizers` be split into smaller, more focused modules?**
  _Cohesion score 0.03424908424908425 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Back Navigation & Hooks` to `Capacitor Bridge & Provider`, `Contacts & Ethiopian Calendar UI`, `Promo Audio & TTS`, `Admin UI Labs & Icons`, `Auth Form & API Base`, `Analytics Tab & Stats`, `Career Hub Tab`, `Wish & Quick Reply Composer`, `App Shell & Tab Prefetch`, `Promo Video Studio`, `Admin Tab & Broadcasts`, `Reminders & Scheduling`, `Preview Lab Call Screens`, `Business Mode Store`, `Preview Lab App Shells`, `Usage Tab & Carrier USSD`, `Help & FAQ Bot`, `Compact Settings Controls`, `Calls Tab & Formatting`, `Settings Tab`, `Runtime Dependencies`, `Dev Dependencies & Lint`, `Charts Components`, `Design Version Switcher`, `Lock Screen, Guide & What's New`, `Date Time Picker`, `APK Update Download`, `Screen Recorder`, `Landing & Welcome Hero`, `Bottom Nav & Scroll`, `Error Boundary`, `PWA Install & Offline`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `Capacitor Bridge & Provider` be split into smaller, more focused modules?**
  _Cohesion score 0.05112347969490827 - nodes in this community are weakly interconnected._