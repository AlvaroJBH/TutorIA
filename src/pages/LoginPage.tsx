import { useEffect, useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  GraduationCap,
  Mail,
  LogIn,
  UserCog,
  User,
  ArrowRight,
  Sparkles,
  Quote,
} from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { STUDENTS, TUTORS } from '@/mocks/students.mock';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { LogoMark } from '@/components/ui/Logo';

const schema = z.object({
  email: z.string().email('Ingresa un correo válido'),
});
type FormValues = z.infer<typeof schema>;

const TEST_USERS = [
  ...STUDENTS.slice(0, 3).map((s) => ({ ...s, kind: 'estudiante' as const })),
  TUTORS[0] ? { ...TUTORS[0], kind: 'tutor' as const } : null,
  TUTORS[1] ? { ...TUTORS[1], kind: 'tutor' as const } : null,
].filter(Boolean) as Array<
  (typeof STUDENTS)[number] | ((typeof TUTORS)[number] & { kind: 'tutor' })
>;

export function LoginPage() {
  const navigate = useNavigate();
  const { login, loading, isAuthenticated } = useAuthStore();
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '' },
  });

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard', { replace: true });
  }, [isAuthenticated, navigate]);

  const onSubmit = async (data: FormValues) => {
    setError(null);
    try {
      await login(data.email);
      navigate('/dashboard', { replace: true });
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const quickLogin = async (email: string) => {
    setValue('email', email);
    setError(null);
    try {
      await login(email);
      navigate('/dashboard', { replace: true });
    } catch (e) {
      setError((e as Error).message);
    }
  };

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  return (
    <div className="grid min-h-screen bg-paper lg:grid-cols-[1.1fr_1fr]">
      {/* === Left: editorial hero === */}
      <aside className="relative hidden overflow-hidden lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-ink via-dusk-700 to-ink text-paper" />
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.08] bg-grid-soft"
        />
        <div
          aria-hidden
          className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-iris-500/30 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-dusk-400/30 blur-3xl"
        />

        <div className="relative z-10 flex h-full flex-col justify-between p-10 xl:p-16">
          <header className="flex items-center gap-3">
            <LogoMark className="h-10 w-10" />
            <div>
              <p className="font-display text-lg font-semibold leading-none text-paper">
                TutorIA
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-eyebrow text-paper/55">
                IESTP Huaycán
              </p>
            </div>
          </header>

          <div className="max-w-xl">
            <p className="eyebrow text-paper/55">Sistema académico</p>
            <h1 className="mt-3 font-display text-[3.5rem] font-medium leading-[1.02] tracking-tight text-balance text-paper">
              Un asistente
              <br />
              <span className="dashed-underline decoration-iris-400/70">
                inteligente
              </span>
              ,
              <br />
              siempre disponible.
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-paper/70">
              Resúmenes automáticos, flashcards con repetición espaciada, chat
              empático y redes de apoyo entre estudiantes. Diseñado para que
              <span className="text-paper"> nadie se quede atrás</span>.
            </p>

            <ul className="mt-8 space-y-3 text-sm text-paper/80">
              {[
                {
                  title: 'Síntesis de documentos',
                  desc: 'PDF y PPT en segundos con puntos clave.',
                },
                {
                  title: 'Flashcards con SM-2',
                  desc: 'Repetición espaciada, sin olvidar.',
                },
                {
                  title: 'Detección temprana',
                  desc: 'Riesgo académico y emocional con derivación a tutoría.',
                },
                {
                  title: 'Redes de apoyo',
                  desc: 'Match por horarios e intereses comunes.',
                },
              ].map((f, i) => (
                <li
                  key={f.title}
                  className="flex items-start gap-3 animate-fade-up"
                  style={{ animationDelay: `${100 + i * 80}ms` }}
                >
                  <span
                    aria-hidden
                    className="mt-1.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-iris-500/20 text-iris-300"
                  >
                    <Sparkles size={11} />
                  </span>
                  <span>
                    <span className="font-semibold text-paper">{f.title}.</span>{' '}
                    <span className="text-paper/65">{f.desc}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <figure className="max-w-md surface-warm-sunk border-paper/10 bg-paper/5 p-5 text-paper">
            <Quote
              size={20}
              className="text-iris-300"
              strokeWidth={1.5}
              aria-hidden
            />
            <blockquote className="mt-3 font-serif text-base leading-relaxed text-paper/90">
              «Cuando un estudiante se siente escuchado, su rendimiento se
              transforma. Esto no reemplaza al tutor: lo prepara.»
            </blockquote>
            <figcaption className="mt-3 text-[11px] font-mono uppercase tracking-eyebrow text-paper/55">
              Filosofía del prototipo
            </figcaption>
          </figure>
        </div>
      </aside>

      {/* === Right: form === */}
      <main className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md animate-fade-up">
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <LogoMark className="h-9 w-9 text-ink" />
            <p className="font-display text-lg font-semibold tracking-tight">
              TutorIA
            </p>
          </div>

          <p className="eyebrow">Acceso al panel</p>
          <h2 className="mt-2 display-2 text-balance">
            Inicia sesión.
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Ingresa tu correo institucional o usa un usuario de prueba.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
            <Input
              type="email"
              label="Correo electrónico"
              placeholder="tunombre@iestphuaycan.edu.pe"
              autoComplete="email"
              leftIcon={<Mail size={15} />}
              error={errors.email?.message}
              {...register('email')}
            />

            {error && (
              <p
                role="alert"
                className="rounded-md border border-risk-high/30 bg-red-50 px-3 py-2 text-sm font-medium text-risk-high"
              >
                {error}
              </p>
            )}

            <Button
              type="submit"
              fullWidth
              size="lg"
              loading={loading}
              loadingLabel="Ingresando…"
              rightIcon={<ArrowRight size={16} />}
            >
              Entrar al panel
            </Button>
          </form>

          <div className="my-8 flex items-center gap-3">
            <span className="divider-soft flex-1" />
            <span className="eyebrow text-ink-faint">Usuarios demo</span>
            <span className="divider-soft flex-1" />
          </div>

          <ul className="space-y-2" aria-label="Usuarios de prueba">
            {TEST_USERS.map((u) => (
              <li key={u.id}>
                <button
                  onClick={() => quickLogin(u.email)}
                  className="group flex w-full items-center gap-3 rounded-lg border border-ink-line bg-surface px-3 py-2.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:shadow-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-iris-500/50"
                >
                  <Avatar
                    name={u.nombre}
                    size="sm"
                    ring
                    className="ring-paper"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink">
                      {u.nombre}
                    </p>
                    <p className="truncate text-xs text-ink-muted">
                      {u.email}
                    </p>
                  </div>
                  <Badge variant={u.role === 'tutor' ? 'dusk' : 'brand'}>
                    {u.role === 'tutor' ? (
                      <UserCog size={10} className="mr-0.5" />
                    ) : (
                      <User size={10} className="mr-0.5" />
                    )}
                    {u.role}
                  </Badge>
                  <ArrowRight
                    size={14}
                    className="text-ink-faint transition-transform group-hover:translate-x-0.5 group-hover:text-ink"
                  />
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-4 inline-flex items-center gap-1 text-[10px] text-ink-faint">
            <GraduationCap size={10} />
            Prototipo con datos simulados — no se valida contraseña.
          </p>
        </div>
      </main>
    </div>
  );
}
