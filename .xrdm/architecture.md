# Mémoire d'architecture versionnée — Global Partner Services (GPS) V1

| Champ | Valeur |
|---|---|
| **Source** | `docs/PRD.md` (30 déc. 2026) + `docs/PLAN_IMPLEMENTATION_XRDM.md` |
| **Portée** | Dépôt `alina-faye-gps-china` (V1.1 : 7 pages FR + 7 pages EN + Mentions légales & Confidentialité, Liquid Glass, Dark/Light, vidéo différée) |
| **Auteur** | Antigravity |
| **Date** | 2026-12-30 |
| **Révision** | `v1.1` |
| **Statut** | `CANDIDAT` — Validation humaine requise pour toute modification d'invariant |
| **Date de revue** | 2026-12-30 |

## 1. Invariants non négociables

1. **Toolubaay intouchable** : ne jamais modifier le dépôt distant `Ikfini-101/toolubaay` ni le dossier local `c:\Users\PC\Documents\TOOLOUBAAY\`.
2. **Source unique de configuration** : numéro WhatsApp (`+221 77 746 40 84` / `https://wa.me/221777464084`), liens, textes et champs `À COMPLÉTER` centralisés dans `src/config/gps.ts` (Phase 2).
3. **Zéro invention** : aucun chiffre, témoignage, prix, adresse, date, garantie bancaire/assurance ou logo partenaire inventé. Les champs `À COMPLÉTER` ne sont **jamais** affichés en clair sur le site public.
4. **Zéro secret dans le dépôt** : aucune clé API, aucun token, aucun `.env`, aucune clé tierce (Web3Forms/Resend) dans le code ou l'historique Git.
5. **Hygiène médias** : aucune photo brute contenant une plaque d'immatriculation, une plaque de concessionnaire ou un numéro de téléphone/marque de tiers (gobelets) ne doit entrer dans le dépôt ni être publiée.
6. **Gouvernance Git & E3** : chaque agent (`antigravity`, `claude`) travaille exclusivement sur sa branche. Aucun `merge` vers `main`, aucun `git push` et aucun déploiement sans `GO` explicite d'Amadou.
7. **Conformité licence** : conserver le fichier `LICENSE` (MIT) hérité du modèle.
8. **Qualité & mobile-first** : 0 scroll horizontal à 360 px, cibles >= 44 px, contraste AA (`#C9A44C` jamais en petit texte sur fond clair), Lighthouse mobile >= 85 perf / >= 95 a11y (hors page TikTok).

## 2. Décisions d'architecture V1

- **Framework** : Astro 5 + Tailwind CSS 4 + `sharp` (base Toolubaay purgée).
- **Hébergement cible** : Cloudflare Pages uniquement (headers & CSP dans `public/_headers`, pas de config Vercel).
- **Langue V1** : français uniquement (retrait `en/`, `es/`, Starlight, sélecteur de langue).
- **Conversion contact** : 100 % client-side vers WhatsApp (aucun backend, aucun stockage serveur de formulaire en V1).
- **Galerie TikTok V1** : lecteur officiel de profil (`@globalpartnerservice.gps`), lazy-load, placeholder gris, encart de secours après 8 secondes. Aucun scraping non officiel.
- **Identité visuelle** : vert profond `#1D3D25`, or `#C9A44C` (accents uniquement), fond `#F7F6F2` et blanc, titres `Montserrat`, texte police système.

## 3. Hors périmètre V1.1

Blog/articles, paiement en ligne, compte client, panier, prix publics, back-office, suivi de colis en temps réel, installation PWA, API Display TikTok, envoi d'emails serveur.

## 3 bis. Évolutions V1.1 (validées par Amadou)

- **Liquid Glass calibré WCAG AA** (inspiré de Toolubaay) : `backdrop-filter: blur(20px) saturate(180%)` sur `.glass-nav`, `.glass-panel`, `.glass-cta-dark`, `.glass-footer` uniquement (pas de `backdrop-filter` imbriqué sur `.glass-card` pour préserver 60 fps mobile).
- **Mode clair / sombre** : `ThemeToggle.astro` (`localStorage.gps_theme` + `prefers-color-scheme`) avec script anti-flash synchrone dans `<head>`.
- **Vidéo d'arrière-plan différée** : `public/videos/guangzhou-{poster.webp,bg.webm,bg.mp4}` générés depuis `guangzhou-source-preview.mp4` (source conservée hors Git). Chargement différé `1800 ms` après `window.load`, désactivée si `prefers-reduced-motion`, `saveData` ou `2g`/`slow-2g`. **Note de conformité** : la vidéo d'aperçu fournie comporte un filigrane **Getty Images** ; les chemins sont isolés dans `BACKGROUND_MEDIA` (`src/config/gps.ts`) pour remplacement rapide avant mise en ligne publique (Phase 6).
- **Bilingue FR / EN statique** : français par défaut à la racine (`/`) et anglais sous `/en/...`, sélecteur statique `FR | EN` + balises `hreflang`, vues partagées `src/components/views/*View.astro` (zéro duplication de logique).

## 4. Registre des 4 pièges Toolubaay (PRD §7)

| # | Piège | Statut | Action / Preuve |
|---|---|---|---|
| 1 | Formulaire & clés Web3Forms en dur | **PURGÉ (Phase 0 & Phase 1)** | `functions/api/contact.js`, `test_web3forms.js` et `src/components/sections/misc/ContactForm.astro` supprimés en Phase 0 ; dépendance `"resend"` retirée de `package.json` en Phase 1. Scan anti-secrets et grep négatif = `0` hit. |
| 2 | CSP bloquant TikTok (`vercel.json`) | **CORRIGÉ & AJUSTÉ (Phase 1 & Phase 4)** *(revalidation navigateur hors Chine requise)* | `vercel.json` supprimé ; `public/_headers` ajusté après lecture réelle de `https://www.tiktok.com/embed.js` (`200 OK`, `42241 B`) : ajout de `*.tiktokcdn-us.com`, `*.tiktokcdn-eu.com`, `*.tiktokw.eu`, `*.tiktokw.us` et retrait de `fonts.googleapis.com`/`fonts.gstatic.com` (Montserrat auto-hébergée). |
| 3 | Hébergeurs mélangés (CF + Vercel) | **CORRIGÉ EN PHASE 1** | `vercel.json` et `process-html.mjs` supprimés ; script `build` dans `package.json` réduit à `astro check && astro build`. |
| 4 | Adresse du site `screwfast.uk` | **CORRIGÉ EN PHASE 1** | `astro.config.mjs` configuré avec `process.env.PUBLIC_SITE_URL || "https://alina-faye-gps-china.pages.dev"` ; `images.unsplash.com`, Starlight et MDX retirés. |

## 5. Origine exacte du socle

- Dépôt source : `https://github.com/Ikfini-101/toolubaay.git` (lecture seule, `.git` supprimé avant réinitialisation)
- SHA source : `4e97e99d8e90630eeffce8b024709f2a566efddc`
- Résidus Toolubaay purgés dès la Phase 0 : `xorondom_scores.ljson`, `scratch/`.
