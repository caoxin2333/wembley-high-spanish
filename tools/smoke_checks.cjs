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

for (const file of ['js/curriculum-data.js', 'js/spanish-verbs.js', 'js/audio-utils.js', 'js/docx-export.js', 'js/content-bank.js', 'js/speaking-writing-bank.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), sandbox, { filename: file });
}

const CUR = sandbox.SPANISH_CURRICULUM;
const VERBS = sandbox.SPANISH_VERBS;
const AUDIO = sandbox.SPANISH_AUDIO;
const DOCX = sandbox.SPANISH_DOCX;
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

// 2. Verb conjugation accuracy
const verbCases = [
  ['hablar', 'present', 0, 'hablo'],
  ['hablar', 'preterite', 2, 'habló'],
  ['hablar', 'imperfect', 3, 'hablábamos'],
  ['ser', 'preterite', 0, 'fui'],
  ['ser', 'imperfect', 3, 'éramos'],
  ['ir', 'imperfect', 0, 'iba'],
  ['tener', 'future', 0, 'tendré'],
  ['hacer', 'perfect', 0, 'he hecho'],
  ['hacer', 'preterite', 2, 'hizo'],
  ['poder', 'conditional', 3, 'podríamos'],
  ['jugar', 'preterite', 0, 'jugué'],
  ['jugar', 'subjunctive', 0, 'juegue'],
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

// 3. All 9 AQA topics covered across Speaking, Photo SVG, Dictation, Sentence Builder, Writing & Vocab
for (const topic of CUR.ALL_TOPICS) {
  ok(Boolean(BANK.VOCAB_PACKS[topic.id]?.length >= 6), `Vocab pack for ${topic.id}`);
  ok(Boolean(STUDIOS.PHOTO_SVGS[topic.id]?.includes('<svg')), `Photo SVG for ${topic.id}`);
  ok(Boolean(STUDIOS.SPEAKING_CARDS[topic.id]?.readAloud?.text), `Read Aloud for ${topic.id}`);
  ok(Boolean(STUDIOS.SPEAKING_CARDS[topic.id]?.rolePlay?.teacherScript?.length === 5), `Role Play for ${topic.id}`);
  ok(Boolean(STUDIOS.SPEAKING_CARDS[topic.id]?.photoCard?.conversationQs?.length >= 4), `Photo Card Qs for ${topic.id}`);
  ok(Boolean(STUDIOS.DICTATIONS[topic.id]?.length >= 4), `Dictations for ${topic.id}`);
  ok(Boolean(STUDIOS.SENTENCE_BUILDERS[topic.id]?.columns?.length >= 4), `Sentence Builder for ${topic.id}`);
  ok(Boolean(STUDIOS.WRITING_MODELS[topic.id]?.grade5 && STUDIOS.WRITING_MODELS[topic.id]?.grade9), `Grade 5/9 models for ${topic.id}`);
  ok(BANK.WORKSHEET_QUESTIONS.some(q => q.topicId === topic.id), `Worksheet task for ${topic.id}`);
}
for (const q of BANK.WORKSHEET_QUESTIONS) {
  ok(Boolean(q.shadowB && q.shadowB.stimulus && q.shadowB.markScheme?.length), `Shadow Paper B exists for ${q.id}`);
}

// 4. Dictation scorer & phonics highlighter
const exact = AUDIO.scoreDictation('Me llevo muy bien con mi hermana.', 'me llevo muy bien con mi hermana');
assert.strictEqual(exact.score, 100); checks++;
const accentSlip = AUDIO.scoreDictation('Mi hermana es simpática.', 'mi hermana es simpatica');
assert.strictEqual(accentSlip.accentOnly, 1); checks++;
const phHtml = AUDIO.highlightPhonics('El año pasado llovió en España.');
ok(phHtml.includes('ph-ny') && phHtml.includes('ph-ll'), 'Phonics highlighter tags ñ and ll');

// 5. DOCX ZIP validity
const blob = DOCX.buildDocx(DOCX.p('¡Hola España!'), { landscape: false });
const bytes = Buffer.concat(blob.parts.map(p => Buffer.from(p)));
assert.strictEqual(bytes.readUInt32LE(0), 0x04034b50, 'Valid ZIP local header'); checks++;
assert.ok(bytes.toString('utf8').includes('word/document.xml'), 'Contains word/document.xml'); checks++;
assert.ok(bytes.toString('utf8').includes('¡Hola España!'), 'Preserves UTF-8 Spanish text in OOXML'); checks++;

// 6. Separate Portal, Teacher Studio & Student Hub entry points
const portalHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const teacherHtml = fs.readFileSync(path.join(root, 'teacher.html'), 'utf8');
const studentHtml = fs.readFileSync(path.join(root, 'student.html'), 'utf8');
ok(portalHtml.includes('teacher.html') && portalHtml.includes('student.html'), 'Portal links to both Teacher and Student sites');
ok(teacherHtml.includes('js/app.js') && teacherHtml.includes('Teacher Studio'), 'Teacher site loads teacher studio');
ok(studentHtml.includes('js/student-app.js') && studentHtml.includes('Student Hub'), 'Student site loads dedicated student revision hub');
ok(!studentHtml.includes('spTeacherReveal') && !studentHtml.includes('wsAnswerSheet'), 'Student site does not expose teacher examiner scripts or mark-scheme sheets');

console.log(`PASS: ${checks} automated Wembley High Spanish checks passed.`);
