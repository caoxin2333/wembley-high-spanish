/* Wembley High Spanish — Main Application Controller
 * Drives all 6 studios aligned to AQA GCSE Spanish (8692) & WHTC 2026–27 Curriculum Map. */
'use strict';

(() => {
  const CUR = window.SPANISH_CURRICULUM;
  const VERBS = window.SPANISH_VERBS;
  const AUDIO = window.SPANISH_AUDIO;
  const DOCX = window.SPANISH_DOCX;
  const BANK = window.SPANISH_BANK;
  const STUDIOS = window.SPANISH_STUDIOS;

  const $ = id => document.getElementById(id);
  const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function ukToday() {
    const d = new Date();
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  }

  function formatUkDueDate(raw) {
    const m = String(raw || '').trim().match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2}|\d{4})$/);
    if (!m) return String(raw || '').trim();
    const day = Number(m[1]), month = Number(m[2]);
    let year = Number(m[3]);
    if (year < 100) year += 2000;
    const d = new Date(Date.UTC(year, month - 1, day));
    if (Number.isNaN(d.getTime()) || d.getUTCMonth() !== month - 1 || d.getUTCDate() !== day) return String(raw || '').trim();
    return `${WEEKDAYS[d.getUTCDay()]}, ${day} ${MONTHS[month - 1]} ${year}`;
  }

  // ==================== SHARED APPLICATION STATE ====================
  const state = {
    studio: 'worksheets',
    trackId: 'y10_std',
    ht: 1,
    topicId: 'travel',
    tier: 'Higher',
    // Worksheets
    wsTitle: '',
    wsDueDate: '',
    wsView: 'both',
    wsVersion: 'A',
    wsHasShadow: false,
    wsCount: 4,
    wsQuestions: [],
    wsLockedIds: [],
    wsFlaggedIds: [],
    wsUndoStack: [],
    wsBoardIdx: 0,
    wsBoardReveal: 0,
    wsSend: { tint: 'none', size: 'standard', spacing: false, boxed: false },
    // Starters
    starterVar: 1,
    starterLevel: 'middle',
    starterView: 'questions',
    starterSeed: 1,
    starterDate: ukToday(),
    starterLo: '',
    starterShowLo: true,
    // Verbs
    verbMode: 'conjugate',
    verbTenses: ['present', 'preterite', 'conditional'],
    verbGroup: 'curriculum',
    verbPrompt: null,
    verbStreak: 0,
    verbRight: 0,
    verbTotal: 0,
    verbFeedback: null,
    // Vocab
    vocabPack: 'topic',
    vocabSearch: '',
    vocabTierFilter: 'all',
    vocabShowAllCards: false,
    vocabTestLen: 15,
    vocabHideEnglish: false,
    vocabFlagged: [],
    vocabShowTest: false,
    // Speaking & Dictation
    speakingTask: 'readAloud',
    spSet: 1,
    spPhonics: true,
    spTeacherReveal: false,
    spDictIdx: 0,
    spDictAttempt: '',
    spDictResult: null,
    spTimerSec: 720,
    spTimerBase: 720,
    spTimerRunning: false,
    spTimerHandle: null,
    // Writing & Sentence Builder
    writingMode: 'builder',
    wrTargetLen: 90,
    wrAnnotate: true,
    wrPickedChunks: [],
    wrDraft: ''
  };

  function currentTrack() { return CUR.getTrack(state.trackId); }
  function currentHT() { return CUR.getHalfTerm(state.trackId, state.ht); }
  function currentTopic() { return CUR.getTopic(state.topicId); }

  function accentBarHTML(targetId) {
    return `<div class="accent-bar no-print" role="group" aria-label="Spanish accent keys"><span class="hint-text" style="margin-right:4px">Accents:</span>${AUDIO.ACCENT_CHARS.map(ch => `<button type="button" class="accent-key" data-accent-target="${targetId}" data-accent-char="${ch}">${ch}</button>`).join('')}</div>`;
  }

  // ==================== CURRICULUM RIBBON ====================
  function populateCurriculumControls() {
    $('trackSelect').innerHTML = CUR.YEAR_TRACKS.map(t => `<option value="${t.id}">${esc(t.label)} · ${esc(t.badge)}</option>`).join('');
    $('trackSelect').value = state.trackId;
    populateHTSelect();
    populateTopicSelect();
    renderCurriculumSummary();
  }

  function populateHTSelect() {
    const track = currentTrack();
    $('htSelect').innerHTML = track.halfTerms.map(h => `<option value="${h.ht}">HT${h.ht}: ${esc(h.title)}</option>`).join('');
    if (!track.halfTerms.some(h => h.ht === state.ht)) state.ht = track.halfTerms[0].ht;
    $('htSelect').value = String(state.ht);
  }

  function populateTopicSelect() {
    const ht = currentHT();
    const groups = CUR.AQA_THEMES.map(theme => {
      const opts = theme.topics.map(tp => {
        const inHT = ht.topicIds.includes(tp.id);
        return `<option value="${tp.id}">${inHT ? '★ ' : ''}${esc(tp.name)}</option>`;
      }).join('');
      return `<optgroup label="${esc(theme.code)}: ${esc(theme.name)}">${opts}</optgroup>`;
    }).join('');
    $('topicFilterSelect').innerHTML = groups;
    if (!ht.topicIds.includes(state.topicId)) state.topicId = ht.topicIds[0];
    $('topicFilterSelect').value = state.topicId;
  }

  function syncCurriculumDrivenDefaults() {
    const ht = currentHT();
    state.verbTenses = ht.tenses.filter(t => VERBS.TENSES[t]);
    if (!state.verbTenses.length) state.verbTenses = ['present'];
    state.starterLo = `Use ${ht.tenses.slice(0, 2).map(t => VERBS.TENSES[t]?.name || t).join(' & ')} on ${ht.title}`;
    if ($('starterLoInput')) $('starterLoInput').value = state.starterLo;
    state.spDictIdx = 0;
    state.spDictResult = null;
    state.spDictAttempt = '';
    state.wrPickedChunks = [];
    renderVerbTenseCheckboxes();
  }

  function renderCurriculumSummary() {
    const track = currentTrack(), ht = currentHT(), topic = currentTopic(), theme = CUR.getThemeForTopic(topic.id);
    const tensePills = ht.tenses.map(t => `<span class="c-pill tense">${esc(VERBS.TENSES[t]?.name || t)}</span>`).join('');
    const focusPills = ht.speakingFocus.map(f => `<span class="c-pill">${esc(f)}</span>`).join('');
    $('curriculumSummaryBar').innerHTML = `
      <div><strong>${esc(track.label)} · HT${ht.ht}: ${esc(ht.title)}</strong> — <span style="opacity:.88">${esc(theme.code)}: ${esc(topic.name)}</span></div>
      <div class="curriculum-pills">
        <span style="opacity:.8;font-size:.76rem">Curriculum Tenses:</span> ${tensePills}
        <span style="opacity:.8;font-size:.76rem;margin-left:4px">Speaking:</span> ${focusPills}
      </div>
    `;
  }

  // ==================== 1. WORKSHEETS & PAPERS ====================
  function selectedWsSkills() {
    return [...document.querySelectorAll('.ws-skill-check:checked')].map(el => el.value);
  }

  function isKs3Track() {
    return state.trackId === 'y7' || state.trackId === 'y8';
  }

  function wsPool() {
    const skills = selectedWsSkills();
    const allTopics = $('wsIncludeAllTopics')?.checked;
    const htTopics = new Set([...currentHT().topicIds, state.topicId]);
    const ks3 = isKs3Track();

    let candidates = BANK.WORKSHEET_QUESTIONS.filter(q => {
      if (skills.length && !skills.includes(q.skill)) return false;
      // KS3 Year 7/8 protection: never pull Higher-tier GCSE tasks into KS3 packs
      if (ks3 && q.tier === 'Higher') return false;
      // GCSE tier protection: exclude KS3-tagged Y7/Y8 tasks from GCSE packs unless mock-mix fallback needed
      if (!ks3 && q.ks3Track) return false;
      return true;
    });

    // Score & prioritise by exact KS3 HT match, topic match, and tier match
    const scored = candidates.map(q => {
      let score = 0;
      if (ks3 && q.ks3Track === state.trackId && q.ks3Ht === state.ht) score += 100;
      else if (ks3 && q.ks3Track === state.trackId) score += 40;
      if (!allTopics && q.topicId === state.topicId) score += 30;
      else if (!allTopics && htTopics.has(q.topicId)) score += 18;
      if (q.tier === state.tier) score += 12;
      return { q, score };
    });
    scored.sort((a, b) => b.score - a.score);
    return scored.map(x => x.q);
  }

  function pushWsUndo(label) {
    state.wsUndoStack.push({
      label,
      questions: [...state.wsQuestions],
      locked: [...state.wsLockedIds],
      flagged: [...state.wsFlaggedIds],
      hasShadow: state.wsHasShadow,
      version: state.wsVersion
    });
    if (state.wsUndoStack.length > 20) state.wsUndoStack.shift();
    $('wsUndoBtn').disabled = false;
  }

  function buildWorksheet(keepLocks = true) {
    if (state.wsQuestions.length) pushWsUndo('rebuild worksheet');
    const pool = wsPool();
    const targetCount = Number(state.wsCount) || 4;
    const locked = keepLocks ? state.wsQuestions.filter(q => state.wsLockedIds.includes(q.id)) : [];
    const chosen = [...locked];
    // Prefer distinct skills first for a balanced multi-skill AQA sheet
    const usedSkills = new Set(chosen.map(c => c.skill));
    for (const q of pool) {
      if (chosen.length >= targetCount) break;
      if (!chosen.some(c => c.id === q.id) && !usedSkills.has(q.skill)) {
        chosen.push(q);
        usedSkills.add(q.skill);
      }
    }
    for (const q of pool) {
      if (chosen.length >= targetCount) break;
      if (!chosen.some(c => c.id === q.id)) chosen.push(q);
    }
    const fallbackPool = isKs3Track()
      ? BANK.WORKSHEET_QUESTIONS.filter(q => q.tier === 'Foundation')
      : BANK.WORKSHEET_QUESTIONS.filter(q => !q.ks3Track);
    for (const q of fallbackPool) {
      if (chosen.length >= targetCount) break;
      if (!chosen.some(c => c.id === q.id)) chosen.push(q);
    }
    state.wsQuestions = chosen;
    state.wsBoardIdx = 0;
    state.wsBoardReveal = 0;
    $('wsNotice').textContent = '';
    renderWorksheetStudio();
  }

  function activeVariantOf(q) {
    if (state.wsVersion === 'B' && q.shadowB) {
      return {
        ...q,
        prompt: q.shadowB.prompt || q.prompt,
        stimulus: q.shadowB.stimulus !== undefined ? q.shadowB.stimulus : q.stimulus,
        audioScript: q.shadowB.audioScript || q.audioScript,
        subQuestions: q.shadowB.subQuestions ?? q.subQuestions,
        markScheme: q.shadowB.markScheme,
        modelAnswer: q.shadowB.modelAnswer
      };
    }
    return q;
  }

  function applySendClasses(sheetEl) {
    sheetEl.className = 'paper-sheet';
    if (state.wsSend.tint !== 'none') sheetEl.classList.add(`send-tint-${state.wsSend.tint}`);
    if (state.wsSend.size === 'large') sheetEl.classList.add('send-size-large');
    if (state.wsSend.size === 'xl') sheetEl.classList.add('send-size-xl');
    if (state.wsSend.spacing) sheetEl.classList.add('send-spacing');
    if (state.wsSend.boxed) sheetEl.classList.add('send-boxed');
  }

  function renderWorksheetStudio() {
    const qs = state.wsQuestions;
    const totalMarks = qs.reduce((s, q) => s + q.marks, 0);
    const track = currentTrack(), ht = currentHT();
    const customTitle = state.wsTitle.trim();
    const title = customTitle || `${track.label} Spanish — HT${ht.ht}: ${ht.title}`;
    const dueLine = state.wsDueDate.trim() ? `<p class="sheet-due-date"><b>Due Date:</b> ${esc(formatUkDueDate(state.wsDueDate))}</p>` : '';
    const verLabel = state.wsHasShadow ? (state.wsVersion === 'B' ? 'PAPER B (SHADOW)' : 'PAPER A') : (isKs3Track() ? 'KS3 TENSE-STRICT PACK' : 'AQA 8692 PRACTICE PACK');

    $('wsSummaryStats').textContent = `${qs.length} tasks · ${totalMarks} marks · ${state.tier} Tier${state.wsHasShadow ? ' · Paper A + Paper B (Shadow)' : ''}`;
    $('wsPaperVersionGroup').hidden = !state.wsHasShadow;
    $('wsShadowBtn').textContent = state.wsHasShadow ? '✓ Shadow Paper B Ready' : '+ Paper B';

    // Pinpoint banner
    const flaggedQs = qs.filter(q => state.wsFlaggedIds.includes(q.id));
    $('wsPinpointBanner').hidden = flaggedQs.length === 0;
    if (flaggedQs.length) {
      $('wsPinpointText').textContent = `${flaggedQs.length} weak ${flaggedQs.length === 1 ? 'task' : 'tasks'} flagged (${flaggedQs.map(q => q.skill).join(', ')}) — generate a targeted reinforcement sheet.`;
    }

    // Student Worksheet Sheet
    const sheetEl = $('wsPaperSheet');
    applySendClasses(sheetEl);
    sheetEl.innerHTML = `
      <div class="sheet-header">
        <p class="sheet-kicker">${isKs3Track() ? 'WHTC KS3 Spanish' : 'AQA GCSE Spanish (8692)'} · ${esc(state.tier)} · ${esc(verLabel)}</p>
        <h2 class="sheet-title">${esc(title)}</h2>
        ${dueLine}
        <div class="sheet-meta-row">
          <span>Name: ____________________________ &nbsp; Class: ________</span>
          <span>Total: ${totalMarks} marks · Dictionaries are not allowed</span>
        </div>
      </div>
      ${qs.map((orig, idx) => {
        const q = activeVariantOf(orig);
        const locked = state.wsLockedIds.includes(orig.id);
        const flagged = state.wsFlaggedIds.includes(orig.id);
        const tp = CUR.getTopic(orig.topicId);
        const photoHtml = q.photoTopicId && STUDIOS.PHOTO_SVGS[q.photoTopicId]
          ? `<div class="photo-card-svg ws-photo-embed">${STUDIOS.PHOTO_SVGS[q.photoTopicId]}</div>`
          : '';
        const audioHtml = q.audioScript
          ? `<div class="ws-audio-bar no-print">
               <button type="button" class="btn btn-primary" data-ws-audio="${idx}" data-ws-rate="0.94">🔊 Play Listening Audio</button>
               <button type="button" class="btn btn-olive" data-ws-audio="${idx}" data-ws-rate="0.74">🔊 Slow (0.75×)</button>
               <button type="button" class="btn" data-ws-stop="1">■ Stop</button>
               <span class="hint-text">Transcript appears on Teacher Mark Scheme below</span>
             </div>`
          : '';
        return `
          <article class="q-card">
            <div class="q-actions-bar no-print">
              <div class="q-badges">
                <span class="q-badge skill">${esc(q.skill)}</span>
                <span class="q-badge ${q.tier === 'Higher' ? 'tier-higher' : ''}">${esc(q.tier)}</span>
                ${orig.ks3Track ? `<span class="q-badge">${esc(orig.ks3Track.toUpperCase())} HT${orig.ks3Ht}</span>` : ''}
                <span class="q-badge">${esc(tp.name)}</span>
                <span class="q-badge">${q.marks} marks</span>
              </div>
              <div class="q-btn-row">
                <button type="button" class="q-act-btn" data-ws-up="${idx}" ${idx === 0 ? 'disabled' : ''} aria-label="Move task ${idx + 1} up">↑</button>
                <button type="button" class="q-act-btn" data-ws-down="${idx}" ${idx === qs.length - 1 ? 'disabled' : ''} aria-label="Move task ${idx + 1} down">↓</button>
                <button type="button" class="q-act-btn" data-ws-lock="${orig.id}" aria-pressed="${locked}">${locked ? '🔒 Locked' : 'Lock'}</button>
                <button type="button" class="q-act-btn" data-ws-flag="${orig.id}" aria-pressed="${flagged}">${flagged ? '⚑ Flagged' : '⚑ Flag'}</button>
                <button type="button" class="q-act-btn" data-ws-swap="${idx}" ${locked ? 'disabled' : ''}>↻ Swap</button>
                <button type="button" class="q-act-btn" data-ws-del="${idx}" ${locked || qs.length <= 1 ? 'disabled' : ''} aria-label="Remove task ${idx + 1}">×</button>
              </div>
            </div>
            <div class="q-stem-row">
              <span class="q-num">${idx + 1}</span>
              <div class="q-body">
                <h3>${esc(q.title)}</h3>
                <p style="margin:0 0 6px;white-space:pre-line">${esc(q.prompt)}</p>
                ${photoHtml}
                ${audioHtml}
                <div class="q-stimulus">${esc(q.stimulus)}</div>
                ${q.subQuestions && q.subQuestions.length
                  ? `<ol class="q-sublist" type="a">${q.subQuestions.map(sq => `<li>${esc(sq)}<div class="answer-line"></div></li>`).join('')}</ol>`
                  : `<div class="answer-line"></div><div class="answer-line"></div><div class="answer-line"></div>`}
              </div>
            </div>
            <div class="q-total">(Total for Task ${idx + 1}: ${q.marks} marks)</div>
          </article>
        `;
      }).join('')}
    `;

    // Mark Scheme & Annotated Model Answers Sheet
    const ansEl = $('wsAnswerSheet');
    ansEl.innerHTML = `
      <div class="sheet-header">
        <p class="sheet-kicker">Teacher Mark Scheme, Transcripts &amp; Model Answers · ${esc(verLabel)}</p>
        <h2 class="sheet-title">${esc(title)} — Solutions</h2>
        ${dueLine}
      </div>
      ${qs.map((orig, idx) => {
        const q = activeVariantOf(orig);
        return `
          <article class="q-card">
            <div class="q-stem-row">
              <span class="q-num">${idx + 1}</span>
              <div class="q-body">
                <h3>${esc(q.title)} (${q.marks} marks)</h3>
                ${q.audioScript ? `<div class="q-stimulus" style="margin:6px 0 10px"><strong>Teacher Listening Transcript:</strong> ${esc(q.audioScript)}</div>` : ''}
                <ul style="margin:6px 0 10px;padding-left:18px">
                  ${q.markScheme.map(line => `<li style="margin-bottom:4px">${esc(line)}</li>`).join('')}
                </ul>
                <div class="quad-answer" style="white-space:pre-line"><strong>Model Answer:</strong>\n${esc(q.modelAnswer)}</div>
              </div>
            </div>
          </article>
        `;
      }).join('')}
    `;

    // Visibility & Board Mode
    const isBoard = state.wsView === 'board';
    $('wsBoardView').hidden = !isBoard;
    sheetEl.hidden = isBoard || state.wsView === 'ms';
    ansEl.hidden = isBoard || state.wsView === 'student';
    if (isBoard) renderWorksheetBoard();

    // Wire per-question actions & audio
    sheetEl.querySelectorAll('[data-ws-up]').forEach(b => b.addEventListener('click', () => moveWsTask(Number(b.dataset.wsUp), -1)));
    sheetEl.querySelectorAll('[data-ws-down]').forEach(b => b.addEventListener('click', () => moveWsTask(Number(b.dataset.wsDown), 1)));
    sheetEl.querySelectorAll('[data-ws-lock]').forEach(b => b.addEventListener('click', () => toggleWsLock(b.dataset.wsLock)));
    sheetEl.querySelectorAll('[data-ws-flag]').forEach(b => b.addEventListener('click', () => toggleWsFlag(b.dataset.wsFlag)));
    sheetEl.querySelectorAll('[data-ws-swap]').forEach(b => b.addEventListener('click', () => swapWsTask(Number(b.dataset.wsSwap))));
    sheetEl.querySelectorAll('[data-ws-del]').forEach(b => b.addEventListener('click', () => removeWsTask(Number(b.dataset.wsDel))));
    sheetEl.querySelectorAll('[data-ws-audio]').forEach(b => b.addEventListener('click', () => {
      const q = activeVariantOf(qs[Number(b.dataset.wsAudio)]);
      if (q && q.audioScript) AUDIO.speak(q.audioScript, { rate: Number(b.dataset.wsRate) || 0.94 });
    }));
    sheetEl.querySelectorAll('[data-ws-stop]').forEach(b => b.addEventListener('click', () => AUDIO.stop()));
  }

  function renderWorksheetBoard() {
    const qs = state.wsQuestions;
    if (!qs.length) return;
    state.wsBoardIdx = Math.max(0, Math.min(state.wsBoardIdx, qs.length - 1));
    const q = activeVariantOf(qs[state.wsBoardIdx]);
    const pills = qs.map((_, i) => `<button type="button" class="chip ${i === state.wsBoardIdx ? 'brand-active' : ''}" data-board-jump="${i}">Task ${i + 1}</button>`).join('');
    const photoHtml = q.photoTopicId && STUDIOS.PHOTO_SVGS[q.photoTopicId]
      ? `<div class="photo-card-svg ws-photo-embed" style="margin:12px 0">${STUDIOS.PHOTO_SVGS[q.photoTopicId]}</div>`
      : '';
    $('wsBoardView').innerHTML = `
      <div class="board-top">
        <div class="chip-row">${pills}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn" id="boardPrevBtn" ${state.wsBoardIdx === 0 ? 'disabled' : ''}>← Previous</button>
          <button type="button" class="btn" id="boardNextBtn" ${state.wsBoardIdx === qs.length - 1 ? 'disabled' : ''}>Next →</button>
          <button type="button" class="btn btn-olive" id="boardSpeakBtn">🔊 ${q.audioScript ? 'Play Listening Audio' : 'Read Spanish Text'}</button>
        </div>
      </div>
      <div style="font-size:1.12rem">
        <p class="sheet-kicker">Classroom Walkthrough · Task ${state.wsBoardIdx + 1} of ${qs.length} · ${esc(q.skill)} (${q.marks} marks)</p>
        <h2 class="sheet-title" style="margin-bottom:10px">${esc(q.title)}</h2>
        <p style="white-space:pre-line;font-weight:600">${esc(q.prompt)}</p>
        ${photoHtml}
        <div class="q-stimulus" style="font-size:1.18rem;padding:16px 20px">${esc(q.stimulus)}</div>
        ${q.subQuestions && q.subQuestions.length ? `<ol class="q-sublist" type="a" style="font-size:1.08rem">${q.subQuestions.map(sq => `<li>${esc(sq)}</li>`).join('')}</ol>` : ''}
      </div>
      <div style="margin-top:18px;padding-top:14px;border-top:1px dashed var(--border-strong);display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="btn btn-primary" id="boardRevealStepBtn">${state.wsBoardReveal === 0 ? 'Reveal Mark Scheme' : state.wsBoardReveal === 1 ? 'Reveal Full Model Answer' : 'All Steps Shown'}</button>
        <button type="button" class="btn" id="boardHideBtn">Hide Answers</button>
      </div>
      ${state.wsBoardReveal >= 1 ? `<div style="margin-top:12px;padding:14px;background:var(--surface);border-radius:10px">${q.audioScript ? `<p style="margin:0 0 8px"><strong>Transcript:</strong> ${esc(q.audioScript)}</p>` : ''}<strong>Examiner Mark Scheme:</strong><ul>${q.markScheme.map(m => `<li>${esc(m)}</li>`).join('')}</ul></div>` : ''}
      ${state.wsBoardReveal >= 2 ? `<div class="quad-answer" style="margin-top:10px;padding:14px;white-space:pre-line;font-size:1.02rem"><strong>Model Answer:</strong>\n${esc(q.modelAnswer)}</div>` : ''}
    `;
    $('wsBoardView').querySelectorAll('[data-board-jump]').forEach(b => b.addEventListener('click', () => { state.wsBoardIdx = Number(b.dataset.boardJump); state.wsBoardReveal = 0; renderWorksheetBoard(); }));
    $('boardPrevBtn')?.addEventListener('click', () => { state.wsBoardIdx--; state.wsBoardReveal = 0; renderWorksheetBoard(); });
    $('boardNextBtn')?.addEventListener('click', () => { state.wsBoardIdx++; state.wsBoardReveal = 0; renderWorksheetBoard(); });
    $('boardSpeakBtn')?.addEventListener('click', () => AUDIO.speak(q.audioScript || q.stimulus, { rate: 0.92 }));
    $('boardRevealStepBtn')?.addEventListener('click', () => { state.wsBoardReveal = Math.min(2, state.wsBoardReveal + 1); renderWorksheetBoard(); });
    $('boardHideBtn')?.addEventListener('click', () => { state.wsBoardReveal = 0; renderWorksheetBoard(); });
  }

  function moveWsTask(idx, delta) {
    const next = idx + delta;
    if (next < 0 || next >= state.wsQuestions.length) return;
    pushWsUndo('reorder tasks');
    const copy = [...state.wsQuestions];
    [copy[idx], copy[next]] = [copy[next], copy[idx]];
    state.wsQuestions = copy;
    renderWorksheetStudio();
  }

  function toggleWsLock(id) {
    pushWsUndo('toggle lock');
    state.wsLockedIds = state.wsLockedIds.includes(id) ? state.wsLockedIds.filter(x => x !== id) : [...state.wsLockedIds, id];
    renderWorksheetStudio();
  }

  function toggleWsFlag(id) {
    state.wsFlaggedIds = state.wsFlaggedIds.includes(id) ? state.wsFlaggedIds.filter(x => x !== id) : [...state.wsFlaggedIds, id];
    renderWorksheetStudio();
  }

  function swapWsTask(idx) {
    const current = state.wsQuestions[idx];
    const usedIds = new Set(state.wsQuestions.map(q => q.id));
    const pool = wsPool();
    const replacement = pool.find(q => !usedIds.has(q.id) && q.topicId === current.topicId)
      || pool.find(q => !usedIds.has(q.id) && q.skill === current.skill)
      || pool.find(q => !usedIds.has(q.id))
      || BANK.WORKSHEET_QUESTIONS.find(q => !usedIds.has(q.id));
    if (!replacement) { $('wsNotice').textContent = 'All matching tasks are already in this pack.'; return; }
    pushWsUndo('swap task');
    state.wsQuestions[idx] = replacement;
    $('wsNotice').textContent = `Swapped Task ${idx + 1} with "${replacement.title}".`;
    renderWorksheetStudio();
  }

  function removeWsTask(idx) {
    if (state.wsQuestions.length <= 1) return;
    pushWsUndo('remove task');
    state.wsQuestions.splice(idx, 1);
    renderWorksheetStudio();
  }

  function buildPinpointFollowUp() {
    const flagged = state.wsQuestions.filter(q => state.wsFlaggedIds.includes(q.id));
    if (!flagged.length) return;
    pushWsUndo('build Pinpoint follow-up');
    const flaggedTopics = new Set(flagged.map(q => q.topicId));
    const flaggedSkills = new Set(flagged.map(q => q.skill));
    const matched = BANK.WORKSHEET_QUESTIONS.filter(q => flaggedTopics.has(q.topicId) || flaggedSkills.has(q.skill));
    state.wsQuestions = matched.slice(0, 4);
    state.wsHasShadow = true;
    state.wsVersion = 'B';
    state.wsTitle = `Pinpoint Follow-Up: ${[...flaggedSkills].join(' + ')}`;
    $('wsTitleInput').value = state.wsTitle;
    state.wsFlaggedIds = [];
    $('wsNotice').textContent = 'Built targeted Pinpoint Follow-Up using Shadow Paper B variants!';
    renderWorksheetStudio();
  }

  // ==================== 2. 16:9 LESSON STARTERS ====================
  function buildStarterData() {
    const track = currentTrack(), ht = currentHT(), prevHT = CUR.getPreviousHalfTerm(state.trackId, state.ht);
    const seedOffset = (state.starterVar - 1) * 2 + (state.starterSeed - 1);

    // Q1: Retrieval vocab from previous Half Term
    const prevTopicId = prevHT.topicIds[0] || 'identity';
    const prevVocab = BANK.VOCAB_PACKS[prevTopicId] || BANK.VOCAB_PACKS.identity;
    const q1Items = Array.from({ length: 4 }, (_, i) => prevVocab[(i + seedOffset) % prevVocab.length]);

    // Q2: 3-Tense Verb Workout matching current HT tenses
    const verbsPool = VERBS.verbsForTopics(ht.topicIds).filter(v => !v.allowedTenses);
    const verbPick = verbsPool[seedOffset % verbsPool.length] || VERBS.VERBS[0];
    const tenses = ht.tenses.filter(t => VERBS.TENSES[t] && t !== 'imperative');
    const tenseList = tenses.length >= 3 ? tenses.slice(0, 3) : [...tenses, 'present', 'preterite', 'near_future'].filter((v, i, a) => a.indexOf(v) === i).slice(0, 3);
    const pIdx = state.starterLevel === 'bottom' ? 0 : (seedOffset % 4);
    const q2Drills = tenseList.map(t => ({
      tenseName: VERBS.TENSES[t].name,
      prompt: `${VERBS.PERSONS[pIdx].pronoun} — ${verbPick.inf} (${VERBS.TENSES[t].name})`,
      answer: VERBS.conjugate(verbPick, t, pIdx)
    }));

    // Q3: Spot the GCSE Mistake (3 errors)
    const errTopic = BANK.ERROR_SPOTS.filter(e => e.topicIds.includes(state.topicId));
    const errAll = [...errTopic, ...BANK.ERROR_SPOTS.filter(e => !e.topicIds.includes(state.topicId))];
    const q3Items = Array.from({ length: state.starterLevel === 'bottom' ? 2 : 3 }, (_, i) => errAll[(i + seedOffset) % errAll.length]);

    // Q4: Grade 4 -> Grade 9 Extension
    const upg = BANK.GRADE_UPGRADES.find(u => u.topicIds.includes(state.topicId)) || BANK.GRADE_UPGRADES[seedOffset % BANK.GRADE_UPGRADES.length];

    return { track, ht, prevHT, prevTopicId, q1Items, verbPick, q2Drills, q3Items, upg };
  }

  function renderStarterStudio() {
    const d = buildStarterData();
    const showA = state.starterView === 'answers';
    const levelLabel = { bottom: 'Foundation Scaffold', middle: 'Core GCSE', top: 'Grade 7–9 Stretch' }[state.starterLevel];
    $('starterProvenanceNote').textContent = `Q1 retrieves HT${d.prevHT.ht} (${d.prevHT.title}) · Q2–Q4 build HT${d.ht.ht} (${d.ht.title}) · ${levelLabel}`;

    $('starterSlide').innerHTML = `
      <div class="starter-slide-head">
        <div>
          <h2>${esc(d.ht.title)} <span style="font-size:.95rem;color:var(--muted);font-family:var(--font-sans)">· Starter ${state.starterVar} (${esc(levelLabel)})</span></h2>
          ${state.starterShowLo ? `<p class="starter-lo">L.O.: ${esc(state.starterLo)}</p>` : ''}
        </div>
        <div class="starter-date-box">
          <div>${esc(d.track.label)} · AQA 8692</div>
          <div style="color:var(--muted);font-weight:600">${esc(state.starterDate || '____ / ____ / ______')}</div>
        </div>
      </div>
      <div class="starter-quadrants">
        <div class="starter-quad">
          <div class="quad-head"><span>1 · Retrieval (${esc(d.prevHT.title)})</span><span>Vocab &amp; Phonics</span></div>
          <div class="quad-body">
            <p style="margin:0 0 6px;font-weight:600">Translate into English (watch accents &amp; false friends!):</p>
            <ol style="margin:0;padding-left:18px">
              ${d.q1Items.map(v => `<li><strong>${esc(v.es)}</strong>${showA ? ` → <span style="color:var(--olive)">${esc(v.en)}</span>` : ''}</li>`).join('')}
            </ol>
          </div>
        </div>
        <div class="starter-quad">
          <div class="quad-head"><span>2 · Verb &amp; Tense Workout</span><span>${esc(d.verbPick.inf)} (${esc(d.verbPick.en)})</span></div>
          <div class="quad-body">
            <p style="margin:0 0 6px;font-weight:600">Conjugate accurately in Spanish:</p>
            <ol style="margin:0;padding-left:18px">
              ${d.q2Drills.map(dr => `<li>${esc(dr.prompt)}${showA ? ` → <strong style="color:var(--brand)">${esc(dr.answer)}</strong>` : ''}</li>`).join('')}
            </ol>
          </div>
        </div>
        <div class="starter-quad">
          <div class="quad-head"><span>3 · Spot the AQA Mistake</span><span>Fix the Error</span></div>
          <div class="quad-body">
            <ol style="margin:0;padding-left:18px">
              ${d.q3Items.map(er => `<li style="margin-bottom:5px">${esc(er.wrong)}${showA ? `<div class="quad-answer">✓ ${esc(er.fixed)} <em>(${esc(er.why)})</em></div>` : ''}</li>`).join('')}
            </ol>
          </div>
        </div>
        <div class="starter-quad q4-ext">
          <div class="quad-head"><span>4 · Grade 7–9 Extension</span><span>Upgrade Challenge</span></div>
          <div class="quad-body">
            <p style="margin:0 0 5px"><strong>Basic (Grade 4):</strong> «${esc(d.upg.basic)}»</p>
            <p style="margin:0 0 6px;font-size:.88rem;color:#7a4c08"><strong>Challenge:</strong> ${esc(d.upg.target)}</p>
            ${showA ? `<div class="quad-answer"><strong>Grade 9 Model:</strong> ${esc(d.upg.model)}</div>` : ''}
          </div>
        </div>
      </div>
    `;
  }

  // ==================== 3. VERB & TENSE GYM ====================
  function renderVerbTenseCheckboxes() {
    $('verbTenseList').innerHTML = Object.values(VERBS.TENSES).map(t => `
      <label class="check-row">
        <input type="checkbox" class="verb-tense-chk" value="${t.id}" ${state.verbTenses.includes(t.id) ? 'checked' : ''} />
        <span><strong>${esc(t.name)}</strong> <small style="color:var(--muted)">(${esc(t.tier)})</small></span>
      </label>
    `).join('');
    document.querySelectorAll('.verb-tense-chk').forEach(chk => chk.addEventListener('change', () => {
      const checked = [...document.querySelectorAll('.verb-tense-chk:checked')].map(c => c.value);
      state.verbTenses = checked.length ? checked : ['present'];
      nextVerbPrompt();
    }));
  }

  function filteredVerbPool() {
    if (state.verbGroup === 'irregular') return VERBS.VERBS.filter(v => v.group === 'irregular');
    if (state.verbGroup === 'stem') return VERBS.VERBS.filter(v => v.group === 'stem');
    if (state.verbGroup === 'reflexive') return VERBS.VERBS.filter(v => v.reflexive);
    if (state.verbGroup === 'curriculum') return VERBS.verbsForTopics([...currentHT().topicIds, state.topicId]);
    return VERBS.VERBS;
  }

  function nextVerbPrompt() {
    const pool = filteredVerbPool();
    const verb = pool[Math.floor(Math.random() * pool.length)] || VERBS.VERBS[0];
    const allowed = state.verbTenses.filter(t => !verb.allowedTenses || verb.allowedTenses.includes(t));
    const tense = allowed[Math.floor(Math.random() * allowed.length)] || 'present';
    const pIdx = tense === 'imperative' ? 1 : Math.floor(Math.random() * 6);
    const answer = VERBS.conjugate(verb, tense, pIdx);
    state.verbPrompt = { verb, tense, pIdx, answer };
    state.verbFeedback = null;
    renderVerbStudio();
  }

  function renderVerbStudio() {
    const acc = state.verbTotal ? `${Math.round((state.verbRight / state.verbTotal) * 100)}%` : '—';
    $('verbScoreBadge').textContent = `Streak: ${state.verbStreak} · Accuracy: ${acc} (${state.verbRight}/${state.verbTotal})`;

    if (state.verbMode === 'sheet') {
      const pool = filteredVerbPool().slice(0, 8);
      const tenses = state.verbTenses.slice(0, 4);
      const rows = pool.map((v, i) => {
        const pIdx = i % 6;
        return `<tr><td><strong>${esc(v.inf)}</strong> <small>(${esc(v.en)})</small></td><td>${esc(VERBS.PERSONS[pIdx].label)}</td>${tenses.map(() => '<td></td>').join('')}</tr>`;
      }).join('');
      const ansRows = pool.map((v, i) => {
        const pIdx = i % 6;
        return `<tr><td><strong>${esc(v.inf)}</strong></td><td>${esc(VERBS.PERSONS[pIdx].pronoun)}</td>${tenses.map(t => `<td>${esc(VERBS.conjugate(v, t, pIdx))}</td>`).join('')}</tr>`;
      }).join('');
      $('verbStage').innerHTML = `
        <div class="paper-sheet">
          <div class="sheet-header">
            <p class="sheet-kicker">Printable Verb &amp; Tense Drill Sheet · AQA GCSE Spanish (8692)</p>
            <h2 class="sheet-title">${esc(currentTrack().label)} · HT${currentHT().ht}: Verb Conjugation Grid</h2>
          </div>
          <table class="clean-table">
            <thead><tr><th>Infinitive</th><th>Person</th>${tenses.map(t => `<th>${esc(VERBS.TENSES[t].name)}</th>`).join('')}</tr></thead>
            <tbody>${rows}</tbody>
          </table>
          <details style="margin-top:16px" class="no-print">
            <summary style="cursor:pointer;font-weight:700;color:var(--olive)">Teacher Answer Key</summary>
            <table class="clean-table" style="margin-top:8px">
              <thead><tr><th>Infinitive</th><th>Person</th>${tenses.map(t => `<th>${esc(VERBS.TENSES[t].name)}</th>`).join('')}</tr></thead>
              <tbody>${ansRows}</tbody>
            </table>
          </details>
        </div>
      `;
      return;
    }

    if (!state.verbPrompt) { nextVerbPrompt(); return; }
    const { verb, tense, pIdx, answer } = state.verbPrompt;
    const tenseInfo = VERBS.TENSES[tense];

    if (state.verbMode === 'spot') {
      const options = [...new Set([tense, ...Object.keys(VERBS.TENSES)])].slice(0, 4).sort(() => Math.random() - 0.5);
      $('verbStage').innerHTML = `
        <div class="drill-card">
          <p class="sheet-kicker">AQA Reading &amp; Listening Speed Drill · Spot the Time Frame</p>
          <p class="hint-text">Students often know the infinitive (${esc(verb.inf)}) but lose marks misidentifying the tense in exams.</p>
          <div class="verb-prompt-box">
            <div style="font-size:.86rem;color:var(--muted)">Infinitive: <strong>${esc(verb.inf)}</strong> (${esc(verb.en)})</div>
            <div class="verb-big">${esc(answer)}</div>
            <button type="button" class="btn" id="verbAudioBtn">🔊 Hear Form</button>
          </div>
          <p style="font-weight:600;margin-bottom:8px">Which tense is this?</p>
          <div class="chip-row">
            ${options.map(tid => `<button type="button" class="btn" data-spot-pick="${tid}">${esc(VERBS.TENSES[tid].name)} (${esc(VERBS.TENSES[tid].frame)})</button>`).join('')}
          </div>
          ${state.verbFeedback ? `<div class="quad-answer" style="margin-top:14px">${state.verbFeedback}</div>` : ''}
        </div>
      `;
      $('verbAudioBtn')?.addEventListener('click', () => AUDIO.speak(answer, { rate: 0.9 }));
      $('verbStage').querySelectorAll('[data-spot-pick]').forEach(btn => btn.addEventListener('click', () => {
        state.verbTotal++;
        if (btn.dataset.spotPick === tense) {
          state.verbRight++; state.verbStreak++;
          state.verbFeedback = `✓ Correct! <strong>${esc(answer)}</strong> = ${esc(tenseInfo.name)} (${esc(VERBS.PERSONS[pIdx].label)}). <em>${esc(VERBS.englishGloss(verb, tense, pIdx))}</em>`;
        } else {
          state.verbStreak = 0;
          state.verbFeedback = `✗ Not quite — <strong>${esc(answer)}</strong> is <strong>${esc(tenseInfo.name)}</strong> (${esc(VERBS.PERSONS[pIdx].label)}): ${esc(tenseInfo.hint)}.`;
        }
        renderVerbStudio();
      }));
      return;
    }

    // Conjugation Reflex Mode
    $('verbStage').innerHTML = `
      <div class="drill-card">
        <p class="sheet-kicker">Verb Conjugation Reflex · ${esc(tenseInfo.name)} (${esc(tenseInfo.es)})</p>
        <div class="verb-prompt-box">
          <div style="font-size:.9rem;color:var(--olive);font-weight:700">${esc(VERBS.PERSONS[pIdx].label)} · ${esc(tenseInfo.name)}</div>
          <div class="verb-big">${esc(verb.inf)}</div>
          <div style="color:var(--muted)">${esc(verb.en)} — <em>${esc(tenseInfo.hint)}</em></div>
        </div>
        <label class="field-label" for="verbAnswerInput">Type the Spanish verb form (do not include the subject pronoun):</label>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <input type="text" id="verbAnswerInput" class="form-input" style="flex:1;min-width:200px" placeholder="e.g. fui / me llevo / comamos" autocomplete="off" />
          <button type="button" id="verbCheckBtn" class="btn btn-primary">Check</button>
          <button type="button" id="verbRevealBtn" class="btn">Reveal</button>
        </div>
        ${accentBarHTML('verbAnswerInput')}
        ${state.verbFeedback ? `<div class="quad-answer" style="margin-top:12px">${state.verbFeedback}</div>` : ''}
      </div>
    `;
    wireAccentBars($('verbStage'));
    const check = () => {
      const val = ($('verbAnswerInput')?.value || '').trim().toLowerCase();
      if (!val) return;
      state.verbTotal++;
      if (val === answer.toLowerCase()) {
        state.verbRight++; state.verbStreak++;
        state.verbFeedback = `✓ Exact match! <strong>${esc(answer)}</strong> (${esc(VERBS.englishGloss(verb, tense, pIdx))}).`;
        AUDIO.speak(answer, { rate: 0.92 });
      } else if (AUDIO.stripAccents(val) === AUDIO.stripAccents(answer.toLowerCase())) {
        state.verbStreak = 0;
        state.verbFeedback = `Almost! Watch the accent mark: <strong>${esc(answer)}</strong> (you wrote "${esc(val)}").`;
      } else {
        state.verbStreak = 0;
        state.verbFeedback = `✗ Expected <strong>${esc(answer)}</strong> (${esc(VERBS.PERSONS[pIdx].label)}, ${esc(tenseInfo.name)}).`;
      }
      renderVerbStudio();
    };
    $('verbCheckBtn')?.addEventListener('click', check);
    $('verbAnswerInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
    $('verbRevealBtn')?.addEventListener('click', () => {
      state.verbFeedback = `Answer: <strong>${esc(answer)}</strong> — ${esc(VERBS.englishGloss(verb, tense, pIdx))}.`;
      AUDIO.speak(answer, { rate: 0.9 });
      renderVerbStudio();
    });
  }

  // ==================== 4. VOCAB & EXAM TRAPS ====================
  function activeVocabItems() {
    let base;
    if (state.vocabPack === 'topic') base = BANK.VOCAB_PACKS[state.topicId] || BANK.VOCAB_PACKS.identity || [];
    else if (state.vocabPack === 'general') base = BANK.VOCAB_PACKS.general || [];
    else if (state.vocabPack === 'all') base = BANK.ALL_VOCAB || [];
    else base = BANK.EXAM_TRAPS[state.vocabPack] || BANK.EXAM_TRAPS.falseFriends || [];

    const q = state.vocabSearch.trim().toLowerCase();
    return base.filter(it => {
      if (state.vocabTierFilter === 'Foundation' && it.tier !== 'Foundation') return false;
      if (state.vocabTierFilter === 'HigherOnly' && it.tier !== 'Higher') return false;
      if (q && !it.es.toLowerCase().includes(q) && !it.en.toLowerCase().includes(q) && !(it.trap || '').toLowerCase().includes(q)) return false;
      return true;
    });
  }

  function renderVocabStudio() {
    const items = activeVocabItems();
    const packTitles = {
      topic: `AQA 8692 Topic Vocabulary — ${currentTopic().name}`,
      general: 'AQA 8692 General High-Frequency Core (Time, Connectives, Numbers, Weather & Verbs)',
      all: `Complete AQA 8692 Vocabulary Bank (${BANK.ALL_VOCAB.length} Verified Items)`,
      falseFriends: 'AQA Exam Trap Pack — Spanish False Friends',
      littleWords: 'AQA Exam Trap Pack — Little Words That Flip Meaning',
      synonyms: 'AQA Exam Trap Pack — Reading & Listening Synonym Pairs'
    };
    $('vocabPinpointCount').textContent = `${state.vocabFlagged.length} weak ${state.vocabFlagged.length === 1 ? 'word' : 'words'} flagged for Pinpoint revision.`;

    if (state.vocabShowTest) {
      const testLen = Math.max(5, Number(state.vocabTestLen) || 15);
      const testItems = items.slice(0, testLen);
      $('vocabStage').innerHTML = `
        <div class="paper-sheet">
          <div class="sheet-header">
            <p class="sheet-kicker">Printable Low-Stakes Vocab Test · AQA 8692 (${testItems.length} words)</p>
            <h2 class="sheet-title">${esc(packTitles[state.vocabPack])}</h2>
          </div>
          <div class="no-print" style="margin-bottom:12px;display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn" id="vocabBackToCardsBtn">← Back to Interactive Cards</button>
          </div>
          <table class="clean-table">
            <thead><tr><th>#</th><th>Spanish</th><th>English Meaning (Student Answer)</th></tr></thead>
            <tbody>${testItems.map((it, i) => `<tr><td>${i + 1}</td><td><strong>${esc(it.es)}</strong> <small style="color:var(--muted)">(${esc(it.tier[0])})</small></td><td></td></tr>`).join('')}</tbody>
          </table>
          <details class="no-print" style="margin-top:14px">
            <summary style="cursor:pointer;font-weight:700;color:var(--olive)">Teacher Mark Scheme (${testItems.length} marks)</summary>
            <ol style="margin-top:8px">${testItems.map(it => `<li><strong>${esc(it.es)}</strong> = ${esc(it.en)}${it.trap ? ` <em>(${esc(it.trap)})</em>` : ''}</li>`).join('')}</ol>
          </details>
        </div>
      `;
      $('vocabBackToCardsBtn')?.addEventListener('click', () => { state.vocabShowTest = false; renderVocabStudio(); });
      return;
    }

    const cap = state.vocabShowAllCards ? items.length : 60;
    const shown = items.slice(0, cap);
    $('vocabStage').innerHTML = `
      <div class="paper-sheet">
        <div class="sheet-header">
          <p class="sheet-kicker">AQA Prescribed Lexis &amp; Exam-Trap Trainer · Showing ${shown.length} of ${items.length} matching items</p>
          <h2 class="sheet-title">${esc(packTitles[state.vocabPack])}</h2>
        </div>
        ${!shown.length ? `<p class="hint-text">No vocabulary matched "<strong>${esc(state.vocabSearch)}</strong>" under the current tier filter. Try clearing your search or switching to "All 1,240+ Words".</p>` : `
          <div class="vocab-grid">
            ${shown.map((it, i) => {
              const flagged = state.vocabFlagged.includes(it.es);
              return `
                <div class="vocab-card ${it.trap ? 'is-trap' : ''}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                    <span class="q-badge ${it.tier === 'Higher' ? 'tier-higher' : ''}">${esc(it.tier)}${it.type ? ` · ${esc(it.type)}` : ''}</span>
                    <div style="display:flex;gap:4px">
                      <button type="button" class="q-act-btn" data-v-say="${i}" aria-label="Pronounce ${esc(it.es)}">🔊</button>
                      <button type="button" class="q-act-btn" data-v-flag="${esc(it.es)}" aria-pressed="${flagged}">⚑</button>
                    </div>
                  </div>
                  <div class="vocab-es">${esc(it.es)}</div>
                  <div class="vocab-en">${state.vocabHideEnglish ? '<em style="color:var(--muted)">Hidden (quiz mode)</em>' : esc(it.en)}</div>
                  ${it.trap ? `<div class="vocab-trap-note">⚠ ${esc(it.trap)}</div>` : ''}
                </div>
              `;
            }).join('')}
          </div>
          ${items.length > shown.length ? `<div class="no-print" style="margin-top:16px;text-align:center"><button type="button" class="btn btn-olive" id="vocabShowAllBtn">Show all ${items.length} matching words</button></div>` : ''}
        `}
      </div>
    `;
    $('vocabStage').querySelectorAll('[data-v-say]').forEach(b => b.addEventListener('click', () => AUDIO.speak(shown[Number(b.dataset.vSay)].es, { rate: 0.88 })));
    $('vocabStage').querySelectorAll('[data-v-flag]').forEach(b => b.addEventListener('click', () => {
      const w = b.dataset.vFlag;
      state.vocabFlagged = state.vocabFlagged.includes(w) ? state.vocabFlagged.filter(x => x !== w) : [...state.vocabFlagged, w];
      renderVocabStudio();
    }));
    $('vocabShowAllBtn')?.addEventListener('click', () => { state.vocabShowAllCards = true; renderVocabStudio(); });
  }

  // ==================== 5. SPEAKING & DICTATION ====================
  function currentSpeakingCard(topicId) {
    const bank = state.spSet === 2 && STUDIOS.SPEAKING_CARDS_SET2 ? STUDIOS.SPEAKING_CARDS_SET2 : STUDIOS.SPEAKING_CARDS;
    return bank[topicId] || bank.identity;
  }

  function renderSpeakingStudio() {
    const topic = currentTopic();
    const card = currentSpeakingCard(topic.id);
    const setLabel = state.spSet === 2 ? 'Set 2 (Higher / Alt)' : 'Set 1 (Core)';
    const stage = $('speakingStage');

    if (state.speakingTask === 'readAloud') {
      const ra = card.readAloud;
      const bodyHtml = state.spPhonics ? AUDIO.highlightPhonics(ra.text) : esc(ra.text);
      const legend = ra.phonicsFocus.map(k => CUR.PHONICS_GUIDE[k]).filter(Boolean);
      stage.innerHTML = `
        <div class="sheet-header">
          <p class="sheet-kicker">AQA 8692 Paper 2 · Task 1: Read Aloud &amp; Follow-Up · ${esc(setLabel)}</p>
          <h2 class="sheet-title">${esc(topic.name)}</h2>
        </div>
        <div class="no-print" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
          <button type="button" class="btn btn-primary" id="raPlayNormal">🔊 Play Model Audio (Exam Speed)</button>
          <button type="button" class="btn btn-olive" id="raPlaySlow">🔊 Play Slowly (0.75×)</button>
          <button type="button" class="btn" id="raStopAudio">■ Stop</button>
        </div>
        <div class="q-stimulus" style="font-size:1.18rem;line-height:1.8;padding:18px 20px">${bodyHtml}</div>
        ${state.spPhonics ? `<div style="margin:12px 0;padding:12px 14px;background:var(--surface);border-radius:10px">
          <strong style="font-size:.86rem">Phonics Coaching Tips for This Passage:</strong>
          <ul style="margin:6px 0 0;padding-left:18px;font-size:.86rem">
            ${legend.map(p => `<li><strong>${esc(p.label)}</strong>: ${esc(p.sound)} — <em>${esc(p.example)}</em> (${esc(p.trap)})</li>`).join('')}
          </ul>
        </div>` : ''}
        <h3 style="font-family:var(--font-serif);margin:18px 0 8px">Follow-Up Questions (Unprepared)</h3>
        <ol style="padding-left:20px">
          ${ra.followUp.map((fu, i) => `
            <li style="margin-bottom:12px">
              <strong>${esc(fu.q)}</strong>
              <button type="button" class="q-act-btn no-print" data-fu-say="${i}" style="margin-left:6px">🔊</button>
              ${state.spTeacherReveal ? `<div class="quad-answer" style="margin-top:6px"><strong>Foundation Model:</strong> ${esc(fu.fModel)}<br/><strong>Higher Model:</strong> ${esc(fu.hModel)}</div>` : ''}
            </li>
          `).join('')}
        </ol>
      `;
      $('raPlayNormal')?.addEventListener('click', () => AUDIO.speak(ra.text, { rate: 0.96 }));
      $('raPlaySlow')?.addEventListener('click', () => AUDIO.speak(ra.text, { rate: 0.74 }));
      $('raStopAudio')?.addEventListener('click', () => AUDIO.stop());
      stage.querySelectorAll('[data-fu-say]').forEach(b => b.addEventListener('click', () => AUDIO.speak(ra.followUp[Number(b.dataset.fuSay)].q, { rate: 0.92 })));
      return;
    }

    if (state.speakingTask === 'rolePlay') {
      const rp = card.rolePlay;
      stage.innerHTML = `
        <div class="sheet-header">
          <p class="sheet-kicker">AQA 8692 Paper 2 · Task 2: Role Play Card</p>
          <h2 class="sheet-title">${esc(topic.name)}</h2>
        </div>
        <p style="font-weight:700;color:var(--olive)">Candidate Card — Scenario:</p>
        <div class="q-stimulus">${esc(rp.setting)}</div>
        <ol style="padding-left:20px;font-size:1rem">
          ${rp.candidateBullets.map(b => `<li style="margin-bottom:8px">${esc(b)}</li>`).join('')}
        </ol>
        ${state.spTeacherReveal ? `
          <div style="margin-top:18px;padding:16px;background:var(--surface);border-radius:10px;border:1px solid var(--border-strong)">
            <h3 style="margin:0 0 8px;font-family:var(--font-serif);color:var(--brand)">Teacher Examiner Script &amp; Model Candidate Answers</h3>
            <ol style="padding-left:20px">
              ${rp.teacherScript.map((line, i) => `<li style="margin-bottom:10px"><strong>Teacher:</strong> ${esc(line)} <button type="button" class="q-act-btn no-print" data-rp-say="${i}">🔊</button><br/><span style="color:var(--olive)"><strong>Model Response:</strong> ${esc(rp.modelResponses[i])}</span></li>`).join('')}
            </ol>
          </div>
        ` : `<p class="hint-text no-print" style="margin-top:14px">Tick <strong>"Reveal Teacher Script &amp; Model Answers"</strong> in the sidebar to view the examiner prompts.</p>`}
      `;
      stage.querySelectorAll('[data-rp-say]').forEach(b => b.addEventListener('click', () => AUDIO.speak(rp.teacherScript[Number(b.dataset.rpSay)], { rate: 0.9 })));
      return;
    }

    if (state.speakingTask === 'photoCard') {
      const pc = card.photoCard;
      const svg = STUDIOS.PHOTO_SVGS[topic.id] || STUDIOS.PHOTO_SVGS.identity;
      stage.innerHTML = `
        <div class="sheet-header">
          <p class="sheet-kicker">AQA 8692 Paper 2 · Task 3: Photo Card &amp; General Conversation</p>
          <h2 class="sheet-title">${esc(topic.name)}</h2>
        </div>
        <div style="display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start">
          <div class="photo-card-svg">${svg}</div>
          <div style="flex:1;min-width:240px">
            <h3 style="margin:0 0 8px;font-family:var(--font-serif)">PALMO Photo Description Scaffold</h3>
            <ul style="margin:0 0 12px;padding-left:18px;font-size:.9rem">
              <li><strong>P — People:</strong> En la foto hay… (dos jóvenes / una familia…)</li>
              <li><strong>A — Action:</strong> Están + -ando / -iendo (comiendo / corriendo / estudiando…)</li>
              <li><strong>L — Location:</strong> En primer plano / Al fondo / Están en…</li>
              <li><strong>M — Mood &amp; Weather:</strong> Parecen contentos / Hace buen tiempo…</li>
              <li><strong>O — Opinion:</strong> En mi opinión, me parece… porque…</li>
            </ul>
          </div>
        </div>
        <h3 style="font-family:var(--font-serif);margin:18px 0 8px">Conversation Prompts</h3>
        <ol style="padding-left:20px">
          ${pc.conversationQs.map((q, i) => `<li style="margin-bottom:8px"><strong>${esc(q)}</strong> <button type="button" class="q-act-btn no-print" data-pc-say="${i}">🔊</button></li>`).join('')}
        </ol>
      `;
      stage.querySelectorAll('[data-pc-say]').forEach(b => b.addEventListener('click', () => AUDIO.speak(pc.conversationQs[Number(b.dataset.pcSay)].replace(/\(.*?\)/g, ''), { rate: 0.9 })));
      return;
    }

    // Listening Dictation Lab (AQA Paper 1 Section B)
    const list = STUDIOS.DICTATIONS[topic.id] || STUDIOS.DICTATIONS.identity;
    state.spDictIdx = state.spDictIdx % list.length;
    const item = list[state.spDictIdx];
    stage.innerHTML = `
      <div class="sheet-header">
        <p class="sheet-kicker">AQA 8692 Paper 1 Section B · Interactive Listening Dictation Lab</p>
        <h2 class="sheet-title">${esc(topic.name)} — Sentence ${state.spDictIdx + 1} of ${list.length} (${esc(item.tier)})</h2>
      </div>
      <div class="no-print" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
        <button type="button" class="btn btn-primary" id="dictPlayExam">🔊 Play Exam Dictation (×2)</button>
        <button type="button" class="btn btn-olive" id="dictPlaySlow">🔊 Play Slowly (0.75×)</button>
        <button type="button" class="btn" id="dictNextBtn">Next Sentence →</button>
      </div>
      <p id="dictAudioStatus" class="hint-text" style="margin-bottom:10px">Target Phonics: <strong>${esc(item.phonics)}</strong></p>
      <label class="field-label" for="dictInput">Transcribe exactly what you hear in Spanish:</label>
      <textarea id="dictInput" class="form-textarea" style="min-height:80px" placeholder="Listen carefully and type the Spanish sentence…">${esc(state.spDictAttempt)}</textarea>
      ${accentBarHTML('dictInput')}
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
        <button type="button" class="btn btn-primary" id="dictCheckBtn">Check Dictation</button>
        <button type="button" class="btn" id="dictRevealBtn">${state.spTeacherReveal ? 'Hide Transcript' : 'Show Transcript'}</button>
      </div>
      ${state.spTeacherReveal ? `<div class="q-stimulus" style="margin-top:12px"><strong>Teacher Transcript:</strong> ${AUDIO.highlightPhonics(item.es)}</div>` : ''}
      ${state.spDictResult ? `
        <div style="margin-top:14px;padding:14px;background:var(--surface);border-radius:10px">
          <strong>Accuracy Score: ${state.spDictResult.score}%</strong> (${state.spDictResult.exact} exact · ${state.spDictResult.accentOnly} accent slip · ${state.spDictResult.missed} missed)
          <div class="dict-tokens">
            ${state.spDictResult.details.map(t => `<span class="dict-tok ${t.status}">${esc(t.expected)}${t.status === 'accent' ? ' (accent!)' : t.status === 'miss' ? ' ✗' : ' ✓'}</span>`).join('')}
          </div>
        </div>
      ` : ''}
    `;
    wireAccentBars(stage);
    $('dictPlayExam')?.addEventListener('click', () => AUDIO.playExamDictation(item.es, { onStatus: msg => { if ($('dictAudioStatus')) $('dictAudioStatus').textContent = msg; } }));
    $('dictPlaySlow')?.addEventListener('click', () => AUDIO.speak(item.es, { rate: 0.74 }));
    $('dictNextBtn')?.addEventListener('click', () => { state.spDictIdx = (state.spDictIdx + 1) % list.length; state.spDictAttempt = ''; state.spDictResult = null; renderSpeakingStudio(); });
    $('dictInput')?.addEventListener('input', e => { state.spDictAttempt = e.target.value; });
    $('dictCheckBtn')?.addEventListener('click', () => { state.spDictResult = AUDIO.scoreDictation(item.es, state.spDictAttempt); renderSpeakingStudio(); });
    $('dictRevealBtn')?.addEventListener('click', () => { state.spTeacherReveal = !state.spTeacherReveal; $('spTeacherReveal').checked = state.spTeacherReveal; renderSpeakingStudio(); });
  }

  // ==================== 6. WRITING & SENTENCE BUILDER ====================
  function annotateSpanishModel(text) {
    let html = esc(text);
    const rules = [
      { re: /\b(es imprescindible que|es fundamental que|es importante que|si tuviera|si pudiera|si fuera|si todos usáramos|lo mejor|lo peor|lo bueno|lo malo|lo positivo|lo cual|antes de|acabar de|he dejado de|he notado|suelo|cuidemos|tengamos|protejamos|ahorremos|invierta|duerman|eviten)\b/gi, cls: 'ann-higher' },
      { re: /\b(me encanta|me apasiona|me fascina|en mi opinión|para mí|creo que|pienso que|admiro|valoro|sin embargo|aunque|por un lado|por otro lado|ya que)\b/gi, cls: 'ann-opinion' },
      { re: /\b(fui|fuimos|vi|vimos|comí|comimos|celebramos|participé|asistí|perdí|decidí|dejé|recogimos|llovió|era|comía|hacía|sentía|había)\b/gi, cls: 'ann-past' },
      { re: /\b(voy a|vamos a|estudiaré|viajaría|iría|sería|me gustaría|me encantaría|me fascinaría|intentaré|deberíamos)\b/gi, cls: 'ann-future' }
    ];
    for (const r of rules) html = html.replace(r.re, m => `<span class="${r.cls}">${m}</span>`);
    return html;
  }

  function evaluateWritingDraft(text) {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const low = text.toLowerCase();
    const hasPast = /\b(fui|fuimos|tuve|hice|vi|comí|visité|jugué|era|tenía|hacía|había|ayer|pasado|antes|he\s+\w+(ado|ido|hecho|visto|dicho))\b/i.test(low);
    const hasPresent = /\b(soy|estoy|tengo|hago|voy|vivo|como|juego|suelo|me llevo|uso|reciclo|normalmente|ahora|hoy)\b/i.test(low);
    const hasFuture = /\b(voy a|vamos a|gustaría|encantaría|sería|tendría|viajaría|estudiaré|iré|haré|en el futuro|mañana|próximo|que viene)\b/i.test(low);
    const hasOpinion = /\b(me gusta|me encanta|odio|prefiero|creo que|pienso que|en mi opinión|me parece|porque|ya que|dado que)\b/i.test(low);
    const hasConnective = /\b(aunque|sin embargo|no obstante|pero|además|por un lado|por otro lado|por lo tanto|así que)\b/i.test(low);
    const hasNegative = /\b(no\s|nunca|jamás|apenas|tampoco|nada|nadie|ya no)\b/i.test(low);
    const hasHigher = /\b(lo bueno|lo malo|lo mejor|lo peor|si tuviera|si pudiera|si fuera|es importante que|es imprescindible que|ojalá|antes de|acabar de|lo cual|suelo)\b/i.test(low);
    return { words, hasPast, hasPresent, hasFuture, hasOpinion, hasConnective, hasNegative, hasHigher };
  }

  function renderWritingStudio() {
    const topic = currentTopic();
    const sb = STUDIOS.SENTENCE_BUILDERS[topic.id] || STUDIOS.SENTENCE_BUILDERS.identity;
    const wm = STUDIOS.WRITING_MODELS[topic.id] || STUDIOS.WRITING_MODELS.identity;
    const stage = $('writingStage');

    if (state.writingMode === 'builder') {
      const built = state.wrPickedChunks.filter(Boolean).join(' ');
      const maxRows = Math.max(...sb.columns.map(c => c.items.length));
      stage.innerHTML = `
        <div class="sheet-header">
          <p class="sheet-kicker">Conti / EPI Interactive Sentence Builder · AQA 8692</p>
          <h2 class="sheet-title">${esc(sb.title)}</h2>
        </div>
        <div class="q-stimulus" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <span style="font-size:1.05rem;font-weight:600">${built ? esc(built) : 'Click one chunk from each column below to build a Grade 7–9 Spanish sentence…'}</span>
          <div class="no-print" style="display:flex;gap:6px">
            <button type="button" class="btn btn-olive" id="sbSpeakBtn" ${built ? '' : 'disabled'}>🔊 Hear Sentence</button>
            <button type="button" class="btn" id="sbClearBtn">Reset</button>
          </div>
        </div>
        <div class="sb-table-wrap">
          <table class="sb-table">
            <thead><tr>${sb.columns.map(c => `<th>${esc(c.head)}</th>`).join('')}</tr></thead>
            <tbody>
              ${Array.from({ length: maxRows }, (_, r) => `<tr>${sb.columns.map((col, cIdx) => {
                const chunk = col.items[r] || '';
                const picked = state.wrPickedChunks[cIdx] === chunk && chunk !== '';
                return `<td>${chunk ? `<button type="button" class="sb-chunk-btn ${picked ? 'picked' : ''}" data-sb-col="${cIdx}" data-sb-val="${esc(chunk)}">${esc(chunk)}</button>` : ''}</td>`;
              }).join('')}</tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
      stage.querySelectorAll('[data-sb-col]').forEach(b => b.addEventListener('click', () => {
        state.wrPickedChunks[Number(b.dataset.sbCol)] = b.dataset.sbVal;
        renderWritingStudio();
      }));
      $('sbSpeakBtn')?.addEventListener('click', () => AUDIO.speak(built, { rate: 0.9 }));
      $('sbClearBtn')?.addEventListener('click', () => { state.wrPickedChunks = []; renderWritingStudio(); });
      return;
    }

    if (state.writingMode === 'planner') {
      const ev = evaluateWritingDraft(state.wrDraft);
      const targetWords = Number(state.wrTargetLen) || (state.tier === 'Higher' ? 150 : 90);
      const promptText = targetWords === 50 ? (wm.prompt50 || wm.prompt90) : targetWords === 150 ? (wm.prompt150 || wm.prompt90) : wm.prompt90;
      stage.innerHTML = `
        <div class="sheet-header">
          <p class="sheet-kicker">AQA Paper 4 Writing Planner &amp; Deterministic Rubric Checker (~${targetWords} words)</p>
          <h2 class="sheet-title">${esc(topic.name)}</h2>
        </div>
        <div class="q-stimulus">${esc(promptText)}</div>
        <label class="field-label" for="wrDraftArea">Draft your Spanish response below (instant AQA checklist updates live):</label>
        <textarea id="wrDraftArea" class="form-textarea" style="min-height:150px" placeholder="Empieza a escribir aquí en español…">${esc(state.wrDraft)}</textarea>
        ${accentBarHTML('wrDraftArea')}
        <div class="rubric-grid">
          <div class="rubric-pill ${ev.words >= Math.max(35, targetWords - 15) ? 'met' : ''}">Word count: ${ev.words} / ~${targetWords}</div>
          <div class="rubric-pill ${ev.hasPresent ? 'met' : ''}">${ev.hasPresent ? '✓' : '○'} Present Time Frame</div>
          <div class="rubric-pill ${ev.hasPast ? 'met' : ''}">${ev.hasPast ? '✓' : '○'} Past Time Frame</div>
          <div class="rubric-pill ${ev.hasFuture ? 'met' : ''}">${ev.hasFuture ? '✓' : '○'} Future / Conditional</div>
          <div class="rubric-pill ${ev.hasOpinion ? 'met' : ''}">${ev.hasOpinion ? '✓' : '○'} Opinions + Reasons</div>
          <div class="rubric-pill ${ev.hasConnective ? 'met' : ''}">${ev.hasConnective ? '✓' : '○'} Connectives / Contrast</div>
          <div class="rubric-pill ${ev.hasNegative ? 'met' : ''}">${ev.hasNegative ? '✓' : '○'} Negative Structure</div>
          <div class="rubric-pill ${ev.hasHigher ? 'met' : ''}">${ev.hasHigher ? '✓' : '○'} Grade 7–9 Complex Clause</div>
        </div>
      `;
      wireAccentBars(stage);
      $('wrDraftArea')?.addEventListener('input', e => {
        state.wrDraft = e.target.value;
        const pos = e.target.selectionStart;
        renderWritingStudio();
        const area = $('wrDraftArea');
        if (area) { area.focus(); area.setSelectionRange(pos, pos); }
      });
      return;
    }

    // Grade 5 vs Grade 9 Annotated Models
    stage.innerHTML = `
      <div class="sheet-header">
        <p class="sheet-kicker">Side-by-Side Exam Model Comparison · AQA 8692 Paper 4</p>
        <h2 class="sheet-title">${esc(topic.name)} — Grade 5 vs Grade 9</h2>
      </div>
      <div class="q-stimulus" style="margin-bottom:16px">${esc(wm.prompt90)}</div>
      <div class="models-compare">
        <div class="model-box">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <strong style="color:var(--ink)">Secure Grade 5 Model</strong>
            <button type="button" class="q-act-btn no-print" id="playG5Btn">🔊 Listen</button>
          </div>
          <p style="margin:0;line-height:1.75">${state.wrAnnotate ? annotateSpanishModel(wm.grade5) : esc(wm.grade5)}</p>
        </div>
        <div class="model-box grade9">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <strong style="color:var(--olive)">Grade 9 Model (Complex Structures)</strong>
            <button type="button" class="q-act-btn no-print" id="playG9Btn">🔊 Listen</button>
          </div>
          <p style="margin:0;line-height:1.75">${state.wrAnnotate ? annotateSpanishModel(wm.grade9) : esc(wm.grade9)}</p>
        </div>
      </div>
    `;
    $('playG5Btn')?.addEventListener('click', () => AUDIO.speak(wm.grade5, { rate: 0.92 }));
    $('playG9Btn')?.addEventListener('click', () => AUDIO.speak(wm.grade9, { rate: 0.92 }));
  }

  // ==================== WORD (.DOCX) EXPORTS ====================
  function exportCurrentStudioToWord(includeAnswers = true) {
    const track = currentTrack(), ht = currentHT(), topic = currentTopic();
    if (state.studio === 'worksheets') {
      const title = state.wsTitle.trim() || `${track.label} Spanish — HT${ht.ht}: ${ht.title}`;
      const sections = state.wsQuestions.map((orig, idx) => {
        const q = activeVariantOf(orig);
        return {
          heading: `Task ${idx + 1}: ${q.title} (${q.skill} · ${q.marks} marks)`,
          paragraphs: [q.prompt, q.stimulus, ...(q.subQuestions || []).map((sq, i) => `${String.fromCharCode(97 + i)}) ${sq}\n________________________________________________________________________`)]
        };
      });
      if (includeAnswers) {
        sections.push({
          heading: 'Teacher Mark Scheme, Transcripts & Model Answers',
          pageBreak: true,
          paragraphs: state.wsQuestions.flatMap((orig, idx) => {
            const q = activeVariantOf(orig);
            const items = [
              { text: `Task ${idx + 1}: ${q.title}`, style: { bold: true, size: 22, color: '881730', spaceBefore: 120, spaceAfter: 40 } }
            ];
            if (q.audioScript) items.push({ text: `Listening Transcript: ${q.audioScript}`, style: { italic: true, size: 20, color: '334155', spaceAfter: 50 } });
            items.push(...q.markScheme.map(m => `• ${m}`));
            items.push({ text: `Model Answer:\n${q.modelAnswer}`, style: { italic: true, size: 20, color: '032D5A', spaceAfter: 100 } });
            return items;
          })
        });
      }
      DOCX.exportSections({
        title,
        subtitle: `AQA GCSE Spanish (8692) · ${state.tier} Tier · ${state.wsVersion === 'B' ? 'Paper B (Shadow)' : 'Paper A'}`,
        dueDate: state.wsDueDate ? formatUkDueDate(state.wsDueDate) : '',
        sections,
        filename: `Wembley-High-Spanish-${track.id}-HT${ht.ht}-${state.wsVersion}.docx`
      });
      return;
    }

    if (state.studio === 'starters') {
      const d = buildStarterData();
      const qTable = [
        ['1 · Retrieval (' + d.prevHT.title + ')', '2 · Verb Workout (' + d.verbPick.inf + ')'],
        [
          d.q1Items.map((v, i) => `${i + 1}. ${v.es}${includeAnswers ? ' → ' + v.en : ''}`).join('\n'),
          d.q2Drills.map((dr, i) => `${i + 1}. ${dr.prompt}${includeAnswers ? ' → ' + dr.answer : ''}`).join('\n')
        ],
        ['3 · Spot the AQA Mistake', '4 · Grade 7–9 Extension'],
        [
          d.q3Items.map((er, i) => `${i + 1}. ${er.wrong}${includeAnswers ? '\n   ✓ ' + er.fixed : ''}`).join('\n'),
          `Basic: ${d.upg.basic}\nChallenge: ${d.upg.target}${includeAnswers ? '\n\nGrade 9 Model:\n' + d.upg.model : ''}`
        ]
      ];
      DOCX.exportSections({
        title: `${d.ht.title} — Starter ${state.starterVar}`,
        subtitle: `${d.track.label} · AQA 8692 · ${state.starterDate}${state.starterShowLo ? ' · L.O.: ' + state.starterLo : ''}`,
        sections: [{ tableRows: qTable, colWidths: [7500, 7500] }],
        landscape: true,
        filename: `Wembley-High-Spanish-Starter-${d.track.id}-HT${d.ht.ht}-S${state.starterVar}-${includeAnswers ? 'answers' : 'questions'}.docx`
      });
      return;
    }

    if (state.studio === 'verbs') {
      const pool = filteredVerbPool().slice(0, 10);
      const tenses = state.verbTenses.slice(0, 4);
      const rows = [['Infinitive', 'Person', ...tenses.map(t => VERBS.TENSES[t].name)], ...pool.map((v, i) => [`${v.inf} (${v.en})`, VERBS.PERSONS[i % 6].label, ...tenses.map(() => '')])];
      const ansRows = [['Infinitive', 'Person', ...tenses.map(t => VERBS.TENSES[t].name)], ...pool.map((v, i) => [v.inf, VERBS.PERSONS[i % 6].pronoun, ...tenses.map(t => VERBS.conjugate(v, t, i % 6))])];
      DOCX.exportSections({
        title: `${track.label} Spanish — Verb & Tense Drill Sheet`,
        subtitle: `HT${ht.ht}: ${ht.title} · AQA 8692`,
        sections: [{ heading: 'Student Grid', tableRows: rows }, { heading: 'Teacher Answer Key', pageBreak: true, tableRows: ansRows }],
        filename: `Wembley-High-Spanish-Verbs-${track.id}-HT${ht.ht}.docx`
      });
      return;
    }

    if (state.studio === 'vocab') {
      const testLen = Math.max(5, Number(state.vocabTestLen) || 15);
      const items = activeVocabItems().slice(0, testLen);
      const rows = [['Spanish', 'English Meaning', 'Exam Note / Tier'], ...items.map(it => [it.es, '', it.tier])];
      const key = [['Spanish', 'English Meaning', 'Exam Trap Note'], ...items.map(it => [it.es, it.en, it.trap || it.tier])];
      DOCX.exportSections({
        title: `AQA Spanish Vocab & Exam Traps — ${topic.name} (${items.length} words)`,
        subtitle: `${track.label} · HT${ht.ht}`,
        sections: [{ heading: 'Student Vocab Test', tableRows: rows }, { heading: 'Teacher Mark Scheme', pageBreak: true, tableRows: key }],
        filename: `Wembley-High-Spanish-Vocab-${topic.id}-${items.length}w.docx`
      });
      return;
    }

    if (state.studio === 'speaking') {
      const card = currentSpeakingCard(topic.id);
      const setLabel = state.spSet === 2 ? 'Set 2 (Higher / Alt)' : 'Set 1 (Core)';
      DOCX.exportSections({
        title: `AQA 8692 Speaking Pack (${setLabel}) — ${topic.name}`,
        subtitle: `${track.label} · HT${ht.ht} · ${state.tier} Tier`,
        sections: [
          { heading: 'Task 1: Read Aloud & Follow-Up', paragraphs: [card.readAloud.text, ...card.readAloud.followUp.map((f, i) => `${i + 1}. ${f.q}\n   Model (${state.tier}): ${state.tier === 'Higher' ? f.hModel : f.fModel}`)] },
          { heading: 'Task 2: Role Play (Candidate Card + Teacher Script)', pageBreak: true, paragraphs: [card.rolePlay.setting, ...card.rolePlay.candidateBullets.map((b, i) => `${i + 1}. ${b}`), '--- Teacher Script ---', ...card.rolePlay.teacherScript.map((t, i) => `${i + 1}. ${t}  [Model: ${card.rolePlay.modelResponses[i]}]`)] }
        ],
        filename: `Wembley-High-Spanish-Speaking-${topic.id}-set${state.spSet}.docx`
      });
      return;
    }

    // Writing Studio export
    const sb = STUDIOS.SENTENCE_BUILDERS[topic.id] || STUDIOS.SENTENCE_BUILDERS.identity;
    const wm = STUDIOS.WRITING_MODELS[topic.id] || STUDIOS.WRITING_MODELS.identity;
    const maxR = Math.max(...sb.columns.map(c => c.items.length));
    const sbRows = [sb.columns.map(c => c.head), ...Array.from({ length: maxR }, (_, r) => sb.columns.map(c => c.items[r] || ''))];
    DOCX.exportSections({
      title: `AQA Spanish Writing & Sentence Builder — ${topic.name}`,
      subtitle: `${track.label} · HT${ht.ht} · ${state.tier} Tier`,
      sections: [
        { heading: sb.title, tableRows: sbRows },
        { heading: '90-Word Exam Task & Model Answers', pageBreak: true, paragraphs: [wm.prompt90, { text: 'Grade 5 Model:', style: { bold: true, size: 22 } }, wm.grade5, { text: 'Grade 9 Model:', style: { bold: true, size: 22, color: '032D5A' } }, wm.grade9] }
      ],
      landscape: true,
      filename: `Wembley-High-Spanish-Writing-${topic.id}.docx`
    });
  }

  // ==================== HELPERS & SCREENSHOT MODE ====================
  function wireAccentBars(root) {
    root.querySelectorAll('[data-accent-char]').forEach(btn => {
      btn.addEventListener('click', () => {
        const input = $(btn.dataset.accentTarget);
        AUDIO.insertAtCursor(input, btn.dataset.accentChar);
      });
    });
  }

  let screenshotIdleTimer = null;
  function setScreenshotMode(on) {
    document.body.classList.toggle('screenshot-mode', on);
    $('exitScreenshotBtn').hidden = !on;
    document.body.classList.remove('screenshot-idle');
    clearTimeout(screenshotIdleTimer);
    if (on) {
      screenshotIdleTimer = setTimeout(() => document.body.classList.add('screenshot-idle'), 2800);
    }
  }

  function formatMMSS(sec) {
    return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
  }

  function renderActiveStudio() {
    document.querySelectorAll('.studio-view').forEach(el => { el.hidden = el.id !== `studio-${state.studio}`; });
    document.querySelectorAll('.nav-tab').forEach(btn => {
      const act = btn.dataset.studio === state.studio;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-selected', String(act));
    });
    if (state.studio === 'worksheets') renderWorksheetStudio();
    else if (state.studio === 'starters') renderStarterStudio();
    else if (state.studio === 'verbs') renderVerbStudio();
    else if (state.studio === 'vocab') renderVocabStudio();
    else if (state.studio === 'speaking') renderSpeakingStudio();
    else if (state.studio === 'writing') renderWritingStudio();
  }

  // ==================== BIND EVENTS & INIT ====================
  function bindAll() {
    // Top studio tabs
    document.querySelectorAll('.nav-tab').forEach(btn => btn.addEventListener('click', () => {
      AUDIO.stop();
      state.studio = btn.dataset.studio;
      renderActiveStudio();
    }));

    // Global Print & Word
    $('globalPrintBtn').addEventListener('click', () => window.print());
    $('globalWordBtn').addEventListener('click', () => exportCurrentStudioToWord(true));

    // Curriculum Ribbon
    $('trackSelect').addEventListener('change', e => {
      state.trackId = e.target.value;
      const track = currentTrack();
      state.ht = track.halfTerms[0].ht;
      state.tier = track.defaultTier;
      document.querySelectorAll('.tier-btn').forEach(b => b.classList.toggle('active', b.dataset.tier === state.tier));
      populateHTSelect();
      populateTopicSelect();
      syncCurriculumDrivenDefaults();
      renderCurriculumSummary();
      buildWorksheet(false);
      renderActiveStudio();
    });

    $('htSelect').addEventListener('change', e => {
      state.ht = Number(e.target.value);
      populateTopicSelect();
      syncCurriculumDrivenDefaults();
      renderCurriculumSummary();
      buildWorksheet(false);
      renderActiveStudio();
    });

    $('topicFilterSelect').addEventListener('change', e => {
      state.topicId = e.target.value;
      state.wrPickedChunks = [];
      state.spDictIdx = 0;
      state.spDictResult = null;
      renderCurriculumSummary();
      buildWorksheet(true);
      renderActiveStudio();
    });

    document.querySelectorAll('.tier-btn').forEach(b => b.addEventListener('click', () => {
      state.tier = b.dataset.tier;
      document.querySelectorAll('.tier-btn').forEach(x => x.classList.toggle('active', x === b));
      buildWorksheet(true);
      renderActiveStudio();
    }));

    // Worksheet sidebar & toolbar
    $('wsTitleInput').addEventListener('input', e => { state.wsTitle = e.target.value; renderWorksheetStudio(); });
    $('wsDueDateInput').addEventListener('input', e => {
      state.wsDueDate = e.target.value;
      $('wsClearDueBtn').hidden = !state.wsDueDate.trim();
      renderWorksheetStudio();
    });
    $('wsClearDueBtn').addEventListener('click', () => { state.wsDueDate = ''; $('wsDueDateInput').value = ''; $('wsClearDueBtn').hidden = true; renderWorksheetStudio(); });
    $('wsCountSelect')?.addEventListener('change', e => { state.wsCount = Number(e.target.value) || 4; buildWorksheet(true); });
    $('wsGenerateBtn').addEventListener('click', () => buildWorksheet(true));
    $('wsShadowBtn').addEventListener('click', () => {
      state.wsHasShadow = true;
      state.wsVersion = 'B';
      document.querySelectorAll('[data-wsver]').forEach(x => x.classList.toggle('active', x.dataset.wsver === 'B'));
      $('wsNotice').textContent = 'Created matched Shadow Paper B (retest variants)!';
      renderWorksheetStudio();
    });
    document.querySelectorAll('[data-wsview]').forEach(b => b.addEventListener('click', () => {
      state.wsView = b.dataset.wsview;
      document.querySelectorAll('[data-wsview]').forEach(x => x.classList.toggle('active', x === b));
      renderWorksheetStudio();
    }));
    document.querySelectorAll('[data-wsver]').forEach(b => b.addEventListener('click', () => {
      state.wsVersion = b.dataset.wsver;
      document.querySelectorAll('[data-wsver]').forEach(x => x.classList.toggle('active', x === b));
      renderWorksheetStudio();
    }));
    $('wsAddQBtn').addEventListener('click', () => {
      const used = new Set(state.wsQuestions.map(q => q.id));
      const pool = wsPool();
      const next = pool.find(q => !used.has(q.id)) || BANK.WORKSHEET_QUESTIONS.find(q => !used.has(q.id));
      if (!next) { $('wsNotice').textContent = 'All available tasks are already on the paper.'; return; }
      pushWsUndo('add task');
      state.wsQuestions.push(next);
      renderWorksheetStudio();
    });
    $('wsUndoBtn').addEventListener('click', () => {
      const snap = state.wsUndoStack.pop();
      if (!snap) return;
      state.wsQuestions = snap.questions;
      state.wsLockedIds = snap.locked;
      state.wsFlaggedIds = snap.flagged;
      state.wsHasShadow = snap.hasShadow;
      state.wsVersion = snap.version;
      $('wsUndoBtn').disabled = state.wsUndoStack.length === 0;
      $('wsNotice').textContent = `Undid ${snap.label}.`;
      renderWorksheetStudio();
    });
    $('wsBuildPinpointBtn').addEventListener('click', buildPinpointFollowUp);
    $('wsClearFlagsBtn').addEventListener('click', () => { state.wsFlaggedIds = []; renderWorksheetStudio(); });

    // SEND presets
    const sendPresets = {
      standard: { tint: 'none', size: 'standard', spacing: false, boxed: false },
      dyslexia: { tint: 'cream', size: 'large', spacing: true, boxed: false },
      visual: { tint: 'blue', size: 'standard', spacing: true, boxed: false },
      lowVision: { tint: 'none', size: 'xl', spacing: true, boxed: false },
      focus: { tint: 'none', size: 'standard', spacing: false, boxed: true }
    };
    document.querySelectorAll('[data-send]').forEach(b => b.addEventListener('click', () => {
      state.wsSend = { ...sendPresets[b.dataset.send] };
      document.querySelectorAll('[data-send]').forEach(x => x.classList.toggle('active', x === b));
      $('sendTintSelect').value = state.wsSend.tint;
      $('sendSpacingCheck').checked = state.wsSend.spacing;
      $('sendBoxedCheck').checked = state.wsSend.boxed;
      renderWorksheetStudio();
    }));
    $('sendTintSelect').addEventListener('change', e => { state.wsSend.tint = e.target.value; renderWorksheetStudio(); });
    $('sendSpacingCheck').addEventListener('change', e => { state.wsSend.spacing = e.target.checked; renderWorksheetStudio(); });
    $('sendBoxedCheck').addEventListener('change', e => { state.wsSend.boxed = e.target.checked; renderWorksheetStudio(); });

    // Starters
    $('starterDateInput').value = state.starterDate;
    $('starterVarSelect').addEventListener('change', e => { state.starterVar = Number(e.target.value); renderStarterStudio(); });
    $('starterLevelSelect').addEventListener('change', e => { state.starterLevel = e.target.value; renderStarterStudio(); });
    $('starterDateInput').addEventListener('input', e => { state.starterDate = e.target.value; renderStarterStudio(); });
    $('starterLoInput').addEventListener('input', e => { state.starterLo = e.target.value; renderStarterStudio(); });
    $('starterShowLo').addEventListener('change', e => { state.starterShowLo = e.target.checked; renderStarterStudio(); });
    $('starterRegenBtn').addEventListener('click', () => { state.starterSeed++; renderStarterStudio(); });
    $('starterScreenshotBtn').addEventListener('click', () => setScreenshotMode(true));
    $('exitScreenshotBtn').addEventListener('click', () => setScreenshotMode(false));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('screenshot-mode')) setScreenshotMode(false); });
    document.addEventListener('mousemove', () => {
      if (!document.body.classList.contains('screenshot-mode')) return;
      document.body.classList.remove('screenshot-idle');
      clearTimeout(screenshotIdleTimer);
      screenshotIdleTimer = setTimeout(() => document.body.classList.add('screenshot-idle'), 2800);
    });
    document.querySelectorAll('[data-starterview]').forEach(b => b.addEventListener('click', () => {
      state.starterView = b.dataset.starterview;
      document.querySelectorAll('[data-starterview]').forEach(x => x.classList.toggle('active', x === b));
      renderStarterStudio();
    }));
    $('starterWordQBtn').addEventListener('click', () => exportCurrentStudioToWord(false));
    $('starterWordABtn').addEventListener('click', () => exportCurrentStudioToWord(true));

    // Verb Gym
    document.querySelectorAll('[data-verbmode]').forEach(b => b.addEventListener('click', () => {
      state.verbMode = b.dataset.verbmode;
      document.querySelectorAll('[data-verbmode]').forEach(x => x.classList.toggle('active', x === b));
      state.verbFeedback = null;
      renderVerbStudio();
    }));
    $('verbGroupSelect').addEventListener('change', e => { state.verbGroup = e.target.value; nextVerbPrompt(); });
    $('verbNextBtn').addEventListener('click', nextVerbPrompt);
    $('verbPrintSheetBtn').addEventListener('click', () => {
      state.verbMode = 'sheet';
      document.querySelectorAll('[data-verbmode]').forEach(x => x.classList.toggle('active', x.dataset.verbmode === 'sheet'));
      renderVerbStudio();
    });

    // Vocab & Exam Traps
    document.querySelectorAll('[data-vpack]').forEach(b => b.addEventListener('click', () => {
      state.vocabPack = b.dataset.vpack;
      state.vocabShowTest = false;
      state.vocabShowAllCards = false;
      document.querySelectorAll('[data-vpack]').forEach(x => x.classList.toggle('active', x === b));
      renderVocabStudio();
    }));
    $('vocabSearchInput')?.addEventListener('input', e => { state.vocabSearch = e.target.value; state.vocabShowAllCards = false; renderVocabStudio(); });
    $('vocabTierSelect')?.addEventListener('change', e => { state.vocabTierFilter = e.target.value; state.vocabShowAllCards = false; renderVocabStudio(); });
    $('vocabTestLenSelect')?.addEventListener('change', e => { state.vocabTestLen = Number(e.target.value) || 15; if (state.vocabShowTest) renderVocabStudio(); });
    $('vocabHideEnglish').addEventListener('change', e => { state.vocabHideEnglish = e.target.checked; renderVocabStudio(); });
    $('vocabPrintableTestBtn').addEventListener('click', () => { state.vocabShowTest = !state.vocabShowTest; renderVocabStudio(); });

    // Speaking & Dictation
    document.querySelectorAll('[data-stask]').forEach(b => b.addEventListener('click', () => {
      AUDIO.stop();
      state.speakingTask = b.dataset.stask;
      document.querySelectorAll('[data-stask]').forEach(x => x.classList.toggle('active', x === b));
      renderSpeakingStudio();
    }));
    document.querySelectorAll('[data-spset]').forEach(b => b.addEventListener('click', () => {
      AUDIO.stop();
      state.spSet = Number(b.dataset.spset) || 1;
      document.querySelectorAll('[data-spset]').forEach(x => x.classList.toggle('active', x === b));
      renderSpeakingStudio();
    }));
    $('spPhonicsToggle').addEventListener('change', e => { state.spPhonics = e.target.checked; renderSpeakingStudio(); });
    $('spTeacherReveal').addEventListener('change', e => { state.spTeacherReveal = e.target.checked; renderSpeakingStudio(); });
    document.querySelectorAll('[data-sptimer]').forEach(b => b.addEventListener('click', () => {
      clearInterval(state.spTimerHandle);
      state.spTimerRunning = false;
      state.spTimerBase = Number(b.dataset.sptimer);
      state.spTimerSec = state.spTimerBase;
      $('speakingTimerReadout').textContent = formatMMSS(state.spTimerSec);
      $('spTimerToggle').textContent = 'Start';
      document.querySelectorAll('[data-sptimer]').forEach(x => x.classList.toggle('active', x === b));
    }));
    $('spTimerToggle').addEventListener('click', () => {
      if (state.spTimerRunning) {
        clearInterval(state.spTimerHandle);
        state.spTimerRunning = false;
        $('spTimerToggle').textContent = 'Start';
      } else {
        if (state.spTimerSec <= 0) state.spTimerSec = state.spTimerBase;
        state.spTimerRunning = true;
        $('spTimerToggle').textContent = 'Pause';
        state.spTimerHandle = setInterval(() => {
          state.spTimerSec = Math.max(0, state.spTimerSec - 1);
          $('speakingTimerReadout').textContent = formatMMSS(state.spTimerSec);
          if (state.spTimerSec <= 0) { clearInterval(state.spTimerHandle); state.spTimerRunning = false; $('spTimerToggle').textContent = 'Start'; }
        }, 1000);
      }
    });
    $('spTimerReset').addEventListener('click', () => {
      clearInterval(state.spTimerHandle);
      state.spTimerRunning = false;
      state.spTimerSec = state.spTimerBase;
      $('speakingTimerReadout').textContent = formatMMSS(state.spTimerSec);
      $('spTimerToggle').textContent = 'Start';
    });

    // Writing Studio
    document.querySelectorAll('[data-wmode]').forEach(b => b.addEventListener('click', () => {
      state.writingMode = b.dataset.wmode;
      document.querySelectorAll('[data-wmode]').forEach(x => x.classList.toggle('active', x === b));
      renderWritingStudio();
    }));
    document.querySelectorAll('[data-wrlen]').forEach(b => b.addEventListener('click', () => {
      state.wrTargetLen = Number(b.dataset.wrlen) || 90;
      document.querySelectorAll('[data-wrlen]').forEach(x => x.classList.toggle('active', x === b));
      if (state.writingMode !== 'planner') {
        state.writingMode = 'planner';
        document.querySelectorAll('[data-wmode]').forEach(x => x.classList.toggle('active', x.dataset.wmode === 'planner'));
      }
      renderWritingStudio();
    }));
    $('wrAnnotateToggle').addEventListener('change', e => { state.wrAnnotate = e.target.checked; renderWritingStudio(); });
  }

  // Boot
  populateCurriculumControls();
  syncCurriculumDrivenDefaults();
  bindAll();
  buildWorksheet(false);
  nextVerbPrompt();
  renderActiveStudio();
})();
