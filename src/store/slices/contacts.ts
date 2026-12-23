// Contact editing actions for CallsProvider: merge, add/update/remove a
// contact, and manage a contact's phone numbers.
//
// Moved verbatim from CallsProvider (Phase 4 of docs/CALLS_CONTEXT_SPLIT_PLAN.md).
// The contacts state itself stays in CallsProvider, because loading the user's
// data, phone sync and imports also set it. Merging contacts also rewrites
// calls, favorites and scheduled calls, so their setters are passed in too.
import { type Dispatch, type SetStateAction, useCallback } from 'react';
import { getContactKey } from '@/src/lib/contacts';
import { normaliseEthPhone } from '@/src/lib/ethiopia';
import { isPhoneLikeName } from '@/src/lib/format';
import { triggerHaptic, type HapticKind } from '@/src/lib/haptics';
import { healContactProfile } from '@/src/store/sanitizers';
import type { CallRecord, ContactProfile, ScheduledCall } from '@/src/types/call';

type ContactActionsOptions = {
  contacts: Record<string, ContactProfile>;
  stateRef: { current: { contacts: Record<string, ContactProfile> } };
  setContacts: Dispatch<SetStateAction<Record<string, ContactProfile>>>;
  setCalls: Dispatch<SetStateAction<CallRecord[]>>;
  setFavoritesArray: Dispatch<SetStateAction<string[]>>;
  setScheduledCalls: Dispatch<SetStateAction<ScheduledCall[]>>;
  requireLocalAccountUid: (actionReason?: string) => string | null;
  addCustomTag: (rawTag: string) => string;
  showNotice: (msg: string, haptic?: HapticKind | false) => void;
};

export function useContactActions({
  contacts,
  stateRef,
  setContacts,
  setCalls,
  setFavoritesArray,
  setScheduledCalls,
  requireLocalAccountUid,
  addCustomTag,
  showNotice,
}: ContactActionsOptions) {
  const mergeContacts = useCallback(
    (sourceNumber: string, targetNumber: string, targetName: string) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      const sourceNorm = normaliseEthPhone(sourceNumber);
      const cleanTargetNumber = targetNumber.trim();
      const cleanName = targetName.trim() || null;

      setCalls((prev) =>
        prev.map((call) => {
          if (
            call.number === sourceNumber ||
            normaliseEthPhone(call.number) === sourceNorm
          ) {
            return {
              ...call,
              number: cleanTargetNumber,
              name: cleanName ?? call.name,
            };
          }
          if (call.number === cleanTargetNumber && cleanName && !call.name) {
            return { ...call, name: cleanName };
          }
          return call;
        }),
      );

      showNotice(`Merged into ${cleanName ?? cleanTargetNumber}.`, 'success');
    },
    [requireLocalAccountUid, showNotice],
  );

  const upsertContactProfile = useCallback(
    (profile: ContactProfile) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      triggerHaptic('success');
      const key = profile.key || getContactKey(profile.number);
      const cleanProfile: ContactProfile = healContactProfile({
        ...profile,
        key,
        updatedAt: Date.now(),
      });
      if (cleanProfile.tag.trim()) {
        addCustomTag(cleanProfile.tag);
      }
      setContacts((prev) => ({ ...prev, [key]: cleanProfile }));

      const nextTag = cleanProfile.tag.trim() || null;
      setCalls((prev) =>
        prev.map((call) => {
          if (getContactKey(call.number) !== key) return call;
          const nextName =
            cleanProfile.name.trim() && cleanProfile.name.trim() !== cleanProfile.number
              ? cleanProfile.name.trim()
              : call.name;
          if (call.name === nextName && (call.tag || null) === nextTag) return call;
          return {
            ...call,
            name: nextName,
            tag: nextTag,
          };
        }),
      );
    },
    [addCustomTag, requireLocalAccountUid],
  );

  const removeContactProfile = useCallback(
    (keyOrNumber: string) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;
      const current = stateRef.current.contacts;
      const key = current[keyOrNumber] ? keyOrNumber : getContactKey(keyOrNumber);
      const removed = current[key];
      if (!removed) return;

      const removedName = removed.name?.trim() ?? '';
      const hasRealName = Boolean(removedName) && !isPhoneLikeName(removedName, removed.number);

      setContacts((prev) => {
        if (!prev[key]) return prev;
        const next = { ...prev };
        delete next[key];
        // If we deleted the primary number of a multi-number contact, promote the first remaining sibling.
        if (hasRealName) {
          const lower = removedName.toLowerCase();
          const remainingSiblings = Object.values(next).filter(
            (p) =>
              p.name?.trim().toLowerCase() === lower && !isPhoneLikeName(p.name, p.number),
          );
          if (
            remainingSiblings.length > 0 &&
            !remainingSiblings.some((p) => p.isPrimary === true)
          ) {
            const promoted = remainingSiblings[0];
            next[promoted.key] = healContactProfile({
              ...promoted,
              isPrimary: true,
              updatedAt: Date.now(),
            });
          }
        }
        return next;
      });
      showNotice('Phone number removed.', 'warning');
    },
    [requireLocalAccountUid, showNotice],
  );

  const addContactPhoneNumber = useCallback(
    (
      contactName: string,
      newNumber: string,
      options?: {
        makePrimary?: boolean;
        tag?: string;
        ensureBaseNumber?: string;
        siblingKeys?: string[];
      },
    ): ContactProfile | null => {
      const uid = requireLocalAccountUid();
      if (!uid) return null;

      const cleanNumber = newNumber.trim();
      const digitsOnly = cleanNumber.replace(/\D/g, '');
      if (!cleanNumber || digitsOnly.length < 3) {
        showNotice('Enter a valid phone number.');
        return null;
      }

      const newKey = getContactKey(cleanNumber);
      if (!newKey) {
        showNotice('Enter a valid phone number.');
        return null;
      }

      const cleanName = contactName.trim();
      const lowerName =
        cleanName && !isPhoneLikeName(cleanName, cleanNumber) ? cleanName.toLowerCase() : '';
      const current = stateRef.current.contacts;
      const existing = current[newKey];

      if (
        existing &&
        lowerName &&
        existing.name?.trim() &&
        !isPhoneLikeName(existing.name, existing.number) &&
        existing.name.trim().toLowerCase() !== lowerName
      ) {
        showNotice(`This number is already saved under ${existing.name.trim()}.`, 'warning');
        return null;
      }

      const now = Date.now();
      const cleanTag = (options?.tag ?? existing?.tag ?? '').trim();
      if (cleanTag) addCustomTag(cleanTag);
      const makePrimary = Boolean(options?.makePrimary);

      const newProfile: ContactProfile = healContactProfile({
        key: newKey,
        number: cleanNumber,
        name: cleanName || existing?.name || cleanNumber,
        tag: cleanTag,
        birthday: existing?.birthday ?? null,
        events: existing?.events ?? [],
        notes: existing?.notes ?? '',
        telegramUsername: existing?.telegramUsername,
        instagramUsername: existing?.instagramUsername,
        isPrimary: makePrimary ? true : existing?.isPrimary,
        updatedAt: now,
      });

      const siblingKeySet = new Set<string>(options?.siblingKeys ?? []);
      const baseNum = options?.ensureBaseNumber?.trim() || '';
      const baseKey = baseNum ? getContactKey(baseNum) : '';
      if (baseKey && baseKey !== newKey) siblingKeySet.add(baseKey);

      setContacts((prev) => {
        const next: Record<string, ContactProfile> = { ...prev };

        // Ensure base contact is also saved under the same name so both numbers link reliably.
        if (baseKey && baseKey !== newKey && !next[baseKey] && lowerName) {
          next[baseKey] = healContactProfile({
            key: baseKey,
            number: baseNum,
            name: cleanName,
            tag: cleanTag,
            birthday: null,
            events: [],
            notes: '',
            isPrimary: !makePrimary ? true : undefined,
            updatedAt: now,
          });
        }

        // Collect all siblings sharing this contact name or passed explicitly.
        Object.values(next).forEach((p) => {
          if (p.key === newKey) return;
          const matchesName =
            lowerName &&
            p.name?.trim().toLowerCase() === lowerName &&
            !isPhoneLikeName(p.name, p.number);
          if (matchesName || siblingKeySet.has(p.key)) {
            if (makePrimary && p.isPrimary) {
              const cleared = { ...p, updatedAt: now };
              delete cleared.isPrimary;
              next[p.key] = healContactProfile(cleared);
            }
          }
        });

        next[newKey] = newProfile;
        return next;
      });

      const nextTag = cleanTag || null;
      setCalls((prev) =>
        prev.map((call) => {
          if (getContactKey(call.number) !== newKey) return call;
          const nextName =
            newProfile.name.trim() && newProfile.name.trim() !== newProfile.number
              ? newProfile.name.trim()
              : call.name;
          if (call.name === nextName && (call.tag || null) === nextTag) return call;
          return { ...call, name: nextName, tag: nextTag };
        }),
      );

      triggerHaptic('success');
      showNotice(
        makePrimary
          ? `Added ${cleanNumber} as primary number.`
          : `Added ${cleanNumber} to ${newProfile.name}.`,
        'success',
      );
      return newProfile;
    },
    [addCustomTag, requireLocalAccountUid, showNotice],
  );

  const updateContactPhoneNumber = useCallback(
    (
      oldKeyOrNumber: string,
      newNumber: string,
      options?: {
        fallbackName?: string;
        fallbackTag?: string;
      },
    ): ContactProfile | null => {
      const uid = requireLocalAccountUid();
      if (!uid) return null;

      const cleanNewNumber = newNumber.trim();
      const digitsOnly = cleanNewNumber.replace(/\D/g, '');
      if (!cleanNewNumber || digitsOnly.length < 3) {
        showNotice('Enter a valid phone number.');
        return null;
      }

      const newKey = getContactKey(cleanNewNumber);
      if (!newKey) {
        showNotice('Enter a valid phone number.');
        return null;
      }

      const current = stateRef.current.contacts;
      const oldKey = current[oldKeyOrNumber] ? oldKeyOrNumber : getContactKey(oldKeyOrNumber);
      const oldProfile = current[oldKey];
      const baseName = (oldProfile?.name || options?.fallbackName || cleanNewNumber).trim();
      const baseTag = (oldProfile?.tag || options?.fallbackTag || '').trim();
      const targetExisting = newKey !== oldKey ? current[newKey] : undefined;

      if (
        targetExisting &&
        targetExisting.name?.trim() &&
        !isPhoneLikeName(targetExisting.name, targetExisting.number) &&
        !isPhoneLikeName(baseName, cleanNewNumber) &&
        targetExisting.name.trim().toLowerCase() !== baseName.toLowerCase()
      ) {
        showNotice(`That number already belongs to ${targetExisting.name.trim()}.`, 'warning');
        return null;
      }

      const now = Date.now();
      const mergedEvents = [
        ...(oldProfile?.events ?? []),
        ...(targetExisting?.events ?? []).filter(
          (ev) =>
            !(oldProfile?.events ?? []).some(
              (o) => o.title === ev.title && o.month === ev.month && o.day === ev.day,
            ),
        ),
      ];

      const updatedProfile: ContactProfile = healContactProfile({
        key: newKey,
        number: cleanNewNumber,
        name: baseName,
        tag: baseTag || targetExisting?.tag || '',
        birthday: oldProfile?.birthday ?? targetExisting?.birthday ?? null,
        events: mergedEvents,
        notes: oldProfile?.notes || targetExisting?.notes || '',
        telegramUsername: oldProfile?.telegramUsername || targetExisting?.telegramUsername,
        instagramUsername: oldProfile?.instagramUsername || targetExisting?.instagramUsername,
        isPrimary: oldProfile?.isPrimary || targetExisting?.isPrimary ? true : undefined,
        updatedAt: now,
      });

      setContacts((prev) => {
        const next = { ...prev };
        if (oldKey && oldKey !== newKey) {
          delete next[oldKey];
        }
        next[newKey] = updatedProfile;
        return next;
      });

      if (oldKey && oldKey !== newKey) {
        setFavoritesArray((prev) => {
          const hadOld = prev.some((f) => f === oldKey || getContactKey(f) === oldKey);
          if (!hadOld) return prev;
          const filtered = prev.filter((f) => f !== oldKey && getContactKey(f) !== oldKey);
          if (!filtered.includes(newKey)) filtered.push(newKey);
          return filtered;
        });

        setScheduledCalls((prev) =>
          prev.map((s) =>
            s.status === 'pending' && getContactKey(s.number) === oldKey
              ? { ...s, number: cleanNewNumber, name: updatedProfile.name }
              : s,
          ),
        );
      }

      const nextTag = updatedProfile.tag.trim() || null;
      setCalls((prev) =>
        prev.map((call) => {
          if (getContactKey(call.number) !== newKey) return call;
          const nextName =
            updatedProfile.name.trim() && updatedProfile.name.trim() !== updatedProfile.number
              ? updatedProfile.name.trim()
              : call.name;
          if (call.name === nextName && (call.tag || null) === nextTag) return call;
          return { ...call, name: nextName, tag: nextTag };
        }),
      );

      triggerHaptic('success');
      showNotice(`Updated phone number to ${cleanNewNumber}.`, 'success');
      return updatedProfile;
    },
    [requireLocalAccountUid, showNotice],
  );

  const setPrimaryContactPhone = useCallback(
    (
      keyOrNumber: string,
      makePrimary: boolean,
      options?: {
        contactName?: string;
        tag?: string;
        linkedNumbers?: Array<{ key: string; number: string }>;
      },
    ) => {
      const uid = requireLocalAccountUid();
      if (!uid) return;

      const current = stateRef.current.contacts;
      const targetKey = current[keyOrNumber] ? keyOrNumber : getContactKey(keyOrNumber);
      if (!targetKey) return;

      const existingTarget = current[targetKey];
      const linkedList = options?.linkedNumbers ?? [];
      const targetNumber =
        existingTarget?.number ||
        linkedList.find((item) => item.key === targetKey)?.number ||
        keyOrNumber;
      const resolvedName = (
        options?.contactName ||
        existingTarget?.name ||
        targetNumber
      ).trim();
      const resolvedTag = (options?.tag || existingTarget?.tag || '').trim();
      const lowerName =
        resolvedName && !isPhoneLikeName(resolvedName, targetNumber)
          ? resolvedName.toLowerCase()
          : '';

      const siblingKeys = new Set<string>();
      linkedList.forEach((item) => {
        if (item.key) siblingKeys.add(item.key);
      });
      if (lowerName) {
        Object.values(current).forEach((p) => {
          if (
            p.name?.trim().toLowerCase() === lowerName &&
            !isPhoneLikeName(p.name, p.number)
          ) {
            siblingKeys.add(p.key);
          }
        });
      }
      siblingKeys.add(targetKey);

      const otherKeys = Array.from(siblingKeys).filter((k) => k !== targetKey);
      if (!makePrimary && otherKeys.length === 0) {
        showNotice('Add another number first to make this one secondary.');
        return;
      }

      const now = Date.now();
      const promotedKey = makePrimary ? targetKey : otherKeys[0];
      const promotedNumber =
        current[promotedKey]?.number ||
        linkedList.find((item) => item.key === promotedKey)?.number ||
        promotedKey;

      setContacts((prev) => {
        const next: Record<string, ContactProfile> = { ...prev };

        // Ensure every sibling being toggled is persisted so primary/secondary ordering sticks.
        siblingKeys.forEach((k) => {
          const prevProfile = next[k];
          const num =
            prevProfile?.number ||
            linkedList.find((item) => item.key === k)?.number ||
            k;
          const isThisPrimary = k === promotedKey;
          if (!prevProfile && !isThisPrimary && k !== targetKey) return;
          const base: ContactProfile = prevProfile
            ? { ...prevProfile, updatedAt: now }
            : {
                key: k,
                number: num,
                name: resolvedName,
                tag: resolvedTag,
                birthday: null,
                events: [],
                notes: '',
                updatedAt: now,
              };
          if (isThisPrimary) {
            base.isPrimary = true;
          } else {
            delete base.isPrimary;
          }
          next[k] = healContactProfile(base);
        });

        return next;
      });

      triggerHaptic('success');
      if (makePrimary) {
        showNotice(`Set ${targetNumber} as primary number.`, 'success');
      } else {
        showNotice(`Set ${targetNumber} as secondary (${promotedNumber} is now primary).`, 'success');
      }
    },
    [requireLocalAccountUid, showNotice],
  );

  const getContactProfile = useCallback(
    (number: string): ContactProfile | null => {
      const key = getContactKey(number);
      return contacts[key] ?? null;
    },
    [contacts],
  );

  return {
    mergeContacts,
    upsertContactProfile,
    removeContactProfile,
    addContactPhoneNumber,
    updateContactPhoneNumber,
    setPrimaryContactPhone,
    getContactProfile,
  };
}
