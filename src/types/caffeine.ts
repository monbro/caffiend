// Graph data point for chart visualization
export interface GraphDataPoint {
  time: number;                  // Unix timestamp (ms)
  caffeine: number;              // Calculated caffeine level (mg)
  formattedTime: string;         // Formatted time for display (HH:mm)
}

// Real-time caffeine calculation result
export interface CaffeineLevelResult {
  currentLevel: number;          // Current caffeine in system (mg)
  sleepTime: number | null;      // Timestamp when safe to sleep, null if already safe
  graphData: GraphDataPoint[];   // Data points for chart
}
