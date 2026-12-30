# Carnet de tâche éphémère — GPS V1

| Champ | Valeur |
|---|---|
| **Objectif** | Construire le site V1.1 Global Partner Services (bilingue FR/EN, Liquid Glass, clair/sombre, vidéo différée de Guangzhou) sur socle propre, prêt pour aperçu local |
| **Branche active** | `antigravity` (branche parallèle prête : `claude`, base commune : `main` à `5cb4414`) |
| **Dernière mise à jour** | 2026-12-30 |
| **Statut global** | `V1.1 (PHASES 7 → 9) TERMINÉE ET POUSSÉE SUR antigravity — En attente du GO Phase 6 (déploiement)` |
| **Consigne permanente Amadou** | `git push origin antigravity` à chaque fin de goal validé (aucun déploiement public sans `GO` Phase 6) |

## État des phases

| Phase | Intitulé | Niveau | Statut |
|---|---|---|---|
| **Phase 0** | Bootstrap dépôt, purge préventive, PRD, Plan XRDM, `.xrdm/`, branches + **push initial `origin` (`5cb4414`)** | `E2` / `E3` | **Terminée et poussée** |
| **Phase 1** | Nettoyage & 4 pièges PRD §7 + **push `antigravity` (`cc4ed3c`)** | `E2` / `E3` | **Terminée et poussée** |
| **Phase 2** | Config unique `src/config/gps.ts`, Design System & médias sécurisés + **push `antigravity` (`1d5f0f4`)** | `E2` / `E3` | **Terminée et poussée** |
| **Phase 3** | Lot 1 : Layout, Accueil, Services, Contact *(19h30 Dakar)* + **push `antigravity` (`46f2490`)** | `E2` / `E3` | **Terminée et poussée** |
| **Phase 4** | Lot 2 : Produits, TikTok, À propos, Mentions légales *(21h00 Dakar)* + **push `antigravity` (`5481787`)** | `E2` / `E3` | **Terminée et poussée** |
| **Phase 5** | Recette complète PRD §8 & métriques XRDM §9 *(22h00 Dakar)* + **push `antigravity` (`ca8da1b`)** | `E1` / `E2` / `E3` | **Terminée et poussée** |
| **Phase 7** | V1.1 : Vidéo Guangzhou différée (`-88,3%`), Liquid Glass WCAG AA, Dark/Light + **push `antigravity` (`b3ca9bf`)** | `E2` / `E3` | **Terminée et poussée** |
| **Phase 8** | V1.1 : Bilingue FR/EN complet (`/en/*`), `LanguageSwitch`, `hreflang`, 7 vues partagées + **push `antigravity` (`9563e31`)** | `E2` / `E3` | **Terminée et poussée** |
| **Phase 9** | V1.1 : QA mobile 14 pages FR/EN, Light/Dark, vidéo différée, optimisation Perf & Lighthouse + **push `antigravity`** | `E1` / `E2` / `E3` | **Terminée et poussée** |
| **Phase 6** | Livraison & mise en ligne Cloudflare Pages *(après remplacement vidéo sans filigrane)* | `E3` | En attente (`GO` dédié) |

## Blocages et confirmations attendues (Alina / Amadou)

- [x] **Validation humaine** : `GO` pour pousser `main`, `antigravity`, `claude` vers `origin` (`5cb4414` poussé le 2026-12-30).
- [x] **Validation humaine** : `GO` pour démarrer la **Phase 1** sur `antigravity` (`cc4ed3c` poussé le 2026-12-30).
- [x] **Validation humaine** : `GO` pour lancer la **Phase 2** sur `antigravity` (`1d5f0f4` poussé le 2026-12-30).
- [x] **Validation humaine** : `GO` pour lancer la **Phase 3** (Lot 1) sur `antigravity` (terminée en local).
- [x] **Validation humaine** : `GO` pour lancer la **Phase 4** (Lot 2) sur `antigravity` (`5481787` poussé le 2026-12-30).
- [x] **Validation humaine** : `GO` pour lancer la **Phase 5** (Recette complète PRD §8) + consigne `push à chaque fin de goal` (terminée et poussée).
- [ ] **Validation humaine (`E3`)** : `GO` pour la **Phase 6** (déploiement Cloudflare Pages / aperçu public pour Alina et re-test `og:image` + TikTok depuis Dakar/Europe).
- [ ] Adresse et horaires du local de Dakar *(fallback V1 : « Dakar, adresse communiquée sur WhatsApp »)*.
- [ ] Email professionnel *(fallback V1 : masqué)*.
- [ ] Logo d'origine PNG transparent ou SVG *(fallback V1 : détourage provisoire `02.32.02` + texte)*.
- [ ] Nom de domaine définitif *(fallback V1 : URL Cloudflare Pages)*.
- [ ] Confirmation des 3 catégories issues des notes vocales : agriculture, matériaux de construction, mode homme.
- [ ] Confirmation graphie officielle : « Global Partner Services » vs « Global Partner Service ».
- [ ] Accord d'Alina sur ses portraits et droits d'usage des visuels avec marques fournisseurs (« Oriental Shimao », « R&M », « Guanting »).
- [ ] Confirmation du modèle du 4x4 bleu et du contexte de la photo conférence `02.31.53`.
- [ ] Champs légaux complets pour la page Mentions légales & Confidentialité.
- [ ] Vérification TikTok « Partager → Intégrer » sur `@globalpartnerservice.gps` et test depuis Dakar ou l'Europe.

## Prochaine action

Consulter `docs/RECETTE_V1_ANTIGRAVITY.md` et l'aperçu local `http://127.0.0.1:4321/`, puis attendre le `GO` explicite d'Amadou pour la **Phase 6** (déploiement Cloudflare Pages en preview/production et validation finale avec Alina).
