export type Plan = {
  id: string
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

// TODO(owner): confirm plan names, prices, currency, period, descriptions, and features.
export const plans: Plan[] = [
  {
    id: 'plan-1',
    name: '[NOM DU PLAN]',
    price: '[PRIX PLAN 1]',
    currency: '[DEVISE]',
    period: '[PÉRIODE]',
    // TODO(owner): confirm
    description: 'Mise en place essentielle de votre présence locale.',
    features: [
      // TODO(owner): confirm
      'Création ou reprise de fiche Google Business Profile',
      'Vérification des coordonnées et horaires',
    ],
    ctaLabel: 'Choisir ce forfait',
    ctaHref: '/checkout',
  },
  {
    id: 'plan-2',
    name: '[NOM DU PLAN]',
    price: '[PRIX PLAN 2]',
    currency: '[DEVISE]',
    period: '[PÉRIODE]',
    recommended: true,
    // TODO(owner): confirm
    description: 'Optimisation complète sur Google Maps et gestion des avis.',
    features: [
      // TODO(owner): confirm
      'Tout ce qui est inclus dans le plan 1',
      'Optimisation Google Maps et mots-clés locaux',
      'Suivi et réponses aux avis Google',
    ],
    ctaLabel: 'Choisir ce forfait',
    ctaHref: '/checkout',
  },
  {
    id: 'plan-3',
    name: '[NOM DU PLAN]',
    price: '[PRIX PLAN 3]',
    currency: '[DEVISE]',
    period: '[PÉRIODE]',
    // TODO(owner): confirm
    description: 'Accompagnement sur mesure pour plusieurs établissements.',
    features: [
      // TODO(owner): confirm
      'Gestion multi-fiches Google Business Profile',
      'Accompagnement mensuel dédié',
    ],
    ctaLabel: 'Nous contacter',
    ctaHref: '/contact',
  },
]

/** Checkout / summary string placeholders — never invent real amounts in JSX. */
export const orderPlaceholders = {
  planName: '[NOM DU PLAN]',
  planPrice: '[PRIX PLAN]',
  currency: '[DEVISE]',
  taxes: '[TAXES]',
  total: '[TOTAL]',
  delay: '[DÉLAI]',
  orderNumber: '[N° DE COMMANDE]',
} as const
