import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TELEGRAM_BOT_COMMANDS,
  buildFeedbackConfirmedReply,
  escapeTelegramHtml,
  extractTargetUserIdFromBotMessage,
  formatAdminForwardText,
  handleTelegramCallbackData,
  handleTelegramTextCommand,
} from '@/src/lib/telegramBotCore';

test('escapeTelegramHtml prevents HTML injection in user names and feedback messages', () => {
  const escaped = escapeTelegramHtml('<script>alert("x")</script> & <b>hi</b>');
  assert.equal(escaped, '&lt;script&gt;alert("x")&lt;/script&gt; &amp; &lt;b&gt;hi&lt;/b&gt;');

  const forwarded = formatAdminForwardText({
    category: 'bug',
    userChatId: 987654321,
    firstName: '<b>BadName</b>',
    username: 'valid_user',
    lang: 'english',
    messageText: '<a href="javascript:alert(1)">click</a>',
  });
  assert.ok(!forwarded.includes('<b>BadName</b>'));
  assert.ok(forwarded.includes('&lt;b&gt;BadName&lt;/b&gt;'));
  assert.ok(forwarded.includes('#uid:987654321'));
  assert.equal(extractTargetUserIdFromBotMessage(forwarded), 987654321);
});

test('Support bot /start, /guide, /info, /faq, /feedback, and /share return organized inline menus', () => {
  const start = handleTelegramTextCommand('/start', {
    lang: 'english',
    firstName: 'Tesfu',
    webAppUrl: 'https://callanalyzer.example.com',
  });
  assert.match(start.reply.text, /Selam <b>Tesfu<\/b>/);
  assert.ok(start.reply.text.length < 220);
  assert.ok(start.reply.reply_markup);
  assert.ok(TELEGRAM_BOT_COMMANDS.length >= 8);

  const guide = handleTelegramTextCommand('/guide', { lang: 'amharic' });
  assert.match(guide.reply.text, /የአጠቃቀም መመሪያ/);

  const alertsGuide = handleTelegramCallbackData('guide:alerts', { lang: 'english' });
  assert.match(alertsGuide.reply.text, /Samsung/);
  assert.match(alertsGuide.reply.text, /Autostart/);

  const info = handleTelegramTextCommand('/info', {
    lang: 'english',
    release: {
      versionName: '1.0.10',
      apkUrl: 'https://example.com/call-analyzer.apk',
      notes: 'Morning recap & holiday wishes',
    },
  });
  assert.match(info.reply.text, /v1\.0\.10/);
  assert.ok(
    info.reply.reply_markup?.inline_keyboard.some((row) =>
      row.some((btn) => 'url' in btn && btn.url === 'https://example.com/call-analyzer.apk'),
    ),
  );

  const whatsNew = handleTelegramCallbackData('info:whatsnew', {
    lang: 'english',
    release: {
      versionName: '1.0.10',
      notes: 'Morning recap & holiday wishes',
    },
  });
  assert.match(whatsNew.reply.text, /Morning recap/);

  const faqMenu = handleTelegramCallbackData('cmd:faq', { lang: 'english' });
  assert.match(faqMenu.reply.text, /Quick FAQ/);
  for (const row of faqMenu.reply.reply_markup?.inline_keyboard ?? []) {
    for (const btn of row) {
      if ('callback_data' in btn && btn.callback_data.startsWith('faq:')) {
        const entryReply = handleTelegramCallbackData(btn.callback_data, { lang: 'english' });
        assert.match(entryReply.reply.text, /^💡 <b>/);
      }
    }
  }

  const fbHub = handleTelegramCallbackData('cmd:feedback', { lang: 'english' });
  assert.match(fbHub.reply.text, /Support &amp; Feedback/);

  const share = handleTelegramTextCommand('/share', { lang: 'english' });
  assert.match(share.reply.text, /Share Call Analyzer - ETH/);
});

test('Support bot handles free-text FAQ search, language toggle, and feedback mode transitions', () => {
  const faq = handleTelegramTextCommand('how do I set a PIN lock?', { lang: 'english' });
  assert.match(faq.reply.text, /PIN/i);

  const unknown = handleTelegramTextCommand('xyzzy unknown banana query', { lang: 'english' });
  assert.match(unknown.reply.text, /No exact guide match/i);

  const fbStart = handleTelegramCallbackData('fb:feature', { lang: 'english' });
  assert.equal(fbStart.setFeedbackMode, 'feature');
  assert.match(fbStart.reply.text, /Request Feature/);

  const fbCancel = handleTelegramCallbackData('fb:cancel', { lang: 'english' });
  assert.equal(fbCancel.setFeedbackMode, null);

  const confirm = buildFeedbackConfirmedReply('bug', true, { lang: 'amharic' });
  assert.match(confirm.text, /እናመሰግናለን/);

  const langSwitch = handleTelegramCallbackData('lang:amharic', {
    lang: 'english',
    firstName: 'Abel',
  });
  assert.equal(langSwitch.newLang, 'amharic');
  assert.match(langSwitch.reply.text, /ኦፊሴላዊ የድጋፍ/);
});

test('Telegram login challenge verifies signed nonce across start, confirm callback, and status poll', async () => {
  const {
    createTelegramLoginChallenge,
    getTelegramLoginChallengeStatus,
    resolveTelegramLoginCallback,
    resolveTelegramLoginStartCommand,
  } = await import('@/server/telegramBot');

  const secret = 'test-signing-secret-1234567890';
  const ch = createTelegramLoginChallenge({ lang: 'en', mode: 'login', signingSecret: secret });
  assert.match(ch.startParam, /^login_[a-f0-9]{32}$/);

  const before = getTelegramLoginChallengeStatus(ch.nonce, ch.pollToken, secret);
  assert.equal(before.validToken, true);
  assert.equal(before.status, 'pending');

  const startRes = resolveTelegramLoginStartCommand(
    `/start ${ch.startParam}`,
    { id: 424242, first_name: 'Tesfu', username: 'tesfu_eth' },
    'english',
    secret,
  );
  assert.equal(startRes.handled, true);
  assert.match(startRes.reply?.text ?? '', /Confirm Sign-In/);

  const confirmRes = resolveTelegramLoginCallback(
    `tgauth:confirm:${ch.nonce}`,
    { id: 424242, first_name: 'Tesfu', username: 'tesfu_eth' },
    'english',
    'https://call-analyzer-eth.example.com',
    secret,
  );
  assert.equal(confirmRes.handled, true);
  assert.match(confirmRes.reply?.text ?? '', /Signed in as/);

  const after = getTelegramLoginChallengeStatus(ch.nonce, ch.pollToken, secret);
  assert.equal(after.validToken, true);
  assert.equal(after.status, 'approved');
  assert.equal(after.user?.uid, 'tg:424242');
  assert.ok(after.sessionToken && after.sessionToken.includes('.'));
});
