import { useState, useRef } from "react";
import {
  BookOpen,
  Search,
  ArrowLeft,
  FileText,
  Scale,
  Target,
  Edit3,
  Loader2,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import Markdown from "react-markdown";
import { regenerateStrategyStream } from "../lib/gemini";
import { User } from "../types";

interface Sentencia {
  id: string;
  title: string;
  date: string;
  result: string;
  juez: string;
  problema: string;
  documentacion: string;
  estrategia: string;
  leyes: string[];
}

function SentenciaDetail({
  sentencia,
  onClose,
}: {
  sentencia: Sentencia;
  onClose: () => void;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedProblema, setEditedProblema] = useState(sentencia.problema);
  const [aiStrategy, setAiStrategy] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // File upload state simulation
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleRegenerate = async () => {
    setIsGenerating(true);
    setAiStrategy("");
    setError(null);
    setIsEditing(false); // Close edit mode after submitting

    try {
      const stream = regenerateStrategyStream(editedProblema);
      for await (const chunk of stream) {
        setAiStrategy((prev) => (prev || "") + chunk);
      }
    } catch (err: any) {
      setError(err.message || "Error al generar la nueva estrategia.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploadedFiles((prev) => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
      <button
        onClick={onClose}
        className="flex items-center gap-2 text-slate-500 hover:text-legal-blue transition-colors font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver a las sentencias
      </button>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-legal-blue px-8 py-6 text-white text-center sm:text-left">
          <span className="inline-block px-3 py-1 bg-legal-gold/20 text-legal-gold-light border border-legal-gold/30 rounded-full text-xs font-bold tracking-wider mb-3">
            {sentencia.result}
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold mb-2">
            {sentencia.title}
          </h2>
          <div className="flex flex-wrap gap-4 text-sm text-slate-300 justify-center sm:justify-start">
            <span>Radicado: {sentencia.id}</span>
            <span>•</span>
            <span>Juez: {sentencia.juez}</span>
            <span>•</span>
            <span>Fecha: {sentencia.date}</span>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <section>
            <div className="flex justify-between items-center mb-3">
              <h3 className="flex items-center gap-2 text-lg font-bold text-legal-blue">
                <AlertCircle className="w-5 h-5 text-legal-gold" />
                Problema / Hechos del Caso
              </h3>
              {!isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2 text-sm font-medium text-legal-gold hover:text-legal-gold-light"
                >
                  <Edit3 className="w-4 h-4" />
                  Editar Hechos
                </button>
              )}
            </div>

            {isEditing ? (
              <div className="space-y-4">
                <textarea
                  value={editedProblema}
                  onChange={(e) => setEditedProblema(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-legal-gold focus:border-legal-gold outline-none resize-none"
                  rows={4}
                  placeholder="Describa los nuevos hechos del caso..."
                />
                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      setEditedProblema(sentencia.problema);
                    }}
                    className="px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-700"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleRegenerate}
                    disabled={isGenerating || !editedProblema.trim()}
                    className="flex items-center gap-2 px-5 py-2 bg-legal-blue hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors disabled:bg-slate-400"
                  >
                    {isGenerating ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Target className="w-4 h-4" />
                    )}
                    Regenerar Estrategia con IA
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 text-slate-700 leading-relaxed">
                {editedProblema}
              </div>
            )}
          </section>

          {error && (
            <div className="p-4 bg-red-50 text-red-700 border border-red-200 rounded-xl mb-4">
              <p className="font-medium">Error al generar:</p>
              <p className="text-sm mt-1">{error}</p>
            </div>
          )}

          {aiStrategy && (
            <section className="bg-legal-gold/5 p-6 rounded-xl border border-legal-gold/20 mt-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-legal-gold"></div>
              <h3 className="flex items-center gap-2 text-lg font-bold text-legal-blue mb-4">
                <Scale className="w-5 h-5 text-legal-gold" />
                Nueva Estrategia IA (Actualizada)
              </h3>
              <div className="prose prose-slate max-w-none prose-headings:font-serif prose-headings:text-legal-blue prose-a:text-legal-gold">
                <Markdown>{aiStrategy}</Markdown>
              </div>
            </section>
          )}

          {!aiStrategy && (
            <>
              <section>
                <h3 className="flex items-center gap-2 text-lg font-bold text-legal-blue mb-3">
                  <Target className="w-5 h-5 text-legal-gold" />
                  Estrategia para Ganar (Original)
                </h3>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 text-slate-700 leading-relaxed">
                  {sentencia.estrategia}
                </div>
              </section>

              <section>
                <h3 className="flex items-center gap-2 text-lg font-bold text-legal-blue mb-3">
                  <Scale className="w-5 h-5 text-legal-gold" />
                  Leyes Aplicables
                </h3>
                <ul className="space-y-2">
                  {sentencia.leyes.map((ley, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 bg-white p-3 rounded-lg border border-slate-200 shadow-sm"
                    >
                      <div className="mt-0.5 w-2 h-2 bg-legal-gold rounded-full shrink-0" />
                      <span className="text-slate-700 font-medium">{ley}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </>
          )}

          <section>
            <h3 className="flex items-center gap-2 text-lg font-bold text-legal-blue mb-3">
              <FileText className="w-5 h-5 text-legal-gold" />
              Documentación Requerida
            </h3>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 text-slate-700 mb-4">
              {sentencia.documentacion}
            </div>

            <div className="border border-dashed border-slate-300 rounded-xl p-8 text-center bg-slate-50">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm border border-slate-100">
                <UploadCloud className="w-6 h-6 text-legal-blue" />
              </div>
              <p className="text-slate-700 font-medium mb-1">
                Subir nueva documentación
              </p>
              <p className="text-sm text-slate-500 mb-4">
                Añada pruebas, tutelas o actas relevantes para este caso.
              </p>

              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                className="hidden"
                multiple
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:border-legal-gold hover:text-legal-gold transition-colors font-medium text-sm"
              >
                Seleccionar Archivos
              </button>
            </div>

            {uploadedFiles.length > 0 && (
              <div className="mt-4 space-y-2">
                <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider">
                  Archivos Subidos
                </h4>
                {uploadedFiles.map((file, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 bg-white p-3 rounded-lg border border-slate-200 shadow-sm"
                  >
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                    <span className="text-slate-700 font-medium text-sm truncate">
                      {file.name}
                    </span>
                    <span className="text-slate-400 text-xs ml-auto">
                      {(file.size / 1024).toFixed(0)} KB
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default function SentenciasView({ user }: { user: User }) {
  const [selectedSentencia, setSelectedSentencia] = useState<Sentencia | null>(
    null,
  );
  const [searchTerm, setSearchTerm] = useState("");

  const mockSentencias: Sentencia[] = [
    {
      id: "STC-1234",
      title: "Sentencia T-123/23 - Derecho a la Salud",
      date: "2023-10-12",
      result: "Favorable al Demandante",
      juez: user.role === "juez" ? user.name : "Dra. María Antonieta Salas",
      problema:
        "Paciente con enfermedad huérfana requiere medicamento de alto costo no incluido en el PBS. La EPS lo niega indicando falta de evidencia científica a pesar de prescripción médica.",
      documentacion:
        "Historia clínica completa, tutelas previas, actas de la junta médica.",
      estrategia:
        "Demostrar la vulneración inminente del mínimo vital y la conexidad con el derecho a la vida. Solicitar medida provisional inmediata.",
      leyes: [
        "Artículo 49 de la Constitución Política",
        "Ley 100 de 1993",
        "Ley Estatutaria 1751 de 2015",
      ],
    },
    {
      id: "STC-5678",
      title: "Sentencia C-456/22 - Inexequibilidad",
      date: "2022-08-05",
      result: "Exequible Condicionado",
      juez: user.role === "juez" ? user.name : "Dr. Carlos Hernández",
      problema:
        "Demanda sobre artículo de ley de presupuesto que impone tributo desigual a cierto grupo demográfico, vulnerando el principio de igualdad.",
      documentacion:
        "Conceptos del Ministerio Público, intervenciones ciudadanas, texto de la ley demandada.",
      estrategia:
        "Argumentar por qué la interpretación literal vulnera el principio de igualdad y solicitar a la Corte que module el fallo.",
      leyes: [
        "Artículo 13 de la Constitución Política (Derecho a la Igualdad)",
        "Artículo 241 de la Constitución Política",
      ],
    },
    {
      id: "STC-9012",
      title: "Sentencia SU-789/21 - Debido Proceso",
      date: "2021-11-20",
      result: "Favorable al Acusado",
      juez: user.role === "juez" ? user.name : "Dra. Lucia Gómez",
      problema:
        "El acusado no fue debidamente notificado de las audiencias por un error del juzgado en la dirección de correo y residencia.",
      documentacion:
        "Expediente del proceso original, pruebas de notificación fallida, grabaciones de audiencias.",
      estrategia:
        "Evidenciar la falla en la cadena de custodia y la vulneración del derecho a la defensa por notificación indebida, solicitando nulidad.",
      leyes: [
        "Artículo 29 de la Constitución Política (Debido Proceso)",
        "Código de Procedimiento Penal Colombiano (Ley 906 de 2004)",
      ],
    },
  ];

  const filtered = mockSentencias.filter(
    (s) =>
      s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.juez.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  if (selectedSentencia) {
    return (
      <SentenciaDetail
        sentencia={selectedSentencia}
        onClose={() => setSelectedSentencia(null)}
      />
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-serif font-bold text-legal-blue">
          {user.role === "juez"
            ? "Mis Casos y Procesos en Decisión"
            : "Banco de Sentencias y Procesos"}
        </h2>
        <p className="text-slate-500 mt-2">
          {user.role === "juez"
            ? "Gestione los procesos y sentencias asignados a su despacho para decisiones."
            : "Haga clic en una sentencia o proceso para ver la estrategia a seguir y las leyes necesarias."}
        </p>
      </header>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por radicado, juez o tema..."
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-legal-gold"
          />
        </div>
      </div>

      <div className="grid gap-4">
        {filtered.map((s) => (
          <div
            key={s.id}
            onClick={() => setSelectedSentencia(s)}
            className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:border-legal-gold transition-colors cursor-pointer flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 group"
          >
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-slate-50 rounded-lg group-hover:bg-legal-gold/10 transition-colors shrink-0">
                <BookOpen className="w-6 h-6 text-slate-400 group-hover:text-legal-gold" />
              </div>
              <div>
                <h3 className="font-bold text-legal-blue text-lg mb-1">
                  {s.title}
                </h3>
                <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm text-slate-500">
                  <span className="font-medium text-slate-700">{s.id}</span>
                  <span className="hidden sm:inline">•</span>
                  <span>Juez: {s.juez}</span>
                </div>
              </div>
            </div>
            <div className="text-left sm:text-right">
              <span className="inline-block px-3 py-1 bg-slate-100 text-slate-700 font-medium text-xs rounded-full">
                {s.result}
              </span>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            No se encontraron sentencias con ese término.
          </div>
        )}
      </div>
    </div>
  );
}
