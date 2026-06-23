export type DocumentTipo = 'pdf' | 'ppt';
export type DocumentEstado = 'subido' | 'procesando' | 'listo';

export interface DocumentFile {
  id: string;
  nombre: string;
  tipo: DocumentTipo;
  tamanioKB: number;
  fechaSubida: string;
  estado: DocumentEstado;
  cursoAsociado: string;
}

export interface Summary {
  id: string;
  documentId: string;
  contenidoMarkdown: string;
  puntosClave: string[];
  fechaGenerado: string;
}
