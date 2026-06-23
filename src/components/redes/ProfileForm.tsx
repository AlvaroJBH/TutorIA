import { useEffect, useState } from 'react';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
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

  useEffect(() => {
    if (myProfile) {
      setCiclo(myProfile.ciclo);
      setHorarios(myProfile.horariosDisponibles);
      setIntereses(myProfile.intereses);
    }
  }, [myProfile]);

  if (!user) return null;

  const toggle = (arr: string[], v: string, setArr: (a: string[]) => void) => {
    setArr(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  };

  const save = async () => {
    if (horarios.length === 0 || intereses.length === 0) {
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

  return (
    <Card padded>
      <CardHeader
        title="Mi perfil de estudio"
        subtitle="Cuéntanos tus horarios e intereses para encontrarte compañeros afines."
      />
      <div className="grid md:grid-cols-2 gap-5">
        <div>
          <label className="label">Ciclo actual</label>
          <select
            className="input"
            value={ciclo}
            onChange={(e) => setCiclo(Number(e.target.value))}
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                Ciclo {n}
              </option>
            ))}
          </select>
        </div>
        <div>
          <p className="label">Horarios disponibles</p>
          <div className="flex flex-wrap gap-2">
            {HORARIOS_SLOTS.map((s) => (
              <button
                key={s}
                onClick={() => toggle(horarios, s, setHorarios)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                  horarios.includes(s)
                    ? 'bg-brand-700 text-white border-brand-700'
                    : 'bg-white text-ink-600 border-ink-200 hover:border-brand-500'
                }`}
              >
                {formatSlot(s)}
              </button>
            ))}
          </div>
        </div>
        <div className="md:col-span-2">
          <p className="label">Intereses / temas</p>
          <div className="flex flex-wrap gap-2">
            {[...INTERESES_TEMAS, ...CURSOS_TECNICOS].map((s) => (
              <button
                key={s}
                onClick={() => toggle(intereses, s, setIntereses)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                  intereses.includes(s)
                    ? 'bg-violet-700 text-white border-violet-700'
                    : 'bg-white text-ink-600 border-ink-200 hover:border-violet-500'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-5 flex items-center gap-2">
        <Button onClick={save} loading={loading}>
          Guardar y buscar compañeros
        </Button>
        <span className="text-xs text-ink-500">
          {horarios.length} horarios · {intereses.length} intereses
        </span>
      </div>
    </Card>
  );
}
