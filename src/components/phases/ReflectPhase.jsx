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
    <div className="main-card" style={{ minHeight: '520px' }}>
      <Mascot
        mood="excited"
        bubble="Amazing work! Let's reflect a little! 📋"
      />

      <h2
        style={{
          color: 'var(--accent-gold)',
          fontSize: '28px',
          fontWeight: 'bold',
          textAlign: 'center',
          marginBottom: '24px'
        }}
      >
        Your Performance!
      </h2>

      {/* Stats Row */}
      <div className="results-stats-row" style={{ marginBottom: '32px' }}>
        <div className="results-stat-card">
          <div style={{ fontSize: '32px', marginBottom: '4px' }}>⭐</div>
          <div className="results-stat-val">{totalStarsEarned}</div>
          <div className="results-stat-label">Total Stars</div>
        </div>
        <div className="results-stat-card">
          <div style={{ fontSize: '32px', marginBottom: '4px' }}>✅</div>
          <div className="results-stat-val">{correctAnswers}</div>
          <div className="results-stat-label">Correct Answers</div>
        </div>
        <div className="results-stat-card">
          <div style={{ fontSize: '32px', marginBottom: '4px' }}>🍕</div>
          <div className="results-stat-val">{worldsCompleted}/10</div>
          <div className="results-stat-label">Worlds Completed</div>
        </div>
      </div>

      {/* World Progress Section */}
      <div style={{ marginBottom: '32px' }}>
        <h3 style={{
          color: 'var(--text-primary)',
          marginBottom: '16px',
          fontSize: '18px',
          textAlign: 'center'
        }}>
          World Progress
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '8px',
          justifyContent: 'center',
          maxWidth: '600px',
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
                  background: completed ? 'rgba(255, 190, 26, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                  borderRadius: '8px',
                  padding: '8px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                <span style={{ fontSize: '20px' }}>{world.emoji}</span>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {[0, 1, 2].map(i => (
                    <span
                      key={i}
                      style={{ fontSize: '10px', opacity: i < stars ? 1 : 0.2 }}
                    >
                      ☆
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Badges Section */}
      {unlockedBadges.length > 0 && (
        <div style={{ marginBottom: '32px' }}>
          <h3 style={{
            color: 'var(--text-primary)',
            marginBottom: '16px',
            fontSize: '18px',
            textAlign: 'center'
          }}>
            Badges Earned
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
            {unlockedBadges.map((badgeId) => (
              <div key={badgeId} style={{
                background: 'rgba(255, 190, 26, 0.12)',
                border: '1px solid rgba(255, 190, 26, 0.3)',
                borderRadius: '12px',
                padding: '10px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '13px',
                fontWeight: '700',
                color: 'var(--accent-gold)'
              }}>
                <span style={{ fontSize: '18px' }}>{getBadgeIcon(badgeId)}</span>
                {getBadgeLabel(badgeId)}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reflection Section */}
      <div style={{ textAlign: 'center' }}>
        <h3 style={{
          color: 'var(--accent-gold)',
          fontSize: '20px',
          fontWeight: 'bold',
          marginBottom: '8px'
        }}>
          Time to Reflect!
        </h3>
        <p style={{
          color: 'var(--text-muted-lavender)',
          fontSize: '14px',
          marginBottom: '16px'
        }}>
          {REFLECTION_PROMPTS[0]}
        </p>
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '8px',
          padding: '16px',
          color: 'var(--text-muted-lavender)',
          fontSize: '13px'
        }}>
          A proper fraction is always less than 1 whole, like ¾. A mixed number has a whole number PLUS a proper fraction stuck together, like 2¾ — it's always bigger than 1 whole!
        </div>
      </div>

      <button
        className="btn-gold"
        onClick={onReset}
        style={{ marginTop: '28px', alignSelf: 'center', padding: '12px 28px', fontSize: '15px' }}
      >
        🔄 Start a New Journey
      </button>
    </div>
  );
}
