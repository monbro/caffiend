'use client';

import { formatDistanceToNow, format } from 'date-fns';
import { useApp } from '@/context/AppContext';

export function DrinkHistory() {
  const { drinks, removeDrink, clearAllDrinks } = useApp();

  if (drinks.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Drink History</h2>
        <p className="text-gray-500 text-center py-8">
          No drinks logged yet. Select a drink above to get started!
        </p>
      </div>
    );
  }

  // Sort drinks by timestamp (most recent first)
  const sortedDrinks = [...drinks].sort((a, b) => b.timestamp - a.timestamp);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-900">Drink History</h2>
        {drinks.length > 0 && (
          <button
            onClick={clearAllDrinks}
            className="text-sm text-red-600 hover:text-red-700 font-medium"
          >
            Clear All
          </button>
        )}
      </div>
      <div className="space-y-3">
        {sortedDrinks.map((drink) => (
          <div
            key={drink.id}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="flex-1">
              <div className="font-semibold text-gray-900">{drink.name}</div>
              <div className="text-sm text-gray-600">
                {drink.caffeineMg}mg caffeine
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {formatDistanceToNow(new Date(drink.timestamp), { addSuffix: true })} •{' '}
                {format(new Date(drink.timestamp), 'h:mm a')}
              </div>
            </div>
            <button
              onClick={() => removeDrink(drink.id)}
              className="ml-4 px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded transition-colors"
              aria-label="Remove drink"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
