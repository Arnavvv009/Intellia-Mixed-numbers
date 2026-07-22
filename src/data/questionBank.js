// ================= WORLD REFERENCE MIXED NUMBERS =================
// Each world uses one primary mixed number its questions revolve around
// (parallel to WORLD_DATASETS in the bar-graph / time modules).

export const WORLD_DATASETS = {
  0: { label: 'Pizza Party Cove', whole: 2, numerator: 3, denominator: 4 },
  1: { label: 'Chocolate Bar Factory', whole: 3, numerator: 5, denominator: 8 },
  2: { label: 'Improper Fraction Island', whole: 2, numerator: 3, denominator: 4 },
  3: { label: 'Number Line Harbor', whole: 4, numerator: 1, denominator: 3 },
  4: { label: 'Recipe Kitchen', whole: 1, numerator: 1, denominator: 4 },
  5: { label: 'Fabric & Ribbon Market', whole: 3, numerator: 3, denominator: 4 },
  6: { label: 'Fraction Comparison Arena', whole: 2, numerator: 3, denominator: 4 },
  7: { label: 'Simplify & Equivalent Bay', whole: 2, numerator: 4, denominator: 8 },
  8: { label: 'Word Problem Workshop', whole: 2, numerator: 1, denominator: 2 },
  9: { label: 'Mystery Fraction Detective', whole: 3, numerator: 4, denominator: 5 },
};

export const questionBank = [
  // ================= WORLD 0: PIZZA PARTY COVE (Easy — reading mixed numbers) =================
  {
    id: "Q0_001", type: "read_mixed", world: 0, difficulty: 1,
    questionText: "Robo has 1 whole pizza and 2 out of 4 slices of another. What mixed number is this?",
    visual: "fraction_bar", mixedWhole: 1, mixedNum: 2, mixedDen: 4,
    options: ["1 2/4", "2 1/4", "1 1/2", "4 1/2"], correctAnswer: "1 2/4",
    hint1: "Count the complete pizzas first, then look at the leftover slices.",
    hint2: "1 whole pizza, plus 2 out of 4 slices from the second one.",
    explanation: "1 whole pizza plus 2/4 of another pizza is written as the mixed number 1 2/4."
  },
  {
    id: "Q0_002", type: "read_mixed", world: 0, difficulty: 1,
    questionText: "What mixed number is shown here?",
    visual: "fraction_bar", mixedWhole: 3, mixedNum: 1, mixedDen: 2,
    options: ["3 1/2", "2 1/2", "3 1/4", "1 3/2"], correctAnswer: "3 1/2",
    hint1: "Count the full units, then look at how much of the last one is shaded.",
    hint2: "3 complete units, plus half of one more.",
    explanation: "3 whole units plus 1/2 of another is the mixed number 3 1/2."
  },
  {
    id: "Q0_003", type: "part_identify", world: 0, difficulty: 1,
    questionText: "In the mixed number 4¾, what does the '4' represent?",
    visual: "part_highlight", dataset: 0, highlightPart: "whole",
    options: ["Whole number part", "Numerator", "Denominator", "Improper fraction"], correctAnswer: "Whole number part",
    hint1: "Look at where the '4' sits compared to the fraction ¾.",
    hint2: "It's the counting number BEFORE the fraction.",
    explanation: "The '4' comes before the fraction, so it's the whole number part — 4 complete units."
  },
  {
    id: "Q0_004", type: "part_identify", world: 0, difficulty: 1,
    questionText: "In the mixed number 2⅗, what does the denominator (5) tell you?",
    visual: "part_highlight", dataset: 0, highlightPart: "fraction",
    options: ["How many equal parts make one whole", "How many parts you have", "The whole number count", "Nothing important"], correctAnswer: "How many equal parts make one whole",
    hint1: "The denominator is the BOTTOM number of a fraction.",
    hint2: "It tells you how many equal slices one whole is divided into.",
    explanation: "The denominator (5) shows that one whole is divided into 5 equal parts."
  },
  {
    id: "Q0_005", type: "true_false", world: 0, difficulty: 1,
    questionText: "True or False: In a mixed number, the fraction part must always be less than 1 whole.",
    visual: "fraction_bar", mixedWhole: 2, mixedNum: 3, mixedDen: 4,
    options: ["True", "False", "Sometimes", "Never"], correctAnswer: "True",
    hint1: "Think about what makes the fraction part 'proper'.",
    hint2: "If the fraction part reached a whole, it would just become another whole number!",
    explanation: "TRUE. The fraction part of a mixed number is always a proper fraction, less than 1 whole."
  },
  {
    id: "Q0_006", type: "read_mixed", world: 0, difficulty: 1,
    questionText: "What mixed number is shown here?",
    visual: "fraction_bar", mixedWhole: 2, mixedNum: 3, mixedDen: 5,
    options: ["2 3/5", "3 2/5", "2 2/5", "5 3/2"], correctAnswer: "2 3/5",
    hint1: "Count the full units first.",
    hint2: "2 complete units, plus 3 out of 5 parts of the next one.",
    explanation: "2 whole units plus 3/5 of another is the mixed number 2 3/5."
  },

  // ================= WORLD 1: CHOCOLATE BAR FACTORY (Easy-Med — identifying parts) =================
  {
    id: "Q1_001", type: "part_identify", world: 1, difficulty: 2,
    questionText: "Which part of 3⅝ is the NUMERATOR?",
    visual: "fraction_bar", mixedWhole: 3, mixedNum: 5, mixedDen: 8,
    options: [5, 8, 3, "3⅝"], correctAnswer: 5,
    hint1: "The numerator is the TOP number of the fraction.",
    hint2: "In ⅝, the numerator is 5.",
    explanation: "The numerator is the top number of the fraction — in 3⅝ that's 5."
  },
  {
    id: "Q1_002", type: "part_identify", world: 1, difficulty: 2,
    questionText: "Which part of 3⅝ is the DENOMINATOR?",
    visual: "fraction_bar", mixedWhole: 3, mixedNum: 5, mixedDen: 8,
    options: [8, 5, 3, "⅝"], correctAnswer: 8,
    hint1: "The denominator is the BOTTOM number of the fraction.",
    hint2: "In ⅝, the denominator is 8.",
    explanation: "The denominator is the bottom number of the fraction — in 3⅝ that's 8."
  },
  {
    id: "Q1_003", type: "part_identify", world: 1, difficulty: 1,
    questionText: "Which part of 3⅝ is the WHOLE NUMBER?",
    visual: "fraction_bar", mixedWhole: 3, mixedNum: 5, mixedDen: 8,
    options: [3, 5, 8, "⅝"], correctAnswer: 3,
    hint1: "The whole number comes before the fraction.",
    hint2: "It's the number counting complete units.",
    explanation: "The whole number part of 3⅝ is 3."
  },
  {
    id: "Q1_004", type: "true_false", world: 1, difficulty: 2,
    questionText: "True or False: The numerator of a proper fraction is always smaller than the denominator.",
    visual: "fraction_bar", mixedWhole: 1, mixedNum: 3, mixedDen: 4,
    options: ["True", "False", "Sometimes", "Never"], correctAnswer: "True",
    hint1: "Think about what makes a fraction 'proper' rather than 'improper'.",
    hint2: "If the numerator were equal to or bigger than the denominator, it wouldn't be proper anymore.",
    explanation: "TRUE. A proper fraction always has a numerator smaller than its denominator."
  },
  {
    id: "Q1_005", type: "part_identify", world: 1, difficulty: 2,
    questionText: "Is 5/8 a proper fraction?",
    visual: "fraction_bar", mixedWhole: 0, mixedNum: 5, mixedDen: 8,
    options: ["Yes, because 5 is less than 8", "No, because 5 is odd", "No, because 8 is even", "Cannot tell"], correctAnswer: "Yes, because 5 is less than 8",
    hint1: "Compare the numerator and the denominator.",
    hint2: "5 is smaller than 8, so it fits the rule for a proper fraction.",
    explanation: "Yes — since 5 is less than 8, 5/8 is a proper fraction."
  },
  {
    id: "Q1_006", type: "part_identify", world: 1, difficulty: 2,
    questionText: "What is the fraction part of the mixed number 1 7/8?",
    visual: "fraction_bar", mixedWhole: 1, mixedNum: 7, mixedDen: 8,
    options: ["7/8", "1/8", "8/7", "1/7"], correctAnswer: "7/8",
    hint1: "The fraction part comes after the whole number.",
    hint2: "In 1 7/8, the fraction is 7/8.",
    explanation: "The fraction part of 1 7/8 is 7/8."
  },

  // ================= WORLD 2: IMPROPER FRACTION ISLAND (Medium — conversion) =================
  {
    id: "Q2_001", type: "convert_improper", world: 2, difficulty: 3,
    questionText: "Convert 2¾ to an improper fraction.",
    visual: "fraction_bar", mixedWhole: 2, mixedNum: 3, mixedDen: 4, highlightPart: "improper",
    options: ["11/4", "9/4", "10/4", "6/4"], correctAnswer: "11/4",
    hint1: "Multiply the whole number by the denominator, then add the numerator.",
    hint2: "2 x 4 = 8, then 8 + 3 = 11.",
    explanation: "2 x 4 = 8, plus 3 = 11, so 2¾ = 11/4."
  },
  {
    id: "Q2_002", type: "convert_improper", world: 2, difficulty: 3,
    questionText: "Convert 3½ to an improper fraction.",
    visual: "fraction_bar", mixedWhole: 3, mixedNum: 1, mixedDen: 2, highlightPart: "improper",
    options: ["7/2", "6/2", "8/2", "5/2"], correctAnswer: "7/2",
    hint1: "Multiply the whole number by the denominator, then add the numerator.",
    hint2: "3 x 2 = 6, then 6 + 1 = 7.",
    explanation: "3 x 2 = 6, plus 1 = 7, so 3½ = 7/2."
  },
  {
    id: "Q2_003", type: "convert_mixed", world: 2, difficulty: 3,
    questionText: "Convert 11/4 back into a mixed number.",
    visual: "concept_badge", badgeEmoji: "🔢", badgeText: "11/4",
    options: ["2¾", "3¼", "2½", "1¾"], correctAnswer: "2¾",
    hint1: "Divide the numerator by the denominator to find the whole number.",
    hint2: "11 ÷ 4 = 2 remainder 3, so the fraction part is ¾.",
    explanation: "11 ÷ 4 = 2 remainder 3, so 11/4 = 2¾."
  },
  {
    id: "Q2_004", type: "convert_mixed", world: 2, difficulty: 3,
    questionText: "Convert 13/5 into a mixed number.",
    visual: "concept_badge", badgeEmoji: "🔢", badgeText: "13/5",
    options: ["2⅗", "3⅖", "1⅗", "2⅘"], correctAnswer: "2⅗",
    hint1: "Divide the numerator by the denominator.",
    hint2: "13 ÷ 5 = 2 remainder 3, so the fraction part is ⅗.",
    explanation: "13 ÷ 5 = 2 remainder 3, so 13/5 = 2⅗."
  },
  {
    id: "Q2_005", type: "convert_improper", world: 2, difficulty: 3,
    questionText: "What is 1⅝ as an improper fraction?",
    visual: "fraction_bar", mixedWhole: 1, mixedNum: 5, mixedDen: 8, highlightPart: "improper",
    options: ["13/8", "9/8", "14/8", "12/8"], correctAnswer: "13/8",
    hint1: "Multiply the whole number by the denominator, then add the numerator.",
    hint2: "1 x 8 = 8, then 8 + 5 = 13.",
    explanation: "1 x 8 = 8, plus 5 = 13, so 1⅝ = 13/8."
  },
  {
    id: "Q2_006", type: "convert_improper", world: 2, difficulty: 2,
    questionText: "What whole number do you multiply by the denominator FIRST when converting a mixed number to improper form?",
    visual: "concept_badge", badgeEmoji: "✖️", badgeText: "whole × denom",
    options: ["The whole number part", "The numerator", "The denominator itself", "None, just add"], correctAnswer: "The whole number part",
    hint1: "Think about the very first step of the conversion rule.",
    hint2: "You always start by multiplying the whole number by the denominator.",
    explanation: "The first step is multiplying the whole number part by the denominator."
  },

  // ================= WORLD 3: NUMBER LINE HARBOR (Medium — placing & comparing) =================
  {
    id: "Q3_001", type: "numberline", world: 3, difficulty: 2,
    questionText: "Between which two whole numbers does 4⅓ sit on a number line?",
    visual: "fraction_bar", mixedWhole: 4, mixedNum: 1, mixedDen: 3, highlightPart: "numberline",
    options: ["4 and 5", "3 and 4", "4 and 6", "1 and 3"], correctAnswer: "4 and 5",
    hint1: "Look at the whole number part of 4⅓.",
    hint2: "It must sit between 4 and the next whole number, 5.",
    explanation: "Since the whole number part is 4, 4⅓ sits between 4 and 5."
  },
  {
    id: "Q3_002", type: "compare", world: 3, difficulty: 3,
    questionText: "Which mixed number is CLOSER to 3: 3¼ or 3¾?",
    visual: "concept_badge", badgeEmoji: "📏", badgeText: "3¼ vs 3¾",
    options: ["3¼", "3¾", "Exactly the same", "Cannot tell"], correctAnswer: "3¼",
    hint1: "Think about how far past 3 each fraction part reaches.",
    hint2: "¼ is a smaller distance past 3 than ¾ is.",
    explanation: "3¼ is only a quarter past 3, while 3¾ is three-quarters past 3, so 3¼ is closer."
  },
  {
    id: "Q3_003", type: "compare", world: 3, difficulty: 2,
    questionText: "Which is greater: 2¾ or 2½?",
    visual: "concept_badge", badgeEmoji: "⚖️", badgeText: "2¾ vs 2½",
    options: ["2¾", "2½", "They are equal", "Cannot tell"], correctAnswer: "2¾",
    hint1: "Both have the same whole number, so compare the fractions.",
    hint2: "¾ is greater than ½.",
    explanation: "Since both share whole number 2, and ¾ is greater than ½, 2¾ is the greater number."
  },
  {
    id: "Q3_004", type: "numberline", world: 3, difficulty: 2,
    questionText: "Which mixed number sits exactly halfway between 5 and 6?",
    visual: "concept_badge", badgeEmoji: "📏", badgeText: "5 __ 6",
    options: ["5½", "5¼", "5¾", "6½"], correctAnswer: "5½",
    hint1: "Halfway between two whole numbers means the fraction part is ½.",
    hint2: "5 plus one half is 5½.",
    explanation: "Halfway between 5 and 6 is 5½."
  },
  {
    id: "Q3_005", type: "compare", world: 3, difficulty: 2,
    questionText: "Is 6¼ greater than or less than 6¾?",
    visual: "concept_badge", badgeEmoji: "⚖️", badgeText: "6¼ vs 6¾",
    options: ["Less than", "Greater than", "Equal to", "Cannot tell"], correctAnswer: "Less than",
    hint1: "Compare the fraction parts since the whole numbers are the same.",
    hint2: "¼ is smaller than ¾.",
    explanation: "6¼ is less than 6¾ because ¼ is smaller than ¾."
  },
  {
    id: "Q3_006", type: "compare", world: 3, difficulty: 2,
    questionText: "Which is smaller: 7⅛ or 7⅞?",
    visual: "concept_badge", badgeEmoji: "⚖️", badgeText: "7⅛ vs 7⅞",
    options: ["7⅛", "7⅞", "Equal", "Cannot tell"], correctAnswer: "7⅛",
    hint1: "Compare the fraction parts.",
    hint2: "⅛ is much smaller than ⅞.",
    explanation: "7⅛ is smaller because ⅛ is a much smaller fraction than ⅞."
  },

  // ================= WORLD 4: RECIPE KITCHEN (Med-Hard — adding mixed numbers) =================
  {
    id: "Q4_001", type: "add_mixed", world: 4, difficulty: 3,
    questionText: "1¼ + 2¼ = ?",
    visual: "concept_badge", badgeEmoji: "🍰", badgeText: "1¼ + 2¼",
    options: ["3½", "3¼", "4¼", "3¾"], correctAnswer: "3½",
    hint1: "Add the whole numbers, then add the fractions.",
    hint2: "1 + 2 = 3, and ¼ + ¼ = ½.",
    explanation: "1 + 2 = 3 wholes, and ¼ + ¼ = ½, giving 3½."
  },
  {
    id: "Q4_002", type: "add_mixed", world: 4, difficulty: 3,
    questionText: "2⅓ + 1⅓ = ?",
    visual: "concept_badge", badgeEmoji: "🍰", badgeText: "2⅓ + 1⅓",
    options: ["3⅔", "4⅓", "3⅓", "4⅔"], correctAnswer: "3⅔",
    hint1: "Add the whole numbers, then add the fractions.",
    hint2: "2 + 1 = 3, and ⅓ + ⅓ = ⅔.",
    explanation: "2 + 1 = 3 wholes, and ⅓ + ⅓ = ⅔, giving 3⅔."
  },
  {
    id: "Q4_003", type: "add_mixed", world: 4, difficulty: 4,
    questionText: "1½ + 1½ = ?",
    visual: "concept_badge", badgeEmoji: "🍰", badgeText: "1½ + 1½",
    options: ["3", "2½", "3½", "2"], correctAnswer: "3",
    hint1: "Add the whole numbers, then add the fractions — watch out, the fractions make a new whole!",
    hint2: "½ + ½ = 1 whole, so add that extra whole to 1 + 1.",
    explanation: "1 + 1 = 2, and ½ + ½ = 1 more whole, so the total is 2 + 1 = 3."
  },
  {
    id: "Q4_004", type: "add_mixed", world: 4, difficulty: 4,
    questionText: "2¼ + 1¾ = ?",
    visual: "concept_badge", badgeEmoji: "🍰", badgeText: "2¼ + 1¾",
    options: ["4", "3¾", "4¼", "3½"], correctAnswer: "4",
    hint1: "Add the fractions first — do they make a new whole?",
    hint2: "¼ + ¾ = 1 whole, so add that to 2 + 1.",
    explanation: "¼ + ¾ = 1 whole, so 2 + 1 + 1 = 4."
  },
  {
    id: "Q4_005", type: "add_mixed", world: 4, difficulty: 3,
    questionText: "3⅖ + 2⅕ = ?",
    visual: "concept_badge", badgeEmoji: "🍰", badgeText: "3⅖ + 2⅕",
    options: ["5⅗", "6⅕", "5⅕", "4⅗"], correctAnswer: "5⅗",
    hint1: "Add the whole numbers, then add the fractions.",
    hint2: "3 + 2 = 5, and ⅖ + ⅕ = ⅗.",
    explanation: "3 + 2 = 5 wholes, and ⅖ + ⅕ = ⅗, giving 5⅗."
  },
  {
    id: "Q4_006", type: "add_mixed", world: 4, difficulty: 4,
    questionText: "1⅝ + 2⅛ = ?",
    visual: "concept_badge", badgeEmoji: "🍰", badgeText: "1⅝ + 2⅛",
    options: ["3¾", "3⅝", "4¼", "3⅞"], correctAnswer: "3¾",
    hint1: "Add the whole numbers, then add the fractions.",
    hint2: "1 + 2 = 3, and ⅝ + ⅛ = ⅞... wait, check again: ⅝ + ⅛ = 6/8 = ¾.",
    explanation: "1 + 2 = 3 wholes, and ⅝ + ⅛ = 6/8 = ¾, giving 3¾."
  },

  // ================= WORLD 5: FABRIC & RIBBON MARKET (Medium — subtracting mixed numbers) =================
  {
    id: "Q5_001", type: "subtract_mixed", world: 5, difficulty: 3,
    questionText: "3¾ − 1¼ = ?",
    visual: "concept_badge", badgeEmoji: "✂️", badgeText: "3¾ − 1¼",
    options: ["2½", "2¼", "2¾", "1½"], correctAnswer: "2½",
    hint1: "Subtract the whole numbers, then subtract the fractions.",
    hint2: "3 - 1 = 2, and ¾ - ¼ = ½.",
    explanation: "3 - 1 = 2, and ¾ - ¼ = ½, giving 2½."
  },
  {
    id: "Q5_002", type: "subtract_mixed", world: 5, difficulty: 3,
    questionText: "4⅔ − 2⅓ = ?",
    visual: "concept_badge", badgeEmoji: "✂️", badgeText: "4⅔ − 2⅓",
    options: ["2⅓", "2⅔", "3⅓", "1⅔"], correctAnswer: "2⅓",
    hint1: "Subtract the whole numbers, then subtract the fractions.",
    hint2: "4 - 2 = 2, and ⅔ - ⅓ = ⅓.",
    explanation: "4 - 2 = 2, and ⅔ - ⅓ = ⅓, giving 2⅓."
  },
  {
    id: "Q5_003", type: "subtract_mixed", world: 5, difficulty: 2,
    questionText: "5½ − 2½ = ?",
    visual: "concept_badge", badgeEmoji: "✂️", badgeText: "5½ − 2½",
    options: ["3", "3½", "2½", "4"], correctAnswer: "3",
    hint1: "Subtract the whole numbers, then subtract the fractions.",
    hint2: "5 - 2 = 3, and ½ - ½ = 0.",
    explanation: "5 - 2 = 3, and ½ - ½ = 0, giving exactly 3."
  },
  {
    id: "Q5_004", type: "subtract_mixed", world: 5, difficulty: 3,
    questionText: "6⅞ − 3⅛ = ?",
    visual: "concept_badge", badgeEmoji: "✂️", badgeText: "6⅞ − 3⅛",
    options: ["3¾", "3⅞", "4", "3⅝"], correctAnswer: "3¾",
    hint1: "Subtract the whole numbers, then subtract the fractions.",
    hint2: "6 - 3 = 3, and ⅞ - ⅛ = 6/8 = ¾.",
    explanation: "6 - 3 = 3, and ⅞ - ⅛ = ¾, giving 3¾."
  },
  {
    id: "Q5_005", type: "subtract_mixed", world: 5, difficulty: 3,
    questionText: "A ribbon is 5⅗ metres long. Robo cuts off 2⅕ metres. How much is left?",
    visual: "concept_badge", badgeEmoji: "🎀", badgeText: "5⅗ − 2⅕",
    options: ["3⅖", "3⅗", "2⅖", "3"], correctAnswer: "3⅖",
    hint1: "Subtract the whole numbers, then subtract the fractions.",
    hint2: "5 - 2 = 3, and ⅗ - ⅕ = ⅖.",
    explanation: "5 - 2 = 3, and ⅗ - ⅕ = ⅖, giving 3⅖ metres left."
  },
  {
    id: "Q5_006", type: "subtract_mixed", world: 5, difficulty: 2,
    questionText: "7¼ − 4¼ = ?",
    visual: "concept_badge", badgeEmoji: "✂️", badgeText: "7¼ − 4¼",
    options: ["3", "3¼", "3½", "2¾"], correctAnswer: "3",
    hint1: "Subtract the whole numbers, then subtract the fractions.",
    hint2: "7 - 4 = 3, and ¼ - ¼ = 0.",
    explanation: "7 - 4 = 3, and ¼ - ¼ = 0, giving exactly 3."
  },

  // ================= WORLD 6: FRACTION COMPARISON ARENA (Hard — comparing/ordering) =================
  {
    id: "Q6_001", type: "compare", world: 6, difficulty: 4,
    questionText: "Which is greater: 2¾ or 11/4?",
    visual: "concept_badge", badgeEmoji: "⚖️", badgeText: "2¾ vs 11/4",
    options: ["They are equal", "2¾ is greater", "11/4 is greater", "Cannot tell"], correctAnswer: "They are equal",
    hint1: "Try converting 2¾ into an improper fraction to compare fairly.",
    hint2: "2 x 4 + 3 = 11, so 2¾ = 11/4.",
    explanation: "2¾ converts exactly to 11/4, so they are equal."
  },
  {
    id: "Q6_002", type: "order", world: 6, difficulty: 4,
    questionText: "Order from SMALLEST to LARGEST: 3½, 2¾, 3¼",
    visual: "concept_badge", badgeEmoji: "📊", badgeText: "3½ · 2¾ · 3¼",
    options: ["2¾, 3¼, 3½", "3½, 3¼, 2¾", "2¾, 3½, 3¼", "3¼, 2¾, 3½"], correctAnswer: "2¾, 3¼, 3½",
    hint1: "Start by comparing whole numbers: 2¾ has the smallest whole number.",
    hint2: "Between 3¼ and 3½, ¼ is smaller than ½.",
    explanation: "2¾ (whole=2) is smallest; then between the 3s, 3¼ comes before 3½."
  },
  {
    id: "Q6_003", type: "compare", world: 6, difficulty: 4,
    questionText: "Which is greater: 4⅓ or 4⅜?",
    visual: "concept_badge", badgeEmoji: "⚖️", badgeText: "4⅓ vs 4⅜",
    options: ["4⅜", "4⅓", "Equal", "Cannot tell"], correctAnswer: "4⅜",
    hint1: "Compare ⅓ and ⅜ — try thinking of them as decimals.",
    hint2: "⅓ is about 0.33, and ⅜ is 0.375, so ⅜ is bigger.",
    explanation: "⅜ (0.375) is slightly bigger than ⅓ (0.333), so 4⅜ is the greater number."
  },
  {
    id: "Q6_004", type: "convert_improper", world: 6, difficulty: 3,
    questionText: "Which improper fraction equals 3⅖?",
    visual: "fraction_bar", mixedWhole: 3, mixedNum: 2, mixedDen: 5, highlightPart: "improper",
    options: ["17/5", "16/5", "15/5", "18/5"], correctAnswer: "17/5",
    hint1: "Multiply the whole number by the denominator, then add the numerator.",
    hint2: "3 x 5 = 15, then 15 + 2 = 17.",
    explanation: "3 x 5 = 15, plus 2 = 17, so 3⅖ = 17/5."
  },
  {
    id: "Q6_005", type: "compare", world: 6, difficulty: 3,
    questionText: "Is 9/4 greater than, less than, or equal to 2¼?",
    visual: "concept_badge", badgeEmoji: "⚖️", badgeText: "9/4 vs 2¼",
    options: ["Equal to", "Greater than", "Less than", "Cannot tell"], correctAnswer: "Equal to",
    hint1: "Try converting 2¼ into an improper fraction.",
    hint2: "2 x 4 + 1 = 9, so 2¼ = 9/4.",
    explanation: "2¼ converts exactly to 9/4, so they are equal."
  },
  {
    id: "Q6_006", type: "order", world: 6, difficulty: 4,
    questionText: "Order from LARGEST to SMALLEST: 5⅛, 5¾, 5½",
    visual: "concept_badge", badgeEmoji: "📊", badgeText: "5⅛ · 5¾ · 5½",
    options: ["5¾, 5½, 5⅛", "5⅛, 5½, 5¾", "5½, 5¾, 5⅛", "5¾, 5⅛, 5½"], correctAnswer: "5¾, 5½, 5⅛",
    hint1: "All share whole number 5, so compare the fractions only.",
    hint2: "¾ is biggest, then ½, then ⅛ is smallest.",
    explanation: "Comparing fractions: ¾ > ½ > ⅛, so the order is 5¾, 5½, 5⅛."
  },

  // ================= WORLD 7: SIMPLIFY & EQUIVALENT BAY (Hard — simplifying) =================
  {
    id: "Q7_001", type: "simplify", world: 7, difficulty: 3,
    questionText: "Simplify the fraction part of 2⁴⁄₈.",
    visual: "fraction_bar", mixedWhole: 2, mixedNum: 4, mixedDen: 8,
    options: ["2½", "2¼", "2⅜", "2⅛"], correctAnswer: "2½",
    hint1: "Find a number that divides evenly into both 4 and 8.",
    hint2: "4/8 divided by 4 on top and bottom gives 1/2.",
    explanation: "4/8 simplifies to 1/2 (dividing both by 4), so 2⁴⁄₈ = 2½."
  },
  {
    id: "Q7_002", type: "simplify", world: 7, difficulty: 4,
    questionText: "Simplify 3⁶⁄₉.",
    visual: "fraction_bar", mixedWhole: 3, mixedNum: 6, mixedDen: 9,
    options: ["3⅔", "3⅓", "3¾", "3⅗"], correctAnswer: "3⅔",
    hint1: "Find a number that divides evenly into both 6 and 9.",
    hint2: "6/9 divided by 3 on top and bottom gives 2/3.",
    explanation: "6/9 simplifies to 2/3 (dividing both by 3), so 3⁶⁄₉ = 3⅔."
  },
  {
    id: "Q7_003", type: "simplify", world: 7, difficulty: 3,
    questionText: "Is 2⅔ the same as 2⁴⁄₆ in simplest form?",
    visual: "concept_badge", badgeEmoji: "🟰", badgeText: "2⅔ = 2⁴⁄₆?",
    options: ["Yes", "No", "Cannot tell", "Only sometimes"], correctAnswer: "Yes",
    hint1: "Try simplifying 4/6.",
    hint2: "4/6 divided by 2 on top and bottom gives 2/3.",
    explanation: "4/6 simplifies to 2/3, so 2⁴⁄₆ is exactly the same as 2⅔."
  },
  {
    id: "Q7_004", type: "equivalent", world: 7, difficulty: 3,
    questionText: "Which fraction is equivalent to ½?",
    visual: "concept_badge", badgeEmoji: "🟰", badgeText: "1/2 = ?",
    options: ["4/8", "3/8", "2/5", "5/8"], correctAnswer: "4/8",
    hint1: "Multiply both the numerator and denominator of ½ by the same number.",
    hint2: "1 x 4 = 4, and 2 x 4 = 8.",
    explanation: "Multiplying top and bottom of ½ by 4 gives 4/8, an equivalent fraction."
  },
  {
    id: "Q7_005", type: "simplify", world: 7, difficulty: 3,
    questionText: "Simplify 4²⁄₁₀.",
    visual: "fraction_bar", mixedWhole: 4, mixedNum: 2, mixedDen: 10,
    options: ["4⅕", "4⅖", "4½", "4⅒"], correctAnswer: "4⅕",
    hint1: "Find a number that divides evenly into both 2 and 10.",
    hint2: "2/10 divided by 2 on top and bottom gives 1/5.",
    explanation: "2/10 simplifies to 1/5 (dividing both by 2), so 4²⁄₁₀ = 4⅕."
  },
  {
    id: "Q7_006", type: "simplify", world: 7, difficulty: 4,
    questionText: "Which of these mixed numbers is NOT in simplest form?",
    visual: "concept_badge", badgeEmoji: "🔍", badgeText: "Find the odd one",
    options: ["3²⁄₄", "2⅓", "1¾", "5⅝"], correctAnswer: "3²⁄₄",
    hint1: "Check if the numerator and denominator of each fraction share a common factor.",
    hint2: "2/4 can still be simplified — both 2 and 4 divide by 2.",
    explanation: "2/4 simplifies further to 1/2, so 3²⁄₄ is not in simplest form."
  },

  // ================= WORLD 8: WORD PROBLEM WORKSHOP (Hard — real life) =================
  {
    id: "Q8_001", type: "word_problem", world: 8, difficulty: 3,
    questionText: "A recipe needs 2½ cups of flour, but Robo doubles the recipe by adding another 2½ cups. How much flour in total?",
    visual: "concept_badge", badgeEmoji: "🥣", badgeText: "2½ + 2½",
    options: ["5 cups", "4½ cups", "5½ cups", "4 cups"], correctAnswer: "5 cups",
    hint1: "Add the two amounts of flour together.",
    hint2: "2½ + 2½ = 5.",
    explanation: "2½ + 2½ = 5 cups of flour in total."
  },
  {
    id: "Q8_002", type: "word_problem", world: 8, difficulty: 3,
    questionText: "Mia ran 3¼ km on Monday and 2¾ km on Tuesday. How far did she run in total?",
    visual: "concept_badge", badgeEmoji: "🏃", badgeText: "3¼ + 2¾",
    options: ["6 km", "5¾ km", "6¼ km", "5½ km"], correctAnswer: "6 km",
    hint1: "Add the fractions first — do they make a new whole?",
    hint2: "¼ + ¾ = 1 whole, so add that to 3 + 2.",
    explanation: "¼ + ¾ = 1 whole, so 3 + 2 + 1 = 6 km in total."
  },
  {
    id: "Q8_003", type: "word_problem", world: 8, difficulty: 3,
    questionText: "A rope is 8½ m long. Robo cuts off 3¼ m. How much rope is left?",
    visual: "concept_badge", badgeEmoji: "🪢", badgeText: "8½ − 3¼",
    options: ["5¼ m", "5½ m", "5 m", "4¾ m"], correctAnswer: "5¼ m",
    hint1: "Subtract the whole numbers, then subtract the fractions.",
    hint2: "8 - 3 = 5, and ½ - ¼ = ¼.",
    explanation: "8 - 3 = 5, and ½ - ¼ = ¼, so 5¼ m of rope is left."
  },
  {
    id: "Q8_004", type: "word_problem", world: 8, difficulty: 3,
    questionText: "A jug holds 1¾ litres. Two identical jugs together hold how much?",
    visual: "concept_badge", badgeEmoji: "🫙", badgeText: "1¾ + 1¾",
    options: ["3½ litres", "3¾ litres", "3¼ litres", "4 litres"], correctAnswer: "3½ litres",
    hint1: "Add 1¾ to itself.",
    hint2: "1 + 1 = 2, and ¾ + ¾ = 1½, so add that on.",
    explanation: "1¾ + 1¾ = 3½ litres."
  },
  {
    id: "Q8_005", type: "word_problem", world: 8, difficulty: 4,
    questionText: "Robo has 4⅔ chocolate bars and eats 1⅓ of a bar. How much chocolate is left?",
    visual: "concept_badge", badgeEmoji: "🍫", badgeText: "4⅔ − 1⅓",
    options: ["3⅓ bars", "3⅔ bars", "3 bars", "2⅔ bars"], correctAnswer: "3⅓ bars",
    hint1: "Subtract the whole numbers, then subtract the fractions.",
    hint2: "4 - 1 = 3, and ⅔ - ⅓ = ⅓.",
    explanation: "4 - 1 = 3, and ⅔ - ⅓ = ⅓, so 3⅓ bars of chocolate are left."
  },
  {
    id: "Q8_006", type: "word_problem", world: 8, difficulty: 4,
    questionText: "A baker uses 2⅜ kg of sugar for one cake and 1⅝ kg for another. How much sugar in total?",
    visual: "concept_badge", badgeEmoji: "🎂", badgeText: "2⅜ + 1⅝",
    options: ["4 kg", "3¾ kg", "4¼ kg", "3½ kg"], correctAnswer: "4 kg",
    hint1: "Add the fractions first — do they make a new whole?",
    hint2: "⅜ + ⅝ = 1 whole, so add that to 2 + 1.",
    explanation: "⅜ + ⅝ = 1 whole, so 2 + 1 + 1 = 4 kg of sugar in total."
  },

  // ================= WORLD 9: MYSTERY FRACTION DETECTIVE (Hardest — mixed & reverse reasoning) =================
  {
    id: "Q9_001", type: "reverse", world: 9, difficulty: 5,
    questionText: "A mixed number has a whole part of 3 and its improper fraction form is 19/5. What is the fraction part?",
    visual: "concept_badge", badgeEmoji: "🕵️", badgeText: "19/5, whole=3",
    options: ["⅘", "⅗", "⅖", "⅕"], correctAnswer: "⅘",
    hint1: "Work backwards: 3 wholes of fifths is 15 fifths.",
    hint2: "19 minus 15 leaves 4 fifths.",
    explanation: "3 x 5 = 15, and 19 - 15 = 4, so the fraction part is ⅘."
  },
  {
    id: "Q9_002", type: "reverse", world: 9, difficulty: 4,
    questionText: "If a mixed number's improper form is 23/6, what is the whole number part?",
    visual: "concept_badge", badgeEmoji: "🕵️", badgeText: "23/6",
    options: [3, 4, 2, 5], correctAnswer: 3,
    hint1: "Divide the numerator by the denominator.",
    hint2: "23 ÷ 6 = 3 remainder 5.",
    explanation: "23 ÷ 6 = 3 remainder 5, so the whole number part is 3."
  },
  {
    id: "Q9_003", type: "reverse", world: 9, difficulty: 5,
    questionText: "Two mixed numbers add up to exactly 6: one is 2⅗. What is the other?",
    visual: "concept_badge", badgeEmoji: "🕵️", badgeText: "2⅗ + ? = 6",
    options: ["3⅖", "3⅗", "4⅕", "2⅗"], correctAnswer: "3⅖",
    hint1: "Subtract 2⅗ from 6.",
    hint2: "6 - 2 = 4, then take away the extra ⅗.",
    explanation: "6 - 2⅗ = 3⅖, since 4 wholes minus ⅗ leaves 3 wholes and ⅖."
  },
  {
    id: "Q9_004", type: "reverse", world: 9, difficulty: 5,
    questionText: "A mixed number's fraction part is ⅚ and its improper numerator is 17. What is the whole number part?",
    visual: "concept_badge", badgeEmoji: "🕵️", badgeText: "num=17, frac=⅚",
    options: [2, 1, 3, 0], correctAnswer: 2,
    hint1: "17 = whole x 6 + 5. Work out the whole number.",
    hint2: "17 minus 5 is 12, and 12 divided by 6 is 2.",
    explanation: "17 - 5 = 12, and 12 ÷ 6 = 2, so the whole number part is 2."
  },
  {
    id: "Q9_005", type: "add_mixed", world: 9, difficulty: 4,
    questionText: "If 4⅜ is INCREASED by ⅝, what mixed number results?",
    visual: "concept_badge", badgeEmoji: "🕵️", badgeText: "4⅜ + ⅝",
    options: ["5", "4¾", "4⅞", "5⅛"], correctAnswer: "5",
    hint1: "Add the fractions first.",
    hint2: "⅜ + ⅝ = 1 whole, so add that to 4.",
    explanation: "⅜ + ⅝ = 1 whole, so 4⅜ + ⅝ = 5."
  },
  {
    id: "Q9_006", type: "compare", world: 9, difficulty: 4,
    questionText: "Which is bigger: the improper fraction 29/4, or the mixed number 7¼?",
    visual: "concept_badge", badgeEmoji: "⚖️", badgeText: "29/4 vs 7¼",
    options: ["They are equal", "29/4 is bigger", "7¼ is bigger", "Cannot tell"], correctAnswer: "They are equal",
    hint1: "Convert 7¼ to an improper fraction to check.",
    hint2: "7 x 4 + 1 = 29.",
    explanation: "7 x 4 + 1 = 29, so 7¼ = 29/4 — they are equal."
  },
  {
    id: "Q9_007", type: "reverse", world: 9, difficulty: 5,
    questionText: "A mixed number's whole part doubled becomes 6, and its fraction part is ⅜. What was the ORIGINAL mixed number?",
    visual: "concept_badge", badgeEmoji: "🕵️", badgeText: "whole × 2 = 6",
    options: ["3⅜", "6⅜", "3¾", "2⅜"], correctAnswer: "3⅜",
    hint1: "If doubling the whole number gives 6, what was it originally?",
    hint2: "6 ÷ 2 = 3, and the fraction part stays the same.",
    explanation: "6 ÷ 2 = 3, so the original mixed number was 3⅜."
  },
];
