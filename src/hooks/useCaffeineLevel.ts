'use client';

import { useState, useEffect, useMemo } from 'react';
import { DrinkEntry } from '@/types/drink';
import { UserSettings } from '@/types/user';
import { CaffeineLevelResult } from '@/types/caffeine';
import {
  calculateCaffeineAtTime,
  findSleepTime,
  generateGraphData,
} from '@/lib/caffeine/calculator';

/**
 * Custom hook for real-time caffeine level calculation
 * Updates every 60 seconds to reflect current caffeine levels
 */
export function useCaffeineLevel(
  drinks: DrinkEntry[],
  settings: UserSettings
): CaffeineLevelResult {
  const [currentTime, setCurrentTime] = useState(Date.now());

  // Update current time every 60 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  // Calculate caffeine level and sleep time (memoized)
  const result = useMemo(() => {
    const currentLevel = calculateCaffeineAtTime(drinks, currentTime, settings);
    const sleepTime = findSleepTime(drinks, currentTime, settings);
    const graphData = generateGraphData(drinks, settings, currentTime);

    return {
      currentLevel,
      sleepTime,
      graphData,
    };
  }, [drinks, settings, currentTime]);

  return result;
}
