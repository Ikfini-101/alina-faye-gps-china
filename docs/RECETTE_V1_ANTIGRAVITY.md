# Rapport de recette V1 & V1.1 — Global Partner Services (`antigravity`)

Date : 2026-12-30 · Branche : `antigravity` · Référence : [PRD.md](./PRD.md) (§8) & [PLAN_IMPLEMENTATION_XRDM.md](./PLAN_IMPLEMENTATION_XRDM.md) (§9).

> **Site en ligne (Cloudflare Pages — Phase 6 déployée sur `GO` d'Amadou)** :
> - FR : `https://alina-faye-gps-china.pages.dev/`
> - EN : `https://alina-faye-gps-china.pages.dev/en/`
> - Déploiement immuable : `https://46b5a7be.alina-faye-gps-china.pages.dev/` (commit `b73e1fd`)

---

## 1. Grille des 10 critères de recette V1 (PRD §8)

| # | Critère | Statut | Preuve mesurée |
|---|---|---|---|
| 1 | 6 pages s'ouvrent, 0 lien cassé, 0 « Toolubaay », « ScrewFast » ou « arachide » | **PASS** | V1 (`8` HTML, `139` liens) puis V1.1 (**`15` pages HTML** : 7 FR + 7 EN + 404, **`448` liens/ancres vérifiés, `0` cassé, `0` ancre cassée**, grep négatif `src/` + `dist/` = **`0` hit**). |
| 2 | Les 12 services fournis par Alina apparaissent | **PASS** | `12` `<article>` sur `/services` **et** `12` `<article>` sur `/en/services` + `4` ancres familles. |
| 3 | Chaque bouton WhatsApp ouvre le bon numéro avec le bon message | **PASS (local)** / *test téléphone réel avant prod* | Numéro unique dans `src/config/gps.ts:57-58` (`+221 77 746 40 84` / `https://wa.me/221777464084`). `16` liens WA sur `/services` (`16` sur `/en/services`, `Hello%20GPS`). *Reste à envoyer un message test réel depuis téléphone.* |
| 4 | Le formulaire refuse un champ obligatoire vide et ouvre WhatsApp si complet | **PASS** | Vérifié navigateur sur `/contact` (FR) **et** `/en/contact` (EN) : soumission à vide bloque et affiche les 3 erreurs localisées (`aria-invalid="true"`), soumission valide affiche `#whatsapp-fallback-box` avec le lien `wa.me/221777464084` prérempli. |
| 5 | La galerie TikTok affiche les vidéos depuis Dakar ou l'Europe | **À TESTER HORS CHINE / PAR ALINA** | Iframe officielle `https://www.tiktok.com/embed/@globalpartnerservice.gps?...` insérée (`780×494`) avec **0 erreur CSP**. *Re-test obligatoire depuis un téléphone à Dakar/Europe + vérification « Partager → Intégrer » sur tiktok.com.* |
| 6 | L'encart de secours s'affiche quand TikTok est bloqué | **PASS** | Test navigateur sur `/tiktok?tiktok=blocked` à `360×800` : cadre gris `#tiktok-skeleton`, puis bascule automatique après `8 s` vers `#tiktok-fallback-card`. |
| 7 | Aucune plaque, aucun numéro de tiers, aucun prix, aucun faux témoignage | **PASS** | Plaques et codes/numéros tiers (`SMG-GLOBAL-BUSINESS 788881717`) expurgés, `37` figures produits en FR **et** EN, `PRICE_HITS=0`, `0` faux témoignage. |
| 8 | Aucun défilement horizontal à `360 px` de large | **PASS** | Vérifié à `360×800` sur les **14 pages FR + EN** (`htmlWidth = 360`, `bodyWidth = 360`, `scrolledHoriz = false`). |
| 9 | Score Lighthouse mobile >= 85 en performance et >= 95 en accessibilité (hors TikTok) | **PASS** | V1 (`88–100` Perf, `100` A11y). V1.1 après tuning mobile : **Perf `85–100`, A11y `100`, BP `100`, SEO `100`, LCP `1.0–1.6 s`, CLS `0`, `CONTRAST=1`**. *(Détails section 3.)* |
| 10 | Le partage du lien sur WhatsApp montre le logo, le titre et la description GPS | **PASS (assets prêts)** / *à re-tester après déploiement* | `og:title`, `og:description`, `og:locale` (`fr_FR` / `en_US`), `hreflang` (`fr`, `en`, `x-default`) ; `social.png` (`1200×630`) HTTP `200` localement. |

---

## 2. Synthèse V1.1 — Liquid Glass, Mode Sombre/Clair, Vidéo différée & Bilingue FR/EN

### 2.1 Optimisation vidéo d'arrière-plan (`scripts/process-bg-video.mjs`)

Source conservée **hors Git** : `c:\Users\PC\Documents\ALINA GPS\guangzhou-source-preview.mp4` (`1044×586`, `30 fps`, avec audio, sans `faststart`).

| Fichier | Taille | Évolution vs source | Détails |
|---|---:|---:|---|
| `guangzhou-source-preview.mp4` *(hors Git)* | `2 481,2 KB` (`2,42 MB`) | — | Source brute (`avc1` + `mp4a`) |
| `public/videos/guangzhou-poster.webp` | **`44,2 KB`** | `-98,2 %` | 1re image (`960×540`, WebP q68), fond CSS immédiat (ne concurrence pas le LCP Hero) |
| `public/videos/guangzhou-bg.mp4` | **`291,3 KB`** | **`-88,3 %`** | H.264 `960×540`, `24 fps`, sans audio (`-an`), `+faststart` (servi en premier) |
| `public/videos/guangzhou-bg.webm` | **`334,5 KB`** | **`-86,5 %`** | VP9 `960×540`, `24 fps`, sans audio (`-an`) |

- **Chargement différé (`BackgroundVideo.astro`)** : aucun `src`/`<source>` initial ; injection dynamique `2500 ms` après `window.load` (MP4 puis WebM), ignorée si `prefers-reduced-motion: reduce`, `saveData`, `2g` ou `slow-2g`, pause/reprise sur `visibilitychange`.
- **Vérification navigateur** : `#gps-bg-video` confirmé `muted`, `loop`, `playsinline`, `2` balises `<source>` injectées (`HTTP 206` sur `/videos/guangzhou-bg.mp4`), **`0` erreur CSP / console**.
- **Rappel conformité important** : la vidéo d'aperçu fournie affiche un filigrane **`iStock / Getty Images`**. Les chemins sont isolés dans `BACKGROUND_MEDIA` (`src/config/gps.ts`) pour remplacement immédiat par une vidéo libre de droits ou filmée à Guangzhou avant la mise en ligne publique (Phase 6).

### 2.2 Liquid Glass, mode clair/sombre & bilingue FR/EN

- **Liquid Glass calibré WCAG AA** (`src/assets/styles/global.css`) : plein `backdrop-filter: blur(20px) saturate(180%)` par panneau sur desktop (`>= 768px`) ; sur mobile (`< 768px`), flou mutualisé sur la couche de fond unique (`.gps-bg-media`) pour éviter les flous multiples coûteux sur CPU mobile tout en gardant un rendu verre dépoli identique.
- **Mode clair / sombre** (`ThemeToggle.astro`) : bascule `[data-theme-toggle]` `44×44 px` (mobile + ordinateur corrigé en `0413634`), persistance `localStorage.gps_theme`, script anti-flash synchrone dans `<head>`, pastille blanche sous le logo sombre en mode sombre (`BrandLogo.astro`).
- **Bilingue FR / EN** (`astro.config.mjs` + `src/config/gps.ts` + `LanguageSwitch.astro` + `src/components/views/*View.astro`) :
  - `7` pages FR (`/`, `/services`, `/produits`, `/tiktok`, `/a-propos`, `/contact`, `/mentions-legales`) + `7` pages EN (`/en/`, `/en/services`, `/en/products`, `/en/tiktok`, `/en/about`, `/en/contact`, `/en/legal`) + `404`.
  - `ROUTE_PAIRS` bidirectionnel vérifié : `/produits` ↔ `/en/products`, `hreflang="fr"`, `hreflang="en"`, `hreflang="x-default"` (`HREFLANG_MISSING=0`), sitemap `i18n` (`fr-FR`, `en-US`).

---

## 3. Scores Google Lighthouse Mobile — V1.1 (6 pages FR/EN)

### Optimisation appliquée entre la passe 1 et la passe 2
- **Cause `BP=96`** : `<meta charset="utf-8">` était placé après le script anti-flash et le JSON-LD. Déplacé en toute 1re balise de `<head>` dans `MainLayout.astro` → **`BP=100`** partout.
- **Cause `PERF=76–84`** : `backdrop-filter: blur(20px)` empilé sur plusieurs `.glass-panel` bloquait le compositeur logiciel mobile (`TBT = 620–1230 ms`). Flou mutualisé sur la couche de fond unique sur `< 768px` + vidéo différée à `2500 ms` → **`PERF=85–100`** partout.

| Page | Perf *(passe 1)* | **Perf *(finale)*** | **A11y** | **BP** | **SEO** | **LCP** | **TBT** | **CLS** | **Contrast** |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` (FR) | 76 | **85** | **100** | **100** | **100** | `1.6 s` | `590 ms` | `0` | `1` |
| `/en/` (EN) | 78 | **87** | **100** | **100** | **100** | `1.5 s` | `540 ms` | `0` | `1` |
| `/services` (FR) | 87 | **93** | **100** | **100** | **100** | `1.0 s` | `300 ms` | `0` | `1` |
| `/en/products` (EN) | 84 | **99** | **100** | **100** | **100** | `1.1 s` | `130 ms` | `0` | `1` |
| `/en/contact` (EN) | 86 | **100** | **100** | **100** | **100** | `1.0 s` | `70 ms` | `0` | `1` |
| `/en/about` (EN) | 76 | **98** | **100** | **100** | **100** | `1.4 s` | `180 ms` | `0` | `1` |

---

## 4. Déploiement Cloudflare Pages en ligne (Phase 6 — `GO` explicite)

- **Projet** : `alina-faye-gps-china` (`b7c54f10-04fd-41bf-895b-5b627874f15c`, compte `fa17ed7566b8640e6079f9348d7ff77f`, branche prod `antigravity`).
- **Déploiement** : `46b5a7be` (`221` fichiers téléversés + `_headers`, depuis commit `b73e1fd`).
- **Vérifications HTTP & sécurité en direct** :
  - **`21/21`** URLs en **HTTP `200`** (`14` pages FR/EN + `robots.txt` + `sitemap-index.xml` + `sitemap-0.xml` + `manifest.json` + poster/MP4/WebM) avec `Content-Security-Policy` (domaines TikTok), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `HSTS`.
  - Page inexistante → **HTTP `404`** avec CSP ; `/services` → **HTTP `308`** vers `/services/`.
  - `og:image` live (`https://alina-faye-gps-china.pages.dev/_astro/social.BfbXTDNu_1UY6pz.png`) → **HTTP `200`** (`image/png`).
  - URL de prévisualisation `https://46b5a7be.alina-faye-gps-china.pages.dev/` → **HTTP `200`** (après propagation SSL).
- **Scores Google Lighthouse Mobile en direct (`pages.dev`)** :

| URL publique | **Perf** | **A11y** | **BP** | **SEO** | **LCP** | **CLS** | **Contrast** |
|---|---:|---:|---:|---:|---:|---:|---:|
| `/` (FR) | **99** | **100** | **100** | **100** | `1.4 s` | `0.023` | `1` |
| `/en/` (EN) | **100** | **100** | **100** | **100** | `1.4 s` | `0` | `1` |
| `/contact/` (FR) | **100** | **100** | **100** | **100** | `0.9 s` | `0.029` | `1` |

- **Limite de test automatisé** : le sous-agent navigateur a retourné `429 RESOURCE_EXHAUSTED` lors de la vérification interactive sur l'URL publique (aucun changement de modèle effectué sans accord).

---

## 5. Points restant à valider humainement (Alina / Amadou)

- [ ] **Remplacer la vidéo d'aperçu filigranée (`iStock / Getty Images`)** par une vidéo libre de droits ou filmée sur place à Guangzhou (`BACKGROUND_MEDIA` dans `src/config/gps.ts` + `scripts/process-bg-video.mjs`).
- [ ] Envoyer un message test réel au `+221 77 746 40 84` sur WhatsApp (FR et EN).
- [ ] Vérifier le lecteur TikTok depuis un téléphone réel à Dakar ou en Europe + option « Partager → Intégrer » sur `@globalpartnerservice.gps`.
- [ ] Confirmer les 3 catégories issues des notes vocales : **agriculture**, **matériaux de construction**, **mode homme**.
- [ ] Confirmer la graphie officielle : « Global Partner Services » vs logo « Global Partner Service ».
- [ ] Confirmer le droit d'usage des photos montrant des marques fournisseurs (« Oriental Shimao », « R&M », « Guanting ») — désactivable en 1 ligne via `SHOW_UNCONFIRMED_SUPPLIER_BRAND_PHOTOS = false`.
- [ ] Transmettre si souhaité : logo d'origine PNG/SVG, adresse et horaires du local de Dakar, email pro, nom de domaine définitif, parcours/dates d'Alina, contexte photo conférence, modèle exact du 4x4 bleu et champs légaux (RCCM, NINEA).
- [ ] Tester l'aperçu de partage WhatsApp réel après déploiement Cloudflare Pages (Phase 6).
