import { useState } from 'react';
import { BookOpen, Search, ArrowLeft, FileText, Scale, Target } from 'lucide-react';

interface Sentencia {
  id: string;
  title: string;
  date: string;
  result: string;
  juez: string;
  documentacion: string;
  estrategia: string;
  leyes: string[];
}

export default function SentenciasView() {
  const [selectedSentencia, setSelectedSentencia] = useState<Sentencia | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const mockSentencias: Sentencia[] = [
    { 
      id: 'STC-1234', 
      title: 'Sentencia T-123/23 - Derecho a la Salud', 
      date: '2023-10-12', 
      result: 'Favorable al Demandante',
      juez: 'Dra. María Antonieta Salas',
      documentacion: 'Historia clínica completa, tutelas previas, actas de la junta médica.',
      estrategia: 'Demostrar la vulneración inminente del mínimo vital y la conexidad con el derecho a la vida. Solicitar medida provisional inmediata.',
      leyes: ['Artículo 49 de la Constitución Política', 'Ley 100 de 1993', 'Ley Estatutaria 1751 de 2015']
    },
    { 
      id: 'STC-5678', 
      title: 'Sentencia C-456/22 - Inexequibilidad', 
      date: '2022-08-05', 
      result: 'Exequible Condicionado',
      juez: 'Dr. Carlos Hernández',
      documentacion: 'Conceptos del Ministerio Público, intervenciones ciudadanas, texto de la ley demandada.',
      estrategia: 'Argumentar por qué la interpretación literal vulnera el principio de igualdad y solicitar a la Corte que module el fallo.',
      leyes: ['Artículo 13 de la Constitución Política (Derecho a la Igualdad)', 'Artículo 241 de la Constitución Política']
    },
    { 
      id: 'STC-9012', 
      title: 'Sentencia SU-789/21 - Debido Proceso', 
      date: '2021-11-20', 
      result: 'Favorable al Acusado',
      juez: 'Dra. Lucia Gómez',
      documentacion: 'Expediente del proceso original, pruebas de notificación fallida, grabaciones de audiencias.',
      estrategia: 'Evidenciar la falla en la cadena de custodia y la vulneración del derecho a la defensa por notificación indebida, solicitando nulidad.',
      leyes: ['Artículo 29 de la Constitución Política (Debido Proceso)', 'Código de Procedimiento Penal Colombiano (Ley 906 de 2004)']
    },
  ];

  const filtered = mockSentencias.filter(s => 
    s.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.juez.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (selectedSentencia) {
    return (
      <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
        <button 
          onClick={() => setSelectedSentencia(null)}
          className="flex items-center gap-2 text-slate-500 hover:text-legal-blue transition-colors font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver a las sentencias
        </button>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-legal-blue px-8 py-6 text-white text-center sm:text-left">
            <span className="inline-block px-3 py-1 bg-legal-gold/20 text-legal-gold-light border border-legal-gold/30 rounded-full text-xs font-bold tracking-wider mb-3">
              {selectedSentencia.result}
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold mb-2">{selectedSentencia.title}</h2>
            <div className="flex flex-wrap gap-4 text-sm text-slate-300 justify-center sm:justify-start">
              <span>Radicado: {selectedSentencia.id}</span>
              <span>•</span>
              <span>Juez: {selectedSentencia.juez}</span>
              <span>•</span>
              <span>Fecha: {selectedSentencia.date}</span>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            <section>
              <h3 className="flex items-center gap-2 text-lg font-bold text-legal-blue mb-3">
                <Target className="w-5 h-5 text-legal-gold" />
                Estrategia para Ganar
              </h3>
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 text-slate-700 leading-relaxed">
                {selectedSentencia.estrategia}
              </div>
            </section>

            <section>
              <h3 className="flex items-center gap-2 text-lg font-bold text-legal-blue mb-3">
                <Scale className="w-5 h-5 text-legal-gold" />
                Leyes Aplicables
              </h3>
              <ul className="space-y-2">
                {selectedSentencia.leyes.map((ley, idx) => (
                  <li key={idx} className="flex items-start gap-3 bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                    <div className="mt-0.5 w-2 h-2 bg-legal-gold rounded-full shrink-0" />
                    <span className="text-slate-700 font-medium">{ley}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="flex items-center gap-2 text-lg font-bold text-legal-blue mb-3">
                <FileText className="w-5 h-5 text-legal-gold" />
                Documentación Requerida
              </h3>
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 text-slate-700">
                {selectedSentencia.documentacion}
              </div>
            </section>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-serif font-bold text-legal-blue">Banco de Sentencias</h2>
        <p className="text-slate-500 mt-2">Haga clic en una sentencia para ver la estrategia a seguir y las leyes necesarias para ganar el caso.</p>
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
        {filtered.map(s => (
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
                <h3 className="font-bold text-legal-blue text-lg mb-1">{s.title}</h3>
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
