'use client';

import { useState, useEffect } from 'react';
import LogEntry from './LogEntry';
import ResultCard from './ResultCard';
import History from './History';
import { Entry, AnalysisResult } from '../lib/types';
import { getEntries, saveEntry, deleteEntry } from '../lib/storage';
import { DEMO_ENTRIES } from '../lib/demoData';

export default function ObsessionTracker() {
  const [activeTab, setActiveTab] = useState<'log' | 'history'>('log');
  const [entries, setEntries] = useState<Entry[]>([]);
  const [lastResult, setLastResult] = useState<Entry | null>(null);

  // Load entries and seed if empty
  useEffect(() => {
    const loaded = getEntries();
    if (loaded.length === 0) {
      // Seed demo data on first run
      DEMO_ENTRIES.forEach((entry) => saveEntry(entry));
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEntries(DEMO_ENTRIES);
    } else {
      setEntries(loaded);
    }
  }, []);

  const handleAnalyzed = (text: string, result: AnalysisResult) => {
    const newEntry: Entry = {
      id: Math.random().toString(36).substring(2, 9) + Date.now().toString(36),
      date: new Date().toISOString().split('T')[0],
      text,
      ...result,
    };

    saveEntry(newEntry);
    setEntries((prev) => [newEntry, ...prev]);
    setLastResult(newEntry);
  };

  const handleDeleteEntry = (id: string) => {
    deleteEntry(id);
    setEntries((prev) => prev.filter((e) => e.id !== id));
    if (lastResult?.id === id) {
      setLastResult(null);
    }
  };

  return (
    <div className="w-full">
      {/* Navigation */}
      <div className="nav-tabs">
        <button
          onClick={() => setActiveTab('log')}
          className={`nav-tab-btn ${
            activeTab === 'log' ? 'nav-tab-btn-active' : 'nav-tab-btn-inactive'
          }`}
        >
          ⚡ Log Activity
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`nav-tab-btn ${
            activeTab === 'history' ? 'nav-tab-btn-active' : 'nav-tab-btn-inactive'
          }`}
        >
          📈 history & stats
        </button>
      </div>

      {/* Main Tab Views */}
      <main className="min-h-[400px]">
        {activeTab === 'log' ? (
          <div className="space-y-8">
            <LogEntry onAnalyzed={handleAnalyzed} />
            {lastResult && (
              <div className="space-y-4">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-neutral-500 text-center">
                  Latest analysis
                </h3>
                <ResultCard entry={lastResult} isNew={true} />
              </div>
            )}
          </div>
        ) : (
          <History entries={entries} onDeleteEntry={handleDeleteEntry} />
        )}
      </main>
    </div>
  );
}
