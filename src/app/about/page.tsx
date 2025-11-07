// src/app/about/page.tsx
import React from "react";
import Link from "next/link";

export default function AboutPage() {
  const pdfUrl = "/ccb.pdf";

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold mb-4">À propos — Communauté des Chrétiens Bénis (CCB)</h1>

        <p className="text-gray-700 mb-4">
          Voici la présentation du système numérique de la Communauté des Chrétiens Bénis :
          un ensemble d'outils pour l'organisation des assemblées, la gestion des membres,
          la diffusion d'enseignements et le suivi des activités.
        </p>

        <div className="mb-4">
          <h2 className="font-semibold mb-2">Points clés</h2>
          <ul className="list-disc list-inside text-gray-700">
            <li>Renforcer la communion entre assemblées</li>
            <li>Gérer membres, activités et plannings</li>
            <li>Publier contenus spirituels (annonces, enseignements)</li>
            <li>Statistiques et suivi pastoral</li>
          </ul>
        </div>

        <div className="mb-6">
          <h2 className="font-semibold mb-2">Document de référence</h2>
          <p className="text-sm text-gray-600 mb-2">
            Tu peux lire le document complet ou le télécharger.
          </p>

          <div className="flex gap-3">
            <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
              Ouvrir le PDF
            </a>

            <a href={pdfUrl} download className="px-4 py-2 border rounded hover:bg-gray-100">
              Télécharger le PDF
            </a>
          </div>
        </div>

        <div className="mb-4">
          <iframe src={pdfUrl} title="Présentation CCB" className="w-full h-[600px] border rounded" />
        </div>

        <div>
          <Link href="/download" className="text-sm text-blue-600 hover:underline">
            Retour aux téléchargements
          </Link>
        </div>
      </div>
    </main>
  );
}
