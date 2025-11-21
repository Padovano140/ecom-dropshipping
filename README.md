# E-Commerce Platform - Stock & Dropshipping

Une plateforme e-commerce moderne et complète qui combine la gestion de stock traditionnelle avec le dropshipping, construite avec Next.js, TypeScript, Prisma et PostgreSQL.

## 🚀 Fonctionnalités

### Gestion des Produits
- **Produits en stock** : Gestion complète de l'inventaire avec suivi en temps réel
- **Produits en dropshipping** : Intégration avec des fournisseurs externes
- **Mode hybride** : Support des deux modes simultanément
- Catégorisation avancée avec hiérarchie parent-enfant
- Gestion des images multiples par produit
- SEO optimisé (meta tags, descriptions)

### Gestion des Commandes
- Routage intelligent des commandes (stock vs dropshipping)
- Suivi des statuts de commande (en attente, traitement, expédié, livré)
- Gestion des adresses de livraison et facturation
- Calcul automatique des taxes et frais de livraison
- Notes client et admin

### Gestion de l'Inventaire
- Suivi du stock en temps réel
- Alertes de stock faible configurable
- Localisation en entrepôt (allée, étagère)
- Mise à jour automatique lors des commandes
- Dashboard avec statistiques

### Gestion des Fournisseurs
- Base de données des fournisseurs
- Liaison produits-fournisseurs
- Gestion des prix fournisseurs
- Délais de livraison
- Fournisseur préféré par produit

### Authentification & Utilisateurs
- NextAuth avec support credentials
- Rôles utilisateurs (Client, Admin, Vendeur)
- Gestion de profil
- Historique des commandes

### Paiements
- Intégration Stripe (à configurer)
- Support de multiples méthodes de paiement
- Suivi des transactions
- Remboursements

### Avis & Évaluations
- Système de notation 1-5 étoiles
- Commentaires vérifiés
- Modération des avis

## 🛠️ Technologies

- **Frontend**: Next.js 15 (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: NextAuth.js
- **Payments**: Stripe (optionnel)

## 📋 Prérequis

- Node.js 18+
- PostgreSQL 14+
- npm ou yarn

## 🔧 Installation

1. **Cloner le repository**
```bash
git clone <repository-url>
cd ecom-dropshipping
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer les variables d'environnement**

Copiez `.env.example` vers `.env` et configurez les variables :

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/ecom_dropshipping?schema=public"

# NextAuth
NEXTAUTH_SECRET="votre-secret-aleatoire-securise"
NEXTAUTH_URL="http://localhost:3000"

# Stripe (optionnel)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
```

4. **Créer la base de données PostgreSQL**
```bash
createdb ecom_dropshipping
```

5. **Exécuter les migrations Prisma**
```bash
npx prisma migrate dev --name init
```

6. **Générer le client Prisma**
```bash
npx prisma generate
```

7. **Lancer le serveur de développement**
```bash
npm run dev
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000)

## 📁 Structure du Projet

```
ecom-dropshipping/
├── app/                      # Next.js App Router
│   ├── api/                  # API Routes
│   │   ├── auth/            # NextAuth endpoints
│   │   ├── products/        # API Produits
│   │   ├── orders/          # API Commandes
│   │   └── inventory/       # API Inventaire
│   ├── admin/               # Dashboard Admin
│   ├── shop/                # Boutique Client
│   └── page.tsx             # Page d'accueil
├── components/              # Composants React
│   ├── admin/              # Composants Admin
│   ├── storefront/         # Composants Boutique
│   └── ui/                 # Composants UI réutilisables
├── lib/                    # Utilitaires
│   ├── prisma.ts          # Client Prisma
│   └── auth.ts            # Configuration NextAuth
├── prisma/
│   └── schema.prisma      # Schéma de base de données
├── types/                 # Types TypeScript
└── .env                   # Variables d'environnement
```

## 🗄️ Modèle de Données

### Entités Principales

- **User** : Utilisateurs (clients, admins, vendeurs)
- **Product** : Produits (stock/dropshipping/hybride)
- **Category** : Catégories de produits (hiérarchique)
- **Inventory** : Gestion du stock
- **Supplier** : Fournisseurs dropshipping
- **Order** : Commandes
- **OrderItem** : Articles de commande
- **Payment** : Paiements
- **Address** : Adresses de livraison/facturation
- **CartItem** : Panier d'achat
- **Review** : Avis produits

Voir `prisma/schema.prisma` pour le schéma complet.

## 🔌 API Endpoints

### Produits
- `GET /api/products` - Liste tous les produits (avec filtres)
- `POST /api/products` - Créer un produit (Admin)
- `GET /api/products/[id]` - Détails d'un produit
- `PUT /api/products/[id]` - Mettre à jour un produit (Admin)
- `DELETE /api/products/[id]` - Supprimer un produit (Admin)

### Commandes
- `GET /api/orders` - Liste des commandes (utilisateur/admin)
- `POST /api/orders` - Créer une commande

### Inventaire
- `GET /api/inventory` - État de l'inventaire
- `PUT /api/inventory` - Mettre à jour l'inventaire (Admin)

## 🎨 Personnalisation

### Calcul des Frais
Modifiez la logique de calcul dans `app/api/orders/route.ts` :
```typescript
const taxAmount = subtotal * 0.2 // TVA 20%
const shippingAmount = 5.99 // Frais de port
```

### Configuration Stripe
Pour activer les paiements Stripe :
1. Créez un compte sur [stripe.com](https://stripe.com)
2. Ajoutez vos clés API dans `.env`
3. Implémentez les webhooks Stripe pour les confirmations de paiement

## 🔒 Sécurité

- Variables d'environnement pour les secrets
- Hachage des mots de passe avec bcrypt
- Authentification JWT via NextAuth
- Validation des entrées utilisateur
- Protection CSRF intégrée

## 🧪 Tests

```bash
# À implémenter
npm test
```

## 📦 Déploiement

### Vercel (Recommandé)
```bash
vercel deploy
```

### Docker
```dockerfile
# À implémenter
FROM node:18-alpine
...
```

## 🗺️ Roadmap

- [ ] Interface d'administration complète (CRUD produits, commandes)
- [ ] Intégration Stripe complète avec webhooks
- [ ] Synchronisation automatique avec fournisseurs
- [ ] Système de notifications (email, SMS)
- [ ] Recherche avancée et filtres
- [ ] Wishlist
- [ ] Comparateur de produits
- [ ] Programme de fidélité
- [ ] Analytics et rapports
- [ ] Multi-langues (i18n)
- [ ] Multi-devises
- [ ] Application mobile (React Native)
- [ ] API publique pour intégrations tierces

## 📝 Scripts Utiles

```bash
# Développement
npm run dev

# Build de production
npm run build

# Démarrer en production
npm start

# Prisma Studio (GUI base de données)
npx prisma studio

# Créer une migration
npx prisma migrate dev --name nom_migration

# Reset la base de données
npx prisma migrate reset

# Seed la base de données (à créer)
npx prisma db seed
```

## 🐛 Debugging

### Prisma Studio
Visualisez et modifiez vos données :
```bash
npx prisma studio
```

### Logs SQL
Activez les logs dans `lib/prisma.ts` :
```typescript
log: ['query', 'error', 'warn']
```

## 🤝 Contribution

Les contributions sont les bienvenues ! Veuillez :
1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add AmazingFeature'`)
4. Push sur la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

MIT

## 👥 Support

Pour toute question ou problème :
- Ouvrez une issue sur GitHub
- Documentation : [Next.js](https://nextjs.org/docs), [Prisma](https://prisma.io/docs)

## ⭐ Features à Venir

1. **Dashboard Admin Complet**
   - Interface CRUD pour tous les modèles
   - Graphiques et statistiques
   - Exports CSV/PDF

2. **Intégration Fournisseurs**
   - API pour synchronisation automatique
   - Import de catalogues
   - Mise à jour des prix en temps réel

3. **Optimisations**
   - Cache Redis
   - Image optimization
   - ISR (Incremental Static Regeneration)
   - Edge Functions

4. **Features Clients**
   - Chat support
   - Suivi de colis en temps réel
   - Abonnements et commandes récurrentes

---

Créé avec ❤️ par Claude AI
