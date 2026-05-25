export default function Tendencias() {
  const tendencias = [
    { titulo: "Inteligência Artificial no Marketing", categoria: "Tecnologia", crescimento: "+124%", quente: true },
    { titulo: "Short Videos no LinkedIn", categoria: "Redes Sociais", crescimento: "+89%", quente: true },
    { titulo: "Marketing de Comunidade", categoria: "Estratégia", crescimento: "+67%", quente: false },
    { titulo: "UGC - Conteúdo Gerado pelo Usuário", categoria: "Conteúdo", crescimento: "+54%", quente: false },
    { titulo: "Social Commerce", categoria: "Vendas", crescimento: "+48%", quente: false },
    { titulo: "Podcasts em Vídeo", categoria: "Mídia", crescimento: "+43%", quente: false },
  ];

  const categorias = ["Todos", "Tecnologia", "Redes Sociais", "Estratégia", "Conteúdo", "Vendas", "Mídia"];

  return (
    <div className="flex flex-col gap-6">

      {/* Cabeçalho */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Tendências</h1>
        <p className="text-sm text-gray-500 mt-1">Conteúdos em alta para você se inspirar</p>
      </div>

      {/* Filtros */}
      <div className="flex gap-2 flex-wrap">
        {categorias.map((cat) => (
          <button
            key={cat}
            className="text-xs px-3 py-1.5 rounded-full border border-gray-200 text-gray-600 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-colors"
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards de tendências */}
      <div className="grid grid-cols-2 gap-4">
        {tendencias.map((item, index) => (
          <div key={index} className="bg-white rounded-xl border border-gray-200 p-5 flex flex-col gap-3 hover:border-gray-300 transition-colors">
            
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-sm font-semibold text-gray-900">{item.titulo}</h3>
              {item.quente && (
                <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full flex-shrink-0">
                  🔥 Em alta
                </span>
              )}
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                {item.categoria}
              </span>
              <span className="text-sm font-bold text-green-600">{item.crescimento}</span>
            </div>

            <button className="text-xs text-blue-600 hover:text-blue-700 text-left transition-colors">
              Criar conteúdo sobre isso →
            </button>

          </div>
        ))}
      </div>

    </div>
  );
}