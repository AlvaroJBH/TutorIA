import { useEffect } from 'react';
import { Users, Sparkles } from 'lucide-react';
import { ProfileForm } from '@/components/redes/ProfileForm';
import { MatchCard } from '@/components/redes/MatchCard';
import { GroupCard } from '@/components/redes/GroupCard';
import { Card, CardHeader } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Badge } from '@/components/ui/Badge';
import { useMatchingStore } from '@/store/useMatchingStore';
import { useAuthStore } from '@/store/useAuthStore';
import { PageHeader } from '@/components/ui/PageHeader';

export function RedesApoyoPage() {
  const user = useAuthStore((s) => s.user);
  const matches = useMatchingStore((s) => s.matches);
  const myGroups = useMatchingStore((s) => s.myGroups);
  const fetchMyGroups = useMatchingStore((s) => s.fetchMyGroups);

  useEffect(() => {
    if (user) fetchMyGroups(user.id);
  }, [user, fetchMyGroups]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Comunidad"
        title="Redes de apoyo"
        description="Encuentra compañeros compatibles y forma grupos de estudio que funcionen para tu horario."
      />

      <ProfileForm />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card padded reveal delay={120}>
          <CardHeader
            eyebrow="Paso 2"
            title={
              <span className="inline-flex items-center gap-2">
                <Sparkles size={16} className="text-iris-600" />
                Compañeros sugeridos
              </span>
            }
            subtitle="Ordenados por compatibilidad de horarios (60%) e intereses (40%)."
            action={<Badge variant="brand">{matches.length} coincidencias</Badge>}
          />
          {matches.length === 0 ? (
            <EmptyState
              title="Sin coincidencias todavía"
              description="Completa tu perfil y pulsa 'Guardar y buscar compañeros'."
              icon={<Sparkles size={18} strokeWidth={1.5} />}
              tone="iris"
            />
          ) : (
            <div className="space-y-3">
              {matches.map((m, i) => (
                <div
                  key={m.studentId}
                  className="animate-fade-up"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <MatchCard match={m} />
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card padded reveal delay={180}>
          <CardHeader
            eyebrow="Tus grupos"
            title={
              <span className="inline-flex items-center gap-2">
                <Users size={16} className="text-dusk-600" />
                Grupos de estudio
              </span>
            }
            subtitle="Los grupos que has formado con otros estudiantes."
            action={<Badge variant="dusk">{myGroups.length} grupos</Badge>}
          />
          {myGroups.length === 0 ? (
            <EmptyState
              title="Aún no tienes grupos"
              description="Cuando formes un grupo con un compañero aparecerá aquí."
              icon={<Users size={18} strokeWidth={1.5} />}
              tone="dusk"
            />
          ) : (
            <div className="space-y-3">
              {myGroups.map((g, i) => (
                <div
                  key={g.id}
                  className="animate-fade-up"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <GroupCard group={g} />
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
