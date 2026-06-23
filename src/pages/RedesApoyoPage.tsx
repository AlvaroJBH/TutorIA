import { useEffect } from 'react';
import { Users, Sparkles } from 'lucide-react';
import { ProfileForm } from '@/components/redes/ProfileForm';
import { MatchCard } from '@/components/redes/MatchCard';
import { GroupCard } from '@/components/redes/GroupCard';
import { Card, CardHeader } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { useMatchingStore } from '@/store/useMatchingStore';
import { useAuthStore } from '@/store/useAuthStore';

export function RedesApoyoPage() {
  const user = useAuthStore((s) => s.user);
  const matches = useMatchingStore((s) => s.matches);
  const myGroups = useMatchingStore((s) => s.myGroups);
  const fetchMyGroups = useMatchingStore((s) => s.fetchMyGroups);

  useEffect(() => {
    if (user) fetchMyGroups(user.id);
  }, [user, fetchMyGroups]);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">Redes de apoyo</h1>
        <p className="text-sm text-ink-500 mt-1">
          Encuentra compañeros compatibles y forma grupos de estudio.
        </p>
      </div>

      <ProfileForm />

      <div className="grid lg:grid-cols-2 gap-6">
        <Card padded>
          <CardHeader
            title={
              <span className="inline-flex items-center gap-2">
                <Sparkles size={16} className="text-brand-600" /> Compañeros sugeridos
              </span>
            }
            subtitle="Ordenados por compatibilidad de horarios (60%) e intereses (40%)."
          />
          {matches.length === 0 ? (
            <EmptyState
              title="Sin coincidencias todavía"
              description="Completa tu perfil y pulsa 'Guardar y buscar compañeros'."
            />
          ) : (
            <div className="space-y-3">
              {matches.map((m) => (
                <MatchCard key={m.studentId} match={m} />
              ))}
            </div>
          )}
        </Card>

        <Card padded>
          <CardHeader
            title={
              <span className="inline-flex items-center gap-2">
                <Users size={16} className="text-violet-600" /> Mis grupos de estudio
              </span>
            }
            subtitle="Grupos que has formado con otros estudiantes."
          />
          {myGroups.length === 0 ? (
            <EmptyState
              title="Aún no tienes grupos"
              description="Cuando formes un grupo con un compañero aparecerá aquí."
            />
          ) : (
            <div className="space-y-3">
              {myGroups.map((g) => (
                <GroupCard key={g.id} group={g} />
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
