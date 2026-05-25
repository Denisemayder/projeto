export default function Calendario() {
  const dias = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  
  const posts = {
    3: { titulo: "Dicas de IA", status: "publicado" },
    7: { titulo: "Marketing Digital", status: "agendado" },
    12: { titulo: "Redes Sociais", status: "rascunho" },
    15: { titulo: "Tendências 2025", status: "agendado" },
    20: { titulo: "ChatGPT no trabalho", status: "publicado" },
    25: { titulo: "Conteúdo viral", status: "rascunho" },
  };

  const cores = {
    publicado: "bg-green-100 text-green-700 border-green-200",
    agendado: "bg-yellow-100 text-yellow-700 border-yellow-200",
    rascunho: "bg-gray-100 text-gray-600 border-gray-200",
  };

  return (
    <div className="flex flex-col gap-6">

      {/* Cabeçalho */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Calendário Editorial</h1>
          <p className="text-sm text-gray-500 mt-1">Maio 2025</p>
        </div>
        <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          + Novo post
        </button>
      </div>

      {/* Legenda */}
      <div className="flex gap-4">
        <span className="flex items-center gap-2 text-xs text-gray-600">
          <span className="w-3 h-3 rounded-full bg-green-400"></span> Publicado
        </span>
        <span className="flex items-center gap-2 text-xs text-gray-600">
          <span className="w-3 h-3 rounded-full bg-yellow-400"></span> Agendado
        </span>
        <span className="flex items-center gap-2 text-xs text-gray-600">
          <span className="w-3 h-3 rounded-full bg-gray-400"></span> Rascunho
        </span>
      </div>

      {/* Grade do calendário */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        
        {/* Dias da semana */}
        <div className="grid grid-cols-7 border-b border-gray-200">
          {dias.map((dia) => (
            <div key={dia} className="p-3 text-center text-xs font-semibold text-gray-500">
              {dia}
            </div>
          ))}
        </div>

        {/* Dias do mês */}
        <div className="grid grid-cols-7">
          {/* Espaços vazios antes do dia 1 (maio começa na quinta = índice 4) */}
          {[...Array(4)].map((_, i) => (
            <div key={`empty-${i}`} className="min-h-24 p-2 border-b border-r border-gray-100 bg-gray-50"></div>
          ))}

          {/* Dias 1 a 31 */}
          {[...Array(31)].map((_, i) => {
            const dia = i + 1;
            const post = posts[dia as keyof typeof posts];
            return (
              <div key={dia} className="min-h-24 p-2 border-b border-r border-gray-100 hover:bg-gray-50 transition-colors">
                <span className="text-xs font-medium text-gray-700">{dia}</span>
                {post && (
                  <div className={`mt-1 p-1 rounded border text-xs ${cores[post.status as keyof typeof cores]}`}>
                    {post.titulo}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}