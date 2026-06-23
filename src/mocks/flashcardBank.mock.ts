export interface FlashcardSeed {
  curso: string;
  pregunta: string;
  respuesta: string;
}

export const FLASHCARD_BANK: FlashcardSeed[] = [
  {
    curso: 'Electrónica Industrial',
    pregunta: '¿Qué es un tiristor SCR y cuál es su principal aplicación?',
    respuesta: 'El SCR (Silicon Controlled Rectifier) es un semiconductor de potencia de 3 terminales (ánodo, cátodo, compuerta) que se dispara con un pulso en la compuerta. Se usa en rectificadores controlados para variar la potencia entregada a una carga AC.',
  },
  {
    curso: 'Electrónica Industrial',
    pregunta: '¿Cuál es la diferencia entre un convertidor AC-DC y un DC-AC?',
    respuesta: 'El convertidor AC-DC (rectificador) transforma corriente alterna en continua; el DC-AC (inversor) hace lo contrario. Un VFD industrial incluye ambos: rectificador, bus DC e inversor.',
  },
  {
    curso: 'Electrónica Industrial',
    pregunta: '¿Qué función cumple un variador de frecuencia (VFD)?',
    respuesta: 'Un VFD controla la velocidad y el par de un motor asíncrono trifásico variando la frecuencia y el voltaje de salida manteniendo la relación V/f constante.',
  },
  {
    curso: 'Electrónica Industrial',
    pregunta: '¿Para qué sirve un IGBT y en qué se diferencia de un MOSFET?',
    respuesta: 'El IGBT combina la alta impedancia de entrada del MOSFET con la baja caída de tensión del BJT. Soporta altas corrientes y tensiones, por lo que se usa en inversores de potencia y UPS.',
  },
  {
    curso: 'Electrónica Industrial',
    pregunta: 'Menciona tres sensores usados en procesos industriales.',
    respuesta: 'Sensor de temperatura (termocupla, RTD), sensor de presión (transductor piezorresistivo) y sensor de nivel (flotador, ultrasónico, capacitivo).',
  },
  {
    curso: 'Electrónica Industrial',
    pregunta: '¿Qué es un PLC y en qué lenguaje se programa habitualmente?',
    respuesta: 'Un PLC (Controlador Lógico Programable) es una computadora industrial que automatiza procesos. Se programa principalmente en lenguaje Ladder (diagrama de contactos) aunque también admite FBD, SFC y texto estructurado.',
  },
  {
    curso: 'Electrónica Industrial',
    pregunta: '¿Qué protección eléctrica se usa contra sobrecorrientes?',
    respuesta: 'Fusibles e interruptores termomagnéticos (breaker). Los primeros funden el elemento; los segundos disparan por efecto magnético (cortocircuito) o térmico (sobrecarga).',
  },

  {
    curso: 'Mecatrónica',
    pregunta: '¿Qué es un controlador PID y qué hace cada término?',
    respuesta: 'PID = Proporcional + Integral + Derivativo. P corrige el error actual, I corrige el error acumulado en el tiempo, D anticipa el error futuro. Se usa para regular variables como temperatura, velocidad o posición.',
  },
  {
    curso: 'Mecatrónica',
    pregunta: '¿Qué es el modelo cinemático directo de un robot?',
    respuesta: 'Es el cálculo de la posición y orientación del efector final del robot a partir de los valores articulares, usando matrices de transformación homogénea DH (Denavit-Hartenberg).',
  },
  {
    curso: 'Mecatrónica',
    pregunta: 'Menciona tres sensores usados en robótica móvil.',
    respuesta: 'Encoders (odometría), IMU (acelerómetro + giroscopio) y LiDAR (mapa de profundidad). También se usan cámaras y sensores ultrasónicos.',
  },
  {
    curso: 'Mecatrónica',
    pregunta: '¿Qué es ROS y para qué sirve?',
    respuesta: 'ROS (Robot Operating System) es un middleware de código abierto que provee servicios para desarrollar software de robots: comunicación entre nodos, drivers, herramientas de visualización y simulación (Gazebo).',
  },
  {
    curso: 'Mecatrónica',
    pregunta: '¿Qué hace un motor paso a paso y en qué se diferencia de un servo?',
    respuesta: 'El motor paso a paso gira un ángulo fijo por pulso, sin realimentación. El servo incluye encoder y se controla en lazo cerrado, entregando mayor precisión y par a altas velocidades.',
  },
  {
    curso: 'Mecatrónica',
    pregunta: '¿Qué es un microcontrolador y da 2 ejemplos?',
    respuesta: 'Es un chip que integra CPU, memoria y periféricos. Ejemplos: STM32 (ARM Cortex-M) y ESP32 (WiFi/BT integrado). Arduino usa un ATmega328.',
  },
  {
    curso: 'Mecatrónica',
    pregunta: '¿Para qué sirve un puente H en robótica?',
    respuesta: 'Permite invertir el sentido de giro de un motor DC y aplicar frenado regenerativo. Se construye con 4 interruptores (transistores) dispuestos en H.',
  },

  {
    curso: 'Computación e Informática',
    pregunta: '¿Cuál es la diferencia entre una lista y un array en memoria?',
    respuesta: 'Un array almacena elementos contiguos en memoria (acceso O(1) por índice, tamaño fijo). Una lista enlazada almacena nodos dispersos con punteros al siguiente (inserción O(1) en cabeza, acceso O(n)).',
  },
  {
    curso: 'Computación e Informática',
    pregunta: '¿Qué es la normalización en bases de datos?',
    respuesta: 'Es un proceso para diseñar tablas sin redundancia ni anomalías de actualización. Las formas normales más usadas son 1FN, 2FN y 3FN.',
  },
  {
    curso: 'Computación e Informática',
    pregunta: '¿Qué significa el acrónimo CRUD?',
    respuesta: 'Create, Read, Update, Delete. Son las 4 operaciones básicas de persistencia en una aplicación.',
  },
  {
    curso: 'Computación e Informática',
    pregunta: '¿Qué es una API REST?',
    respuesta: 'Una API REST es un estilo arquitectónico que usa los verbos HTTP (GET, POST, PUT, DELETE) sobre recursos identificados por URL, generalmente retornando JSON.',
  },
  {
    curso: 'Computación e Informática',
    pregunta: '¿Para qué sirve el algoritmo de ordenamiento quicksort?',
    respuesta: 'Ordena una lista eligiendo un pivote, particionando el array en menores y mayores, y aplicando recursivamente. Complejidad promedio O(n log n), peor caso O(n²).',
  },
  {
    curso: 'Computación e Informática',
    pregunta: '¿Qué es el modelo TCP/IP?',
    respuesta: 'Es el modelo de 4 capas (Aplicación, Transporte, Internet, Acceso a red) que describe cómo se transmiten los datos en Internet. TCP garantiza entrega; UDP no.',
  },
  {
    curso: 'Computación e Informática',
    pregunta: '¿Qué hace el comando git rebase?',
    respuesta: 'Reaplica los commits de la rama actual sobre la punta de otra rama, reescribiendo el historial. Útil para mantener un historial lineal.',
  },
  {
    curso: 'Computación e Informática',
    pregunta: '¿Qué es una pila (stack) y para qué sirve?',
    respuesta: 'Es una estructura LIFO (Last In, First Out) usada para llamadas a funciones, evaluación de expresiones, algoritmos de backtracking y recorrido DFS.',
  },

  {
    curso: 'Administración',
    pregunta: '¿Cuáles son las 4 funciones de la administración?',
    respuesta: 'Planificar, organizar, dirigir y controlar (ciclo administrativo clásico de Fayol).',
  },
  {
    curso: 'Administración',
    pregunta: '¿Qué es un análisis FODA?',
    respuesta: 'Es una herramienta estratégica que identifica Fortalezas, Oportunidades, Debilidades y Amenazas de una organización o proyecto.',
  },
  {
    curso: 'Administración',
    pregunta: '¿Qué es un KPI?',
    respuesta: 'Key Performance Indicator: indicador cuantificable que mide el desempeño de un proceso o estrategia. Ejemplos: tasa de conversión, NPS, margen operativo.',
  },
  {
    curso: 'Administración',
    pregunta: '¿Qué es el flujo de caja y por qué es importante?',
    respuesta: 'Es el registro de entradas y salidas de efectivo en un periodo. Es crítico para asegurar la liquidez de la empresa, incluso si el estado de resultados muestra utilidades.',
  },
  {
    curso: 'Administración',
    pregunta: '¿Qué es el balanced scorecard?',
    respuesta: 'Es una herramienta de gestión que traduce la estrategia en objetivos e indicadores en 4 perspectivas: financiera, del cliente, procesos internos, aprendizaje y crecimiento.',
  },
  {
    curso: 'Administración',
    pregunta: '¿Qué es un organigrama?',
    respuesta: 'Es la representación gráfica de la estructura jerárquica y funcional de una organización: áreas, cargos y líneas de autoridad.',
  },
  {
    curso: 'Administración',
    pregunta: '¿Qué diferencia hay entre utilidad bruta y utilidad neta?',
    respuesta: 'La utilidad bruta = ventas - costo de ventas. La utilidad neta = utilidad bruta - gastos operativos, financieros e impuestos. La neta es lo que efectivamente queda al dueño.',
  },
];

export function getFlashcardsByCurso(curso: string, n: number): FlashcardSeed[] {
  const filtered = FLASHCARD_BANK.filter(
    (c) => c.curso.toLowerCase() === curso.toLowerCase(),
  );
  if (filtered.length === 0) {
    return FLASHCARD_BANK.slice(0, n);
  }
  const out: FlashcardSeed[] = [];
  for (let i = 0; out.length < n; i++) {
    out.push(filtered[i % filtered.length]);
  }
  return out;
}
