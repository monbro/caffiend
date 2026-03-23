'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { MetabolizerSpeed } from '@/types/user';

export function SettingsPanel() {
  const { settings, updateSettings } = useApp();
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between"
      >
        <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
        <span className="text-gray-600">
          {isExpanded ? '▲' : '▼'}
        </span>
      </button>

      {isExpanded && (
        <div className="mt-6 space-y-6">
          {/* Body Weight */}
          <div>
            <label htmlFor="bodyWeight" className="block text-sm font-medium text-gray-700 mb-2">
              Body Weight (kg)
            </label>
            <input
              id="bodyWeight"
              type="number"
              min="30"
              max="200"
              value={settings.bodyWeightKg}
              onChange={(e) =>
                updateSettings({ bodyWeightKg: Number(e.target.value) })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
            />
            <p className="mt-1 text-xs text-gray-500">
              Used for future metabolism calculations
            </p>
          </div>

          {/* Metabolizer Speed */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Caffeine Metabolizer Speed
            </label>
            <div className="space-y-2">
              {(['slow', 'normal', 'fast'] as MetabolizerSpeed[]).map((speed) => (
                <label
                  key={speed}
                  className="flex items-center p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50"
                >
                  <input
                    type="radio"
                    name="metabolizerSpeed"
                    value={speed}
                    checked={settings.metabolizerSpeed === speed}
                    onChange={(e) =>
                      updateSettings({ metabolizerSpeed: e.target.value as MetabolizerSpeed })
                    }
                    className="w-4 h-4 text-amber-600 focus:ring-amber-500"
                  />
                  <span className="ml-3 text-gray-900 capitalize font-medium">
                    {speed}
                  </span>
                  <span className="ml-auto text-sm text-gray-500">
                    {speed === 'slow' && '6 hour half-life'}
                    {speed === 'normal' && '5 hour half-life'}
                    {speed === 'fast' && '4 hour half-life'}
                  </span>
                </label>
              ))}
            </div>
            <p className="mt-2 text-xs text-gray-500">
              Half-life is the time it takes for your body to eliminate half the caffeine
            </p>
          </div>

          {/* Sleep Threshold */}
          <div>
            <label htmlFor="sleepThreshold" className="block text-sm font-medium text-gray-700 mb-2">
              Sleep Threshold (mg)
            </label>
            <div className="flex items-center gap-4">
              <input
                id="sleepThreshold"
                type="range"
                min="0"
                max="100"
                step="5"
                value={settings.sleepThresholdMg}
                onChange={(e) =>
                  updateSettings({ sleepThresholdMg: Number(e.target.value) })
                }
                className="flex-1"
              />
              <span className="text-lg font-semibold text-gray-900 min-w-[60px]">
                {settings.sleepThresholdMg}mg
              </span>
            </div>
            <p className="mt-1 text-xs text-gray-500">
              Caffeine level below which you can safely sleep
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
