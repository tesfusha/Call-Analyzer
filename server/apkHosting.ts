import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type Express, type NextFunction, type Request, type Response } from 'express';

export const MAX_APK_SIZE_BYTES = 150 * 1024 * 1024; // 150 MB
export const APK_UPLOAD_CHUNK_BYTES = 4 * 1024 * 1024; // 4 MB chunks (safe under Cloud Run 32 MB limit)
const UPLOAD_SESSION_TTL_MS = 15 * 60 * 1000;
const SAFE_APK_NAME_PATTERN = /^[a-zA-Z0-9._-]{1,80}\.apk$/i;

type AuthedRequest = Request & {
  authUser?: {
    uid: string;
    email: string;
  };
};

type VerifyBearerMiddleware = (req: AuthedRequest, res: Response, next: NextFunction) => Promise<void>;

type UploadSession = {
  uploadId: string;
  uid: string;
  targetFileName: string;
  tempPath: string;
  totalBytes: number;
  receivedBytes: number;
  createdAt: number;
};

const activeUploads = new Map<string, UploadSession>();
const sha256Cache = new Map<string, { mtimeMs: number; size: number; sha256: string }>();

function getStatsFilePath(): string {
  return path.join(getApkStorageDir(), '.apk_stats.json');
}

function readDownloadCounts(): Record<string, number> {
  try {
    const p = getStatsFilePath();
    if (!fs.existsSync(p)) return {};
    const parsed = JSON.parse(fs.readFileSync(p, 'utf8')) as Record<string, unknown>;
    const out: Record<string, number> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === 'number' && Number.isFinite(v) && v >= 0) {
        out[k] = v;
      }
    }
    return out;
  } catch {
    return {};
  }
}

function incrementDownloadCount(fileName: string): void {
  try {
    ensureApkStorageDir();
    const counts = readDownloadCounts();
    counts[fileName] = (counts[fileName] ?? 0) + 1;
    fs.writeFileSync(getStatsFilePath(), JSON.stringify(counts, null, 2));
  } catch {
    // Ignore stats write failure
  }
}

export function computeFileSha256(filePath: string, stat?: fs.Stats): string {
  const s = stat ?? fs.statSync(filePath);
  const cached = sha256Cache.get(filePath);
  if (cached && cached.mtimeMs === s.mtimeMs && cached.size === s.size) {
    return cached.sha256;
  }
  const hash = crypto.createHash('sha256');
  const fd = fs.openSync(filePath, 'r');
  try {
    const buf = Buffer.allocUnsafe(64 * 1024);
    let bytesRead = 0;
    while ((bytesRead = fs.readSync(fd, buf, 0, buf.length, null)) > 0) {
      hash.update(buf.subarray(0, bytesRead));
    }
  } finally {
    fs.closeSync(fd);
  }
  const sha256 = hash.digest('hex');
  sha256Cache.set(filePath, { mtimeMs: s.mtimeMs, size: s.size, sha256 });
  return sha256;
}

function listHostedApkRecords(origin: string) {
  const dir = ensureApkStorageDir();
  const counts = readDownloadCounts();
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  return entries
    .filter((e) => e.isFile() && !e.name.startsWith('.') && SAFE_APK_NAME_PATTERN.test(e.name))
    .map((e) => {
      const full = path.join(dir, e.name);
      const stat = fs.statSync(full);
      const sha256 = computeFileSha256(full, stat);
      const apkPath = `/api/apk/files/${encodeURIComponent(e.name)}`;
      return {
        fileName: e.name,
        sizeBytes: stat.size,
        sha256,
        downloadCount: counts[e.name] ?? 0,
        updatedAtMs: stat.mtimeMs,
        apkPath,
        apkUrl: origin ? `${origin}${apkPath}` : apkPath,
      };
    })
    .sort((a, b) => b.updatedAtMs - a.updatedAtMs);
}

export function getApkStorageDir(): string {
  return path.resolve(process.cwd(), 'data', 'apks');
}

function ensureApkStorageDir(): string {
  const dir = getApkStorageDir();
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return dir;
}

export function sanitizeApkFileName(
  rawFileName: string,
  versionName?: string,
  versionCode?: number,
): string {
  const baseName = path.basename((rawFileName ?? '').trim());
  const withoutExt = baseName
    .replace(/\.apk$/i, '')
    .replace(/[^a-zA-Z0-9._-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[.-]+/, '');

  if (withoutExt && withoutExt.length >= 2) {
    const truncated = withoutExt.slice(0, 72).replace(/[.-]+$/, '') || 'call-analyzer-eth';
    return `${truncated}.apk`;
  }

  const verPart = (versionName ?? '')
    .trim()
    .replace(/[^a-zA-Z0-9._-]+/g, '')
    .slice(0, 20);
  const codePart =
    typeof versionCode === 'number' && Number.isInteger(versionCode) && versionCode > 0
      ? `-b${versionCode}`
      : '';
  return `call-analyzer-eth${verPart ? `-v${verPart}` : ''}${codePart}.apk`;
}

export function isValidApkMagicBytes(buf: Uint8Array): boolean {
  return buf.length >= 2 && buf[0] === 0x50 && buf[1] === 0x4b; // 'PK' ZIP/APK archive header
}

export function resolveRequestPublicOrigin(req: Request): string {
  const envUrl = (process.env.APP_URL ?? '').trim();
  if (envUrl) {
    try {
      const parsed = new URL(envUrl);
      if (parsed.protocol === 'https:') {
        return parsed.origin;
      }
    } catch {
      // Ignore invalid APP_URL
    }
  }

  const forwardedHost = (req.header('x-forwarded-host') ?? '').split(',')[0]?.trim();
  const host = forwardedHost || (req.get('host') ?? '').trim();
  const forwardedProto = (req.header('x-forwarded-proto') ?? '').split(',')[0]?.trim().toLowerCase();
  const isLocalHost = host.startsWith('localhost') || host.startsWith('127.0.0.1');
  const proto = forwardedProto === 'https' || !isLocalHost ? 'https' : req.protocol || 'http';
  if (!host) return '';
  return `${proto}://${host}`;
}

function cleanupExpiredUploads(): void {
  const now = Date.now();
  for (const [id, session] of activeUploads.entries()) {
    if (now - session.createdAt > UPLOAD_SESSION_TTL_MS) {
      activeUploads.delete(id);
      try {
        if (fs.existsSync(session.tempPath)) {
          fs.unlinkSync(session.tempPath);
        }
      } catch {
        // Ignore temp cleanup error
      }
    }
  }
}

export function registerApkHostingRoutes(
  app: Express,
  verifyFirebaseBearer: VerifyBearerMiddleware,
): void {
  app.post('/api/admin/apk/upload/init', verifyFirebaseBearer, (req: AuthedRequest, res: Response) => {
    cleanupExpiredUploads();
    const uid = req.authUser?.uid ?? '';
    if (!uid) {
      res.status(401).json({ error: 'Admin authentication required.' });
      return;
    }

    const body = (req.body ?? {}) as Record<string, unknown>;
    const rawFileName = typeof body.fileName === 'string' ? body.fileName : '';
    const totalBytes = Number(body.totalBytes);
    const versionName = typeof body.versionName === 'string' ? body.versionName : undefined;
    const versionCode =
      typeof body.versionCode === 'number' && Number.isInteger(body.versionCode)
        ? body.versionCode
        : undefined;

    if (!Number.isInteger(totalBytes) || totalBytes < 4 || totalBytes > MAX_APK_SIZE_BYTES) {
      res.status(400).json({
        error: `APK size must be between 4 bytes and ${Math.round(MAX_APK_SIZE_BYTES / (1024 * 1024))} MB.`,
      });
      return;
    }

    if (rawFileName && !/\.apk$/i.test(rawFileName.trim())) {
      res.status(400).json({ error: 'Only Android .apk files can be uploaded.' });
      return;
    }

    const targetFileName = sanitizeApkFileName(rawFileName, versionName, versionCode);
    if (!SAFE_APK_NAME_PATTERN.test(targetFileName)) {
      res.status(400).json({ error: 'Invalid APK file name.' });
      return;
    }

    try {
      const dir = ensureApkStorageDir();
      const uploadId = crypto.randomUUID();
      const tempPath = path.join(dir, `.tmp_${uploadId}.part`);
      fs.writeFileSync(tempPath, Buffer.alloc(0));

      activeUploads.set(uploadId, {
        uploadId,
        uid,
        targetFileName,
        tempPath,
        totalBytes,
        receivedBytes: 0,
        createdAt: Date.now(),
      });

      res.json({
        ok: true,
        uploadId,
        fileName: targetFileName,
        chunkSizeBytes: APK_UPLOAD_CHUNK_BYTES,
      });
    } catch (err) {
      console.error('[apkHosting] Failed to initialize upload:', err);
      res.status(500).json({ error: 'Could not prepare server storage for APK upload.' });
    }
  });

  app.post(
    '/api/admin/apk/upload/chunk/:uploadId',
    verifyFirebaseBearer,
    express.raw({ type: 'application/octet-stream', limit: '6mb' }),
    (req: AuthedRequest, res: Response) => {
      const uid = req.authUser?.uid ?? '';
      const uploadId = String(req.params.uploadId ?? '').trim();
      const session = activeUploads.get(uploadId);

      if (!session || session.uid !== uid) {
        res.status(404).json({ error: 'Upload session expired or not found. Please retry.' });
        return;
      }

      const chunk = req.body;
      if (!Buffer.isBuffer(chunk) || chunk.length === 0) {
        res.status(400).json({ error: 'Empty upload chunk.' });
        return;
      }

      if (session.receivedBytes + chunk.length > session.totalBytes) {
        activeUploads.delete(uploadId);
        try {
          if (fs.existsSync(session.tempPath)) fs.unlinkSync(session.tempPath);
        } catch {
          // Ignore cleanup error
        }
        res.status(400).json({ error: 'Uploaded data exceeds declared APK size.' });
        return;
      }

      if (session.receivedBytes === 0 && !isValidApkMagicBytes(chunk)) {
        activeUploads.delete(uploadId);
        try {
          if (fs.existsSync(session.tempPath)) fs.unlinkSync(session.tempPath);
        } catch {
          // Ignore cleanup error
        }
        res.status(400).json({ error: 'Invalid APK file: expected a valid Android .apk package.' });
        return;
      }

      try {
        fs.appendFileSync(session.tempPath, chunk);
        session.receivedBytes += chunk.length;
        res.json({
          ok: true,
          receivedBytes: session.receivedBytes,
          totalBytes: session.totalBytes,
        });
      } catch (err) {
        console.error('[apkHosting] Failed to append chunk:', err);
        res.status(500).json({ error: 'Failed while writing APK chunk to server.' });
      }
    },
  );

  app.post(
    '/api/admin/apk/upload/complete/:uploadId',
    verifyFirebaseBearer,
    (req: AuthedRequest, res: Response) => {
      const uid = req.authUser?.uid ?? '';
      const uploadId = String(req.params.uploadId ?? '').trim();
      const session = activeUploads.get(uploadId);

      if (!session || session.uid !== uid) {
        res.status(404).json({ error: 'Upload session expired or not found. Please retry.' });
        return;
      }

      activeUploads.delete(uploadId);

      try {
        if (!fs.existsSync(session.tempPath)) {
          res.status(400).json({ error: 'Uploaded APK temporary file is missing.' });
          return;
        }
        const stat = fs.statSync(session.tempPath);
        if (session.receivedBytes !== session.totalBytes || stat.size !== session.totalBytes) {
          fs.unlinkSync(session.tempPath);
          res.status(400).json({
            error: `Upload incomplete (${stat.size} of ${session.totalBytes} bytes received).`,
          });
          return;
        }

        const dir = ensureApkStorageDir();
        const finalPath = path.join(dir, session.targetFileName);
        fs.renameSync(session.tempPath, finalPath);
        const finalStat = fs.statSync(finalPath);
        const sha256 = computeFileSha256(finalPath, finalStat);

        const apkPath = `/api/apk/files/${encodeURIComponent(session.targetFileName)}`;
        const origin = resolveRequestPublicOrigin(req);
        const apkUrl = origin ? `${origin}${apkPath}` : apkPath;

        res.json({
          ok: true,
          fileName: session.targetFileName,
          sizeBytes: finalStat.size,
          sha256,
          apkPath,
          apkUrl,
        });
      } catch (err) {
        console.error('[apkHosting] Failed to finalize APK upload:', err);
        try {
          if (fs.existsSync(session.tempPath)) fs.unlinkSync(session.tempPath);
        } catch {
          // Ignore cleanup error
        }
        res.status(500).json({ error: 'Failed to finalize uploaded APK.' });
      }
    },
  );

  app.get('/api/admin/apk/list', verifyFirebaseBearer, (req: AuthedRequest, res: Response) => {
    try {
      const origin = resolveRequestPublicOrigin(req);
      const files = listHostedApkRecords(origin);
      res.json({ ok: true, files });
    } catch (err) {
      console.error('[apkHosting] Failed to list hosted APKs:', err);
      res.status(500).json({ error: 'Could not list hosted APK files.' });
    }
  });

  app.delete('/api/admin/apk/files/:fileName', verifyFirebaseBearer, (req: AuthedRequest, res: Response) => {
    const safeName = path.basename(String(req.params.fileName ?? '').trim());
    if (!SAFE_APK_NAME_PATTERN.test(safeName)) {
      res.status(400).json({ error: 'Invalid APK filename.' });
      return;
    }
    try {
      const fullPath = path.join(getApkStorageDir(), safeName);
      if (!fs.existsSync(fullPath)) {
        res.status(404).json({ error: 'APK file not found.' });
        return;
      }
      fs.unlinkSync(fullPath);
      res.json({ ok: true, deleted: safeName });
    } catch (err) {
      console.error('[apkHosting] Failed to delete APK:', err);
      res.status(500).json({ error: 'Could not delete APK file.' });
    }
  });

  app.get('/api/apk/latest', (req: Request, res: Response) => {
    try {
      const origin = resolveRequestPublicOrigin(req);
      const files = listHostedApkRecords(origin);
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Cache-Control', 'no-store');
      if (files.length === 0) {
        res.json({ available: false });
        return;
      }
      const latest = files[0];
      res.json({
        available: true,
        fileName: latest.fileName,
        sizeBytes: latest.sizeBytes,
        sha256: latest.sha256,
        updatedAtMs: latest.updatedAtMs,
        apkPath: latest.apkPath,
        apkUrl: latest.apkUrl,
      });
    } catch {
      res.status(500).json({ available: false });
    }
  });

  const handlePublicApkDownload = (req: Request, res: Response) => {
    const safeName = path.basename(String(req.params.fileName ?? '').trim());
    if (!SAFE_APK_NAME_PATTERN.test(safeName)) {
      res.status(400).json({ error: 'Invalid APK filename.' });
      return;
    }

    const fullPath = path.join(getApkStorageDir(), safeName);
    if (!fs.existsSync(fullPath)) {
      res.status(404).json({ error: 'APK file not found on server.' });
      return;
    }

    const stat = fs.statSync(fullPath);
    const sha256 = computeFileSha256(fullPath, stat);
    if (req.method === 'GET') {
      incrementDownloadCount(safeName);
    }

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
    res.setHeader('Access-Control-Expose-Headers', 'Content-Length, Content-Disposition, X-APK-Sha256');
    res.setHeader('X-APK-Sha256', sha256);
    res.setHeader('Content-Type', 'application/vnd.android.package-archive');
    res.setHeader('Content-Disposition', `attachment; filename="${safeName}"`);
    res.setHeader('Cache-Control', 'public, max-age=3600');

    res.sendFile(safeName, { root: getApkStorageDir() });
  };

  app.options('/api/apk/files/:fileName', (_req: Request, res: Response) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
    res.setHeader('Access-Control-Expose-Headers', 'Content-Length, Content-Disposition, X-APK-Sha256');
    res.status(204).end();
  });
  app.head('/api/apk/files/:fileName', handlePublicApkDownload);
  app.get('/api/apk/files/:fileName', handlePublicApkDownload);
}
