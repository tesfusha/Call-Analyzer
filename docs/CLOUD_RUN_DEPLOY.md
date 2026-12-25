# Hosting Call Analyzer - ETH Backend on Google Cloud Run

This repository includes a production `Dockerfile` that builds the Vite frontend and runs the Express backend (`server.ts`) on port `8080` (`GET /api/health`, Promo TTS routes, and the Telegram Support Bot).

## 1. Fastest Path (AI Studio Deploy)
If you are inside Google AI Studio Build, click **Deploy** in the top-right bar to publish directly to **Google Cloud Run**. Then set your runtime secrets (below) on the deployed Cloud Run service.

## 2. Deploy via Google Cloud Shell / `gcloud` CLI

Set your project once (`youthful-limiter-kjk7s`):

```bash
gcloud config set project youthful-limiter-kjk7s
gcloud services enable run.googleapis.com cloudbuild.googleapis.com secretmanager.googleapis.com
```

### Store Secrets Securely in Secret Manager (Recommended)
Create any secrets you need (never commit tokens to code or `.env` files):

```bash
# Required for the Telegram Support & Feedback Bot
printf '%s' 'YOUR_TELEGRAM_BOT_TOKEN' | gcloud secrets create TELEGRAM_BOT_TOKEN --data-file=-

# Optional TTS narration keys for Promo Video Studio
printf '%s' 'YOUR_GEMINI_API_KEY' | gcloud secrets create GEMINI_API_KEY --data-file=-
printf '%s' 'YOUR_ADDIS_API_KEY' | gcloud secrets create ADDIS_API_KEY --data-file=-
```

> If a secret already exists, add a new version with `gcloud secrets versions add SECRET_NAME --data-file=-`.

### Deploy to Cloud Run (`europe-west1`)

```bash
gcloud run deploy call-analyzer-eth \
  --project youthful-limiter-kjk7s \
  --source . \
  --region europe-west1 \
  --allow-unauthenticated \
  --min-instances 0 \
  --max-instances 5 \
  --memory 512Mi \
  --set-env-vars "TELEGRAM_BOT_MODE=webhook,TELEGRAM_ADMIN_CHAT_ID=YOUR_CHAT_ID" \
  --set-secrets "TELEGRAM_BOT_TOKEN=TELEGRAM_BOT_TOKEN:latest,GEMINI_API_KEY=GEMINI_API_KEY:latest"
```

After deployment, Cloud Run prints your live HTTPS service URL (for example `https://call-analyzer-eth-xxxxx-ew.a.run.app`).

### Set `APP_URL` (required for the Telegram bot)
Tell the server its own address. Only this value decides where Telegram sends the bot's messages:

```bash
gcloud run services update call-analyzer-eth \
  --project youthful-limiter-kjk7s \
  --region europe-west1 \
  --update-env-vars "APP_URL=https://YOUR_SERVICE_URL"
```

### Publish the database rules
Changes to `firestore.rules` only work after they are published: Firebase Console -> Firestore Database -> choose the app's database -> **Rules** -> paste the file -> **Publish**. Publish the rules whenever `firestore.rules` changes.

### Verify & Connect the App / Android APK
1. Open `https://YOUR_SERVICE_URL/api/health` in a browser — confirm `"ok": true`.
2. In the app, go to **Admin → Broadcasts → Telegram Bot & Backend Hosting**:
   - Paste your Cloud Run URL in **Google Cloud Run Backend** and tap **Save & Test**.
   - Tap **Activate Webhook** under the Telegram Bot card so Telegram points directly to `https://YOUR_SERVICE_URL/api/telegram/webhook`.
3. (Optional) To bake the Cloud Run URL into future Android APKs by default, set `VITE_API_BASE_URL=https://YOUR_SERVICE_URL` in your local build environment before running `npm run build && npx cap sync android`.
