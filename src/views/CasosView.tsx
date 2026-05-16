import { useState } from "react";
import { User } from "../types";
import {
  Folder,
  FileText,
  Calendar,
  Clock,
  AlertCircle,
  Search,
  Plus,
  UploadCloud,
  Users,
  ChevronRight,
  X,
  MessageSquare,
  PlusCircle,
} from "lucide-react";

interface CasosViewProps {
  user: User;
}

export default function CasosView({ user }: CasosViewProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    title: string;
    content: React.ReactNode;
  }>({ isOpen: false, title: "", content: null });

  const openModal = (title: string, content: React.ReactNode) => {
    setModalState({ isOpen: true, title, content });
  };

  const closeModal = () => {
    setModalState({ isOpen: false, title: "", content: null });
  };

  // Dummy data
  const casosAbogado = [
    {
      id: "1",
      radicado: "2023-00124",
      cliente: "Juan Pérez",
      tipo: "Penal",
      estado: "Etapa de Juicio",
      proximaAudiencia: "2026-05-20T10:00:00",
      documentos: 8,
    },
    {
      id: "2",
      radicado: "2024-00451",
      cliente: "Empresa XYZ S.A.",
      tipo: "Laboral",
      estado: "Conciliación",
      proximaAudiencia: "2026-05-25T14:30:00",
      documentos: 12,
    },
    {
      id: "3",
      radicado: "2025-00089",
      cliente: "María Gómez",
      tipo: "Civil",
      estado: "Admisión de Demanda",
      proximaAudiencia: null,
      documentos: 3,
    },
  ];

  const expedientesJuez = [
    {
      id: "1",
      radicado: "2023-00124",
      demandante: "Fiscalía General",
      demandado: "Juan Pérez",
      tipo: "Penal",
      estado: "Juicio Oral",
      vencimientoTerminos: "2026-06-15",
      documentos: 45,
    },
    {
      id: "2",
      radicado: "2026-00012",
      demandante: "Carlos Ruiz",
      demandado: "Constructora Beta",
      tipo: "Civil",
      estado: "Pruebas",
      vencimientoTerminos: "2026-05-30",
      documentos: 22,
    },
  ];

  const casosCiudadano = [
    {
      id: "1",
      radicado: "2024-00451",
      abogado: "Dra. Ana López",
      tipo: "Laboral",
      estado: "Fijación de fecha para audiencia de conciliación",
      ultimaActualizacion: "2026-05-14",
      progreso: 45,
    },
  ];

  return (
    <div className="space-y-6 relative">
      {modalState.isOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-lg text-legal-blue">
                {modalState.title}
              </h3>
              <button
                onClick={closeModal}
                className="text-slate-400 hover:bg-slate-200 rounded-full p-1 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">{modalState.content}</div>
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-legal-blue text-white rounded-lg font-medium hover:bg-slate-800 transition-colors"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-legal-blue">
            {user.role === "juez"
              ? "Gestión de Expedientes"
              : user.role === "abogado"
                ? "Mis Casos y Clientes"
                : "Seguimiento de mis Procesos"}
          </h2>
          <p className="text-slate-500 mt-2">
            {user.role === "juez"
              ? "Control de procesos judiciales, partes involucradas y vencimiento de términos."
              : user.role === "abogado"
                ? "Administra tus casos activos, documentos y agenda de audiencias."
                : "Conoce en tiempo real el estado y los avances de tus trámites legales."}
          </p>
        </div>
        {user.role !== "ciudadano" && (
          <button
            onClick={() =>
              openModal(
                user.role === "juez" ? "Nuevo Expediente" : "Nuevo Caso",
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 text-blue-800 rounded-lg flex items-center gap-3">
                    <PlusCircle className="w-6 h-6 text-blue-500" />
                    <p className="text-sm font-medium">
                      Complete los datos para aperturar el nuevo proceso legal.
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Tipo de Proceso
                    </label>
                    <select className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-legal-blue outline-none">
                      <option>Penal</option>
                      <option>Civil</option>
                      <option>Laboral</option>
                      <option>Familia</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Nombre de la contraparte / Cliente
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-legal-blue outline-none"
                      placeholder="Nombre completo"
                    />
                  </div>
                  <button
                    className="w-full bg-legal-blue text-white py-2 rounded-lg font-medium hover:bg-slate-800 transition-colors"
                    onClick={() => {
                      alert("Proceso creado exitosamente");
                      closeModal();
                    }}
                  >
                    Confirmar Creación
                  </button>
                </div>,
              )
            }
            className="flex items-center gap-2 px-4 py-2 bg-legal-blue text-white rounded-lg font-medium hover:bg-slate-800 transition-colors shrink-0"
          >
            <Plus className="w-5 h-5" />
            {user.role === "juez" ? "Nuevo Expediente" : "Nuevo Caso"}
          </button>
        )}
      </header>

      {user.role !== "ciudadano" && (
        <div className="flex bg-white rounded-xl shadow-sm border border-slate-200 p-2">
          <div className="flex-1 flex items-center gap-3 px-4">
            <Search className="w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar por radicado, nombre o tipo de proceso..."
              className="w-full bg-transparent border-none focus:ring-0 text-slate-700 placeholder-slate-400 py-2 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      )}

      {/* VISTA ABOGADO */}
      {user.role === "abogado" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {casosAbogado.map((caso) => (
              <div
                key={caso.id}
                className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-bold text-legal-gold uppercase tracking-wider">
                      {caso.tipo}
                    </span>
                    <h3 className="font-bold text-lg text-legal-blue mt-1">
                      Radicado: {caso.radicado}
                    </h3>
                    <div className="flex items-center gap-2 mt-2 text-slate-600">
                      <Users className="w-4 h-4" />
                      <span className="text-sm font-medium">
                        Cliente: {caso.cliente}
                      </span>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full border border-blue-100">
                    {caso.estado}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-slate-100">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-500 font-medium">
                        Próxima Audiencia
                      </p>
                      <p className="text-sm font-semibold text-slate-800">
                        {caso.proximaAudiencia
                          ? new Date(caso.proximaAudiencia).toLocaleDateString()
                          : "Por definir"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <FileText className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="text-xs text-slate-500 font-medium">
                        Documentos
                      </p>
                      <p className="text-sm font-semibold text-slate-800">
                        {caso.documentos} archivos
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() =>
                      openModal(
                        "Subir PDF al Caso",
                        <div className="space-y-4">
                          <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer">
                            <UploadCloud className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                            <p className="text-slate-600 font-medium">
                              Arrastra y suelta tu archivo PDF aquí
                            </p>
                            <p className="text-xs text-slate-400 mt-1">
                              o haz clic para explorar
                            </p>
                            <input
                              type="file"
                              accept="application/pdf"
                              className="hidden"
                              id="file-upload"
                            />
                            <label
                              htmlFor="file-upload"
                              className="mt-4 px-4 py-2 bg-slate-200 text-slate-700 rounded block w-max mx-auto text-sm cursor-pointer hover:bg-slate-300"
                            >
                              Seleccionar Archivo
                            </label>
                          </div>
                          <button
                            className="w-full bg-legal-blue text-white py-2 rounded-lg font-medium hover:bg-slate-800 transition-colors"
                            onClick={() => {
                              alert(
                                "Archivo anexado exitosamente al expediente.",
                              );
                              closeModal();
                            }}
                          >
                            Subir Archivo
                          </button>
                        </div>,
                      )
                    }
                    className="flex-1 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 transition-colors flex items-center justify-center gap-2"
                  >
                    <UploadCloud className="w-4 h-4" /> Subir PDF
                  </button>
                  <button
                    onClick={() =>
                      openModal(
                        `Expediente ${caso.radicado}`,
                        <div className="space-y-4">
                          <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                            <h4 className="font-bold text-slate-800">
                              {caso.cliente}
                            </h4>
                            <p className="text-sm text-slate-500">
                              Proceso {caso.tipo}
                            </p>
                          </div>
                          <p className="text-sm text-slate-600">
                            Mostrando resumen de documentos... (Funcionalidad
                            emulada)
                          </p>
                        </div>,
                      )
                    }
                    className="flex-1 py-2 text-legal-blue border border-legal-blue rounded-lg text-sm font-medium hover:bg-legal-blue hover:text-white transition-colors flex items-center justify-center gap-1"
                  >
                    Ver Expediente <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-6">
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-4">
                <AlertCircle className="w-5 h-5 text-amber-500" />
                Vencimientos Cercanos
              </h3>
              <div className="space-y-3">
                <div className="bg-white p-3 rounded-lg border border-red-100 border-l-4 border-l-red-500 shadow-sm">
                  <p className="text-xs text-slate-500">Rad. 2023-00124</p>
                  <p className="font-semibold text-sm text-slate-800">
                    Recurso de Apelación
                  </p>
                  <p className="text-xs text-red-600 font-medium flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3" /> Vence en 2 días
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VISTA JUEZ */}
      {user.role === "juez" && (
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-medium">
                  <tr>
                    <th className="px-6 py-4">Radicado</th>
                    <th className="px-6 py-4">Proceso / Tipo</th>
                    <th className="px-6 py-4">Partes</th>
                    <th className="px-6 py-4">Vencimiento Términos</th>
                    <th className="px-6 py-4">Estado</th>
                    <th className="px-6 py-4 text-right">Acción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {expedientesJuez.map((expediente) => (
                    <tr
                      key={expediente.id}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="px-6 py-4 font-bold text-legal-blue">
                        {expediente.radicado}
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-medium text-slate-800">
                          {expediente.tipo}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-xs">
                          <p>
                            <span className="text-slate-500">Dte:</span>{" "}
                            {expediente.demandante}
                          </p>
                          <p>
                            <span className="text-slate-500">Ddo:</span>{" "}
                            {expediente.demandado}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
                          <Clock className="w-3 h-3" />
                          {expediente.vencimientoTerminos}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full">
                          {expediente.estado}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() =>
                            openModal(
                              `Expediente ${expediente.radicado}`,
                              <div className="p-4 bg-slate-50 rounded-lg text-slate-700 text-sm">
                                Este expediente incluye{" "}
                                <strong>
                                  {expediente.documentos} documentos
                                </strong>{" "}
                                anexos y actualmente se encuentra en la etapa de{" "}
                                <strong>{expediente.estado}</strong> con fecha
                                límite para el {expediente.vencimientoTerminos}.
                              </div>,
                            )
                          }
                          className="p-2 text-slate-400 hover:text-legal-blue hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Folder className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* VISTA CIUDADANO */}
      {user.role === "ciudadano" && (
        <div className="grid gap-6">
          {casosCiudadano.map((caso) => (
            <div
              key={caso.id}
              className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-legal-blue">
                    Proceso {caso.tipo}
                  </h3>
                  <p className="text-slate-500 text-sm mt-1">
                    Radicado:{" "}
                    <span className="font-medium text-slate-700">
                      {caso.radicado}
                    </span>
                  </p>
                </div>
                <span className="px-3 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-full border border-green-100">
                  Activo
                </span>
              </div>

              <div className="p-6 bg-slate-50">
                <div className="mb-2 flex justify-between text-sm font-medium text-slate-700">
                  <span>Progreso estimado</span>
                  <span>{caso.progreso}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2.5 mb-6">
                  <div
                    className="bg-legal-gold h-2.5 rounded-full"
                    style={{ width: `${caso.progreso}%` }}
                  ></div>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 mb-6">
                  <div className="flex-1">
                    <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-2">
                      Estado Actual
                    </p>
                    <p className="font-medium text-slate-800">{caso.estado}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      Actualizado el: {caso.ultimaActualizacion}
                    </p>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-2">
                      Abogado Asignado
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-legal-blue/10 rounded-full flex items-center justify-center">
                        <Users className="w-5 h-5 text-legal-blue" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">
                          {caso.abogado}
                        </p>
                        <button
                          onClick={() =>
                            openModal(
                              `Chat con ${caso.abogado}`,
                              <div className="space-y-4">
                                <div className="flex gap-3 bg-white p-3 rounded-lg shadow-sm border border-slate-100">
                                  <MessageSquare className="w-5 h-5 text-legal-blue shrink-0 mt-0.5" />
                                  <p className="text-sm text-slate-600">
                                    Iniciando canal de comunicación seguro y
                                    confidencial. Todas las conversaciones están
                                    protegidas por el secreto profesional.
                                  </p>
                                </div>
                                <textarea
                                  className="w-full p-3 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-legal-blue"
                                  rows={3}
                                  placeholder="Escribe tu mensaje al abogado..."
                                ></textarea>
                                <button
                                  className="px-4 py-2 bg-legal-blue text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors w-full"
                                  onClick={() => {
                                    alert("Mensaje enviado al profesional.");
                                    closeModal();
                                  }}
                                >
                                  Enviar Mensaje
                                </button>
                              </div>,
                            )
                          }
                          className="text-xs text-legal-blue hover:underline font-medium"
                        >
                          Contactar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-6">
                  <h4 className="flex items-center gap-2 font-bold text-legal-blue mb-4">
                    <FileText className="w-5 h-5 text-legal-gold" />
                    Registro de Actuaciones (Estrategia para Ganar)
                  </h4>
                  <div className="space-y-4">
                    <div className="border-l-2 border-legal-gold pl-4 relative">
                      <div className="w-3 h-3 bg-legal-gold rounded-full absolute -left-[7px] top-1"></div>
                      <p className="text-sm font-bold text-slate-800">
                        Radicación de Demanda
                      </p>
                      <p className="text-xs text-slate-500 mb-1">
                        10 de Mayo de 2026
                      </p>
                      <p className="text-sm text-slate-600">
                        El abogado presentó la demanda aportando 12 documentos
                        probatorios iniciales.
                      </p>
                    </div>
                    <div className="border-l-2 border-slate-300 pl-4 relative">
                      <div className="w-3 h-3 bg-slate-300 rounded-full absolute -left-[7px] top-1"></div>
                      <p className="text-sm font-bold text-slate-800">
                        Admisión de la Demanda
                      </p>
                      <p className="text-xs text-slate-500 mb-1">
                        14 de Mayo de 2026
                      </p>
                      <p className="text-sm text-slate-600">
                        Juzgado admite la demanda y se ordena notificar a la
                        contraparte.
                      </p>
                    </div>
                    <div className="border-l-2 border-slate-300 pl-4 relative">
                      <div className="w-3 h-3 bg-slate-300 rounded-full absolute -left-[7px] top-1"></div>
                      <p className="text-sm font-bold text-slate-800">
                        Recopilación de Testimonios
                      </p>
                      <p className="text-xs text-slate-500 mb-1">En curso</p>
                      <p className="text-sm text-slate-600">
                        El equipo legal está reuniendo dos declaraciones clave
                        para fortalecer el caso.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
