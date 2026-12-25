import {
  collection,
  deleteDoc,
  doc,
  getDocsFromServer,
  limit,
  query,
  where,
  writeBatch,
  type Query,
} from 'firebase/firestore';
import { clearCloudCallLogBatches } from '@/src/lib/callLogCloudSync';
import { db } from '@/src/lib/firebase';

const DELETE_PAGE_SIZE = 200;

// Reads from the server: offline, the local cache could look empty and leave the data behind.
async function deleteAllMatching(buildQuery: () => Query): Promise<void> {
  for (;;) {
    const snap = await getDocsFromServer(buildQuery());
    if (snap.empty) return;
    const batch = writeBatch(db);
    snap.docs.forEach((d) => batch.delete(d.ref));
    await batch.commit();
    if (snap.docs.length < DELETE_PAGE_SIZE) return;
  }
}

/**
 * Removes everything a user stored in the cloud. Must run before the sign-in account itself is
 * deleted, because nobody can reach these documents afterwards. Throws if a required part fails.
 */
export async function deleteUserCloudData(uid: string): Promise<void> {
  // Call history first: it is the most private part.
  await clearCloudCallLogBatches(uid);

  const messages = collection(db, 'careerMessages');
  await deleteAllMatching(() => query(messages, where('senderUid', '==', uid), limit(DELETE_PAGE_SIZE)));
  await deleteAllMatching(() => query(messages, where('recipientUid', '==', uid), limit(DELETE_PAGE_SIZE)));
  await deleteDoc(doc(db, 'careerProfiles', uid));

  // These two need the December 2026 firestore.rules. Until those are deployed the server refuses
  // them, which must not stop someone from deleting their account.
  try {
    await deleteAllMatching(() =>
      query(
        collection(db, 'careerProfiles', uid, 'ratings'),
        where('profileUid', '==', uid),
        limit(DELETE_PAGE_SIZE),
      ),
    );
  } catch (error) {
    ignoreOnlyPermissionDenied(error);
  }
  try {
    await deleteAllMatching(() =>
      query(
        collection(db, 'supportThreads', uid, 'messages'),
        where('threadUid', '==', uid),
        limit(DELETE_PAGE_SIZE),
      ),
    );
    await deleteDoc(doc(db, 'supportThreads', uid));
  } catch (error) {
    ignoreOnlyPermissionDenied(error);
  }

  await deleteDoc(doc(db, 'userRegistry', uid));
  await deleteDoc(doc(db, 'users', uid));
}

function ignoreOnlyPermissionDenied(error: unknown): void {
  if ((error as { code?: unknown })?.code !== 'permission-denied') throw error;
  console.warn('[accountDeletion] The deployed Firestore rules do not allow this part yet.');
}
