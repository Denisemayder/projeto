"use client";

import {
  CalendarDays,
  Sparkles,
  Camera,
  BriefcaseBusiness,
  Music2,
  Plus,
  Clock,
  CheckCircle2,
  Circle,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const posts = [
  {
    date: "06/04",
    platform: "LinkedIn",
    type: "Autoridade",
    hook: "O erro que cometi ao escalar meu primeiro pipeline de dados",
    visual: "Foto profissional ou gráfico de evolução",
    status: "Gerado",
    statusColor: "#00FF9F",
  },
  {
    date: "08/04",
    platform: "Instagram",
    type: "Educativo",
    hook: "3 ferramentas que economizam 5h na sua semana",
    visual: "Carrossel dinâmico",
    status: "Pendente",
    statusColor: "#FFB800",
  },
  {
    date: "10/04",
    platform: "TikTok",
    type: "Conexão",
    hook: "Como é a rotina de um profissional de dados em dia de release",
    visual: "Vídeo curto",
    status: "Criar",
    statusColor: "#FF4D6D",
  },
];

export default function CalendarioPage() {
  return (
    <div
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(160deg, #0D1B2A 0%, #0a1520 60%, #0D1B2A 100%)",
      }}
    >
      {/* Grid de fundo */}
      <div
        className="fixed inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,212,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.5) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Header */}
      <header
        className="sticky top-0 z-20"
        style={{
          background: "rgba(10, 21, 32, 0.85)",
          borderBottom: "1px solid rgba(0, 212, 255, 0.15)",
          backdropFilter: "blur(20px)",
        }}
      >
        <div className="px-6 py-4 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <CalendarDays
                className="w-6 h-6"
                style={{ color: "#00D4FF" }}
              />

              <h1
                className="text-xl font-semibold"
                style={{ color: "#E8F4FD" }}
              >
                Calendário Editorial
              </h1>
            </div>

            <p
              className="mt-1 text-sm"
              style={{ color: "#7a9ab5" }}
            >
              Planeje e organize seus conteúdos com inteligência artificial
            </p>
          </div>

          <Button
            style={{
              background:
                "linear-gradient(135deg, #00D4FF 0%, #7B3FE4 100%)",
              color: "#0D1B2A",
              fontWeight: 600,
            }}
          >
            <Plus className="w-4 h-4 mr-2" />
            Novo conteúdo
          </Button>
        </div>
      </header>

      {/* Conteúdo */}
      <main className="relative p-6">

        {/* Gerador */}
        <section
          className="rounded-xl p-6 mb-6"
          style={{
            background: "rgba(17, 34, 51, 0.8)",
            border: "1px solid rgba(0, 212, 255, 0.15)",
          }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{
                background: "rgba(0, 212, 255, 0.1)",
                border: "1px solid rgba(0, 212, 255, 0.2)",
              }}
            >
              <Sparkles
                className="w-5 h-5"
                style={{ color: "#00D4FF" }}
              />
            </div>

            <div>
              <h2
                className="text-lg font-semibold"
                style={{ color: "#E8F4FD" }}
              >
                Gerar calendário com IA
              </h2>

              <p
                className="text-sm"
                style={{ color: "#7a9ab5" }}
              >
                Defina sua estratégia e deixe a IA montar seu planejamento.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Objetivo */}
            <div>
              <label
                className="block text-xs font-medium mb-2"
                style={{ color: "#00D4FF" }}
              >
                OBJETIVO DO MÊS
              </label>

              <select
                className="w-full rounded-lg px-3 py-3 outline-none"
                style={{
                  background: "#1a2e44",
                  border: "1px solid rgba(0, 212, 255, 0.2)",
                  color: "#E8F4FD",
                }}
              >
                <option>Lançamento de produto</option>
                <option>Gerar leads</option>
                <option>Aumentar autoridade</option>
                <option>Aumentar engajamento</option>
              </select>
            </div>

            {/* Público */}
            <div>
              <label
                className="block text-xs font-medium mb-2"
                style={{ color: "#00D4FF" }}
              >
                PÚBLICO-ALVO
              </label>

              <input
                type="text"
                placeholder="Ex: Gestores de TI"
                className="w-full rounded-lg px-3 py-3 outline-none placeholder:text-[#526f87]"
                style={{
                  background: "#1a2e44",
                  border: "1px solid rgba(0, 212, 255, 0.2)",
                  color: "#E8F4FD",
                }}
              />
            </div>

            {/* Frequência */}
            <div>
              <label
                className="block text-xs font-medium mb-2"
                style={{ color: "#00D4FF" }}
              >
                FREQUÊNCIA
              </label>

              <select
                className="w-full rounded-lg px-3 py-3 outline-none"
                style={{
                  background: "#1a2e44",
                  border: "1px solid rgba(0, 212, 255, 0.2)",
                  color: "#E8F4FD",
                }}
              >
                <option>2x por semana</option>
                <option>3x por semana</option>
                <option>5x por semana</option>
                <option>Todos os dias</option>
              </select>
            </div>

            {/* Plataformas */}
            <div>
              <label
                className="block text-xs font-medium mb-2"
                style={{ color: "#00D4FF" }}
              >
                PLATAFORMAS
              </label>

              <div className="flex gap-2">
                <button
                  className="flex-1 rounded-lg px-3 py-3 flex items-center justify-center gap-2"
                  style={{
                    background: "rgba(199, 36, 177, 0.1)",
                    border: "1px solid rgba(199, 36, 177, 0.3)",
                    color: "#E8F4FD",
                  }}
                >
                  <Camera className="w-4 h-4" />
                  Câmera
                </button>

                <button
                  className="flex-1 rounded-lg px-3 py-3 flex items-center justify-center gap-2"
                  style={{
                    background: "rgba(0, 212, 255, 0.1)",
                    border: "1px solid rgba(0, 212, 255, 0.3)",
                    color: "#E8F4FD",
                  }}
                >
                  <BriefcaseBusiness className="w-4 h-4" />
                  LinkedIn
                </button>

                <button
                  className="flex-1 rounded-lg px-3 py-3 flex items-center justify-center gap-2"
                  style={{
                    background: "rgba(123, 63, 228, 0.1)",
                    border: "1px solid rgba(123, 63, 228, 0.3)",
                    color: "#E8F4FD",
                  }}
                >
                  <Music2 className="w-4 h-4" />
                  TikTok
                </button>
              </div>
            </div>
          </div>

          <div className="mt-5 flex justify-end">
            <Button
              style={{
                background:
                  "linear-gradient(135deg, #00D4FF, #7B3FE4)",
                color: "#0D1B2A",
                fontWeight: 600,
                boxShadow: "0 0 20px rgba(0, 212, 255, 0.2)",
              }}
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Gerar calendário
            </Button>
          </div>
        </section>

        {/* Calendário */}
        <section
          className="rounded-xl overflow-hidden"
          style={{
            background: "rgba(17, 34, 51, 0.8)",
            border: "1px solid rgba(0, 212, 255, 0.15)",
          }}
        >
          <div
            className="px-6 py-4 flex items-center justify-between"
            style={{
              borderBottom: "1px solid rgba(0, 212, 255, 0.1)",
            }}
          >
            <div>
              <h2
                className="text-lg font-semibold"
                style={{ color: "#E8F4FD" }}
              >
                Conteúdos planejados
              </h2>

              <p
                className="text-sm mt-1"
                style={{ color: "#7a9ab5" }}
              >
                Abril · Calendário editorial
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Clock
                className="w-4 h-4"
                style={{ color: "#7a9ab5" }}
              />

              <span
                className="text-sm"
                style={{ color: "#7a9ab5" }}
              >
                3 conteúdos
              </span>
            </div>
          </div>

          {/* Tabela */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr
                  style={{
                    borderBottom:
                      "1px solid rgba(0, 212, 255, 0.1)",
                  }}
                >
                  <th className="text-left px-6 py-4 text-xs font-medium"
                    style={{ color: "#526f87" }}>
                    DATA
                  </th>

                  <th className="text-left px-6 py-4 text-xs font-medium"
                    style={{ color: "#526f87" }}>
                    PLATAFORMA
                  </th>

                  <th className="text-left px-6 py-4 text-xs font-medium"
                    style={{ color: "#526f87" }}>
                    TIPO
                  </th>

                  <th className="text-left px-6 py-4 text-xs font-medium"
                    style={{ color: "#526f87" }}>
                    GANCHO
                  </th>

                  <th className="text-left px-6 py-4 text-xs font-medium"
                    style={{ color: "#526f87" }}>
                    VISUAL
                  </th>

                  <th className="text-left px-6 py-4 text-xs font-medium"
                    style={{ color: "#526f87" }}>
                    STATUS
                  </th>
                </tr>
              </thead>

              <tbody>
                {posts.map((post) => (
                  <tr
                    key={post.date}
                    className="transition-colors hover:bg-white/[0.02]"
                    style={{
                      borderBottom:
                        "1px solid rgba(0, 212, 255, 0.07)",
                    }}
                  >
                    <td
                      className="px-6 py-5 text-sm font-medium whitespace-nowrap"
                      style={{ color: "#E8F4FD" }}
                    >
                      {post.date}
                    </td>

                    <td
                      className="px-6 py-5 text-sm"
                      style={{ color: "#9bb2c5" }}
                    >
                      {post.platform}
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className="px-2.5 py-1 rounded-full text-xs"
                        style={{
                          background: "rgba(0, 212, 255, 0.08)",
                          color: "#00D4FF",
                        }}
                      >
                        {post.type}
                      </span>
                    </td>

                    <td
                      className="px-6 py-5 text-sm max-w-xs"
                      style={{ color: "#E8F4FD" }}
                    >
                      {post.hook}
                    </td>

                    <td
                      className="px-6 py-5 text-sm max-w-xs"
                      style={{ color: "#7a9ab5" }}
                    >
                      {post.visual}
                    </td>

                    <td className="px-6 py-5">
                      <div
                        className="flex items-center gap-2 text-xs font-medium"
                        style={{ color: post.statusColor }}
                      >
                        {post.status === "Gerado" ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : post.status === "Pendente" ? (
                          <Clock className="w-4 h-4" />
                        ) : (
                          <Circle className="w-4 h-4" />
                        )}

                        {post.status}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}