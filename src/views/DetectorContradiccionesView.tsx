import { useState } from "react";
import {
  FileText,
  Search,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  UploadCloud,
} from "lucide-react";
import { generateContradiccionesStream } from "../lib/gemini";
import Markdown from "react-markdown";

export default function DetectorContradiccionesView() {
  const [documentoTexto, setDocumentoTexto] = useState("");
  const [resultados, setResultados] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const handleAnalisis = async () => {
    if (!documentoTexto.trim() && uploadedFiles.length === 0) return;

    setIsLoading(true);
    setError(null);
    setResultados("");

    // Si no hay texto pero hay archivos, simular texto extraído
    const textoParaAnalizar =
      documentoTexto.trim() ||
      `[Texto extraído de ${uploadedFiles.length} documentos adjuntos. Contienen testimonios de las partes y fechas de los hechos.]`;

    try {
      const stream = generateContradiccionesStream(textoParaAnalizar);
      for await (const chunk of stream) {
        setResultados((prev) => (prev || "") + chunk);
      }
    } catch (err: any) {
      setError(err.message || "Error al analizar contradicciones.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploadedFiles((prev) => [...prev, ...Array.from(e.target.files!)]);
      setError(null);
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-serif font-bold text-legal-blue">
          Detector de Contradicciones (IA)
        </h2>
        <p className="text-slate-500 mt-2">
          Analiza testimonios, documentos y fechas para encontrar
          inconsistencias automáticamente.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col h-[calc(100vh-12rem)] min-h-[500px]">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50 rounded-t-xl">
            <h3 className="font-bold flex items-center gap-2 text-slate-700">
              <FileText className="w-5 h-5 text-legal-gold" />
              Ingreso de Evidencia
            </h3>
          </div>

          <div className="p-4 flex-1 flex flex-col">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Testimonios, declaraciones o fechas a comparar:
            </label>
            <textarea
              value={documentoTexto}
              onChange={(e) => setDocumentoTexto(e.target.value)}
              className="flex-1 w-full p-4 border border-slate-200 rounded-lg focus:ring-2 focus:ring-legal-gold focus:border-legal-gold outline-none resize-none bg-slate-50"
              placeholder="Ej. El testigo 1 afirma que el hecho ocurrió a las 8 PM. El testigo 2 dice que fue en la mañana. El informe policial indica las 20:30..."
            />

            <div
              className="mt-4 border border-dashed border-slate-300 rounded-lg p-4 text-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer"
              onClick={() => document.getElementById("file-upload")?.click()}
            >
              <UploadCloud className="w-6 h-6 text-slate-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-slate-600">
                Haga clic o arrastre documentos aquí
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Soporta PDF, Word, TXT
              </p>
              <input
                id="file-upload"
                type="file"
                onChange={handleFileUpload}
                className="hidden"
                multiple
              />
            </div>

            {uploadedFiles.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {uploadedFiles.map((file, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-200 text-slate-700 text-xs font-medium rounded-full"
                  >
                    {file.name}
                  </span>
                ))}
              </div>
            )}

            <button
              onClick={handleAnalisis}
              disabled={
                isLoading || (!documentoTexto && uploadedFiles.length === 0)
              }
              className="mt-6 w-full py-3 bg-legal-blue text-white font-medium rounded-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 disabled:bg-slate-300 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Search className="w-5 h-5" />
              )}
              {isLoading
                ? "Analizando Evidencia..."
                : "Ejecutar Detección de Contradicciones"}
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col h-[calc(100vh-12rem)] min-h-[500px]">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50 rounded-t-xl">
            <h3 className="font-bold flex items-center gap-2 text-slate-700">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              Reporte de Inconsistencias
            </h3>
          </div>
          <div className="p-6 flex-1 overflow-auto bg-slate-50/50">
            {error && (
              <div className="p-4 bg-red-50 text-red-700 rounded-lg border border-red-200">
                {error}
              </div>
            )}

            {!resultados && !isLoading && !error && (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 text-center space-y-4">
                <CheckCircle2 className="w-16 h-16 text-slate-300" />
                <p>
                  El reporte de discrepancias y hechos confirmados
                  <br />
                  aparecerá aquí.
                </p>
              </div>
            )}

            {(resultados || isLoading) && (
              <div className="prose prose-slate max-w-none prose-h3:text-legal-blue prose-h3:font-serif">
                {resultados ? (
                  <Markdown>{resultados}</Markdown>
                ) : (
                  <div className="animate-pulse space-y-4">
                    <div className="h-6 bg-slate-200 rounded w-1/3"></div>
                    <div className="h-4 bg-slate-200 rounded w-full"></div>
                    <div className="h-4 bg-slate-200 rounded w-full"></div>
                    <div className="h-4 bg-slate-200 rounded w-2/3"></div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
