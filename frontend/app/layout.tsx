import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Social Platform AI",
  description: "Plataforma inteligente de Social Media com IA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex bg-gray-50">

        {/* SIDEBAR */}
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col min-h-screen">
          
          {/* Logo */}
          <div className="p-6 border-b border-gray-200">
            <h1 className="text-lg font-bold text-gray-900">Social Platform</h1>
            <p className="text-xs text-gray-500 mt-1">AI powered</p>
          </div>

          {/* Navegação */}
          <nav className="flex-1 p-4 flex flex-col gap-1">
            <Link href="/" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors">
              📊 Dashboard
            </Link>
            <Link href="/calendario" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors">
              📅 Calendário Editorial
            </Link>
            <Link href="/legendas" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors">
              ✨ Legendas & Hashtags
            </Link>
            <Link href="/tendencias" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors">
              🔥 Tendências
            </Link>
            <Link href="/sentimento" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors">
              💬 Análise de Sentimento
            </Link>
            <Link href="/comunidade" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors">
              👥 Comunidade
            </Link>
          </nav>

          {/* Rodapé da sidebar */}
          <div className="p-4 border-t border-gray-200">
            <p className="text-xs text-gray-400">TCC · 2025</p>
          </div>

        </aside>

        {/* CONTEÚDO PRINCIPAL */}
        <main className="flex-1 p-8">
          {children}
        </main>

      </body>
    </html>
  );
}