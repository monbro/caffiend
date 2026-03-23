'use client';

import { DrinkType } from '@/types/drink';

interface DrinkCardProps {
  drink: DrinkType;
  onSelect: (drinkId: number) => void;
}

export function DrinkCard({ drink, onSelect }: DrinkCardProps) {
  return (
    <button
      onClick={() => onSelect(drink.id)}
      className="flex flex-col items-center justify-center p-4 bg-white border-2 border-gray-200 rounded-lg hover:border-amber-500 hover:shadow-lg transition-all duration-200 transform hover:scale-105 active:scale-95"
    >
      <div className="text-4xl mb-2">{drink.emoji}</div>
      <div className="text-sm font-medium text-gray-900 text-center mb-1">
        {drink.name}
      </div>
      <div className="text-xs text-amber-600 font-semibold">
        {drink.caffeineMg}mg
      </div>
    </button>
  );
}
