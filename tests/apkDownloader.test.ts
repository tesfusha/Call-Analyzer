import assert from 'node:assert/strict';
import test from 'node:test';
import { ApkDownloader, formatBytesSize, formatSpeedAndEta } from '../src/lib/apkDownloader';

test('formatBytesSize formats megabytes accurately', () => {
  assert.equal(formatBytesSize(2.7 * 1024 * 1024), '2.7 MB');
  assert.equal(formatBytesSize(27 * 1024 * 1024), '27.0 MB');
  assert.equal(formatBytesSize(0), '0.0 MB');
});

test('formatSpeedAndEta formats transfer speed and remaining time', () => {
  assert.equal(formatSpeedAndEta(2.5 * 1024 * 1024, 6), '2.5 MB/s · ~6s left');
  assert.equal(formatSpeedAndEta(512 * 1024, 90), '512 KB/s · ~2m left');
  assert.equal(formatSpeedAndEta(undefined, undefined), '');
});

test('ApkDownloader handles cancellation gracefully', async () => {
  const downloader = new ApkDownloader();
  downloader.cancel();
  const success = await downloader.downloadApk('https://t.me/callanalyzer_eth', 'fake.apk', () => {});
  assert.equal(success, false);
});
