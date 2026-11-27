// Curso A1 completo de Hilo. Contenido 100% original, escrito para esta plataforma.
// Sigue la estructura de un método de inglés (unidades con gramática, vocabulario e
// inglés práctico, más tests de repaso), pero NO reproduce ningún texto, imagen ni
// secuencia de English File ni de ninguna otra obra con derechos.
const C = (q, options, answer) => ({ kind: 'choice', q, options, answer });
const G = (q, answer, alt = []) => ({ kind: 'gap', q, answer, alt });

// Cada unidad: lecciones (gramática / vocabulario / inglés práctico) + ejercicios autocorregidos.
const UNITS = [
  {
    title: 'Unidad 1 · Hola',
    items: [
      { type: 'lesson', title: 'Gramática: el verbo to be (I / you)', body:
`El verbo "to be" (ser/estar) es el primero que aprendemos.
• I am = yo soy/estoy → forma corta: I'm
• You are = tú eres/estás → forma corta: you're
Preguntas: "Are you a student?" → "Yes, I am." / "No, I'm not."
Negativa: "I'm not from Italy."` },
      { type: 'lesson', title: 'Vocabulario: saludos y países', body:
`Saludos: Hello, Hi, Good morning, Good afternoon, Good evening, Goodbye, Bye.
Presentarte: "My name's Sofia." · "What's your name?" · "Nice to meet you."
Países: Spain, France, Italy, England, Germany, Mexico, the USA.
Nacionalidades: Spanish, French, Italian, English, German, Mexican, American.` },
      { type: 'exercise', title: 'Práctica: to be y saludos', questions: [
        C('___ name\'s Daniel.', ['My', 'I', 'You'], 0),
        C('"Where are you from?" "I\'m ___ Spain."', ['in', 'from', 'at'], 1),
        G('Hello! ___ (yo soy) Ana.', "I'm", ['I am']),
        G('"Are you a teacher?" "Yes, I ___."', 'am'),
        C('She is from France, so she is ___.', ['French', 'France', 'Frence'], 0),
      ] },
      { type: 'exercise', title: 'Más práctica: presentarte', questions: [
        G('"Hi! ___ your name?" (¿cómo te llamas?) "What___ your name?"', "'s"),
        C('"Nice to meet you." "Nice to meet you ___."', ['too', 'to', 'two'], 0),
        C('I\'m from Mexico. I\'m ___.', ['Mexican', 'Mexico', 'Mexic'], 0),
        G('"Are you from Italy?" "No, I\'m ___." (negativa)', 'not'),
        C('Good ___! (por la mañana)', ['night', 'morning', 'evening'], 1),
      ] },
    ],
  },
  {
    title: 'Unidad 2 · Personas y cosas',
    items: [
      { type: 'lesson', title: 'Gramática: to be (he/she/it) y a/an', body:
`• He is / She is / It is → he's, she's, it's.
• Usamos "a" antes de consonante: a book, a teacher.
• Usamos "an" antes de vocal: an apple, an orange, an umbrella.
Plural: añadimos -s → books, teachers. Con -s, -ch, -x añadimos -es → boxes, watches.` },
      { type: 'lesson', title: 'Vocabulario: en el aula', body:
`Objetos: a pen, a pencil, a book, a notebook, a desk, a chair, a bag, a board.
Útiles: "Open your book." · "Close the door." · "Listen." · "Repeat, please."
This / That: "This is my pen." (cerca) · "That is your bag." (lejos).` },
      { type: 'exercise', title: 'Práctica: a/an y plurales', questions: [
        C('It\'s ___ apple.', ['a', 'an', 'the'], 1),
        C('She\'s ___ teacher.', ['a', 'an', '-'], 0),
        G('One box, two ___.', 'boxes'),
        G('___ (eso, lejos) is your chair.', 'That'),
        C('Plural of "watch":', ['watchs', 'watches', 'watchies'], 1),
      ] },
      { type: 'exercise', title: 'Más práctica: el aula', questions: [
        C('___ is my pen (esto, cerca).', ['This', 'That', 'These'], 0),
        G('One pencil, two ___.', 'pencils'),
        C('Please ___ the door. (cerrar)', ['open', 'close', 'listen'], 1),
        C('He\'s ___ engineer.', ['a', 'an', 'the'], 1),
        G('A chair and a ___ (mesa de escritorio): a desk.', 'desk'),
      ] },
    ],
  },
  {
    title: 'Unidad 3 · Familia y amigos',
    items: [
      { type: 'lesson', title: 'Gramática: posesivos y el genitivo \'s', body:
`Adjetivos posesivos: my, your, his, her, its, our, their.
"This is her brother." · "Our house is big."
El genitivo 's indica posesión: "Sofia's dog" (el perro de Sofía).
"my sister's name" = el nombre de mi hermana.` },
      { type: 'lesson', title: 'Vocabulario: la familia y los números', body:
`Familia: mother, father, parents, sister, brother, son, daughter, grandmother, grandfather.
Números 0-20: zero, one, two... ten, eleven, twelve, thirteen... twenty.
Decenas: twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, a hundred.
Edad: "How old are you?" · "I'm twenty-five."` },
      { type: 'exercise', title: 'Práctica: posesivos y números', questions: [
        C('This is ___ book (de él).', ['his', 'her', 'their'], 0),
        G('It is my ___ (hermana) dog. → la perra de mi hermana: my sister___ dog.', "'s"),
        C('14 in English is:', ['forty', 'fourteen', 'fourty'], 1),
        G('"How ___ are you?" "I\'m 30."', 'old'),
        C('___ parents are nice (de nosotros).', ['Our', 'Us', 'We'], 0),
      ] },
      { type: 'exercise', title: 'Más práctica: familia y números', questions: [
        C('My mother and father are my ___.', ['parents', 'sisters', 'sons'], 0),
        G('The dog of Leo: ___ dog. → Leo___ dog.', "'s"),
        C('20 + 7 = twenty-___.', ['seven', 'eight', 'nine'], 0),
        G('"How old ___ you?" (verbo to be)', 'are'),
        C('My brother\'s daughter is my:', ['niece', 'nephew', 'cousin'], 0),
      ] },
    ],
  },
  {
    title: 'Unidad 4 · La vida diaria',
    items: [
      { type: 'lesson', title: 'Gramática: presente simple (I/you/we/they)', body:
`Para hábitos y rutinas usamos el presente simple.
Afirmativa: "I work in a bank." · "They live in Madrid."
Negativa: don't + verbo → "We don't watch TV in the morning."
Pregunta: Do + sujeto + verbo → "Do you like coffee?" "Yes, I do." / "No, I don't."` },
      { type: 'lesson', title: 'Vocabulario: verbos y días de la semana', body:
`Verbos del día a día: get up, have breakfast, go to work, study, eat, drink, read, sleep.
Días: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.
La hora: "What time is it?" · "It's nine o'clock." · "It's half past seven."` },
      { type: 'exercise', title: 'Práctica: presente simple', questions: [
        C('I ___ in an office.', ['work', 'works', 'working'], 0),
        C('They ___ like tea.', ["doesn't", "don't", "isn't"], 1),
        G('___ you live in Madrid? (pregunta)', 'Do'),
        G('We get ___ at seven. (levantarse)', 'up'),
        C('The day after Monday is:', ['Sunday', 'Tuesday', 'Wednesday'], 1),
      ] },
      { type: 'exercise', title: 'Más práctica: rutinas y la hora', questions: [
        C('We ___ breakfast at eight.', ['have', 'has', 'having'], 0),
        C('___ they study English?', ['Does', 'Do', 'Is'], 1),
        G('I don\'t ___ (drink) coffee.', 'drink'),
        G('9:30 → It\'s ___ past nine.', 'half'),
        C('The weekend is:', ['Monday and Tuesday', 'Saturday and Sunday', 'Wednesday and Thursday'], 1),
      ] },
    ],
  },
  {
    title: 'Unidad 5 · Rutinas y trabajo',
    items: [
      { type: 'lesson', title: 'Gramática: presente simple (he/she/it)', body:
`Con he, she, it añadimos -s al verbo: "She works in a hospital."
Verbos en -o, -ch, -sh añaden -es: "He goes", "She watches".
Negativa: doesn't + verbo base → "He doesn't eat meat."
Pregunta: Does + sujeto + verbo base → "Does she speak English?"` },
      { type: 'lesson', title: 'Vocabulario: profesiones y frecuencia', body:
`Profesiones: teacher, doctor, nurse, waiter, shop assistant, engineer, driver, cook.
Adverbios de frecuencia: always, usually, often, sometimes, never.
"I always have breakfast." · "She never drinks coffee."` },
      { type: 'exercise', title: 'Práctica: tercera persona', questions: [
        C('She ___ in a school.', ['work', 'works', 'working'], 1),
        C('He ___ eat fish.', ["don't", "doesn't", "isn't"], 1),
        G('___ he speak French? (pregunta)', 'Does'),
        G('He ___ (watch) TV at night.', 'watches'),
        C('A person who works in a restaurant serving food is a:', ['driver', 'waiter', 'nurse'], 1),
      ] },
      { type: 'exercise', title: 'Más práctica: frecuencia', questions: [
        G('She ___ (go) to work by bus.', 'goes'),
        C('He ___ drinks tea, only coffee. (nunca)', ['always', 'never', 'often'], 1),
        C('My sister ___ in a hospital. She\'s a nurse.', ['work', 'works', 'working'], 1),
        G('"___ she speak English?" (pregunta, 3ª persona)', 'Does'),
        C('A person who teaches is a:', ['teacher', 'doctor', 'cook'], 0),
      ] },
    ],
  },
  {
    title: 'Unidad 6 · Tiempo libre',
    items: [
      { type: 'lesson', title: 'Gramática: like + -ing y can/can\'t', body:
`Gustos: like, love, hate + verbo en -ing → "I like swimming." · "She loves dancing."
Habilidad: can / can't + verbo base → "I can swim." · "He can't drive."
Pregunta: "Can you cook?" "Yes, I can." / "No, I can't."` },
      { type: 'lesson', title: 'Vocabulario: aficiones', body:
`Aficiones: reading, cooking, dancing, swimming, running, painting, playing football, listening to music.
"What do you do in your free time?" · "I play the guitar."
Me too / Me neither: para coincidir con alguien.` },
      { type: 'exercise', title: 'Práctica: gustos y habilidad', questions: [
        C('I like ___ in the sea.', ['swim', 'swimming', 'swims'], 1),
        C('He ___ drive a car. (no sabe)', ["can't", "don't", "isn't"], 0),
        G('"___ you cook?" "Yes, I can."', 'Can'),
        G('She loves ___ (bailar) salsa.', 'dancing'),
        C('"I don\'t like tea." "___" (yo tampoco)', ['Me too', 'Me neither', 'Me also'], 1),
      ] },
      { type: 'exercise', title: 'Más práctica: aficiones', questions: [
        C('They love ___ football on Sundays.', ['play', 'playing', 'plays'], 1),
        G('"Can you swim?" "No, I ___." (negativa)', "can't", ['cannot', 'can not']),
        C('I play ___ guitar in my free time.', ['a', 'the', 'an'], 1),
        G('I hate ___ (run) in the morning.', 'running'),
        C('"I love pizza." "___" (yo también)', ['Me too', 'Me neither', 'Me never'], 0),
      ] },
    ],
  },
  {
    title: 'Unidad 7 · Comida y bebida',
    items: [
      { type: 'lesson', title: 'Gramática: some / any y contables', body:
`Contables (se cuentan): an apple, two eggs. Incontables (no se cuentan): water, rice, milk.
some: en afirmativas → "There is some bread."
any: en negativas y preguntas → "There isn't any milk." · "Is there any sugar?"
How much (incontable) / How many (contable): "How many eggs?" · "How much water?"` },
      { type: 'lesson', title: 'Vocabulario: comida y en el restaurante', body:
`Comida: bread, cheese, rice, chicken, fish, fruit, vegetables, coffee, water, juice.
En el restaurante: "Can I have the menu, please?" · "I'd like a salad." · "The bill, please."
Precios: "How much is it?" · "It's five euros."` },
      { type: 'exercise', title: 'Práctica: some/any y comida', questions: [
        C('There is ___ bread on the table.', ['some', 'any', 'a'], 0),
        C('Is there ___ milk?', ['some', 'any', 'a'], 1),
        G('How ___ eggs do you need? (contable)', 'many'),
        G('"The ___, please." (la cuenta)', 'bill'),
        C('Which word is uncountable?', ['apple', 'egg', 'water'], 2),
      ] },
      { type: 'exercise', title: 'Más práctica: en el restaurante', questions: [
        G('"Can I ___ the menu, please?" (tener)', 'have'),
        C('There isn\'t ___ sugar.', ['some', 'any', 'a'], 1),
        C('How ___ water do you drink? (incontable)', ['many', 'much', 'any'], 1),
        G('"I\'d ___ a salad, please." (me gustaría)', 'like'),
        C('"How much is it?" "It\'s five ___."', ['euro', 'euros', 'money'], 1),
      ] },
    ],
  },
  {
    title: 'Unidad 8 · En la ciudad',
    items: [
      { type: 'lesson', title: 'Gramática: there is / there are y preposiciones', body:
`There is + singular: "There is a bank near here."
There are + plural: "There are two cafés in the street."
Preposiciones de lugar: in, on, under, next to, between, in front of, behind.
"The key is on the table." · "The bank is next to the park."` },
      { type: 'lesson', title: 'Vocabulario: lugares y direcciones', body:
`Lugares: bank, supermarket, pharmacy, station, hospital, hotel, restaurant, park, square.
Direcciones: "Go straight on." · "Turn left." · "Turn right." · "It's on the corner."
"Excuse me, where is the station?"` },
      { type: 'exercise', title: 'Práctica: there is/are y lugares', questions: [
        C('There ___ three cafés in my street.', ['is', 'are', 'be'], 1),
        C('The cat is ___ the table. (debajo)', ['on', 'under', 'in'], 1),
        G('There ___ a bank near here. (singular)', 'is'),
        G('Turn ___ (izquierda) at the corner.', 'left'),
        C('A place where you buy medicine is a:', ['pharmacy', 'bakery', 'station'], 0),
      ] },
      { type: 'exercise', title: 'Más práctica: direcciones', questions: [
        G('There ___ a hotel next to the park. (singular)', 'is'),
        C('The keys are ___ the bag. (dentro)', ['on', 'in', 'under'], 1),
        C('Go ___ on and turn right. (recto)', ['straight', 'strait', 'straigth'], 0),
        G('"Excuse me, ___ is the station?" (dónde)', 'where'),
        C('A place where you take a train is a:', ['hospital', 'station', 'square'], 1),
      ] },
    ],
  },
  {
    title: 'Unidad 9 · El pasado',
    items: [
      { type: 'lesson', title: 'Gramática: was / were', body:
`Pasado del verbo to be:
• I / he / she / it → was. "I was at home yesterday."
• you / we / they → were. "They were happy."
Negativa: wasn't / weren't → "She wasn't at work."
Pregunta: "Were you tired?" "Yes, I was." / "No, I wasn't."` },
      { type: 'lesson', title: 'Vocabulario: expresiones de tiempo pasado', body:
`yesterday, last night, last week, last year, two days ago, in 2010.
"Where were you last night?" · "I was born in 1998."
Meses: January, February, March, April, May, June, July, August, September, October, November, December.` },
      { type: 'exercise', title: 'Práctica: was/were', questions: [
        C('I ___ at home yesterday.', ['was', 'were', 'am'], 0),
        C('They ___ at school last week.', ['was', 'were', 'is'], 1),
        G('She ___ (negativa: no estaba) at work.', "wasn't", ['was not']),
        G('"___ you tired?" "Yes, I was."', 'Were'),
        C('The month before May is:', ['April', 'March', 'June'], 0),
      ] },
      { type: 'exercise', title: 'Más práctica: was/were', questions: [
        C('We ___ at the party last night.', ['was', 'were', 'are'], 1),
        G('He ___ (negativa: no estaba) at home.', "wasn't", ['was not']),
        C('"___ they happy?" "Yes, they were."', ['Was', 'Were', 'Did'], 1),
        G('I was ___ (nacido) in 1990. → I was ___ in 1990.', 'born'),
        C('"two days ___" significa hace dos días:', ['ago', 'before', 'last'], 0),
      ] },
    ],
  },
  {
    title: 'Unidad 10 · El fin de semana pasado',
    items: [
      { type: 'lesson', title: 'Gramática: pasado simple (regular e irregular)', body:
`Verbos regulares: añadimos -ed → work → worked, play → played, live → lived.
Verbos irregulares (hay que aprenderlos): go → went, have → had, eat → ate, see → saw, buy → bought.
Negativa: didn't + verbo base → "I didn't go out."
Pregunta: Did + sujeto + verbo base → "Did you watch the film?"` },
      { type: 'lesson', title: 'Vocabulario: ocio y viajes', body:
`Actividades: watch a film, visit a museum, meet friends, travel, take photos, stay at home.
"What did you do last weekend?" · "I visited my grandparents."
Conectores: and, but, because, then.` },
      { type: 'exercise', title: 'Práctica: pasado simple', questions: [
        G('Yesterday I ___ (work) at home.', 'worked'),
        C('Past of "go":', ['goed', 'went', 'gone'], 1),
        C('I ___ watch TV last night. (negativa)', ["didn't", "don't", "wasn't"], 0),
        G('"___ you see the film?" (pregunta)', 'Did'),
        C('Past of "buy":', ['buyed', 'bought', 'bued'], 1),
      ] },
      { type: 'exercise', title: 'Más práctica: pasado simple', questions: [
        G('Last weekend I ___ (visit) a museum.', 'visited'),
        C('Past of "have":', ['haved', 'had', 'has'], 1),
        C('She ___ go to work yesterday. (negativa)', ["didn't", "doesn't", "wasn't"], 0),
        G('"What ___ you do last night?" (pregunta pasado)', 'did'),
        C('Past of "see":', ['seed', 'saw', 'seen'], 1),
      ] },
    ],
  },
];

// Tests de repaso: preguntas tomadas de varias unidades.
const TESTS = [
  { title: 'Test de repaso · Unidades 1-5', questions: [
    C('"What\'s your name?" "___ name\'s Leo."', ['My', 'I', 'Your'], 0),
    C('It\'s ___ orange.', ['a', 'an', 'the'], 1),
    G('She ___ (work) in a shop.', 'works'),
    C('He ___ eat meat. (negativa)', ["don't", "doesn't", "isn't"], 1),
    G('"___ you live here?" (pregunta, presente simple)', 'Do'),
    C('15 in English:', ['fifty', 'fifteen', 'fiveteen'], 1),
  ] },
  { title: 'Test de repaso · Unidades 6-10', questions: [
    C('I like ___ books.', ['read', 'reading', 'reads'], 1),
    C('There ___ two parks near here.', ['is', 'are', 'be'], 1),
    G('Is there ___ milk? (negativa/pregunta)', 'any'),
    C('I ___ at home yesterday.', ['was', 'were', 'am'], 0),
    G('Past of "have": I ___ a coffee.', 'had'),
    C('I ___ go out last night. (negativa pasado)', ["didn't", "don't", "wasn't"], 0),
  ] },
];

// Lecciones de pronunciación y escritura por unidad (contenido original).
const EXTRAS = [
  { pron: { title: 'Pronunciación: el alfabeto', body: 'Deletrear tu nombre es clave al empezar.\n• Las vocales suenan distinto: A /ei/, E /i:/, I /ai/, O /ou/, U /iu:/.\n• "How do you spell it?" = ¿cómo se escribe?\nPractica deletreando tu nombre y tu ciudad en voz alta.' },
    writing: { title: 'Escritura: preséntate', body: 'Escribe 3 frases sobre ti:\n1) Tu nombre: "My name\'s ___."\n2) De dónde eres: "I\'m from ___."\n3) Un saludo final: "Nice to meet you."' } },
  { pron: { title: 'Pronunciación: la -s del plural', body: 'La -s del plural suena de tres formas:\n• /s/ tras sonido sordo: books, maps.\n• /z/ tras sonido sonoro: pens, chairs.\n• /ɪz/ tras -s, -ch, -x: boxes, watches.\nDilas en voz alta y nota la diferencia.' },
    writing: { title: 'Escritura: tu mochila', body: 'Escribe qué hay en tu mochila usando "There is / There are":\n"In my bag there is a book and there are two pens."' } },
  { pron: { title: 'Pronunciación: 13 vs 30', body: 'Cuidado con los números parecidos:\n• thirTEEN (acento al final) = 13.\n• THIRty (acento al principio) = 30.\nLo mismo con 14/40, 15/50... Marca bien el acento.' },
    writing: { title: 'Escritura: tu familia', body: 'Escribe 3 frases sobre tu familia:\n"This is my sister. Her name\'s ___. She\'s ___ years old."' } },
  { pron: { title: 'Pronunciación: la -s de he/she', body: 'En he/she/it, la -s del verbo suena /s/ o /z/:\n• works /s/, likes /s/.\n• lives /z/, goes /z/.\n"watches" añade sílaba: /ˈwɒtʃɪz/.' },
    writing: { title: 'Escritura: tu día', body: 'Escribe tu rutina con 4 frases:\n"I get up at ___. I have breakfast. I go to work. I ___ at night."' } },
  { pron: { title: 'Pronunciación: el acento en la frase', body: 'En inglés destacamos las palabras importantes:\n"She ALWAYS has BREAKfast." Los adverbios de frecuencia y los verbos llevan el peso. Las palabras pequeñas (a, the, of) van flojas.' },
    writing: { title: 'Escritura: un amigo', body: 'Describe a un amigo y su trabajo:\n"My friend Ana is a nurse. She works in a hospital. She usually ___."' } },
  { pron: { title: 'Pronunciación: el sonido -ing', body: 'La terminación -ing suena /ɪŋ/, con la "ng" suave y nasal.\nswimming, running, dancing. No se pronuncia la "g" como una g fuerte: es un sonido nasal al final.' },
    writing: { title: 'Escritura: tu tiempo libre', body: 'Escribe qué te gusta y qué sabes hacer:\n"In my free time I like ___. I can ___ but I can\'t ___."' } },
  { pron: { title: 'Pronunciación: formas débiles', body: 'Palabras como "a", "some" y "of" se dicen flojas y rápidas:\n"a cup of coffee" → /ə kʌp əv ˈkɒfi/.\nNo las acentúes: el peso va en "cup" y "coffee".' },
    writing: { title: 'Escritura: en el restaurante', body: 'Escribe un pequeño diálogo para pedir:\n"Can I have ___, please?" / "I\'d like ___." / "The bill, please."' } },
  { pron: { title: 'Pronunciación: th (/θ/ y /ð/)', body: 'La "th" tiene dos sonidos, con la lengua entre los dientes:\n• /θ/ suave: three, thanks.\n• /ð/ con voz: the, there, this.\nPractica: "There are three things."' },
    writing: { title: 'Escritura: cómo llegar', body: 'Escribe cómo ir a tu casa desde una parada:\n"Go straight on. Turn left. My house is next to ___."' } },
  { pron: { title: 'Pronunciación: was y were débiles', body: 'En frases normales, "was" y "were" se dicen flojos:\n• was → /wəz/: "I was at home."\n• were → /wə/: "They were happy."\nSolo suenan fuertes en respuestas cortas: "Yes, I WAS."' },
    writing: { title: 'Escritura: el finde pasado', body: 'Escribe dónde estuviste con was/were:\n"Last weekend I was in ___. My friends were ___."' } },
  { pron: { title: 'Pronunciación: la -ed del pasado', body: 'La terminación -ed suena de tres formas:\n• /t/: worked, liked.\n• /d/: played, lived.\n• /ɪd/ (sílaba extra) tras t/d: visited, wanted.' },
    writing: { title: 'Escritura: ¿qué hiciste?', body: 'Escribe 3 frases sobre tu fin de semana en pasado:\n"Last weekend I ___ (visited/watched/went). Then I ___. It was ___."' } },
];

// Curso A2 (segundo nivel). Contenido original, mismo esquema que A1.
const A2_UNITS = [
  {
    title: 'Unidad 1 · Presente simple y continuo',
    items: [
      { type: 'lesson', title: 'Gramática: simple vs continuo', body:
`• Presente simple: rutinas y hechos. "I work from home."
• Presente continuo (am/is/are + -ing): lo que pasa ahora. "I'm working right now."
Verbos de estado (like, want, know) no suelen ir en continuo.
Compara: "She usually cooks, but today she's ordering pizza."` },
      { type: 'lesson', title: 'Vocabulario: tecnología y rutina', body:
`Tecnología: laptop, screen, app, password, download, update, charge the battery.
Expresiones: "at the moment", "these days", "right now", "every day".` },
      { type: 'exercise', title: 'Práctica: simple vs continuo', questions: [
        C('Look! It ___ outside. (ahora)', ['rains', 'is raining', 'rain'], 1),
        C('She ___ coffee every morning.', ['drinks', 'is drinking', 'drink'], 0),
        G('Be quiet, the baby ___ (sleep) now.', 'is sleeping'),
        G('I ___ (not / work) on Sundays.', "don't work", ['do not work']),
        C('"What ___ you doing at the moment?"', ['do', 'are', 'is'], 1),
      ] },
    ],
  },
  {
    title: 'Unidad 2 · Hablar del pasado',
    items: [
      { type: 'lesson', title: 'Gramática: pasado simple (repaso + irregulares)', body:
`Regulares: -ed (worked, studied). Irregulares: go→went, make→made, take→took, give→gave.
Negativa/pregunta con "did": "I didn't go." · "Did you see it?"
Marcadores: yesterday, last week, in 2019, two years ago.` },
      { type: 'lesson', title: 'Vocabulario: viajes y experiencias', body:
`Viajes: trip, flight, book a hotel, pack a suitcase, miss the train, get lost.
Adjetivos de opinión: amazing, boring, terrible, wonderful, scary.` },
      { type: 'exercise', title: 'Práctica: pasado simple', questions: [
        G('We ___ (take) a lot of photos.', 'took'),
        C('I ___ enjoy the film. (negativa)', ["didn't", "don't", "wasn't"], 0),
        C('Past of "make":', ['maked', 'made', 'make'], 1),
        G('"___ you have a good time?" (pregunta)', 'Did'),
        C('The trip was ___. We loved it.', ['boring', 'amazing', 'terrible'], 1),
      ] },
    ],
  },
  {
    title: 'Unidad 3 · Comparar',
    items: [
      { type: 'lesson', title: 'Gramática: comparativos y superlativos', body:
`Cortos: +er / the +est. "cheaper", "the cheapest".
Largos: more / the most. "more expensive", "the most expensive".
Irregulares: good→better→the best; bad→worse→the worst.
"as ... as" para igualdad: "as big as".` },
      { type: 'lesson', title: 'Vocabulario: ciudad y adjetivos', body:
`Adjetivos: cheap, expensive, crowded, quiet, modern, historic, safe, dangerous.
Lugares: neighbourhood, downtown, suburb, traffic, public transport.` },
      { type: 'exercise', title: 'Práctica: comparar', questions: [
        G('London is ___ (big) than my town.', 'bigger'),
        C('This is ___ restaurant in the city.', ['expensiver', 'the most expensive', 'most expensive'], 1),
        C('Good → ___ → the best.', ['gooder', 'better', 'more good'], 1),
        G('My car isn\'t as fast ___ yours.', 'as'),
        C('A place with a lot of people is:', ['quiet', 'crowded', 'safe'], 1),
      ] },
    ],
  },
  {
    title: 'Unidad 4 · Planes y futuro',
    items: [
      { type: 'lesson', title: 'Gramática: be going to y presente continuo', body:
`• be going to + verbo: planes e intenciones. "I'm going to study tonight."
• Presente continuo: citas y planes fijos con fecha. "I'm meeting Ana on Friday."
Predicciones con evidencia: "Look at those clouds — it's going to rain."` },
      { type: 'lesson', title: 'Vocabulario: planes y tiempo', body:
`Planes: make plans, be free, be busy, cancel, postpone, meet up.
El tiempo (clima): sunny, cloudy, windy, rainy, snow, forecast.` },
      { type: 'exercise', title: 'Práctica: futuro', questions: [
        G('I\'m ___ to visit my aunt next week. (intención)', 'going'),
        C('Look at the sky! It ___ rain.', ["'s going to", 'go to', 'going'], 0),
        C('I ___ Ana at 6 on Friday. (plan fijo)', ['meet', "'m meeting", 'met'], 1),
        G('Are you ___ (free) tomorrow?', 'free'),
        C('"sunny" describe:', ['el clima', 'una comida', 'un lugar'], 0),
      ] },
    ],
  },
  {
    title: 'Unidad 5 · Experiencias (present perfect)',
    items: [
      { type: 'lesson', title: 'Gramática: present perfect (ever/never)', body:
`have/has + participio: "I have visited Rome." · "She has seen that film."
Experiencias de la vida (sin decir cuándo): "Have you ever eaten sushi?"
ever (preguntas), never (negación): "I've never been to Japan."` },
      { type: 'lesson', title: 'Vocabulario: logros y comida del mundo', body:
`Participios útiles: been, done, eaten, written, met, broken, won.
Comida del mundo: sushi, curry, tacos, pasta, dumplings.` },
      { type: 'exercise', title: 'Práctica: present perfect', questions: [
        C('I have ___ to Paris twice.', ['been', 'be', 'went'], 0),
        G('"Have you ___ eaten sushi?" (alguna vez)', 'ever'),
        G('She has ___ (write) three books.', 'written'),
        C('I have ___ seen snow. (nunca)', ['ever', 'never', 'not'], 1),
        C('Participle of "do":', ['did', 'done', 'doed'], 1),
      ] },
    ],
  },
  {
    title: 'Unidad 6 · Obligación y consejo',
    items: [
      { type: 'lesson', title: 'Gramática: have to / should', body:
`• have to / has to: obligación. "I have to work tomorrow."
• don't have to: no es necesario. "You don't have to pay."
• should / shouldn't: consejo. "You should rest." · "You shouldn't smoke."` },
      { type: 'lesson', title: 'Vocabulario: salud y normas', body:
`Salud: tired, ill, headache, exercise, sleep well, healthy diet.
Normas: rule, allowed, forbidden, must, permission.` },
      { type: 'exercise', title: 'Práctica: obligación y consejo', questions: [
        C('You look tired. You ___ rest. (consejo)', ['should', 'have', 'must not'], 0),
        C('I ___ work tomorrow, it\'s my day off. (no es necesario)', ["don't have to", 'have to', 'should'], 0),
        G('She ___ to study tonight. (obligación, 3ª persona)', 'has'),
        G('You ___ (consejo negativo) eat so much sugar. → You should___ eat...', "n't"),
        C('A pain in your head is a:', ['headache', 'diet', 'rule'], 0),
      ] },
    ],
  },
  {
    title: 'Unidad 7 · Predicciones (will / might)',
    items: [
      { type: 'lesson', title: 'Gramática: will y might', body:
`• will / won't: predicciones y decisiones. "I think it will rain." · "I'll help you."
• might: posibilidad. "I might go out tonight." (quizá)
Diferencia con "going to": will = predicción/decisión del momento; going to = plan.` },
      { type: 'lesson', title: 'Vocabulario: futuro y medio ambiente', body:
`Futuro: future, robot, electric car, space, invention.
Medio ambiente: recycle, pollution, climate, save energy, plastic.` },
      { type: 'exercise', title: 'Práctica: will / might', questions: [
        C('I think robots ___ do this job one day.', ['will', 'might not', 'are'], 0),
        C('I\'m not sure. I ___ come to the party.', ['will', 'might', 'won\'t'], 1),
        G('It\'s heavy. I ___ (ofrecerte ayuda): I\'ll ___ you.', 'help'),
        G('"will not" en forma corta es:', "won't"),
        C('"recycle" se relaciona con:', ['el medio ambiente', 'la comida', 'la familia'], 0),
      ] },
    ],
  },
  {
    title: 'Unidad 8 · Si... (condicional) y cantidad',
    items: [
      { type: 'lesson', title: 'Gramática: first conditional y cuantificadores', body:
`Primer condicional (situaciones reales): If + presente, will + verbo.
"If it rains, I will stay at home." · "If you study, you'll pass."
Cuantificadores: too much/many (demasiado), (not) enough (suficiente), a lot of.` },
      { type: 'lesson', title: 'Vocabulario: dinero y decisiones', body:
`Dinero: save, spend, borrow, lend, afford, cash, card.
Decisiones: choose, decide, depend on, prefer.` },
      { type: 'exercise', title: 'Práctica: condicional y cantidad', questions: [
        G('If it ___ (rain), we will stay in.', 'rains'),
        C('If you study, you ___ pass the exam.', ['will', 'are', 'would'], 0),
        C('I can\'t buy it. I don\'t have ___ money.', ['too much', 'enough', 'a lot'], 1),
        G('There is too ___ traffic today. (incontable)', 'much'),
        C('To "lend" money means:', ['pedir prestado', 'prestar', 'gastar'], 1),
      ] },
    ],
  },
];

const A2_TESTS = [
  { title: 'Test A2 · Unidades 1-4', questions: [
    C('Look! She ___ a letter now.', ['writes', 'is writing', 'write'], 1),
    G('We ___ (go) to Rome last summer.', 'went'),
    C('This hotel is ___ than that one.', ['cheaper', 'cheapest', 'more cheap'], 0),
    G('I\'m ___ to call her tonight. (intención)', 'going'),
    C('It\'s going to ___. Take an umbrella.', ['rains', 'rain', 'raining'], 1),
  ] },
  { title: 'Test A2 · Unidades 5-8', questions: [
    C('I have ___ eaten Thai food. (nunca)', ['ever', 'never', 'not'], 1),
    C('You look ill. You ___ see a doctor.', ['should', 'have', 'don\'t have to'], 0),
    G('I think it ___ (will, forma corta) be sunny. → I think it___ be sunny.', "'ll"),
    C('If it rains, we ___ cancel the trip.', ['will', 'are', 'would'], 0),
    G('I don\'t have ___ money to buy it. (suficiente)', 'enough'),
  ] },
];

export function seed(db, owner) {
  const cid = Number(db.prepare('INSERT INTO courses(owner,title,level,descr) VALUES(?,?,?,?)')
    .run(owner, 'Inglés A1 · de cero a tu primer nivel', 'A1',
      'Curso A1 completo: 10 unidades con gramática, vocabulario, inglés práctico y ejercicios autocorregidos. Contenido original, listo para editar o ampliar.').lastInsertRowid);
  UNITS.forEach((u, i) => {
    const uid = Number(db.prepare('INSERT INTO units(course,title,pos) VALUES(?,?,?)').run(cid, u.title, i + 1).lastInsertRowid);
    const ex = EXTRAS[i];
    // Orden pedagógico: gramática, vocabulario, pronunciación, escritura, y luego los ejercicios.
    const lessons = u.items.filter((it) => it.type === 'lesson');
    const exercises = u.items.filter((it) => it.type === 'exercise');
    const ordered = [
      ...lessons,
      ...(ex ? [{ type: 'lesson', ...ex.pron }, { type: 'lesson', ...ex.writing }] : []),
      ...exercises,
    ];
    for (const it of ordered)
      db.prepare('INSERT INTO resources(unit,type,title,body,data) VALUES(?,?,?,?,?)')
        .run(uid, it.type, it.title, it.body || '', it.questions ? JSON.stringify(it.questions) : null);
  });
  // Los tests de repaso van como exámenes listos del curso.
  for (const t of TESTS)
    db.prepare('INSERT INTO exams(owner,course,title,questions,ts) VALUES(?,?,?,?,?)')
      .run(owner, cid, t.title, JSON.stringify(t.questions), Date.now());

  // Segundo nivel: curso A2.
  const cid2 = Number(db.prepare('INSERT INTO courses(owner,title,level,descr) VALUES(?,?,?,?)')
    .run(owner, 'Inglés A2 · afianza y avanza', 'A2',
      'Curso A2 completo: 8 unidades (presente continuo, pasado, comparativos, futuro, present perfect, obligación, predicciones y condicional) con ejercicios autocorregidos. Contenido original.').lastInsertRowid);
  A2_UNITS.forEach((u, i) => {
    const uid = Number(db.prepare('INSERT INTO units(course,title,pos) VALUES(?,?,?)').run(cid2, u.title, i + 1).lastInsertRowid);
    for (const it of u.items)
      db.prepare('INSERT INTO resources(unit,type,title,body,data,media) VALUES(?,?,?,?,?,?)')
        .run(uid, it.type, it.title, it.body || '', it.questions ? JSON.stringify(it.questions) : null, null);
  });
  for (const t of A2_TESTS)
    db.prepare('INSERT INTO exams(owner,course,title,questions,ts) VALUES(?,?,?,?,?)')
      .run(owner, cid2, t.title, JSON.stringify(t.questions), Date.now());
}
