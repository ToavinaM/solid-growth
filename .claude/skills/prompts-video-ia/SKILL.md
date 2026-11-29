---
name: prompts-video-ia
description: Traduire un découpage de scènes SOLID en prompts pour générateurs vidéo et image IA (Veo, Kling, Runway, Sora, Midjourney…), avec cohérence des personnages et des lieux et des garde-fous éthiques.
---

# Prompts vidéo IA

Entrée : un `decoupage.md` (skill `scenes-realistes`). Sortie : `prompts-ia.md` dans le même dossier. Claude écrit les prompts ; Toavina les lance dans l'outil de son choix (compte requis) et dépose les clips obtenus pour le montage.

## 1. Fiche de cohérence (en tête du fichier)
Définir une fois et recopier mot pour mot dans chaque prompt :
- **Personnage** : âge, morphologie, coiffure, tenue précise et couleurs (ex. « Malagasy woman in her 40s, short black hair tied back, green cotton blouse, small gold earrings »).
- **Lieu** : décor, matériaux, lumière (ex. « small neighbourhood grocery shop in Antananarivo, wooden shelves full of rice bags and soap, hand-painted sign, daylight from the street »).
- **Style** : « realistic, handheld smartphone documentary look, natural colours, 35mm, shallow depth of field ».
Si l'outil le permet, générer d'abord une image de référence du personnage et l'utiliser comme image de départ pour tous les plans.

## 2. Un prompt par plan
Structure (en anglais, les modèles y répondent mieux) :
`[cadrage + angle], [personnage], [action précise et lente], [lieu], [lumière], [mouvement de caméra], [style], [durée] seconds, vertical 9:16`
Ajouter un prompt négatif quand l'outil l'accepte : `no text, no logos, no distorted hands, no extra fingers, no watermark`.

## 3. Limites à anticiper
- Les IA écrivent mal le texte et les écrans : ne jamais leur demander l'interface SOLID. Générer le plan avec un écran vide ou flou, puis incruster la vraie capture dans Remotion.
- Garder les actions simples (une action par plan, 4 à 8 s) ; prévoir 2 ou 3 générations par plan.
- Vérifier chaque clip : mains, visages, billets, plaques, cohérence de la tenue.

## 4. Garde-fous
- Une personne générée n'est jamais présentée comme une vraie cliente ni utilisée pour un témoignage.
- Ne pas imiter une personne réelle, une marque ou un commerce existant reconnaissable.
- Respecter les conditions d'utilisation commerciale de l'outil choisi.
- Mentionner le contenu généré par IA quand la plateforme l'exige (TikTok, Meta, YouTube ont des étiquettes dédiées).
