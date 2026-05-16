import { useState, useEffect } from "react";
import {
  Search,
  User,
  Briefcase,
  Star,
  ChevronRight,
  ArrowLeft,
  TrendingUp,
  Scale,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Users,
  CheckCircle,
  X,
} from "lucide-react";

interface Abogado {
  id: string;
  name: string;
  specialidad: string;
  casosGanados: number;
  casosTotales: number;
  rating: number;
  historial: {
    titulo: string;
    fecha: string;
    resultado: "Ganado" | "Perdido" | "Acuerdo";
    detalles: string;
  }[];
}

export default function AbogadosListView() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAbogado, setSelectedAbogado] = useState<Abogado | null>(null);
  const [showWizard, setShowWizard] = useState(true);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const abogados: Abogado[] = [
    {
      id: "1",
      name: "Dra. Ana López",
      specialidad: "Derecho Penal",
      casosGanados: 45,
      casosTotales: 50,
      rating: 4.8,
      historial: [
        {
          titulo: "Defensa por Homicidio Culposo",
          fecha: "2025-11-12",
          resultado: "Ganado",
          detalles:
            "Se demostró que no hubo negligencia médica en el procedimiento quirúrgico, logrando absolución total.",
        },
        {
          titulo: "Alegatos por Fraude Corporativo",
          fecha: "2024-03-05",
          resultado: "Acuerdo",
          detalles:
            "Resolución extrajudicial con reparación a las víctimas y reducción de la sanción.",
        },
        {
          titulo: "Caso de Extorsión y Amenazas",
          fecha: "2023-09-20",
          resultado: "Ganado",
          detalles:
            "Evidencia clave refutada por irregularidades en la recolección, culminando en absolución.",
        },
      ],
    },
    {
      id: "2",
      name: "Dr. Carlos Hernández",
      specialidad: "Derecho Civil",
      casosGanados: 120,
      casosTotales: 135,
      rating: 4.9,
      historial: [
        {
          titulo: "Litigio sobre Sucesión Multimillonaria",
          fecha: "2025-08-11",
          resultado: "Ganado",
          detalles:
            "Distribución justa de los activos a favor del cliente demostrando dolo en testamento previo.",
        },
        {
          titulo: "Demanda por Incumplimiento de Contrato",
          fecha: "2023-12-04",
          resultado: "Perdido",
          detalles:
            "La instancia superior consideró fuerza mayor, eximiendo de responsabilidad a la contraparte.",
        },
        {
          titulo: "Disputa de Propiedad por Linderos",
          fecha: "2022-07-22",
          resultado: "Ganado",
          detalles:
            "Restitución exitosa del terreno invadido por delimitación errónea.",
        },
      ],
    },
    {
      id: "3",
      name: "Dra. María Antonieta Salas",
      specialidad: "Derecho Laboral",
      casosGanados: 89,
      casosTotales: 102,
      rating: 4.7,
      historial: [
        {
          titulo: "Despido Sin Justa Causa",
          fecha: "2026-01-10",
          resultado: "Ganado",
          detalles:
            "Reintegro del trabajador a su cargo con pago de salarios caídos tras comprobación de acoso laboral.",
        },
        {
          titulo: "Demanda de Sindicato por Condiciones Inadecuadas",
          fecha: "2025-05-18",
          resultado: "Ganado",
          detalles:
            "Obtención de dotación adecuada y mejora salarial mediante fallo tutelar.",
        },
        {
          titulo: "Reclamación de Pensión de Sobreviviente",
          fecha: "2024-10-30",
          resultado: "Acuerdo",
          detalles:
            "Pago retroactivo acordado con el fondo de pensiones antes de segunda instancia.",
        },
      ],
    },
  ];

  if (selectedAbogado) {
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
        <button
          onClick={() => setSelectedAbogado(null)}
          className="flex items-center gap-2 text-slate-500 hover:text-legal-blue transition-colors font-medium mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al Directorio
        </button>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row gap-8 items-start md:items-center justify-between bg-slate-50">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 bg-white border border-slate-200 shadow-sm rounded-full flex items-center justify-center shrink-0">
                <User className="w-10 h-10 text-legal-gold" />
              </div>
              <div>
                <h2 className="text-3xl font-serif font-bold text-legal-blue">
                  {selectedAbogado.name}
                </h2>
                <div className="flex items-center gap-3 mt-2 text-slate-600">
                  <div className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4 text-legal-gold" />
                    <span className="font-medium">
                      {selectedAbogado.specialidad}
                    </span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-legal-gold text-legal-gold" />
                    <span className="font-bold text-slate-800">
                      {selectedAbogado.rating}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-center px-6 py-3 bg-white rounded-lg border border-slate-100 shadow-sm">
                <p className="text-2xl font-bold text-green-600">
                  {Math.round(
                    (selectedAbogado.casosGanados /
                      selectedAbogado.casosTotales) *
                      100,
                  )}
                  %
                </p>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                  Tasa de Éxito
                </p>
              </div>
              <div className="text-center px-6 py-3 bg-white rounded-lg border border-slate-100 shadow-sm">
                <p className="text-2xl font-bold text-legal-blue">
                  {selectedAbogado.casosTotales}
                </p>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                  Casos Totales
                </p>
              </div>
            </div>
          </div>

          <div className="p-8">
            <h3 className="flex items-center gap-2 text-xl font-bold text-legal-blue mb-6">
              <Scale className="w-6 h-6 text-legal-gold" />
              Historial de Casos Destacados
            </h3>

            <div className="space-y-6">
              {selectedAbogado.historial.map((caso, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-5 bg-slate-50 border border-slate-200 rounded-xl hover:shadow-md transition-shadow"
                >
                  <div className="shrink-0 mt-1">
                    {caso.resultado === "Ganado" && (
                      <CheckCircle2 className="w-6 h-6 text-green-500" />
                    )}
                    {caso.resultado === "Perdido" && (
                      <XCircle className="w-6 h-6 text-red-500" />
                    )}
                    {caso.resultado === "Acuerdo" && (
                      <TrendingUp className="w-6 h-6 text-legal-gold" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-2">
                      <h4 className="font-bold text-slate-800 text-lg">
                        {caso.titulo}
                      </h4>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-slate-500">
                          {caso.fecha}
                        </span>
                        <span
                          className={`px-3 py-1 text-xs font-bold rounded-full ${
                            caso.resultado === "Ganado"
                              ? "bg-green-100 text-green-700"
                              : caso.resultado === "Perdido"
                                ? "bg-red-100 text-red-700"
                                : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {caso.resultado}
                        </span>
                      </div>
                    </div>
                    <p className="text-slate-600 leading-relaxed text-sm">
                      {caso.detalles}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-blue-50/50 p-6 rounded-xl border border-blue-100">
              <h3 className="font-bold text-lg text-legal-blue mb-4">
                Contactar a {selectedAbogado.name}
              </h3>
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setToastMessage(
                    "Mensaje enviado. El abogado se contactará pronto.",
                  );
                  setSelectedAbogado(null);
                }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Motivo de Consulta
                    </label>
                    <select
                      className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-legal-blue outline-none"
                      required
                    >
                      <option value="">Seleccione una opción</option>
                      <option value="asesoria">Asesoría Inicial</option>
                      <option value="representacion">
                        Representación Legal
                      </option>
                      <option value="urgencia">Caso de Urgencia</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Tu Teléfono
                    </label>
                    <input
                      type="tel"
                      placeholder="Número de contacto"
                      className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-legal-blue outline-none"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Mensaje Breve
                  </label>
                  <textarea
                    rows={3}
                    className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-legal-blue outline-none resize-none"
                    placeholder="Describa brevemente su caso..."
                    required
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 bg-legal-blue hover:bg-slate-800 text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5" /> Enviar Solicitud de
                  Contacto
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const filteredAbogados = abogados.filter(
    (abogado) =>
      abogado.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      abogado.specialidad.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  if (showWizard) {
    const caseTypes = [
      {
        label: "Divorcio o Familia",
        search: "Familia",
        icon: Users,
        color: "text-rose-500",
      },
      {
        label: "Terrenos o Propiedades",
        search: "Civil",
        icon: Scale,
        color: "text-blue-500",
      },
      {
        label: "Despido o Problemas Laborales",
        search: "Laboral",
        icon: Briefcase,
        color: "text-amber-500",
      },
      {
        label: "Narcotráfico o Delitos",
        search: "Penal",
        icon: AlertCircle,
        color: "text-red-500",
      },
    ];

    return (
      <div className="space-y-6 max-w-3xl mx-auto mt-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-serif font-bold text-legal-blue mb-4">
            ¿Qué tipo de caso necesita tratar?
          </h2>
          <p className="text-slate-500">
            Seleccione la categoría de su proceso para encontrar al abogado
            mejor calificado en ese tema.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {caseTypes.map((type) => (
            <button
              key={type.label}
              onClick={() => {
                setSearchTerm(type.search);
                setShowWizard(false);
              }}
              className="flex items-center gap-4 p-6 bg-white rounded-xl shadow-sm border border-slate-200 hover:border-legal-gold hover:shadow-md transition-all text-left"
            >
              <div className={`p-4 bg-slate-50 rounded-full ${type.color}`}>
                <type.icon className="w-8 h-8" />
              </div>
              <span className="font-bold text-lg text-slate-800">
                {type.label}
              </span>
            </button>
          ))}
          <button
            onClick={() => setShowWizard(false)}
            className="flex items-center gap-4 p-6 bg-slate-50 rounded-xl shadow-sm border border-slate-200 hover:bg-slate-100 transition-all text-left col-span-1 md:col-span-2"
          >
            <div className="p-4 bg-white rounded-full text-slate-500">
              <Search className="w-8 h-8" />
            </div>
            <div>
              <span className="font-bold text-lg text-slate-800 block">
                Otro tipo de caso
              </span>
              <span className="text-slate-500 text-sm">
                Ver todos los abogados disponibles
              </span>
            </div>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-300 relative">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-slate-900 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-5 z-50">
          <CheckCircle className="w-5 h-5 text-legal-gold" />
          <span className="font-medium">{toastMessage}</span>
          <button
            onClick={() => setToastMessage("")}
            className="ml-4 hover:bg-slate-800 p-1 rounded-full"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-legal-blue">
            Directorio de Abogados
          </h2>
          <p className="text-slate-500 mt-2">
            Encuentre un profesional para su caso y revise su historial de
            éxito.
          </p>
        </div>
        <button
          onClick={() => setShowWizard(true)}
          className="text-sm font-medium text-legal-blue hover:text-legal-gold transition-colors"
        >
          Cambiar tipo de caso
        </button>
      </header>

      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Buscar por nombre o especialidad..."
          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-legal-gold focus:border-legal-gold outline-none shadow-sm"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredAbogados.map((abogado) => (
          <div
            key={abogado.id}
            className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-slate-500" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-legal-blue">
                  {abogado.name}
                </h3>
                <div className="flex items-center gap-1 text-sm text-slate-500">
                  <Briefcase className="w-4 h-4" />
                  <span>{abogado.specialidad}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-center">
                <p className="text-2xl font-bold text-green-600">
                  {Math.round(
                    (abogado.casosGanados / abogado.casosTotales) * 100,
                  )}
                  %
                </p>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                  Éxito
                </p>
              </div>
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-center flex flex-col justify-center items-center">
                <div className="flex items-center gap-1 text-legal-gold">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="text-xl font-bold">{abogado.rating}</span>
                </div>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">
                  Calificación
                </p>
              </div>
            </div>

            <button
              onClick={() => setSelectedAbogado(abogado)}
              className="w-full flex items-center justify-center gap-2 py-2 border border-legal-blue text-legal-blue font-medium rounded-lg hover:bg-legal-blue hover:text-white transition-colors"
            >
              Ver Historial Completo
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
