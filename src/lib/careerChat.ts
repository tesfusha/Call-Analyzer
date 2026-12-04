import type { CareerMessage, CareerProfile } from '@/src/types/call';

export type CareerChatFilter = 'all' | 'incoming' | 'outgoing';

export interface CareerChatPeer {
  uid: string;
  name: string;
  photoURL?: string;
  title?: string;
}

export interface CareerChatThread {
  peerUid: string;
  peerName: string;
  peerPhotoURL?: string;
  peerTitle?: string;
  lastMessage: CareerMessage;
  unreadCount: number;
  incomingCount: number;
  outgoingCount: number;
  messages: CareerMessage[];
}

export const DEFAULT_CHAT_SUBJECT = 'Direct chat';

/**
 * Merges incoming and outgoing CareerMessage arrays into a deduplicated list
 * sorted newest-first.
 */
export function mergeCareerMessages(
  incoming: readonly CareerMessage[],
  outgoing: readonly CareerMessage[],
): CareerMessage[] {
  const byId = new Map<string, CareerMessage>();
  for (const m of incoming) {
    byId.set(m.id, m);
  }
  for (const m of outgoing) {
    byId.set(m.id, m);
  }
  return Array.from(byId.values()).sort(
    (a, b) => b.createdAtMs - a.createdAtMs || b.id.localeCompare(a.id),
  );
}

/**
 * Groups incoming and outgoing messages into per-person conversation threads.
 * Each thread contains its full chronological message list (oldest -> newest)
 * and threads are ordered by most recent message first.
 */
export function buildCareerChatThreads(
  messages: readonly CareerMessage[],
  myUid: string | undefined,
  profilesByUid?: ReadonlyMap<string, CareerProfile>,
): CareerChatThread[] {
  if (!myUid) return [];

  const grouped = new Map<string, CareerMessage[]>();

  for (const m of messages) {
    const isOutgoing: boolean = m.senderUid === myUid;
    const isIncoming: boolean = m.recipientUid === myUid;
    if (!isOutgoing && !isIncoming) continue;

    const peerUid: string = isOutgoing ? m.recipientUid : m.senderUid;
    if (!peerUid || peerUid === myUid) continue;

    const bucket = grouped.get(peerUid);
    if (bucket) {
      bucket.push(m);
    } else {
      grouped.set(peerUid, [m]);
    }
  }

  const threads: CareerChatThread[] = [];

  for (const [peerUid, list] of grouped.entries()) {
    const sortedAsc = [...list].sort(
      (a, b) => a.createdAtMs - b.createdAtMs || a.id.localeCompare(b.id),
    );
    const lastMessage = sortedAsc[sortedAsc.length - 1];
    const profile = profilesByUid?.get(peerUid);

    let fallbackName = 'Professional';
    for (let i = sortedAsc.length - 1; i >= 0; i--) {
      const msg = sortedAsc[i];
      const candidate = msg.senderUid === peerUid ? msg.senderName : msg.recipientName;
      if (candidate && candidate.trim()) {
        fallbackName = candidate.trim();
        break;
      }
    }

    let unreadCount = 0;
    let incomingCount = 0;
    let outgoingCount = 0;
    for (const msg of sortedAsc) {
      if (msg.recipientUid === myUid) {
        incomingCount += 1;
        if (!msg.read) unreadCount += 1;
      } else if (msg.senderUid === myUid) {
        outgoingCount += 1;
      }
    }

    threads.push({
      peerUid,
      peerName: profile?.name?.trim() || fallbackName,
      peerPhotoURL: profile?.photoURL,
      peerTitle: profile?.title,
      lastMessage,
      unreadCount,
      incomingCount,
      outgoingCount,
      messages: sortedAsc,
    });
  }

  threads.sort(
    (a, b) =>
      b.lastMessage.createdAtMs - a.lastMessage.createdAtMs ||
      a.peerName.localeCompare(b.peerName),
  );

  return threads;
}

export function filterCareerChatThreads(
  threads: readonly CareerChatThread[],
  filter: CareerChatFilter,
  queryText: string,
): CareerChatThread[] {
  const q = queryText.trim().toLowerCase();
  return threads.filter((thread) => {
    if (filter === 'incoming' && thread.incomingCount === 0) return false;
    if (filter === 'outgoing' && thread.outgoingCount === 0) return false;
    if (!q) return true;
    if (thread.peerName.toLowerCase().includes(q)) return true;
    if (thread.peerTitle && thread.peerTitle.toLowerCase().includes(q)) return true;
    return thread.messages.some(
      (m) =>
        m.text.toLowerCase().includes(q) ||
        (m.subject && m.subject.toLowerCase().includes(q)),
    );
  });
}

export function formatChatTimestamp(ms: number, nowMs = Date.now()): string {
  const date = new Date(ms);
  const now = new Date(nowMs);
  const sameDay =
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate();

  if (sameDay) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday =
    date.getFullYear() === yesterday.getFullYear() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getDate() === yesterday.getDate();

  if (isYesterday) {
    return `Yesterday ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  }

  return date.toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
