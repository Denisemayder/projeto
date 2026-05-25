export default function Comunidade() {
  const membros = [
    { nome: "Ana Silva", handle: "@anasilva", seguidores: "12.4k", engajamento: "4.8%", status: "Ativo" },
    { nome: "Carlos Mendes", handle: "@carlosm", seguidores: "8.2k", engajamento: "3.2%", status: "Ativo" },
    { nome: "Julia Rocha", handle: "@juliarocha", seguidores: "21k", engajamento: "6.1%", status: "VIP" },
    { nome: "Pedro Costa", handle: "@pedrocosta", seguidores: "5.7k", engajamento: "2.9%", status: "Inativo" },
    { nome: "Maria Souza", handle: "@mariasouza", seguidores: "15.3k", engajamento: "5.4%", status: "VIP" },
    { nome: "Lucas Lima", handle: "@lucaslima", seguidores: "3.1k", engajamento: "1.8%", status: "Inativo" },
  ];

  const statusCores: Record<string, string> = {
    Ativo: "bg-green-100 text-green-700",
    VIP: "bg-purple-100 text-purple-700",
    Inativo: "bg-gray-100 text-gray-500",
  };

  return (
    <div className="flex flex-col gap-6">

      {/* Cabeçalho */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Comunidade</h1>
          <p className="text-sm text-gray-500 mt-1">Gerencie seus seguidores e membros</p>
        </div>
        <button className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          + Adicionar membro
        </button>
      </div>

      {/* Cards de resumo */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">Total de membros</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">6</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">Membros VIP</p>
          <p className="text-3xl font-bold text-purple-600 mt-1">2</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">Membros ativos</p>
          <p className="text-3xl font-bold text-green-600 mt-1">4</p>
        </div>
      </div>

      {/* Tabela */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="grid grid-cols-5 p-4 border-b border-gray-100 bg-gray-50">
          <span className="text-xs font-semibold text-gray-500">Membro</span>
          <span className="text-xs font-semibold text-gray-500">Handle</span>
          <span className="text-xs font-semibold text-gray-500">Seguidores</span>
          <span className="text-xs font-semibold text-gray-500">Engajamento</span>
          <span className="text-xs font-semibold text-gray-500">Status</span>
        </div>

        {membros.map((m, i) => (
          <div key={i} className="grid grid-cols-5 p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-600">
                {m.nome.charAt(0)}
              </div>
              <span className="text-sm font-medium text-gray-900">{m.nome}</span>
            </div>
            <span className="text-sm text-gray-500">{m.handle}</span>
            <span className="text-sm text-gray-700">{m.seguidores}</span>
            <span className="text-sm text-gray-700">{m.engajamento}</span>
            <span className={`text-xs px-2 py-1 rounded-full w-fit ${statusCores[m.status]}`}>
              {m.status}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}