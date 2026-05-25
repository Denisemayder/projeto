"use client";

import { useState } from "react";

export default function Sentimento() {
  const [texto, setTexto] = useState("");
  const [resultado, setResultado] = useState<null | {
    positivo: number;
    neutro: number;
    negativo: number;
    classificacao: string;
  }>(null);
  const [carregando, setCarregando] = useState(false);

  function analisar() {
    if (!texto) return;
    setCarregando(true);
    setResultado(null);

    setTimeout(() => {
      // Simulando análise de sentimento
      const positivo = Math.floor(Math.random() * 40) + 50;
      const negativo = Math.floor(Math.random() * 20);
      const neutro = 100 - positivo - negativo;
      const classificacao = positivo > 70 ? "Muito positivo" : positivo > 50 ? "Positivo" : "Neutro";

      setResultado({ positivo, neutro, negativo, classificacao });
      setCarregando(false);
    }, 1500);
  }

  return (
    <div className="flex flex-col gap-6">

      {/* Cabeçalho */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Análise de Sentimento</h1>
        <p className="text-sm text-gray-500 mt-1">Descubra como o público reage ao seu conteúdo</p>
      </div>

      <div className="grid grid-cols-2 gap-6">

        {/* Input */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col gap-4">
          <h2 className="text-sm font-semibold text-gray-900">Cole seu texto ou legenda</h2>

          <textarea
            rows={8}
            placeholder="Ex: Hoje aprendemos como a IA pode transformar o marketing digital..."
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-400 resize-none"
          />

          <button
            onClick={analisar}
            disabled={!texto || carregando}
            className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {carregando ? "Analisando..." : "Analisar sentimento"}
          </button>
        </div>

        {/* Resultado */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col gap-4">
          <h2 className="text-sm font-semibold text-gray-900">Resultado</h2>

          {!resultado && !carregando && (
            <div className="flex-1 flex items-center justify-center text-center">
              <p className="text-sm text-gray-400">Cole um texto e clique em<br/>analisar para ver o resultado</p>
            </div>
          )}

          {carregando && (
            <div className="flex-1 flex items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-sm text-gray-500">Analisando sentimento...</p>
              </div>
            </div>
          )}

          {resultado && (
            <div className="flex flex-col gap-4">

              {/* Classificação geral */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                <p className="text-xs text-green-600 mb-1">Classificação geral</p>
                <p className="text-xl font-bold text-green-700">{resultado.classificacao}</p>
              </div>

              {/* Barras */}
              <div className="flex flex-col gap-3">
                <div>
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Positivo</span>
                    <span>{resultado.positivo}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-3">
                    <div className="bg-green-500 h-3 rounded-full transition-all duration-700" style={{width: `${resultado.positivo}%`}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Neutro</span>
                    <span>{resultado.neutro}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-3">
                    <div className="bg-gray-400 h-3 rounded-full transition-all duration-700" style={{width: `${resultado.neutro}%`}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Negativo</span>
                    <span>{resultado.negativo}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-3">
                    <div className="bg-red-400 h-3 rounded-full transition-all duration-700" style={{width: `${resultado.negativo}%`}}></div>
                  </div>
                </div>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}