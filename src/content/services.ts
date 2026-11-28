import type { AccordionItem } from '@/design-system/components/Accordion'

export type IncludedItem = {
  id: string
  icon: 'tune' | 'explore' | 'forum'
  title: string
  text: string
}

export const servicesCopy = {
  eyebrow: 'Nos forfaits',
  title: 'Des services adaptés à votre activité locale',
  // TODO(owner): confirm
  lead: 'Choisissez l’accompagnement qui correspond à vos objectifs de visibilité sur Google et Google Maps.',
  includedTitle: 'Ce qui est inclus',
  faqTitle: 'Questions fréquentes',
  ctaTitle: 'Prêt à développer votre visibilité locale ?',
  // TODO(owner): confirm
  ctaLead: 'Échangeons sur vos besoins et trouvons le forfait adapté à votre entreprise.',
  ctaLabel: 'Nous contacter',
  metaDescription:
    'Forfaits de visibilité locale Google : Google Business Profile, Google Maps et gestion des avis.',
} as const

// TODO(owner): confirm « Ce qui est inclus » copy.
export const includedItems: IncludedItem[] = [
  {
    id: 'setup',
    icon: 'tune',
    title: 'Paramétrage complet',
    // TODO(owner): confirm
    text: 'Catégories principales et secondaires, zone desservie, services et description claire.',
  },
  {
    id: 'maps',
    icon: 'explore',
    title: 'Visibilité Google Maps',
    // TODO(owner): confirm
    text: 'Mise en cohérence de vos informations locales pour faciliter la découverte par vos clients.',
  },
  {
    id: 'reviews',
    icon: 'forum',
    title: 'Gestion des avis Google',
    // TODO(owner): confirm
    text: 'Réponses professionnelles aux avis clients et méthode simple pour en recueillir davantage.',
  },
]

// TODO(owner): confirm FAQ answers.
export const servicesFaq: AccordionItem[] = [
  {
    id: 'local',
    question: 'Est-ce adapté à mon activité locale ?',
    // TODO(owner): confirm
    answer:
      'Oui, nos services sont pensés pour les restaurants, commerces, cabinets, artisans et prestataires de proximité.',
  },
  {
    id: 'tech',
    question: 'Dois-je avoir des connaissances techniques ?',
    // TODO(owner): confirm
    answer:
      'Non. Vous vous consacrez à votre métier et nous prenons en charge la configuration et le suivi.',
  },
]
