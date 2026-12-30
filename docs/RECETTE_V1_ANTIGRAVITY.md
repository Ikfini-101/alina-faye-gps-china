# Rapport de recette V1 — Global Partner Services (`antigravity`)

Date : 2026-12-30 · Branche : `antigravity` · Référence : [PRD.md](./PRD.md) (§8) & [PLAN_IMPLEMENTATION_XRDM.md](./PLAN_IMPLEMENTATION_XRDM.md) (§9).

> **Aperçu local** : `http://127.0.0.1:4321/` (`pnpm preview`). **Rien n'est déployé en production** sans le `GO` explicite d'Amadou (Phase 6 `E3`).

---

## 1. Grille des 10 critères de recette (PRD §8)

| # | Critère | Statut | Preuve mesurée |
|---|---|---|---|
| 1 | 6 pages s'ouvrent, 0 lien cassé, 0 « Toolubaay », « ScrewFast » ou « arachide » | **PASS** | `8` pages HTML buildées (`0` erreur, `0` warning, `0` hint), `139` liens/ancres internes vérifiés (`0` cassé, `0` ancre cassée), grep négatif `dist/` = `0` occurrence. |
| 2 | Les 12 services fournis par Alina apparaissent | **PASS** | `12` `<article>` présents sur `/services` + `4` ancres familles (`#conseil-achat`, `#voyage-affaires`, `#securite`, `#logistique`). |
| 3 | Chaque bouton WhatsApp ouvre le bon numéro avec le bon message | **PASS (local)** / *test téléphone réel avant prod* | Numéro unique dans `src/config/gps.ts` (`+221 77 746 40 84` / `https://wa.me/221777464084`). `16` liens préremplis sur `/services` + liens préremplis nommant la page d'origine sur toutes les pages. *Reste à envoyer un message test réel depuis téléphone (risque PRD §9).* |
| 4 | Le formulaire refuse un champ obligatoire vide et ouvre WhatsApp si complet | **PASS** | Test navigateur réel sur `/contact` : soumission à vide bloque et affiche `#error-name`, `#error-need`, `#error-message` (`aria-invalid="true"`). Soumission complète ouvre `api.whatsapp.com` et affiche `#whatsapp-fallback-box` avec le lien exact prérempli et le numéro copiable. |
| 5 | La galerie TikTok affiche les vidéos depuis Dakar ou l'Europe | **À TESTER HORS CHINE / PAR ALINA** | L'iframe officielle `https://www.tiktok.com/embed/@globalpartnerservice.gps?...` s'insère bien (`780×494`) avec **0 erreur CSP** ; dans la webview automatisée, le contenu interne reste sombre. *Re-test obligatoire depuis un téléphone à Dakar/Europe + vérification « Partager → Intégrer » sur tiktok.com.* |
| 6 | L'encart de secours s'affiche quand TikTok est bloqué | **PASS** | Test navigateur sur `/tiktok?tiktok=blocked` à `360×800` : cadre gris `#tiktok-skeleton` visible au chargement, puis bascule automatique après `8 s` vers `#tiktok-fallback-card` (photo chargée HTTP `200` + lien direct vers `https://www.tiktok.com/@globalpartnerservice.gps`). |
| 7 | Aucune plaque, aucun numéro de tiers, aucun prix, aucun faux témoignage | **PASS (contrôle technique & visuel)** | Plaques principales et d'arrière-plan masquées/floutées, codes usine et numéro tiers (`SMG-GLOBAL-BUSINESS 788881717`) effacés des gobelets, `PROD_PRICE_HITS=0`, `0` faux témoignage. `37` photos produits vérifiées HTTP `200` en navigateur. |
| 8 | Aucun défilement horizontal à `360 px` de large | **PASS** | Vérifié dans le navigateur réel à `360×800` sur les **7 pages** (`/`, `/services`, `/produits`, `/tiktok`, `/a-propos`, `/contact`, `/mentions-legales`) : largeur `html`/`body` = `360 px`, aucun défilement horizontal ; `390×844` vérifié aussi sur `/`. Bouton WhatsApp flottant visible sur mobile, masqué sur desktop `1280×800`. |
| 9 | Score Lighthouse mobile >= 85 en performance et >= 95 en accessibilité (hors TikTok) | **PASS** | Scores sur les 6 pages hors TikTok : **Perf `88–100`**, **A11y `100/100`**, **Best Practices `100/100`**, **SEO `100/100`**, **LCP `1.1–1.3 s`**, **CLS `0`**. *(Détails section 2.)* |
| 10 | Le partage du lien sur WhatsApp montre le logo, le titre et la description GPS | **PASS (assets prêts)** / *à re-tester après déploiement* | `og:title` et `og:description` propres à chaque page ; `social.png` (`1200×630` avec le vrai logo GPS détouré) servi en HTTP `200` localement (`/_astro/social.BfbXTDNu_1UY6pz.png`). L'URL absolue `https://alina-faye-gps-china.pages.dev/...` ne résoudra qu'après déploiement Cloudflare Pages (Phase 6). |

---

## 2. Scores Google Lighthouse Mobile (hors page TikTok)

Audits exécutés avec Google Chrome headless (`--headless=new`, émulation mobile par défaut) sur `http://127.0.0.1:4321` :

| Page | Performance | Accessibilité | Bonnes pratiques | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| `/` (Accueil) | **95** | **100** | **100** | **100** | `1.3 s` | `0` |
| `/services` | **96** | **100** | **100** | **100** | `1.1 s` | `0` |
| `/produits` | **100** | **100** | **100** | **100** | `1.3 s` | `0` |
| `/a-propos` | **99** | **100** | **100** | **100** | `1.3 s` | `0` |
| `/contact` | **100** | **100** | **100** | **100** | `1.3 s` | `0` |
| `/mentions-legales` | **96** *(1er passage)* / **88** *(re-mesure après correctif)* | **100** *(corrigé)* | **100** | **100** | `1.0–1.3 s` | `0` |

> **Correction appliquée en Phase 5** : sur `src/pages/mentions-legales.astro`, un paragraphe `<p>` était placé à l'intérieur d'une liste `<dl>` (seul audit Lighthouse `definition-list` qui faisait passer l'accessibilité de `/mentions-legales` à `96`). Il a été déplacé juste après `</dl>`, portant les **6 pages à `100/100` en Accessibilité**.

---

## 3. Observations console & réseau notables

- **CSP TikTok (`public/_headers`)** : **`0` violation CSP** constatée lors du chargement de `https://www.tiktok.com/embed.js` et des ressources `ttwstatic.com`.
- **Alerte mineure tierce** : `Permissions policy violation: accelerometer is not allowed in this document.` émise par le script tiers TikTok (`sf16-website-login.neutral.ttwstatic.com`). Non bloquante ; notre en-tête `Permissions-Policy` ne restreint pas `accelerometer` (restriction interne à l'iframe TikTok).
- **Taille JS client** : `19.1 KB` au total (`16.6 KB` Lenis + `2.5 KB` Astro prefetch) après retrait complet de Preline (`~384 KB` économisés).

---

## 4. Points restant à valider humainement avant mise en ligne (Alina / Amadou)

- [ ] Envoyer un message test réel au `+221 77 746 40 84` sur WhatsApp.
- [ ] Vérifier le lecteur TikTok depuis un téléphone réel à Dakar ou en Europe + option « Partager → Intégrer » sur `@globalpartnerservice.gps`.
- [ ] Confirmer les 3 catégories issues des notes vocales : **agriculture**, **matériaux de construction**, **mode homme**.
- [ ] Confirmer la graphie officielle : « Global Partner Services » vs logo « Global Partner Service ».
- [ ] Confirmer le droit d'usage des photos montrant des marques fournisseurs (« Oriental Shimao », « R&M », « Guanting ») — désactivable en 1 ligne via `SHOW_UNCONFIRMED_SUPPLIER_BRAND_PHOTOS = false` dans `src/config/gps.ts`.
- [ ] Transmettre si souhaité : logo d'origine PNG/SVG, adresse et horaires du local de Dakar, email pro, nom de domaine définitif, parcours/dates d'Alina, contexte photo conférence `02.31.53`, modèle exact du 4x4 bleu, et champs légaux (RCCM, NINEA).
- [ ] Tester l'aperçu de partage WhatsApp réel une fois l'URL publique Cloudflare Pages déployée (Phase 6).
