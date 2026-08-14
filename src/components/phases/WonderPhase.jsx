import React, { useState, useEffect } from 'react';
import Mascot from '../shared/Mascot';
import FractionRotator from '../shared/FractionRotator';

export default function WonderPhase({ onNext, playSound, speak }) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    speak("Robo baked 2 whole pizzas for the party, plus 3 out of 4 slices from a third pizza. That's a MIXED NUMBER — a whole number and a fraction living together: 2¾.");
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [speak]);

  const handleReveal = () => {
    if (revealed) {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      onNext();
      return;
    }
    setRevealed(true);
    playSound('shapeReveal');
    speak("Yes! 2¾ pizzas is the exact same amount as 11/4 pizzas. A mixed number and an improper fraction can describe the exact same quantity — just written differently. Let's explore how in the story.");
  };

  return (
    <div className="main-card wonder-card-frame" style={{ padding: '20px 24px' }}>
      <Mascot
        mood={revealed ? 'happy' : 'thinking'}
        bubble={revealed ? "Aha! 2¾ is the exact same amount as 11/4! 🍕" : 'Hmm... I wonder...'}
      />

      <div className="wonder-badge-circle" style={{ height: '230px', marginBottom: '16px' }}>
        <div className={`wonder-silhouette ${revealed ? 'wonder-revealed' : ''}`}>
          <FractionRotator
            whole={2}
            numerator={3}
            denominator={4}
            size={210}
            highlight={revealed ? 'improper' : null}
            autoRotate={revealed}
          />
        </div>
      </div>

      <h2 className="wonder-heading" style={{ fontSize: '26px', lineHeight: '1.4', marginBottom: '10px', color: '#ffffff', fontWeight: '900' }}>
        Robo baked <span className="bold-highlight-gold" style={{ fontSize: '28px' }}>2 whole pizzas</span>, plus <span className="bold-highlight-green" style={{ fontSize: '28px' }}>3 out of 4 slices</span> from a third. Could that whole amount really be written as <span className="bold-highlight-gold" style={{ fontSize: '28px' }}>ONE single fraction</span>?
      </h2>

      <p className="wonder-subtitle" style={{ fontSize: '17px', lineHeight: '1.5', marginBottom: '16px', fontWeight: '700' }}>
        What if every whole pizza could be cut into quarters too, so we could count ALL the slices together?
      </p>

      <div className="hint-fact-pill" style={{ fontSize: '16px', padding: '12px 22px', fontWeight: '800', marginBottom: '16px' }}>
        ✨ <strong>2 whole pizzas</strong> (8 slices) + <strong>3 slices</strong> = <strong>11 total quarter slices (11/4)!</strong> ✨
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
        style={{ marginTop: 'auto', alignSelf: 'center', fontWeight: '900', fontSize: '20px', padding: '15px 36px' }}
      >
        {revealed ? "Let's Read the Story! ➔" : "I have a guess! 🔍 Let's Find Out!"}
      </button>
    </div>
  );
}
