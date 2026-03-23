'use client';

import { useApp } from '@/context/AppContext';
import { useCaffeineLevel } from '@/hooks/useCaffeineLevel';
import { CaffeineGraph } from '@/components/CaffeineGraph';
import { CurrentStats } from '@/components/CurrentStats';
import { DrinkSelector } from '@/components/DrinkSelector';
import { DrinkHistory } from '@/components/DrinkHistory';
import { SettingsPanel } from '@/components/SettingsPanel';

export default function Home() {
  const { drinks, settings } = useApp();
  const { currentLevel, sleepTime, graphData } = useCaffeineLevel(drinks, settings);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="mb-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-2">
            ☕ Caffiend
          </h1>
          <p className="text-gray-600 text-lg">
            Track your caffeine levels in real-time
          </p>
        </header>

        {/* Settings */}
        <SettingsPanel />

        {/* Current Stats */}
        <CurrentStats
          currentLevel={currentLevel}
          sleepTime={sleepTime}
          sleepThreshold={settings.sleepThresholdMg}
        />

        {/* Graph */}
        <div className="mb-6">
          <CaffeineGraph
            data={graphData}
            sleepThreshold={settings.sleepThresholdMg}
            currentTime={Date.now()}
          />
        </div>

        {/* Drink Selector */}
        <div className="mb-6">
          <DrinkSelector />
        </div>

        {/* Drink History */}
        <DrinkHistory />
      </div>
    </div>
  );
}
