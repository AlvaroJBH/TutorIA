# TutorIA — Prototipo Frontend

Asistente académico inteligente para el **IESTP Huaycán**. Este es un **prototipo 100% frontend** (sin backend real, sin conexión a LLMs, sin base de datos). Toda la “inteligencia artificial” se simula con lógica determinística y datos hardcodeados para fines de demostración y validación de UX.

## Stack

- React 18 + Vite + TypeScript
- TailwindCSS con paleta institucional (`brand` azul `#1E40AF`, acentos `alert.high` `#DC2626`, `alert.medium` `#D97706`, `alert.low` `#16A34A`)
- Zustand (+ `persist` para sesión de autenticación en `localStorage` con clave `tutoria-auth`)
- React Router v6 con guards de rol (estudiante / tutor)
- `lucide-react` (iconos), `recharts` (gráficos), `date-fns` (repetición espaciada), `react-hook-form` + `zod` (formularios), `uuid` (IDs)

## Cómo correr el proyecto

```bash
npm install
npm run dev          # http://127.0.0.1:5173
```

Build de producción:

```bash
npm run build
npm run preview
```

## Usuarios de prueba

La pantalla de login los muestra como botones de acceso rápido:

**Estudiantes** (rol `estudiante`):
- `lucia.vargas@iestphuaycan.edu.pe` — Lucía Vargas (ciclo 3)
- `carlos.mendoza@iestphuaycan.edu.pe` — Carlos Mendoza (ciclo 4)
- `maria.lopez@iestphuaycan.edu.pe` — María López (ciclo 2)

**Tutores** (rol `tutor`):
- `rosa.cabrera@iestphuaycan.edu.pe` — Dra. Rosa Cabrera
- `luis.tavara@iestphuaycan.edu.pe` — Mg. Luis Távara

> No se valida contraseña. Es un prototipo.

## Estructura de carpetas

```
src/
  types/          # interfaces User, Document, Flashcard, Chat, Alert, Matching, Progress
  mocks/          # datos seed (estudiantes, plantillas, flashcards, keywords, intents, documentos)
  services/       # capa async con setTimeout (simula latencia). Reemplazable por API real
  store/          # stores Zustand (auth con persist, documents, chat, alerts, matching, progress)
  lib/            # lógica pura (spacedRepetition SM-2, matchScore, textNormalize)
  components/
    layout/       # AppLayout, Sidebar (responsive), Navbar
    ui/           # Card, Badge, Button, LoadingSpinner, EmptyState
    sintesis/     # DocumentUploader, DocumentList, SummaryView, FlashcardView
    chat/         # ChatWindow, ChatBubble, ChatInput
    alertas/      # AlertTable, AlertBadgeSeverity
    redes/        # ProfileForm, MatchCard, GroupCard
    dashboard/    # StatCard, ProgressChart
  pages/          # Login, Dashboard, Sintesis, FlashcardsStudy, Chat, Alertas, RedesApoyo, Perfil
  router.tsx      # rutas + RequireAuth con guard por rol
```

## Funcionalidades

| Módulo | Comportamiento |
|---|---|
| **Síntesis** | Sube PDF/PPT (drag&drop), genera resumen determinístico según `cursoAsociado` y 6-8 flashcards técnicas del banco mock. |
| **Flashcards (SM-2)** | Tarjeta flip. Botones `Otra vez / Difícil / Bien / Fácil` aplican el algoritmo SM-2 simplificado (`lib/spacedRepetition.ts`) y recalculan `intervalo`, `factorFacilidad`, `proximaRevision` y `estado`. |
| **Chat IA** | Intenciones hardcodeadas (saludo, horario, nota, técnicas, agradecimiento, riesgo). Detección de riesgo por keywords normalizadas → crea alerta automáticamente. Mensaje de sistema discreto cuando hay notificación a tutoría. |
| **Alertas** | Solo accesible para rol `tutor`. Tabla con filtros por estado/severidad y cambio de estado (pendiente / en_seguimiento / atendida). |
| **Redes de Apoyo** | Perfil con horarios e intereses. Match por score (60% horarios, 40% intereses). Botón “Formar grupo” crea un `StudyGroup` y lo muestra en “Mis grupos”. |
| **Dashboard** | Vista diferenciada por rol. Estudiante: KPIs + gráfico de progreso semanal. Tutor: KPIs de alertas + listado reciente. |

## Puntos `TODO-INTEGRACION-REAL`

Cada función simulada en `src/services/*.ts` está marcada con un comentario `// TODO-INTEGRACION-REAL:` que indica qué API real la reemplazaría. Lista resumen:

| Capa actual | Servicio / función | Integración real pendiente |
|---|---|---|
| `services/authService.ts` → `login(email)` | Auth mock que devuelve un usuario del set hardcodeado. | **IdP real** (Auth0, Firebase Auth, AWS Cognito) + endpoint backend que valide credenciales contra la base de datos del IESTP. JWT en headers. |
| `services/documentService.ts` → `uploadDocument()` | Crea un registro local; no sube bytes. | **Almacenamiento de objetos**: AWS S3, Azure Blob Storage o Google Cloud Storage con pre-signed URL. Multipart upload para archivos > 5 MB. |
| `services/documentService.ts` → `generateSummary()` | Selecciona plantilla según `cursoAsociado`. | **LLM**: OpenAI GPT-4o, Google Gemini 1.5 Pro, Anthropic Claude 3.5. Pipeline: parsear PDF/PPT (pdfjs, mammoth) → prompt con chunking → resumen estructurado. |
| `services/documentService.ts` → `generateFlashcards()` | Toma 6-8 cards del banco mock filtradas por curso. | **LLM** con prompt específico para generar preguntas/respuestas en formato JSON validado con Zod. |
| `services/documentService.ts` → `reviewFlashcard()` | Implementa SM-2 localmente. | Mover a backend si se quiere sincronizar el avance entre dispositivos. |
| `services/chatService.ts` → `sendMessage()` | Intents hardcodeados + random pick. | **LLM conversacional** con detección de intención (function calling o classifier). Sugeridos: OpenAI Assistants API, Gemini Chat, o un RAG sobre la base de conocimiento institucional. |
| `services/chatService.ts` → detección de riesgo | Matching por keywords. | **Modelo de clasificación de riesgo** (fine-tuned BERT, o Azure AI Content Safety). Lista de keywords hardcodeada debe reemplazarse por dataset anotado. |
| `services/alertService.ts` → `createAlert()` | Guarda en array en memoria. | **Base de datos relacional** (PostgreSQL/MySQL) + webhook a CRM del equipo de bienestar (Hubspot, Salesforce, Freshdesk). |
| `services/matchingService.ts` → `findMatches()` | Cálculo de intersección + score en frontend. | **Backend de recomendaciones** (filtrado colaborativo, embeddings con sentence-transformers, o AWS Personalize). |
| `services/progressService.ts` → `getStudentProgress()` | Calcula KPIs desde el estado en memoria. | **Módulo de analítica del backend** (Postgres + API GraphQL/REST) con series temporales reales y eventos del estudiante. |
| Mocks en `src/mocks/*.ts` | Datos seed en código. | Migrar a una base de datos real y servir vía API. Quitar antes de salir de prototipo. |

## Decisiones técnicas relevantes

- **Persistencia selectiva**: solo `useAuthStore` usa `persist` (clave `tutoria-auth`). Los demás stores viven en memoria de sesión para simplificar el reset entre pruebas.
- **Capas independientes**: ningún componente importa `mocks/` directamente. Todos consumen `services/`, lo que permite reemplazar la simulación por una API real sin tocar UI ni stores.
- **Spaced repetition SM-2 simplificado** (`src/lib/spacedRepetition.ts`): `calidad < 3` resetea repeticiones; en `calidad >= 3`, intervalos 1 → 6 → `intervalo * ease`. Factor de facilidad mínimo 1.3.
- **Detección de riesgo**: normalización NFD + lowercase + `String.includes()`. Sin librerías externas de sentiment.
- **Routing con guards**: `RequireAuth` valida sesión y rol por ruta. `/alertas` es solo tutor; `/sintesis`, `/chat`, `/redes-apoyo` son solo estudiante.
- **Responsive**: sidebar colapsable a menú hamburguesa en mobile (`< lg`). Grid de KPIs pasa de 4 columnas a 2 en mobile.

## Checklist de aceptación

- [x] `npm run build` compila sin errores TypeScript.
- [x] Login funciona con usuarios mock (estudiante y tutor) y persiste sesión.
- [x] Subir documento genera resumen y flashcards con loading visible.
- [x] Calificar flashcards actualiza `proximaRevision` / `estado` (SM-2).
- [x] Mensajes de riesgo en chat → alerta visible en `/alertas` (rol tutor).
- [x] Mensajes neutros → respuesta coherente por intención (no solo fallback).
- [x] `/alertas` permite cambiar estado y se refleja en el store.
- [x] `/redes-apoyo` devuelve matches ordenados por score y permite crear grupos.
- [x] Dashboard refleja datos reales del estado de los demás stores.
- [x] Diseño responsive mobile + desktop.
- [x] README completo con TODOs de integración.

## Próximos pasos sugeridos

1. Conectar Auth0 / Firebase Auth y eliminar `login` mock.
2. Crear un backend Node/Express + Postgres (o Supabase) con las mismas rutas que la capa `services/`.
3. Integrar OpenAI Assistants para `generateSummary`, `generateFlashcards` y `sendMessage`.
4. Migrar el upload a S3 con pre-signed URL.
5. Reemplazar el detector de riesgo por un modelo de clasificación entrenado con datos reales del IESTP.
6. Añadir notificaciones push (Web Push API) cuando un tutor atiende una alerta.
7. Internacionalizar a quechua (audiencia del IESTP).
