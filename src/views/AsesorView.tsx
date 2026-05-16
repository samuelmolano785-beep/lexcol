import { useState } from "react";
import { generateLegalStrategyStream } from "../lib/gemini";
import Markdown from "react-markdown";
import {
  Scale,
  ShieldAlert,
  ShieldCheck,
  Loader2,
  PieChart as PieChartIcon,
  TrendingUp,
  AlertTriangle,
  Clock,
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const COLORS = ["#10b981", "#ef4444", "#f59e0b"]; // Verde, Rojo, Amarillo

export default function AsesorView() {
  const [caseDescription, setCaseDescription] = useState("");
  const [clientRole, setClientRole] = useState<"victima" | "acusado">(
    "victima",
  );
  const [strategy, setStrategy] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showStats, setShowStats] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!caseDescription.trim()) return;

    setIsLoading(true);
    setError(null);
    setStrategy(""); // Clear strategy before new stream starts
    setShowStats(false);
    try {
      const stream = generateLegalStrategyStream(caseDescription, clientRole);
      for await (const chunk of stream) {
        setStrategy((prev) => (prev || "") + chunk);
      }
      setShowStats(true); // Mostrar estadísticas al finalizar
    } catch (err: any) {
      setError(err.message || "Error desconocido.");
    } finally {
      setIsLoading(false);
    }
  };

  // Datos simulados para las gráficas
  const probabilidadData = [
    {
      name: "Probabilidad de Ganar",
      value: clientRole === "victima" ? 75 : 60,
    },
    {
      name: "Probabilidad de Perder",
      value: clientRole === "victima" ? 15 : 30,
    },
    { name: "Acuerdo / Conciliación", value: 10 },
  ];

  const sentenciaData = [
    {
      name: "Absolución / No Cárcel",
      años: clientRole === "acusado" ? 65 : 20,
    },
    { name: "Penas Menores (1-3 años)", años: 25 },
    {
      name: "Penas Mayores (+4 años)",
      años: clientRole === "acusado" ? 10 : 55,
    },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-serif font-bold text-legal-blue">
          Simulador de Resultado de Casos
        </h2>
        <p className="text-slate-500 mt-2">
          Evalúe la viabilidad de su caso con IA, detecte riesgos y obtenga
          probabilidades estadísticas.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Formulario */}
        <div className="lg:col-span-4 space-y-6">
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-xl shadow-sm border border-slate-200"
          >
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-800 mb-2">
                ¿A quién está defendiendo?
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setClientRole("victima")}
                  className={`flex flex-col items-center justify-center p-4 border rounded-lg transition-all ${
                    clientRole === "victima"
                      ? "border-legal-gold bg-legal-gold/5 text-legal-gold-light ring-1 ring-legal-gold"
                      : "border-slate-200 text-slate-500 hover:border-slate-300"
                  }`}
                >
                  <ShieldAlert
                    className={`w-6 h-6 mb-2 ${clientRole === "victima" ? "text-legal-gold" : ""}`}
                  />
                  <span className="font-medium text-sm text-center">
                    Víctima / Demandante
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setClientRole("acusado")}
                  className={`flex flex-col items-center justify-center p-4 border rounded-lg transition-all ${
                    clientRole === "acusado"
                      ? "border-legal-blue bg-legal-blue/5 text-legal-blue ring-1 ring-legal-blue"
                      : "border-slate-200 text-slate-500 hover:border-slate-300"
                  }`}
                >
                  <ShieldCheck
                    className={`w-6 h-6 mb-2 ${clientRole === "acusado" ? "text-legal-blue" : ""}`}
                  />
                  <span className="font-medium text-sm text-center">
                    Acusado / Demandado
                  </span>
                </button>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-800 mb-2">
                Pruebas y Descripción del Caso
              </label>
              <textarea
                required
                value={caseDescription}
                onChange={(e) => setCaseDescription(e.target.value)}
                rows={8}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-legal-gold focus:border-legal-gold outline-none resize-none"
                placeholder="Describa los hechos, pruebas y contexto. La IA detectará los posibles argumentos de la otra parte..."
              />
            </div>

            <button
              type="submit"
              disabled={isLoading || !caseDescription.trim()}
              className="w-full bg-legal-blue hover:bg-slate-800 disabled:bg-slate-400 disabled:cursor-not-allowed text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Ejecutando Simulación...
                </>
              ) : (
                <>
                  <TrendingUp className="w-5 h-5" />
                  Simular Resultado
                </>
              )}
            </button>
          </form>
        </div>

        {/* Resultados */}
        <div className="lg:col-span-8 space-y-6">
          {error && (
            <div className="p-4 bg-red-50 text-red-700 border border-red-200 rounded-xl">
              <p className="font-medium">Error en la simulación:</p>
              <p className="text-sm mt-1">{error}</p>
            </div>
          )}

          {showStats && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="font-bold text-slate-700 flex items-center gap-2 mb-4">
                  <PieChartIcon className="w-5 h-5 text-legal-gold" />
                  Probabilidad de Éxito
                </h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={probabilidadData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {probabilidadData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <RechartsTooltip formatter={(value) => `${value}%`} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-4 text-xs font-medium text-slate-500 mt-2">
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full bg-[#10b981]"></span>
                    Ganar
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full bg-[#ef4444]"></span>
                    Perder
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full bg-[#f59e0b]"></span>
                    Acuerdo
                  </span>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="font-bold text-slate-700 flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-legal-gold" />
                  Estimación de Penas / Consecuencias
                </h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={sentenciaData}
                      layout="vertical"
                      margin={{ top: 0, right: 30, left: 40, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                      <XAxis type="number" unit="%" />
                      <YAxis
                        type="category"
                        dataKey="name"
                        width={100}
                        tick={{ fontSize: 11 }}
                      />
                      <RechartsTooltip
                        formatter={(value) => `${value}% probabilidad`}
                      />
                      <Bar
                        dataKey="años"
                        fill="#1e3a8a"
                        radius={[0, 4, 4, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 flex items-start gap-4">
                  <div className="p-3 bg-amber-100 text-amber-600 rounded-lg shrink-0">
                    <AlertTriangle className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">
                      Principales Riesgos
                    </h4>
                    <p className="text-sm text-slate-600 mt-1">
                      El argumento de la contraparte podría enfocarse en la
                      falta de material probatorio directo. Reforzar con
                      peritajes adicionales.
                    </p>
                  </div>
                </div>

                <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 flex items-start gap-4">
                  <div className="p-3 bg-blue-100 text-blue-600 rounded-lg shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">
                      Tiempo Aproximado
                    </h4>
                    <p className="text-sm text-slate-600 mt-1">
                      Debido a la congestión judicial actual, se estima una
                      duración de <strong>1.5 a 2 años</strong> para llegar a
                      fallo de primera instancia.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {strategy ? (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
              <div className="bg-slate-50 border-b border-slate-200 px-6 py-4">
                <h3 className="font-serif font-bold text-lg text-legal-blue">
                  Análisis Profundo y Jurisprudencia
                </h3>
              </div>
              <div className="p-8 prose prose-slate max-w-none prose-headings:font-serif prose-headings:text-legal-blue prose-a:text-legal-gold overflow-auto max-h-[500px]">
                <Markdown>{strategy}</Markdown>
              </div>
            </div>
          ) : (
            !isLoading && (
              <div className="h-full bg-white rounded-xl border border-slate-200 border-dashed flex flex-col items-center justify-center p-12 text-center min-h-[400px]">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <TrendingUp className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-medium text-slate-700 mb-2">
                  Simulador Inactivo
                </h3>
                <p className="text-slate-500 max-w-md">
                  Ingrese los detalles del caso para obtener probabilidades de
                  éxito, riesgos y una estrategia generada por la IA judicial.
                </p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
