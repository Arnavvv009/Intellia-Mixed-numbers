import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import dotenv from 'dotenv';
import slugify from 'slugify';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { questionBank } from '../src/data/questionBank.js';
import { MIXED_SETS } from '../src/data/mixedNumberData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: '.env.local' });

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL_ID = 'eleven_multilingual_v2';
const API_KEY = process.env.VITE_ELEVENLABS_API_KEY || 'sk_0af55b573c54fe31387443150c45624fed865ccc914cd486';

const voiceSettings = {
  celebration: { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question: { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis: { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking: { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true }
};

// ---- Static UI narration (Wonder / Story / Simulate / Play / Reflect chrome) ----
const uiPhrases = [
  // Wonder Phase
  { text: "Robo baked 2 whole pizzas for the party, plus 3 out of 4 slices from a third pizza. That's a MIXED NUMBER — a whole number and a fraction living together: 2¾.", style: 'statement' },
  { text: "Robo baked 2 whole pizzas for the party, plus 3 out of 4 slices from a third pizza. Robo's friend says that's the exact same amount as having 11 slices if every pizza were cut into quarters. Can 2 whole pizzas and part of a third one really be written as just ONE fraction?", style: 'question' },
  { text: "Yes! 2¾ pizzas is the exact same amount as 11/4 pizzas. A mixed number and an improper fraction can describe the exact same quantity — just written differently. Let's explore how in the story.", style: 'celebration' },

  // Story Phase Slides (paragraph text only, matches on-screen body copy)
  { text: "Robo baked 2 whole pizzas for the party, plus 3 out of 4 slices from a third pizza. That's a MIXED NUMBER — a whole number and a fraction living together: 2¾.", style: 'statement' },
  { text: "A mixed number has two parts: the WHOLE NUMBER part (2 complete pizzas) and the FRACTION part (¾ of a pizza). The fraction part is always PROPER — its numerator is smaller than its denominator.", style: 'statement' },
  { text: "If we cut EVERY pizza into quarters, 2 whole pizzas becomes 8 quarter-slices (2 x 4), plus the 3 slices we already had makes 11 quarter-slices in total. That means 2¾ = 11/4 — an improper fraction!", style: 'statement' },
  { text: "Since 2¾ has a whole number part of 2, it must sit somewhere between 2 and 3 on a number line — and because ¾ is close to a whole, it sits close to the 3, not the 2!", style: 'statement' },

  // Simulate Phase Stations
  { text: "Welcome to the Mixed Number Spinner! Drag the model to spin it, and toggle highlights to explore the whole part, fraction part, improper form and number line.", style: 'instruction' },
  { text: "In the Fraction Value Reader, let's read the mixed numbers. Use the number pad to fill in the whole number, numerator and denominator.", style: 'instruction' },
  { text: "Let's match the mixed number parts. Match each description on the left with its correct part name on the right.", style: 'instruction' },
  { text: "Welcome to the Conversion Sandbox! Tell me YES or NO for each mixed number card, then click watch it to see it fill up!", style: 'instruction' },

  // Play Phase praises / feedback
  { text: "Excellent!", style: 'celebration' },
  { text: "Well done!", style: 'celebration' },
  { text: "Brilliant!", style: 'celebration' },
  { text: "You got it!", style: 'celebration' },
  { text: "Super smart!", style: 'celebration' },
  { text: "Great fractioning!", style: 'celebration' },
  { text: "Oh no! You have run out of hearts. Let's retry this world.", style: 'statement' },

  // Reflect Phase
  { text: "Amazing work! Let's reflect on everything you've learned about mixed numbers.", style: 'celebration' },
];

// ---- Mixed number labels spoken when switching sample sets in Simulate Phase ----
const mixedLabelPhrases = Object.values(MIXED_SETS).map(m => ({ text: m.label, style: 'statement' }));

// ---- Question Bank narration: question text + both hints (paragraph/question content only) ----
const questionPhrases = questionBank.flatMap(q => ([
  { text: q.questionText, style: 'question' },
  { text: q.hint1, style: 'thinking' },
  { text: q.hint2, style: 'thinking' },
]));

const phrases = [...uiPhrases, ...mixedLabelPhrases, ...questionPhrases];

const AUDIO_DIR = join(__dirname, '..', 'public', 'assets', 'audio');
const AUDIO_MAP_PATH = join(__dirname, '..', 'src', 'utils', 'audioMap.js');

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function generateAudio() {
  if (!API_KEY) {
    console.error('Error: VITE_ELEVENLABS_API_KEY not found in .env.local');
    process.exit(1);
  }

  if (!existsSync(AUDIO_DIR)) {
    await mkdir(AUDIO_DIR, { recursive: true });
  }

  const audioMap = {};

  for (let i = 0; i < phrases.length; i++) {
    const { text, style } = phrases[i];
    const settings = voiceSettings[style] || voiceSettings.statement;
    const slug = slugify(text.toLowerCase(), { replacement: '_', lower: true, strict: true });
    const filename = `${slug}_${i}.mp3`;
    const filePath = join(AUDIO_DIR, filename);

    try {
      console.log(`Generating ${i + 1}/${phrases.length}: "${text}" (${style})...`);

      const response = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'xi-api-key': API_KEY
          },
          body: JSON.stringify({
            text,
            model_id: MODEL_ID,
            voice_settings: settings
          })
        }
      );

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status} ${response.statusText}`);
      }

      const buffer = await response.arrayBuffer();
      await writeFile(filePath, Buffer.from(buffer));
      audioMap[text] = `/assets/audio/${filename}`;
      console.log(`Saved to ${filePath}`);

      await sleep(500);
    } catch (err) {
      console.error(`Error generating "${text}":`, err);
    }
  }

  const audioMapContent = `export const audioMap = ${JSON.stringify(audioMap, null, 2)};`;
  await writeFile(AUDIO_MAP_PATH, audioMapContent);
  console.log('audioMap.js generated successfully!');
  console.log('Done!');
}

generateAudio().catch(console.error);
