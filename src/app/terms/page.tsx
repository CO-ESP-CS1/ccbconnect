// src/app/terms/page.tsx
export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-amber-50 dark:from-zinc-900 dark:to-zinc-800 text-zinc-800 dark:text-zinc-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-600 to-amber-700 bg-clip-text text-transparent mb-4">
            Conditions d'Utilisation
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Dernière mise à jour : {new Date().getFullYear()}
          </p>
        </header>

        <div className="bg-white dark:bg-zinc-800 rounded-2xl shadow-lg p-6 md:p-8 space-y-8">
          {/* Introduction */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-amber-600 dark:text-amber-500">
              Bienvenue dans Notre Communauté Numérique
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
              En utilisant l'application CCB Connect, vous rejoignez une communauté 
              chrétienne engagée à servir Dieu à travers la technologie. Ces conditions 
              visent à préserver l'esprit de communion et le caractère sacré de notre 
              plateforme.
            </p>
          </section>

          {/* Acceptation */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-amber-600 dark:text-amber-500">
              Acceptation des Conditions
            </h2>
            <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg">
              <p className="text-zinc-700 dark:text-zinc-300">
                En accédant et en utilisant CCB Connect, vous acceptez d'être lié par 
                ces conditions d'utilisation et notre politique de confidentialité. 
                Vous reconnaissez également votre adhésion aux valeurs chrétiennes 
                fondamentales de notre communauté.
              </p>
            </div>
          </section>

          {/* Comportement Communautaire */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-amber-600 dark:text-amber-500">
              Code de Conduite Chrétien
            </h2>
            <div className="grid gap-4">
              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                <h3 className="font-semibold text-green-700 dark:text-green-400 mb-2">
                  Respect et Édification Mutuelle
                </h3>
                <p className="text-zinc-700 dark:text-zinc-300 text-sm">
                  Vous vous engagez à interagir avec les autres membres dans l'amour 
                  chrétien, l'humilité et le respect, en cherchant toujours à édifier 
                  plutôt qu'à diviser.
                </p>
              </div>
              
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-700 dark:text-blue-400 mb-2">
                  Contenu Approprié
                </h3>
                <p className="text-zinc-700 dark:text-zinc-300 text-sm">
                  Tout contenu partagé doit être conforme aux valeurs chrétiennes 
                  et contribuer positivement à la croissance spirituelle de la communauté.
                </p>
              </div>
              
              <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                <h3 className="font-semibold text-purple-700 dark:text-purple-400 mb-2">
                  Confidentialité Fraternelle
                </h3>
                <p className="text-zinc-700 dark:text-zinc-300 text-sm">
                  Les échanges personnels et les informations partagées dans la 
                  confiance doivent rester au sein de la communauté.
                </p>
              </div>
            </div>
          </section>

          {/* Restrictions */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-amber-600 dark:text-amber-500">
              Comportements Proscrits
            </h2>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 text-red-600 dark:text-red-400">
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                  <span className="text-white text-sm">✗</span>
                </div>
                <p>
                  <strong>Langage inapproprié :</strong> Toute forme de langage vulgaire, 
                  diffamatoire ou contraire aux valeurs chrétiennes.
                </p>
              </div>
              
              <div className="flex items-start space-x-3 text-red-600 dark:text-red-400">
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                  <span className="text-white text-sm">✗</span>
                </div>
                <p>
                  <strong>Conflits et divisions :</strong> La promotion de doctrines 
                  non bibliques ou la création de divisions dans la communauté.
                </p>
              </div>
              
              <div className="flex items-start space-x-3 text-red-600 dark:text-red-400">
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                  <span className="text-white text-sm">✗</span>
                </div>
                <p>
                  <strong>Usage commercial :</strong> L'utilisation de la plateforme 
                  à des fins commerciales ou de sollicitation.
                </p>
              </div>
              
              <div className="flex items-start space-x-3 text-red-600 dark:text-red-400">
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                  <span className="text-white text-sm">✗</span>
                </div>
                <p>
                  <strong>Harcèlement :</strong> Toute forme de harcèlement, d'intimidation 
                  ou de comportement abusif envers d'autres membres.
                </p>
              </div>
            </div>
          </section>

          {/* Propriété Intellectuelle */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-amber-600 dark:text-amber-500">
              Propriété et Contenu
            </h2>
            <div className="space-y-3">
              <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg">
                <h3 className="font-semibold text-amber-700 dark:text-amber-400 mb-2">
                  Contenu de la CCB
                </h3>
                <p className="text-zinc-700 dark:text-zinc-300 text-sm">
                  Les enseignements, ressources et matériel produit par la CCB 
                  restent la propriété de la communauté et sont destinés à 
                  l'usage personnel et communautaire.
                </p>
              </div>
              
              <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg">
                <h3 className="font-semibold text-amber-700 dark:text-amber-400 mb-2">
                  Contenu des Utilisateurs
                </h3>
                <p className="text-zinc-700 dark:text-zinc-300 text-sm">
                  En partageant du contenu, vous accordez à la CCB une licence 
                  non exclusive pour l'utiliser dans le cadre des activités 
                  communautaires.
                </p>
              </div>
            </div>
          </section>

          {/* Responsabilités */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-amber-600 dark:text-amber-500">
              Responsabilités et Limitations
            </h2>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                  <span className="text-white text-sm">!</span>
                </div>
                <p className="text-zinc-700 dark:text-zinc-300">
                  <strong>Usage spirituel :</strong> CCB Connect est un outil 
                  complémentaire à votre vie spirituelle, non un substitut à 
                  la communion en personne.
                </p>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                  <span className="text-white text-sm">!</span>
                </div>
                <p className="text-zinc-700 dark:text-zinc-300">
                  <strong>Conseil pastoral :</strong> Les échanges en ligne ne 
                  remplacent pas le conseil pastoral personnel en face à face.
                </p>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                  <span className="text-white text-sm">!</span>
                </div>
                <p className="text-zinc-700 dark:text-zinc-300">
                  <strong>Disponibilité :</strong> Nous nous efforçons de maintenir 
                  la plateforme accessible, mais ne garantissons pas une disponibilité 
                  ininterrompue.
                </p>
              </div>
            </div>
          </section>

          {/* Résiliation */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-amber-600 dark:text-amber-500">
              Résiliation et Modifications
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300">
              La CCB se réserve le droit de modifier ces conditions et de résilier 
              l'accès à tout membre dont le comportement serait contraire aux valeurs 
              chrétiennes ou au bien-être de la communauté.
            </p>
          </section>

          {/* Contact et Support */}
          <section className="space-y-4">
            <h2 className="text-2xl font-semibold text-amber-600 dark:text-amber-500">
              Contact et Support
            </h2>
            <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-lg">
              <p className="text-zinc-700 dark:text-zinc-300">
                Pour toute question concernant ces conditions d'utilisation :<br/>
                <strong>Email :</strong> ccbconnect.contact@gmail.com<br/>
                
                <strong>Adresse de l'élgise centrale :</strong> [65-68 Rue Mpoui Damien, la Base]
              </p>
            </div>
          </section>

          {/* Verset Biblique */}
          <section className="text-center py-6">
            <blockquote className="text-lg italic text-zinc-600 dark:text-zinc-400">
              « Que tout ce que vous faites se fasse avec amour. »
              <cite className="block not-italic text-amber-600 dark:text-amber-400 mt-2">
                — 1 Corinthiens 16:14
              </cite>
            </blockquote>
          </section>
        </div>
      </div>
    </div>
  );
}