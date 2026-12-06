import { site } from '@/config/site'

export type PolicyId = 'privacy' | 'terms' | 'legal'

export type PolicySection = {
  id: string
  title: string
  paragraphs: string[]
  bullets?: string[]
}

export type PolicyDocument = {
  id: PolicyId
  path: string
  navLabel: string
  eyebrow: string
  title: string
  updatedLabel: string
  metaDescription: string
  introParagraphs: string[]
  sections: PolicySection[]
}

const UPDATED_LABEL = 'Dernière mise à jour : Novembre 2025'

export const policyDocuments: Record<PolicyId, PolicyDocument> = {
  privacy: {
    id: 'privacy',
    path: '/politique-de-confidentialite',
    navLabel: 'Politique de confidentialité',
    eyebrow: 'Informations légales',
    title: `Politique de Confidentialité de ${site.name}`,
    updatedLabel: UPDATED_LABEL,
    metaDescription: `Politique de confidentialité de ${site.name} — collecte, utilisation et protection de vos informations personnelles.`,
    introParagraphs: [
      `${site.name} (ci-après « nous », « notre » ou « nos ») respecte votre vie privée et s’engage à protéger les informations personnelles que vous nous fournissez. Cette Politique de Confidentialité décrit comment nous recueillons, utilisons, divulguons et protégeons vos informations personnelles.`,
    ],
    sections: [
      {
        id: 'collecte',
        title: '1. Collecte des Informations',
        paragraphs: ['Nous pouvons collecter les types d’informations suivants :'],
        bullets: [
          'Informations personnelles : nom, adresse, adresse courriel, numéro de téléphone, etc.',
          'Informations de navigation : adresse IP, type de navigateur, pages visitées, durée de la visite, etc.',
          'Informations supplémentaires : toutes autres informations que vous choisissez de nous fournir volontairement.',
        ],
      },
      {
        id: 'utilisation',
        title: '2. Utilisation des Informations',
        paragraphs: ['Les informations recueillies peuvent être utilisées pour :'],
        bullets: [
          'Fournir et améliorer nos services.',
          'Répondre à vos demandes de renseignements.',
          'Envoyer des communications marketing, si vous avez consenti à les recevoir.',
          'Améliorer l’expérience utilisateur sur notre site web.',
          'Conformément à la loi ou pour protéger nos droits légaux.',
        ],
      },
      {
        id: 'partage',
        title: '3. Partage des Informations',
        paragraphs: [
          'Nous ne vendons, n’échangeons ni ne louons vos informations personnelles à des tiers. Cependant, nous pouvons partager vos informations dans les cas suivants :',
        ],
        bullets: [
          'Avec des fournisseurs de services de confiance qui nous aident à exploiter notre entreprise.',
          'Pour se conformer à des obligations légales ou répondre à des demandes gouvernementales.',
          `Pour protéger les droits, la propriété ou la sécurité de ${site.name}, de nos utilisateurs ou du public.`,
        ],
      },
      {
        id: 'protection',
        title: '4. Protection des Informations',
        paragraphs: [
          'Nous prenons des mesures raisonnables pour protéger vos informations personnelles contre la perte, l’utilisation abusive, l’accès non autorisé, la divulgation, la modification et la destruction. Ces mesures incluent des contrôles techniques, administratifs et physiques.',
        ],
      },
      {
        id: 'droits',
        title: '5. Vos Droits',
        paragraphs: ['Vous avez le droit de :'],
        bullets: [
          'Accéder à vos informations personnelles.',
          'Demander la correction de vos informations personnelles.',
          'Demander la suppression de vos informations personnelles.',
          'Vous opposer au traitement de vos informations personnelles.',
        ],
      },
      {
        id: 'cookies',
        title: '6. Cookies',
        paragraphs: [
          'Notre site web utilise des cookies pour améliorer l’expérience utilisateur. Les cookies sont de petits fichiers texte stockés sur votre appareil qui nous aident à analyser l’utilisation de notre site web et à personnaliser votre expérience. Vous pouvez gérer vos préférences en matière de cookies via les paramètres de votre navigateur.',
        ],
      },
      {
        id: 'modifications',
        title: '7. Modifications de cette Politique',
        paragraphs: [
          'Nous pouvons mettre à jour cette Politique de Confidentialité de temps à autre. Toute modification sera publiée sur cette page avec une date de mise à jour révisée. Nous vous encourageons à consulter régulièrement cette page pour rester informé de nos pratiques de confidentialité.',
        ],
      },
      {
        id: 'contact',
        title: '8. Contact',
        paragraphs: [
          'Pour exercer vos droits ou pour toute question concernant cette Politique de Confidentialité, veuillez nous contacter :',
          `${site.name} — ${site.contact.address} (Canada)`,
          `Courriel : ${site.contact.email}`,
          `Téléphone : ${site.contact.phone}`,
          'Merci d’avoir pris connaissance de notre Politique de Confidentialité. Nous apprécions la confiance que vous nous accordez pour la protection de vos informations personnelles.',
        ],
      },
    ],
  },

  terms: {
    id: 'terms',
    path: '/conditions-generales-de-vente',
    navLabel: 'Conditions Générales de Vente',
    eyebrow: 'Informations légales',
    title: `Conditions Générales de Vente de ${site.name}`,
    updatedLabel: UPDATED_LABEL,
    metaDescription: `Conditions Générales de Vente (CGV) de ${site.name} — commandes, tarifs en CAD, paiement et droit de rétractation.`,
    introParagraphs: [
      `Les présentes Conditions Générales de Vente (ci-après « CGV ») s’appliquent à toutes les ventes de produits et services effectuées par ${site.name} (ci-après « nous », « notre » ou « nos ») auprès de ses clients (ci-après « vous » ou « votre »). En passant commande, vous acceptez sans réserve les présentes CGV.`,
    ],
    sections: [
      {
        id: 'objet',
        title: '1. Objet',
        paragraphs: [
          'Les présentes CGV définissent les conditions dans lesquelles nous fournissons nos services à nos clients.',
        ],
      },
      {
        id: 'services',
        title: '2. Services',
        paragraphs: [
          `Nous proposons divers services détaillés sur notre site web ${site.name}. Nous nous réservons le droit de modifier à tout moment l’assortiment des services proposés.`,
        ],
      },
      {
        id: 'commandes',
        title: '3. Commandes',
        paragraphs: [
          '3.1. Passation de commande : Les commandes peuvent être passées via notre site web, par téléphone ou par courriel. Toute commande vaut acceptation des prix et descriptions des services disponibles à la vente.',
          '3.2. Confirmation de commande : Un courriel de confirmation vous sera envoyé une fois la commande validée. La vente sera considérée comme définitive après l’envoi de ce courriel de confirmation.',
        ],
      },
      {
        id: 'prix',
        title: '4. Prix',
        paragraphs: [
          'Les prix des services sont indiqués en dollars canadiens (CAD) et s’entendent toutes taxes comprises (TTC).',
        ],
      },
      {
        id: 'paiement',
        title: '5. Paiement',
        paragraphs: [
          'Le paiement est exigible immédiatement à la commande. Nous acceptons les modes de paiement suivants :',
        ],
        bullets: [
          'Carte de crédit et Débit (Visa, MasterCard, American Express)',
          'PayPal',
          'Virement bancaire',
          'Virement Interac',
        ],
      },
      {
        id: 'livraison',
        title: '6. Livraison',
        paragraphs: [
          'Délais de livraison : Après l’achat du service, le client bénéficie d’une période d’accompagnement indéterminée jusqu’à la renonciation du contrat de service.',
        ],
      },
      {
        id: 'retractation',
        title: '7. Rétractation',
        paragraphs: [
          `Droit de rétractation : Vous disposez d’un délai de 14 jours à compter de la réception du service du technicien de ${site.name}.`,
        ],
      },
      {
        id: 'propriete-intellectuelle',
        title: '8. Propriété Intellectuelle',
        paragraphs: [
          `Tous les éléments du site de ${site.name} sont et restent la propriété intellectuelle et exclusive de ${site.name}. Nul n’est autorisé à reproduire, exploiter, rediffuser ou utiliser à quelque titre que ce soit, même partiellement, des éléments du site qu’ils soient logiciels, visuels ou sonores.`,
        ],
      },
      {
        id: 'donnees-personnelles',
        title: '9. Données Personnelles',
        paragraphs: [
          'Nous nous engageons à protéger vos données personnelles conformément à notre politique de confidentialité.',
        ],
      },
      {
        id: 'droit-applicable',
        title: '10. Droit Applicable et Litiges',
        paragraphs: [
          'Les présentes CGV sont régies par le droit canadien. En cas de litige, les tribunaux compétents seront ceux d’Ottawa, Ontario, Canada.',
        ],
      },
      {
        id: 'contact',
        title: '11. Contact',
        paragraphs: [
          'Pour toute question ou réclamation, vous pouvez nous contacter à l’adresse suivante :',
          `${site.name} — ${site.contact.address} (Canada)`,
          `Courriel : ${site.contact.email}`,
          `Téléphone : ${site.contact.phone}`,
          'Merci de votre confiance et de votre fidélité.',
        ],
      },
    ],
  },

  legal: {
    id: 'legal',
    path: '/mentions-legales',
    navLabel: 'Mentions Légales',
    eyebrow: 'Informations légales',
    title: `Mentions Légales de ${site.name}`,
    updatedLabel: UPDATED_LABEL,
    metaDescription: `Mentions légales de ${site.name} — éditeur du site, hébergement, propriété intellectuelle et droit applicable.`,
    introParagraphs: [],
    sections: [
      {
        id: 'editeur',
        title: '1. Éditeur du site',
        paragraphs: [
          site.name,
          `Adresse : ${site.contact.address}, Canada`,
          `Téléphone : ${site.contact.phone}`,
          `Adresse courriel : ${site.contact.email}`,
          'Directeur de la publication : Franck SORA',
        ],
      },
      {
        id: 'hebergement',
        title: '2. Hébergement',
        paragraphs: [
          'AMAZON WEB SERVICES',
          'Adresse : 410 Terry Avenue North, Seattle, WA 98109-5210, U.S.A.',
          'Site web : aws.amazon.com',
        ],
      },
      {
        id: 'propriete-intellectuelle',
        title: '3. Propriété Intellectuelle',
        paragraphs: [
          `L’ensemble des contenus (textes, images, graphismes, logos, vidéos, icônes, sons, logiciels, etc.) présents sur le site de ${site.name} sont la propriété exclusive de ${site.name} ou de ses partenaires et sont protégés par les lois canadiennes et internationales relatives à la propriété intellectuelle.`,
          `Toute reproduction, distribution, modification, adaptation, retransmission ou publication, même partielle, de ces différents éléments est strictement interdite sans l’accord exprès par écrit de ${site.name}.`,
        ],
      },
      {
        id: 'responsabilite',
        title: '4. Limitation de responsabilité',
        paragraphs: [
          `${site.name} s’efforce de fournir des informations aussi précises que possible. Cependant, nous ne pouvons garantir l’exactitude, la complétude ou l’actualité des informations diffusées sur notre site. Les contenus fournis sont à titre informatif et ne constituent en aucun cas des conseils ou des recommandations de quelque nature que ce soit.`,
          `${site.name} ne saurait être tenue responsable des dommages directs ou indirects résultant de l’accès à son site web ou de l’utilisation de ses services.`,
        ],
      },
      {
        id: 'liens-hypertextes',
        title: '5. Liens hypertextes',
        paragraphs: [
          `Le site de ${site.name} peut contenir des liens hypertextes vers d’autres sites. ${site.name} n’exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu. L’accès à ces sites se fait sous la seule responsabilité de l’utilisateur.`,
        ],
      },
      {
        id: 'donnees-personnelles',
        title: '6. Données personnelles',
        paragraphs: [
          'Pour toute information relative à la collecte et au traitement de vos données personnelles, veuillez consulter notre Politique de Confidentialité.',
        ],
      },
      {
        id: 'droit-applicable',
        title: '7. Droit applicable',
        paragraphs: [
          'Les présentes mentions légales sont régies par le droit canadien. En cas de litige et à défaut de résolution amiable, le litige sera porté devant les tribunaux compétents d’Ottawa, Ontario, Canada.',
        ],
      },
      {
        id: 'contact',
        title: '8. Contact',
        paragraphs: [
          'Pour toute question concernant ces mentions légales, vous pouvez nous contacter à l’adresse suivante :',
          `${site.name} — ${site.contact.address} (Canada)`,
          `Courriel : ${site.contact.email}`,
          `Téléphone : ${site.contact.phone}`,
          'Merci de votre visite sur notre site.',
        ],
      },
    ],
  },
}

export const policyLinks = [
  policyDocuments.privacy,
  policyDocuments.terms,
  policyDocuments.legal,
] as const
