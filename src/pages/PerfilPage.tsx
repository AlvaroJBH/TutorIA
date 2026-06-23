import { useNavigate } from 'react-router-dom';
import { LogOut, Mail, Shield, GraduationCap } from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useAuthStore } from '@/store/useAuthStore';

export function PerfilPage() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  if (!user) return null;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900">Mi perfil</h1>
        <p className="text-sm text-ink-500 mt-1">
          Información básica de tu cuenta en TutorIA.
        </p>
      </div>

      <Card padded>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-brand-700 text-white grid place-items-center text-2xl font-bold">
            {user.nombre.charAt(0)}
          </div>
          <div>
            <h2 className="text-lg font-semibold text-ink-900">{user.nombre}</h2>
            <p className="text-sm text-ink-500">{user.email}</p>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="brand" className="uppercase">{user.role}</Badge>
              {user.ciclo && (
                <Badge variant="gray">Ciclo {user.ciclo}</Badge>
              )}
            </div>
          </div>
        </div>
      </Card>

      <Card padded>
        <CardHeader title="Datos de la cuenta" />
        <ul className="divide-y divide-ink-100">
          <li className="py-3 flex items-center gap-3 text-sm">
            <Mail size={16} className="text-ink-400" />
            <span className="text-ink-600 w-32">Correo</span>
            <span className="text-ink-800 font-medium">{user.email}</span>
          </li>
          <li className="py-3 flex items-center gap-3 text-sm">
            <Shield size={16} className="text-ink-400" />
            <span className="text-ink-600 w-32">Rol</span>
            <span className="text-ink-800 font-medium capitalize">{user.role}</span>
          </li>
          {user.ciclo && (
            <li className="py-3 flex items-center gap-3 text-sm">
              <GraduationCap size={16} className="text-ink-400" />
              <span className="text-ink-600 w-32">Ciclo</span>
              <span className="text-ink-800 font-medium">{user.ciclo}</span>
            </li>
          )}
          <li className="py-3 flex items-center gap-3 text-sm">
            <span className="text-ink-600 w-32">ID</span>
            <code className="text-xs bg-ink-100 px-2 py-0.5 rounded">{user.id}</code>
          </li>
        </ul>
      </Card>

      <Card padded>
        <CardHeader title="Sesión" />
        <p className="text-sm text-ink-500 mb-3">
          Al cerrar sesión perderás el acceso hasta volver a ingresar.
        </p>
        <Button
          variant="danger"
          leftIcon={<LogOut size={16} />}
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
