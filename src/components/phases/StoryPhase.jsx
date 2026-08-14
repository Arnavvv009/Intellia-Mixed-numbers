import React, { useState, useEffect } from 'react';
import Mascot from '../shared/Mascot';

const Slide1Illustration = () => (
  <img
    src="/assets/images/ChatGPT Image Jul 22, 2026, 08_47_30 PM.png"
    alt="Robo has 2 whole pizzas plus three quarters of a third pizza"
    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
  />
);

const Slide2Illustration = () => (
  <img
    src="/assets/images/ChatGPT Image Jul 22, 2026, 08_47_34 PM.png"
    alt="Robo points out the whole number part and the fraction part of 2 and three quarters"
    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
  />
);

const Slide3Illustration = () => (
  <img
    src="/assets/images/ChatGPT Image Jul 22, 2026, 08_47_38 PM.png"
    alt="Robo counts all the quarter slices to convert the mixed number into an improper fraction"
    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
  />
);

const Slide4Illustration = () => (
  <img
    src="/assets/images/ChatGPT Image Jul 22, 2026, 08_47_42 PM.png"
    alt="Robo balances on a number line to show where 2 and three quarters sits between 2 and 3"
    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
  />
);

const slidesData = [
  {
    title: "Robo's Pizza Party",
    body: "Robo baked 2 whole pizzas for the party, plus 3 out of 4 slices from a third pizza. That's a MIXED NUMBER — a whole number and a fraction living together: 2¾.",
    fact: "Step 1: Spot the whole pizzas AND the leftover slice!",
    nudge: "Let's take a closer look at the two parts that make up this number!",
    Illustration: Slide1Illustration
  },
  {
    title: "Two Parts, One Number",
    body: "A mixed number has two parts: the WHOLE NUMBER part (2 complete pizzas) and the FRACTION part (¾ of a pizza). The fraction part is always PROPER — its numerator is smaller than its denominator.",
    fact: "Whole Number Part + Fraction Part = Mixed Number",
    nudge: "Now let's see how to turn this into ONE single fraction!",
    Illustration: Slide2Illustration
  },
  {
    title: "Turning It Into One Fraction",
    body: "If we cut EVERY pizza into quarters, 2 whole pizzas becomes 8 quarter-slices (2 x 4), plus the 3 slices we already had makes 11 quarter-slices in total. That means 2¾ = 11/4 — an improper fraction!",
    fact: "Improper form: (whole × denominator) + numerator, over the same denominator",
    nudge: "2 times 4 plus 3 equals 11 — so 2¾ is the same as 11 over 4!",
    Illustration: Slide3Illustration
  },
  {
    title: "Finding Its Home on the Number Line",
    body: "Since 2¾ has a whole number part of 2, it must sit somewhere between 2 and 3 on a number line — and because ¾ is close to a whole, it sits close to the 3, not the 2!",
    fact: "A mixed number sits between its whole number and the next whole number up",
    nudge: "You've learned all 4 parts of a mixed number — let's go practise building one!",
    Illustration: Slide4Illustration
  }
];

export default function StoryPhase({ onNext, speak }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const currentSlide = slidesData[slideIdx];

  useEffect(() => {
    speak(currentSlide.body);
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [slideIdx, speak]);

  const handleNext = () => {
    if (slideIdx < slidesData.length - 1) {
      setSlideIdx(prev => prev + 1);
    } else {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      onNext();
    }
  };

  const handlePrev = () => {
    if (slideIdx > 0) {
      setSlideIdx(prev => prev - 1);
    }
  };

  const pct = Math.round(((slideIdx + 1) / slidesData.length) * 100);
  const CurrentIllustration = currentSlide.Illustration;

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', flex: '1', minHeight: '0' }}>
      <div className="story-header" style={{ fontSize: '15px', fontWeight: '800', marginBottom: '8px' }}>
        <span>Slide {slideIdx + 1} of {slidesData.length}</span>
        <div className="story-dots">
          {slidesData.map((_, idx) => (
            <div
              key={idx}
              className={`story-dot ${idx === slideIdx ? 'story-dot--active' : ''}`}
            />
          ))}
        </div>
        <span>{pct}%</span>
      </div>

      <div className="progress-track" style={{ marginBottom: '10px' }}>
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>

      <div className="main-card" style={{ flex: '1', display: 'flex', flexDirection: 'column', padding: '16px 20px', overflow: 'hidden' }}>
        <div className="story-img-bleed" style={{ height: '280px' }}>
          <CurrentIllustration />
        </div>

        <div className="story-content-section" style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '12px', paddingTop: '12px' }}>
          <h2 className="story-title" style={{ fontSize: '26px', fontWeight: '900', color: 'var(--accent-gold)', margin: 0 }}>
            {currentSlide.title}
          </h2>

          <p className="story-body" style={{ fontSize: '19px', color: '#ffffff', fontWeight: '800', lineHeight: '1.55', margin: 0 }}>
            {currentSlide.body}
          </p>

          <div className="hint-fact-pill" style={{ alignSelf: 'flex-start', fontSize: '16px', fontWeight: '800', padding: '10px 18px' }}>
            ✨ {currentSlide.fact} ✨
          </div>

          <Mascot mood="idle" bubble={currentSlide.nudge} />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px' }}>
        <button
          className="btn-nav-outline"
          onClick={handlePrev}
          disabled={slideIdx === 0}
          style={{ opacity: slideIdx === 0 ? 0.5 : 1, fontSize: '17px', fontWeight: '800', padding: '12px 24px' }}
        >
          ← Previous
        </button>
        <button className="btn-nav-outline" onClick={handleNext} style={{ fontSize: '17px', fontWeight: '800', padding: '12px 24px' }}>
          {slideIdx < slidesData.length - 1 ? "Next ➔" : "Go to Practice ➔"}
        </button>
      </div>
    </div>
  );
}
