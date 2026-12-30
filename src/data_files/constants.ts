import ogImageSrc from "@images/social.png";

export const SITE = {
  title: "Global Partner Services",
  shortName: "GPS",
  tagline: "Vous achetez, nous sécurisons, nous expédions.",
  description:
    "Basés à Guangzhou avec un local de réception à Dakar, Global Partner Services vérifie vos fournisseurs en Chine, sécurise vos paiements et expédie vos marchandises.",
  description_short:
    "Sourcing, vérification de fournisseurs, paiement sécurisé et expédition depuis la Chine vers Dakar et le monde.",
  url: "https://alina-faye-gps-china.pages.dev",
  author: "Global Partner Services",
  whatsappDisplay: "+221 77 746 40 84",
  whatsappUrl: "https://wa.me/221777464084",
  tiktokHandle: "@globalpartnerservice.gps",
  tiktokUrl: "https://www.tiktok.com/@globalpartnerservice.gps",
  locations: {
    china: "Guangzhou, Chine",
    senegal: "Dakar, adresse communiquée sur WhatsApp",
  },
};

export const SEO = {
  title: SITE.title,
  description: SITE.description,
  structuredData: {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.title,
    url: SITE.url,
    description: SITE.description,
    telephone: "+221777464084",
    sameAs: [SITE.tiktokUrl],
  },
};

export const OG = {
  locale: "fr_FR",
  type: "website",
  url: SITE.url,
  title: `${SITE.title} — Achetez en Chine sans risquer votre argent`,
  description: SITE.description,
  image: ogImageSrc,
};
