import { DrinkEntry } from '@/types/drink';
import { UserSettings } from '@/types/user';
import { GraphDataPoint } from '@/types/caffeine';
import { format } from 'date-fns';
import {
  ABSORPTION_MINUTES,
  HALF_LIFE_MINUTES,
  GRAPH_INTERVAL_MINUTES,
  GRAPH_LOOKBACK_HOURS,
  GRAPH_LOOKAHEAD_HOURS,
} from './constants';

/**
 * Get caffeine half-life in minutes based on metabolizer speed
 */
export function getHalfLife(speed: UserSettings['metabolizerSpeed']): number {
  return HALF_LIFE_MINUTES[speed];
}

/**
 * Calculate caffeine level from a single drink at a specific time
 *
 * Phase 1: Absorption (0-45 minutes) - Linear increase
 * Phase 2: Elimination (45+ minutes) - Exponential decay
 */
function calculateSingleDrinkCaffeine(
  drink: DrinkEntry,
  currentTime: number,
  halfLife: number
): number {
  const minutesSinceDrink = (currentTime - drink.timestamp) / (1000 * 60);

  // If drink is in the future, no caffeine yet
  if (minutesSinceDrink < 0) {
    return 0;
  }

  let caffeine = drink.caffeineMg;

  // Phase 1: Absorption (0-45 minutes)
  if (minutesSinceDrink < ABSORPTION_MINUTES) {
    const absorptionFactor = minutesSinceDrink / ABSORPTION_MINUTES;
    caffeine *= absorptionFactor;
  }
  // Phase 2: Elimination (45+ minutes)
  else {
    const minutesSincePeak = minutesSinceDrink - ABSORPTION_MINUTES;
    const halfLivesElapsed = minutesSincePeak / halfLife;
    const eliminationFactor = Math.pow(0.5, halfLivesElapsed);
    caffeine *= eliminationFactor;
  }

  return caffeine;
}

/**
 * Calculate total caffeine level at a specific time from all drinks
 */
export function calculateCaffeineAtTime(
  drinks: DrinkEntry[],
  currentTime: number,
  settings: UserSettings
): number {
  const halfLife = getHalfLife(settings.metabolizerSpeed);

  let totalCaffeine = 0;
  for (const drink of drinks) {
    totalCaffeine += calculateSingleDrinkCaffeine(drink, currentTime, halfLife);
  }

  return totalCaffeine;
}

/**
 * Find the timestamp when caffeine drops below sleep threshold
 * Returns null if already below threshold
 */
export function findSleepTime(
  drinks: DrinkEntry[],
  currentTime: number,
  settings: UserSettings
): number | null {
  const currentLevel = calculateCaffeineAtTime(drinks, currentTime, settings);

  // Already safe to sleep
  if (currentLevel <= settings.sleepThresholdMg) {
    return null;
  }

  // Binary search for crossing point
  let low = currentTime;
  let high = currentTime + (24 * 60 * 60 * 1000); // 24 hours ahead

  // Keep searching until we have 1-minute precision
  while (high - low > 60000) {
    const mid = Math.floor((low + high) / 2);
    const level = calculateCaffeineAtTime(drinks, mid, settings);

    if (level > settings.sleepThresholdMg) {
      low = mid;
    } else {
      high = mid;
    }
  }

  return high;
}

/**
 * Generate graph data points for chart visualization
 */
export function generateGraphData(
  drinks: DrinkEntry[],
  settings: UserSettings,
  currentTime: number = Date.now()
): GraphDataPoint[] {
  const points: GraphDataPoint[] = [];
  const intervalMs = GRAPH_INTERVAL_MINUTES * 60 * 1000;

  // Look back 2 hours, forward 12 hours
  const startTime = currentTime - (GRAPH_LOOKBACK_HOURS * 60 * 60 * 1000);
  const endTime = currentTime + (GRAPH_LOOKAHEAD_HOURS * 60 * 60 * 1000);

  for (let time = startTime; time <= endTime; time += intervalMs) {
    const caffeine = calculateCaffeineAtTime(drinks, time, settings);
    points.push({
      time,
      caffeine,
      formattedTime: format(new Date(time), 'HH:mm'),
    });
  }

  return points;
}
