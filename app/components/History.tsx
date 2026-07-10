'use client';

import { Entry } from '../lib/types';
import StreakCounter from './StreakCounter';
import PassionChart from './PassionChart';

interface HistoryProps {
  entries: Entry[];
  onDeleteEntry: (id: string) => void;
}

function getScoreColor(score: number): string {
  if (score >= 80) return 'var(--neon-green)';
  if (score >= 60) return 'var(--electric-blue)';
  if (score >= 40) return 'var(--neon-yellow)';
  return 'var(--hot-pink)';
}

export default function History({ entries, onDeleteEntry }: HistoryProps) {
  if (entries.length === 0) {
    return (
      <div className="history-empty">
        <div className="empty-icon">📭</div>
        <h3>No entries yet</h3>
        <p>Switch to the Log tab and record your first grind session!</p>
      </div>
    );
  }

  // Sort entries by date descending (most recent first)
  const sortedEntries = [...entries].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="history-container">
      <StreakCounter entries={entries} />
      <PassionChart entries={entries} />

      <div className="history-list">
        <h3 className="history-list-title">All Entries</h3>
        {sortedEntries.map((entry) => {
          const color = getScoreColor(entry.score);
          return (
            <div key={entry.id} className="history-entry" style={{ '--entry-color': color } as React.CSSProperties}>
              <div className="history-entry-header">
                <div className="history-entry-meta">
                  <span className="history-entry-date">
                    {new Date(entry.date + 'T00:00:00').toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                  <span className="history-entry-category" style={{ color, borderColor: color }}>
                    {entry.category}
                  </span>
                </div>
                <div className="history-entry-score" style={{ color }}>
                  {entry.score}
                </div>
              </div>
              <p className="history-entry-verdict">&ldquo;{entry.verdict}&rdquo;</p>
              <p className="history-entry-text">{entry.text}</p>
              <button
                className="history-entry-delete"
                onClick={() => onDeleteEntry(entry.id)}
                title="Delete entry"
              >
                ×
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
