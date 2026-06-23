import { create } from 'zustand';
import type { DocumentFile, Summary } from '@/types/document';
import type { Flashcard } from '@/types/flashcard';
import {
  uploadDocument,
  generateSummary,
  generateFlashcards,
  reviewFlashcard,
  type UploadInput,
} from '@/services/documentService';
import { SEED_DOCUMENTS } from '@/mocks/documents.mock';
import type { Calidad } from '@/lib/spacedRepetition';

interface DocumentState {
  documents: DocumentFile[];
  summaries: Record<string, Summary>;
  flashcardsByDoc: Record<string, Flashcard[]>;
  loading: boolean;
  error: string | null;
  uploadDocument: (file: UploadInput) => Promise<DocumentFile | null>;
  generateSummary: (documentId: string, curso: string) => Promise<void>;
  generateFlashcards: (documentId: string, curso: string) => Promise<void>;
  reviewCard: (documentId: string, cardId: string, calidad: Calidad) => Promise<void>;
  syncSeed: () => void;
}

export const useDocumentStore = create<DocumentState>((set, get) => ({
  documents: SEED_DOCUMENTS,
  summaries: {},
  flashcardsByDoc: {},
  loading: false,
  error: null,
  syncSeed: () => {
    // Vuelve a sembrar documentos de ejemplo (util al login).
    if (get().documents.length === 0) {
      set({ documents: SEED_DOCUMENTS });
    }
  },
  uploadDocument: async (file) => {
    set({ loading: true, error: null });
    try {
      const doc = await uploadDocument(file);
      set((s) => ({ documents: [doc, ...s.documents], loading: false }));
      return doc;
    } catch (e) {
      set({ error: (e as Error).message, loading: false });
      return null;
    }
  },
  generateSummary: async (documentId, curso) => {
    set({ loading: true, error: null });
    try {
      const summary = await generateSummary(documentId, curso);
      set((s) => ({
        summaries: { ...s.summaries, [documentId]: summary },
        documents: s.documents.map((d) =>
          d.id === documentId ? { ...d, estado: 'listo' } : d,
        ),
        loading: false,
      }));
    } catch (e) {
      set({ error: (e as Error).message, loading: false });
    }
  },
  generateFlashcards: async (documentId, curso) => {
    set({ loading: true, error: null });
    try {
      const cards = await generateFlashcards(documentId, curso);
      set((s) => ({
        flashcardsByDoc: { ...s.flashcardsByDoc, [documentId]: cards },
        loading: false,
      }));
    } catch (e) {
      set({ error: (e as Error).message, loading: false });
    }
  },
  reviewCard: async (documentId, cardId, calidad) => {
    try {
      const list = get().flashcardsByDoc[documentId] ?? [];
      const card = list.find((c) => c.id === cardId);
      if (!card) return;
      const updated = await reviewFlashcard(card, calidad);
      set((s) => ({
        flashcardsByDoc: {
          ...s.flashcardsByDoc,
          [documentId]: list.map((c) => (c.id === cardId ? updated : c)),
        },
      }));
    } catch (e) {
      set({ error: (e as Error).message });
    }
  },
}));
