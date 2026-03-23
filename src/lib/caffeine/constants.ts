import { MetabolizerSpeed } from '@/types/user';

// Caffeine absorption time (minutes)
export const ABSORPTION_MINUTES = 45;

// Caffeine half-life by metabolizer speed (minutes)
export const HALF_LIFE_MINUTES: Record<MetabolizerSpeed, number> = {
  slow: 6 * 60,    // 6 hours
  normal: 5 * 60,  // 5 hours
  fast: 4 * 60,    // 4 hours
};

// Graph generation constants
export const GRAPH_INTERVAL_MINUTES = 5;     // Data point every 5 minutes
export const GRAPH_LOOKBACK_HOURS = 2;       // Show 2 hours in the past
export const GRAPH_LOOKAHEAD_HOURS = 12;     // Show 12 hours in the future
