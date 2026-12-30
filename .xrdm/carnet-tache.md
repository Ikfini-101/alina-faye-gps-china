# Carnet de tâche éphémère — GPS V1

| Champ | Valeur |
|---|---|
| **Objectif** | Construire le site V1 Global Partner Services (6 pages FR + Mentions légales) sur socle Toolubaay nettoyé, prêt pour aperçu avant 23h00 (heure de Dakar) |
| **Branche active** | `antigravity` (branche parallèle prête : `claude`, base commune : `main`) |
| **Dernière mise à jour** | 2026-12-30 |
| **Statut global** | `PHASE 4 (LOT 2) TERMINÉE EN LOCAL SUR antigravity — 8/8 pages V1 construites` |

## État des phases

| Phase | Intitulé | Niveau | Statut |
|---|---|---|---|
| **Phase 0** | Bootstrap dépôt, purge préventive, PRD, Plan XRDM, `.xrdm/`, branches + **push initial `origin` (`5cb4414`)** | `E2` / `E3` | **Terminée et poussée** |
| **Phase 1** | Nettoyage Toolubaay & 4 pièges PRD §7 + **push `antigravity` (`cc4ed3c`)** | `E2` / `E3` | **Terminée et poussée** |
| **Phase 2** | Config unique `src/config/gps.ts`, Design System & médias sécurisés + **push `antigravity` (`1d5f0f4`)** | `E2` / `E3` | **Terminée et poussée** |
| **Phase 3** | Lot 1 : Layout, Accueil, Services, Contact *(19h30 Dakar)* | `E2` | **Terminée (locale, non poussée)** |
| **Phase 4** | Lot 2 : Produits, TikTok, À propos, Mentions légales *(21h00 Dakar)* | `E2` | **Terminée (locale, non poussée)** |
| **Phase 5** | Recette complète PRD §8 & métriques XRDM §9 *(22h00 Dakar)* | `E1` | En attente (`GO`) |
| **Phase 6** | Livraison & mise en ligne *(23h00 Dakar)* | `E3` | En attente (`GO` dédié) |

## Blocages et confirmations attendues (Alina / Amadou)

- [x] **Validation humaine** : `GO` pour pousser `main`, `antigravity`, `claude` vers `origin` (`5cb4414` poussé le 2026-12-30).
- [x] **Validation humaine** : `GO` pour démarrer la **Phase 1** sur `antigravity` (`cc4ed3c` poussé le 2026-12-30).
- [x] **Validation humaine** : `GO` pour lancer la **Phase 2** sur `antigravity` (`1d5f0f4` poussé le 2026-12-30).
- [x] **Validation humaine** : `GO` pour lancer la **Phase 3** (Lot 1) sur `antigravity` (terminée en local).
- [x] **Validation humaine** : `GO` pour lancer la **Phase 4** (Lot 2) sur `antigravity` (terminée en local).
- [ ] **Validation humaine** : `GO` pour lancer la **Phase 5** (Recette complète PRD §8 : tests navigateur 360px, formulaire, TikTok normal/bloqué 8s, Lighthouse mobile) et/ou pousser `antigravity` vers `origin`.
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

Attendre l'arbitrage explicite d'Amadou :
1. `GO` pour lancer la **Phase 5** (Recette complète PRD §8 : tests interactifs sur navigateur local, mobile 360px, formulaire WhatsApp, secours TikTok 8s, Lighthouse mobile >= 85 perf / >= 95 a11y, aperçu OG).
2. Optionnel (`E3`) : `GO` pour pousser les commits locaux Phases 3 & 4 d'`antigravity` vers `origin`.
