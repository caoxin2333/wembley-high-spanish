/* Wembley High Spanish — Speaking Cards (Read Aloud, Role Play, SVG Photo Cards), Dictations,
 * Conti/EPI Sentence Builders & Writing Studio Grade 5 vs Grade 9 Annotated Models. */
'use strict';

window.SPANISH_STUDIOS = (() => {
  // Clean bespoke offline-safe SVG photo cards (avoiding external broken links or copyright issues)
  const PHOTO_SVGS = {
    identity: `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Family eating dinner together around a warm table"><rect width="360" height="210" fill="#F4EAD8"/><rect x="0" y="135" width="360" height="75" fill="#E6D5BC"/><rect x="55" y="122" width="250" height="22" rx="6" fill="#8C5332"/><rect x="78" y="144" width="12" height="54" fill="#6E3F24"/><rect x="270" y="144" width="12" height="54" fill="#6E3F24"/><circle cx="110" cy="84" r="18" fill="#E8B892"/><path d="M90 122c0-16 40-16 40 0z" fill="#244A3D"/><circle cx="180" cy="76" r="20" fill="#DFAA82"/><path d="M156 122c0-20 48-20 48 0z" fill="#9E3026"/><circle cx="250" cy="86" r="17" fill="#EAC09E"/><path d="M231 122c0-15 38-15 38 0z" fill="#B87D24"/><ellipse cx="180" cy="120" rx="28" ry="8" fill="#FFFDF9" stroke="#C8B8A2" stroke-width="2"/><circle cx="174" cy="119" r="4" fill="#D9534F"/><circle cx="186" cy="118" r="4" fill="#4E8B57"/><rect x="22" y="22" width="66" height="50" rx="4" fill="#FFFDF9" stroke="#C8B8A2" stroke-width="3"/><circle cx="55" cy="44" r="11" fill="#F2C14E"/><text x="180" y="196" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#4A433B">Una familia cenando junta en casa</text></svg>`,
    health: `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two teenagers jogging in a sunny park with healthy food icons"><rect width="360" height="210" fill="#DDEEF2"/><circle cx="305" cy="42" r="22" fill="#F4C553"/><path d="M0 140 Q120 118 240 136 T360 130 L360 210 L0 210 Z" fill="#6AA874"/><path d="M0 164 Q180 154 360 170 L360 210 L0 210 Z" fill="#D9C8AE"/><circle cx="65" cy="96" r="24" fill="#3D7A4E"/><rect x="61" y="114" width="8" height="28" fill="#7B5033"/><circle cx="155" cy="92" r="13" fill="#E8B892"/><path d="M152 106 L146 138 L134 162 M152 106 L164 134 L175 158 M152 114 L172 122 M152 114 L136 124" stroke="#9E3026" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="222" cy="98" r="12" fill="#DCAA82"/><path d="M220 111 L214 140 L204 164 M220 111 L230 138 L242 160 M220 118 L238 126 M220 118 L206 126" stroke="#244A3D" stroke-width="6" stroke-linecap="round" fill="none"/><text x="180" y="197" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#3A352E">Dos jóvenes corriendo en el parque</text></svg>`,
    education: `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Students studying in a Spanish classroom with a blackboard"><rect width="360" height="210" fill="#F6EFE4"/><rect x="60" y="20" width="240" height="82" rx="5" fill="#244A3D" stroke="#8C5332" stroke-width="6"/><text x="180" y="55" text-anchor="middle" font-family="Georgia,serif" font-size="17" fill="#FFFDF9">¡Buenos días! Español</text><text x="180" y="79" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#D4E8DD">Presente · Pretérito · Futuro</text><rect x="52" y="142" width="110" height="16" rx="3" fill="#C49A6C"/><rect x="198" y="142" width="110" height="16" rx="3" fill="#C49A6C"/><circle cx="107" cy="118" r="14" fill="#E8B892"/><path d="M90 142c0-12 34-12 34 0z" fill="#9E3026"/><circle cx="253" cy="118" r="14" fill="#DCAA82"/><path d="M236 142c0-12 34-12 34 0z" fill="#345678"/><text x="180" y="196" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#4A433B">Estudiantes en una clase de español</text></svg>`,
    freetime: `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Friends playing football and listening to music outdoors"><rect width="360" height="210" fill="#E2EEF5"/><rect x="0" y="128" width="360" height="82" fill="#5A9A68"/><rect x="265" y="78" width="65" height="54" fill="none" stroke="#FFFDF9" stroke-width="4"/><circle cx="180" cy="148" r="11" fill="#FFFDF9" stroke="#1F2421" stroke-width="2"/><circle cx="180" cy="148" r="4" fill="#1F2421"/><circle cx="122" cy="94" r="13" fill="#E8B892"/><path d="M122 108 L116 140 L105 164 M122 108 L134 136 L148 154 M122 116 L142 124" stroke="#9E3026" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="226" cy="96" r="13" fill="#DCAA82"/><path d="M226 110 L220 142 L212 164 M226 110 L236 140 L246 162" stroke="#B87D24" stroke-width="6" stroke-linecap="round" fill="none"/><text x="180" y="196" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#FFFDF9">Un partido de fútbol en el tiempo libre</text></svg>`,
    festivals: `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Spanish street festival with bunting and fireworks at dusk"><rect width="360" height="210" fill="#1F2F42"/><g stroke="#F4C553" stroke-width="2"><line x1="90" y1="54" x2="90" y2="26"/><line x1="90" y1="54" x2="112" y2="38"/><line x1="90" y1="54" x2="114" y2="62"/><line x1="90" y1="54" x2="70" y2="38"/><line x1="90" y1="54" x2="68" y2="64"/></g><g stroke="#E36D5A" stroke-width="2"><line x1="270" y1="48" x2="270" y2="22"/><line x1="270" y1="48" x2="294" y2="38"/><line x1="270" y1="48" x2="290" y2="66"/><line x1="270" y1="48" x2="248" y2="36"/><line x1="270" y1="48" x2="250" y2="64"/></g><path d="M0 95 Q180 122 360 95" stroke="#FFFDF9" stroke-width="2" fill="none"/><polygon points="70,103 86,105 78,120" fill="#D9534F"/><polygon points="120,109 136,110 128,126" fill="#F4C553"/><polygon points="172,112 188,112 180,128" fill="#5CB85C"/><polygon points="224,110 240,109 232,125" fill="#D9534F"/><polygon points="274,105 290,103 282,119" fill="#F4C553"/><rect x="0" y="150" width="360" height="60" fill="#322B29"/><circle cx="120" cy="144" r="12" fill="#E8B892"/><circle cx="180" cy="142" r="12" fill="#DCAA82"/><circle cx="240" cy="144" r="12" fill="#EAC09E"/><text x="180" y="196" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#FFFDF9">Una fiesta tradicional con fuegos artificiales</text></svg>`,
    celebrity: `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Singer on stage with spotlights and audience"><rect width="360" height="210" fill="#2A2226"/><polygon points="80,0 165,165 195,165 130,0" fill="#F4C553" opacity="0.22"/><polygon points="280,0 165,165 195,165 230,0" fill="#E36D5A" opacity="0.22"/><rect x="0" y="152" width="360" height="58" fill="#403538"/><circle cx="180" cy="92" r="16" fill="#E8B892"/><path d="M162 152 L170 112 L190 112 L198 152 Z" fill="#9E3026"/><line x1="205" y1="100" x2="205" y2="152" stroke="#D5C9B8" stroke-width="3"/><circle cx="205" cy="96" r="5" fill="#D5C9B8"/><text x="180" y="196" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#FFFDF9">Un cantante famoso en un concierto</text></svg>`,
    travel: `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sunny Spanish beach with umbrella, sea and tourists"><rect width="360" height="210" fill="#C9E6F2"/><circle cx="296" cy="44" r="24" fill="#F5C242"/><rect x="0" y="108" width="360" height="36" fill="#3B89AC"/><path d="M0 142 Q180 132 360 144 L360 210 L0 210 Z" fill="#EDD29F"/><line x1="125" y1="104" x2="125" y2="165" stroke="#7A5230" stroke-width="4"/><path d="M72 106 Q125 60 178 106 Z" fill="#B43E2D"/><path d="M100 106 Q125 65 150 106 Z" fill="#FFFDF9"/><rect x="210" y="144" width="54" height="22" rx="4" fill="#244A3D"/><circle cx="222" cy="138" r="9" fill="#E8B892"/><text x="180" y="196" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#4A433B">Vacaciones de verano en la playa</text></svg>`,
    media: `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Teenagers using laptop and smartphone at a cafe table"><rect width="360" height="210" fill="#F4EFE6"/><rect x="52" y="132" width="256" height="18" rx="5" fill="#A67C52"/><rect x="112" y="96" width="66" height="36" rx="4" fill="#2C3E50"/><rect x="117" y="101" width="56" height="26" fill="#D6EAF8"/><rect x="220" y="102" width="24" height="34" rx="4" fill="#1F2421"/><rect x="223" y="106" width="18" height="24" fill="#FCE4D6"/><circle cx="96" cy="84" r="16" fill="#E8B892"/><circle cx="264" cy="84" r="16" fill="#DCAA82"/><text x="180" y="196" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#4A433B">Jóvenes usando la tecnología y las redes sociales</text></svg>`,
    environment: `<svg viewBox="0 0 360 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Volunteers recycling bottles and planting trees in a town park"><rect width="360" height="210" fill="#E2F0E8"/><rect x="0" y="142" width="360" height="68" fill="#77AD78"/><rect x="75" y="106" width="38" height="48" rx="4" fill="#2B7A4B"/><rect x="122" y="106" width="38" height="48" rx="4" fill="#D9A326"/><rect x="169" y="106" width="38" height="48" rx="4" fill="#3B79A8"/><text x="94" y="135" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#FFF">VIDRIO</text><text x="141" y="135" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#1F2421">PLÁSTICO</text><text x="188" y="135" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#FFF">PAPEL</text><circle cx="272" cy="82" r="26" fill="#3A7D44"/><rect x="268" y="104" width="8" height="44" fill="#7A5230"/><text x="180" y="196" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#1F2421">Reciclando para proteger el medio ambiente</text></svg>`
  };

  // Speaking Studio Cards (AQA 8692: Read Aloud + Role Play + Photo Card) per topic
  const SPEAKING_CARDS = {
    identity: {
      readAloud: {
        text: 'Me llamo Sofía y vivo en Valencia con mi familia. Normalmente me llevo muy bien con mi hermano mayor porque es generoso y paciente. Sin embargo, a veces discutimos por las tareas domésticas. El año que viene quiero pasar más tiempo con mis abuelos.',
        phonicsFocus: ['ll', 'ñ', 'j', 'h', 'accents'],
        followUp: [
          { q: '¿Te llevas bien con tu familia? ¿Por qué?', fModel: 'Sí, me llevo bien con mi familia porque son muy simpáticos y me ayudan.', hModel: 'En general me llevo fenomenal con ellos; aunque a veces discutimos, siempre me apoyan cuando tengo un problema.' },
          { q: '¿Qué hiciste con tu familia el fin de semana pasado?', fModel: 'El sábado pasado comimos juntos en un restaurante.', hModel: 'El domingo pasado fuimos a visitar a mis abuelos y pasamos una tarde inolvidable hablando y cocinando.' },
          { q: '¿Cómo es un buen amigo en tu opinión?', fModel: 'Un buen amigo es gracioso, amable y honesto.', hModel: 'Para mí, un buen amigo tiene que ser comprensivo y digno de confianza; nunca te critica a tus espaldas.' },
          { q: '¿Te gustaría casarte en el futuro?', fModel: 'Sí, me gustaría casarme y tener una familia pequeña.', hModel: 'Todavía no estoy seguro, pero si encuentro a la persona adecuada, me encantaría casarme después de terminar la universidad.' }
        ]
      },
      rolePlay: {
        setting: 'You are talking to your Spanish friend about your family and weekend plans.',
        candidateBullets: [
          'Say who is in your family (1 detail)',
          'Give an opinion about your brother/sister (1 opinion + reason)',
          'Say what you did with your family yesterday (past tense)',
          '? Ask your friend what they are going to do this weekend',
          'Say why friends are important to you'
        ],
        teacherScript: [
          'Hola, ¿quién hay en tu familia?',
          '¿Cómo te llevas con tu hermano o hermana?',
          '¿Qué hiciste con tu familia ayer?',
          '(Wait for candidate’s question → Answer: «Este fin de semana voy a ir al cine con mis primos.»)',
          'Finalmente, ¿por qué son importantes los amigos?'
        ],
        modelResponses: [
          'En mi familia somos cuatro: mis padres, mi hermana y yo.',
          'Me llevo bien con mi hermana porque es muy divertida.',
          'Ayer cenamos juntos y vimos una película en casa.',
          '¿Qué vas a hacer este fin de semana?',
          'Los amigos son importantes porque siempre me escuchan y me hacen reír.'
        ]
      },
      photoCard: {
        caption: 'Una familia cenando junta en casa',
        conversationQs: [
          '¿Qué hay en la foto? (Use PALMO: People, Action, Location, Mood, Opinion)',
          '¿Sueles comer con tu familia todos los días?',
          '¿Qué hiciste con tu familia durante las últimas vacaciones?',
          '¿Cuáles son las ventajas de tener una familia grande o pequeña?'
        ]
      }
    },
    health: {
      readAloud: {
        text: 'Para llevar una vida sana, hago ejercicio cuatro veces por semana y bebo mucha agua. Cuando era pequeño, comía demasiados dulces y me acostaba muy tarde. Ahora prefiero cocinar comida fresca porque es fundamental que cuidemos nuestra salud.',
        phonicsFocus: ['h', 'j', 'ñ', 'qu', 'accents'],
        followUp: [
          { q: '¿Qué haces normalmente para mantenerte en forma?', fModel: 'Normalmente juego al fútbol y voy andando al instituto.', hModel: 'Suelo correr por el parque tres veces por semana y he dejado de beber refrescos azucarados.' },
          { q: '¿Qué comiste ayer?', fModel: 'Ayer comí pollo con arroz y una manzana.', hModel: 'Ayer desayuné fruta con yogur y por la noche cené pescado a la plancha con verduras.' },
          { q: '¿Llevabas una vida más sana cuando eras más joven?', fModel: 'No, antes comía más comida rápida.', hModel: 'La verdad es que antes hacía menos deporte y me acostaba demasiado tarde, pero este año he cambiado mis hábitos.' },
          { q: '¿Qué consejos darías a alguien que sufre estrés?', fModel: 'Debería dormir ocho horas y hacer deporte.', hModel: 'Le recomendaría que desconectara del móvil por la noche y que saliera a pasear al aire libre cada día.' }
        ]
      },
      rolePlay: {
        setting: 'You are at a doctor’s surgery in Spain.',
        candidateBullets: [
          'Say what hurts today (1 symptom)',
          'Say how long you have felt unwell',
          'Say what you ate yesterday (past tense)',
          '? Ask the doctor what medicine you should take',
          'Say what healthy habit you will start next week'
        ],
        teacherScript: [
          'Buenos días, ¿qué le pasa hoy?',
          '¿Desde cuándo se siente mal?',
          '¿Qué comió usted ayer?',
          '(Wait for question → Answer: «Debe tomar estas pastillas dos veces al día.»)',
          '¿Qué va a cambiar en su rutina la semana que viene?'
        ],
        modelResponses: [
          'Buenos días, me duele mucho la garganta y tengo fiebre.',
          'Me siento mal desde hace dos días.',
          'Ayer solo comí un poco de sopa y bebí agua.',
          '¿Qué medicina debo tomar?',
          'La semana que viene voy a dormir más y comer más fruta.'
        ]
      },
      photoCard: {
        caption: 'Dos jóvenes corriendo en el parque',
        conversationQs: [
          '¿Qué hay en la foto?',
          '¿Crees que los jóvenes llevan una vida suficientemente sana hoy en día?',
          '¿Qué deporte hiciste recientemente?',
          '¿Es importante que los colegios enseñen a cocinar comida sana?'
        ]
      }
    },
    education: {
      readAloud: {
        text: 'Mi instituto está en el centro de la ciudad y tiene instalaciones modernas. Mi asignatura favorita es el español porque la profesora explica con claridad. Si apruebo todos mis exámenes en junio, estudiaré el bachillerato para ir a la universidad.',
        phonicsFocus: ['c-z', 'ñ', 'j', 'll', 'accents'],
        followUp: [
          { q: '¿Cómo es tu instituto?', fModel: 'Mi instituto es grande, moderno y tiene buenos profesores.', hModel: 'Mi instituto es bastante grande y acogedor; lo mejor son los laboratorios, aunque las normas son un poco estrictas.' },
          { q: '¿Qué asignatura te gusta más y por qué?', fModel: 'Me gusta el español porque es útil y divertido.', hModel: 'Me apasiona el español ya que quiero viajar y hablar idiomas extranjeros mejora las oportunidades laborales.' },
          { q: '¿Qué hiciste ayer en el colegio?', fModel: 'Ayer tuve clase de ciencias y jugué con mis amigos en el recreo.', hModel: 'Ayer hice un examen de historia bastante difícil y después asistí al club de idiomas.' },
          { q: '¿Qué planes tienes para después de los exámenes?', fModel: 'Voy a estudiar idiomas o hacer un aprendizaje.', hModel: 'Si obtengo buenas notas, me gustaría cursar el bachillerato y luego estudiar medicina o ingeniería.' }
        ]
      },
      rolePlay: {
        setting: 'You are speaking with a Spanish exchange student about school.',
        candidateBullets: [
          'Say what time your school day starts',
          'Give your opinion on school uniform (opinion + reason)',
          'Say what you studied yesterday (past tense)',
          '? Ask what their favourite subject is',
          'Say what job you would like to do in the future'
        ],
        teacherScript: [
          '¿A qué hora empiezan las clases en tu instituto?',
          '¿Qué opinas del uniforme escolar?',
          '¿Qué asignaturas estudiaste ayer?',
          '(Wait for question → Answer: «Mi asignatura favorita es la biología.»)',
          'Y en el futuro, ¿qué trabajo te gustaría tener?'
        ],
        modelResponses: [
          'Las clases empiezan a las ocho y media de la mañana.',
          'Pienso que el uniforme es práctico porque todos somos iguales.',
          'Ayer estudié matemáticas, español y geografía.',
          '¿Cuál es tu asignatura favorita?',
          'En el futuro me gustaría ser periodista porque me encanta escribir.'
        ]
      },
      photoCard: {
        caption: 'Estudiantes en una clase de español',
        conversationQs: [
          '¿Qué hay en la foto?',
          '¿Qué opinas de las normas de tu instituto?',
          '¿Qué fue lo mejor de tu escuela primaria en comparación con ahora?',
          '¿Prefieres ir a la universidad o empezar a trabajar directamente?'
        ]
      }
    },
    freetime: {
      readAloud: {
        text: 'En mi tiempo libre suelo escuchar música y jugar al baloncesto con mis amigos. El sábado pasado fuimos al cine y vimos una comedia española muy graciosa. El próximo fin de semana voy a aprender a tocar la guitarra en casa.',
        phonicsFocus: ['j', 'g', 'qu', 'ñ', 'accents'],
        followUp: [
          { q: '¿Qué haces normalmente los fines de semana?', fModel: 'Normalmente quedo con mis amigos y juego a videojuegos.', hModel: 'Suelo quedar con mis amigos en el polideportivo y, si hace buen tiempo, vamos a montar en bici.' },
          { q: '¿Qué hiciste el domingo pasado?', fModel: 'El domingo pasado vi una película con mi familia.', hModel: 'El domingo pasado fui a un concierto al aire libre; el ambiente fue espectacular.' },
          { q: '¿Prefieres ver películas en casa o en el cine?', fModel: 'Prefiero el cine porque la pantalla es enorme.', hModel: 'Aunque ver películas en casa es más barato, prefiero el cine porque la experiencia es mucho más emocionante.' },
          { q: '¿Qué nueva afición te gustaría probar?', fModel: 'Me gustaría probar el surf en el futuro.', hModel: 'Me encantaría apuntarme a un club de teatro para ganar confianza al hablar en público.' }
        ]
      },
      rolePlay: {
        setting: 'You are inviting a Spanish friend to do an activity this weekend.',
        candidateBullets: [
          'Suggest an activity for Saturday',
          'Say what time you want to meet',
          'Say what you did last weekend (past tense)',
          '? Ask how much the ticket costs',
          'Give a reason why you like this activity'
        ],
        teacherScript: [
          '¡Hola! ¿Qué te gustaría hacer el sábado?',
          '¡Buena idea! ¿A qué hora quedamos?',
          '¿Qué hiciste el fin de semana pasado?',
          '(Wait for question → Answer: «La entrada cuesta diez euros.»)',
          '¿Por qué te gusta tanto esta actividad?'
        ],
        modelResponses: [
          '¿Te gustaría ir a la bolera o al cine el sábado?',
          'Podemos quedar a las cuatro de la tarde enfrente de la estación.',
          'El fin de semana pasado jugué al tenis con mi primo.',
          '¿Cuánto cuesta la entrada?',
          'Me encanta porque es muy divertida y me ayuda a desconectar.'
        ]
      },
      photoCard: {
        caption: 'Un partido de fútbol en el tiempo libre',
        conversationQs: [
          '¿Qué hay en la foto?',
          '¿Qué deportes te gusta practicar o ver?',
          '¿Qué hiciste en tu tiempo libre la semana pasada?',
          '¿Por qué es importante tener aficiones fuera del instituto?'
        ]
      }
    },
    festivals: {
      readAloud: {
        text: 'En España hay muchísimas fiestas tradicionales durante todo el año. El año pasado celebramos la Nochevieja comiendo doce uvas a medianoche. Me encantaría visitar Sevilla en abril para ver los bailes flamencos y probar las tapas típicas.',
        phonicsFocus: ['ñ', 'c-z', 'h', 'v-b', 'accents'],
        followUp: [
          { q: '¿Cuál es tu fiesta favorita del año?', fModel: 'Mi fiesta favorita es la Navidad porque recibo regalos.', hModel: 'Mi celebración preferida es el Año Nuevo porque toda la familia se reúne y hay un ambiente mágico.' },
          { q: '¿Cómo celebraste tu último cumpleaños?', fModel: 'Comí tarta y fui a cenar con mis amigos.', hModel: 'Organicé una cena especial con mis mejores amigos y después vimos los fuegos artificiales en la plaza.' },
          { q: '¿Qué fiesta española te gustaría conocer?', fModel: 'Me gustaría ir a Las Fallas en Valencia.', hModel: 'Me fascinaría asistir al Día de los Muertos en México porque combina música, color y recuerdo familiar.' },
          { q: '¿Crees que las tradiciones siguen siendo importantes?', fModel: 'Sí, porque unen a la familia.', hModel: 'Sin duda; pienso que mantener las costumbres fortalece la identidad cultural y une a las generaciones.' }
        ]
      },
      rolePlay: {
        setting: 'You are talking to a tourist guide in Spain about a local festival.',
        candidateBullets: [
          'Say which festival you want to visit',
          'Say when you arrived in Spain (past tense)',
          'Give an opinion on Spanish food',
          '? Ask what time the fireworks start',
          'Say what you are going to buy as a souvenir'
        ],
        teacherScript: [
          'Bienvenido a España. ¿Qué fiesta quiere ver?',
          '¿Cuándo llegó a nuestra ciudad?',
          '¿Qué opina de la comida española?',
          '(Wait for question → Answer: «Los fuegos artificiales empiezan a las once.»)',
          '¿Qué recuerdos va a comprar?'
        ],
        modelResponses: [
          'Quiero ver el desfile de Las Fallas en el centro.',
          'Llegué ayer por la tarde en tren.',
          'Me encanta la comida española porque es deliciosa y variada.',
          '¿A qué hora empiezan los fuegos artificiales?',
          'Voy a comprar cerámica tradicional y postales para mi familia.'
        ]
      },
      photoCard: {
        caption: 'Una fiesta tradicional con fuegos artificiales',
        conversationQs: [
          '¿Qué hay en la foto?',
          '¿Te gustan las fiestas ruidosas o prefieres celebraciones tranquilas?',
          'Describe una fiesta a la que asististe en el pasado.',
          '¿Qué fiesta del mundo hispano te gustaría conocer?'
        ]
      }
    },
    celebrity: {
      readAloud: {
        text: 'Hoy en día muchos jóvenes siguen a actores, cantantes y deportistas en internet. Lo positivo de la fama es que pueden inspirar a millones de personas y recaudar fondos. Sin embargo, lo malo es que pierden su vida privada.',
        phonicsFocus: ['h', 'j', 'g', 'c-z', 'accents'],
        followUp: [
          { q: '¿A quién admiras y por qué?', fModel: 'Admiro a Rafael Nadal porque trabaja muy duro.', hModel: 'Admiro a Rosalía porque ha llevado la música española a todo el mundo con enorme creatividad y esfuerzo.' },
          { q: '¿Te gustaría ser famoso en el futuro?', fModel: 'No, porque no tendría privacidad.', hModel: 'La verdad es que no; aunque el dinero sería atractivo, lo peor de la fama es que la prensa te sigue a todas partes.' },
          { q: '¿Crees que los famosos son buenos modelos a seguir?', fModel: 'Algunos sí porque ayudan a organizaciones benéficas.', hModel: 'Depende: muchos utilizan su plataforma para causas solidarias, mientras que otros promueven valores demasiado materialistas.' },
          { q: '¿Fuiste a un concierto o partido recientemente?', fModel: 'El verano pasado fui a un partido de fútbol.', hModel: 'Hace tres meses asistí a un concierto en Londres y fue una noche inolvidable.' }
        ]
      },
      rolePlay: {
        setting: 'You are chatting with a Spanish friend about celebrities.',
        candidateBullets: [
          'Name a celebrity you admire',
          'Give one reason why you admire them',
          'Mention a concert or film you saw recently (past tense)',
          '? Ask your friend if they would like to be famous',
          'State one disadvantage of being famous'
        ],
        teacherScript: [
          '¿Qué famoso o famosa admiras?',
          '¿Por qué lo o la admiras?',
          '¿Qué película o concierto viste recientemente?',
          '(Wait for question → Answer: «No, nunca me gustaría ser famoso.»)',
          '¿Cuál es una desventaja de la fama?'
        ],
        modelResponses: [
          'Admiro mucho a Carlos Alcaraz, el tenista español.',
          'Lo admiro porque es muy talentoso, humilde y trabajador.',
          'La semana pasada vi una película excelente en el cine.',
          '¿Te gustaría ser famoso algún día?',
          'Lo malo de ser famoso es la falta de privacidad.'
        ]
      },
      photoCard: {
        caption: 'Un cantante famoso en un concierto',
        conversationQs: [
          '¿Qué hay en la foto?',
          '¿Qué opinas de la cultura de los influencers?',
          '¿Deberían los famosos colaborar más con obras benéficas?',
          '¿Cómo cambiaría tu vida si fueras famoso?'
        ]
      }
    },
    travel: {
      readAloud: {
        text: 'Cada verano viajo a la costa española con mi familia porque nos encanta el buen tiempo. El año pasado nos alojamos en un hotel pequeño cerca del mar y probamos paella auténtica. Si tuviera más dinero, visitaría Perú.',
        phonicsFocus: ['v-b', 'j', 'ñ', 'qu', 'accents'],
        followUp: [
          { q: '¿Adónde vas normalmente de vacaciones?', fModel: 'Normalmente voy a España o a Gales con mi familia.', hModel: 'Suelo viajar al sur de España porque garantiza sol, playas limpias y una gastronomía excelente.' },
          { q: '¿Qué hiciste durante tus últimas vacaciones?', fModel: 'Nadé en el mar, tomé el sol y compré recuerdos.', hModel: 'Visitamos monumentos históricos, hicimos senderismo y una tarde alquilamos bicicletas junto a la costa.' },
          { q: '¿Tuviste algún problema en un viaje?', fModel: 'Sí, una vez nuestro vuelo se retrasó dos horas.', hModel: 'El verano pasado perdí mi maleta en el aeropuerto y tuvimos que esperar dos días para recuperarla.' },
          { q: '¿Cuál sería tu destino ideal en el futuro?', fModel: 'Me gustaría ir a México porque es muy interesante.', hModel: 'Si pudiera elegir cualquier país, iría a Costa Rica para explorar la selva y practicar mi español.' }
        ]
      },
      rolePlay: {
        setting: 'You are at a hotel reception in Málaga.',
        candidateBullets: [
          'Say you have a reservation for two nights',
          'Mention one problem with your room',
          'Say how you travelled to Málaga (past tense)',
          '? Ask what time breakfast is served',
          'Ask for a recommendation of a place to visit'
        ],
        teacherScript: [
          'Buenas tardes, ¿en qué puedo ayudarle?',
          'Lo siento mucho, ¿qué problema hay en su habitación?',
          '¿Cómo viajó usted hasta Málaga?',
          '(Wait for question → Answer: «El desayuno se sirve de ocho a diez.»)',
          '¿Necesita algo más?'
        ],
        modelResponses: [
          'Buenas tardes, tengo una reserva para dos noches.',
          'El aire acondicionado no funciona y hace demasiado calor.',
          'Viajé en avión desde Londres esta mañana.',
          '¿A qué hora se sirve el desayuno?',
          '¿Qué lugar de interés me recomienda visitar en la ciudad?'
        ]
      },
      photoCard: {
        caption: 'Vacaciones de verano en la playa',
        conversationQs: [
          '¿Qué hay en la foto?',
          '¿Prefieres las vacaciones de playa o de ciudad? ¿Por qué?',
          'Cuéntame sobre tus últimas vacaciones.',
          '¿Cómo serían tus vacaciones ideales?'
        ]
      }
    },
    media: {
      readAloud: {
        text: 'Hoy todos usamos teléfonos inteligentes para comunicarnos y buscar información. Aunque las redes sociales son útiles para estar en contacto, pasar demasiado tiempo delante de la pantalla puede causar problemas de sueño y distracciones.',
        phonicsFocus: ['h', 'c-z', 'll', 'ñ', 'accents'],
        followUp: [
          { q: '¿Para qué usas tu móvil todos los días?', fModel: 'Uso mi móvil para mandar mensajes y escuchar música.', hModel: 'Lo utilizo a diario para organizar mis deberes, escuchar pódcasts en español y hablar con mis amigos.' },
          { q: '¿Qué ventajas tiene internet para los estudiantes?', fModel: 'Es rápido para buscar información y aprender idiomas.', hModel: 'Facilita el acceso inmediato a recursos educativos y permite colaborar fácilmente en proyectos escolares.' },
          { q: '¿Cuáles son los peligros de las redes sociales?', fModel: 'El ciberacoso y compartir datos personales.', hModel: 'El mayor peligro es la adicción a las pantallas, además de la desinformación y la pérdida de privacidad.' },
          { q: '¿Podrías vivir una semana sin tecnología?', fModel: 'Sería difícil pero podría leer más libros.', hModel: 'Al principio me costaría muchísimo, pero creo que me ayudaría a dormir mejor y hablar más cara a cara.' }
        ]
      },
      rolePlay: {
        setting: 'You are talking to a Spanish teenager about technology.',
        candidateBullets: [
          'Say which device you use most often',
          'Give one advantage of social media',
          'Say what you watched online yesterday (past tense)',
          '? Ask how many hours they spend on their phone',
          'Give one danger of the internet'
        ],
        teacherScript: [
          '¿Qué aparato tecnológico usas con más frecuencia?',
          '¿Cuál es una ventaja de las redes sociales?',
          '¿Qué viste en internet ayer?',
          '(Wait for question → Answer: «Paso unas dos horas al día con el móvil.»)',
          '¿Cuál es un peligro de internet?'
        ],
        modelResponses: [
          'Uso mi teléfono móvil más que cualquier otro aparato.',
          'Una gran ventaja es que puedo hablar con mi familia fácilmente.',
          'Ayer vi un documental muy interesante sobre la naturaleza.',
          '¿Cuántas horas pasas con tu móvil cada día?',
          'Es peligroso compartir contraseñas o fotos privadas.'
        ]
      },
      photoCard: {
        caption: 'Jóvenes usando la tecnología y las redes sociales',
        conversationQs: [
          '¿Qué hay en la foto?',
          '¿Crees que los jóvenes están demasiado enganchados al móvil?',
          '¿Qué hiciste ayer con la tecnología?',
          '¿Cómo cambiará la tecnología nuestra educación en el futuro?'
        ]
      }
    },
    environment: {
      readAloud: {
        text: 'Vivo en un barrio tranquilo con un parque verde, pero la contaminación del tráfico es un problema serio. En casa reciclamos el vidrio y el plástico cada día. Es necesario que todos protejamos el planeta usando más el transporte público.',
        phonicsFocus: ['rr', 'qu', 'c-z', 'j', 'accents'],
        followUp: [
          { q: '¿Cómo es el lugar donde vives?', fModel: 'Vivo en una ciudad pequeña con tiendas y un parque.', hModel: 'Vivo en las afueras de una ciudad animada; lo mejor son los espacios verdes, aunque el tráfico empeora por la mañana.' },
          { q: '¿Qué haces en casa para ayudar al medio ambiente?', fModel: 'Reciclo el papel y apago las luces.', hModel: 'Separo toda la basura, me ducho en vez de bañarme y voy al instituto en autobús para reducir mi huella de carbono.' },
          { q: '¿Qué hiciste recientemente para proteger el planeta?', fModel: 'La semana pasada fui andando al colegio todos los días.', hModel: 'El mes pasado participé con mi clase en una limpieza local y recogimos decenas de botellas de plástico.' },
          { q: '¿Qué debería hacer el gobierno para frenar el cambio climático?', fModel: 'Debería invertir en autobuses y energía solar.', hModel: 'Es imprescindible que invierta en energías renovables y haga que el transporte público sea más barato y eficiente.' }
        ]
      },
      rolePlay: {
        setting: 'You are speaking to a local councillor in Spain about your neighbourhood.',
        candidateBullets: [
          'Say one thing you like about your neighbourhood',
          'Mention one environmental problem in your area',
          'Say what you did yesterday to save energy (past tense)',
          '? Ask what the town council is going to do to improve recycling',
          'Give one suggestion to make the town greener'
        ],
        teacherScript: [
          'Hola, ¿qué es lo que más te gusta de tu barrio?',
          '¿Qué problema medioambiental hay en tu zona?',
          '¿Qué hiciste ayer para ahorrar energía?',
          '(Wait for question → Answer: «Vamos a instalar más contenedores de reciclaje.»)',
          '¿Qué más deberíamos hacer para tener una ciudad más verde?'
        ],
        modelResponses: [
          'Me gusta mucho que haya un parque grande y tranquilo.',
          'El mayor problema es que hay demasiada basura en las calles.',
          'Ayer apagué todas las luces y fui andando al instituto.',
          '¿Qué va a hacer el ayuntamiento para mejorar el reciclaje?',
          'Deberíamos plantar más árboles y construir más carriles bici.'
        ]
      },
      photoCard: {
        caption: 'Reciclando para proteger el medio ambiente',
        conversationQs: [
          '¿Qué hay en la foto?',
          '¿Qué problemas medioambientales te preocupan más?',
          '¿Qué haces normalmente para ser más ecológico?',
          '¿Cómo cambiará tu ciudad en los próximos veinte años?'
        ]
      }
    }
  };

  // Set 2 (Higher / Alternative) Speaking Studio Cards for all 9 AQA 8692 topics (18 sets total!)
  const SPEAKING_CARDS_SET2 = {
    identity: {
      readAloud: {
        text: 'Aunque mi familia es pequeña, tenemos una relación muy estrecha y nos apoyamos en todo. Hace dos semanas organizamos una comida sorpresa para el aniversario de mis abuelos. En el futuro, espero mantener mis amistades del instituto porque la confianza es esencial.',
        phonicsFocus: ['qu', 'rr', 'h', 'ñ', 'accents'],
        followUp: [
          { q: '¿Qué es lo más importante en una familia feliz?', fModel: 'Es importante hablar mucho y ayudarse.', hModel: 'Lo fundamental es la comunicación y el respeto mutuo, especialmente cuando hay diferencias entre generaciones.' },
          { q: '¿Has tenido alguna discusión con un amigo recientemente?', fModel: 'Sí, discutimos el lunes pero hicimos las paces.', hModel: 'Hace poco tuvimos un malentendido, pero hablamos con sinceridad y ahora nos llevamos mejor que nunca.' },
          { q: '¿Cómo han cambiado tus amistades desde la escuela primaria?', fModel: 'Ahora tengo más amigos con los mismos intereses.', hModel: 'Antes solo jugábamos en el patio, mientras que ahora valoramos la confianza y el apoyo en los estudios.' },
          { q: '¿Es mejor vivir con la familia o compartir piso con amigos?', fModel: 'Me gustaría compartir piso para ser independiente.', hModel: 'Compartir piso con amigos fomenta la independencia, aunque vivir con la familia permite ahorrar mucho dinero.' }
        ]
      },
      rolePlay: {
        setting: 'You are talking to a Spanish exchange partner about friendship and future plans.',
        candidateBullets: [
          'Describe your best friend’s personality (2 adjectives)',
          'Say what you normally do together at weekends',
          'Say what you did together last month (past tense)',
          '? Ask your partner if they have any brothers or sisters',
          'Say whether you want to live abroad in the future'
        ],
        teacherScript: [
          '¿Cómo es tu mejor amigo o amiga?',
          '¿Qué hacéis juntos normalmente los fines de semana?',
          '¿Qué hicisteis juntos el mes pasado?',
          '(Wait for question → Answer: «Sí, tengo un hermano menor de diez años.»)',
          '¿Te gustaría vivir en el extranjero en el futuro?'
        ],
        modelResponses: [
          'Mi mejor amiga es sumamente comprensiva y graciosa.',
          'Normalmente vamos al polideportivo o escuchamos música en el parque.',
          'El mes pasado fuimos a un concierto y lo pasamos bomba.',
          '¿Tienes hermanos o hermanas?',
          'Sí, me encantaría vivir en España un año para mejorar mi español.'
        ]
      },
      photoCard: {
        caption: 'Una familia cenando junta en casa (Set 2 — Higher Discussion)',
        conversationQs: [
          '¿Qué está haciendo la familia en la foto?',
          '¿Por qué es importante pasar tiempo de calidad en familia?',
          'Háblame de una celebración familiar que recuerdes muy bien.',
          '¿Crees que el matrimonio sigue siendo importante para los jóvenes hoy en día?'
        ]
      }
    },
    health: {
      readAloud: {
        text: 'Hoy en día muchos adolescentes sufren estrés por los exámenes y pasan demasiadas horas sin moverse. Desde enero he cambiado mi rutina: desayuno fruta fresca y camino media hora diaria. Es imprescindible que cuidemos tanto la salud mental como la física.',
        phonicsFocus: ['h', 'j', 'c-z', 'rr', 'accents'],
        followUp: [
          { q: '¿Qué haces para combatir el estrés de los exámenes?', fModel: 'Escucho música y salgo a caminar por el parque.', hModel: 'Organizo un horario equilibrado, desconecto del móvil por la noche y practico deporte tres veces por semana.' },
          { q: '¿Crees que la comida rápida es un problema grave?', fModel: 'Sí, porque tiene demasiado azúcar y grasa.', hModel: 'Sin duda; aunque es barata y rápida, consumirla con frecuencia resulta muy perjudicial para el corazón.' },
          { q: '¿Has probado algún deporte nuevo este año?', fModel: 'Sí, empecé a nadar el mes pasado.', hModel: 'Este trimestre me apunté a clases de atletismo y me ha ayudado a dormir mucho mejor.' },
          { q: '¿Qué cambiarías en el comedor de tu instituto?', fModel: 'Pondría más fruta y ensaladas baratas.', hModel: 'Ofrecería más platos vegetarianos sabrosos y prohibiría los refrescos azucarados.' }
        ]
      },
      rolePlay: {
        setting: 'You are asking a Spanish pharmacist for advice because you feel unwell on holiday.',
        candidateBullets: [
          'Say what symptom you have today',
          'Say what you did yesterday that caused it (past tense)',
          'Say if you have any allergies or take medicine',
          '? Ask how much the medicine costs',
          'Thank the pharmacist and say what you will do today'
        ],
        teacherScript: [
          'Buenos días, ¿en qué puedo ayudarle?',
          '¿Qué hizo ayer?',
          '¿Toma alguna otra medicina actualmente?',
          '(Wait for question → Answer: «La crema cuesta ocho euros.»)',
          'Cuídese mucho. ¿Qué va a hacer el resto del día?'
        ],
        modelResponses: [
          'Buenos días, tengo una quemadura de sol en la espalda y me duele mucho.',
          'Ayer tomé el sol demasiadas horas en la playa sin crema.',
          'No, actualmente no tomo ninguna otra medicina.',
          '¿Cuánto cuesta esta crema, por favor?',
          'Muchas gracias. Hoy voy a descansar en el hotel y beber mucha agua.'
        ]
      },
      photoCard: {
        caption: 'Dos jóvenes corriendo en el parque (Set 2 — Higher Discussion)',
        conversationQs: [
          'Describe con detalle lo que ves en la foto.',
          '¿Prefieres hacer ejercicio al aire libre o en un gimnasio? ¿Por qué?',
          '¿Cómo era tu alimentación cuando eras más pequeño/a?',
          '¿Qué debería hacer el gobierno para fomentar una vida más sana?'
        ]
      }
    },
    education: {
      readAloud: {
        text: 'El próximo verano terminaré mis estudios obligatorios y tendré que tomar una decisión importante. Aunque estudiar en la universidad cuesta mucho dinero, permite conocer gente nueva y conseguir empleos bien pagados. Por otro lado, un aprendizaje ofrece experiencia práctica inmediata.',
        phonicsFocus: ['j', 'qu', 'c-z', 'll', 'accents'],
        followUp: [
          { q: '¿Qué es lo mejor y lo peor de tu instituto?', fModel: 'Lo mejor son mis amigos y lo peor son los deberes.', hModel: 'Lo mejor es el apoyo de los profesores; en cambio, lo peor es la presión de tantos exámenes en junio.' },
          { q: '¿Has hecho prácticas laborales alguna vez?', fModel: 'Todavía no, pero me gustaría trabajar en una oficina.', hModel: 'El trimestre pasado pasé una semana en una empresa local y aprendí muchísimo sobre el trabajo en equipo.' },
          { q: '¿Por qué es útil aprender idiomas extranjeros?', fModel: 'Porque puedes viajar y encontrar mejores trabajos.', hModel: 'Abre puertas en empresas internacionales, mejora la memoria y permite comprender otras culturas.' },
          { q: '¿Qué cambiarías en tu instituto si fueras el director?', fModel: 'Cambiaría el uniforme y empezaría más tarde.', hModel: 'Si fuera director, organizaría más intercambios escolares y reduciría los deberes los fines de semana.' }
        ]
      },
      rolePlay: {
        setting: 'You are in a short work-experience interview at a Spanish hotel.',
        candidateBullets: [
          'Say why you want to work in Spain',
          'Mention two personal qualities you have',
          'Say what languages you studied at school (past/present)',
          '? Ask what hours you would work',
          'Say what career you want in the future'
        ],
        teacherScript: [
          'Hola, ¿por qué quieres hacer prácticas en nuestro hotel?',
          '¿Qué cualidades personales tienes para este puesto?',
          '¿Qué idiomas has estudiado en el instituto?',
          '(Wait for question → Answer: «Trabajarías de nueve a dos de la tarde.»)',
          '¿Qué profesión te interesa en el futuro?'
        ],
        modelResponses: [
          'Quiero trabajar en España para practicar el idioma y ganar experiencia laboral.',
          'Soy muy trabajador, paciente y me llevo bien con el público.',
          'He estudiado español e inglés durante cinco años en mi instituto.',
          '¿Cuál sería mi horario de trabajo?',
          'En el futuro me gustaría trabajar en el turismo o ser periodista.'
        ]
      },
      photoCard: {
        caption: 'Estudiantes en una clase de español (Set 2 — Higher Discussion)',
        conversationQs: [
          '¿Qué está ocurriendo en el aula de la foto?',
          '¿Crees que aprender en grupo es mejor que estudiar solo?',
          'Cuéntame sobre una excursión escolar memorable.',
          '¿Te gustaría tomarte un año sabático antes de la universidad?'
        ]
      }
    },
    freetime: {
      readAloud: {
        text: 'Desconectar del instituto es fundamental para mantener el equilibrio personal. Cuando era niño jugaba todos los días a videojuegos, pero hoy en día prefiero el senderismo y leer novelas en versión original. Si hace buen tiempo este domingo, saldré en bicicleta.',
        phonicsFocus: ['j', 'ñ', 'v-b', 'qu', 'accents'],
        followUp: [
          { q: '¿Crees que los jóvenes hacen suficiente deporte hoy en día?', fModel: 'No, muchos pasan demasiado tiempo con el móvil.', hModel: 'Por desgracia no; las pantallas son muy adictivas, aunque los clubes escolares ayudan mucho.' },
          { q: '¿Cuál es la última película o serie que viste?', fModel: 'Ayer vi una película de ciencia ficción muy emocionante.', hModel: 'La semana pasada vi una serie española con subtítulos; el argumento era fascinante y nada predecible.' },
          { q: '¿Qué ventajas tiene leer libros en comparación con ver vídeos?', fModel: 'Leer mejora el vocabulario y la imaginación.', hModel: 'Fomenta la concentración profunda y enriquece la expresión escrita mucho más que los vídeos cortos.' },
          { q: '¿Cómo celebrarías un fin de semana perfecto sin límites de dinero?', fModel: 'Iría a un gran partido de fútbol y cenaría con amigos.', hModel: 'Invitaría a mis mejores amigos a un festival de música en España y probaríamos comida típica.' }
        ]
      },
      rolePlay: {
        setting: 'You are at a cinema box office in Madrid.',
        candidateBullets: [
          'Ask for two tickets for a Spanish comedy',
          'Say what time you want to watch the film',
          'Say what kind of film you saw last week (past tense)',
          '? Ask if there is a student discount',
          'Say what you are going to do after the film'
        ],
        teacherScript: [
          'Buenas tardes, ¿qué película desean ver?',
          '¿Para qué sesión quieren las entradas?',
          '¿Viene mucho al cine? ¿Qué vio la semana pasada?',
          '(Wait for question → Answer: «Sí, con carné escolar cuesta cinco euros.»)',
          'Aquí tiene sus entradas. ¿Qué van a hacer después?'
        ],
        modelResponses: [
          'Hola, quiero dos entradas para la comedia española, por favor.',
          'Queremos la sesión de las seis y media de la tarde.',
          'La semana pasada vi un documental muy interesante.',
          '¿Hay un descuento para estudiantes?',
          'Después de la película vamos a cenar tapas cerca del cine.'
        ]
      },
      photoCard: {
        caption: 'Un partido de fútbol en el tiempo libre (Set 2 — Higher Discussion)',
        conversationQs: [
          '¿Qué puedes describir en esta foto?',
          '¿Son mejores los deportes en equipo o los deportes individuales?',
          'Háblame de un evento deportivo o musical al que asististe.',
          '¿Deberían ser gratuitas todas las instalaciones deportivas para los jóvenes?'
        ]
      }
    },
    festivals: {
      readAloud: {
        text: 'Las celebraciones tradicionales nos conectan con nuestras raíces y fortalecen la comunidad. Durante la Semana Santa en Andalucía, miles de personas llenan las calles para escuchar la música y admirar las procesiones. Aunque el ruido puede ser agotador, el ambiente es único.',
        phonicsFocus: ['c-z', 'll', 'rr', 'h', 'accents'],
        followUp: [
          { q: '¿Cómo celebras normalmente el Año Nuevo?', fModel: 'Ceno con mi familia y veo los fuegos artificiales.', hModel: 'Nos reunimos en casa, cenamos platos típicos y a medianoche brindamos por un año lleno de salud.' },
          { q: '¿Qué diferencias ves entre las fiestas españolas y británicas?', fModel: 'En España muchas fiestas son en la calle con música.', hModel: 'En España la vida festiva ocurre al aire libre hasta muy tarde y celebran los Reyes Magos el seis de enero.' },
          { q: '¿Qué aprendiste sobre el Día de los Muertos en México?', fModel: 'Recuerdan a sus familias con flores, velas y música.', hModel: 'Me fascinó que no sea una fiesta triste, sino una celebración alegre y conmovedora para honrar a los antepasados.' },
          { q: '¿Crees que las fiestas tradicionales se han vuelto demasiado comerciales?', fModel: 'Sí, a veces la gente gasta demasiado en regalos.', hModel: 'En parte sí, pero para la mayoría de las familias lo más valioso sigue siendo reunirse y compartir tiempo.' }
        ]
      },
      rolePlay: {
        setting: 'You are chatting with a Mexican friend about celebrating a festival.',
        candidateBullets: [
          'Say which UK festival you enjoy most and why',
          'Say what special food you ate at your last family celebration (past tense)',
          'Give your opinion on fireworks',
          '? Ask how they celebrate Día de los Muertos in Mexico',
          'Say you would love to visit Mexico one day'
        ],
        teacherScript: [
          '¿Qué fiesta del Reino Unido te gusta más?',
          '¿Qué comida especial comiste en tu última celebración familiar?',
          '¿Te gustan los fuegos artificiales?',
          '(Wait for question → Answer: «Decoramos ofrendas con flores naranjas y velas.»)',
          '¿Te gustaría venir a México algún día?'
        ],
        modelResponses: [
          'Me encanta la Navidad porque toda mi familia se reúne en casa.',
          'En mi último cumpleaños comimos paella y una tarta de chocolate.',
          'Me gustan porque son espectaculares, aunque asustan a las mascotas.',
          '¿Cómo celebráis el Día de los Muertos en México?',
          '¡Sí! Me encantaría viajar a México para conocer vuestras costumbres.'
        ]
      },
      photoCard: {
        caption: 'Una fiesta tradicional con fuegos artificiales (Set 2 — Higher Discussion)',
        conversationQs: [
          'Describe el ambiente y los detalles de esta foto.',
          '¿Por qué crees que las fiestas son importantes para una ciudad?',
          'Cuéntame una fiesta memorable a la que asististe.',
          '¿Qué problemas puede causar el turismo masivo durante las fiestas famosas?'
        ]
      }
    },
    celebrity: {
      readAloud: {
        text: 'En la era de internet, los influencers tienen tanta visibilidad como los actores de cine. Cuando usan su plataforma para apoyar causas solidarias, dan un ejemplo admirable. Sin embargo, mostrar una vida artificial puede crear ansiedad y presiones poco realistas entre los jóvenes.',
        phonicsFocus: ['j', 'c-z', 'v-b', 'rr', 'accents'],
        followUp: [
          { q: '¿Crees que los futbolistas ganan demasiado dinero?', fModel: 'Sí, los médicos y profesores deberían ganar más.', hModel: 'Aunque trabajan duro y entretienen a millones, sus sueldos son exagerados en comparación con servicios esenciales.' },
          { q: '¿Qué tipo de contenido sigues en internet?', fModel: 'Sigo canales de deporte, música y comedia.', hModel: 'Sigo a creadores educativos y músicos hispanos que comparten consejos útiles y contenido auténtico.' },
          { q: '¿Recuerdas algún escándalo o noticia reciente sobre un famoso?', fModel: 'Vi en las noticias que un cantante donó dinero a un hospital.', hModel: 'Hace poco leí que un tenista español recaudó fondos para ayudar a escuelas deportivas en su pueblo.' },
          { q: '¿Cómo protegerías tu privacidad si fueras famoso/a?', fModel: 'No subiría fotos de mi casa ni de mi familia.', hModel: 'Separaría totalmente mi carrera de mi vida personal y limitaría lo que comparto en las redes sociales.' }
        ]
      },
      rolePlay: {
        setting: 'You are discussing music stars on a Spanish youth radio show.',
        candidateBullets: [
          'Say what type of music you listen to most',
          'Name a Spanish-speaking singer or band you know',
          'Say when you last listened to live music (past tense)',
          '? Ask the presenter who their favourite artist is',
          'Give one positive thing celebrities can do with their fame'
        ],
        teacherScript: [
          '¡Bienvenido a la radio! ¿Qué tipo de música escuchas más?',
          '¿Conoces algún cantante o grupo hispano?',
          '¿Cuándo escuchaste música en directo por última vez?',
          '(Wait for question → Answer: «Mi artista favorito es Álvaro Soler.»)',
          'Para terminar, ¿qué cosa positiva pueden hacer los famosos?'
        ],
        modelResponses: [
          'Escucho sobre todo música pop y rock porque me da energía.',
          'Conozco a Rosalía y me parece una artista muy original.',
          'El verano pasado fui a un festival local con mis amigos.',
          '¿Quién es tu artista favorito?',
          'Pueden recaudar fondos y dar a conocer causas benéficas importantes.'
        ]
      },
      photoCard: {
        caption: 'Un cantante famoso en un concierto (Set 2 — Higher Discussion)',
        conversationQs: [
          '¿Qué está pasando en el escenario de la foto?',
          '¿Por qué los jóvenes admiran tanto a cantantes y deportistas?',
          '¿Qué es lo mejor y lo peor de llevar una vida famosa?',
          '¿Crees que los famosos tienen la responsabilidad de ser buenos modelos a seguir?'
        ]
      }
    },
    travel: {
      readAloud: {
        text: 'Viajar al extranjero nos permite descubrir paisajes increíbles, practicar idiomas y probar gastronomías diferentes. El verano pasado recorrimos el norte de España en tren porque queríamos reducir nuestra huella de carbono. Aunque llovió dos tardes, los pueblos pintorescos merecieron la pena.',
        phonicsFocus: ['j', 'rr', 'qu', 'ñ', 'accents'],
        followUp: [
          { q: '¿Es mejor viajar en avión o en tren? ¿Por qué?', fModel: 'El avión es más rápido, pero el tren es más ecológico.', hModel: 'Aunque el avión ahorra tiempo en viajes largos, el tren contamina mucho menos y permite disfrutar del paisaje.' },
          { q: '¿Prefieres alojarte en un hotel o en un camping?', fModel: 'Prefiero un hotel porque es más cómodo.', hModel: 'Depende del clima: un camping es barato y divertido con amigos, pero un hotel ofrece más tranquilidad.' },
          { q: '¿Qué hiciste cuando tuviste un problema en unas vacaciones?', fModel: 'Hablé con la recepción y nos dieron otra habitación.', hModel: 'Cuando se retrasó nuestro vuelo, tuvimos paciencia, compramos comida y pedimos un reembolso al volver.' },
          { q: '¿Qué opinas del turismo sostenible?', fModel: 'Es muy importante cuidar las playas y la naturaleza.', hModel: 'Es imprescindible fomentar hoteles ecológicos y apoyar negocios locales para que el turismo no destruya las ciudades.' }
        ]
      },
      rolePlay: {
        setting: 'You are at a tourist information office in Seville.',
        candidateBullets: [
          'Say you want a map of the city centre',
          'Say how long you are staying in Seville',
          'Say one monument you visited yesterday (past tense)',
          '? Ask where you can try authentic tapas',
          'Ask how to get to the train station'
        ],
        teacherScript: [
          'Buenos días, bienvenido a Sevilla. ¿Qué necesita?',
          '¿Cuántos días se queda en nuestra ciudad?',
          '¿Qué visitó ayer?',
          '(Wait for question → Answer: «Le recomiendo los restaurantes del barrio de Triana.»)',
          '¿Necesita alguna indicación más?'
        ],
        modelResponses: [
          'Buenos días, quisiera un mapa del centro de la ciudad, por favor.',
          'Me quedo en Sevilla durante cuatro días con mi familia.',
          'Ayer visité la catedral histórica y saqué muchas fotos.',
          '¿Dónde podemos probar tapas auténticas y baratas?',
          '¿Cómo se va a la estación de tren desde aquí, por favor?'
        ]
      },
      photoCard: {
        caption: 'Vacaciones de verano en la playa (Set 2 — Higher Discussion)',
        conversationQs: [
          'Describe todo lo que ves en esta escena de vacaciones.',
          '¿Te gusta viajar con tu familia o preferirías viajar con amigos?',
          'Háblame de un desastre o problema que tuviste en un viaje.',
          '¿Cómo será el turismo dentro de treinta años?'
        ]
      }
    },
    media: {
      readAloud: {
        text: 'La inteligencia artificial y las aplicaciones educativas están transformando la forma en que estudiamos. Sin embargo, muchos expertos advierten sobre las noticias falsas y la adicción a las pantallas. Por eso, es fundamental aprender a usar internet de manera segura y responsable.',
        phonicsFocus: ['j', 'c-z', 'qu', 'rr', 'accents'],
        followUp: [
          { q: '¿Cómo te ayuda la tecnología a estudiar idiomas?', fModel: 'Uso aplicaciones de vocabulario y escucho pódcasts.', hModel: 'Escucho pódcasts nativos, repaso verbos con tarjetas digitales y veo series españolas en versión original.' },
          { q: '¿Has tenido alguna vez una mala experiencia en internet?', fModel: 'Una vez se rompió mi móvil y perdí mis fotos.', hModel: 'El año pasado recibí un correo falso, así que bloqueé la cuenta y cambié todas mis contraseñas.' },
          { q: '¿Deberían prohibirse los teléfonos móviles en los institutos?', fModel: 'Sí, porque distraen mucho durante las clases.', hModel: 'Estoy de acuerdo en prohibirlos en clase para fomentar la concentración, aunque pueden ser útiles en emergencias.' },
          { q: '¿Cómo crees que cambiará la tecnología en el futuro?', fModel: 'Habrá más robots y clases por ordenador.', hModel: 'La inteligencia artificial personalizará el aprendizaje, pero nunca sustituirá la comunicación humana cara a cara.' }
        ]
      },
      rolePlay: {
        setting: 'You are in a Spanish electronics shop because your phone has a problem.',
        candidateBullets: [
          'Say what is wrong with your mobile phone',
          'Say when you bought it (past tense)',
          'Say what you normally use your phone for',
          '? Ask how much it costs to repair it',
          'Say when you can come back to collect it'
        ],
        teacherScript: [
          'Hola, ¿qué problema tiene su teléfono móvil?',
          '¿Cuándo compró este aparato?',
          '¿Para qué utiliza normalmente el móvil?',
          '(Wait for question → Answer: «La reparación cuesta cuarenta euros.»)',
          'Estará listo mañana. ¿Cuándo puede volver a recogerlo?'
        ],
        modelResponses: [
          'Hola, la pantalla está rota y la batería no funciona bien.',
          'Compré este móvil hace seis meses en internet.',
          'Lo uso todos los días para llamar a mi familia y estudiar.',
          '¿Cuánto cuesta reparar la pantalla?',
          'Puedo volver mañana por la tarde a las cinco.'
        ]
      },
      photoCard: {
        caption: 'Jóvenes usando la tecnología y las redes sociales (Set 2 — Higher Discussion)',
        conversationQs: [
          'Describe lo que están haciendo los jóvenes en la foto.',
          '¿Cuáles son los mayores riesgos de las redes sociales para los adolescentes?',
          '¿Qué hiciste el último día que pasaste sin internet?',
          '¿Crees que la tecnología nos acerca o nos aísla más?'
        ]
      }
    },
    environment: {
      readAloud: {
        text: 'El calentamiento global provoca sequías, incendios forestales e inundaciones cada vez más graves. En nuestro instituto hemos reducido los residuos plásticos y fomentamos el voluntariado en los parques locales. Si todos actuáramos hoy, protegeríamos las especies en peligro para las futuras generaciones.',
        phonicsFocus: ['qu', 'c-z', 'j', 'rr', 'accents'],
        followUp: [
          { q: '¿Cuál es el mayor problema medioambiental en tu opinión?', fModel: 'La contaminación del aire y el plástico en el mar.', hModel: 'Sin duda el cambio climático, porque causa sequías extremas y destruye hábitats naturales en todo el planeta.' },
          { q: '¿Haces algo de voluntariado o ayudas en tu comunidad?', fModel: 'A veces recojo basura en el parque con el colegio.', hModel: 'El trimestre pasado participé en una campaña de reciclaje escolar y recaudamos fondos para plantar árboles.' },
          { q: '¿Qué es más eficaz: la acción individual o las leyes del gobierno?', fModel: 'Los dos son importantes para cambiar el mundo.', hModel: 'Ambas son imprescindibles: los ciudadanos debemos ahorrar energía, pero el gobierno tiene que invertir en energías renovables.' },
          { q: '¿Preferirías vivir en el campo o en una gran ciudad en el futuro?', fModel: 'Prefiero el campo porque es más tranquilo y limpio.', hModel: 'Me gustaría vivir en las afueras para disfrutar de espacios verdes sin perder el acceso al transporte público.' }
        ]
      },
      rolePlay: {
        setting: 'You are talking to a Spanish student about an eco-club project.',
        candidateBullets: [
          'Say what eco-friendly habit you do at home',
          'Say what your school did last month to help the environment (past tense)',
          'Give your opinion on public transport in your town',
          '? Ask what recycling projects they have in their school',
          'Suggest one activity for next week’s Earth Day'
        ],
        teacherScript: [
          'Hola, ¿qué haces en casa para cuidar el medio ambiente?',
          '¿Qué hizo tu instituto el mes pasado para ayudar al planeta?',
          '¿Qué opinas del transporte público en tu ciudad?',
          '(Wait for question → Answer: «Aquí reciclamos papel y tenemos un huerto escolar.»)',
          '¿Qué actividad propones para la semana que viene?'
        ],
        modelResponses: [
          'En casa separo el vidrio, el plástico y apago las luces al salir.',
          'El mes pasado prohibimos las botellas de plástico en el comedor.',
          'El autobús es bastante frecuente, aunque a veces hay muchos atascos.',
          '¿Qué proyectos de reciclaje tenéis en vuestro instituto?',
          'Propongo plantar árboles en el patio y venir andando al instituto.'
        ]
      },
      photoCard: {
        caption: 'Reciclando para proteger el medio ambiente (Set 2 — Higher Discussion)',
        conversationQs: [
          '¿Qué elementos ecológicos aparecen en la foto?',
          '¿Por qué no recicla suficiente gente hoy en día?',
          'Háblame de un problema social o medioambiental en tu zona.',
          '¿Es posible frenar el cambio climático si cambiamos nuestros hábitos?'
        ]
      }
    }
  };

  // Exam-style Dictations (AQA Paper 1 Section B) — 72 sentences total (8 per topic: 4 Foundation + 4 Higher)
  const DICTATIONS = {
    identity: [
      { tier: 'Foundation', es: 'Me llevo muy bien con mi hermana porque es simpática.', phonics: 'll, h, accent (simpática)' },
      { tier: 'Foundation', es: 'Mi familia vive en una casa pequeña cerca del parque.', phonics: 'v/b, ñ, qu, c/z' },
      { tier: 'Foundation', es: 'Mi mejor amigo es gracioso, amable y siempre me escucha.', phonics: 'j, c/z, h' },
      { tier: 'Foundation', es: 'Los domingos cenamos juntos en casa de mis abuelos.', phonics: 'c/z, j' },
      { tier: 'Higher', es: 'Aunque a veces nos peleamos, mi abuelo siempre me da buenos consejos.', phonics: 'qu, j, b/v' },
      { tier: 'Higher', es: 'El año que viene voy a compartir un piso con mis mejores amigos.', phonics: 'ñ, qu, j' },
      { tier: 'Higher', es: 'Un buen amigo es comprensivo, fiel y nunca te critica.', phonics: 'c/z, v/b' },
      { tier: 'Higher', es: 'Es fundamental que tengamos confianza y respeto en nuestra convivencia.', phonics: 'c/z, v/b' }
    ],
    health: [
      { tier: 'Foundation', es: 'Para estar en forma hago ejercicio y bebo mucha agua.', phonics: 'h, j, c/z' },
      { tier: 'Foundation', es: 'Hoy me duele la cabeza y tengo que descansar.', phonics: 'h, c/z' },
      { tier: 'Foundation', es: 'Desayuno fruta fresca y yogur antes de ir al instituto.', phonics: 'qu, j' },
      { tier: 'Foundation', es: 'Hay que beber dos litros de agua y evitar los caramelos.', phonics: 'h, qu, v/b' },
      { tier: 'Higher', es: 'Cuando era joven comía demasiada comida rápida todos los días.', phonics: 'j, accents (comía, rápida, días)' },
      { tier: 'Higher', es: 'Es importante que los jóvenes duerman ocho horas cada noche.', phonics: 'j, h, accents (jóvenes)' },
      { tier: 'Higher', es: 'Este mes he dejado los refrescos azucarados para mejorar mi bienestar.', phonics: 'h, j, c/z' },
      { tier: 'Higher', es: 'El estrés prolongado resulta perjudicial tanto para el cuerpo como para el sueño.', phonics: 'j, ñ, accent (estrés)' }
    ],
    education: [
      { tier: 'Foundation', es: 'Mi asignatura favorita es el español porque es muy útil.', phonics: 'ñ, qu, accent (útil)' },
      { tier: 'Foundation', es: 'Tenemos que llevar uniforme obligatorio en el instituto.', phonics: 'qu, ll' },
      { tier: 'Foundation', es: 'Las clases empiezan a las ocho y media de la mañana.', phonics: 'c/z, ñ' },
      { tier: 'Foundation', es: 'En mi colegio hay una biblioteca moderna y un gimnasio grande.', phonics: 'h, g, j' },
      { tier: 'Higher', es: 'Si apruebo mis exámenes en junio, estudiaré idiomas en la universidad.', phonics: 'j, accents (exámenes, estudiaré)' },
      { tier: 'Higher', es: 'Me gustaría hacer prácticas laborales en una empresa internacional.', phonics: 'h, c/z, accents (gustaría, prácticas)' },
      { tier: 'Higher', es: 'Aunque las jornadas son exigentes, hablar idiomas abre muchas puertas.', phonics: 'qu, j, h' },
      { tier: 'Higher', es: 'Si fuera director, fomentaría los intercambios escolares en el extranjero.', phonics: 'j, rr, accent (fomentaría)' }
    ],
    freetime: [
      { tier: 'Foundation', es: 'Los sábados suelo jugar al baloncesto con mis amigos.', phonics: 'j, c/z, accent (sábados)' },
      { tier: 'Foundation', es: 'El fin de semana pasado vi una película muy divertida.', phonics: 'v/b, accent (película)' },
      { tier: 'Foundation', es: 'Me encanta tocar la guitarra y escuchar música pop en casa.', phonics: 'g/gu, accent (música)' },
      { tier: 'Foundation', es: 'Cuando hace buen tiempo monto en bici por el parque.', phonics: 'h, c/z, qu' },
      { tier: 'Higher', es: 'El domingo próximo voy a apuntarme a un club de ajedrez.', phonics: 'j, c/z, accent (próximo)' },
      { tier: 'Higher', es: 'Ayer llovió muchísimo, así que escuchamos música en casa.', phonics: 'll, accents (llovió, muchísimo, música)' },
      { tier: 'Higher', es: 'Prefiero ver series en versión original con subtítulos para aprender vocabulario.', phonics: 'v/b, accents (versión, subtítulos)' },
      { tier: 'Higher', es: 'El argumento de aquella obra de teatro fue sorprendente y nada predecible.', phonics: 'qu, ll, c/z' }
    ],
    festivals: [
      { tier: 'Foundation', es: 'El año pasado asistí a una fiesta tradicional en Valencia.', phonics: 'ñ, c/z, v/b, accent (asistí)' },
      { tier: 'Foundation', es: 'Me encantan los fuegos artificiales y la música en directo.', phonics: 'c/z, accent (música)' },
      { tier: 'Foundation', es: 'En Nochevieja comemos doce uvas a medianoche en familia.', phonics: 'v/b, c/z' },
      { tier: 'Foundation', es: 'Las calles están decoradas con flores, velas y luces coloridas.', phonics: 'll, v/b, c/z' },
      { tier: 'Higher', es: 'Me gustaría conocer el Día de los Muertos para ver las costumbres mexicanas.', phonics: 'c/z, accents (gustaría, Día)' },
      { tier: 'Higher', es: 'Celebramos la Navidad comiendo platos típicos con toda la familia.', phonics: 'c/z, accent (típicos)' },
      { tier: 'Higher', es: 'Me impresionaron las hogueras gigantes, aunque el ruido era agotador.', phonics: 'h, g, qu' },
      { tier: 'Higher', es: 'Mantener vivas nuestras tradiciones honra a los antepasados y une a la comunidad.', phonics: 'h, v/b, c/z' }
    ],
    celebrity: [
      { tier: 'Foundation', es: 'Admiro a muchos cantantes españoles porque trabajan duro.', phonics: 'ñ, j' },
      { tier: 'Foundation', es: 'Los famosos tienen éxito pero no tienen privacidad.', phonics: 'c/z, accent (éxito)' },
      { tier: 'Foundation', es: 'Mi deportista favorito es muy humilde, rápido y trabajador.', phonics: 'h, rr, j, accent (rápido)' },
      { tier: 'Foundation', es: 'Ayer vi una entrevista interesante con una actriz mexicana.', phonics: 'v/b, c/z' },
      { tier: 'Higher', es: 'Lo mejor de la fama es poder recaudar fondos para causas benéficas.', phonics: 'j, c/z, accent (benéficas)' },
      { tier: 'Higher', es: 'Nunca me gustaría ser famoso porque la prensa critica cada error.', phonics: 'rr, accent (gustaría)' },
      { tier: 'Higher', es: 'Muchos influencers superficiales muestran una vida falsa en sus perfiles.', phonics: 'c/z, v/b' },
      { tier: 'Higher', es: 'Si tuviera influencia mediática, colaboraría con organizaciones benéficas locales.', phonics: 'c/z, accents (mediática, colaboraría, benéficas)' }
    ],
    travel: [
      { tier: 'Foundation', es: 'En verano viajamos a España en avión porque es rápido.', phonics: 'v/b, j, ñ, accents (avión, rápido)' },
      { tier: 'Foundation', es: 'Nos alojamos en un hotel moderno cerca de la playa.', phonics: 'j, h, c/z' },
      { tier: 'Foundation', es: 'Hace mucho sol en la costa y nadamos en el mar.', phonics: 'h, c/z' },
      { tier: 'Foundation', es: 'Compramos un billete de ida y vuelta en la estación.', phonics: 'll, v/b, accent (estación)' },
      { tier: 'Higher', es: 'El primer día perdí mi maleta en el aeropuerto y me quejé.', phonics: 'qu, j, accents (día, perdí, quejé)' },
      { tier: 'Higher', es: 'Si tuviera más dinero, viajaría a Sudamérica el año que viene.', phonics: 'v/b, j, ñ, accents (viajaría, Sudamérica)' },
      { tier: 'Higher', es: 'Aunque los pueblos eran pintorescos, el centro estaba demasiado abarrotado.', phonics: 'qu, rr' },
      { tier: 'Higher', es: 'Deberíamos fomentar el turismo sostenible para proteger los paisajes naturales.', phonics: 'j, accent (deberíamos)' }
    ],
    media: [
      { tier: 'Foundation', es: 'Uso mi teléfono móvil para escuchar música y hablar con amigos.', phonics: 'h, accents (teléfono, móvil, música)' },
      { tier: 'Foundation', es: 'Internet es muy útil para hacer los deberes rápidamente.', phonics: 'h, c/z, accents (útil, rápidamente)' },
      { tier: 'Foundation', es: 'Ayer mandé un mensaje y descargué una aplicación gratuita.', phonics: 'g/gu, c/z, accents (mandé, descargué, aplicación)' },
      { tier: 'Foundation', es: 'Prefiero hablar cara a cara con mis amigos después del colegio.', phonics: 'h, g/j' },
      { tier: 'Higher', es: 'Es peligroso compartir contraseñas o datos personales en las redes sociales.', phonics: 'ñ, c/z' },
      { tier: 'Higher', es: 'He dejado de mirar la pantalla antes de dormir para descansar mejor.', phonics: 'j, ll' },
      { tier: 'Higher', es: 'Me preocupan la desinformación, el ciberacoso y las noticias falsas.', phonics: 'c/z, accent (desinformación)' },
      { tier: 'Higher', es: 'La inteligencia artificial facilita el aprendizaje, pero puede ser una distracción.', phonics: 'g, c/z, j, accent (distracción)' }
    ],
    environment: [
      { tier: 'Foundation', es: 'En mi barrio hay un parque grande pero demasiado tráfico.', phonics: 'rr, h, qu, accent (tráfico)' },
      { tier: 'Foundation', es: 'En casa reciclamos el vidrio, el plástico y el papel.', phonics: 'c/z, v/b, accent (plástico)' },
      { tier: 'Foundation', es: 'Apago las luces al salir y voy andando al instituto.', phonics: 'c/z, v/b' },
      { tier: 'Foundation', es: 'El sábado recogimos basura y plantamos árboles en el parque.', phonics: 'g, qu, accent (sábado, árboles)' },
      { tier: 'Higher', es: 'Si usáramos el transporte público, habría menos contaminación en la ciudad.', phonics: 'h, c/z, accents (usáramos, público, habría, contaminación)' },
      { tier: 'Higher', es: 'Es imprescindible que protejamos el planeta usando energías renovables.', phonics: 'c/z, j, qu, accent (energías)' },
      { tier: 'Higher', es: 'El calentamiento global agrava las sequías y los incendios forestales.', phonics: 'qu, c/z, accent (sequías)' },
      { tier: 'Higher', es: 'El ayuntamiento debería construir carriles bici para reducir los atascos diarios.', phonics: 'rr, c/z, accent (debería)' }
    ]
  };

  // Conti / EPI Sentence Builders per topic
  const SENTENCE_BUILDERS = {
    identity: {
      title: 'Describing Relationships & Future Family Plans',
      columns: [
        { head: 'Time / Frame', items: ['Normalmente', 'Aunque a veces discutimos,', 'El fin de semana pasado', 'En el futuro'] },
        { head: 'Verb / Starter', items: ['me llevo fenomenal con', 'me peleo con', 'pasé tiempo con', 'me gustaría vivir con'] },
        { head: 'Person', items: ['mi hermana mayor', 'mi mejor amigo', 'mis abuelos', 'mi hermano menor'] },
        { head: 'Connective', items: ['porque', 'ya que', 'dado que', 'sin embargo'] },
        { head: 'Detail / Grade 9 Upgrade', items: ['siempre me apoya y me escucha.', 'es muy comprensivo/a y gracioso/a.', 'nos divertimos muchísimo juntos.', 'es fundamental que tengamos confianza.'] }
      ]
    },
    health: {
      title: 'Healthy Living (Present, Imperfect & Subjunctive)',
      columns: [
        { head: 'Time / Frame', items: ['Hoy en día', 'Cuando era más joven,', 'Esta semana', 'En mi opinión,'] },
        { head: 'Verb / Structure', items: ['intento comer', 'comía demasiada', 'he empezado a hacer', 'es imprescindible que cuidemos'] },
        { head: 'Core Detail', items: ['una dieta equilibrada', 'comida rápida', 'ejercicio tres veces por semana', 'nuestra salud mental y física'] },
        { head: 'Reason / Link', items: ['para mantenerme en forma', 'y apenas dormía bien', 'porque me siento con más energía', 'para evitar el estrés'] },
        { head: 'Higher Closer', items: ['sin embargo, a veces es difícil.', 'por lo tanto decidí cambiar.', 'lo cual mejora mi bienestar.', 'si queremos vivir mejor.'] }
      ]
    },
    education: {
      title: 'School, Post-16 & Si Clauses',
      columns: [
        { head: 'Starter / Condition', items: ['En mi instituto', 'Mi asignatura favorita es', 'Si saco buenas notas,', 'Aunque las normas son estrictas,'] },
        { head: 'Core Clause', items: ['el español', 'estudiaré el bachillerato', 'haré un aprendizaje', 'creo que el uniforme es práctico'] },
        { head: 'Justification', items: ['porque la profesora explica bien', 'ya que quiero ir a la universidad', 'para ganar experiencia laboral', 'dado que todos somos iguales'] },
        { head: 'Higher Upgrade', items: ['y hablar idiomas abre muchas puertas.', 'donde me gustaría estudiar medicina.', 'lo cual será muy gratificante.', 'aunque preferiría llevar mi propia ropa.'] }
      ]
    },
    freetime: {
      title: 'Free Time Across 3 Time Frames',
      columns: [
        { head: 'Time Marker', items: ['Por lo general', 'El sábado pasado', 'Cuando tenía diez años,', 'El fin de semana que viene'] },
        { head: 'Verb', items: ['suelo jugar al baloncesto', 'fui a un concierto', 'leía cómics cada tarde', 'voy a probar el senderismo'] },
        { head: 'With Whom / Where', items: ['con mis mejores amigos', 'en el polideportivo', 'en el centro de la ciudad', 'con mi familia'] },
        { head: 'Opinion + Upgrade', items: ['porque me ayuda a desconectar.', 'y el ambiente fue inolvidable.', 'aunque ahora prefiero escuchar pódcasts.', 'si hace buen tiempo.'] }
      ]
    },
    festivals: {
      title: 'Hispanic Customs & Festivals',
      columns: [
        { head: 'Time Frame', items: ['El año pasado', 'Cada diciembre', 'En el futuro', 'Lo mejor de las fiestas es que'] },
        { head: 'Action', items: ['asistí a Las Fallas', 'celebramos la Nochevieja', 'me encantaría visitar México', 'podemos descubrir costumbres'] },
        { head: 'Cultural Detail', items: ['con fuegos artificiales y desfiles', 'comiendo doce uvas a medianoche', 'durante el Día de los Muertos', 'con música tradicional y tapas'] },
        { head: 'Evaluation', items: ['y fue una experiencia inolvidable.', 'sin embargo había muchísimo ruido.', 'porque me fascina su cultura.', 'lo cual une a toda la comunidad.'] }
      ]
    },
    celebrity: {
      title: 'Celebrity Culture & Lo + Adjective',
      columns: [
        { head: 'Structure', items: ['Lo bueno de la fama es que', 'Lo peor de ser famoso es', 'Admiro a este deportista porque', 'Si fuera famoso/a,'] },
        { head: 'Core Idea', items: ['los famosos pueden recaudar fondos', 'la falta total de privacidad', 'siempre trabaja duro y es humilde', 'usaría mi influencia para ayudar'] },
        { head: 'Contrast / Extension', items: ['para apoyar causas benéficas', 'ya que la prensa critica cada error', 'y es un gran modelo a seguir', 'aunque nunca querría perder mi intimidad'] },
        { head: 'Conclusion', items: ['lo cual inspira a los jóvenes.', 'por eso prefiero una vida tranquila.', 'en comparación con otros influencers.', 'a hospitales y escuelas locales.'] }
      ]
    },
    travel: {
      title: 'Holidays, Problems & Conditional Si Clauses',
      columns: [
        { head: 'Time Frame', items: ['Normalmente', 'El verano pasado', 'Aunque el hotel era estupendo,', 'Si tuviera más dinero,'] },
        { head: 'Verb + Place', items: ['voy a la costa española', 'viajé a Málaga en avión', 'perdí mi maleta en el aeropuerto', 'iría a Sudamérica'] },
        { head: 'Detail', items: ['con mi familia en agosto', 'y nos alojamos cerca de la playa', 'lo cual fue un verdadero desastre', 'para explorar Machu Picchu'] },
        { head: 'Opinion / Closer', items: ['porque hace un tiempo maravilloso.', 'donde probamos paella deliciosa.', 'pero al final lo pasamos genial.', 'y practicar mi español con nativos.'] }
      ]
    },
    media: {
      title: 'Balanced Arguments on Technology & Social Media',
      columns: [
        { head: 'Discourse Marker', items: ['Por un lado,', 'Por otro lado,', 'El mes pasado', 'En el futuro'] },
        { head: 'Core Statement', items: ['uso mi móvil a diario', 'las redes sociales son peligrosas', 'dejé de usar internet por la noche', 'deberíamos limitar el tiempo de pantalla'] },
        { head: 'Purpose / Reason', items: ['para estudiar y escuchar pódcasts', 'porque existe el ciberacoso', 'ya que me distraían al estudiar', 'para proteger nuestra salud mental'] },
        { head: 'Higher Finish', items: ['lo cual resulta sumamente práctico.', 'si compartimos datos personales.', 'y desde entonces duermo mucho mejor.', 'en vez de estar siempre enganchados.'] }
      ]
    },
    environment: {
      title: 'Local Area & Environmental Solutions',
      columns: [
        { head: 'Starter', items: ['En mi barrio', 'En casa ya', 'Si todos usáramos', 'Es imprescindible que'] },
        { head: 'Core Action / Issue', items: ['el mayor problema es la contaminación', 'reciclamos el vidrio y el plástico', 'más el transporte público', 'el gobierno invierta en energías renovables'] },
        { head: 'Impact / Detail', items: ['causada por el tráfico diario', 'y apago las luces para ahorrar energía', 'habría menos humo en la ciudad', 'para frenar el cambio climático'] },
        { head: 'Conclusion', items: ['lo cual preocupa a los vecinos.', 'aunque podríamos hacer aún más.', 'y nuestro barrio sería más verde.', 'antes de que sea demasiado tarde.'] }
      ]
    }
  };

  // Writing Studio Prompts (50w F Q2, 90w Overlap, 150w H Q3) & Grade 5 vs Grade 9 Annotated Model Answers
  const WRITING_MODELS = {
    identity: {
      prompt50: 'Escribe aproximadamente 50 palabras (Foundation Q2 — 5 bullets):\n• Tu familia · Tu mejor amigo/a · Qué hacéis juntos · Tus mascotas · Tus planes para el fin de semana.',
      prompt90: 'Escribe aproximadamente 90 palabras sobre tu familia y amigos:\n• Cómo te llevas con tu familia.\n• Qué hiciste con tu familia o amigos recientemente.\n• Tus planes para el futuro.',
      prompt150: 'Escribe aproximadamente 150 palabras (Higher Q3 — 2 open bullets):\n• La importancia de la familia y las amistades verdaderas en tu vida (con ejemplos pasados y presentes).\n• Tus opiniones sobre la convivencia, el matrimonio y tus planes personales para el futuro.',
      grade5: 'Vivo con mis padres y mi hermano. Normalmente me llevo bien con mi madre porque es simpática y me ayuda mucho. A veces discuto con mi hermano porque es molesto. El sábado pasado fui al cine con mis amigos y comimos pizza. Fue muy divertido. En el futuro quiero vivir en una casa grande y me gustaría casarme, pero primero voy a estudiar en la universidad.',
      grade9: 'Aunque a veces me peleo con mi hermano menor porque suele ser bastante ruidoso, en general me llevo de maravilla con mi familia ya que siempre me apoyan. El fin de semana pasado celebramos el cumpleaños de mi abuela en un restaurante español; lo pasamos bomba y nos reímos muchísimo. En el futuro, cuando termine mis estudios, me gustaría compartir un piso con mis mejores amigos antes de casarme. Para mí, es fundamental que tengamos confianza mutua.'
    },
    health: {
      prompt50: 'Escribe aproximadamente 50 palabras (Foundation Q2 — 5 bullets):\n• Tu comida favorita · Qué bebes · El deporte · Dormir bien · Qué vas a hacer mañana para estar sano/a.',
      prompt90: 'Escribe aproximadamente 90 palabras sobre la vida sana:\n• Qué haces normalmente para mantenerte en forma.\n• Cómo era tu estilo de vida en el pasado.\n• Qué consejos darías para llevar una vida sana.',
      prompt150: 'Escribe aproximadamente 150 palabras (Higher Q3 — 2 open bullets):\n• Cómo han cambiado tus hábitos de alimentación, deporte y descanso desde que eras más joven.\n• Los mayores retos para la salud física y mental de los jóvenes hoy en día y qué soluciones propones.',
      grade5: 'Normalmente como mucha fruta y verdura y bebo agua todos los días. También juego al fútbol dos veces por semana porque es bueno para la salud. Antes comía demasiada comida rápida y no hacía mucho deporte. El mes pasado decidí cambiar mis hábitos. En el futuro voy a dormir ocho horas cada noche y no voy a fumar nunca porque es peligroso.',
      grade9: 'Hoy en día intento llevar una dieta equilibrada y suelo correr por el parque tres veces por semana para reducir el estrés. Cuando era más joven, comía demasiados dulces y apenas hacía ejercicio, por lo que siempre me sentía cansado. Sin embargo, este año he dejado de beber refrescos azucarados y he notado una gran mejora. En mi opinión, es imprescindible que los jóvenes duerman lo suficiente y eviten el tabaco si quieren cuidar su bienestar.'
    },
    education: {
      prompt50: 'Escribe aproximadamente 50 palabras (Foundation Q2 — 5 bullets):\n• Tu instituto · Tu asignatura favorita · El uniforme · Tus profesores · Qué vas a estudiar el año que viene.',
      prompt90: 'Escribe aproximadamente 90 palabras sobre tu instituto y tu futuro:\n• Tu opinión sobre tu instituto y tus asignaturas.\n• Un día memorable en el colegio.\n• Tus planes después de los exámenes GCSE.',
      prompt150: 'Escribe aproximadamente 150 palabras (Higher Q3 — 2 open bullets):\n• Tu experiencia en el instituto y qué cambiarías si fueras el director o la directora.\n• Las ventajas de ir a la universidad frente a hacer un aprendizaje y la importancia de los idiomas para tu carrera.',
      grade5: 'Mi instituto es bastante grande y moderno. Me gusta mucho el español porque la profesora es amable, pero las matemáticas son aburridas. Tenemos que llevar uniforme todos los días y no me gusta. El año pasado fuimos de excursión a un museo y aprendimos mucho. Si apruebo mis exámenes, voy a estudiar en el instituto dos años más porque quiero ir a la universidad.',
      grade9: 'Aunque las normas de mi instituto son bastante estrictas, me encanta el ambiente acogedor y lo mejor son los profesores. Mi asignatura preferida es el español ya que hablar idiomas extranjeros abre muchas puertas en el mundo laboral. El trimestre pasado participé en un intercambio escolar que fue una experiencia inolvidable. Si saco buenas notas este verano, estudiaré el bachillerato y después me gustaría hacer prácticas en una empresa internacional.'
    },
    freetime: {
      prompt50: 'Escribe aproximadamente 50 palabras (Foundation Q2 — 5 bullets):\n• Tu deporte favorito · La música · El cine o las series · Tus amigos · Qué vas a hacer este fin de semana.',
      prompt90: 'Escribe aproximadamente 90 palabras sobre tu tiempo libre:\n• Qué haces normalmente en tu tiempo libre.\n• Qué hiciste el fin de semana pasado.\n• Qué actividad nueva te gustaría probar.',
      prompt150: 'Escribe aproximadamente 150 palabras (Higher Q3 — 2 open bullets):\n• Cómo ha cambiado tu forma de pasar el tiempo libre desde tu infancia y una experiencia memorable reciente.\n• Por qué es esencial tener aficiones saludables fuera del instituto y qué harías con más tiempo libre.',
      grade5: 'En mi tiempo libre juego a los videojuegos y escucho música pop porque me relaja. También quedo con mis amigos los sábados en el parque. El fin de semana pasado fui al polideportivo y jugué al baloncesto con mi primo; fue emocionante. El domingo próximo voy a ver una película en el cine y en el futuro me gustaría aprender a tocar el piano.',
      grade9: 'Por lo general suelo aprovechar mi tiempo libre al aire libre porque me ayuda a desconectar del estrés escolar. El sábado pasado llovió a cántaros, así que me quedé en casa con mis amigos y vimos una comedia española que nos hizo reír muchísimo. El próximo mes voy a apuntarme a un club de senderismo; además, si tuviera más tiempo libre, me encantaría aprender a tocar la guitarra española.'
    },
    festivals: {
      prompt50: 'Escribe aproximadamente 50 palabras (Foundation Q2 — 5 bullets):\n• Tu fiesta favorita · La comida especial · Los regalos · Tu familia · Qué fiesta te gustaría visitar en España.',
      prompt90: 'Escribe aproximadamente 90 palabras sobre las fiestas y costumbres:\n• Cómo celebras una fiesta especial con tu familia.\n• Una fiesta a la que asististe en el pasado.\n• Una celebración del mundo hispano que te gustaría conocer.',
      prompt150: 'Escribe aproximadamente 150 palabras (Higher Q3 — 2 open bullets):\n• Una celebración memorable del pasado (aspectos positivos y negativos) comparada con tus tradiciones familiares.\n• Si las costumbres tradicionales siguen siendo valiosas en el mundo moderno y qué fiesta hispana te fascinaría descubrir.',
      grade5: 'Mi fiesta favorita es la Navidad porque paso tiempo con mi familia y comemos comida deliciosa. Siempre abrimos los regalos por la mañana. El año pasado fui a una fiesta en mi ciudad donde vimos fuegos artificiales y escuchamos música en directo. En el futuro me gustaría ir a España para ver Las Fallas en Valencia porque parece muy interesante y colorido.',
      grade9: 'Cada año celebramos la Nochevieja reuniéndonos con toda la familia y comiendo doce uvas a medianoche para tener buena suerte. El verano pasado asistí a una fiesta tradicional en Valencia; me impresionaron los desfiles coloridos, aunque había demasiado ruido y apenas pude dormir. En el futuro, si pudiera viajar a Latinoamérica, me fascinaría conocer el Día de los Muertos en México porque valoro cómo honran a sus antepasados.'
    },
    celebrity: {
      prompt50: 'Escribe aproximadamente 50 palabras (Foundation Q2 — 5 bullets):\n• Un famoso que admiras · Su profesión · Lo bueno de la fama · Lo malo de la fama · Si quieres ser famoso/a.',
      prompt90: 'Escribe aproximadamente 90 palabras sobre la cultura de los famosos:\n• Un famoso o una famosa que admiras.\n• Las ventajas y desventajas de la fama.\n• Si te gustaría ser famoso/a en el futuro.',
      prompt150: 'Escribe aproximadamente 150 palabras (Higher Q3 — 2 open bullets):\n• El impacto positivo y negativo de los famosos e influencers en la vida de los adolescentes.\n• Un modelo a seguir que admiras (con un ejemplo reciente) y qué harías si tú tuvieras fama y dinero.',
      grade5: 'Admiro mucho a Carlos Alcaraz porque es un tenista español muy bueno y trabajador. Lo bueno de ser famoso es que tienes mucho dinero y puedes viajar por todo el mundo. Sin embargo, lo malo es que los periodistas te siguen siempre. El mes pasado vi un documental sobre su vida. Personalmente, no me gustaría ser famoso porque prefiero tener una vida normal.',
      grade9: 'Admiro profundamente a los deportistas que utilizan su influencia para recaudar fondos y apoyar causas benéficas. Lo positivo de la fama es poder inspirar a los jóvenes, pero lo peor es la pérdida total de privacidad ya que la prensa critica cualquier pequeño error. Hace poco vi una entrevista muy interesante sobre este tema. Personalmente, nunca me gustaría ser famoso porque si perdiera mi intimidad, no sería feliz.'
    },
    travel: {
      prompt50: 'Escribe aproximadamente 50 palabras (Foundation Q2 — 5 bullets):\n• Tu país favorito · El transporte · El alojamiento · Actividades en la playa · El tiempo en verano.',
      prompt90: 'Escribe aproximadamente 90 palabras sobre las vacaciones:\n• Adónde vas normalmente de vacaciones.\n• Unas vacaciones pasadas (lo bueno y lo malo).\n• Tus vacaciones ideales en el futuro.',
      prompt150: 'Escribe aproximadamente 150 palabras (Higher Q3 — 2 open bullets):\n• Un viaje memorable del pasado incluyendo tanto lo mejor como un contratiempo o desastre.\n• El impacto del turismo masivo en los destinos populares y cómo serían tus vacaciones sostenibles ideales.',
      grade5: 'Normalmente voy de vacaciones a España en verano con mis padres. Viajamos en avión y nos alojamos en un hotel cerca de la playa. El año pasado fuimos a Málaga; hizo mucho sol y nadé todos los días, pero perdí mi móvil el último día. El año que viene quiero visitar Barcelona porque me gusta la arquitectura y la comida española.',
      grade9: 'Suelo viajar a la costa mediterránea en verano porque garantiza un clima estupendo y playas limpias. El año pasado nos alojamos en un hotel acogedor en Málaga y probamos tapas deliciosas; sin embargo, el primer día perdí mi maleta en el aeropuerto, lo cual fue frustrante. Si tuviera suficiente dinero en el futuro, viajaría a Perú para descubrir Machu Picchu y practicar español con la gente local.'
    },
    media: {
      prompt50: 'Escribe aproximadamente 50 palabras (Foundation Q2 — 5 bullets):\n• Tu móvil · Las redes sociales · Qué ves en internet · Un peligro de internet · Qué vas a hacer esta noche.',
      prompt90: 'Escribe aproximadamente 90 palabras sobre la tecnología y las redes sociales:\n• Cómo usas la tecnología cada día.\n• Ventajas y desventajas de las redes sociales.\n• Cómo cambiarás tus hábitos digitales en el futuro.',
      prompt150: 'Escribe aproximadamente 150 palabras (Higher Q3 — 2 open bullets):\n• Cómo ha transformado la tecnología nuestra forma de estudiar y comunicarnos (con un ejemplo reciente).\n• Los riesgos de las redes sociales y la inteligencia artificial, y qué medidas debemos tomar para protegernos.',
      grade5: 'Uso mi teléfono móvil todos los días para hablar con mis amigos y ver vídeos divertidos. Por un lado, internet es muy útil para hacer los deberes y aprender vocabulario. Por otro lado, las redes sociales pueden ser peligrosas por el ciberacoso. Ayer estudié con una aplicación de español. En el futuro voy a usar menos el móvil antes de dormir.',
      grade9: 'Hoy en día utilizo mi móvil a diario tanto para organizar mis estudios como para escuchar pódcasts en español. Por un lado, las redes sociales facilitan la comunicación instantánea; por otro lado, es peligroso compartir datos personales y muchos jóvenes están enganchados a la pantalla. La semana pasada dejé el teléfono fuera de mi dormitorio y dormí muchísimo mejor. En el futuro, intentaré desconectar cada noche para proteger mi bienestar.'
    },
    environment: {
      prompt50: 'Escribe aproximadamente 50 palabras (Foundation Q2 — 5 bullets):\n• Tu casa o barrio · Las tiendas o parques · El reciclaje en casa · Un problema local · Qué vas a hacer para ayudar al planeta.',
      prompt90: 'Escribe aproximadamente 90 palabras sobre tu barrio y el medio ambiente:\n• Qué te gusta y qué no te gusta de tu barrio.\n• Qué hiciste recientemente para proteger el planeta.\n• Qué deberíamos hacer en el futuro.',
      prompt150: 'Escribe aproximadamente 150 palabras (Higher Q3 — 2 open bullets):\n• Los problemas medioambientales y sociales de tu zona y una iniciativa ecológica en la que participaste.\n• Qué medidas urgentes deben tomar los ciudadanos y los gobiernos para frenar el cambio climático.',
      grade5: 'Vivo en un barrio tranquilo con muchas tiendas y un parque bonito, pero hay demasiada contaminación por los coches. En casa reciclamos el papel y el plástico todos los días. La semana pasada fui andando al instituto y recogí basura en el parque con mis amigos. En el futuro deberíamos usar más el autobús y ahorrar agua para ayudar al planeta.',
      grade9: 'Vivo en las afueras de una ciudad animada; lo mejor son los espacios verdes, aunque lo peor es la contaminación causada por el tráfico diario. El mes pasado participé en un proyecto ecológico y recogimos residuos plásticos en el parque local, lo cual fue muy gratificante. En mi opinión, es imprescindible que ahorremos energía y que el gobierno invierta en energías renovables; si todos usáramos el transporte público, nuestro planeta tendría un futuro más limpio.'
    }
  };

  return Object.freeze({
    PHOTO_SVGS,
    SPEAKING_CARDS,
    SPEAKING_CARDS_SET2,
    DICTATIONS,
    SENTENCE_BUILDERS,
    WRITING_MODELS
  });
})();
