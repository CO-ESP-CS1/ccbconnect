// src/app/page.tsx
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-amber-50 dark:from-zinc-900 dark:to-zinc-800 text-zinc-800 dark:text-zinc-100">
      {/* Header */}
      <header className="pt-8 pb-4 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="relative">
              <Image
                src="/ccb.png"
                alt="Logo de la Communauté des Chrétiens Bénis"
                width={100}
                height={100}
                className="rounded-full shadow-lg border-4 border-white dark:border-zinc-700"
                priority
              />
              <div className="absolute -inset-2 border-2 border-amber-400 rounded-full animate-pulse"></div>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-amber-600 to-amber-700 bg-clip-text text-transparent">
                Communauté des Chrétiens Bénis
              </h1>
              <p className="text-sm md:text-base font-medium text-zinc-600 dark:text-zinc-400 mt-2 tracking-wider">
                AMOUR – FOI – ACTION
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-12">
        {/* Hero Section */}
        <section className="text-center space-y-6">
          <h2 className="text-xl md:text-2xl font-semibold text-zinc-800 dark:text-zinc-100 leading-tight">
            Bienvenue sur notre espace numérique
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-zinc-600 dark:text-zinc-300 max-w-3xl mx-auto">
            Dans un monde en constante évolution, la Communauté des Chrétiens Bénis
            s'engage à utiliser les outils numériques pour l'avancement de
            l'œuvre de Dieu.
          </p>
        </section>

        {/* Vision Section */}
        <section className="space-y-6">
          <div className="text-center">
            <h2 className="text-xl md:text-2xl font-semibold text-amber-600 dark:text-amber-500">
              Notre Vision
            </h2>
            <div className="w-16 h-1 bg-amber-500 mx-auto mt-2"></div>
          </div>
          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-300 text-center max-w-3xl mx-auto">
            Ce projet place la foi au cœur de la transformation digitale.
            Il démontre que la technologie peut devenir un puissant outil
            d'évangélisation et de communion spirituelle, reliant les assemblées,
            les responsables et les fidèles autour d'une même mission :
            <strong className="text-amber-600 dark:text-amber-400"> annoncer la Bonne Nouvelle de Jésus-Christ.</strong>
          </p>
        </section>

        {/* Bible Verse */}
        <section className="bg-white dark:bg-zinc-800 rounded-2xl p-6 md:p-8 shadow-lg border border-amber-100 dark:border-zinc-700">
          <div className="text-center space-y-4">
            <div className="text-amber-500">
              <svg className="w-8 h-8 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
              </svg>
            </div>
            <blockquote className="text-lg md:text-xl italic text-zinc-700 dark:text-zinc-200 leading-relaxed">
              « Allez, faites de toutes les nations des disciples, les baptisant au nom du Père,
              du Fils et du Saint-Esprit, et enseignez-leur à garder tout ce que je vous ai prescrit. »
            </blockquote>
            <cite className="text-sm font-semibold text-amber-600 dark:text-amber-400 not-italic">
              — Matthieu 28 : 19-20
            </cite>
          </div>
        </section>

        {/* Tool Section */}
        <section className="space-y-6">
          <div className="text-center">
            <h2 className="text-xl md:text-2xl font-semibold text-zinc-800 dark:text-zinc-100">
              Un Outil pour Servir Dieu
            </h2>
            <div className="w-16 h-1 bg-amber-500 mx-auto mt-2"></div>
          </div>
          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-300 text-center max-w-3xl mx-auto">
            Ce système n'est pas un simple produit informatique : c'est un instrument
            spirituel destiné à renforcer la communion entre les assemblées,
            suivre la croissance des membres, et mobiliser les jeunes dans
            l'action numérique pour l'Évangile.
          </p>
        </section>

        {/* App Download Section */}
        <section className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-8 text-center text-white shadow-xl">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="space-y-3">
              <h2 className="text-2xl md:text-3xl font-bold">
                Découvrez CCB Connect
              </h2>
              <p className="text-amber-100 text-base md:text-lg leading-relaxed">
                Restez connecté à votre assemblée, suivez les enseignements, 
                les annonces et les activités spirituelles en temps réel.
              </p>
            </div>
            
            <div className="space-y-4">
              <Link
                href="/download" // Changé pour pointer vers la page de téléchargement
                className="inline-flex items-center justify-center bg-white text-amber-600 hover:bg-amber-50 font-semibold px-8 py-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Télécharger l'Application
              </Link>
              <p className="text-amber-200 text-sm">
                Version 4.0.0 • 138.3 Mo • Android
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-amber-200 dark:border-zinc-700 mt-12">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            © {new Date().getFullYear()} Communauté des Chrétiens Bénis — Tous droits réservés.
          </p>
          <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-2">
            Fait avec ♡ pour la gloire de Dieu
          </p>
        </div>
      </footer>
    </div>
  );
}