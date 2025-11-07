// src/app/download/page.tsx
"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

type DownloadItem = {
  name: string;
  file: string;
  description?: string;
  size?: string;
  version?: string;
  rating?: number;
};

const STATIC_LIST: DownloadItem[] = [
  {
    name: "CCB CONNECT",
    file: "https://github.com/CO-ESP-CS1/cours/releases/download/v1.0.0/CCB-CONNECT.apk",
    description: "Le système international et inter-assemblée de la Communauté des Chrétiens Bénis ",
    size: "138.2 MB",
    version: "4.2.0",
    rating: 4.5,
  },
];

// CSS pour cacher la scrollbar
const scrollbarHideStyles = `
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
`;

export default function DownloadPage() {
  const [items, setItems] = useState<DownloadItem[]>(STATIC_LIST);
  const [isMobile, setIsMobile] = useState(false);
  const [currentScreenshot, setCurrentScreenshot] = useState(0);
  const [isMounted, setIsMounted] = useState(false);
  const screenshotContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    // Injecter le CSS pour cacher la scrollbar
    const style = document.createElement('style');
    style.textContent = scrollbarHideStyles;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  useEffect(() => {
    async function fetchList() {
      try {
        const res = await fetch("/downloads/downloads.json");
        if (!res.ok) return;
        const data = (await res.json()) as DownloadItem[];
        if (Array.isArray(data) && data.length) setItems(data);
      } catch (e) {
        // ignore — on garde STATIC_LIST
      }
    }
    fetchList();
  }, []);

  // Générer les chemins des captures d'écran
  const screenshots = Array.from({ length: 6 }, (_, i) => `/capture${i + 1}.png`);

  // Navigation des captures d'écran
  const scrollToScreenshot = (index: number) => {
    if (screenshotContainerRef.current && isMounted) {
      const container = screenshotContainerRef.current;
      const element = container.children[index] as HTMLElement;
      if (element) {
        const scrollLeft = element.offsetLeft - container.offsetLeft - (container.offsetWidth - element.offsetWidth) / 2;
        container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
        setCurrentScreenshot(index);
      }
    }
  };

  const nextScreenshot = () => {
    if (!isMounted) return;
    const next = (currentScreenshot + 1) % screenshots.length;
    scrollToScreenshot(next);
  };

  const prevScreenshot = () => {
    if (!isMounted) return;
    const prev = (currentScreenshot - 1 + screenshots.length) % screenshots.length;
    scrollToScreenshot(prev);
  };

  // Gestion du scroll pour mettre à jour l'indicateur actif
  const handleScroll = () => {
    if (screenshotContainerRef.current && isMounted) {
      const container = screenshotContainerRef.current;
      const scrollLeft = container.scrollLeft;
      const containerWidth = container.offsetWidth;
      
      const activeIndex = Math.round(scrollLeft / containerWidth * screenshots.length);
      setCurrentScreenshot(Math.min(activeIndex, screenshots.length - 1));
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Store-like */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Applications</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez et téléchargez nos applications optimisées pour votre expérience
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
          {/* Hero Section */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 md:p-8 text-white">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-2xl shadow-lg flex items-center justify-center">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-sm md:text-lg">CCB</span>
                </div>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-bold mb-2">{items[0]?.name}</h2>
                <p className="text-blue-100 mb-3 text-sm md:text-base">{items[0]?.description}</p>
                
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 md:gap-4">
                  {items[0]?.rating && (
                    <div className="flex items-center gap-1">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className={`w-4 h-4 ${i < Math.floor(items[0].rating!) ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                          </svg>
                        ))}
                      </div>
                      <span className="text-sm">{items[0].rating}</span>
                    </div>
                  )}
                  
                  {items[0]?.size && (
                    <span className="text-blue-100 text-sm">• {items[0].size}</span>
                  )}
                  
                  {items[0]?.version && (
                    <span className="text-blue-100 text-sm">• Version {items[0].version}</span>
                  )}
                </div>
              </div>

              <div className="flex gap-3">
                <a
                  href={items[0]?.file}
                  download="CCB-CONNECT.apk"
                  className="px-5 py-2.5 md:px-6 md:py-3 bg-white text-blue-600 rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-lg text-sm md:text-base"
                >
                  Installer
                </a>
                <a
                  href={items[0]?.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 md:px-6 md:py-3 border border-white text-white rounded-full font-semibold hover:bg-white hover:bg-opacity-10 transition-colors text-sm md:text-base"
                >
                  Ouvrir
                </a>
              </div>
            </div>
          </div>

          {/* Screenshots Section avec miniatures */}
          <div className="p-4 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-900">Captures d'écran</h3>
              
              {/* Indicateurs de position - visible sur mobile */}
              {isMounted && isMobile && (
                <div className="flex gap-1">
                  {screenshots.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => scrollToScreenshot(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentScreenshot ? 'bg-blue-500' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
            
            {/* Conteneur des captures avec navigation */}
            <div className="relative">
              {/* Flèches de navigation - seulement sur desktop et après montage */}
              {isMounted && !isMobile && (
                <>
                  <button 
                    onClick={prevScreenshot}
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 w-8 h-8 bg-black bg-opacity-50 hover:bg-opacity-70 text-white rounded-full flex items-center justify-center transition-all"
                    aria-label="Capture précédente"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>

                  <button 
                    onClick={nextScreenshot}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 w-8 h-8 bg-black bg-opacity-50 hover:bg-opacity-70 text-white rounded-full flex items-center justify-center transition-all"
                    aria-label="Capture suivante"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}

              {/* Conteneur de défilement horizontal avec miniatures */}
              <div 
                ref={screenshotContainerRef}
                onScroll={handleScroll}
                className="flex gap-3 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory scroll-smooth"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {screenshots.map((screenshot, index) => (
                  <div 
                    key={index} 
                    className="flex-shrink-0 w-32 h-56 md:w-40 md:h-72 bg-gray-100 rounded-lg overflow-hidden snap-center relative cursor-pointer border border-gray-200 hover:scale-105 transition-transform"
                    onClick={() => isMounted && isMobile && scrollToScreenshot(index)}
                  >
                    <Image
                      src={screenshot}
                      alt={`Capture d'écran ${index + 1} de l'application`}
                      fill
                      className="object-contain p-1"
                      sizes="(max-width: 768px) 128px, 160px"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        // Afficher un placeholder si l'image n'existe pas
                        const parent = target.parentElement;
                        if (parent) {
                          parent.innerHTML = `
                            <div class="w-full h-full flex items-center justify-center bg-gray-200 text-gray-500">
                              <div class="text-center p-2">
                                <svg class="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                <p class="text-xs">Capture ${index + 1}</p>
                              </div>
                            </div>
                          `;
                        }
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* Indicateurs de position - version desktop */}
              {isMounted && !isMobile && (
                <div className="flex justify-center gap-2 mt-4">
                  {screenshots.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => scrollToScreenshot(index)}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        index === currentScreenshot ? 'bg-blue-500' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Additional Info */}
          <div className="p-4 md:p-6 border-t border-gray-200">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-2">Description</h4>
                <p className="text-gray-600 text-sm">
                  {items[0]?.description || "Application officielle pour rester connecté avec votre communauté."}
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-2">Fonctionnalités</h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>• Interface intuitive et moderne</li>
                  <li>• Connexion communautaire en temps réel</li>
                  <li>• Notifications et mises à jour</li>
                  <li>• Sécurité et confidentialité</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Apps Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <h3 className="text-2xl font-semibold mb-6 text-gray-900">Plus d'applications</h3>
          
          <div className="grid gap-4">
            {items.map((item, index) => (
              index > 0 && (
                <div key={item.file} className="p-4 border rounded-lg flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-xs">APP</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">{item.name}</h4>
                      {item.description && (
                        <p className="text-sm text-gray-600">{item.description}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <a
                      href={item.file}
                      download
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      Télécharger
                    </a>
                  </div>
                </div>
              )
            ))}
            
            {items.length <= 1 && (
              <p className="text-center text-gray-500 py-4">
                D'autres applications seront bientôt disponibles
              </p>
            )}
          </div>
        </div>

        {/* Footer Links */}
        <div className="text-center mt-8 space-y-4">
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm">
            <Link href="/about" className="text-blue-600 hover:underline">
              À propos du projet
            </Link>
            <Link href="/privacy" className="text-blue-600 hover:underline">
              Confidentialité
            </Link>
            <Link href="/terms" className="text-blue-600 hover:underline">
              Conditions d'utilisation
            </Link>
          </div>
          
          <p className="text-xs text-gray-500 max-w-2xl mx-auto">
            L'application est hébergée sur AWS R3 Releases pour garantir une disponibilité optimale.
          </p>
        </div>
      </div>
    </main>
  );
}