import { useEffect, useState } from 'react';
import { Save, Sparkles, Check } from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Badge } from '@/components/ui/Badge';
import { HORARIOS_SLOTS, INTERESES_TEMAS, CURSOS_TECNICOS } from '@/mocks/students.mock';
import { useAuthStore } from '@/store/useAuthStore';
import { useMatchingStore } from '@/store/useMatchingStore';
import type { StudentProfile } from '@/types/matching';

function formatSlot(slot: string) {
  return slot.replace('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function ProfileForm() {
  const user = useAuthStore((s) => s.user);
  const myProfile = useMatchingStore((s) => s.myProfile);
  const setProfile = useMatchingStore((s) => s.setProfile);
  const fetchMatches = useMatchingStore((s) => s.fetchMatches);
  const loading = useMatchingStore((s) => s.loading);

  const [ciclo, setCiclo] = useState<number>(myProfile?.ciclo ?? user?.ciclo ?? 3);
  const [horarios, setHorarios] = useState<string[]>(myProfile?.horariosDisponibles ?? []);
  const [intereses, setIntereses] = useState<string[]>(myProfile?.intereses ?? []);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (myProfile) {
      setCiclo(myProfile.ciclo);
      setHorarios(myProfile.horariosDisponibles);
      setIntereses(myProfile.intereses);
    }
  }, [myProfile]);

  if (!user) return null;

  const toggle = (arr: string[], v: string, setArr: (a: string[]) => void) => {
    setError(null);
    setArr(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  };

  const save = async () => {
    if (horarios.length === 0) {
      setError('Selecciona al menos un horario disponible.');
      return;
    }
    if (intereses.length === 0) {
      setError('Selecciona al menos un interés temático.');
      return;
    }
    const profile: StudentProfile = {
      studentId: user.id,
      ciclo,
      horariosDisponibles: horarios,
      intereses,
    };
    setProfile(profile);
    await fetchMatches();
  };

  const allTopics = Array.from(new Set([...INTERESES_TEMAS, ...CURSOS_TECNICOS]));

  return (
    <Card padded reveal delay={0} accent="iris">
      <CardHeader
        eyebrow="Paso 1"
        title="Mi perfil de estudio"
        subtitle="Cuéntanos tus horarios e intereses para encontrarte compañeros afines."
      />
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <Select
            label="Ciclo actual"
            value={ciclo}
            onChange={(e) => setCiclo(Number(e.target.value))}
            className="max-w-[180px]"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                Ciclo {n}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <p className="field-label">Resumen</p>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="brand">
              {horarios.length} horarios
            </Badge>
            <Badge variant="dusk">
              {intereses.length} intereses
            </Badge>
            <Badge variant="outline">Ciclo {ciclo}</Badge>
          </div>
        </div>

        <div className="md:col-span-2">
          <p className="field-label" id="horarios-label">
            Horarios disponibles
          </p>
          <div
            role="group"
            aria-labelledby="horarios-label"
            className="flex flex-wrap gap-1.5"
          >
            {HORARIOS_SLOTS.map((s) => {
              const active = horarios.includes(s);
              return (
                <button
                  type="button"
                  key={s}
                  onClick={() => toggle(horarios, s, setHorarios)}
                  aria-pressed={active}
                  className={['chip', active ? 'chip-active' : ''].join(' ')}
                >
                  {active && <Check size={11} strokeWidth={3} />}
                  {formatSlot(s)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="md:col-span-2">
          <p className="field-label" id="intereses-label">
            Intereses / temas
          </p>
          <div
            role="group"
            aria-labelledby="intereses-label"
            className="flex flex-wrap gap-1.5"
          >
            {allTopics.map((s) => {
              const active = intereses.includes(s);
              return (
                <button
                  type="button"
                  key={s}
                  onClick={() => toggle(intereses, s, setIntereses)}
                  aria-pressed={active}
                  className={['chip', active ? 'chip-brand' : ''].join(' ')}
                >
                  {active && <Check size={11} strokeWidth={3} />}
                  {s}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-md border border-risk-high/30 bg-red-50 px-3 py-2 text-xs font-medium text-risk-high"
        >
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-ink-line/60 pt-5">
        <Button
          onClick={save}
          loading={loading}
          loadingLabel="Buscando compañeros"
          leftIcon={<Sparkles size={15} />}
        >
          Guardar y buscar compañeros
        </Button>
        <span className="text-xs text-ink-muted">
          Tu perfil es privado y solo se usa para sugerirte coincidencias.
        </span>
      </div>
    </Card>
  );
}
