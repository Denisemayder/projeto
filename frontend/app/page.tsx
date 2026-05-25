export default function Dashboard() {
  return (
    <div className="flex flex-col gap-8">
      
      {/* Cabeçalho */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Visão geral da sua plataforma</p>
      </div>

      {/* Cards de métricas */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">Seguidores</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">12.4k</p>
          <p className="text-xs text-green-500 mt-1">+8% esse mês</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">Engajamento</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">4.7%</p>
          <p className="text-xs text-green-500 mt-1">+2% esse mês</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">Posts publicados</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">38</p>
          <p className="text-xs text-gray-400 mt-1">esse mês</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <p className="text-sm text-gray-500">Alcance</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">89k</p>
          <p className="text-xs text-green-500 mt-1">+15% esse mês</p>
        </div>
      </div>

      {/* Seção inferior */}
      <div className="grid grid-cols-2 gap-4">
        
        {/* Posts recentes */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="text-sm font-semibold text-gray-900 mb-4">Posts recentes</h2>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-700">Dicas de produtividade com IA</p>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Publicado</span>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-700">Como usar o ChatGPT no trabalho</p>
              <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">Agendado</span>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-700">Tendências de marketing digital</p>
              <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">Rascunho</span>
            </div>
          </div>
        </div>

        {/* Sentimento */}
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h2 className="text-sm font-semibold text-gray-900 mb-4">Análise de sentimento</h2>
          <div className="flex flex-col gap-3">
            <div>
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Positivo</span>
                <span>68%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{width: "68%"}}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Neutro</span>
                <span>24%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-gray-400 h-2 rounded-full" style={{width: "24%"}}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Negativo</span>
                <span>8%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-red-400 h-2 rounded-full" style={{width: "8%"}}></div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}