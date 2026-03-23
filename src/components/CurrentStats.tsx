'use client';

import { format } from 'date-fns';

interface CurrentStatsProps {
  currentLevel: number;
  sleepTime: number | null;
  sleepThreshold: number;
}

export function CurrentStats({ currentLevel, sleepTime, sleepThreshold }: CurrentStatsProps) {
  // Determine color based on caffeine level
  const getStatusColor = () => {
    if (currentLevel >= sleepThreshold * 2) return 'text-red-600';
    if (currentLevel >= sleepThreshold) return 'text-amber-600';
    return 'text-green-600';
  };

  const getStatusBgColor = () => {
    if (currentLevel >= sleepThreshold * 2) return 'bg-red-50 border-red-200';
    if (currentLevel >= sleepThreshold) return 'bg-amber-50 border-amber-200';
    return 'bg-green-50 border-green-200';
  };

  const getStatusText = () => {
    if (currentLevel >= sleepThreshold * 2) return 'High';
    if (currentLevel >= sleepThreshold) return 'Moderate';
    return 'Low';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      {/* Current Caffeine Level */}
      <div className={`p-6 rounded-lg border-2 ${getStatusBgColor()}`}>
        <div className="text-sm font-medium text-gray-600 mb-2">
          Current Caffeine Level
        </div>
        <div className={`text-4xl font-bold ${getStatusColor()}`}>
          {currentLevel.toFixed(1)}
          <span className="text-2xl ml-1">mg</span>
        </div>
        <div className="mt-2 text-sm font-medium text-gray-600">
          Status: <span className={getStatusColor()}>{getStatusText()}</span>
        </div>
      </div>

      {/* Sleep Time */}
      <div className="p-6 bg-blue-50 border-2 border-blue-200 rounded-lg">
        <div className="text-sm font-medium text-gray-600 mb-2">
          Safe to Sleep At
        </div>
        {sleepTime ? (
          <>
            <div className="text-4xl font-bold text-blue-600">
              {format(new Date(sleepTime), 'h:mm a')}
            </div>
            <div className="mt-2 text-sm text-gray-600">
              {format(new Date(sleepTime), 'MMM d, yyyy')}
            </div>
          </>
        ) : (
          <div className="text-2xl font-bold text-green-600">
            Safe Now!
          </div>
        )}
      </div>
    </div>
  );
}
