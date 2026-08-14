import React, { useState, useEffect } from 'react';
import Mascot from '../shared/Mascot';
import FractionRotator from '../shared/FractionRotator';
import { questionBank, WORLD_DATASETS } from '../../data/questionBank';

// Simple helper to shuffle array
function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const WORLDS = [
  { id: 0, name: "Pizza Party Cove", color: "#ffbe1a", focus: "Reading mixed numbers", difficulty: "Easy" },
  { id: 1, name: "Chocolate Bar Factory", color: "#ff8a50", focus: "Identifying whole & fraction parts", difficulty: "Easy-Med" },
  { id: 2, name: "Improper Fraction Island", color: "#4a90d9", focus: "Converting mixed ↔ improper", difficulty: "Medium" },
  { id: 3, name: "Number Line Harbor", color: "#34d399", focus: "Placing & comparing on a number line", difficulty: "Medium" },
  { id: 4, name: "Recipe Kitchen", color: "#a78bfa", focus: "Adding mixed numbers", difficulty: "Med-Hard" },
  { id: 5, name: "Fabric & Ribbon Market", color: "#ff6b9d", focus: "Subtracting mixed numbers", difficulty: "Medium" },
  { id: 6, name: "Fraction Comparison Arena", color: "#06b6d4", focus: "Comparing & ordering", difficulty: "Hard" },
  { id: 7, name: "Simplify & Equivalent Bay", color: "#ec4899", focus: "Simplifying & equivalent fractions", difficulty: "Hard" },
  { id: 8, name: "Word Problem Workshop", color: "#ef4444", focus: "Real-life mixed number problems", difficulty: "Hard" },
  { id: 9, name: "Mystery Fraction Detective", color: "#10b981", focus: "Mixed hard, reverse reasoning", difficulty: "Hardest" }
];

export default function PlayPhase({
  onNext,
  playSound,
  speak,
  xp,
  setXp,
  totalStars,
  setTotalStars,
  streak,
  setStreak,
  maxStreak,
  setMaxStreak,
  worldScores,
  setWorldScores,
  unlockedBadges,
  unlockBadge,
  usedQuestionIds,
  setUsedQuestionIds,
  onResetWorlds,
  setCorrectAnswers
}) {
  const [activeWorld, setActiveWorld] = useState(null); // null means World Select screen
  const [questions, setQuestions] = useState([]); // shuffled questions for active world
  const [currQIdx, setCurrQIdx] = useState(0); // 0-9

  // In-game temporary state
  const [lives, setLives] = useState(3);
  const [attempts, setAttempts] = useState(0); // attempts on current question
  const [hintsUsed, setHintsUsed] = useState(0); // 0, 1, 2
  const [answeredState, setAnsweredState] = useState(null); // 'correct', 'incorrect', or null
  const [selectedOption, setSelectedOption] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [floatScore, setFloatScore] = useState(null); // { x, y, val } for float up anim

  // Filter and shuffle questions for the active world
  const startWorld = (worldId) => {
    const worldQuestions = questionBank.filter(q => q.world === worldId);
    const usedForThisWorld = usedQuestionIds[worldId] || [];
    const availableQuestions = worldQuestions.filter(q => !usedForThisWorld.includes(q.id));

    const questionsToUse = availableQuestions.length > 0
      ? availableQuestions
      : worldQuestions;

    setQuestions(shuffle(questionsToUse).slice(0, 10)); // Take up to 10 questions
    setCurrQIdx(0);
    setLives(3);
    setAttempts(0);
    setHintsUsed(0);
    setAnsweredState(null);
    setSelectedOption(null);
    setShowExplanation(false);
    setActiveWorld(worldId);
    playSound('levelUp');
  };

  const currentQ = questions[currQIdx];
  const totalQ = questions.length || 10;

  // Speak question on load
  useEffect(() => {
    if (activeWorld !== null && currentQ) {
      speak(currentQ.questionText);
    }
  }, [currQIdx, activeWorld, currentQ, speak]);

  const handleAnswerSubmit = (option, e) => {
    if (answeredState === 'correct') return; // already solved

    setSelectedOption(option);
    const isCorrect = option === currentQ.correctAnswer;
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    // Mark question as used
    setUsedQuestionIds(prev => {
      const world = { ...prev };
      if (!world[activeWorld]) world[activeWorld] = [];
      if (!world[activeWorld].includes(currentQ.id)) {
        world[activeWorld].push(currentQ.id);
      }
      return world;
    });

    if (isCorrect) {
      playSound('correct');
      setAnsweredState('correct');
      setCorrectAnswers(prev => prev + 1);
      setStreak(prev => {
        const nextStreak = prev + 1;
        if (nextStreak > maxStreak) setMaxStreak(nextStreak);
        return nextStreak;
      });

      // Calculate XP
      let earnedXP = 10;
      if (nextAttempts === 2) earnedXP = 7;
      if (hintsUsed > 0) earnedXP = 5;

      // Streak multiplier bonus
      let bonusXP = 0;
      if (streak >= 4) {
        bonusXP = 5;
        playSound('streak');
      }

      const totalEarned = earnedXP + bonusXP;
      setXp(prev => prev + totalEarned);

      // Floating score visual
      if (e) {
        const rect = e.target.getBoundingClientRect();
        setFloatScore({
          x: rect.left + rect.width / 2,
          y: rect.top,
          val: `+${totalEarned} XP`
        });
        setTimeout(() => setFloatScore(null), 1000);
      }

      speakPraisePhrase();

      // Check badges
      if (streak + 1 >= 10) {
        unlockBadge('streak_legend');
      }

    } else {
      playSound('wrong');
      setStreak(0);
      setShowExplanation(true);
      setAnsweredState('incorrect');

      if (lives > 1) {
        setLives(prev => prev - 1);
      } else {
        // 0 lives remaining
        setLives(0);
        speak("Oh no! You have run out of hearts. Let's retry this world.");
      }
    }
  };

  const speakPraisePhrase = () => {
    const praises = ["Excellent!", "Well done!", "Brilliant!", "You got it!", "Super smart!", "Great fractioning!"];
    speak(praises[Math.floor(Math.random() * praises.length)]);
  };

  const handleNextQuestion = () => {
    if (currQIdx < totalQ - 1) {
      setCurrQIdx(prev => prev + 1);
      setAttempts(0);
      setHintsUsed(0);
      setAnsweredState(null);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      // Completed world! Calculate score
      const finalWorldScore = Math.max(0, lives + 7); // Score based on remaining lives

      setWorldScores(prev => {
        const nextScores = [...prev];
        nextScores[activeWorld] = finalWorldScore;
        return nextScores;
      });

      // Calculate Stars earned (10 score = 3 stars, 8-9 = 2 stars, 6-7 = 1 star, <6 = 0)
      let stars = 0;
      if (finalWorldScore >= 9) stars = 3;
      else if (finalWorldScore >= 7) stars = 2;
      else if (finalWorldScore >= 5) stars = 1;

      setTotalStars(prev => prev + stars);

      playSound('badge');

      // Unlock World-Specific Badges
      if (activeWorld === 2 && finalWorldScore >= 9) unlockBadge('real_world_champion');
      if (activeWorld === 3 && finalWorldScore >= 9) unlockBadge('perfect_world');

      speak(`Fabulous! You completed the world with ${stars} stars and a score of ${finalWorldScore} out of 10.`);
      setActiveWorld(null); // return to select screen
    }
  };

  const handleRetryWorld = () => {
    startWorld(activeWorld);
  };

  const handleUseHint = () => {
    if (hintsUsed < 2) {
      setHintsUsed(prev => prev + 1);
      playSound('explore');
      const hintText = hintsUsed === 0 ? currentQ.hint1 : currentQ.hint2;
      speak(hintText);
    }
  };

  // World unlocking validation
  const isWorldUnlocked = (idx) => {
    if (idx === 0) return true;
    const priorScore = worldScores[idx - 1];
    return priorScore !== null && priorScore >= 5; // Unlocks at score 5+ (1 star)
  };

  // -------------------------------------------------------------
  // RENDER GRAPHICS CANVAS
  // -------------------------------------------------------------
  const renderVisual = () => {
    if (!currentQ || !currentQ.visual) return null;
    const { visual, mixedWhole, mixedNum, mixedDen } = currentQ;

    if (visual === 'fraction_bar') {
      return (
        <FractionRotator
          whole={mixedWhole !== undefined ? mixedWhole : 2}
          numerator={mixedNum !== undefined ? mixedNum : 1}
          denominator={mixedDen !== undefined ? mixedDen : 2}
          size={105}
          autoRotate
          highlight={currentQ.highlightPart || null}
        />
      );
    }

    if (visual === 'part_highlight') {
      const mixed = WORLD_DATASETS[currentQ.dataset] || WORLD_DATASETS[0];
      return (
        <FractionRotator
          whole={mixed.whole}
          numerator={mixed.numerator}
          denominator={mixed.denominator}
          size={105}
          highlight={currentQ.highlightPart || 'whole'}
        />
      );
    }

    if (visual === 'concept_badge') {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <div style={{ fontSize: '64px', animation: 'floatActor 2s ease-in-out infinite alternate' }}>
            {currentQ.badgeEmoji || '🍕'}
          </div>
          {currentQ.badgeText && (
            <div style={{
              fontFamily: 'monospace',
              fontSize: '18px',
              fontWeight: '800',
              color: 'var(--accent-success-green)',
              backgroundColor: '#0e0724',
              border: '2px solid var(--accent-success-green)',
              borderRadius: '8px',
              padding: '4px 14px'
            }}>
              {currentQ.badgeText}
            </div>
          )}
        </div>
      );
    }

    // Default fallback
    return (
      <FractionRotator whole={2} numerator={1} denominator={2} size={105} autoRotate />
    );
  };

  // -------------------------------------------------------------
  // VIEWPORT: WORLD SELECT SCREEN
  // -------------------------------------------------------------
  if (activeWorld === null) {
    // Check total completion for badge unlock
    const allCompleted = worldScores.every(score => score !== null);
    if (allCompleted) {
      unlockBadge('fraction_master');
    }

    return (
      <div className="main-card play-card-frame" style={{ flex: '1', display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: '16px 20px' }}>
        <div className="simulate-header" style={{ marginBottom: '12px' }}>
          <h2 className="simulate-heading" style={{ fontSize: '26px', fontWeight: '900' }}>🎮 Practice Worlds!</h2>
          <p className="simulate-sub" style={{ fontSize: '16px', color: '#ffffff', fontWeight: '800' }}>Beat each world to unlock the next. Earn stars and XP!</p>
        </div>

        <div className="world-select-list" style={{ flex: '1', overflowY: 'auto', gap: '8px' }}>
          {WORLDS.map((w, idx) => {
            const unlocked = isWorldUnlocked(idx);
            const score = worldScores[idx];
            let starRating = 0;
            if (score >= 9) starRating = 3;
            else if (score >= 7) starRating = 2;
            else if (score >= 5) starRating = 1;

            return (
              <div key={w.id} className={`world-card ${unlocked ? '' : 'world-card--locked'}`} style={{ padding: '12px 16px' }}>
                <div className="world-card-left">
                  {unlocked ? (
                    <div className="world-dot-icon" style={{ backgroundColor: `${w.color}20`, border: `2.5px solid ${w.color}`, width: '36px', height: '36px' }}>
                      <span style={{ fontSize: '18px' }}>🍕</span>
                    </div>
                  ) : (
                    <div className="world-lock-icon" style={{ width: '36px', height: '36px', fontSize: '18px' }}>
                      🔒
                    </div>
                  )}
                  <div className="world-info">
                    <span className="world-name" style={{ fontWeight: '900', fontSize: '16px' }}>
                      World {w.id + 1}: {w.name}
                    </span>
                    <span className="world-difficulty" style={{ fontSize: '13px', fontWeight: '800', color: 'var(--text-muted-lavender)' }}>
                      Focus: {w.focus} ({w.difficulty})
                    </span>
                  </div>
                </div>

                <div className="world-card-right">
                  {unlocked && score !== null && (
                    <div className="world-stars" style={{ fontSize: '16px' }}>
                      {Array.from({ length: 3 }).map((_, i) => (
                        <span key={i} style={{ opacity: i < starRating ? 1 : 0.2 }}>⭐</span>
                      ))}
                    </div>
                  )}

                  {unlocked ? (
                    <button className="btn-play-world" onClick={() => startWorld(w.id)} style={{ fontWeight: '900', fontSize: '14px', padding: '8px 16px' }}>
                      {score !== null ? 'RE-PRACTICE' : 'PRACTICE'}
                    </button>
                  ) : (
                    <span style={{ fontSize: '13px', fontWeight: '900', color: 'var(--text-locked-gray)' }}>LOCKED</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '12px' }}>
          <button
            className="btn-nav-outline"
            onClick={onResetWorlds}
            style={{ padding: '10px 20px', fontSize: '15px', fontWeight: '800' }}
          >
            🔄 Reset Worlds
          </button>

          {worldScores[0] !== null && (
            <button
              className="btn-gold"
              onClick={onNext}
              style={{ padding: '10px 24px', fontSize: '16px', fontWeight: '900' }}
            >
              Go to Reflection ➔
            </button>
          )}
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // VIEWPORT: QUIZ HUD & GAME SCREEN
  // -------------------------------------------------------------
  const pct = Math.round(((currQIdx + 1) / totalQ) * 100);

  return (
    <div style={{ width: '100%' }}>
      {/* HUD stack */}
      <div className="quiz-header">
        {/* World Pill */}
        <div className="world-pill-badge">
          <div className="world-badge-dot" style={{ backgroundColor: WORLDS[activeWorld].color }} />
          <span>{WORLDS[activeWorld].name}</span>
        </div>

        {/* Stats HUD Bar */}
        <div className="stats-hud">
          <span className="hud-item hud-item--xp">
            ⭐ {xp} XP
          </span>
          <span className="hud-item hud-item--lives">
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} style={{ opacity: i < lives ? 1 : 0.2 }}>❤️</span>
            ))}
          </span>
          <span className="hud-item hud-item--streak">
            🔥 {streak}x Streak
          </span>
        </div>

        {/* Progress labels */}
        <div className="progress-row">
          <span>Question {currQIdx + 1}/{totalQ}</span>
          <span>{pct}%</span>
        </div>

        {/* Progress tracker bar */}
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>

      {/* Main Question Card */}
      <div className="main-card" style={{ minHeight: '460px' }}>

        {/* If user failed with 0 lives */}
        {lives === 0 ? (
          <div className="results-box" style={{ justifyContent: 'center', height: '100%', marginTop: '40px' }}>
            <span style={{ fontSize: '64px' }}>😢</span>
            <h3 className="results-title" style={{ color: 'var(--accent-alert-coral)' }}>Out of Hearts!</h3>
            <p style={{ color: 'var(--text-muted-lavender)' }}>
              Robo says: "No worries! Let's practice some more. Try again to master this world!"
            </p>
            <div className="results-actions">
              <button className="btn-gold" onClick={handleRetryWorld}>
                🔄 Retry World
              </button>
              <button className="btn-nav-outline" onClick={() => setActiveWorld(null)}>
                🚪 Quit World
              </button>
            </div>
          </div>
        ) : currentQ ? (
          <div className="quiz-question-box">

            {/* Question title */}
            <h2 className="quiz-question-text">{currentQ.questionText}</h2>

            {/* Canvas / Render visual model */}
            <div className="quiz-visual-area">
              {renderVisual()}
            </div>

            {/* 2x2 Answer Grid */}
            <div className="answer-grid">
              {currentQ.options.map((opt, i) => {
                const isSelected = selectedOption === opt;
                const isCorrectAns = opt === currentQ.correctAnswer;

                let btnClass = "answer-btn";
                if (answeredState) {
                  if (isCorrectAns) {
                    btnClass += " answer-btn--correct";
                  } else if (isSelected) {
                    btnClass += " answer-btn--incorrect";
                  }
                }

                return (
                  <button
                    key={i}
                    className={btnClass}
                    onClick={(e) => handleAnswerSubmit(opt, e)}
                    disabled={answeredState !== null}
                  >
                    {opt.toString()}
                  </button>
                );
              })}
            </div>

            {/* Float up score animation */}
            {floatScore && (
              <div
                className="float-up-score"
                style={{ left: `${floatScore.x}px`, top: `${floatScore.y}px` }}
              >
                {floatScore.val}
              </div>
            )}

            {/* Drawer for Hints */}
            {hintsUsed > 0 && (
              <div className="hint-drawer">
                <span className="hint-drawer-icon">💡</span>
                <span className="hint-drawer-text">
                  {hintsUsed === 1 ? currentQ.hint1 : currentQ.hint2}
                </span>
              </div>
            )}

            {/* Feedback panel or Actions bar */}
            {answeredState !== null ? (
              <div className={`feedback-panel feedback-panel--${answeredState}`}>
                <div className="feedback-content">
                  <span className="feedback-icon">
                    {answeredState === 'correct' ? '🎉' : '❌'}
                  </span>
                  <div className="feedback-text-group">
                    <div className="feedback-title">
                      {answeredState === 'correct' ? 'Correct!' : 'Not quite!'}
                    </div>
                    {answeredState === 'incorrect' && (
                      <div className="feedback-explanation">
                        {currentQ.explanation}
                      </div>
                    )}
                  </div>
                </div>
                <button className="btn-gold feedback-btn" onClick={handleNextQuestion}>
                  {currQIdx < totalQ - 1 ? 'Continue ➔' : 'Complete World ➔'}
                </button>
              </div>
            ) : (
              <div className="quiz-actions">
                <button
                  className="btn-hint"
                  onClick={handleUseHint}
                  disabled={hintsUsed >= 2}
                >
                  💡 {hintsUsed === 0 ? 'Use Hint' : hintsUsed === 1 ? 'Show Another Hint' : 'No More Hints'}
                </button>
              </div>
            )}

          </div>
        ) : null}

      </div>
    </div>
  );
}
