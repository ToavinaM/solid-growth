---
name: scenes-realistes
description: Transformer un message marketing SOLID en scènes réalistes du quotidien des commerces malgaches, plan par plan (cadrage, angle, mouvement, lumière, décor, durée), avant tournage ou génération IA.
---

# Scènes réalistes SOLID

Sortie : `contenus/<segment>/<canal>/<AAAA-MM-JJ>-<slug>/decoupage.md`. On ne filme ni ne génère rien ici : c'est l'étape de pensée.

## 1. Partir d'une douleur vécue
Lire `docs/solid-vision.md` (section 2) et choisir **une** douleur concrète : stock inconnu, cahier perdu, commande WhatsApp oubliée, livraison contestée, caisse qui ne tombe pas juste, patron qui doit être présent pour tout savoir.
Écrire la scène comme une mini-histoire : **situation → friction → déclic → résultat**. Le héros est le commerçant, pas le logiciel.

## 2. Décors et personnages crédibles à Madagascar
Puiser dans ce répertoire, sans caricature ni misérabilisme :
- **Lieux** : épicerie de quartier (« épicerie », étagères pleines, comptoir, cahier à spirale), quincaillerie, dépôt de grossiste (sacs de riz, cartons empilés, palettes), boutique de vêtements, pharmacie, magasin de pièces détachées, bureau d'une PME de distribution, petite camionnette ou moto de livraison, marché couvert.
- **Personnages** : gérante d'épicerie, patron de dépôt, magasinier, livreur à moto, comptable, commercial terrain, jeune employé au smartphone.
- **Objets signatures** : cahier de ventes, calculatrice, bons de livraison carbonés, téléphone avec WhatsApp ouvert, billets en ariary, carton de marchandise, tampon.
- **Langue à l'écran** : français ou malgache selon le canal ; prévoir les deux pour les textes affichés quand c'est pertinent.
- **Lumière** : lumière du jour par la devanture, néon de boutique ; éviter les intérieurs de bureau luxueux qui ne ressemblent pas à la cible.

## 3. Grammaire des plans
Pour chaque plan, remplir une ligne du tableau :

| # | Durée | Cadrage | Angle | Mouvement | Sujet / action | Décor | Son | Texte à l'écran |
|---|---|---|---|---|---|---|---|---|

- **Cadrages** : plan large (situer le lieu) · plan moyen (personne + geste) · gros plan (visage, émotion) · très gros plan / insert (mains sur le cahier, doigt sur l'écran, étiquette produit).
- **Angles** : hauteur d'yeux (proximité), plongée (submergé par le stock), contre-plongée (patron qui reprend le contrôle), par-dessus l'épaule (voir l'écran SOLID).
- **Mouvements** : fixe (calme), travelling lent (découvrir le dépôt), panoramique (suivre le livreur), caméra à l'épaule légère (urgence de la friction).
- **Règles** : accroche visuelle dans les 2 premières secondes (un geste ou un problème visible, pas un logo) ; 1 à 3 s par plan en format court ; alterner large → serré ; toujours un insert sur l'écran SOLID au moment du déclic ; terminer sur le visage soulagé puis le logo (scène Remotion).

## 4. Honnêteté
- Ne montrer à l'écran SOLID que des fonctions existantes ou présentées comme « bientôt » (voir `docs/charte.md`, section vigilance).
- Pas de faux témoignage : une personne filmée ou générée n'est jamais présentée comme une vraie cliente.

## 5. Suite
Proposer à Toavina la voie de production : tournage réel (skill `tournage-smartphone`), génération IA (skill `prompts-video-ia`) ou mixte. Puis montage et habillage avec le skill `video-pro`.
