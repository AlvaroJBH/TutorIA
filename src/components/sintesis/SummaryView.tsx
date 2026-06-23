import { FileText, Clock, BookOpen, Tag } from 'lucide-react';
import type { Summary } from '@/types/document';
import { Card, CardHeader } from '@/components/ui/Card';

function renderMarkdown(md: string) {
  const lines = md.split('\n');
  const out: React.ReactNode[] = [];
  let listBuffer: string[] = [];
  let listType: 'ul' | 'ol' | null = null;
  const key = (i: number) => `n${i}`;

  const flushList = (k: string) => {
    if (listBuffer.length === 0) return;
    const Tag = listType === 'ol' ? 'ol' : 'ul';
    out.push(
      <Tag
        key={`${Tag}-${k}`}
        className={listType === 'ol' ? 'list-decimal pl-5 my-2' : 'list-disc pl-5 my-2'}
      >
        {listBuffer.map((it, i) => (
          <li key={`${k}-${i}`} dangerouslySetInnerHTML={{ __html: inline(it) }} />
        ))}
      </Tag>,
    );
    listBuffer = [];
    listType = null;
  };

  const inline = (s: string) =>
    s
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`(.+?)`/g, '<code>$1</code>');

  lines.forEach((raw, idx) => {
    const line = raw.trimEnd();
    if (line.startsWith('## ')) {
      flushList(key(idx));
      out.push(<h2 key={idx}>{line.slice(3)}</h2>);
    } else if (line.startsWith('### ')) {
      flushList(key(idx));
      out.push(<h3 key={idx}>{line.slice(4)}</h3>);
    } else if (line.startsWith('> ')) {
      flushList(key(idx));
      out.push(<blockquote key={idx}>{line.slice(2)}</blockquote>);
    } else if (/^\d+\.\s+/.test(line)) {
      if (listType !== 'ol') flushList(key(idx));
      listType = 'ol';
      listBuffer.push(line.replace(/^\d+\.\s+/, ''));
    } else if (line.startsWith('- ')) {
      if (listType !== 'ul') flushList(key(idx));
      listType = 'ul';
      listBuffer.push(line.slice(2));
    } else if (line.trim() === '') {
      flushList(key(idx));
    } else {
      flushList(key(idx));
      out.push(<p key={idx} dangerouslySetInnerHTML={{ __html: inline(line) }} />);
    }
  });
  flushList('end');
  return out;
}

export function SummaryView({ summary }: { summary: Summary }) {
  return (
    <Card padded accent="iris" reveal>
      <CardHeader
        eyebrow="Resumen generado"
        title={
          <span className="inline-flex items-center gap-2">
            <BookOpen size={18} className="text-iris-600" strokeWidth={1.75} />
            Síntesis del documento
          </span>
        }
        subtitle={
          <span className="inline-flex items-center gap-1 font-mono text-[11px]">
            <Clock size={11} />
            {new Date(summary.fechaGenerado).toLocaleString('es-PE', {
              day: '2-digit',
              month: 'short',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>
        }
      />

      <div className="prose-tutoria">{renderMarkdown(summary.contenidoMarkdown)}</div>

      {summary.puntosClave.length > 0 && (
        <section className="mt-6 border-t border-ink-line/60 pt-5">
          <h4 className="eyebrow mb-3 inline-flex items-center gap-1.5">
            <Tag size={11} /> Puntos clave
          </h4>
          <ul className="space-y-2">
            {summary.puntosClave.map((p, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 text-sm text-ink leading-relaxed"
              >
                <span
                  aria-hidden
                  className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-iris-500"
                />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </Card>
  );
}
