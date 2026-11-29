# Solid Growth

Contenus marketing de **SOLID**, la plateforme de gestion d'entreprise (vente, stock, livraison, finance, RH) pensée pour les PME malgaches, avec un mode hors ligne. Les contenus sont produits avec l'aide de l'IA.

Contexte complet du produit : [docs/solid-reference.md](docs/solid-reference.md).

## Structure
- `contenus/<segment>/<canal>/` : scripts, découpages et sous-titres
  - segments : `commerce` (PME commerciales), `distribution` (distributeurs, grossistes, livraison), `services` (prestataires), `multisites`, `_commun`
  - canaux : `tiktok`, `instagram`, `linkedin`, `youtube`
- `assets/` : logos, musiques, polices
- `rendus/` : vidéos exportées (non versionnées)
- `docs/` : documents de référence du produit
- `.claude/skills/` : skills Claude (ex. `video-rapide`)

## Message de marque
Une technologie qui aide concrètement les clients dans leurs opérations quotidiennes. On vend une entreprise qui fonctionne mieux, pas « un ERP ».
