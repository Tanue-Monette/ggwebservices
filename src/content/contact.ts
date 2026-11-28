export type ContactServiceOption = {
  value: string
  label: string
}

export const contactCopy = {
  title: 'Nous contacter',
  // TODO(owner): confirm
  lead: 'Parlez-nous de votre établissement et de vos besoins en visibilité Google.',
  detailsTitle: 'Coordonnées et horaires',
  mapTitle: 'Localisation',
  submitLabel: 'Envoyer ma demande',
  successMessage: 'Merci — votre message a bien été envoyé.',
  metaDescription:
    'Contactez ggwebservice pour votre fiche Google Business Profile, Google Maps et la gestion des avis.',
} as const

// TODO(owner): confirm service options offered in the contact form.
export const contactServiceOptions: ContactServiceOption[] = [
  { value: 'gbp', label: 'Fiche Google Business Profile' },
  { value: 'maps', label: 'Google Maps et recherche locale' },
  { value: 'reviews', label: 'Gestion des avis Google' },
]
