/* Wembley High Spanish — Audio Playback (es-ES TTS), Phonics Highlighter, Accent Bar & Dictation Scorer */
'use strict';

window.SPANISH_AUDIO = (() => {
  let activeUtterance = null;
  let replayTimers = [];

  function stop() {
    replayTimers.forEach(id => clearTimeout(id));
    replayTimers = [];
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    activeUtterance = null;
  }

  function pickSpanishVoice() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find(v => /^es[-_]ES$/i.test(v.lang)) ||
      voices.find(v => /^es[-_]/i.test(v.lang) && /spain|españa|castilian|mónica|jorge|lucía|pablo|helena/i.test(v.name)) ||
      voices.find(v => /^es/i.test(v.lang)) ||
      null
    );
  }

  function speak(text, { rate = 0.95, onStart, onEnd, onError } = {}) {
    stop();
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onError) onError('Browser speech synthesis is unavailable here. Use the teacher transcript to read aloud.');
      return false;
    }
    const clean = String(text || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    if (!clean) return false;
    const u = new SpeechSynthesisUtterance(clean);
    u.lang = 'es-ES';
    u.rate = rate;
    const voice = pickSpanishVoice();
    if (voice) u.voice = voice;
    u.onstart = () => onStart && onStart();
    u.onend = () => { activeUtterance = null; onEnd && onEnd(); };
    u.onerror = () => { activeUtterance = null; onError && onError('Audio playback could not start in this browser — read aloud using the transcript.'); };
    activeUtterance = u;
    window.speechSynthesis.speak(u);
    return true;
  }

  function playExamDictation(sentence, { onStatus, onDone } = {}) {
    stop();
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      onStatus && onStatus('Browser audio unavailable — read aloud twice at steady pace.');
      return false;
    }
    onStatus && onStatus('Playing 1st read (exam speed)…');
    speak(sentence, {
      rate: 0.95,
      onEnd: () => {
        onStatus && onStatus('Short pause before 2nd read…');
        const t1 = setTimeout(() => {
          onStatus && onStatus('Playing 2nd read (slower for writing)…');
          speak(sentence, {
            rate: 0.76,
            onEnd: () => {
              onStatus && onStatus('Dictation playback finished. Check accents and endings.');
              onDone && onDone();
            }
          });
        }, 1200);
        replayTimers.push(t1);
      }
    });
    return true;
  }

  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // Highlights tricky AQA Spanish sound-symbol correspondences (SSCs) for classroom Read Aloud coaching
  function highlightPhonics(text) {
    const escaped = escapeHtml(text);
    const pattern = /(ll|rr|qu(?=[eiéí])|gu(?=[eiéí])|ñ|[cjg](?=[eiéí])|z|\bh(?=[a-záéíóúü])|j|[áéíóúü])/gi;
    return escaped.replace(pattern, match => {
      const lower = match.toLowerCase();
      let tip = 'Key Spanish sound';
      let cls = 'ph-accent';
      if (lower === 'll') { tip = 'll → English "y" sound'; cls = 'ph-ll'; }
      else if (lower === 'ñ') { tip = 'ñ → "ny" as in canyon'; cls = 'ph-ny'; }
      else if (lower === 'h') { tip = 'Silent h — do not pronounce!'; cls = 'ph-h'; }
      else if (lower === 'rr') { tip = 'rr → rolled r'; cls = 'ph-rr'; }
      else if (lower === 'qu') { tip = 'qu → hard "k" (u silent)'; cls = 'ph-qu'; }
      else if (lower === 'gu') { tip = 'gu(+e/i) → hard "g" (u silent)'; cls = 'ph-qu'; }
      else if (lower === 'j' || lower === 'g') { tip = 'j / ge / gi → throat "kh"'; cls = 'ph-j'; }
      else if (lower === 'c' || lower === 'z') { tip = 'ce / ci / z → Castilian "th"'; cls = 'ph-cz'; }
      else { tip = 'Stressed vowel — punch this syllable!'; cls = 'ph-accent'; }
      return `<mark class="ph-mark ${cls}" title="${tip}">${match}</mark>`;
    });
  }

  function stripAccents(str) {
    return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function cleanTokens(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[¿¡.,;:!?()"«»—\-]/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
  }

  // Word-by-word AQA dictation checker distinguishing exact, accent-only, and spelling misses
  function scoreDictation(target, attempt) {
    const expected = cleanTokens(target);
    const actual = cleanTokens(attempt);
    let exact = 0;
    let accentOnly = 0;
    const details = expected.map((word, idx) => {
      const got = actual[idx] || '';
      if (got === word) {
        exact++;
        return { expected: word, got, status: 'exact' };
      }
      if (got && stripAccents(got) === stripAccents(word)) {
        accentOnly++;
        return { expected: word, got, status: 'accent' };
      }
      // Also check nearby token if user missed/added one word
      const nearby = actual.slice(Math.max(0, idx - 1), idx + 2);
      if (nearby.includes(word)) {
        exact++;
        return { expected: word, got: word, status: 'exact' };
      }
      if (nearby.some(w => stripAccents(w) === stripAccents(word))) {
        accentOnly++;
        return { expected: word, got: nearby.find(w => stripAccents(w) === stripAccents(word)), status: 'accent' };
      }
      return { expected: word, got, status: 'miss' };
    });
    const score = Math.round(((exact + accentOnly * 0.7) / Math.max(1, expected.length)) * 100);
    return { expectedCount: expected.length, exact, accentOnly, missed: expected.length - exact - accentOnly, score, details };
  }

  const ACCENT_CHARS = ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ', '¿', '¡'];

  function insertAtCursor(input, char) {
    if (!input) return;
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? input.value.length;
    input.value = input.value.slice(0, start) + char + input.value.slice(end);
    input.focus();
    input.setSelectionRange(start + char.length, start + char.length);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }

  return Object.freeze({
    ACCENT_CHARS,
    speak,
    stop,
    playExamDictation,
    highlightPhonics,
    scoreDictation,
    stripAccents,
    insertAtCursor
  });
})();
