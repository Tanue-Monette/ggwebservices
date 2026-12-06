export type SiteStat = {
  label: string
  value: string
}

export type SiteSkill = {
  label: string
  note: string
  /** Only `true` entries may be presented as certifications. */
  verified: boolean
}

function readEnvString(key: string, fallback: string): string {
  const value = import.meta.env[key]
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : fallback
}

const contactEmail = readEnvString('CONTACT_EMAIL', 'info@ggwebservice.ca')
const contactPhone = readEnvString('CONTACT_PHONE', '5067035797')
const contactAddress = readEnvString('CONTACT_ADDRESS', '425 Avenue viger')

export const site = {
  name: 'ggwebservice',
  tagline: 'Un service taillé à la mesure de votre business',
  contact: {
    email: contactEmail,
    phone: contactPhone,
    address: contactAddress,
    // TODO(owner): confirm opening hours
    hours: '[VOS HORAIRES]',
  },
  /** Google Maps embed URL. Empty → placeholder panel via MapEmbed. */
  mapEmbedSrc: '',
  mapFallbackHref: 'https://maps.google.com',
  /** OpenStreetMap coordinates (overridable via VITE_MAP_LAT / VITE_MAP_LNG). */
  mapLocation: {
    lat: Number(import.meta.env.VITE_MAP_LAT) || 45.5017,
    lng: Number(import.meta.env.VITE_MAP_LNG) || -73.5673,
    zoom: 15,
  },
  /**
   * Home KPI figures displayed in the animated trust section.
   */
  stats: [
    { value: '380+', label: 'Clients et commerces accompagnés' },
    { value: '98%', label: 'Entreprises satisfaites' },
    { value: '24', label: 'Pays couverts en SEO' },
    { value: '4.9/5', label: 'Note moyenne de satisfaction' },
  ] as SiteStat[],
  /**
   * Skills strip on Home. CSS3 / HTML5 are skills, not certifications.
   * Do not use the words « certifié » / « Certification officielle » here.
   * TODO(owner): confirm labels, notes, and which entries are `verified: true`.
   */
  skills: [
    { label: 'SEO', note: 'Référencement local', verified: false },
    { label: 'Meta Pro', note: 'Marketing', verified: false },
    { label: 'CSS3', note: 'Interface responsive', verified: false },
    { label: 'HTML5', note: 'Structure sémantique', verified: false },
  ] as SiteSkill[],
  /**
   * Country options for checkout. Empty until the owner provides the list.
   * TODO(owner): provide the country list.
   */
  countries: [] as { value: string; label: string }[],
} as const
