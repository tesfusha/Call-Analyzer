import assert from 'node:assert/strict';
import test from 'node:test';
import {
  formatRecordingDuration,
  formatRecordingFilename,
  isDisplayCaptureBlockedByPolicy,
  isScreenCaptureCancelledError,
  pickSupportedRecordingMimeType,
} from '../src/lib/screenRecorder';

test('formatRecordingFilename produces recording-YYYY-MM-DD-HHmm.webm in local time', () => {
  const sample = new Date(2026, 11, 5, 8, 7, 42); // Dec 5, 2026 08:07:42 local
  assert.equal(formatRecordingFilename(sample), 'recording-2026-12-05-0807.webm');

  const midnight = new Date(2026, 0, 1, 0, 0, 0); // Jan 1, 2026 00:00:00 local
  assert.equal(formatRecordingFilename(midnight), 'recording-2026-01-01-0000.webm');
});

test('formatRecordingDuration formats MM:SS cleanly including edge values', () => {
  assert.equal(formatRecordingDuration(0), '00:00');
  assert.equal(formatRecordingDuration(-5), '00:00');
  assert.equal(formatRecordingDuration(Number.NaN), '00:00');
  assert.equal(formatRecordingDuration(9), '00:09');
  assert.equal(formatRecordingDuration(65.9), '01:05');
  assert.equal(formatRecordingDuration(615), '10:15');
  assert.equal(formatRecordingDuration(6005), '100:05');
});

test('pickSupportedRecordingMimeType matches audio vs video-only stream codecs cleanly', () => {
  assert.equal(
    pickSupportedRecordingMimeType(
      true,
      (mime) => mime === 'video/webm;codecs=vp8,opus' || mime === 'video/webm',
    ),
    'video/webm;codecs=vp8,opus',
  );
  assert.equal(
    pickSupportedRecordingMimeType(true, () => true),
    'video/webm;codecs=vp9,opus',
  );
  assert.equal(
    pickSupportedRecordingMimeType(false, () => true),
    'video/webm;codecs=vp9',
  );
  assert.equal(
    pickSupportedRecordingMimeType(false, () => false),
    undefined,
  );
  assert.equal(
    pickSupportedRecordingMimeType(true, () => {
      throw new Error('unsupported check');
    }),
    undefined,
  );
});

test('isDisplayCaptureBlockedByPolicy separates permissions policy blocks from user cancel', () => {
  const policyError = {
    name: 'NotAllowedError',
    message: 'Access to the feature "display-capture" is disallowed by permissions policy.',
  };
  assert.equal(isDisplayCaptureBlockedByPolicy(policyError), true);
  assert.equal(isScreenCaptureCancelledError(policyError), false);

  assert.equal(isDisplayCaptureBlockedByPolicy({ name: 'SecurityError', message: 'Blocked' }), true);
  assert.equal(isDisplayCaptureBlockedByPolicy({ name: 'NotAllowedError', message: 'Permission denied' }), false);

  assert.equal(isScreenCaptureCancelledError({ name: 'NotAllowedError', message: 'Permission denied' }), true);
  assert.equal(isScreenCaptureCancelledError({ name: 'AbortError' }), true);
  assert.equal(isScreenCaptureCancelledError({ name: 'NotFoundError' }), true);
  assert.equal(isScreenCaptureCancelledError({ name: 'TypeError' }), false);
  assert.equal(isScreenCaptureCancelledError(null), false);
});
