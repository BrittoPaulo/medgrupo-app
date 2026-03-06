import AsyncStorage from "@react-native-async-storage/async-storage";

const KEYS = {
  SCHOOLS: "@medgrupo:schools",
  CLASSES: "@medgrupo:classes",
} as const;

type StorageKey = (typeof KEYS)[keyof typeof KEYS];

async function getItem<T>(key: StorageKey): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

async function setItem<T>(key: StorageKey, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

async function removeItem(key: StorageKey): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch {}
}

export const storage = { getItem, setItem, removeItem, KEYS };
