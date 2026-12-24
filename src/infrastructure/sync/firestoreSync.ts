import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  setDoc,
} from 'firebase/firestore';
import type { BaseRecord } from '@domain/entities/BaseRecord';
import { getFirebaseAuth, getFirebaseDb } from '@infrastructure/auth/firebase';
import {
  decryptJson,
  encryptJson,
  type EncryptedPayload,
} from '@infrastructure/crypto/recordCrypto';
import { db } from '@infrastructure/database/db';

const COLLECTION_NAME = 'diario-terapia';

interface FirestoreRecordDocument {
  id: string;
  moduleType: string;
  recordType: string;
  localDate: string;
  localTime: string;
  timezone: string;
  createdAt: string;
  updatedAt: string;
  isDeleted: boolean;
  encrypted: EncryptedPayload;
}

const getRecordsCollection = (userId: string) => {
  const firestore = getFirebaseDb();
  if (!firestore) return null;
  return collection(firestore, COLLECTION_NAME, userId, 'records');
};

export const pushRecordToFirestore = async (record: BaseRecord): Promise<void> => {
  const auth = getFirebaseAuth();
  const user = auth?.currentUser;
  if (!user || !navigator.onLine) return;

  const colRef = getRecordsCollection(user.uid);
  if (!colRef) return;

  // Solo metadatos técnicos quedan en plano; todo el contenido textual se cifra.
  const {
    id,
    moduleType,
    recordType,
    localDate,
    localTime,
    timezone,
    createdAt,
    updatedAt,
    isDeleted,
    ...sensitiveContent
  } = record;

  const encrypted = await encryptJson(sensitiveContent, user.uid);

  const payload: FirestoreRecordDocument = {
    id,
    moduleType,
    recordType,
    localDate,
    localTime,
    timezone,
    createdAt: new Date(createdAt).toISOString(),
    updatedAt: new Date(updatedAt).toISOString(),
    isDeleted: Boolean(isDeleted),
    encrypted,
  };

  await setDoc(doc(colRef, id), payload);
};

export const deleteRecordFromFirestore = async (recordId: string): Promise<void> => {
  const auth = getFirebaseAuth();
  const user = auth?.currentUser;
  if (!user || !navigator.onLine) return;

  const colRef = getRecordsCollection(user.uid);
  if (!colRef) return;

  await deleteDoc(doc(colRef, recordId));
};

export const pullRecordsFromFirestore = async (): Promise<number> => {
  const auth = getFirebaseAuth();
  const user = auth?.currentUser;
  if (!user || !navigator.onLine) return 0;

  const colRef = getRecordsCollection(user.uid);
  if (!colRef) return 0;

  const snapshot = await getDocs(colRef);
  let syncedCount = 0;

  for (const docSnap of snapshot.docs) {
    const data = docSnap.data() as FirestoreRecordDocument;
    if (!data?.encrypted || !data.id) continue;

    const existing = await db.records.get(data.id);
    const remoteUpdatedAt = new Date(data.updatedAt).getTime();
    const localUpdatedAt = existing ? new Date(existing.updatedAt).getTime() : 0;

    if (!existing || remoteUpdatedAt > localUpdatedAt) {
      const decrypted = await decryptJson<Record<string, unknown>>(data.encrypted, user.uid);
      const mergedRecord: BaseRecord = {
        ...decrypted,
        id: data.id,
        moduleType: data.moduleType as BaseRecord['moduleType'],
        recordType: data.recordType,
        localDate: data.localDate,
        localTime: data.localTime,
        timezone: data.timezone,
        createdAt: new Date(data.createdAt),
        updatedAt: new Date(data.updatedAt),
        isDeleted: Boolean(data.isDeleted),
        tags: Array.isArray(decrypted.tags) ? (decrypted.tags as string[]) : [],
      };
      await db.records.put(mergedRecord);
      syncedCount += 1;
    }
  }

  return syncedCount;
};
