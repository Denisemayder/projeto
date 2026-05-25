"use client";

import { useState } from "react";

export default function Legendas() {
  const [tema, setTema] = useState("");
  const [rede, setRede] = useState("Instagram");
  const [tom, setTom] = useState("Profissional");
  const [resultado, setResultado] = useState("");
  const [carregando, setCarregando] = useState(false);

  function gerarLegenda() {
    if (!tema) return;
    setCarregando(true);
    setResultado("");

    // Simulando a IA gerando o texto (por enquanto sem backend)
    setTimeout(() => {
      const legendas: Record<string, string> = {
        Instagram: `✨ ${tema}\n\nDescubra como isso pode transformar sua rotina! A tecnologia está aqui para facilitar sua vida e impulsionar seus resultados.\n\nO futuro começa agora — e você faz parte dele! 🚀\n\n#${tema.replace(/ /g, "")} #IA #Tecnologia #Inovação #Marketing #DigitalMarketing #SocialMedia`,
        LinkedIn: `${tema} está revolucionando o mercado.\n\nProfissionais que adotam novas tecnologias saem na frente. Aqui estão 3 razões para você começar hoje:\n\n1. Produtividade aumentada\n2. Resultados mensuráveis\n3. Vantagem competitiva\n\nQual é a sua experiência com isso? Comenta abaixo! 👇\n\n#${tema.replace(/ /g, "")} #Inovação #Tecnologia`,
        Twitter: `${tema} está mudando tudo. 🧵\n\nThread com os principais pontos que você precisa saber:\n\n↓\n\n#${tema.replace(/ /g, "")} #Tech #IA`,
      };
      setResultado(legendas[rede] || legendas["Instagram"]);
      setCarregando(false);
    }, 1500);
  }

  function copiarTexto() {
    navigator.clipboard.writeText(resultado);
  }

  return (
    <div className="flex flex-col gap-6">

      {/* Cabeçalho */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Legendas & Hashtags</h1>
        <p className="text-sm text-gray-500 mt-1">Gere legendas com IA para suas redes sociais</p>
      </div>

      <div className="grid grid-cols-2 gap-6">

        {/* Formulário */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col gap-4">
          <h2 className="text-sm font-semibold text-gray-900">Configure sua legenda</h2>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-medium text-gray-600">Tema ou assunto do post</label>
            <input
              type="text"
              placeholder="Ex: Inteligência Artificial no trabalho"
              value={tema}
              onChange={(e) => setTema(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-400"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-medium text-gray-600">Rede social</label>
            <select
              value={rede}
              onChange={(e) => setRede(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-400"
            >
              <option>Instagram</option>
              <option>LinkedIn</option>
              <option>Twitter</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-medium text-gray-600">Tom da escrita</label>
            <select
              value={tom}
              onChange={(e) => setTom(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-400"
            >
              <option>Profissional</option>
              <option>Descontraído</option>
              <option>Inspiracional</option>
              <option>Educativo</option>
            </select>
          </div>

          <button
            onClick={gerarLegenda}
            disabled={!tema || carregando}
            className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2"
          >
            {carregando ? "Gerando com IA..." : "✨ Gerar legenda"}
          </button>
        </div>

        {/* Resultado */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-900">Resultado</h2>
            {resultado && (
              <button
                onClick={copiarTexto}
                className="text-xs text-blue-600 hover:text-blue-700 border border-blue-200 px-3 py-1 rounded-lg transition-colors"
              >
                Copiar texto
              </button>
            )}
          </div>

          {!resultado && !carregando && (
            <div className="flex-1 flex items-center justify-center text-center">
              <p className="text-sm text-gray-400">Preencha o formulário e clique em<br/>gerar legenda para ver o resultado aqui</p>
            </div>
          )}

          {carregando && (
            <div className="flex-1 flex items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-sm text-gray-500">IA gerando sua legenda...</p>
              </div>
            </div>
          )}

          {resultado && (
            <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700 whitespace-pre-line leading-relaxed">
              {resultado}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}