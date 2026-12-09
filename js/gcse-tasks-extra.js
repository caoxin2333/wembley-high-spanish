/* Wembley High Spanish — Extended AQA GCSE Spanish (8692) Paper 1A, 3A, 3B & Paper 4 Task Bank
 * Adds Paper 1A Listening (with audioScript), Paper 4 F Q1 Photo (5 Sentences), F Q2 50-Word,
 * F Q3 Grammar, Paper 3B Es->En, Paper 4 En->Es, Overlap 90w and Higher Q3 150-Word tasks
 * across all 9 AQA 8692 topics — every task paired with a full Shadow Paper B variant. */
'use strict';

window.SPANISH_GCSE_EXTRA = (() => {
  const EXTRA_QUESTIONS = [
    // =========================================================================
    // AQA PAPER 1A — LISTENING COMPREHENSION (All 9 Topics, Foundation & Higher)
    // =========================================================================
    {
      id: 'SP-ID-LS1', topicId: 'identity', tier: 'Foundation', skill: 'Listening', marks: 4,
      title: 'Paper 1A Listening — Family, Friends & Future Plans',
      prompt: 'Listen to Mateo talking about his family and answer the questions in English.',
      stimulus: 'Play the audio twice (Normal speed, then Exam Slow if needed). Watch out for contrast words like "aunque" and "ya no".',
      audioScript: '«Me llevo muy bien con mi hermana mayor porque siempre me apoya y tiene buen sentido del humor. Antes me peleaba mucho con mi hermano menor, pero ya no discutimos porque ahora es más maduro. En el futuro me gustaría vivir en Madrid con mi mejor amigo, aunque todavía no quiero casarme.»',
      subQuestions: [
        'Give two reasons why Mateo gets on well with his older sister. (2 marks)',
        'Why does he no longer argue with his younger brother? (1 mark)',
        'What is his opinion on getting married? (1 mark)'
      ],
      markScheme: [
        'She always supports him [1] and has a good sense of humour [1].',
        'He is more mature now [1]. (Trap: "ya no discutimos" = we no longer argue!)',
        'He does not want to get married yet [1]. (Trap: "todavía no" = not yet.)'
      ],
      modelAnswer: '1. She always supports him and has a good sense of humour.\n2. Because he is more mature now.\n3. He does not want to get married yet.',
      shadowB: {
        audioScript: '«Vivo con mis padres y mi abuela. Me llevo fenomenal con mi abuela porque cocina platos deliciosos y siempre me escucha. Sin embargo, a veces discuto con mi primo porque es muy egoísta y nunca comparte nada. En el futuro quiero casarme, pero prefiero terminar la universidad primero.»',
        subQuestions: [
          'Give two reasons why the speaker gets on brilliantly with their grandmother. (2 marks)',
          'Why does the speaker sometimes argue with their cousin? (1 mark)',
          'When would the speaker prefer to get married? (1 mark)'
        ],
        markScheme: [
          'She cooks delicious dishes [1] and always listens to them [1].',
          'He is very selfish / never shares anything [1].',
          'After finishing university [1].'
        ],
        modelAnswer: '1. She cooks delicious dishes and always listens.\n2. He is very selfish and never shares.\n3. After finishing university.'
      }
    },
    {
      id: 'SP-HE-LS1', topicId: 'health', tier: 'Higher', skill: 'Listening', marks: 4,
      title: 'Paper 1A Listening — Changing Unhealthy Habits (Higher)',
      prompt: 'Listen to Alba’s podcast clip about health and answer in English.',
      stimulus: 'Higher Paper 1A Listening — listen closely for Imperfect vs Perfect tense shifts and "apenas".',
      audioScript: '«Cuando tenía catorce años, apenas dormía seis horas por noche porque miraba el móvil en la cama y bebía demasiados refrescos azucarados. Sin embargo, el trimestre pasado empecé a sentir mucha ansiedad. Desde entonces he dejado los refrescos y entreno en el gimnasio tres veces por semana. Es fundamental que cuidemos nuestra salud mental.»',
      subQuestions: [
        'Why did Alba hardly sleep six hours a night when she was fourteen? (1 mark)',
        'What problem did she start feeling last term? (1 mark)',
        'Give one change she has made since then. (1 mark)',
        'What does she say is essential in her final sentence? (1 mark)'
      ],
      markScheme: [
        'She looked at her mobile phone in bed [1]. (Trap: "apenas" = hardly!)',
        'A lot of anxiety [1].',
        'She has given up sugary fizzy drinks / trains at the gym 3 times a week [1].',
        'Looking after our mental health [1].'
      ],
      modelAnswer: '1. Because she looked at her phone in bed.\n2. A lot of anxiety.\n3. She gave up sugary drinks (or: trains at the gym 3 times a week).\n4. Looking after our mental health.',
      shadowB: {
        audioScript: '«Antes comía comida rápida casi todos los días y nunca iba andando al instituto. No obstante, en enero me dolía la espalda a menudo y el médico me dio buenos consejos. Ahora he empezado a cocinar verduras frescas y camino treinta minutos diarios para evitar el estrés.»',
        subQuestions: [
          'Give two unhealthy habits the speaker used to have. (2 marks)',
          'What physical problem did the speaker have in January? (1 mark)',
          'Why does the speaker now walk thirty minutes daily? (1 mark)'
        ],
        markScheme: [
          'Ate fast food almost every day [1]; never walked to school [1].',
          'Often had backache [1].',
          'To avoid stress [1].'
        ],
        modelAnswer: '1. Ate fast food almost every day and never walked to school.\n2. Backache.\n3. To avoid stress.'
      }
    },
    {
      id: 'SP-ED-LS1', topicId: 'education', tier: 'Foundation', skill: 'Listening', marks: 4,
      title: 'Paper 1A Listening — School Rules & Post-16 Choices',
      prompt: 'Listen to Sergio talking about his school and future plans. Answer in English.',
      stimulus: 'Watch out for false friends ("notas" = grades, "carpeta" = folder) and opinions.',
      audioScript: '«Mi instituto empieza a las ocho y media y termina a las tres. Lo peor son las normas porque está prohibido llevar zapatillas o usar el móvil en el patio. Mi asignatura preferida es la informática porque quiero ser programador. Si apruebo mis exámenes este verano, haré un curso de formación profesional en vez de ir a la universidad.»',
      subQuestions: [
        'What time does Sergio’s school day finish? (1 mark)',
        'Give one thing that is forbidden at his school. (1 mark)',
        'What job does he want to do in the future? (1 mark)',
        'What does he plan to do if he passes his exams? (1 mark)'
      ],
      markScheme: [
        'At 3:00 pm [1]. (Trap: 8:30 is when it STARTS!)',
        'Wearing trainers / using mobile phones in the playground [1].',
        'A programmer [1].',
        'Do a vocational training course [1]. (Trap: "en vez de" = INSTEAD OF university!)'
      ],
      modelAnswer: '1. At 3:00 pm.\n2. Wearing trainers (or: using phones in the playground).\n3. A programmer.\n4. Do a vocational training course.',
      shadowB: {
        audioScript: '«En mi colegio el uniforme es obligatorio y tenemos demasiados deberes cada semana. Sin embargo, los profesores explican muy bien y me encantan los idiomas. Si saco buenas notas en junio, estudiaré el bachillerato y después iré a la universidad para ser periodista.»',
        subQuestions: [
          'Give one negative thing the speaker mentions about school. (1 mark)',
          'Why does the speaker like the teachers? (1 mark)',
          'What is the speaker’s favourite subject area? (1 mark)',
          'What career does the speaker want? (1 mark)'
        ],
        markScheme: [
          'Uniform is compulsory / too much homework every week [1].',
          'They explain very well [1].',
          'Languages [1].',
          'Journalist [1].'
        ],
        modelAnswer: '1. Compulsory uniform (or: too much homework).\n2. They explain very well.\n3. Languages.\n4. Journalist.'
      }
    },
    {
      id: 'SP-FT-LS1', topicId: 'freetime', tier: 'Foundation', skill: 'Listening', marks: 4,
      title: 'Paper 1A Listening — Weekend Plans & Weather Changes',
      prompt: 'Listen to Nuria talking about her hobbies and answer in English.',
      stimulus: 'Focus on tenses: usual routine vs what happened last Sunday vs next week.',
      audioScript: '«Los fines de semana suelo jugar al baloncesto en el polideportivo porque es barato y emocionante. El domingo pasado iba a montar en bici en el campo, pero hizo demasiado viento, así que fui a la bolera con mi prima. La semana que viene voy a apuntarme a un club de teatro.»',
      subQuestions: [
        'Give one reason why Nuria likes playing basketball at the sports centre. (1 mark)',
        'Why could she not go cycling last Sunday? (1 mark)',
        'Where did she go instead? (1 mark)',
        'Which club is she going to join next week? (1 mark)'
      ],
      markScheme: [
        'It is cheap / exciting [1].',
        'It was too windy [1].',
        'To the bowling alley (with her cousin) [1].',
        'A drama / theatre club [1].'
      ],
      modelAnswer: '1. It is cheap (or: exciting).\n2. It was too windy.\n3. The bowling alley.\n4. A drama club.',
      shadowB: {
        audioScript: '«Normalmente leo novelas de ciencia ficción por la tarde porque me relaja. Ayer mis amigos me invitaron a un partido de fútbol, pero la entrada era demasiado cara, así que vimos un documental gratis en casa. El mes próximo voy a empezar clases de guitarra.»',
        subQuestions: [
          'What genre of novels does the speaker normally read? (1 mark)',
          'Why did the speaker not go to the football match yesterday? (1 mark)',
          'What did they watch at home instead? (1 mark)',
          'What is the speaker going to start next month? (1 mark)'
        ],
        markScheme: [
          'Science fiction [1].',
          'The ticket was too expensive [1].',
          'A free documentary [1].',
          'Guitar lessons [1].'
        ],
        modelAnswer: '1. Science fiction.\n2. The ticket was too expensive.\n3. A free documentary.\n4. Guitar lessons.'
      }
    },
    {
      id: 'SP-FE-LS1', topicId: 'festivals', tier: 'Higher', skill: 'Listening', marks: 4,
      title: 'Paper 1A Listening — Hispanic Festivals & Traditions (Higher)',
      prompt: 'Listen to Diego describing two Hispanic festivals and answer in English.',
      stimulus: 'Listen for positive and negative evaluations and false friend "asistir".',
      audioScript: '«El año pasado asistí a la Semana Santa en Málaga con mis tíos. Me impresionó muchísimo la música tradicional y el ambiente en las calles decoradas, aunque las plazas estaban abarrotadas y hacía demasiado calor. En el futuro, me fascinaría viajar a México para celebrar el Día de los Muertos porque es una manera alegre de honrar a los antepasados.»',
      subQuestions: [
        'Give one positive detail Diego mentions about Semana Santa in Málaga. (1 mark)',
        'Give two drawbacks he experienced there. (2 marks)',
        'Why would he love to experience Día de los Muertos in Mexico? (1 mark)'
      ],
      markScheme: [
        'Traditional music / atmosphere in the decorated streets [1].',
        'Squares were overcrowded/packed [1] and it was too hot [1].',
        'It is a joyful way of honouring ancestors [1].'
      ],
      modelAnswer: '1. Traditional music (or: atmosphere in decorated streets).\n2. Overcrowded squares and too hot.\n3. It is a joyful way to honour ancestors.',
      shadowB: {
        audioScript: '«Hace dos años participé en el Carnaval de Cádiz con mis amigos. Nos disfrazamos de piratas y nos reímos muchísimo escuchando canciones graciosas en la plaza mayor; sin embargo, los hoteles eran carísimos. El año que viene quiero volver a España en marzo para ver las hogueras de Las Fallas.»',
        subQuestions: [
          'What did the speaker and their friends dress up as at Carnival? (1 mark)',
          'What was the negative point about visiting Cádiz during Carnival? (1 mark)',
          'When does the speaker want to return to Spain, and what do they want to see? (2 marks)'
        ],
        markScheme: [
          'Pirates [1].',
          'The hotels were extremely expensive [1].',
          'In March [1] to see the bonfires of Las Fallas [1].'
        ],
        modelAnswer: '1. Pirates.\n2. Hotels were very expensive.\n3. In March, to see the bonfires of Las Fallas.'
      }
    },
    {
      id: 'SP-CE-LS1', topicId: 'celebrity', tier: 'Higher', skill: 'Listening', marks: 4,
      title: 'Paper 1A Listening — Role Models & Media Pressure (Higher)',
      prompt: 'Listen to Clara’s radio interview about celebrity culture. Answer in English.',
      stimulus: 'Listen for "lo bueno / lo peor" structures and nuanced opinions.',
      audioScript: '«Mucha gente piensa que los famosos tienen una vida perfecta por la riqueza y el lujo, pero en realidad sufren mucha presión mediática. Lo mejor es cuando un deportista conocido usa su fama para recaudar fondos para hospitales. Por el contrario, no aguanto a los influencers superficiales que solo muestran una vida falsa para vender productos.»',
      subQuestions: [
        'What do many people wrongly think about celebrities’ lives, and what is the reality? (2 marks)',
        'What does Clara say is the best use of fame? (1 mark)',
        'Why can she not stand certain influencers? (1 mark)'
      ],
      markScheme: [
        'People think they have a perfect life (due to wealth/luxury) [1], but in reality they suffer a lot of media pressure [1].',
        'Raising funds / money for hospitals [1].',
        'They are superficial / only show a fake life to sell products [1].'
      ],
      modelAnswer: '1. People think they have a perfect life, but really they face lots of media pressure.\n2. Raising funds for hospitals.\n3. They show a fake life just to sell products.',
      shadowB: {
        audioScript: '«Admiro a los músicos humildes que nunca olvidan sus raíces y colaboran con organizaciones benéficas. Sin embargo, lo peor de ser famoso es que los paparazzi te persiguen en vacaciones y cualquier rumor aparece en los titulares. Nunca cambiaría mi tranquilidad por la fama.»',
        subQuestions: [
          'Give two qualities or actions of musicians the speaker admires. (2 marks)',
          'What happens to celebrities on holiday according to the speaker? (1 mark)',
          'Would the speaker like to be famous? Give their reason. (1 mark)'
        ],
        markScheme: [
          'Any two of: humble, never forget their roots, collaborate with charities [2].',
          'Paparazzi chase/follow them [1].',
          'No — they would not trade their peace/quiet for fame [1].'
        ],
        modelAnswer: '1. Humble and collaborate with charities (or: never forget their roots).\n2. Paparazzi chase them.\n3. No, they would never trade their peace for fame.'
      }
    },
    {
      id: 'SP-TR-LS1', topicId: 'travel', tier: 'Foundation', skill: 'Listening', marks: 4,
      title: 'Paper 1A Listening — Holiday Booking & Complaints',
      prompt: 'Listen to a Spanish tourist describing a recent holiday. Answer in English.',
      stimulus: 'Listen for transport, accommodation, and the problem that happened.',
      audioScript: '«El mes pasado viajé a Palma de Mallorca en avión con mi familia. Habíamos reservado un apartamento moderno con vista al mar y piscina. El clima era soleado y probamos pescado fresco en el puerto. Sin embargo, el vuelo de vuelta se retrasó cuatro horas y llegamos a casa a medianoche.»',
      subQuestions: [
        'How did the speaker travel to Palma de Mallorca? (1 mark)',
        'Give one feature of the apartment they booked. (1 mark)',
        'What did they eat at the harbour? (1 mark)',
        'What problem happened on the way home? (1 mark)'
      ],
      markScheme: [
        'By plane [1].',
        'Modern / sea view / swimming pool [1].',
        'Fresh fish [1].',
        'The return flight was delayed by four hours [1].'
      ],
      modelAnswer: '1. By plane.\n2. Sea view (or: modern / swimming pool).\n3. Fresh fish.\n4. The return flight was delayed by 4 hours.',
      shadowB: {
        audioScript: '«En agosto fui de vacaciones a Valencia en tren con mis amigos. Nos alojamos en un albergue juvenil muy barato en el centro histórico. Alquilamos bicicletas para explorar los parques, pero el segundo día me quemé con el sol y tuve que ir a la farmacia.»',
        subQuestions: [
          'Where did the speaker stay in Valencia? (1 mark)',
          'How did they explore the parks? (1 mark)',
          'What happened on the second day, and where did they have to go? (2 marks)'
        ],
        markScheme: [
          'In a very cheap youth hostel (in the historic centre) [1].',
          'They hired bicycles [1].',
          'Got sunburnt [1] and had to go to the pharmacy [1].'
        ],
        modelAnswer: '1. A cheap youth hostel in the historic centre.\n2. By hiring bicycles.\n3. Got sunburnt and had to go to the pharmacy.'
      }
    },
    {
      id: 'SP-ME-LS1', topicId: 'media', tier: 'Higher', skill: 'Listening', marks: 4,
      title: 'Paper 1A Listening — Digital Habits & AI in Education (Higher)',
      prompt: 'Listen to Irene’s opinion on technology and answer in English.',
      stimulus: 'Listen carefully for "por un lado / por otro lado", "contraseña" and "desinformación".',
      audioScript: '«Por un lado, la tecnología es imprescindible para mis estudios: descargo pódcasts en español y uso aplicaciones interactivas para repasar vocabulario. Por otro lado, me preocupa mucho la desinformación y las noticias falsas en las redes sociales. Además, siempre cambio mi contraseña cada trimestre para proteger mis datos personales.»',
      subQuestions: [
        'Give two ways Irene uses technology for her studies. (2 marks)',
        'What worries her about social media? (1 mark)',
        'What precaution does she take every term? (1 mark)'
      ],
      markScheme: [
        'Downloads Spanish podcasts [1] and uses interactive apps to revise vocabulary [1].',
        'Misinformation / fake news [1].',
        'Changes her password (to protect her personal data) [1].'
      ],
      modelAnswer: '1. Downloads Spanish podcasts and uses interactive apps to revise vocab.\n2. Misinformation and fake news.\n3. Changes her password.',
      shadowB: {
        audioScript: '«Antes estaba completamente enganchado a mi teléfono móvil y revisaba los mensajes cada cinco minutos. El mes pasado decidí borrar dos aplicaciones adictivas y ahora dejo el cargador en el salón por la noche. Gracias a esto me concentro mejor en clase y paso más tiempo hablando cara a cara.»',
        subQuestions: [
          'How do we know the speaker used to be addicted to their phone? (1 mark)',
          'Give two changes the speaker made last month. (2 marks)',
          'Give one positive effect of these changes. (1 mark)'
        ],
        markScheme: [
          'Checked messages every five minutes [1].',
          'Deleted two addictive apps [1] and leaves the charger in the living room at night [1].',
          'Concentrates better in class / spends more time talking face-to-face [1].'
        ],
        modelAnswer: '1. Checked messages every 5 minutes.\n2. Deleted two addictive apps and leaves the charger in the living room at night.\n3. Concentrates better in class (or: talks more face-to-face).'
      }
    },
    {
      id: 'SP-EN-LS1', topicId: 'environment', tier: 'Higher', skill: 'Listening', marks: 4,
      title: 'Paper 1A Listening — Eco-Action & Local Council Plans (Higher)',
      prompt: 'Listen to a local news report from Spain and answer in English.',
      stimulus: 'Listen for Present, Preterite, and Conditional/Subjunctive proposals.',
      audioScript: '«En nuestro ayuntamiento estamos preocupados por la sequía y los residuos plásticos en los parques. El sábado pasado cien voluntarios recogieron basura junto al río y plantaron cincuenta árboles. El año que viene construiremos nuevos carriles bici porque es imprescindible que reduzcamos los atascos y la contaminación del aire.»',
      subQuestions: [
        'Give two environmental problems worrying the town council. (2 marks)',
        'Give one action the volunteers did last Saturday. (1 mark)',
        'What will the council build next year? (1 mark)'
      ],
      markScheme: [
        'Drought [1] and plastic waste in the parks [1].',
        'Picked up litter by the river / planted 50 trees [1].',
        'New cycle lanes [1].'
      ],
      modelAnswer: '1. Drought and plastic waste in the parks.\n2. Picked up litter by the river (or: planted 50 trees).\n3. New cycle lanes.',
      shadowB: {
        audioScript: '«Para reducir nuestra huella de carbono, en mi instituto hemos instalado paneles de energía solar en el tejado y hemos prohibido las botellas de plástico de un solo uso en el comedor. Si todos apagáramos las luces al salir de clase, ahorraríamos muchísima electricidad cada mes.»',
        subQuestions: [
          'What have they installed on the school roof? (1 mark)',
          'What has been banned in the school canteen? (1 mark)',
          'What does the speaker say everyone should do when leaving class, and why? (2 marks)'
        ],
        markScheme: [
          'Solar energy panels [1].',
          'Single-use plastic bottles [1].',
          'Turn off the lights [1] to save a huge amount of electricity every month [1].'
        ],
        modelAnswer: '1. Solar panels.\n2. Single-use plastic bottles.\n3. Turn off lights to save lots of electricity.'
      }
    },

    // =========================================================================
    // AQA PAPER 4 FOUNDATION Q1 — PHOTO DESCRIPTION (5 SENTENCES, 10 MARKS)
    // =========================================================================
    {
      id: 'SP-ID-PH1', topicId: 'identity', photoTopicId: 'identity', tier: 'Foundation', skill: 'Photo (5 Sentences)', marks: 10,
      title: 'Paper 4 Foundation Q1 — Photo Description (5 Sentences)',
      prompt: 'Look at the photo and write FIVE short sentences in Spanish describing what is in the photo (2 marks per accurate verb sentence).',
      stimulus: 'Exam tip (AQA 8692 F Q1): Every sentence MUST include a conjugated verb! Use "En la foto hay...", "Están + -ando/-iendo", clothes/colours, location and mood.',
      subQuestions: ['Sentence 1:', 'Sentence 2:', 'Sentence 3:', 'Sentence 4:', 'Sentence 5:'],
      markScheme: [
        'Award 2 marks per clear, accurate sentence communicating a relevant fact about the photo (10 marks total).',
        'Accept present or present continuous (e.g. "Hay tres personas", "Están cenando juntos", "La comida está en la mesa", "Están en casa", "Parecen contentos").'
      ],
      modelAnswer: '1. En la foto hay tres personas de una familia.\n2. Están cenando juntos en casa.\n3. Hay comida en la mesa marrón.\n4. Una persona lleva una camiseta roja.\n5. La familia está contenta.',
      shadowB: {
        stimulus: 'Shadow Paper B — Write FIVE different Spanish sentences describing the people, location, food, colours and atmosphere in the photo.',
        subQuestions: ['Sentence 1:', 'Sentence 2:', 'Sentence 3:', 'Sentence 4:', 'Sentence 5:'],
        markScheme: [
          'Award 2 marks per accurate sentence describing the photo (max 10 marks).',
          'Every sentence must contain a verb.'
        ],
        modelAnswer: '1. En la foto veo a una familia feliz.\n2. Están sentados alrededor de una mesa.\n3. Hay un cuadro en la pared.\n4. Están comiendo una cena sana.\n5. La habitación es acogedora.'
      }
    },
    {
      id: 'SP-HE-PH1', topicId: 'health', photoTopicId: 'health', tier: 'Foundation', skill: 'Photo (5 Sentences)', marks: 10,
      title: 'Paper 4 Foundation Q1 — Photo Description: Healthy Living (5 Sentences)',
      prompt: 'Write FIVE short sentences in Spanish describing what is happening in the photo.',
      stimulus: 'Use PALMO: People (Hay dos jóvenes), Action (Están corriendo), Location (en el parque), Mood/Weather (Hace sol).',
      subQuestions: ['Sentence 1:', 'Sentence 2:', 'Sentence 3:', 'Sentence 4:', 'Sentence 5:'],
      markScheme: [
        '2 marks per clear sentence with a verb describing the photo (10 marks total).',
        'e.g. "En la foto hay dos jóvenes", "Están corriendo en el parque", "Hace sol", "Hay un árbol verde", "Hacen ejercicio al aire libre".'
      ],
      modelAnswer: '1. En la foto hay dos jóvenes.\n2. Están corriendo en un parque.\n3. Hace sol y hace buen tiempo.\n4. Hay un árbol grande y verde.\n5. Los chicos están haciendo deporte.',
      shadowB: {
        stimulus: 'Shadow Paper B — Write FIVE short Spanish sentences describing the photo of young people exercising outdoors.',
        subQuestions: ['Sentence 1:', 'Sentence 2:', 'Sentence 3:', 'Sentence 4:', 'Sentence 5:'],
        markScheme: ['2 marks per accurate verb sentence (max 10 marks).'],
        modelAnswer: '1. Veo a dos amigos al aire libre.\n2. Están entrenando juntos.\n3. El cielo es azul y hay sol.\n4. Una persona lleva ropa roja.\n5. Están llevando una vida sana.'
      }
    },
    {
      id: 'SP-ED-PH1', topicId: 'education', photoTopicId: 'education', tier: 'Foundation', skill: 'Photo (5 Sentences)', marks: 10,
      title: 'Paper 4 Foundation Q1 — Photo Description: Classroom (5 Sentences)',
      prompt: 'Write FIVE short sentences in Spanish describing what is in the photo.',
      stimulus: 'Remember: 5 separate sentences, each with a verb ("Hay...", "Están estudiando...", "La pizarra es...").',
      subQuestions: ['Sentence 1:', 'Sentence 2:', 'Sentence 3:', 'Sentence 4:', 'Sentence 5:'],
      markScheme: ['2 marks per clear, accurate verb sentence communicating a relevant detail (max 10 marks).'],
      modelAnswer: '1. En la foto hay dos estudiantes en un aula.\n2. Están en una clase de español.\n3. Hay una pizarra verde en la pared.\n4. Los alumnos están sentados en sus mesas.\n5. Están aprendiendo los tiempos verbales.',
      shadowB: {
        stimulus: 'Shadow Paper B — Write FIVE different Spanish sentences describing the Spanish classroom photo.',
        subQuestions: ['Sentence 1:', 'Sentence 2:', 'Sentence 3:', 'Sentence 4:', 'Sentence 5:'],
        markScheme: ['2 marks per accurate verb sentence (max 10 marks).'],
        modelAnswer: '1. En la foto veo un instituto moderno.\n2. Hay dos mesas marrones en la clase.\n3. Un estudiante lleva una camiseta roja.\n4. Otro alumno lleva ropa azul.\n5. Están estudiando español.'
      }
    },
    {
      id: 'SP-TR-PH1', topicId: 'travel', photoTopicId: 'travel', tier: 'Foundation', skill: 'Photo (5 Sentences)', marks: 10,
      title: 'Paper 4 Foundation Q1 — Photo Description: Beach Holiday (5 Sentences)',
      prompt: 'Write FIVE short sentences in Spanish describing what is in the holiday photo.',
      stimulus: 'Tip: Describe the weather ("Hace sol"), location ("en la playa"), colours, and people.',
      subQuestions: ['Sentence 1:', 'Sentence 2:', 'Sentence 3:', 'Sentence 4:', 'Sentence 5:'],
      markScheme: ['2 marks per clear, accurate verb sentence (max 10 marks).'],
      modelAnswer: '1. En la foto hay una playa bonita.\n2. Hace mucho sol y el cielo es azul.\n3. Hay una sombrilla roja y blanca.\n4. Una persona está tomando el sol.\n5. El mar es tranquilo y limpio.',
      shadowB: {
        stimulus: 'Shadow Paper B — Write FIVE Spanish sentences describing the summer holiday photo.',
        subQuestions: ['Sentence 1:', 'Sentence 2:', 'Sentence 3:', 'Sentence 4:', 'Sentence 5:'],
        markScheme: ['2 marks per accurate verb sentence (max 10 marks).'],
        modelAnswer: '1. En la foto veo unas vacaciones de verano.\n2. Hace buen tiempo en la costa.\n3. Alguien está descansando en la arena.\n4. Hay un mar azul detrás de la playa.\n5. Parece un lugar muy relajante.'
      }
    },
    {
      id: 'SP-EN-PH1', topicId: 'environment', photoTopicId: 'environment', tier: 'Foundation', skill: 'Photo (5 Sentences)', marks: 10,
      title: 'Paper 4 Foundation Q1 — Photo Description: Recycling (5 Sentences)',
      prompt: 'Write FIVE short sentences in Spanish describing what is in the photo.',
      stimulus: 'Look closely at the colours and labels on the bins, the tree, and the park setting.',
      subQuestions: ['Sentence 1:', 'Sentence 2:', 'Sentence 3:', 'Sentence 4:', 'Sentence 5:'],
      markScheme: ['2 marks per clear, accurate verb sentence (max 10 marks).'],
      modelAnswer: '1. En la foto hay tres contenedores de reciclaje.\n2. Un contenedor es verde para el vidrio.\n3. El contenedor amarillo es para el plástico.\n4. Hay un árbol grande en el parque.\n5. Es un lugar limpio y ecológico.',
      shadowB: {
        stimulus: 'Shadow Paper B — Write FIVE Spanish sentences about the park and recycling bins in the photo.',
        subQuestions: ['Sentence 1:', 'Sentence 2:', 'Sentence 3:', 'Sentence 4:', 'Sentence 5:'],
        markScheme: ['2 marks per accurate verb sentence (max 10 marks).'],
        modelAnswer: '1. Veo un parque verde en la foto.\n2. Hay contenedores para papel, vidrio y plástico.\n3. El contenedor azul es para el papel.\n4. Hace buen tiempo al aire libre.\n5. Es importante reciclar la basura.'
      }
    },

    // =========================================================================
    // AQA PAPER 4 FOUNDATION Q2 — 50-WORD WRITING (5 BULLETS, 10 MARKS)
    // =========================================================================
    {
      id: 'SP-ID-W50', topicId: 'identity', tier: 'Foundation', skill: 'Writing (50w)', marks: 10,
      title: 'Paper 4 Foundation Q2 — 50-Word Structured Writing (Family & Friends)',
      prompt: 'Write approximately 50 words in Spanish. You MUST write something about ALL FIVE bullet points:\n• tu familia\n• tu mejor amigo / amiga\n• una actividad con amigos\n• tu opinión sobre las mascotas\n• tus planes para el fin de semana',
      stimulus: 'AQA F Q2 tip: Write 1–2 short, accurate sentences per bullet (~10 words each). Present tense is fine, plus one future phrase for the final bullet!',
      subQuestions: [],
      markScheme: [
        'AO2 Communication (5 marks): All 5 bullet points clearly addressed.',
        'AO3 Language (5 marks): Clear verbs, accurate gender/adjective agreement, varied basic vocab.'
      ],
      modelAnswer: 'En mi familia somos cuatro personas y me llevo muy bien con mis padres. Mi mejor amigo se llama Leo y es muy gracioso y amable. Normalmente jugamos al fútbol en el parque los sábados. Me encantan las mascotas porque los perros son fieles. Este fin de semana voy a cenar con mi abuela.',
      shadowB: {
        prompt: 'Write approximately 50 words in Spanish covering ALL FIVE bullet points:\n• con quién vives\n• tu hermano / hermana o primo\n• un buen amigo\n• qué haces con tu familia\n• tus planes para el verano',
        stimulus: 'Write 1–2 clear Spanish sentences per bullet (~50 words total).',
        subQuestions: [],
        markScheme: ['AO2 Communication (5m): All 5 bullets covered.', 'AO3 Language (5m): Accurate verbs & adjectives.'],
        modelAnswer: 'Vivo con mi madre y mi hermana menor en Londres. Mi hermana es habladora pero muy divertida. Un buen amigo siempre escucha y ayuda. Los domingos cocinamos y vemos películas en familia. Este verano voy a visitar a mis tíos en España.'
      }
    },
    {
      id: 'SP-FT-W50', topicId: 'freetime', tier: 'Foundation', skill: 'Writing (50w)', marks: 10,
      title: 'Paper 4 Foundation Q2 — 50-Word Writing (Free Time & Media)',
      prompt: 'Write approximately 50 words in Spanish covering ALL FIVE bullet points:\n• tu deporte favorito\n• la música que escuchas\n• el cine o las series\n• tu móvil\n• qué vas a hacer mañana',
      stimulus: 'AQA F Q2 tip: Tick off all 5 bullets and include simple justified opinions ("porque es divertido").',
      subQuestions: [],
      markScheme: ['AO2 Communication (5m): All 5 bullets covered.', 'AO3 Language (5m): Accurate present & immediate future verbs.'],
      modelAnswer: 'Mi deporte favorito es el tenis porque es emocionante y sano. Escucho música pop todos los días en mi dormitorio. Me encantan las comedias en el cine con mis amigos. Uso mi móvil para mandar mensajes y escuchar pódcasts. Mañana por la tarde voy a nadar en la piscina.',
      shadowB: {
        prompt: 'Write approximately 50 words in Spanish covering ALL FIVE bullet points:\n• tus pasatiempos\n• tu programa o película favorita\n• leer libros o cómics\n• el tiempo libre con amigos\n• tu próximo fin de semana',
        stimulus: 'Write 1–2 clear sentences for each of the 5 bullets.',
        subQuestions: [],
        markScheme: ['AO2 Communication (5m): All 5 bullets addressed.', 'AO3 Language (5m): Accurate verbs & opinions.'],
        modelAnswer: 'Mis pasatiempos son la natación y los videojuegos porque me relajan. Mi película favorita es una comedia española muy graciosa. Prefiero leer cómics en vez de novelas largas. Los sábados quedo con mis amigos en el parque. El próximo fin de semana voy a ir a un concierto.'
      }
    },
    {
      id: 'SP-TR-W50', topicId: 'travel', tier: 'Foundation', skill: 'Writing (50w)', marks: 10,
      title: 'Paper 4 Foundation Q2 — 50-Word Writing (Holidays & Travel)',
      prompt: 'Write approximately 50 words in Spanish covering ALL FIVE bullet points:\n• tu país favorito para vacaciones\n• el transporte\n• el alojamiento\n• las actividades en la playa\n• el tiempo en verano',
      stimulus: 'AQA F Q2 tip: Keep every sentence simple, clear and accurate (~10 words per bullet).',
      subQuestions: [],
      markScheme: ['AO2 Communication (5m): All 5 bullets clearly covered.', 'AO3 Language (5m): Accurate verbs, nouns and weather phrases.'],
      modelAnswer: 'Mi país favorito para vacaciones es España porque es bonito y animado. Normalmente viajo en avión con mi familia porque es rápido. Nos alojamos en un hotel cómodo cerca del mar. En la playa nado, tomo el sol y como helado. En verano siempre hace mucho calor y sol.',
      shadowB: {
        prompt: 'Write approximately 50 words in Spanish covering ALL FIVE bullet points:\n• con quién vas de vacaciones\n• la ciudad o el campo\n• la comida típica\n• los recuerdos que compras\n• tus vacaciones ideales',
        stimulus: 'Cover all 5 bullets clearly in ~50 words of accurate Spanish.',
        subQuestions: [],
        markScheme: ['AO2 Communication (5m): All 5 bullets covered.', 'AO3 Language (5m): Accurate present & conditional/future verbs.'],
        modelAnswer: 'Normalmente voy de vacaciones con mis padres y mi hermano. Prefiero la ciudad porque hay museos y tiendas interesantes. Me encanta probar paella y tapas deliciosas. Siempre compro postales y imanes para mis abuelos. Mis vacaciones ideales serían en México porque quiero practicar español.'
      }
    },

    // =========================================================================
    // AQA PAPER 4 Q3 GRAMMAR & HIGHER GRAMMAR TASKS
    // =========================================================================
    {
      id: 'SP-HE-GR1', topicId: 'health', tier: 'Foundation', skill: 'Grammar', marks: 5,
      title: 'AQA Paper 4 F Q3 Grammar — Health, Me Duele & Reflexives',
      prompt: 'Choose or write the correct Spanish word to complete each sentence accurately.',
      stimulus: '1. Hoy me __________ (duele / duelen) mucho la garganta.\n2. Después de correr, me __________ (duele / duelen) las piernas.\n3. Todos los días yo __________ (acostarse, present) a las diez.\n4. Para estar sano, hay que __________ (beber / bebo) mucha agua.\n5. Ayer mi hermano __________ (comer, preterite) demasiados caramelos.',
      subQuestions: [],
      markScheme: ['1. duele [1] (singular "la garganta")', '2. duelen [1] (plural "las piernas")', '3. me acuesto [1] (o→ue stem change + reflexive)', '4. beber [1] (infinitive after "hay que")', '5. comió [1] (3rd sg. preterite with accent)'],
      modelAnswer: '1. duele · 2. duelen · 3. me acuesto · 4. beber · 5. comió',
      shadowB: {
        stimulus: '1. Hoy me __________ (duele / duelen) la cabeza.\n2. Me __________ (duele / duelen) los oídos cuando hace frío.\n3. Por la mañana yo __________ (despertarse, present) a las siete.\n4. Se debe __________ (dormir / duermo) ocho horas cada noche.\n5. El domingo pasado nosotros __________ (correr, preterite) en el parque.',
        subQuestions: [],
        markScheme: ['1. duele [1]', '2. duelen [1]', '3. me despierto [1]', '4. dormir [1]', '5. corrimos [1]'],
        modelAnswer: '1. duele · 2. duelen · 3. me despierto · 4. dormir · 5. corrimos'
      }
    },
    {
      id: 'SP-ED-GR1', topicId: 'education', tier: 'Higher', skill: 'Grammar', marks: 5,
      title: 'Higher Grammar — Simple Future, Conditional & Irregular Stems',
      prompt: 'Complete each sentence with the correct Simple Future or Conditional form of the verb in brackets.',
      stimulus: '1. El verano que viene yo __________ (hacer, future) prácticas laborales.\n2. Si saco buenas notas, __________ (poder, future, yo) ir a la universidad.\n3. En el futuro, mi hermana __________ (tener, future) un sueldo excelente.\n4. Me __________ (gustar, conditional) estudiar ingeniería en España.\n5. Si tuviera la oportunidad, yo __________ (salir, conditional) al extranjero.',
      subQuestions: [],
      markScheme: ['1. haré [1]', '2. podré [1]', '3. tendrá [1]', '4. gustaría [1]', '5. saldría [1]'],
      modelAnswer: '1. haré · 2. podré · 3. tendrá · 4. gustaría · 5. saldría',
      shadowB: {
        stimulus: '1. El próximo año nosotros __________ (tener, future) exámenes importantes.\n2. Si estudio mucho, __________ (saber, future, yo) hablar español con fluidez.\n3. Mi mejor amigo __________ (poner, future) una empresa propia.\n4. Yo __________ (querer, conditional) trabajar en un hospital.\n5. Mis padres __________ (venir, conditional) a mi graduación.',
        subQuestions: [],
        markScheme: ['1. tendremos [1]', '2. sabré [1]', '3. pondrá [1]', '4. querría [1]', '5. vendrían [1]'],
        modelAnswer: '1. tendremos · 2. sabré · 3. pondrá · 4. querría · 5. vendrían'
      }
    },
    {
      id: 'SP-ME-GR1', topicId: 'media', tier: 'Foundation', skill: 'Grammar', marks: 5,
      title: 'AQA Paper 4 F Q3 Grammar — Technology, Para + Infinitive & Preterite',
      prompt: 'Complete each sentence with the accurate Spanish form.',
      stimulus: '1. Uso mi móvil para __________ (escuchar / escuchando) música.\n2. Ayer yo __________ (descargar, preterite) una aplicación gratuita.\n3. La semana pasada nosotros __________ (ver, preterite) un documental.\n4. Las redes sociales __________ (ser, present) útiles pero peligrosas.\n5. Nunca __________ (compartir, present, yo) mi contraseña en internet.',
      subQuestions: [],
      markScheme: ['1. escuchar [1] (infinitive after "para")', '2. descargué [1] (-gar → gué)', '3. vimos [1]', '4. son [1]', '5. comparto [1]'],
      modelAnswer: '1. escuchar · 2. descargué · 3. vimos · 4. son · 5. comparto',
      shadowB: {
        stimulus: '1. Utilizo mi portátil para __________ (hacer / haciendo) los deberes.\n2. Ayer yo __________ (buscar, preterite) información sobre España.\n3. El domingo pasado ellos __________ (subir, preterite) fotos divertidas.\n4. Mi teléfono __________ (estar, present) sin batería ahora.\n5. Hoy en día muchos jóvenes __________ (usar, present) aplicaciones digitales.',
        subQuestions: [],
        markScheme: ['1. hacer [1]', '2. busqué [1] (-car → qué)', '3. subieron [1]', '4. está [1]', '5. usan [1]'],
        modelAnswer: '1. hacer · 2. busqué · 3. subieron · 4. está · 5. usan'
      }
    },
    {
      id: 'SP-EN-GR1', topicId: 'environment', tier: 'Higher', skill: 'Grammar', marks: 5,
      title: 'Higher Grammar — Present Subjunctive & Environmental Advice',
      prompt: 'Put the verb in brackets into the Present Subjunctive after each impersonal trigger.',
      stimulus: '1. Es imprescindible que nosotros __________ (reciclar) el plástico.\n2. Es importante que los jóvenes __________ (usar) el transporte público.\n3. Es necesario que el gobierno __________ (invertir) en energía solar.\n4. Espero que todos __________ (proteger) el medio ambiente.\n5. Ojalá __________ (haber) menos contaminación en nuestra ciudad.',
      subQuestions: [],
      markScheme: ['1. reciclemos [1]', '2. usen [1]', '3. invierta [1]', '4. protejamos [1] (g→j spelling change!)', '5. haya [1] (irregular subjunctive of haber)'],
      modelAnswer: '1. reciclemos · 2. usen · 3. invierta · 4. protejamos · 5. haya',
      shadowB: {
        stimulus: '1. Es fundamental que todos __________ (ahorrar) agua en casa.\n2. Es necesario que tú __________ (apagar) las luces al salir.\n3. Es importante que la gente __________ (reducir) los residuos.\n4. Espero que nosotros __________ (hacer) más para frenar el cambio climático.\n5. Ojalá __________ (ser) una ciudad más verde en el futuro.',
        subQuestions: [],
        markScheme: ['1. ahorremos [1]', '2. apagues [1] (-gar → gues)', '3. reduzca [1] (c→zc)', '4. hagamos [1]', '5. sea [1]'],
        modelAnswer: '1. ahorremos · 2. apagues · 3. reduzca · 4. hagamos · 5. sea'
      }
    },

    // =========================================================================
    // AQA PAPER 3B (Es->En) & PAPER 4 (En->Es) TRANSLATIONS
    // =========================================================================
    {
      id: 'SP-ID-TR2', topicId: 'identity', tier: 'Foundation', skill: 'Translation (Es→En)', marks: 5,
      title: 'Paper 3B Translation into English — Relationships (Foundation)',
      prompt: 'Translate the following Spanish sentences accurately into English.',
      stimulus: '1. Vivo con mis padres y mi hermano pequeño.\n2. Mi mejor amiga es simpática y siempre me escucha.\n3. A veces discuto con mi primo porque es egoísta.\n4. Ayer comimos juntos en un restaurante.\n5. El año que viene voy a visitar a mis abuelos.',
      subQuestions: [],
      markScheme: [
        '1. I live with my parents and my little/younger brother [1].',
        '2. My best friend (f) is nice/friendly and always listens to me [1].',
        '3. Sometimes I argue with my cousin because he is selfish [1].',
        '4. Yesterday we ate together in a restaurant [1].',
        '5. Next year I am going to visit my grandparents [1].'
      ],
      modelAnswer: '1. I live with my parents and my little brother.\n2. My best friend is friendly and always listens to me.\n3. Sometimes I argue with my cousin because he is selfish.\n4. Yesterday we ate together in a restaurant.\n5. Next year I am going to visit my grandparents.',
      shadowB: {
        stimulus: '1. Tengo dos hermanas mayores y un perro.\n2. Mi abuelo es muy gracioso y trabajador.\n3. Nunca me peleo con mi madre porque es paciente.\n4. El sábado pasado fuimos al parque juntos.\n5. En el futuro me gustaría tener una familia.',
        subQuestions: [],
        markScheme: [
          '1. I have two older sisters and a dog [1].',
          '2. My grandfather is very funny and hard-working [1].',
          '3. I never fight/argue with my mother because she is patient [1].',
          '4. Last Saturday we went to the park together [1].',
          '5. In the future I would like to have a family [1].'
        ],
        modelAnswer: '1. I have two older sisters and a dog.\n2. My grandfather is very funny and hard-working.\n3. I never fight with my mother because she is patient.\n4. Last Saturday we went to the park together.\n5. In the future I would like to have a family.'
      }
    },
    {
      id: 'SP-CE-TR1', topicId: 'celebrity', tier: 'Higher', skill: 'Translation (En→Es)', marks: 10,
      title: 'Paper 4 Higher Q1 Translation — Celebrity Culture (50+ Words)',
      prompt: 'Translate the following passage into accurate Spanish.',
      stimulus: 'Nowadays many young people follow famous singers and footballers on social media. The best thing about fame is that celebrities can raise money for good causes. Last month I saw an interesting interview with a Spanish actor. However, I would never like to be famous because I would lose my privacy.',
      subQuestions: [],
      markScheme: [
        'Hoy en día / Actualmente muchos jóvenes siguen a cantantes y futbolistas famosos en las redes sociales [2].',
        'Lo mejor de la fama es que los famosos pueden recaudar fondos / dinero para buenas causas [3].',
        'El mes pasado vi una entrevista interesante con un actor español [2].',
        'Sin embargo, nunca me gustaría ser famoso/a porque perdería mi privacidad [3].'
      ],
      modelAnswer: 'Hoy en día muchos jóvenes siguen a cantantes y futbolistas famosos en las redes sociales. Lo mejor de la fama es que los famosos pueden recaudar fondos para buenas causas. El mes pasado vi una entrevista interesante con un actor español. Sin embargo, nunca me gustaría ser famoso porque perdería mi privacidad.',
      shadowB: {
        stimulus: 'I admire athletes who work hard and inspire young people. The worst thing about celebrity culture is that the press criticises every mistake. Yesterday I watched a documentary about my favourite tennis player. If I were famous, I would donate money to local schools and hospitals.',
        subQuestions: [],
        markScheme: [
          'Admiro a los deportistas que trabajan duro e inspiran a los jóvenes [2].',
          'Lo peor de la cultura de los famosos es que la prensa critica cada error [3].',
          'Ayer vi un documental sobre mi tenista favorito/a [2].',
          'Si fuera famoso/a, donaría dinero a colegios y hospitales locales [3].'
        ],
        modelAnswer: 'Admiro a los deportistas que trabajan duro e inspiran a los jóvenes. Lo peor de la cultura de los famosos es que la prensa critica cada error. Ayer vi un documental sobre mi tenista favorito. Si fuera famoso, donaría dinero a colegios y hospitales locales.'
      }
    },
    {
      id: 'SP-ME-TR1', topicId: 'media', tier: 'Foundation', skill: 'Translation (En→Es)', marks: 10,
      title: 'Paper 4 Foundation Q4 Translation — Media & Technology',
      prompt: 'Translate the five English sentences into accurate Spanish.',
      stimulus: '1. I use my mobile phone every day.\n2. Internet is useful for doing homework.\n3. Yesterday I listened to Spanish music on my tablet.\n4. Social media can be dangerous.\n5. Tomorrow I am going to watch a film online.',
      subQuestions: [],
      markScheme: [
        '1. Uso / Utilizo mi teléfono móvil todos los días [2].',
        '2. Internet es útil para hacer los deberes [2].',
        '3. Ayer escuché música española en mi tableta [2].',
        '4. Las redes sociales pueden ser peligrosas [2].',
        '5. Mañana voy a ver una película en línea / por internet [2].'
      ],
      modelAnswer: '1. Uso mi teléfono móvil todos los días.\n2. Internet es útil para hacer los deberes.\n3. Ayer escuché música española en mi tableta.\n4. Las redes sociales pueden ser peligrosas.\n5. Mañana voy a ver una película por internet.',
      shadowB: {
        stimulus: '1. I have a new laptop in my bedroom.\n2. I send messages to my friends after school.\n3. Last weekend I downloaded a free app.\n4. I never share my password online.\n5. Tonight I am going to talk to my cousin by video call.',
        subQuestions: [],
        markScheme: [
          '1. Tengo un portátil nuevo en mi dormitorio [2].',
          '2. Mando / Envío mensajes a mis amigos después del instituto [2].',
          '3. El fin de semana pasado descargué una aplicación gratuita [2].',
          '4. Nunca comparto mi contraseña en línea / por internet [2].',
          '5. Esta noche voy a hablar con mi primo/a por videollamada [2].'
        ],
        modelAnswer: '1. Tengo un portátil nuevo en mi dormitorio.\n2. Mando mensajes a mis amigos después del instituto.\n3. El fin de semana pasado descargué una aplicación gratuita.\n4. Nunca comparto mi contraseña en internet.\n5. Esta noche voy a hablar con mi primo por videollamada.'
      }
    },
    {
      id: 'SP-FE-TR2', topicId: 'festivals', tier: 'Higher', skill: 'Translation (Es→En)', marks: 10,
      title: 'Paper 3B Higher Translation into English — Traditions & Culture',
      prompt: 'Translate this Higher-tier Spanish passage accurately into English.',
      stimulus: 'Las fiestas tradicionales son una parte fundamental de la cultura hispana porque unen a toda la comunidad. El año pasado asistí a Las Fallas en Valencia y me impresionaron las esculturas gigantes y los fuegos artificiales. Sin embargo, las calles estaban tan abarrotadas que apenas pude caminar. Me encantaría volver el año que viene.',
      subQuestions: [],
      markScheme: [
        'Traditional festivals are a fundamental part of Hispanic culture [2] because they unite the whole community [2].',
        'Last year I attended Las Fallas in Valencia [2] and I was impressed by the giant sculptures and the fireworks [1].',
        'However, the streets were so packed/overcrowded that I could hardly walk [2].',
        'I would love to return / go back next year [1].'
      ],
      modelAnswer: 'Traditional festivals are a fundamental part of Hispanic culture because they unite the whole community. Last year I attended Las Fallas in Valencia and I was impressed by the giant sculptures and the fireworks. However, the streets were so overcrowded that I could hardly walk. I would love to return next year.',
      shadowB: {
        stimulus: 'En México el Día de los Muertos no es una celebración triste, sino una fiesta alegre llena de música y flores. Las familias decoran ofrendas con velas para recordar a sus antepasados. El año pasado aprendimos sobre esta costumbre en clase y fue fascinante. Sin duda, merece la pena conocer otras culturas.',
        subQuestions: [],
        markScheme: [
          'In Mexico, Day of the Dead is not a sad celebration, but rather a joyful festival full of music and flowers [3].',
          'Families decorate altars/offerings with candles to remember their ancestors [3].',
          'Last year we learnt about this custom in class and it was fascinating [2].',
          'Without a doubt, it is worth getting to know other cultures [2].'
        ],
        modelAnswer: 'In Mexico, Day of the Dead is not a sad celebration, but rather a joyful festival full of music and flowers. Families decorate altars with candles to remember their ancestors. Last year we learnt about this custom in class and it was fascinating. Without a doubt, it is worth getting to know other cultures.'
      }
    },

    // =========================================================================
    // AQA PAPER 4 HIGHER Q3 — 150-WORD OPEN-ENDED WRITING (25 MARKS)
    // =========================================================================
    {
      id: 'SP-ED-W150', topicId: 'education', tier: 'Higher', skill: 'Writing (150w)', marks: 25,
      title: 'Paper 4 Higher Q3 — 150-Word Open-Ended Writing (Education & Future Work)',
      prompt: 'Write approximately 150 words in Spanish. Respond to BOTH compulsory bullet points with developed arguments, justified opinions, and 3+ time frames:\n• Tu experiencia en el instituto y qué cambiarías si fueras el director / la directora.\n• La importancia de los estudios y los idiomas para tu futuro profesional.',
      stimulus: 'Grade 8–9 Checklist: Imperfect vs Present contrast, "Si + imperfect subjunctive + conditional" (Si fuera director, cambiaría...), Present Subjunctive (Es fundamental que...), and rich idioms (abrir puertas, valer la pena, lo cual).',
      subQuestions: [],
      markScheme: [
        'AO2 Communication & Content (15 marks): Full, convincing response to both bullets; developed justifications, balanced views, vivid detail.',
        'AO3 Linguistic Knowledge & Accuracy (10 marks): Wide range of complex structures (imperfect subjunctive, present subjunctive, lo + adj, passive/impersonal), accurate verb forms across 3+ time frames.'
      ],
      modelAnswer: 'Llevo cinco años en mi instituto y, aunque a veces las normas son demasiado estrictas, en general mi experiencia ha sido sumamente positiva. Cuando empecé en el séptimo año, me costaba adaptarme y los exámenes me ponían nervioso; sin embargo, hoy en día valoro muchísimo el apoyo de mis profesores y las instalaciones modernas. Si yo fuera director, eliminaría la obligación de llevar corbata en verano y fomentaría aún más los intercambios escolares en el extranjero, ya que aprender fuera del aula resulta inolvidable.\n\nDe cara al futuro, estoy convencido de que estudiar idiomas extranjeros abre muchísimas puertas en un mundo laboral cada vez más competitivo. Si apruebo mis exámenes este verano con buenas notas, cursaré el bachillerato y luego me gustaría estudiar medicina o hacer prácticas en una empresa internacional. Aunque la universidad será exigente y costosa, creo que el esfuerzo valdrá la pena. En definitiva, es imprescindible que los jóvenes aprovechemos las oportunidades educativas para alcanzar un trabajo gratificante.',
      shadowB: {
        prompt: 'Write approximately 150 words in Spanish responding to BOTH bullet points:\n• Las ventajas y desventajas de ir a la universidad frente a hacer un aprendizaje.\n• Una experiencia educativa o laboral memorable del pasado y tus ambiciones futuras.',
        stimulus: 'Aim for ~150 words across 2 rich paragraphs with 3+ time frames and Grade 8–9 structures.',
        subQuestions: [],
        markScheme: ['AO2 Communication (15m): Both bullets fully developed.', 'AO3 Accuracy & Complexity (10m): Subjunctive, si clauses, varied tenses.'],
        modelAnswer: 'Hoy en día los jóvenes tienen muchas opciones después de los dieciséis años. Por un lado, ir a la universidad permite obtener un título reconocido y vivir de manera independiente; por otro lado, las matrículas son caras y muchos graduados terminan con deudas. En cambio, un aprendizaje ofrece experiencia práctica y un sueldo desde el primer día, lo cual resulta sumamente atractivo.\n\nEl trimestre pasado hice una semana de prácticas laborales en una oficina de ingeniería y fue una experiencia reveladora. Aunque las jornadas eran largas y agotadoras, aprendí a trabajar en equipo y los compañeros fueron muy acogedores. Si consigo buenas notas en junio, estudiaré ciencias y español en el bachillerato antes de decidir mi camino definitivo. Es fundamental que elijamos una carrera que nos apasione y no solo por el dinero.'
      }
    },
    {
      id: 'SP-TR-W150', topicId: 'travel', tier: 'Higher', skill: 'Writing (150w)', marks: 25,
      title: 'Paper 4 Higher Q3 — 150-Word Open-Ended Writing (Travel & Tourism)',
      prompt: 'Write approximately 150 words in Spanish responding to BOTH bullet points:\n• Un viaje memorable que hiciste en el pasado (aspectos positivos y negativos).\n• El impacto del turismo en las ciudades españolas y cómo serían tus vacaciones ideales.',
      stimulus: 'Grade 8–9 Checklist: Preterite vs Imperfect narrative, balanced argument on tourism, "Si tuviera / pudiera + conditional", and Present Subjunctive.',
      subQuestions: [],
      markScheme: [
        'AO2 Communication (15m): Developed narrative + balanced analysis of tourism impact + ideal holiday.',
        'AO3 Linguistic Complexity & Accuracy (10m): Accurate narrative tenses, conditional si clauses, rich topic vocabulary.'
      ],
      modelAnswer: 'El verano pasado viajé a Andalucía con mi familia y fue un viaje verdaderamente inolvidable. Nos alojamos en un hotel acogedor cerca de la costa donde el personal era muy atento y la gastronomía era exquisita; probamos gazpacho y paella auténtica casi cada noche. Sin embargo, no todo fue perfecto: el segundo día perdí mi cartera en el autobús y hacía tanto calor que apenas pudimos caminar por la tarde. A pesar de aquel contratiempo, lo pasamos bomba.\n\nPor otro lado, el turismo masivo tiene tanto ventajas como desventajas. Por un lado, crea muchos empleos y ayuda a la economía local; por otro lado, los centros históricos están cada vez más abarrotados y la contaminación aumenta. Por eso, es imprescindible que fomentemos el turismo sostenible. Si pudiera elegir cualquier destino en el futuro, viajaría a Costa Rica para explorar la selva, respetar la naturaleza y practicar español con la gente local.',
      shadowB: {
        prompt: 'Write approximately 150 words in Spanish responding to BOTH bullet points:\n• Por qué prefieres las vacaciones de aventura, de ciudad o de playa (con ejemplos pasados).\n• Cómo cambiará el turismo en el futuro para proteger el medio ambiente.',
        stimulus: 'Write 2 developed paragraphs (~150 words) combining 4 tenses and Higher structures.',
        subQuestions: [],
        markScheme: ['AO2 Communication (15m): Both bullets deeply explored.', 'AO3 Accuracy & Complexity (10m): 4+ tenses, subjunctive & idioms.'],
        modelAnswer: 'Aunque cuando era niño prefería pasar todo el día tomando el sol en la playa, ahora me apasionan las vacaciones culturales y activas porque odio aburrirme. Hace dos años visité Barcelona en tren con mis padres; recorrimos el barrio antiguo a pie, descubrimos arquitectura impresionante y asistimos a un espectáculo de música en directo. Aunque el albergue era un poco ruidoso, aquella experiencia me enseñó muchísimo más que unas vacaciones típicas.\n\nDe cara al futuro, creo que el turismo tendrá que cambiar radicalmente debido al cambio climático. Viajar en avión genera demasiados gases de efecto invernadero, por lo que deberíamos elegir el tren siempre que sea posible y alojarnos en hoteles ecológicos. Es fundamental que los turistas respetemos las costumbres locales y no dejemos basura en las playas. Si todos viajáramos de forma más responsable, protegeríamos los paisajes más bonitos del planeta.'
      }
    },
    {
      id: 'SP-HE-WR1', topicId: 'health', tier: 'Higher', skill: 'Writing (90w)', marks: 15,
      title: 'AQA Paper 4 Overlap Writing — Healthy Living (90 words)',
      prompt: 'Write approximately 90 words in Spanish. Respond to all three bullet points:\n• Qué haces normalmente para mantenerte en forma.\n• Cómo era tu estilo de vida cuando eras más joven.\n• Qué consejos darías para llevar una vida sana en el futuro.',
      stimulus: 'Exam tip: Cover all 3 bullets across Present, Imperfect and Conditional/Subjunctive.',
      subQuestions: [],
      markScheme: [
        'AO2 Communication (10m): All 3 bullets developed across 3 time frames.',
        'AO3 Language & Accuracy (5m): Accurate present, imperfect and conditional/subjunctive forms.'
      ],
      modelAnswer: 'Hoy en día intento llevar una vida equilibrada: suelo correr por el parque tres veces por semana y bebo mucha agua. Cuando era más joven, comía demasiada comida rápida y apenas hacía ejercicio, así que siempre estaba cansado. Sin embargo, este año he cambiado mis hábitos y me siento con mucha más energía. En el futuro, recomendaría dormir al menos ocho horas cada noche; es fundamental que cuidemos tanto la salud física como la salud mental.',
      shadowB: {
        prompt: 'Write approximately 90 words in Spanish covering all three bullet points:\n• Qué comes y bebes en un día normal.\n• Una actividad deportiva que hiciste recientemente.\n• Qué hábito te gustaría cambiar el próximo año.',
        stimulus: 'Include Present, Preterite and Conditional/Future with justified opinions.',
        subQuestions: [],
        markScheme: ['AO2 Communication (10m): All 3 bullets clearly answered.', 'AO3 Accuracy (5m): 3 accurate time frames.'],
        modelAnswer: 'En un día normal desayuno fruta con yogur y ceno pescado o pollo con verduras porque me gusta cocinar comida fresca. El sábado pasado participé en una carrera benéfica de cinco kilómetros con mi instituto; fue agotador pero muy gratificante. El año que viene me gustaría acostarme más temprano y dejar de usar el móvil en la cama porque es importante que descansemos bien para evitar el estrés.'
      }
    }
  ];

  return Object.freeze({ EXTRA_QUESTIONS });
})();
