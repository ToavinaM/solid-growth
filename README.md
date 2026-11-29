# Solid Growth

Contenus marketing de **SOLID**, la plateforme de gestion d'entreprise (vente, stock, livraison, finance, RH) pensée pour les PME malgaches, avec un mode hors ligne. Les contenus sont produits avec l'aide de l'IA.

Documents de contexte :
- [docs/solid-vision.md](docs/solid-vision.md) : vision, marché, modèle économique (v2.0, à lire en premier pour le marketing)
- [docs/solid-reference.md](docs/solid-reference.md) : référence fonctionnelle et technique (v1.0)
- [docs/charte.md](docs/charte.md) : logo, couleurs, slogan, promesses à valider

## Structure
- `contenus/<segment>/<canal>/` : scripts, découpages et sous-titres
  - segments : `commerce` (PME commerciales), `distribution` (distributeurs, grossistes, livraison), `services` (prestataires), `multisites`, `_commun`
  - canaux : `tiktok`, `instagram`, `linkedin`, `youtube`
- `assets/` : logos, visuels (affiche, bandeau SOLID Attitude), musiques, polices
- `rendus/` : vidéos exportées (non versionnées)
- `docs/` : documents de référence du produit
- `references/` : fiches d'analyse des vidéos d'exemple
- `video/` : projet Remotion (motion design aux couleurs SOLID)
- `scripts/` : rendu rapide ffmpeg, génération de musique et bruitages originaux (`generer_audio.py`)
- `.claude/skills/` : skills Claude
  - `scenes-realistes` : découpage en scènes du quotidien des commerces, plan par plan
  - `tournage-smartphone` : plan de tournage au téléphone dans de vrais commerces
  - `prompts-video-ia` : prompts pour générateurs vidéo IA, cohérents et honnêtes
  - `motion-design-pro` : règles d'animation, son et vérification pour un rendu pro
  - `voix-off` : texte minuté, enregistrement ou voix de synthèse, intégration
  - `video-pro` : vidéo soignée avec Remotion (storyboard validé d'abord)
  - `video-rapide` : brouillon rapide en texte animé (ffmpeg)
  - `remotion-best-practices` : skill officiel Remotion

## Message de marque
**Gérez. Vendez. Suivez.**

Une technologie qui aide concrètement les clients dans leurs opérations quotidiennes. On vend une entreprise qui fonctionne mieux, pas « un ERP ».
