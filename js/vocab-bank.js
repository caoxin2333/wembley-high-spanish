/* Wembley High Spanish — Expanded AQA GCSE Spanish (8692) Tiered Vocabulary & Exam-Trap Bank
 * Covers all 9 AQA 8692 topics + General High-Frequency Foundation & Higher lexis,
 * tagged with tier (Foundation/Higher), part of speech, and minimum KS3/KS4 year group.
 * Format per entry: "spanish|english|F or H|pos|minYear" */
'use strict';

window.SPANISH_VOCAB_BANK = (() => {
  const RAW_UNITS = {
    identity: [
      'la familia|family|F|noun|7', 'los padres|parents|F|noun|7', 'el padre|father|F|noun|7', 'la madre|mother|F|noun|7',
      'el hermano|brother|F|noun|7', 'la hermana|sister|F|noun|7', 'el hermano mayor|older brother|F|noun|7', 'la hermana menor|younger sister|F|noun|7',
      'el abuelo|grandfather|F|noun|7', 'la abuela|grandmother|F|noun|7', 'el tío|uncle|F|noun|7', 'la tía|aunt|F|noun|7',
      'el primo|male cousin|F|noun|7', 'la prima|female cousin|F|noun|7', 'el hijo|son|F|noun|7', 'la hija|daughter|F|noun|7',
      'el hijo único|only child (m)|F|noun|7', 'el gemelo|twin (m)|F|noun|7', 'el padrastro|stepfather|F|noun|7', 'la madrastra|stepmother|F|noun|7',
      'el hermanastro|stepbrother|F|noun|7', 'el marido|husband|F|noun|7', 'la mujer / esposa|wife|F|noun|7', 'la pareja|partner / couple|F|noun|9',
      'el novio|boyfriend|F|noun|8', 'la novia|girlfriend|F|noun|8', 'el mejor amigo|best friend|F|noun|7', 'el compañero|classmate / companion|F|noun|8',
      'el vecino|neighbour|F|noun|7', 'la mascota|pet|F|noun|7', 'el perro|dog|F|noun|7', 'el gato|cat|F|noun|7',
      'el pelo rubio|blonde hair|F|noun|7', 'el pelo castaño|brown hair|F|noun|7', 'el pelo rizado|curly hair|F|noun|7', 'el pelo liso|straight hair|F|noun|7',
      'los ojos verdes|green eyes|F|noun|7', 'la barba|beard|F|noun|7', 'las gafas|glasses|F|noun|7', 'las pecas|freckles|F|noun|7',
      'alto/a|tall|F|adj|7', 'bajo/a|short (height)|F|adj|7', 'delgado/a|slim|F|adj|7', 'joven|young|F|adj|7',
      'mayor|older|F|adj|7', 'menor|younger|F|adj|7', 'simpático/a|nice / friendly|F|adj|7', 'antipático/a|unfriendly|F|adj|7',
      'amable|kind|F|adj|7', 'divertido/a|fun / funny|F|adj|7', 'gracioso/a|funny|F|adj|7', 'hablador/a|talkative|F|adj|7',
      'tímido/a|shy|F|adj|7', 'trabajador/a|hard-working|F|adj|7', 'perezoso/a|lazy|F|adj|7', 'egoísta|selfish|F|adj|7',
      'generoso/a|generous|F|adj|7', 'honesto/a|honest|F|adj|8', 'paciente|patient|F|adj|8', 'impaciente|impatient|F|adj|8',
      'ruidoso/a|noisy|F|adj|7', 'tranquilo/a|calm / quiet|F|adj|7', 'serio/a|serious|F|adj|7', 'molesto/a|annoying|F|adj|8',
      'mandón/mandona|bossy|F|adj|8', 'fiel|loyal|F|adj|9', 'celoso/a|jealous|F|adj|9', 'estricto/a|strict|F|adj|8',
      'cariñoso/a|affectionate|H|adj|9', 'comprensivo/a|understanding|H|adj|9', 'confiable|trustworthy|H|adj|9', 'maduro/a|mature|H|adj|9',
      'sensible|sensitive (NOT sensible!)|H|adj|9', 'sensato/a|sensible|H|adj|9', 'orgulloso/a|proud|H|adj|9', 'terco/a|stubborn|H|adj|10',
      'solidario/a|supportive / caring|H|adj|10', 'independiente|independent|F|adj|9', 'soltero/a|single (unmarried)|F|adj|9', 'casado/a|married|F|adj|9',
      'llevarse bien|to get on well|F|verb|7', 'llevarse mal|to get on badly|F|verb|7', 'pelearse|to fight / argue|F|verb|7', 'discutir|to argue / discuss|F|verb|8',
      'apoyar|to support|F|verb|8', 'ayudar|to help|F|verb|7', 'escuchar|to listen|F|verb|7', 'entender|to understand|F|verb|8',
      'casarse|to get married|F|verb|9', 'divorciarse|to get divorced|F|verb|9', 'enamorarse|to fall in love|H|verb|9', 'separarse|to separate|H|verb|9',
      'confiar en|to trust|H|verb|9', 'criticar|to criticise|H|verb|9', 'perdonar|to forgive|H|verb|9', 'respetar|to respect|F|verb|8',
      'hacer las paces|to make up (after arguing)|H|phrase|9', 'reírse juntos|to laugh together|F|phrase|8', 'el consejo|advice|F|noun|8', 'la confianza|trust / confidence|H|noun|9',
      'el sentido del humor|sense of humour|F|noun|8', 'la amistad|friendship|F|noun|8', 'la boda|wedding|F|noun|9', 'el matrimonio|marriage|H|noun|9',
      'el respeto|respect|F|noun|8', 'la igualdad|equality|H|noun|10', 'la identidad|identity|F|noun|9', 'la generación|generation|H|noun|10',
      'el apoyo|support|H|noun|9', 'la relación|relationship|F|noun|8', 'el conflicto|conflict / argument|H|noun|10', 'la convivencia|living together|H|noun|10',
      'guardar un secreto|to keep a secret|H|phrase|9', 'pasar tiempo juntos|to spend time together|F|phrase|7', 'tener mucho en común|to have a lot in common|F|phrase|8', 'soportar|to put up with / stand|H|verb|9'
    ],

    health: [
      'la salud|health|F|noun|8', 'el cuerpo|body|F|noun|8', 'la cabeza|head|F|noun|8', 'la garganta|throat|F|noun|8',
      'el estómago|stomach|F|noun|8', 'la espalda|back|F|noun|8', 'el brazo|arm|F|noun|8', 'la pierna|leg|F|noun|8',
      'el pie|foot|F|noun|8', 'la mano|hand|F|noun|8', 'el diente|tooth|F|noun|8', 'el oído|inner ear|F|noun|8',
      'la nariz|nose|F|noun|8', 'el corazón|heart|F|noun|8', 'la piel|skin|H|noun|10', 'los pulmones|lungs|H|noun|10',
      'me duele|my ... hurts (sg.)|F|phrase|8', 'me duelen|my ... hurt (pl.)|F|phrase|8', 'tener fiebre|to have a fever|F|phrase|8', 'tener tos|to have a cough|F|phrase|8',
      'estar resfriado/a|to have a cold|F|phrase|8', 'estar constipado/a|to have a cold (NOT constipated!)|F|phrase|9', 'estar cansado/a|to be tired|F|phrase|7', 'estar enfermo/a|to be ill|F|phrase|8',
      'el médico|doctor|F|noun|8', 'el hospital|hospital|F|noun|8', 'la farmacia|pharmacy|F|noun|8', 'las pastillas|pills / tablets|F|noun|8',
      'la receta|prescription / recipe|H|noun|10', 'la herida|injury / wound|H|noun|10', 'la cita médica|doctor’s appointment|F|noun|9', 'la enfermedad|illness / disease|H|noun|10',
      'la comida sana|healthy food|F|noun|8', 'la comida rápida|fast food|F|noun|8', 'la dieta equilibrada|balanced diet|F|noun|8', 'el desayuno|breakfast|F|noun|7',
      'el almuerzo|lunch|F|noun|7', 'la cena|dinner|F|noun|7', 'la merienda|afternoon snack|F|noun|8', 'la fruta|fruit|F|noun|7',
      'la verdura|vegetables|F|noun|7', 'la ensalada|salad|F|noun|7', 'el pescado|fish|F|noun|7', 'el pollo|chicken|F|noun|7',
      'la carne|meat|F|noun|7', 'el arroz|rice|F|noun|7', 'el pan|bread|F|noun|7', 'el queso|cheese|F|noun|7',
      'los huevos|eggs|F|noun|7', 'los caramelos|sweets|F|noun|8', 'el azúcar|sugar|F|noun|8', 'la sal|salt|F|noun|8',
      'la grasa|fat / grease|F|noun|8', 'el agua|water|F|noun|7', 'el zumo|juice|F|noun|7', 'el refresco|fizzy drink|F|noun|8',
      'los frutos secos|nuts|H|noun|10', 'las legumbres|pulses / beans|H|noun|10', 'los hidratos de carbono|carbohydrates|H|noun|10', 'las proteínas|proteins|H|noun|10',
      'las vitaminas|vitamins|F|noun|9', 'el sabor|flavour / taste|H|noun|10', 'sabroso/a|tasty|F|adj|8', 'sano/a|healthy|F|adj|8',
      'malsano/a|unhealthy|F|adj|8', 'vegetariano/a|vegetarian|F|adj|8', 'vegano/a|vegan|F|adj|9', 'azucarado/a|sugary|H|adj|10',
      'el ejercicio|exercise|F|noun|8', 'el gimnasio|gym|F|noun|8', 'entrenar|to train|F|verb|8', 'correr|to run|F|verb|7',
      'mantenerse en forma|to keep fit|F|phrase|8', 'llevar una vida sana|to lead a healthy life|F|phrase|8', 'desayunar|to have breakfast|F|verb|7', 'cenar|to have dinner|F|verb|7',
      'acostarse temprano|to go to bed early|F|phrase|8', 'dormir bien|to sleep well|F|phrase|8', 'descansar|to rest|F|verb|8', 'relajarse|to relax|F|verb|8',
      'fumar|to smoke|F|verb|8', 'el tabaco|tobacco|F|noun|9', 'el alcohol|alcohol|F|noun|9', 'las drogas|drugs|F|noun|9',
      'dejar de fumar|to give up smoking|F|phrase|9', 'evitar el estrés|to avoid stress|H|phrase|10', 'el estrés|stress|F|noun|9', 'la ansiedad|anxiety|H|noun|10',
      'el bienestar|wellbeing|H|noun|10', 'la salud mental|mental health|H|noun|10', 'el hábito|habit|F|noun|9', 'la rutina|routine|F|noun|8',
      'el sueño|sleep / dream|F|noun|9', 'el insomnio|insomnia|H|noun|10', 'la adicción|addiction|H|noun|10', 'perjudicial|harmful|H|adj|10',
      'beneficioso/a|beneficial|H|adj|10', 'agotador/a|exhausting|H|adj|10', 'engordar|to put on weight|H|verb|10', 'adelgazar|to lose weight|H|verb|10',
      'cuidar|to look after|F|verb|8', 'mejorar|to improve|F|verb|9', 'empeorar|to get worse|H|verb|10', 'recuperarse|to recover|H|verb|10',
      'sentirse bien|to feel well|F|phrase|8', 'tomar el aire|to get fresh air|F|phrase|9', 'hacer dieta|to be on a diet|F|phrase|9', 'sufrir|to suffer|H|verb|10',
      'la presión|pressure|H|noun|10', 'el equilibrio|balance|H|noun|10', 'el consejo médico|medical advice|H|noun|10', 'prevenir|to prevent|H|verb|10'
    ],

    education: [
      'el instituto|secondary school|F|noun|7', 'el colegio|school|F|noun|7', 'la escuela primaria|primary school|F|noun|9', 'la asignatura|school subject|F|noun|7',
      'las matemáticas|maths|F|noun|7', 'las ciencias|science|F|noun|7', 'el español|Spanish|F|noun|7', 'el inglés|English|F|noun|7',
      'la historia|history|F|noun|7', 'la geografía|geography|F|noun|7', 'la informática|IT / computing|F|noun|7', 'la educación física|PE|F|noun|7',
      'el dibujo / arte|art|F|noun|7', 'la música|music|F|noun|7', 'el teatro|drama|F|noun|7', 'los idiomas|languages|F|noun|7',
      'el profesor / la profesora|teacher|F|noun|7', 'el director|headteacher|F|noun|8', 'el alumno / la alumna|pupil|F|noun|7', 'el estudiante|student|F|noun|7',
      'el aula|classroom|F|noun|7', 'la biblioteca|library (NOT bookshop!)|F|noun|7', 'el laboratorio|laboratory|F|noun|7', 'el comedor|canteen|F|noun|7',
      'el patio|playground|F|noun|7', 'el gimnasio escolar|school gym|F|noun|7', 'las instalaciones|facilities|F|noun|9', 'el horario|timetable|F|noun|7',
      'el recreo|break time|F|noun|7', 'la clase|lesson / class|F|noun|7', 'el trimestre|term|F|noun|8', 'los deberes|homework|F|noun|7',
      'el examen|exam|F|noun|7', 'las notas|grades / marks|F|noun|8', 'el uniforme|uniform|F|noun|7', 'la corbata|tie|F|noun|7',
      'la chaqueta|blazer / jacket|F|noun|7', 'la camisa|shirt|F|noun|7', 'los zapatos|shoes|F|noun|7', 'las normas|rules|F|noun|8',
      'el comportamiento|behaviour|H|noun|9', 'el castigo|detention / punishment|H|noun|9', 'el acoso escolar|bullying|H|noun|9', 'la excursión|school trip|F|noun|7',
      'el intercambio|school exchange|H|noun|9', 'el club extraescolar|after-school club|F|noun|8', 'la carpeta|folder (NOT carpet!)|F|noun|7', 'el cuaderno|exercise book|F|noun|7',
      'el diccionario|dictionary|F|noun|7', 'la pizarra|board / whiteboard|F|noun|7', 'aprobar|to pass (an exam)|F|verb|8', 'suspender|to fail (an exam)|F|verb|8',
      'sacar buenas notas|to get good grades|F|phrase|8', 'repasar|to revise|F|verb|8', 'explicar|to explain|F|verb|7', 'preguntar|to ask|F|verb|7',
      'contestar|to answer|F|verb|7', 'concentrarse|to concentrate|F|verb|9', 'esforzarse|to make an effort|H|verb|9', 'enseñar|to teach|F|verb|8',
      'aprender|to learn|F|verb|7', 'asistir a clase|to attend class|F|phrase|8', 'llevar uniforme|to wear uniform|F|phrase|7', 'estar prohibido|to be forbidden|F|phrase|8',
      'el bachillerato|A-levels / sixth form|F|noun|9', 'la universidad|university|F|noun|9', 'la carrera|university degree / career|F|noun|9', 'el título|qualification / degree|H|noun|10',
      'el aprendizaje|apprenticeship|H|noun|9', 'la formación profesional|vocational training|H|noun|10', 'las prácticas laborales|work experience|H|noun|9', 'el año sabático|gap year|H|noun|10',
      'el trabajo|job / work|F|noun|9', 'el empleo|employment / job|F|noun|9', 'el paro / desempleo|unemployment|H|noun|10', 'la empresa|company / firm|F|noun|9',
      'la oficina|office|F|noun|9', 'el jefe / la jefa|boss|F|noun|9', 'el compañero de trabajo|colleague|F|noun|9', 'el sueldo|salary / wage|H|noun|9',
      'la entrevista|interview|F|noun|9', 'el currículum|CV|F|noun|9', 'la experiencia laboral|work experience|F|noun|9', 'las habilidades|skills|H|noun|10',
      'el abogado|lawyer|F|noun|9', 'el ingeniero|engineer|F|noun|9', 'el enfermero|nurse|F|noun|9', 'el periodista|journalist|F|noun|9',
      'el cocinero|chef|F|noun|9', 'el empresario|businessperson|H|noun|10', 'el científico|scientist|F|noun|9', 'el programador|programmer|F|noun|9',
      'exigente|demanding|H|adj|9', 'gratificante|rewarding|H|adj|10', 'bien pagado|well-paid|F|adj|9', 'mal pagado|badly paid|F|adj|9',
      'útil|useful|F|adj|7', 'inútil|useless|F|adj|7', 'práctico/a|practical|F|adj|8', 'aburrido/a|boring|F|adj|7',
      'obligatorio/a|compulsory|F|adj|8', 'voluntario/a|voluntary|F|adj|9', 'acogedor/a|welcoming|H|adj|9', 'ambicioso/a|ambitious|H|adj|9',
      'ganar dinero|to earn money|F|phrase|9', 'buscar empleo|to look for work|F|phrase|9', 'conseguir un trabajo|to get a job|F|phrase|9', 'trabajar a tiempo parcial|to work part-time|H|phrase|10',
      'trabajar desde casa|to work from home|F|phrase|9', 'abrir muchas puertas|to open many doors|H|phrase|9', 'la jornada laboral|working day|H|noun|10', 'el ascenso|promotion|H|noun|10'
    ],

    freetime: [
      'el tiempo libre|free time|F|noun|7', 'el pasatiempo|hobby / pastime|F|noun|7', 'la afición|hobby / interest|F|noun|8', 'el deporte|sport|F|noun|7',
      'el fútbol|football|F|noun|7', 'el baloncesto|basketball|F|noun|7', 'el tenis|tennis|F|noun|7', 'la natación|swimming|F|noun|7',
      'el ciclismo|cycling|F|noun|7', 'el atletismo|athletics|F|noun|8', 'la gimnasia|gymnastics|F|noun|7', 'el boxeo|boxing|F|noun|8',
      'el patinaje|skating|F|noun|8', 'el esquí|skiing|F|noun|8', 'el senderismo|hiking|H|noun|9', 'el ajedrez|chess|F|noun|8',
      'el partido|match / game|F|noun|7', 'el equipo|team|F|noun|7', 'el estadio|stadium|F|noun|7', 'el polideportivo|sports centre|F|noun|7',
      'la piscina|swimming pool|F|noun|7', 'la pista|court / track|F|noun|8', 'el torneo|tournament|H|noun|9', 'el campeonato|championship|H|noun|9',
      'ganar|to win|F|verb|7', 'perder|to lose|F|verb|7', 'empatar|to draw (score)|H|verb|9', 'marcar un gol|to score a goal|F|phrase|7',
      'apuntarse a|to sign up for / join|H|verb|9', 'participar|to take part|F|verb|8', 'competir|to compete|H|verb|9', 'entrenarse|to train|F|verb|8',
      'la música pop|pop music|F|noun|7', 'la música clásica|classical music|F|noun|7', 'el concierto|concert|F|noun|7', 'la canción|song|F|noun|7',
      'la letra|lyrics|H|noun|9', 'el ritmo|rhythm|F|noun|8', 'la guitarra|guitar|F|noun|7', 'el piano|piano|F|noun|7',
      'la batería|drums|F|noun|8', 'el grupo musical|band|F|noun|7', 'el cantante|singer|F|noun|7', 'tocar un instrumento|to play an instrument|F|phrase|7',
      'el cine|cinema|F|noun|7', 'la película|film|F|noun|7', 'la comedia|comedy|F|noun|7', 'la película de terror|horror film|F|noun|7',
      'la ciencia ficción|science fiction|F|noun|7', 'el documental|documentary|F|noun|8', 'los dibujos animados|cartoons|F|noun|7', 'la serie|TV series|F|noun|7',
      'el episodio|episode|F|noun|8', 'los subtítulos|subtitles|H|noun|9', 'en versión original|in the original language|H|phrase|9', 'el teatro musical|musical theatre|F|noun|8',
      'la obra de teatro|play (theatre)|H|noun|9', 'el escenario|stage|H|noun|9', 'la entrada|ticket (entry)|F|noun|7', 'el argumento|plot|H|noun|10',
      'los efectos especiales|special effects|F|noun|8', 'la crítica|review / criticism|H|noun|10', 'el libro|book|F|noun|7', 'la novela|novel|F|noun|8',
      'el cómic|comic|F|noun|7', 'la revista|magazine|F|noun|7', 'el periódico|newspaper|F|noun|8', 'la lectura|reading|F|noun|9',
      'salir con amigos|to go out with friends|F|phrase|7', 'quedar con amigos|to meet up with friends|F|phrase|7', 'ir de compras|to go shopping|F|phrase|7', 'la bolera|bowling alley|F|noun|7',
      'el centro comercial|shopping centre|F|noun|7', 'el parque|park|F|noun|7', 'el museo|museum|F|noun|7', 'el restaurante|restaurant|F|noun|7',
      'la cafetería|café|F|noun|7', 'los videojuegos|video games|F|noun|7', 'la consola|games console|F|noun|7', 'sacar fotos|to take photos|F|phrase|7',
      'dibujar|to draw|F|verb|7', 'pintar|to paint|F|verb|7', 'montar en bici|to ride a bike|F|phrase|7', 'pasear|to go for a walk|F|verb|7',
      'suelo + infinitivo|I usually (do)|F|phrase|8', 'desconectar|to switch off / unwind|H|verb|9', 'emocionante|exciting|F|adj|7', 'entretenido/a|entertaining|F|adj|8',
      'relajante|relaxing|F|adj|8', 'fascinante|fascinating|F|adj|8', 'decepcionante|disappointing|H|adj|9', 'predecible|predictable|H|adj|10',
      'inolvidable|unforgettable|H|adj|9', 'caro/a|expensive|F|adj|7', 'barato/a|cheap|F|adj|7', 'gratis|free of charge|F|adj|7',
      'hace sol|it is sunny|F|phrase|7', 'llueve|it rains|F|phrase|7', 'hace viento|it is windy|F|phrase|7', 'hace buen tiempo|the weather is nice|F|phrase|7',
      'al aire libre|outdoors / in the open air|F|phrase|8', 'pasarlo bomba|to have a brilliant time|H|phrase|9', 'valer la pena|to be worth it|H|phrase|10', 'el ocio|leisure|H|noun|10'
    ],

    festivals: [
      'la fiesta|festival / party|F|noun|7', 'la celebración|celebration|F|noun|8', 'las costumbres|customs|F|noun|8', 'la tradición|tradition|F|noun|8',
      'la cultura|culture|F|noun|8', 'la Navidad|Christmas|F|noun|7', 'la Nochebuena|Christmas Eve|F|noun|8', 'la Nochevieja|New Year’s Eve|F|noun|8',
      'el Año Nuevo|New Year|F|noun|7', 'los Reyes Magos|Three Kings (6 Jan)|F|noun|8', 'la Semana Santa|Easter / Holy Week|F|noun|8', 'el cumpleaños|birthday|F|noun|7',
      'el Día de los Muertos|Day of the Dead|F|noun|8', 'Las Fallas|Las Fallas (Valencia)|F|noun|8', 'La Tomatina|La Tomatina (Buñol)|F|noun|8', 'La Feria de Abril|April Fair (Seville)|F|noun|8',
      'San Fermín|Running of the Bulls|F|noun|9', 'el Carnaval|Carnival|F|noun|8', 'el desfile|parade|F|noun|8', 'la procesión|procession|H|noun|9',
      'los fuegos artificiales|fireworks|F|noun|8', 'la hoguera|bonfire|H|noun|9', 'el disfraz|fancy dress costume|F|noun|8', 'el traje tradicional|traditional outfit|F|noun|8',
      'el baile flamenco|flamenco dancing|F|noun|8', 'la música en directo|live music|F|noun|8', 'la plaza mayor|main square|F|noun|8', 'las calles decoradas|decorated streets|F|noun|8',
      'las luces|lights|F|noun|7', 'las flores|flowers|F|noun|7', 'las velas|candles|F|noun|8', 'la ofrenda|altar / offering (Día de los Muertos)|F|noun|8',
      'la calavera|skull (Mexican art)|F|noun|8', 'los antepasados|ancestors|H|noun|9', 'el recuerdo|memory / souvenir|F|noun|8', 'el regalo|present / gift|F|noun|7',
      'la tarjeta|card|F|noun|7', 'la tarta|cake|F|noun|7', 'las doce uvas|twelve grapes (midnight)|F|noun|8', 'el turrón|Spanish nougat|F|noun|8',
      'los churros|churros|F|noun|7', 'la paella|paella|F|noun|7', 'las tapas|tapas|F|noun|7', 'el plato típico|typical dish|F|noun|8',
      'el banquete|feast|H|noun|10', 'la sobremesa|after-dinner chat at the table|H|noun|10', 'el ambiente|atmosphere|F|noun|8', 'la alegría|joy / happiness|H|noun|9',
      'el ruido|noise|F|noun|8', 'la multitud|crowd|H|noun|9', 'asistir a|to attend (NOT assist!)|F|verb|8', 'celebrar|to celebrate|F|verb|7',
      'reunirse|to get together|F|verb|8', 'disfrazarse|to dress up|F|verb|8', 'encender|to light (candles/fire)|H|verb|9', 'quemar|to burn|H|verb|9',
      'tirar tomates|to throw tomatoes|F|phrase|8', 'recordar|to remember (NOT record!)|F|verb|8', 'honrar|to honour|H|verb|10', 'mantener vivo|to keep alive|H|phrase|9',
      'compartir|to share|F|verb|7', 'invitar|to invite|F|verb|7', 'decorar|to decorate|F|verb|8', 'rezar|to pray|H|verb|10',
      'colorido/a|colourful|F|adj|8', 'espectacular|spectacular|F|adj|8', 'animado/a|lively|F|adj|8', 'tradicional|traditional|F|adj|8',
      'religioso/a|religious|F|adj|9', 'histórico/a|historical|F|adj|8', 'único/a|unique|F|adj|9', 'impresionante|impressive|F|adj|8',
      'conmovedor/a|moving / touching|H|adj|10', 'el patrimonio|heritage|H|noun|10', 'las raíces|roots (cultural)|H|noun|10', 'la medianoche|midnight|F|noun|8',
      'tener buena suerte|to have good luck|F|phrase|8', 'dar la bienvenida|to welcome|H|phrase|9', 'unir a la comunidad|to unite the community|H|phrase|10', 'el origen|origin|H|noun|9'
    ],

    celebrity: [
      'el famoso / la famosa|celebrity|F|noun|7', 'la fama|fame|F|noun|7', 'la estrella|star|F|noun|7', 'el ídolo|idol|F|noun|8',
      'el actor / la actriz|actor / actress|F|noun|7', 'el deportista|sportsperson|F|noun|7', 'el futbolista|footballer|F|noun|7', 'el tenista|tennis player|F|noun|8',
      'el músico|musician|F|noun|7', 'el modelo|model|F|noun|8', 'el influencer|influencer|F|noun|8', 'el seguidor|follower|F|noun|8',
      'el aficionado|fan|F|noun|8', 'el éxito|success (NOT exit!)|F|noun|8', 'el talento|talent|F|noun|8', 'la riqueza|wealth|H|noun|9',
      'el dinero|money|F|noun|7', 'la mansión|mansion|F|noun|8', 'el lujo|luxury|H|noun|9', 'el premio|award / prize|F|noun|8',
      'la entrevista televisiva|TV interview|F|noun|8', 'la alfombra roja|red carpet|F|noun|9', 'la prensa|the press|H|noun|9', 'los paparazzi|paparazzi|F|noun|9',
      'el titular|headline|H|noun|10', 'el rumor|rumour|H|noun|10', 'el escándalo|scandal|H|noun|10', 'la privacidad|privacy|F|noun|8',
      'la intimidad|private life / privacy|H|noun|10', 'el modelo a seguir|role model|H|noun|9', 'la influencia|influence|F|noun|9', 'la responsabilidad|responsibility|H|noun|9',
      'la causa benéfica|charity cause|H|noun|9', 'la organización benéfica|charity organisation|H|noun|9', 'recaudar fondos|to raise funds|H|phrase|9', 'donar dinero|to donate money|F|phrase|9',
      'la gira|tour (music)|H|noun|9', 'el disco / álbum|album|F|noun|8', 'la trayectoria|career path|H|noun|10', 'la presión mediática|media pressure|H|noun|10',
      'la imagen|image|F|noun|9', 'la apariencia|appearance|H|noun|10', 'admirar|to admire|F|verb|7', 'inspirar|to inspire|F|verb|8',
      'influir en|to influence|H|verb|9', 'seguir|to follow|F|verb|8', 'triunfar|to succeed / triumph|H|verb|10', 'destacar|to stand out|H|verb|10',
      'colaborar|to collaborate|H|verb|9', 'patrocinar|to sponsor|H|verb|10', 'promover|to promote|H|verb|10', 'juzgar|to judge|H|verb|10',
      'envidiar|to envy|H|verb|10', 'perseguir|to chase / pursue|H|verb|10', 'famoso/a|famous|F|adj|7', 'conocido/a|well-known|F|adj|8',
      'talentoso/a|talented|F|adj|8', 'humilde|humble|H|adj|9', 'arrogante|arrogant|H|adj|9', 'materialista|materialistic|H|adj|9',
      'superficial|superficial / shallow|H|adj|10', 'auténtico/a|authentic|H|adj|9', 'falso/a|fake / false|F|adj|8', 'admirable|admirable|H|adj|9',
      'influyente|influential|H|adj|9', 'caritativo/a|charitable|H|adj|10', 'lo bueno es que|the good thing is that|F|phrase|9', 'lo malo es que|the bad thing is that|F|phrase|9',
      'lo mejor de la fama|the best thing about fame|F|phrase|9', 'lo peor de la fama|the worst thing about fame|F|phrase|9', 'ser un buen ejemplo|to be a good example|F|phrase|8', 'dar a conocer|to raise awareness of|H|phrase|10'
    ],

    travel: [
      'las vacaciones|holidays|F|noun|8', 'el viaje|journey / trip|F|noun|8', 'el turismo|tourism|F|noun|8', 'el turista|tourist|F|noun|8',
      'el extranjero|abroad|F|noun|8', 'el país|country|F|noun|7', 'España|Spain|F|noun|7', 'México|Mexico|F|noun|8',
      'Perú|Peru|F|noun|9', 'Argentina|Argentina|F|noun|8', 'Colombia|Colombia|F|noun|8', 'Costa Rica|Costa Rica|F|noun|9',
      'la costa|coast|F|noun|8', 'la playa|beach|F|noun|8', 'el mar|sea|F|noun|8', 'la isla|island|F|noun|8',
      'la montaña|mountain|F|noun|8', 'el campo|countryside|F|noun|8', 'la ciudad|city|F|noun|7', 'el pueblo|town / village|F|noun|7',
      'el avión|plane|F|noun|8', 'el tren|train|F|noun|8', 'el barco|boat / ferry|F|noun|8', 'el coche|car|F|noun|7',
      'el autocar|coach|F|noun|8', 'el metro|underground / tube|F|noun|8', 'el aeropuerto|airport|F|noun|8', 'la estación|station|F|noun|7',
      'el billete de ida y vuelta|return ticket|F|noun|8', 'el pasaporte|passport|F|noun|8', 'la maleta|suitcase|F|noun|8', 'el equipaje|luggage|H|noun|9',
      'el vuelo|flight|F|noun|8', 'el retraso|delay|H|noun|9', 'el hotel|hotel|F|noun|8', 'el albergue juvenil|youth hostel|F|noun|9',
      'el camping|campsite|F|noun|8', 'el apartamento|apartment|F|noun|8', 'la habitación doble|double room|F|noun|8', 'la recepción|reception|F|noun|8',
      'la reserva|booking / reservation|F|noun|8', 'el aire acondicionado|air conditioning|F|noun|9', 'la vista al mar|sea view|F|noun|8', 'la pensión completa|full board|H|noun|10',
      'el personal|staff|F|noun|9', 'el monumento|monument|F|noun|8', 'el castillo|castle|F|noun|8', 'la catedral|cathedral|F|noun|8',
      'el paisaje|landscape / scenery|H|noun|9', 'la gastronomía|gastronomy / food|H|noun|10', 'la oficina de turismo|tourist office|F|noun|8', 'el mapa|map|F|noun|8',
      'la guía|guidebook / guide|F|noun|9', 'el destino|destination|F|noun|9', 'la aventura|adventure|F|noun|8', 'la selva|rainforest / jungle|H|noun|10',
      'alojarse|to stay (accommodation)|F|verb|8', 'viajar|to travel|F|verb|8', 'reservar|to book|F|verb|8', 'volar|to fly|F|verb|8',
      'llegar|to arrive|F|verb|8', 'salir|to leave / depart|F|verb|7', 'tomar el sol|to sunbathe|F|phrase|8', 'hacer turismo|to go sightseeing|F|phrase|8',
      'probar comida típica|to try local food|F|phrase|8', 'comprar recuerdos|to buy souvenirs|F|phrase|8', 'alquilar una bici|to hire a bike|F|phrase|9', 'perder la maleta|to lose one’s suitcase|F|phrase|9',
      'quejarse|to complain|H|verb|9', 'reembolsar|to refund|H|verb|10', 'funcionar|to work (machine)|F|verb|9', 'recomendar|to recommend|F|verb|9',
      'descubrir|to discover|F|verb|9', 'explorar|to explore|F|verb|9', 'soleado/a|sunny|F|adj|8', 'caluroso/a|hot|F|adj|8',
      'pintoresco/a|picturesque|H|adj|10', 'turístico/a|touristy|F|adj|9', 'abarrotado/a|packed / overcrowded|H|adj|10', 'sucio/a|dirty|F|adj|8',
      'limpio/a|clean|F|adj|8', 'cómodo/a|comfortable|F|adj|8', 'lujoso/a|luxurious|H|adj|10', 'desastroso/a|disastrous|H|adj|10',
      'el vuelo retrasado|delayed flight|H|noun|9', 'la quemadura de sol|sunburn|H|noun|10', 'el robo|theft|H|noun|10', 'el turismo sostenible|sustainable tourism|H|noun|10',
      'hacer cola|to queue|F|phrase|9', 'perder el tren|to miss the train|F|phrase|9', 'sin duda|without a doubt|F|phrase|9', 'en el verano|in summer|F|phrase|7'
    ],

    media: [
      'la tecnología|technology|F|noun|8', 'el teléfono móvil|mobile phone|F|noun|7', 'el ordenador|computer|F|noun|7', 'el portátil|laptop|F|noun|8',
      'la tableta|tablet|F|noun|8', 'la pantalla|screen|F|noun|8', 'el teclado|keyboard|F|noun|8', 'los auriculares|headphones|F|noun|8',
      'internet|the internet|F|noun|7', 'la red wifi|wi-fi network|F|noun|8', 'las redes sociales|social media|F|noun|8', 'la aplicación|app|F|noun|8',
      'la página web|website|F|noun|8', 'el correo electrónico|email|F|noun|8', 'el mensaje|message|F|noun|7', 'la llamada|call|F|noun|8',
      'la videollamada|video call|F|noun|8', 'el pódcast|podcast|F|noun|8', 'el blog|blog|F|noun|8', 'el vídeo|video|F|noun|7',
      'la foto|photo|F|noun|7', 'el perfil|profile|F|noun|8', 'la cuenta|account|F|noun|8', 'la contraseña|password|H|noun|9',
      'los datos personales|personal data|F|noun|9', 'el archivo|file|H|noun|10', 'el enlace|link|H|noun|10', 'la batería del móvil|phone battery|F|noun|8',
      'el cargador|charger|F|noun|8', 'la cobertura|phone signal|H|noun|10', 'las noticias|the news|F|noun|8', 'el telediario|TV news|F|noun|9',
      'la radio|radio|F|noun|7', 'la publicidad|advertising|H|noun|10', 'el anuncio|advert|F|noun|9', 'la información|information|F|noun|8',
      'la desinformación|misinformation|H|noun|10', 'las noticias falsas|fake news|H|noun|10', 'el ciberacoso|cyberbullying|H|noun|9', 'el peligro|danger|F|noun|8',
      'el riesgo|risk|H|noun|9', 'la ventaja|advantage|F|noun|8', 'la desventaja|disadvantage|F|noun|8', 'la distracción|distraction|H|noun|9',
      'la inteligencia artificial|artificial intelligence|H|noun|10', 'el algoritmo|algorithm|H|noun|10', 'usar / utilizar|to use|F|verb|7', 'mandar / enviar|to send|F|verb|8',
      'recibir|to receive|F|verb|8', 'descargar|to download|F|verb|8', 'subir|to upload|F|verb|8', 'compartir datos|to share data|F|phrase|8',
      'publicar|to post / publish|F|verb|8', 'buscar información|to search for info|F|phrase|8', 'chatear|to chat online|F|verb|8', 'navegar por internet|to surf the internet|F|phrase|8',
      'comunicarse|to communicate|F|verb|8', 'conectar|to connect|F|verb|8', 'bloquear|to block|F|verb|9', 'borrar|to delete|F|verb|9',
      'guardar|to save (file)|F|verb|8', 'grabar|to record|F|verb|9', 'distraer|to distract|H|verb|9', 'proteger la cuenta|to protect the account|H|phrase|9',
      'estar enganchado/a|to be hooked / addicted|H|phrase|9', 'estar en línea|to be online|F|phrase|8', 'en directo|live (broadcast)|H|phrase|9', 'cara a cara|face to face|F|phrase|8',
      'digital|digital|F|adj|8', 'gratuito/a|free (no cost)|H|adj|9', 'peligroso/a|dangerous|F|adj|8', 'seguro/a|safe / secure|F|adj|8',
      'rápido/a|fast|F|adj|7', 'lento/a|slow|F|adj|7', 'instantáneo/a|instant|H|adj|10', 'imprescindible|essential / indispensable|H|adj|10',
      'adictivo/a|addictive|H|adj|9', 'interactivo/a|interactive|F|adj|9', 'privado/a|private|F|adj|8', 'público/a|public|F|adj|8'
    ],

    environment: [
      'la casa|house / home|F|noun|7', 'el piso|flat / apartment|F|noun|7', 'el dormitorio|bedroom|F|noun|7', 'el salón|living room|F|noun|7',
      'la cocina|kitchen|F|noun|7', 'el cuarto de baño|bathroom|F|noun|7', 'el jardín|garden|F|noun|7', 'el garaje|garage|F|noun|7',
      'la cama|bed|F|noun|7', 'la mesa|table|F|noun|7', 'la silla|chair|F|noun|7', 'el armario|wardrobe|F|noun|7',
      'encima de|on top of|F|prep|7', 'debajo de|underneath|F|prep|7', 'al lado de|next to|F|prep|7', 'enfrente de|opposite|F|prep|7',
      'detrás de|behind|F|prep|7', 'delante de|in front of|F|prep|7', 'entre|between|F|prep|7', 'cerca de|near to|F|prep|7',
      'lejos de|far from|F|prep|7', 'el barrio|neighbourhood|F|noun|7', 'el centro|town centre|F|noun|7', 'las afueras|outskirts / suburbs|H|noun|9',
      'la calle|street|F|noun|7', 'la tienda|shop|F|noun|7', 'el supermercado|supermarket|F|noun|7', 'el mercado|market|F|noun|7',
      'el ayuntamiento|town hall / council|H|noun|9', 'el carril bici|cycle lane|H|noun|9', 'el transporte público|public transport|F|noun|8', 'el autobús|bus|F|noun|7',
      'los espacios verdes|green spaces|F|noun|8', 'el tráfico|traffic|F|noun|8', 'el atasco|traffic jam|H|noun|9', 'las tareas domésticas|household chores|F|noun|7',
      'poner la mesa|to set the table|F|phrase|7', 'lavar los platos|to wash the dishes|F|phrase|7', 'ordenar el dormitorio|to tidy the bedroom|F|phrase|7', 'sacar la basura|to take out the rubbish|F|phrase|7',
      'el medio ambiente|the environment|F|noun|8', 'el planeta|the planet|F|noun|8', 'la Tierra|the Earth|F|noun|8', 'la naturaleza|nature|F|noun|8',
      'la contaminación|pollution|F|noun|8', 'el cambio climático|climate change|F|noun|8', 'el calentamiento global|global warming|H|noun|9', 'la basura|rubbish / litter|F|noun|8',
      'los residuos|waste|H|noun|10', 'el plástico|plastic|F|noun|8', 'el vidrio|glass|F|noun|8', 'el papel|paper|F|noun|7',
      'el cartón|cardboard|F|noun|8', 'la bolsa de plástico|plastic bag|F|noun|8', 'el contenedor|recycling bin|F|noun|8', 'el reciclaje|recycling|F|noun|8',
      'el humo|smoke / fumes|F|noun|9', 'los gases de efecto invernadero|greenhouse gases|H|noun|10', 'la deforestación|deforestation|H|noun|10', 'la sequía|drought|H|noun|10',
      'la inundación|flood|H|noun|10', 'el incendio forestal|forest fire|H|noun|10', 'las especies en peligro|endangered species|H|noun|10', 'la huella de carbono|carbon footprint|H|noun|10',
      'las energías renovables|renewable energy|H|noun|9', 'la energía solar|solar energy|F|noun|9', 'la energía eólica|wind energy|H|noun|10', 'el petróleo|oil / petrol|H|noun|10',
      'la electricidad|electricity|F|noun|8', 'el agua potable|drinking water|H|noun|10', 'la pobreza|poverty|H|noun|10', 'la desigualdad|inequality|H|noun|10',
      'los sin techo|homeless people|H|noun|10', 'el voluntariado|volunteering|H|noun|10', 'la solución|solution|F|noun|8', 'el gobierno|government|F|noun|9',
      'reciclar|to recycle|F|verb|8', 'reutilizar|to reuse|F|verb|8', 'reducir|to reduce|F|verb|8', 'proteger|to protect|F|verb|8',
      'ahorrar energía|to save energy|F|phrase|8', 'apagar las luces|to turn off lights|F|phrase|8', 'malgastar|to waste|H|verb|9', 'contaminar|to pollute|F|verb|8',
      'destruir|to destroy|H|verb|9', 'plantar árboles|to plant trees|F|phrase|8', 'recoger basura|to pick up litter|F|phrase|8', 'frenar|to curb / slow down|H|verb|10',
      'invertir en|to invest in|H|verb|10', 'actuar|to act|F|verb|9', 'ecológico/a|eco-friendly|F|adj|8', 'sostenible|sustainable|H|adj|10',
      'renovable|renewable|H|adj|9', 'grave|serious / severe|H|adj|9', 'mundial / global|global|F|adj|9', 'local|local|F|adj|8'
    ],

    general: [
      // Time Markers & Frequency
      'hoy|today|F|adv|7', 'ayer|yesterday|F|adv|7', 'mañana|tomorrow|F|adv|7', 'ahora|now|F|adv|7',
      'ahora mismo|right now|F|phrase|8', 'hoy en día|nowadays|F|phrase|8', 'actualmente|currently (NOT actually!)|H|adv|9', 'antes|before / previously|F|adv|7',
      'después|afterwards|F|adv|7', 'luego|then / later|F|adv|7', 'pronto|soon|F|adv|7', 'tarde|late|F|adv|7',
      'temprano|early|F|adv|7', 'siempre|always|F|adv|7', 'nunca|never|F|adv|7', 'jamás|never ever|H|adv|9',
      'a veces|sometimes|F|phrase|7', 'a menudo|often|F|phrase|7', 'con frecuencia|frequently|H|phrase|9', 'normalmente|normally|F|adv|7',
      'por lo general|generally|F|phrase|8', 'todos los días|every day|F|phrase|7', 'a diario|daily|H|phrase|9', 'casi nunca|almost never|F|phrase|8',
      'casi siempre|almost always|F|phrase|8', 'de vez en cuando|from time to time|F|phrase|8', 'rara vez|rarely|H|phrase|9', 'el año pasado|last year|F|phrase|7',
      'la semana pasada|last week|F|phrase|7', 'el mes pasado|last month|F|phrase|7', 'el año que viene|next year|F|phrase|7', 'el próximo mes|next month|F|phrase|8',
      'hace dos años|two years ago|F|phrase|8', 'desde hace|for (time up to now)|H|phrase|9', 'todavía|still / yet|F|adv|8', 'ya|already|F|adv|8',
      'ya no|no longer / not anymore|F|phrase|8', 'de repente|suddenly|H|phrase|9', 'mientras|while|F|conj|8', 'mientras tanto|meanwhile|H|phrase|10',
      'al principio|at first|F|phrase|8', 'al final|in the end|F|phrase|8', 'de niño/a|as a child|F|phrase|9', 'en el futuro|in the future|F|phrase|7',

      // Connectives, Discourse Markers & Negatives
      'y|and|F|conj|7', 'o|or|F|conj|7', 'pero|but|F|conj|7', 'porque|because|F|conj|7',
      'ya que|since / because|F|conj|8', 'dado que|given that|H|conj|9', 'puesto que|since / seeing that|H|conj|10', 'aunque|although / even though|F|conj|8',
      'sin embargo|however|F|conj|8', 'no obstante|nevertheless / however|H|conj|9', 'en cambio|on the other hand|H|phrase|9', 'por un lado|on the one hand|F|phrase|8',
      'por otro lado|on the other hand|F|phrase|8', 'además|moreover / furthermore|F|adv|7', 'también|also / too|F|adv|7', 'tampoco|neither / not either|F|adv|8',
      'así que|so / therefore|F|conj|8', 'por lo tanto|therefore|H|phrase|9', 'por eso|that is why|F|phrase|8', 'a pesar de|despite|H|phrase|9',
      'en vez de|instead of|F|phrase|8', 'en lugar de|instead of|H|phrase|9', 'es decir|that is to say|H|phrase|10', 'por ejemplo|for example|F|phrase|7',
      'sobre todo|above all / especially|F|phrase|8', 'incluso|even|H|adv|9', 'apenas|hardly / barely|H|adv|9', 'ni… ni…|neither… nor…|F|conj|8',
      'nada|nothing|F|pron|7', 'nadie|nobody|F|pron|7', 'ninguno/a|none / not any|F|pron|8', 'alguien|someone|F|pron|8',
      'algo|something|F|pron|7', 'si|if|F|conj|8', 'cuando|when|F|conj|7', 'donde|where|F|conj|7',

      // Opinions, Qualifiers & Grade 7–9 Starters
      'me gusta|I like|F|phrase|7', 'me encanta|I love|F|phrase|7', 'me apasiona|I am passionate about|H|phrase|9', 'me fascina|it fascinates me|H|phrase|9',
      'odio|I hate|F|verb|7', 'detesto|I detest|F|verb|8', 'prefiero|I prefer|F|verb|7', 'no aguanto|I cannot stand|H|phrase|9',
      'en mi opinión|in my opinion|F|phrase|7', 'creo que|I believe that|F|phrase|7', 'pienso que|I think that|F|phrase|7', 'me parece que|it seems to me that|F|phrase|8',
      'diría que|I would say that|H|phrase|9', 'estoy de acuerdo|I agree|F|phrase|8', 'no estoy de acuerdo|I disagree|F|phrase|8', 'muy|very|F|adv|7',
      'bastante|quite|F|adv|7', 'un poco|a little|F|phrase|7', 'demasiado|too / too much|F|adv|7', 'muchísimo|a huge amount|F|adv|8',
      'sumamente|extremely|H|adv|10', 'completamente|completely|F|adv|8', 'totalmente|totally|F|adv|8', 'realmente|really|F|adv|8',
      'en realidad|actually / in reality|F|phrase|8', 'es importante que|it is important that (+ subj.)|H|phrase|10', 'es imprescindible que|it is essential that (+ subj.)|H|phrase|10', 'ojalá|if only / I hope (+ subj.)|H|adv|10',
      'hay que|one must (+ inf.)|F|phrase|8', 'se debe|one should (+ inf.)|F|phrase|8', 'se puede|one can (+ inf.)|F|phrase|7', 'acabar de|to have just (+ inf.)|H|phrase|9',
      'lo cual|which (referring to whole idea)|H|pron|10', 'antes de + inf.|before (doing)|F|phrase|8', 'después de + inf.|after (doing)|F|phrase|8', 'para + inf.|in order to|F|phrase|7',

      // Question Words, Prepositions & Quantities
      '¿qué?|what?|F|pron|7', '¿quién?|who?|F|pron|7', '¿cuándo?|when?|F|adv|7', '¿dónde?|where?|F|adv|7',
      '¿adónde?|where to?|F|adv|8', '¿por qué?|why?|F|adv|7', '¿cómo?|how?|F|adv|7', '¿cuál?|which?|F|pron|8',
      '¿cuánto/a?|how much?|F|pron|7', '¿cuántos/as?|how many?|F|pron|7', 'con|with|F|prep|7', 'sin|without|F|prep|7',
      'para|for / in order to|F|prep|7', 'por|for / through / because of|F|prep|7', 'hacia|towards|H|prep|9', 'hasta|until / up to|F|prep|8',
      'desde|from / since|F|prep|8', 'durante|during|F|prep|8', 'según|according to|H|prep|9', 'contra|against|F|prep|9',
      'mucho/a|a lot of|F|adj|7', 'poco/a|little / few|F|adj|7', 'todo/a|all / every|F|adj|7', 'cada|each / every|F|adj|7',
      'otro/a|other / another|F|adj|7', 'mismo/a|same|F|adj|8', 'varios/as|several|F|adj|8', 'ambos/as|both|H|adj|9',
      'la mayoría|the majority|H|noun|9', 'la mitad|half|F|noun|8', 'el porcentaje|percentage|H|noun|10', 'demasiados/as|too many|F|adj|8',

      // Essential Cross-Topic Adjectives & Verbs
      'bueno/a|good|F|adj|7', 'malo/a|bad|F|adj|7', 'mejor|better / best|F|adj|7', 'peor|worse / worst|F|adj|7',
      'grande|big|F|adj|7', 'pequeño/a|small|F|adj|7', 'largo/a|long (NOT large!)|F|adj|7', 'corto/a|short (length)|F|adj|7',
      'nuevo/a|new|F|adj|7', 'viejo/a|old|F|adj|7', 'antiguo/a|ancient / former|F|adj|8', 'moderno/a|modern|F|adj|7',
      'fácil|easy|F|adj|7', 'difícil|difficult|F|adj|7', 'posible|possible|F|adj|7', 'imposible|impossible|F|adj|7',
      'necesario/a|necessary|F|adj|8', 'fundamental|fundamental|H|adj|9', 'esencial|essential|H|adj|9', 'diferente|different|F|adj|7',
      'parecido/a|similar|F|adj|9', 'verdadero/a|true / real|F|adj|8', 'fuerte|strong|F|adj|7', 'débil|weak|H|adj|9',
      'feliz|happy|F|adj|7', 'triste|sad|F|adj|7', 'enfadado/a|angry|F|adj|8', 'preocupado/a|worried|F|adj|8',
      'sorprendido/a|surprised|F|adj|8', 'ilusionado/a|excited / looking forward|H|adj|10', 'decidir|to decide|F|verb|8', 'elegir|to choose|F|verb|8',
      'cambiar|to change|F|verb|8', 'intentar|to try|F|verb|8', 'lograr|to achieve / manage|H|verb|10', 'realizar|to carry out (NOT realise!)|H|verb|9',
      'darse cuenta|to realise|H|phrase|10', 'olvidar|to forget|F|verb|8', 'esperar|to hope / wait|F|verb|8', 'necesitar|to need|F|verb|7',
      'parecer|to seem|F|verb|8', 'ocurrir / pasar|to happen|F|verb|8', 'importar|to matter|F|verb|8', 'preocuparse|to worry|F|verb|9',

      // Days, Months, Seasons & Telling the Time
      'el lunes|Monday|F|noun|7', 'el martes|Tuesday|F|noun|7', 'el miércoles|Wednesday|F|noun|7', 'el jueves|Thursday|F|noun|7',
      'el viernes|Friday|F|noun|7', 'el sábado|Saturday|F|noun|7', 'el domingo|Sunday|F|noun|7', 'el fin de semana|weekend|F|noun|7',
      'enero|January|F|noun|7', 'febrero|February|F|noun|7', 'marzo|March|F|noun|7', 'abril|April|F|noun|7',
      'mayo|May|F|noun|7', 'junio|June|F|noun|7', 'julio|July|F|noun|7', 'agosto|August|F|noun|7',
      'septiembre|September|F|noun|7', 'octubre|October|F|noun|7', 'noviembre|November|F|noun|7', 'diciembre|December|F|noun|7',
      'la primavera|spring|F|noun|7', 'el verano|summer|F|noun|7', 'el otoño|autumn|F|noun|7', 'el invierno|winter|F|noun|7',
      'la mañana|morning|F|noun|7', 'la tarde|afternoon / evening|F|noun|7', 'la noche|night|F|noun|7', 'el mediodía|midday / noon|F|noun|8',
      'a las ocho y media|at half past eight|F|phrase|7', 'y cuarto|quarter past|F|phrase|7', 'menos cuarto|quarter to|F|phrase|7', 'en punto|o’clock / on the dot|F|phrase|8',

      // Numbers, Ordinals & Quantities
      'cero|zero|F|num|7', 'diez|ten|F|num|7', 'quince|fifteen|F|num|7', 'veinte|twenty|F|num|7',
      'treinta|thirty|F|num|7', 'cuarenta|forty|F|num|7', 'cincuenta|fifty|F|num|7', 'sesenta|sixty|F|num|7',
      'setenta|seventy|F|num|7', 'ochenta|eighty|F|num|7', 'noventa|ninety|F|num|7', 'cien / ciento|one hundred|F|num|7',
      'quinientos|five hundred|F|num|8', 'mil|one thousand|F|num|8', 'un millón|one million|F|num|9', 'el doble|double|H|noun|9',
      'primero/a|first|F|adj|7', 'segundo/a|second|F|adj|7', 'tercero/a|third|F|adj|7', 'último/a|last / latest|F|adj|7',
      'el precio|price|F|noun|7', 'la cuenta bancaria|bank account|H|noun|10', 'el descuento|discount|F|noun|8', 'la oferta|offer / bargain|F|noun|8',

      // Weather & Climate Expressions
      'hace calor|it is hot|F|phrase|7', 'hace frío|it is cold|F|phrase|7', 'hace mal tiempo|the weather is bad|F|phrase|7', 'está nublado|it is cloudy|F|phrase|7',
      'hay niebla|it is foggy|F|phrase|8', 'hay tormenta|there is a storm|F|phrase|8', 'nieva|it snows|F|phrase|7', 'el pronóstico|weather forecast|H|noun|9',
      'la temperatura|temperature|F|noun|8', 'el grado|degree (temperature)|F|noun|8', 'el cielo|sky|F|noun|7', 'la lluvia|rain|F|noun|7',

      // Colours & Clothes
      'rojo/a|red|F|adj|7', 'azul|blue|F|adj|7', 'verde|green|F|adj|7', 'amarillo/a|yellow|F|adj|7',
      'negro/a|black|F|adj|7', 'blanco/a|white|F|adj|7', 'gris|grey|F|adj|7', 'morado/a|purple|F|adj|7',
      'naranja|orange (colour)|F|adj|7', 'rosa|pink|F|adj|7', 'marrón|brown|F|adj|7', 'oscuro/a|dark|F|adj|7',
      'claro/a|light / clear|F|adj|7', 'la ropa|clothes (NOT rope!)|F|noun|7', 'la camiseta|T-shirt|F|noun|7', 'los pantalones|trousers|F|noun|7',
      'los vaqueros|jeans|F|noun|7', 'el vestido|dress|F|noun|7', 'la falda|skirt|F|noun|7', 'el jersey|jumper / sweater|F|noun|7',
      'el abrigo|coat|F|noun|7', 'las zapatillas|trainers|F|noun|7', 'la talla|clothing size|F|noun|8', 'llevar puesto|to be wearing|F|phrase|8',

      // Shops, Town Places & Directions
      'la panadería|bakery|F|noun|7', 'la carnicería|butcher’s|F|noun|8', 'la librería|bookshop (NOT library!)|F|noun|7', 'la zapatería|shoe shop|F|noun|7',
      'la ropa de segunda mano|second-hand clothes|H|noun|9', 'el banco|bank / bench|F|noun|7', 'la oficina de correos|post office|F|noun|8', 'la comisaría|police station|F|noun|9',
      'la iglesia|church|F|noun|7', 'la mezquita|mosque|F|noun|8', 'el templo|temple|F|noun|8', 'el puente|bridge|F|noun|8',
      'la esquina|corner|F|noun|8', 'el semáforo|traffic lights|F|noun|8', 'el cruce|crossroads|F|noun|8', 'todo recto|straight on|F|phrase|7',
      'a la derecha|on the right|F|phrase|7', 'a la izquierda|on the left|F|phrase|7', 'girar|to turn|F|verb|7', 'cruzar|to cross|F|verb|7',
      'subir al autobús|to get on the bus|F|phrase|8', 'bajar del tren|to get off the train|F|phrase|8', 'a pie / andando|on foot / walking|F|phrase|7', 'la salida|exit|F|noun|7',

      // Nationalities, Countries & Languages
      'español/a|Spanish|F|adj|7', 'británico/a|British|F|adj|7', 'inglés/inglesa|English|F|adj|7', 'escocés/escocesa|Scottish|F|adj|8',
      'galés/galesa|Welsh|F|adj|8', 'irlandés/irlandesa|Irish|F|adj|8', 'francés/francesa|French|F|adj|7', 'alemán/alemana|German|F|adj|7',
      'italiano/a|Italian|F|adj|7', 'mexicano/a|Mexican|F|adj|8', 'estadounidense|American (US)|F|adj|8', 'latinoamericano/a|Latin American|F|adj|9',
      'el Reino Unido|United Kingdom|F|noun|7', 'Inglaterra|England|F|noun|7', 'Europa|Europe|F|noun|7', 'Sudamérica|South America|F|noun|8',
      'la lengua materna|mother tongue|H|noun|9', 'bilingüe|bilingual|H|adj|9', 'extranjero/a|foreign|F|adj|8', 'internacional|international|F|adj|8',

      // Daily Routine, Classroom & High-Frequency Exam Verbs
      'despertarse|to wake up|F|verb|7', 'levantarse|to get up|F|verb|7', 'ducharse|to have a shower|F|verb|7', 'vestirse|to get dressed|F|verb|7',
      'cepillarse los dientes|to brush one’s teeth|F|phrase|7', 'acostarse|to go to bed|F|verb|7', 'dormirse|to fall asleep|F|verb|8', 'llegar a tiempo|to arrive on time|F|phrase|8',
      'dar un paseo|to go for a walk|F|phrase|7', 'echar de menos|to miss (someone/place)|H|phrase|9', 'ponerse nervioso/a|to get nervous|H|phrase|9', 'tener razón|to be right|F|phrase|8',
      'tener ganas de|to feel like (doing)|F|phrase|8', 'tener prisa|to be in a hurry|F|phrase|8', 'hacer falta|to be necessary / needed|H|phrase|9', 'darse prisa|to hurry up|F|phrase|8',
      'explicar el motivo|to explain the reason|H|phrase|9', 'describir|to describe|F|verb|7', 'comparar|to compare|F|verb|8', 'resumir|to summarise|H|verb|9',
      'traducir|to translate|F|verb|8', 'pronunciar|to pronounce|F|verb|7', 'deletrear|to spell|F|verb|7', 'repetir|to repeat|F|verb|7',
      'comprender|to understand / comprehend|F|verb|8', 'resolver|to solve|H|verb|9', 'aumentar|to increase|H|verb|9', 'disminuir|to decrease|H|verb|10',
      'desarrollar|to develop|H|verb|10', 'fomentar|to encourage / promote|H|verb|10', 'ofrecer|to offer|F|verb|8', 'permitir|to allow / permit|F|verb|8',
      'prohibir|to forbid / ban|F|verb|8', 'suponer|to suppose / mean|H|verb|10', 'mantener|to maintain / keep|H|verb|9', 'conseguir|to get / achieve|F|verb|8',
      'comenzar|to begin|F|verb|8', 'terminar|to finish|F|verb|7', 'continuar|to continue|F|verb|8', 'existir|to exist|F|verb|8',
      'costar|to cost|F|verb|7', 'pagar|to pay|F|verb|7', 'vender|to sell|F|verb|8', 'devolver|to return (an item)|H|verb|9',
      'sentarse|to sit down|F|verb|7', 'quedarse|to stay / remain|F|verb|8', 'marcharse|to leave / go away|H|verb|9', 'atreverse a|to dare to|H|verb|10'
    ]
  };

  // Parse compact table into rich frozen records
  const VOCAB_BY_TOPIC = {};
  const ALL_VOCAB = [];
  for (const [topicId, rows] of Object.entries(RAW_UNITS)) {
    VOCAB_BY_TOPIC[topicId] = rows.map((row, idx) => {
      const [es, en, tCode, type, minY] = row.split('|');
      const rec = Object.freeze({
        id: `V-${topicId.slice(0, 3).toUpperCase()}-${String(idx + 1).padStart(3, '0')}`,
        topicId,
        es: es.trim(),
        en: en.trim(),
        tier: tCode === 'H' ? 'Higher' : 'Foundation',
        type: type || 'noun',
        minYear: Number(minY) || 7
      });
      ALL_VOCAB.push(rec);
      return rec;
    });
  }

  // Expanded AQA Exam-Trap Packs (56 curated high-impact traps!)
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
      { es: 'introducir', en: 'to insert / put in', trap: 'NOT "introduce a person" (which is "presentar")', tier: 'Higher' },
      { es: 'molestar', en: 'to annoy / bother', trap: 'Very common in family/relationships texts.', tier: 'Foundation' },
      { es: 'el argumento', en: 'plot (of a film/book)', trap: 'NOT "an argument" (which is "una discusión")', tier: 'Higher' },
      { es: 'embarazada', en: 'pregnant', trap: 'NOT "embarrassed" (which is "avergonzado/a")', tier: 'Higher' },
      { es: 'la ropa', en: 'clothes', trap: 'NOT "rope" (which is "la cuerda")', tier: 'Foundation' },
      { es: 'el vaso', en: 'drinking glass', trap: 'NOT "vase" (which is "el florero")', tier: 'Foundation' },
      { es: 'pretender', en: 'to intend / try', trap: 'NOT "to pretend" (which is "fingir")', tier: 'Higher' },
      { es: 'contestar', en: 'to answer', trap: 'NOT "to contest"', tier: 'Foundation' },
      { es: 'la nota', en: 'grade / mark (or note)', trap: 'In education texts, "las notas" means exam grades.', tier: 'Foundation' }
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
      { es: 'casi nunca', en: 'almost never', trap: 'Do not confuse with "casi siempre" (almost always)!', tier: 'Foundation' },
      { es: 'a pesar de', en: 'despite / in spite of', trap: 'Concession trap — what follows does NOT stop the main clause.', tier: 'Higher' },
      { es: 'menos', en: 'less / fewer / except', trap: 'Changes "more" to "less" or excludes an item!', tier: 'Foundation' },
      { es: 'solo / solamente', en: 'only', trap: 'Limits quantity — watch in Listening/Reading numbers.', tier: 'Foundation' },
      { es: 'hacia', en: 'towards', trap: 'Do not confuse with "hacía" (imperfect of hacer)!', tier: 'Higher' },
      { es: 'sino', en: 'but rather (after a negative)', trap: 'Corrects the negative statement before it.', tier: 'Higher' },
      { es: 'todavía no', en: 'not yet', trap: 'Means the action has NOT happened yet!', tier: 'Foundation' },
      { es: 'de repente', en: 'suddenly', trap: 'Signals an unexpected problem or turning point.', tier: 'Higher' },
      { es: 'lo cual', en: 'which (whole previous clause)', trap: 'Higher Reading connector linking cause and evaluation.', tier: 'Higher' }
    ],
    synonyms: [
      { es: 'caro ↔ cuesta mucho / no es barato', en: 'expensive', trap: 'AQA Reading often paraphrases "es caro" as "cuesta un ojo de la cara".', tier: 'Foundation' },
      { es: 'gratis ↔ sin pagar / no cuesta nada', en: 'free of charge', trap: 'Question says "free"; text says "la entrada no cuesta nada".', tier: 'Foundation' },
      { es: 'a menudo ↔ con frecuencia / suelo', en: 'often / frequently', trap: 'Watch for frequency synonyms across Listening & Reading.', tier: 'Foundation' },
      { es: 'decepcionante ↔ esperaba algo mejor', en: 'disappointing', trap: 'Indirect negative opinion in Higher texts.', tier: 'Higher' },
      { es: 'agotador ↔ muy cansado', en: 'exhausting / tiring', trap: 'Often contrasted with "relajante".', tier: 'Higher' },
      { es: 'ruidoso ↔ hay mucho ruido', en: 'noisy', trap: 'Opposite of "tranquilo" (quiet/peaceful).', tier: 'Foundation' },
      { es: 'mejorar ↔ ir mejor', en: 'to improve', trap: 'Opposite of "empeorar" (to get worse).', tier: 'Higher' },
      { es: 'ahorrar ↔ gastar menos', en: 'to save money / energy', trap: 'Watch "ahorrar" (save) vs "gastar" (spend).', tier: 'Foundation' },
      { es: 'el paro ↔ no tener empleo', en: 'unemployment', trap: 'Text may say "está en el paro" = is unemployed.', tier: 'Higher' },
      { es: 'llueve ↔ hace mal tiempo / está mojado', en: 'it is raining', trap: 'Weather paraphrasing in holiday Listening tasks.', tier: 'Foundation' },
      { es: 'abarrotado ↔ demasiada gente', en: 'overcrowded / packed', trap: 'Common Higher holiday/festival complaint.', tier: 'Higher' },
      { es: 'fiel ↔ digno de confianza', en: 'loyal / trustworthy', trap: 'Common in Identity & Relationships texts.', tier: 'Higher' },
      { es: 'el sueldo ↔ lo que se gana', en: 'salary / wage', trap: 'Question asks about pay; text says "el sueldo es bajo".', tier: 'Higher' },
      { es: 'apuntarse ↔ hacerse miembro', en: 'to join a club', trap: 'Both mean joining an activity/club.', tier: 'Higher' },
      { es: 'perjudicial ↔ malo para la salud', en: 'harmful', trap: 'Higher Health synonym for "malsano".', tier: 'Higher' },
      { es: 'frenar ↔ reducir / parar', en: 'to slow down / curb', trap: 'Higher Environment verb ("frenar el cambio climático").', tier: 'Higher' }
    ]
  };

  function searchVocab({ query = '', topicId = 'all', tier = 'all', maxYear = 11 } = {}) {
    const q = String(query || '').trim().toLowerCase();
    return ALL_VOCAB.filter(v => {
      if (topicId !== 'all' && v.topicId !== topicId) return false;
      if (tier === 'Foundation' && v.tier !== 'Foundation') return false;
      if (tier === 'HigherOnly' && v.tier !== 'Higher') return false;
      if (v.minYear > maxYear) return false;
      if (q && !v.es.toLowerCase().includes(q) && !v.en.toLowerCase().includes(q)) return false;
      return true;
    });
  }

  return Object.freeze({
    VOCAB_BY_TOPIC,
    ALL_VOCAB,
    EXAM_TRAPS,
    searchVocab,
    counts: Object.freeze({
      total: ALL_VOCAB.length,
      foundation: ALL_VOCAB.filter(v => v.tier === 'Foundation').length,
      higher: ALL_VOCAB.filter(v => v.tier === 'Higher').length,
      traps: EXAM_TRAPS.falseFriends.length + EXAM_TRAPS.littleWords.length + EXAM_TRAPS.synonyms.length
    })
  });
})();
