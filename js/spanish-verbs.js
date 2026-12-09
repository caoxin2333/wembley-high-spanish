/* Wembley High Spanish — Full AQA GCSE Spanish (8692) Verb & Tense Engine
 * Covers 10 AQA 8692 tenses (including Present Continuous & Present Subjunctive)
 * and 65+ high-frequency verbs across all 5 AQA anchor stem-change clusters,
 * spelling-change verbs, reflexives, and all prescribed irregular future/conditional/imperative stems. */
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
    present: { id: 'present', name: 'Present', es: 'Presente', frame: 'Present', tier: 'Foundation', hint: 'What happens now / usually (normalmente, suelo)' },
    present_cont: { id: 'present_cont', name: 'Present Continuous', es: 'Presente continuo', frame: 'Present', tier: 'Foundation', hint: 'Right now / in a photo (estar + -ando/-iendo)' },
    preterite: { id: 'preterite', name: 'Preterite', es: 'Pretérito indefinido', frame: 'Past', tier: 'Foundation', hint: 'Completed past action (ayer, el año pasado)' },
    imperfect: { id: 'imperfect', name: 'Imperfect', es: 'Pretérito imperfecto', frame: 'Past', tier: 'Foundation', hint: 'Used to / ongoing past (cuando era joven, antes)' },
    perfect: { id: 'perfect', name: 'Perfect', es: 'Pretérito perfecto', frame: 'Past', tier: 'Foundation', hint: 'Have done (hoy, esta semana, nunca he...)' },
    near_future: { id: 'near_future', name: 'Immediate Future', es: 'Futuro próximo', frame: 'Future', tier: 'Foundation', hint: 'Going to do (voy a + infinitive)' },
    future: { id: 'future', name: 'Simple Future', es: 'Futuro simple', frame: 'Future', tier: 'Foundation', hint: 'Will do (el año que viene, en el futuro)' },
    conditional: { id: 'conditional', name: 'Conditional', es: 'Condicional', frame: 'Future / Hypothetical', tier: 'Foundation', hint: 'Would do (me gustaría, si pudiera...)' },
    imperative: { id: 'imperative', name: 'Imperative (tú)', es: 'Imperativo', frame: 'Command', tier: 'Foundation', hint: 'Giving advice/commands (¡recicla!, ¡haz!)' },
    subjunctive: { id: 'subjunctive', name: 'Present Subjunctive', es: 'Presente de subjuntivo', frame: 'Higher / Opinion', tier: 'Higher', hint: 'After es importante que / espero que / ojalá' }
  };

  const REFL = ['me', 'te', 'se', 'nos', 'os', 'se'];
  const HABER = ['he', 'has', 'ha', 'hemos', 'habéis', 'han'];
  const IR_PRES = ['voy', 'vas', 'va', 'vamos', 'vais', 'van'];
  const ESTAR_PRES = ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'];

  // 66 essential AQA 8692 verbs covering regular, all 5 anchor clusters (encontrar, pensar, pedir, conocer, poner),
  // -car/-gar/-zar spelling changes, reflexives, and all prescribed irregulars.
  const VERBS = [
    // --- Regular -AR ---
    { inf: 'hablar', en: 'to speak / talk', group: 'regular', topics: ['identity', 'education', 'media'] },
    { inf: 'estudiar', en: 'to study', group: 'regular', topics: ['education'] },
    { inf: 'visitar', en: 'to visit', group: 'regular', topics: ['travel', 'festivals'] },
    { inf: 'escuchar', en: 'to listen to', group: 'regular', topics: ['freetime', 'media'] },
    { inf: 'reciclar', en: 'to recycle', group: 'regular', topics: ['environment'] },
    { inf: 'ayudar', en: 'to help', group: 'regular', topics: ['identity', 'environment'] },
    { inf: 'celebrar', en: 'to celebrate', group: 'regular', topics: ['festivals'] },
    { inf: 'trabajar', en: 'to work', group: 'regular', topics: ['education', 'celebrity'] },
    { inf: 'viajar', en: 'to travel', group: 'regular', topics: ['travel'] },
    { inf: 'descargar', en: 'to download', group: 'stem', topics: ['media'],
      preterite: ['descargué', 'descargaste', 'descargó', 'descargamos', 'descargasteis', 'descargaron'],
      subjunctive: ['descargue', 'descargues', 'descargue', 'descarguemos', 'descarguéis', 'descarguen'] },
    { inf: 'mandar', en: 'to send', group: 'regular', topics: ['media'] },
    { inf: 'ahorrar', en: 'to save (money/energy)', group: 'regular', topics: ['environment', 'freetime'] },
    { inf: 'gastar', en: 'to spend', group: 'regular', topics: ['freetime', 'travel'] },
    { inf: 'mejorar', en: 'to improve', group: 'regular', topics: ['health', 'education', 'environment'] },
    { inf: 'empeorar', en: 'to get worse', group: 'regular', topics: ['environment', 'health'] },
    { inf: 'apoyar', en: 'to support', group: 'regular', topics: ['identity', 'celebrity'] },
    { inf: 'disfrutar', en: 'to enjoy', group: 'regular', topics: ['freetime', 'travel', 'festivals'] },
    { inf: 'recaudar', en: 'to raise (funds)', group: 'regular', topics: ['celebrity', 'environment'] },
    { inf: 'comprar', en: 'to buy', group: 'regular', topics: ['freetime', 'travel'] },
    { inf: 'nadar', en: 'to swim', group: 'regular', topics: ['freetime', 'health', 'travel'] },
    { inf: 'bailar', en: 'to dance', group: 'regular', topics: ['freetime', 'festivals'] },
    { inf: 'cantar', en: 'to sing', group: 'regular', topics: ['freetime', 'celebrity'] },
    { inf: 'cocinar', en: 'to cook', group: 'regular', topics: ['health', 'identity'] },
    { inf: 'descansar', en: 'to rest', group: 'regular', topics: ['health', 'travel'] },
    { inf: 'evitar', en: 'to avoid', group: 'regular', topics: ['health', 'media', 'environment'] },
    { inf: 'practicar', en: 'to practise / play (sport)', group: 'stem', topics: ['freetime', 'health'],
      preterite: ['practiqué', 'practicaste', 'practicó', 'practicamos', 'practicasteis', 'practicaron'],
      subjunctive: ['practique', 'practiques', 'practique', 'practiquemos', 'practiquéis', 'practiquen'] },
    { inf: 'buscar', en: 'to look for', group: 'stem', topics: ['education', 'media', 'travel'],
      preterite: ['busqué', 'buscaste', 'buscó', 'buscamos', 'buscasteis', 'buscaron'],
      subjunctive: ['busque', 'busques', 'busque', 'busquemos', 'busquéis', 'busquen'] },
    { inf: 'empezar', en: 'to start / begin', group: 'stem', topics: ['education', 'festivals'],
      present: ['empiezo', 'empiezas', 'empieza', 'empezamos', 'empezáis', 'empiezan'],
      preterite: ['empecé', 'empezaste', 'empezó', 'empezamos', 'empezasteis', 'empezaron'],
      subjunctive: ['empiece', 'empieces', 'empiece', 'empecemos', 'empecéis', 'empiecen'],
      imperativeTu: 'empieza' },

    // --- Regular -ER / -IR ---
    { inf: 'comer', en: 'to eat', group: 'regular', topics: ['health', 'festivals'] },
    { inf: 'beber', en: 'to drink', group: 'regular', topics: ['health'] },
    { inf: 'aprender', en: 'to learn', group: 'regular', topics: ['education'] },
    { inf: 'deber', en: 'must / should', group: 'regular', topics: ['environment', 'health', 'education'] },
    { inf: 'suspender', en: 'to fail (an exam)', group: 'regular', topics: ['education'] },
    { inf: 'vivir', en: 'to live', group: 'regular', topics: ['environment', 'identity'] },
    { inf: 'compartir', en: 'to share', group: 'regular', topics: ['media', 'identity'] },
    { inf: 'asistir', en: 'to attend', group: 'regular', topics: ['festivals', 'education'] },
    { inf: 'discutir', en: 'to argue / discuss', group: 'regular', topics: ['identity', 'media'] },
    { inf: 'escribir', en: 'to write', group: 'regular', topics: ['education', 'media'], participle: 'escrito' },
    { inf: 'abrir', en: 'to open', group: 'regular', topics: ['festivals', 'education'], participle: 'abierto' },
    { inf: 'leer', en: 'to read', group: 'stem', topics: ['freetime', 'education', 'media'],
      preterite: ['leí', 'leíste', 'leyó', 'leímos', 'leísteis', 'leyeron'],
      gerund: 'leyendo', participle: 'leído' },

    // --- AQA 5 Stem-Change Anchor Clusters (encontrar, pensar, pedir, conocer, poner) + key stem verbs ---
    { inf: 'encontrar', en: 'to find', group: 'stem', topics: ['travel', 'education'],
      present: ['encuentro', 'encuentras', 'encuentra', 'encontramos', 'encontráis', 'encuentran'],
      subjunctive: ['encuentre', 'encuentres', 'encuentre', 'encontremos', 'encontréis', 'encuentren'],
      imperativeTu: 'encuentra' },
    { inf: 'volver', en: 'to return / go back', group: 'stem', topics: ['travel', 'festivals'],
      present: ['vuelvo', 'vuelves', 'vuelve', 'volvemos', 'volvéis', 'vuelven'],
      participle: 'vuelto',
      subjunctive: ['vuelva', 'vuelvas', 'vuelva', 'volvamos', 'volváis', 'vuelvan'],
      imperativeTu: 'vuelve' },
    { inf: 'aprobar', en: 'to pass (an exam)', group: 'stem', topics: ['education'],
      present: ['apruebo', 'apruebas', 'aprueba', 'aprobamos', 'aprobáis', 'aprueban'],
      subjunctive: ['apruebe', 'apruebes', 'apruebe', 'aprobemos', 'aprobéis', 'aprueben'],
      imperativeTu: 'aprueba' },
    { inf: 'dormir', en: 'to sleep', group: 'stem', topics: ['health', 'travel'],
      present: ['duermo', 'duermes', 'duerme', 'dormimos', 'dormís', 'duermen'],
      preterite: ['dormí', 'dormiste', 'durmió', 'dormimos', 'dormisteis', 'durmieron'],
      gerund: 'durmiendo',
      subjunctive: ['duerma', 'duermas', 'duerma', 'durmamos', 'durmáis', 'duerman'],
      imperativeTu: 'duerme' },
    { inf: 'jugar', en: 'to play (sport/game)', group: 'stem', topics: ['freetime', 'health'],
      present: ['juego', 'juegas', 'juega', 'jugamos', 'jugáis', 'juegan'],
      preterite: ['jugué', 'jugaste', 'jugó', 'jugamos', 'jugasteis', 'jugaron'],
      subjunctive: ['juegue', 'juegues', 'juegue', 'juguemos', 'juguéis', 'jueguen'],
      imperativeTu: 'juega' },
    { inf: 'pensar', en: 'to think / plan', group: 'stem', topics: ['celebrity', 'media', 'environment'],
      present: ['pienso', 'piensas', 'piensa', 'pensamos', 'pensáis', 'piensan'],
      subjunctive: ['piense', 'pienses', 'piense', 'pensemos', 'penséis', 'piensen'],
      imperativeTu: 'piensa' },
    { inf: 'preferir', en: 'to prefer', group: 'stem', topics: ['freetime', 'travel', 'health'],
      present: ['prefiero', 'prefieres', 'prefiere', 'preferimos', 'preferís', 'prefieren'],
      preterite: ['preferí', 'preferiste', 'prefirió', 'preferimos', 'preferisteis', 'prefirieron'],
      gerund: 'prefiriendo',
      subjunctive: ['prefiera', 'prefieras', 'prefiera', 'prefiramos', 'prefiráis', 'prefieran'],
      imperativeTu: 'prefiere' },
    { inf: 'pedir', en: 'to ask for / order', group: 'stem', topics: ['travel', 'health', 'festivals'],
      present: ['pido', 'pides', 'pide', 'pedimos', 'pedís', 'piden'],
      preterite: ['pedí', 'pediste', 'pidió', 'pedimos', 'pedisteis', 'pidieron'],
      gerund: 'pidiendo',
      subjunctive: ['pida', 'pidas', 'pida', 'pidamos', 'pidáis', 'pidan'],
      imperativeTu: 'pide' },
    { inf: 'seguir', en: 'to follow / carry on', group: 'stem', topics: ['celebrity', 'media', 'health'],
      present: ['sigo', 'sigues', 'sigue', 'seguimos', 'seguís', 'siguen'],
      preterite: ['seguí', 'seguiste', 'siguió', 'seguimos', 'seguisteis', 'siguieron'],
      gerund: 'siguiendo',
      subjunctive: ['siga', 'sigas', 'siga', 'sigamos', 'sigáis', 'sigan'],
      imperativeTu: 'sigue' },
    { inf: 'conocer', en: 'to know (person/place)', group: 'stem', topics: ['identity', 'travel', 'festivals'],
      present: ['conozco', 'conoces', 'conoce', 'conocemos', 'conocéis', 'conocen'],
      subjunctive: ['conozca', 'conozcas', 'conozca', 'conozcamos', 'conozcáis', 'conozcan'] },
    { inf: 'proteger', en: 'to protect', group: 'stem', topics: ['environment'],
      present: ['protejo', 'proteges', 'protege', 'protegemos', 'protegéis', 'protegen'],
      subjunctive: ['proteja', 'protejas', 'proteja', 'protejamos', 'protejáis', 'protejan'],
      imperativeTu: 'protege' },
    { inf: 'soler', en: 'to usually (do)', group: 'stem', topics: ['freetime', 'travel', 'health'],
      allowedTenses: ['present', 'imperfect', 'subjunctive'],
      present: ['suelo', 'sueles', 'suele', 'solemos', 'soléis', 'suelen'],
      subjunctive: ['suela', 'suelas', 'suela', 'solamos', 'soláis', 'suelan'],
      imperativeTu: 'suele' },

    // --- Reflexive Verbs ---
    { inf: 'llevarse', en: 'to get on (with)', group: 'reflexive', reflexive: true, topics: ['identity'] },
    { inf: 'pelearse', en: 'to argue / fight', group: 'reflexive', reflexive: true, topics: ['identity'] },
    { inf: 'alojarse', en: 'to stay (hotel)', group: 'reflexive', reflexive: true, topics: ['travel'] },
    { inf: 'quejarse', en: 'to complain', group: 'reflexive', reflexive: true, topics: ['travel', 'environment'] },
    { inf: 'ducharse', en: 'to have a shower', group: 'reflexive', reflexive: true, topics: ['health', 'environment'] },
    { inf: 'levantarse', en: 'to get up', group: 'reflexive', reflexive: true, topics: ['education', 'health'] },
    { inf: 'acostarse', en: 'to go to bed', group: 'reflexive', reflexive: true, topics: ['health', 'education'],
      present: ['acuesto', 'acuestas', 'acuesta', 'acostamos', 'acostáis', 'acuestan'],
      subjunctive: ['acueste', 'acuestes', 'acueste', 'acostemos', 'acostéis', 'acuesten'],
      imperativeTu: 'acuéstate' },
    { inf: 'divertirse', en: 'to have fun', group: 'reflexive', reflexive: true, topics: ['freetime', 'festivals', 'travel'],
      present: ['divierto', 'diviertes', 'divierte', 'divertimos', 'divertís', 'divierten'],
      preterite: ['divertí', 'divertiste', 'divirtió', 'divertimos', 'divertisteis', 'divirtieron'],
      gerund: 'divirtiendo',
      subjunctive: ['divierta', 'diviertas', 'divierta', 'divirtamos', 'divirtáis', 'diviertan'],
      imperativeTu: 'diviértete' },
    { inf: 'sentirse', en: 'to feel', group: 'reflexive', reflexive: true, topics: ['health', 'identity'],
      present: ['siento', 'sientes', 'siente', 'sentimos', 'sentís', 'sienten'],
      preterite: ['sentí', 'sentiste', 'sintió', 'sentimos', 'sentisteis', 'sintieron'],
      gerund: 'sintiendo',
      subjunctive: ['sienta', 'sientas', 'sienta', 'sintamos', 'sintáis', 'sientan'],
      imperativeTu: 'siéntete' },

    // --- Core AQA Irregulars (all prescribed future/conditional & irregular tú commands!) ---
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
      gerund: 'yendo', participle: 'ido',
      subjunctive: ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan'],
      imperativeTu: 've' },
    { inf: 'poder', en: 'to be able to (can)', group: 'irregular', topics: ['environment', 'health', 'education', 'travel'],
      present: ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden'],
      preterite: ['pude', 'pudiste', 'pudo', 'pudimos', 'pudisteis', 'pudieron'],
      futureStem: 'podr', gerund: 'pudiendo', participle: 'podido',
      subjunctive: ['pueda', 'puedas', 'pueda', 'podamos', 'podáis', 'puedan'],
      imperativeTu: 'puede' },
    { inf: 'poner', en: 'to put / place', group: 'irregular', topics: ['environment', 'media', 'identity'],
      present: ['pongo', 'pones', 'pone', 'ponemos', 'ponéis', 'ponen'],
      preterite: ['puse', 'pusiste', 'puso', 'pusimos', 'pusisteis', 'pusieron'],
      futureStem: 'pondr', participle: 'puesto',
      subjunctive: ['ponga', 'pongas', 'ponga', 'pongamos', 'pongáis', 'pongan'],
      imperativeTu: 'pon' },
    { inf: 'querer', en: 'to want / love', group: 'irregular', topics: ['identity', 'education', 'celebrity', 'travel'],
      present: ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'],
      preterite: ['quise', 'quisiste', 'quiso', 'quisimos', 'quisisteis', 'quisieron'],
      futureStem: 'querr', participle: 'querido',
      subjunctive: ['quiera', 'quieras', 'quiera', 'queramos', 'queráis', 'quieran'],
      imperativeTu: 'quiere' },
    { inf: 'saber', en: 'to know (fact / how to)', group: 'irregular', topics: ['education', 'media'],
      present: ['sé', 'sabes', 'sabe', 'sabemos', 'sabéis', 'saben'],
      preterite: ['supe', 'supiste', 'supo', 'supimos', 'supisteis', 'supieron'],
      futureStem: 'sabr', participle: 'sabido',
      subjunctive: ['sepa', 'sepas', 'sepa', 'sepamos', 'sepáis', 'sepan'],
      imperativeTu: 'sabe' },
    { inf: 'venir', en: 'to come', group: 'irregular', topics: ['travel', 'identity', 'festivals'],
      present: ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'],
      preterite: ['vine', 'viniste', 'vino', 'vinimos', 'vinisteis', 'vinieron'],
      futureStem: 'vendr', gerund: 'viniendo', participle: 'venido',
      subjunctive: ['venga', 'vengas', 'venga', 'vengamos', 'vengáis', 'vengan'],
      imperativeTu: 'ven' },
    { inf: 'salir', en: 'to go out', group: 'irregular', topics: ['freetime', 'identity', 'festivals'],
      present: ['salgo', 'sales', 'sale', 'salimos', 'salís', 'salen'],
      futureStem: 'saldr', participle: 'salido',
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
      futureStem: 'dir', gerund: 'diciendo', participle: 'dicho',
      subjunctive: ['diga', 'digas', 'diga', 'digamos', 'digáis', 'digan'],
      imperativeTu: 'di' },
    { inf: 'dar', en: 'to give', group: 'irregular', topics: ['identity', 'festivals', 'celebrity'],
      present: ['doy', 'das', 'da', 'damos', 'dais', 'dan'],
      preterite: ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron'],
      participle: 'dado',
      subjunctive: ['dé', 'des', 'dé', 'demos', 'deis', 'den'],
      imperativeTu: 'da' }
  ];

  function baseInf(verb) { return verb.reflexive ? verb.inf.slice(0, -2) : verb.inf; }
  function endingType(verb) { return baseInf(verb).slice(-2); }
  function regularStem(verb) { return baseInf(verb).slice(0, -2); }

  function participleOf(verb) {
    if (verb.participle) return verb.participle;
    return regularStem(verb) + (endingType(verb) === 'ar' ? 'ado' : 'ido');
  }

  function gerundOf(verb) {
    if (verb.gerund) return verb.gerund;
    return regularStem(verb) + (endingType(verb) === 'ar' ? 'ando' : 'iendo');
  }

  function conjugateCore(verb, tense, pIdx) {
    const stem = regularStem(verb), end = endingType(verb), base = baseInf(verb);
    if (tense === 'present') {
      if (verb.present) return verb.present[pIdx];
      const map = { ar: ['o', 'as', 'a', 'amos', 'áis', 'an'], er: ['o', 'es', 'e', 'emos', 'éis', 'en'], ir: ['o', 'es', 'e', 'imos', 'ís', 'en'] };
      return stem + map[end][pIdx];
    }
    if (tense === 'present_cont') return `${ESTAR_PRES[pIdx]} ${gerundOf(verb)}`;
    if (tense === 'preterite') {
      if (verb.preterite) return verb.preterite[pIdx];
      const map = { ar: ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'], er: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'], ir: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'] };
      return stem + map[end][pIdx];
    }
    if (tense === 'imperfect') {
      if (verb.imperfect) return verb.imperfect[pIdx];
      const map = { ar: ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'], er: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'], ir: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'] };
      return stem + map[end][pIdx];
    }
    if (tense === 'perfect') return `${HABER[pIdx]} ${participleOf(verb)}`;
    if (tense === 'near_future') return `${IR_PRES[pIdx]} a ${base}`;
    if (tense === 'future') return (verb.futureStem || base) + ['é', 'ás', 'á', 'emos', 'éis', 'án'][pIdx];
    if (tense === 'conditional') return (verb.futureStem || base) + ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'][pIdx];
    if (tense === 'subjunctive') {
      if (verb.subjunctive) return verb.subjunctive[pIdx];
      const map = { ar: ['e', 'es', 'e', 'emos', 'éis', 'en'], er: ['a', 'as', 'a', 'amos', 'áis', 'an'], ir: ['a', 'as', 'a', 'amos', 'áis', 'an'] };
      return stem + map[end][pIdx];
    }
    if (tense === 'imperative') return verb.imperativeTu || (end === 'ar' ? stem + 'a' : stem + 'e');
    return base;
  }

  function conjugate(verbOrInf, tense, pIdx = 0) {
    const verb = typeof verbOrInf === 'string' ? VERBS.find(v => v.inf === verbOrInf) : verbOrInf;
    if (!verb) return '';
    if (tense === 'imperative') {
      if (verb.imperativeTu) return verb.imperativeTu;
      const core = conjugateCore(verb, 'imperative', 1);
      if (verb.reflexive) {
        const reflImp = { llevarse: 'llévate', pelearse: 'peléate', alojarse: 'alójate', quejarse: 'quéjate', ducharse: 'dúchate', levantarse: 'levántate' };
        return reflImp[verb.inf] || (core + 'te');
      }
      return core;
    }
    const core = conjugateCore(verb, tense, pIdx);
    return verb.reflexive ? `${REFL[pIdx]} ${core}` : core;
  }

  function englishGloss(verb, tense, pIdx) {
    const subj = PERSONS[pIdx].en;
    const baseEn = verb.en.replace(/^to\s+/, '').split('/')[0].trim();
    const map = {
      present: `${subj} ${baseEn} (present)`,
      present_cont: `${subj} ${pIdx === 0 ? 'am' : pIdx === 2 ? 'is' : 'are'} ${baseEn}ing (right now)`,
      preterite: `${subj} ${baseEn} (completed past)`,
      imperfect: `${subj} used to ${baseEn}`,
      perfect: `${subj} ${pIdx === 2 ? 'has' : 'have'} ${baseEn} (perfect)`,
      near_future: `${subj} ${pIdx === 0 ? 'am' : pIdx === 2 ? 'is' : 'are'} going to ${baseEn}`,
      future: `${subj} will ${baseEn}`,
      conditional: `${subj} would ${baseEn}`,
      imperative: `${baseEn}! (tú command)`,
      subjunctive: `...that ${subj} ${baseEn} (subjunctive)`
    };
    return map[tense] || `${subj} ${baseEn}`;
  }

  function verbsForTopics(topicIds) {
    if (!topicIds || !topicIds.length) return VERBS;
    const matched = VERBS.filter(v => v.topics.some(t => topicIds.includes(t)));
    return matched.length >= 6 ? matched : VERBS;
  }

  return Object.freeze({ PERSONS, TENSES, VERBS, conjugate, englishGloss, verbsForTopics });
})();
