'use client';

import { useState, useEffect } from 'react';
import { DrinkType } from '@/types/drink';
import { format } from 'date-fns';

interface DrinkTimeModalProps {
  drink: DrinkType;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (timestamp: number) => void;
}

export function DrinkTimeModal({ drink, isOpen, onClose, onConfirm }: DrinkTimeModalProps) {
  const [customTime, setCustomTime] = useState('');

  // Set default time to current time when modal opens
  useEffect(() => {
    if (isOpen) {
      const now = new Date();
      setCustomTime(format(now, 'HH:mm'));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleLogNow = () => {
    onConfirm(Date.now());
    onClose();
  };

  const handleLogAtTime = () => {
    if (!customTime) {
      handleLogNow();
      return;
    }

    // Parse the time input (HH:mm)
    const [hours, minutes] = customTime.split(':').map(Number);

    // Create timestamp for today at specified time
    const now = new Date();
    const timestamp = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
      hours,
      minutes
    ).getTime();

    // Don't allow future times
    if (timestamp > Date.now()) {
      alert('Cannot log drinks in the future!');
      return;
    }

    onConfirm(timestamp);
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <div className="text-center mb-6">
          <div className="text-6xl mb-3">{drink.emoji}</div>
          <h3 className="text-2xl font-bold text-gray-900">{drink.name}</h3>
          <p className="text-amber-600 font-semibold">{drink.caffeineMg}mg caffeine</p>
        </div>

        <div className="space-y-4">
          {/* Log Now Button */}
          <button
            onClick={handleLogNow}
            className="w-full py-3 px-4 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-colors"
          >
            Log Now ({format(new Date(), 'h:mm a')})
          </button>

          {/* Custom Time Section */}
          <div className="border-t pt-4">
            <label htmlFor="customTime" className="block text-sm font-medium text-gray-700 mb-2">
              Or log at a different time today:
            </label>
            <div className="flex gap-2">
              <input
                id="customTime"
                type="time"
                value={customTime}
                onChange={(e) => setCustomTime(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
              <button
                onClick={handleLogAtTime}
                className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors"
              >
                Log
              </button>
            </div>
          </div>

          {/* Cancel Button */}
          <button
            onClick={onClose}
            className="w-full py-2 px-4 text-gray-600 hover:text-gray-800 font-medium"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
