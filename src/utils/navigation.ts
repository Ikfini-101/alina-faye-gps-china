import { SITE } from "@data/constants";

const navBarLinks = [
  { name: "Accueil", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Produits", url: "/produits" },
  { name: "TikTok", url: "/tiktok" },
  { name: "À propos", url: "/a-propos" },
  { name: "Contact", url: "/contact" },
];

const footerLinks = [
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
];

const socialLinks = {
  tiktok: SITE.tiktokUrl,
  whatsapp: SITE.whatsappUrl,
};

export default {
  navBarLinks,
  footerLinks,
  socialLinks,
};
