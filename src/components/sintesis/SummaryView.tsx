import type { Summary } from '@/types/document';

function renderMarkdown(md: string) {
  // Render ligero: procesa h2, h3, listas, negritas, blockquote, párrafos.
  const lines = md.split('\n');
  const out: React.ReactNode[] = [];
  let listBuffer: string[] = [];
  let listType: 'ul' | 'ol' | null = null;

  const flushList = (key: string) => {
    if (listBuffer.length === 0) return;
    if (listType === 'ul') {
      out.push(
        <ul key={`ul-${key}`} className="list-disc pl-5 my-2">
          {listBuffer.map((it, i) => (
            <li key={i} dangerouslySetInnerHTML={{ __html: inline(it) }} />
          ))}
        </ul>,
      );
    } else {
      out.push(
        <ol key={`ol-${key}`} className="list-decimal pl-5 my-2">
          {listBuffer.map((it, i) => (
            <li key={i} dangerouslySetInnerHTML={{ __html: inline(it) }} />
          ))}
        </ol>,
      );
    }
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
      flushList(`b${idx}`);
      out.push(
        <h2 key={idx} className="text-xl font-bold text-ink-900 mt-4 mb-2">
          {line.replace('## ', '')}
        </h2>,
      );
    } else if (line.startsWith('### ')) {
      flushList(`b${idx}`);
      out.push(
        <h3 key={idx} className="text-lg font-semibold text-ink-900 mt-3 mb-1">
          {line.replace('### ', '')}
        </h3>,
      );
    } else if (line.startsWith('> ')) {
      flushList(`b${idx}`);
      out.push(
        <blockquote
          key={idx}
          className="border-l-4 border-brand-300 pl-3 italic text-ink-600 my-2"
        >
          {line.replace('> ', '')}
        </blockquote>,
      );
    } else if (/^\d+\.\s+/.test(line)) {
      if (listType !== 'ol') flushList(`b${idx}`);
      listType = 'ol';
      listBuffer.push(line.replace(/^\d+\.\s+/, ''));
    } else if (line.startsWith('- ')) {
      if (listType !== 'ul') flushList(`b${idx}`);
      listType = 'ul';
      listBuffer.push(line.replace(/^-\s+/, ''));
    } else if (line.trim() === '') {
      flushList(`b${idx}`);
    } else {
      flushList(`b${idx}`);
      out.push(
        <p
          key={idx}
          className="my-2 text-sm text-ink-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: inline(line) }}
        />,
      );
    }
  });
  flushList('end');
  return out;
}

export function SummaryView({ summary }: { summary: Summary }) {
  return (
    <div className="card-padded space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-ink-900">Resumen generado</h3>
        <p className="text-xs text-ink-500">
          {new Date(summary.fechaGenerado).toLocaleString('es-PE')}
        </p>
      </div>
      <div className="markdown">{renderMarkdown(summary.contenidoMarkdown)}</div>
      <div>
        <h4 className="text-sm font-semibold text-ink-900 mb-2">Puntos clave</h4>
        <ul className="space-y-1.5">
          {summary.puntosClave.map((p, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-ink-700">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-600 shrink-0" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
