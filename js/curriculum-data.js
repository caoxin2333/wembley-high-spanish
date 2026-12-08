/* Wembley High Spanish — AQA GCSE Spanish (8692) & WHTC 2026–27 Curriculum Map Data
 * Covers Years 7, 8, 9, 10 (Standard & Early-Entry) and 11 (Higher GCSE),
 * mapped faithfully to SPANISH_Curriculum-Map-26-27.pdf and AQA 8692 Themes 1–3. */
'use strict';

window.SPANISH_CURRICULUM = (() => {
  const AQA_THEMES = [
    {
      id: 'theme1',
      code: 'Theme 1',
      name: 'People and lifestyle',
      topics: [
        { id: 'identity', name: 'Identity and relationships with others', theme: 'theme1' },
        { id: 'health', name: 'Healthy living and lifestyle', theme: 'theme1' },
        { id: 'education', name: 'Education and work', theme: 'theme1' }
      ]
    },
    {
      id: 'theme2',
      code: 'Theme 2',
      name: 'Popular culture',
      topics: [
        { id: 'freetime', name: 'Free-time activities', theme: 'theme2' },
        { id: 'festivals', name: 'Customs, festivals and celebrations', theme: 'theme2' },
        { id: 'celebrity', name: 'Celebrity culture', theme: 'theme2' }
      ]
    },
    {
      id: 'theme3',
      code: 'Theme 3',
      name: 'Communication and the world around us',
      topics: [
        { id: 'travel', name: 'Travel and tourism, including places of interest', theme: 'theme3' },
        { id: 'media', name: 'Media and technology', theme: 'theme3' },
        { id: 'environment', name: 'The environment and where people live', theme: 'theme3' }
      ]
    }
  ];

  const ALL_TOPICS = AQA_THEMES.flatMap(t => t.topics);

  const YEAR_TRACKS = [
    {
      id: 'y7',
      label: 'Year 7',
      badge: 'KS3',
      defaultTier: 'Foundation',
      summary: 'Core phonics, dictation, present tense, immediate future and introduction to preterite.',
      halfTerms: [
        {
          ht: 1, title: 'Family & Relationships',
          topicIds: ['identity'],
          tenses: ['present'],
          grammar: ['Present tense regular & key irregulars (ser, tener)', 'Adjective agreement', 'Opinion phrases'],
          speakingFocus: ['Short presentation', 'Phonics & Dictation'],
          phonics: ['ñ', 'll', 'h', 'j']
        },
        {
          ht: 2, title: 'Home & Helping at Home',
          topicIds: ['environment'],
          tenses: ['present'],
          grammar: ['Present tense verbs', 'Prepositions of place', 'Hay / está / están'],
          speakingFocus: ['General conversation', 'Read Aloud', 'Photo Card'],
          phonics: ['h', 'c-z', 'qu', 'v-b']
        },
        {
          ht: 3, title: 'Town & Where I Will Live',
          topicIds: ['environment', 'travel'],
          tenses: ['present', 'near_future'],
          grammar: ['Present tense revisited', 'Immediate future (ir + a + infinitive)', 'Se puede + infinitive'],
          speakingFocus: ['General conversation', 'Read Aloud', 'Photo Card'],
          phonics: ['c-z', 'll', 'rr', 'accents']
        },
        {
          ht: 4, title: 'Free-Time Activities',
          topicIds: ['freetime'],
          tenses: ['present', 'preterite'],
          grammar: ['Present tense revisited', 'Introduction to preterite tense', 'Frequency expressions'],
          speakingFocus: ['General conversation', 'Role Play'],
          phonics: ['j', 'g', 'qu', 'accents']
        },
        {
          ht: 5, title: 'School & Memorable School Trip',
          topicIds: ['education'],
          tenses: ['present', 'preterite'],
          grammar: ['Present tense school opinions', 'Preterite for a memorable day/trip', 'Porque / ya que'],
          speakingFocus: ['General conversation', 'Photo Card'],
          phonics: ['c-z', 'ñ', 'rr', 'h']
        },
        {
          ht: 6, title: 'Celebrity Culture & Y7 Revision',
          topicIds: ['celebrity', 'identity'],
          tenses: ['present', 'preterite', 'near_future'],
          grammar: ['3 time frames: present, preterite, immediate future', 'Spanish-speaking celebrities project'],
          speakingFocus: ['Presentation', 'General conversation', 'Dictation'],
          phonics: ['ll', 'ñ', 'j', 'accents']
        }
      ]
    },
    {
      id: 'y8',
      label: 'Year 8',
      badge: 'KS3',
      defaultTier: 'Foundation',
      summary: 'Broadening beyond self: holidays, environment, health, Hispanic festivals, technology and film.',
      halfTerms: [
        {
          ht: 1, title: 'Holidays (Usual & Recent Trip)',
          topicIds: ['travel'],
          tenses: ['present', 'preterite'],
          grammar: ['Present tense (usual holidays)', 'Preterite tense (recent trip)', 'Ir / ser in the preterite (fui)'],
          speakingFocus: ['General conversation', 'Photo Card'],
          phonics: ['v-b', 'h', 'accents', 'rr']
        },
        {
          ht: 2, title: 'Environment & Protecting the Planet',
          topicIds: ['environment'],
          tenses: ['present', 'conditional', 'imperative'],
          grammar: ['Present tense local problems', 'Conditional tense (debería / sería)', 'Imperative for action'],
          speakingFocus: ['General conversation', 'Role Play'],
          phonics: ['c-z', 'j', 'g', 'accents']
        },
        {
          ht: 3, title: 'Health & Staying Fit',
          topicIds: ['health'],
          tenses: ['present', 'conditional'],
          grammar: ['Me duele / me duelen', 'Present & conditional tenses', 'Impersonal structures (hay que / se debe)'],
          speakingFocus: ['Photo Card', 'Read Aloud'],
          phonics: ['h', 'j', 'll', 'c-z']
        },
        {
          ht: 4, title: 'Customs & Festivals',
          topicIds: ['festivals'],
          tenses: ['preterite', 'conditional'],
          grammar: ['Preterite (festival attended)', 'Conditional (me gustaría asistir)', 'Cultural vocabulary'],
          speakingFocus: ['Short presentation', 'Dictation'],
          phonics: ['ñ', 'c-z', 'qu', 'accents']
        },
        {
          ht: 5, title: 'Technology & Social Media',
          topicIds: ['media'],
          tenses: ['present', 'preterite'],
          grammar: ['Present & preterite tenses', 'Pros and cons of social media', 'Por un lado / por otro lado'],
          speakingFocus: ['General conversation', 'Role Play', 'Photo Card'],
          phonics: ['j', 'g', 'v-b', 'accents']
        },
        {
          ht: 6, title: 'Film Project (Coco / Día de los Muertos)',
          topicIds: ['festivals', 'celebrity'],
          tenses: ['present', 'preterite', 'conditional', 'near_future'],
          grammar: ['4-tense consolidation: present, preterite, conditional, immediate future', 'Mexican culture presentation'],
          speakingFocus: ['Presentation', 'Dictation'],
          phonics: ['ñ', 'll', 'rr', 'accents']
        }
      ]
    },
    {
      id: 'y9',
      label: 'Year 9',
      badge: 'GCSE Bridge',
      defaultTier: 'Foundation',
      summary: 'AQA GCSE exam-style tasks across Identity, Free Time, Education, Post-16 Careers & Celebrity Culture.',
      halfTerms: [
        {
          ht: 1, title: 'Identity & Relationships',
          topicIds: ['identity'],
          tenses: ['present', 'near_future', 'future'],
          grammar: ['Present tense', 'Reflexive verbs (llevarse bien, pelearse)', 'Future tenses for family plans'],
          speakingFocus: ['GCSE Read Aloud', 'Dictation'],
          phonics: ['ll', 'ñ', 'j', 'accents']
        },
        {
          ht: 2, title: 'Free Time & High-Level Structures',
          topicIds: ['freetime'],
          tenses: ['present', 'preterite', 'near_future', 'future'],
          grammar: ['Present, preterite & future tenses', 'Suelo + infinitive', 'High-level opinion & time structures'],
          speakingFocus: ['GCSE Photo Card', 'General conversation'],
          phonics: ['qu', 'g', 'accents', 'rr']
        },
        {
          ht: 3, title: 'Education & Typical School Day',
          topicIds: ['education'],
          tenses: ['present'],
          grammar: ['Narrating a typical school day in present tense', 'Comparatives & superlatives', 'School rules'],
          speakingFocus: ['GCSE Photo Card', 'General conversation', 'Dictation'],
          phonics: ['c-z', 'h', 'ñ', 'll']
        },
        {
          ht: 4, title: 'Post-16 Education & Future Careers',
          topicIds: ['education'],
          tenses: ['future', 'conditional'],
          grammar: ['Simple future & conditional tenses', '"Si" (if) clauses', 'Complex sentences with cuando/si'],
          speakingFocus: ['GCSE Role Play', 'General conversation'],
          phonics: ['accents', 'j', 'v-b', 'rr']
        },
        {
          ht: 5, title: 'Year 9 Assessment Consolidation',
          topicIds: ['identity', 'freetime', 'education'],
          tenses: ['present', 'preterite', 'near_future', 'future', 'conditional'],
          grammar: ['Full Year 9 topics & tenses revision', 'Combining 3+ time frames accurately'],
          speakingFocus: ['GCSE Read Aloud', 'Photo Card', 'General conversation'],
          phonics: ['ll', 'ñ', 'c-z', 'accents']
        },
        {
          ht: 6, title: 'Celebrity Culture (Lo + Adjective)',
          topicIds: ['celebrity'],
          tenses: ['present', 'conditional'],
          grammar: ['"Lo + adjective" structures (lo mejor / lo malo es que)', 'Conditional tense for fame', 'Balanced arguments'],
          speakingFocus: ['GCSE Role Play', 'Photo Card', 'General conversation'],
          phonics: ['j', 'g', 'h', 'accents']
        }
      ]
    },
    {
      id: 'y10_std',
      label: 'Year 10 (Standard)',
      badge: 'GCSE',
      defaultTier: 'Higher',
      summary: 'Non-entry Year 10 GCSE progression: Holidays, Festivals, Healthy Living, Local Area & Environment.',
      halfTerms: [
        {
          ht: 1, title: 'Holidays & Higher Si Clauses',
          topicIds: ['travel'],
          tenses: ['present', 'preterite', 'conditional'],
          grammar: ['Present, preterite & conditional', 'Higher-level "si" clauses', 'Phonics & dictation'],
          speakingFocus: ['Role Play', 'Read Aloud', 'Photo Card'],
          phonics: ['v-b', 'h', 'rr', 'accents']
        },
        {
          ht: 2, title: 'Spanish Customs & Festivals',
          topicIds: ['festivals'],
          tenses: ['present', 'preterite', 'near_future', 'future'],
          grammar: ['All three time frames', 'Describing cultural traditions', 'Before/after infinitive structures'],
          speakingFocus: ['Role Play', 'Read Aloud', 'Photo Card'],
          phonics: ['ñ', 'c-z', 'll', 'accents']
        },
        {
          ht: 3, title: 'Healthy Living & Present Subjunctive',
          topicIds: ['health'],
          tenses: ['present', 'imperfect', 'subjunctive'],
          grammar: ['Present vs Imperfect (used to)', 'Introduction to Present Subjunctive (es importante que + subj.)', 'Diets & lifestyle'],
          speakingFocus: ['Role Play', 'Read Aloud', 'Photo Card'],
          phonics: ['j', 'g', 'h', 'accents']
        },
        {
          ht: 4, title: 'Free Time, Home & Local Area',
          topicIds: ['freetime', 'environment'],
          tenses: ['present', 'preterite', 'imperfect', 'future'],
          grammar: ['Combining tenses fluently', 'Consolidating Year 9/10 grammar', 'Describing local changes'],
          speakingFocus: ['Role Play', 'Read Aloud', 'Photo Card'],
          phonics: ['ll', 'c-z', 'qu', 'rr']
        },
        {
          ht: 5, title: 'Environment & Global Solutions',
          topicIds: ['environment'],
          tenses: ['present', 'future', 'conditional'],
          grammar: ['Present + Future "si" clauses', 'Impersonal structures (se debería / es imprescindible)', 'Global issues'],
          speakingFocus: ['Role Play', 'Read Aloud', 'Photo Card'],
          phonics: ['c-z', 'j', 'ñ', 'accents']
        },
        {
          ht: 6, title: 'Year 10 Speaking Consolidation',
          topicIds: ['travel', 'festivals', 'health', 'environment'],
          tenses: ['present', 'preterite', 'imperfect', 'future', 'conditional', 'subjunctive'],
          grammar: ['All Year 10 topics & tenses', 'Spontaneous speaking strategies'],
          speakingFocus: ['Role Play', 'Read Aloud', 'Photo Card'],
          phonics: ['ll', 'ñ', 'j', 'accents']
        }
      ]
    },
    {
      id: 'y10_early',
      label: 'Year 10 (Early-Entry)',
      badge: 'GCSE Exam',
      defaultTier: 'Higher',
      summary: 'Accelerated GCSE track sitting exams in Year 10: Travel, Global Issues, Health/Free Time, Speaking & Writing.',
      halfTerms: [
        {
          ht: 1, title: 'Travel, Tourism & Local Area',
          topicIds: ['travel', 'environment'],
          tenses: ['present', 'preterite', 'imperfect', 'conditional', 'future'],
          grammar: ['All 5 core tenses + high-level structures', 'Comparing destinations & local area'],
          speakingFocus: ['Full GCSE Speaking Tasks', 'Receptive Practice'],
          phonics: ['rr', 'v-b', 'h', 'accents']
        },
        {
          ht: 2, title: 'Social & Global Issues (Subjunctive)',
          topicIds: ['environment'],
          tenses: ['present', 'conditional', 'subjunctive'],
          grammar: ['Modal verbs & impersonal constructions', 'Subjunctive mood for opinions on global issues'],
          speakingFocus: ['Role Play', 'Photo Card', 'General conversation'],
          phonics: ['c-z', 'j', 'g', 'accents']
        },
        {
          ht: 3, title: 'Health (Perfect Tense) & Free Time',
          topicIds: ['health', 'freetime'],
          tenses: ['perfect', 'present', 'preterite', 'imperfect', 'future'],
          grammar: ['Perfect tense (he comido / he hecho)', 'Expressing agreement & disagreement', 'Combining all tenses'],
          speakingFocus: ['Read Aloud', 'Photo Card', 'General conversation'],
          phonics: ['h', 'j', 'll', 'accents']
        },
        {
          ht: 4, title: 'Intensive Revision — Speaking Exam',
          topicIds: ['identity', 'health', 'education', 'freetime', 'festivals', 'celebrity', 'travel', 'media', 'environment'],
          tenses: ['present', 'preterite', 'imperfect', 'perfect', 'near_future', 'future', 'conditional', 'subjunctive'],
          grammar: ['Full AQA 8692 grammar & vocabulary consolidation'],
          speakingFocus: ['Full Mock Speaking Exam (RP + RA + PC)'],
          phonics: ['ll', 'ñ', 'j', 'c-z', 'h', 'rr', 'accents']
        },
        {
          ht: 5, title: 'Intensive Revision — Writing Exam',
          topicIds: ['identity', 'health', 'education', 'freetime', 'festivals', 'celebrity', 'travel', 'media', 'environment'],
          tenses: ['present', 'preterite', 'imperfect', 'perfect', 'near_future', 'future', 'conditional', 'subjunctive'],
          grammar: ['90-word & 150-word mastery', 'En→Es Translation accuracy', 'Grade 9 complex idioms'],
          speakingFocus: ['Writing & Translation Intensive'],
          phonics: ['accents', 'c-z', 'qu', 'g']
        },
        {
          ht: 6, title: 'Creative Storytelling Project',
          topicIds: ['freetime', 'festivals'],
          tenses: ['preterite', 'imperfect'],
          grammar: ['Preterite vs Imperfect narrative contrast', 'Creative writing (fairy tales in Spanish)'],
          speakingFocus: ['Storytelling & Listening'],
          phonics: ['rr', 'll', 'ñ', 'accents']
        }
      ]
    },
    {
      id: 'y11_higher',
      label: 'Year 11 (Higher GCSE)',
      badge: 'GCSE Exam',
      defaultTier: 'Higher',
      summary: 'Final GCSE Higher preparation across all 9 AQA 8692 topics, 7+ tenses, Speaking & Writing exams.',
      halfTerms: [
        {
          ht: 1, title: 'Media, Health, Environment & Celebrity',
          topicIds: ['media', 'health', 'environment', 'celebrity'],
          tenses: ['present', 'imperfect', 'preterite', 'perfect'],
          grammar: ['Present, imperfect & preterite fundamentals', 'Perfect tense & nuanced uses (acabar de / ya he...)'],
          speakingFocus: ['Role Play', 'Read Aloud', 'Photo Card'],
          phonics: ['j', 'g', 'h', 'accents']
        },
        {
          ht: 2, title: 'Festivals, Travel & Education/Work',
          topicIds: ['festivals', 'travel', 'education'],
          tenses: ['present', 'preterite', 'imperfect', 'future', 'conditional'],
          grammar: ['Key tenses for 90w/150w writing', 'Translation into Spanish precision'],
          speakingFocus: ['Writing & Translation', 'General conversation'],
          phonics: ['ñ', 'c-z', 'qu', 'accents']
        },
        {
          ht: 3, title: 'Travel & Free Time — All-Tense Mastery',
          topicIds: ['travel', 'freetime'],
          tenses: ['present', 'preterite', 'imperfect', 'near_future', 'future', 'conditional', 'subjunctive'],
          grammar: ['Immediate future, simple future, conditional, present, preterite, imperfect', 'High-level Grade 9 clauses'],
          speakingFocus: ['Role Play', 'Read Aloud', 'Photo Card'],
          phonics: ['ll', 'rr', 'v-b', 'accents']
        },
        {
          ht: 4, title: 'Intensive Revision — Speaking Exam',
          topicIds: ['identity', 'health', 'education', 'freetime', 'festivals', 'celebrity', 'travel', 'media', 'environment'],
          tenses: ['present', 'preterite', 'imperfect', 'perfect', 'near_future', 'future', 'conditional', 'subjunctive'],
          grammar: ['Full AQA 8692 Higher grammar consolidation', 'Spontaneous conversation & follow-up'],
          speakingFocus: ['Full Speaking Exam Prep (RP + RA + PC)'],
          phonics: ['ll', 'ñ', 'j', 'c-z', 'h', 'rr', 'accents']
        },
        {
          ht: 5, title: 'Intensive Revision — Writing Exam',
          topicIds: ['identity', 'health', 'education', 'freetime', 'festivals', 'celebrity', 'travel', 'media', 'environment'],
          tenses: ['present', 'preterite', 'imperfect', 'perfect', 'near_future', 'future', 'conditional', 'subjunctive'],
          grammar: ['90-word & 150-word exam fluency', 'Higher Translation (50+ words)', 'Error-proofing'],
          speakingFocus: ['Writing & Receptive Exam Prep'],
          phonics: ['accents', 'c-z', 'j', 'qu']
        }
      ]
    }
  ];

  const PHONICS_GUIDE = {
    ll: { label: 'll', sound: 'Like English "y" in "yes"', example: 'llamar, llevarse, calle', trap: 'Never pronounce as English "l"!' },
    'ñ': { label: 'ñ', sound: 'Like "ny" in "canyon"', example: 'español, año, pequeño', trap: 'Watch the tilde in dictation — año ≠ ano.' },
    h: { label: 'silent h', sound: 'Completely silent', example: 'hablar, hacer, hotel, ahora', trap: 'Never aspirate "h", and remember to write it in dictation!' },
    j: { label: 'j / ge / gi', sound: 'Strong throat "kh" (like Scottish "loch")', example: 'jugar, gente, gimnasio, joven', trap: 'Never soft English "j" as in "jam".' },
    g: { label: 'ga / go / gu vs gue / gui', sound: 'Hard "g" in gato, guerra (u silent in gue/gui)', example: 'guitarra, seguir, pagar', trap: 'In "gue/gui", the "u" is silent unless written "güe/güi".' },
    'c-z': { label: 'z / ce / ci', sound: 'Peninsular Spanish "th" (as in "think")', example: 'hacer, ciudad, empezar, cine', trap: 'AQA uses European Spanish — soft c/z sounds like "th".' },
    qu: { label: 'que / qui', sound: 'Hard "k" (the "u" is always silent)', example: 'que, quiero, parque, pequeño', trap: 'Never say "kw" for "que/qui".' },
    rr: { label: 'rr / initial r', sound: 'Rolled/trilled "r"', example: 'perro, barrio, reciclaje, rápido', trap: 'Distinguish "pero" (but) from "perro" (dog).' },
    'v-b': { label: 'b / v', sound: 'Identical soft "b" sound', example: 'vivir, viaje, bien, beber', trap: 'In dictation, memorise b vs v spellings (ir → iba, vivir → vivo).' },
    accents: { label: 'á é í ó ú (stress)', sound: 'Marks stressed syllable & changes tense/meaning', example: 'hablo (I speak) vs habló (he/she spoke)', trap: 'Missing an accent can change present tense into preterite!' }
  };

  function getTrack(trackId) {
    return YEAR_TRACKS.find(t => t.id === trackId) || YEAR_TRACKS[3];
  }

  function getHalfTerm(trackId, htNum) {
    const track = getTrack(trackId);
    return track.halfTerms.find(h => h.ht === Number(htNum)) || track.halfTerms[0];
  }

  function getPreviousHalfTerm(trackId, htNum) {
    const track = getTrack(trackId);
    const idx = track.halfTerms.findIndex(h => h.ht === Number(htNum));
    if (idx > 0) return track.halfTerms[idx - 1];
    const tIdx = YEAR_TRACKS.findIndex(t => t.id === trackId);
    if (tIdx > 0) {
      const prevTrack = YEAR_TRACKS[tIdx - 1];
      return prevTrack.halfTerms[prevTrack.halfTerms.length - 1];
    }
    return track.halfTerms[0];
  }

  function getTopic(topicId) {
    return ALL_TOPICS.find(t => t.id === topicId) || ALL_TOPICS[0];
  }

  function getThemeForTopic(topicId) {
    const topic = getTopic(topicId);
    return AQA_THEMES.find(th => th.id === topic.theme) || AQA_THEMES[0];
  }

  return Object.freeze({
    AQA_THEMES,
    ALL_TOPICS,
    YEAR_TRACKS,
    PHONICS_GUIDE,
    getTrack,
    getHalfTerm,
    getPreviousHalfTerm,
    getTopic,
    getThemeForTopic
  });
})();
