import React, { useEffect } from 'react';
import Mascot from '../shared/Mascot';

const getBadgeIcon = (id) => {
  switch (id) {
    case 'fraction_spotter': return '🔍';
    case 'parts_pro': return '✏️';
    case 'fraction_master': return '👑';
    case 'perfect_world': return '🎯';
    case 'streak_legend': return '🔥';
    case 'real_world_champion': return '🌍';
    case 'mixed_explorer': return '🍕';
    case 'full_journey': return '🎓';
    default: return '⭐';
  }
};

const getBadgeLabel = (id) => {
  switch (id) {
    case 'fraction_spotter': return 'Fraction Spotter';
    case 'parts_pro': return 'Mixed Number Parts Pro';
    case 'fraction_master': return 'Fraction Master';
    case 'perfect_world': return 'Perfect World';
    case 'streak_legend': return 'Streak Legend';
    case 'real_world_champion': return 'Real World Champion';
    case 'mixed_explorer': return 'Mixed Number Explorer';
    case 'full_journey': return 'Full Journey';
    default: return 'Badge Unlocked';
  }
};

const WORLD_DATA = [
  { name: "Pizza Party Cove", emoji: "🍕" },
  { name: "Chocolate Bar Factory", emoji: "🍫" },
  { name: "Improper Fraction Island", emoji: "🏝️" },
  { name: "Number Line Harbor", emoji: "📏" },
  { name: "Recipe Kitchen", emoji: "🍰" },
  { name: "Fabric & Ribbon Market", emoji: "🎀" },
  { name: "Fraction Comparison Arena", emoji: "⚖️" },
  { name: "Simplify & Equivalent Bay", emoji: "🟰" },
  { name: "Word Problem Workshop", emoji: "📝" },
  { name: "Mystery Fraction Detective", emoji: "🕵️" },
];

const REFLECTION_PROMPTS = [
  "Tell me one difference between a proper fraction and a mixed number!",
  "Why does the fraction part of a mixed number always have to be proper?",
  "Can you think of something at home you'd describe with a mixed number?",
  "Why do we multiply the whole number by the denominator when converting to improper form?",
  "What's the first step to comparing two mixed numbers with different fractions?"
];

export default function ReflectPhase({
  xp,
  totalStars,
  unlockedBadges,
  worldScores,
  correctAnswers,
  onReset,
  playSound,
  speak,
  unlockBadge
}) {
  useEffect(() => {
    speak("Amazing work! Let's reflect on everything you've learned about mixed numbers.");
    unlockBadge('full_journey');
  }, []);

  const getStarRating = (score) => {
    if (score === null) return 0;
    if (score >= 9) return 3;
    if (score >= 7) return 2;
    if (score >= 5) return 1;
    return 0;
  };

  const totalStarsEarned = worldScores.reduce((acc, score) => acc + getStarRating(score), 0);
  const worldsCompleted = worldScores.filter(score => score !== null).length;

  return (
    <div className="main-card reflect-card-frame" style={{ flex: '1', display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: '16px 20px', justifyContent: 'space-between' }}>
      <Mascot
        mood="excited"
        bubble="Amazing work! Let me hear your thoughts on mixed numbers! 📋"
      />

      <h2
        style={{
          color: 'var(--accent-gold)',
          fontSize: '28px',
          fontWeight: '900',
          textAlign: 'center',
          margin: '4px 0 10px 0'
        }}
      >
        Your Performance Summary!
      </h2>

      {/* Stats Row */}
      <div className="results-stats-row" style={{ marginBottom: '14px' }}>
        <div className="results-stat-card">
          <div style={{ fontSize: '32px', marginBottom: '4px' }}>⭐</div>
          <div className="results-stat-val" style={{ fontWeight: '900', fontSize: '26px' }}>{totalStarsEarned}</div>
          <div className="results-stat-label" style={{ fontWeight: '800', fontSize: '13px' }}>Total Stars</div>
        </div>
        <div className="results-stat-card">
          <div style={{ fontSize: '32px', marginBottom: '4px' }}>✅</div>
          <div className="results-stat-val" style={{ fontWeight: '900', fontSize: '26px' }}>{correctAnswers}</div>
          <div className="results-stat-label" style={{ fontWeight: '800', fontSize: '13px' }}>Correct Answers</div>
        </div>
        <div className="results-stat-card">
          <div style={{ fontSize: '32px', marginBottom: '4px' }}>🍕</div>
          <div className="results-stat-val" style={{ fontWeight: '900', fontSize: '26px' }}>{worldsCompleted}/10</div>
          <div className="results-stat-label" style={{ fontWeight: '800', fontSize: '13px' }}>Worlds Completed</div>
        </div>
      </div>

      {/* World Progress Section */}
      <div style={{ marginBottom: '12px' }}>
        <h3 style={{
          color: 'var(--text-primary)',
          marginBottom: '8px',
          fontSize: '18px',
          fontWeight: '900',
          textAlign: 'center'
        }}>
          World Progress
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '8px',
          justifyContent: 'center',
          maxWidth: '580px',
          marginLeft: 'auto',
          marginRight: 'auto'
        }}>
          {WORLD_DATA.map((world, idx) => {
            const stars = getStarRating(worldScores[idx]);
            const completed = worldScores[idx] !== null;
            return (
              <div
                key={idx}
                style={{
                  background: completed ? 'rgba(255, 190, 26, 0.2)' : 'rgba(255, 255, 255, 0.06)',
                  border: completed ? '1px solid rgba(255,190,26,0.4)' : '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '8px',
                  padding: '6px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '3px'
                }}
              >
                <span style={{ fontSize: '18px' }}>{world.emoji}</span>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {[0, 1, 2].map(i => (
                    <span
                      key={i}
                      style={{ fontSize: '11px', opacity: i < stars ? 1 : 0.25 }}
                    >
                      ⭐
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reflection Section */}
      <div style={{ textAlign: 'center', marginBottom: '10px' }}>
        <h3 style={{
          color: 'var(--accent-gold)',
          fontSize: '22px',
          fontWeight: '900',
          marginBottom: '6px'
        }}>
          Time to Reflect!
        </h3>
        <p style={{
          color: '#ffffff',
          fontSize: '17px',
          fontWeight: '800',
          marginBottom: '8px'
        }}>
          {REFLECTION_PROMPTS[0]}
        </p>
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          border: '1.5px solid rgba(255, 190, 26, 0.3)',
          borderRadius: '10px',
          padding: '12px 16px',
          color: '#ffffff',
          fontSize: '15px',
          fontWeight: '800',
          lineHeight: '1.5'
        }}>
          A <strong style={{ color: 'var(--accent-gold)', fontSize: '16px' }}>proper fraction</strong> is always less than 1 whole (like ¾). A <strong style={{ color: 'var(--accent-gold)', fontSize: '16px' }}>mixed number</strong> has a whole number PLUS a fraction (like 2¾) — so it is always greater than 1 whole!
        </div>
      </div>

      <button
        className="btn-gold"
        onClick={onReset}
        style={{ alignSelf: 'center', padding: '14px 32px', fontSize: '18px', fontWeight: '900' }}
      >
        🔄 Start a New Journey
      </button>
    </div>
  );
}
