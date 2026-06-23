import type { Summary } from '@/types/document';

interface SummaryTemplate {
  curso: string;
  contenidoMarkdown: string;
  puntosClave: string[];
}

export const SUMMARY_TEMPLATES: SummaryTemplate[] = [
  {
    curso: 'Electrónica Industrial',
    contenidoMarkdown: `## Electrónica Industrial — Introducción

La **electrónica industrial** estudia los componentes, circuitos y sistemas electrónicos aplicados al control y automatización de procesos productivos. Comprende el uso de semiconductores de potencia, sensores, actuadores y controladores lógicos programables (PLC).

### Temas principales

1. **Componentes de potencia**: tiristores (SCR), triacs, MOSFETs e IGBTs.
2. **Rectificación y conversión**: rectificadores monofásicos y trifásicos, choppers PWM.
3. **Control de motores**: variadores de frecuencia (VFD), arranque suave.
4. **Sensores y transductores**: de temperatura, presión, nivel y proximidad.
5. **PLCs y HMI**: lógica ladder, programación de entradas/salidas, interfaces hombre-máquina.

### Aplicaciones

- Control de velocidad de motores de inducción.
- Sistemas de calentamiento industrial.
- Automatización de líneas de producción.
- Protección eléctrica de equipos.`,
    puntosClave: [
      'Los tiristores y triacs son la base del control de potencia en AC.',
      'El VFD permite variar la velocidad del motor asíncrono trifásico.',
      'Los PLC ejecutan lógica ladder con entradas y salidas discretas/analógicas.',
      'Los sensores convierten magnitudes físicas en señales eléctricas utilizables.',
      'La conversión AC-DC-DC-AC es clave en variadores y UPS industriales.',
    ],
  },
  {
    curso: 'Mecatrónica',
    contenidoMarkdown: `## Mecatrónica — Integración de sistemas

La **mecatrónica** integra mecánica, electrónica, informática y control para diseñar sistemas inteligentes. Un sistema mecatrónico combina componentes físicos (mecanismos, actuadores) con procesamiento digital y algoritmos de control.

### Subsistemas

1. **Mecánica**: estructuras, transmisiones, kinematics.
2. **Electrónica**: microcontroladores, drivers, sensores.
3. **Control**: PID, control difuso, lógica de estados.
4. **Software**: firmware embebido, ROS, visión artificial.

### Ejemplos clásicos

- Brazos robóticos de 6 grados de libertad.
- Drones de cuatro hélices (quadcopters).
- Impresoras 3D de tipo cartesiano.
- Vehículos autónomos (AGV) en plantas industriales.

### Competencias

- Modelado dinámico con ecuaciones de Lagrange.
- Simulación en MATLAB/Simulink.
- Programación de microcontroladores (STM32, ESP32, Arduino).`,
    puntosClave: [
      'La mecatrónica une mecánica, electrónica, control y software.',
      'El control PID es el algoritmo más usado en la industria.',
      'ROS es el estándar para robots móviles y manipuladores.',
      'Un quadcopter se estabiliza con IMU + control PID en cascada.',
      'Simulink permite simular el sistema completo antes del prototipado.',
    ],
  },
  {
    curso: 'Computación e Informática',
    contenidoMarkdown: `## Computación e Informática — Fundamentos

La carrera de **Computación e Informática** forma técnicos capaces de desarrollar software, administrar redes y gestionar bases de datos. Los cursos cubren desde la lógica de programación hasta el despliegue de aplicaciones web y móviles.

### Áreas de formación

1. **Programación**: Python, Java, JavaScript, C#.
2. **Estructuras de datos**: listas, pilas, colas, árboles, grafos.
3. **Bases de datos**: SQL, modelo relacional, normalización.
4. **Redes**: TCP/IP, subnetting, servicios (DNS, DHCP, HTTP).
5. **Desarrollo web**: HTML, CSS, React, Node.js, REST APIs.

### Perfil del egresado

- Desarrolla aplicaciones con buenas prácticas.
- Diseña y consulta bases de datos relacionales.
- Configura y mantiene redes LAN.
- Documenta y versiona su código con Git.`,
    puntosClave: [
      'Una lista enlazada permite inserciones O(1) en cabeza.',
      'La normalización 3FN elimina dependencias transitivas.',
      'TCP garantiza entrega ordenada; UDP no garantiza nada.',
      'React usa un Virtual DOM para minimizar operaciones en el DOM real.',
      'Una API REST usa verbos HTTP y devuelve JSON/XML.',
    ],
  },
  {
    curso: 'Administración',
    contenidoMarkdown: `## Administración — Principios y procesos

La **administración** es la disciplina de planificar, organizar, dirigir y controlar los recursos de una organización para alcanzar objetivos con eficiencia. Aplica a empresas industriales, comerciales y de servicios.

### Funciones administrativas

1. **Planeamiento**: misión, visión, objetivos estratégicos.
2. **Organización**: organigramas, manuales de funciones.
3. **Dirección**: liderazgo, motivación, comunicación.
4. **Control**: indicadores KPI, balanced scorecard.

### Herramientas de gestión

- **Diagrama de Gantt** para cronogramas de proyectos.
- **Flujo de caja** para liquidez.
- **Estado de resultados** para medir utilidad.
- **FODA** para análisis estratégico.`,
    puntosClave: [
      'Las 4 funciones de la administración son planificar, organizar, dirigir y controlar.',
      'El FODA identifica Fortalezas, Oportunidades, Debilidades y Amenazas.',
      'El flujo de caja muestra entradas y salidas en un periodo.',
      'Un KPI es un indicador cuantificable de desempeño.',
      'El balanced scorecard traduce la estrategia en métricas operativas.',
    ],
  },
];

export const GENERIC_SUMMARY: SummaryTemplate = {
  curso: 'Genérico',
  contenidoMarkdown: `## Resumen del documento

Este documento presenta los **conceptos fundamentales** del tema cargado. A continuación, una síntesis estructural de los puntos clave:

1. Introducción al tema y contexto académico.
2. Definición de los términos principales.
3. Explicación de los procesos o procedimientos asociados.
4. Ejemplos de aplicación.
5. Conclusiones y referencias.

> **Nota**: en producción, este bloque se generaría a partir del contenido real del PDF/PPT usando un modelo de lenguaje (LLM). En el prototipo se utiliza una plantilla determinística.`,
  puntosClave: [
    'Identificar los objetivos del documento.',
    'Reconocer los conceptos clave.',
    'Aplicar los procedimientos descritos.',
    'Relacionar el tema con casos prácticos.',
  ],
};

export function pickTemplate(curso: string): SummaryTemplate {
  const found = SUMMARY_TEMPLATES.find(
    (t) => t.curso.toLowerCase() === curso.toLowerCase(),
  );
  return found ?? GENERIC_SUMMARY;
}

export function buildSummaryFromTemplate(
  documentId: string,
  template: SummaryTemplate,
): Summary {
  return {
    id: `sum-${documentId}`,
    documentId,
    contenidoMarkdown: template.contenidoMarkdown,
    puntosClave: template.puntosClave,
    fechaGenerado: new Date().toISOString(),
  };
}
