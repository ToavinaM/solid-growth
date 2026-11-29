---
name: motion-design-pro
description: Rendre une vidéo Remotion SOLID plus professionnelle : principes d'animation, caméra, personnage vivant, typographie animée, transitions, logo animé et habillage sonore synchronisé.
---

# Motion design pro (SOLID)

À appliquer à toute vidéo du skill `video-pro`. Composants prêts dans `video/src/crayon/` : `anim-pro.tsx` (Perso, Etincelles, Vitesse, LogoAnime, BadgeStore) et `style-trait.tsx` (Fond, Titre avec `surligne`, Bulle, StyloTrace, Craie, Manuscrit). Exemple complet : `TraitBoutiques.tsx`.

## Les 8 règles qui font « pro »
1. **Rien n'est figé** : chaque plan a au moins un mouvement lent de fond (zoom caméra 1 → 1,04-1,06, tache qui tourne) en plus des entrées.
2. **Anticipation et rebond** : les entrées utilisent `spring` ; objets « vivants » (bulles, badges, logo) avec `damping` 9-14 (léger rebond), éléments d'interface avec `damping` 200 (sans rebond).
3. **Décalage (overlap)** : jamais deux éléments qui entrent sur la même image ; 5 à 8 images d'écart (titre → dessin → téléphone → bulle).
4. **Personnage vivant** : toujours via `<Perso>` (respiration, balancement, saut d'entrée). Changer de pose entre les scènes.
5. **Typo animée** : titres ligne par ligne, mot-clé surligné au marqueur (`surligne`), slogan mot par mot.
6. **Récompense visuelle** : à chaque action réussie (vente, livraison), `Etincelles` + son « ding ».
7. **Transitions motivées** : glissement dans le sens du récit (droite ou bas), fondu seulement vers la fin. Pas de `motionBlur` sur les transitions : dans cet environnement il rend des images blanches.
8. **Lisibilité d'abord** : un message par scène, titres ≥ 90 px en 1080 de large, zone sûre (rien d'important au-dessus de 190 px ni sous 1630 px en vertical).

## Son (indispensable)
- Musique : pistes pro libres de droits dans `assets/musiques/mixkit/` (licence dans `LICENCE.md`), par défaut `mixkit-corporate-124.mp3`. Secours : `assets/musiques/solid-pop.wav` (générée par `python3 scripts/generer_audio.py <durée_s> <bpm>`).
- Pour comparer des musiques sans refaire le rendu : rendre avec `--props='{"musique":false}'`, puis mixer chaque piste avec ffmpeg (`loudnorm=I=-18` sur la musique, `amix`, `loudnorm=I=-14` au final). Volume 0,5, fondu d'entrée de 10 images et de sortie de 45 images. Si une voix off est présente, baisser la musique à 0,15-0,2 pendant qu'elle parle.
- Bruitages `assets/sons/` : `whoosh` (début de chaque scène / transition), `pop` (bulle, badge), `clic` (bouton, ligne qui s'ajoute), `ding` (succès), `griffonnage` (stylo, crayon). Les placer avec `<Sequence from={n}><Audio …/></Sequence>` à l'image exacte de l'action visuelle.
- Musique commerciale : uniquement des pistes libres de droits pour usage commercial, ou la bibliothèque musicale de TikTok/Instagram ajoutée au moment de publier.

## Logo
Toujours `LogoAnime` (symbole vectoriel `assets/logos/icone.svg` qui s'assemble, puis nom dévoilé). Jamais de logo déformé ni posé sur un fond vert ou bleu ciel.

## Vérification avant livraison
1. Rendre 5 à 7 images clés (`npx remotion still … --frame=N --scale=0.3`) et les regarder.
2. Rendre la vidéo, puis la réencoder pour les téléphones :
   `ffmpeg -i in.mp4 -c:v libx264 -profile:v main -pix_fmt yuv420p -crf 20 -c:a aac -b:a 160k -movflags +faststart out.mp4`
3. Vérifier le volume : `ffmpeg -i out.mp4 -af ebur128=framelog=quiet -f null -` → viser -14 LUFS environ.
