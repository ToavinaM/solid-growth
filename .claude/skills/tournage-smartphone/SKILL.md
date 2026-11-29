---
name: tournage-smartphone
description: Transformer un découpage de scènes SOLID en plan de tournage au smartphone dans de vrais commerces (liste de plans, matériel, réglages, son, autorisations).
---

# Tournage au smartphone

Entrée : un `decoupage.md` (skill `scenes-realistes`). Sortie : `plan-de-tournage.md` dans le même dossier, à lire sur téléphone le jour du tournage.

## Contenu du plan de tournage
1. **Lieu et horaire** : préférer les heures creuses du commerce et la lumière du matin ou de fin d'après-midi.
2. **Liste de plans à cocher**, regroupés par lieu (et non dans l'ordre du montage) pour gagner du temps. Pour chaque plan : numéro, cadrage, action, durée à filmer (toujours 3 s de plus que la durée au montage), nombre de prises.
3. **Personnes** : qui joue quoi, tenue, accessoires (cahier, bons, téléphone).
4. **Autorisations** : faire signer le modèle ci-dessous au commerçant et à chaque personne filmée.

## Matériel minimal
Smartphone récent, objectif nettoyé · petit trépied ou appui · micro-cravate filaire ou sans fil si quelqu'un parle · batterie externe · mode avion (pas d'appel pendant une prise).

## Réglages
- Vertical 1080x1920 pour TikTok/Reels, horizontal 1920x1080 pour YouTube/LinkedIn ; ne pas mélanger dans un même projet.
- 30 images/s (50 ou 60 pour les ralentis), 1080p ; bloquer l'exposition et la mise au point (appui long sur l'écran).
- Pas de zoom numérique : se rapprocher.
- Filmer un écran : luminosité de l'écran à fond, pas de reflet, ou mieux, faire une capture vidéo de l'écran et l'insérer au montage.
- Son : couper ventilateurs et musique de la boutique pendant les dialogues ; enregistrer 20 s de son d'ambiance seul.

## Modèle d'autorisation (à adapter)
> Je soussigné(e) ……, autorise SOLID à filmer et diffuser mon image / mon commerce …… dans des vidéos promotionnelles sur les réseaux sociaux et le site de SOLID, sans limitation de durée, à titre gratuit. Je peux demander le retrait des vidéos à tout moment. Fait à …… le …… Signature :

Ce modèle n'est pas un avis juridique : le faire relire si la diffusion devient payante (publicité sponsorisée).

## Après le tournage
Ranger les rushes hors git (ex. dossier partagé ou disque), noter dans `plan-de-tournage.md` les meilleures prises (nom de fichier + minutage), puis monter avec le skill `video-pro`.
