import React from 'react';
import Mascot from './shared/Mascot';

export default function IntroScreen({ onBegin }) {
  return (
    <div className="main-card" style={{ alignItems: 'center', textAlign: 'center', minHeight: '520px', padding: '24px 20px' }}>
      {/* Curriculum Badge */}
      <div className="card-header-badge" style={{ fontSize: '14px', padding: '7px 18px', fontWeight: '800' }}>
        <span>✨</span> MOE Curriculum · Grade 5 · Fractions
      </div>

      {/* Main Page Title */}
      <h1 style={{ fontSize: '52px', lineHeight: '1.08', marginBottom: '20px', fontWeight: '900', letterSpacing: '-0.5px' }}>
        <span className="title-white">Mixed</span><br />
        <span className="title-gold" style={{ fontSize: '56px' }}>Numbers!</span>
      </h1>

      {/* Mascot Greeting */}
      <div style={{ maxWidth: '640px', width: '100%', marginBottom: '20px' }}>
        <Mascot mood="curious" bubble="Ready to mix whole numbers and fractions together? Let's go! 🍕" />
      </div>

      {/* Introductory Paragraph */}
      <p style={{
        color: '#ffffff',
        fontSize: '19px',
        lineHeight: '1.65',
        fontWeight: '700',
        maxWidth: '660px',
        marginBottom: '24px',
        textShadow: '0 2px 4px rgba(0,0,0,0.3)'
      }}>
        Join Robo the Robot and discover how whole numbers and fractions combine, convert to improper fractions, and find their place on a number line — through stories, simulations, and exciting games!
      </p>

      {/* Journey Map Section */}
      <div style={{
        backgroundColor: 'var(--surface-card-nested)',
        border: '1.5px solid rgba(255, 255, 255, 0.12)',
        borderRadius: '20px',
        padding: '20px 24px',
        width: '100%',
        maxWidth: '660px',
        textAlign: 'center',
        marginBottom: '28px',
        boxShadow: '0 6px 20px rgba(0,0,0,0.25)'
      }}>
        <div style={{
          fontSize: '14px',
          fontWeight: '900',
          color: 'var(--accent-gold)',
          letterSpacing: '1.5px',
          marginBottom: '16px'
        }}>
          YOUR LEARNING JOURNEY
        </div>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '10px',
          color: '#ffffff',
          fontSize: '15px',
          fontWeight: '800',
          marginBottom: '10px'
        }}>
          <div style={{ background: '#1b103c', padding: '10px 18px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid rgba(255,190,26,0.3)' }}>🔍 Wonder</div>
          <div style={{ background: '#1b103c', padding: '10px 18px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid rgba(255,190,26,0.3)' }}>📖 Story</div>
          <div style={{ background: '#1b103c', padding: '10px 18px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid rgba(255,190,26,0.3)' }}>✏️ Simulate</div>
        </div>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '10px',
          color: '#ffffff',
          fontSize: '15px',
          fontWeight: '800'
        }}>
          <div style={{ background: '#1b103c', padding: '10px 18px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid rgba(255,190,26,0.3)' }}>🎮 Practice</div>
          <div style={{ background: '#1b103c', padding: '10px 18px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid rgba(255,190,26,0.3)' }}>📋 Reflect</div>
        </div>
      </div>

      {/* CTA Button */}
      <button className="btn-gold" onClick={onBegin} style={{ marginBottom: '32px', fontSize: '22px', padding: '16px 44px', fontWeight: '900' }}>
        🚀 Begin Your Journey!
      </button>

      {/* Feature Highlights Cards */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        width: '100%',
        maxWidth: '660px',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', gap: '12px', width: '100%', justifyContent: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 120px', maxWidth: '180px', backgroundColor: 'rgba(14, 7, 36, 0.5)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '36px' }}>🍕</span>
            <span style={{ fontSize: '15px', fontWeight: '800', color: '#ffffff' }}>4 Number Parts</span>
          </div>
          <div style={{ flex: '1 1 120px', maxWidth: '180px', backgroundColor: 'rgba(14, 7, 36, 0.5)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '36px' }}>🧮</span>
            <span style={{ fontSize: '15px', fontWeight: '800', color: '#ffffff' }}>4 Simulations</span>
          </div>
          <div style={{ flex: '1 1 120px', maxWidth: '180px', backgroundColor: 'rgba(14, 7, 36, 0.5)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '36px' }}>🏆</span>
            <span style={{ fontSize: '15px', fontWeight: '800', color: '#ffffff' }}>10 Fraction Worlds</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px', width: '100%', justifyContent: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 120px', maxWidth: '180px', backgroundColor: 'rgba(14, 7, 36, 0.5)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '36px' }}>💡</span>
            <span style={{ fontSize: '15px', fontWeight: '800', color: '#ffffff' }}>Fun Facts</span>
          </div>
          <div style={{ flex: '1 1 120px', maxWidth: '180px', backgroundColor: 'rgba(14, 7, 36, 0.5)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '36px' }}>🎯</span>
            <span style={{ fontSize: '15px', fontWeight: '800', color: '#ffffff' }}>Quizzes</span>
          </div>
        </div>
      </div>
    </div>
  );
}
