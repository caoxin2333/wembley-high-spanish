/* Wembley High Spanish — Accurate Spanish Verb & Tense Conjugation Engine
 * Supports 9 AQA GCSE Spanish tenses across regular, stem-changing, reflexive, and core irregular verbs. */
'use strict';

window.SPANISH_VERBS = (() => {
  const PERSONS = [
    { idx: 0, pronoun: 'yo', en: 'I', label: 'yo (I)' },
    { idx: 1, pronoun: 'tú', en: 'you (sg.)', label: 'tú (you)' },
    { idx: 2, pronoun: 'él / ella', en: 'he / she', label: 'él/ella (he/she)' },
    { idx: 3, pronoun: 'nosotros', en: 'we', label: 'nosotros (we)' },
    { idx: 4, pronoun: 'vosotros', en: 'you (pl.)', label: 'vosotros (you pl.)' },
    { idx: 5, pronoun: 'ellos / ellas', en: 'they', label: 'ellos/ellas (they)' }
  ];

  const TENSES = {
    present: { id: 'present', name: 'Present', es: 'Presente', frame: 'Present', tier: 'Foundation', hint: 'What happens now / usually (suelo, normalmente)' },
    preterite: { id: 'preterite', name: 'Preterite', es: 'Pretérito indefinido', frame: 'Past', tier: 'Foundation', hint: 'Completed past action (ayer, el año pasado)' },
    imperfect: { id: 'imperfect', name: 'Imperfect', es: 'Pretérito imperfecto', frame: 'Past', tier: 'Foundation', hint: 'Used to / ongoing past (cuando era joven, antes)' },
    perfect: { id: 'perfect', name: 'Perfect', es: 'Pretérito perfecto', frame: 'Past', tier: 'Higher', hint: 'Have done (hoy, esta semana, nunca he...)' },
    near_future: { id: 'near_future', name: 'Immediate Future', es: 'Futuro próximo', frame: 'Future', tier: 'Foundation', hint: 'Going to do (voy a + infinitive)' },
    future: { id: 'future', name: 'Simple Future', es: 'Futuro simple', frame: 'Future', tier: 'Foundation', hint: 'Will do (el año que viene, en el futuro)' },
    conditional: { id: 'conditional', name: 'Conditional', es: 'Condicional', frame: 'Future / Hypothetical', tier: 'Foundation', hint: 'Would do (me gustaría, si pudiera...)' },
    imperative: { id: 'imperative', name: 'Imperative (tú)', es: 'Imperativo', frame: 'Command', tier: 'Foundation', hint: 'Giving advice/commands (¡recicla!, ¡come sano!)' },
    subjunctive: { id: 'subjunctive', name: 'Present Subjunctive', es: 'Presente de subjuntivo', frame: 'Higher / Opinion', tier: 'Higher', hint: 'After es importante que / espero que / ojalá' }
  };

  const REFL = ['me', 'te', 'se', 'nos', 'os', 'se'];
  const HABER = ['he', 'has', 'ha', 'hemos', 'habéis', 'han'];
  const IR_PRES = ['voy', 'vas', 'va', 'vamos', 'vais', 'van'];

  // Curated AQA high-frequency verbs across all 9 topics
  const VERBS = [
    { inf: 'hablar', en: 'to speak / talk', group: 'regular', topics: ['identity', 'education', 'media'] },
    { inf: 'estudiar', en: 'to study', group: 'regular', topics: ['education'] },
    { inf: 'visitar', en: 'to visit', group: 'regular', topics: ['travel', 'festivals'] },
    { inf: 'escuchar', en: 'to listen to', group: 'regular', topics: ['freetime', 'media'] },
    { inf: 'reciclar', en: 'to recycle', group: 'regular', topics: ['environment'] },
    { inf: 'ayudar', en: 'to help', group: 'regular', topics: ['identity', 'environment'] },
    { inf: 'celebrar', en: 'to celebrate', group: 'regular', topics: ['festivals'] },
    { inf: 'comer', en: 'to eat', group: 'regular', topics: ['health', 'festivals'] },
    { inf: 'beber', en: 'to drink', group: 'regular', topics: ['health'] },
    { inf: 'aprender', en: 'to learn', group: 'regular', topics: ['education'] },
    { inf: 'vivir', en: 'to live', group: 'regular', topics: ['environment', 'identity'] },
    { inf: 'compartir', en: 'to share', group: 'regular', topics: ['media', 'identity'] },
    { inf: 'asistir', en: 'to attend', group: 'regular', topics: ['festivals', 'education'] },
    { inf: 'jugar', en: 'to play (sport/game)', group: 'stem', topics: ['freetime', 'health'],
      present: ['juego', 'juegas', 'juega', 'jugamos', 'jugáis', 'juegan'],
      preterite: ['jugué', 'jugaste', 'jugó', 'jugamos', 'jugasteis', 'jugaron'],
      subjunctive: ['juegue', 'juegues', 'juegue', 'juguemos', 'juguéis', 'jueguen'],
      imperativeTu: 'juega' },
    { inf: 'pensar', en: 'to think', group: 'stem', topics: ['celebrity', 'media', 'environment'],
      present: ['pienso', 'piensas', 'piensa', 'pensamos', 'pensáis', 'piensan'],
      subjunctive: ['piense', 'pienses', 'piense', 'pensemos', 'penséis', 'piensen'],
      imperativeTu: 'piensa' },
    { inf: 'preferir', en: 'to prefer', group: 'stem', topics: ['freetime', 'travel', 'health'],
      present: ['prefiero', 'prefieres', 'prefiere', 'preferimos', 'preferís', 'prefieren'],
      preterite: ['preferí', 'preferiste', 'prefirió', 'preferimos', 'preferisteis', 'prefirieron'],
      subjunctive: ['prefiera', 'prefieras', 'prefiera', 'prefiramos', 'prefiráis', 'prefieran'],
      imperativeTu: 'prefiere' },
    { inf: 'soler', en: 'to usually (do)', group: 'stem', topics: ['freetime', 'travel', 'health'],
      allowedTenses: ['present', 'imperfect', 'subjunctive'],
      present: ['suelo', 'sueles', 'suele', 'solemos', 'soléis', 'suelen'],
      subjunctive: ['suela', 'suelas', 'suela', 'solamos', 'soláis', 'suelan'],
      imperativeTu: 'suele' },
    { inf: 'llevarse', en: 'to get on (with)', group: 'reflexive', reflexive: true, topics: ['identity'] },
    { inf: 'acostarse', en: 'to go to bed', group: 'reflexive', reflexive: true, topics: ['health', 'education'],
      present: ['acuesto', 'acuestas', 'acuesta', 'acostamos', 'acostáis', 'acuestan'],
      subjunctive: ['acueste', 'acuestes', 'acueste', 'acostemos', 'acostéis', 'acuesten'],
      imperativeTu: 'acuéstate' },
    { inf: 'divertirse', en: 'to have fun', group: 'reflexive', reflexive: true, topics: ['freetime', 'festivals', 'travel'],
      present: ['divierto', 'diviertes', 'divierte', 'divertimos', 'divertís', 'divierten'],
      preterite: ['divertí', 'divertiste', 'divirtió', 'divertimos', 'divertisteis', 'divirtieron'],
      subjunctive: ['divierta', 'diviertas', 'divierta', 'divirtamos', 'divirtáis', 'diviertan'],
      imperativeTu: 'diviértete' },
    { inf: 'ser', en: 'to be (permanent)', group: 'irregular', topics: ['identity', 'celebrity', 'education'],
      present: ['soy', 'eres', 'es', 'somos', 'sois', 'son'],
      preterite: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
      imperfect: ['era', 'eras', 'era', 'éramos', 'erais', 'eran'],
      participle: 'sido',
      subjunctive: ['sea', 'seas', 'sea', 'seamos', 'seáis', 'sean'],
      imperativeTu: 'sé' },
    { inf: 'estar', en: 'to be (state / location)', group: 'irregular', topics: ['health', 'travel', 'environment'],
      present: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
      preterite: ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvisteis', 'estuvieron'],
      participle: 'estado',
      subjunctive: ['esté', 'estés', 'esté', 'estemos', 'estéis', 'estén'],
      imperativeTu: 'está' },
    { inf: 'tener', en: 'to have', group: 'irregular', topics: ['identity', 'education', 'health', 'media'],
      present: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'],
      preterite: ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvisteis', 'tuvieron'],
      futureStem: 'tendr',
      participle: 'tenido',
      subjunctive: ['tenga', 'tengas', 'tenga', 'tengamos', 'tengáis', 'tengan'],
      imperativeTu: 'ten' },
    { inf: 'hacer', en: 'to do / make', group: 'irregular', topics: ['freetime', 'health', 'environment', 'education'],
      present: ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen'],
      preterite: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'],
      futureStem: 'har',
      participle: 'hecho',
      subjunctive: ['haga', 'hagas', 'haga', 'hagamos', 'hagáis', 'hagan'],
      imperativeTu: 'haz' },
    { inf: 'ir', en: 'to go', group: 'irregular', topics: ['travel', 'freetime', 'festivals'],
      present: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'],
      preterite: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
      imperfect: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'],
      participle: 'ido',
      subjunctive: ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan'],
      imperativeTu: 've' },
    { inf: 'poder', en: 'to be able to (can)', group: 'irregular', topics: ['environment', 'health', 'education', 'travel'],
      present: ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden'],
      preterite: ['pude', 'pudiste', 'pudo', 'pudimos', 'pudisteis', 'pudieron'],
      futureStem: 'podr',
      participle: 'podido',
      subjunctive: ['pueda', 'puedas', 'pueda', 'podamos', 'podáis', 'puedan'],
      imperativeTu: 'puede' },
    { inf: 'querer', en: 'to want / love', group: 'irregular', topics: ['identity', 'education', 'celebrity', 'travel'],
      present: ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'],
      preterite: ['quise', 'quisiste', 'quiso', 'quisimos', 'quisisteis', 'quisieron'],
      futureStem: 'querr',
      participle: 'querido',
      subjunctive: ['quiera', 'quieras', 'quiera', 'queramos', 'queráis', 'quieran'],
      imperativeTu: 'quiere' },
    { inf: 'salir', en: 'to go out', group: 'irregular', topics: ['freetime', 'identity', 'festivals'],
      present: ['salgo', 'sales', 'sale', 'salimos', 'salís', 'salen'],
      futureStem: 'saldr',
      participle: 'salido',
      subjunctive: ['salga', 'salgas', 'salga', 'salgamos', 'salgáis', 'salgan'],
      imperativeTu: 'sal' },
    { inf: 'ver', en: 'to see / watch', group: 'irregular', topics: ['media', 'freetime', 'celebrity'],
      present: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'],
      preterite: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'],
      imperfect: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'],
      participle: 'visto',
      subjunctive: ['vea', 'veas', 'vea', 'veamos', 'veáis', 'vean'],
      imperativeTu: 've' },
    { inf: 'decir', en: 'to say / tell', group: 'irregular', topics: ['media', 'celebrity', 'identity'],
      present: ['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'],
      preterite: ['dije', 'dijiste', 'dijo', 'dijimos', 'dijisteis', 'dijeron'],
      futureStem: 'dir',
      participle: 'dicho',
      subjunctive: ['diga', 'digas', 'diga', 'digamos', 'digáis', 'digan'],
      imperativeTu: 'di' },
    { inf: 'deber', en: 'must / should', group: 'regular', topics: ['environment', 'health', 'education'] },
    { inf: 'proteger', en: 'to protect', group: 'stem', topics: ['environment'],
      present: ['protejo', 'proteges', 'protege', 'protegemos', 'protegéis', 'protegen'],
      subjunctive: ['proteja', 'protejas', 'proteja', 'protejamos', 'protejáis', 'protejan'],
      imperativeTu: 'protege' }
  ];

  function baseInf(verb) {
    return verb.reflexive ? verb.inf.slice(0, -2) : verb.inf;
  }

  function endingType(verb) {
    return baseInf(verb).slice(-2);
  }

  function regularStem(verb) {
    return baseInf(verb).slice(0, -2);
  }

  function participleOf(verb) {
    if (verb.participle) return verb.participle;
    const stem = regularStem(verb), end = endingType(verb);
    return stem + (end === 'ar' ? 'ado' : 'ido');
  }

  function conjugateCore(verb, tense, pIdx) {
    const stem = regularStem(verb), end = endingType(verb), base = baseInf(verb);
    if (tense === 'present') {
      if (verb.present) return verb.present[pIdx];
      const map = {
        ar: ['o', 'as', 'a', 'amos', 'áis', 'an'],
        er: ['o', 'es', 'e', 'emos', 'éis', 'en'],
        ir: ['o', 'es', 'e', 'imos', 'ís', 'en']
      };
      return stem + map[end][pIdx];
    }
    if (tense === 'preterite') {
      if (verb.preterite) return verb.preterite[pIdx];
      const map = {
        ar: ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'],
        er: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'],
        ir: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron']
      };
      return stem + map[end][pIdx];
    }
    if (tense === 'imperfect') {
      if (verb.imperfect) return verb.imperfect[pIdx];
      const map = {
        ar: ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'],
        er: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'],
        ir: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían']
      };
      return stem + map[end][pIdx];
    }
    if (tense === 'perfect') {
      return `${HABER[pIdx]} ${participleOf(verb)}`;
    }
    if (tense === 'near_future') {
      return `${IR_PRES[pIdx]} a ${base}`;
    }
    if (tense === 'future') {
      const fStem = verb.futureStem || base;
      const ends = ['é', 'ás', 'á', 'emos', 'éis', 'án'];
      return fStem + ends[pIdx];
    }
    if (tense === 'conditional') {
      const cStem = verb.futureStem || base;
      const ends = ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'];
      return cStem + ends[pIdx];
    }
    if (tense === 'subjunctive') {
      if (verb.subjunctive) return verb.subjunctive[pIdx];
      const map = {
        ar: ['e', 'es', 'e', 'emos', 'éis', 'en'],
        er: ['a', 'as', 'a', 'amos', 'áis', 'an'],
        ir: ['a', 'as', 'a', 'amos', 'áis', 'an']
      };
      return stem + map[end][pIdx];
    }
    if (tense === 'imperative') {
      if (verb.imperativeTu) return verb.imperativeTu;
      return end === 'ar' ? stem + 'a' : stem + 'e';
    }
    return base;
  }

  function conjugate(verbOrInf, tense, pIdx = 0) {
    const verb = typeof verbOrInf === 'string' ? VERBS.find(v => v.inf === verbOrInf) : verbOrInf;
    if (!verb) return '';
    if (tense === 'imperative') {
      if (verb.imperativeTu) return verb.imperativeTu;
      const core = conjugateCore(verb, 'imperative', 1);
      if (verb.reflexive) {
        // Simple affirmative tú imperative attachment for regular reflexives like llevarse -> llévate
        if (verb.inf === 'llevarse') return 'llévate';
        return core + 'te';
      }
      return core;
    }
    const core = conjugateCore(verb, tense, pIdx);
    if (!verb.reflexive) return core;
    return `${REFL[pIdx]} ${core}`;
  }

  function englishGloss(verb, tense, pIdx) {
    const subj = PERSONS[pIdx].en;
    const baseEn = verb.en.replace(/^to\s+/, '').split('/')[0].trim();
    if (tense === 'present') return `${subj} ${baseEn} (present)`;
    if (tense === 'preterite') return `${subj} ${baseEn} (completed past)`;
    if (tense === 'imperfect') return `${subj} used to ${baseEn}`;
    if (tense === 'perfect') return `${subj} ${pIdx === 2 ? 'has' : 'have'} ${baseEn} (perfect)`;
    if (tense === 'near_future') return `${subj} ${pIdx === 0 ? 'am' : pIdx === 2 ? 'is' : 'are'} going to ${baseEn}`;
    if (tense === 'future') return `${subj} will ${baseEn}`;
    if (tense === 'conditional') return `${subj} would ${baseEn}`;
    if (tense === 'imperative') return `${baseEn}! (command to tú)`;
    if (tense === 'subjunctive') return `...that ${subj} ${baseEn} (subjunctive)`;
    return `${subj} ${baseEn}`;
  }

  function verbsForTopics(topicIds) {
    if (!topicIds || !topicIds.length) return VERBS;
    const matched = VERBS.filter(v => v.topics.some(t => topicIds.includes(t)));
    return matched.length >= 4 ? matched : VERBS;
  }

  return Object.freeze({
    PERSONS,
    TENSES,
    VERBS,
    conjugate,
    englishGloss,
    verbsForTopics
  });
})();
