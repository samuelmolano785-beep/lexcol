import { useState } from 'react';
import { generateLegalStrategyStream } from '../lib/gemini';
import Markdown from 'react-markdown';
import { Scale, ShieldAlert, ShieldCheck, Loader2 } from 'lucide-react';

export default function AsesorView() {
  const [caseDescription, setCaseDescription] = useState('');
  const [clientRole, setClientRole] = useState<'victima' | 'acusado'>('victima');
  const [strategy, setStrategy] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!caseDescription.trim()) return;

    setIsLoading(true);
    setError(null);
    setStrategy(''); // Clear strategy before new stream starts
    try {
      const stream = generateLegalStrategyStream(caseDescription, clientRole);
      for await (const chunk of stream) {
        setStrategy((prev) => (prev || '') + chunk);
      }
    } catch (err: any) {
      setError(err.message || 'Error desconocido.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-serif font-bold text-legal-blue">Estrategia Legal con IA</h2>
        <p className="text-slate-500 mt-2">Busca la ley y diseña una defensa efectiva basada en la Constitución y los códigos.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Formulario */}
        <div className="lg:col-span-4 space-y-6">
          <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-800 mb-2">¿A quién está defendiendo?</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setClientRole('victima')}
                  className={`flex flex-col items-center justify-center p-4 border rounded-lg transition-all ${
                    clientRole === 'victima' 
                      ? 'border-legal-gold bg-legal-gold/5 text-legal-gold-light ring-1 ring-legal-gold' 
                      : 'border-slate-200 text-slate-500 hover:border-slate-300'
                  }`}
                >
                  <ShieldAlert className={`w-6 h-6 mb-2 ${clientRole === 'victima' ? 'text-legal-gold' : ''}`} />
                  <span className="font-medium">La Víctima</span>
                </button>
                <button
                  type="button"
                  onClick={() => setClientRole('acusado')}
                  className={`flex flex-col items-center justify-center p-4 border rounded-lg transition-all ${
                    clientRole === 'acusado' 
                      ? 'border-legal-blue bg-legal-blue/5 text-legal-blue ring-1 ring-legal-blue' 
                      : 'border-slate-200 text-slate-500 hover:border-slate-300'
                  }`}
                >
                  <ShieldCheck className={`w-6 h-6 mb-2 ${clientRole === 'acusado' ? 'text-legal-blue' : ''}`} />
                  <span className="font-medium">El Acusado</span>
                </button>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-800 mb-2">
                Descripción del Caso
              </label>
              <textarea
                required
                value={caseDescription}
                onChange={(e) => setCaseDescription(e.target.value)}
                rows={8}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-legal-gold focus:border-legal-gold outline-none resize-none"
                placeholder="Describa los hechos, pruebas y contexto del caso para que la IA proponga jurisprudencia y estrategia..."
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
                  Analizando jurisprudencia...
                </>
              ) : (
                <>
                  <Scale className="w-5 h-5" />
                  Generar Estrategia
                </>
              )}
            </button>
          </form>
        </div>

        {/* Resultados */}
        <div className="lg:col-span-8">
          {error && (
            <div className="p-4 bg-red-50 text-red-700 border border-red-200 rounded-xl mb-4">
              <p className="font-medium">Error al generar la estrategia:</p>
              <p className="text-sm mt-1">{error}</p>
            </div>
          )}

          {strategy ? (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
              <div className="bg-slate-50 border-b border-slate-200 px-6 py-4">
                <h3 className="font-serif font-bold text-lg text-legal-blue">Estrategia Legal Sugerida</h3>
              </div>
              <div className="p-8 prose prose-slate max-w-none prose-headings:font-serif prose-headings:text-legal-blue prose-a:text-legal-gold overflow-auto max-h-[700px]">
                <Markdown>{strategy}</Markdown>
              </div>
            </div>
          ) : (
            <div className="h-full bg-white rounded-xl border border-slate-200 border-dashed flex flex-col items-center justify-center p-12 text-center min-h-[400px]">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <Scale className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-medium text-slate-700 mb-2">Esperando detalles del caso</h3>
              <p className="text-slate-500 max-w-md">
                Ingrese los hechos del caso y seleccione a quién defiende. La inteligencia artificial buscará las leyes aplicables y armará una estrategia.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
