---
name: video-rapide
description: Produire rapidement une vidéo courte marketing pour Solid (script, découpage en scènes, sous-titres, montage ffmpeg) à partir d'un sujet, d'un secteur et d'un canal.
---

# Vidéo rapide Solid

Pour un brouillon en quelques minutes. Pour une vidéo à publier, utiliser le skill `video-pro` (Remotion).

Entrées à demander si absentes : **sujet**, **segment** (commerce, distribution, services, multisites, _commun), **canal** (tiktok, instagram, linkedin, youtube), **durée** (15, 30 ou 60 s).

Travailler dans `contenus/<segment>/<canal>/<AAAA-MM-JJ>-<slug>/`.

Avant d'écrire, lire `docs/charte.md` (couleurs, logo, slogan, promesses à valider), ainsi que `docs/solid-vision.md` (problème client, proposition de valeur) et `docs/solid-reference.md` pour les modules et le contexte malgache (connexion instable, smartphones, Excel et cahiers). Ne jamais promettre une fonctionnalité que ce document marque comme « à étudier » ou « à spécifier ».

## Étapes
1. **script.md** : accroche en 3 s, problème, solution Solid, appel à l'action. En français, phrases courtes, ton direct.
2. **scenes.json** : liste de scènes `{ "n", "duree_s", "texte_ecran", "voix_off", "visuel" }`. La somme des durées égale la durée cible.
3. **sous-titres.srt** : généré depuis `voix_off` et les durées des scènes, 42 caractères max par ligne.
4. **montage** : sans clips fournis, rendre une vidéo texte animée avec `python3 scripts/render_scenes.py <dossier>` (lit `scenes.json`, écrit `sous-titres.srt` et `rendus/<dossier>.mp4`, place `assets/logos/logo.png` s'il existe). Avec des clips : si des clips ou images sont fournis, assembler avec ffmpeg, format 1080x1920 (vertical) sauf YouTube/LinkedIn en 1920x1080 :
   ```bash
   ffmpeg -f concat -safe 0 -i liste.txt -vf "scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2,subtitles=sous-titres.srt" -c:a aac rendus/<slug>.mp4
   ```
   Pour des animations de texte plus riches, proposer Remotion.
5. Résumer à l'utilisateur ce qui a été créé et ce qu'il reste à fournir (clips, voix off).
