import { useEffect, useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { GraduationCap, Mail, LogIn, UserCog, User } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { STUDENTS, TUTORS } from '@/mocks/students.mock';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

const schema = z.object({
  email: z.string().email('Ingresa un correo válido'),
});
type FormValues = z.infer<typeof schema>;

const TEST_USERS = [
  ...STUDENTS.slice(0, 3).map((s) => ({ ...s, kind: 'estudiante' as const })),
  TUTORS[0] ? { ...TUTORS[0], kind: 'tutor' as const } : null,
  TUTORS[1] ? { ...TUTORS[1], kind: 'tutor' as const } : null,
].filter(Boolean) as Array<
  | (typeof STUDENTS)[number]
  | (typeof TUTORS)[number] & { kind: 'tutor' }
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
    <div className="min-h-screen grid lg:grid-cols-2 bg-ink-50">
      {/* Lado izquierdo: branding */}
      <div className="hidden lg:flex flex-col justify-between p-10 bg-gradient-to-br from-brand-700 via-brand-800 to-brand-900 text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-white/10 grid place-items-center">
            <GraduationCap size={22} />
          </div>
          <div>
            <p className="text-lg font-bold">TutorIA</p>
            <p className="text-xs text-brand-100 uppercase tracking-wider">IESTP Huaycán</p>
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold leading-tight">
            Tu asistente académico inteligente,
            <br /> siempre disponible.
          </h2>
          <p className="mt-3 text-brand-100 max-w-md text-sm">
            Resúmenes automáticos, flashcards con repetición espaciada, chat empático
            y redes de apoyo entre estudiantes. Diseñado para que nadie se quede atrás.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-brand-100">
            <li>• Síntesis de documentos PDF y PPT en segundos</li>
            <li>• Flashcards con algoritmo SM-2 de repetición espaciada</li>
            <li>• Detección temprana de riesgo académico y emocional</li>
            <li>• Match de compañeros según horarios e intereses</li>
          </ul>
        </div>
        <p className="text-xs text-brand-200">
          Prototipo académico · Los datos y respuestas son simulados.
        </p>
      </div>

      {/* Lado derecho: formulario */}
      <div className="flex items-center justify-center p-6 lg:p-10">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-6">
            <div className="w-9 h-9 rounded-lg bg-brand-700 text-white grid place-items-center">
              <GraduationCap size={20} />
            </div>
            <p className="text-lg font-bold">TutorIA</p>
          </div>
          <h1 className="text-2xl font-bold text-ink-900">Inicia sesión</h1>
          <p className="text-sm text-ink-500 mt-1">
            Ingresa tu correo institucional o usa un usuario de prueba.
          </p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label className="label">Correo electrónico</label>
              <div className="relative">
                <Mail
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400"
                />
                <input
                  type="email"
                  className="input pl-9"
                  placeholder="tunombre@iestphuaycan.edu.pe"
                  autoComplete="email"
                  {...register('email')}
                />
              </div>
              {errors.email && (
                <p className="text-xs text-alert-high mt-1">{errors.email.message}</p>
              )}
            </div>

            {error && (
              <p className="text-sm text-alert-high bg-red-50 px-3 py-2 rounded-lg">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? (
                <LoadingSpinner size={16} className="text-white" label="Ingresando..." />
              ) : (
                <>
                  <LogIn size={16} />
                  <span>Entrar</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-8">
            <p className="text-xs font-semibold text-ink-500 uppercase tracking-wider mb-3">
              Acceso rápido (usuarios de prueba)
            </p>
            <ul className="space-y-2">
              {TEST_USERS.map((u) => (
                <li key={u.id}>
                  <button
                    onClick={() => quickLogin(u.email)}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg border border-ink-200 hover:border-brand-500 hover:bg-brand-50 transition-colors text-left"
                  >
                    <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-800 grid place-items-center">
                      {u.role === 'tutor' ? <UserCog size={16} /> : <User size={16} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-ink-800 truncate">
                        {u.nombre}
                      </p>
                      <p className="text-xs text-ink-500 truncate">{u.email}</p>
                    </div>
                    <span className="badge bg-brand-50 text-brand-800 uppercase">
                      {u.role}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="text-[10px] text-ink-400 mt-3">
              *No se valida contraseña. Es un prototipo con datos simulados.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
