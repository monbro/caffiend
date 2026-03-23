// localStorage keys
export const STORAGE_KEYS = {
  DRINKS: 'caffiend_drinks',
  SETTINGS: 'caffiend_settings',
} as const;

// Check if localStorage is available
export function isLocalStorageAvailable(): boolean {
  try {
    const test = '__localStorage_test__';
    window.localStorage.setItem(test, test);
    window.localStorage.removeItem(test);
    return true;
  } catch (e) {
    return false;
  }
}

// Generic get function with type safety
export function getFromLocalStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined' || !isLocalStorageAvailable()) {
    return defaultValue;
  }

  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading from localStorage (${key}):`, error);
    return defaultValue;
  }
}

// Generic set function
export function setToLocalStorage<T>(key: string, value: T): boolean {
  if (typeof window === 'undefined' || !isLocalStorageAvailable()) {
    return false;
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Error writing to localStorage (${key}):`, error);
    return false;
  }
}

// Remove item from localStorage
export function removeFromLocalStorage(key: string): boolean {
  if (typeof window === 'undefined' || !isLocalStorageAvailable()) {
    return false;
  }

  try {
    window.localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error removing from localStorage (${key}):`, error);
    return false;
  }
}

// Clear all app data from localStorage
export function clearAppData(): boolean {
  try {
    removeFromLocalStorage(STORAGE_KEYS.DRINKS);
    removeFromLocalStorage(STORAGE_KEYS.SETTINGS);
    return true;
  } catch (error) {
    console.error('Error clearing app data:', error);
    return false;
  }
}
