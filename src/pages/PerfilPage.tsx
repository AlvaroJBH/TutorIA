import { useNavigate } from 'react-router-dom';
import { LogOut, Mail, Shield, GraduationCap, Hash } from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { PageHeader } from '@/components/ui/PageHeader';
import { useAuthStore } from '@/store/useAuthStore';

export function PerfilPage() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  if (!user) return null;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        eyebrow="Tu cuenta"
        title="Mi perfil"
        description="Información básica de tu cuenta en TutorIA."
      />

      <Card padded reveal accent="iris">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <Avatar name={user.nombre} size="xl" ring />
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-2xl font-medium tracking-tight">
              {user.nombre}
            </h2>
            <p className="mt-1 flex items-center gap-2 text-sm text-ink-muted">
              <Mail size={13} /> {user.email}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Badge variant={user.role === 'tutor' ? 'dusk' : 'brand'} dot>
                {user.role === 'tutor' ? (
                  <Shield size={10} className="mr-0.5" />
                ) : (
                  <GraduationCap size={10} className="mr-0.5" />
                )}
                {user.role}
              </Badge>
              {user.ciclo && <Badge variant="outline">Ciclo {user.ciclo}</Badge>}
            </div>
          </div>
        </div>
      </Card>

      <Card padded reveal delay={80}>
        <CardHeader eyebrow="Información" title="Datos de la cuenta" />
        <dl className="divide-y divide-ink-line/60">
          <DataRow
            icon={<Mail size={15} strokeWidth={1.75} />}
            label="Correo"
            value={user.email}
          />
          <DataRow
            icon={<Shield size={15} strokeWidth={1.75} />}
            label="Rol"
            value={
              <span className="font-semibold capitalize text-ink">
                {user.role}
              </span>
            }
          />
          {user.ciclo && (
            <DataRow
              icon={<GraduationCap size={15} strokeWidth={1.75} />}
              label="Ciclo"
              value={
                <span className="font-mono text-sm font-semibold text-ink">
                  {user.ciclo}
                </span>
              }
            />
          )}
          <DataRow
            icon={<Hash size={15} strokeWidth={1.75} />}
            label="ID"
            value={
              <code className="rounded-md bg-paper-deep px-2 py-0.5 font-mono text-xs text-ink-soft">
                {user.id}
              </code>
            }
          />
        </dl>
      </Card>

      <Card padded reveal delay={160} tone="sunk">
        <CardHeader
          eyebrow="Zona peligrosa"
          title="Sesión"
          subtitle="Al cerrar sesión perderás el acceso hasta volver a ingresar."
        />
        <Button
          variant="danger"
          leftIcon={<LogOut size={15} />}
          onClick={() => {
            logout();
            navigate('/login');
          }}
        >
          Cerrar sesión
        </Button>
      </Card>
    </div>
  );
}

function DataRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 py-3 text-sm">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-paper-deep text-ink-muted">
        {icon}
      </span>
      <span className="w-32 text-2xs font-semibold uppercase tracking-eyebrow text-ink-muted">
        {label}
      </span>
      <span className="text-ink">{value}</span>
    </div>
  );
}
