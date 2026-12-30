# Global Partner Services (GPS) — Site Web V1

Site vitrine mobile-first en français pour **Global Partner Services (GPS)** (Guangzhou – Dakar), conçu avec **Astro 5**, **Tailwind CSS 4** et **Cloudflare Pages**.

## Commandes locales

```bash
pnpm install
pnpm dev       # Serveur de développement local
pnpm build     # Vérification Astro/TypeScript + build dans dist/
pnpm preview   # Aperçu local du build de production
```

## Documentation projet & gouvernance

- Cahier des charges : [docs/PRD.md](./docs/PRD.md)
- Plan d'implémentation XRDM V7 : [docs/PLAN_IMPLEMENTATION_XRDM.md](./docs/PLAN_IMPLEMENTATION_XRDM.md)
- Mémoire d'architecture : [.xrdm/architecture.md](./.xrdm/architecture.md)
- Carnet de tâche : [.xrdm/carnet-tache.md](./.xrdm/carnet-tache.md)
- Journal : [.xrdm/journal.md](./.xrdm/journal.md)

## Hébergement & sécurité

- Cible : **Cloudflare Pages** (en-têtes HTTP & CSP dans `public/_headers`).
- Aucun secret ni clé d'API côté client ou serveur dans ce dépôt.
- Le formulaire V1 fonctionne 100 % côté client et ouvre WhatsApp avec un message prérempli.

## Licence

Ce projet conserve le fichier [LICENSE](./LICENSE) (licence MIT) hérité du modèle de départ.
