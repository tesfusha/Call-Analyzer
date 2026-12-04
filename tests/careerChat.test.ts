import test from 'node:test';
import assert from 'node:assert/strict';

import {
  buildCareerChatThreads,
  filterCareerChatThreads,
  mergeCareerMessages,
} from '@/src/lib/careerChat';
import type { CareerMessage, CareerProfile } from '@/src/types/call';

function makeMsg(overrides: Partial<CareerMessage> = {}): CareerMessage {
  return {
    id: 'm1',
    senderUid: 'alice',
    senderName: 'Alice',
    recipientUid: 'me',
    recipientName: 'Tesfaye',
    subject: 'Direct chat',
    text: 'Hello there!',
    read: false,
    createdAtMs: 1_700_000_000_000,
    ...overrides,
  };
}

test('mergeCareerMessages combines incoming and outgoing messages without duplicates', () => {
  const m1 = makeMsg({ id: 'm1', createdAtMs: 1000 });
  const m2 = makeMsg({ id: 'm2', senderUid: 'me', recipientUid: 'alice', createdAtMs: 2000 });
  const merged = mergeCareerMessages([m1], [m2, m1]);

  assert.equal(merged.length, 2);
  assert.equal(merged[0].id, 'm2');
  assert.equal(merged[1].id, 'm1');
});

test('buildCareerChatThreads groups incoming and outgoing messages per peer in chronological order', () => {
  const messages: CareerMessage[] = [
    makeMsg({ id: 'm1', senderUid: 'alice', recipientUid: 'me', text: 'Hi, are you available?', read: false, createdAtMs: 1000 }),
    makeMsg({ id: 'm2', senderUid: 'me', recipientUid: 'alice', recipientName: 'Alice', text: 'Yes! Tell me about the project.', read: true, createdAtMs: 2000 }),
    makeMsg({ id: 'm3', senderUid: 'alice', recipientUid: 'me', text: 'Logo + brand identity.', read: false, createdAtMs: 3000 }),
    makeMsg({ id: 'm4', senderUid: 'me', recipientUid: 'bob', recipientName: 'Bob', text: 'Checking in on React work', read: false, createdAtMs: 4000 }),
  ];

  const profiles = new Map<string, CareerProfile>([
    [
      'alice',
      {
        uid: 'alice',
        name: 'Alice Bekele',
        title: 'Product Manager',
        category: 'Business & Finance',
        bio: 'PM',
        photoURL: 'https://example.com/alice.jpg',
        portfolioLinks: [],
        experience: [],
        contacts: {},
        published: true,
        ratingAvg: 5,
        ratingCount: 2,
        updatedAtMs: 5000,
      },
    ],
  ]);

  const threads = buildCareerChatThreads(messages, 'me', profiles);
  assert.equal(threads.length, 2);

  // Most recent conversation first (Bob at 4000, Alice at 3000)
  assert.equal(threads[0].peerUid, 'bob');
  assert.equal(threads[0].outgoingCount, 1);
  assert.equal(threads[0].incomingCount, 0);
  assert.equal(threads[0].unreadCount, 0);

  assert.equal(threads[1].peerUid, 'alice');
  assert.equal(threads[1].peerName, 'Alice Bekele');
  assert.equal(threads[1].peerTitle, 'Product Manager');
  assert.equal(threads[1].incomingCount, 2);
  assert.equal(threads[1].outgoingCount, 1);
  assert.equal(threads[1].unreadCount, 2);
  assert.deepEqual(
    threads[1].messages.map((m) => m.id),
    ['m1', 'm2', 'm3'],
  );

  // Incoming & outgoing filters work cleanly
  assert.equal(filterCareerChatThreads(threads, 'incoming', '').length, 1);
  assert.equal(filterCareerChatThreads(threads, 'incoming', '')[0].peerUid, 'alice');
  assert.equal(filterCareerChatThreads(threads, 'outgoing', '').length, 2);
  assert.equal(filterCareerChatThreads(threads, 'all', 'react')[0]?.peerUid, 'bob');
});
