'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { GraphDataPoint } from '@/types/caffeine';

interface CaffeineGraphProps {
  data: GraphDataPoint[];
  sleepThreshold: number;
  currentTime: number;
}

export function CaffeineGraph({ data, sleepThreshold, currentTime }: CaffeineGraphProps) {
  // Find the data point closest to current time
  const currentTimeIndex = data.findIndex((point) => point.time >= currentTime);

  return (
    <div className="w-full bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Caffeine Levels Over Time
      </h2>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart
          data={data}
          margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="formattedTime"
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
            interval="preserveStartEnd"
            minTickGap={50}
          />
          <YAxis
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
            label={{
              value: 'Caffeine (mg)',
              angle: -90,
              position: 'insideLeft',
              style: { fontSize: '14px', fill: '#6b7280' },
            }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#ffffff',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              padding: '8px 12px',
            }}
            labelStyle={{ fontWeight: 'bold', color: '#111827' }}
            formatter={(value: number) => [`${value.toFixed(1)}mg`, 'Caffeine']}
          />
          <ReferenceLine
            y={sleepThreshold}
            stroke="#ef4444"
            strokeDasharray="5 5"
            strokeWidth={2}
            label={{
              value: `Sleep Threshold (${sleepThreshold}mg)`,
              position: 'right',
              fill: '#ef4444',
              fontSize: 12,
            }}
          />
          {currentTimeIndex >= 0 && (
            <ReferenceLine
              x={data[currentTimeIndex].formattedTime}
              stroke="#3b82f6"
              strokeDasharray="3 3"
              label={{
                value: 'Now',
                position: 'top',
                fill: '#3b82f6',
                fontSize: 12,
              }}
            />
          )}
          <Line
            type="monotone"
            dataKey="caffeine"
            stroke="#f59e0b"
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 6, fill: '#f59e0b' }}
          />
        </LineChart>
      </ResponsiveContainer>
      <div className="mt-4 flex items-center justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-amber-500"></div>
          <span className="text-gray-600">Caffeine Level</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-red-500 border-dashed"></div>
          <span className="text-gray-600">Sleep Threshold</span>
        </div>
      </div>
    </div>
  );
}
