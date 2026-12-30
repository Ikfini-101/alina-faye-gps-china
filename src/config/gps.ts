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

const RAW_BASE = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");
export const BASE_PATH = RAW_BASE === "" ? "" : RAW_BASE;

/**
 * Préfixe proprement un chemin interne avec `base` (ex. `/alina-faye-gps-china`
 * sur GitHub Pages, ou `/` en local et sur Cloudflare Pages).
 */
export function withBase(path: string): string {
  if (!path) return BASE_PATH ? `${BASE_PATH}/` : "/";
  if (/^(https?:|mailto:|tel:|data:|#)/.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (!BASE_PATH) return normalized;
  if (normalized === BASE_PATH || normalized.startsWith(`${BASE_PATH}/`)) {
    return normalized;
  }
  return `${BASE_PATH}${normalized}`;
}

export function stripBase(pathname: string): string {
  const clean = pathname.split("?")[0].split("#")[0];
  if (BASE_PATH && (clean === BASE_PATH || clean.startsWith(`${BASE_PATH}/`))) {
    const stripped = clean.slice(BASE_PATH.length);
    return stripped || "/";
  }
  return clean || "/";
}

/**
 * Médias vidéo d'arrière-plan (isolés ici pour remplacement facile avant mise en ligne).
 * Note : la vidéo source fournie comporte un filigrane Getty Images.
 * À remplacer par une vidéo libre de droits ou filmée sur place à Guangzhou avant la Phase 6.
 */
export const BACKGROUND_MEDIA = {
  posterUrl: withBase("/videos/guangzhou-poster.webp"),
  webmUrl: withBase("/videos/guangzhou-bg.webm"),
  mp4Url: withBase("/videos/guangzhou-bg.mp4"),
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

export const FULL_SITE_URL = new URL(withBase("/"), SITE_URL).href;

export const SITE = {
  title: BRAND.name,
  shortName: BRAND.shortName,
  tagline: BRAND.slogan,
  description:
    "Basés à Guangzhou avec un local de réception à Dakar, Global Partner Services vérifie vos fournisseurs en Chine, sécurise vos paiements et expédie vos marchandises.",
  description_short:
    "Sourcing, vérification de fournisseurs, paiement sécurisé et expédition depuis la Chine vers Dakar et le monde.",
  url: FULL_SITE_URL,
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
    url: FULL_SITE_URL,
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
  url: FULL_SITE_URL,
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
    { name: "Accueil", url: withBase("/") },
    { name: "Services", url: withBase("/services") },
    { name: "Produits", url: withBase("/produits") },
    { name: "TikTok", url: withBase("/tiktok") },
    { name: "À propos", url: withBase("/a-propos") },
    { name: "Contact", url: withBase("/contact") },
  ],
  footerLinks: [
    {
      section: "Navigation",
      links: [
        { name: "Accueil", url: withBase("/") },
        { name: "Services", url: withBase("/services") },
        { name: "Produits", url: withBase("/produits") },
        { name: "Galerie TikTok", url: withBase("/tiktok") },
      ],
    },
    {
      section: "Informations",
      links: [
        { name: "À propos", url: withBase("/a-propos") },
        { name: "Contact", url: withBase("/contact") },
        { name: "Mentions légales", url: withBase("/mentions-legales") },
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
      linkUrl: withBase("/services#securite"),
    },
    {
      question: "Votre fournisseur est-il réel ?",
      answer:
        "Nous nous déplaçons sur place à Guangzhou pour vérifier son existence et la qualité de ses produits.",
      linkLabel: "Vérification fournisseur",
      linkUrl: withBase("/services#securite"),
    },
    {
      question: "Par où commencer ?",
      answer:
        "Nous vous guidons étape par étape, que vous achetiez à distance ou prépariez un voyage d'affaires.",
      linkLabel: "Conseil et achat",
      linkUrl: withBase("/services#conseil-achat"),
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

/* ============================================================================
 * V1.1 — INTERNATIONALISATION FR / EN (ROUTE_PAIRS & getLocalizedContent)
 * Le numéro WhatsApp reste défini exclusivement en haut de ce fichier.
 * ============================================================================ */

export type Locale = "fr" | "en";

export const ROUTE_PAIRS: ReadonlyArray<{ fr: string; en: string }> = [
  { fr: "/", en: "/en/" },
  { fr: "/services", en: "/en/services" },
  { fr: "/produits", en: "/en/products" },
  { fr: "/tiktok", en: "/en/tiktok" },
  { fr: "/a-propos", en: "/en/about" },
  { fr: "/contact", en: "/en/contact" },
  { fr: "/mentions-legales", en: "/en/legal" },
];

function normalizeRoute(pathname: string): string {
  const clean = stripBase(pathname);
  if (clean === "" || clean === "/") return "/";
  const trimmed = clean.replace(/\/+$/, "");
  return trimmed === "/en" ? "/en/" : trimmed;
}

export function getAlternateUrl(pathname: string, targetLang: Locale): string {
  const current = normalizeRoute(pathname);
  const match = ROUTE_PAIRS.find(
    (pair) =>
      normalizeRoute(pair.fr) === current ||
      normalizeRoute(pair.en) === current,
  );
  if (match) {
    return withBase(match[targetLang]);
  }
  return withBase(targetLang === "en" ? "/en/" : "/");
}

export function buildLocalizedInquiryMessage(
  subject: string,
  lang: Locale,
): string {
  return lang === "en"
    ? `Hello GPS, I am interested in: ${subject}. My country: … My project: …`
    : buildInquiryMessage(subject);
}

const EN_PHOTO_LABELS: Record<string, string> = {
  "SUV Haval (gris)": "Haval SUV (gray)",
  "SUV Haval (arrière)": "Haval SUV (rear)",
  "SUV Haval (face)": "Haval SUV (front)",
  "SUV Jetour (noir)": "Jetour SUV (black)",
  "SUV Jetour (profil)": "Jetour SUV (side)",
  "SUV Jetour (face)": "Jetour SUV (front)",
  "SUV Changan (gris)": "Changan SUV (gray)",
  "SUV Changan (face)": "Changan SUV (front)",
  "SUV Changan (arrière)": "Changan SUV (rear)",
  "SUV Avatr (profil)": "Avatr SUV (side)",
  "SUV Avatr (arrière)": "Avatr SUV (rear)",
  "SUV Avatr (face)": "Avatr SUV (front)",
  "SUV Chery (bleu)": "Chery SUV (blue)",
  "SUV Chery (3/4 avant)": "Chery SUV (front 3/4)",
  "SUV Landwind (vert)": "Landwind SUV (green)",
  "SUV Landwind (face)": "Landwind SUV (front)",
  "SUV Landwind (3/4 droit)": "Landwind SUV (right 3/4)",
  "SUV Peugeot (brun)": "Peugeot SUV (brown)",
  "SUV Peugeot (3/4 avant)": "Peugeot SUV (front 3/4)",
  "SUV Peugeot (arrière)": "Peugeot SUV (rear)",
  "SUV 4x4 (bleu)": "4x4 SUV (blue)",
  "SUV 4x4 (arrière)": "4x4 SUV (rear)",
  "SUV 4x4 (face)": "4x4 SUV (front)",
  "Quad (rouge)": "Quad (red)",
  "Quad (bleu)": "Quad (blue)",
  "Quad (orange)": "Quad (orange)",
  "Laminoir à pâte": "Dough sheeter",
  "Façonneuses": "Dough moulders",
  "Four rotatif": "Rotary rack oven",
  "Fours à étages": "Deck ovens",
  "Remorque food-truck": "Food truck trailer",
  "Food-truck (attelage)": "Food truck trailer (hitch)",
  "Ligne de production en usine": "Factory production line",
  "Gobelet café (brun)": "Coffee cup (brown)",
  "Gobelet café (bleu nuit)": "Coffee cup (navy blue)",
  "Gobelet motifs café/thé": "Coffee & tea patterned cup",
  "Gobelet espresso": "Espresso cup",
};

const EN_PHOTO_ALTS: Record<string, string> = {
  "SUV gris Haval vu de trois quarts avant": "Gray Haval SUV front three-quarter view",
  "SUV gris Haval vu de trois quarts arrière": "Gray Haval SUV rear three-quarter view",
  "SUV gris Haval vu de face": "Gray Haval SUV front view",
  "SUV noir Jetour vu de trois quarts avant, plaque masquée": "Black Jetour SUV front three-quarter view, license plate masked",
  "SUV noir Jetour vu de profil": "Black Jetour SUV side profile",
  "SUV noir Jetour vu de face, plaque masquée": "Black Jetour SUV front view, license plate masked",
  "SUV gris Changan vu de trois quarts avant": "Gray Changan SUV front three-quarter view",
  "SUV gris Changan vu de face": "Gray Changan SUV front view",
  "SUV gris Changan vu de trois quarts arrière": "Gray Changan SUV rear three-quarter view",
  "SUV blanc Avatr vu de profil": "White Avatr SUV side profile",
  "SUV blanc Avatr vu de trois quarts arrière, plaque masquée": "White Avatr SUV rear three-quarter view, license plate masked",
  "SUV blanc Avatr vu de face, plaque masquée": "White Avatr SUV front view, license plate masked",
  "SUV bleu clair Chery vu de face": "Light blue Chery SUV front view",
  "SUV bleu clair Chery vu de trois quarts avant": "Light blue Chery SUV front three-quarter view",
  "SUV vert Landwind vu de trois quarts avant": "Green Landwind SUV front three-quarter view",
  "SUV vert Landwind vu de face": "Green Landwind SUV front view",
  "SUV vert Landwind vu de trois quarts avant droit": "Green Landwind SUV right front three-quarter view",
  "SUV brun Peugeot vu de face, plaque masquée": "Brown Peugeot SUV front view, license plate masked",
  "SUV brun Peugeot vu de trois quarts avant, plaque masquée": "Brown Peugeot SUV front three-quarter view, license plate masked",
  "SUV brun Peugeot vu de trois quarts arrière, plaque masquée": "Brown Peugeot SUV rear three-quarter view, license plate masked",
  "SUV 4x4 bleu vu de trois quarts avant, plaque masquée": "Blue 4x4 SUV front three-quarter view, license plate masked",
  "SUV 4x4 bleu vu de trois quarts arrière, plaque masquée": "Blue 4x4 SUV rear three-quarter view, license plate masked",
  "SUV 4x4 bleu vu de face, plaque masquée": "Blue 4x4 SUV front view, license plate masked",
  "Quad tout-terrain rouge vu de profil": "Red off-road quad side view",
  "Quad tout-terrain bleu vu de trois quarts avant": "Blue off-road quad front three-quarter view",
  "Quad tout-terrain orange vu de trois quarts avant": "Orange off-road quad front three-quarter view",
  "Laminoir à pâte en acier inoxydable": "Stainless steel dough sheeter",
  "Deux machines de façonnage pour boulangerie": "Two bakery dough moulder machines",
  "Four rotatif industriel avec chariot à baguettes": "Industrial rotary rack oven with baguette trolley",
  "Gamme de fours à étages en inox pour boulangerie": "Range of stainless steel bakery deck ovens",
  "Remorque food-truck noire ouverte côté comptoir": "Black food truck trailer with service counter open",
  "Remorque food-truck noire vue côté attelage": "Black food truck trailer hitch side view",
  "Machine industrielle de production en atelier en Chine": "Industrial production machine inside a factory in China",
  "Plan d'impression pour gobelet café marron": "Print template for brown coffee cup",
  "Plan d'impression pour gobelet café bleu nuit": "Print template for navy blue coffee cup",
  "Plan d'impression pour gobelet motifs café et thé": "Print template for coffee and tea patterned cup",
  "Plan d'impression pour gobelet espresso bleu et blanc": "Print template for blue and white espresso cup",
};

const EN_SERVICE_FAMILIES: ServiceFamily[] = [
  {
    id: "conseil-achat",
    title: "Advisory & purchasing",
    summary:
      "A clear plan before you invest, with purchases handled remotely on your behalf.",
    icon: "compass",
    services: [
      {
        id: "accompagnement-importation",
        title: "Import guidance and advisory",
        description:
          "We clarify your needs, milestones, and key checks before you place an order. You move forward with a clear plan tailored to your project.",
        whatsappSubject: "Import guidance and advisory",
      },
      {
        id: "achat-en-ligne-distance",
        title: "Remote purchasing from China",
        description:
          "You do not need to travel to order from Chinese suppliers. We manage supplier coordination and purchase follow-up on your behalf.",
        whatsappSubject: "Remote purchasing from China",
      },
    ],
  },
  {
    id: "voyage-affaires",
    title: "Business trips",
    summary:
      "On-the-ground bilingual support during your stay in Guangzhou.",
    icon: "briefcase",
    services: [
      {
        id: "accompagnement-marches-fournisseurs",
        title: "Market visits and supplier meetings",
        description:
          "We guide you through Guangzhou markets to target the right contacts. You meet suppliers matched to your business without losing time.",
        whatsappSubject: "Guangzhou market visits and supplier meetings",
      },
      {
        id: "negociation",
        title: "Negotiation",
        description:
          "We support your discussions to protect your purchasing terms. You negotiate calmly with suppliers on site.",
        whatsappSubject: "Negotiation assistance in China",
      },
    ],
  },
  {
    id: "securite",
    title: "Security",
    summary:
      "Hands-on checks before sending funds and before your goods depart.",
    icon: "shield",
    services: [
      {
        id: "verification-fournisseur",
        title: "On-site supplier verification",
        description:
          "We verify the supplier's real existence and activity in Guangzhou before any commitment. You lower the risk of dealing with an unreliable party.",
        whatsappSubject: "On-site supplier verification",
      },
      {
        id: "controle-qualite",
        title: "Pre-shipment quality inspection",
        description:
          "We inspect your goods before container loading or air dispatch. You confirm order conformity before shipping.",
        whatsappSubject: "Pre-shipment quality inspection",
      },
      {
        id: "paiement-securise",
        title: "Secure payment",
        description:
          "We coordinate payments to verified suppliers through a transparent process. You track every step with your GPS contact.",
        whatsappSubject: "Secure supplier payment",
      },
      {
        id: "securisation-transactions",
        title: "Transaction safeguarding",
        description:
          "We cross-check quotes, contact details, and terms prior to confirmation. Every transaction is followed end-to-end between China and your destination.",
        whatsappSubject: "Transaction safeguarding",
      },
    ],
  },
  {
    id: "logistique",
    title: "Logistics",
    summary:
      "From pickup in China to collection at our Dakar reception desk.",
    icon: "ship",
    services: [
      {
        id: "booking-chargement-conteneur",
        title: "Container booking and loading",
        description:
          "We book sea freight space and supervise the loading of your goods. Your cargo is carefully prepared before leaving port.",
        whatsappSubject: "Container booking and loading",
      },
      {
        id: "fret-aerien",
        title: "Air freight",
        description:
          "For urgent or lighter shipments, we arrange air transport and follow up through arrival at destination.",
        whatsappSubject: "Air freight from China",
      },
      {
        id: "expedition",
        title: "Shipping",
        description:
          "We coordinate transport of your parcels and equipment from Guangzhou. You stay updated on progress until arrival.",
        whatsappSubject: "Shipping from China",
      },
      {
        id: "reception-retrait-dakar",
        title: "Reception and pickup in Dakar",
        description:
          "Your goods are received at our Dakar desk for organized collection. For other destinations in Africa, Europe, or elsewhere, reach out to us.",
        whatsappSubject: "Reception and pickup in Dakar",
      },
    ],
  },
];

const EN_CATEGORY_TEXT: Record<
  string,
  { title: string; description: string; whatsappSubject: string }
> = {
  vehicules: {
    title: "Vehicles",
    description: "Examples of SUVs, 4x4s, and quads we can source from China.",
    whatsappSubject: "Vehicle sourcing (SUVs, 4x4s, quads)",
  },
  "boulangerie-restauration": {
    title: "Bakery & catering",
    description:
      "Examples of ovens, dough moulders, a dough sheeter, and a food truck trailer to equip your business.",
    whatsappSubject: "Bakery and catering equipment",
  },
  "machines-industrielles-agricoles": {
    title: "Industrial & agricultural machines",
    description:
      "Examples of production, processing, and agricultural equipment sourced on request.",
    whatsappSubject: "Industrial and agricultural machinery",
  },
  "emballage-personnalise": {
    title: "Custom packaging",
    description:
      "Examples of printed cups customizable to match your brand identity.",
    whatsappSubject: "Custom packaging (printed cups)",
  },
  "materiaux-construction": {
    title: "Construction materials",
    description:
      "Examples of tiles, sanitary ware, doors, and aluminum profiles based on your specifications.",
    whatsappSubject: "Construction materials",
  },
  "mode-homme": {
    title: "Menswear",
    description:
      "Examples of men's suits and garments sourced from verified suppliers.",
    whatsappSubject: "Menswear (suits, garments)",
  },
};

export function getLocalizedContent(lang: Locale) {
  const isEn = lang === "en";
  const prefix = isEn ? "/en" : "";
  const routes = {
    home: withBase(isEn ? "/en/" : "/"),
    services: withBase(`${prefix}/services`),
    products: withBase(isEn ? "/en/products" : "/produits"),
    tiktok: withBase(`${prefix}/tiktok`),
    about: withBase(isEn ? "/en/about" : "/a-propos"),
    contact: withBase(`${prefix}/contact`),
    legal: withBase(isEn ? "/en/legal" : "/mentions-legales"),
  };

  const serviceFamilies = isEn ? EN_SERVICE_FAMILIES : SERVICE_FAMILIES;

  const productCategories: ProductCategory[] = PRODUCT_CATEGORIES.map(
    (category) => {
      if (!isEn) return category;
      const enText = EN_CATEGORY_TEXT[category.id];
      return {
        ...category,
        title: enText?.title || category.title,
        description: enText?.description || category.description,
        whatsappSubject: enText?.whatsappSubject || category.whatsappSubject,
        photos: category.photos.map((photo) => ({
          ...photo,
          label: photo.label
            ? EN_PHOTO_LABELS[photo.label] || photo.label
            : undefined,
          alt: EN_PHOTO_ALTS[photo.alt] || photo.alt,
        })),
      };
    },
  );

  const whyGps = isEn
    ? [
        {
          heading: "Chinese market experience",
          content:
            "Hands-on knowledge of local markets, manufacturers, and business practices in China.",
          svg: "groups",
        },
        {
          heading: "Supplier experience",
          content:
            "Selection, on-site verification, and direct negotiation with factories and wholesalers.",
          svg: "verified",
        },
        {
          heading: "Presence in Guangzhou",
          content:
            "Local on-the-ground presence to inspect your orders and supervise loadings.",
          svg: "books",
        },
        {
          heading: "Trust and security",
          content:
            "Clear guidance at every stage, from ordering through pickup in Dakar.",
          svg: "frame",
        },
      ]
    : HOME_CONTENT.whyGps;

  const faq = isEn
    ? {
        subTitle:
          "Key answers before you start your sourcing project in China.",
        faqs: [
          {
            question: "How do I know if my supplier is real?",
            answer: "We verify them on site before you send payment.",
          },
          {
            question: "Do I need to travel to China?",
            answer:
              "No, we buy remotely on your behalf. If you visit, we accompany you.",
          },
          {
            question: "How are my goods shipped?",
            answer:
              "By sea container or air freight, with tracking through arrival.",
          },
          {
            question: "Where do I collect my goods?",
            answer:
              "At our Dakar reception desk. For other countries, contact us.",
          },
          {
            question: "How much does it cost, and how long does it take?",
            answer: "It depends on the product and shipping method: ask for a quote.",
          },
        ],
      }
    : FAQ_ITEMS;

  return {
    lang,
    routes,
    brand: {
      name: BRAND.name,
      shortName: BRAND.shortName,
      slogan: isEn
        ? "You buy, we secure, we ship."
        : BRAND.slogan,
      finalTagline: isEn
        ? "The right direction for your projects."
        : BRAND.finalTagline,
      locations: {
        china: isEn ? "Guangzhou, China" : BRAND.locations.china,
        senegal: isEn
          ? resolveOptional(PENDING_FIELDS.dakarAddress) ||
            "Dakar, address shared on WhatsApp"
          : BRAND.locations.senegal,
        senegalTitle: isEn ? "Dakar, Senegal" : "Dakar, Sénégal",
      },
      headerWhatsappUrl: buildWhatsAppUrl(
        isEn
          ? "Hello GPS, I would like to discuss a sourcing project in China."
          : "Bonjour GPS, je souhaite échanger sur un projet d'achat en Chine.",
      ),
      footerWhatsappUrl: buildWhatsAppUrl(
        isEn
          ? "Hello GPS, I am contacting you from your website."
          : "Bonjour GPS, je vous contacte depuis votre site web.",
      ),
      ui: {
        navAriaLabel: isEn ? "Main navigation" : "Navigation principale",
        openMenuLabel: isEn
          ? "Open navigation menu"
          : "Ouvrir le menu de navigation",
        closeMenuLabel: isEn
          ? "Close navigation menu"
          : "Fermer le menu de navigation",
        themeToDark: isEn ? "Switch to dark mode" : "Activer le mode sombre",
        themeToLight: isEn ? "Switch to light mode" : "Activer le mode clair",
        homeAriaSuffix: isEn ? "Home" : "Accueil",
        contactDirectTitle: isEn ? "Direct contact" : "Contact direct",
        rightsReserved: isEn
          ? "All rights reserved."
          : "Tous droits réservés.",
        legalLinkLabel: isEn
          ? "Legal notice & privacy"
          : "Mentions légales et confidentialité",
        whatsappCta: isEn
          ? "Talk to GPS on WhatsApp"
          : "Parler à GPS sur WhatsApp",
      },
    },
    meta: isEn
      ? {
          home: {
            title: `${BRAND.name} — Buy from China without risking your money`,
            description:
              "Based in Guangzhou with a reception desk in Dakar, Global Partner Services verifies suppliers in China, secures your payments, and ships your goods.",
          },
          services: {
            title: `Our services | ${BRAND.name}`,
            description:
              "Import advisory, remote purchasing, Guangzhou business trips, supplier verification, quality inspection, secure payment, and shipping to Dakar.",
          },
          products: {
            title: `Product examples | ${BRAND.name}`,
            description:
              "Examples of product categories Global Partner Services can source from China: vehicles, bakery and catering, industrial machinery, and custom packaging.",
          },
          tiktok: {
            title: `TikTok gallery | ${BRAND.name}`,
            description: `Follow Global Partner Services field updates on TikTok (${TIKTOK_HANDLE}).`,
          },
          about: {
            title: `About | ${BRAND.name}`,
            description:
              "Meet Alina Faye, the mission of Global Partner Services, and our presence in Guangzhou and Dakar.",
          },
          contact: {
            title: `Contact | ${BRAND.name}`,
            description: `Message Global Partner Services directly on WhatsApp (${WHATSAPP_DISPLAY}) for a quote tailored to your project.`,
          },
          legal: {
            title: `Legal notice & privacy | ${BRAND.name}`,
            description:
              "Legal publisher details, WhatsApp form usage, and TikTok embedded player loading on the Global Partner Services website.",
          },
        }
      : {
          home: PAGES_META.home,
          services: PAGES_META.services,
          products: PAGES_META.produits,
          tiktok: PAGES_META.tiktok,
          about: PAGES_META.aPropos,
          contact: PAGES_META.contact,
          legal: PAGES_META.mentionsLegales,
        },
    navigation: isEn
      ? {
          navBarLinks: [
            { name: "Home", url: routes.home },
            { name: "Services", url: routes.services },
            { name: "Products", url: routes.products },
            { name: "TikTok", url: routes.tiktok },
            { name: "About", url: routes.about },
            { name: "Contact", url: routes.contact },
          ],
          footerLinks: [
            {
              section: "Navigation",
              links: [
                { name: "Home", url: routes.home },
                { name: "Services", url: routes.services },
                { name: "Products", url: routes.products },
                { name: "TikTok gallery", url: routes.tiktok },
              ],
            },
            {
              section: "Information",
              links: [
                { name: "About", url: routes.about },
                { name: "Contact", url: routes.contact },
                { name: "Legal notice", url: routes.legal },
              ],
            },
          ],
        }
      : {
          navBarLinks: NAVIGATION.navBarLinks,
          footerLinks: NAVIGATION.footerLinks,
        },
    home: {
      originPage: isEn ? "Home" : "Accueil",
      hero: isEn
        ? {
            title: "Buy from China without risking your money.",
            subTitle:
              "Based in Guangzhou, we verify your suppliers, secure your payments, and ship your goods.",
            primaryBtn: "Talk to GPS on WhatsApp",
            secondaryBtn: "View our services",
            image: HOME_CONTENT.hero.image,
            imageAlt: "Alina Faye, Director of Global Partner Services",
          }
        : HOME_CONTENT.hero,
      heroWhatsappUrl: buildWhatsAppUrl(
        isEn
          ? "Hello GPS, I am contacting you from the Home page. My country: … My project: …"
          : "Bonjour GPS, je vous contacte depuis la page Accueil. Mon pays : … Mon projet : …",
      ),
      fearsSrTitle: isEn
        ? "Your questions before buying from China"
        : "Vos questions avant d'acheter en Chine",
      fears: isEn
        ? [
            {
              question: "Worried about losing your money?",
              answer:
                "We coordinate your payments and track each step before releasing your orders.",
              linkLabel: "Explore security",
              linkUrl: `${routes.services}#securite`,
            },
            {
              question: "Is your supplier really genuine?",
              answer:
                "We visit suppliers on site in Guangzhou to verify their existence and product quality.",
              linkLabel: "Supplier verification",
              linkUrl: `${routes.services}#securite`,
            },
            {
              question: "Not sure where to start?",
              answer:
                "We guide you step by step, whether you order remotely or plan a business trip.",
              linkLabel: "Advisory & purchasing",
              linkUrl: `${routes.services}#conseil-achat`,
            },
          ]
        : HOME_CONTENT.fears,
      stepsSubTitle: isEn
        ? "A clear three-step journey, supervised from Guangzhou to Dakar."
        : "Un parcours simple en trois temps, suivi depuis Guangzhou jusqu'à Dakar.",
      steps: isEn
        ? [
            {
              number: "01",
              title: "You buy",
              description:
                "Share your needs or choose your products, remotely or during a business trip to Guangzhou.",
            },
            {
              number: "02",
              title: "We secure",
              description:
                "We verify the supplier on site, inspect quality, and safeguard your transaction.",
            },
            {
              number: "03",
              title: "We ship",
              description:
                "We organize container or air freight to our reception desk in Dakar.",
            },
          ]
        : HOME_CONTENT.steps,
      servicesHeading: isEn
        ? "Our four service families"
        : "Nos quatre familles de services",
      servicesSubTitle: isEn
        ? "From first advice before ordering to collection in Dakar, we cover every step."
        : "Du premier conseil avant commande jusqu'au retrait à Dakar, nous couvrons chaque étape.",
      servicesBtn: isEn ? "View all 12 services" : "Voir les 12 services",
      familyDetailsPrefix: isEn ? "Explore" : "Détails de",
      productsHeading: isEn ? "Product examples" : "Exemples de produits",
      productsSubTitle: isEn
        ? "A selection of categories Global Partner Services can source for you on request."
        : "Quelques catégories que Global Partner Services peut sourcer pour vous sur demande.",
      productsBtn: isEn ? "View all categories" : "Voir toutes les catégories",
      productsTabAria: isEn
        ? "Product example categories"
        : "Catégories d'exemples de produits",
      quoteBtn: isEn ? "Request a quote" : "Demander un devis",
      shortQuoteBtn: isEn ? "Quote" : "Devis",
      whyTitle: isEn ? "Why GPS" : "Pourquoi GPS",
      whySubTitle: isEn
        ? "A clear method and direct presence between China and Senegal."
        : "Une méthode claire et une présence directe entre la Chine et le Sénégal.",
      whyGps,
      tiktokHeading: isEn
        ? "Follow our visits and shipments on video"
        : "Suivez nos visites et expéditions en vidéo",
      tiktokSubTitle: isEn
        ? "See our latest posts directly from our official account."
        : TIKTOK_CONFIG.subTitle,
      tiktokGalleryBtn: isEn ? "Open TikTok gallery" : "Voir la galerie TikTok",
      tiktokExternalBtn: isEn ? "Open TikTok" : "Ouvrir TikTok",
      ceoRole: isEn
        ? "Director — Global Partner Services"
        : ABOUT_CONTENT.role,
      ceoMission: isEn
        ? "Alina Faye leads Global Partner Services (GPS), a company based in Guangzhou with a reception desk in Dakar. Our mission is to help clients across Africa, Europe, and beyond buy from China with a trusted local partner on the ground."
        : ABOUT_CONTENT.missionText,
      ceoLinkLabel: isEn
        ? "Learn more on About"
        : "En savoir plus dans À propos",
      ceoAlt: isEn
        ? "Portrait of Alina Faye, Director of Global Partner Services"
        : ABOUT_CONTENT.portraitMainAlt,
      faqTitle: isEn ? "Frequently asked<br />questions" : "Questions<br />fréquentes",
      faq,
      finalSecondaryLabel: isEn ? "Contact form" : "Formulaire de contact",
      serviceFamilies,
      productCategories,
    },
    services: {
      originPage: isEn ? "Services" : "Services",
      heroTitle: isEn
        ? "Our purchasing, security, and shipping services"
        : "Nos services d'achat, de sécurisation et d'expédition",
      heroSubTitle: isEn
        ? "You buy, we secure, we ship. Every service includes direct WhatsApp contact to adapt support to your project."
        : `${BRAND.slogan} Chaque service dispose d'un contact direct sur WhatsApp pour adapter l'accompagnement à votre projet.`,
      navAriaLabel: isEn ? "Service families" : "Familles de services",
      serviceCta: isEn
        ? "Request this service on WhatsApp"
        : "Demander ce service sur WhatsApp",
      families: serviceFamilies,
      finalSubTitle: isEn
        ? "Describe your need and get a direct reply on WhatsApp."
        : "Décrivez votre besoin et recevez une réponse directe sur WhatsApp.",
      finalSecondaryLabel: isEn
        ? "View product examples"
        : "Voir des exemples de produits",
    },
    products: {
      originPage: isEn ? "Products" : "Produits",
      heroTitle: isEn
        ? "Product examples GPS can source"
        : "Exemples de produits que GPS peut sourcer",
      heroSubTitle: isEn
        ? "These visuals illustrate product categories we source on request from verified suppliers in China. Every inquiry receives a custom search and quote on WhatsApp."
        : "Ces visuels illustrent des familles de produits que nous sourçons sur demande auprès de fournisseurs vérifiés en Chine. Chaque projet fait l'objet d'une recherche et d'un devis personnalisé sur WhatsApp.",
      navAriaLabel: isEn ? "Product categories" : "Catégories de produits",
      quoteBtn: isEn ? "Request a quote" : "Demander un devis",
      viewsSuffix: isEn ? "views" : "vues",
      customSourcingTitle: isEn
        ? "Sourcing to specification"
        : "Sourcing sur cahier des charges",
      customSourcingText: isEn
        ? "Share your reference models, dimensions, or photos on WhatsApp: we search verified suppliers and send you tailored proposals."
        : "Partagez vos modèles de référence, dimensions ou photos sur WhatsApp : nous recherchons des fournisseurs vérifiés et vous envoyons des propositions adaptées.",
      otherTitle: isEn
        ? "Looking for another product?"
        : "Vous cherchez un autre produit ?",
      otherText: isEn
        ? "Send us a photo, technical sheet, or simply the name of the item you need. We check feasibility with suppliers in Guangzhou."
        : "Envoyez-nous la photo, la fiche technique ou simplement le nom de l'article recherché. Nous vérifions la faisabilité auprès des fournisseurs à Guangzhou.",
      otherWhatsappSubject: isEn
        ? "Sourcing a specific product (Products page)"
        : "Sourcing d'un produit spécifique (page Produits)",
      finalSubTitle: isEn
        ? "Tell us which product you need and your delivery country for a quote."
        : "Indiquez le produit recherché et votre pays de livraison pour recevoir un devis.",
      finalSecondaryLabel: isEn ? "View our services" : "Voir nos services",
      categories: productCategories,
    },
    tiktok: {
      originPage: isEn ? "TikTok" : "TikTok",
      heading: isEn ? "TikTok gallery" : "Galerie TikTok",
      subTitle: isEn
        ? "Watch our latest posts directly from our official account. Official handle:"
        : `${TIKTOK_CONFIG.subTitle} Compte officiel :`,
      followBtn: isEn ? "Follow GPS on TikTok" : TIKTOK_CONFIG.followBtn,
      embedAria: isEn
        ? "Official TikTok embed for Global Partner Services"
        : "Lecteur officiel TikTok de Global Partner Services",
      loadingTitle: isEn
        ? "Loading recent TikTok videos…"
        : "Chargement des vidéos récentes TikTok…",
      loadingSub: isEn
        ? "If the player takes too long to load, a direct link to our profile will appear automatically."
        : "Si le lecteur tarde à s'afficher, un accès direct vers le profil apparaîtra automatiquement.",
      fallbackTitle: isEn
        ? "Watch all our videos on TikTok"
        : TIKTOK_CONFIG.fallbackTitle,
      fallbackText: isEn
        ? "The embedded player cannot be displayed right now (restricted network or temporary block). Open our official profile directly to watch recent videos."
        : TIKTOK_CONFIG.fallbackText,
      fallbackImageAlt: isEn
        ? "Alina Faye — Global Partner Services on TikTok"
        : TIKTOK_CONFIG.fallbackImageAlt,
      privacyNote: isEn
        ? "Displaying the embedded player loads external resources from TikTok."
        : TIKTOK_CONFIG.privacyNote,
      learnMore: isEn ? "Learn more" : "En savoir plus",
      finalSubTitle: isEn
        ? "Interested in something from a video? Message us on WhatsApp."
        : "Une vidéo vous intéresse ? Écrivez-nous sur WhatsApp pour en discuter.",
      finalSecondaryLabel: isEn
        ? "View product examples"
        : "Voir nos exemples de produits",
    },
    about: {
      originPage: isEn ? "About" : "À propos",
      heading: isEn
        ? "About Global Partner Services"
        : "À propos de Global Partner Services",
      role: isEn
        ? "Director — Global Partner Services"
        : ABOUT_CONTENT.role,
      missionText: isEn
        ? "Alina Faye leads Global Partner Services (GPS), a company based in Guangzhou with a reception desk in Dakar. Our mission is to help clients across Africa, Europe, and beyond buy from China with a trusted on-the-ground partner."
        : ABOUT_CONTENT.missionText,
      paragraphs: isEn
        ? [
            "Buying remotely should never rely on luck. GPS addresses three concrete concerns: avoiding losing your money, confirming your supplier is genuine, and knowing exactly where to start.",
            "From Guangzhou, we verify suppliers, inspect merchandise, and arrange container or air freight shipping to Dakar.",
          ]
        : ABOUT_CONTENT.paragraphs,
      portraitMain: ABOUT_CONTENT.portraitMain,
      portraitMainAlt: isEn
        ? "Portrait of Alina Faye in green attire, Director of GPS"
        : ABOUT_CONTENT.portraitMainAlt,
      portraitEvent: ABOUT_CONTENT.portraitEvent,
      portraitEventAlt: isEn
        ? "Alina Faye speaking at a public event"
        : ABOUT_CONTENT.portraitEventAlt,
      presenceTitle: isEn
        ? "Present in Guangzhou and Dakar"
        : "Une présence entre Guangzhou et Dakar",
      chinaText: isEn
        ? "On-site supplier verification, market accompaniment, pre-shipment quality inspection, and loading supervision."
        : "Vérification des fournisseurs sur place, accompagnement sur les marchés, contrôle qualité avant expédition et préparation des chargements.",
      senegalText: isEn
        ? "Address shared on WhatsApp. Reception and organized pickup of your goods upon arrival."
        : `${BRAND.locations.senegal}. Réception et organisation du retrait de vos marchandises à l'arrivée.`,
      figcaption: isEn
        ? "Alina Faye, Director of Global Partner Services."
        : "Alina Faye, directrice de Global Partner Services.",
      strengthsTitle: isEn ? "Our four strengths" : "Nos quatre forces",
      strengthsSubTitle: isEn
        ? "Practical support at every step of your purchases in China."
        : "Un accompagnement concret à chaque étape de vos achats en Chine.",
      strengths: whyGps,
      finalSecondaryLabel: isEn
        ? "Explore our services"
        : "Découvrir nos services",
    },
    contact: {
      originPage: isEn ? "Contact" : "Contact",
      title: isEn ? "Let's discuss your project" : CONTACT_CONTENT.title,
      subTitle: isEn
        ? "Fill in this short form to prepare your WhatsApp message. Our team replies directly."
        : CONTACT_CONTENT.subTitle,
      needOptions: isEn
        ? [
            "Import guidance and advisory",
            "Remote purchasing from China",
            "On-site supplier verification",
            "Quality inspection & secure payment",
            "Business trip to Guangzhou",
            "Container or air freight shipping",
            "Product quote request",
            "Other inquiry",
          ]
        : CONTACT_CONTENT.needOptions,
      labels: isEn
        ? {
            name: "Name",
            country: "Country",
            need: "Need",
            needPlaceholder: "Choose a topic…",
            message: "Message",
            namePlaceholder: "Your full name",
            countryPlaceholder: "e.g. Senegal, Ivory Coast, France…",
            messagePlaceholder:
              "Describe your product, estimated quantity, or project…",
          }
        : {
            name: "Nom",
            country: "Pays",
            need: "Besoin",
            needPlaceholder: "Choisissez un sujet…",
            message: "Message",
            namePlaceholder: "Votre nom complet",
            countryPlaceholder: "Ex. Sénégal, Côte d’Ivoire, France…",
            messagePlaceholder:
              "Décrivez votre produit, votre quantité estimée ou votre projet…",
          },
      errors: isEn
        ? {
            name: "Please enter your name.",
            need: "Please select your need.",
            message: "Please briefly describe your message.",
          }
        : {
            name: "Veuillez indiquer votre nom.",
            need: "Veuillez sélectionner votre besoin.",
            message: "Veuillez décrire brièvement votre message.",
          },
      submitLabel: isEn ? "Send on WhatsApp" : CONTACT_CONTENT.submitLabel,
      privacyNotice: isEn
        ? "This form does not store any data on this website: it prepares your message and opens WhatsApp directly."
        : CONTACT_CONTENT.privacyNotice,
      fallbackTitle: isEn
        ? "Your message is ready for WhatsApp."
        : "Votre message est prêt pour WhatsApp.",
      fallbackDesc: isEn
        ? "If the window did not open automatically, use the link below."
        : "Si la fenêtre ne s'est pas ouverte automatiquement, utilisez le lien ci-dessous.",
      fallbackBtn: isEn
        ? "Open WhatsApp chat"
        : "Ouvrir la discussion WhatsApp",
      phoneCardTitle: isEn ? "Business WhatsApp" : "WhatsApp professionnel",
      openWhatsappBtn: isEn ? "Open WhatsApp" : "Ouvrir WhatsApp",
      copyLabel: isEn ? "Copy number" : CONTACT_CONTENT.fallbackCopyLabel,
      copiedLabel: isEn ? "Number copied" : CONTACT_CONTENT.fallbackCopiedLabel,
      copiedToast: isEn
        ? "copied to clipboard."
        : "copié dans le presse-papiers.",
      copyManualToast: isEn
        ? "Please copy this number manually:"
        : "Copiez manuellement ce numéro :",
      fallbackHint: isEn
        ? "If WhatsApp does not open automatically, write to us directly using the number above."
        : CONTACT_CONTENT.fallbackHint,
      locationsTitle: isEn ? "Our locations" : "Nos implantations",
      sourcingOfficeLabel: isEn ? "Sourcing office" : "Bureau de sourcing",
      receptionDeskLabel: isEn ? "Reception desk" : "Local de réception",
      tiktokOfficialLabel: isEn ? "Official TikTok" : "TikTok officiel",
      directWhatsappUrl: buildWhatsAppUrl(
        isEn
          ? "Hello GPS, I am contacting you from the Contact page. My country: … My project: …"
          : "Bonjour GPS, je vous contacte depuis la page Contact. Mon pays : … Mon projet : …",
      ),
      formGreeting: isEn
        ? "Hello GPS, I am contacting you from the Contact page."
        : "Bonjour GPS, je vous contacte depuis la page Contact.",
      formFields: isEn
        ? { name: "Name", country: "Country", need: "Need", message: "Message" }
        : { name: "Nom", country: "Pays", need: "Besoin", message: "Message" },
    },
    legal: {
      originPage: isEn ? "Legal notice" : "Mentions légales",
      title: isEn
        ? "Legal notice & privacy"
        : "Mentions légales et confidentialité",
      subtitle: isEn
        ? "Publisher details and information about how your exchanges are handled when visiting this website."
        : "Informations relatives à l'éditeur du site et à la protection de vos échanges lors de votre visite.",
      publisherTitle: isEn ? "Website publisher" : "Éditeur du site",
      labels: isEn
        ? {
            name: "Business name",
            director: "Managing director",
            locations: "Locations",
            contact: "Business contact",
            address: "Address",
          }
        : {
            name: "Nom commercial",
            director: "Direction de la publication",
            locations: "Implantations",
            contact: "Contact professionnel",
            address: "Adresse",
          },
      locationsValue: isEn
        ? `Guangzhou, China · ${resolveOptional(PENDING_FIELDS.dakarAddress) || "Dakar, address shared on WhatsApp"}`
        : LEGAL_CONTENT.publisher.locations,
      fallbackRegNote: isEn
        ? "Additional registration details are provided on request via our business WhatsApp contact."
        : "Les informations complémentaires d'immatriculation sont communiquées sur simple demande via notre contact WhatsApp professionnel.",
      waMessage: isEn
        ? "Hello GPS, I am contacting you regarding the legal notice."
        : "Bonjour GPS, je vous contacte au sujet des mentions légales.",
      privacySections: isEn
        ? [
            {
              title: "WhatsApp contact form",
              body: "In this release, the contact form does not record or transmit any data to a third-party server: it simply builds a prefilled message inside WhatsApp on your device.",
            },
            {
              title: "Embedded TikTok content",
              body: `The TikTok gallery page embeds the official profile player for ${TIKTOK_HANDLE}. When you scroll near this section, your browser loads content directly from TikTok servers, subject to TikTok's privacy policy.`,
            },
            {
              title: "Hosting",
              body: "This static website is hosted on Cloudflare Pages.",
            },
          ]
        : LEGAL_CONTENT.privacySections,
      ipTitle: isEn ? "Intellectual property" : "Propriété intellectuelle",
      ipBody: isEn
        ? `Texts, graphics, and content displayed on this site belong to ${BRAND.name} or their respective owners. Any reproduction without prior permission is prohibited.`
        : `Les textes, éléments graphiques et contenus présentés sur ce site sont la propriété de ${BRAND.name} ou de leurs titulaires respectifs. Toute reproduction sans autorisation préalable est interdite.`,
    },
  };
}
