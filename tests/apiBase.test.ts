import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeApiBaseUrl, resolveApiUrl } from '../src/lib/apiBase';

test('normalizeApiBaseUrl accepts valid HTTPS origins and strips path/query', () => {
  assert.equal(
    normalizeApiBaseUrl('https://call-analyzer.run.app/api/tts/english/generate?foo=1'),
    'https://call-analyzer.run.app',
  );
  assert.equal(
    normalizeApiBaseUrl('call-analyzer-eth-123.europe-west1.run.app/'),
    'https://call-analyzer-eth-123.europe-west1.run.app',
  );
});

test('normalizeApiBaseUrl rejects cleartext HTTP, localhost, and unsafe schemes', () => {
  assert.equal(normalizeApiBaseUrl('http://example.com'), '');
  assert.equal(normalizeApiBaseUrl('https://localhost:3000'), '');
  assert.equal(normalizeApiBaseUrl('https://127.0.0.1:3000'), '');
  assert.equal(normalizeApiBaseUrl('javascript:alert(1)'), '');
  assert.equal(normalizeApiBaseUrl('data:text/html,hi'), '');
  assert.equal(normalizeApiBaseUrl('   '), '');
});

test('resolveApiUrl keeps relative /api paths when no remote base URL is configured', () => {
  assert.equal(resolveApiUrl('/api/tts/english/generate'), '/api/tts/english/generate');
  assert.equal(resolveApiUrl('api/health'), '/api/health');
});
