'use client';

import { useState } from 'react';
import { DRINKS } from '@/data/drinks';
import { DrinkCard } from './DrinkCard';
import { DrinkTimeModal } from './DrinkTimeModal';
import { useApp } from '@/context/AppContext';
import { DrinkType } from '@/types/drink';

export function DrinkSelector() {
  const { addDrink } = useApp();
  const [selectedDrink, setSelectedDrink] = useState<DrinkType | null>(null);

  const handleDrinkSelect = (drinkId: number) => {
    const drink = DRINKS.find((d) => d.id === drinkId);
    if (drink) {
      setSelectedDrink(drink);
    }
  };

  const handleConfirm = (timestamp: number) => {
    if (selectedDrink) {
      addDrink(selectedDrink.id, timestamp);
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Log a Drink</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {DRINKS.map((drink) => (
          <DrinkCard key={drink.id} drink={drink} onSelect={handleDrinkSelect} />
        ))}
      </div>

      <DrinkTimeModal
        drink={selectedDrink || DRINKS[0]}
        isOpen={!!selectedDrink}
        onClose={() => setSelectedDrink(null)}
        onConfirm={handleConfirm}
      />
    </div>
  );
}
