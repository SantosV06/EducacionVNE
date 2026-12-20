import type { Course, Lesson } from "./data";

// Bilingual electronics curriculum: 94 lessons across five progressive modules.
export const electronicsCourse: Course = {
  id: "electronics-foundations",
  language: "electronics",
  level: "Fundamentos–Técnico",
  title: { es: "Electrónica: fundamentos, circuitos y sistemas embebidos", en: "Electronics: fundamentals, circuits and embedded systems" },
  description: {
    es: "Programa integral de electrónica básica, analógica y digital, microcontroladores, sistemas embebidos y laboratorio práctico.",
    en: "A comprehensive program in basic, analog and digital electronics, microcontrollers, embedded systems and practical laboratory work."
  },
  lessons: [
  {
    "id": "electro-a-01",
    "title": {
      "es": "Introducción a la electrónica",
      "en": "Introduction to electronics"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica estudia y controla el movimiento de cargas eléctricas mediante componentes y circuitos. Este módulo introduce los elementos que permiten limitar, almacenar, conducir, rectificar, filtrar y regular señales y energía.",
        "El tema «Introducción a la electrónica» forma parte de electrónica básica. Reconoce la función, el símbolo, los parámetros y las limitaciones de los componentes electrónicos básicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Electronics studies and controls the movement of electric charge through components and circuits. This module introduces the elements used to limit, store, conduct, rectify, filter and regulate signals and power.",
        "The topic “Introduction to electronics” is part of basic electronics. Recognize the function, symbol, parameters and limitations of basic electronic components. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Introducción a la electrónica",
        "meaning": "Introduction to electronics"
      },
      {
        "term": "Electrónica básica",
        "meaning": "Basic electronics"
      },
      {
        "term": "Componente",
        "meaning": "Component"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Introducción a la electrónica», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Introduction to electronics”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la función del componente con sus parámetros y su comportamiento en el circuito.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Relate the component's function to its parameters and behavior in the circuit.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la función del componente con sus parámetros y su comportamiento en el circuito. En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación.",
        "en": "The correct answer is: Relate the component's function to its parameters and behavior in the circuit. When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation."
      }
    }
  },
  {
    "id": "electro-a-02",
    "title": {
      "es": "Diferencias entre electricidad y electrónica",
      "en": "Differences between electricity and electronics"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica estudia y controla el movimiento de cargas eléctricas mediante componentes y circuitos. Este módulo introduce los elementos que permiten limitar, almacenar, conducir, rectificar, filtrar y regular señales y energía.",
        "El tema «Diferencias entre electricidad y electrónica» forma parte de electrónica básica. Reconoce la función, el símbolo, los parámetros y las limitaciones de los componentes electrónicos básicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Electronics studies and controls the movement of electric charge through components and circuits. This module introduces the elements used to limit, store, conduct, rectify, filter and regulate signals and power.",
        "The topic “Differences between electricity and electronics” is part of basic electronics. Recognize the function, symbol, parameters and limitations of basic electronic components. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Diferencias entre electricidad y electrónica",
        "meaning": "Differences between electricity and electronics"
      },
      {
        "term": "Electrónica básica",
        "meaning": "Basic electronics"
      },
      {
        "term": "Componente",
        "meaning": "Component"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Diferencias entre electricidad y electrónica», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Differences between electricity and electronics”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Relacionar la función del componente con sus parámetros y su comportamiento en el circuito.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Relate the component's function to its parameters and behavior in the circuit.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la función del componente con sus parámetros y su comportamiento en el circuito. En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación.",
        "en": "The correct answer is: Relate the component's function to its parameters and behavior in the circuit. When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation."
      }
    }
  },
  {
    "id": "electro-a-03",
    "title": {
      "es": "Magnitudes eléctricas",
      "en": "Electrical quantities"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica estudia y controla el movimiento de cargas eléctricas mediante componentes y circuitos. Este módulo introduce los elementos que permiten limitar, almacenar, conducir, rectificar, filtrar y regular señales y energía.",
        "El tema «Magnitudes eléctricas» forma parte de electrónica básica. Reconoce la función, el símbolo, los parámetros y las limitaciones de los componentes electrónicos básicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Electronics studies and controls the movement of electric charge through components and circuits. This module introduces the elements used to limit, store, conduct, rectify, filter and regulate signals and power.",
        "The topic “Electrical quantities” is part of basic electronics. Recognize the function, symbol, parameters and limitations of basic electronic components. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Magnitudes eléctricas",
        "meaning": "Electrical quantities"
      },
      {
        "term": "Electrónica básica",
        "meaning": "Basic electronics"
      },
      {
        "term": "Componente",
        "meaning": "Component"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Magnitudes eléctricas», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Electrical quantities”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la función del componente con sus parámetros y su comportamiento en el circuito."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Relate the component's function to its parameters and behavior in the circuit."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la función del componente con sus parámetros y su comportamiento en el circuito. En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación.",
        "en": "The correct answer is: Relate the component's function to its parameters and behavior in the circuit. When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation."
      }
    }
  },
  {
    "id": "electro-a-04",
    "title": {
      "es": "Componentes pasivos",
      "en": "Passive components"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica estudia y controla el movimiento de cargas eléctricas mediante componentes y circuitos. Este módulo introduce los elementos que permiten limitar, almacenar, conducir, rectificar, filtrar y regular señales y energía.",
        "El tema «Componentes pasivos» forma parte de electrónica básica. Reconoce la función, el símbolo, los parámetros y las limitaciones de los componentes electrónicos básicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Electronics studies and controls the movement of electric charge through components and circuits. This module introduces the elements used to limit, store, conduct, rectify, filter and regulate signals and power.",
        "The topic “Passive components” is part of basic electronics. Recognize the function, symbol, parameters and limitations of basic electronic components. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Componentes pasivos",
        "meaning": "Passive components"
      },
      {
        "term": "Electrónica básica",
        "meaning": "Basic electronics"
      },
      {
        "term": "Componente",
        "meaning": "Component"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Componentes pasivos», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Passive components”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la función del componente con sus parámetros y su comportamiento en el circuito.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Relate the component's function to its parameters and behavior in the circuit.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la función del componente con sus parámetros y su comportamiento en el circuito. En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación.",
        "en": "The correct answer is: Relate the component's function to its parameters and behavior in the circuit. When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation."
      }
    }
  },
  {
    "id": "electro-a-05",
    "title": {
      "es": "Resistencias",
      "en": "Resistors"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica estudia y controla el movimiento de cargas eléctricas mediante componentes y circuitos. Este módulo introduce los elementos que permiten limitar, almacenar, conducir, rectificar, filtrar y regular señales y energía.",
        "El tema «Resistencias» forma parte de electrónica básica. Reconoce la función, el símbolo, los parámetros y las limitaciones de los componentes electrónicos básicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Electronics studies and controls the movement of electric charge through components and circuits. This module introduces the elements used to limit, store, conduct, rectify, filter and regulate signals and power.",
        "The topic “Resistors” is part of basic electronics. Recognize the function, symbol, parameters and limitations of basic electronic components. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Resistencias",
        "meaning": "Resistors"
      },
      {
        "term": "Electrónica básica",
        "meaning": "Basic electronics"
      },
      {
        "term": "Componente",
        "meaning": "Component"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Resistencias», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Resistors”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Relacionar la función del componente con sus parámetros y su comportamiento en el circuito.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Relate the component's function to its parameters and behavior in the circuit.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la función del componente con sus parámetros y su comportamiento en el circuito. En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación.",
        "en": "The correct answer is: Relate the component's function to its parameters and behavior in the circuit. When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation."
      }
    }
  },
  {
    "id": "electro-a-06",
    "title": {
      "es": "Código de colores",
      "en": "Resistor color code"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica estudia y controla el movimiento de cargas eléctricas mediante componentes y circuitos. Este módulo introduce los elementos que permiten limitar, almacenar, conducir, rectificar, filtrar y regular señales y energía.",
        "El tema «Código de colores» forma parte de electrónica básica. Reconoce la función, el símbolo, los parámetros y las limitaciones de los componentes electrónicos básicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Electronics studies and controls the movement of electric charge through components and circuits. This module introduces the elements used to limit, store, conduct, rectify, filter and regulate signals and power.",
        "The topic “Resistor color code” is part of basic electronics. Recognize the function, symbol, parameters and limitations of basic electronic components. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Código de colores",
        "meaning": "Resistor color code"
      },
      {
        "term": "Electrónica básica",
        "meaning": "Basic electronics"
      },
      {
        "term": "Componente",
        "meaning": "Component"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Código de colores», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Resistor color code”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la función del componente con sus parámetros y su comportamiento en el circuito."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Relate the component's function to its parameters and behavior in the circuit."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la función del componente con sus parámetros y su comportamiento en el circuito. En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación.",
        "en": "The correct answer is: Relate the component's function to its parameters and behavior in the circuit. When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation."
      }
    }
  },
  {
    "id": "electro-a-07",
    "title": {
      "es": "Potenciómetros",
      "en": "Potentiometers"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica estudia y controla el movimiento de cargas eléctricas mediante componentes y circuitos. Este módulo introduce los elementos que permiten limitar, almacenar, conducir, rectificar, filtrar y regular señales y energía.",
        "El tema «Potenciómetros» forma parte de electrónica básica. Reconoce la función, el símbolo, los parámetros y las limitaciones de los componentes electrónicos básicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Electronics studies and controls the movement of electric charge through components and circuits. This module introduces the elements used to limit, store, conduct, rectify, filter and regulate signals and power.",
        "The topic “Potentiometers” is part of basic electronics. Recognize the function, symbol, parameters and limitations of basic electronic components. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Potenciómetros",
        "meaning": "Potentiometers"
      },
      {
        "term": "Electrónica básica",
        "meaning": "Basic electronics"
      },
      {
        "term": "Componente",
        "meaning": "Component"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Potenciómetros», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Potentiometers”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la función del componente con sus parámetros y su comportamiento en el circuito.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Relate the component's function to its parameters and behavior in the circuit.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la función del componente con sus parámetros y su comportamiento en el circuito. En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación.",
        "en": "The correct answer is: Relate the component's function to its parameters and behavior in the circuit. When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation."
      }
    }
  },
  {
    "id": "electro-a-08",
    "title": {
      "es": "Capacitores",
      "en": "Capacitors"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica estudia y controla el movimiento de cargas eléctricas mediante componentes y circuitos. Este módulo introduce los elementos que permiten limitar, almacenar, conducir, rectificar, filtrar y regular señales y energía.",
        "El tema «Capacitores» forma parte de electrónica básica. Reconoce la función, el símbolo, los parámetros y las limitaciones de los componentes electrónicos básicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Electronics studies and controls the movement of electric charge through components and circuits. This module introduces the elements used to limit, store, conduct, rectify, filter and regulate signals and power.",
        "The topic “Capacitors” is part of basic electronics. Recognize the function, symbol, parameters and limitations of basic electronic components. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Capacitores",
        "meaning": "Capacitors"
      },
      {
        "term": "Electrónica básica",
        "meaning": "Basic electronics"
      },
      {
        "term": "Componente",
        "meaning": "Component"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Capacitores», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Capacitors”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Relacionar la función del componente con sus parámetros y su comportamiento en el circuito.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Relate the component's function to its parameters and behavior in the circuit.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la función del componente con sus parámetros y su comportamiento en el circuito. En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación.",
        "en": "The correct answer is: Relate the component's function to its parameters and behavior in the circuit. When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation."
      }
    }
  },
  {
    "id": "electro-a-09",
    "title": {
      "es": "Tipos de capacitores",
      "en": "Types of capacitors"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica estudia y controla el movimiento de cargas eléctricas mediante componentes y circuitos. Este módulo introduce los elementos que permiten limitar, almacenar, conducir, rectificar, filtrar y regular señales y energía.",
        "El tema «Tipos de capacitores» forma parte de electrónica básica. Reconoce la función, el símbolo, los parámetros y las limitaciones de los componentes electrónicos básicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Electronics studies and controls the movement of electric charge through components and circuits. This module introduces the elements used to limit, store, conduct, rectify, filter and regulate signals and power.",
        "The topic “Types of capacitors” is part of basic electronics. Recognize the function, symbol, parameters and limitations of basic electronic components. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Tipos de capacitores",
        "meaning": "Types of capacitors"
      },
      {
        "term": "Electrónica básica",
        "meaning": "Basic electronics"
      },
      {
        "term": "Componente",
        "meaning": "Component"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Tipos de capacitores», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Types of capacitors”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la función del componente con sus parámetros y su comportamiento en el circuito."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Relate the component's function to its parameters and behavior in the circuit."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la función del componente con sus parámetros y su comportamiento en el circuito. En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación.",
        "en": "The correct answer is: Relate the component's function to its parameters and behavior in the circuit. When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation."
      }
    }
  },
  {
    "id": "electro-a-10",
    "title": {
      "es": "Inductores",
      "en": "Inductors"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica estudia y controla el movimiento de cargas eléctricas mediante componentes y circuitos. Este módulo introduce los elementos que permiten limitar, almacenar, conducir, rectificar, filtrar y regular señales y energía.",
        "El tema «Inductores» forma parte de electrónica básica. Reconoce la función, el símbolo, los parámetros y las limitaciones de los componentes electrónicos básicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Electronics studies and controls the movement of electric charge through components and circuits. This module introduces the elements used to limit, store, conduct, rectify, filter and regulate signals and power.",
        "The topic “Inductors” is part of basic electronics. Recognize the function, symbol, parameters and limitations of basic electronic components. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Inductores",
        "meaning": "Inductors"
      },
      {
        "term": "Electrónica básica",
        "meaning": "Basic electronics"
      },
      {
        "term": "Componente",
        "meaning": "Component"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Inductores», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Inductors”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la función del componente con sus parámetros y su comportamiento en el circuito.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Relate the component's function to its parameters and behavior in the circuit.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la función del componente con sus parámetros y su comportamiento en el circuito. En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación.",
        "en": "The correct answer is: Relate the component's function to its parameters and behavior in the circuit. When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation."
      }
    }
  },
  {
    "id": "electro-a-11",
    "title": {
      "es": "Diodos",
      "en": "Diodes"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica estudia y controla el movimiento de cargas eléctricas mediante componentes y circuitos. Este módulo introduce los elementos que permiten limitar, almacenar, conducir, rectificar, filtrar y regular señales y energía.",
        "El tema «Diodos» forma parte de electrónica básica. Reconoce la función, el símbolo, los parámetros y las limitaciones de los componentes electrónicos básicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Electronics studies and controls the movement of electric charge through components and circuits. This module introduces the elements used to limit, store, conduct, rectify, filter and regulate signals and power.",
        "The topic “Diodes” is part of basic electronics. Recognize the function, symbol, parameters and limitations of basic electronic components. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Diodos",
        "meaning": "Diodes"
      },
      {
        "term": "Electrónica básica",
        "meaning": "Basic electronics"
      },
      {
        "term": "Componente",
        "meaning": "Component"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Diodos», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Diodes”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Relacionar la función del componente con sus parámetros y su comportamiento en el circuito.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Relate the component's function to its parameters and behavior in the circuit.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la función del componente con sus parámetros y su comportamiento en el circuito. En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación.",
        "en": "The correct answer is: Relate the component's function to its parameters and behavior in the circuit. When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation."
      }
    }
  },
  {
    "id": "electro-a-12",
    "title": {
      "es": "LED",
      "en": "Light-emitting diodes (LEDs)"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica estudia y controla el movimiento de cargas eléctricas mediante componentes y circuitos. Este módulo introduce los elementos que permiten limitar, almacenar, conducir, rectificar, filtrar y regular señales y energía.",
        "El tema «LED» forma parte de electrónica básica. Reconoce la función, el símbolo, los parámetros y las limitaciones de los componentes electrónicos básicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Electronics studies and controls the movement of electric charge through components and circuits. This module introduces the elements used to limit, store, conduct, rectify, filter and regulate signals and power.",
        "The topic “Light-emitting diodes (LEDs)” is part of basic electronics. Recognize the function, symbol, parameters and limitations of basic electronic components. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "LED",
        "meaning": "Light-emitting diodes (LEDs)"
      },
      {
        "term": "Electrónica básica",
        "meaning": "Basic electronics"
      },
      {
        "term": "Componente",
        "meaning": "Component"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «LED», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Light-emitting diodes (LEDs)”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la función del componente con sus parámetros y su comportamiento en el circuito."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Relate the component's function to its parameters and behavior in the circuit."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la función del componente con sus parámetros y su comportamiento en el circuito. En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación.",
        "en": "The correct answer is: Relate the component's function to its parameters and behavior in the circuit. When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation."
      }
    }
  },
  {
    "id": "electro-a-13",
    "title": {
      "es": "Diodos Zener",
      "en": "Zener diodes"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica estudia y controla el movimiento de cargas eléctricas mediante componentes y circuitos. Este módulo introduce los elementos que permiten limitar, almacenar, conducir, rectificar, filtrar y regular señales y energía.",
        "El tema «Diodos Zener» forma parte de electrónica básica. Reconoce la función, el símbolo, los parámetros y las limitaciones de los componentes electrónicos básicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Electronics studies and controls the movement of electric charge through components and circuits. This module introduces the elements used to limit, store, conduct, rectify, filter and regulate signals and power.",
        "The topic “Zener diodes” is part of basic electronics. Recognize the function, symbol, parameters and limitations of basic electronic components. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Diodos Zener",
        "meaning": "Zener diodes"
      },
      {
        "term": "Electrónica básica",
        "meaning": "Basic electronics"
      },
      {
        "term": "Componente",
        "meaning": "Component"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Diodos Zener», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Zener diodes”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la función del componente con sus parámetros y su comportamiento en el circuito.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Relate the component's function to its parameters and behavior in the circuit.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la función del componente con sus parámetros y su comportamiento en el circuito. En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación.",
        "en": "The correct answer is: Relate the component's function to its parameters and behavior in the circuit. When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation."
      }
    }
  },
  {
    "id": "electro-a-14",
    "title": {
      "es": "Rectificación",
      "en": "Rectification"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica estudia y controla el movimiento de cargas eléctricas mediante componentes y circuitos. Este módulo introduce los elementos que permiten limitar, almacenar, conducir, rectificar, filtrar y regular señales y energía.",
        "El tema «Rectificación» forma parte de electrónica básica. Reconoce la función, el símbolo, los parámetros y las limitaciones de los componentes electrónicos básicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Electronics studies and controls the movement of electric charge through components and circuits. This module introduces the elements used to limit, store, conduct, rectify, filter and regulate signals and power.",
        "The topic “Rectification” is part of basic electronics. Recognize the function, symbol, parameters and limitations of basic electronic components. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Rectificación",
        "meaning": "Rectification"
      },
      {
        "term": "Electrónica básica",
        "meaning": "Basic electronics"
      },
      {
        "term": "Componente",
        "meaning": "Component"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Rectificación», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Rectification”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Relacionar la función del componente con sus parámetros y su comportamiento en el circuito.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Relate the component's function to its parameters and behavior in the circuit.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la función del componente con sus parámetros y su comportamiento en el circuito. En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación.",
        "en": "The correct answer is: Relate the component's function to its parameters and behavior in the circuit. When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation."
      }
    }
  },
  {
    "id": "electro-a-15",
    "title": {
      "es": "Filtrado",
      "en": "Filtering"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica estudia y controla el movimiento de cargas eléctricas mediante componentes y circuitos. Este módulo introduce los elementos que permiten limitar, almacenar, conducir, rectificar, filtrar y regular señales y energía.",
        "El tema «Filtrado» forma parte de electrónica básica. Reconoce la función, el símbolo, los parámetros y las limitaciones de los componentes electrónicos básicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Electronics studies and controls the movement of electric charge through components and circuits. This module introduces the elements used to limit, store, conduct, rectify, filter and regulate signals and power.",
        "The topic “Filtering” is part of basic electronics. Recognize the function, symbol, parameters and limitations of basic electronic components. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Filtrado",
        "meaning": "Filtering"
      },
      {
        "term": "Electrónica básica",
        "meaning": "Basic electronics"
      },
      {
        "term": "Componente",
        "meaning": "Component"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Filtrado», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Filtering”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la función del componente con sus parámetros y su comportamiento en el circuito."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Relate the component's function to its parameters and behavior in the circuit."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la función del componente con sus parámetros y su comportamiento en el circuito. En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación.",
        "en": "The correct answer is: Relate the component's function to its parameters and behavior in the circuit. When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation."
      }
    }
  },
  {
    "id": "electro-a-16",
    "title": {
      "es": "Regulación de tensión",
      "en": "Voltage regulation"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica estudia y controla el movimiento de cargas eléctricas mediante componentes y circuitos. Este módulo introduce los elementos que permiten limitar, almacenar, conducir, rectificar, filtrar y regular señales y energía.",
        "El tema «Regulación de tensión» forma parte de electrónica básica. Reconoce la función, el símbolo, los parámetros y las limitaciones de los componentes electrónicos básicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Electronics studies and controls the movement of electric charge through components and circuits. This module introduces the elements used to limit, store, conduct, rectify, filter and regulate signals and power.",
        "The topic “Voltage regulation” is part of basic electronics. Recognize the function, symbol, parameters and limitations of basic electronic components. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Regulación de tensión",
        "meaning": "Voltage regulation"
      },
      {
        "term": "Electrónica básica",
        "meaning": "Basic electronics"
      },
      {
        "term": "Componente",
        "meaning": "Component"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Regulación de tensión», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Voltage regulation”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la función del componente con sus parámetros y su comportamiento en el circuito.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Relate the component's function to its parameters and behavior in the circuit.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la función del componente con sus parámetros y su comportamiento en el circuito. En el análisis de un circuito básico, identifica el símbolo y la función de cada componente, consulta su hoja de datos, determina sus valores nominales y comprueba su comportamiento con mediciones o simulación.",
        "en": "The correct answer is: Relate the component's function to its parameters and behavior in the circuit. When analyzing a basic circuit, identify each component's symbol and function, consult its datasheet, determine its ratings and verify its behavior through measurements or simulation."
      }
    }
  },
  {
    "id": "electro-b-01",
    "title": {
      "es": "Introducción a los semiconductores",
      "en": "Introduction to semiconductors"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica analógica trabaja con señales continuas que pueden variar en amplitud y tiempo. Los semiconductores y los circuitos de amplificación permiten detectar, acondicionar, amplificar, comparar y generar señales.",
        "El tema «Introducción a los semiconductores» forma parte de electrónica analógica. Relaciona la estructura física del semiconductor con sus curvas, modelos y aplicaciones en circuitos analógicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Analog electronics works with continuous signals that can vary in amplitude and time. Semiconductors and amplification circuits make it possible to detect, condition, amplify, compare and generate signals.",
        "The topic “Introduction to semiconductors” is part of analog electronics. Relate semiconductor structure to device characteristics, models and applications in analog circuits. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Introducción a los semiconductores",
        "meaning": "Introduction to semiconductors"
      },
      {
        "term": "Electrónica analógica",
        "meaning": "Analog electronics"
      },
      {
        "term": "Semiconductor",
        "meaning": "Semiconductor"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Introducción a los semiconductores», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Introduction to semiconductors”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Relate the device structure and biasing to its characteristic curve and operating region.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento. Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones.",
        "en": "The correct answer is: Relate the device structure and biasing to its characteristic curve and operating region. Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations."
      }
    }
  },
  {
    "id": "electro-b-02",
    "title": {
      "es": "Materiales tipo P y tipo N",
      "en": "P-type and N-type materials"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica analógica trabaja con señales continuas que pueden variar en amplitud y tiempo. Los semiconductores y los circuitos de amplificación permiten detectar, acondicionar, amplificar, comparar y generar señales.",
        "El tema «Materiales tipo P y tipo N» forma parte de electrónica analógica. Relaciona la estructura física del semiconductor con sus curvas, modelos y aplicaciones en circuitos analógicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Analog electronics works with continuous signals that can vary in amplitude and time. Semiconductors and amplification circuits make it possible to detect, condition, amplify, compare and generate signals.",
        "The topic “P-type and N-type materials” is part of analog electronics. Relate semiconductor structure to device characteristics, models and applications in analog circuits. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Materiales tipo P y tipo N",
        "meaning": "P-type and N-type materials"
      },
      {
        "term": "Electrónica analógica",
        "meaning": "Analog electronics"
      },
      {
        "term": "Semiconductor",
        "meaning": "Semiconductor"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Materiales tipo P y tipo N», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “P-type and N-type materials”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Relate the device structure and biasing to its characteristic curve and operating region."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento. Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones.",
        "en": "The correct answer is: Relate the device structure and biasing to its characteristic curve and operating region. Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations."
      }
    }
  },
  {
    "id": "electro-b-03",
    "title": {
      "es": "Unión PN",
      "en": "PN junction"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica analógica trabaja con señales continuas que pueden variar en amplitud y tiempo. Los semiconductores y los circuitos de amplificación permiten detectar, acondicionar, amplificar, comparar y generar señales.",
        "El tema «Unión PN» forma parte de electrónica analógica. Relaciona la estructura física del semiconductor con sus curvas, modelos y aplicaciones en circuitos analógicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Analog electronics works with continuous signals that can vary in amplitude and time. Semiconductors and amplification circuits make it possible to detect, condition, amplify, compare and generate signals.",
        "The topic “PN junction” is part of analog electronics. Relate semiconductor structure to device characteristics, models and applications in analog circuits. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Unión PN",
        "meaning": "PN junction"
      },
      {
        "term": "Electrónica analógica",
        "meaning": "Analog electronics"
      },
      {
        "term": "Semiconductor",
        "meaning": "Semiconductor"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Unión PN», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “PN junction”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Relate the device structure and biasing to its characteristic curve and operating region.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento. Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones.",
        "en": "The correct answer is: Relate the device structure and biasing to its characteristic curve and operating region. Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations."
      }
    }
  },
  {
    "id": "electro-b-04",
    "title": {
      "es": "Diodos en polarización directa e inversa",
      "en": "Diodes under forward and reverse bias"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica analógica trabaja con señales continuas que pueden variar en amplitud y tiempo. Los semiconductores y los circuitos de amplificación permiten detectar, acondicionar, amplificar, comparar y generar señales.",
        "El tema «Diodos en polarización directa e inversa» forma parte de electrónica analógica. Relaciona la estructura física del semiconductor con sus curvas, modelos y aplicaciones en circuitos analógicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Analog electronics works with continuous signals that can vary in amplitude and time. Semiconductors and amplification circuits make it possible to detect, condition, amplify, compare and generate signals.",
        "The topic “Diodes under forward and reverse bias” is part of analog electronics. Relate semiconductor structure to device characteristics, models and applications in analog circuits. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Diodos en polarización directa e inversa",
        "meaning": "Diodes under forward and reverse bias"
      },
      {
        "term": "Electrónica analógica",
        "meaning": "Analog electronics"
      },
      {
        "term": "Semiconductor",
        "meaning": "Semiconductor"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Diodos en polarización directa e inversa», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Diodes under forward and reverse bias”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Relate the device structure and biasing to its characteristic curve and operating region.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento. Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones.",
        "en": "The correct answer is: Relate the device structure and biasing to its characteristic curve and operating region. Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations."
      }
    }
  },
  {
    "id": "electro-b-05",
    "title": {
      "es": "Transistores BJT",
      "en": "Bipolar junction transistors (BJTs)"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica analógica trabaja con señales continuas que pueden variar en amplitud y tiempo. Los semiconductores y los circuitos de amplificación permiten detectar, acondicionar, amplificar, comparar y generar señales.",
        "El tema «Transistores BJT» forma parte de electrónica analógica. Relaciona la estructura física del semiconductor con sus curvas, modelos y aplicaciones en circuitos analógicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Analog electronics works with continuous signals that can vary in amplitude and time. Semiconductors and amplification circuits make it possible to detect, condition, amplify, compare and generate signals.",
        "The topic “Bipolar junction transistors (BJTs)” is part of analog electronics. Relate semiconductor structure to device characteristics, models and applications in analog circuits. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Transistores BJT",
        "meaning": "Bipolar junction transistors (BJTs)"
      },
      {
        "term": "Electrónica analógica",
        "meaning": "Analog electronics"
      },
      {
        "term": "Semiconductor",
        "meaning": "Semiconductor"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Transistores BJT», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Bipolar junction transistors (BJTs)”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Relate the device structure and biasing to its characteristic curve and operating region."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento. Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones.",
        "en": "The correct answer is: Relate the device structure and biasing to its characteristic curve and operating region. Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations."
      }
    }
  },
  {
    "id": "electro-b-06",
    "title": {
      "es": "Transistores MOSFET",
      "en": "MOSFET transistors"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica analógica trabaja con señales continuas que pueden variar en amplitud y tiempo. Los semiconductores y los circuitos de amplificación permiten detectar, acondicionar, amplificar, comparar y generar señales.",
        "El tema «Transistores MOSFET» forma parte de electrónica analógica. Relaciona la estructura física del semiconductor con sus curvas, modelos y aplicaciones en circuitos analógicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Analog electronics works with continuous signals that can vary in amplitude and time. Semiconductors and amplification circuits make it possible to detect, condition, amplify, compare and generate signals.",
        "The topic “MOSFET transistors” is part of analog electronics. Relate semiconductor structure to device characteristics, models and applications in analog circuits. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Transistores MOSFET",
        "meaning": "MOSFET transistors"
      },
      {
        "term": "Electrónica analógica",
        "meaning": "Analog electronics"
      },
      {
        "term": "Semiconductor",
        "meaning": "Semiconductor"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Transistores MOSFET», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “MOSFET transistors”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Relate the device structure and biasing to its characteristic curve and operating region.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento. Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones.",
        "en": "The correct answer is: Relate the device structure and biasing to its characteristic curve and operating region. Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations."
      }
    }
  },
  {
    "id": "electro-b-07",
    "title": {
      "es": "Regiones de funcionamiento",
      "en": "Operating regions"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica analógica trabaja con señales continuas que pueden variar en amplitud y tiempo. Los semiconductores y los circuitos de amplificación permiten detectar, acondicionar, amplificar, comparar y generar señales.",
        "El tema «Regiones de funcionamiento» forma parte de electrónica analógica. Relaciona la estructura física del semiconductor con sus curvas, modelos y aplicaciones en circuitos analógicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Analog electronics works with continuous signals that can vary in amplitude and time. Semiconductors and amplification circuits make it possible to detect, condition, amplify, compare and generate signals.",
        "The topic “Operating regions” is part of analog electronics. Relate semiconductor structure to device characteristics, models and applications in analog circuits. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Regiones de funcionamiento",
        "meaning": "Operating regions"
      },
      {
        "term": "Electrónica analógica",
        "meaning": "Analog electronics"
      },
      {
        "term": "Semiconductor",
        "meaning": "Semiconductor"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Regiones de funcionamiento», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Operating regions”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Relate the device structure and biasing to its characteristic curve and operating region.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento. Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones.",
        "en": "The correct answer is: Relate the device structure and biasing to its characteristic curve and operating region. Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations."
      }
    }
  },
  {
    "id": "electro-b-08",
    "title": {
      "es": "Polarización de transistores",
      "en": "Transistor biasing"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica analógica trabaja con señales continuas que pueden variar en amplitud y tiempo. Los semiconductores y los circuitos de amplificación permiten detectar, acondicionar, amplificar, comparar y generar señales.",
        "El tema «Polarización de transistores» forma parte de electrónica analógica. Relaciona la estructura física del semiconductor con sus curvas, modelos y aplicaciones en circuitos analógicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Analog electronics works with continuous signals that can vary in amplitude and time. Semiconductors and amplification circuits make it possible to detect, condition, amplify, compare and generate signals.",
        "The topic “Transistor biasing” is part of analog electronics. Relate semiconductor structure to device characteristics, models and applications in analog circuits. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Polarización de transistores",
        "meaning": "Transistor biasing"
      },
      {
        "term": "Electrónica analógica",
        "meaning": "Analog electronics"
      },
      {
        "term": "Semiconductor",
        "meaning": "Semiconductor"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Polarización de transistores», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Transistor biasing”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Relate the device structure and biasing to its characteristic curve and operating region."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento. Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones.",
        "en": "The correct answer is: Relate the device structure and biasing to its characteristic curve and operating region. Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations."
      }
    }
  },
  {
    "id": "electro-b-09",
    "title": {
      "es": "Amplificadores",
      "en": "Amplifiers"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica analógica trabaja con señales continuas que pueden variar en amplitud y tiempo. Los semiconductores y los circuitos de amplificación permiten detectar, acondicionar, amplificar, comparar y generar señales.",
        "El tema «Amplificadores» forma parte de electrónica analógica. Relaciona la estructura física del semiconductor con sus curvas, modelos y aplicaciones en circuitos analógicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Analog electronics works with continuous signals that can vary in amplitude and time. Semiconductors and amplification circuits make it possible to detect, condition, amplify, compare and generate signals.",
        "The topic “Amplifiers” is part of analog electronics. Relate semiconductor structure to device characteristics, models and applications in analog circuits. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Amplificadores",
        "meaning": "Amplifiers"
      },
      {
        "term": "Electrónica analógica",
        "meaning": "Analog electronics"
      },
      {
        "term": "Semiconductor",
        "meaning": "Semiconductor"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Amplificadores», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Amplifiers”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Relate the device structure and biasing to its characteristic curve and operating region.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento. Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones.",
        "en": "The correct answer is: Relate the device structure and biasing to its characteristic curve and operating region. Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations."
      }
    }
  },
  {
    "id": "electro-b-10",
    "title": {
      "es": "Amplificadores operacionales",
      "en": "Operational amplifiers"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica analógica trabaja con señales continuas que pueden variar en amplitud y tiempo. Los semiconductores y los circuitos de amplificación permiten detectar, acondicionar, amplificar, comparar y generar señales.",
        "El tema «Amplificadores operacionales» forma parte de electrónica analógica. Relaciona la estructura física del semiconductor con sus curvas, modelos y aplicaciones en circuitos analógicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Analog electronics works with continuous signals that can vary in amplitude and time. Semiconductors and amplification circuits make it possible to detect, condition, amplify, compare and generate signals.",
        "The topic “Operational amplifiers” is part of analog electronics. Relate semiconductor structure to device characteristics, models and applications in analog circuits. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Amplificadores operacionales",
        "meaning": "Operational amplifiers"
      },
      {
        "term": "Electrónica analógica",
        "meaning": "Analog electronics"
      },
      {
        "term": "Semiconductor",
        "meaning": "Semiconductor"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Amplificadores operacionales», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Operational amplifiers”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Relate the device structure and biasing to its characteristic curve and operating region.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento. Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones.",
        "en": "The correct answer is: Relate the device structure and biasing to its characteristic curve and operating region. Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations."
      }
    }
  },
  {
    "id": "electro-b-11",
    "title": {
      "es": "Configuración inversora",
      "en": "Inverting configuration"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica analógica trabaja con señales continuas que pueden variar en amplitud y tiempo. Los semiconductores y los circuitos de amplificación permiten detectar, acondicionar, amplificar, comparar y generar señales.",
        "El tema «Configuración inversora» forma parte de electrónica analógica. Relaciona la estructura física del semiconductor con sus curvas, modelos y aplicaciones en circuitos analógicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Analog electronics works with continuous signals that can vary in amplitude and time. Semiconductors and amplification circuits make it possible to detect, condition, amplify, compare and generate signals.",
        "The topic “Inverting configuration” is part of analog electronics. Relate semiconductor structure to device characteristics, models and applications in analog circuits. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Configuración inversora",
        "meaning": "Inverting configuration"
      },
      {
        "term": "Electrónica analógica",
        "meaning": "Analog electronics"
      },
      {
        "term": "Semiconductor",
        "meaning": "Semiconductor"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Configuración inversora», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Inverting configuration”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Relate the device structure and biasing to its characteristic curve and operating region."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento. Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones.",
        "en": "The correct answer is: Relate the device structure and biasing to its characteristic curve and operating region. Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations."
      }
    }
  },
  {
    "id": "electro-b-12",
    "title": {
      "es": "Configuración no inversora",
      "en": "Non-inverting configuration"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica analógica trabaja con señales continuas que pueden variar en amplitud y tiempo. Los semiconductores y los circuitos de amplificación permiten detectar, acondicionar, amplificar, comparar y generar señales.",
        "El tema «Configuración no inversora» forma parte de electrónica analógica. Relaciona la estructura física del semiconductor con sus curvas, modelos y aplicaciones en circuitos analógicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Analog electronics works with continuous signals that can vary in amplitude and time. Semiconductors and amplification circuits make it possible to detect, condition, amplify, compare and generate signals.",
        "The topic “Non-inverting configuration” is part of analog electronics. Relate semiconductor structure to device characteristics, models and applications in analog circuits. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Configuración no inversora",
        "meaning": "Non-inverting configuration"
      },
      {
        "term": "Electrónica analógica",
        "meaning": "Analog electronics"
      },
      {
        "term": "Semiconductor",
        "meaning": "Semiconductor"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Configuración no inversora», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Non-inverting configuration”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Relate the device structure and biasing to its characteristic curve and operating region.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento. Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones.",
        "en": "The correct answer is: Relate the device structure and biasing to its characteristic curve and operating region. Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations."
      }
    }
  },
  {
    "id": "electro-b-13",
    "title": {
      "es": "Seguidor de tensión",
      "en": "Voltage follower"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica analógica trabaja con señales continuas que pueden variar en amplitud y tiempo. Los semiconductores y los circuitos de amplificación permiten detectar, acondicionar, amplificar, comparar y generar señales.",
        "El tema «Seguidor de tensión» forma parte de electrónica analógica. Relaciona la estructura física del semiconductor con sus curvas, modelos y aplicaciones en circuitos analógicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Analog electronics works with continuous signals that can vary in amplitude and time. Semiconductors and amplification circuits make it possible to detect, condition, amplify, compare and generate signals.",
        "The topic “Voltage follower” is part of analog electronics. Relate semiconductor structure to device characteristics, models and applications in analog circuits. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Seguidor de tensión",
        "meaning": "Voltage follower"
      },
      {
        "term": "Electrónica analógica",
        "meaning": "Analog electronics"
      },
      {
        "term": "Semiconductor",
        "meaning": "Semiconductor"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Seguidor de tensión», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Voltage follower”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Relate the device structure and biasing to its characteristic curve and operating region.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento. Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones.",
        "en": "The correct answer is: Relate the device structure and biasing to its characteristic curve and operating region. Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations."
      }
    }
  },
  {
    "id": "electro-b-14",
    "title": {
      "es": "Comparadores",
      "en": "Comparators"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica analógica trabaja con señales continuas que pueden variar en amplitud y tiempo. Los semiconductores y los circuitos de amplificación permiten detectar, acondicionar, amplificar, comparar y generar señales.",
        "El tema «Comparadores» forma parte de electrónica analógica. Relaciona la estructura física del semiconductor con sus curvas, modelos y aplicaciones en circuitos analógicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Analog electronics works with continuous signals that can vary in amplitude and time. Semiconductors and amplification circuits make it possible to detect, condition, amplify, compare and generate signals.",
        "The topic “Comparators” is part of analog electronics. Relate semiconductor structure to device characteristics, models and applications in analog circuits. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Comparadores",
        "meaning": "Comparators"
      },
      {
        "term": "Electrónica analógica",
        "meaning": "Analog electronics"
      },
      {
        "term": "Semiconductor",
        "meaning": "Semiconductor"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Comparadores», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Comparators”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Relate the device structure and biasing to its characteristic curve and operating region."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento. Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones.",
        "en": "The correct answer is: Relate the device structure and biasing to its characteristic curve and operating region. Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations."
      }
    }
  },
  {
    "id": "electro-b-15",
    "title": {
      "es": "Osciladores",
      "en": "Oscillators"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica analógica trabaja con señales continuas que pueden variar en amplitud y tiempo. Los semiconductores y los circuitos de amplificación permiten detectar, acondicionar, amplificar, comparar y generar señales.",
        "El tema «Osciladores» forma parte de electrónica analógica. Relaciona la estructura física del semiconductor con sus curvas, modelos y aplicaciones en circuitos analógicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Analog electronics works with continuous signals that can vary in amplitude and time. Semiconductors and amplification circuits make it possible to detect, condition, amplify, compare and generate signals.",
        "The topic “Oscillators” is part of analog electronics. Relate semiconductor structure to device characteristics, models and applications in analog circuits. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Osciladores",
        "meaning": "Oscillators"
      },
      {
        "term": "Electrónica analógica",
        "meaning": "Analog electronics"
      },
      {
        "term": "Semiconductor",
        "meaning": "Semiconductor"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Osciladores», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Oscillators”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Relate the device structure and biasing to its characteristic curve and operating region.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento. Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones.",
        "en": "The correct answer is: Relate the device structure and biasing to its characteristic curve and operating region. Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations."
      }
    }
  },
  {
    "id": "electro-b-16",
    "title": {
      "es": "Filtros activos y pasivos",
      "en": "Active and passive filters"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica analógica trabaja con señales continuas que pueden variar en amplitud y tiempo. Los semiconductores y los circuitos de amplificación permiten detectar, acondicionar, amplificar, comparar y generar señales.",
        "El tema «Filtros activos y pasivos» forma parte de electrónica analógica. Relaciona la estructura física del semiconductor con sus curvas, modelos y aplicaciones en circuitos analógicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Analog electronics works with continuous signals that can vary in amplitude and time. Semiconductors and amplification circuits make it possible to detect, condition, amplify, compare and generate signals.",
        "The topic “Active and passive filters” is part of analog electronics. Relate semiconductor structure to device characteristics, models and applications in analog circuits. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Filtros activos y pasivos",
        "meaning": "Active and passive filters"
      },
      {
        "term": "Electrónica analógica",
        "meaning": "Analog electronics"
      },
      {
        "term": "Semiconductor",
        "meaning": "Semiconductor"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Filtros activos y pasivos», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Active and passive filters”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Relate the device structure and biasing to its characteristic curve and operating region.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento. Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones.",
        "en": "The correct answer is: Relate the device structure and biasing to its characteristic curve and operating region. Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations."
      }
    }
  },
  {
    "id": "electro-b-17",
    "title": {
      "es": "Fuentes de alimentación",
      "en": "Power supplies"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica analógica trabaja con señales continuas que pueden variar en amplitud y tiempo. Los semiconductores y los circuitos de amplificación permiten detectar, acondicionar, amplificar, comparar y generar señales.",
        "El tema «Fuentes de alimentación» forma parte de electrónica analógica. Relaciona la estructura física del semiconductor con sus curvas, modelos y aplicaciones en circuitos analógicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Analog electronics works with continuous signals that can vary in amplitude and time. Semiconductors and amplification circuits make it possible to detect, condition, amplify, compare and generate signals.",
        "The topic “Power supplies” is part of analog electronics. Relate semiconductor structure to device characteristics, models and applications in analog circuits. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Fuentes de alimentación",
        "meaning": "Power supplies"
      },
      {
        "term": "Electrónica analógica",
        "meaning": "Analog electronics"
      },
      {
        "term": "Semiconductor",
        "meaning": "Semiconductor"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Fuentes de alimentación», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Power supplies”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Relate the device structure and biasing to its characteristic curve and operating region."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento. Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones.",
        "en": "The correct answer is: Relate the device structure and biasing to its characteristic curve and operating region. Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations."
      }
    }
  },
  {
    "id": "electro-b-18",
    "title": {
      "es": "Reguladores de tensión",
      "en": "Voltage regulators"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica analógica trabaja con señales continuas que pueden variar en amplitud y tiempo. Los semiconductores y los circuitos de amplificación permiten detectar, acondicionar, amplificar, comparar y generar señales.",
        "El tema «Reguladores de tensión» forma parte de electrónica analógica. Relaciona la estructura física del semiconductor con sus curvas, modelos y aplicaciones en circuitos analógicos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Analog electronics works with continuous signals that can vary in amplitude and time. Semiconductors and amplification circuits make it possible to detect, condition, amplify, compare and generate signals.",
        "The topic “Voltage regulators” is part of analog electronics. Relate semiconductor structure to device characteristics, models and applications in analog circuits. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Reguladores de tensión",
        "meaning": "Voltage regulators"
      },
      {
        "term": "Electrónica analógica",
        "meaning": "Analog electronics"
      },
      {
        "term": "Semiconductor",
        "meaning": "Semiconductor"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Reguladores de tensión», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Voltage regulators”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Relate the device structure and biasing to its characteristic curve and operating region.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Relacionar la estructura y polarización del dispositivo con su curva y región de funcionamiento. Analiza las curvas características y las condiciones de operación de cada dispositivo. Calcula puntos de polarización, identifica límites de tensión y corriente y contrasta los resultados con hojas de datos y simulaciones.",
        "en": "The correct answer is: Relate the device structure and biasing to its characteristic curve and operating region. Analyze device characteristic curves and operating conditions. Calculate bias points, identify voltage and current limits, and compare results with datasheets and simulations."
      }
    }
  },
  {
    "id": "electro-c-01",
    "title": {
      "es": "Sistemas numéricos",
      "en": "Number systems"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Sistemas numéricos» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “Number systems” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Sistemas numéricos",
        "meaning": "Number systems"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Sistemas numéricos», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Number systems”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-02",
    "title": {
      "es": "Sistema binario",
      "en": "Binary system"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Sistema binario» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “Binary system” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Sistema binario",
        "meaning": "Binary system"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Sistema binario», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Binary system”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-03",
    "title": {
      "es": "Sistema decimal",
      "en": "Decimal system"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Sistema decimal» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “Decimal system” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Sistema decimal",
        "meaning": "Decimal system"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Sistema decimal», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Decimal system”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-04",
    "title": {
      "es": "Sistema hexadecimal",
      "en": "Hexadecimal system"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Sistema hexadecimal» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “Hexadecimal system” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Sistema hexadecimal",
        "meaning": "Hexadecimal system"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Sistema hexadecimal», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Hexadecimal system”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-05",
    "title": {
      "es": "Conversiones numéricas",
      "en": "Number-system conversions"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Conversiones numéricas» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “Number-system conversions” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Conversiones numéricas",
        "meaning": "Number-system conversions"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Conversiones numéricas», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Number-system conversions”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-06",
    "title": {
      "es": "Álgebra de Boole",
      "en": "Boolean algebra"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Álgebra de Boole» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “Boolean algebra” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Álgebra de Boole",
        "meaning": "Boolean algebra"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Álgebra de Boole», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Boolean algebra”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-07",
    "title": {
      "es": "Compuertas AND",
      "en": "AND gates"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Compuertas AND» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “AND gates” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Compuertas AND",
        "meaning": "AND gates"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Compuertas AND», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “AND gates”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-08",
    "title": {
      "es": "Compuertas OR",
      "en": "OR gates"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Compuertas OR» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “OR gates” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Compuertas OR",
        "meaning": "OR gates"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Compuertas OR», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “OR gates”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-09",
    "title": {
      "es": "Compuertas NOT",
      "en": "NOT gates"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Compuertas NOT» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “NOT gates” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Compuertas NOT",
        "meaning": "NOT gates"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Compuertas NOT», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “NOT gates”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-10",
    "title": {
      "es": "Compuertas NAND",
      "en": "NAND gates"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Compuertas NAND» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “NAND gates” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Compuertas NAND",
        "meaning": "NAND gates"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Compuertas NAND», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “NAND gates”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-11",
    "title": {
      "es": "Compuertas NOR",
      "en": "NOR gates"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Compuertas NOR» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “NOR gates” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Compuertas NOR",
        "meaning": "NOR gates"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Compuertas NOR», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “NOR gates”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-12",
    "title": {
      "es": "Compuertas XOR",
      "en": "XOR gates"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Compuertas XOR» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “XOR gates” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Compuertas XOR",
        "meaning": "XOR gates"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Compuertas XOR», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “XOR gates”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-13",
    "title": {
      "es": "Compuertas XNOR",
      "en": "XNOR gates"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Compuertas XNOR» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “XNOR gates” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Compuertas XNOR",
        "meaning": "XNOR gates"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Compuertas XNOR», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “XNOR gates”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-14",
    "title": {
      "es": "Tablas de verdad",
      "en": "Truth tables"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Tablas de verdad» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “Truth tables” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Tablas de verdad",
        "meaning": "Truth tables"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Tablas de verdad», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Truth tables”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-15",
    "title": {
      "es": "Mapas de Karnaugh",
      "en": "Karnaugh maps"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Mapas de Karnaugh» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “Karnaugh maps” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Mapas de Karnaugh",
        "meaning": "Karnaugh maps"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Mapas de Karnaugh», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Karnaugh maps”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-16",
    "title": {
      "es": "Simplificación lógica",
      "en": "Logic simplification"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Simplificación lógica» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “Logic simplification” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Simplificación lógica",
        "meaning": "Logic simplification"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Simplificación lógica», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Logic simplification”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-17",
    "title": {
      "es": "Circuitos combinacionales",
      "en": "Combinational circuits"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Circuitos combinacionales» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “Combinational circuits” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Circuitos combinacionales",
        "meaning": "Combinational circuits"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Circuitos combinacionales», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Combinational circuits”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-18",
    "title": {
      "es": "Sumadores",
      "en": "Adders"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Sumadores» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “Adders” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Sumadores",
        "meaning": "Adders"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Sumadores», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Adders”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-19",
    "title": {
      "es": "Restadores",
      "en": "Subtractors"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Restadores» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “Subtractors” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Restadores",
        "meaning": "Subtractors"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Restadores», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Subtractors”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-20",
    "title": {
      "es": "Multiplexores",
      "en": "Multiplexers"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Multiplexores» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “Multiplexers” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Multiplexores",
        "meaning": "Multiplexers"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Multiplexores», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Multiplexers”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-21",
    "title": {
      "es": "Demultiplexores",
      "en": "Demultiplexers"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Demultiplexores» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “Demultiplexers” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Demultiplexores",
        "meaning": "Demultiplexers"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Demultiplexores», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Demultiplexers”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-22",
    "title": {
      "es": "Codificadores",
      "en": "Encoders"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Codificadores» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “Encoders” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Codificadores",
        "meaning": "Encoders"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Codificadores», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Encoders”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-23",
    "title": {
      "es": "Decodificadores",
      "en": "Decoders"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Decodificadores» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “Decoders” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Decodificadores",
        "meaning": "Decoders"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Decodificadores», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Decoders”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-24",
    "title": {
      "es": "Biestables",
      "en": "Bistable circuits (latches)"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Biestables» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “Bistable circuits (latches)” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Biestables",
        "meaning": "Bistable circuits (latches)"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Biestables», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Bistable circuits (latches)”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-25",
    "title": {
      "es": "Flip-flops",
      "en": "Flip-flops"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Flip-flops» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “Flip-flops” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Flip-flops",
        "meaning": "Flip-flops"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Flip-flops», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Flip-flops”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-26",
    "title": {
      "es": "Contadores",
      "en": "Counters"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Contadores» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “Counters” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Contadores",
        "meaning": "Counters"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Contadores», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Counters”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-27",
    "title": {
      "es": "Registros",
      "en": "Registers"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Registros» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “Registers” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Registros",
        "meaning": "Registers"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Registros», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Registers”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-c-28",
    "title": {
      "es": "Memorias digitales",
      "en": "Digital memories"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "La electrónica digital representa y procesa información mediante estados discretos, normalmente niveles lógicos 0 y 1. Se apoya en sistemas numéricos, álgebra de Boole y circuitos combinacionales y secuenciales.",
        "El tema «Memorias digitales» forma parte de electrónica digital. Representa funciones lógicas, construye tablas de verdad y analiza la estructura y temporización de sistemas digitales. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "Digital electronics represents and processes information using discrete states, usually logic levels 0 and 1. It relies on number systems, Boolean algebra, and combinational and sequential circuits.",
        "The topic “Digital memories” is part of digital electronics. Represent logic functions, build truth tables, and analyze the structure and timing of digital systems. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Memorias digitales",
        "meaning": "Digital memories"
      },
      {
        "term": "Electrónica digital",
        "meaning": "Digital electronics"
      },
      {
        "term": "Lógica digital",
        "meaning": "Digital logic"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Memorias digitales», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Digital memories”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Define inputs and outputs, express the logic, and verify it with truth tables or timing."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas y salidas, expresar la lógica y verificarla mediante tablas de verdad o temporización. Resuelve primero el problema mediante expresiones booleanas y tablas de verdad. Después simplifica la lógica, selecciona los bloques adecuados y verifica las entradas, salidas y temporización del circuito.",
        "en": "The correct answer is: Define inputs and outputs, express the logic, and verify it with truth tables or timing. First solve the problem using Boolean expressions and truth tables. Then simplify the logic, select suitable building blocks, and verify the circuit's inputs, outputs and timing."
      }
    }
  },
  {
    "id": "electro-d-01",
    "title": {
      "es": "Introducción a los microcontroladores",
      "en": "Introduction to microcontrollers"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "Un microcontrolador integra procesador, memoria y periféricos para ejecutar tareas de control. Los sistemas embebidos conectan entradas, sensores, actuadores y comunicaciones para responder a condiciones del entorno.",
        "El tema «Introducción a los microcontroladores» forma parte de microcontroladores y sistemas embebidos. Integra hardware y software para adquirir señales, procesar información y controlar dispositivos externos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "A microcontroller integrates a processor, memory and peripherals to perform control tasks. Embedded systems connect inputs, sensors, actuators and communication interfaces to respond to environmental conditions.",
        "The topic “Introduction to microcontrollers” is part of microcontrollers and embedded systems. Integrate hardware and software to acquire signals, process information and control external devices. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Introducción a los microcontroladores",
        "meaning": "Introduction to microcontrollers"
      },
      {
        "term": "Microcontroladores y sistemas embebidos",
        "meaning": "Microcontrollers and embedded systems"
      },
      {
        "term": "Sistema embebido",
        "meaning": "Embedded system"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Introducción a los microcontroladores», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Introduction to microcontrollers”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Define inputs, outputs, logic, power and communications before integrating the system.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema. Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales.",
        "en": "The correct answer is: Define inputs, outputs, logic, power and communications before integrating the system. Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads."
      }
    }
  },
  {
    "id": "electro-d-02",
    "title": {
      "es": "Arquitectura básica",
      "en": "Basic architecture"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "Un microcontrolador integra procesador, memoria y periféricos para ejecutar tareas de control. Los sistemas embebidos conectan entradas, sensores, actuadores y comunicaciones para responder a condiciones del entorno.",
        "El tema «Arquitectura básica» forma parte de microcontroladores y sistemas embebidos. Integra hardware y software para adquirir señales, procesar información y controlar dispositivos externos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "A microcontroller integrates a processor, memory and peripherals to perform control tasks. Embedded systems connect inputs, sensors, actuators and communication interfaces to respond to environmental conditions.",
        "The topic “Basic architecture” is part of microcontrollers and embedded systems. Integrate hardware and software to acquire signals, process information and control external devices. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Arquitectura básica",
        "meaning": "Basic architecture"
      },
      {
        "term": "Microcontroladores y sistemas embebidos",
        "meaning": "Microcontrollers and embedded systems"
      },
      {
        "term": "Sistema embebido",
        "meaning": "Embedded system"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Arquitectura básica», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Basic architecture”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Define inputs, outputs, logic, power and communications before integrating the system.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema. Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales.",
        "en": "The correct answer is: Define inputs, outputs, logic, power and communications before integrating the system. Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads."
      }
    }
  },
  {
    "id": "electro-d-03",
    "title": {
      "es": "Entradas y salidas digitales",
      "en": "Digital inputs and outputs"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "Un microcontrolador integra procesador, memoria y periféricos para ejecutar tareas de control. Los sistemas embebidos conectan entradas, sensores, actuadores y comunicaciones para responder a condiciones del entorno.",
        "El tema «Entradas y salidas digitales» forma parte de microcontroladores y sistemas embebidos. Integra hardware y software para adquirir señales, procesar información y controlar dispositivos externos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "A microcontroller integrates a processor, memory and peripherals to perform control tasks. Embedded systems connect inputs, sensors, actuators and communication interfaces to respond to environmental conditions.",
        "The topic “Digital inputs and outputs” is part of microcontrollers and embedded systems. Integrate hardware and software to acquire signals, process information and control external devices. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Entradas y salidas digitales",
        "meaning": "Digital inputs and outputs"
      },
      {
        "term": "Microcontroladores y sistemas embebidos",
        "meaning": "Microcontrollers and embedded systems"
      },
      {
        "term": "Sistema embebido",
        "meaning": "Embedded system"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Entradas y salidas digitales», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Digital inputs and outputs”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Define inputs, outputs, logic, power and communications before integrating the system."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema. Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales.",
        "en": "The correct answer is: Define inputs, outputs, logic, power and communications before integrating the system. Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads."
      }
    }
  },
  {
    "id": "electro-d-04",
    "title": {
      "es": "Señales analógicas",
      "en": "Analog signals"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "Un microcontrolador integra procesador, memoria y periféricos para ejecutar tareas de control. Los sistemas embebidos conectan entradas, sensores, actuadores y comunicaciones para responder a condiciones del entorno.",
        "El tema «Señales analógicas» forma parte de microcontroladores y sistemas embebidos. Integra hardware y software para adquirir señales, procesar información y controlar dispositivos externos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "A microcontroller integrates a processor, memory and peripherals to perform control tasks. Embedded systems connect inputs, sensors, actuators and communication interfaces to respond to environmental conditions.",
        "The topic “Analog signals” is part of microcontrollers and embedded systems. Integrate hardware and software to acquire signals, process information and control external devices. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Señales analógicas",
        "meaning": "Analog signals"
      },
      {
        "term": "Microcontroladores y sistemas embebidos",
        "meaning": "Microcontrollers and embedded systems"
      },
      {
        "term": "Sistema embebido",
        "meaning": "Embedded system"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Señales analógicas», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Analog signals”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Define inputs, outputs, logic, power and communications before integrating the system.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema. Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales.",
        "en": "The correct answer is: Define inputs, outputs, logic, power and communications before integrating the system. Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads."
      }
    }
  },
  {
    "id": "electro-d-05",
    "title": {
      "es": "Conversión ADC",
      "en": "Analog-to-digital conversion (ADC)"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "Un microcontrolador integra procesador, memoria y periféricos para ejecutar tareas de control. Los sistemas embebidos conectan entradas, sensores, actuadores y comunicaciones para responder a condiciones del entorno.",
        "El tema «Conversión ADC» forma parte de microcontroladores y sistemas embebidos. Integra hardware y software para adquirir señales, procesar información y controlar dispositivos externos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "A microcontroller integrates a processor, memory and peripherals to perform control tasks. Embedded systems connect inputs, sensors, actuators and communication interfaces to respond to environmental conditions.",
        "The topic “Analog-to-digital conversion (ADC)” is part of microcontrollers and embedded systems. Integrate hardware and software to acquire signals, process information and control external devices. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Conversión ADC",
        "meaning": "Analog-to-digital conversion (ADC)"
      },
      {
        "term": "Microcontroladores y sistemas embebidos",
        "meaning": "Microcontrollers and embedded systems"
      },
      {
        "term": "Sistema embebido",
        "meaning": "Embedded system"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Conversión ADC», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Analog-to-digital conversion (ADC)”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Define inputs, outputs, logic, power and communications before integrating the system.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema. Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales.",
        "en": "The correct answer is: Define inputs, outputs, logic, power and communications before integrating the system. Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads."
      }
    }
  },
  {
    "id": "electro-d-06",
    "title": {
      "es": "Modulación PWM",
      "en": "Pulse-width modulation (PWM)"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "Un microcontrolador integra procesador, memoria y periféricos para ejecutar tareas de control. Los sistemas embebidos conectan entradas, sensores, actuadores y comunicaciones para responder a condiciones del entorno.",
        "El tema «Modulación PWM» forma parte de microcontroladores y sistemas embebidos. Integra hardware y software para adquirir señales, procesar información y controlar dispositivos externos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "A microcontroller integrates a processor, memory and peripherals to perform control tasks. Embedded systems connect inputs, sensors, actuators and communication interfaces to respond to environmental conditions.",
        "The topic “Pulse-width modulation (PWM)” is part of microcontrollers and embedded systems. Integrate hardware and software to acquire signals, process information and control external devices. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Modulación PWM",
        "meaning": "Pulse-width modulation (PWM)"
      },
      {
        "term": "Microcontroladores y sistemas embebidos",
        "meaning": "Microcontrollers and embedded systems"
      },
      {
        "term": "Sistema embebido",
        "meaning": "Embedded system"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Modulación PWM», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Pulse-width modulation (PWM)”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Define inputs, outputs, logic, power and communications before integrating the system."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema. Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales.",
        "en": "The correct answer is: Define inputs, outputs, logic, power and communications before integrating the system. Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads."
      }
    }
  },
  {
    "id": "electro-d-07",
    "title": {
      "es": "Sensores",
      "en": "Sensors"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "Un microcontrolador integra procesador, memoria y periféricos para ejecutar tareas de control. Los sistemas embebidos conectan entradas, sensores, actuadores y comunicaciones para responder a condiciones del entorno.",
        "El tema «Sensores» forma parte de microcontroladores y sistemas embebidos. Integra hardware y software para adquirir señales, procesar información y controlar dispositivos externos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "A microcontroller integrates a processor, memory and peripherals to perform control tasks. Embedded systems connect inputs, sensors, actuators and communication interfaces to respond to environmental conditions.",
        "The topic “Sensors” is part of microcontrollers and embedded systems. Integrate hardware and software to acquire signals, process information and control external devices. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Sensores",
        "meaning": "Sensors"
      },
      {
        "term": "Microcontroladores y sistemas embebidos",
        "meaning": "Microcontrollers and embedded systems"
      },
      {
        "term": "Sistema embebido",
        "meaning": "Embedded system"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Sensores», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Sensors”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Define inputs, outputs, logic, power and communications before integrating the system.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema. Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales.",
        "en": "The correct answer is: Define inputs, outputs, logic, power and communications before integrating the system. Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads."
      }
    }
  },
  {
    "id": "electro-d-08",
    "title": {
      "es": "Actuadores",
      "en": "Actuators"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "Un microcontrolador integra procesador, memoria y periféricos para ejecutar tareas de control. Los sistemas embebidos conectan entradas, sensores, actuadores y comunicaciones para responder a condiciones del entorno.",
        "El tema «Actuadores» forma parte de microcontroladores y sistemas embebidos. Integra hardware y software para adquirir señales, procesar información y controlar dispositivos externos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "A microcontroller integrates a processor, memory and peripherals to perform control tasks. Embedded systems connect inputs, sensors, actuators and communication interfaces to respond to environmental conditions.",
        "The topic “Actuators” is part of microcontrollers and embedded systems. Integrate hardware and software to acquire signals, process information and control external devices. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Actuadores",
        "meaning": "Actuators"
      },
      {
        "term": "Microcontroladores y sistemas embebidos",
        "meaning": "Microcontrollers and embedded systems"
      },
      {
        "term": "Sistema embebido",
        "meaning": "Embedded system"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Actuadores», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Actuators”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Define inputs, outputs, logic, power and communications before integrating the system.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema. Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales.",
        "en": "The correct answer is: Define inputs, outputs, logic, power and communications before integrating the system. Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads."
      }
    }
  },
  {
    "id": "electro-d-09",
    "title": {
      "es": "Introducción a las placas de desarrollo de uso común",
      "en": "Introduction to common development boards"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "Un microcontrolador integra procesador, memoria y periféricos para ejecutar tareas de control. Los sistemas embebidos conectan entradas, sensores, actuadores y comunicaciones para responder a condiciones del entorno.",
        "El tema «Introducción a las placas de desarrollo de uso común» forma parte de microcontroladores y sistemas embebidos. Integra hardware y software para adquirir señales, procesar información y controlar dispositivos externos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "A microcontroller integrates a processor, memory and peripherals to perform control tasks. Embedded systems connect inputs, sensors, actuators and communication interfaces to respond to environmental conditions.",
        "The topic “Introduction to common development boards” is part of microcontrollers and embedded systems. Integrate hardware and software to acquire signals, process information and control external devices. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Introducción a las placas de desarrollo de uso común",
        "meaning": "Introduction to common development boards"
      },
      {
        "term": "Microcontroladores y sistemas embebidos",
        "meaning": "Microcontrollers and embedded systems"
      },
      {
        "term": "Sistema embebido",
        "meaning": "Embedded system"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Introducción a las placas de desarrollo de uso común», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Introduction to common development boards”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Define inputs, outputs, logic, power and communications before integrating the system."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema. Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales.",
        "en": "The correct answer is: Define inputs, outputs, logic, power and communications before integrating the system. Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads."
      }
    }
  },
  {
    "id": "electro-d-10",
    "title": {
      "es": "Programación básica",
      "en": "Basic programming"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "Un microcontrolador integra procesador, memoria y periféricos para ejecutar tareas de control. Los sistemas embebidos conectan entradas, sensores, actuadores y comunicaciones para responder a condiciones del entorno.",
        "El tema «Programación básica» forma parte de microcontroladores y sistemas embebidos. Integra hardware y software para adquirir señales, procesar información y controlar dispositivos externos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "A microcontroller integrates a processor, memory and peripherals to perform control tasks. Embedded systems connect inputs, sensors, actuators and communication interfaces to respond to environmental conditions.",
        "The topic “Basic programming” is part of microcontrollers and embedded systems. Integrate hardware and software to acquire signals, process information and control external devices. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Programación básica",
        "meaning": "Basic programming"
      },
      {
        "term": "Microcontroladores y sistemas embebidos",
        "meaning": "Microcontrollers and embedded systems"
      },
      {
        "term": "Sistema embebido",
        "meaning": "Embedded system"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Programación básica», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Basic programming”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Define inputs, outputs, logic, power and communications before integrating the system.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema. Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales.",
        "en": "The correct answer is: Define inputs, outputs, logic, power and communications before integrating the system. Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads."
      }
    }
  },
  {
    "id": "electro-d-11",
    "title": {
      "es": "Condicionales",
      "en": "Conditional statements"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "Un microcontrolador integra procesador, memoria y periféricos para ejecutar tareas de control. Los sistemas embebidos conectan entradas, sensores, actuadores y comunicaciones para responder a condiciones del entorno.",
        "El tema «Condicionales» forma parte de microcontroladores y sistemas embebidos. Integra hardware y software para adquirir señales, procesar información y controlar dispositivos externos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "A microcontroller integrates a processor, memory and peripherals to perform control tasks. Embedded systems connect inputs, sensors, actuators and communication interfaces to respond to environmental conditions.",
        "The topic “Conditional statements” is part of microcontrollers and embedded systems. Integrate hardware and software to acquire signals, process information and control external devices. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Condicionales",
        "meaning": "Conditional statements"
      },
      {
        "term": "Microcontroladores y sistemas embebidos",
        "meaning": "Microcontrollers and embedded systems"
      },
      {
        "term": "Sistema embebido",
        "meaning": "Embedded system"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Condicionales», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Conditional statements”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Define inputs, outputs, logic, power and communications before integrating the system.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema. Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales.",
        "en": "The correct answer is: Define inputs, outputs, logic, power and communications before integrating the system. Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads."
      }
    }
  },
  {
    "id": "electro-d-12",
    "title": {
      "es": "Bucles",
      "en": "Loops"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "Un microcontrolador integra procesador, memoria y periféricos para ejecutar tareas de control. Los sistemas embebidos conectan entradas, sensores, actuadores y comunicaciones para responder a condiciones del entorno.",
        "El tema «Bucles» forma parte de microcontroladores y sistemas embebidos. Integra hardware y software para adquirir señales, procesar información y controlar dispositivos externos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "A microcontroller integrates a processor, memory and peripherals to perform control tasks. Embedded systems connect inputs, sensors, actuators and communication interfaces to respond to environmental conditions.",
        "The topic “Loops” is part of microcontrollers and embedded systems. Integrate hardware and software to acquire signals, process information and control external devices. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Bucles",
        "meaning": "Loops"
      },
      {
        "term": "Microcontroladores y sistemas embebidos",
        "meaning": "Microcontrollers and embedded systems"
      },
      {
        "term": "Sistema embebido",
        "meaning": "Embedded system"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Bucles», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Loops”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Define inputs, outputs, logic, power and communications before integrating the system."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema. Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales.",
        "en": "The correct answer is: Define inputs, outputs, logic, power and communications before integrating the system. Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads."
      }
    }
  },
  {
    "id": "electro-d-13",
    "title": {
      "es": "Funciones",
      "en": "Functions"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "Un microcontrolador integra procesador, memoria y periféricos para ejecutar tareas de control. Los sistemas embebidos conectan entradas, sensores, actuadores y comunicaciones para responder a condiciones del entorno.",
        "El tema «Funciones» forma parte de microcontroladores y sistemas embebidos. Integra hardware y software para adquirir señales, procesar información y controlar dispositivos externos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "A microcontroller integrates a processor, memory and peripherals to perform control tasks. Embedded systems connect inputs, sensors, actuators and communication interfaces to respond to environmental conditions.",
        "The topic “Functions” is part of microcontrollers and embedded systems. Integrate hardware and software to acquire signals, process information and control external devices. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Funciones",
        "meaning": "Functions"
      },
      {
        "term": "Microcontroladores y sistemas embebidos",
        "meaning": "Microcontrollers and embedded systems"
      },
      {
        "term": "Sistema embebido",
        "meaning": "Embedded system"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Funciones», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Functions”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Define inputs, outputs, logic, power and communications before integrating the system.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema. Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales.",
        "en": "The correct answer is: Define inputs, outputs, logic, power and communications before integrating the system. Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads."
      }
    }
  },
  {
    "id": "electro-d-14",
    "title": {
      "es": "Control de motores",
      "en": "Motor control"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "Un microcontrolador integra procesador, memoria y periféricos para ejecutar tareas de control. Los sistemas embebidos conectan entradas, sensores, actuadores y comunicaciones para responder a condiciones del entorno.",
        "El tema «Control de motores» forma parte de microcontroladores y sistemas embebidos. Integra hardware y software para adquirir señales, procesar información y controlar dispositivos externos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "A microcontroller integrates a processor, memory and peripherals to perform control tasks. Embedded systems connect inputs, sensors, actuators and communication interfaces to respond to environmental conditions.",
        "The topic “Motor control” is part of microcontrollers and embedded systems. Integrate hardware and software to acquire signals, process information and control external devices. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Control de motores",
        "meaning": "Motor control"
      },
      {
        "term": "Microcontroladores y sistemas embebidos",
        "meaning": "Microcontrollers and embedded systems"
      },
      {
        "term": "Sistema embebido",
        "meaning": "Embedded system"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Control de motores», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Motor control”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Define inputs, outputs, logic, power and communications before integrating the system.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema. Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales.",
        "en": "The correct answer is: Define inputs, outputs, logic, power and communications before integrating the system. Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads."
      }
    }
  },
  {
    "id": "electro-d-15",
    "title": {
      "es": "Comunicación serial",
      "en": "Serial communication"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "Un microcontrolador integra procesador, memoria y periféricos para ejecutar tareas de control. Los sistemas embebidos conectan entradas, sensores, actuadores y comunicaciones para responder a condiciones del entorno.",
        "El tema «Comunicación serial» forma parte de microcontroladores y sistemas embebidos. Integra hardware y software para adquirir señales, procesar información y controlar dispositivos externos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "A microcontroller integrates a processor, memory and peripherals to perform control tasks. Embedded systems connect inputs, sensors, actuators and communication interfaces to respond to environmental conditions.",
        "The topic “Serial communication” is part of microcontrollers and embedded systems. Integrate hardware and software to acquire signals, process information and control external devices. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Comunicación serial",
        "meaning": "Serial communication"
      },
      {
        "term": "Microcontroladores y sistemas embebidos",
        "meaning": "Microcontrollers and embedded systems"
      },
      {
        "term": "Sistema embebido",
        "meaning": "Embedded system"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Comunicación serial», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Serial communication”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Define inputs, outputs, logic, power and communications before integrating the system."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema. Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales.",
        "en": "The correct answer is: Define inputs, outputs, logic, power and communications before integrating the system. Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads."
      }
    }
  },
  {
    "id": "electro-d-16",
    "title": {
      "es": "Comunicación I2C",
      "en": "I2C communication"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "Un microcontrolador integra procesador, memoria y periféricos para ejecutar tareas de control. Los sistemas embebidos conectan entradas, sensores, actuadores y comunicaciones para responder a condiciones del entorno.",
        "El tema «Comunicación I2C» forma parte de microcontroladores y sistemas embebidos. Integra hardware y software para adquirir señales, procesar información y controlar dispositivos externos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "A microcontroller integrates a processor, memory and peripherals to perform control tasks. Embedded systems connect inputs, sensors, actuators and communication interfaces to respond to environmental conditions.",
        "The topic “I2C communication” is part of microcontrollers and embedded systems. Integrate hardware and software to acquire signals, process information and control external devices. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Comunicación I2C",
        "meaning": "I2C communication"
      },
      {
        "term": "Microcontroladores y sistemas embebidos",
        "meaning": "Microcontrollers and embedded systems"
      },
      {
        "term": "Sistema embebido",
        "meaning": "Embedded system"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Comunicación I2C», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “I2C communication”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Define inputs, outputs, logic, power and communications before integrating the system.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema. Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales.",
        "en": "The correct answer is: Define inputs, outputs, logic, power and communications before integrating the system. Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads."
      }
    }
  },
  {
    "id": "electro-d-17",
    "title": {
      "es": "Comunicación SPI",
      "en": "SPI communication"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "Un microcontrolador integra procesador, memoria y periféricos para ejecutar tareas de control. Los sistemas embebidos conectan entradas, sensores, actuadores y comunicaciones para responder a condiciones del entorno.",
        "El tema «Comunicación SPI» forma parte de microcontroladores y sistemas embebidos. Integra hardware y software para adquirir señales, procesar información y controlar dispositivos externos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "A microcontroller integrates a processor, memory and peripherals to perform control tasks. Embedded systems connect inputs, sensors, actuators and communication interfaces to respond to environmental conditions.",
        "The topic “SPI communication” is part of microcontrollers and embedded systems. Integrate hardware and software to acquire signals, process information and control external devices. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Comunicación SPI",
        "meaning": "SPI communication"
      },
      {
        "term": "Microcontroladores y sistemas embebidos",
        "meaning": "Microcontrollers and embedded systems"
      },
      {
        "term": "Sistema embebido",
        "meaning": "Embedded system"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Comunicación SPI», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “SPI communication”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Define inputs, outputs, logic, power and communications before integrating the system.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema. Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales.",
        "en": "The correct answer is: Define inputs, outputs, logic, power and communications before integrating the system. Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads."
      }
    }
  },
  {
    "id": "electro-d-18",
    "title": {
      "es": "Introducción a los microcontroladores con conectividad inalámbrica",
      "en": "Introduction to wireless-enabled microcontrollers"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "Un microcontrolador integra procesador, memoria y periféricos para ejecutar tareas de control. Los sistemas embebidos conectan entradas, sensores, actuadores y comunicaciones para responder a condiciones del entorno.",
        "El tema «Introducción a los microcontroladores con conectividad inalámbrica» forma parte de microcontroladores y sistemas embebidos. Integra hardware y software para adquirir señales, procesar información y controlar dispositivos externos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "A microcontroller integrates a processor, memory and peripherals to perform control tasks. Embedded systems connect inputs, sensors, actuators and communication interfaces to respond to environmental conditions.",
        "The topic “Introduction to wireless-enabled microcontrollers” is part of microcontrollers and embedded systems. Integrate hardware and software to acquire signals, process information and control external devices. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Introducción a los microcontroladores con conectividad inalámbrica",
        "meaning": "Introduction to wireless-enabled microcontrollers"
      },
      {
        "term": "Microcontroladores y sistemas embebidos",
        "meaning": "Microcontrollers and embedded systems"
      },
      {
        "term": "Sistema embebido",
        "meaning": "Embedded system"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Introducción a los microcontroladores con conectividad inalámbrica», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Introduction to wireless-enabled microcontrollers”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema."
        ],
        "en": [
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition.",
          "Define inputs, outputs, logic, power and communications before integrating the system."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema. Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales.",
        "en": "The correct answer is: Define inputs, outputs, logic, power and communications before integrating the system. Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads."
      }
    }
  },
  {
    "id": "electro-d-19",
    "title": {
      "es": "Automatización básica",
      "en": "Basic automation"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "Un microcontrolador integra procesador, memoria y periféricos para ejecutar tareas de control. Los sistemas embebidos conectan entradas, sensores, actuadores y comunicaciones para responder a condiciones del entorno.",
        "El tema «Automatización básica» forma parte de microcontroladores y sistemas embebidos. Integra hardware y software para adquirir señales, procesar información y controlar dispositivos externos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "A microcontroller integrates a processor, memory and peripherals to perform control tasks. Embedded systems connect inputs, sensors, actuators and communication interfaces to respond to environmental conditions.",
        "The topic “Basic automation” is part of microcontrollers and embedded systems. Integrate hardware and software to acquire signals, process information and control external devices. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Automatización básica",
        "meaning": "Basic automation"
      },
      {
        "term": "Microcontroladores y sistemas embebidos",
        "meaning": "Microcontrollers and embedded systems"
      },
      {
        "term": "Sistema embebido",
        "meaning": "Embedded system"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Automatización básica», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Basic automation”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición.",
          "Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros."
        ],
        "en": [
          "Assume all components or signals behave identically under every condition.",
          "Define inputs, outputs, logic, power and communications before integrating the system.",
          "Memorize the name without analyzing its operating principle or parameters."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema. Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales.",
        "en": "The correct answer is: Define inputs, outputs, logic, power and communications before integrating the system. Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads."
      }
    }
  },
  {
    "id": "electro-d-20",
    "title": {
      "es": "Proyectos integradores",
      "en": "Capstone projects"
    },
    "duration": "18 min",
    "content": {
      "es": [
        "Un microcontrolador integra procesador, memoria y periféricos para ejecutar tareas de control. Los sistemas embebidos conectan entradas, sensores, actuadores y comunicaciones para responder a condiciones del entorno.",
        "El tema «Proyectos integradores» forma parte de microcontroladores y sistemas embebidos. Integra hardware y software para adquirir señales, procesar información y controlar dispositivos externos. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "A microcontroller integrates a processor, memory and peripherals to perform control tasks. Embedded systems connect inputs, sensors, actuators and communication interfaces to respond to environmental conditions.",
        "The topic “Capstone projects” is part of microcontrollers and embedded systems. Integrate hardware and software to acquire signals, process information and control external devices. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Proyectos integradores",
        "meaning": "Capstone projects"
      },
      {
        "term": "Microcontroladores y sistemas embebidos",
        "meaning": "Microcontrollers and embedded systems"
      },
      {
        "term": "Sistema embebido",
        "meaning": "Embedded system"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Proyectos integradores», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Capstone projects”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema.",
          "Memorizar el nombre sin analizar su principio de funcionamiento ni sus parámetros.",
          "Suponer que todos los componentes o señales se comportan igual en cualquier condición."
        ],
        "en": [
          "Define inputs, outputs, logic, power and communications before integrating the system.",
          "Memorize the name without analyzing its operating principle or parameters.",
          "Assume all components or signals behave identically under every condition."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Definir entradas, salidas, lógica, alimentación y comunicaciones antes de integrar el sistema. Diseña el sistema definiendo entradas, salidas, alimentación, lógica de control y comunicaciones. Prueba cada bloque por separado, revisa límites eléctricos y documenta el comportamiento esperado antes de conectar cargas reales.",
        "en": "The correct answer is: Define inputs, outputs, logic, power and communications before integrating the system. Design the system by defining its inputs, outputs, power supply, control logic and communications. Test each block separately, check electrical limits and document expected behavior before connecting real loads."
      }
    }
  },
  {
    "id": "electro-e-01",
    "title": {
      "es": "Uso del multímetro",
      "en": "Using a multimeter"
    },
    "duration": "20 min",
    "content": {
      "es": [
        "El laboratorio permite contrastar la teoría con el comportamiento real de los circuitos. La medición correcta exige seleccionar instrumentos, escalas, conexiones y procedimientos adecuados, además de registrar y analizar los resultados.",
        "El tema «Uso del multímetro» forma parte de laboratorio de electrónica. Aplica técnicas de medición, montaje, simulación y diagnóstico con registro ordenado de evidencias. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "The laboratory makes it possible to compare theory with real circuit behavior. Proper measurement requires selecting suitable instruments, ranges, connections and procedures, as well as recording and analyzing results.",
        "The topic “Using a multimeter” is part of electronics laboratory. Apply measurement, assembly, simulation and troubleshooting techniques while keeping organized records of evidence. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Uso del multímetro",
        "meaning": "Using a multimeter"
      },
      {
        "term": "Laboratorio de electrónica",
        "meaning": "Electronics laboratory"
      },
      {
        "term": "Medición",
        "meaning": "Measurement"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Uso del multímetro», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Using a multimeter”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados.",
          "Conectar el circuito sin revisar el esquema ni los límites de los instrumentos.",
          "Registrar únicamente el resultado final, sin indicar condiciones de medición."
        ],
        "en": [
          "Select the appropriate instrument and procedure, measure safely and record the results.",
          "Connect the circuit without checking the schematic or instrument limits.",
          "Record only the final result without stating measurement conditions."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados. Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico.",
        "en": "The correct answer is: Select the appropriate instrument and procedure, measure safely and record the results. Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present."
      }
    }
  },
  {
    "id": "electro-e-02",
    "title": {
      "es": "Uso del osciloscopio",
      "en": "Using an oscilloscope"
    },
    "duration": "20 min",
    "content": {
      "es": [
        "El laboratorio permite contrastar la teoría con el comportamiento real de los circuitos. La medición correcta exige seleccionar instrumentos, escalas, conexiones y procedimientos adecuados, además de registrar y analizar los resultados.",
        "El tema «Uso del osciloscopio» forma parte de laboratorio de electrónica. Aplica técnicas de medición, montaje, simulación y diagnóstico con registro ordenado de evidencias. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "The laboratory makes it possible to compare theory with real circuit behavior. Proper measurement requires selecting suitable instruments, ranges, connections and procedures, as well as recording and analyzing results.",
        "The topic “Using an oscilloscope” is part of electronics laboratory. Apply measurement, assembly, simulation and troubleshooting techniques while keeping organized records of evidence. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Uso del osciloscopio",
        "meaning": "Using an oscilloscope"
      },
      {
        "term": "Laboratorio de electrónica",
        "meaning": "Electronics laboratory"
      },
      {
        "term": "Medición",
        "meaning": "Measurement"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Uso del osciloscopio», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Using an oscilloscope”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Conectar el circuito sin revisar el esquema ni los límites de los instrumentos.",
          "Registrar únicamente el resultado final, sin indicar condiciones de medición.",
          "Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados."
        ],
        "en": [
          "Connect the circuit without checking the schematic or instrument limits.",
          "Record only the final result without stating measurement conditions.",
          "Select the appropriate instrument and procedure, measure safely and record the results."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados. Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico.",
        "en": "The correct answer is: Select the appropriate instrument and procedure, measure safely and record the results. Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present."
      }
    }
  },
  {
    "id": "electro-e-03",
    "title": {
      "es": "Uso de la fuente de alimentación",
      "en": "Using a bench power supply"
    },
    "duration": "20 min",
    "content": {
      "es": [
        "El laboratorio permite contrastar la teoría con el comportamiento real de los circuitos. La medición correcta exige seleccionar instrumentos, escalas, conexiones y procedimientos adecuados, además de registrar y analizar los resultados.",
        "El tema «Uso de la fuente de alimentación» forma parte de laboratorio de electrónica. Aplica técnicas de medición, montaje, simulación y diagnóstico con registro ordenado de evidencias. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "The laboratory makes it possible to compare theory with real circuit behavior. Proper measurement requires selecting suitable instruments, ranges, connections and procedures, as well as recording and analyzing results.",
        "The topic “Using a bench power supply” is part of electronics laboratory. Apply measurement, assembly, simulation and troubleshooting techniques while keeping organized records of evidence. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Uso de la fuente de alimentación",
        "meaning": "Using a bench power supply"
      },
      {
        "term": "Laboratorio de electrónica",
        "meaning": "Electronics laboratory"
      },
      {
        "term": "Medición",
        "meaning": "Measurement"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Uso de la fuente de alimentación», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Using a bench power supply”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Registrar únicamente el resultado final, sin indicar condiciones de medición.",
          "Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados.",
          "Conectar el circuito sin revisar el esquema ni los límites de los instrumentos."
        ],
        "en": [
          "Record only the final result without stating measurement conditions.",
          "Select the appropriate instrument and procedure, measure safely and record the results.",
          "Connect the circuit without checking the schematic or instrument limits."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados. Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico.",
        "en": "The correct answer is: Select the appropriate instrument and procedure, measure safely and record the results. Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present."
      }
    }
  },
  {
    "id": "electro-e-04",
    "title": {
      "es": "Identificación de componentes",
      "en": "Component identification"
    },
    "duration": "20 min",
    "content": {
      "es": [
        "El laboratorio permite contrastar la teoría con el comportamiento real de los circuitos. La medición correcta exige seleccionar instrumentos, escalas, conexiones y procedimientos adecuados, además de registrar y analizar los resultados.",
        "El tema «Identificación de componentes» forma parte de laboratorio de electrónica. Aplica técnicas de medición, montaje, simulación y diagnóstico con registro ordenado de evidencias. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "The laboratory makes it possible to compare theory with real circuit behavior. Proper measurement requires selecting suitable instruments, ranges, connections and procedures, as well as recording and analyzing results.",
        "The topic “Component identification” is part of electronics laboratory. Apply measurement, assembly, simulation and troubleshooting techniques while keeping organized records of evidence. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Identificación de componentes",
        "meaning": "Component identification"
      },
      {
        "term": "Laboratorio de electrónica",
        "meaning": "Electronics laboratory"
      },
      {
        "term": "Medición",
        "meaning": "Measurement"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Identificación de componentes», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Component identification”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados.",
          "Conectar el circuito sin revisar el esquema ni los límites de los instrumentos.",
          "Registrar únicamente el resultado final, sin indicar condiciones de medición."
        ],
        "en": [
          "Select the appropriate instrument and procedure, measure safely and record the results.",
          "Connect the circuit without checking the schematic or instrument limits.",
          "Record only the final result without stating measurement conditions."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados. Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico.",
        "en": "The correct answer is: Select the appropriate instrument and procedure, measure safely and record the results. Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present."
      }
    }
  },
  {
    "id": "electro-e-05",
    "title": {
      "es": "Montaje de circuitos",
      "en": "Circuit assembly"
    },
    "duration": "20 min",
    "content": {
      "es": [
        "El laboratorio permite contrastar la teoría con el comportamiento real de los circuitos. La medición correcta exige seleccionar instrumentos, escalas, conexiones y procedimientos adecuados, además de registrar y analizar los resultados.",
        "El tema «Montaje de circuitos» forma parte de laboratorio de electrónica. Aplica técnicas de medición, montaje, simulación y diagnóstico con registro ordenado de evidencias. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "The laboratory makes it possible to compare theory with real circuit behavior. Proper measurement requires selecting suitable instruments, ranges, connections and procedures, as well as recording and analyzing results.",
        "The topic “Circuit assembly” is part of electronics laboratory. Apply measurement, assembly, simulation and troubleshooting techniques while keeping organized records of evidence. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Montaje de circuitos",
        "meaning": "Circuit assembly"
      },
      {
        "term": "Laboratorio de electrónica",
        "meaning": "Electronics laboratory"
      },
      {
        "term": "Medición",
        "meaning": "Measurement"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Montaje de circuitos», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Circuit assembly”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Conectar el circuito sin revisar el esquema ni los límites de los instrumentos.",
          "Registrar únicamente el resultado final, sin indicar condiciones de medición.",
          "Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados."
        ],
        "en": [
          "Connect the circuit without checking the schematic or instrument limits.",
          "Record only the final result without stating measurement conditions.",
          "Select the appropriate instrument and procedure, measure safely and record the results."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados. Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico.",
        "en": "The correct answer is: Select the appropriate instrument and procedure, measure safely and record the results. Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present."
      }
    }
  },
  {
    "id": "electro-e-06",
    "title": {
      "es": "Medición de voltajes",
      "en": "Voltage measurement"
    },
    "duration": "20 min",
    "content": {
      "es": [
        "El laboratorio permite contrastar la teoría con el comportamiento real de los circuitos. La medición correcta exige seleccionar instrumentos, escalas, conexiones y procedimientos adecuados, además de registrar y analizar los resultados.",
        "El tema «Medición de voltajes» forma parte de laboratorio de electrónica. Aplica técnicas de medición, montaje, simulación y diagnóstico con registro ordenado de evidencias. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "The laboratory makes it possible to compare theory with real circuit behavior. Proper measurement requires selecting suitable instruments, ranges, connections and procedures, as well as recording and analyzing results.",
        "The topic “Voltage measurement” is part of electronics laboratory. Apply measurement, assembly, simulation and troubleshooting techniques while keeping organized records of evidence. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Medición de voltajes",
        "meaning": "Voltage measurement"
      },
      {
        "term": "Laboratorio de electrónica",
        "meaning": "Electronics laboratory"
      },
      {
        "term": "Medición",
        "meaning": "Measurement"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Medición de voltajes», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Voltage measurement”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Registrar únicamente el resultado final, sin indicar condiciones de medición.",
          "Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados.",
          "Conectar el circuito sin revisar el esquema ni los límites de los instrumentos."
        ],
        "en": [
          "Record only the final result without stating measurement conditions.",
          "Select the appropriate instrument and procedure, measure safely and record the results.",
          "Connect the circuit without checking the schematic or instrument limits."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados. Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico.",
        "en": "The correct answer is: Select the appropriate instrument and procedure, measure safely and record the results. Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present."
      }
    }
  },
  {
    "id": "electro-e-07",
    "title": {
      "es": "Medición de corrientes",
      "en": "Current measurement"
    },
    "duration": "20 min",
    "content": {
      "es": [
        "El laboratorio permite contrastar la teoría con el comportamiento real de los circuitos. La medición correcta exige seleccionar instrumentos, escalas, conexiones y procedimientos adecuados, además de registrar y analizar los resultados.",
        "El tema «Medición de corrientes» forma parte de laboratorio de electrónica. Aplica técnicas de medición, montaje, simulación y diagnóstico con registro ordenado de evidencias. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "The laboratory makes it possible to compare theory with real circuit behavior. Proper measurement requires selecting suitable instruments, ranges, connections and procedures, as well as recording and analyzing results.",
        "The topic “Current measurement” is part of electronics laboratory. Apply measurement, assembly, simulation and troubleshooting techniques while keeping organized records of evidence. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Medición de corrientes",
        "meaning": "Current measurement"
      },
      {
        "term": "Laboratorio de electrónica",
        "meaning": "Electronics laboratory"
      },
      {
        "term": "Medición",
        "meaning": "Measurement"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Medición de corrientes», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Current measurement”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados.",
          "Conectar el circuito sin revisar el esquema ni los límites de los instrumentos.",
          "Registrar únicamente el resultado final, sin indicar condiciones de medición."
        ],
        "en": [
          "Select the appropriate instrument and procedure, measure safely and record the results.",
          "Connect the circuit without checking the schematic or instrument limits.",
          "Record only the final result without stating measurement conditions."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados. Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico.",
        "en": "The correct answer is: Select the appropriate instrument and procedure, measure safely and record the results. Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present."
      }
    }
  },
  {
    "id": "electro-e-08",
    "title": {
      "es": "Medición de resistencias",
      "en": "Resistance measurement"
    },
    "duration": "20 min",
    "content": {
      "es": [
        "El laboratorio permite contrastar la teoría con el comportamiento real de los circuitos. La medición correcta exige seleccionar instrumentos, escalas, conexiones y procedimientos adecuados, además de registrar y analizar los resultados.",
        "El tema «Medición de resistencias» forma parte de laboratorio de electrónica. Aplica técnicas de medición, montaje, simulación y diagnóstico con registro ordenado de evidencias. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "The laboratory makes it possible to compare theory with real circuit behavior. Proper measurement requires selecting suitable instruments, ranges, connections and procedures, as well as recording and analyzing results.",
        "The topic “Resistance measurement” is part of electronics laboratory. Apply measurement, assembly, simulation and troubleshooting techniques while keeping organized records of evidence. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Medición de resistencias",
        "meaning": "Resistance measurement"
      },
      {
        "term": "Laboratorio de electrónica",
        "meaning": "Electronics laboratory"
      },
      {
        "term": "Medición",
        "meaning": "Measurement"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Medición de resistencias», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Resistance measurement”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Conectar el circuito sin revisar el esquema ni los límites de los instrumentos.",
          "Registrar únicamente el resultado final, sin indicar condiciones de medición.",
          "Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados."
        ],
        "en": [
          "Connect the circuit without checking the schematic or instrument limits.",
          "Record only the final result without stating measurement conditions.",
          "Select the appropriate instrument and procedure, measure safely and record the results."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados. Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico.",
        "en": "The correct answer is: Select the appropriate instrument and procedure, measure safely and record the results. Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present."
      }
    }
  },
  {
    "id": "electro-e-09",
    "title": {
      "es": "Análisis de señales",
      "en": "Signal analysis"
    },
    "duration": "20 min",
    "content": {
      "es": [
        "El laboratorio permite contrastar la teoría con el comportamiento real de los circuitos. La medición correcta exige seleccionar instrumentos, escalas, conexiones y procedimientos adecuados, además de registrar y analizar los resultados.",
        "El tema «Análisis de señales» forma parte de laboratorio de electrónica. Aplica técnicas de medición, montaje, simulación y diagnóstico con registro ordenado de evidencias. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "The laboratory makes it possible to compare theory with real circuit behavior. Proper measurement requires selecting suitable instruments, ranges, connections and procedures, as well as recording and analyzing results.",
        "The topic “Signal analysis” is part of electronics laboratory. Apply measurement, assembly, simulation and troubleshooting techniques while keeping organized records of evidence. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Análisis de señales",
        "meaning": "Signal analysis"
      },
      {
        "term": "Laboratorio de electrónica",
        "meaning": "Electronics laboratory"
      },
      {
        "term": "Medición",
        "meaning": "Measurement"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Análisis de señales», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Signal analysis”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Registrar únicamente el resultado final, sin indicar condiciones de medición.",
          "Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados.",
          "Conectar el circuito sin revisar el esquema ni los límites de los instrumentos."
        ],
        "en": [
          "Record only the final result without stating measurement conditions.",
          "Select the appropriate instrument and procedure, measure safely and record the results.",
          "Connect the circuit without checking the schematic or instrument limits."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados. Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico.",
        "en": "The correct answer is: Select the appropriate instrument and procedure, measure safely and record the results. Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present."
      }
    }
  },
  {
    "id": "electro-e-10",
    "title": {
      "es": "Simulación electrónica",
      "en": "Electronic circuit simulation"
    },
    "duration": "20 min",
    "content": {
      "es": [
        "El laboratorio permite contrastar la teoría con el comportamiento real de los circuitos. La medición correcta exige seleccionar instrumentos, escalas, conexiones y procedimientos adecuados, además de registrar y analizar los resultados.",
        "El tema «Simulación electrónica» forma parte de laboratorio de electrónica. Aplica técnicas de medición, montaje, simulación y diagnóstico con registro ordenado de evidencias. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "The laboratory makes it possible to compare theory with real circuit behavior. Proper measurement requires selecting suitable instruments, ranges, connections and procedures, as well as recording and analyzing results.",
        "The topic “Electronic circuit simulation” is part of electronics laboratory. Apply measurement, assembly, simulation and troubleshooting techniques while keeping organized records of evidence. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Simulación electrónica",
        "meaning": "Electronic circuit simulation"
      },
      {
        "term": "Laboratorio de electrónica",
        "meaning": "Electronics laboratory"
      },
      {
        "term": "Medición",
        "meaning": "Measurement"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Simulación electrónica», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Electronic circuit simulation”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados.",
          "Conectar el circuito sin revisar el esquema ni los límites de los instrumentos.",
          "Registrar únicamente el resultado final, sin indicar condiciones de medición."
        ],
        "en": [
          "Select the appropriate instrument and procedure, measure safely and record the results.",
          "Connect the circuit without checking the schematic or instrument limits.",
          "Record only the final result without stating measurement conditions."
        ]
      },
      "answer": 0,
      "explanation": {
        "es": "La respuesta correcta es: Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados. Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico.",
        "en": "The correct answer is: Select the appropriate instrument and procedure, measure safely and record the results. Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present."
      }
    }
  },
  {
    "id": "electro-e-11",
    "title": {
      "es": "Diagnóstico de fallas",
      "en": "Troubleshooting"
    },
    "duration": "20 min",
    "content": {
      "es": [
        "El laboratorio permite contrastar la teoría con el comportamiento real de los circuitos. La medición correcta exige seleccionar instrumentos, escalas, conexiones y procedimientos adecuados, además de registrar y analizar los resultados.",
        "El tema «Diagnóstico de fallas» forma parte de laboratorio de electrónica. Aplica técnicas de medición, montaje, simulación y diagnóstico con registro ordenado de evidencias. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "The laboratory makes it possible to compare theory with real circuit behavior. Proper measurement requires selecting suitable instruments, ranges, connections and procedures, as well as recording and analyzing results.",
        "The topic “Troubleshooting” is part of electronics laboratory. Apply measurement, assembly, simulation and troubleshooting techniques while keeping organized records of evidence. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Diagnóstico de fallas",
        "meaning": "Troubleshooting"
      },
      {
        "term": "Laboratorio de electrónica",
        "meaning": "Electronics laboratory"
      },
      {
        "term": "Medición",
        "meaning": "Measurement"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Diagnóstico de fallas», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Troubleshooting”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Conectar el circuito sin revisar el esquema ni los límites de los instrumentos.",
          "Registrar únicamente el resultado final, sin indicar condiciones de medición.",
          "Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados."
        ],
        "en": [
          "Connect the circuit without checking the schematic or instrument limits.",
          "Record only the final result without stating measurement conditions.",
          "Select the appropriate instrument and procedure, measure safely and record the results."
        ]
      },
      "answer": 1,
      "explanation": {
        "es": "La respuesta correcta es: Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados. Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico.",
        "en": "The correct answer is: Select the appropriate instrument and procedure, measure safely and record the results. Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present."
      }
    }
  },
  {
    "id": "electro-e-12",
    "title": {
      "es": "Elaboración de informes técnicos",
      "en": "Preparing technical reports"
    },
    "duration": "20 min",
    "content": {
      "es": [
        "El laboratorio permite contrastar la teoría con el comportamiento real de los circuitos. La medición correcta exige seleccionar instrumentos, escalas, conexiones y procedimientos adecuados, además de registrar y analizar los resultados.",
        "El tema «Elaboración de informes técnicos» forma parte de laboratorio de electrónica. Aplica técnicas de medición, montaje, simulación y diagnóstico con registro ordenado de evidencias. Para estudiarlo, identifica su definición, principio de funcionamiento, representación o símbolo cuando corresponda, parámetros principales y relación con otros elementos del circuito.",
        "Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico. Como comprobación, explica qué ocurriría si cambia una variable relevante y justifica la respuesta con el principio físico o lógico correspondiente."
      ],
      "en": [
        "The laboratory makes it possible to compare theory with real circuit behavior. Proper measurement requires selecting suitable instruments, ranges, connections and procedures, as well as recording and analyzing results.",
        "The topic “Preparing technical reports” is part of electronics laboratory. Apply measurement, assembly, simulation and troubleshooting techniques while keeping organized records of evidence. Study its definition, operating principle, representation or symbol where applicable, main parameters and relationship to other circuit elements.",
        "Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present. As a check, explain what would happen if a relevant variable changed and justify your answer using the corresponding physical or logical principle."
      ]
    },
    "vocabulary": [
      {
        "term": "Elaboración de informes técnicos",
        "meaning": "Preparing technical reports"
      },
      {
        "term": "Laboratorio de electrónica",
        "meaning": "Electronics laboratory"
      },
      {
        "term": "Medición",
        "meaning": "Measurement"
      }
    ],
    "quiz": {
      "question": {
        "es": "Al estudiar «Elaboración de informes técnicos», ¿qué enfoque permite comprender y aplicar correctamente el tema?",
        "en": "When studying “Preparing technical reports”, which approach supports a correct understanding and application of the topic?"
      },
      "options": {
        "es": [
          "Registrar únicamente el resultado final, sin indicar condiciones de medición.",
          "Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados.",
          "Conectar el circuito sin revisar el esquema ni los límites de los instrumentos."
        ],
        "en": [
          "Record only the final result without stating measurement conditions.",
          "Select the appropriate instrument and procedure, measure safely and record the results.",
          "Connect the circuit without checking the schematic or instrument limits."
        ]
      },
      "answer": 2,
      "explanation": {
        "es": "La respuesta correcta es: Seleccionar el instrumento y procedimiento adecuados, medir con seguridad y registrar los resultados. Antes de energizar un montaje, revisa el esquema, la polaridad, los valores nominales y la ausencia de cortocircuitos. Selecciona el instrumento y la escala correctos, registra las condiciones de prueba y trabaja con supervisión cuando exista riesgo eléctrico.",
        "en": "The correct answer is: Select the appropriate instrument and procedure, measure safely and record the results. Before powering a circuit, check the schematic, polarity, component ratings and absence of short circuits. Select the correct instrument and range, record test conditions, and work under supervision whenever electrical hazards are present."
      }
    }
  }
] satisfies Lesson[]
};
