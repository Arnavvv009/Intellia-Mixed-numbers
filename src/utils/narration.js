import { say, ask, cheer, emphasize, think, celebrate, instruct } from './audio.js';

export function wonderNarration() {
  return [
    ask("Robo baked 2 whole pizzas for the party, plus 3 out of 4 slices from a third pizza. Robo's friend says that's the exact same amount as having 11 slices if every pizza were cut into quarters. Can 2 whole pizzas and part of a third one really be written as just ONE fraction?")
  ];
}

export function storySlideNarration(slideIndex) {
  const texts = [
    "Robo baked 2 whole pizzas for the party, plus 3 out of 4 slices from a third pizza. That's a MIXED NUMBER — a whole number and a fraction living together: 2¾.",
    "A mixed number has two parts: the WHOLE NUMBER part (2 complete pizzas) and the FRACTION part (¾ of a pizza). The fraction part is always PROPER — its numerator is smaller than its denominator.",
    "If we cut EVERY pizza into quarters, 2 whole pizzas becomes 8 quarter-slices (2 x 4), plus the 3 slices we already had makes 11 quarter-slices in total. That means 2¾ = 11/4 — an improper fraction!",
    "Since 2¾ has a whole number part of 2, it must sit somewhere between 2 and 3 on a number line — and because ¾ is close to a whole, it sits close to the 3, not the 2!"
  ];
  return [say(texts[slideIndex] || "")];
}

export function simulateStationNarration(stationIndex) {
  const texts = [
    "Welcome to the Mixed Number Spinner! Drag the model to spin it, and toggle highlights to explore the whole part, fraction part, improper form and number line.",
    "In the Fraction Value Reader, let's read the mixed numbers. Use the number pad to fill in the whole number, numerator and denominator.",
    "Let's match the mixed number parts. Match each description on the left with its correct part name on the right.",
    "Welcome to the Conversion Sandbox! Tell me YES or NO for each mixed number card, then click watch it to see it fill up!"
  ];
  return [instruct(texts[stationIndex] || "")];
}

export function praiseNarration() {
  const phrases = [
    "Excellent!",
    "Well done!",
    "Brilliant!",
    "You got it!",
    "Super smart!",
    "Great fractioning!"
  ];
  const random = phrases[Math.floor(Math.random() * phrases.length)];
  return [celebrate(random)];
}

export function reflectPromptNarration(promptText) {
  return [say("Time to reflect."), ask(promptText)];
}
