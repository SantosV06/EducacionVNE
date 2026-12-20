export type ListeningExercise = {
  id: string;
  title: string;
  titleEs: string;
  context: string;
  contextEs: string;
  transcript: string;
  translation: string;
  vocabulary: { term: string; meaning: string }[];
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  explanationEs: string;
};

export type SpeakingExercise = {
  id: string;
  title: string;
  titleEs: string;
  goal: string;
  goalEs: string;
  prompt: string;
  promptEs: string;
  modelAnswer: string;
  modelEs: string;
  usefulPhrases: string[];
  pronunciationTip: string;
};

export type LevelPractice = {
  listening: ListeningExercise[];
  speaking: SpeakingExercise[];
};

export const englishPractice: Record<string, LevelPractice> = {
  A1: {
    listening: [
      {
        id: "a1-introductions",
        title: "Meeting someone",
        titleEs: "Conocer a alguien",
        context: "A short conversation between two students.",
        contextEs: "Una conversación breve entre dos estudiantes",
        transcript: "Hello! My name is Emma. What's your name? My name is Daniel. Nice to meet you, Daniel. Nice to meet you too. Are you a student? Yes, I am. I study engineering.",
        translation: "¡Hola! Me llamo Emma. ¿Cómo te llamas? Me llamo Daniel. Mucho gusto, Daniel. Igualmente. ¿Eres estudiante? Sí. Estudio ingeniería.",
        vocabulary: [{term:"What's your name?",meaning:"¿Cómo te llamas?"},{term:"Nice to meet you",meaning:"Mucho gusto"},{term:"I study",meaning:"Yo estudio"}],
        question: "What does Daniel study?",
        options: ["Medicine", "Engineering", "English"],
        answer: 1,
        explanation: "Daniel says: “I study engineering.”",
        explanationEs: "Daniel dice que estudia ingeniería."
      },
      {
        id: "a1-daily-routine",
        title: "A daily routine",
        titleEs: "Una rutina diaria",
        context: "Listen to a person describing a normal weekday.",
        contextEs: "Escucha a una persona describiendo un día habitual entre semana",
        transcript: "I wake up at seven o'clock. I have breakfast at half past seven. I go to university at eight. In the afternoon, I study English. I go to bed at eleven.",
        translation: "Me despierto a las siete. Desayuno a las siete y media. Voy a la universidad a las ocho. Por la tarde, estudio inglés. Me acuesto a las once.",
        vocabulary: [{term:"Wake up",meaning:"Despertarse"},{term:"Have breakfast",meaning:"Desayunar"},{term:"Go to bed",meaning:"Acostarse"}],
        question: "What time does the speaker go to university?",
        options: ["At seven", "At half past seven", "At eight"],
        answer: 2,
        explanation: "The speaker says: “I go to university at eight.”",
        explanationEs: "La persona dice que va a la universidad a las ocho."
      }
    ],
    speaking: [
      {
        id: "a1-introduce-yourself",
        title: "Introduce yourself",
        titleEs: "Preséntate",
        goal: "Say your name, where you are from and what you do.",
        goalEs: "Di tu nombre, de dónde eres y a qué te dedicas.",
        prompt: "Introduce yourself in four short sentences. Say your name, where you are from, what you study or do, and one thing you like.",
        promptEs: "Preséntate en cuatro oraciones breves. Di tu nombre, de dónde eres, qué estudias o a qué te dedicas y algo que te guste.",
        modelAnswer: "Hello! My name is Alex. I am from Panama. I am an engineering student. I like music and learning languages.",
        modelEs: "¡Hola! Me llamo Alex. Soy de Panamá. Soy estudiante de ingeniería. Me gusta la música y aprender idiomas.",
        usefulPhrases: ["My name is…", "I am from…", "I study…", "I like…"],
        pronunciationTip: "In “I am”, connect the sounds smoothly. The contraction “I'm” is common in conversation."
      },
      {
        id: "a1-order-food",
        title: "Order a drink",
        titleEs: "Pide una bebida",
        goal: "Ask for something politely in a café.",
        goalEs: "Pide algo de manera cortés en una cafetería.",
        prompt: "Imagine you are in a café. Greet the server, order a drink and say thank you.",
        promptEs: "Imagina que estás en una cafetería. Saluda, pide una bebida y da las gracias.",
        modelAnswer: "Good morning. Can I have a glass of water, please? Thank you. Have a nice day!",
        modelEs: "Buenos días. ¿Me puede dar un vaso de agua, por favor? Gracias. ¡Que tenga un buen día!",
        usefulPhrases: ["Can I have…?", "A glass of water", "Please", "Thank you"],
        pronunciationTip: "In “Can I have”, keep the words connected. Give “please” a clear, polite ending."
      }
    ]
  },
  A2: {
    listening: [
      {
        id: "a2-travel-plans",
        title: "Weekend travel plans",
        titleEs: "Planes para el fin de semana",
        context: "Two friends decide what to do on Saturday.",
        contextEs: "Dos amigos deciden qué harán el sábado",
        transcript: "Are you doing anything on Saturday? I'm going to visit my cousin in Colón. We are going to have lunch near the beach. That sounds nice. I think it will be sunny, so take your sunglasses. Good idea. I'll call you when I get back.",
        translation: "¿Vas a hacer algo el sábado? Voy a visitar a mi primo en Colón. Vamos a almorzar cerca de la playa. Suena bien. Creo que hará sol, así que lleva tus gafas de sol. Buena idea. Te llamaré cuando regrese.",
        vocabulary: [{term:"Are you doing anything…?",meaning:"¿Tienes algún plan…?"},{term:"I'm going to…",meaning:"Voy a…"},{term:"When I get back",meaning:"Cuando regrese"}],
        question: "Where is the speaker going on Saturday?",
        options: ["To Colón", "To David", "To university"],
        answer: 0,
        explanation: "The speaker says they are going to visit a cousin in Colón.",
        explanationEs: "La persona dice que va a visitar a un primo en Colón."
      },
      {
        id: "a2-directions",
        title: "Finding the museum",
        titleEs: "Cómo llegar al museo",
        context: "A visitor asks for directions in town.",
        contextEs: "Un visitante pide indicaciones en la ciudad",
        transcript: "Excuse me, how can I get to the museum? Go straight ahead for two blocks and turn left at the bank. The museum is opposite the park, next to the library. Is it far? No, it's about a five-minute walk. Thank you for your help.",
        translation: "Disculpe, ¿cómo llego al museo? Siga recto dos cuadras y gire a la izquierda en el banco. El museo está enfrente del parque, al lado de la biblioteca. ¿Está lejos? No, está a unos cinco minutos caminando. Gracias por su ayuda.",
        vocabulary: [{term:"Go straight ahead",meaning:"Siga recto"},{term:"Opposite",meaning:"Enfrente de"},{term:"A five-minute walk",meaning:"A cinco minutos caminando"}],
        question: "Where is the museum?",
        options: ["Behind the bank", "Opposite the park", "Inside the library"],
        answer: 1,
        explanation: "The directions say the museum is opposite the park and next to the library.",
        explanationEs: "El museo está enfrente del parque y al lado de la biblioteca."
      }
    ],
    speaking: [
      {
        id: "a2-past-weekend",
        title: "Talk about last weekend",
        titleEs: "Habla del fin de semana pasado",
        goal: "Describe completed activities using the past simple.",
        goalEs: "Describe actividades terminadas utilizando el pasado simple.",
        prompt: "Talk about three things you did last weekend. Include where you went and who you were with.",
        promptEs: "Habla de tres cosas que hiciste el fin de semana pasado. Incluye adónde fuiste y con quién estuviste.",
        modelAnswer: "Last weekend, I visited my family. We had lunch together and watched a film. On Sunday, I studied for my exams.",
        modelEs: "El fin de semana pasado visité a mi familia. Almorzamos juntos y vimos una película. El domingo estudié para mis exámenes.",
        usefulPhrases: ["Last weekend…", "I went to…", "We had…", "After that…"],
        pronunciationTip: "The -ed ending has three common sounds. In “visited” it sounds like /ɪd/; in “watched” it sounds like /t/."
      },
      {
        id: "a2-give-advice",
        title: "Give someone advice",
        titleEs: "Dale un consejo a alguien",
        goal: "Use should, shouldn't and could to make suggestions.",
        goalEs: "Utiliza should, shouldn't y could para formular sugerencias.",
        prompt: "A friend feels stressed before an exam. Give three practical suggestions and explain one of them.",
        promptEs: "Un amigo está estresado antes de un examen. Dale tres sugerencias prácticas y explica una de ellas.",
        modelAnswer: "You should make a study plan. You could take short breaks and you shouldn't stay up too late. A plan can help you feel more organized.",
        modelEs: "Deberías hacer un plan de estudio. Podrías tomar descansos breves y no deberías acostarte demasiado tarde. Un plan puede ayudarte a sentirte más organizado.",
        usefulPhrases: ["You should…", "You could…", "You shouldn't…", "It might help to…"],
        pronunciationTip: "In “should” and “could”, the final letters are silent. Do not pronounce the L."
      }
    ]
  },
  B1: {
    listening: [
      {
        id: "b1-work-experience",
        title: "Talking about work experience",
        titleEs: "Hablar de experiencia laboral",
        context: "A candidate answers an interview question.",
        contextEs: "Un candidato responde una pregunta durante una entrevista",
        transcript: "Have you ever worked in a team? Yes, I have. I worked on a university project last year. We designed a small solar-powered system. My main responsibility was testing the electrical components. What did you learn? I learned to communicate clearly and solve problems under pressure.",
        translation: "¿Has trabajado alguna vez en equipo? Sí. Trabajé en un proyecto universitario el año pasado. Diseñamos un pequeño sistema alimentado con energía solar. Mi responsabilidad principal era probar los componentes eléctricos. ¿Qué aprendiste? Aprendí a comunicarme con claridad y resolver problemas bajo presión.",
        vocabulary: [{term:"Have you ever…?",meaning:"¿Alguna vez has…?"},{term:"Responsibility",meaning:"Responsabilidad"},{term:"Under pressure",meaning:"Bajo presión"}],
        question: "What was the candidate's main responsibility?",
        options: ["Managing the budget", "Testing electrical components", "Presenting the project"],
        answer: 1,
        explanation: "The candidate says: “My main responsibility was testing the electrical components.”",
        explanationEs: "El candidato explica que su responsabilidad principal era probar los componentes eléctricos."
      },
      {
        id: "b1-news",
        title: "A community recycling project",
        titleEs: "Un proyecto comunitario de reciclaje",
        context: "A short local radio report.",
        contextEs: "Un breve informe de una emisora local",
        transcript: "A new recycling program has been launched in the district. Local schools have collected more than two tons of plastic since March. The organizers said the project was created to reduce waste and encourage responsible habits. Residents can join by taking recyclable materials to the community center every Friday.",
        translation: "Se ha puesto en marcha un nuevo programa de reciclaje en el distrito. Las escuelas locales han recolectado más de dos toneladas de plástico desde marzo. Los organizadores dijeron que el proyecto fue creado para reducir los residuos y fomentar hábitos responsables. Los residentes pueden participar llevando materiales reciclables al centro comunitario todos los viernes.",
        vocabulary: [{term:"Has been launched",meaning:"Ha sido puesto en marcha"},{term:"Waste",meaning:"Residuos"},{term:"Residents",meaning:"Residentes"}],
        question: "When can residents take recyclable materials to the community center?",
        options: ["Every Monday", "Every Wednesday", "Every Friday"],
        answer: 2,
        explanation: "The report says residents can bring materials every Friday.",
        explanationEs: "Los residentes pueden llevar materiales reciclables todos los viernes."
      }
    ],
    speaking: [
      {
        id: "b1-explain-opinion",
        title: "Explain and defend an opinion",
        titleEs: "Explica y defiende una opinión",
        goal: "Give an opinion, support it with reasons and acknowledge another point of view.",
        goalEs: "Expón una opinión, respáldala con razones y reconoce otro punto de vista.",
        prompt: "Answer this question: Should universities include more practical projects in their courses? Give your opinion, two reasons and one example.",
        promptEs: "Responde: ¿Deberían las universidades incluir más proyectos prácticos en sus cursos? Expón tu opinión, dos razones y un ejemplo.",
        modelAnswer: "I believe universities should include more practical projects because students need to apply what they learn. First, projects develop problem-solving skills. In addition, they prepare students for real workplaces. For example, engineering students can design and test a prototype. Although theory is essential, practice helps connect ideas with reality.",
        modelEs: "Creo que las universidades deberían incluir más proyectos prácticos porque los estudiantes necesitan aplicar lo que aprenden. Primero, los proyectos desarrollan habilidades para resolver problemas. Además, preparan a los estudiantes para entornos laborales reales. Por ejemplo, los estudiantes de ingeniería pueden diseñar y probar un prototipo. Aunque la teoría es esencial, la práctica conecta las ideas con la realidad.",
        usefulPhrases: ["I believe that…", "First of all…", "In addition…", "For example…", "Although…"],
        pronunciationTip: "Stress the key words in each point. Pause briefly after “First of all” and “In addition” to make your argument easier to follow."
      },
      {
        id: "b1-describe-problem",
        title: "Describe a problem and its solution",
        titleEs: "Describe un problema y su solución",
        goal: "Explain what happened, what you did and what the result was.",
        goalEs: "Explica qué ocurrió, qué hiciste y cuál fue el resultado.",
        prompt: "Describe a problem you solved while studying, working or organizing an activity. Explain the situation, your actions and the outcome.",
        promptEs: "Describe un problema que resolviste al estudiar, trabajar u organizar una actividad. Explica la situación, tus acciones y el resultado.",
        modelAnswer: "During a group assignment, we realized that we were behind schedule. I suggested dividing the work into smaller tasks and setting clear deadlines. We also held short meetings to check our progress. As a result, we completed the project on time and improved our teamwork.",
        modelEs: "Durante un trabajo grupal, nos dimos cuenta de que estábamos atrasados. Sugerí dividir el trabajo en tareas más pequeñas y establecer fechas límite claras. También hicimos reuniones breves para revisar el progreso. Como resultado, terminamos el proyecto a tiempo y mejoramos el trabajo en equipo.",
        usefulPhrases: ["The main problem was…", "I suggested…", "As a result…", "We managed to…"],
        pronunciationTip: "Use a clear pause between the situation, your action and the result. This makes a longer answer easier to understand."
      }
    ]
  },
  B2: {
    listening: [
      {
        id: "b2-project-meeting",
        title: "A project meeting",
        titleEs: "Una reunión de proyecto",
        context: "Colleagues discuss a delay and a revised plan.",
        contextEs: "Un equipo conversa sobre un retraso y un plan ajustado",
        transcript: "We were supposed to deliver the prototype by the end of this week. However, the supplier has informed us that one of the components will arrive late. Could we test the software while we wait? That's a sensible option. If we reorganize the schedule, we should still be able to meet most of the milestones. Let's document the changes and inform the client today.",
        translation: "Se suponía que entregaríamos el prototipo al final de esta semana. Sin embargo, el proveedor nos ha informado de que uno de los componentes llegará tarde. ¿Podríamos probar el software mientras esperamos? Es una opción sensata. Si reorganizamos el calendario, todavía deberíamos poder cumplir la mayoría de los hitos. Documentemos los cambios e informemos al cliente hoy.",
        vocabulary: [{term:"Were supposed to",meaning:"Se suponía que debíamos"},{term:"While we wait",meaning:"Mientras esperamos"},{term:"Milestones",meaning:"Hitos del proyecto"}],
        question: "What do the colleagues decide to do while the component is delayed?",
        options: ["Cancel the project", "Test the software", "Change the supplier immediately"],
        answer: 1,
        explanation: "They suggest testing the software while they wait for the component.",
        explanationEs: "Proponen probar el software mientras esperan el componente."
      },
      {
        id: "b2-lecture",
        title: "A short lecture on urban transport",
        titleEs: "Una exposición sobre transporte urbano",
        context: "A lecturer presents an argument about city planning.",
        contextEs: "Un docente presenta un argumento sobre planificación urbana",
        transcript: "Improving urban transport is not simply a matter of building more roads. In fact, expanding road capacity can encourage additional car use and eventually recreate congestion. A more balanced strategy combines reliable public transport, safe cycling routes and thoughtful land-use planning. What matters most is whether people can reach education, employment and essential services efficiently, regardless of whether they own a car.",
        translation: "Mejorar el transporte urbano no consiste simplemente en construir más carreteras. De hecho, ampliar la capacidad vial puede fomentar un mayor uso del automóvil y, con el tiempo, recrear la congestión. Una estrategia más equilibrada combina transporte público fiable, rutas seguras para bicicletas y una planificación cuidadosa del uso del suelo. Lo más importante es que las personas puedan acceder a la educación, el empleo y los servicios esenciales de manera eficiente, independientemente de si poseen un automóvil.",
        vocabulary: [{term:"Road capacity",meaning:"Capacidad vial"},{term:"Congestion",meaning:"Congestión"},{term:"Land-use planning",meaning:"Planificación del uso del suelo"}],
        question: "What is the lecturer's main argument?",
        options: ["Cities should build only more roads", "Car ownership should be compulsory", "Transport planning should combine several approaches"],
        answer: 2,
        explanation: "The lecturer supports a balanced strategy combining public transport, cycling and land-use planning.",
        explanationEs: "El expositor defiende combinar transporte público, ciclismo y planificación urbana."
      }
    ],
    speaking: [
      {
        id: "b2-present-proposal",
        title: "Present a proposal",
        titleEs: "Presenta una propuesta",
        goal: "Present a structured proposal and respond to possible objections.",
        goalEs: "Presenta una propuesta estructurada y responde a posibles objeciones.",
        prompt: "Propose a realistic improvement for your university or community. Explain the need, your solution, expected benefits and one possible limitation.",
        promptEs: "Propón una mejora realista para tu universidad o comunidad. Explica la necesidad, tu solución, los beneficios esperados y una posible limitación.",
        modelAnswer: "I would like to propose a peer-mentoring program for first-year students. Many newcomers struggle to adapt to academic expectations, so experienced students could offer practical guidance. This would strengthen the community and help students identify problems early. Admittedly, the program would require coordination and training. Nevertheless, a small pilot could demonstrate whether the benefits justify the effort.",
        modelEs: "Me gustaría proponer un programa de mentoría entre estudiantes para quienes ingresan al primer año. Muchos estudiantes nuevos tienen dificultades para adaptarse a las exigencias académicas, por lo que los estudiantes con experiencia podrían ofrecer orientación práctica. Esto fortalecería la comunidad y ayudaría a identificar problemas temprano. Es cierto que el programa requeriría coordinación y formación. No obstante, una prueba piloto permitiría comprobar si los beneficios justifican el esfuerzo.",
        usefulPhrases: ["I would like to propose…", "The main benefit would be…", "Admittedly…", "Nevertheless…", "A pilot program could…"],
        pronunciationTip: "Group your presentation into clear sections. Emphasize contrast words such as “nevertheless” and “admittedly” so listeners can follow your reasoning."
      },
      {
        id: "b2-debate",
        title: "Take part in a debate",
        titleEs: "Participa en un debate",
        goal: "Compare arguments, qualify claims and reach a balanced conclusion.",
        goalEs: "Compara argumentos, matiza afirmaciones y formula una conclusión equilibrada.",
        prompt: "Discuss this statement: Online learning is as effective as face-to-face education. Present arguments on both sides and reach a balanced conclusion.",
        promptEs: "Debate esta afirmación: El aprendizaje en línea es tan eficaz como la educación presencial. Presenta argumentos de ambos lados y llega a una conclusión equilibrada.",
        modelAnswer: "Online learning offers flexibility and can make education more accessible, particularly for people who live far from institutions. On the other hand, face-to-face classes may provide stronger social interaction and immediate support. The effectiveness of either format depends on course design, student motivation and access to reliable technology. Overall, a blended approach may offer the best balance for many subjects.",
        modelEs: "El aprendizaje en línea ofrece flexibilidad y puede hacer que la educación sea más accesible, especialmente para quienes viven lejos de las instituciones. Por otro lado, las clases presenciales pueden ofrecer una interacción social más sólida y apoyo inmediato. La eficacia de cualquiera de los formatos depende del diseño del curso, la motivación del estudiante y el acceso a tecnología fiable. En general, un enfoque combinado puede ofrecer el mejor equilibrio para muchas asignaturas.",
        usefulPhrases: ["On the one hand…", "On the other hand…", "It depends on…", "To some extent…", "Overall…"],
        pronunciationTip: "Avoid speaking too quickly. Pause after each contrast marker and make your final conclusion sound decisive, not abrupt."
      }
    ]
  }
};
