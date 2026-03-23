// Metabolizer speed affects caffeine half-life
export type MetabolizerSpeed = 'slow' | 'normal' | 'fast';

// User personalization settings
export interface UserSettings {
  bodyWeightKg: number;          // Body weight in kilograms (default: 70)
  metabolizerSpeed: MetabolizerSpeed;  // Caffeine metabolism speed (default: 'normal')
  sleepThresholdMg: number;      // Caffeine threshold for safe sleep (default: 50)
}

// Default user settings
export const DEFAULT_USER_SETTINGS: UserSettings = {
  bodyWeightKg: 70,
  metabolizerSpeed: 'normal',
  sleepThresholdMg: 50,
};
