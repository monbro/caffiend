// Predefined drink type from database
export interface DrinkType {
  id: number;
  name: string;
  caffeineMg: number;
  emoji: string;
}

// Drink entry logged by user (stored in state/localStorage)
export interface DrinkEntry {
  id: string;                    // UUID
  drinkTypeId: number;           // Reference to DRINKS array
  name: string;                  // Drink name (cached for display)
  caffeineMg: number;            // Caffeine amount (cached)
  timestamp: number;             // Unix timestamp (ms) when drink was consumed
}
