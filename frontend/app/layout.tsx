
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import {
  BarChart3,
  CalendarDays,
  FileText,
  Flame,
  MessageSquare,
  Users,
} from "lucide-react";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tavares Data & AI",
  description: "Plataforma inteligente de Social Media com IA",
};

const menuItems = [
  {
    href: "/",
    label: "Dashboard",
    icon: BarChart3,
  },
  {
    href: "/calendario",
    label: "Calendário Editorial",
    icon: CalendarDays,
  },
  {
    href: "/legendas",
    label: "Legendas & Hashtags",
    icon: FileText,
  },
  {
    href: "/tendencias",
    label: "Tendências",
    icon: Flame,
  },
  {
    href: "/sentimento",
    label: "Análise de Sentimento",
    icon: MessageSquare,
  },
  {
    href: "/comunidade",
    label: "Comunidade",
    icon: Users,
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${geist.variable} h-full`}>
      <body className="min-h-full">
        <div className="min-h-screen flex bg-[#0D1B2A]">

          {/* SIDEBAR */}
          <aside
            className="w-64 shrink-0 min-h-screen flex flex-col"
            style={{
              background: "#0a1520",
              borderRight: "1px solid rgba(0, 212, 255, 0.15)",
            }}
          >
            {/* Logo */}
            <div
              className="px-5 py-5"
              style={{
                borderBottom: "1px solid rgba(0, 212, 255, 0.15)",
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center font-bold"
                  style={{
                    background:
                      "linear-gradient(135deg, #00D4FF, #7B3FE4)",
                    color: "#0D1B2A",
                  }}
                >
                  T
                </div>

                <div>
                  <p
                    className="font-semibold"
                    style={{
                      color: "#E8F4FD",
                      lineHeight: 1.2,
                    }}
                  >
                    Tavares Data & AI
                  </p>

                  <p
                    style={{
                      color: "#7a9ab5",
                      fontSize: "0.65rem",
                      letterSpacing: "0.08em",
                      marginTop: "3px",
                    }}
                  >
                    INTELLIGENT SOLUTIONS
                  </p>
                </div>
              </div>
            </div>

            {/* Navegação */}
            <nav className="flex-1 p-4">
              <p
                className="px-3 mb-3"
                style={{
                  color: "#526f87",
                  fontSize: "0.65rem",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                Plataforma
              </p>

              <div className="space-y-1">
                {menuItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200"
                      style={{
                        color: "#9bb2c5",
                      }}
                    >
                      <Icon
                        className="w-4 h-4 shrink-0 transition-colors"
                        style={{
                          color: "#6d8ba3",
                        }}
                      />

                      <span className="text-sm">
                        {item.label}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </nav>

            {/* Rodapé */}
            <div
              className="p-4"
              style={{
                borderTop: "1px solid rgba(0, 212, 255, 0.15)",
              }}
            >
              <div
                className="rounded-lg p-3"
                style={{
                  background: "rgba(0, 212, 255, 0.04)",
                  border: "1px solid rgba(0, 212, 255, 0.08)",
                }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{
                      background: "#00FF9F",
                      boxShadow: "0 0 8px rgba(0, 255, 159, 0.6)",
                    }}
                  />

                  <span
                    style={{
                      color: "#9bb2c5",
                      fontSize: "0.7rem",
                    }}
                  >
                    Sistema online
                  </span>
                </div>

                <p
                  style={{
                    color: "#526f87",
                    fontSize: "0.65rem",
                  }}
                >
                  Tavares Data & AI
                </p>
              </div>
            </div>
          </aside>

          {/* CONTEÚDO */}
          <main className="flex-1 min-w-0">
            {children}
          </main>

        </div>
      </body>
    </html>
  );
}