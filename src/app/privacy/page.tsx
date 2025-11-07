// src/app/privacy/page.tsx
export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-amber-50 dark:from-zinc-900 dark:to-zinc-800 text-zinc-800 dark:text-zinc-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-600 to-amber-700 bg-clip-text text-transparent mb-4">
            Politique de Confidentialité
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Dernière mise à jour : {new Date().getFullYear()}
          </p>
        </header>

        <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-lg p-6 md:p-8 space-y-8">
          {/* Introduction */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-amber-600 dark:text-amber-500">
              Notre Engagement envers votre Vie Privée
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
              La Communauté des Chrétiens Bénis (CCB) s'engage à protéger votre vie privée 
              avec la même diligence que nous protégeons notre communion fraternelle. 
              Cette politique reflète notre engagement chrétien à l'intégrité et à la transparence.
            </p>
          </section>

          {/* Données Collectées */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-amber-600 dark:text-amber-500">
              Informations que Nous Collectons
            </h2>
            <div className="space-y-3">
              <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg">
                <h3 className="font-semibold text-amber-700 dark:text-amber-400 mb-2">
                  Informations de Base
                </h3>
                <ul className="list-disc list-inside text-zinc-700 dark:text-zinc-300 space-y-1">
                  <li>Nom et prénoms pour l'identification communautaire</li>
                  <li>Adresse email pour la communication spirituelle</li>
                  <li>Numéro de téléphone pour les alertes importantes</li>
                  <li>Assemblée ou groupe d'appartenance</li>
                </ul>
              </div>
              
              <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg">
                <h3 className="font-semibold text-amber-700 dark:text-amber-400 mb-2">
                  Données Spirituelles (Optionnelles)
                </h3>
                <ul className="list-disc list-inside text-zinc-700 dark:text-zinc-300 space-y-1">
                  <li>Préférences de lecture biblique</li>
                  <li>Dates des événements spirituels participés</li>
                  <li>Annotations de méditations personnelles</li>
                  <li>Intentions de prière partagées</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Utilisation des Données */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-amber-600 dark:text-amber-500">
              Comment Nous Utilisons Vos Informations
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                <h3 className="font-semibold text-green-700 dark:text-green-400 mb-2">
                  Pour la Communion
                </h3>
                <p className="text-zinc-700 dark:text-zinc-300 text-sm">
                  Faciliter la connexion entre les membres de la communauté et organiser 
                  les activités spirituelles.
                </p>
              </div>
              
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-700 dark:text-blue-400 mb-2">
                  Pour l'Édification
                </h3>
                <p className="text-zinc-700 dark:text-zinc-300 text-sm">
                  Personnaliser le contenu spirituel et les ressources selon vos besoins 
                  de croissance.
                </p>
              </div>
              
              <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                <h3 className="font-semibold text-purple-700 dark:text-purple-400 mb-2">
                  Pour la Communication
                </h3>
                <p className="text-zinc-700 dark:text-zinc-300 text-sm">
                  Vous informer des événements, enseignements et nouvelles importantes 
                  de la communauté.
                </p>
              </div>
              
              <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
                <h3 className="font-semibold text-orange-700 dark:text-orange-400 mb-2">
                  Pour le Support
                </h3>
                <p className="text-zinc-700 dark:text-zinc-300 text-sm">
                  Vous assister dans votre parcours spirituel et répondre à vos 
                  questions pastorales.
                </p>
              </div>
            </div>
          </section>

          {/* Protection des Données */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-amber-600 dark:text-amber-500">
              Protection de Vos Données
            </h2>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                  <span className="text-white text-sm">✓</span>
                </div>
                <p className="text-zinc-700 dark:text-zinc-300">
                  <strong>Chiffrement des données :</strong> Toutes vos informations sont 
                  chiffrées suivant les standards industriels.
                </p>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                  <span className="text-white text-sm">✓</span>
                </div>
                <p className="text-zinc-700 dark:text-zinc-300">
                  <strong>Accès limité :</strong> Seuls les responsables autorisés ont 
                  accès aux données nécessaires à leur ministère.
                </p>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                  <span className="text-white text-sm">✓</span>
                </div>
                <p className="text-zinc-700 dark:text-zinc-300">
                  <strong>Aucune vente :</strong> Nous ne vendons ni ne louons jamais 
                  vos informations personnelles.
                </p>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                  <span className="text-white text-sm">✓</span>
                </div>
                <p className="text-zinc-700 dark:text-zinc-300">
                  <strong>Transparence :</strong> Vous pouvez à tout moment consulter, 
                  modifier ou supprimer vos données.
                </p>
              </div>
            </div>
          </section>

          {/* Engagement Spirituel */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-amber-600 dark:text-amber-500">
              Notre Engagement Spirituel
            </h2>
            <blockquote className="border-l-4 border-amber-500 pl-4 italic text-zinc-700 dark:text-zinc-300">
              « Comme de bons dispensateurs des diverses grâces de Dieu, que chacun de vous 
              mette au service des autres le don qu'il a reçu. » 
              <cite className="block not-italic text-sm mt-2 text-amber-600 dark:text-amber-400">
                — 1 Pierre 4:10
              </cite>
            </blockquote>
            <p className="text-zinc-700 dark:text-zinc-300">
              Nous considérons la gestion de vos données comme un mandat divin. 
              Chaque information vous concernant est traitée avec le même respect 
              et la même sollicitude que nous portons à chaque membre de notre communauté.
            </p>
          </section>

          {/* Contact */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-amber-600 dark:text-amber-500">
              Questions et Contact
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300">
              Pour toute question concernant cette politique de confidentialité ou 
              pour exercer vos droits sur vos données personnelles, contactez notre 
              responsable de la protection des données :
            </p>
            <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg">
              <p className="text-zinc-700 dark:text-zinc-300">
                <strong>Email :</strong> ccbconnect.contact@gmail.com<br/>
                <strong>Adresse de l'église centrale :</strong> [68 Rue Mpoui Damien, La Base]
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}