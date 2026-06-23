import type { DocumentFile } from '@/types/document';

const now = new Date();
const daysAgo = (n: number) =>
  new Date(now.getTime() - n * 24 * 60 * 60 * 1000).toISOString();

export const SEED_DOCUMENTS: DocumentFile[] = [
  {
    id: 'doc-001',
    nombre: 'Introduccion_Electronica_Industrial.pdf',
    tipo: 'pdf',
    tamanioKB: 2480,
    fechaSubida: daysAgo(2),
    estado: 'listo',
    cursoAsociado: 'Electrónica Industrial',
  },
  {
    id: 'doc-002',
    nombre: 'Controladores_PID_Mecatronica.ppt',
    tipo: 'ppt',
    tamanioKB: 3120,
    fechaSubida: daysAgo(4),
    estado: 'listo',
    cursoAsociado: 'Mecatrónica',
  },
  {
    id: 'doc-003',
    nombre: 'Estructuras_de_Datos_Arboles.pdf',
    tipo: 'pdf',
    tamanioKB: 1890,
    fechaSubida: daysAgo(1),
    estado: 'listo',
    cursoAsociado: 'Computación e Informática',
  },
  {
    id: 'doc-004',
    nombre: 'Administracion_FODA_Casos.ppt',
    tipo: 'ppt',
    tamanioKB: 1540,
    fechaSubida: daysAgo(6),
    estado: 'listo',
    cursoAsociado: 'Administración',
  },
];
