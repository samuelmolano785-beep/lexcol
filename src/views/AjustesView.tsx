import { useState } from "react";
import { User } from "../types";
import {
  User as UserIcon,
  Bell,
  Shield,
  Key,
  GraduationCap,
  Users,
  CheckCircle,
} from "lucide-react";

interface AjustesViewProps {
  user: User;
  onUpdateProfile: (data: Partial<User>) => void;
}

export default function AjustesView({
  user,
  onUpdateProfile,
}: AjustesViewProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [passwordSent, setPasswordSent] = useState(false);

  // Local state for editing
  const [editData, setEditData] = useState({
    name: user.name,
    email:
      user.email ||
      `${user.name.toLowerCase().replace(/\s+/g, ".")}@lexcol.com`,
    specialty: user.specialty || "Derecho General",
    studies:
      user.studies ||
      "Universidad Nacional de Colombia - Especialización en Penal",
    apprentices: user.apprentices || "Juan Pérez, Ana Gómez (Paralegales)",
  });

  const handleSave = () => {
    onUpdateProfile({
      name: editData.name,
      email: editData.email,
      specialty: editData.specialty,
      studies: editData.studies,
      apprentices: editData.apprentices,
    });
    setIsEditing(false);
  };

  const handlePasswordReset = () => {
    setPasswordSent(true);
    setTimeout(() => setPasswordSent(false), 5000);
  };

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-serif font-bold text-legal-blue">
            Usuario y Ajustes
          </h2>
          <p className="text-slate-500 mt-2">
            Administre su perfil, estudios y aprendices a su cargo.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-legal-blue h-32 relative"></div>
            <div className="px-6 pb-6 relative">
              <div className="w-24 h-24 bg-white rounded-full p-2 absolute -top-12 left-6">
                <div className="w-full h-full bg-slate-100 rounded-full flex items-center justify-center text-3xl font-serif text-slate-400">
                  {user.name.charAt(0)}
                </div>
              </div>
              <div className="mt-16">
                <h3 className="text-xl font-bold text-slate-800">
                  {user.name}
                </h3>
                <p className="text-slate-500 capitalize">{user.role}</p>
                <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
                  <div className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="font-medium shrink-0">Especialidad:</span>
                    <span>{user.specialty || "Derecho General"}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <span className="font-medium shrink-0">Colegiatura:</span>
                    <span>123456-C</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                <UserIcon className="w-5 h-5 text-legal-gold" />
                Información del Perfil Profesional
              </h3>
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="text-sm font-medium text-legal-gold hover:text-legal-gold-light"
                >
                  Editar Perfil
                </button>
              ) : (
                <div className="flex gap-3">
                  <button
                    onClick={() => setIsEditing(false)}
                    className="text-sm font-medium text-slate-500 hover:text-slate-700"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleSave}
                    className="text-sm font-medium px-4 py-1.5 bg-legal-blue text-white rounded-md hover:bg-slate-800"
                  >
                    Guardar
                  </button>
                </div>
              )}
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) =>
                      setEditData({ ...editData, name: e.target.value })
                    }
                    readOnly={!isEditing}
                    className={`w-full px-3 py-2 border rounded-md outline-none ${isEditing ? "border-slate-300 focus:border-legal-gold bg-white" : "border-transparent bg-slate-50 text-slate-700"}`}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    value={editData.email}
                    onChange={(e) =>
                      setEditData({ ...editData, email: e.target.value })
                    }
                    readOnly={!isEditing}
                    className={`w-full px-3 py-2 border rounded-md outline-none ${isEditing ? "border-slate-300 focus:border-legal-gold bg-white" : "border-transparent bg-slate-50 text-slate-700"}`}
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                  <GraduationCap className="w-4 h-4 text-slate-400" />
                  Estudios y Certificaciones
                </label>
                <textarea
                  value={editData.studies}
                  onChange={(e) =>
                    setEditData({ ...editData, studies: e.target.value })
                  }
                  readOnly={!isEditing}
                  rows={2}
                  className={`w-full px-3 py-2 border rounded-md outline-none resize-none ${isEditing ? "border-slate-300 focus:border-legal-gold bg-white" : "border-transparent bg-slate-50 text-slate-700"}`}
                />
              </div>

              <div className="pt-2">
                <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
                  <Users className="w-4 h-4 text-slate-400" />
                  Aprendices / Asistentes a cargo
                </label>
                <input
                  type="text"
                  value={editData.apprentices}
                  onChange={(e) =>
                    setEditData({ ...editData, apprentices: e.target.value })
                  }
                  readOnly={!isEditing}
                  className={`w-full px-3 py-2 border rounded-md outline-none ${isEditing ? "border-slate-300 focus:border-legal-gold bg-white" : "border-transparent bg-slate-50 text-slate-700"}`}
                />
              </div>

              {isEditing && (
                <div className="pt-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Especialidad Principal
                  </label>
                  <select
                    value={editData.specialty}
                    onChange={(e) =>
                      setEditData({ ...editData, specialty: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-md outline-none focus:border-legal-gold bg-white"
                  >
                    <option>Derecho General</option>
                    <option>Derecho Penal</option>
                    <option>Derecho Civil</option>
                    <option>Derecho Laboral</option>
                    <option>Derecho Constitucional</option>
                  </select>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200">
            <div className="px-6 py-4 border-b border-slate-100">
              <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                <Shield className="w-5 h-5 text-slate-400" />
                Privacidad y Seguridad
              </h3>
            </div>
            <div className="p-0">
              {passwordSent && (
                <div className="px-6 py-3 bg-green-50 border-b border-green-100 flex items-center gap-2 text-green-700 text-sm">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  Se ha enviado un correo con instrucciones para cambiar la
                  contraseña.
                </div>
              )}
              <button
                onClick={handlePasswordReset}
                className="w-full flex items-center justify-between px-6 py-4 border-b border-slate-50 hover:bg-slate-50 cursor-pointer text-left focus:outline-none transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Key className="w-5 h-5 text-slate-400" />
                  <div>
                    <p className="font-medium text-slate-800">
                      Cambiar Contraseña
                    </p>
                    <p className="text-sm text-slate-500">
                      Actualizada hace 3 meses
                    </p>
                  </div>
                </div>
              </button>
              <button
                onClick={() => {
                  const t = document.getElementById("notif-toggle");
                  if (t) t.classList.toggle("bg-slate-200");
                  if (t) t.classList.toggle("bg-legal-gold");
                  const thumb = document.getElementById("notif-thumb");
                  if (thumb) thumb.classList.toggle("ml-5");
                  if (thumb) thumb.classList.toggle("ml-0.5");
                }}
                className="w-full flex items-center justify-between px-6 py-4 hover:bg-slate-50 cursor-pointer text-left focus:outline-none transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-slate-400" />
                  <div>
                    <p className="font-medium text-slate-800">
                      Notificaciones de Casos
                    </p>
                    <p className="text-sm text-slate-500">
                      Alertas sobre cambios en jurisprudencia
                    </p>
                  </div>
                </div>
                <div
                  id="notif-toggle"
                  className="w-11 h-6 bg-legal-gold rounded-full relative transition-colors duration-200"
                >
                  <div
                    id="notif-thumb"
                    className="w-5 h-5 bg-white rounded-full mt-0.5 ml-5 shadow transition-all duration-200"
                  ></div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
