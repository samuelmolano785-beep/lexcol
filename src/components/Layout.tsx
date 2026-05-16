import { ViewState, User } from "../types";
import {
  Scale,
  Book,
  Gavel,
  Users,
  Settings,
  LogOut,
  Menu,
  Bell,
  FolderOpen,
} from "lucide-react";
import { useState } from "react";

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewState;
  setCurrentView: (view: ViewState) => void;
  user: User;
  onLogout: () => void;
}

export default function Layout({
  children,
  currentView,
  setCurrentView,
  user,
  onLogout,
}: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    {
      id: "casos",
      label: "Casos en Procesos",
      icon: FolderOpen,
      roles: ["juez"],
    },
    {
      id: "abogados_list",
      label: "Directorio de Abogados",
      icon: Users,
      roles: ["ciudadano"],
    },
    { id: "derechos", label: "Mis Derechos", icon: Book, roles: ["ciudadano"] },
    {
      id: "detector",
      label: "Detector de Contradicciones",
      icon: Scale,
      roles: ["juez"],
    },
    {
      id: "asesor",
      label: "Simulador de Casos AI",
      icon: Scale,
      roles: ["abogado"],
    },
    {
      id: "alertas",
      label: "Alertas y Citaciones",
      icon: Bell,
      badge: 2,
      roles: ["abogado", "juez", "ciudadano"],
    },
    { id: "sentencias", label: "Sentencias", icon: Book, roles: ["abogado"] },
    {
      id: "juezas",
      label: "Directorio de Jueces",
      icon: Gavel,
      roles: ["abogado"],
    },
    {
      id: "constitucion",
      label: "Constitución",
      icon: Book,
      roles: ["abogado", "juez", "ciudadano"],
    },
    {
      id: "ajustes",
      label: "Mi Perfil",
      icon: Settings,
      roles: ["abogado", "juez", "ciudadano"],
    },
  ].filter((item) => item.roles.includes(user.role));

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-legal-blue text-white transition-transform duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0 md:static"}
        flex flex-col
      `}
      >
        <div className="p-6 border-b border-slate-700/50">
          <div className="flex flex-col items-center gap-3 mb-3">
            <div className="w-16 h-16 bg-[#0d1b2f] rounded-xl flex items-center justify-center border border-[#d4af37]/30 shadow-[0_0_15px_rgba(212,175,55,0.3)]">
              <Scale className="w-8 h-8 text-[#d4af37]" />
            </div>
            <h1 className="text-2xl font-serif font-bold tracking-wide">
              LEXIUM
            </h1>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-legal-gold font-semibold text-center">
            Justo • A Tiempo • Legal
          </p>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id as ViewState);
                setSidebarOpen(false);
              }}
              className={`
                 w-full flex items-center justify-between px-3 py-3 rounded-md transition-colors text-sm font-medium
                 ${
                   currentView === item.id
                     ? "bg-legal-gold/20 text-legal-gold-light"
                     : "text-slate-300 hover:bg-slate-800 hover:text-white"
                 }
               `}
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5" />
                {item.label}
              </div>
              {"badge" in item && item.badge ? (
                <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                  {item.badge}
                </span>
              ) : null}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-700/50">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-sm font-medium">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {user.name}
              </p>
              <p className="text-xs text-slate-400 capitalize">{user.role}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-400 rounded-md hover:bg-slate-800 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center p-4 bg-white border-b border-slate-200">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 -mr-2 text-slate-500 hover:text-slate-900 focus:outline-none"
          >
            <Menu className="w-6 h-6" />
          </button>
          <span className="ml-4 text-lg font-serif font-bold text-legal-blue tracking-widest">
            LEXIUM
          </span>
        </header>

        <div className="flex-1 overflow-auto bg-slate-50/50 p-4 md:p-8">
          <div className="max-w-5xl mx-auto">{children}</div>
        </div>
      </main>
    </div>
  );
}
