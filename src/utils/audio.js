import { audioMap } from './audioMap.js';

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL_ID = 'eleven_multilingual_v2';

const voiceSettings = {
  celebration: { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question: { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis: { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking: { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true }
};

const segmentHelpers = {
  say: (text) => ({ text, style: 'statement' }),
  ask: (text) => ({ text, style: 'question' }),
  cheer: (text) => ({ text, style: 'encouragement' }),
  emphasize: (text) => ({ text, style: 'emphasis' }),
  think: (text) => ({ text, style: 'thinking' }),
  celebrate: (text) => ({ text, style: 'celebration' }),
  instruct: (text) => ({ text, style: 'instruction' })
};

const { say, ask, cheer, emphasize, think, celebrate, instruct } = segmentHelpers;

let isPlaying = false;
let currentAudio = null;
const sessionAudioCache = {};

function findInAudioMap(text) {
  if (!text) return null;
  if (audioMap[text]) return audioMap[text];

  const clean = text.trim().toLowerCase().replace(/\s+/g, ' ');
  for (const [key, value] of Object.entries(audioMap)) {
    const cleanKey = key.trim().toLowerCase().replace(/\s+/g, ' ');
    if (cleanKey === clean) return value;
  }

  for (const [key, value] of Object.entries(audioMap)) {
    const cleanKey = key.trim().toLowerCase().replace(/\s+/g, ' ');
    if (cleanKey.length > 15 && (cleanKey.includes(clean) || clean.includes(cleanKey))) {
      return value;
    }
  }

  return null;
}

async function getAudioUrl(text, style = 'statement') {
  const mapped = findInAudioMap(text);
  if (mapped) {
    return mapped;
  }
  if (sessionAudioCache[text]) {
    return sessionAudioCache[text];
  }

  try {
    const apiKey = import.meta.env.VITE_ELEVENLABS_API_KEY || 'sk_45ca46876d7388b8f9039bd913169d0a677d388ca2606ec2';
    if (!apiKey) return null;
    const settings = voiceSettings[style] || voiceSettings.statement;
    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'xi-api-key': apiKey
        },
        body: JSON.stringify({
          text,
          model_id: MODEL_ID,
          voice_settings: settings
        })
      }
    );
    if (!response.ok) return null;
    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    sessionAudioCache[text] = objectUrl;
    return objectUrl;
  } catch (e) {
    console.error('Error fetching audio:', e);
    return null;
  }
}

let currentPlayingText = null;

async function playAudio(url, text) {
  return new Promise((resolve) => {
    const audio = new Audio(url);
    currentAudio = audio;
    currentPlayingText = text;
    audio.onended = () => {
      currentPlayingText = null;
      resolve();
    };
    audio.onerror = () => {
      currentPlayingText = null;
      resolve();
    };
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(err => {
        console.warn('Audio play prevented or blocked:', err);
        currentPlayingText = null;
        resolve();
      });
    }
  });
}

async function narrate(segments) {
  if (!segments || segments.length === 0) return;
  stopNarration();
  isPlaying = true;
  for (let i = 0; i < segments.length; i++) {
    const item = segments[i];
    const text = typeof item === 'string' ? item : item.text;
    const style = typeof item === 'string' ? 'statement' : (item.style || 'statement');
    if (!text) continue;
    await speakText(text, style);
  }
  isPlaying = false;
}

function stopNarration() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  currentPlayingText = null;
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
  isPlaying = false;
}

let cachedVoices = [];
if (typeof window !== 'undefined' && window.speechSynthesis) {
  cachedVoices = window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoices = window.speechSynthesis.getVoices();
  };
}

function getAliceOrFemaleVoice() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null;
  const voices = cachedVoices.length > 0 ? cachedVoices : window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  // 1. Direct Alice match (macOS Alice / ElevenLabs cached Alice)
  const alice = voices.find(v => v.name.toLowerCase().includes('alice'));
  if (alice) return alice;

  // 2. British Female Natural Voices (Exact match for ElevenLabs Alice profile - British Female Educator)
  const britishFemaleNatural = voices.find(v => {
    const name = v.name.toLowerCase();
    const lang = v.lang.toLowerCase();
    return (lang.includes('en-gb') || lang.includes('en_gb') || lang.includes('en-uk')) &&
           (name.includes('sonia') || name.includes('maisie') || name.includes('hazel') || name.includes('natural') || name.includes('female') || name.includes('google uk english female'));
  });
  if (britishFemaleNatural) return britishFemaleNatural;

  // 3. Any British English Voice (en-GB / en-UK)
  const britishEn = voices.find(v => {
    const lang = v.lang.toLowerCase();
    const name = v.name.toLowerCase();
    return (lang.includes('en-gb') || lang.includes('en_gb') || lang.includes('en-uk')) &&
           !name.includes('george') && !name.includes('ryan') && !name.includes('oliver');
  });
  if (britishEn) return britishEn;

  // 4. High Quality Natural Female Voices (Jenny, Aria, Zira, Samantha)
  const naturalFemale = voices.find(v => {
    const name = v.name.toLowerCase();
    return (name.includes('natural') || name.includes('online')) &&
           (name.includes('jenny') || name.includes('aria') || name.includes('sonia') || name.includes('maisie') || name.includes('zira') || name.includes('samantha') || name.includes('female'));
  });
  if (naturalFemale) return naturalFemale;

  // 5. Any Female English Voice
  const female = voices.find(v => {
    const name = v.name.toLowerCase();
    return v.lang.toLowerCase().startsWith('en') && 
           (name.includes('zira') || name.includes('jenny') || name.includes('samantha') || name.includes('aria') || name.includes('female'));
  });
  if (female) return female;

  // 6. Any English voice that is NOT male (David, Mark, George, James)
  const notMaleEn = voices.find(v => {
    const name = v.name.toLowerCase();
    return v.lang.toLowerCase().startsWith('en') && !name.includes('david') && !name.includes('mark') && !name.includes('george') && !name.includes('james');
  });
  if (notMaleEn) return notMaleEn;

  // 7. Fallback to any English voice
  return voices.find(v => v.lang.toLowerCase().startsWith('en')) || voices[0];
}

async function speakText(text, style = 'statement') {
  if (!text) return;
  if (currentPlayingText === text && currentAudio && !currentAudio.paused && !currentAudio.ended) {
    return;
  }

  const url = await getAudioUrl(text, style);
  if (url) {
    try {
      stopNarration();
      await playAudio(url, text);
      return;
    } catch (e) {
      console.warn('ElevenLabs Alice audio playback error:', e);
    }
  }

  // Safety fallback using Web Speech API matching Alice voice profile
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    return new Promise((resolve) => {
      try {
        window.speechSynthesis.cancel();
        setTimeout(() => {
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.rate = 0.88;
          utterance.pitch = 1.08;
          const chosenVoice = getAliceOrFemaleVoice();
          if (chosenVoice) utterance.voice = chosenVoice;
          utterance.onend = () => resolve();
          utterance.onerror = () => resolve();
          window.speechSynthesis.speak(utterance);
          setTimeout(resolve, 8000);
        }, 30);
      } catch (e) {
        console.warn('SpeechSynthesis error:', e);
        resolve();
      }
    });
  }
}

export {
  say,
  ask,
  cheer,
  emphasize,
  think,
  celebrate,
  instruct,
  narrate,
  stopNarration,
  getAudioUrl,
  speakText
};
