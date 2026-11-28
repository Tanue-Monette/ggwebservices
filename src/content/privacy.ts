import { site } from '@/config/site'

export type PrivacySection = {
  id: string
  title: string
  paragraphs: string[]
}

export const privacyCopy = {
  status: 'draft' as const,
  eyebrow: 'Informations légales',
  title: 'Politique de confidentialité',
  /** Visible draft marker — replace when legal review is done. */
  updatedLabel: 'Dernière mise à jour : [DATE]',
  tocLabel: 'Sommaire',
  metaDescription:
    'Politique de confidentialité de ggwebservice — traitement des données personnelles (brouillon).',
}

/**
 * Draft legal copy only. Do not invent new legal claims.
 * Stitch sections kept as DRAFT; payment & cookies are placeholders.
 */
export const privacySections: PrivacySection[] = [
  {
    id: 'responsable',
    title: '1. Responsable du traitement',
    paragraphs: [
      // TODO(owner): confirm after legal review — DRAFT
      `Le présent site est édité par ${site.name}, joignable à l'adresse postale ${site.contact.address}, par e-mail à ${site.contact.email} et par téléphone au ${site.contact.phone}.`,
    ],
  },
  {
    id: 'donnees',
    title: '2. Données collectées',
    paragraphs: [
      // TODO(owner): confirm after legal review — DRAFT
      "Nous collectons uniquement les informations que vous saisissez volontairement via le formulaire de contact (nom, adresse e-mail, message) et le formulaire d'inscription à la newsletter de lancement (adresse e-mail).",
    ],
  },
  {
    id: 'finalites',
    title: '3. Finalités et durée de conservation',
    paragraphs: [
      // TODO(owner): confirm after legal review — DRAFT
      'Vos données servent exclusivement à répondre à vos demandes de renseignements ou à vous avertir lors du lancement de nos services. Elles ne sont ni vendues ni cédées à des tiers et sont conservées pendant la durée nécessaire au traitement de votre demande.',
    ],
  },
  {
    id: 'droits',
    title: '4. Vos droits',
    paragraphs: [
      // TODO(owner): confirm after legal review — DRAFT
      `Vous disposez d'un droit d'accès, de rectification, d'opposition et de suppression de vos données personnelles. Pour l'exercer, écrivez-nous à ${site.contact.email}.`,
    ],
  },
  {
    id: 'paiement',
    title: '5. Paiement (PayPal)',
    paragraphs: [
      // TODO(owner): complete after legal advice — do not invent claims
      '[À COMPLÉTER APRÈS AVIS JURIDIQUE]',
    ],
  },
  {
    id: 'cookies',
    title: "6. Cookies et mesure d'audience",
    paragraphs: [
      // TODO(owner): complete after legal advice — do not invent claims
      '[À COMPLÉTER APRÈS AVIS JURIDIQUE]',
    ],
  },
]
