# Référence : pub animée « MCB Juice » (MCB, YouTube)

- **Source :** https://youtu.be/L0ra_fW03CE (45 s, horizontal). Captures d'écran envoyées par Toavina : `mcb-juice/capture-*.png` (la vidéo n'est pas versionnée).
- **Analyse faite sur 3 captures seulement**, faute d'accès à la vidéo : rythme et son non analysés.

## Ce qu'on observe
- **Fonds** : aplats pastel unis qui changent à chaque plan (lavande, vert menthe, cyan), avec une grande tache organique d'une autre couleur derrière le sujet.
- **Personnage** : silhouette longiligne au trait fin, remplie de blanc, très expressive par la posture (mains sur les hanches, bras qui pointent, s'appuie sur le téléphone).
- **Téléphone** : dessiné au trait (contour fin, encoche), avec de **vraies captures de l'app** à l'intérieur.
- **Typo** : gros titres en capitales grasses bleu marine, sous-titres en gras plus petits, alignés à gauche.
- **Procédés** : un stylo géant qui « remplit » l'écran, bulles de dialogue courtes (« Alalila! »), traits de mouvement en pointillés.

## Repris pour SOLID
Fonds pastel + tache, personnage au trait blanc, téléphone au trait avec écrans SOLID, titres marine en capitales (Inter ExtraBold), bulles, stylo qui entoure l'information clé. Ajout : boutiques malgaches dessinées et traits de craie du bandeau SOLID Attitude.

## Laissé de côté
Le personnage à chignon, les textes, la musique et tout élément de la marque MCB. Le personnage SOLID a cheveux courts marine et ses propres poses.

Implémentation : `video/src/crayon/` (`style-trait.tsx`, `personnage.ts`, `TraitBoutiques.tsx`).
