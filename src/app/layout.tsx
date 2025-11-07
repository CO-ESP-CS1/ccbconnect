import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CCB Connect",
  description: "Téléchargements et informations sur l'application CCB Connect",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-800 min-h-screen flex flex-col`}
      >
        {/* 🌟 HEADER / NAVBAR */}
        <header className="bg-white shadow-sm border-b border-gray-100">
          <nav className="max-w-6xl mx-auto px-4 py-4 flex flex-col items-center justify-center gap-3 sm:flex-row sm:justify-between sm:py-3 sm:gap-0">
            {/* 🔹 Logo + Nom */}
            <Link href="/" className="flex flex-col items-center sm:flex-row sm:items-center sm:gap-2 group">
              <Image
                src="/ccb.png"
                alt="Logo de la Communauté des Chrétiens Bénis"
                width={50}
                height={50}
                className="rounded-full transition-transform duration-300 group-hover:scale-105"
                priority
              />
              <span className="font-semibold text-base sm:text-lg tracking-tight text-gray-800 group-hover:text-amber-600 transition-colors text-center sm:text-left">
                Communauté des Chrétiens Bénis
              </span>
            </Link>

            {/* 🔹 Liens de navigation */}
            <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-6 text-sm font-medium mt-2 sm:mt-0">
              <Link
                href="/download"
                className="hover:text-amber-600 transition-colors"
              >
                Téléchargements
              </Link>
              <Link
                href="/about"
                className="hover:text-amber-600 transition-colors"
              >
                À propos
              </Link>
            </div>
          </nav>
        </header>

        {/* 🌿 CONTENU PRINCIPAL */}
        <main className="flex-1 max-w-6xl mx-auto w-full py-8 px-4">
          {children}
        </main>

        {/* ✝️ PIED DE PAGE */}
        <footer className="border-t border-gray-200 mt-12 py-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Communauté des Chrétiens Bénis — Tous droits réservés.
        </footer>
      </body>
    </html>
  );
}
