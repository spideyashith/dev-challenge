'use client';

import { Entry } from '../lib/types';

interface StreakCounterProps {
  entries: Entry[];
}

export default function StreakCounter({ entries }: StreakCounterProps) {
  const calculateStreak = (): number => {
    if (entries.length === 0) return 0;

    const sortedDates = [...new Set(entries.map((e) => e.date))].sort(
      (a, b) => new Date(b).getTime() - new Date(a).getTime()
    );

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayStr = today.toISOString().split('T')[0];

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    // Streak must include today or yesterday
    if (sortedDates[0] !== todayStr && sortedDates[0] !== yesterdayStr) {
      return 0;
    }

    let streak = 1;
    for (let i = 1; i < sortedDates.length; i++) {
      const curr = new Date(sortedDates[i - 1] + 'T00:00:00');
      const prev = new Date(sortedDates[i] + 'T00:00:00');
      const diffDays = Math.round(
        (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24)
      );

      if (diffDays === 1) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  };

  const calculateAverage = (): number => {
    if (entries.length === 0) return 0;
    const sum = entries.reduce((acc, e) => acc + e.score, 0);
    return Math.round(sum / entries.length);
  };

  const streak = calculateStreak();
  const average = calculateAverage();
  const totalEntries = entries.length;

  const getStreakEmoji = (s: number): string => {
    if (s >= 7) return '🌋';
    if (s >= 5) return '🔥';
    if (s >= 3) return '⚡';
    if (s >= 1) return '✨';
    return '💤';
  };

  const getAverageLabel = (avg: number): string => {
    if (avg >= 80) return 'Dangerously Obsessed';
    if (avg >= 60) return 'Consistently Locked In';
    if (avg >= 40) return 'Steady Builder';
    if (avg >= 20) return 'Casual Coder';
    return 'Touch Grass';
  };

  return (
    <div className="streak-container">
      <div className="streak-card">
        <div className="streak-emoji">{getStreakEmoji(streak)}</div>
        <div className="streak-value">{streak}</div>
        <div className="streak-label">Day Streak</div>
      </div>

      <div className="streak-card">
        <div className="streak-emoji">📊</div>
        <div className="streak-value">{average}</div>
        <div className="streak-label">{getAverageLabel(average)}</div>
      </div>

      <div className="streak-card">
        <div className="streak-emoji">📝</div>
        <div className="streak-value">{totalEntries}</div>
        <div className="streak-label">Total Entries</div>
      </div>
    </div>
  );
}
