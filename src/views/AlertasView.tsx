import { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  AlertCircle,
  CheckCircle2,
  CalendarPlus,
  X,
} from "lucide-react";
import { User } from "../types";

interface AlertasViewProps {
  user: User;
}

export default function AlertasView({ user }: AlertasViewProps) {
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const alertas = [
    {
      id: 1,
      tipo: "Audiencia de Sentencia",
      caso: "Radicado 110016000000202300456",
      juez: user.role === "juez" ? user.name : "Dra. María Antonieta Salas",
      fecha: "15 de Mayo de 2026",
      hora: "09:00 AM",
      lugar: "Sala 4, Complejo Judicial de Paloquemao",
      estado: "Pendiente",
      urgencia: "media",
    },
    {
      id: 2,
      tipo: "Vencimiento de Términos probatorios",
      caso: "Radicado 110016000000202200123",
      juez: user.role === "juez" ? user.name : "Dr. Carlos Hernández",
      fecha: "12 de Mayo de 2026",
      hora: "11:59 PM",
      lugar: "Presentación virtual (Portal Judicial)",
      estado: "Urgente",
      urgencia: "alta",
    },
    {
      id: 3,
      tipo: "Notificación de Fallo",
      caso: "Proceso Laboral 2023-010",
      juez: user.role === "juez" ? user.name : "Dra. Lucia Gómez",
      fecha: "10 de Mayo de 2026",
      hora: "08:00 AM",
      lugar: "Juzgado 2 Laboral",
      estado: "Completado",
      urgencia: "baja",
    },
  ];

  // Si es juez, solo mostramos las alertas de los casos asignados a él/ella.
  const alertasFiltradas =
    user.role === "juez"
      ? alertas.filter((a) => a.juez === user.name)
      : alertas;

  return (
    <div className="space-y-6 relative">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-slate-900 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-5 z-50">
          <CalendarPlus className="w-5 h-5 text-legal-gold" />
          <span className="font-medium">{toastMessage}</span>
          <button
            onClick={() => setToastMessage("")}
            className="ml-4 hover:bg-slate-800 p-1 rounded-full"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <header>
        <h2 className="text-3xl font-serif font-bold text-legal-blue">
          Alertas y Citaciones
        </h2>
        <p className="text-slate-500 mt-2">
          Gestione sus fechas de citación, audiencias de sentencia y
          vencimientos de términos.
        </p>
      </header>

      <div className="grid gap-4">
        {alertasFiltradas.map((alerta) => (
          <div
            key={alerta.id}
            className={`bg-white p-6 rounded-xl shadow-sm border-l-4 flex flex-col xl:flex-row xl:items-center justify-between gap-6 hover:shadow-md transition-shadow
            ${
              alerta.urgencia === "alta"
                ? "border-l-red-500 border border-slate-200"
                : alerta.urgencia === "media"
                  ? "border-l-amber-500 border border-slate-200"
                  : "border-l-green-500 border border-slate-200"
            }`}
          >
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                {alerta.urgencia === "alta" ? (
                  <AlertCircle className="w-5 h-5 text-red-500" />
                ) : alerta.urgencia === "media" ? (
                  <AlertCircle className="w-5 h-5 text-amber-500" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                )}
                <h3 className="font-bold text-lg text-slate-800">
                  {alerta.tipo}
                </h3>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    alerta.estado === "Urgente"
                      ? "bg-red-100 text-red-700"
                      : alerta.estado === "Pendiente"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-green-100 text-green-700"
                  }`}
                >
                  {alerta.estado}
                </span>
              </div>
              <p className="text-slate-600 font-medium mb-4">{alerta.caso}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-legal-gold" />
                  <span className="font-medium text-slate-700">
                    {alerta.fecha}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-legal-gold" />
                  <span>{alerta.hora}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-legal-gold" />
                  <span>{alerta.lugar}</span>
                </div>
                <div className="flex items-center gap-2 sm:col-span-2">
                  <span className="font-medium text-slate-700 mr-1">
                    Juez a cargo:
                  </span>
                  <span>{alerta.juez}</span>
                </div>
              </div>
            </div>
            {alerta.estado !== "Completado" && (
              <div className="flex flex-col sm:flex-row xl:flex-col gap-2 shrink-0">
                <button
                  onClick={() =>
                    setToastMessage(
                      "Evento añadido al calendario personal con éxito.",
                    )
                  }
                  className="px-4 py-2 bg-legal-blue text-white rounded-lg font-medium hover:bg-slate-800 transition-colors w-full xl:w-auto"
                >
                  Añadir a Calendario
                </button>
                <button
                  onClick={() =>
                    setToastMessage(
                      `Expediente ${alerta.caso} solicitado. Redirigiendo...`,
                    )
                  }
                  className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg font-medium hover:bg-slate-50 transition-colors w-full xl:w-auto"
                >
                  Ver Detalles del Caso
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
