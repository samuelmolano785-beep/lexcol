import { useState } from 'react';
import { User } from '../types';
import { Scale, ArrowLeft } from 'lucide-react';

interface LoginViewProps {
  onLogin: (user: User) => void;
}

export default function LoginView({ onLogin }: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'abogado' | 'juez' | 'ciudadano'>('ciudadano');
  const [view, setView] = useState<'login' | 'register' | 'forgot'>('login');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (view === 'forgot') {
      alert(`Se ha enviado un enlace de recuperación a ${email}`);
      setView('login');
      return;
    }

    // Simulate login/register
    const mockUser: User = {
      id: '1',
      name: view === 'register' ? name : (email.split('@')[0] || 'Usuario Prueba'),
      role: role,
    };
    onLogin(mockUser);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 border border-slate-100">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-legal-blue rounded-2xl flex items-center justify-center mb-4 shadow-sm">
            <Scale className="w-8 h-8 text-legal-gold" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-legal-blue mb-2">LexCol</h1>
          <p className="text-slate-500 text-center">
            {view === 'login' && 'Asistente de Estrategia Legal Colombiana'}
            {view === 'register' && 'Crea tu cuenta profesional'}
            {view === 'forgot' && 'Recuperar contraseña'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {view === 'register' && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Nombre Completo
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-legal-gold focus:border-legal-gold outline-none transition-shadow"
                placeholder="Ej. Juan Pérez"
              />
            </div>
          )}

          {view !== 'forgot' && (
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Tipo de Cuenta
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as 'abogado' | 'juez' | 'ciudadano')}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-legal-gold focus:border-legal-gold outline-none transition-shadow bg-white"
              >
                <option value="ciudadano">Ciudadano</option>
                <option value="abogado">Abogado</option>
                <option value="juez">Juez</option>
              </select>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Correo Electrónico
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-legal-gold focus:border-legal-gold outline-none transition-shadow"
              placeholder="abogado@estudio.com"
            />
          </div>

          {view !== 'forgot' && (
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-medium text-slate-700">
                  Contraseña
                </label>
                {view === 'login' && (
                  <button
                    type="button"
                    onClick={() => setView('forgot')}
                    className="text-sm font-medium text-legal-gold hover:text-legal-gold-light"
                  >
                    ¿Olvidó su contraseña?
                  </button>
                )}
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-legal-gold focus:border-legal-gold outline-none transition-shadow"
                placeholder="••••••••"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-legal-blue hover:bg-slate-800 text-white font-medium py-2.5 rounded-lg transition-colors flex justify-center"
          >
            {view === 'login' && 'Iniciar Sesión'}
            {view === 'register' && 'Registrarse'}
            {view === 'forgot' && 'Enviar enlace de recuperación'}
          </button>
        </form>

        <div className="mt-6 border-t border-slate-100 pt-6 flex flex-col gap-4 text-center">
          {view === 'login' && (
            <p className="text-sm text-slate-600">
              ¿No tiene una cuenta?{' '}
              <button
                type="button"
                onClick={() => setView('register')}
                className="font-medium text-legal-gold hover:text-legal-gold-light"
              >
                Regístrese aquí
              </button>
            </p>
          )}

          {view !== 'login' && (
            <button
              type="button"
              onClick={() => setView('login')}
              className="flex items-center justify-center gap-2 text-sm font-medium text-slate-600 hover:text-legal-blue transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver al inicio de sesión
            </button>
          )}

          <p className="text-xs text-slate-400 mt-2">
            Esta es una plataforma de demostración. Ingrese cualquier credencial para probar.
          </p>
        </div>
      </div>
    </div>
  );
}
