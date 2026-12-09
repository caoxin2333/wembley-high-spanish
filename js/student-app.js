/* Wembley High Spanish — Dedicated Student Revision Hub Controller
 * Distraction-free self-study website with localStorage progress (XP, streak, mastered vocab),
 * 3D flip flashcards, exam-trap quizzes, verb reflex sprint, listening dictation, speaking simulator & writing coach. */
'use strict';

(() => {
  const CUR = window.SPANISH_CURRICULUM;
  const VERBS = window.SPANISH_VERBS;
  const AUDIO = window.SPANISH_AUDIO;
  const BANK = window.SPANISH_BANK;
  const STUDIOS = window.SPANISH_STUDIOS;

  const $ = id => document.getElementById(id);
  const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const STORAGE_KEY = 'whtc_spanish_student_progress_v1';

  function loadProgress() {
    try {
      const p = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        xp: Number(p.xp) || 0,
        streak: Number(p.streak) || 0,
        mastered: Array.isArray(p.mastered) ? p.mastered : [],
        bestDict: Number(p.bestDict) || 0
      };
    } catch (_) {
      return { xp: 0, streak: 0, mastered: [], bestDict: 0 };
    }
  }

  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.prog)); } catch (_) {}
    renderStats();
  }

  const state = {
    tab: 'flashcards',
    trackId: 'y10_std',
    ht: 1,
    topicId: 'travel',
    tier: 'Higher',
    prog: loadProgress(),
    // Flashcards & Quiz
    fcPack: 'topic',
    fcMode: 'flip', // 'flip' | 'quiz'
    fcSearch: '',
    fcUnmasteredOnly: false,
    fcIndex: 0,
    fcFlipped: false,
    quizFb: null,
    // Verbs
    verbMode: 'conjugate', // 'conjugate' | 'spot'
    verbGroup: 'curriculum', // 'curriculum' | 'all' | 'irregular' | 'stem' | 'reflexive'
    verbTenses: ['present', 'preterite', 'conditional'],
    verbPrompt: null,
    verbFb: null,
    // Dictation
    dictIdx: 0,
    dictTierFilter: 'all', // 'all' | 'Foundation' | 'Higher'
    dictAttempt: '',
    dictResult: null,
    dictShowHint: false,
    // Speaking
    spTask: 'readAloud', // 'readAloud' | 'rolePlay' | 'photoCard'
    spSet: 1,
    spPhonics: true,
    spShowHints: false,
    spTimerSec: 720,
    spTimerRun: false,
    spTimerHandle: null,
    // Writing
    wrMode: 'planner', // 'planner' | 'builder' | 'models'
    wrTargetLen: 90,
    wrDraft: '',
    wrPicked: [],
    wrAnnotate: true
  };

  function curTrack() { return CUR.getTrack(state.trackId); }
  function curHT() { return CUR.getHalfTerm(state.trackId, state.ht); }
  function curTopic() { return CUR.getTopic(state.topicId); }

  function addXp(points, correct = true) {
    state.prog.xp += points;
    state.prog.streak = correct ? state.prog.streak + 1 : 0;
    saveProgress();
  }

  function renderStats() {
    $('stuXpVal').textContent = `${state.prog.xp} XP`;
    $('stuXpBar').style.width = `${Math.min(100, (state.prog.xp % 200) / 2)}%`;
    $('stuStreakVal').textContent = String(state.prog.streak);
    $('stuMasteredVal').textContent = String(state.prog.mastered.length);
    $('stuDictBestVal').textContent = state.prog.bestDict ? `${state.prog.bestDict}%` : '—';
  }

  function accentBarHTML(targetId) {
    return `<div class="accent-bar" role="group" aria-label="Spanish accent keys"><span class="hint-text" style="margin-right:4px">Insert accent:</span>${AUDIO.ACCENT_CHARS.map(ch => `<button type="button" class="accent-key" data-at="${targetId}" data-ac="${ch}">${ch}</button>`).join('')}</div>`;
  }

  function wireAccents(root) {
    root.querySelectorAll('[data-ac]').forEach(btn => btn.addEventListener('click', () => {
      AUDIO.insertAtCursor($(btn.dataset.at), btn.dataset.ac);
    }));
  }

  // ==================== CURRICULUM RIBBON ====================
  function populateRibbon() {
    $('stuTrackSelect').innerHTML = CUR.YEAR_TRACKS.map(t => `<option value="${t.id}">${esc(t.label)} · ${esc(t.badge)}</option>`).join('');
    $('stuTrackSelect').value = state.trackId;
    populateHT();
    populateTopic();
    syncFromCurriculum();
  }

  function populateHT() {
    const tr = curTrack();
    $('stuHtSelect').innerHTML = tr.halfTerms.map(h => `<option value="${h.ht}">HT${h.ht}: ${esc(h.title)}</option>`).join('');
    if (!tr.halfTerms.some(h => h.ht === state.ht)) state.ht = tr.halfTerms[0].ht;
    $('stuHtSelect').value = String(state.ht);
  }

  function populateTopic() {
    const ht = curHT();
    $('stuTopicSelect').innerHTML = CUR.AQA_THEMES.map(theme => `
      <optgroup label="${esc(theme.code)}: ${esc(theme.name)}">
        ${theme.topics.map(tp => `<option value="${tp.id}">${ht.topicIds.includes(tp.id) ? '★ ' : ''}${esc(tp.name)}</option>`).join('')}
      </optgroup>
    `).join('');
    if (!ht.topicIds.includes(state.topicId)) state.topicId = ht.topicIds[0];
    $('stuTopicSelect').value = state.topicId;
  }

  function syncFromCurriculum() {
    const tr = curTrack(), ht = curHT(), tp = curTopic();
    state.verbTenses = ht.tenses.filter(t => VERBS.TENSES[t]);
    if (!state.verbTenses.length) state.verbTenses = ['present'];
    state.fcIndex = 0;
    state.fcFlipped = false;
    state.dictIdx = 0;
    state.dictResult = null;
    state.dictAttempt = '';
    state.wrPicked = [];
    $('stuCurriculumBar').innerHTML = `
      <div><strong>${esc(tr.label)} · HT${ht.ht}: ${esc(ht.title)}</strong> — <span style="opacity:.88">${esc(tp.name)}</span></div>
      <div class="curriculum-pills">
        <span style="opacity:.82;font-size:.76rem">Unit Tenses:</span>
        ${ht.tenses.map(t => `<span class="c-pill tense">${esc(VERBS.TENSES[t]?.name || t)}</span>`).join('')}
      </div>
    `;
  }

  // ==================== 1. VOCAB & EXAM-TRAP FLASHCARDS ====================
  function activeVocabList() {
    let base;
    if (state.fcPack === 'topic') base = BANK.VOCAB_PACKS[state.topicId] || BANK.VOCAB_PACKS.identity || [];
    else if (state.fcPack === 'general') base = BANK.VOCAB_PACKS.general || [];
    else if (state.fcPack === 'all') base = BANK.ALL_VOCAB || [];
    else base = BANK.EXAM_TRAPS[state.fcPack] || BANK.EXAM_TRAPS.falseFriends || [];

    const q = state.fcSearch.trim().toLowerCase();
    return base.filter(v => {
      if (state.tier === 'Foundation' && v.tier === 'Higher') return false;
      if (state.fcUnmasteredOnly && state.prog.mastered.includes(v.es)) return false;
      if (q && !v.es.toLowerCase().includes(q) && !v.en.toLowerCase().includes(q)) return false;
      return true;
    });
  }

  function renderFlashcards() {
    const list = activeVocabList();

    const headerControls = `
      <div class="stage-toolbar" style="margin-bottom:12px">
        <div class="chip-row">
          <button type="button" class="chip ${state.fcPack === 'topic' ? 'active' : ''}" data-fcp="topic">Current Topic</button>
          <button type="button" class="chip ${state.fcPack === 'general' ? 'active' : ''}" data-fcp="general">General Core</button>
          <button type="button" class="chip ${state.fcPack === 'all' ? 'active' : ''}" data-fcp="all">All AQA (${BANK.ALL_VOCAB.length})</button>
          <button type="button" class="chip ${state.fcPack === 'falseFriends' ? 'active' : ''}" data-fcp="falseFriends">False Friends</button>
          <button type="button" class="chip ${state.fcPack === 'littleWords' ? 'active' : ''}" data-fcp="littleWords">Little Words</button>
          <button type="button" class="chip ${state.fcPack === 'synonyms' ? 'active' : ''}" data-fcp="synonyms">Synonym Traps</button>
        </div>
        <div class="tab-group">
          <button type="button" class="sub-tab ${state.fcMode === 'flip' ? 'active' : ''}" data-fcm="flip">3D Flashcards</button>
          <button type="button" class="sub-tab ${state.fcMode === 'quiz' ? 'active' : ''}" data-fcm="quiz">Quick Quiz</button>
        </div>
      </div>
      <div class="stage-toolbar" style="margin-bottom:16px">
        <input type="search" id="stuFcSearch" class="form-input" style="max-width:280px" placeholder="Search Spanish or English word…" value="${esc(state.fcSearch)}" />
        <label class="check-row"><input type="checkbox" id="stuFcUnmastered" ${state.fcUnmasteredOnly ? 'checked' : ''} /> Still Learning Only</label>
        <span class="hint-text"><strong>${list.length}</strong> ${list.length === 1 ? 'card' : 'cards'} in deck (${esc(state.tier)} tier)</span>
      </div>
    `;

    if (!list.length) {
      $('stuStage').innerHTML = headerControls + `
        <div class="drill-card" style="text-align:center">
          <p style="font-weight:700;margin-bottom:8px">No cards match your current filter.</p>
          <p class="hint-text" style="margin-bottom:14px">Either you have mastered every word in this deck (¡enhorabuena!) or your search has no matches.</p>
          <button type="button" class="btn btn-primary" id="fcResetFilterBtn">Reset Filters</button>
        </div>
      `;
      wireFcControls();
      $('fcResetFilterBtn')?.addEventListener('click', () => { state.fcSearch = ''; state.fcUnmasteredOnly = false; renderFlashcards(); });
      return;
    }

    state.fcIndex = ((state.fcIndex % list.length) + list.length) % list.length;
    const card = list[state.fcIndex];
    const isMastered = state.prog.mastered.includes(card.es);

    if (state.fcMode === 'quiz') {
      const distPool = list.length >= 4 ? list : BANK.ALL_VOCAB;
      const distractors = distPool.filter(x => x.es !== card.es).sort(() => Math.random() - 0.5).slice(0, 3);
      const choices = [card, ...distractors].sort(() => Math.random() - 0.5);
      $('stuStage').innerHTML = headerControls + `
        <div class="drill-card">
          <p class="sheet-kicker">Exam-Trap Multiple Choice · Question ${state.fcIndex + 1} of ${list.length}</p>
          <div class="verb-prompt-box">
            <span class="q-badge ${card.tier === 'Higher' ? 'tier-higher' : ''}">${esc(card.tier)}</span>
            <div class="verb-big">${esc(card.es)}</div>
            <button type="button" class="btn" id="qzSayBtn">🔊 Hear Pronunciation</button>
          </div>
          <p style="font-weight:600;margin-bottom:10px">Choose the accurate English meaning:</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            ${choices.map((ch, idx) => `<button type="button" class="btn" style="padding:14px;text-align:left;justify-content:flex-start" data-qz-pick="${idx}" data-qz-ok="${ch.es === card.es ? '1' : '0'}">${esc(ch.en)}</button>`).join('')}
          </div>
          ${state.quizFb ? `<div class="quad-answer" style="margin-top:14px">${state.quizFb}</div>` : ''}
          <div style="margin-top:14px;display:flex;justify-content:flex-end">
            <button type="button" class="btn btn-primary" id="qzNextBtn">Next Word →</button>
          </div>
        </div>
      `;
      wireFcControls();
      $('qzSayBtn')?.addEventListener('click', () => AUDIO.speak(card.es, { rate: 0.88 }));
      $('qzNextBtn')?.addEventListener('click', () => { state.fcIndex++; state.quizFb = null; renderFlashcards(); });
      $('stuStage').querySelectorAll('[data-qz-pick]').forEach(b => b.addEventListener('click', () => {
        if (b.dataset.qzOk === '1') {
          addXp(10, true);
          state.quizFb = `✓ Correct! (+10 XP) <strong>${esc(card.es)}</strong> = ${esc(card.en)}${card.trap ? ` · ⚠ ${esc(card.trap)}` : ''}`;
        } else {
          addXp(0, false);
          state.quizFb = `✗ Watch out! <strong>${esc(card.es)}</strong> means <strong>${esc(card.en)}</strong>.${card.trap ? ` ⚠ ${esc(card.trap)}` : ''}`;
        }
        renderFlashcards();
      }));
      return;
    }

    // 3D Flip Flashcard Mode
    $('stuStage').innerHTML = headerControls + `
      <div class="drill-card flashcard-stage">
        <div style="width:100%;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="hint-text">Card ${state.fcIndex + 1} of ${list.length} · Click or tap the card to flip</span>
          <span class="q-badge ${isMastered ? 'skill' : ''}">${isMastered ? '✓ Mastered' : 'Still Learning'}</span>
        </div>

        <div class="flashcard-scene ${state.fcFlipped ? 'is-flipped' : ''}" id="fcScene" role="button" tabindex="0" aria-label="Flip flashcard">
          <div class="flashcard-inner">
            <div class="flashcard-face flashcard-front">
              <span class="q-badge ${card.tier === 'Higher' ? 'tier-higher' : ''}">${esc(card.tier)}${card.type ? ` · ${esc(card.type)}` : ''}</span>
              <div class="fc-word">${esc(card.es)}</div>
              <button type="button" class="btn" id="fcSayFront">🔊 Listen in Spanish</button>
              <span class="hint-text">Tap card to reveal English meaning</span>
            </div>
            <div class="flashcard-face flashcard-back">
              <span class="c-pill tense">${esc(card.es)}</span>
              <div class="fc-word">${esc(card.en)}</div>
              ${card.trap ? `<div class="fc-trap">⚠ Exam Trap: ${esc(card.trap)}</div>` : ''}
            </div>
          </div>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
          <button type="button" class="btn" id="fcPrevBtn">← Previous</button>
          <button type="button" class="btn" id="fcStillBtn">Still Learning</button>
          <button type="button" class="btn btn-primary" id="fcMasterBtn">✓ I Know This (+10 XP)</button>
          <button type="button" class="btn" id="fcNextBtn">Next →</button>
        </div>
      </div>
    `;
    wireFcControls();
    $('fcSayFront')?.addEventListener('click', e => { e.stopPropagation(); AUDIO.speak(card.es, { rate: 0.88 }); });
    const flip = () => { state.fcFlipped = !state.fcFlipped; $('fcScene')?.classList.toggle('is-flipped', state.fcFlipped); };
    $('fcScene')?.addEventListener('click', flip);
    $('fcScene')?.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } });
    $('fcPrevBtn')?.addEventListener('click', () => { state.fcIndex--; state.fcFlipped = false; renderFlashcards(); });
    $('fcNextBtn')?.addEventListener('click', () => { state.fcIndex++; state.fcFlipped = false; renderFlashcards(); });
    $('fcStillBtn')?.addEventListener('click', () => {
      state.prog.mastered = state.prog.mastered.filter(w => w !== card.es);
      saveProgress();
      state.fcIndex++; state.fcFlipped = false; renderFlashcards();
    });
    $('fcMasterBtn')?.addEventListener('click', () => {
      if (!state.prog.mastered.includes(card.es)) state.prog.mastered.push(card.es);
      addXp(10, true);
      state.fcIndex++; state.fcFlipped = false; renderFlashcards();
    });
  }

  function wireFcControls() {
    $('stuStage').querySelectorAll('[data-fcp]').forEach(b => b.addEventListener('click', () => { state.fcPack = b.dataset.fcp; state.fcIndex = 0; state.fcFlipped = false; state.quizFb = null; renderFlashcards(); }));
    $('stuStage').querySelectorAll('[data-fcm]').forEach(b => b.addEventListener('click', () => { state.fcMode = b.dataset.fcm; state.quizFb = null; renderFlashcards(); }));
    $('stuFcSearch')?.addEventListener('input', e => {
      state.fcSearch = e.target.value;
      state.fcIndex = 0;
      const pos = e.target.selectionStart;
      renderFlashcards();
      const inp = $('stuFcSearch');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });
    $('stuFcUnmastered')?.addEventListener('change', e => { state.fcUnmasteredOnly = e.target.checked; state.fcIndex = 0; renderFlashcards(); });
  }

  // ==================== 2. VERB & TENSE SPRINT ====================
  function studentVerbPool() {
    if (state.verbGroup === 'all') return VERBS.VERBS;
    if (state.verbGroup === 'irregular') return VERBS.VERBS.filter(v => v.group === 'irregular');
    if (state.verbGroup === 'stem') return VERBS.VERBS.filter(v => v.group === 'stem');
    if (state.verbGroup === 'reflexive') return VERBS.VERBS.filter(v => v.reflexive);
    return VERBS.verbsForTopics([...curHT().topicIds, state.topicId]);
  }

  function nextVerb() {
    const pool = studentVerbPool();
    const verb = pool[Math.floor(Math.random() * pool.length)] || VERBS.VERBS[0];
    const allowed = state.verbTenses.filter(t => !verb.allowedTenses || verb.allowedTenses.includes(t));
    const tense = allowed[Math.floor(Math.random() * allowed.length)] || 'present';
    const pIdx = tense === 'imperative' ? 1 : Math.floor(Math.random() * 6);
    state.verbPrompt = { verb, tense, pIdx, answer: VERBS.conjugate(verb, tense, pIdx) };
    state.verbFb = null;
    renderVerbs();
  }

  function renderVerbs() {
    if (!state.verbPrompt) { nextVerb(); return; }
    const { verb, tense, pIdx, answer } = state.verbPrompt;
    const tInfo = VERBS.TENSES[tense];

    const topBar = `
      <div class="stage-toolbar" style="margin-bottom:16px">
        <div class="tab-group">
          <button type="button" class="sub-tab ${state.verbMode === 'conjugate' ? 'active' : ''}" data-svm="conjugate">Type Conjugation</button>
          <button type="button" class="sub-tab ${state.verbMode === 'spot' ? 'active' : ''}" data-svm="spot">Spot the Time Frame</button>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          <select id="stuVerbGroup" class="form-select" style="width:auto;min-width:170px" aria-label="Verb practice group">
            <option value="curriculum" ${state.verbGroup === 'curriculum' ? 'selected' : ''}>Unit Verbs</option>
            <option value="all" ${state.verbGroup === 'all' ? 'selected' : ''}>All 75 AQA Verbs</option>
            <option value="irregular" ${state.verbGroup === 'irregular' ? 'selected' : ''}>Irregulars Only</option>
            <option value="stem" ${state.verbGroup === 'stem' ? 'selected' : ''}>Stem-Changing</option>
            <option value="reflexive" ${state.verbGroup === 'reflexive' ? 'selected' : ''}>Reflexive Verbs</option>
          </select>
          <button type="button" class="btn btn-olive" id="svNextBtn">New Verb →</button>
        </div>
      </div>
    `;

    if (state.verbMode === 'spot') {
      const opts = [...new Set([tense, ...Object.keys(VERBS.TENSES)])].slice(0, 4).sort(() => Math.random() - 0.5);
      $('stuStage').innerHTML = topBar + `
        <div class="drill-card">
          <p class="sheet-kicker">AQA Reading &amp; Listening Skill · Spot the Time Frame</p>
          <div class="verb-prompt-box">
            <div class="hint-text">Infinitive: <strong>${esc(verb.inf)}</strong> (${esc(verb.en)})</div>
            <div class="verb-big">${esc(answer)}</div>
            <button type="button" class="btn" id="svAudio">🔊 Hear It</button>
          </div>
          <div class="chip-row" style="justify-content:center">
            ${opts.map(id => `<button type="button" class="btn" data-sv-pick="${id}">${esc(VERBS.TENSES[id].name)} (${esc(VERBS.TENSES[id].frame)})</button>`).join('')}
          </div>
          ${state.verbFb ? `<div class="quad-answer" style="margin-top:14px">${state.verbFb}</div>` : ''}
        </div>
      `;
      wireVerbTop();
      $('svAudio')?.addEventListener('click', () => AUDIO.speak(answer, { rate: 0.9 }));
      $('stuStage').querySelectorAll('[data-sv-pick]').forEach(b => b.addEventListener('click', () => {
        if (b.dataset.svPick === tense) {
          addXp(15, true);
          state.verbFb = `✓ Spot on! (+15 XP) <strong>${esc(answer)}</strong> = ${esc(tInfo.name)} (${esc(VERBS.PERSONS[pIdx].label)}).`;
        } else {
          addXp(0, false);
          state.verbFb = `✗ That form is <strong>${esc(tInfo.name)}</strong> (${esc(VERBS.PERSONS[pIdx].label)}) — ${esc(tInfo.hint)}.`;
        }
        renderVerbs();
      }));
      return;
    }

    $('stuStage').innerHTML = topBar + `
      <div class="drill-card">
        <p class="sheet-kicker">Verb Reflex Trainer · ${esc(tInfo.name)} (${esc(tInfo.es)})</p>
        <div class="verb-prompt-box">
          <div style="color:var(--navy);font-weight:700">${esc(VERBS.PERSONS[pIdx].label)} · ${esc(tInfo.name)}</div>
          <div class="verb-big">${esc(verb.inf)}</div>
          <div class="hint-text">${esc(verb.en)} — <em>${esc(tInfo.hint)}</em></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <input type="text" id="svInput" class="form-input" style="flex:1;min-width:200px" placeholder="Type the Spanish verb form…" autocomplete="off" />
          <button type="button" id="svCheckBtn" class="btn btn-primary">Check</button>
          <button type="button" id="svHintBtn" class="btn">Show Answer</button>
        </div>
        ${accentBarHTML('svInput')}
        ${state.verbFb ? `<div class="quad-answer" style="margin-top:12px">${state.verbFb}</div>` : ''}
      </div>
    `;
    wireVerbTop();
    wireAccents($('stuStage'));
    const check = () => {
      const val = ($('svInput')?.value || '').trim().toLowerCase();
      if (!val) return;
      if (val === answer.toLowerCase()) {
        addXp(15, true);
        AUDIO.speak(answer, { rate: 0.92 });
        state.verbFb = `✓ Exact match! (+15 XP) <strong>${esc(answer)}</strong> — ${esc(VERBS.englishGloss(verb, tense, pIdx))}.`;
      } else if (AUDIO.stripAccents(val) === AUDIO.stripAccents(answer.toLowerCase())) {
        addXp(5, true);
        state.verbFb = `Nearly there (+5 XP) — watch the accent mark: <strong>${esc(answer)}</strong>.`;
      } else {
        addXp(0, false);
        state.verbFb = `✗ Expected <strong>${esc(answer)}</strong> (${esc(VERBS.PERSONS[pIdx].label)}, ${esc(tInfo.name)}).`;
      }
      renderVerbs();
    };
    $('svCheckBtn')?.addEventListener('click', check);
    $('svInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
    $('svHintBtn')?.addEventListener('click', () => { state.verbFb = `Answer: <strong>${esc(answer)}</strong>`; AUDIO.speak(answer, { rate: 0.9 }); renderVerbs(); });
  }

  function wireVerbTop() {
    $('stuStage').querySelectorAll('[data-svm]').forEach(b => b.addEventListener('click', () => { state.verbMode = b.dataset.svm; state.verbFb = null; renderVerbs(); }));
    $('stuVerbGroup')?.addEventListener('change', e => { state.verbGroup = e.target.value; nextVerb(); });
    $('svNextBtn')?.addEventListener('click', nextVerb);
  }

  // ==================== 3. LISTENING DICTATION TRAINER ====================
  function renderDictation() {
    const rawList = STUDIOS.DICTATIONS[state.topicId] || STUDIOS.DICTATIONS.identity;
    const list = state.dictTierFilter === 'all' ? rawList : rawList.filter(d => d.tier === state.dictTierFilter);
    const activeList = list.length ? list : rawList;
    state.dictIdx = state.dictIdx % activeList.length;
    const item = activeList[state.dictIdx];
    $('stuStage').innerHTML = `
      <div class="stage-toolbar" style="margin-bottom:14px">
        <div class="chip-row">
          <button type="button" class="chip ${state.dictTierFilter === 'all' ? 'active' : ''}" data-dtf="all">All (${rawList.length})</button>
          <button type="button" class="chip ${state.dictTierFilter === 'Foundation' ? 'active' : ''}" data-dtf="Foundation">Foundation (${rawList.filter(x => x.tier === 'Foundation').length})</button>
          <button type="button" class="chip ${state.dictTierFilter === 'Higher' ? 'active' : ''}" data-dtf="Higher">Higher (${rawList.filter(x => x.tier === 'Higher').length})</button>
        </div>
        <span class="hint-text">72 AQA 8692 exam-style dictations across all 9 units</span>
      </div>
      <div class="drill-card">
        <p class="sheet-kicker">AQA 8692 Paper 1 Section B · Listening Dictation Trainer</p>
        <h2 class="sheet-title" style="margin-bottom:8px">${esc(curTopic().name)} — Sentence ${state.dictIdx + 1} of ${activeList.length} (${esc(item.tier)})</h2>
        <p class="hint-text" style="margin-bottom:14px">Listen twice just like the real AQA exam, then type the exact Spanish sentence. Phonics focus: <strong>${esc(item.phonics)}</strong>.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
          <button type="button" class="btn btn-primary" id="sdExamPlay">🔊 Play Exam Dictation (×2)</button>
          <button type="button" class="btn btn-olive" id="sdSlowPlay">🔊 Slow Speed (0.75×)</button>
          <button type="button" class="btn" id="sdNextBtn">Next Sentence →</button>
        </div>
        <p id="sdStatus" class="hint-text" style="margin-bottom:8px"></p>
        <textarea id="sdInput" class="form-textarea" style="min-height:86px" placeholder="Type what you hear in Spanish…">${esc(state.dictAttempt)}</textarea>
        ${accentBarHTML('sdInput')}
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
          <button type="button" class="btn btn-primary" id="sdCheckBtn">Check My Dictation</button>
          <button type="button" class="btn" id="sdRevealBtn">${state.dictShowHint ? 'Hide Transcript' : 'Show Phonics Transcript'}</button>
        </div>
        ${state.dictShowHint ? `<div class="q-stimulus" style="margin-top:12px"><strong>Transcript:</strong> ${AUDIO.highlightPhonics(item.es)}</div>` : ''}
        ${state.dictResult ? `
          <div style="margin-top:14px;padding:14px;background:var(--surface);border-radius:10px">
            <strong>Score: ${state.dictResult.score}%</strong> (${state.dictResult.exact} exact · ${state.dictResult.accentOnly} accent slip · ${state.dictResult.missed} missed)
            <div class="dict-tokens">${state.dictResult.details.map(t => `<span class="dict-tok ${t.status}">${esc(t.expected)}${t.status === 'accent' ? ' (accent!)' : t.status === 'miss' ? ' ✗' : ' ✓'}</span>`).join('')}</div>
          </div>
        ` : ''}
      </div>
    `;
    wireAccents($('stuStage'));
    $('stuStage').querySelectorAll('[data-dtf]').forEach(b => b.addEventListener('click', () => { state.dictTierFilter = b.dataset.dtf; state.dictIdx = 0; state.dictAttempt = ''; state.dictResult = null; renderDictation(); }));
    $('sdExamPlay')?.addEventListener('click', () => AUDIO.playExamDictation(item.es, { onStatus: m => { if ($('sdStatus')) $('sdStatus').textContent = m; } }));
    $('sdSlowPlay')?.addEventListener('click', () => AUDIO.speak(item.es, { rate: 0.74 }));
    $('sdNextBtn')?.addEventListener('click', () => { state.dictIdx = (state.dictIdx + 1) % activeList.length; state.dictAttempt = ''; state.dictResult = null; state.dictShowHint = false; renderDictation(); });
    $('sdInput')?.addEventListener('input', e => { state.dictAttempt = e.target.value; });
    $('sdRevealBtn')?.addEventListener('click', () => { state.dictShowHint = !state.dictShowHint; renderDictation(); });
    $('sdCheckBtn')?.addEventListener('click', () => {
      state.dictResult = AUDIO.scoreDictation(item.es, state.dictAttempt);
      if (state.dictResult.score > state.prog.bestDict) state.prog.bestDict = state.dictResult.score;
      addXp(Math.max(5, Math.round(state.dictResult.score / 4)), state.dictResult.score >= 70);
      renderDictation();
    });
  }

  // ==================== 4. SPEAKING SIMULATOR (STUDENT-SAFE) ====================
  function renderSpeaking() {
    const topic = curTopic();
    const bank = state.spSet === 2 && STUDIOS.SPEAKING_CARDS_SET2 ? STUDIOS.SPEAKING_CARDS_SET2 : STUDIOS.SPEAKING_CARDS;
    const card = bank[topic.id] || bank.identity;
    const setLabel = state.spSet === 2 ? 'Set 2 (Higher / Alt)' : 'Set 1 (Core)';
    const mmss = `${String(Math.floor(state.spTimerSec / 60)).padStart(2, '0')}:${String(state.spTimerSec % 60).padStart(2, '0')}`;

    const top = `
      <div class="stage-toolbar" style="margin-bottom:16px">
        <div class="chip-row">
          <button type="button" class="chip ${state.spTask === 'readAloud' ? 'active' : ''}" data-stsp="readAloud">Read Aloud + Phonics</button>
          <button type="button" class="chip ${state.spTask === 'rolePlay' ? 'active' : ''}" data-stsp="rolePlay">Role Play Practice</button>
          <button type="button" class="chip ${state.spTask === 'photoCard' ? 'active' : ''}" data-stsp="photoCard">Photo Card + PALMO</button>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          <div class="tab-group">
            <button type="button" class="sub-tab ${state.spSet === 1 ? 'active' : ''}" data-stset="1">Set 1</button>
            <button type="button" class="sub-tab ${state.spSet === 2 ? 'active' : ''}" data-stset="2">Set 2</button>
          </div>
          <div class="board-timer">
            <span>Prep Timer: <span id="stuSpTimer">${mmss}</span></span>
            <button type="button" class="btn" style="padding:4px 10px" id="stuSpTog">${state.spTimerRun ? 'Pause' : 'Start'}</button>
            <button type="button" class="btn" style="padding:4px 10px" id="stuSpRes">Reset</button>
          </div>
        </div>
      </div>
    `;

    let body = '';
    if (state.spTask === 'readAloud') {
      const ra = card.readAloud;
      const legend = ra.phonicsFocus.map(k => CUR.PHONICS_GUIDE[k]).filter(Boolean);
      body = `
        <p class="sheet-kicker">AQA Paper 2 · Read Aloud Practice · ${esc(setLabel)}</p>
        <h2 class="sheet-title">${esc(topic.name)}</h2>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0">
          <button type="button" class="btn btn-primary" id="sspNorm">🔊 Hear Native Speed</button>
          <button type="button" class="btn btn-olive" id="sspSlow">🔊 Hear Slowly (0.75×)</button>
          <label class="check-row" style="margin-left:8px"><input type="checkbox" id="sspPh" ${state.spPhonics ? 'checked' : ''} /> Phonics Highlights</label>
        </div>
        <div class="q-stimulus" style="font-size:1.18rem;line-height:1.85;padding:18px 20px">${state.spPhonics ? AUDIO.highlightPhonics(ra.text) : esc(ra.text)}</div>
        ${state.spPhonics ? `<div style="padding:12px 14px;background:var(--surface);border-radius:10px;margin:12px 0;font-size:.86rem"><strong>Pronunciation Coaching:</strong><ul style="margin:6px 0 0;padding-left:18px">${legend.map(p => `<li><strong>${esc(p.label)}</strong>: ${esc(p.sound)} — <em>${esc(p.example)}</em></li>`).join('')}</ul></div>` : ''}
        <h3 style="font-family:var(--font-serif);margin:16px 0 8px">Practise Answering These Follow-Up Questions Aloud:</h3>
        <ol>${ra.followUp.map((f, i) => `<li style="margin-bottom:10px"><strong>${esc(f.q)}</strong> <button type="button" class="q-act-btn" data-sfu="${i}">🔊</button>${state.spShowHints ? `<div class="quad-answer" style="margin-top:6px"><strong>${esc(state.tier)} Example:</strong> ${esc(state.tier === 'Higher' ? f.hModel : f.fModel)}</div>` : ''}</li>`).join('')}</ol>
        <button type="button" class="btn" id="sspHintToggle">${state.spShowHints ? 'Hide Model Examples' : 'Show Model Examples (after trying aloud)'}</button>
      `;
    } else if (state.spTask === 'rolePlay') {
      const rp = card.rolePlay;
      body = `
        <p class="sheet-kicker">AQA Paper 2 · Candidate Role Play Card · ${esc(setLabel)}</p>
        <h2 class="sheet-title">${esc(rp.setting)}</h2>
        <p class="hint-text" style="margin-bottom:10px">Use the 12-minute prep timer above to plan short, accurate answers for all 5 bullets before revealing example responses.</p>
        <ol style="font-size:1rem;padding-left:20px">${rp.candidateBullets.map((b, i) => `<li style="margin-bottom:10px">${esc(b)}${state.spShowHints ? `<div class="quad-answer" style="margin-top:5px"><strong>Example:</strong> ${esc(rp.modelResponses[i])}</div>` : ''}</li>`).join('')}</ol>
        <button type="button" class="btn" id="sspHintToggle">${state.spShowHints ? 'Hide Example Responses' : 'Check Example Responses'}</button>
      `;
    } else {
      const pc = card.photoCard;
      body = `
        <p class="sheet-kicker">AQA Paper 2 · Photo Card &amp; PALMO Practice · ${esc(setLabel)}</p>
        <h2 class="sheet-title">${esc(topic.name)}</h2>
        <div style="display:flex;gap:20px;flex-wrap:wrap;margin:12px 0">
          <div class="photo-card-svg">${STUDIOS.PHOTO_SVGS[topic.id] || STUDIOS.PHOTO_SVGS.identity}</div>
          <div style="flex:1;min-width:230px">
            <h3 style="margin:0 0 8px;font-family:var(--font-serif)">Use PALMO to Describe the Photo</h3>
            <ul style="margin:0;padding-left:18px;font-size:.92rem">
              <li><strong>P — People:</strong> En la foto hay…</li>
              <li><strong>A — Action:</strong> Están + -ando / -iendo…</li>
              <li><strong>L — Location:</strong> En primer plano / Al fondo…</li>
              <li><strong>M — Mood / Weather:</strong> Parecen contentos / Hace sol…</li>
              <li><strong>O — Opinion:</strong> En mi opinión, me parece… porque…</li>
            </ul>
          </div>
        </div>
        <h3 style="font-family:var(--font-serif);margin:14px 0 8px">Conversation Practice Questions</h3>
        <ol>${pc.conversationQs.map((q, i) => `<li style="margin-bottom:8px"><strong>${esc(q)}</strong> <button type="button" class="q-act-btn" data-spc="${i}">🔊</button></li>`).join('')}</ol>
      `;
    }

    $('stuStage').innerHTML = top + `<div class="drill-card">${body}</div>`;
    $('stuStage').querySelectorAll('[data-stsp]').forEach(b => b.addEventListener('click', () => { AUDIO.stop(); state.spTask = b.dataset.stsp; state.spShowHints = false; renderSpeaking(); }));
    $('stuStage').querySelectorAll('[data-stset]').forEach(b => b.addEventListener('click', () => { AUDIO.stop(); state.spSet = Number(b.dataset.stset) || 1; state.spShowHints = false; renderSpeaking(); }));
    $('sspPh')?.addEventListener('change', e => { state.spPhonics = e.target.checked; renderSpeaking(); });
    $('sspHintToggle')?.addEventListener('click', () => { state.spShowHints = !state.spShowHints; renderSpeaking(); });
    $('sspNorm')?.addEventListener('click', () => AUDIO.speak(card.readAloud.text, { rate: 0.95 }));
    $('sspSlow')?.addEventListener('click', () => AUDIO.speak(card.readAloud.text, { rate: 0.74 }));
    $('stuStage').querySelectorAll('[data-sfu]').forEach(b => b.addEventListener('click', () => AUDIO.speak(card.readAloud.followUp[Number(b.dataset.sfu)].q, { rate: 0.9 })));
    $('stuStage').querySelectorAll('[data-spc]').forEach(b => b.addEventListener('click', () => AUDIO.speak(card.photoCard.conversationQs[Number(b.dataset.spc)].replace(/\(.*?\)/g, ''), { rate: 0.9 })));

    $('stuSpTog')?.addEventListener('click', () => {
      if (state.spTimerRun) {
        clearInterval(state.spTimerHandle); state.spTimerRun = false;
      } else {
        state.spTimerRun = true;
        state.spTimerHandle = setInterval(() => {
          state.spTimerSec = Math.max(0, state.spTimerSec - 1);
          const el = $('stuSpTimer');
          if (el) el.textContent = `${String(Math.floor(state.spTimerSec / 60)).padStart(2, '0')}:${String(state.spTimerSec % 60).padStart(2, '0')}`;
          if (state.spTimerSec <= 0) { clearInterval(state.spTimerHandle); state.spTimerRun = false; }
        }, 1000);
      }
      renderSpeaking();
    });
    $('stuSpRes')?.addEventListener('click', () => { clearInterval(state.spTimerHandle); state.spTimerRun = false; state.spTimerSec = 720; renderSpeaking(); });
  }

  // ==================== 5. WRITING COACH & SENTENCE BUILDER ====================
  function annotateModel(text) {
    let h = esc(text);
    const rules = [
      { re: /\b(es imprescindible que|es fundamental que|es importante que|si tuviera|si pudiera|si fuera|lo mejor|lo peor|lo bueno|lo malo|lo cual|suelo|cuidemos|protejamos|ahorremos|invierta)\b/gi, c: 'ann-higher' },
      { re: /\b(me encanta|me apasiona|en mi opinión|para mí|creo que|sin embargo|aunque|por un lado|por otro lado|ya que)\b/gi, c: 'ann-opinion' },
      { re: /\b(fui|fuimos|vi|vimos|comí|comimos|celebramos|participé|asistí|perdí|decidí|recogimos|era|comía|hacía|había)\b/gi, c: 'ann-past' },
      { re: /\b(voy a|vamos a|estudiaré|viajaría|iría|sería|me gustaría|me encantaría|deberíamos)\b/gi, c: 'ann-future' }
    ];
    for (const r of rules) h = h.replace(r.re, m => `<span class="${r.c}">${m}</span>`);
    return h;
  }

  function renderWriting() {
    const topic = curTopic();
    const sb = STUDIOS.SENTENCE_BUILDERS[topic.id] || STUDIOS.SENTENCE_BUILDERS.identity;
    const wm = STUDIOS.WRITING_MODELS[topic.id] || STUDIOS.WRITING_MODELS.identity;
    const targetWords = Number(state.wrTargetLen) || (state.tier === 'Higher' ? 150 : 90);
    const promptText = targetWords === 50 ? (wm.prompt50 || wm.prompt90) : targetWords === 150 ? (wm.prompt150 || wm.prompt90) : wm.prompt90;

    const top = `
      <div class="stage-toolbar" style="margin-bottom:16px">
        <div class="tab-group">
          <button type="button" class="sub-tab ${state.wrMode === 'planner' ? 'active' : ''}" data-swm="planner">Live ${targetWords}w Writing Coach</button>
          <button type="button" class="sub-tab ${state.wrMode === 'builder' ? 'active' : ''}" data-swm="builder">Sentence Builder</button>
          <button type="button" class="sub-tab ${state.wrMode === 'models' ? 'active' : ''}" data-swm="models">Grade 5 vs Grade 9</button>
        </div>
        <div class="chip-row">
          <button type="button" class="chip ${targetWords === 50 ? 'active' : ''}" data-swlen="50">50w (F Q2)</button>
          <button type="button" class="chip ${targetWords === 90 ? 'active' : ''}" data-swlen="90">90w (Overlap)</button>
          <button type="button" class="chip ${targetWords === 150 ? 'active' : ''}" data-swlen="150">150w (H Q3)</button>
        </div>
      </div>
    `;

    let body = '';
    if (state.wrMode === 'builder') {
      const built = state.wrPicked.filter(Boolean).join(' ');
      const maxR = Math.max(...sb.columns.map(c => c.items.length));
      body = `
        <p class="sheet-kicker">Interactive Sentence Builder · ${esc(topic.name)}</p>
        <h2 class="sheet-title">${esc(sb.title)}</h2>
        <div class="q-stimulus" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <strong>${built ? esc(built) : 'Tap one phrase from each column to build a Grade 7–9 sentence…'}</strong>
          <div style="display:flex;gap:6px">
            <button type="button" class="btn btn-olive" id="ssbSay" ${built ? '' : 'disabled'}>🔊 Listen</button>
            <button type="button" class="btn" id="ssbClr">Reset</button>
          </div>
        </div>
        <div class="sb-table-wrap"><table class="sb-table"><thead><tr>${sb.columns.map(c => `<th>${esc(c.head)}</th>`).join('')}</tr></thead><tbody>${Array.from({ length: maxR }, (_, r) => `<tr>${sb.columns.map((col, ci) => { const v = col.items[r] || ''; return `<td>${v ? `<button type="button" class="sb-chunk-btn ${state.wrPicked[ci] === v ? 'picked' : ''}" data-sc="${ci}" data-sv="${esc(v)}">${esc(v)}</button>` : ''}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>
      `;
    } else if (state.wrMode === 'models') {
      body = `
        <p class="sheet-kicker">How to Jump from Grade 5 to Grade 9</p>
        <h2 class="sheet-title">${esc(topic.name)}</h2>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px">
          <label class="check-row"><input type="checkbox" id="swAnnChk" ${state.wrAnnotate ? 'checked' : ''} /> Highlight Tenses, Opinions &amp; Grade 7–9 Clauses</label>
          <span class="hint-text"><span class="ann-past">Past</span> · <span class="ann-future">Future</span> · <span class="ann-opinion">Opinion</span> · <span class="ann-higher">Grade 7–9</span></span>
        </div>
        <div class="models-compare">
          <div class="model-box"><div style="display:flex;justify-content:space-between;margin-bottom:8px"><strong>Secure Grade 5</strong><button type="button" class="q-act-btn" id="sm5">🔊</button></div><p style="margin:0;line-height:1.75">${state.wrAnnotate ? annotateModel(wm.grade5) : esc(wm.grade5)}</p></div>
          <div class="model-box grade9"><div style="display:flex;justify-content:space-between;margin-bottom:8px"><strong style="color:var(--navy)">Grade 9 Model</strong><button type="button" class="q-act-btn" id="sm9">🔊</button></div><p style="margin:0;line-height:1.75">${state.wrAnnotate ? annotateModel(wm.grade9) : esc(wm.grade9)}</p></div>
        </div>
      `;
    } else {
      const txt = state.wrDraft, words = txt.trim() ? txt.trim().split(/\s+/).length : 0, low = txt.toLowerCase();
      const checks = [
        [`Words: ${words} / ~${targetWords}`, words >= Math.max(35, targetWords - 15)],
        ['Present Time Frame', /\b(soy|estoy|tengo|hago|voy|vivo|como|juego|suelo|me llevo|uso|reciclo|normalmente)\b/.test(low)],
        ['Past Time Frame', /\b(fui|fuimos|tuve|hice|vi|comí|visité|jugué|era|comía|hacía|había|ayer|pasado|antes|he\s+\w+(ado|ido|hecho))\b/.test(low)],
        ['Future / Conditional', /\b(voy a|vamos a|gustaría|encantaría|sería|viajaría|estudiaré|iré|haré|futuro|próximo)\b/.test(low)],
        ['Opinions + Reasons', /\b(me gusta|me encanta|prefiero|creo que|pienso que|en mi opinión|porque|ya que|dado que)\b/.test(low)],
        ['Connectives', /\b(aunque|sin embargo|no obstante|pero|además|por un lado|por otro lado|así que)\b/.test(low)],
        ['Negative', /\b(no\s|nunca|jamás|apenas|tampoco|nada|ya no)\b/.test(low)],
        ['Grade 7–9 Structure', /\b(lo bueno|lo malo|lo mejor|lo peor|si tuviera|si pudiera|si fuera|es importante que|es imprescindible que|lo cual|suelo)\b/.test(low)]
      ];
      body = `
        <p class="sheet-kicker">AQA Paper 4 Live Writing Coach (~${targetWords} words)</p>
        <h2 class="sheet-title">${esc(topic.name)}</h2>
        <div class="q-stimulus">${esc(promptText)}</div>
        <textarea id="swArea" class="form-textarea" style="min-height:160px" placeholder="Write your Spanish draft here — your AQA checklist updates automatically…">${esc(txt)}</textarea>
        ${accentBarHTML('swArea')}
        <div class="rubric-grid">${checks.map(([l, ok]) => `<div class="rubric-pill ${ok ? 'met' : ''}">${ok ? '✓ ' : '○ '}${l}</div>`).join('')}</div>
      `;
    }

    $('stuStage').innerHTML = top + `<div class="drill-card">${body}</div>`;
    $('stuStage').querySelectorAll('[data-swm]').forEach(b => b.addEventListener('click', () => { state.wrMode = b.dataset.swm; renderWriting(); }));
    $('stuStage').querySelectorAll('[data-swlen]').forEach(b => b.addEventListener('click', () => { state.wrTargetLen = Number(b.dataset.swlen) || 90; state.wrMode = 'planner'; renderWriting(); }));
    $('stuStage').querySelectorAll('[data-sc]').forEach(b => b.addEventListener('click', () => { state.wrPicked[Number(b.dataset.sc)] = b.dataset.sv; renderWriting(); }));
    $('ssbSay')?.addEventListener('click', () => AUDIO.speak(state.wrPicked.filter(Boolean).join(' '), { rate: 0.9 }));
    $('ssbClr')?.addEventListener('click', () => { state.wrPicked = []; renderWriting(); });
    $('swAnnChk')?.addEventListener('change', e => { state.wrAnnotate = e.target.checked; renderWriting(); });
    $('sm5')?.addEventListener('click', () => AUDIO.speak(wm.grade5, { rate: 0.92 }));
    $('sm9')?.addEventListener('click', () => AUDIO.speak(wm.grade9, { rate: 0.92 }));
    wireAccents($('stuStage'));
    $('swArea')?.addEventListener('input', e => {
      state.wrDraft = e.target.value;
      const pos = e.target.selectionStart;
      renderWriting();
      const el = $('swArea');
      if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    });
  }

  function renderActiveTab() {
    document.querySelectorAll('[data-stutab]').forEach(b => {
      const act = b.dataset.stutab === state.tab;
      b.classList.toggle('active', act);
      b.setAttribute('aria-selected', String(act));
    });
    if (state.tab === 'flashcards') renderFlashcards();
    else if (state.tab === 'verbs') renderVerbs();
    else if (state.tab === 'dictation') renderDictation();
    else if (state.tab === 'speaking') renderSpeaking();
    else renderWriting();
  }

  // Bind navigation & curriculum controls
  document.querySelectorAll('[data-stutab]').forEach(b => b.addEventListener('click', () => {
    AUDIO.stop();
    state.tab = b.dataset.stutab;
    renderActiveTab();
  }));

  $('stuTrackSelect').addEventListener('change', e => {
    state.trackId = e.target.value;
    state.tier = curTrack().defaultTier;
    document.querySelectorAll('[data-stutier]').forEach(b => b.classList.toggle('active', b.dataset.stutier === state.tier));
    populateHT(); populateTopic(); syncFromCurriculum(); nextVerb(); renderActiveTab();
  });
  $('stuHtSelect').addEventListener('change', e => {
    state.ht = Number(e.target.value);
    populateTopic(); syncFromCurriculum(); nextVerb(); renderActiveTab();
  });
  $('stuTopicSelect').addEventListener('change', e => {
    state.topicId = e.target.value;
    syncFromCurriculum(); nextVerb(); renderActiveTab();
  });
  document.querySelectorAll('[data-stutier]').forEach(b => b.addEventListener('click', () => {
    state.tier = b.dataset.stutier;
    document.querySelectorAll('[data-stutier]').forEach(x => x.classList.toggle('active', x === b));
    renderActiveTab();
  }));
  $('stuResetProgressBtn').addEventListener('click', () => {
    state.prog = { xp: 0, streak: 0, mastered: [], bestDict: 0 };
    saveProgress();
    renderActiveTab();
  });

  populateRibbon();
  renderStats();
  nextVerb();
  renderActiveTab();
})();
