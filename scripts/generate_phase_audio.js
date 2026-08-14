import { writeFile, mkdir } from 'fs/promises';
import { existsSync, readFileSync } from 'fs';
import slugify from 'slugify';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const AUDIO_DIR = join(__dirname, '..', 'public', 'assets', 'audio');
const AUDIO_MAP_PATH = join(__dirname, '..', 'src', 'utils', 'audioMap.js');

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice Voice ID
const MODEL_ID = 'eleven_multilingual_v2';
const API_KEY = process.env.VITE_ELEVENLABS_API_KEY || 'sk_0af55b573c54fe31387443150c45624fed865ccc914cd486';

const voiceSettings = {
  stability: 0.20,
  similarity_boost: 0.55,
  style: 0.50,
  use_speaker_boost: true
};

const phasePhrases = [
  // Wonder Phase
  "Robo baked 2 whole pizzas for the party, plus 3 out of 4 slices from a third pizza. That's a MIXED NUMBER — a whole number and a fraction living together: 2¾.",
  "Yes! 2¾ pizzas is the exact same amount as 11/4 pizzas. A mixed number and an improper fraction can describe the exact same quantity — just written differently. Let's explore how in the story.",
  "Robo baked 2 whole pizzas, plus 3 out of 4 slices from a third. Could that whole amount really be written as ONE single fraction?",
  "What if every whole pizza could be cut into quarters too, so we could count ALL the slices together?",

  // Story Phase Slides & Nudges
  "A mixed number has two parts: the WHOLE NUMBER part (2 complete pizzas) and the FRACTION part (¾ of a pizza). The fraction part is always PROPER — its numerator is smaller than its denominator.",
  "If we cut EVERY pizza into quarters, 2 whole pizzas becomes 8 quarter-slices (2 x 4), plus the 3 slices we already had makes 11 quarter-slices in total. That means 2¾ = 11/4 — an improper fraction!",
  "Since 2¾ has a whole number part of 2, it must sit somewhere between 2 and 3 on a number line — and because ¾ is close to a whole, it sits close to the 3, not the 2!",
  "Let's take a closer look at the two parts that make up this number!",
  "Now let's see how to turn this into ONE single fraction!",
  "2 times 4 plus 3 equals 11 — so 2¾ is the same as 11 over 4!",
  "You've learned all 4 parts of a mixed number — let's go practise building one!",

  // Simulate Section A (Mixed Number Spinner & Highlight Fun Facts)
  "Welcome to the Mixed Number Spinner! Drag the model to spin it, and toggle highlights to explore the whole part, fraction part, improper form and number line.",
  "Pizza Slices",
  "Chocolate Bar",
  "Ribbon Length",
  "Lemonade Jugs",
  "The whole number part tells you how many COMPLETE groups you have before counting the leftover piece!",
  "In a mixed number, the fraction part is always PROPER — its numerator is smaller than its denominator!",
  "To convert: multiply the whole number by the denominator, then ADD the numerator — that becomes your new numerator!",
  "A mixed number ALWAYS sits somewhere between its whole number and the next whole number up!",
  "Every part of a mixed number has a job — try highlighting each one!"
];

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchElevenLabsAudio(text) {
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
        voice_settings: voiceSettings
      })
    }
  );

  if (!response.ok) {
    throw new Error(`ElevenLabs API request failed: ${response.status} ${response.statusText}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  return Buffer.from(arrayBuffer);
}

async function generatePhaseAudio() {
  if (!existsSync(AUDIO_DIR)) {
    await mkdir(AUDIO_DIR, { recursive: true });
  }

  let existingMap = {};
  if (existsSync(AUDIO_MAP_PATH)) {
    try {
      const content = readFileSync(AUDIO_MAP_PATH, 'utf-8');
      const jsonMatch = content.match(/export const audioMap = ({[\s\S]*});/);
      if (jsonMatch) {
        existingMap = JSON.parse(jsonMatch[1]);
      }
    } catch (e) {
      console.warn('Could not parse existing audioMap.js:', e);
    }
  }

  const updatedMap = { ...existingMap };

  for (let i = 0; i < phasePhrases.length; i++) {
    const text = phasePhrases[i];
    const slug = slugify(text.toLowerCase(), { replacement: '_', lower: true, strict: true }).slice(0, 60);
    const filename = `${slug}_alice_${i}.mp3`;
    const filePath = join(AUDIO_DIR, filename);

    try {
      console.log(`Generating ElevenLabs Alice Audio [${i + 1}/${phasePhrases.length}]: "${text.slice(0, 45)}..."`);
      const audioBuffer = await fetchElevenLabsAudio(text);
      await writeFile(filePath, audioBuffer);
      updatedMap[text] = `/assets/audio/${filename}`;
      console.log(`Saved -> ${filename} (${audioBuffer.length} bytes)`);
      await sleep(300);
    } catch (err) {
      console.error(`Error generating ElevenLabs audio for "${text}":`, err);
    }
  }

  const audioMapContent = `export const audioMap = ${JSON.stringify(updatedMap, null, 2)};\n`;
  await writeFile(AUDIO_MAP_PATH, audioMapContent);
  console.log('Successfully generated all Alice narration audio and updated audioMap.js!');
}

generatePhaseAudio().catch(console.error);
