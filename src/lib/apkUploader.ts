import { getConfiguredApiBaseUrl, isStaticOnlyClient, resolveApiUrl } from '@/src/lib/apiBase';
import { auth } from '@/src/lib/firebase';

export const MAX_CLIENT_APK_BYTES = 150 * 1024 * 1024;
const DEFAULT_CHUNK_BYTES = 4 * 1024 * 1024;

export interface ApkUploadProgress {
  phase: 'preparing' | 'uploading' | 'finalizing';
  uploadedBytes: number;
  totalBytes: number;
  percent: number;
}

export interface HostedApkEntry {
  fileName: string;
  sizeBytes: number;
  sha256?: string;
  downloadCount?: number;
  updatedAtMs: number;
  apkPath: string;
  apkUrl: string;
}

export function extractVersionHintFromApkName(fileName: string): {
  versionName?: string;
  versionCode?: number;
} {
  const versionMatch = /v?(\d+\.\d+\.\d+)/i.exec(fileName);
  const buildMatch = /(?:build|b)[-_]?(\d{1,6})/i.exec(fileName);
  return {
    versionName: versionMatch?.[1],
    versionCode: buildMatch ? Number.parseInt(buildMatch[1], 10) : undefined,
  };
}

export function resolvePublicApkUrl(apkPath: string, serverApkUrl?: string): string {
  const configuredBase = getConfiguredApiBaseUrl();
  if (configuredBase && apkPath) {
    return `${configuredBase}${apkPath.startsWith('/') ? apkPath : `/${apkPath}`}`;
  }
  if (typeof window !== 'undefined' && window.location.protocol === 'https:' && apkPath) {
    return `${window.location.origin}${apkPath.startsWith('/') ? apkPath : `/${apkPath}`}`;
  }
  return serverApkUrl || apkPath;
}

async function readJsonSafe(res: Response): Promise<Record<string, unknown> | null> {
  const ct = (res.headers.get('content-type') ?? '').toLowerCase();
  if (!ct.includes('application/json')) return null;
  try {
    return (await res.json()) as Record<string, unknown>;
  } catch {
    return null;
  }
}

async function requireAdminBearerToken(): Promise<string> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) {
    throw new Error('Sign in with your verified admin Google account before uploading an APK.');
  }
  return user.getIdToken();
}

export async function uploadAdminApkFile(
  file: File,
  options: {
    versionName?: string;
    versionCode?: number;
    signal?: AbortSignal;
    onProgress?: (progress: ApkUploadProgress) => void;
  } = {},
): Promise<HostedApkEntry> {
  const trimmedName = (file.name ?? '').trim();
  if (!/\.apk$/i.test(trimmedName)) {
    throw new Error('Please choose a valid Android .apk file.');
  }
  if (!Number.isFinite(file.size) || file.size < 4) {
    throw new Error('Selected APK file is empty.');
  }
  if (file.size > MAX_CLIENT_APK_BYTES) {
    throw new Error('APK file exceeds the 150 MB upload limit.');
  }

  options.onProgress?.({
    phase: 'preparing',
    uploadedBytes: 0,
    totalBytes: file.size,
    percent: 0,
  });

  // Verify ZIP/APK signature ('PK') locally before uploading
  const headerSlice = await file.slice(0, 2).arrayBuffer();
  const headerBytes = new Uint8Array(headerSlice);
  if (headerBytes.length < 2 || headerBytes[0] !== 0x50 || headerBytes[1] !== 0x4b) {
    throw new Error('Invalid APK file: the selected file is not a valid Android APK package.');
  }

  if (isStaticOnlyClient() && !getConfiguredApiBaseUrl()) {
    throw new Error(
      'APK file upload requires a live backend server URL. Configure your Cloud Run Server URL above or paste a hosted https:// APK link.',
    );
  }

  const token = await requireAdminBearerToken();

  const initRes = await fetch(resolveApiUrl('/api/admin/apk/upload/init'), {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      fileName: trimmedName,
      totalBytes: file.size,
      versionName: options.versionName,
      versionCode: options.versionCode,
    }),
    signal: options.signal,
  });

  const initData = await readJsonSafe(initRes);
  if (!initData) {
    throw new Error(
      'Backend APK upload route is unavailable on this host. Configure your Cloud Run Server URL or paste an https:// APK link.',
    );
  }
  if (!initRes.ok || initData.ok !== true || typeof initData.uploadId !== 'string') {
    throw new Error(
      typeof initData.error === 'string'
        ? initData.error
        : `Failed to start APK upload (HTTP ${initRes.status}).`,
    );
  }

  const uploadId = initData.uploadId;
  const chunkSize =
    typeof initData.chunkSizeBytes === 'number' && initData.chunkSizeBytes > 0
      ? initData.chunkSizeBytes
      : DEFAULT_CHUNK_BYTES;

  let uploadedBytes = 0;
  while (uploadedBytes < file.size) {
    if (options.signal?.aborted) {
      throw new Error('APK upload cancelled.');
    }
    const end = Math.min(file.size, uploadedBytes + chunkSize);
    const chunkBlob = file.slice(uploadedBytes, end);

    const chunkRes = await fetch(
      resolveApiUrl(`/api/admin/apk/upload/chunk/${encodeURIComponent(uploadId)}`),
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/octet-stream',
        },
        body: chunkBlob,
        signal: options.signal,
      },
    );

    const chunkData = await readJsonSafe(chunkRes);
    if (!chunkRes.ok || !chunkData || chunkData.ok !== true) {
      throw new Error(
        typeof chunkData?.error === 'string'
          ? chunkData.error
          : `APK chunk upload failed (HTTP ${chunkRes.status}).`,
      );
    }

    uploadedBytes = end;
    const percent = Math.min(98, Math.max(1, Math.round((uploadedBytes / file.size) * 100)));
    options.onProgress?.({
      phase: 'uploading',
      uploadedBytes,
      totalBytes: file.size,
      percent,
    });
  }

  options.onProgress?.({
    phase: 'finalizing',
    uploadedBytes: file.size,
    totalBytes: file.size,
    percent: 99,
  });

  const completeRes = await fetch(
    resolveApiUrl(`/api/admin/apk/upload/complete/${encodeURIComponent(uploadId)}`),
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}),
      signal: options.signal,
    },
  );

  const completeData = await readJsonSafe(completeRes);
  if (!completeRes.ok || !completeData || completeData.ok !== true) {
    throw new Error(
      typeof completeData?.error === 'string'
        ? completeData.error
        : `Failed to finalize APK upload (HTTP ${completeRes.status}).`,
    );
  }

  const fileName = typeof completeData.fileName === 'string' ? completeData.fileName : trimmedName;
  const apkPath = typeof completeData.apkPath === 'string' ? completeData.apkPath : '';
  const serverApkUrl = typeof completeData.apkUrl === 'string' ? completeData.apkUrl : '';

  return {
    fileName,
    sizeBytes: typeof completeData.sizeBytes === 'number' ? completeData.sizeBytes : file.size,
    sha256: typeof completeData.sha256 === 'string' ? completeData.sha256 : undefined,
    downloadCount: typeof completeData.downloadCount === 'number' ? completeData.downloadCount : 0,
    updatedAtMs: Date.now(),
    apkPath,
    apkUrl: resolvePublicApkUrl(apkPath, serverApkUrl),
  };
}

export async function fetchLatestHostedApk(): Promise<HostedApkEntry | null> {
  if (isStaticOnlyClient() && !getConfiguredApiBaseUrl()) return null;
  try {
    const res = await fetch(resolveApiUrl('/api/apk/latest'), {
      method: 'GET',
      cache: 'no-store',
    });
    const data = await readJsonSafe(res);
    if (!res.ok || !data || data.available !== true) return null;
    const apkPath = typeof data.apkPath === 'string' ? data.apkPath : '';
    const serverUrl = typeof data.apkUrl === 'string' ? data.apkUrl : '';
    const fileName = typeof data.fileName === 'string' ? data.fileName : 'call-analyzer.apk';
    if (!apkPath && !serverUrl) return null;
    return {
      fileName,
      sizeBytes: typeof data.sizeBytes === 'number' ? data.sizeBytes : 0,
      sha256: typeof data.sha256 === 'string' ? data.sha256 : undefined,
      updatedAtMs: typeof data.updatedAtMs === 'number' ? data.updatedAtMs : Date.now(),
      apkPath,
      apkUrl: resolvePublicApkUrl(apkPath, serverUrl),
    };
  } catch {
    return null;
  }
}

export async function listHostedApks(): Promise<HostedApkEntry[]> {
  if (isStaticOnlyClient() && !getConfiguredApiBaseUrl()) return [];
  try {
    const token = await requireAdminBearerToken();
    const res = await fetch(resolveApiUrl('/api/admin/apk/list'), {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });
    const data = await readJsonSafe(res);
    if (!res.ok || !data || !Array.isArray(data.files)) return [];
    return (data.files as Array<Record<string, unknown>>).map((f) => {
      const apkPath = typeof f.apkPath === 'string' ? f.apkPath : '';
      const serverUrl = typeof f.apkUrl === 'string' ? f.apkUrl : '';
      return {
        fileName: typeof f.fileName === 'string' ? f.fileName : 'call-analyzer.apk',
        sizeBytes: typeof f.sizeBytes === 'number' ? f.sizeBytes : 0,
        sha256: typeof f.sha256 === 'string' ? f.sha256 : undefined,
        downloadCount: typeof f.downloadCount === 'number' ? f.downloadCount : 0,
        updatedAtMs: typeof f.updatedAtMs === 'number' ? f.updatedAtMs : Date.now(),
        apkPath,
        apkUrl: resolvePublicApkUrl(apkPath, serverUrl),
      };
    });
  } catch {
    return [];
  }
}

export async function deleteHostedApk(fileName: string): Promise<void> {
  const token = await requireAdminBearerToken();
  const res = await fetch(resolveApiUrl(`/api/admin/apk/files/${encodeURIComponent(fileName)}`), {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await readJsonSafe(res);
  if (!res.ok || data?.ok !== true) {
    throw new Error(
      typeof data?.error === 'string' ? data.error : `Could not delete ${fileName}.`,
    );
  }
}
