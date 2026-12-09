#!/usr/bin/env node
/* Automated verification suite for Wembley High Spanish (AQA 8692 & WHTC 2026–27) */
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const sandbox = { window: {}, console, TextEncoder, Uint8Array, Uint32Array, DataView, Blob: class FakeBlob { constructor(parts, opts) { this.parts = parts; this.type = opts?.type; } } };
sandbox.window = sandbox;
vm.createContext(sandbox);

for (const file of [
  'js/curriculum-data.js',
  'js/spanish-verbs.js',
  'js/audio-utils.js',
  'js/docx-export.js',
  'js/vocab-bank.js',
  'js/gcse-tasks-extra.js',
  'js/ks3-bank.js',
  'js/content-bank.js',
  'js/speaking-writing-bank.js'
]) {
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), sandbox, { filename: file });
}

const CUR = sandbox.SPANISH_CURRICULUM;
const VERBS = sandbox.SPANISH_VERBS;
const AUDIO = sandbox.SPANISH_AUDIO;
const DOCX = sandbox.SPANISH_DOCX;
const VB = sandbox.SPANISH_VOCAB_BANK;
const BANK = sandbox.SPANISH_BANK;
const STUDIOS = sandbox.SPANISH_STUDIOS;

let checks = 0;
const ok = (cond, msg) => { assert.ok(cond, msg); checks++; };

// 1. Curriculum integrity
ok(CUR.AQA_THEMES.length === 3, '3 AQA 8692 themes');
ok(CUR.ALL_TOPICS.length === 9, '9 AQA 8692 topics');
ok(CUR.YEAR_TRACKS.length === 6, '6 year tracks (Y7, Y8, Y9, Y10 Std, Y10 Early, Y11 Higher)');
const topicIds = new Set(CUR.ALL_TOPICS.map(t => t.id));
for (const track of CUR.YEAR_TRACKS) {
  ok(track.halfTerms.length >= 5, `${track.id} has half terms`);
  for (const ht of track.halfTerms) {
    for (const tid of ht.topicIds) ok(topicIds.has(tid), `${track.id} HT${ht.ht} valid topic ${tid}`);
    for (const t of ht.tenses) ok(Boolean(VERBS.TENSES[t]), `${track.id} HT${ht.ht} valid tense ${t}`);
  }
}

// 2. Expanded Verb Engine: 75 verbs, 10 tenses (incl. Present Continuous, 5 AQA anchor clusters, irregular imperatives)
ok(VERBS.VERBS.length >= 65, `At least 65 verbs loaded (got ${VERBS.VERBS.length})`);
ok(Object.keys(VERBS.TENSES).length === 10, '10 AQA tenses including present_cont and subjunctive');
const verbCases = [
  ['hablar', 'present', 0, 'hablo'],
  ['hablar', 'present_cont', 0, 'estoy hablando'],
  ['hablar', 'preterite', 2, 'habló'],
  ['hablar', 'imperfect', 3, 'hablábamos'],
  ['ser', 'preterite', 0, 'fui'],
  ['ser', 'imperfect', 3, 'éramos'],
  ['ser', 'imperative', 1, 'sé'],
  ['ir', 'imperfect', 0, 'iba'],
  ['ir', 'present_cont', 2, 'está yendo'],
  ['ir', 'imperative', 1, 've'],
  ['tener', 'future', 0, 'tendré'],
  ['tener', 'imperative', 1, 'ten'],
  ['hacer', 'perfect', 0, 'he hecho'],
  ['hacer', 'preterite', 2, 'hizo'],
  ['hacer', 'imperative', 1, 'haz'],
  ['poner', 'future', 0, 'pondré'],
  ['poner', 'imperative', 1, 'pon'],
  ['salir', 'conditional', 0, 'saldría'],
  ['salir', 'imperative', 1, 'sal'],
  ['decir', 'imperative', 1, 'di'],
  ['venir', 'imperative', 1, 'ven'],
  ['poder', 'conditional', 3, 'podríamos'],
  ['encontrar', 'present', 0, 'encuentro'],
  ['pensar', 'present', 1, 'piensas'],
  ['pedir', 'present_cont', 3, 'estamos pidiendo'],
  ['conocer', 'present', 0, 'conozco'],
  ['leer', 'present_cont', 0, 'estoy leyendo'],
  ['jugar', 'preterite', 0, 'jugué'],
  ['jugar', 'subjunctive', 0, 'juegue'],
  ['descargar', 'preterite', 0, 'descargué'],
  ['empezar', 'preterite', 0, 'empecé'],
  ['llevarse', 'present', 0, 'me llevo'],
  ['llevarse', 'near_future', 0, 'me voy a llevar'],
  ['divertirse', 'preterite', 2, 'se divirtió'],
  ['comer', 'subjunctive', 3, 'comamos'],
  ['proteger', 'subjunctive', 3, 'protejamos'],
  ['reciclar', 'imperative', 1, 'recicla']
];
for (const [inf, tense, pIdx, expected] of verbCases) {
  const got = VERBS.conjugate(inf, tense, pIdx);
  assert.strictEqual(got, expected, `Verb ${inf} (${tense}, p=${pIdx})`);
  checks++;
}

// 3. Expanded AQA 8692 Vocabulary Bank (1,200+ unique items, zero duplicates, 56 traps)
ok(VB.ALL_VOCAB.length >= 1200, `At least 1,200 unique AQA vocab items (got ${VB.ALL_VOCAB.length})`);
ok(VB.counts.traps >= 50, `At least 50 AQA exam traps (got ${VB.counts.traps})`);
const seenVocab = new Set();
for (const item of VB.ALL_VOCAB) {
  ok(Boolean(item.es && item.en && (item.tier === 'Foundation' || item.tier === 'Higher')), `Valid vocab row ${item.id}`);
  const k = item.es.toLowerCase();
  ok(!seenVocab.has(k), `No duplicate vocab headword: ${item.es}`);
  seenVocab.add(k);
}
ok(VB.searchVocab({ query: 'reciclar' }).length >= 1, 'searchVocab finds reciclar');
ok(VB.searchVocab({ tier: 'Foundation' }).every(v => v.tier === 'Foundation'), 'searchVocab tier=Foundation strictly filters');
ok(VB.searchVocab({ tier: 'HigherOnly' }).every(v => v.tier === 'Higher'), 'searchVocab tier=HigherOnly strictly filters');

// 4. All 9 AQA topics covered across Speaking Set 1 & Set 2, Photo SVG, 8 Dictations, Sentence Builder, Writing 50w/90w/150w, Listening & Vocab
let totalDicts = 0;
for (const topic of CUR.ALL_TOPICS) {
  ok(Boolean(BANK.VOCAB_PACKS[topic.id]?.length >= 70), `Rich vocab pack (>=70) for ${topic.id}`);
  ok(Boolean(STUDIOS.PHOTO_SVGS[topic.id]?.includes('<svg')), `Photo SVG for ${topic.id}`);
  for (const [setName, setObj] of [['Set1', STUDIOS.SPEAKING_CARDS], ['Set2', STUDIOS.SPEAKING_CARDS_SET2]]) {
    ok(Boolean(setObj[topic.id]?.readAloud?.text), `${setName} Read Aloud for ${topic.id}`);
    ok(Boolean(setObj[topic.id]?.rolePlay?.teacherScript?.length === 5), `${setName} Role Play for ${topic.id}`);
    ok(Boolean(setObj[topic.id]?.photoCard?.conversationQs?.length >= 4), `${setName} Photo Card Qs for ${topic.id}`);
  }
  const dicts = STUDIOS.DICTATIONS[topic.id] || [];
  totalDicts += dicts.length;
  ok(dicts.length === 8, `8 dictations (4F+4H) for ${topic.id}`);
  ok(dicts.filter(d => d.tier === 'Foundation').length === 4, `4 Foundation dictations for ${topic.id}`);
  ok(dicts.filter(d => d.tier === 'Higher').length === 4, `4 Higher dictations for ${topic.id}`);
  ok(Boolean(STUDIOS.SENTENCE_BUILDERS[topic.id]?.columns?.length >= 4), `Sentence Builder for ${topic.id}`);
  const wm = STUDIOS.WRITING_MODELS[topic.id];
  ok(Boolean(wm?.prompt50 && wm?.prompt90 && wm?.prompt150 && wm?.grade5 && wm?.grade9), `50w/90w/150w prompts & Grade 5/9 models for ${topic.id}`);
  ok(BANK.GCSE_QUESTIONS.some(q => q.topicId === topic.id && q.skill === 'Listening' && q.audioScript), `Paper 1A Listening task with audioScript for ${topic.id}`);
}
ok(totalDicts === 72, `Total 72 exam-style dictations (got ${totalDicts})`);
ok(BANK.ERROR_SPOTS.length >= 28, `At least 28 starter error spots (got ${BANK.ERROR_SPOTS.length})`);
ok(BANK.GRADE_UPGRADES.length >= 18, `At least 18 Grade 4->9 upgrades (got ${BANK.GRADE_UPGRADES.length})`);

// 5. KS3 (Years 7 & 8) full 12 half-term coverage + tense-strict Foundation tier
for (const tr of ['y7', 'y8']) {
  for (let ht = 1; ht <= 6; ht++) {
    const match = BANK.KS3_QUESTIONS.filter(q => q.ks3Track === tr && q.ks3Ht === ht);
    ok(match.length >= 1, `KS3 task exists for ${tr.toUpperCase()} HT${ht}`);
    ok(match.every(q => q.tier === 'Foundation'), `KS3 ${tr.toUpperCase()} HT${ht} is Foundation/KS3-safe`);
  }
}

// 6. All Worksheet Questions have Shadow Paper B (and Listening tasks have Shadow B audioScript)
ok(BANK.WORKSHEET_QUESTIONS.length >= 48, `At least 48 worksheet tasks (got ${BANK.WORKSHEET_QUESTIONS.length})`);
const skillsCovered = new Set(BANK.WORKSHEET_QUESTIONS.map(q => q.skill));
for (const reqSkill of ['Reading', 'Listening', 'Translation (En→Es)', 'Translation (Es→En)', 'Grammar', 'Photo (5 Sentences)', 'Writing (50w)', 'Writing (90w)', 'Writing (150w)']) {
  ok(skillsCovered.has(reqSkill), `Worksheet bank includes AQA skill: ${reqSkill}`);
}
for (const q of BANK.WORKSHEET_QUESTIONS) {
  const hasStimOrAudio = Boolean(q.shadowB && (q.shadowB.stimulus || q.shadowB.audioScript) && q.shadowB.markScheme?.length);
  ok(hasStimOrAudio, `Shadow Paper B exists for ${q.id}`);
  if (q.audioScript) ok(Boolean(q.shadowB.audioScript), `Shadow Paper B audioScript exists for Listening task ${q.id}`);
}

// 7. Dictation scorer & phonics highlighter
const exact = AUDIO.scoreDictation('Me llevo muy bien con mi hermana.', 'me llevo muy bien con mi hermana');
assert.strictEqual(exact.score, 100); checks++;
const accentSlip = AUDIO.scoreDictation('Mi hermana es simpática.', 'mi hermana es simpatica');
assert.strictEqual(accentSlip.accentOnly, 1); checks++;
const phHtml = AUDIO.highlightPhonics('El año pasado llovió en España.');
ok(phHtml.includes('ph-ny') && phHtml.includes('ph-ll'), 'Phonics highlighter tags ñ and ll');

// 8. DOCX ZIP validity
const blob = DOCX.buildDocx(DOCX.p('¡Hola España!'), { landscape: false });
const bytes = Buffer.concat(blob.parts.map(p => Buffer.from(p)));
assert.strictEqual(bytes.readUInt32LE(0), 0x04034b50, 'Valid ZIP local header'); checks++;
assert.ok(bytes.toString('utf8').includes('word/document.xml'), 'Contains word/document.xml'); checks++;
assert.ok(bytes.toString('utf8').includes('¡Hola España!'), 'Preserves UTF-8 Spanish text in OOXML'); checks++;

// 9. Separate Portal, Teacher Studio & Student Hub entry points (strict student-safe boundary)
const portalHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const teacherHtml = fs.readFileSync(path.join(root, 'teacher.html'), 'utf8');
const studentHtml = fs.readFileSync(path.join(root, 'student.html'), 'utf8');
const studentJs = fs.readFileSync(path.join(root, 'js/student-app.js'), 'utf8');
ok(portalHtml.includes('teacher.html') && portalHtml.includes('student.html'), 'Portal links to both Teacher and Student sites');
ok(teacherHtml.includes('js/app.js') && teacherHtml.includes('js/vocab-bank.js') && teacherHtml.includes('js/ks3-bank.js'), 'Teacher site loads expanded banks and teacher studio');
ok(studentHtml.includes('js/student-app.js') && studentHtml.includes('js/vocab-bank.js') && studentHtml.includes('Student Hub'), 'Student site loads expanded banks and dedicated student revision hub');
ok(!studentHtml.includes('spTeacherReveal') && !studentHtml.includes('wsAnswerSheet'), 'Student HTML does not expose teacher examiner scripts or mark-scheme sheets');
ok(!studentJs.includes('teacherScript') && !studentJs.includes('markScheme'), 'Student JS never renders teacher examiner scripts or mark schemes');

console.log(`PASS: ${checks} automated Wembley High Spanish checks passed.`);
