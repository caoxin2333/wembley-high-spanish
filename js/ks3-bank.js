/* Wembley High Spanish — KS3 (Years 7 & 8) Tense-Strict Worksheet Bank
 * Mapped 1:1 to WHTC 2026–27 SPANISH_Curriculum-Map-26-27.pdf half terms (Y7 HT1–HT6 & Y8 HT1–HT6).
 * Strictly obeys the taught tenses for each half term so KS3 pupils never encounter untaught grammar. */
'use strict';

window.SPANISH_KS3_BANK = (() => {
  const KS3_QUESTIONS = [
    // === YEAR 7 ===
    {
      id: 'KS3-Y7-HT1-RD', topicId: 'identity', ks3Track: 'y7', ks3Ht: 1, tier: 'Foundation', skill: 'Reading', marks: 4,
      title: 'Year 7 HT1 Reading — Family, Descriptions & Opinions (Present Tense)',
      prompt: 'Read Sofía’s profile about her family and answer the questions in English.',
      stimulus: '«¡Hola! Me llamo Sofía y tengo doce años. Vivo con mis padres, mi hermano mayor Mateo y mi gato pequeño. Mi padre es alto y muy gracioso, pero mi hermano es a veces ruidoso. Me gusta mucho mi perro… ¡perdón, mi gato! Es blanco y negro y muy tranquilo.»',
      subQuestions: [
        'How old is Sofía? (1 mark)',
        'Give two adjectives Sofía uses to describe her father. (2 marks)',
        'What pet does Sofía have, and what colours is it? (1 mark)'
      ],
      markScheme: [
        '12 years old [1].',
        'Tall [1] and very funny [1].',
        'A (small) black and white cat [1]. (Distractor trap: she corrects herself from "perro" to "gato"!)'
      ],
      modelAnswer: '1. Twelve years old.\n2. Tall and very funny.\n3. A black and white cat.',
      shadowB: {
        stimulus: '«¡Hola! Me llamo Lucas y tengo once años. Vivo con mi madre, mi hermana menor Elena y mis dos perros. Mi madre es simpática y trabajadora, aunque mi hermana es bastante habladora. Mis perros son marrones, pequeños y muy divertidos.»',
        subQuestions: [
          'How old is Lucas? (1 mark)',
          'Give two adjectives Lucas uses to describe his mother. (2 marks)',
          'Describe his pets (give two details). (1 mark)'
        ],
        markScheme: [
          '11 years old [1].',
          'Nice/friendly [1] and hard-working [1].',
          'Two brown / small / fun dogs [1].'
        ],
        modelAnswer: '1. Eleven years old.\n2. Friendly and hard-working.\n3. Two small, fun brown dogs.'
      }
    },
    {
      id: 'KS3-Y7-HT1-GR', topicId: 'identity', ks3Track: 'y7', ks3Ht: 1, tier: 'Foundation', skill: 'Grammar', marks: 5,
      title: 'Year 7 HT1 Grammar — Ser, Tener & Adjective Agreement (Present Only)',
      prompt: 'Fill in each gap using the correct present-tense verb or adjective ending.',
      stimulus: '1. Yo __________ (tener) trece años y dos hermanas.\n2. Mi madre __________ (ser) muy simpática y amable.\n3. Mi hermana menor es muy __________ (divertido).\n4. Nosotros __________ (vivir) en Londres con mis abuelos.\n5. Mis primos son bastante __________ (alto).',
      subQuestions: [],
      markScheme: ['1. tengo [1]', '2. es [1]', '3. divertida [1] (feminine singular)', '4. vivimos [1]', '5. altos [1] (masculine plural)'],
      modelAnswer: '1. tengo · 2. es · 3. divertida · 4. vivimos · 5. altos',
      shadowB: {
        stimulus: '1. Tú __________ (tener) el pelo castaño y los ojos verdes.\n2. Mi padre __________ (ser) trabajador y paciente.\n3. Mi abuela es muy __________ (generoso).\n4. Mis amigos y yo __________ (hablar) español en clase.\n5. Mis hermanas son bastante __________ (ruidoso).',
        subQuestions: [],
        markScheme: ['1. tienes [1]', '2. es [1]', '3. generosa [1]', '4. hablamos [1]', '5. ruidosas [1]'],
        modelAnswer: '1. tienes · 2. es · 3. generosa · 4. hablamos · 5. ruidosas'
      }
    },
    {
      id: 'KS3-Y7-HT2-RD', topicId: 'environment', ks3Track: 'y7', ks3Ht: 2, tier: 'Foundation', skill: 'Reading', marks: 4,
      title: 'Year 7 HT2 Reading — My House, Prepositions & Chores (Present Only)',
      prompt: 'Read Hugo’s description of his home and chores. Answer in English.',
      stimulus: '«Vivo en una casa moderna en las afueras de la ciudad. Abajo hay una cocina grande y un salón cómodo. En mi dormitorio, la cama está al lado de la ventana y el armario está enfrente de la puerta. Los sábados ayudo en casa: ordeno mi dormitorio y pongo la mesa, pero no me gusta lavar los platos.»',
      subQuestions: [
        'Where is Hugo’s house located? (1 mark)',
        'Where is the bed in his bedroom? (1 mark)',
        'Give one chore Hugo does on Saturdays. (1 mark)',
        'Which chore does he dislike? (1 mark)'
      ],
      markScheme: [
        'On the outskirts of the city / in the suburbs [1].',
        'Next to the window [1].',
        'Tidies his bedroom / sets the table [1].',
        'Washing the dishes / doing the washing-up [1].'
      ],
      modelAnswer: '1. On the outskirts of the city.\n2. Next to the window.\n3. He tidies his bedroom (or: sets the table).\n4. Washing the dishes.',
      shadowB: {
        stimulus: '«Vivo en un piso pequeño pero muy bonito en el centro. Tiene dos dormitorios, un cuarto de baño y una cocina luminosa. En mi dormitorio, la mesa está delante de la ventana y mis libros están encima de la silla. En casa saco la basura todos los días y cocino con mi padre, pero odio planchar.»',
        subQuestions: [
          'What type of home does the writer live in, and where? (1 mark)',
          'Where are the writer’s books? (1 mark)',
          'Give one chore the writer does at home. (1 mark)',
          'Which chore does the writer hate? (1 mark)'
        ],
        markScheme: [
          'A small flat in the centre [1].',
          'On top of the chair [1].',
          'Takes out the rubbish / cooks with their dad [1].',
          'Ironing [1].'
        ],
        modelAnswer: '1. A small flat in the centre.\n2. On top of the chair.\n3. Takes out the rubbish (or: cooks with dad).\n4. Ironing.'
      }
    },
    {
      id: 'KS3-Y7-HT3-TR', topicId: 'environment', ks3Track: 'y7', ks3Ht: 3, tier: 'Foundation', skill: 'Translation (En→Es)', marks: 6,
      title: 'Year 7 HT3 Translation — My Town & Immediate Future (Present + Ir + a)',
      prompt: 'Translate these sentences into Spanish using the Present tense and the Immediate Future (ir + a + infinitive).',
      stimulus: '1. In my town there is a big park and two supermarkets.\n2. You can go swimming at the sports centre.\n3. In the future I am going to live in Spain.',
      subQuestions: [],
      markScheme: [
        'En mi pueblo / ciudad hay un parque grande y dos supermercados [2].',
        'Se puede nadar / ir a nadar en el polideportivo [2].',
        'En el futuro voy a vivir en España [2].'
      ],
      modelAnswer: '1. En mi pueblo hay un parque grande y dos supermercados.\n2. Se puede nadar en el polideportivo.\n3. En el futuro voy a vivir en España.',
      shadowB: {
        stimulus: '1. In my neighbourhood there is a modern cinema and a library.\n2. You can go shopping in the town centre.\n3. Next year my family is going to visit Madrid.',
        subQuestions: [],
        markScheme: [
          'En mi barrio hay un cine moderno y una biblioteca [2].',
          'Se puede ir de compras en el centro [2].',
          'El año que viene mi familia va a visitar Madrid [2].'
        ],
        modelAnswer: '1. En mi barrio hay un cine moderno y una biblioteca.\n2. Se puede ir de compras en el centro.\n3. El año que viene mi familia va a visitar Madrid.'
      }
    },
    {
      id: 'KS3-Y7-HT4-RD', topicId: 'freetime', ks3Track: 'y7', ks3Ht: 4, tier: 'Foundation', skill: 'Reading', marks: 4,
      title: 'Year 7 HT4 Reading — Free Time (Present & Preterite)',
      prompt: 'Read Mateo’s message about his hobbies and last weekend. Answer in English.',
      stimulus: '«En mi tiempo libre normalmente escucho música pop y juego al tenis con mi hermana porque es muy divertido. Sin embargo, el sábado pasado llovió todo el día, así que jugué a los videojuegos en casa y comí palomitas. El domingo bailé en la fiesta de mi primo y lo pasé genial.»',
      subQuestions: [
        'What two things does Mateo normally do in his free time? (2 marks)',
        'Why did he stay inside on Saturday? (1 mark)',
        'What did he do on Sunday? (1 mark)'
      ],
      markScheme: [
        'Listens to pop music [1] and plays tennis with his sister [1].',
        'It rained all day [1].',
        'He danced at his cousin’s party [1].'
      ],
      modelAnswer: '1. He listens to pop music and plays tennis with his sister.\n2. It rained all day.\n3. He danced at his cousin’s party.',
      shadowB: {
        stimulus: '«Todos los días leo cómics y monto en bici en el parque porque es relajante. El fin de semana pasado hizo sol, así que jugué al fútbol con mis amigos y nadé en la piscina. Por la noche vi una comedia con mis padres.»',
        subQuestions: [
          'What two things does the writer do every day? (2 marks)',
          'What was the weather like last weekend? (1 mark)',
          'What did the writer watch in the evening? (1 mark)'
        ],
        markScheme: [
          'Reads comics [1] and rides a bike in the park [1].',
          'It was sunny [1].',
          'A comedy (with their parents) [1].'
        ],
        modelAnswer: '1. Reads comics and rides a bike in the park.\n2. It was sunny.\n3. A comedy with their parents.'
      }
    },
    {
      id: 'KS3-Y7-HT5-WR', topicId: 'education', ks3Track: 'y7', ks3Ht: 5, tier: 'Foundation', skill: 'Writing (50w)', marks: 10,
      title: 'Year 7 HT5 Writing — School & A Memorable Trip (Present + Preterite)',
      prompt: 'Write around 50 words in Spanish about your school and a school trip. Include:\n• Your favourite subject and why (Present)\n• Your opinion on your teachers or uniform (Present)\n• Where you went on a school trip and one activity you did (Preterite)',
      stimulus: 'Support bank: Mi asignatura favorita es… porque… · El uniforme es… · El mes pasado fui a… · Visité / Comí / Saqué fotos… · ¡Fue genial!',
      subQuestions: [],
      markScheme: [
        'Communication (6 marks): Covers all 3 prompts clearly with justified opinions.',
        'Language & Accuracy (4 marks): Accurate present tense opinions and accurate preterite forms (fui, visité, comí, fue).'
      ],
      modelAnswer: 'En mi instituto mi asignatura favorita es el español porque es muy útil y la profesora es simpática. No me gusta el uniforme porque es incómodo. El trimestre pasado fui de excursión a un museo en Londres con mi clase. Vimos cuadros famosos y comimos bocadillos en el parque. ¡Fue un día fantástico!',
      shadowB: {
        prompt: 'Write around 50 words in Spanish about your school day and a special day at school. Include:\n• Two subjects you study and one opinion (Present)\n• What facilities your school has (Present)\n• What you did yesterday at school (Preterite)',
        stimulus: 'Support bank: Estudio… · Me encanta / Odio… · En mi instituto hay… · Ayer tuve… · Jugué / Hablé / Estudié…',
        subQuestions: [],
        markScheme: [
          'Communication (6 marks): Covers all 3 prompts clearly.',
          'Language & Accuracy (4 marks): Accurate present + preterite verbs and connectives.'
        ],
        modelAnswer: 'Estudio muchas asignaturas en mi colegio. Me encanta la música porque es creativa, pero odio las matemáticas porque son difíciles. Mi instituto tiene una biblioteca moderna y un polideportivo grande. Ayer tuve clase de ciencias, estudié vocabulario en español y jugué al baloncesto con mis amigos en el patio.'
      }
    },
    {
      id: 'KS3-Y7-HT6-LS', topicId: 'celebrity', ks3Track: 'y7', ks3Ht: 6, tier: 'Foundation', skill: 'Listening', marks: 4,
      title: 'Year 7 HT6 Listening — Hispanic Celebrities (3 Time Frames)',
      prompt: 'Listen to the Spanish audio twice and answer the questions in English.',
      stimulus: 'Audio task — play in class or click 🔊 Play Audio below. Focus on present, preterite and immediate future time markers.',
      audioScript: '«Admiro mucho a Rosalía, una cantante española muy famosa y creativa. Normalmente escucho sus canciones cuando hago mis deberes. El año pasado asistí a su concierto en Madrid con mi hermana mayor y bailamos toda la noche. El próximo mes voy a comprar su nuevo álbum.»',
      subQuestions: [
        'Give one adjective used to describe Rosalía. (1 mark)',
        'When does the speaker normally listen to her songs? (1 mark)',
        'What did the speaker do at the concert in Madrid last year? (1 mark)',
        'What is the speaker going to buy next month? (1 mark)'
      ],
      markScheme: [
        'Very famous / creative [1].',
        'When doing homework [1].',
        'Danced all night (with their older sister) [1].',
        'Her new album [1].'
      ],
      modelAnswer: '1. Famous / creative.\n2. When doing homework.\n3. Danced all night.\n4. Her new album.',
      shadowB: {
        audioScript: '«Mi ídolo es Carlos Alcaraz porque es un tenista español muy trabajador y humilde. Cada sábado juego al tenis en el parque con mi padre. El verano pasado vi un partido increíble en la televisión y gané un torneo escolar. El año que viene voy a entrenar tres veces por semana.»',
        subQuestions: [
          'Give one adjective used to describe Carlos Alcaraz. (1 mark)',
          'Who does the speaker play tennis with every Saturday? (1 mark)',
          'What did the speaker win last summer? (1 mark)',
          'What is the speaker going to do next year? (1 mark)'
        ],
        markScheme: [
          'Hard-working / humble [1].',
          'Their father / dad [1].',
          'A school tournament [1].',
          'Train three times a week [1].'
        ],
        modelAnswer: '1. Hard-working / humble.\n2. Their dad.\n3. A school tournament.\n4. Train three times a week.'
      }
    },

    // === YEAR 8 ===
    {
      id: 'KS3-Y8-HT1-RD', topicId: 'travel', ks3Track: 'y8', ks3Ht: 1, tier: 'Foundation', skill: 'Reading', marks: 4,
      title: 'Year 8 HT1 Reading — Usual Holidays vs Last Summer (Present & Preterite)',
      prompt: 'Read Carla’s holiday postcard and answer in English.',
      stimulus: '«Normalmente voy de vacaciones a la costa de Inglaterra en coche con mis padres, pero el verano pasado fuimos a Alicante en avión. Nos alojamos en un hotel con piscina cerca de la playa. Todos los días nadé en el mar y comí paella deliciosa, aunque el último día hizo viento y perdí mis gafas de sol.»',
      subQuestions: [
        'How does Carla normally travel on holiday? (1 mark)',
        'Where did she stay in Alicante? (1 mark)',
        'Give one activity she did every day. (1 mark)',
        'What went wrong on the last day? (1 mark)'
      ],
      markScheme: [
        'By car [1].',
        'In a hotel with a swimming pool near the beach [1].',
        'Swam in the sea / ate delicious paella [1].',
        'It was windy / she lost her sunglasses [1].'
      ],
      modelAnswer: '1. By car.\n2. In a hotel with a pool near the beach.\n3. Swam in the sea (or: ate paella).\n4. She lost her sunglasses (and it was windy).',
      shadowB: {
        stimulus: '«Por lo general paso las vacaciones en el campo con mis abuelos, pero en agosto viajé a Barcelona en tren con mi familia. Visitamos monumentos históricos y compramos recuerdos en el centro. Me encantó la ciudad, pero el hotel era ruidoso y un día llovió muchísimo.»',
        subQuestions: [
          'Who does the writer usually spend holidays with? (1 mark)',
          'How did the writer travel to Barcelona? (1 mark)',
          'Give one activity they did in Barcelona. (1 mark)',
          'Give one negative detail from the trip. (1 mark)'
        ],
        markScheme: [
          'Their grandparents [1].',
          'By train [1].',
          'Visited historic monuments / bought souvenirs [1].',
          'The hotel was noisy / it rained heavily one day [1].'
        ],
        modelAnswer: '1. Their grandparents.\n2. By train.\n3. Visited historic monuments (or: bought souvenirs).\n4. The hotel was noisy (or: it rained heavily).'
      }
    },
    {
      id: 'KS3-Y8-HT2-GR', topicId: 'environment', ks3Track: 'y8', ks3Ht: 2, tier: 'Foundation', skill: 'Grammar', marks: 5,
      title: 'Year 8 HT2 Grammar — Protecting the Planet (Present, Conditional & Imperative)',
      prompt: 'Complete the eco-advice sentences using Present, Conditional (debería/sería) or the tú Imperative.',
      stimulus: '1. En casa nosotros __________ (reciclar, present) el plástico y el vidrio.\n2. El gobierno __________ (deber, conditional) invertir en autobuses eléctricos.\n3. ¡__________ (apagar, tú imperative) las luces al salir de tu dormitorio!\n4. ¡__________ (hacer, tú imperative) más para proteger el planeta!\n5. Una ciudad sin humo __________ (ser, conditional) mucho más limpia.',
      subQuestions: [],
      markScheme: ['1. reciclamos [1]', '2. debería [1]', '3. Apaga [1]', '4. Haz [1] (irregular tú imperative!)', '5. sería [1]'],
      modelAnswer: '1. reciclamos · 2. debería · 3. Apaga · 4. Haz · 5. sería',
      shadowB: {
        stimulus: '1. Yo siempre __________ (ahorrar, present) agua cuando me ducho.\n2. Todos los jóvenes __________ (deber, conditional) ir andando al instituto.\n3. ¡__________ (reciclar, tú imperative) las botellas de plástico cada día!\n4. ¡__________ (poner, tú imperative) la basura en el contenedor correcto!\n5. Plantar más árboles __________ (ser, conditional) fantástico para el barrio.',
        subQuestions: [],
        markScheme: ['1. ahorro [1]', '2. deberían [1]', '3. Recicla [1]', '4. Pon [1] (irregular tú imperative!)', '5. sería [1]'],
        modelAnswer: '1. ahorro · 2. deberían · 3. Recicla · 4. Pon · 5. sería'
      }
    },
    {
      id: 'KS3-Y8-HT3-TR', topicId: 'health', ks3Track: 'y8', ks3Ht: 3, tier: 'Foundation', skill: 'Translation (Es→En)', marks: 5,
      title: 'Year 8 HT3 Translation — Health, Me Duele & Impersonal Advice',
      prompt: 'Translate the Spanish paragraph accurately into English.',
      stimulus: 'Hoy estoy cansado y me duele mucho la garganta. También me duelen las piernas después de correr. Para llevar una vida sana, hay que beber dos litros de agua cada día y se debe comer fruta y verdura. Me gustaría dormir ocho horas cada noche.',
      subQuestions: [],
      markScheme: [
        'Today I am tired and my throat hurts a lot [1].',
        'My legs also hurt after running [1].',
        'To lead a healthy life, you must / one must drink two litres of water every day [1]',
        'and you/one should eat fruit and vegetables [1].',
        'I would like to sleep eight hours every night [1].'
      ],
      modelAnswer: 'Today I am tired and my throat hurts a lot. My legs also hurt after running. To lead a healthy life, you must drink two litres of water every day and you should eat fruit and vegetables. I would like to sleep eight hours every night.',
      shadowB: {
        stimulus: 'Hoy me siento mal y me duele la cabeza. Además, me duelen los oídos y tengo fiebre. Para mantenerse en forma, hay que hacer ejercicio tres veces por semana y se debe evitar la comida rápida. Debería descansar hoy en casa.',
        subQuestions: [],
        markScheme: [
          'Today I feel unwell and I have a headache / my head hurts [1].',
          'Furthermore, my ears hurt and I have a fever [1].',
          'To keep fit, one must do exercise three times a week [1]',
          'and one should avoid fast food [1].',
          'I should rest at home today [1].'
        ],
        modelAnswer: 'Today I feel unwell and my head hurts. Furthermore, my ears hurt and I have a fever. To keep fit, you must do exercise three times a week and you should avoid fast food. I should rest at home today.'
      }
    },
    {
      id: 'KS3-Y8-HT4-LS', topicId: 'festivals', ks3Track: 'y8', ks3Ht: 4, tier: 'Foundation', skill: 'Listening', marks: 4,
      title: 'Year 8 HT4 Listening — Hispanic Festivals (Preterite & Conditional)',
      prompt: 'Listen to the recording about Spanish festivals and answer in English.',
      stimulus: 'Audio task — listen for Preterite (past experience) vs Conditional (future wish).',
      audioScript: '«El año pasado fui a Sevilla con mis padres y asistí a la Feria de Abril. Vimos trajes tradicionales muy coloridos, escuchamos música flamenca en directo y probamos tapas deliciosas. En el futuro, me gustaría visitar Valencia para ver Las Fallas y los fuegos artificiales.»',
      subQuestions: [
        'Which festival did the speaker attend last year? (1 mark)',
        'Give two things the speaker saw, heard or ate there. (2 marks)',
        'Where would the speaker like to visit in the future? (1 mark)'
      ],
      markScheme: [
        'The April Fair / Feria de Abril (in Seville) [1].',
        'Any two of: colourful traditional outfits [1], live flamenco music [1], delicious tapas [1].',
        'Valencia (to see Las Fallas / fireworks) [1].'
      ],
      modelAnswer: '1. La Feria de Abril in Seville.\n2. Colourful traditional outfits and live flamenco music (or: delicious tapas).\n3. Valencia.',
      shadowB: {
        audioScript: '«En diciembre celebré la Nochevieja en casa de mis abuelos en Madrid. Cenamos mariscos y a medianoche comimos doce uvas para tener buena suerte. El año que viene me encantaría ir a Buñol para participar en La Tomatina porque parece muy divertida.»',
        subQuestions: [
          'Which celebration did the speaker spend at their grandparents’ house? (1 mark)',
          'What did they eat at midnight, and why? (2 marks)',
          'Which festival would the speaker love to attend next year? (1 mark)'
        ],
        markScheme: [
          'New Year’s Eve / Nochevieja [1].',
          'Twelve grapes [1] for good luck [1].',
          'La Tomatina (in Buñol) [1].'
        ],
        modelAnswer: '1. New Year’s Eve.\n2. Twelve grapes for good luck.\n3. La Tomatina in Buñol.'
      }
    },
    {
      id: 'KS3-Y8-HT5-RD', topicId: 'media', ks3Track: 'y8', ks3Ht: 5, tier: 'Foundation', skill: 'Reading', marks: 4,
      title: 'Year 8 HT5 Reading — Technology & Social Media (Present & Preterite)',
      prompt: 'Read Daniel’s opinion on phones and social media. Answer in English.',
      stimulus: '«Por un lado, uso mi teléfono móvil todos los días para escuchar música, mandar mensajes y buscar información para el instituto. Ayer descargué una aplicación gratuita para practicar español y aprendí veinte palabras nuevas. Por otro lado, las redes sociales son una gran distracción y ayer me acosté tarde por mirar vídeos.»',
      subQuestions: [
        'Give two daily uses Daniel has for his mobile phone. (2 marks)',
        'What did he download yesterday? (1 mark)',
        'Why did he go to bed late yesterday? (1 mark)'
      ],
      markScheme: [
        'Any two of: listening to music, sending messages, searching for info for school [2].',
        'A free app to practise Spanish [1].',
        'Because of watching videos [1].'
      ],
      modelAnswer: '1. Listening to music and sending messages (or: searching for school info).\n2. A free app to practise Spanish.\n3. Because he was watching videos.',
      shadowB: {
        stimulus: '«Por un lado, me encanta mi portátil porque veo series en español y hablo por videollamada con mi prima en México. El domingo pasado subí unas fotos de mi partido de fútbol. Por otro lado, es peligroso compartir datos personales en internet y nunca publico mi dirección.»',
        subQuestions: [
          'Give two things the writer does on their laptop. (2 marks)',
          'What did the writer upload last Sunday? (1 mark)',
          'What does the writer never publish online? (1 mark)'
        ],
        markScheme: [
          'Watches Spanish series [1] and video-calls their cousin in Mexico [1].',
          'Photos of their football match [1].',
          'Their address [1].'
        ],
        modelAnswer: '1. Watches Spanish series and video-calls their cousin in Mexico.\n2. Photos of their football match.\n3. Their address.'
      }
    },
    {
      id: 'KS3-Y8-HT6-WR', topicId: 'festivals', ks3Track: 'y8', ks3Ht: 6, tier: 'Foundation', skill: 'Writing (50w)', marks: 10,
      title: 'Year 8 HT6 Film Project — Coco & Día de los Muertos (4 Tenses)',
      prompt: 'Write around 50–70 words in Spanish about the film Coco and Día de los Muertos. Cover:\n• What the film is about and your opinion of a character (Present)\n• What happened in your favourite scene (Preterite)\n• Why you would like to visit Mexico for Día de los Muertos (Conditional + Immediate Future)',
      stimulus: 'Film vocab: la ofrenda (altar), las velas (candles), los antepasados (ancestors), la guitarra, la música mexicana, conmovedor/a (moving), recordar (to remember).',
      subQuestions: [],
      markScheme: [
        'Communication (6 marks): Covers plot/character, favourite scene, and cultural reflection on Día de los Muertos.',
        'Language & Accuracy (4 marks): Accurate use of Present, Preterite, Conditional (me gustaría) and Immediate Future (voy a).'
      ],
      modelAnswer: 'Me encanta la película Coco porque es muy colorida y conmovedora. Mi personaje favorito es Miguel porque tiene pasión por la música y toca la guitarra muy bien. En mi escena preferida, Miguel cantó con su abuela Coco y toda la familia recordó a sus antepasados. Me gustaría visitar México algún día y el próximo noviembre voy a diseñar una ofrenda en clase.',
      shadowB: {
        prompt: 'Write around 50–70 words in Spanish reviewing Coco and Mexican culture. Cover:\n• Two details about Día de los Muertos traditions (Present)\n• What you watched in Spanish class recently (Preterite)\n• What you would like to see in Mexico next year (Conditional + Immediate Future)',
        stimulus: 'Film vocab: las flores naranjas, las calaveras, la familia, los recuerdos, honrar a los antepasados, espectacular.',
        subQuestions: [],
        markScheme: [
          'Communication (6 marks): Covers Día de los Muertos traditions, class viewing, and future wish.',
          'Language & Accuracy (4 marks): Four-tense accuracy (Present, Preterite, Conditional, Immediate Future).'
        ],
        modelAnswer: 'El Día de los Muertos es una tradición mexicana muy alegre: las familias decoran ofrendas con velas, flores y fotos para recordar a sus antepasados. La semana pasada vimos la película Coco en clase de español y me emocionó muchísimo el final. Me encantaría viajar a México en noviembre y voy a aprender más canciones en español.'
      }
    }
  ];

  return Object.freeze({ KS3_QUESTIONS });
})();
