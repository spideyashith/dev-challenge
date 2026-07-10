'use client';

import { useEffect, useState, useRef } from 'react';
import { Entry } from '../lib/types';

interface ResultCardProps {
  entry: Entry;
  isNew?: boolean;
}

export default function ResultCard({ entry, isNew = false }: ResultCardProps) {
  const [displayScore, setDisplayScore] = useState(isNew ? 0 : entry.score);
  const [showVerdict, setShowVerdict] = useState(!isNew);
  const [isVisible, setIsVisible] = useState(!isNew);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isNew) return;

    // Entrance animation
    requestAnimationFrame(() => setIsVisible(true));

    // Score counter animation
    const duration = 1500;
    const startTime = Date.now();
    const targetScore = entry.score;

    const animateScore = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayScore(Math.round(eased * targetScore));

      if (progress < 1) {
        requestAnimationFrame(animateScore);
      } else {
        setShowVerdict(true);
      }
    };

    const timer = setTimeout(() => {
      requestAnimationFrame(animateScore);
    }, 300);

    return () => clearTimeout(timer);
  }, [isNew, entry.score]);

  const getScoreColor = (score: number): string => {
    if (score >= 80) return 'var(--neon-green)';
    if (score >= 60) return 'var(--electric-blue)';
    if (score >= 40) return 'var(--neon-yellow)';
    return 'var(--hot-pink)';
  };

  const getScoreLabel = (score: number): string => {
    if (score >= 90) return 'TRANSCENDENT';
    if (score >= 80) return 'OBSESSED';
    if (score >= 60) return 'LOCKED IN';
    if (score >= 40) return 'CRUISING';
    if (score >= 20) return 'COASTING';
    return 'IDLE';
  };

  const scoreColor = getScoreColor(entry.score);
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (displayScore / 100) * circumference;

  return (
    <div
      ref={cardRef}
      className={`result-card ${isVisible ? 'result-card-visible' : 'result-card-hidden'}`}
      style={{ '--score-color': scoreColor } as React.CSSProperties}
    >
      <div className="result-card-inner">
        {/* Score Gauge */}
        <div className="score-gauge-container">
          <svg className="score-gauge" viewBox="0 0 120 120">
            {/* Background circle */}
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="6"
            />
            {/* Score arc */}
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke={scoreColor}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              transform="rotate(-90 60 60)"
              style={{
                filter: `drop-shadow(0 0 8px ${scoreColor})`,
                transition: isNew ? 'none' : 'stroke-dashoffset 0.5s ease',
              }}
            />
            {/* Glow circle */}
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke={scoreColor}
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              transform="rotate(-90 60 60)"
              opacity="0.3"
              style={{
                filter: `blur(4px)`,
              }}
            />
          </svg>
          <div className="score-value">
            <span className="score-number" style={{ color: scoreColor }}>
              {displayScore}
            </span>
            <span className="score-label" style={{ color: scoreColor }}>
              {getScoreLabel(displayScore)}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="result-content">
          {/* Category Badge */}
          <div className="category-badge" style={{ borderColor: scoreColor, color: scoreColor }}>
            {entry.category}
          </div>

          {/* Verdict */}
          <p className={`verdict-text ${showVerdict ? 'verdict-visible' : 'verdict-hidden'}`}>
            &ldquo;{entry.verdict}&rdquo;
          </p>

          {/* Entry Preview */}
          <p className="entry-preview">
            {entry.text.length > 150 ? entry.text.substring(0, 150) + '...' : entry.text}
          </p>

          {/* Date */}
          <span className="entry-date">
            {new Date(entry.date + 'T00:00:00').toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
            })}
          </span>
        </div>
      </div>
    </div>
  );
}
