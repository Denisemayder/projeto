"use client";

import {
  BarChart3,
  Brain,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Hash,
  LogOut,
  MessageSquare,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Calendar,
    title: "Calendário Editorial",
    description: "Organize e planeje seu conteúdo com IA",
    accentColor: "#00D4FF",
    glowColor: "rgba(0, 212, 255, 0.1)",
    borderColor: "rgba(0, 212, 255, 0.2)",
  },
  {
    icon: FileText,
    title: "Geração de Legendas",
    description: "Crie legendas envolventes automaticamente",
    accentColor: "#C724B1",
    glowColor: "rgba(199, 36, 177, 0.1)",
    borderColor: "rgba(199, 36, 177, 0.2)",
  },
  {
    icon: Hash,
    title: "Sugestão de Hashtags",
    description: "Hashtags estratégicas para alcance máximo",
    accentColor: "#7B3FE4",
    glowColor: "rgba(123, 63, 228, 0.1)",
    borderColor: "rgba(123, 63, 228, 0.2)",
  },
  {
    icon: TrendingUp,
    title: "Conteúdos em Alta",
    description: "Descubra tendências relevantes em tempo real",
    accentColor: "#00FF9F",
    glowColor: "rgba(0, 255, 159, 0.1)",
    borderColor: "rgba(0, 255, 159, 0.2)",
  },
  {
    icon: BarChart3,
    title: "Dashboards e Métricas",
    description: "Análise completa de performance",
    accentColor: "#FF6B35",
    glowColor: "rgba(255, 107, 53, 0.1)",
    borderColor: "rgba(255, 107, 53, 0.2)",
  },
  {
    icon: MessageSquare,
    title: "Gestão de Comunidade",
    description: "Análise de sentimento e engajamento",
    accentColor: "#00D4FF",
    glowColor: "rgba(0, 212, 255, 0.1)",
    borderColor: "rgba(0, 212, 255, 0.2)",
  },
];

const roadmap = [
  { label: "Sistema de autenticação", done: true },
  { label: "Integração com FastAPI backend", done: false },
  { label: "Funcionalidades de IA (OpenAI, Llama, LangChain)", done: false },
  { label: "Calendário editorial e geração de conteúdo", done: false },
];

export default function Home() {
  return (
    <div
      className="min-h-screen -m-8"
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
  <div className="px-5 py-3 flex items-center justify-end">
    <div className="flex items-center gap-3">

      <div className="hidden sm:flex flex-col items-end">
        <p
          style={{
            color: "#E8F4FD",
            fontSize: "0.875rem",
            fontWeight: 500,
          }}
        >
          Usuário
        </p>

        <p
          style={{
            color: "#7a9ab5",
            fontSize: "0.75rem",
          }}
        >
          Plataforma Social Media
        </p>
      </div>

      <div
        className="w-9 h-9 rounded-full flex items-center justify-center font-semibold text-sm"
        style={{
          background: "linear-gradient(135deg, #00D4FF, #7B3FE4)",
          color: "#0D1B2A",
        }}
      >
        U
      </div>

      <Button
        variant="outline"
        size="sm"
        style={{
          background: "transparent",
          border: "1px solid rgba(0, 212, 255, 0.2)",
          color: "#7a9ab5",
        }}
        className="hover:border-[#00D4FF]/50 hover:text-[#00D4FF] transition-colors"
      >
        <LogOut className="w-4 h-4 mr-1.5" />
        Sair
      </Button>

    </div>
  </div>
</header>
      {/* Conteúdo */}
      <main className="container mx-auto px-4 py-8 relative">
        {/* Boas-vindas */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-2">
            <h2 style={{ color: "#E8F4FD" }}>
              Olá!
            </h2>

            <Badge
              className="gap-1.5 px-3 py-1 text-xs font-medium"
              style={{
                background: "rgba(0, 212, 255, 0.1)",
                border: "1px solid rgba(0, 212, 255, 0.3)",
                color: "#00D4FF",
              }}
            >
              <Brain className="w-3 h-3" />
              Powered by AI
            </Badge>
          </div>

          <p style={{ color: "#7a9ab5" }}>
            Bem-vindo à sua plataforma inteligente de gestão de redes sociais
          </p>
        </div>

        {/* Cards */}
        <div className="grid w-full min-w-0 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="rounded-xl p-5 cursor-pointer group transition-all duration-300"
                style={{
                  background: `linear-gradient(135deg, ${feature.glowColor}, rgba(17, 34, 51, 0.9))`,
                  border: `1px solid ${feature.borderColor}`,
                }}
              >
                <div
                  className="w-11 h-11 rounded-lg flex items-center justify-center mb-4"
                  style={{
                    background: feature.glowColor,
                    border: `1px solid ${feature.borderColor}`,
                  }}
                >
                  <Icon
                    className="w-5 h-5"
                    style={{ color: feature.accentColor }}
                  />
                </div>

                <h3 className="mb-1" style={{ color: "#E8F4FD" }}>
                  {feature.title}
                </h3>

                <p
                  className="mb-4"
                  style={{
                    color: "#7a9ab5",
                    fontSize: "0.875rem",
                  }}
                >
                  {feature.description}
                </p>

                <div
                  className="flex items-center gap-1.5 text-xs font-medium"
                  style={{
                    color: feature.accentColor,
                    opacity: 0.7,
                  }}
                >
                  <Clock className="w-3.5 h-3.5" />
                  Em breve
                </div>
              </div>
            );
          })}
        </div>

        {/* Roadmap */}
        <div
          className="rounded-xl p-6"
          style={{
            background: "rgba(17, 34, 51, 0.8)",
            border: "1px solid rgba(0, 212, 255, 0.15)",
          }}
        >
          <div className="flex items-center gap-2 mb-5">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                background: "rgba(0, 212, 255, 0.1)",
                border: "1px solid rgba(0, 212, 255, 0.2)",
              }}
            >
              <Sparkles
                className="w-4 h-4"
                style={{ color: "#00D4FF" }}
              />
            </div>

            <div>
              <h3 style={{ color: "#E8F4FD" }}>
                Próximos Passos
              </h3>

              <p
                style={{
                  color: "#7a9ab5",
                  fontSize: "0.8rem",
                }}
              >
                Roadmap de desenvolvimento do projeto
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {roadmap.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                {item.done ? (
                  <CheckCircle2
                    className="w-5 h-5 flex-shrink-0"
                    style={{ color: "#00FF9F" }}
                  />
                ) : (
                  <Clock
                    className="w-5 h-5 flex-shrink-0"
                    style={{ color: "#7a9ab5" }}
                  />
                )}

                <span
                  style={{
                    color: item.done ? "#E8F4FD" : "#7a9ab5",
                    fontSize: "0.9rem",
                  }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}