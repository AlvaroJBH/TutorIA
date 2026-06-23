import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FileText,
  Layers,
  AlertTriangle,
  Users,
  GraduationCap,
  ArrowUpRight,
  ShieldAlert,
} from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { Card, CardHeader } from '@/components/ui/Card';
import { StatCard } from '@/components/ui/StatCard';
import { ProgressChart } from '@/components/dashboard/ProgressChart';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { PageHeader } from '@/components/ui/PageHeader';
import { useAuthStore } from '@/store/useAuthStore';
import { useDocumentStore } from '@/store/useDocumentStore';
import { useAlertStore } from '@/store/useAlertStore';
import { useMatchingStore } from '@/store/useMatchingStore';
import { useProgressStore } from '@/store/useProgressStore';

export function DashboardPage() {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const documents = useDocumentStore((s) => s.documents);
  const fetchAlerts = useAlertStore((s) => s.fetchAlerts);
  const alerts = useAlertStore((s) => s.alerts);
  const myGroups = useMatchingStore((s) => s.myGroups);
  const stats = useProgressStore((s) => s.stats);
  const fetchStats = useProgressStore((s) => s.fetchStats);
  const loading = useProgressStore((s) => s.loading);

  useEffect(() => {
    fetchAlerts();
  }, [fetchAlerts]);

  useEffect(() => {
    if (user) fetchStats(user.id);
  }, [user, fetchStats, documents, alerts, myGroups]);

  if (!user) return null;
  const isTutor = user.role === 'tutor';
  const firstName = user.nombre.split(' ')[0];
  const greeting =
    new Date().getHours() < 12
      ? 'Buenos días'
      : new Date().getHours() < 19
        ? 'Buenas tardes'
        : 'Buenas noches';

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={`${greeting} · ${isTutor ? 'Panel de tutor' : 'Tu avance'}`}
        title={
          isTutor ? (
            <>
              Hola,{' '}
              <span className="font-serif italic text-iris-700">
                {firstName}
              </span>
              .
            </>
          ) : (
            <>
              Hola,{' '}
              <span className="font-serif italic text-iris-700">
                {firstName}
              </span>{' '}
              👋
            </>
          )
        }
        description={
          isTutor
            ? 'Aquí tienes un resumen de la actividad reciente de tus estudiantes.'
            : 'Este es tu avance académico de la última semana.'
        }
        actions={
          isTutor ? (
            <Button
              variant="iris"
              rightIcon={<ArrowUpRight size={15} />}
              onClick={() => navigate('/alertas')}
            >
              Ver alertas
            </Button>
          ) : (
            <Button
              variant="primary"
              rightIcon={<ArrowUpRight size={15} />}
              onClick={() => navigate('/sintesis')}
            >
              Subir documento
            </Button>
          )
        }
      />

      {loading || !stats ? (
        <Card padded>
          <div className="flex items-center gap-3 py-6">
            <LoadingSpinner label="Calculando indicadores…" />
          </div>
        </Card>
      ) : isTutor ? (
        <TutorView />
      ) : (
        <StudentView stats={stats} />
      )}
    </div>
  );
}

function StudentView({
  stats,
}: {
  stats: NonNullable<ReturnType<typeof useProgressStore.getState>['stats']>;
}) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="animate-fade-up" style={{ animationDelay: '0ms' }}>
          <StatCard
            label="Documentos"
            value={stats.documentosProcesados}
            hint="procesados con IA"
            icon={FileText}
            emphasis="iris"
          />
        </div>
        <div className="animate-fade-up" style={{ animationDelay: '60ms' }}>
          <StatCard
            label="Flashcards"
            value={`${stats.flashcardsDominadas}/${stats.flashcardsTotal}`}
            hint={`${stats.flashcardsTotal ? Math.round((stats.flashcardsDominadas / stats.flashcardsTotal) * 100) : 0}% dominadas`}
            icon={GraduationCap}
            emphasis="sage"
            featured
          />
        </div>
        <div className="animate-fade-up" style={{ animationDelay: '120ms' }}>
          <StatCard
            label="Mis alertas"
            value={stats.alertasPropias}
            hint="derivadas a tutoría"
            icon={AlertTriangle}
            emphasis="default"
          />
        </div>
        <div className="animate-fade-up" style={{ animationDelay: '180ms' }}>
          <StatCard
            label="Grupos"
            value={stats.gruposActivos}
            hint="redes de apoyo"
            icon={Users}
            emphasis="dusk"
          />
        </div>
      </div>

      <Card padded reveal delay={240}>
        <CardHeader
          eyebrow="Tendencia"
          title="Progreso semanal"
          subtitle="Flashcards repasadas en las últimas 6 semanas"
        />
        <ProgressChart data={stats.historialSemanal} />
      </Card>
    </div>
  );
}

function TutorView() {
  const alerts = useAlertStore((s) => s.alerts);
  const pending = alerts.filter((a) => a.estado === 'pendiente');
  const tracking = alerts.filter((a) => a.estado === 'en_seguimiento');
  const attended = alerts.filter((a) => a.estado === 'atendida');
  const high = alerts.filter((a) => a.severidad === 'alto');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="animate-fade-up" style={{ animationDelay: '0ms' }}>
          <StatCard
            label="Pendientes"
            value={pending.length}
            hint="requieren atención"
            icon={AlertTriangle}
            emphasis="risk"
            featured={high.length > 0}
          />
        </div>
        <div className="animate-fade-up" style={{ animationDelay: '60ms' }}>
          <StatCard
            label="En seguimiento"
            value={tracking.length}
            hint="acompañamiento activo"
            icon={Layers}
            emphasis="iris"
          />
        </div>
        <div className="animate-fade-up" style={{ animationDelay: '120ms' }}>
          <StatCard
            label="Atendidas"
            value={attended.length}
            hint="cerradas por el equipo"
            icon={Users}
            emphasis="sage"
          />
        </div>
        <div className="animate-fade-up" style={{ animationDelay: '180ms' }}>
          <StatCard
            label="Severidad alta"
            value={high.length}
            hint="casos prioritarios"
            icon={ShieldAlert}
            emphasis="risk"
          />
        </div>
      </div>

      <Card padded reveal delay={240}>
        <CardHeader
          eyebrow="Últimas detecciones"
          title="Alertas recientes"
          subtitle="Notificaciones generadas automáticamente por el chat IA"
          action={
            <Badge variant="outline">{alerts.length} total</Badge>
          }
        />
        {alerts.length === 0 ? (
          <EmptyState
            title="Aún no hay alertas"
            description="Las alertas aparecerán cuando los estudiantes escriban mensajes con palabras de riesgo en el chat."
            icon={<ShieldAlert size={20} strokeWidth={1.5} />}
            tone="sage"
          />
        ) : (
          <ul className="space-y-3">
            {alerts.slice(0, 5).map((a, i) => {
              const variant =
                a.severidad === 'alto'
                  ? 'high'
                  : a.severidad === 'medio'
                    ? 'medium'
                    : 'low';
              return (
                <li
                  key={a.id}
                  className="group flex items-start gap-3 rounded-lg border border-transparent p-3 transition-colors hover:border-ink-line hover:bg-paper-deep/50 animate-fade-up"
                  style={{ animationDelay: `${300 + i * 60}ms` }}
                >
                  <Avatar name={a.studentNombre} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-ink">
                        {a.studentNombre}
                      </p>
                      <Badge variant={variant} dot>
                        {a.severidad}
                      </Badge>
                    </div>
                    <p className="mt-1 line-clamp-1 text-sm text-ink-muted">
                      “{a.mensajeOrigen}”
                    </p>
                    <p className="mt-1.5 font-mono text-[10px] text-ink-faint">
                      {format(parseISO(a.fecha), "d 'de' MMM · HH:mm", { locale: es })}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-ink-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                    aria-hidden
                  />
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </div>
  );
}
