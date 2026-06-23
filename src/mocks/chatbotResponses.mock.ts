export interface ChatbotIntent {
  intent:
    | 'saludo'
    | 'pregunta_horario'
    | 'pregunta_nota'
    | 'pregunta_tecnica'
    | 'agradecimiento'
    | 'riesgo_alto'
    | 'riesgo_medio'
    | 'riesgo_bajo'
    | 'fallback';
  keywords: string[];
  respuestas: string[];
}

export const CHATBOT_INTENTS: ChatbotIntent[] = [
  {
    intent: 'saludo',
    keywords: ['hola', 'buenos dias', 'buenas tardes', 'buenas noches', 'que tal', 'saludos'],
    respuestas: [
      '¡Hola! 👋 Soy TutorIA, tu asistente académico. ¿En qué puedo ayudarte hoy?',
      '¡Buenas! Estoy aquí para acompañarte. Cuéntame, ¿qué necesitas?',
      '¡Hola! ¿Cómo te sientes hoy? Puedo ayudarte con tus cursos, organización de estudio o resolver dudas técnicas.',
    ],
  },
  {
    intent: 'pregunta_horario',
    keywords: ['horario de tutoria', 'a que hora', 'cuando es la tutoria', 'horario de atencion', 'horario del tutor'],
    respuestas: [
      'La tutoría académica se realiza de lunes a viernes de 18:00 a 20:00 y los sábados de 09:00 a 12:00. Coordina con tu tutor para reservar un turno.',
      'Nuestro horario de atención es de lunes a viernes por la tarde (18:00-20:00) y sábados por la mañana. ¿Quieres que te ayude a encontrar un compañero para repasar?',
    ],
  },
  {
    intent: 'pregunta_nota',
    keywords: ['como veo mis notas', 'donde reviso mis notas', 'saber mi promedio', 'sacar mis calificaciones'],
    respuestas: [
      'En el prototipo aún no hay integración con el sistema de notas institucional. Cuando conectemos al SIAGE, podrás ver tus calificaciones directamente aquí.',
      'Por ahora tus notas las consulta tu tutor en el sistema académico. En cuanto integremos el módulo, te las mostraremos en tu Dashboard.',
    ],
  },
  {
    intent: 'pregunta_tecnica',
    keywords: ['voltaje', 'corriente', 'resistencia', 'ley de ohm', 'ley de kirchhoff'],
    respuestas: [
      'La Ley de Ohm establece que V = I × R. Si conoces dos variables, puedes despejar la tercera.',
      'Las Leyes de Kirchhoff: la suma de corrientes en un nodo es cero (KCL) y la suma de tensiones en una malla es cero (KVL).',
      'Un circuito en serie divide el voltaje entre las resistencias proporcionalmente a su valor. En paralelo, el voltaje es el mismo en todas.',
    ],
  },
  {
    intent: 'pregunta_tecnica',
    keywords: ['algoritmo', 'ordenamiento', 'burbuja', 'quicksort', 'estructura de datos'],
    respuestas: [
      'El ordenamiento por burbuja compara pares adyacientes y los intercambia si están en orden inverso. Tiene complejidad O(n²).',
      'Quicksort divide el array con un pivote y ordena recursivamente. Promedio O(n log n), peor caso O(n²).',
      'Una estructura de datos es una forma de organizar información para accederla y modificarla eficientemente. Ejemplos: arrays, listas, árboles, grafos.',
    ],
  },
  {
    intent: 'pregunta_tecnica',
    keywords: ['base de datos', 'sql', 'normalizacion', 'tabla', 'consulta'],
    respuestas: [
      'SQL (Structured Query Language) permite crear, consultar y modificar bases de datos relacionales.',
      'La normalización reduce redundancia: 1FN (valores atómicos), 2FN (dependencia completa), 3FN (sin dependencias transitivas).',
      'Una clave primaria identifica unívocamente cada fila. Una clave foránea conecta dos tablas.',
    ],
  },
  {
    intent: 'pregunta_tecnica',
    keywords: ['redes', 'tcp', 'ip', 'subred', 'dns', 'dhcp'],
    respuestas: [
      'TCP garantiza la entrega ordenada y sin errores; UDP es más rápido pero no garantiza nada.',
      'El DNS traduce nombres de dominio (google.com) a direcciones IP (142.250.190.46).',
      'El DHCP asigna direcciones IP dinámicamente a los dispositivos de la red.',
      'Una máscara de subred divide una red en subredes más pequeñas. Por ejemplo, /24 deja 254 hosts.',
    ],
  },
  {
    intent: 'pregunta_tecnica',
    keywords: ['plc', 'ladder', 'automatizacion', 'control'],
    respuestas: [
      'Un PLC ejecuta lógica ladder: contactos a la izquierda, bobinas a la derecha, líneas horizontales que simulan un circuito eléctrico.',
      'La automatización industrial usa PLC, sensores y actuadores para controlar procesos sin intervención humana constante.',
    ],
  },
  {
    intent: 'pregunta_tecnica',
    keywords: ['flujo de caja', 'balance', 'estado de resultados', 'kpi', 'foda'],
    respuestas: [
      'El flujo de caja muestra las entradas y salidas de efectivo en un periodo determinado.',
      'El FODA identifica Fortalezas, Oportunidades, Debilidades y Amenazas. Se usa para análisis estratégico.',
      'Un KPI (Key Performance Indicator) es un indicador cuantificable del desempeño de un proceso.',
    ],
  },
  {
    intent: 'agradecimiento',
    keywords: ['gracias', 'muchas gracias', 'te agradezco', 'chao', 'chau', 'adios', 'hasta luego'],
    respuestas: [
      '¡De nada! Recuerda que estoy disponible cuando lo necesites. 💙',
      '¡Un gusto! Sigue así con tu estudio y no dudes en volver.',
      '¡Hasta pronto! Si necesitas repasar flashcards o buscar compañeros, ya sabes dónde encontrarme.',
    ],
  },
  {
    intent: 'riesgo_alto',
    keywords: [],
    respuestas: [
      'Siento mucho que estés pasando por esto. No tienes que enfrentarlo solo/a. Voy a avisarle a un tutor para que te contacte lo antes posible. Mientras tanto, ¿quieres contarme un poco más?',
      'Te escucho y me preocupa lo que me dices. Es importante que hables con un tutor cuanto antes. He notificado al equipo de bienestar y se pondrán en contacto contigo.',
    ],
  },
  {
    intent: 'riesgo_medio',
    keywords: [],
    respuestas: [
      'Parece que estás pasando por un momento complicado. ¿Te parece si agendamos una tutoría para conversar sobre esto? No estás solo/a.',
      'Te entiendo, la carga académica puede ser muy fuerte. Puedo ayudarte a organizar mejor tu tiempo y, si lo necesitas, derivarte con un tutor. ¿Qué prefieres?',
    ],
  },
  {
    intent: 'riesgo_bajo',
    keywords: [],
    respuestas: [
      'Es normal sentirse así en época de evaluaciones. ¿Quieres que te sugiera una rutina de estudio o flashcards sobre los temas que más te cuestan?',
      'Respira, lo estás haciendo bien. ¿Quieres que te recomiende ejercicios o repasemos juntos algún tema que te preocupe?',
    ],
  },
  {
    intent: 'fallback',
    keywords: [],
    respuestas: [
      'No estoy seguro de haber entendido. ¿Puedes reformular tu pregunta? Puedo ayudarte con dudas académicas, organización de estudio, o conectarte con un tutor.',
      'Aún no tengo una respuesta precisa para eso. ¿Quieres que derive tu consulta a un tutor humano?',
    ],
  },
];

export function getIntentByName(intent: ChatbotIntent['intent']): ChatbotIntent {
  const found = CHATBOT_INTENTS.find((i) => i.intent === intent);
  return found ?? CHATBOT_INTENTS[CHATBOT_INTENTS.length - 1];
}
