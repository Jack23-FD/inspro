import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import {
  CategoryOption,
  InspirationFormValues,
  InspirationItem,
} from "@/types/inspiration";
import { getFirestoreDb } from "./firebase";

const INSPIRATIONS_COLLECTION = "inspirations";
const CATEGORIES_COLLECTION = "categories";

export function subscribeInspirations(
  onData: (items: InspirationItem[]) => void,
  onError: (error: Error) => void
): () => void {
  const db = getFirestoreDb();
  if (!db) return () => {};

  const q = query(
    collection(db, INSPIRATIONS_COLLECTION),
    orderBy("createdAt", "desc")
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const items: InspirationItem[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          purpose: String(data.purpose ?? ""),
          gitRepoUrl: String(data.gitRepoUrl ?? ""),
          websiteUrl: String(data.websiteUrl ?? ""),
          category: String(data.category ?? ""),
          description: String(data.description ?? ""),
          createdAt: String(data.createdAt ?? new Date().toISOString()),
        };
      });
      onData(items);
    },
    (err) => onError(err)
  );
}

export function subscribeCategories(
  onData: (categories: CategoryOption[]) => void,
  onError: (error: Error) => void
): () => void {
  const db = getFirestoreDb();
  if (!db) return () => {};

  const q = query(
    collection(db, CATEGORIES_COLLECTION),
    orderBy("order", "asc")
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const cats: CategoryOption[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          label: String(data.label ?? docSnap.id),
        };
      });
      onData(cats);
    },
    (err) => onError(err)
  );
}

export async function createFirestoreInspiration(
  values: InspirationFormValues
): Promise<void> {
  const db = getFirestoreDb();
  if (!db) return;
  await addDoc(collection(db, INSPIRATIONS_COLLECTION), {
    ...values,
    createdAt: new Date().toISOString(),
  });
}

export async function updateFirestoreInspiration(
  id: string,
  values: InspirationFormValues
): Promise<void> {
  const db = getFirestoreDb();
  if (!db) return;
  await updateDoc(doc(db, INSPIRATIONS_COLLECTION, id), { ...values });
}

export async function deleteFirestoreInspiration(id: string): Promise<void> {
  const db = getFirestoreDb();
  if (!db) return;
  await deleteDoc(doc(db, INSPIRATIONS_COLLECTION, id));
}

export async function createFirestoreCategory(
  id: string,
  label: string,
  order: number
): Promise<void> {
  const db = getFirestoreDb();
  if (!db) return;
  await setDoc(doc(db, CATEGORIES_COLLECTION, id), {
    label,
    order,
    createdAt: new Date().toISOString(),
  });
}

export async function renameFirestoreCategory(
  id: string,
  label: string
): Promise<void> {
  const db = getFirestoreDb();
  if (!db) return;
  await updateDoc(doc(db, CATEGORIES_COLLECTION, id), { label });
}

export async function deleteFirestoreCategory(id: string): Promise<void> {
  const db = getFirestoreDb();
  if (!db) return;
  await deleteDoc(doc(db, CATEGORIES_COLLECTION, id));
}
