import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-indigo-600">E-Commerce Platform</h1>
            </div>
            <div className="flex gap-4">
              <Link
                href="/shop"
                className="px-4 py-2 text-gray-700 hover:text-indigo-600 transition-colors"
              >
                Shop
              </Link>
              <Link
                href="/admin"
                className="px-4 py-2 text-gray-700 hover:text-indigo-600 transition-colors"
              >
                Admin
              </Link>
              <Link
                href="/auth/signin"
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h2 className="text-5xl font-extrabold text-gray-900 mb-4">
            E-Commerce avec Stock & Dropshipping
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Une plateforme complète qui combine la gestion de stock traditionnelle
            avec le dropshipping pour maximiser vos opportunités de vente.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/shop"
              className="px-8 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
            >
              Découvrir la boutique
            </Link>
            <Link
              href="/admin"
              className="px-8 py-3 bg-white text-indigo-600 border-2 border-indigo-600 rounded-lg font-semibold hover:bg-indigo-50 transition-colors"
            >
              Accéder à l'admin
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Gestion du Stock</h3>
            <p className="text-gray-600">
              Suivez votre inventaire en temps réel avec des alertes de stock faible
              et une gestion d'entrepôt complète.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Dropshipping</h3>
            <p className="text-gray-600">
              Intégrez facilement des fournisseurs dropshipping et gérez
              les commandes automatiquement.
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Analytics</h3>
            <p className="text-gray-600">
              Obtenez des insights détaillés sur vos ventes, votre inventaire
              et la performance de vos produits.
            </p>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-20 bg-white p-8 rounded-lg shadow-md">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Technologies Utilisées
          </h3>
          <div className="grid md:grid-cols-5 gap-6 text-center">
            <div>
              <div className="text-3xl mb-2">⚛️</div>
              <p className="font-semibold">Next.js 15</p>
            </div>
            <div>
              <div className="text-3xl mb-2">🎨</div>
              <p className="font-semibold">Tailwind CSS</p>
            </div>
            <div>
              <div className="text-3xl mb-2">🔷</div>
              <p className="font-semibold">TypeScript</p>
            </div>
            <div>
              <div className="text-3xl mb-2">🗄️</div>
              <p className="font-semibold">Prisma ORM</p>
            </div>
            <div>
              <div className="text-3xl mb-2">🐘</div>
              <p className="font-semibold">PostgreSQL</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
