'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { DrinkEntry } from '@/types/drink';
import { UserSettings, DEFAULT_USER_SETTINGS } from '@/types/user';
import { getDrinkById } from '@/data/drinks';
import {
  getFromLocalStorage,
  setToLocalStorage,
  STORAGE_KEYS,
} from '@/lib/storage/localStorage';

interface AppContextType {
  drinks: DrinkEntry[];
  settings: UserSettings;
  addDrink: (drinkTypeId: number, timestamp?: number) => void;
  removeDrink: (id: string) => void;
  updateSettings: (newSettings: Partial<UserSettings>) => void;
  clearAllDrinks: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [drinks, setDrinks] = useState<DrinkEntry[]>([]);
  const [settings, setSettings] = useState<UserSettings>(DEFAULT_USER_SETTINGS);
  const [isHydrated, setIsHydrated] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedDrinks = getFromLocalStorage<DrinkEntry[]>(STORAGE_KEYS.DRINKS, []);
    const savedSettings = getFromLocalStorage<UserSettings>(
      STORAGE_KEYS.SETTINGS,
      DEFAULT_USER_SETTINGS
    );

    setDrinks(savedDrinks);
    setSettings(savedSettings);
    setIsHydrated(true);
  }, []);

  // Save drinks to localStorage whenever they change
  useEffect(() => {
    if (isHydrated) {
      setToLocalStorage(STORAGE_KEYS.DRINKS, drinks);
    }
  }, [drinks, isHydrated]);

  // Save settings to localStorage whenever they change
  useEffect(() => {
    if (isHydrated) {
      setToLocalStorage(STORAGE_KEYS.SETTINGS, settings);
    }
  }, [settings, isHydrated]);

  const addDrink = (drinkTypeId: number, timestamp?: number) => {
    const drinkType = getDrinkById(drinkTypeId);
    if (!drinkType) {
      console.error(`Drink with ID ${drinkTypeId} not found`);
      return;
    }

    const newDrink: DrinkEntry = {
      id: crypto.randomUUID(),
      drinkTypeId: drinkType.id,
      name: drinkType.name,
      caffeineMg: drinkType.caffeineMg,
      timestamp: timestamp ?? Date.now(), // Use provided timestamp or current time
    };

    setDrinks((prev) => [...prev, newDrink]);
  };

  const removeDrink = (id: string) => {
    setDrinks((prev) => prev.filter((drink) => drink.id !== id));
  };

  const updateSettings = (newSettings: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const clearAllDrinks = () => {
    setDrinks([]);
  };

  const value: AppContextType = {
    drinks,
    settings,
    addDrink,
    removeDrink,
    updateSettings,
    clearAllDrinks,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
