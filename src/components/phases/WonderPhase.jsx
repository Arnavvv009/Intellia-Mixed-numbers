import React, { useState, useEffect } from 'react';
import Mascot from '../shared/Mascot';
import FractionRotator from '../shared/FractionRotator';

export default function WonderPhase({ onNext, playSound, speak }) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    speak("Robo baked 2 whole pizzas for the party, plus 3 out of 4 slices from a third pizza. Robo's friend says that's the exact same amount as having 11 slices if every pizza were cut into quarters. Can 2 whole pizzas and part of a third one really be written as just ONE fraction?");
  }, [speak]);

  const handleReveal = () => {
    if (revealed) {
      onNext();
      return;
    }
    setRevealed(true);
    playSound('shapeReveal');
    speak("Yes! 2¾ pizzas is the exact same amount as 11/4 pizzas. A mixed number and an improper fraction can describe the exact same quantity — just written differently. Let's explore how in the story.");
  };

  return (
    <div className="main-card">
      <Mascot
        mood={revealed ? 'happy' : 'thinking'}
        bubble={revealed ? "Aha! 2¾ is the same amount as 11/4! 🍕" : 'Hmm... I wonder...'}
      />

      <div className="wonder-badge-circle">
        <div className={`wonder-silhouette ${revealed ? 'wonder-revealed' : ''}`}>
          <FractionRotator
            whole={2}
            numerator={3}
            denominator={4}
            size={140}
            highlight={revealed ? 'improper' : null}
            autoRotate={revealed}
          />
        </div>
      </div>

      <h2 className="wonder-heading">
        Robo baked 2 whole pizzas, plus 3 out of 4 slices from a third pizza. Could that whole messy amount really be written as just ONE single fraction?
      </h2>

      <p className="wonder-subtitle">
        What if every "whole" pizza could be cut into quarters too, so we could count ALL the slices together?
      </p>

      <div className="hint-fact-pill">
        ✨ 2 whole pizzas cut into quarters gives 8 slices, plus 3 more makes 11 slices in total! ✨
      </div>

      {revealed && (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'hidden' }}>
          {Array.from({ length: 24 }).map((_, i) => {
            const left = Math.random() * 100;
            const delay = Math.random() * 0.5;
            const size = Math.random() * 6 + 6;
            const color = ['#ffbe1a', '#22c55e', '#a78bfa', '#ff8a50'][i % 4];
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: `${left}%`,
                  top: '60%',
                  width: `${size}px`,
                  height: `${size}px`,
                  backgroundColor: color,
                  borderRadius: i % 2 === 0 ? '50%' : '0',
                  opacity: 0.8,
                  transform: 'translateY(0)',
                  animation: `floatUp 1.2s ease-out forwards`,
                  animationDelay: `${delay}s`
                }}
              />
            );
          })}
        </div>
      )}

      <button
        className="btn-gold"
        onClick={handleReveal}
        style={{ marginTop: 'auto', alignSelf: 'center' }}
      >
        {revealed ? "Let's Read the Story! ➔" : "I have a guess! 🔍 Let's Find Out!"}
      </button>
    </div>
  );
}
