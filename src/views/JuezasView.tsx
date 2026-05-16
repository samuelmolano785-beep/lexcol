import { useState } from "react";
import { Gavel, Search, Book, ArrowLeft, Lightbulb, Scale } from "lucide-react";

interface Juez {
  id: number;
  name: string;
  despacho: string;
  tendencia: string;
  sentencias: number;
  tomaDecision: string[];
  casosRepresentativos: string[];
}

export default function JuezasView() {
  const [selectedJuez, setSelectedJuez] = useState<Juez | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const mockJueces: Juez[] = [
    {
      id: 1,
      name: "Dra. María Antonieta Salas",
      despacho: "Juzgado 14 Penal Municipal",
      tendencia:
        "Estricta con delitos violentos. Valora pruebas testimoniales.",
      sentencias: 145,
      tomaDecision: [
        "Evalúa inicialmente la legalidad de las capturas con mucho rigor.",
        "Da alta credibilidad a los testimonios de las víctimas si son coherentes.",
        "Suele rechazar preacuerdos si considera que la pena no es proporcional al daño.",
        "Si la defensa demuestra arraigo, suele ser flexible con las medidas de aseguramiento.",
      ],
      casosRepresentativos: [
        "Radicado: 110016000000202100123 - Condena por violencia intrafamiliar",
        "Radicado: 110016000000202200456 - Absolución por duda razonable",
      ],
    },
    {
      id: 2,
      name: "Dr. Carlos Hernández",
      despacho: "Tribunal Superior - Sala Civil",
      tendencia:
        "Garantista. Falla frecuentemente a favor de la presunción de buena fe.",
      sentencias: 312,
      tomaDecision: [
        "Exige prueba documental sólida; los testimonios tienen valor secundario.",
        "Favorece acuerdos conciliatorios y a menudo los propone antes de fallar.",
        "En disputas contractuales, se apega estrictamente a la literalidad del texto.",
        "Protege enérgica y preferentemente los derechos de terceros de buena fe.",
      ],
      casosRepresentativos: [
        "Sentencia 2021-0089 - Responsabilidad civil extracontractual",
        "Sentencia 2022-0451 - Restitución de bien inmueble",
      ],
    },
    {
      id: 3,
      name: "Dra. Lucia Gómez",
      despacho: "Juzgado 2 Laboral",
      tendencia:
        "Pro-trabajador. Exige pruebas documentales rigurosas a las empresas.",
      sentencias: 89,
      tomaDecision: [
        "Aplica el principio de primacía de la realidad sobre las formas.",
        "Invierte la carga de la prueba según lo dicta la ley (la empresa debe probar).",
        "Suele fallar indexaciones y moratorias si el despido fue sin justa causa probada.",
        "En casos de acoso laboral, es altamente protectora de la víctima.",
      ],
      casosRepresentativos: [
        "Proceso 2023-010 - Reconocimiento de contrato realidad",
        "Proceso 2020-098 - Indemnización por despido injustificado",
      ],
    },
  ];

  const filtered = mockJueces.filter(
    (j) =>
      j.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      j.despacho.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  if (selectedJuez) {
    return (
      <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
        <button
          onClick={() => setSelectedJuez(null)}
          className="flex items-center gap-2 text-slate-500 hover:text-legal-blue transition-colors font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver a directorio
        </button>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 border-b border-slate-200 px-8 py-8 flex flex-col sm:flex-row items-center gap-6">
            <div className="w-24 h-24 bg-white border shadow-sm rounded-full flex items-center justify-center shrink-0">
              <Gavel className="w-10 h-10 text-legal-blue" />
            </div>
            <div className="text-center sm:text-left">
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-legal-blue mb-1">
                {selectedJuez.name}
              </h2>
              <p className="text-lg text-slate-600 font-medium">
                {selectedJuez.despacho}
              </p>
              <span className="inline-block mt-3 px-4 py-1.5 bg-legal-blue/5 text-legal-blue border border-legal-blue/20 rounded-full text-sm font-semibold">
                {selectedJuez.sentencias} Sentencias Emitidas
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            <section>
              <h3 className="flex items-center gap-2 text-xl font-bold text-slate-800 mb-4 border-b pb-2">
                <Lightbulb className="w-5 h-5 text-legal-gold" />
                Cómo Toma Decisiones (Toma de Decisión)
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedJuez.tomaDecision.map((punto, idx) => (
                  <li
                    key={idx}
                    className="bg-slate-50 p-4 rounded-lg border border-slate-100 flex gap-3 shadow-sm"
                  >
                    <span className="text-legal-gold font-bold">
                      {idx + 1}.
                    </span>
                    <span className="text-slate-700">{punto}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-legal-gold/5 p-6 rounded-xl border border-legal-gold/20">
              <h3 className="flex items-center gap-2 text-lg font-bold text-legal-blue mb-2">
                <Scale className="w-5 h-5 text-legal-gold" />
                Estilo / Tendencia General
              </h3>
              <p className="text-slate-700 leading-relaxed text-lg">
                "{selectedJuez.tendencia}"
              </p>
            </section>

            <section>
              <h3 className="flex items-center gap-2 text-lg font-bold text-slate-800 mb-4">
                <Book className="w-5 h-5 text-legal-gold" />
                Casos Representativos
              </h3>
              <div className="space-y-3">
                {selectedJuez.casosRepresentativos.map((caso, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-4 rounded-lg border border-slate-200 text-slate-600 font-medium"
                  >
                    {caso}
                  </div>
                ))}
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
        <h2 className="text-3xl font-serif font-bold text-legal-blue">
          Directorio y Tendencias de Jueces
        </h2>
        <p className="text-slate-500 mt-2">
          Haga clic en un juez para visualizar cómo toma decisiones y su
          tendencia de fallo.
        </p>
      </header>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar jueza, juez o despacho..."
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-legal-gold"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((juez) => (
          <div
            key={juez.id}
            onClick={() => setSelectedJuez(juez)}
            className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md hover:border-legal-gold transition-all cursor-pointer group"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center group-hover:bg-legal-gold/10 transition-colors">
                <Gavel className="w-6 h-6 text-slate-600 group-hover:text-legal-gold" />
              </div>
              <div>
                <h3 className="font-bold text-legal-blue">{juez.name}</h3>
                <p className="text-xs text-slate-500">{juez.despacho}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                  Tendencia de Fallo
                </span>
                <p className="text-sm text-slate-700 leading-relaxed line-clamp-3 bg-slate-50 p-3 rounded-lg">
                  "{juez.tendencia}"
                </p>
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                <div className="flex items-center gap-1 text-sm text-slate-500">
                  <BookIcon className="w-4 h-4" />
                  <span>{juez.sentencias} sentencias</span>
                </div>
                <button className="text-sm font-medium text-legal-gold hover:text-legal-gold-light transition-colors">
                  Ver perfil
                </button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-12 text-slate-500">
            No se encontraron jueces con ese nombre.
          </div>
        )}
      </div>
    </div>
  );
}

function BookIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    </svg>
  );
}
