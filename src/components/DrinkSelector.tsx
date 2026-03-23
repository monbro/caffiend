'use client';

import { DRINKS } from '@/data/drinks';
import { DrinkCard } from './DrinkCard';
import { useApp } from '@/context/AppContext';

export function DrinkSelector() {
  const { addDrink } = useApp();

  const handleDrinkSelect = (drinkId: number) => {
    addDrink(drinkId);
  };

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Log a Drink</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {DRINKS.map((drink) => (
          <DrinkCard key={drink.id} drink={drink} onSelect={handleDrinkSelect} />
        ))}
      </div>
    </div>
  );
}
