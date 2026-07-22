import React, { useState, useEffect } from 'react';
import Mascot from '../shared/Mascot';
import FractionRotator from '../shared/FractionRotator';
import { MIXED_PARTS, MIXED_SETS, MIXED_CARDS, toImproperNumerator, formatMixed } from '../../data/mixedNumberData';

const MIXED_KEYS = ['pizza', 'chocolate', 'ribbon', 'lemonade'];

const MIXED_EMOJIS = {
  pizza: '🍕',
  chocolate: '🍫',
  ribbon: '🎀',
  lemonade: '🥤'
};

const getCardEmoji = (card) => {
  if (card.denominator === 4) return '🍕';
  if (card.denominator === 8) return '🍫';
  if (card.denominator === 3) return '🎀';
  if (card.denominator === 2) return '🥤';
  return '🍕';
};

export default function SimulatePhase({ onNext, playSound, speak }) {
  const [station, setStation] = useState(0); // 0=Spinner, 1=Reader, 2=Match, 3=Sandbox
  const [completedStations, setCompletedStations] = useState([false, false, false, false]);

  // --- Station A state ---
  const [activeMixed, setActiveMixed] = useState('pizza');
  const [highlightMode, setHighlightMode] = useState(null); // 'whole' | 'fraction' | 'improper' | 'numberline'
  const [explorerTracks, setExplorerTracks] = useState({
    pizza: new Set(), chocolate: new Set(), ribbon: new Set(), lemonade: new Set()
  });

  // --- Station B state ---
  const [readerMixed, setReaderMixed] = useState('pizza');
  const [answers, setAnswers] = useState(() => {
    const init = {};
    MIXED_KEYS.forEach(k => { init[k] = { whole: '', numerator: '', denominator: '' }; });
    return init;
  });
  const [activeField, setActiveField] = useState({ mixed: 'pizza', field: 'whole' });

  // --- Station C state ---
  const [selectedDesc, setSelectedDesc] = useState(null);
  const [selectedPartName, setSelectedPartName] = useState(null);
  const [matches, setMatches] = useState({});

  // --- Station D state ---
  const sandboxData = MIXED_CARDS;
  const [sandboxAnswers, setSandboxAnswers] = useState(() => {
    const init = {};
    sandboxData.forEach(c => { init[c.label] = { wholeTwoPlus: null, fracHalfPlus: null, improperEven: null }; });
    return init;
  });
  const [growingCard, setGrowingCard] = useState(null);
  const [growTrigger, setGrowTrigger] = useState(0);

  // Helper functions
  const markStationCompleted = (idx) => {
    setCompletedStations(prev => {
      const updated = [...prev];
      updated[idx] = true;
      return updated;
    });
  };

  const correctFor = (card, behavior) => {
    if (behavior === 'wholeTwoPlus') return card.whole >= 2;
    if (behavior === 'fracHalfPlus') return card.numerator / card.denominator >= 0.5;
    if (behavior === 'improperEven') return toImproperNumerator(card.whole, card.numerator, card.denominator) % 2 === 0;
    return null;
  };

  // --- Auto-completion side effects (declarative logic validation) ---
  useEffect(() => {
    const allExplored = Object.keys(explorerTracks).every(k => {
      const set = explorerTracks[k];
      return set.has('whole') && set.has('fraction') && set.has('improper') && set.has('numberline');
    });
    if (allExplored) markStationCompleted(0);
  }, [explorerTracks]);

  useEffect(() => {
    const isComplete = MIXED_KEYS.every(k => {
      const set = MIXED_SETS[k];
      const a = answers[k];
      return a.whole === set.whole && a.numerator === set.numerator && a.denominator === set.denominator;
    });
    if (isComplete) markStationCompleted(1);
  }, [answers]);

  useEffect(() => {
    if (Object.keys(matches).length === 4) {
      markStationCompleted(2);
    }
  }, [matches]);

  useEffect(() => {
    const isComplete = sandboxData.every(card => {
      const row = sandboxAnswers[card.label];
      return row.wholeTwoPlus === correctFor(card, 'wholeTwoPlus') &&
             row.fracHalfPlus === correctFor(card, 'fracHalfPlus') &&
             row.improperEven === correctFor(card, 'improperEven');
    });
    if (isComplete) markStationCompleted(3);
  }, [sandboxAnswers]);

  // Speech guidance effect
  useEffect(() => {
    if (station === 0) {
      speak("Welcome to the Mixed Number Spinner! Drag the model to spin it, and toggle highlights to explore the whole part, fraction part, improper form and number line.");
    } else if (station === 1) {
      speak("In the Fraction Value Reader, let's read the mixed numbers. Use the number pad to fill in the whole number, numerator and denominator.");
    } else if (station === 2) {
      speak("Let's match the mixed number parts. Match each description on the left with its correct part name on the right.");
    } else if (station === 3) {
      speak("Welcome to the Conversion Sandbox! Tell me YES or NO for each mixed number card, then click watch it to see it fill up!");
    }
  }, [station, speak]);

  // --- STATION A HANDLERS ---
  const handleHighlightToggle = (mode) => {
    setHighlightMode(prev => (prev === mode ? null : mode));
    playSound('explore');

    setExplorerTracks(prev => {
      const updated = { ...prev };
      const currentSet = new Set(updated[activeMixed]);
      currentSet.add(mode);
      updated[activeMixed] = currentSet;
      return updated;
    });
  };

  // --- STATION B HANDLERS ---
  const handleNumPadInput = (num) => {
    setAnswers(prev => {
      const nextAns = { ...prev, [activeField.mixed]: { ...prev[activeField.mixed] } };
      const currentVal = nextAns[activeField.mixed][activeField.field].toString();

      if (num === 'C') {
        nextAns[activeField.mixed][activeField.field] = '';
      } else if (num === '✓') {
        const set = MIXED_SETS[activeField.mixed];
        const a = nextAns[activeField.mixed];
        if (a.whole === set.whole && a.numerator === set.numerator && a.denominator === set.denominator) {
          playSound('correct');
        } else {
          playSound('wrong');
        }
      } else {
        const nextVal = currentVal + num;
        if (parseInt(nextVal, 10) <= 20) {
          nextAns[activeField.mixed][activeField.field] = parseInt(nextVal, 10);
        }
      }
      return nextAns;
    });
  };

  // --- STATION C HANDLERS ---
  const leftDescriptions = [
    { text: "The counting number showing how many COMPLETE units you have", part: "whole" },
    { text: "The leftover proper fraction, numerator smaller than denominator", part: "fraction" },
    { text: "The same amount written as ONE top-heavy fraction", part: "improper" },
    { text: "Where the mixed number sits between two whole numbers", part: "numberline" }
  ];

  const rightPartNames = [
    { text: "Improper Fraction Form", id: "improper" },
    { text: "Number Line Position", id: "numberline" },
    { text: "Whole Number Part", id: "whole" },
    { text: "Fraction Part", id: "fraction" }
  ];

  const handleMatchClick = (side, idx) => {
    if (side === 'left') {
      if (Object.keys(matches).includes(idx.toString())) return;
      setSelectedDesc(idx);
      if (selectedPartName !== null) verifyMatch(idx, selectedPartName);
    } else {
      if (Object.values(matches).includes(idx)) return;
      setSelectedPartName(idx);
      if (selectedDesc !== null) verifyMatch(selectedDesc, idx);
    }
  };

  const verifyMatch = (leftIdx, rightIdx) => {
    const desc = leftDescriptions[leftIdx];
    const name = rightPartNames[rightIdx];
    if (desc.part === name.id) {
      playSound('correct');
      setMatches(prev => ({ ...prev, [leftIdx]: rightIdx }));
    } else {
      playSound('wrong');
    }
    setSelectedDesc(null);
    setSelectedPartName(null);
  };

  // --- STATION D HANDLERS ---
  const setSandboxAnswer = (label, behavior, value) => {
    setSandboxAnswers(prev => {
      const next = { ...prev, [label]: { ...prev[label], [behavior]: value } };
      const card = sandboxData.find(c => c.label === label);
      if (value === correctFor(card, behavior)) {
        playSound('explore');
      } else {
        playSound('wrong');
      }
      return next;
    });
  };

  const triggerWatchIt = (label) => {
    setGrowingCard(label);
    setGrowTrigger(prev => prev + 1);
    playSound('shapeReveal');
    const card = sandboxData.find(c => c.label === label);
    const improperNum = toImproperNumerator(card.whole, card.numerator, card.denominator);
    speak(`Watch ${label} fill up to ${improperNum} over ${card.denominator}!`);
  };

  const stationDFullyAnswered = sandboxData.every(card => {
    const row = sandboxAnswers[card.label];
    return row.wholeTwoPlus !== null && row.fracHalfPlus !== null && row.improperEven !== null;
  });

  return (
    <div style={{ width: '100%' }}>
      <div className="simulate-header">
        <h2 className="simulate-heading">✏️ Simulate</h2>
        <p className="simulate-sub">Explore and discover — no wrong answers!</p>
      </div>

      <div className="simulate-tabs">
        {[
          { id: 0, label: "Number Spinner", badge: "A", color: "#a78bfa" },
          { id: 1, label: "Value Reader", badge: "B", color: "#34d399" },
          { id: 2, label: "Match the Parts", badge: "C", color: "#ffbe1a" },
          { id: 3, label: "Conversion Sandbox", badge: "D", color: "#ff8a50" }
        ].map((tab) => (
          <div
            key={tab.id}
            className={`sim-tab ${station === tab.id ? 'sim-tab--active' : ''}`}
            onClick={() => setStation(tab.id)}
          >
            <div className="sim-tab-badge" style={{ backgroundColor: tab.color }}>
              {tab.badge}
            </div>
            <span style={{ fontSize: '13px', fontWeight: '700' }}>{tab.label}</span>
            {completedStations[tab.id] && <span style={{ color: 'var(--accent-success-green)' }}>✓</span>}
          </div>
        ))}
      </div>

      <div className="main-card" style={{ minHeight: '520px' }}>

        {/* ================= STATION A: MIXED NUMBER SPINNER ================= */}
        {station === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <h3 className="sim-station-title"><span>{MIXED_EMOJIS[activeMixed]}</span> Mixed Number Spinner</h3>
            <p className="sim-station-instruction">Drag the model to spin it — look at it from all sides!</p>

            <div className="shape-selector-row">
              {MIXED_KEYS.map((k) => (
                <button
                  key={k}
                  className={`shape-selector-btn ${activeMixed === k ? 'shape-selector-btn--active' : ''}`}
                  onClick={() => { setActiveMixed(k); speak(MIXED_SETS[k].label); playSound('explore'); }}
                >
                  {MIXED_EMOJIS[k]} {MIXED_SETS[k].label}
                </button>
              ))}
            </div>

            <FractionRotator
              whole={MIXED_SETS[activeMixed].whole}
              numerator={MIXED_SETS[activeMixed].numerator}
              denominator={MIXED_SETS[activeMixed].denominator}
              highlight={highlightMode}
              size={190}
            />

            <div className="highlight-controls">
              <button className={`btn-highlight-toggle ${highlightMode === 'whole' ? 'btn-highlight-toggle--active' : ''}`} onClick={() => handleHighlightToggle('whole')}>
                Highlight Whole Number Part
              </button>
              <button className={`btn-highlight-toggle ${highlightMode === 'fraction' ? 'btn-highlight-toggle--active' : ''}`} onClick={() => handleHighlightToggle('fraction')}>
                Highlight Fraction Part
              </button>
              <button className={`btn-highlight-toggle ${highlightMode === 'improper' ? 'btn-highlight-toggle--active' : ''}`} onClick={() => handleHighlightToggle('improper')}>
                Show Improper Fraction Form
              </button>
              <button className={`btn-highlight-toggle ${highlightMode === 'numberline' ? 'btn-highlight-toggle--active' : ''}`} onClick={() => handleHighlightToggle('numberline')}>
                Show Number Line Position
              </button>
            </div>

            <div className="property-live-tally">
              <div className="tally-row">
                <span className="tally-item" style={{ color: 'var(--accent-gold)' }}>Whole: {MIXED_SETS[activeMixed].whole}</span>
                <span>|</span>
                <span className="tally-item" style={{ color: 'var(--accent-alert-coral)' }}>Fraction: {MIXED_SETS[activeMixed].numerator}/{MIXED_SETS[activeMixed].denominator}</span>
                <span>|</span>
                <span className="tally-item" style={{ color: 'var(--accent-alert-coral)' }}>Improper: {toImproperNumerator(MIXED_SETS[activeMixed].whole, MIXED_SETS[activeMixed].numerator, MIXED_SETS[activeMixed].denominator)}/{MIXED_SETS[activeMixed].denominator}</span>
              </div>
              <div className="tally-classification">
                "{MIXED_SETS[activeMixed].label}" shows {formatMixed(MIXED_SETS[activeMixed].whole, MIXED_SETS[activeMixed].numerator, MIXED_SETS[activeMixed].denominator)}.
              </div>
            </div>

            <Mascot mood="thinking" bubble={MIXED_PARTS[highlightMode]?.funFact || "Every part of a mixed number has a job — try highlighting each one!"} />
          </div>
        )}

        {/* ================= STATION B: FRACTION VALUE READER ================= */}
        {station === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <h3 className="sim-station-title"><span>{MIXED_EMOJIS[readerMixed]}</span> Fraction Value Reader</h3>
            <p className="sim-station-instruction">Study the spinning model, then fill in whole, numerator and denominator.</p>

            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                <div className="shape-selector-row" style={{ scale: '0.9' }}>
                  {MIXED_KEYS.map((k) => (
                    <button
                      key={k}
                      className={`shape-selector-btn ${readerMixed === k ? 'shape-selector-btn--active' : ''}`}
                      onClick={() => { setReaderMixed(k); setActiveField({ mixed: k, field: 'whole' }); speak(MIXED_SETS[k].label); }}
                    >
                      {MIXED_EMOJIS[k]}
                    </button>
                  ))}
                </div>

                <FractionRotator
                  whole={MIXED_SETS[readerMixed].whole}
                  numerator={MIXED_SETS[readerMixed].numerator}
                  denominator={MIXED_SETS[readerMixed].denominator}
                  highlight="fraction"
                  size={220}
                  autoRotate
                />
              </div>

              <div style={{ flex: '1', minWidth: '240px', display: 'flex', flexDirection: 'column' }}>
                <div className="table-scroll-container">
                  <table className="property-match-table">
                    <thead>
                      <tr><th>Field</th><th>Value</th></tr>
                    </thead>
                    <tbody>
                      {['whole', 'numerator', 'denominator'].map((field) => {
                        const val = answers[readerMixed][field];
                        const correctVal = MIXED_SETS[readerMixed][field];
                        const cellStyle = () => {
                          if (val === '') return 'table-input-cell';
                          const isCorrect = val === correctVal;
                          const isActive = activeField.mixed === readerMixed && activeField.field === field;
                          return `table-input-cell ${isCorrect ? 'table-input-cell--correct' : 'table-input-cell--incorrect'} ${isActive ? 'table-input-cell--active' : ''}`;
                        };
                        const fieldLabel = field === 'whole' ? 'Whole' : field === 'numerator' ? 'Numerator' : 'Denominator';
                        return (
                          <tr key={field}>
                            <td className="cell-shape-name">{MIXED_EMOJIS[readerMixed]} {fieldLabel}</td>
                            <td>
                              <div className={cellStyle()} onClick={() => setActiveField({ mixed: readerMixed, field })}>
                                {val}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="num-pad-overlay">
                  <div className="num-pad-grid">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 10].map(n => (
                      <button key={n} className="num-btn" onClick={() => handleNumPadInput(n.toString())}>{n}</button>
                    ))}
                    <button className="num-btn num-btn--back" onClick={() => handleNumPadInput('C')}>Clear</button>
                    <button className="num-btn num-btn--submit" onClick={() => handleNumPadInput('✓')}>Check</button>
                  </div>
                </div>
              </div>
            </div>

            <Mascot mood="curious" bubble="Count the full units first for the whole number, then read the shaded segments for the fraction!" />
          </div>
        )}

        {/* ================= STATION C: MATCH THE MIXED NUMBER PARTS ================= */}
        {station === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <h3 className="sim-station-title"><span>📐</span> Match the Mixed Number Parts</h3>
            <p className="sim-station-instruction">Match each description with the correct part of a mixed number.</p>

            <div className="unfold-sandbox">
              <div style={{ width: '100%', height: '100px', backgroundColor: 'var(--surface-pill-darkest)', border: '1px dashed rgba(255,255,255,0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', color: 'var(--accent-gold)', fontWeight: '700', gap: '8px' }}>
                {selectedDesc !== null ? (
                  <><span>🔎 Description:</span><span>{leftDescriptions[selectedDesc].text}</span></>
                ) : (
                  <span>Select a card on the left to start matching!</span>
                )}
              </div>

              <div className="matching-game">
                <div className="match-left">
                  {leftDescriptions.map((desc, i) => {
                    const isMatched = Object.keys(matches).includes(i.toString());
                    const isSelected = selectedDesc === i;
                    return (
                      <div key={i} className={`match-card ${isSelected ? 'match-card--selected' : ''} ${isMatched ? 'match-card--completed' : ''}`} onClick={() => handleMatchClick('left', i)}>
                        <span>{desc.text}</span>
                        {isMatched && <span>✓</span>}
                      </div>
                    );
                  })}
                </div>

                <div className="match-right">
                  {rightPartNames.map((name, i) => {
                    const matchValue = Object.values(matches).indexOf(i);
                    const isMatched = matchValue !== -1;
                    const isSelected = selectedPartName === i;
                    return (
                      <div key={i} className={`match-card ${isSelected ? 'match-card--selected' : ''} ${isMatched ? 'match-card--completed' : ''}`} onClick={() => handleMatchClick('right', i)}>
                        <span>{MIXED_PARTS[name.id].emoji} {name.text}</span>
                        {isMatched && <span>Matched</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <Mascot mood="thinking" bubble="The whole part counts complete units! The fraction part is the leftover! What about Improper Form and the Number Line?" />
          </div>
        )}

        {/* ================= STATION D: CONVERSION SANDBOX (fixed) ================= */}
        {station === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <h3 className="sim-station-title"><span>🔍</span> Conversion Sandbox</h3>
            <p className="sim-station-instruction">Whole ≥ 2? Fraction ≥ ½? Improper numerator even? Pick YES or NO for every card, then watch it fill!</p>

            <div className="physics-sandbox">
              <div className="sandbox-row" style={{ borderBottom: '2px solid rgba(255,255,255,0.1)' }}>
                <th>Mixed Number</th><th>Whole ≥ 2?</th><th>Fraction ≥ ½?</th><th>Improper Even?</th>
              </div>

              {sandboxData.map((card) => {
                const answers2 = sandboxAnswers[card.label];
                const cellDone = (behavior) => answers2[behavior] !== null && answers2[behavior] === correctFor(card, behavior);

                return (
                  <div key={card.label} className="sandbox-row">
                    <td className="physics-shape-name">{getCardEmoji(card)} {card.label}</td>
                    {['wholeTwoPlus', 'fracHalfPlus', 'improperEven'].map((behavior) => (
                      <td key={behavior}>
                        <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                          <button
                            className={`sandbox-toggle-btn ${answers2[behavior] === true ? (correctFor(card, behavior) === true ? 'sandbox-toggle-btn--yes' : 'sandbox-toggle-btn--no') : ''}`}
                            onClick={() => setSandboxAnswer(card.label, behavior, true)}
                            style={{ padding: '3px 8px', fontSize: '10px' }}
                          >
                            YES
                          </button>
                          <button
                            className={`sandbox-toggle-btn ${answers2[behavior] === false ? (correctFor(card, behavior) === false ? 'sandbox-toggle-btn--yes' : 'sandbox-toggle-btn--no') : ''}`}
                            onClick={() => setSandboxAnswer(card.label, behavior, false)}
                            style={{ padding: '3px 8px', fontSize: '10px' }}
                          >
                            NO
                          </button>
                          {cellDone(behavior) && (
                            <button className="watch-it-btn" onClick={() => triggerWatchIt(card.label)} style={{ padding: '3px 6px', fontSize: '9px' }}>👀</button>
                          )}
                        </div>
                      </td>
                    ))}
                  </div>
                );
              })}

              <div className="physics-stage-viewport">
                <div className="physics-floor" />
                <div style={{ position: 'absolute', top: '10px', left: '10px', fontSize: '10px', color: 'var(--text-muted-lavender)' }}>
                  Demo Arena: {growingCard ? `${growingCard} — filling to ${toImproperNumerator(sandboxData.find(c => c.label === growingCard).whole, sandboxData.find(c => c.label === growingCard).numerator, sandboxData.find(c => c.label === growingCard).denominator)}/${sandboxData.find(c => c.label === growingCard).denominator}` : 'Click the Eye 👀 icon to test'}
                </div>
                {growingCard && (
                  <div
                    key={growTrigger}
                    style={{
                      position: 'absolute',
                      bottom: '4px',
                      left: '80px',
                      width: '36px',
                      backgroundColor: sandboxData.find(c => c.label === growingCard)?.color || '#ffbe1a',
                      borderRadius: '4px 4px 0 0',
                      animation: 'growBar 1.2s ease-out forwards',
                      '--bar-final-height': `${Math.min(140, toImproperNumerator(sandboxData.find(c => c.label === growingCard).whole, sandboxData.find(c => c.label === growingCard).numerator, sandboxData.find(c => c.label === growingCard).denominator) * 8)}px`
                    }}
                  />
                )}
              </div>
            </div>

            {stationDFullyAnswered && !completedStations[3] && (
              <div className="hint-fact-pill" style={{ alignSelf: 'center', marginTop: '8px' }}>
                Some answers aren't quite right yet — check the YES/NO buttons above and try again!
              </div>
            )}

            <Mascot mood="happy" bubble="An improper numerator is even if it divides exactly by 2 — try the maths for each card!" />
          </div>
        )}

      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px' }}>
        <button className="btn-nav-outline" onClick={() => { if (station > 0) setStation(prev => prev - 1); }} disabled={station === 0}>
          🠔 Previous Station
        </button>

        {station < 3 ? (
          <button className="btn-nav-outline" onClick={() => setStation(prev => prev + 1)}>
            Next Station ➔
          </button>
        ) : (
          <button
            className="btn-gold"
            onClick={onNext}
            disabled={!completedStations[3]}
            style={{ padding: '12px 28px', fontSize: '15px', opacity: completedStations[3] ? 1 : 0.5, cursor: completedStations[3] ? 'pointer' : 'not-allowed' }}
          >
            Begin Challenge Game! ➔
          </button>
        )}
      </div>
    </div>
  );
}
