import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import {
  OperationType,
  auth,
  clampStr,
  db,
  handleFirestoreError,
  isFirestoreOfflineError,
} from '@/src/lib/firebase';
import type {
  CareerAvailability,
  CareerMessage,
  CareerProfile,
  CareerRatingRecord,
  CareerWorkMode,
} from '@/src/types/call';

function toMillis(val: unknown): number {
  if (val instanceof Timestamp) return val.toMillis();
  if (val && typeof (val as { toMillis?: () => number }).toMillis === 'function') {
    return (val as { toMillis: () => number }).toMillis();
  }
  return typeof val === 'number' ? val : Date.now();
}

export function parseCareerProfileDoc(docId: string, raw: Record<string, unknown>): CareerProfile {
  const rawAvail = raw.availability;
  const availability: CareerAvailability =
    rawAvail === 'available' || rawAvail === 'freelance' || rawAvail === 'busy'
      ? rawAvail
      : 'available';
  const rawWorkMode = raw.workMode;
  const workMode: CareerWorkMode =
    rawWorkMode === 'onsite' || rawWorkMode === 'remote' || rawWorkMode === 'hybrid'
      ? rawWorkMode
      : 'hybrid';

  return {
    uid: typeof raw.uid === 'string' && raw.uid ? raw.uid : docId,
    name: typeof raw.name === 'string' ? raw.name : '',
    title: typeof raw.title === 'string' ? raw.title : '',
    category: typeof raw.category === 'string' ? raw.category : 'General',
    bio: typeof raw.bio === 'string' ? raw.bio : '',
    location: typeof raw.location === 'string' ? raw.location : undefined,
    photoURL: typeof raw.photoURL === 'string' && raw.photoURL ? raw.photoURL : undefined,
    skills: Array.isArray(raw.skills)
      ? raw.skills.map((s) => String(s).trim()).filter(Boolean).slice(0, 10)
      : [],
    availability,
    workMode,
    verified: Boolean(raw.verified),
    portfolioLinks: Array.isArray(raw.portfolioLinks)
      ? raw.portfolioLinks.map(String).filter(Boolean)
      : [],
    experience: Array.isArray(raw.experience)
      ? raw.experience.map((ex: any) => ({
          id: String(ex?.id || Math.random().toString(36).slice(2, 8)),
          role: String(ex?.role || ''),
          company: String(ex?.company || ''),
          period: String(ex?.period || ''),
          highlights: ex?.highlights ? String(ex.highlights) : undefined,
        }))
      : [],
    contacts:
      raw.contacts && typeof raw.contacts === 'object'
        ? {
            phone: (raw.contacts as any).phone ? String((raw.contacts as any).phone) : undefined,
            telegram: (raw.contacts as any).telegram ? String((raw.contacts as any).telegram) : undefined,
            whatsapp: (raw.contacts as any).whatsapp ? String((raw.contacts as any).whatsapp) : undefined,
            email: (raw.contacts as any).email ? String((raw.contacts as any).email) : undefined,
          }
        : {},
    published: Boolean(raw.published),
    ratingAvg: typeof raw.ratingAvg === 'number' ? raw.ratingAvg : 0,
    ratingCount: typeof raw.ratingCount === 'number' ? raw.ratingCount : 0,
    updatedAtMs: toMillis(raw.updatedAt),
  };
}

export function subscribePublishedCareerProfiles(
  onChange: (profiles: CareerProfile[]) => void,
  onError?: (err: unknown) => void,
): Unsubscribe {
  const q = query(collection(db, 'careerProfiles'), where('published', '==', true));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => parseCareerProfileDoc(d.id, d.data() as Record<string, unknown>))
        .sort((a, b) => b.updatedAtMs - a.updatedAtMs);
      onChange(list);
    },
    (error) => {
      onError?.(error);
    },
  );
}

export async function fetchMyCareerProfile(uid: string): Promise<CareerProfile | null> {
  const path = `careerProfiles/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'careerProfiles', uid));
    if (!snap.exists()) return null;
    return parseCareerProfileDoc(snap.id, snap.data() as Record<string, unknown>);
  } catch (error) {
    if (isFirestoreOfflineError(error)) return null;
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveCareerProfile(input: {
  name: string;
  title: string;
  category: string;
  bio: string;
  location?: string;
  photoURL?: string;
  skills?: string[];
  availability?: CareerAvailability;
  workMode?: CareerWorkMode;
  portfolioLinks: string[];
  experience: Array<{ id: string; role: string; company: string; period: string; highlights?: string }>;
  contacts: { phone?: string; telegram?: string; whatsapp?: string; email?: string };
  published: boolean;
}): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) {
    throw new Error('Please sign in with a verified account to publish a career profile.');
  }

  const uid = user.uid;
  const path = `careerProfiles/${uid}`;

  const cleanName = clampStr(input.name, 120);
  const cleanTitle = clampStr(input.title, 120);
  const cleanCategory = clampStr(input.category, 60) || 'General';
  const cleanBio = clampStr(input.bio, 600);
  const cleanPhotoURL = input.photoURL ? clampStr(input.photoURL.trim(), 100000) : '';

  if (!cleanName || !cleanTitle || !cleanBio) {
    throw new Error('Name, Title, and Bio are required.');
  }

  const cleanSkills = Array.isArray(input.skills)
    ? Array.from(
        new Set(
          input.skills
            .map((s) => clampStr(String(s).trim(), 40))
            .filter(Boolean),
        ),
      ).slice(0, 10)
    : [];

  const cleanAvailability: CareerAvailability =
    input.availability === 'freelance' || input.availability === 'busy'
      ? input.availability
      : 'available';

  const cleanWorkMode: CareerWorkMode =
    input.workMode === 'onsite' || input.workMode === 'remote'
      ? input.workMode
      : 'hybrid';

  const cleanLinks = input.portfolioLinks
    .map((l) => clampStr(l.trim(), 300))
    .filter((l) => /^https?:\/\//i.test(l))
    .slice(0, 6);

  const cleanExperience = input.experience.slice(0, 8).map((ex) => ({
    id: clampStr(ex.id, 32),
    role: clampStr(ex.role, 100),
    company: clampStr(ex.company, 100),
    period: clampStr(ex.period, 60),
    highlights: ex.highlights ? clampStr(ex.highlights, 300) : '',
  }));

  const cleanContacts = {
    phone: input.contacts.phone ? clampStr(input.contacts.phone, 40) : '',
    telegram: input.contacts.telegram ? clampStr(input.contacts.telegram, 60) : '',
    whatsapp: input.contacts.whatsapp ? clampStr(input.contacts.whatsapp, 40) : '',
    email: input.contacts.email ? clampStr(input.contacts.email, 254) : '',
  };

  try {
    const docRef = doc(db, 'careerProfiles', uid);
    const existing = await getDoc(docRef);

    const editableFields = {
      name: cleanName,
      title: cleanTitle,
      category: cleanCategory,
      bio: cleanBio,
      location: input.location ? clampStr(input.location, 100) : '',
      photoURL: cleanPhotoURL,
      skills: cleanSkills,
      availability: cleanAvailability,
      workMode: cleanWorkMode,
      portfolioLinks: cleanLinks,
      experience: cleanExperience,
      contacts: cleanContacts,
      published: Boolean(input.published),
      updatedAt: serverTimestamp(),
    };

    if (existing.exists()) {
      await updateDoc(docRef, editableFields);
    } else {
      await setDoc(docRef, {
        uid,
        ...editableFields,
        verified: false,
        ratingAvg: 0,
        ratingCount: 0,
      });
    }
  } catch (error) {
    if (isFirestoreOfflineError(error)) {
      throw new Error('You are offline. Reconnect to save your career profile.');
    }
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function setCareerProfileVerified(profileUid: string, verified: boolean): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) {
    throw new Error('Admin sign-in is required.');
  }
  const path = `careerProfiles/${profileUid}`;
  try {
    await updateDoc(doc(db, 'careerProfiles', profileUid), {
      verified: Boolean(verified),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    if (isFirestoreOfflineError(error)) {
      throw new Error('You are offline. Reconnect to update verification.');
    }
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function rateCareerProfile(input: {
  profileUid: string;
  rating: number;
  review?: string;
}): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) {
    throw new Error('Please sign in with a verified account to rate profiles.');
  }

  const raterUid = user.uid;
  if (raterUid === input.profileUid) {
    throw new Error('You cannot rate your own career profile.');
  }

  const ratingVal = Math.round(input.rating);
  if (ratingVal < 1 || ratingVal > 5) {
    throw new Error('Rating must be between 1 and 5 stars.');
  }

  const cleanReview = input.review ? clampStr(input.review, 300) : '';
  const path = `careerProfiles/${input.profileUid}/ratings/${raterUid}`;

  try {
    const ratingRef = doc(db, 'careerProfiles', input.profileUid, 'ratings', raterUid);
    const profileRef = doc(db, 'careerProfiles', input.profileUid);

    const [ratingSnap, profileSnap] = await Promise.all([getDoc(ratingRef), getDoc(profileRef)]);
    if (!profileSnap.exists()) {
      throw new Error('Career profile not found.');
    }

    const profileData = profileSnap.data();
    let currentCount = typeof profileData.ratingCount === 'number' ? profileData.ratingCount : 0;
    let currentSum = (typeof profileData.ratingAvg === 'number' ? profileData.ratingAvg : 0) * currentCount;

    if (ratingSnap.exists() && currentCount > 0) {
      const oldRating = typeof ratingSnap.data().rating === 'number' ? ratingSnap.data().rating : ratingVal;
      currentSum = currentSum - oldRating + ratingVal;
    } else {
      currentCount += 1;
      currentSum += ratingVal;
    }

    // Same rounding as isHonestRatingChange in firestore.rules, which checks this number.
    const newAvg = Math.round(Math.min(5, Math.max(0, currentSum / Math.max(currentCount, 1))) * 100) / 100;

    const b = writeBatch(db);

    if (ratingSnap.exists()) {
      b.update(ratingRef, {
        rating: ratingVal,
        review: cleanReview,
      });
    } else {
      b.set(ratingRef, {
        raterUid,
        profileUid: input.profileUid,
        rating: ratingVal,
        review: cleanReview,
        createdAt: serverTimestamp(),
      });
    }

    b.update(profileRef, {
      ratingAvg: newAvg,
      ratingCount: currentCount,
      updatedAt: serverTimestamp(),
    });

    await b.commit();
  } catch (error) {
    if (isFirestoreOfflineError(error)) {
      throw new Error('You are offline. Reconnect to submit your rating.');
    }
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function subscribeProfileRatings(
  profileUid: string,
  onChange: (ratings: CareerRatingRecord[]) => void,
): Unsubscribe {
  const q = query(
    collection(db, 'careerProfiles', profileUid, 'ratings'),
    where('profileUid', '==', profileUid),
  );
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => {
          const raw = d.data();
          return {
            raterUid: typeof raw.raterUid === 'string' ? raw.raterUid : d.id,
            profileUid: typeof raw.profileUid === 'string' ? raw.profileUid : profileUid,
            rating: typeof raw.rating === 'number' ? raw.rating : 5,
            review: typeof raw.review === 'string' ? raw.review : undefined,
            createdAtMs: toMillis(raw.createdAt),
          };
        })
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
      onChange(list);
    },
    () => {
      onChange([]);
    },
  );
}

export async function sendCareerMessage(input: {
  recipientUid: string;
  recipientName: string;
  senderName?: string;
  subject?: string;
  text: string;
}): Promise<void> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) {
    throw new Error('Please sign in with a verified account to send messages.');
  }
  if (user.uid === input.recipientUid) {
    throw new Error('You cannot send a message to your own career profile.');
  }

  const subject = clampStr(input.subject || 'Direct chat', 100) || 'Direct chat';
  const text = clampStr(input.text, 800);
  if (!text) {
    throw new Error('Message text is required.');
  }

  const resolvedSenderName =
    clampStr(
      input.senderName || user.displayName || user.email?.split('@')[0] || 'Professional',
      120,
    ) || 'Professional';
  const resolvedRecipientName = clampStr(input.recipientName || 'Professional', 120) || 'Professional';

  const msgId = doc(collection(db, 'careerMessages')).id;
  const path = `careerMessages/${msgId}`;

  try {
    await setDoc(doc(db, 'careerMessages', msgId), {
      id: msgId,
      senderUid: user.uid,
      senderName: resolvedSenderName,
      recipientUid: input.recipientUid,
      recipientName: resolvedRecipientName,
      subject,
      text,
      read: false,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    if (isFirestoreOfflineError(error)) {
      throw new Error('You are offline. Reconnect to send message.');
    }
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

function parseCareerMessageDoc(id: string, raw: Record<string, unknown>): CareerMessage {
  return {
    id,
    senderUid: String(raw.senderUid || ''),
    senderName: String(raw.senderName || ''),
    recipientUid: String(raw.recipientUid || ''),
    recipientName: String(raw.recipientName || ''),
    subject: String(raw.subject || ''),
    text: String(raw.text || ''),
    read: Boolean(raw.read),
    createdAtMs: toMillis(raw.createdAt),
  };
}

export function subscribeCareerMessages(
  onChange: (messages: CareerMessage[]) => void,
): Unsubscribe {
  const user = auth.currentUser;
  if (!user) {
    onChange([]);
    return () => {};
  }

  const uid = user.uid;
  const colRef = collection(db, 'careerMessages');
  let incomingMsgs: CareerMessage[] = [];
  let outgoingMsgs: CareerMessage[] = [];

  const emitMerged = () => {
    const byId = new Map<string, CareerMessage>();
    for (const m of incomingMsgs) byId.set(m.id, m);
    for (const m of outgoingMsgs) byId.set(m.id, m);
    const merged = Array.from(byId.values()).sort(
      (a, b) => b.createdAtMs - a.createdAtMs || b.id.localeCompare(a.id),
    );
    onChange(merged);
  };

  // Two separate filtered listeners strictly satisfy Firestore `allow list` security rules
  // (`resource.data.recipientUid == request.auth.uid || resource.data.senderUid == request.auth.uid`)
  // without requiring composite indexes.
  const incomingQuery = query(colRef, where('recipientUid', '==', uid));
  const outgoingQuery = query(colRef, where('senderUid', '==', uid));

  const unsubIncoming = onSnapshot(
    incomingQuery,
    (snap) => {
      incomingMsgs = snap.docs.map((d) =>
        parseCareerMessageDoc(d.id, d.data() as Record<string, unknown>),
      );
      emitMerged();
    },
    (error) => {
      if (!isFirestoreOfflineError(error)) {
        console.warn('[careerMessages] incoming listener error:', error);
      }
    },
  );

  const unsubOutgoing = onSnapshot(
    outgoingQuery,
    (snap) => {
      outgoingMsgs = snap.docs.map((d) =>
        parseCareerMessageDoc(d.id, d.data() as Record<string, unknown>),
      );
      emitMerged();
    },
    (error) => {
      if (!isFirestoreOfflineError(error)) {
        console.warn('[careerMessages] outgoing listener error:', error);
      }
    },
  );

  return () => {
    unsubIncoming();
    unsubOutgoing();
  };
}

export async function markCareerMessageRead(msgId: string): Promise<void> {
  try {
    await updateDoc(doc(db, 'careerMessages', msgId), {
      read: true,
    });
  } catch {
    // silent
  }
}

export async function deleteCareerMessage(msgId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'careerMessages', msgId));
  } catch {
    // silent
  }
}

