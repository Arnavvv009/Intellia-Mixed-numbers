// Core "anatomy" of a mixed number — parallel structure to clockData.js / graphData.js
// Each of the 4 parts is explored across Wonder / Story / Simulate / Play

export const MIXED_PARTS = {
  whole: {
    id: 'whole',
    name: 'Whole Number Part',
    emoji: '🍕',
    color: '#4A90D9',
    shortDesc: 'The number of COMPLETE wholes before the fraction',
    countLabel: 'Whole units',
    countValue: 2,
    subParts: ['Complete pizzas', 'Complete bars', 'Full units'],
    realWorldExamples: ['2 whole pizzas', '3 full chocolate bars', '1 whole ribbon'],
    funFact: 'The whole number part tells you how many COMPLETE groups you have before counting the leftover piece!',
    propertyDescription: 'A counting number showing complete units',
  },
  fraction: {
    id: 'fraction',
    name: 'Fraction Part',
    emoji: '🍰',
    color: '#FF8A50',
    shortDesc: 'The leftover piece, written as numerator over denominator',
    countLabel: 'Parts shaded',
    countValue: 3,
    subParts: ['Numerator (parts you have)', 'Denominator (parts in one whole)', 'Must be a PROPER fraction'],
    realWorldExamples: ['¾ of a pizza left', '⅝ of a chocolate bar', '⅓ of a ribbon'],
    funFact: 'In a mixed number, the fraction part is always PROPER — its numerator is smaller than its denominator!',
    propertyDescription: 'numerator / denominator, always less than 1 whole',
  },
  improper: {
    id: 'improper',
    name: 'Improper Fraction Form',
    emoji: '🔢',
    color: '#A78BFA',
    shortDesc: 'The same amount written as one single top-heavy fraction',
    countLabel: 'Total parts',
    countValue: 11,
    subParts: ['Multiply whole × denominator', 'Add the numerator', 'Keep the same denominator'],
    realWorldExamples: ['11/4 slices instead of 2¾ pizzas', '7/2 instead of 3½'],
    funFact: 'To convert: multiply the whole number by the denominator, then ADD the numerator — that becomes your new numerator!',
    propertyDescription: '(whole × denominator + numerator) / denominator',
  },
  numberline: {
    id: 'numberline',
    name: 'Number Line Position',
    emoji: '📏',
    color: '#34D399',
    shortDesc: 'Where the mixed number sits between two whole numbers',
    countLabel: 'Between',
    countValue: 2,
    subParts: ['Lower whole number', 'Fractional distance along', 'Upper whole number'],
    realWorldExamples: ['a ruler between 2cm and 3cm', 'a race between mile markers'],
    funFact: 'A mixed number ALWAYS sits somewhere between its whole number and the next whole number up!',
    propertyDescription: 'Sits between "whole" and "whole + 1" on a number line',
  },
};

export const PART_COMPARISON = [
  { part: 'Whole Number Part', role: 'Counts the complete units', mustBe: 'A whole counting number' },
  { part: 'Fraction Part', role: 'Shows the leftover proper fraction', mustBe: 'Numerator < Denominator' },
  { part: 'Improper Fraction Form', role: 'Same value as ONE fraction', mustBe: 'Numerator ≥ Denominator' },
  { part: 'Number Line Position', role: 'Shows where it sits between two wholes', mustBe: 'Between whole and whole+1' },
];

// Sample mixed number used throughout the module (story, simulate stations, quiz visuals)
export const SAMPLE_MIXED = {
  label: "Robo's Pizza",
  whole: 2,
  numerator: 3,
  denominator: 4,
};

// 4 sample mixed numbers used in Simulate stations A & B, parallel to CLOCK_SETS / DATASETS
export const MIXED_SETS = {
  pizza: { id: 'pizza', label: 'Pizza Slices', whole: 2, numerator: 3, denominator: 4 },
  chocolate: { id: 'chocolate', label: 'Chocolate Bar', whole: 1, numerator: 5, denominator: 8 },
  ribbon: { id: 'ribbon', label: 'Ribbon Length', whole: 3, numerator: 1, denominator: 3 },
  lemonade: { id: 'lemonade', label: 'Lemonade Jugs', whole: 1, numerator: 1, denominator: 2 },
};

// Convert a mixed number to its improper fraction numerator (denominator stays the same)
export function toImproperNumerator(whole, numerator, denominator) {
  return whole * denominator + numerator;
}

// Format a mixed number as a display string, e.g. "2¾"
const UNICODE_FRACTIONS = {
  '1/2': '½', '1/3': '⅓', '2/3': '⅔', '1/4': '¼', '3/4': '¾',
  '1/8': '⅛', '3/8': '⅜', '5/8': '⅝', '7/8': '⅞', '1/5': '⅕',
};
export function formatMixed(whole, numerator, denominator) {
  const key = `${numerator}/${denominator}`;
  const fracGlyph = UNICODE_FRACTIONS[key] || `${numerator}/${denominator}`;
  if (whole === 0) return fracGlyph;
  return `${whole}${fracGlyph}`;
}

// Cards used in the Simulate "Conversion Sandbox" station
export const MIXED_CARDS = [
  { label: '1½', whole: 1, numerator: 1, denominator: 2, color: '#4a90d9' },
  { label: '2¾', whole: 2, numerator: 3, denominator: 4, color: '#ff8a50' },
  { label: '3⅓', whole: 3, numerator: 1, denominator: 3, color: '#a78bfa' },
  { label: '1⅝', whole: 1, numerator: 5, denominator: 8, color: '#34d399' },
  { label: '4½', whole: 4, numerator: 1, denominator: 2, color: '#ffbe1a' },
];
