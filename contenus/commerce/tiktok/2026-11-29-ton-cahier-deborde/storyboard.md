# « Ton cahier déborde ? » : vidéo 1 (Remotion)

- **Composition :** `video/` → `Trait-boutiques` (code : `video/src/crayon/TraitBoutiques.tsx`)
- **Format :** vertical 1080x1920, 25 s, sans son (ajouter une musique libre de droits sur TikTok/Instagram)
- **Style :** trait fin + aplats pastel + gros titres marine + bulles + stylo (réf. `references/mcb-juice.md`), craie blanche de SOLID Attitude en fin
- **Objectif :** recruter des boutiques pilotes
- **Rendu :** `cd video && npx remotion render src/index.ts Trait-boutiques ../rendus/2026-11-29-ton-cahier-deborde.mp4`

| # | Durée | Fond | Titre | Image | Bulle / détail |
|---|---|---|---|---|---|
| 1 | 3,8 s | lavande + tache menthe | TON CAHIER DÉBORDE ? | personnage mains sur les hanches, cahier griffonné « ?! » | « Il reste combien de riz ?! » |
| 2 | 3,7 s | menthe + tache cyan | CHAQUE KILO COMPTE. | poissonnerie tracée au trait | « Hier, j'ai vendu combien ? » |
| 3 | 5,5 s | cyan + tache lavande | UNE VENTE. LE STOCK SUIT. | personnage qui montre le téléphone ; écran SOLID « Nouvelle vente » qui se remplit puis se valide | le stylo entoure « Stock mis à jour » |
| 4 | 5,3 s | lavande | SOLID S'ADAPTE À TON COMMERCE. | 3 vignettes : épicerie, poissonnerie, quincaillerie | badges « Vente enregistrée ✓ », « Stock à jour ✓ », « Commande notée ✓ » |
| 5 | 4,3 s | menthe + tache cyan | TES CHIFFRES, PARTOUT. | personnage qui salue ; tableau de bord SOLID (ventes du jour, stock bas, 2 boutiques) | « Trop facile ! » |
| 6 | 5 s | lavande + craie | — | logo, « Gérez. Vendez. Suivez. » | « On cherche nos premières boutiques pilotes. Écris-nous en message privé. » + « Avançons ensemble » |

## À valider
- Les écrans sont des maquettes avec des chiffres fictifs. Si l'app réelle est différente, remplacer par de vraies captures (`video/src/crayon/ecrans.tsx`).
- « Stock bas » et le suivi de plusieurs boutiques s'appuient sur le doc de référence (seuils d'alerte, multisites) : à retirer si ce n'est pas prêt pour les pilotes.
