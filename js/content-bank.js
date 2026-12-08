/* Wembley High Spanish — AQA GCSE Spanish (8692) Worksheet, Vocab, Exam Traps & Starter Content Bank
 * Every topic includes multi-skill AQA tasks with matched Shadow Paper B variants, mark schemes & model answers. */
'use strict';

window.SPANISH_BANK = (() => {
  // Multi-skill worksheet items (Reading, Es->En Translation, En->Es Translation, Grammar Gap-Fill, Writing)
  // Each item has a matched shadowB variant for instant Paper A + Shadow Paper B generation.
  const WORKSHEET_QUESTIONS = [
    // === 1. IDENTITY & RELATIONSHIPS ===
    {
      id: 'SP-ID-RD1', topicId: 'identity', tier: 'Foundation', skill: 'Reading', marks: 4,
      title: 'Reading Comprehension — Family & Relationships',
      prompt: 'Read Lucía’s message about her family and answer the questions in English.',
      stimulus: '«Me llamo Lucía y tengo catorce años. Vivo con mis padres y mi hermano menor, Mateo. Aunque a veces me peleo con Mateo porque es muy ruidoso, normalmente nos llevamos bastante bien. En cambio, me llevo fenomenal con mi abuela porque siempre me escucha y me da buenos consejos. En el futuro, me gustaría casarme, pero no quiero tener hijos todavía.»',
      subQuestions: [
        'Who does Lucía sometimes argue with, and why? (2 marks)',
        'Why does she get on brilliantly with her grandmother? Give one detail. (1 mark)',
        'What is her plan about children in the future? (1 mark)'
      ],
      markScheme: [
        'Her younger brother (Mateo) [1] because he is very noisy [1]. (Trap: "nos llevamos bastante bien" is a contrast after "aunque".)',
        'She always listens to her / gives her good advice [1].',
        'She does not want to have children yet [1]. (Trap: she DOES want to get married, NOT have children yet.)'
      ],
      modelAnswer: '1. Her younger brother Mateo, because he is very noisy.\n2. She always listens to her (or: she gives her good advice).\n3. She does not want to have children yet.',
      shadowB: {
        stimulus: '«Me llamo Diego y tengo quince años. Vivo con mi madre y mi hermana mayor, Sofía. Aunque a veces discuto con Sofía porque es bastante mandona, en general nos llevamos bien. Sin embargo, me llevo de maravilla con mi abuelo porque tiene mucho sentido del humor y me apoya siempre. En el futuro, quiero vivir con amigos, pero no pienso casarme joven.»',
        subQuestions: [
          'Who does Diego sometimes argue with, and why? (2 marks)',
          'Why does he get on wonderfully with his grandad? Give one detail. (1 mark)',
          'What is his plan about marriage in the future? (1 mark)'
        ],
        markScheme: [
          'His older sister (Sofía) [1] because she is quite bossy [1].',
          'He has a great sense of humour / he always supports him [1].',
          'He does not plan to get married young [1].'
        ],
        modelAnswer: '1. His older sister Sofía, because she is quite bossy.\n2. He has a great sense of humour (or: he always supports him).\n3. He does not plan to get married young.'
      }
    },
    {
      id: 'SP-ID-TR1', topicId: 'identity', tier: 'Higher', skill: 'Translation (En→Es)', marks: 6,
      title: 'Translation into Spanish — Reflexives & Future Plans',
      prompt: 'Translate the following sentences into accurate Spanish. Pay close attention to reflexive pronouns and tenses.',
      stimulus: '1. I get on really well with my older sister because she is kind and patient.\n2. Yesterday we argued about chores, but we made up quickly.\n3. In the future, I am going to share a flat with my best friend.',
      subQuestions: [],
      markScheme: [
        'Me llevo muy bien con mi hermana mayor [1] porque es amable y paciente [1].',
        'Ayer nos peleamos / discutimos por las tareas domésticas [1], pero hicimos las paces rápidamente [1].',
        'En el futuro, voy a compartir un piso [1] con mi mejor amigo / amiga [1].'
      ],
      modelAnswer: '1. Me llevo muy bien con mi hermana mayor porque es amable y paciente.\n2. Ayer nos peleamos por las tareas domésticas, pero hicimos las paces rápidamente.\n3. En el futuro, voy a compartir un piso con mi mejor amigo.',
      shadowB: {
        stimulus: '1. I get on badly with my cousin because he is selfish and lazy.\n2. Last weekend we spent time together and we had a lot of fun.\n3. In the future, I would like to get married and have two children.',
        subQuestions: [],
        markScheme: [
          'Me llevo mal con mi primo [1] porque es egoísta y perezoso / vago [1].',
          'El fin de semana pasado pasamos tiempo juntos [1] y nos divertimos mucho [1].',
          'En el futuro, me gustaría casarme [1] y tener dos hijos [1].'
        ],
        modelAnswer: '1. Me llevo mal con mi primo porque es egoísta y perezoso.\n2. El fin de semana pasado pasamos tiempo juntos y nos divertimos mucho.\n3. En el futuro, me gustaría casarme y tener dos hijos.'
      }
    },
    {
      id: 'SP-ID-GR1', topicId: 'identity', tier: 'Foundation', skill: 'Grammar', marks: 5,
      title: 'AQA Grammar Focus — Reflexive Verbs & Adjectives',
      prompt: 'Complete each sentence with the correct Spanish form of the word in brackets.',
      stimulus: '1. Yo __________ (llevarse) muy bien con mis abuelos.\n2. Mi mejor amiga es muy __________ (trabajador) y simpática.\n3. Mis padres y yo __________ (pelearse) casi nunca.\n4. El año que viene, mi hermano __________ (ir) a estudiar en Madrid.\n5. Un buen amigo siempre te __________ (escuchar) cuando tienes un problema.',
      subQuestions: [],
      markScheme: ['1. me llevo [1]', '2. trabajadora [1] (feminine agreement)', '3. nos peleamos [1]', '4. va [1]', '5. escucha [1]'],
      modelAnswer: '1. me llevo · 2. trabajadora · 3. nos peleamos · 4. va · 5. escucha',
      shadowB: {
        stimulus: '1. Mi hermana __________ (llamarse) Clara y tiene dieciséis años.\n2. Mis primos son muy __________ (divertido) y generosos.\n3. Tú y tu hermano __________ (llevarse) genial.\n4. El próximo mes, nosotros __________ (ir) a visitar a mi tía.\n5. Una buena amiga nunca te __________ (criticar) sin razón.',
        subQuestions: [],
        markScheme: ['1. se llama [1]', '2. divertidos [1] (masculine plural)', '3. os lleváis [1]', '4. vamos [1]', '5. critica [1]'],
        modelAnswer: '1. se llama · 2. divertidos · 3. os lleváis · 4. vamos · 5. critica'
      }
    },

    // === 2. HEALTHY LIVING & LIFESTYLE ===
    {
      id: 'SP-HE-RD1', topicId: 'health', tier: 'Higher', skill: 'Reading', marks: 4,
      title: 'Reading Comprehension — Healthy Lifestyle & Habits',
      prompt: 'Read Javier’s blog post about changing his habits and answer in English.',
      stimulus: '«Cuando era más joven, comía demasiada comida rápida y apenas hacía ejercicio porque prefería jugar a la consola. Sin embargo, el mes pasado me dolía la espalda todos los días y decidí cambiar mi rutina. Ahora he dejado de beber refrescos azucarados y voy a nadar tres veces por semana. Es fundamental que los jóvenes duerman al menos ocho horas cada noche.»',
      subQuestions: [
        'What were two unhealthy habits Javier had when he was younger? (2 marks)',
        'What health problem convinced him to change last month? (1 mark)',
        'What advice does he give to young people about sleep? (1 mark)'
      ],
      markScheme: [
        'He ate too much fast food [1] and hardly did any exercise [1]. (Trap: "apenas" = hardly, NOT "often".)',
        'His back hurt every day / he had backache [1].',
        'It is essential that young people sleep at least eight hours every night [1].'
      ],
      modelAnswer: '1. He ate too much fast food and hardly did any exercise.\n2. His back hurt every day.\n3. They should sleep at least eight hours every night.',
      shadowB: {
        stimulus: '«Antes, me acostaba muy tarde y casi nunca desayunaba antes de ir al instituto. No obstante, el trimestre pasado empecé a sentir mucho estrés y me dolía la cabeza a menudo. Desde entonces, he empezado a correr por el parque y como más fruta y verdura. Es imprescindible que evitemos el tabaco y bebamos mucha agua.»',
        subQuestions: [
          'Give two unhealthy habits the writer used to have. (2 marks)',
          'What physical symptom did the writer have last term? (1 mark)',
          'Give one piece of advice from the final sentence. (1 mark)'
        ],
        markScheme: [
          'Went to bed very late [1] and almost never ate breakfast [1].',
          'Often had a headache [1].',
          'Avoid tobacco / drink lots of water [1].'
        ],
        modelAnswer: '1. Went to bed very late and almost never ate breakfast.\n2. Often had a headache.\n3. Avoid tobacco (or: drink lots of water).'
      }
    },
    {
      id: 'SP-HE-TR1', topicId: 'health', tier: 'Higher', skill: 'Translation (En→Es)', marks: 6,
      title: 'Translation into Spanish — Imperfect, Perfect & Subjunctive',
      prompt: 'Translate into Spanish using the imperfect, perfect tense and present subjunctive.',
      stimulus: '1. When I was younger, I used to eat too many sweets.\n2. This week I have done exercise every day and I feel better.\n3. It is important that we eat a balanced diet.',
      subQuestions: [],
      markScheme: [
        'Cuando era más joven, comía demasiados caramelos / dulces [2].',
        'Esta semana he hecho ejercicio todos los días y me siento mejor [2].',
        'Es importante que comamos una dieta equilibrada [2] (subjunctive "comamos" required for full marks).'
      ],
      modelAnswer: '1. Cuando era más joven, comía demasiados caramelos.\n2. Esta semana he hecho ejercicio todos los días y me siento mejor.\n3. Es importante que comamos una dieta equilibrada.',
      shadowB: {
        stimulus: '1. Before, I never used to drink enough water.\n2. Today I have walked to school and I have eaten fruit.\n3. It is essential that young people sleep well.',
        subQuestions: [],
        markScheme: [
          'Antes, nunca bebía bastante / suficiente agua [2].',
          'Hoy he ido andando / he caminado al instituto y he comido fruta [2].',
          'Es imprescindible / esencial que los jóvenes duerman bien [2].'
        ],
        modelAnswer: '1. Antes, nunca bebía suficiente agua.\n2. Hoy he ido andando al instituto y he comido fruta.\n3. Es imprescindible que los jóvenes duerman bien.'
      }
    },

    // === 3. EDUCATION & WORK ===
    {
      id: 'SP-ED-RD1', topicId: 'education', tier: 'Foundation', skill: 'Reading', marks: 4,
      title: 'Reading Comprehension — School Day & Post-16 Plans',
      prompt: 'Read Paula’s description of her school and future plans. Answer in English.',
      stimulus: '«Mi instituto es moderno pero bastante estricto porque tenemos que llevar uniforme todos los días. Mi asignatura preferida es el español ya que la profesora explica muy bien, aunque las matemáticas me resultan aburridas. Si saco buenas notas este verano, estudiaré el bachillerato y luego iré a la universidad para ser médica.»',
      subQuestions: [
        'Why does Paula say her school is quite strict? (1 mark)',
        'Why is Spanish her favourite subject? (1 mark)',
        'What does she think of maths? (1 mark)',
        'What career does she want in the future? (1 mark)'
      ],
      markScheme: [
        'They have to wear a uniform every day [1].',
        'The teacher explains very well [1].',
        'She finds it boring [1].',
        'She wants to be a doctor [1].'
      ],
      modelAnswer: '1. They have to wear a uniform every day.\n2. The teacher explains very well.\n3. Boring.\n4. A doctor.',
      shadowB: {
        stimulus: '«Mi colegio es antiguo pero acogedor, aunque no se permite usar el móvil en clase. Me encanta la informática porque es muy práctica, mientras que la historia me parece difícil. Si apruebo todos mis exámenes, haré un aprendizaje de ingeniería porque quiero ganar experiencia laboral.»',
        subQuestions: [
          'What school rule does the writer mention? (1 mark)',
          'Why does the writer love IT / Computing? (1 mark)',
          'What does the writer think of history? (1 mark)',
          'What does the writer plan to do if they pass their exams? (1 mark)'
        ],
        markScheme: [
          'You are not allowed to use mobile phones in class [1].',
          'It is very practical [1].',
          'It seems difficult [1].',
          'Do an engineering apprenticeship [1].'
        ],
        modelAnswer: '1. Mobile phones are not allowed in class.\n2. It is very practical.\n3. Difficult.\n4. Do an engineering apprenticeship.'
      }
    },
    {
      id: 'SP-ED-TR1', topicId: 'education', tier: 'Higher', skill: 'Translation (Es→En)', marks: 5,
      title: 'Translation into English — Post-16 & Si Clauses (AQA Paper 3B)',
      prompt: 'Translate the following Spanish passage accurately into English.',
      stimulus: 'El año que viene terminaré mis exámenes GCSE. Si obtengo buenas notas, me gustaría hacer prácticas laborales en una empresa internacional. Aunque el trabajo será exigente, creo que hablar idiomas extranjeros abrirá muchas puertas.',
      subQuestions: [],
      markScheme: [
        'Next year I will finish my GCSE exams [1].',
        'If I get good grades [1], I would like to do work experience in an international company [1].',
        'Although the job/work will be demanding [1], I think that speaking foreign languages will open many doors [1].'
      ],
      modelAnswer: 'Next year I will finish my GCSE exams. If I get good grades, I would like to do work experience in an international company. Although the work will be demanding, I think that speaking foreign languages will open many doors.',
      shadowB: {
        stimulus: 'El próximo septiembre empezaré un curso de formación profesional. Si trabajo duro, podré conseguir un empleo bien pagado. A pesar de que las jornadas son largas, prefiero aprender habilidades prácticas en vez de ir a la universidad.',
        subQuestions: [],
        markScheme: [
          'Next September I will start a vocational training course [1].',
          'If I work hard [1], I will be able to get a well-paid job [1].',
          'Despite the fact that the working days are long [1], I prefer learning practical skills instead of going to university [1].'
        ],
        modelAnswer: 'Next September I will start a vocational training course. If I work hard, I will be able to get a well-paid job. Despite the fact that the working days are long, I prefer learning practical skills instead of going to university.'
      }
    },

    // === 4. FREE-TIME ACTIVITIES ===
    {
      id: 'SP-FT-RD1', topicId: 'freetime', tier: 'Foundation', skill: 'Reading', marks: 4,
      title: 'Reading Comprehension — Free Time Across 3 Tenses',
      prompt: 'Read Tomás’s weekend update and answer the questions in English.',
      stimulus: '«En mi tiempo libre suelo jugar al baloncesto con mis amigos en el polideportivo. Sin embargo, el sábado pasado llovió muchísimo, así que nos quedamos en casa y vimos una película de ciencia ficción. El fin de semana que viene voy a ir a un concierto de música pop en el centro.»',
      subQuestions: [
        'What does Tomás usually do in his free time? (1 mark)',
        'Why did they stay at home last Saturday? (1 mark)',
        'What kind of film did they watch? (1 mark)',
        'What is he going to do next weekend? (1 mark)'
      ],
      markScheme: [
        'He usually plays basketball (with friends at the sports centre) [1].',
        'It rained a lot / heavily [1].',
        'A science-fiction film [1].',
        'He is going to go to a pop music concert (in the centre) [1].'
      ],
      modelAnswer: '1. Plays basketball with friends.\n2. It rained a lot.\n3. A science-fiction film.\n4. Go to a pop concert in the centre.',
      shadowB: {
        stimulus: '«Normalmente paso los domingos montando en bici por el campo porque me relaja. No obstante, ayer hizo demasiado viento, por lo tanto fui al cine con mi prima y comimos palomitas. El domingo próximo voy a probar el patinaje sobre hielo por primera vez.»',
        subQuestions: [
          'What does the writer normally do on Sundays? (1 mark)',
          'Why did plans change yesterday? (1 mark)',
          'Where did the writer go instead? (1 mark)',
          'What is the writer going to try next Sunday? (1 mark)'
        ],
        markScheme: [
          'Goes cycling in the countryside [1].',
          'It was too windy [1].',
          'To the cinema (with their cousin) [1].',
          'Ice skating (for the first time) [1].'
        ],
        modelAnswer: '1. Goes cycling in the countryside.\n2. It was too windy.\n3. To the cinema with their cousin.\n4. Ice skating for the first time.'
      }
    },
    {
      id: 'SP-FT-GR1', topicId: 'freetime', tier: 'Higher', skill: 'Grammar', marks: 5,
      title: 'Grammar — Combining Present, Preterite & Near Future',
      prompt: 'Choose or write the correct verb form to match the time phrase in each sentence.',
      stimulus: '1. Normalmente yo __________ (soler) escuchar música rock.\n2. Ayer mis amigos y yo __________ (jugar) un partido emocionante.\n3. El verano pasado mi hermana __________ (ver) una obra de teatro.\n4. Mañana por la tarde __________ (ir, nosotros) a entrenar en el gimnasio.\n5. Cuando tenía diez años, siempre __________ (leer, yo) cómics.',
      subQuestions: [],
      markScheme: ['1. suelo [1]', '2. jugamos [1]', '3. vio [1]', '4. vamos [1]', '5. leía [1]'],
      modelAnswer: '1. suelo · 2. jugamos · 3. vio · 4. vamos · 5. leía',
      shadowB: {
        stimulus: '1. Por lo general, mi padre __________ (preferir) ver documentales.\n2. El sábado pasado yo __________ (hacer) senderismo en la montaña.\n3. Anteayer mis primos __________ (ir) a un festival de música.\n4. El lunes que viene tú __________ (ir) a apuntarte al club de ajedrez.\n5. De pequeño, mi hermano __________ (jugar) al fútbol cada tarde.',
        subQuestions: [],
        markScheme: ['1. prefiere [1]', '2. hice [1]', '3. fueron [1]', '4. vas [1]', '5. jugaba [1]'],
        modelAnswer: '1. prefiere · 2. hice · 3. fueron · 4. vas · 5. jugaba'
      }
    },

    // === 5. CUSTOMS, FESTIVALS & CELEBRATIONS ===
    {
      id: 'SP-FE-RD1', topicId: 'festivals', tier: 'Higher', skill: 'Reading', marks: 4,
      title: 'Reading Comprehension — Las Fallas & Día de los Muertos',
      prompt: 'Read Ana’s account of Spanish festivals and answer in English.',
      stimulus: '«El año pasado asistí a Las Fallas en Valencia con mi familia. Me impresionaron los desfiles coloridos y los fuegos artificiales, aunque había muchísimo ruido por la noche y apenas pude dormir. El año que viene me encantaría visitar México para celebrar el Día de los Muertos porque me fascina cómo recuerdan a sus antepasados con flores y música.»',
      subQuestions: [
        'Give two things that impressed Ana at Las Fallas. (2 marks)',
        'What was the negative aspect of the festival? (1 mark)',
        'Why would she love to visit Mexico next year? (1 mark)'
      ],
      markScheme: [
        'Colourful parades [1] and fireworks [1]. (Watch false friend: "asistí" = I attended, NOT assisted!)',
        'There was too much noise at night / she could hardly sleep [1].',
        'To celebrate Day of the Dead / she is fascinated by how they remember ancestors with flowers and music [1].'
      ],
      modelAnswer: '1. Colourful parades and fireworks.\n2. There was lots of noise at night so she could hardly sleep.\n3. To celebrate Day of the Dead and see how they remember their ancestors.',
      shadowB: {
        stimulus: '«En agosto fui a La Tomatina en Buñol con unos amigos. Fue una experiencia inolvidable y nos reímos muchísimo tirando tomates, pero al final mi ropa quedó completamente sucia. En el futuro me gustaría conocer la Feria de Abril en Sevilla para ver los trajes tradicionales y escuchar flamenco en directo.»',
        subQuestions: [
          'What did the writer enjoy about La Tomatina? (1 mark)',
          'What was the drawback at the end? (1 mark)',
          'Give two things the writer would like to experience at the Feria de Abril. (2 marks)'
        ],
        markScheme: [
          'Unforgettable experience / laughed a lot throwing tomatoes [1].',
          'Their clothes ended up completely dirty [1].',
          'See traditional outfits/costumes [1] and listen to live flamenco [1].'
        ],
        modelAnswer: '1. It was unforgettable and they laughed a lot throwing tomatoes.\n2. Their clothes ended up completely dirty.\n3. See traditional costumes and hear live flamenco.'
      }
    },
    {
      id: 'SP-FE-TR1', topicId: 'festivals', tier: 'Foundation', skill: 'Translation (En→Es)', marks: 6,
      title: 'Translation into Spanish — Festivals (Preterite & Conditional)',
      prompt: 'Translate the sentences into Spanish.',
      stimulus: '1. Last year I attended a traditional festival in Spain.\n2. We ate special food and watched the fireworks.\n3. In the future, I would like to celebrate Christmas in Madrid.',
      subQuestions: [],
      markScheme: [
        'El año pasado asistí / fui a una fiesta tradicional en España [2].',
        'Comimos comida especial y vimos los fuegos artificiales [2].',
        'En el futuro, me gustaría celebrar la Navidad en Madrid [2].'
      ],
      modelAnswer: '1. El año pasado asistí a una fiesta tradicional en España.\n2. Comimos comida especial y vimos los fuegos artificiales.\n3. En el futuro, me gustaría celebrar la Navidad en Madrid.',
      shadowB: {
        stimulus: '1. Last summer my family celebrated my grandmother’s birthday.\n2. We danced to Spanish music and received presents.\n3. Next year I would like to visit Valencia during Las Fallas.',
        subQuestions: [],
        markScheme: [
          'El verano pasado mi familia celebró el cumpleaños de mi abuela [2].',
          'Bailamos música española y recibimos regalos [2].',
          'El año que viene me gustaría visitar Valencia durante Las Fallas [2].'
        ],
        modelAnswer: '1. El verano pasado mi familia celebró el cumpleaños de mi abuela.\n2. Bailamos música española y recibimos regalos.\n3. El año que viene me gustaría visitar Valencia durante Las Fallas.'
      }
    },

    // === 6. CELEBRITY CULTURE ===
    {
      id: 'SP-CE-RD1', topicId: 'celebrity', tier: 'Higher', skill: 'Reading', marks: 4,
      title: 'Reading Comprehension — Celebrity Culture & Lo + Adjective',
      prompt: 'Read this opinion article about famous influencers and answer in English.',
      stimulus: '«Lo bueno de los famosos es que pueden usar su influencia para recaudar fondos y apoyar causas benéficas. Por ejemplo, muchos futbolistas españoles ayudan a hospitales infantiles. Sin embargo, lo peor de la fama es la falta de privacidad. Personalmente, nunca me gustaría ser famoso porque la prensa critica cada pequeño error.»',
      subQuestions: [
        'What is the positive side of celebrities mentioned in the text? (1 mark)',
        'What example is given of Spanish footballers helping others? (1 mark)',
        'What does the writer say is the worst thing about fame? (1 mark)',
        'Why would the writer never want to be famous? (1 mark)'
      ],
      markScheme: [
        'They can use their influence to raise money / support charity causes [1].',
        'They help children’s hospitals [1].',
        'The lack of privacy [1].',
        'The press criticises every little mistake [1].'
      ],
      modelAnswer: '1. They can use their influence to raise funds for charities.\n2. They help children’s hospitals.\n3. The lack of privacy.\n4. The press criticises every small mistake.',
      shadowB: {
        stimulus: '«Lo positivo de los cantantes famosos es que inspiran a los jóvenes a aprender música y a trabajar duro. Por otro lado, lo malo es que algunos influencers muestran una vida falsa en internet. A mí no me gustaría ser famosa porque no podría pasear tranquila por la calle con mi familia.»',
        subQuestions: [
          'How do famous singers inspire young people? (1 mark)',
          'What is the negative point made about some influencers? (1 mark)',
          'Why would the writer not want to be famous? Give two details. (2 marks)'
        ],
        markScheme: [
          'To learn music / to work hard [1].',
          'They show a fake life online [1].',
          'Could not walk peacefully down the street [1] with her family [1].'
        ],
        modelAnswer: '1. They inspire young people to learn music and work hard.\n2. They show a fake life online.\n3. She could not walk peacefully in the street with her family.'
      }
    },

    // === 7. TRAVEL & TOURISM ===
    {
      id: 'SP-TR-RD1', topicId: 'travel', tier: 'Higher', skill: 'Reading', marks: 4,
      title: 'Reading Comprehension — Holidays & Disasters',
      prompt: 'Read Carlos’s holiday review and answer in English.',
      stimulus: '«En julio fuimos a Málaga en avión y nos alojamos en un hotel cerca de la playa. Aunque el tiempo era fantástico y el personal era muy amable, el primer día perdí mi maleta en el aeropuerto. Si tuviera más dinero el año que viene, viajaría a Perú para visitar Machu Picchu.»',
      subQuestions: [
        'Give two positive details about the holiday in Málaga. (2 marks)',
        'What went wrong on the first day? (1 mark)',
        'Where would Carlos travel if he had more money? (1 mark)'
      ],
      markScheme: [
        'Fantastic weather [1] and very friendly staff [1] (also accept: hotel near the beach).',
        'He lost his suitcase at the airport [1].',
        'Peru (to visit Machu Picchu) [1].'
      ],
      modelAnswer: '1. The weather was fantastic and the staff were very friendly.\n2. He lost his suitcase at the airport.\n3. Peru, to visit Machu Picchu.',
      shadowB: {
        stimulus: '«El verano pasado viajé a Barcelona en tren con mis padres. La arquitectura era impresionante y probamos tapas deliciosas, pero el hotel estaba demasiado lejos del centro y el aire acondicionado no funcionaba. Si pudiera elegir cualquier destino, iría a Costa Rica para ver la selva.»',
        subQuestions: [
          'Give two things the writer enjoyed in Barcelona. (2 marks)',
          'Give one complaint about the hotel. (1 mark)',
          'Where would the writer go if they could choose any destination? (1 mark)'
        ],
        markScheme: [
          'Impressive architecture [1] and delicious tapas [1].',
          'Too far from the centre / air conditioning did not work [1].',
          'Costa Rica (to see the rainforest) [1].'
        ],
        modelAnswer: '1. Impressive architecture and delicious tapas.\n2. Too far from the centre (or: air conditioning did not work).\n3. Costa Rica to see the rainforest.'
      }
    },
    {
      id: 'SP-TR-TR1', topicId: 'travel', tier: 'Higher', skill: 'Translation (En→Es)', marks: 6,
      title: 'Translation into Spanish — Holidays & Si Clauses',
      prompt: 'Translate into accurate Spanish using present, preterite and conditional/si clauses.',
      stimulus: '1. Normally I go on holiday to the coast with my family.\n2. Last summer we stayed in a campsite, but it rained every day.\n3. If I had the chance, I would travel to South America.',
      subQuestions: [],
      markScheme: [
        'Normalmente voy de vacaciones a la costa con mi familia [2].',
        'El verano pasado nos alojamos en un camping, pero llovió todos los días [2].',
        'Si tuviera la oportunidad, viajaría a Sudamérica [2].'
      ],
      modelAnswer: '1. Normalmente voy de vacaciones a la costa con mi familia.\n2. El verano pasado nos alojamos en un camping, pero llovió todos los días.\n3. Si tuviera la oportunidad, viajaría a Sudamérica.',
      shadowB: {
        stimulus: '1. Usually we travel by plane because it is faster.\n2. Two years ago I visited Madrid and I saw a famous museum.\n3. If it is sunny tomorrow, we will spend the afternoon on the beach.',
        subQuestions: [],
        markScheme: [
          'Por lo general / normalmente viajamos en avión porque es más rápido [2].',
          'Hace dos años visité Madrid y vi un museo famoso [2].',
          'Si hace sol mañana, pasaremos la tarde en la playa [2].'
        ],
        modelAnswer: '1. Normalmente viajamos en avión porque es más rápido.\n2. Hace dos años visité Madrid y vi un museo famoso.\n3. Si hace sol mañana, pasaremos la tarde en la playa.'
      }
    },

    // === 8. MEDIA & TECHNOLOGY ===
    {
      id: 'SP-ME-RD1', topicId: 'media', tier: 'Foundation', skill: 'Reading', marks: 4,
      title: 'Reading Comprehension — Pros & Cons of Social Media',
      prompt: 'Read Elena’s view on mobile phones and answer in English.',
      stimulus: '«Uso mi móvil todos los días para hablar con mis amigos y escuchar pódcasts en español. Por un lado, internet es muy útil para hacer los deberes rápidamente. Por otro lado, es peligroso compartir datos personales en las redes sociales y muchos jóvenes pasan demasiado tiempo mirando la pantalla antes de dormir.»',
      subQuestions: [
        'Give one way Elena uses her phone every day. (1 mark)',
        'What advantage of the internet does she mention? (1 mark)',
        'Give two dangers or disadvantages she mentions. (2 marks)'
      ],
      markScheme: [
        'Talk to friends / listen to Spanish podcasts [1].',
        'Very useful for doing homework quickly [1].',
        'Dangerous to share personal data on social media [1]; young people spend too much time looking at screens before sleeping [1].'
      ],
      modelAnswer: '1. Talking to friends (or: listening to Spanish podcasts).\n2. Useful for doing homework quickly.\n3. Sharing personal data is dangerous; spending too much time on screens before bed.',
      shadowB: {
        stimulus: '«Me encanta mi tableta porque descargo libros digitales y veo series en versión original. Sin embargo, el mes pasado dejé de usar las redes sociales durante una semana porque me distraían mucho al estudiar. Ahora duermo mejor y paso más tiempo hablando cara a cara con mi familia.»',
        subQuestions: [
          'Give two things the writer does on their tablet. (2 marks)',
          'Why did the writer stop using social media for a week? (1 mark)',
          'Give one positive result since then. (1 mark)'
        ],
        markScheme: [
          'Downloads e-books [1] and watches series in the original language [1].',
          'It distracted them a lot while studying [1].',
          'Sleeps better / spends more time talking face-to-face with family [1].'
        ],
        modelAnswer: '1. Downloads digital books and watches series in the original version.\n2. It distracted them while studying.\n3. Sleeps better (or: more face-to-face family time).'
      }
    },

    // === 9. ENVIRONMENT & WHERE PEOPLE LIVE ===
    {
      id: 'SP-EN-RD1', topicId: 'environment', tier: 'Higher', skill: 'Reading', marks: 4,
      title: 'Reading Comprehension — Environment & Local Area',
      prompt: 'Read Marcos’s report about his town and environmental action. Answer in English.',
      stimulus: '«Vivo en un barrio bastante tranquilo, pero el mayor problema es la contaminación causada por el tráfico. En casa ya reciclamos el vidrio y el plástico, y voy al instituto en autobús. Si todos usáramos el transporte público, habría menos humo en la ciudad. Es imprescindible que el gobierno invierta más en energías renovables.»',
      subQuestions: [
        'What is the biggest problem in Marcos’s neighbourhood? (1 mark)',
        'Give two eco-friendly actions Marcos already does. (2 marks)',
        'What does he say the government must do? (1 mark)'
      ],
      markScheme: [
        'Pollution caused by traffic [1].',
        'Recycles glass and plastic at home [1]; goes to school by bus [1].',
        'Invest more in renewable energy [1].'
      ],
      modelAnswer: '1. Pollution caused by traffic.\n2. Recycles glass/plastic at home and takes the bus to school.\n3. Invest more in renewable energy.',
      shadowB: {
        stimulus: '«Mi pueblo está en el campo y hay muchos espacios verdes, aunque hay demasiada basura en los parques los fines de semana. Para proteger el planeta, apago las luces al salir de la habitación y ducharse en vez de bañarse ahorra agua. Es necesario que reciclemos más y reduzcamos el uso de bolsas de plástico.»',
        subQuestions: [
          'What environmental problem exists in the village at weekends? (1 mark)',
          'Give two ways of protecting the planet mentioned in the text. (2 marks)',
          'What does the writer say we need to reduce? (1 mark)'
        ],
        markScheme: [
          'Too much rubbish/litter in the parks [1].',
          'Turns off lights when leaving a room [1]; showering instead of taking a bath saves water [1].',
          'The use of plastic bags [1].'
        ],
        modelAnswer: '1. Too much litter in the parks.\n2. Switching off lights and taking showers instead of baths.\n3. The use of plastic bags.'
      }
    },
    {
      id: 'SP-EN-WR1', topicId: 'environment', tier: 'Higher', skill: 'Writing (90w)', marks: 15,
      title: 'AQA Paper 4 Structured Writing — Local Area & Environment (90 words)',
      prompt: 'Write approximately 90 words in Spanish. Respond to all three bullet points:\n• Describe tu barrio y lo que hay para los jóvenes.\n• Qué hiciste recientemente para ayudar al medio ambiente.\n• Qué deberíamos hacer en el futuro para proteger el planeta.',
      stimulus: 'Exam tip: Include 3 clear time frames (Present, Past, Future/Conditional), justified opinions, and at least one Grade 7–9 structure (e.g. lo mejor es que, es imprescindible que + subjunctive, si + imperfect subjunctive).',
      subQuestions: [],
      markScheme: [
        'AO2 Communication & Content (10 marks): All 3 bullets covered clearly, justified opinions, developed points across 3 time frames.',
        'AO3 Linguistic Knowledge & Accuracy (5 marks): Accurate present, preterite and conditional/future verbs; complex clauses & varied vocabulary.'
      ],
      modelAnswer: 'Vivo en un barrio bastante animado en las afueras donde hay un parque grande y un polideportivo, aunque lo malo es que hay demasiado tráfico. La semana pasada participé en un proyecto escolar y recogimos basura en el parque; fue agotador pero muy gratificante. En el futuro, deberíamos usar más el transporte público y ahorrar energía en casa. En mi opinión, es imprescindible que protejamos el planeta ahora mismo porque si no actuamos, el cambio climático empeorará gravemente.',
      shadowB: {
        prompt: 'Write approximately 90 words in Spanish. Respond to all three bullet points:\n• Qué problemas medioambientales hay en tu ciudad.\n• Qué haces normalmente en casa para ser ecológico/a.\n• Qué te gustaría cambiar en tu barrio en el futuro.',
        stimulus: 'Exam tip: Include 3 time frames, varied opinions, and impersonal/subjunctive structures.',
        subQuestions: [],
        markScheme: [
          'AO2 Communication & Content (10 marks): All 3 bullets addressed with developed opinions.',
          'AO3 Linguistic Knowledge & Accuracy (5 marks): Accurate tenses, gender/adjective agreement, complex structures.'
        ],
        modelAnswer: 'En mi ciudad el mayor problema es la contaminación del aire porque demasiada gente conduce coches viejos. En casa normalmente separo el papel, el vidrio y el plástico, y ayer fui en bici al instituto en vez de ir en coche. En el futuro, me gustaría que hubiera más carriles bici y espacios verdes para los jóvenes. Creo que es fundamental que todos reciclemos cada día para cuidar el medio ambiente.',
        stimulusNote: 'Shadow Paper B variant'
      }
    }
  ];

  // Prescribed AQA 8692 high-frequency vocabulary & Exam Traps
  const VOCAB_PACKS = {
    identity: [
      { es: 'llevarse bien / mal', en: 'to get on well / badly', tier: 'Foundation', type: 'verb' },
      { es: 'pelearse / discutir', en: 'to argue / fight', tier: 'Foundation', type: 'verb' },
      { es: 'apoyar', en: 'to support', tier: 'Foundation', type: 'verb' },
      { es: 'el consejo', en: 'advice', tier: 'Foundation', type: 'noun' },
      { es: 'la confianza', en: 'trust / confidence', tier: 'Higher', type: 'noun' },
      { es: 'egoísta', en: 'selfish', tier: 'Foundation', type: 'adj' },
      { es: 'comprensivo/a', en: 'understanding', tier: 'Higher', type: 'adj' },
      { es: 'casarse', en: 'to get married', tier: 'Foundation', type: 'verb' }
    ],
    health: [
      { es: 'la dieta equilibrada', en: 'balanced diet', tier: 'Foundation', type: 'noun' },
      { es: 'me duele la cabeza', en: 'my head hurts / headache', tier: 'Foundation', type: 'phrase' },
      { es: 'mantenerse en forma', en: 'to keep fit', tier: 'Foundation', type: 'verb' },
      { es: 'dejar de fumar', en: 'to give up smoking', tier: 'Foundation', type: 'phrase' },
      { es: 'el bienestar', en: 'wellbeing', tier: 'Higher', type: 'noun' },
      { es: 'evitar el estrés', en: 'to avoid stress', tier: 'Higher', type: 'phrase' },
      { es: 'acostarse temprano', en: 'to go to bed early', tier: 'Foundation', type: 'verb' },
      { es: 'perjudicial', en: 'harmful', tier: 'Higher', type: 'adj' }
    ],
    education: [
      { es: 'la asignatura', en: 'school subject', tier: 'Foundation', type: 'noun' },
      { es: 'aprobar / suspender', en: 'to pass / to fail (an exam)', tier: 'Foundation', type: 'verb' },
      { es: 'las notas', en: 'grades / marks', tier: 'Foundation', type: 'noun' },
      { es: 'el aprendizaje', en: 'apprenticeship / learning', tier: 'Higher', type: 'noun' },
      { es: 'el sueldo', en: 'salary / wage', tier: 'Higher', type: 'noun' },
      { es: 'las prácticas laborales', en: 'work experience', tier: 'Higher', type: 'noun' },
      { es: 'exigente', en: 'demanding', tier: 'Higher', type: 'adj' },
      { es: 'el uniforme obligatorio', en: 'compulsory uniform', tier: 'Foundation', type: 'noun' }
    ],
    freetime: [
      { es: 'suelo + infinitivo', en: 'I usually (do)...', tier: 'Foundation', type: 'phrase' },
      { es: 'el polideportivo', en: 'sports centre', tier: 'Foundation', type: 'noun' },
      { es: 'hacer senderismo', en: 'to go hiking', tier: 'Higher', type: 'phrase' },
      { es: 'apuntarse a un club', en: 'to join a club', tier: 'Higher', type: 'verb' },
      { es: 'emocionante', en: 'exciting', tier: 'Foundation', type: 'adj' },
      { es: 'la obra de teatro', en: 'play (theatre)', tier: 'Higher', type: 'noun' },
      { es: 'quedar con amigos', en: 'to meet up with friends', tier: 'Foundation', type: 'phrase' },
      { es: 'el pasatiempo', en: 'hobby / pastime', tier: 'Foundation', type: 'noun' }
    ],
    festivals: [
      { es: 'los fuegos artificiales', en: 'fireworks', tier: 'Foundation', type: 'noun' },
      { es: 'el desfile', en: 'parade', tier: 'Foundation', type: 'noun' },
      { es: 'las costumbres', en: 'customs / traditions', tier: 'Foundation', type: 'noun' },
      { es: 'asistir a', en: 'to attend (NOT assist!)', tier: 'Foundation', type: 'verb' },
      { es: 'los antepasados', en: 'ancestors', tier: 'Higher', type: 'noun' },
      { es: 'el traje tradicional', en: 'traditional costume', tier: 'Foundation', type: 'noun' },
      { es: 'inolvidable', en: 'unforgettable', tier: 'Higher', type: 'adj' },
      { es: 'el ambiente', en: 'atmosphere', tier: 'Foundation', type: 'noun' }
    ],
    celebrity: [
      { es: 'la fama', en: 'fame', tier: 'Foundation', type: 'noun' },
      { es: 'la privacidad', en: 'privacy', tier: 'Foundation', type: 'noun' },
      { es: 'el modelo a seguir', en: 'role model', tier: 'Higher', type: 'noun' },
      { es: 'recaudar fondos', en: 'to raise funds / money', tier: 'Higher', type: 'phrase' },
      { es: 'la prensa', en: 'the press / media', tier: 'Higher', type: 'noun' },
      { es: 'el éxito', en: 'success (NOT exit!)', tier: 'Foundation', type: 'noun' },
      { es: 'la causa benéfica', en: 'charity cause', tier: 'Higher', type: 'noun' },
      { es: 'influir en', en: 'to influence', tier: 'Higher', type: 'verb' }
    ],
    travel: [
      { es: 'alojarse', en: 'to stay (accommodation)', tier: 'Foundation', type: 'verb' },
      { es: 'el billete de ida y vuelta', en: 'return ticket', tier: 'Foundation', type: 'noun' },
      { es: 'perder la maleta', en: 'to lose one’s suitcase', tier: 'Foundation', type: 'phrase' },
      { es: 'el extranjero', en: 'abroad', tier: 'Foundation', type: 'noun' },
      { es: 'el paisaje', en: 'landscape / scenery', tier: 'Higher', type: 'noun' },
      { es: 'quejarse', en: 'to complain', tier: 'Higher', type: 'verb' },
      { es: 'el vuelo retrasado', en: 'delayed flight', tier: 'Higher', type: 'noun' },
      { es: 'tomar el sol', en: 'to sunbathe', tier: 'Foundation', type: 'phrase' }
    ],
    media: [
      { es: 'las redes sociales', en: 'social media', tier: 'Foundation', type: 'noun' },
      { es: 'compartir datos', en: 'to share data', tier: 'Foundation', type: 'phrase' },
      { es: 'descargar', en: 'to download', tier: 'Foundation', type: 'verb' },
      { es: 'la pantalla', en: 'screen', tier: 'Foundation', type: 'noun' },
      { es: 'el ciberacoso', en: 'cyberbullying', tier: 'Higher', type: 'noun' },
      { es: 'estar enganchado/a', en: 'to be hooked / addicted', tier: 'Higher', type: 'phrase' },
      { es: 'la contraseña', en: 'password', tier: 'Higher', type: 'noun' },
      { es: 'en directo', en: 'live (broadcast)', tier: 'Higher', type: 'phrase' }
    ],
    environment: [
      { es: 'la contaminación', en: 'pollution', tier: 'Foundation', type: 'noun' },
      { es: 'ahorrar energía', en: 'to save energy', tier: 'Foundation', type: 'phrase' },
      { es: 'el reciclaje', en: 'recycling', tier: 'Foundation', type: 'noun' },
      { es: 'la basura', en: 'rubbish / litter', tier: 'Foundation', type: 'noun' },
      { es: 'el cambio climático', en: 'climate change', tier: 'Foundation', type: 'noun' },
      { es: 'las energías renovables', en: 'renewable energy', tier: 'Higher', type: 'noun' },
      { es: 'las afueras', en: 'outskirts / suburbs', tier: 'Higher', type: 'noun' },
      { es: 'el carril bici', en: 'cycle lane', tier: 'Higher', type: 'noun' }
    ]
  };

  // Dedicated GCSE Exam-Trap Banks (huge mark-savers in AQA Reading & Listening!)
  const EXAM_TRAPS = {
    falseFriends: [
      { es: 'actualmente', en: 'currently / nowadays', trap: 'NOT "actually" (which is "en realidad")', tier: 'Higher' },
      { es: 'asistir a', en: 'to attend', trap: 'NOT "to assist" (which is "ayudar")', tier: 'Foundation' },
      { es: 'el éxito', en: 'success', trap: 'NOT "exit" (which is "la salida")', tier: 'Foundation' },
      { es: 'soportar', en: 'to put up with / stand', trap: 'NOT "to support" (which is "apoyar")', tier: 'Higher' },
      { es: 'la librería', en: 'bookshop', trap: 'NOT "library" (which is "la biblioteca")', tier: 'Foundation' },
      { es: 'largo/a', en: 'long', trap: 'NOT "large" (which is "grande")', tier: 'Foundation' },
      { es: 'sensible', en: 'sensitive', trap: 'NOT "sensible" (which is "sensato/a")', tier: 'Higher' },
      { es: 'realizar', en: 'to carry out / achieve', trap: 'NOT "to realise" (which is "darse cuenta")', tier: 'Higher' },
      { es: 'recordar', en: 'to remember', trap: 'NOT "to record" (which is "grabar")', tier: 'Foundation' },
      { es: 'la carpeta', en: 'folder', trap: 'NOT "carpet" (which is "la alfombra")', tier: 'Foundation' },
      { es: 'constipado/a', en: 'having a cold', trap: 'NOT "constipated"!', tier: 'Foundation' },
      { es: 'introducir', en: 'to insert / put in', trap: 'NOT "introduce a person" (which is "presentar")', tier: 'Higher' }
    ],
    littleWords: [
      { es: 'ya no', en: 'no longer / not anymore', trap: 'Flips a positive-sounding verb into the negative!', tier: 'Foundation' },
      { es: 'apenas', en: 'hardly / barely', trap: 'Students often miss it and read the sentence as "often".', tier: 'Higher' },
      { es: 'tampoco', en: 'neither / not either', trap: 'Means agreeing with a NEGATIVE statement.', tier: 'Foundation' },
      { es: 'jamás', en: 'never ever', trap: 'Stronger version of "nunca".', tier: 'Higher' },
      { es: 'ni… ni…', en: 'neither… nor…', trap: 'Excludes BOTH options listed!', tier: 'Foundation' },
      { es: 'sin embargo / no obstante', en: 'however / nevertheless', trap: 'Signals a contrast — the real answer often comes AFTER this.', tier: 'Foundation' },
      { es: 'aunque', en: 'although / even though', trap: 'Introduces a concession before the main opinion.', tier: 'Foundation' },
      { es: 'en cambio', en: 'on the other hand', trap: 'Signals a switch in opinion or speaker preference.', tier: 'Higher' },
      { es: 'desde hace', en: 'for (time period up to now)', trap: 'Uses PRESENT tense in Spanish: "Vivo aquí desde hace 5 años" = I have lived...', tier: 'Higher' },
      { es: 'acabar de + inf.', en: 'to have just (done)', trap: 'Recent past action expressed with present tense of acabar!', tier: 'Higher' },
      { es: 'en vez de', en: 'instead of', trap: 'Rejects the noun/verb that follows it.', tier: 'Foundation' },
      { es: 'casi nunca', en: 'almost never', trap: 'Do not confuse with "casi siempre" (almost always)!', tier: 'Foundation' }
    ],
    synonyms: [
      { es: 'caro / cuesta mucho', en: 'expensive / costs a lot', trap: 'AQA Reading pairs "es caro" with "no es barato" or "cuesta un ojo de la cara".', tier: 'Foundation' },
      { es: 'gratis / sin pagar', en: 'free / without paying', trap: 'Question says "free"; text says "la entrada no cuesta nada".', tier: 'Foundation' },
      { es: 'a menudo / con frecuencia', en: 'often / frequently', trap: 'Also paired with "todos los días" or "suelo".', tier: 'Foundation' },
      { es: 'decepcionante / me decepcionó', en: 'disappointing / disappointed me', trap: 'Text may say "esperaba algo mucho mejor".', tier: 'Higher' },
      { es: 'agotador / cansado', en: 'exhausting / tiring', trap: 'Often contrasted with "relajante".', tier: 'Higher' },
      { es: 'ruidoso / hay mucho ruido', en: 'noisy / lots of noise', trap: 'Opposite of "tranquilo" (quiet/peaceful).', tier: 'Foundation' },
      { es: 'mejorar / ir mejor', en: 'to improve / get better', trap: 'Opposite of "empeorar" (to get worse).', tier: 'Higher' },
      { es: 'ahorrar dinero / gastar menos', en: 'to save money / spend less', trap: 'Watch "ahorrar" (save) vs "gastar" (spend).', tier: 'Foundation' }
    ]
  };

  // Spot-the-GCSE-Mistake items for 16:9 Lesson Starters (Quadrant 3)
  const ERROR_SPOTS = [
    { topicIds: ['identity'], wrong: 'Me llevo bien con mi hermana porque es muy trabajador.', fixed: 'Me llevo bien con mi hermana porque es muy trabajadora.', why: 'Adjective agreement: "hermana" is feminine → trabajadora.' },
    { topicIds: ['identity'], wrong: 'Ayer peleé con mi hermano.', fixed: 'Ayer me peleé con mi hermano.', why: '"Pelearse" is reflexive — include "me"!' },
    { topicIds: ['health'], wrong: 'Me duelen la cabeza mucho.', fixed: 'Me duele mucho la cabeza.', why: 'Singular noun "la cabeza" takes "duele", not "duelen".' },
    { topicIds: ['health'], wrong: 'Es importante que comemos verduras.', fixed: 'Es importante que comamos verduras.', why: 'After "es importante que", use the Present Subjunctive → comamos.' },
    { topicIds: ['education'], wrong: 'Quiero ser un profesor en el futuro.', fixed: 'Quiero ser profesor en el futuro.', why: 'No article ("un/una") before unmodified professions in Spanish!' },
    { topicIds: ['education'], wrong: 'Me gustan las matemáticas porque es útil.', fixed: 'Me gustan las matemáticas porque son útiles.', why: '"Las matemáticas" is plural → son útiles.' },
    { topicIds: ['freetime'], wrong: 'El sábado pasado jugé al fútbol.', fixed: 'El sábado pasado jugué al fútbol.', why: '-gar verbs change g → gu before é in the yo preterite (jugué).' },
    { topicIds: ['freetime'], wrong: 'Suelo voy al cine los viernes.', fixed: 'Suelo ir al cine los viernes.', why: '"Suelo" is followed by an infinitive (ir), not a conjugated verb!' },
    { topicIds: ['festivals'], wrong: 'El año pasado asistí a un festival y fue mucho divertido.', fixed: 'El año pasado asistí a un festival y fue muy divertido.', why: 'Use "muy" (very) before adjectives, never "mucho".' },
    { topicIds: ['celebrity'], wrong: 'El bueno de la fama es el dinero.', fixed: 'Lo bueno de la fama es el dinero.', why: '"The good thing" uses the neuter article "lo + adjective" (Lo bueno).' },
    { topicIds: ['travel'], wrong: 'El verano pasado fue a España con mis padres.', fixed: 'El verano pasado fui a España con mis padres.', why: '"I went" is "fui" (yo); "fue" means he/she/it went!' },
    { topicIds: ['media'], wrong: 'Uso mi móvil para hablando con amigos.', fixed: 'Uso mi móvil para hablar con amigos.', why: '"Para" is always followed by an infinitive (para hablar).' },
    { topicIds: ['environment'], wrong: 'Si tengo más dinero, compraría un coche eléctrico.', fixed: 'Si tuviera más dinero, compraría un coche eléctrico.', why: 'Match "si + imperfect subjunctive (tuviera)" with Conditional (compraría).' },
    { topicIds: ['environment'], wrong: 'Hay que reciclamos más plástico.', fixed: 'Hay que reciclar más plástico.', why: '"Hay que" is always followed by an infinitive (reciclar).' }
  ];

  // Grade 4 -> Grade 9 Upgrade Challenges for Lesson Starters (Quadrant 4)
  const GRADE_UPGRADES = [
    { topicIds: ['identity'], basic: 'Me llevo bien con mi madre porque es simpática.', target: 'Add a contrast ("aunque"), a reflexive, and a justified detail.', model: 'Aunque a veces discutimos por los deberes, normalmente me llevo de maravilla con mi madre porque siempre me apoya y me da buenos consejos.' },
    { topicIds: ['health'], basic: 'Como fruta y hago deporte porque es sano.', target: 'Add an imperfect contrast ("antes...") + "es importante que + subjunctive".', model: 'Antes comía demasiada comida rápida, pero ahora llevo una dieta equilibrada porque es importante que cuidemos nuestra salud.' },
    { topicIds: ['education'], basic: 'Me gusta el español y quiero ir a la universidad.', target: 'Add a "si" clause + simple future/conditional + career justification.', model: 'Me apasiona el español ya que me abre muchas puertas; si saco buenas notas este verano, estudiaré idiomas en la universidad para trabajar en el extranjero.' },
    { topicIds: ['freetime'], basic: 'Juego al fútbol el sábado. Es divertido.', target: 'Use "suelo + inf.", add a past weekend example and a future plan.', model: 'Los sábados suelo jugar al fútbol con mi equipo; ayer ganamos un partido emocionante y la semana que viene vamos a entrenar aún más duro.' },
    { topicIds: ['festivals'], basic: 'Fui a Valencia. Me gustó la fiesta.', target: 'Add cultural detail, a contrast ("sin embargo"), and a conditional wish.', model: 'El año pasado asistí a Las Fallas en Valencia; me fascinaron los desfiles coloridos, sin embargo había demasiado ruido. Me encantaría volver algún día.' },
    { topicIds: ['celebrity'], basic: 'Los famosos tienen dinero pero no tienen privacidad.', target: 'Use "lo bueno / lo peor es que" + conditional opinion.', model: 'Lo bueno de la fama es que los famosos pueden apoyar causas benéficas, pero lo peor es la falta de privacidad; por eso nunca me gustaría ser famoso.' },
    { topicIds: ['travel'], basic: 'Fui a España en avión. El hotel era bueno.', target: 'Combine preterite + imperfect + a Higher "si" clause.', model: 'El verano pasado viajé a Málaga en avión y el hotel era estupendo, aunque perdí mi maleta; si tuviera más dinero, viajaría a Sudamérica.' },
    { topicIds: ['media'], basic: 'Uso mi móvil todos los días para ver vídeos.', target: 'Give a balanced "por un lado / por otro lado" argument + danger.', model: 'Por un lado, uso mi móvil a diario para escuchar pódcasts y estudiar; por otro lado, es peligroso compartir datos personales en las redes sociales.' },
    { topicIds: ['environment'], basic: 'Reciclo en casa para ayudar al planeta.', target: 'Add an impersonal structure + "si" clause or subjunctive.', model: 'En casa ya reciclo el plástico y voy en autobús, pero es imprescindible que todos ahorremos energía si queremos frenar el cambio climático.' }
  ];

  return Object.freeze({
    WORKSHEET_QUESTIONS,
    VOCAB_PACKS,
    EXAM_TRAPS,
    ERROR_SPOTS,
    GRADE_UPGRADES
  });
})();
