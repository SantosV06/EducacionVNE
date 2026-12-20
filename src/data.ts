export type Language = "es" | "en";
export type Course = {
  id: string;
  language: "english" | "spanish" | "math" | "electricity" | "electronics";
  level: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  lessons: Lesson[];
};
export type Lesson = {
  id: string;
  title: Record<Language, string>;
  duration: string;
  content: Record<Language, string[]>;
  vocabulary?: { term: string; meaning: string }[];
  quiz?: { question: Record<Language, string>; options: Record<Language, string[]>; answer: number; explanation: Record<Language, string> };
};

export const courses: Course[] = [
  {
    id: "english-a1",
    language: "english",
    level: "A1",
    title: { es: "Inglés desde cero", en: "English from zero" },
    description: { es: "Construye tus primeras frases, aprende vocabulario cotidiano y gana confianza para comunicarte en inglés.", en: "Build your first sentences, learn everyday vocabulary and gain confidence communicating in English." },
    lessons: [
      {
        id: "greetings",
        title: { es: "Saludos y presentaciones", en: "Greetings and introductions" },
        duration: "12 min",
        content: {
          es: ["En inglés, los saludos cambian según el momento del día y la formalidad de la situación. Puedes comenzar con expresiones sencillas y después añadir tu nombre o preguntar cómo está la otra persona.", "Hello y Hi significan «hola». Good morning se utiliza por la mañana; Good afternoon, por la tarde; y Good evening, al llegar o saludar por la noche. Para despedirte puedes decir Goodbye o See you later.", "Para presentarte, utiliza «My name is…» (Me llamo…) o «I'm…» (Soy…). Una conversación básica puede ser: «Hello! My name is Ana. Nice to meet you.»"],
          en: ["In English, greetings change depending on the time of day and the formality of the situation. Start with simple expressions, then add your name or ask how the other person is.", "Hello and Hi are common greetings. Good morning is used in the morning, Good afternoon in the afternoon, and Good evening when greeting someone in the evening. You can say Goodbye or See you later when leaving.", "To introduce yourself, use “My name is…” or “I'm…”. A simple conversation could be: “Hello! My name is Ana. Nice to meet you.”"]
        },
        vocabulary: [{term:"Hello",meaning:"Hola"},{term:"Good morning",meaning:"Buenos días"},{term:"Good evening",meaning:"Buenas noches (saludo)"},{term:"Goodbye",meaning:"Adiós"},{term:"Nice to meet you",meaning:"Mucho gusto"}],
        quiz: { question: {es:"¿Qué expresión usarías para saludar por la mañana?",en:"Which expression would you use to greet someone in the morning?"}, options: {es:["Good night","Good morning","Goodbye"],en:["Good night","Good morning","Goodbye"]}, answer:1, explanation:{es:"Good morning significa «buenos días» y se utiliza como saludo por la mañana.",en:"Good morning is the greeting used in the morning."} }
      },
      {
        id: "pronouns",
        title: { es: "Pronombres personales", en: "Personal pronouns" },
        duration: "15 min",
        content: {
          es: ["Los pronombres personales indican quién realiza la acción. En inglés suelen escribirse antes del verbo y permiten evitar repetir el nombre de una persona o cosa.", "I = yo; You = tú/usted; He = él; She = ella; It = eso/ello para objetos o animales; We = nosotros; They = ellos o ellas.", "Ejemplos: «I am a student» (Soy estudiante), «She is a teacher» (Ella es profesora) y «They are friends» (Ellos son amigos)."],
          en: ["Personal pronouns tell us who performs an action. In English, they usually appear before the verb and help us avoid repeating a person's or thing's name.", "I; You; He; She; It (for things and animals); We; They.", "Examples: “I am a student”, “She is a teacher” and “They are friends”."]
        },
        vocabulary: [{term:"I",meaning:"Yo"},{term:"You",meaning:"Tú / usted"},{term:"He",meaning:"Él"},{term:"She",meaning:"Ella"},{term:"We",meaning:"Nosotros"},{term:"They",meaning:"Ellos / ellas"}],
        quiz: { question:{es:"¿Qué pronombre corresponde a «María»?",en:"Which pronoun replaces “Maria”?"},options:{es:["He","She","They"],en:["He","She","They"]},answer:1,explanation:{es:"She se utiliza para referirse a una mujer o niña.",en:"She is used to refer to a female person."} }
      },
      {
        id: "to-be",
        title: { es: "El verbo to be", en: "The verb to be" },
        duration: "18 min",
        content: {
          es: ["El verbo to be equivale principalmente a ser o estar. En presente tiene tres formas: am, is y are.", "Usamos am con I; is con he, she e it; y are con you, we y they. Ejemplos: I am ready, She is happy, They are students.", "Para negar, añadimos not: I am not, He is not (isn't), We are not (aren't). Para preguntar, colocamos el verbo antes del sujeto: Are you ready? Is she here?"],
          en: ["The verb to be describes identity, condition or location. In the present tense it has three forms: am, is and are.", "Use am with I; is with he, she and it; and are with you, we and they. Examples: I am ready, She is happy, They are students.", "To make a negative sentence, add not: I am not, He is not (isn't), We are not (aren't). To ask a question, place the verb before the subject: Are you ready? Is she here?"]
        },
        vocabulary: [{term:"I am",meaning:"Yo soy / estoy"},{term:"You are",meaning:"Tú eres / estás"},{term:"He is",meaning:"Él es / está"},{term:"We are",meaning:"Nosotros somos / estamos"}],
        quiz: {question:{es:"Completa: They ___ students.",en:"Complete: They ___ students."},options:{es:["am","is","are"],en:["am","is","are"]},answer:2,explanation:{es:"Con el pronombre They se utiliza are.",en:"Use are with the subject pronoun They."}}
      },
      {
        id: "articles",
        title: { es: "Artículos: a, an y the", en: "Articles: a, an and the" },
        duration: "14 min",
        content: {
          es: ["A y an son artículos indefinidos: se usan cuando hablamos de algo no identificado o lo mencionamos por primera vez. The es definido y señala algo específico o conocido.", "Utiliza a antes de un sonido consonántico: a book, a university. Utiliza an antes de un sonido vocálico: an apple, an hour. La regla depende del sonido, no solamente de la letra.", "Ejemplo: «I have a book. The book is new». Primero presentamos un libro cualquiera y después hablamos de ese libro específico."],
          en: ["A and an are indefinite articles: use them when something is not identified or is mentioned for the first time. The is definite and points to something specific or already known.", "Use a before a consonant sound: a book, a university. Use an before a vowel sound: an apple, an hour. The rule depends on sound, not only spelling.", "Example: “I have a book. The book is new.” First we introduce a book, then refer to that specific book."]
        },
        vocabulary: [{term:"A book",meaning:"Un libro"},{term:"An apple",meaning:"Una manzana"},{term:"The house",meaning:"La casa"}],
        quiz: {question:{es:"Selecciona la opción correcta: ___ orange.",en:"Choose the correct option: ___ orange."},options:{es:["A","An","The a"],en:["A","An","The a"]},answer:1,explanation:{es:"Orange comienza con sonido vocálico, por eso se utiliza an.",en:"Orange begins with a vowel sound, so we use an."}}
      },
      {
        id: "present-simple",
        title: { es: "Presente simple: rutinas", en: "Present simple: routines" },
        duration: "20 min",
        content: {
          es: ["El presente simple se utiliza para hablar de hábitos, rutinas, hechos generales y situaciones estables.", "Con I, you, we y they usamos la forma base del verbo: I work, They study. Con he, she e it normalmente añadimos -s o -es: She works, He watches.", "Para negar utilizamos do not (don't) o does not (doesn't). Para preguntas utilizamos Do o Does al inicio: Do you study? Does he work? Después de does, el verbo principal vuelve a su forma base."],
          en: ["The present simple is used for habits, routines, general facts and stable situations.", "With I, you, we and they, use the base form: I work, They study. With he, she and it, usually add -s or -es: She works, He watches.", "For negatives use do not (don't) or does not (doesn't). For questions, place Do or Does first: Do you study? Does he work? After does, the main verb returns to its base form."]
        },
        vocabulary: [{term:"Wake up",meaning:"Despertarse"},{term:"Study",meaning:"Estudiar"},{term:"Work",meaning:"Trabajar"},{term:"Have breakfast",meaning:"Desayunar"},{term:"Go to bed",meaning:"Irse a dormir"}],
        quiz: {question:{es:"Elige la frase correcta.",en:"Choose the correct sentence."},options:{es:["She work every day.","She works every day.","She working every day."],en:["She work every day.","She works every day.","She working every day."]},answer:1,explanation:{es:"Con she en presente simple, el verbo normalmente lleva -s: works.",en:"With she in the present simple, the verb usually takes -s: works."}}
      }
    ]
  },
  {
    id: "spanish-a1",
    language: "spanish",
    level: "A1",
    title: { es: "Español para extranjeros · A1", en: "Spanish for foreign learners · A1" },
    description: { es: "Aprende a presentarte, construir oraciones sencillas y desenvolverte en conversaciones cotidianas.", en: "Learn to introduce yourself, build simple sentences and take part in everyday conversations." },
    lessons: [
      {
        id: "spanish-greetings",
        title: { es: "Saludos y presentaciones", en: "Greetings and introductions" },
        duration: "12 min",
        content: {
          es: ["Los saludos permiten iniciar una conversación de manera cordial. En español podemos elegir expresiones según el momento del día y la relación con la otra persona.", "Hola es un saludo general. Buenos días se utiliza por la mañana; buenas tardes, por la tarde; y buenas noches, al llegar por la noche o al despedirse.", "Para presentarte puedes decir «Me llamo…», «Mi nombre es…» o «Soy…». Para preguntar el nombre de otra persona: «¿Cómo te llamas?»."],
          en: ["Greetings help us begin a conversation politely. In Spanish, we choose expressions according to the time of day and our relationship with the other person.", "Hola is a general greeting. Buenos días is used in the morning, buenas tardes in the afternoon, and buenas noches when greeting someone at night or saying good night.", "To introduce yourself, say “Me llamo…”, “Mi nombre es…” or “Soy…”. To ask someone's name: “¿Cómo te llamas?”."]
        },
        vocabulary: [{term:"Hola",meaning:"Hello"},{term:"Buenos días",meaning:"Good morning"},{term:"Buenas tardes",meaning:"Good afternoon"},{term:"Buenas noches",meaning:"Good evening / Good night"},{term:"Mucho gusto",meaning:"Nice to meet you"}],
        quiz: {question:{es:"¿Qué expresión corresponde a «Nice to meet you»?",en:"Which expression means “Nice to meet you”?"},options:{es:["Hasta luego","Mucho gusto","Buenos días"],en:["Hasta luego","Mucho gusto","Buenos días"]},answer:1,explanation:{es:"Mucho gusto se utiliza al conocer o ser presentado a alguien.",en:"Mucho gusto is used when meeting someone for the first time."}}
      },
      {
        id: "ser-estar",
        title: { es: "Ser y estar", en: "Ser and estar" },
        duration: "18 min",
        content: {
          es: ["Ser y estar son dos verbos fundamentales. Ambos pueden traducirse como to be, pero no se utilizan de la misma manera.", "Ser suele expresar identidad, origen, profesión o características: «Soy estudiante», «Ella es panameña», «El libro es interesante».", "Estar suele expresar ubicación, estado o condición: «Estoy en casa», «Él está cansado», «La puerta está abierta». Estas reglas son una guía inicial; el significado depende del contexto."],
          en: ["Ser and estar are two essential Spanish verbs. Both can translate as “to be”, but they are not interchangeable.", "Ser commonly expresses identity, origin, profession or characteristics: “Soy estudiante”, “Ella es panameña”, “El libro es interesante”.", "Estar commonly expresses location, state or condition: “Estoy en casa”, “Él está cansado”, “La puerta está abierta”. These are useful starting rules; meaning depends on context."]
        },
        vocabulary: [{term:"Soy",meaning:"I am (identity)"},{term:"Estoy",meaning:"I am (state/location)"},{term:"Es",meaning:"He/she/it is"},{term:"Está",meaning:"He/she/it is (state/location)"}],
        quiz: {question:{es:"Completa: «María ___ en casa».",en:"Complete: “María ___ en casa”."},options:{es:["es","está","soy"],en:["es","está","soy"]},answer:1,explanation:{es:"Para indicar ubicación se utiliza estar: María está en casa.",en:"Use estar to express location: María está en casa."}}
      },
      {
        id: "pronombres-es",
        title: { es: "Pronombres personales", en: "Personal pronouns" },
        duration: "14 min",
        content: {
          es: ["Los pronombres personales sustituyen a los nombres y señalan quién realiza la acción.", "En español son: yo, tú, él, ella, usted, nosotros o nosotras, vosotros o vosotras, ellos, ellas y ustedes. En gran parte de América se utiliza ustedes en situaciones plurales formales e informales.", "A diferencia del inglés, el sujeto puede omitirse cuando la terminación verbal permite identificarlo: «Estudio español» equivale a «Yo estudio español»."],
          en: ["Personal pronouns replace nouns and identify who performs an action.", "Spanish subject pronouns include yo, tú, él, ella, usted, nosotros/nosotras, vosotros/vosotras, ellos, ellas and ustedes. In most of Latin America, ustedes is used for both formal and informal plural situations.", "Unlike English, the subject can often be omitted when the verb ending identifies it: “Estudio español” means “I study Spanish”."]
        },
        vocabulary: [{term:"Yo",meaning:"I"},{term:"Tú",meaning:"You (informal)"},{term:"Él / Ella",meaning:"He / She"},{term:"Nosotros",meaning:"We"},{term:"Ustedes",meaning:"You (plural)"}],
        quiz: {question:{es:"¿Qué pronombre se utiliza normalmente para hablar con varias personas en Panamá?",en:"Which pronoun is normally used to address several people in Panama?"},options:{es:["Vosotros","Ustedes","Yo"],en:["Vosotros","Ustedes","Yo"]},answer:1,explanation:{es:"En Panamá y gran parte de América se utiliza ustedes para el plural.",en:"Ustedes is the usual plural form of address in Panama and much of the Americas."}}
      },
      {
        id: "articles-es",
        title: { es: "Artículos y género", en: "Articles and grammatical gender" },
        duration: "16 min",
        content: {
          es: ["Los artículos acompañan a los sustantivos y concuerdan con ellos en género y número.", "Los artículos definidos son el, la, los y las. Los indefinidos son un, una, unos y unas.", "Ejemplos: el libro, la mesa, los estudiantes, las casas; un cuaderno, una ventana. El género gramatical no siempre coincide con el sexo de una persona o animal."],
          en: ["Articles accompany nouns and agree with them in grammatical gender and number.", "Definite articles are el, la, los and las. Indefinite articles are un, una, unos and unas.", "Examples: el libro, la mesa, los estudiantes, las casas; un cuaderno, una ventana. Grammatical gender does not always correspond to a person's or animal's sex."]
        },
        vocabulary: [{term:"El libro",meaning:"The book"},{term:"La mesa",meaning:"The table"},{term:"Los libros",meaning:"The books"},{term:"Una casa",meaning:"A house"}],
        quiz: {question:{es:"Selecciona el artículo correcto: ___ problema.",en:"Choose the correct article: ___ problema."},options:{es:["La","El","Las"],en:["La","El","Las"]},answer:1,explanation:{es:"Problema es un sustantivo masculino: el problema.",en:"Problema is a masculine noun: el problema."}}
      },
      {
        id: "present-es",
        title: { es: "Presente de indicativo", en: "Present indicative" },
        duration: "20 min",
        content: {
          es: ["El presente de indicativo expresa acciones actuales, hábitos y hechos generales.", "Los verbos regulares se agrupan en tres conjugaciones: -ar, -er e -ir. Por ejemplo: hablar, comer y vivir.", "Con yo: hablo, como, vivo. Con tú: hablas, comes, vives. Con él o ella: habla, come, vive. La terminación cambia según la persona y la conjugación."],
          en: ["The present indicative expresses current actions, habits and general facts.", "Regular Spanish verbs belong to three conjugations: -ar, -er and -ir. Examples include hablar, comer and vivir.", "With yo: hablo, como, vivo. With tú: hablas, comes, vives. With él or ella: habla, come, vive. The ending changes according to the subject and verb group."]
        },
        vocabulary: [{term:"Hablar",meaning:"To speak"},{term:"Comer",meaning:"To eat"},{term:"Vivir",meaning:"To live"},{term:"Aprender",meaning:"To learn"}],
        quiz: {question:{es:"¿Cuál es la forma correcta con «nosotros» del verbo estudiar?",en:"What is the correct nosotros form of estudiar?"},options:{es:["Estudian","Estudiamos","Estudio"],en:["Estudian","Estudiamos","Estudio"]},answer:1,explanation:{es:"La forma de nosotros es estudiamos.",en:"The nosotros form is estudiamos."}}
      }
    ]
  }
];