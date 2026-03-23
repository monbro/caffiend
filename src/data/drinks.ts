import { DrinkType } from '@/types/drink';

// Database of 20 most common coffee drinks with caffeine amounts
export const DRINKS: DrinkType[] = [
  { id: 1, name: 'Espresso', caffeineMg: 63, emoji: '☕' },
  { id: 2, name: 'Double Espresso (Doppio)', caffeineMg: 126, emoji: '☕☕' },
  { id: 3, name: 'Drip Coffee (Filter)', caffeineMg: 95, emoji: '☕' },
  { id: 4, name: 'Americano', caffeineMg: 77, emoji: '💧' },
  { id: 5, name: 'Cappuccino', caffeineMg: 63, emoji: '🥛' },
  { id: 6, name: 'Latte', caffeineMg: 63, emoji: '🥛' },
  { id: 7, name: 'Flat White', caffeineMg: 65, emoji: '🤍' },
  { id: 8, name: 'Macchiato', caffeineMg: 63, emoji: '☕' },
  { id: 9, name: 'Cortado', caffeineMg: 63, emoji: '☕' },
  { id: 10, name: 'Mocha', caffeineMg: 95, emoji: '🍫' },
  { id: 11, name: 'Cold Brew', caffeineMg: 200, emoji: '🧊' },
  { id: 12, name: 'Iced Coffee', caffeineMg: 165, emoji: '🧊' },
  { id: 13, name: 'Nitro Cold Brew', caffeineMg: 215, emoji: '⚡' },
  { id: 14, name: 'Frappuccino', caffeineMg: 95, emoji: '🥤' },
  { id: 15, name: 'Ristretto', caffeineMg: 45, emoji: '☕' },
  { id: 16, name: 'Lungo', caffeineMg: 85, emoji: '☕' },
  { id: 17, name: 'Cafe au Lait', caffeineMg: 95, emoji: '🥛' },
  { id: 18, name: 'Red Eye', caffeineMg: 158, emoji: '👁️' },
  { id: 19, name: 'Turkish Coffee', caffeineMg: 65, emoji: '🇹🇷' },
  { id: 20, name: 'Pour Over', caffeineMg: 145, emoji: '⏳' },
];

// Helper function to get drink by ID
export function getDrinkById(id: number): DrinkType | undefined {
  return DRINKS.find((drink) => drink.id === id);
}
