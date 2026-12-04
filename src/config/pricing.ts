export type Plan = {
  id: string
  tier: string
  name: string
  price: string
  currency: string
  period: string
  description: string
  features: string[]
  ctaLabel: string
  ctaHref: string
  recommended?: boolean
}

export const plans: Plan[] = [
  {
    id: 'plan-1',
    tier: 'BASIC',
    name: 'CONTRÔLE FICHE',
    price: '196',
    currency: 'CAD',
    period: 'paiement unique',
    description: '',
    features: [
      "Contrôle de la fiche par l'IA",
      'Suivi robotisé',
      'Reporting mensuel',
      'Interaction avec les visiteurs',
    ],
    ctaLabel: 'Activer licence',
    ctaHref: '/checkout?plan=plan-1',
  },
  {
    id: 'plan-2',
    tier: 'SPÉCIAL',
    name: 'SUPPRESSION DES INFORMATIONS PRIVÉES',
    price: '225',
    currency: 'CAD',
    period: 'paiement unique',
    description:
      "Suppression des informations privées de l'entreprise sur tous les sites d'annonces :",
    features: [
      'MapQuest',
      'Pages Jaunes',
      'Anugo',
      '411 Habitations',
      'Sites de la municipalité',
    ],
    ctaLabel: 'Activer licence',
    ctaHref: '/checkout?plan=plan-2',
  },
  {
    id: 'plan-3',
    tier: 'STANDARD',
    name: 'SÉCURITÉ AVANCÉE',
    price: '265',
    currency: 'CAD',
    period: 'paiement unique',
    description: '',
    features: [
      'Avis négatifs',
      'Photos indésirables',
      'Vidéos',
      'Site de réservation non autorisé',
      'Réseaux sociaux',
    ],
    ctaLabel: 'Activer licence',
    ctaHref: '/checkout?plan=plan-3',
  },
  {
    id: 'plan-4',
    tier: 'AVANCÉ',
    name: 'OPTIMISATION PRO',
    price: '299',
    currency: 'CAD',
    period: 'paiement trimestriel',
    description: '',
    recommended: true,
    features: [
      'Analyse de performance',
      'Mises à jour mensuelles réalisées avec IA',
      'Annonce régulière',
      'Visites virtuelles intérieures et extérieures',
    ],
    ctaLabel: 'Activer licence',
    ctaHref: '/checkout?plan=plan-4',
  },
  {
    id: 'plan-5',
    tier: 'PREMIUM',
    name: 'SEO LOCAL ET INTERNATIONAL',
    price: '399',
    currency: 'CAD',
    period: 'paiement trimestriel',
    description: '',
    features: [
      '24 pays',
      'Mots clés testés',
      'Ajout des zones desservies',
      'Rapport mensuel',
      'Référencement fiche Google + site web',
    ],
    ctaLabel: 'Activer licence',
    ctaHref: '/checkout?plan=plan-5',
  },
  {
    id: 'plan-6',
    tier: 'ELITE',
    name: 'SITE WEB',
    price: '783',
    currency: 'CAD',
    period: 'par projet',
    description: '',
    features: [
      'Site web de 5 pages',
      'Maintenance',
      'Design graphique offert',
      'Hébergement',
      'Mise à jour mensuelle',
      'Support 24/7',
    ],
    ctaLabel: 'Activer licence',
    ctaHref: '/checkout?plan=plan-6',
  },
]

/** Checkout / summary string placeholders — never invent real amounts in JSX. */
export const orderPlaceholders = {
  planName: '[NOM DU PLAN]',
  planPrice: '[PRIX PLAN]',
  currency: 'CAD',
  taxes: '[TAXES]',
  total: '[TOTAL]',
  delay: '[DÉLAI]',
  orderNumber: '[N° DE COMMANDE]',
} as const
