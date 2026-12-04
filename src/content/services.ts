import { site } from '@/config/site'
import type { AccordionItem } from '@/design-system/components/Accordion'

export type StepItem = {
  id: string
  number: string
  title: string
  text: string
}

export type ConcreteActionItem = {
  id: string
  icon: 'tune' | 'explore' | 'ads' | 'shield'
  title: string
  text: string
}

export const servicesCopy = {
  eyebrow: 'NOS LICENCES',
  titlePrefix: 'Votre entreprise au sommet de ',
  titleHighlight: 'Google',
  titleSuffix: ', sur tous les fronts',
  lead: 'Choisissez la licence adaptée à votre entreprise : notre équipe s’occupe du reste, 24 h/24.',
  heroPrimaryCta: 'Voir les licences',
  heroSecondaryCta: 'Nous appeler',
  heroPills: [
    'Google Business Profile',
    'Google Maps',
    'Google Ads',
    'Fiche Google sécurisée',
  ],
  licensesTitle: 'Obtenez votre licence en un instant',
  licensesLead:
    'Après votre paiement, vous recevez votre facture par e-mail et notre équipe vous contacte pour activer votre licence.',
  trustHighlights: [
    'Entreprise enregistrée au Canada',
    'Équipe disponible 24 h/24',
    'SEO local et international dans 24 pays',
    'Contrôle et suivi de fiche par IA',
  ],
  stepsTitle: 'Votre visibilité en 3 étapes simples',
  includedTitle: 'Ce que nous faisons concrètement pour vous',
  includedLead:
    'Sur chaque outil Google, des actions précises et suivies pour que vos clients vous trouvent, vous fassent confiance et vous contactent.',
  faqTitle: 'Vous avez des questions ? Nous avons les réponses.',
  ctaTitle: 'Prêt à attirer plus de clients depuis Google Maps ?',
  ctaLead: `Activez votre licence maintenant ou parlez-en avec un expert ${site.name}, 24 h/24.`,
  ctaPrimaryLabel: 'Voir les licences',
  ctaSecondaryLabel: 'Écrire à un expert',
  metaDescription:
    'Licences et forfaits de visibilité locale Google en dollars canadiens ($ CA) : Google Business Profile, Google Maps, Google Ads et création de site web.',
} as const

export const serviceSteps: StepItem[] = [
  {
    id: 'choose',
    number: '1',
    title: '1. Choisissez votre licence',
    text: 'Sélectionnez la licence adaptée à votre entreprise et réglez en ligne en quelques clics.',
  },
  {
    id: 'handoff',
    number: '2',
    title: '2. Nous prenons le relais',
    text: 'Notre équipe active votre licence, analyse votre fiche Google et met en place les actions prévues.',
  },
  {
    id: 'results',
    number: '3',
    title: '3. Suivez vos résultats',
    text: 'Vous recevez un reporting régulier sur l’évolution de votre visibilité et de votre positionnement.',
  },
]

export const concreteActions: ConcreteActionItem[] = [
  {
    id: 'gbp',
    icon: 'tune',
    title: 'Google Business Profile',
    text: 'Une fiche complète, vérifiée et surveillée en continu : informations, photos et avis toujours à jour.',
  },
  {
    id: 'maps',
    icon: 'explore',
    title: 'Google Maps',
    text: 'Apparaissez quand on cherche votre métier autour de vous, et guidez les clients jusqu’à votre porte.',
  },
  {
    id: 'ads',
    icon: 'ads',
    title: 'Google Ads',
    text: 'Des campagnes ciblées qui transforment les recherches Google en appels, en visites et en ventes.',
  },
  {
    id: 'security',
    icon: 'shield',
    title: 'Fiche Google sécurisée',
    text: 'Protection contre les modifications non autorisées, les faux avis et les contenus indésirables.',
  },
]

export const servicesFaq: AccordionItem[] = [
  {
    id: 'payment-flow',
    question: 'Comment fonctionne le paiement ?',
    answer:
      "Les licences Basic, Spécial et Standard sont à paiement unique. Les licences Avancé et Premium sont facturées par trimestre. L'offre Elite (site web) est facturée par projet.",
  },
  {
    id: 'payment-methods',
    question: 'Quels moyens de paiement acceptez-vous ?',
    answer: 'Les cartes Visa, Mastercard et American Express, ainsi que PayPal et Google Pay.',
  },
  {
    id: 'after-payment',
    question: 'Que se passe-t-il après mon paiement ?',
    answer:
      'Vous recevez immédiatement une confirmation et votre facture par e-mail. Notre équipe vous contacte ensuite pour activer votre licence et démarrer le travail sur votre fiche.',
  },
  {
    id: 'international',
    question: 'Travaillez-vous avec des entreprises hors du Canada ?',
    answer:
      'Oui. Nous accompagnons des entreprises dans plusieurs pays et notre offre SEO couvre le référencement local et international dans 24 pays.',
  },
  {
    id: 'contact',
    question: 'Comment vous contacter ?',
    answer: `Par téléphone au ${site.contact.phone} ou par e-mail à ${site.contact.email}. Notre équipe est disponible 24 h/24.`,
  },
]
