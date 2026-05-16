import {
  Shield,
  BookOpen,
  Scale,
  Eye,
  FileText,
  Briefcase,
} from "lucide-react";

interface DerechosViewProps {
  setCurrentView: (view: any) => void;
}

export default function DerechosView({ setCurrentView }: DerechosViewProps) {
  const derechos = [
    {
      id: 1,
      titulo: "Derecho a la Vida e Integridad Personal",
      descripcion:
        "El derecho a la vida es inviolable. No habrá pena de muerte. Nadie será sometido a desaparición forzada, a torturas ni a tratos o penas crueles, inhumanos o degradantes.",
      articulo: "Artículos 11 y 12",
      icon: Shield,
    },
    {
      id: 2,
      titulo: "Derecho a la Igualdad y Libertad",
      descripcion:
        "Todas las personas nacen libres e iguales ante la ley, recibirán la misma protección y trato sin discriminación por razones de sexo, raza, origen, lengua, religión o política.",
      articulo: "Artículos 13 y 28",
      icon: Scale,
    },
    {
      id: 3,
      titulo: "Derecho a la Intimidad y Buen Nombre",
      descripcion:
        "Todas las personas tienen derecho a su intimidad personal, familiar y a su buen nombre. Tienen derecho a conocer, actualizar y rectificar información sobre ellas.",
      articulo: "Artículo 15",
      icon: Eye,
    },
    {
      id: 4,
      titulo: "Derecho de Petición",
      descripcion:
        "Toda persona tiene derecho a presentar peticiones respetuosas a las autoridades por motivos de interés general o particular y a obtener pronta resolución.",
      articulo: "Artículo 23",
      icon: FileText,
    },
    {
      id: 5,
      titulo: "Derecho al Debido Proceso",
      descripcion:
        "El debido proceso se aplicará a toda clase de actuaciones judiciales y administrativas. Nadie podrá ser juzgado sino conforme a leyes preexistentes.",
      articulo: "Artículo 29",
      icon: BookOpen,
    },
    {
      id: 6,
      titulo: "Derecho al Trabajo",
      descripcion:
        "El trabajo es un derecho y una obligación social y goza, en todas sus modalidades, de la especial protección del Estado. Toda persona tiene derecho a un trabajo en condiciones dignas y justas.",
      articulo: "Artículo 25",
      icon: Briefcase,
    },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-serif font-bold text-legal-blue">
          Conoce tus Derechos
        </h2>
        <p className="text-slate-500 mt-2">
          Derechos fundamentales consagrados en la Constitución Política de
          Colombia.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {derechos.map((derecho) => (
          <div
            key={derecho.id}
            className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:border-legal-gold transition-colors flex flex-col h-full group"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-legal-blue/5 rounded-full flex items-center justify-center group-hover:bg-legal-gold/10 transition-colors">
                <derecho.icon className="w-6 h-6 text-legal-blue group-hover:text-legal-gold transition-colors" />
              </div>
              <h3 className="font-bold text-lg text-legal-blue leading-tight flex-1">
                {derecho.titulo}
              </h3>
            </div>

            <p className="text-slate-600 mb-6 flex-1 text-sm leading-relaxed">
              {derecho.descripcion}
            </p>

            <div className="pt-4 border-t border-slate-100 mt-auto">
              <span className="inline-block px-3 py-1 bg-slate-100 text-slate-700 font-medium text-xs rounded-full">
                {derecho.articulo}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl">
        <h3 className="font-bold text-slate-800 mb-2">
          ¿Tus derechos han sido vulnerados?
        </h3>
        <p className="text-slate-600 mb-4 text-sm">
          A través del mecanismo de la <strong>Acción de Tutela</strong>{" "}
          (Artículo 86), puedes reclamar ante los jueces la protección inmediata
          de tus derechos constitucionales fundamentales.
        </p>
        <button
          onClick={() => setCurrentView("abogados_list")}
          className="px-4 py-2 bg-legal-blue text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
        >
          Buscar Abogado para un Caso
        </button>
      </div>
    </div>
  );
}
