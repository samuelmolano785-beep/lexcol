import { useState } from "react";
import { Search, FileText } from "lucide-react";

export default function ConstitucionView() {
  const [searchTerm, setSearchTerm] = useState("");

  // Expandida simulación de la Constitución
  const constitucion = [
    {
      articulo: "Artículo 1",
      texto:
        "Colombia es un Estado social de derecho, organizado en forma de República unitaria, descentralizada, con autonomía de sus entidades territoriales, democrática, participativa y pluralista, fundada en el respeto de la dignidad humana, en el trabajo y la solidaridad de las personas que la integran y en la prevalencia del interés general.",
    },
    {
      articulo: "Artículo 2",
      texto:
        "Son fines esenciales del Estado: servir a la comunidad, promover la prosperidad general y garantizar la efectividad de los principios, derechos y deberes consagrados en la Constitución; facilitar la participación de todos en las decisiones que los afectan y en la vida económica, política, administrativa y cultural de la Nación.",
    },
    {
      articulo: "Artículo 11",
      texto: "El derecho a la vida es inviolable. No habrá pena de muerte.",
    },
    {
      articulo: "Artículo 12",
      texto:
        "Nadie será sometido a desaparición forzada, a torturas ni a tratos o penas crueles, inhumanos o degradantes.",
    },
    {
      articulo: "Artículo 13",
      texto:
        "Todas las personas nacen libres e iguales ante la ley, recibirán la misma protección y trato de las autoridades y gozarán de los mismos derechos, libertades y oportunidades sin ninguna discriminación por razones de sexo, raza, origen nacional o familiar, lengua, religión, opinión política o filosófica.",
    },
    {
      articulo: "Artículo 15",
      texto:
        "Todas las personas tienen derecho a su intimidad personal y familiar y a su buen nombre, y el Estado debe respetarlos y hacerlos respetar. De igual modo, tienen derecho a conocer, actualizar y rectificar las informaciones que se hayan recogido sobre ellas en bancos de datos y en archivos de entidades públicas y privadas.",
    },
    {
      articulo: "Artículo 23",
      texto:
        "Toda persona tiene derecho a presentar peticiones respetuosas a las autoridades por motivos de interés general o particular y a obtener pronta resolución.",
    },
    {
      articulo: "Artículo 29",
      texto:
        "El debido proceso se aplicará a toda clase de actuaciones judiciales y administrativas. Nadie podrá ser juzgado sino conforme a leyes preexistentes al acto que se le imputa, ante juez o tribunal competente y con observancia de la plenitud de las formas propias de cada juicio.",
    },
    {
      articulo: "Artículo 34",
      texto:
        "Se prohíben las penas de destierro, prisión perpetua y confiscación.",
    },
    {
      articulo: "Artículo 86",
      texto:
        "Toda persona tendrá acción de tutela para reclamar ante los jueces, en todo momento y lugar, mediante un procedimiento preferente y sumario, por sí misma o por quien actúe a su nombre, la protección inmediata de sus derechos constitucionales fundamentales, cuando quiera que éstos resulten vulnerados o amenazados por la acción o la omisión de cualquier autoridad pública.",
    },
  ];

  const filtered = constitucion.filter(
    (item) =>
      item.articulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.texto.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-serif font-bold text-legal-blue">
          Constitución Política de Colombia
        </h2>
        <p className="text-slate-500 mt-2">
          Navegue y busque artículos específicos de la carta magna para
          fundamentar su defensa. (Mostrando selección representativa)
        </p>
      </header>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por número de artículo o palabra clave (ej. derecho a la vida, debido proceso)..."
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-legal-gold"
          />
        </div>
      </div>

      <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2 pb-12">
        {filtered.map((item, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 mb-3">
              <FileText className="w-5 h-5 text-legal-gold shrink-0" />
              <h3 className="font-serif text-lg font-bold text-legal-blue">
                {item.articulo}
              </h3>
            </div>
            <p className="text-slate-700 leading-relaxed text-lg font-sans font-light">
              {item.texto}
            </p>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            No se encontraron artículos que coincidan con la búsqueda.
          </div>
        )}
      </div>
    </div>
  );
}
