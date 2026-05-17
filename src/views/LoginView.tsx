import { useState } from "react";
import { User } from "../types";
import {
  Scale,
  ArrowLeft,
  BrainCircuit,
  CheckCircle2,
  Loader2,
  Star,
  XCircle,
} from "lucide-react";

interface LoginViewProps {
  onLogin: (user: User) => void;
}

export default function LoginView({ onLogin }: LoginViewProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<"abogado" | "juez" | "ciudadano">(
    "ciudadano",
  );
  const [view, setView] = useState<"login" | "register" | "forgot">("login");

  const [aiResult, setAiResult] = useState<{
    status: "scanning" | "success" | "denied";
    rating: number;
    message: string;
  } | null>(null);

  const proceedLogin = () => {
    const mockUser: User = {
      id: "1",
      name:
        view === "register" ? name : email.split("@")[0] || "Usuario Prueba",
      role: role,
    };
    onLogin(mockUser);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (view === "forgot") {
      alert(`Se ha enviado un enlace de recuperación a ${email}`);
      setView("login");
      return;
    }

    const emailLower = email.toLowerCase();
    let isAllowed = false;
    if (role === "ciudadano" && emailLower === "samuelmolano785@gmail.com") isAllowed = true;
    if (role === "abogado" && emailLower === "samuel2010217@gmail.com") isAllowed = true;
    if (role === "juez" && emailLower === "isabela123@gmail.com") isAllowed = true;

    if (!isAllowed) {
      setAiResult({
        status: "denied",
        rating: 0,
        message: `ALERTA LEXIUM: El correo electrónico ${email} no está autorizado para acceder como ${role.toUpperCase()}. Acceso denegado.`,
      });
      return;
    }

    if (view === "register" && (role === "abogado" || role === "juez")) {
      const isFake =
        name.toLowerCase().includes("falso") ||
        email.toLowerCase().includes("falso");

      setAiResult({
        status: "scanning",
        rating: 0,
        message: `Verificando autenticidad de los documentos (Diploma y Tarjeta Profesional)...`,
      });

      setTimeout(() => {
        setAiResult({
          status: "scanning",
          rating: 0,
          message: `Conectando con la Fiscalía General de la Nación. Analizando historial de casos y procesos disciplinarios de ${role === "abogado" ? "litigio" : "juzgado"}...`,
        });
      }, 2000);

      setTimeout(() => {
        if (isFake) {
          setAiResult({
            status: "denied",
            rating: 0,
            message: `ALERTA: Se ha detectado que los documentos proporcionados son FALSOS o tienen inconsistencias graves. Registro DENEGADO y notificado a las autoridades correspondientes.`,
          });
        } else {
          const fakeRating = (Math.random() * (5.0 - 4.5) + 4.5).toFixed(1);
          setAiResult({
            status: "success",
            rating: Number(fakeRating),
            message: `Documentos verificados exitosamente. Historial limpio verificado por la IA de LEXIUM. Calificación profesional: ${fakeRating}/5.0. No se encontraron sanciones. Se autoriza la cuenta de ${role}.`,
          });
        }
      }, 4500);
      return;
    }

    proceedLogin();
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 font-serif"
      style={{
        background: "linear-gradient(135deg, #050b18, #0d1b2f, #08101d)",
      }}
    >
      {aiResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050b18]/80 backdrop-blur-sm px-4">
          <div className="bg-[#0d1b2f] border border-[#d4af37]/30 rounded-2xl p-8 max-w-sm w-full shadow-2xl flex flex-col items-center text-center animate-in zoom-in-95 duration-300 font-sans">
            {aiResult.status === "scanning" ? (
              <>
                <div className="relative mb-6">
                  <BrainCircuit className="w-16 h-16 text-[#d4af37] animate-pulse" />
                  <Loader2 className="w-20 h-20 text-[#d4af37]/50 animate-spin absolute -top-2 -left-2" />
                </div>
                <h3 className="text-xl font-serif text-[#d4af37] mb-2 font-bold tracking-wider">
                  IA LEXIUM
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {aiResult.message}
                </p>
                <div className="w-full bg-[#050b18] h-2 rounded-full mt-6 overflow-hidden">
                  <div className="bg-[#d4af37] h-full w-full animate-pulse transition-all duration-300"></div>
                </div>
              </>
            ) : aiResult.status === "success" ? (
              <>
                <div className="w-16 h-16 bg-[#d4af37]/10 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-[#d4af37]" />
                </div>
                <h3 className="text-xl font-serif text-[#d4af37] mb-2 font-bold tracking-wider">
                  Verificación Exitosa
                </h3>

                <div className="flex items-center gap-1 mb-4 text-[#d4af37]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-6 h-6 ${i < Math.floor(aiResult.rating) ? "fill-current" : i < aiResult.rating ? "fill-current opacity-50" : "opacity-20"}`}
                    />
                  ))}
                  <span className="ml-2 font-bold text-xl">
                    {aiResult.rating}
                  </span>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-8">
                  {aiResult.message}
                </p>
                <button
                  onClick={proceedLogin}
                  className="w-full bg-[#d4af37] hover:bg-[#c49f27] text-[#050b18] font-bold py-3 rounded-lg transition-colors flex justify-center uppercase tracking-wide shadow-[0_4px_14px_rgba(212,175,55,0.39)]"
                >
                  Continuar
                </button>
              </>
            ) : (
              <>
                <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-6">
                  <XCircle className="w-10 h-10 text-red-500" />
                </div>
                <h3 className="text-xl font-serif text-red-500 mb-2 font-bold tracking-wider">
                  Registro Denegado
                </h3>
                <p className="text-red-400 text-sm leading-relaxed mb-8 font-medium">
                  {aiResult.message}
                </p>
                <button
                  onClick={() => setAiResult(null)}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors flex justify-center uppercase tracking-wide shadow-[0_4px_14px_rgba(220,38,38,0.39)]"
                >
                  Volver al inicio
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <div className="w-full max-w-md bg-white/5 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/10 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute -top-32 -left-32 w-64 h-64 bg-[#d4af37]/20 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-[#0d1b2f] rounded-full blur-[80px] pointer-events-none"></div>

        <div className="flex flex-col items-center mb-8 relative z-10 text-center">
          <div className="w-24 h-24 mb-6 transition-transform duration-400 hover:scale-[1.02] bg-[#0d1b2f] rounded-2xl flex items-center justify-center border border-[#d4af37]/30 shadow-[0_0_20px_rgba(212,175,55,0.4),0_0_50px_rgba(212,175,55,0.2)]">
            <Scale className="w-12 h-12 text-[#d4af37]" strokeWidth={1.5} />
          </div>
          <h1 className="text-4xl text-[#d4af37] mb-4 tracking-[8px] uppercase drop-shadow-[0_0_10px_rgba(212,175,55,0.3)]">
            LEXIUM
          </h1>
          <div className="w-[220px] h-[2px] bg-[#d4af37] mb-5 opacity-60"></div>
          <p className="text-[#dcdcdc] font-medium tracking-[4px] text-sm uppercase mb-2">
            Justo • A Tiempo • Legal
          </p>
          <p className="text-[#a0aabf] text-center text-sm mt-4 font-sans tracking-wide">
            {view === "login" && "Plataforma Jurídica Inteligente"}
            {view === "register" && "Crea tu cuenta profesional"}
            {view === "forgot" && "Recuperar contraseña"}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 relative z-10 font-sans"
        >
          {view === "register" && (
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">
                Nombre Completo
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 text-white rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] outline-none transition-shadow placeholder-white/30"
                placeholder="Ej. Juan Pérez"
              />
            </div>
          )}

          {view !== "forgot" && (
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">
                Tipo de Cuenta
              </label>
              <select
                value={role}
                onChange={(e) =>
                  setRole(e.target.value as "abogado" | "juez" | "ciudadano")
                }
                className="w-full px-4 py-3 bg-white/10 border border-white/20 text-white rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] outline-none transition-shadow [&>option]:bg-[#0d1b2f] [&>option]:text-white"
              >
                <option value="ciudadano">Ciudadano</option>
                <option value="abogado">Abogado</option>
                <option value="juez">Juez</option>
              </select>
            </div>
          )}

          {view === "register" && (role === "abogado" || role === "juez") && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  Diploma Universitario (PDF/IMG)
                </label>
                <input
                  type="file"
                  required
                  accept=".pdf,image/*"
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 text-white rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] outline-none transition-shadow file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#d4af37] file:text-[#050b18] hover:file:bg-[#c49f27]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  Tarjeta Profesional (PDF/IMG)
                </label>
                <input
                  type="file"
                  required
                  accept=".pdf,image/*"
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 text-white rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] outline-none transition-shadow file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#d4af37] file:text-[#050b18] hover:file:bg-[#c49f27]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Correo Electrónico
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 text-white rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] outline-none transition-shadow placeholder-white/30"
              placeholder="abogado@estudio.com"
            />
          </div>

          {view !== "forgot" && (
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-medium text-slate-300">
                  Contraseña
                </label>
                {view === "login" && (
                  <button
                    type="button"
                    onClick={() => setView("forgot")}
                    className="text-sm font-medium text-[#d4af37] hover:text-[#f3d46a] transition-colors"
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
                className="w-full px-4 py-3 bg-white/10 border border-white/20 text-white rounded-lg focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] outline-none transition-shadow placeholder-white/30"
                placeholder="••••••••"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-[#d4af37] hover:bg-[#c49f27] text-[#050b18] font-bold py-3 rounded-lg transition-colors flex justify-center uppercase tracking-wide shadow-[0_4px_14px_rgba(212,175,55,0.39)]"
          >
            {view === "login" && "Iniciar Sesión"}
            {view === "register" && "Registrarse"}
            {view === "forgot" && "Enviar enlace de recuperación"}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col gap-4 text-center relative z-10 font-sans">
          {view === "login" && (
            <p className="text-sm text-slate-300">
              ¿No tiene una cuenta?{" "}
              <button
                type="button"
                onClick={() => setView("register")}
                className="font-medium text-[#d4af37] hover:text-[#f3d46a] transition-colors"
              >
                Regístrese aquí
              </button>
            </p>
          )}

          {view !== "login" && (
            <button
              type="button"
              onClick={() => setView("login")}
              className="flex items-center justify-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver al inicio de sesión
            </button>
          )}

          <p className="text-xs text-slate-500 mt-2">
            Esta es una plataforma de demostración. Ingrese cualquier credencial
            para probar.
          </p>
        </div>
      </div>
    </div>
  );
}
