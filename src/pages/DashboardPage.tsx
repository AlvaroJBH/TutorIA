import { useEffect } from 'react';
import {
  FileText,
  Layers,
  AlertTriangle,
  Users,
  GraduationCap,
} from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Card';
import { StatCard } from '@/components/dashboard/StatCard';
import { ProgressChart } from '@/components/dashboard/ProgressChart';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { Badge } from '@/components/ui/Badge';
import { useAuthStore } from '@/store/useAuthStore';
import { useDocumentStore } from '@/store/useDocumentStore';
import { useAlertStore } from '@/store/useAlertStore';
import { useMatchingStore } from '@/store/useMatchingStore';
import { useProgressStore } from '@/store/useProgressStore';
import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';

export function DashboardPage() {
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

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">
          ¡Hola, {user.nombre.split(' ')[0]}! 👋
        </h1>
        <p className="text-sm text-ink-500 mt-1">
          {isTutor
            ? 'Aquí tienes un resumen de la actividad reciente de tus estudiantes.'
            : 'Este es tu avance académico de la última semana.'}
        </p>
      </div>

      {loading || !stats ? (
        <Card padded>
          <LoadingSpinner label="Calculando indicadores..." />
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
    <>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Documentos"
          value={stats.documentosProcesados}
          hint="procesados con IA"
          icon={FileText}
        />
        <StatCard
          label="Flashcards dominadas"
          value={`${stats.flashcardsDominadas}/${stats.flashcardsTotal}`}
          hint={`${stats.flashcardsTotal ? Math.round((stats.flashcardsDominadas / stats.flashcardsTotal) * 100) : 0}% del total`}
          icon={GraduationCap}
          iconColor="text-green-700"
          iconBg="bg-green-50"
        />
        <StatCard
          label="Mis alertas"
          value={stats.alertasPropias}
          hint="derivadas a tutoría"
          icon={AlertTriangle}
          iconColor="text-amber-700"
          iconBg="bg-amber-50"
        />
        <StatCard
          label="Grupos activos"
          value={stats.gruposActivos}
          hint="redes de apoyo"
          icon={Users}
          iconColor="text-violet-700"
          iconBg="bg-violet-50"
        />
      </div>

      <Card padded>
        <CardHeader
          title="Progreso semanal"
          subtitle="Flashcards repasadas en las últimas 6 semanas"
        />
        <ProgressChart data={stats.historialSemanal} />
      </Card>
    </>
  );
}

function TutorView() {
  const alerts = useAlertStore((s) => s.alerts);
  const pending = alerts.filter((a) => a.estado === 'pendiente');
  const tracking = alerts.filter((a) => a.estado === 'en_seguimiento');
  const attended = alerts.filter((a) => a.estado === 'atendida');

  return (
    <>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Alertas pendientes"
          value={pending.length}
          hint="requieren atención inmediata"
          icon={AlertTriangle}
          iconColor="text-alert-high"
          iconBg="bg-red-50"
        />
        <StatCard
          label="En seguimiento"
          value={tracking.length}
          hint="en proceso de acompañamiento"
          icon={Layers}
          iconColor="text-amber-700"
          iconBg="bg-amber-50"
        />
        <StatCard
          label="Atendidas"
          value={attended.length}
          hint="cerradas por el equipo"
          icon={Users}
          iconColor="text-green-700"
          iconBg="bg-green-50"
        />
        <StatCard
          label="Severidad alta"
          value={alerts.filter((a) => a.severidad === 'alto').length}
          hint="casos prioritarios"
          icon={AlertTriangle}
          iconColor="text-alert-high"
          iconBg="bg-red-50"
        />
      </div>

      <Card padded>
        <CardHeader
          title="Alertas recientes"
          subtitle="Las últimas notificaciones generadas por el chat IA"
        />
        {alerts.length === 0 ? (
          <EmptyState
            title="Aún no hay alertas"
            description="Las alertas aparecerán cuando los estudiantes escriban mensajes con palabras de riesgo en el chat."
          />
        ) : (
          <ul className="divide-y divide-ink-100">
            {alerts.slice(0, 5).map((a) => (
              <li key={a.id} className="py-3 flex items-start gap-3">
                <div
                  className={`mt-1 w-2 h-2 rounded-full ${
                    a.severidad === 'alto'
                      ? 'bg-alert-high'
                      : a.severidad === 'medio'
                      ? 'bg-alert-medium'
                      : 'bg-alert-low'
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-semibold text-ink-900">
                      {a.studentNombre}
                    </p>
                    <Badge
                      variant={
                        a.severidad === 'alto'
                          ? 'high'
                          : a.severidad === 'medio'
                          ? 'medium'
                          : 'low'
                      }
                    >
                      {a.severidad}
                    </Badge>
                  </div>
                  <p className="text-sm text-ink-600 mt-0.5 line-clamp-1">
                    “{a.mensajeOrigen}”
                  </p>
                  <p className="text-[11px] text-ink-400 mt-1">
                    {format(parseISO(a.fecha), "d 'de' MMM, HH:mm", { locale: es })}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}
