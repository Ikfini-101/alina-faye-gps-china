import type { ImageMetadata } from "astro";

import logoProvisoire from "@images/gps/brand/logo-gps-provisoire.png";
import ogImageSrc from "@images/social.png";

import alinaPortrait1 from "@images/gps/alina/alina-portrait-1.webp";
import alinaPortrait2 from "@images/gps/alina/alina-portrait-2.webp";
import alinaConference from "@images/gps/alina/alina-conference.webp";

import havalGris1 from "@images/gps/vehicules/haval-gris-1.webp";
import havalGris2 from "@images/gps/vehicules/haval-gris-2.webp";
import havalGris3 from "@images/gps/vehicules/haval-gris-3.webp";
import jetourNoir1 from "@images/gps/vehicules/jetour-noir-1.webp";
import jetourNoir2 from "@images/gps/vehicules/jetour-noir-2.webp";
import jetourNoir3 from "@images/gps/vehicules/jetour-noir-3.webp";
import changanGris1 from "@images/gps/vehicules/changan-gris-1.webp";
import changanGris2 from "@images/gps/vehicules/changan-gris-2.webp";
import changanGris3 from "@images/gps/vehicules/changan-gris-3.webp";
import avatrBlanc1 from "@images/gps/vehicules/avatr-blanc-1.webp";
import avatrBlanc2 from "@images/gps/vehicules/avatr-blanc-2.webp";
import avatrBlanc3 from "@images/gps/vehicules/avatr-blanc-3.webp";
import cheryBleu1 from "@images/gps/vehicules/chery-bleu-1.webp";
import cheryBleu2 from "@images/gps/vehicules/chery-bleu-2.webp";
import landwindVert1 from "@images/gps/vehicules/landwind-vert-1.webp";
import landwindVert2 from "@images/gps/vehicules/landwind-vert-2.webp";
import landwindVert3 from "@images/gps/vehicules/landwind-vert-3.webp";
import peugeotBrun1 from "@images/gps/vehicules/peugeot-brun-1.webp";
import peugeotBrun2 from "@images/gps/vehicules/peugeot-brun-2.webp";
import peugeotBrun3 from "@images/gps/vehicules/peugeot-brun-3.webp";
import suv4x4Bleu1 from "@images/gps/vehicules/suv-4x4-bleu-1.webp";
import suv4x4Bleu2 from "@images/gps/vehicules/suv-4x4-bleu-2.webp";
import suv4x4Bleu3 from "@images/gps/vehicules/suv-4x4-bleu-3.webp";
import quadRouge1 from "@images/gps/vehicules/quad-rouge-1.webp";
import quadBleu2 from "@images/gps/vehicules/quad-bleu-2.webp";
import quadOrange3 from "@images/gps/vehicules/quad-orange-3.webp";

import laminoir1 from "@images/gps/boulangerie/laminoir-1.webp";
import faconneuses2 from "@images/gps/boulangerie/faconneuses-2.webp";
import fourRotatif3 from "@images/gps/boulangerie/four-rotatif-3.webp";
import foursEtages4 from "@images/gps/boulangerie/fours-etages-4.webp";
import foodTruck1 from "@images/gps/boulangerie/food-truck-1.webp";
import foodTruck2 from "@images/gps/boulangerie/food-truck-2.webp";

import machineUsine1 from "@images/gps/machines/machine-usine-1.webp";

import gobeletCafeBrun1 from "@images/gps/emballage/gobelet-cafe-brun-1.webp";
import gobeletCafeBleu2 from "@images/gps/emballage/gobelet-cafe-bleu-2.webp";
import gobeletMotifs3 from "@images/gps/emballage/gobelet-motifs-3.webp";
import gobeletEspresso4 from "@images/gps/emballage/gobelet-espresso-4.webp";

/**
 * SOURCE UNIQUE DE VÉRITÉ — GLOBAL PARTNER SERVICES (GPS) V1
 * Conforme au PRD du 30 déc. 2026 (docs/PRD.md).
 * Le numéro WhatsApp n'est défini qu'ici et réutilisé partout.
 */

export const WHATSAPP_E164 = "221777464084";
export const WHATSAPP_DISPLAY = "+221 77 746 40 84";
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_E164}`;

export const TIKTOK_HANDLE = "@globalpartnerservice.gps";
export const TIKTOK_PROFILE_URL = `https://www.tiktok.com/${TIKTOK_HANDLE}`;

export const SITE_URL =
  import.meta.env.PUBLIC_SITE_URL || "https://alina-faye-gps-china.pages.dev";

/**
 * Médias vidéo d'arrière-plan (isolés ici pour remplacement facile avant mise en ligne).
 * Note : la vidéo source fournie comporte un filigrane Getty Images.
 * À remplacer par une vidéo libre de droits ou filmée sur place à Guangzhou avant la Phase 6.
 */
export const BACKGROUND_MEDIA = {
  posterUrl: "/videos/guangzhou-poster.webp",
  webmUrl: "/videos/guangzhou-bg.webm",
  mp4Url: "/videos/guangzhou-bg.mp4",
  hasWatermarkNotice: true,
} as const;

/**
 * Champs internes en attente de validation d'Alina.
 * NE JAMAIS afficher la chaîne "À COMPLÉTER" sur le site public :
 * utiliser uniquement les fallbacks de `BRAND` / `LOCATIONS` / `LEGAL_CONTENT`.
 */
const PENDING_FIELDS = {
  dakarAddress: "À COMPLÉTER",
  dakarHours: "À COMPLÉTER",
  professionalEmail: "À COMPLÉTER",
  originalLogoSvg: "À COMPLÉTER",
  customDomain: "À COMPLÉTER",
  brandSpellingConfirmation: "À COMPLÉTER", // "Global Partner Services" vs "Global Partner Service"
  alinaBioAndDates: "À COMPLÉTER",
  conferenceContext: "À COMPLÉTER",
  legalRccm: "À COMPLÉTER",
  legalNinea: "À COMPLÉTER",
  legalPublisherAddress: "À COMPLÉTER",
  legalHostDetails: "À COMPLÉTER",
} as const;

/**
 * Permet de masquer en 1 ligne les photos portant une marque fournisseur
 * tant qu'Alina n'a pas confirmé les droits d'usage (PRD §6).
 */
export const SHOW_UNCONFIRMED_SUPPLIER_BRAND_PHOTOS = true;

function resolveOptional(value: string): string | null {
  return value === "À COMPLÉTER" || value.trim() === "" ? null : value;
}

export function buildWhatsAppUrl(message?: string): string {
  if (!message || message.trim() === "") {
    return WHATSAPP_BASE_URL;
  }
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export function buildInquiryMessage(subject: string): string {
  return `Bonjour GPS, je suis intéressé(e) par : ${subject}. Mon pays : … Mon projet : …`;
}

export function buildContactFormMessage(input: {
  name: string;
  country?: string;
  need: string;
  message: string;
}): string {
  const lines = [
    "Bonjour GPS, je vous contacte depuis votre site web.",
    `Nom : ${input.name.trim()}`,
  ];
  if (input.country && input.country.trim() !== "") {
    lines.push(`Pays : ${input.country.trim()}`);
  }
  lines.push(`Besoin : ${input.need.trim()}`);
  lines.push(`Message : ${input.message.trim()}`);
  return lines.join("\n");
}

export const BRAND = {
  name: "Global Partner Services",
  shortName: "GPS",
  slogan: "Vous achetez, nous sécurisons, nous expédions.",
  finalTagline: "La bonne direction pour vos projets.",
  logo: logoProvisoire,
  ogImage: ogImageSrc,
  whatsappDisplay: WHATSAPP_DISPLAY,
  whatsappUrl: WHATSAPP_BASE_URL,
  tiktokHandle: TIKTOK_HANDLE,
  tiktokUrl: TIKTOK_PROFILE_URL,
  email: resolveOptional(PENDING_FIELDS.professionalEmail),
  locations: {
    china: "Guangzhou, Chine",
    senegal:
      resolveOptional(PENDING_FIELDS.dakarAddress) ||
      "Dakar, adresse communiquée sur WhatsApp",
    dakarHours: resolveOptional(PENDING_FIELDS.dakarHours),
  },
};

export const SITE = {
  title: BRAND.name,
  shortName: BRAND.shortName,
  tagline: BRAND.slogan,
  description:
    "Basés à Guangzhou avec un local de réception à Dakar, Global Partner Services vérifie vos fournisseurs en Chine, sécurise vos paiements et expédie vos marchandises.",
  description_short:
    "Sourcing, vérification de fournisseurs, paiement sécurisé et expédition depuis la Chine vers Dakar et le monde.",
  url: SITE_URL,
  author: BRAND.name,
  whatsappDisplay: BRAND.whatsappDisplay,
  whatsappUrl: BRAND.whatsappUrl,
  tiktokHandle: BRAND.tiktokHandle,
  tiktokUrl: BRAND.tiktokUrl,
  locations: BRAND.locations,
};

export const SEO = {
  title: SITE.title,
  description: SITE.description,
  structuredData: {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND.name,
    alternateName: BRAND.shortName,
    url: SITE_URL,
    description: SITE.description,
    telephone: `+${WHATSAPP_E164}`,
    sameAs: [BRAND.tiktokUrl],
    address: [
      {
        "@type": "PostalAddress",
        addressLocality: "Guangzhou",
        addressCountry: "CN",
      },
      {
        "@type": "PostalAddress",
        addressLocality: "Dakar",
        addressCountry: "SN",
      },
    ],
  },
};

export const OG = {
  locale: "fr_FR",
  type: "website",
  url: SITE_URL,
  title: `${BRAND.name} — Achetez en Chine sans risquer votre argent`,
  description: SITE.description,
  image: ogImageSrc,
};

export const PAGES_META = {
  home: {
    title: `${BRAND.name} — Achetez en Chine sans risquer votre argent`,
    description:
      "Basés à Guangzhou avec un local à Dakar, nous vérifions vos fournisseurs en Chine, sécurisons vos paiements et expédions vos marchandises.",
  },
  services: {
    title: `Nos services | ${BRAND.name}`,
    description:
      "Conseil et achat à distance, voyage d'affaires à Guangzhou, vérification de fournisseur, contrôle qualité, paiement sécurisé et expédition vers Dakar.",
  },
  produits: {
    title: `Exemples de produits | ${BRAND.name}`,
    description:
      "Exemples de catégories que Global Partner Services peut sourcer en Chine : véhicules, boulangerie et restauration, machines industrielles et emballages.",
  },
  tiktok: {
    title: `Galerie TikTok | ${BRAND.name}`,
    description: `Suivez l'actualité terrain de Global Partner Services sur TikTok (${TIKTOK_HANDLE}).`,
  },
  aPropos: {
    title: `À propos | ${BRAND.name}`,
    description:
      "Découvrez Alina Faye, la mission de Global Partner Services et notre présence à Guangzhou et Dakar.",
  },
  contact: {
    title: `Contact | ${BRAND.name}`,
    description: `Échangez directement avec Global Partner Services sur WhatsApp (${WHATSAPP_DISPLAY}) pour obtenir un devis adapté à votre projet.`,
  },
  mentionsLegales: {
    title: `Mentions légales et confidentialité | ${BRAND.name}`,
    description:
      "Informations légales, utilisation du formulaire WhatsApp et chargement du lecteur TikTok sur le site Global Partner Services.",
  },
} as const;

export const NAVIGATION = {
  navBarLinks: [
    { name: "Accueil", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Produits", url: "/produits" },
    { name: "TikTok", url: "/tiktok" },
    { name: "À propos", url: "/a-propos" },
    { name: "Contact", url: "/contact" },
  ],
  footerLinks: [
    {
      section: "Navigation",
      links: [
        { name: "Accueil", url: "/" },
        { name: "Services", url: "/services" },
        { name: "Produits", url: "/produits" },
        { name: "Galerie TikTok", url: "/tiktok" },
      ],
    },
    {
      section: "Informations",
      links: [
        { name: "À propos", url: "/a-propos" },
        { name: "Contact", url: "/contact" },
        { name: "Mentions légales", url: "/mentions-legales" },
      ],
    },
  ],
  socialLinks: {
    tiktok: BRAND.tiktokUrl,
    whatsapp: BRAND.whatsappUrl,
  },
};

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  whatsappSubject: string;
}

export interface ServiceFamily {
  id: string;
  title: string;
  summary: string;
  icon: "compass" | "briefcase" | "shield" | "ship";
  services: ServiceItem[];
}

export const SERVICE_FAMILIES: ServiceFamily[] = [
  {
    id: "conseil-achat",
    title: "Conseil et achat",
    summary:
      "Un cadre clair avant d'investir et des achats menés pour vous à distance.",
    icon: "compass",
    services: [
      {
        id: "accompagnement-importation",
        title: "Accompagnement et conseil d’importation",
        description:
          "Nous clarifions votre besoin, vos étapes et les points de vigilance avant votre commande. Vous avancez avec un plan simple, adapté à votre projet.",
        whatsappSubject: "Accompagnement et conseil d’importation",
      },
      {
        id: "achat-en-ligne-distance",
        title: "Achat en ligne depuis la Chine pour les clients à distance",
        description:
          "Vous n'avez pas besoin de vous déplacer pour commander auprès de fournisseurs chinois. Nous gérons la mise en relation et le suivi d'achat à votre place.",
        whatsappSubject: "Achat en ligne depuis la Chine à distance",
      },
    ],
  },
  {
    id: "voyage-affaires",
    title: "Voyage d’affaires",
    summary:
      "Un accompagnement francophone sur le terrain lors de votre séjour à Guangzhou.",
    icon: "briefcase",
    services: [
      {
        id: "accompagnement-marches-fournisseurs",
        title: "Accompagnement sur les marchés et rencontre des fournisseurs",
        description:
          "Nous vous guidons sur les marchés de Guangzhou pour cibler les bons interlocuteurs. Vous rencontrez les fournisseurs adaptés à votre activité sans perdre de temps.",
        whatsappSubject: "Accompagnement sur les marchés de Guangzhou",
      },
      {
        id: "negociation",
        title: "Négociation",
        description:
          "Nous vous assistons dans vos échanges pour défendre vos conditions d'achat. Vous échangez sereinement avec vos fournisseurs sur place.",
        whatsappSubject: "Assistance à la négociation en Chine",
      },
    ],
  },
  {
    id: "securite",
    title: "Sécurité",
    summary:
      "Des contrôles concrets avant l'envoi de vos fonds et avant le départ de vos marchandises.",
    icon: "shield",
    services: [
      {
        id: "verification-fournisseur",
        title: "Vérification du fournisseur sur place",
        description:
          "Nous contrôlons l'existence réelle et l'activité du fournisseur à Guangzhou avant tout engagement. Vous réduisez le risque de tomber sur un faux interlocuteur.",
        whatsappSubject: "Vérification de fournisseur sur place",
      },
      {
        id: "controle-qualite",
        title: "Contrôle qualité avant expédition",
        description:
          "Nous inspectons vos marchandises avant leur mise en conteneur ou leur départ aérien. Vous validez la conformité de votre commande avant l'envoi.",
        whatsappSubject: "Contrôle qualité avant expédition",
      },
      {
        id: "paiement-securise",
        title: "Paiement sécurisé",
        description:
          "Nous encadrons vos règlements vers les fournisseurs vérifiés selon un processus clair. Vous suivez chaque étape de votre paiement avec votre interlocuteur GPS.",
        whatsappSubject: "Paiement sécurisé fournisseur",
      },
      {
        id: "securisation-transactions",
        title: "Sécurisation des transactions",
        description:
          "Nous vérifions la cohérence des devis, des coordonnées et des conditions avant validation. Chaque transaction est suivie de bout en bout entre la Chine et votre destination.",
        whatsappSubject: "Sécurisation des transactions",
      },
    ],
  },
  {
    id: "logistique",
    title: "Logistique",
    summary:
      "De l'enlèvement en Chine jusqu'au retrait à notre local de Dakar.",
    icon: "ship",
    services: [
      {
        id: "booking-chargement-conteneur",
        title: "Booking et chargement de conteneur",
        description:
          "Nous réservons l'espace maritime et supervisons le chargement de vos marchandises. Votre cargaison est préparée avec soin avant le départ du port.",
        whatsappSubject: "Booking et chargement de conteneur",
      },
      {
        id: "fret-aerien",
        title: "Fret aérien",
        description:
          "Pour vos commandes urgentes ou plus légères, nous organisons l'envoi par avion. Nous vous accompagnons jusqu'à la récupération à destination.",
        whatsappSubject: "Fret aérien depuis la Chine",
      },
      {
        id: "expedition",
        title: "Expédition",
        description:
          "Nous coordonnons l'acheminement de vos colis et équipements depuis Guangzhou. Vous restez informé de l'avancement jusqu'à l'arrivée.",
        whatsappSubject: "Expédition depuis la Chine",
      },
      {
        id: "reception-retrait-dakar",
        title: "Réception et retrait à Dakar",
        description:
          "Vos marchandises sont réceptionnées dans notre local à Dakar pour un retrait organisé. Pour une autre destination en Afrique, en Europe ou ailleurs, contactez-nous.",
        whatsappSubject: "Réception et retrait à Dakar",
      },
    ],
  },
];

export interface ProductPhoto {
  src: ImageMetadata;
  alt: string;
  label?: string;
  supplierBrand?: string;
}

export interface ProductCategory {
  id: string;
  title: string;
  description: string;
  whatsappSubject: string;
  pendingAlinaConfirmation?: boolean;
  iconName?: "building" | "shirt";
  photos: ProductPhoto[];
}

export const ALL_PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "vehicules",
    title: "Véhicules",
    description: "Exemples de SUV, 4x4 et quads disponibles au sourcing depuis la Chine.",
    whatsappSubject: "Sourcing de véhicules (SUV, 4x4, quads)",
    photos: [
      { src: havalGris1, alt: "SUV gris Haval vu de trois quarts avant", label: "SUV Haval (gris)" },
      { src: havalGris2, alt: "SUV gris Haval vu de trois quarts arrière", label: "SUV Haval (arrière)" },
      { src: havalGris3, alt: "SUV gris Haval vu de face", label: "SUV Haval (face)" },
      { src: jetourNoir1, alt: "SUV noir Jetour vu de trois quarts avant, plaque masquée", label: "SUV Jetour (noir)" },
      { src: jetourNoir2, alt: "SUV noir Jetour vu de profil", label: "SUV Jetour (profil)" },
      { src: jetourNoir3, alt: "SUV noir Jetour vu de face, plaque masquée", label: "SUV Jetour (face)" },
      { src: changanGris1, alt: "SUV gris Changan vu de trois quarts avant", label: "SUV Changan (gris)" },
      { src: changanGris2, alt: "SUV gris Changan vu de face", label: "SUV Changan (face)" },
      { src: changanGris3, alt: "SUV gris Changan vu de trois quarts arrière", label: "SUV Changan (arrière)" },
      { src: avatrBlanc1, alt: "SUV blanc Avatr vu de profil", label: "SUV Avatr (profil)" },
      { src: avatrBlanc2, alt: "SUV blanc Avatr vu de trois quarts arrière, plaque masquée", label: "SUV Avatr (arrière)" },
      { src: avatrBlanc3, alt: "SUV blanc Avatr vu de face, plaque masquée", label: "SUV Avatr (face)" },
      { src: cheryBleu1, alt: "SUV bleu clair Chery vu de face", label: "SUV Chery (bleu)" },
      { src: cheryBleu2, alt: "SUV bleu clair Chery vu de trois quarts avant", label: "SUV Chery (3/4 avant)" },
      { src: landwindVert1, alt: "SUV vert Landwind vu de trois quarts avant", label: "SUV Landwind (vert)" },
      { src: landwindVert2, alt: "SUV vert Landwind vu de face", label: "SUV Landwind (face)" },
      { src: landwindVert3, alt: "SUV vert Landwind vu de trois quarts avant droit", label: "SUV Landwind (3/4 droit)" },
      { src: peugeotBrun1, alt: "SUV brun Peugeot vu de face, plaque masquée", label: "SUV Peugeot (brun)" },
      { src: peugeotBrun2, alt: "SUV brun Peugeot vu de trois quarts avant, plaque masquée", label: "SUV Peugeot (3/4 avant)" },
      { src: peugeotBrun3, alt: "SUV brun Peugeot vu de trois quarts arrière, plaque masquée", label: "SUV Peugeot (arrière)" },
      { src: suv4x4Bleu1, alt: "SUV 4x4 bleu vu de trois quarts avant, plaque masquée", label: "SUV 4x4 (bleu)" },
      { src: suv4x4Bleu2, alt: "SUV 4x4 bleu vu de trois quarts arrière, plaque masquée", label: "SUV 4x4 (arrière)" },
      { src: suv4x4Bleu3, alt: "SUV 4x4 bleu vu de face, plaque masquée", label: "SUV 4x4 (face)" },
      { src: quadRouge1, alt: "Quad tout-terrain rouge vu de profil", label: "Quad (rouge)" },
      { src: quadBleu2, alt: "Quad tout-terrain bleu vu de trois quarts avant", label: "Quad (bleu)" },
      { src: quadOrange3, alt: "Quad tout-terrain orange vu de trois quarts avant", label: "Quad (orange)" },
    ],
  },
  {
    id: "boulangerie-restauration",
    title: "Boulangerie et restauration",
    description:
      "Exemples de fours, façonneuses, laminoir et remorque food-truck pour équiper votre activité.",
    whatsappSubject: "Équipement de boulangerie et restauration",
    photos: [
      {
        src: laminoir1,
        alt: "Laminoir à pâte en acier inoxydable",
        label: "Laminoir à pâte",
        supplierBrand: "Guanting",
      },
      {
        src: faconneuses2,
        alt: "Deux machines de façonnage pour boulangerie",
        label: "Façonneuses",
      },
      {
        src: fourRotatif3,
        alt: "Four rotatif industriel avec chariot à baguettes",
        label: "Four rotatif",
        supplierBrand: "R&M",
      },
      {
        src: foursEtages4,
        alt: "Gamme de fours à étages en inox pour boulangerie",
        label: "Fours à étages",
        supplierBrand: "R&M",
      },
      {
        src: foodTruck1,
        alt: "Remorque food-truck noire ouverte côté comptoir",
        label: "Remorque food-truck",
        supplierBrand: "Oriental Shimao",
      },
      {
        src: foodTruck2,
        alt: "Remorque food-truck noire vue côté attelage",
        label: "Food-truck (attelage)",
        supplierBrand: "Oriental Shimao",
      },
    ],
  },
  {
    id: "machines-industrielles-agricoles",
    title: "Machines industrielles et agricoles",
    description:
      "Exemples d'équipements de production, de transformation et pour le secteur agricole.",
    whatsappSubject: "Machines industrielles et agricoles",
    pendingAlinaConfirmation: true,
    photos: [
      {
        src: machineUsine1,
        alt: "Machine industrielle de production en atelier en Chine",
        label: "Ligne de production en usine",
      },
    ],
  },
  {
    id: "emballage-personnalise",
    title: "Emballage personnalisé",
    description:
      "Exemples de gobelets imprimés personnalisables selon l'identité de votre marque.",
    whatsappSubject: "Emballage personnalisé (gobelets imprimés)",
    photos: [
      {
        src: gobeletCafeBrun1,
        alt: "Plan d'impression pour gobelet café marron",
        label: "Gobelet café (brun)",
      },
      {
        src: gobeletCafeBleu2,
        alt: "Plan d'impression pour gobelet café bleu nuit",
        label: "Gobelet café (bleu nuit)",
      },
      {
        src: gobeletMotifs3,
        alt: "Plan d'impression pour gobelet motifs café et thé",
        label: "Gobelet motifs café/thé",
      },
      {
        src: gobeletEspresso4,
        alt: "Plan d'impression pour gobelet espresso bleu et blanc",
        label: "Gobelet espresso",
      },
    ],
  },
  {
    id: "materiaux-construction",
    title: "Matériaux de construction",
    description:
      "Exemples de carreaux, sanitaires, portes et profilés aluminium selon votre cahier des charges.",
    whatsappSubject: "Matériaux de construction",
    pendingAlinaConfirmation: true,
    iconName: "building",
    photos: [],
  },
  {
    id: "mode-homme",
    title: "Mode homme",
    description:
      "Exemples de costumes et vêtements masculins sourcés auprès de fournisseurs vérifiés.",
    whatsappSubject: "Mode homme (costumes, vêtements)",
    pendingAlinaConfirmation: true,
    iconName: "shirt",
    photos: [],
  },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = ALL_PRODUCT_CATEGORIES.map(
  (category) => ({
    ...category,
    photos: SHOW_UNCONFIRMED_SUPPLIER_BRAND_PHOTOS
      ? category.photos
      : category.photos.filter((photo) => !photo.supplierBrand),
  }),
);

export const HOME_CONTENT = {
  hero: {
    title: "Achetez en Chine sans risquer votre argent.",
    subTitle:
      "Basés à Guangzhou, nous vérifions vos fournisseurs, sécurisons vos paiements et expédions vos marchandises.",
    primaryBtn: "Parler à GPS sur WhatsApp",
    secondaryBtn: "Voir nos services",
    image: alinaPortrait1,
    imageAlt: "Alina Faye, directrice de Global Partner Services",
  },
  fears: [
    {
      question: "Peur de perdre votre argent ?",
      answer:
        "Nous encadrons vos paiements et suivons chaque étape avant de libérer vos commandes.",
      linkLabel: "Découvrir la sécurité",
      linkUrl: "/services#securite",
    },
    {
      question: "Votre fournisseur est-il réel ?",
      answer:
        "Nous nous déplaçons sur place à Guangzhou pour vérifier son existence et la qualité de ses produits.",
      linkLabel: "Vérification fournisseur",
      linkUrl: "/services#securite",
    },
    {
      question: "Par où commencer ?",
      answer:
        "Nous vous guidons étape par étape, que vous achetiez à distance ou prépariez un voyage d'affaires.",
      linkLabel: "Conseil et achat",
      linkUrl: "/services#conseil-achat",
    },
  ],
  steps: [
    {
      number: "01",
      title: "Vous achetez",
      description:
        "Vous nous décrivez votre besoin ou sélectionnez vos produits, à distance ou lors d'un voyage à Guangzhou.",
    },
    {
      number: "02",
      title: "Nous sécurisons",
      description:
        "Nous vérifions le fournisseur sur place, contrôlons la qualité et encadrons votre transaction.",
    },
    {
      number: "03",
      title: "Nous expédions",
      description:
        "Nous organisons le conteneur ou le fret aérien jusqu'à notre local de retrait à Dakar.",
    },
  ],
  whyGps: [
    {
      heading: "Expérience du marché chinois",
      content:
        "Une connaissance concrète des marchés, des fabricants et des pratiques commerciales en Chine.",
      svg: "groups",
    },
    {
      heading: "Expérience avec les fournisseurs",
      content:
        "Sélection, vérification sur place et négociation directe auprès des usines et grossistes.",
      svg: "verified",
    },
    {
      heading: "Présence à Guangzhou",
      content:
        "Une présence locale francophone pour contrôler vos commandes et suivre vos chargements.",
      svg: "books",
    },
    {
      heading: "Confiance et sécurité",
      content:
        "Un accompagnement clair à chaque étape, de la commande jusqu'à la réception à Dakar.",
      svg: "frame",
    },
  ],
};

export const TIKTOK_CONFIG = {
  handle: TIKTOK_HANDLE,
  profileUrl: TIKTOK_PROFILE_URL,
  username: "globalpartnerservice.gps",
  embedTimeoutMs: 8000,
  title: "Nos vidéos TikTok",
  subTitle:
    "Découvrez nos dernières publications directement depuis notre compte officiel.",
  followBtn: "Suivre GPS sur TikTok",
  fallbackTitle: "Retrouvez toutes nos vidéos sur TikTok",
  fallbackText:
    "Le lecteur intégré ne s'affiche pas actuellement (réseau restreint ou blocage temporaire). Ouvrez directement notre profil officiel pour consulter nos vidéos récentes.",
  fallbackImage: alinaPortrait1,
  fallbackImageAlt: "Alina Faye — Global Partner Services sur TikTok",
  privacyNote:
    "En affichant le lecteur intégré, des ressources externes sont chargées depuis TikTok.",
};

export const ABOUT_CONTENT = {
  name: "Alina Faye",
  role: "Directrice — Global Partner Services",
  missionTitle: "Notre mission",
  missionText:
    "Alina Faye dirige Global Partner Services (GPS), une société basée à Guangzhou avec un local de réception à Dakar. Notre mission est de permettre aux clients d'Afrique, d'Europe et d'ailleurs d'acheter en Chine avec un interlocuteur francophone sur place.",
  paragraphs: [
    "Acheter à distance ne devrait jamais reposer sur le hasard. GPS répond à trois préoccupations concrètes : éviter de perdre son argent, s'assurer que le fournisseur est réel et savoir exactement par où commencer.",
    "Depuis Guangzhou, nous vérifions les fournisseurs, contrôlons les marchandises et organisons l'expédition en conteneur ou en fret aérien jusqu'à Dakar.",
  ],
  portraitMain: alinaPortrait2,
  portraitMainAlt: "Portrait d'Alina Faye en tenue verte, directrice de GPS",
  portraitEvent: alinaConference,
  portraitEventAlt: "Alina Faye lors d'une prise de parole publique",
  strengths: HOME_CONTENT.whyGps,
};

export const CONTACT_CONTENT = {
  title: "Parlons de votre projet",
  subTitle:
    "Remplissez ce court formulaire pour préparer votre message WhatsApp. Notre équipe vous répond directement.",
  needOptions: [
    "Accompagnement et conseil d’importation",
    "Achat en ligne depuis la Chine",
    "Vérification de fournisseur",
    "Contrôle qualité et paiement sécurisé",
    "Voyage d’affaires à Guangzhou",
    "Expédition conteneur ou fret aérien",
    "Demande de devis produit",
    "Autre demande",
  ],
  submitLabel: "Envoyer sur WhatsApp",
  privacyNotice:
    "Ce formulaire n'enregistre aucune donnée sur ce site : il compose votre message et ouvre directement WhatsApp.",
  fallbackCopyLabel: "Copier le numéro",
  fallbackCopiedLabel: "Numéro copié",
  fallbackHint:
    "Si WhatsApp ne s'ouvre pas automatiquement, vous pouvez nous écrire directement au numéro ci-dessus.",
};

export const FAQ_ITEMS = {
  subTitle:
    "Les réponses essentielles avant de démarrer votre projet d'achat en Chine.",
  faqs: [
    {
      question: "Comment savoir si mon fournisseur est réel ?",
      answer: "Nous le vérifions sur place avant votre paiement.",
    },
    {
      question: "Dois-je venir en Chine ?",
      answer:
        "Non, nous achetons pour vous à distance. Si vous venez, nous vous accompagnons.",
    },
    {
      question: "Comment mes marchandises sont-elles expédiées ?",
      answer:
        "En conteneur ou en fret aérien, avec un suivi jusqu'à l'arrivée.",
    },
    {
      question: "Où récupérer mes marchandises ?",
      answer:
        "À notre local de Dakar. Pour les autres pays, contactez-nous.",
    },
    {
      question: "Combien ça coûte, et combien de temps ?",
      answer: "Cela dépend du produit et du transport : demandez un devis.",
    },
  ],
};

export const LEGAL_CONTENT = {
  publisher: {
    name: BRAND.name,
    director: "Alina Faye",
    locations: `${BRAND.locations.china} · ${BRAND.locations.senegal}`,
    whatsapp: BRAND.whatsappDisplay,
    rccm: resolveOptional(PENDING_FIELDS.legalRccm),
    ninea: resolveOptional(PENDING_FIELDS.legalNinea),
    address: resolveOptional(PENDING_FIELDS.legalPublisherAddress),
    hostDetails: resolveOptional(PENDING_FIELDS.legalHostDetails),
  },
  privacySections: [
    {
      title: "Formulaire de contact WhatsApp",
      body: "En version V1, le formulaire de contact n'enregistre et ne transmet aucune donnée à un serveur tiers : il compose simplement un message prérempli dans l'application WhatsApp sur votre appareil.",
    },
    {
      title: "Contenu intégré TikTok",
      body: `La page Galerie TikTok intègre le lecteur officiel du profil ${TIKTOK_HANDLE}. Lorsque vous approchez de cette section, votre navigateur charge des contenus directement depuis les serveurs de TikTok, soumis à la politique de confidentialité de TikTok.`,
    },
    {
      title: "Hébergement",
      body: "Ce site statique est hébergé sur Cloudflare Pages.",
    },
  ],
};
