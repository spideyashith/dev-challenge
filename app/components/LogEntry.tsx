'use client';

import { useState, useEffect } from 'react';
import { AnalysisResult } from '../lib/types';

interface LogEntryProps {
  onAnalyzed: (text: string, result: AnalysisResult) => void;
}

export default function LogEntry({ onAnalyzed }: LogEntryProps) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    setCharCount(text.length);
  }, [text]);

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setError('Write something first — even "stared at code for 2 hours" counts.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Something went wrong. Try again.');
        return;
      }

      onAnalyzed(text.trim(), data);
      setText('');
    } catch {
      setError('Network error — check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleAnalyze();
    }
  };

  return (
    <div className="log-entry-container">
      <div className="log-entry-header">
        <h2 className="log-entry-title">
          <span className="title-icon">⚡</span>
          What did you grind on today?
        </h2>
        <p className="log-entry-subtitle">
          Paste your commits, describe your session, or just vent about that bug.
        </p>
      </div>

      <div className="textarea-wrapper">
        <textarea
          id="log-entry-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="e.g. Spent 3 hours debugging Groq json_schema errors, finally got structured output working. Then refactored the entire prompt pipeline because I realized I was doing it wrong..."
          rows={6}
          maxLength={5000}
          disabled={loading}
          className="log-textarea"
        />
        <div className="textarea-footer">
          <span className={`char-count ${charCount > 4500 ? 'char-count-warn' : ''}`}>
            {charCount}/5000
          </span>
          <span className="shortcut-hint">Ctrl+Enter to analyze</span>
        </div>
      </div>

      {error && (
        <div className="error-message">
          <span className="error-icon">⚠️</span>
          {error}
        </div>
      )}

      <button
        id="analyze-button"
        onClick={handleAnalyze}
        disabled={loading || !text.trim()}
        className={`analyze-button ${loading ? 'analyze-loading' : ''}`}
      >
        {loading ? (
          <span className="loading-content">
            <span className="loading-spinner" />
            Analyzing your obsession...
          </span>
        ) : (
          <span className="button-content">
            <span className="button-icon">🔥</span>
            Analyze My Obsession
          </span>
        )}
      </button>
    </div>
  );
}
