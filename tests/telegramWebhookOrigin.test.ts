import assert from 'node:assert/strict';
import type { AddressInfo } from 'node:net';
import { test } from 'node:test';
import express from 'express';
import { registerTelegramBotRoutes, stopTelegramBotPolling } from '../server/telegramBot';

test('a forged host header cannot redirect the Telegram webhook', async (t) => {
  const saved = { ...process.env };
  const realFetch = globalThis.fetch;
  const methods: string[] = [];
  process.env.NODE_ENV = 'production';
  process.env.TELEGRAM_BOT_TOKEN = '123456:TEST';
  process.env.TELEGRAM_BOT_MODE = 'webhook';
  delete process.env.APP_URL;
  globalThis.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
    if (!String(url).includes('api.telegram.org')) return realFetch(url, init);
    const method = String(url).split('/').pop() ?? '';
    methods.push(method);
    const result =
      method === 'getMe'
        ? { id: 1, username: 'bot', first_name: 'Bot' }
        : method === 'getWebhookInfo'
          ? { url: 'https://real.example.com/api/telegram/webhook' }
          : true;
    return new Response(JSON.stringify({ ok: true, result }), { status: 200 });
  }) as typeof fetch;

  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json());
  registerTelegramBotRoutes(app, (_req, res) => {
    res.sendStatus(401);
  });
  const server = app.listen(0);
  t.after(() => {
    stopTelegramBotPolling();
    server.close();
    globalThis.fetch = realFetch;
    process.env = saved;
  });
  await new Promise((resolve) => server.once('listening', resolve));

  const res = await realFetch(
    `http://127.0.0.1:${(server.address() as AddressInfo).port}/api/auth/telegram/start`,
    {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-forwarded-proto': 'https',
        'x-forwarded-host': 'attacker.example',
      },
      body: '{}',
    },
  );
  assert.equal(res.status, 200);
  assert.ok(methods.includes('getWebhookInfo'));
  assert.ok(!methods.includes('setWebhook'));
  assert.ok(!methods.includes('deleteWebhook'));
});
