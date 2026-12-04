// ==========================================
// TOAST & SPEECH / TTS SERVICE (INSTANT PLAYBACK)
// ==========================================
let toastTimer = null;
let lastSpokenConfig = null;
let speechFallbackTimer = null;
let audioCtxInstance = null;

function getAudioContextSafe() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtxInstance) {
      audioCtxInstance = new Ctx();
    }
    if (audioCtxInstance.state === 'suspended') {
      audioCtxInstance.resume().catch(() => {});
    }
    return audioCtxInstance;
  } catch (e) {
    return null;
  }
}

function playSoftNotificationChime(gender = 'female') {
  try {
    const ctx = getAudioContextSafe();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = gender === 'male' ? [523.25, 659.25] : [659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.11);
      gain.gain.setValueAtTime(0.001, now + idx * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.04, now + idx * 0.11 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.11);
      osc.stop(now + idx * 0.11 + 0.24);
    });
  } catch (e) {}
}

function sanitizeDisplayText(input) {
  if (input == null) return '';
  if (typeof input === 'string' || typeof input === 'number' || typeof input === 'boolean') {
    const s = String(input).replace(/\[object Object\]/gi, '').trim();
    return s;
  }
  if (typeof input === 'object') {
    if (typeof input.text === 'string') return sanitizeDisplayText(input.text);
    if (typeof input.message === 'string') return sanitizeDisplayText(input.message);
    if (typeof input.msg === 'string') return sanitizeDisplayText(input.msg);
    if (typeof input.nameBn === 'string' || typeof input.nameEn === 'string') {
      const activeLang = (typeof state !== 'undefined' && state.lang) ? state.lang : 'bn';
      if (typeof formatMedicineReminderSentence === 'function') {
        return formatMedicineReminderSentence(input, activeLang);
      }
      const medName = activeLang === 'bn'
        ? (input.nameBn || input.nameEn || 'নাপা')
        : (input.nameEn || input.nameBn || 'Napa');
      return activeLang === 'bn'
        ? `আপনার ${medName} ওষুধ খাওয়ার সময় হয়ে গিয়েছে।`
        : `Time to take your ${medName} medicine.`;
    }
    return '';
  }
  return '';
}

function setAudioBadgeVisible(visible) {
  const replayBtn = document.getElementById('toast-replay-btn');
  if (replayBtn) {
    if (visible && lastSpokenConfig) {
      replayBtn.classList.remove('hidden');
    } else {
      replayBtn.classList.add('hidden');
    }
  }
}

function clearSpeechFallbackTimer() {
  if (speechFallbackTimer) {
    clearTimeout(speechFallbackTimer);
    speechFallbackTimer = null;
  }
}

function stopAllSpeech() {
  clearSpeechFallbackTimer();
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.resume();
      window.speechSynthesis.cancel();
    } catch (e) {}
  }
  const player = document.getElementById('bondhu-audio-player');
  if (player) {
    try {
      player.pause();
      player.currentTime = 0;
    } catch (e) {}
  }
  if (typeof activeVideoId !== 'undefined') {
    activeVideoId = null;
  }
  setAudioBadgeVisible(false);
}

function getAvailableVoicesSafe() {
  if (!('speechSynthesis' in window)) return [];
  try {
    return window.speechSynthesis.getVoices() || [];
  } catch (e) {
    return [];
  }
}

function isFemaleVoiceName(nameLower) {
  const femaleTokens = [
    'female', 'woman', 'girl', 'zira', 'samantha', 'victoria', 'karen', 'moira',
    'tessa', 'veena', 'lekha', 'heera', 'kalpana', 'aria', 'jenny', 'sonia',
    'google हिन्दी', 'google বাংলা', 'tanisha', 'nabanita', 'priya', 'swara', 'ava', 'emma'
  ];
  return femaleTokens.some(token => nameLower.includes(token));
}

function isMaleVoiceName(nameLower) {
  const maleTokens = [
    'male', 'man', 'david', 'mark', 'daniel', 'alex', 'rishi', 'prabhat',
    'hemant', 'bashkar', 'guy', 'ryan', 'george', 'google uk english male', 'arthur'
  ];
  return maleTokens.some(token => nameLower.includes(token));
}

function pickBestSpeechVoice(lang = 'bn', gender = 'female') {
  const voices = getAvailableVoicesSafe();
  if (!voices.length) return null;

  if (lang === 'bn') {
    const banglaVoices = voices.filter(v => {
      const l = (v.lang || '').toLowerCase();
      const n = (v.name || '').toLowerCase();
      return l.startsWith('bn') || n.includes('bangla') || n.includes('bengali') || n.includes('বাংলা');
    });
    if (banglaVoices.length) {
      const bdFirst = banglaVoices.find(v => (v.lang || '').toLowerCase().includes('bn-bd'));
      if (gender === 'female') {
        return banglaVoices.find(v => isFemaleVoiceName((v.name || '').toLowerCase())) || bdFirst || banglaVoices[0];
      }
      return banglaVoices.find(v => isMaleVoiceName((v.name || '').toLowerCase())) || bdFirst || banglaVoices[0];
    }
    return null;
  }

  const enVoices = voices.filter(v => (v.lang || '').toLowerCase().startsWith('en'));
  const pool = enVoices.length ? enVoices : voices;
  if (gender === 'female') {
    return pool.find(v => isFemaleVoiceName((v.name || '').toLowerCase())) || pool[0] || null;
  }
  return pool.find(v => isMaleVoiceName((v.name || '').toLowerCase())) || pool[0] || null;
}

function cleanTextForSpeech(rawText) {
  const str = sanitizeDisplayText(rawText);
  return str
    .replace(/[*#_`~>•]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function showToast(msg, iconClass = 'fa-circle-check', duration = 3500) {
  const box = document.getElementById('toast-box');
  const msgEl = document.getElementById('toast-msg');
  const iconEl = document.getElementById('toast-icon');
  if (!box || !msgEl) return;

  const safeMsg = sanitizeDisplayText(msg);
  if (!safeMsg) return;

  msgEl.textContent = safeMsg;
  if (iconEl) iconEl.className = `fa-solid ${iconClass} text-emerald-400 text-lg shrink-0`;

  box.classList.remove('opacity-0', '-translate-y-3');
  box.classList.add('opacity-100', 'translate-y-0');

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    box.classList.add('opacity-0', '-translate-y-3');
    box.classList.remove('opacity-100', 'translate-y-0');
  }, duration);
}

function finishSpeechUiState() {
  clearSpeechFallbackTimer();
  if (typeof activeVideoId !== 'undefined') activeVideoId = null;
  setAudioBadgeVisible(false);
  if (typeof state !== 'undefined' && state.view === 'health_tips' && typeof renderHealthTipsView === 'function') {
    renderHealthTipsView();
  }
}

function speakText(text, lang, gender = 'female') {
  const currentLang = (typeof state !== 'undefined' && state.lang) ? state.lang : 'bn';
  const activeLang = (lang === 'bn' || lang === 'en') ? lang : currentLang;
  const activeGender = gender === 'male' ? 'male' : 'female';

  const cleanText = cleanTextForSpeech(text);
  if (!cleanText) return;

  lastSpokenConfig = { text: cleanText, lang: activeLang, gender: activeGender };
  showToast(cleanText.slice(0, 140) + (cleanText.length > 140 ? '...' : ''), 'fa-volume-high', 6500);
  setAudioBadgeVisible(true);
  clearSpeechFallbackTimer();
  playSoftNotificationChime(activeGender);

  if (!('speechSynthesis' in window)) {
    speechFallbackTimer = setTimeout(finishSpeechUiState, 2200);
    return;
  }

  const runUtterance = () => {
    try {
      window.speechSynthesis.resume();
      window.speechSynthesis.cancel();

      const chosen = pickBestSpeechVoice(activeLang, activeGender);
      const utter = new SpeechSynthesisUtterance(cleanText);

      if (chosen) {
        utter.voice = chosen;
        utter.lang = chosen.lang || (activeLang === 'bn' ? 'bn-BD' : 'en-US');
      } else {
        utter.lang = activeLang === 'bn' ? 'bn-BD' : 'en-US';
      }

      utter.pitch = activeGender === 'female' ? 1.18 : 0.85;
      utter.rate = activeLang === 'bn' ? 0.9 : 0.96;
      utter.volume = 1.0;

      let ended = false;
      utter.onend = () => {
        ended = true;
        finishSpeechUiState();
      };
      utter.onerror = () => {
        if (!ended) finishSpeechUiState();
      };

      window.speechSynthesis.speak(utter);

      const estimatedMs = Math.max(3500, Math.min(25000, cleanText.length * 105));
      speechFallbackTimer = setTimeout(() => {
        if (!ended) finishSpeechUiState();
      }, estimatedMs);
    } catch (e) {
      finishSpeechUiState();
    }
  };

  const voicesNow = getAvailableVoicesSafe();
  if (voicesNow.length > 0) {
    runUtterance();
  } else {
    // Voices list can populate asynchronously on first load; run immediately and re-trigger if voices arrive
    runUtterance();
    const prevHandler = window.speechSynthesis.onvoiceschanged;
    window.speechSynthesis.onvoiceschanged = () => {
      if (typeof prevHandler === 'function') {
        try { prevHandler(); } catch (e) {}
      }
      if (lastSpokenConfig && lastSpokenConfig.text === cleanText) {
        runUtterance();
      }
    };
  }
}

function replayLastVoice() {
  if (lastSpokenConfig) {
    speakText(lastSpokenConfig.text, lastSpokenConfig.lang, lastSpokenConfig.gender);
  }
}