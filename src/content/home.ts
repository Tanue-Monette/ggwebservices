import type { ServiceCardTone } from '@/design-system/components/ServiceCard'

export type HomeWhyCard = {
  id: string
  tone: ServiceCardTone
  icon: 'storefront' | 'map' | 'star'
  title: string
  text: string
}

// TODO(owner): confirm Home « Pourquoi nous ? » copy.
export const homeWhyCards: HomeWhyCard[] = [
  {
    id: 'gbp',
    tone: 'brand',
    icon: 'storefront',
    title: 'Google Business Profile',
    // TODO(owner): confirm
    text: 'Création, vérification et optimisation complète de votre fiche pour attirer les clients près de chez vous.',
  },
  {
    id: 'maps',
    tone: 'plum',
    icon: 'map',
    title: 'Visibilité Google Maps',
    // TODO(owner): confirm
    text: "Positionnement ciblé sur Google Maps et les recherches locales liées à votre secteur d'activité.",
  },
  {
    id: 'reviews',
    tone: 'gold',
    icon: 'star',
    title: 'Gestion des avis Google',
    // TODO(owner): confirm
    text: 'Suivi régulier, réponses soignées et conseils pratiques pour rassurer vos futurs clients.',
  },
]

export const homeCopy = {
  eyebrow: 'Découvrez ce que nous proposons',
  title: 'Un service taillé à la mesure de votre business',
  // TODO(owner): confirm
  lead: "Vous vous dédiez à votre business et nous nous chargeons de vous positionner parmi les meilleurs résultats de recherche Google liés à votre secteur d'activité.",
  primaryCta: 'Découvrez nos services',
  secondaryCta: 'Nous contacter',
  trustPrimary: '100% orienté résultats locaux',
  trustSecondary: 'Accompagnement indépendant',
  // Illustrative mock only — not real client metrics.
  previewBadge: 'Google Pack Local Activé',
  previewPinLabel: 'N°1 Local',
  previewBusinessName: 'Votre Établissement',
  previewBusinessMeta: 'Commerce de proximité • Lyon, FR',
  previewOpenLabel: 'Ouvert',
  previewRating: 5,
  previewReviewCountLabel: '(148 avis vérifiés)',
  previewMetricPrefix: 'Visibilité locale accrue de',
  previewMetricHighlight: '+310%',
  previewMetricAccent: 'Impact direct CA',
  whyTitle: 'Pourquoi nous ?',
  // TODO(owner): confirm
  whyLead:
    'Nous vous accompagnons dans votre transformation digitale avec des solutions sur mesure pour booster votre présence en ligne et développer votre activité.',
  skillsTitle: 'Compétences',
  newsletterTitle: 'Recevez une notification lors du lancement',
  newsletterDescription:
    'Restez informé de nos forfaits et services grâce à notre newsletter.',
  newsletterSubmit: 'Me notifier',
  newsletterSuccess:
    'Merci ! Vous serez le premier informé du déploiement officiel de nos offres.',
  newsletterPrivacy: 'Zéro spam. Désinscription à tout moment en un clic.',
  metaDescription:
    'Visibilité locale Google : Google Business Profile, Google Maps et gestion des avis pour votre entreprise.',
} as const
