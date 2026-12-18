import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import test from 'node:test';
import express, { type NextFunction, type Request, type Response } from 'express';
import {
  getApkStorageDir,
  isValidApkMagicBytes,
  registerApkHostingRoutes,
  sanitizeApkFileName,
} from '../server/apkHosting';
import { ApkDownloader, type DownloadProgressState } from '../src/lib/apkDownloader';
import { extractVersionHintFromApkName } from '../src/lib/apkUploader';

test('sanitizeApkFileName strips path traversal and enforces .apk extension', () => {
  assert.equal(sanitizeApkFileName('../../evil/CallAnalyzer v1.0.11.apk'), 'CallAnalyzer-v1.0.11.apk');
  assert.equal(sanitizeApkFileName('.apk', '1.0.12', 25), 'call-analyzer-eth-v1.0.12-b25.apk');
  assert.ok(sanitizeApkFileName('x'.repeat(150) + '.apk').length <= 80);
});

test('isValidApkMagicBytes validates ZIP/APK PK header', () => {
  assert.equal(isValidApkMagicBytes(Uint8Array.from([0x50, 0x4b, 0x03, 0x04])), true);
  assert.equal(isValidApkMagicBytes(Uint8Array.from([0x7b, 0x22, 0x61])), false);
  assert.equal(isValidApkMagicBytes(Uint8Array.from([0x50])), false);
});

test('extractVersionHintFromApkName parses semantic version and build code', () => {
  assert.deepEqual(extractVersionHintFromApkName('CallAnalyzer-v1.0.11-b25.apk'), {
    versionName: '1.0.11',
    versionCode: 25,
  });
  assert.deepEqual(extractVersionHintFromApkName('app-release.apk'), {
    versionName: undefined,
    versionCode: undefined,
  });
});

test('server apkHosting supports chunked admin upload, public download, listing, and deletion', async () => {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  const fakeAdminAuth = async (
    req: Request & { authUser?: { uid: string; email: string } },
    res: Response,
    next: NextFunction,
  ) => {
    if (req.header('authorization') !== 'Bearer admin-test-token') {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }
    req.authUser = { uid: 'admin-uid-1', email: 'tesfutilahun33@gmail.com' };
    next();
  };

  registerApkHostingRoutes(app, fakeAdminAuth);

  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', () => resolve()));
  const addr = server.address();
  assert.ok(addr && typeof addr === 'object');
  const baseUrl = `http://127.0.0.1:${addr.port}`;

  const testFileName = `test-build-${Date.now()}.apk`;
  const fakeApkPayload = Buffer.concat([
    Buffer.from([0x50, 0x4b, 0x03, 0x04]),
    Buffer.from('call-analyzer-apk-test-payload'),
  ]);

  try {
    // Unauthorized init should fail
    const unauthRes = await fetch(`${baseUrl}/api/admin/apk/upload/init`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fileName: testFileName, totalBytes: fakeApkPayload.length }),
    });
    assert.equal(unauthRes.status, 401);

    // Authorized init
    const initRes = await fetch(`${baseUrl}/api/admin/apk/upload/init`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer admin-test-token',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ fileName: testFileName, totalBytes: fakeApkPayload.length }),
    });
    assert.equal(initRes.status, 200);
    const initJson = (await initRes.json()) as { ok: boolean; uploadId: string; fileName: string };
    assert.equal(initJson.ok, true);
    assert.equal(initJson.fileName, testFileName);

    // Send 2 chunks
    const mid = 10;
    const chunk1Res = await fetch(`${baseUrl}/api/admin/apk/upload/chunk/${initJson.uploadId}`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer admin-test-token',
        'Content-Type': 'application/octet-stream',
      },
      body: fakeApkPayload.subarray(0, mid),
    });
    assert.equal(chunk1Res.status, 200);

    const chunk2Res = await fetch(`${baseUrl}/api/admin/apk/upload/chunk/${initJson.uploadId}`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer admin-test-token',
        'Content-Type': 'application/octet-stream',
      },
      body: fakeApkPayload.subarray(mid),
    });
    assert.equal(chunk2Res.status, 200);

    // Complete upload
    const completeRes = await fetch(`${baseUrl}/api/admin/apk/upload/complete/${initJson.uploadId}`, {
      method: 'POST',
      headers: {
        Authorization: 'Bearer admin-test-token',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}),
    });
    assert.equal(completeRes.status, 200);
    const completeJson = (await completeRes.json()) as {
      ok: boolean;
      fileName: string;
      sizeBytes: number;
      sha256: string;
      apkPath: string;
    };
    assert.equal(completeJson.ok, true);
    assert.equal(completeJson.sizeBytes, fakeApkPayload.length);
    assert.match(completeJson.sha256, /^[a-f0-9]{64}$/);

    // Public /api/apk/latest exposes the newest hosted APK
    const latestRes = await fetch(`${baseUrl}/api/apk/latest`);
    assert.equal(latestRes.status, 200);
    const latestJson = (await latestRes.json()) as {
      available: boolean;
      fileName: string;
      sha256: string;
      apkPath: string;
    };
    assert.equal(latestJson.available, true);
    assert.equal(latestJson.fileName, testFileName);
    assert.equal(latestJson.sha256, completeJson.sha256);

    // Public download works with Android APK content-type, X-APK-Sha256, and exact bytes
    const dlRes = await fetch(`${baseUrl}${completeJson.apkPath}`);
    assert.equal(dlRes.status, 200);
    assert.equal(dlRes.headers.get('content-type'), 'application/vnd.android.package-archive');
    assert.equal(dlRes.headers.get('access-control-allow-origin'), '*');
    assert.equal(dlRes.headers.get('x-apk-sha256'), completeJson.sha256);
    const dlBytes = Buffer.from(await dlRes.arrayBuffer());
    assert.deepEqual(dlBytes, fakeApkPayload);

    // ApkDownloader streams real uploaded APK bytes, verifies SHA-256, and reaches 100% completed state
    const downloader = new ApkDownloader();
    const progressEvents: DownloadProgressState[] = [];
    const ok = await downloader.downloadApk(
      `${baseUrl}${completeJson.apkPath}`,
      testFileName,
      (state) => progressEvents.push(state),
    );
    assert.equal(ok, true);
    const lastEvent = progressEvents[progressEvents.length - 1];
    assert.equal(lastEvent?.status, 'completed');
    assert.equal(lastEvent?.progressPercent, 100);
    assert.equal(lastEvent?.loadedBytes, fakeApkPayload.length);
    assert.equal(lastEvent?.sha256Verified, true);
    assert.equal(lastEvent?.sha256, completeJson.sha256);
    assert.deepEqual(Buffer.from(lastEvent?.downloadedBytes ?? []), fakeApkPayload);

    // List includes the uploaded APK with SHA-256 and incremented downloadCount (at least 2 GETs above)
    const listRes = await fetch(`${baseUrl}/api/admin/apk/list`, {
      headers: { Authorization: 'Bearer admin-test-token' },
    });
    assert.equal(listRes.status, 200);
    const listJson = (await listRes.json()) as {
      files: Array<{ fileName: string; sha256?: string; downloadCount?: number }>;
    };
    const listed = listJson.files.find((f) => f.fileName === testFileName);
    assert.ok(listed);
    assert.equal(listed.sha256, completeJson.sha256);
    assert.ok((listed.downloadCount ?? 0) >= 2);

    // Delete removes the uploaded APK
    const delRes = await fetch(`${baseUrl}/api/admin/apk/files/${encodeURIComponent(testFileName)}`, {
      method: 'DELETE',
      headers: { Authorization: 'Bearer admin-test-token' },
    });
    assert.equal(delRes.status, 200);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    const leftover = path.join(getApkStorageDir(), testFileName);
    if (fs.existsSync(leftover)) {
      fs.unlinkSync(leftover);
    }
  }
});
