# SOLID — Document de référence stratégique, fonctionnel et technique

- **Version :** 1.0
- **Date :** Novembre 2026
- **Nature du document :** Contexte projet + cahier de réflexion stratégique + demande d'audit indépendant
- **Destinataire :** Claude (Anthropic)
- **Projet :** SOLID — ERP / SaaS de gestion d'entreprise
- **Marché initial envisagé :** Madagascar
- **Fondateur :** Toavina Ranarilala
- **Statut :** Projet personnel en développement

> ⚠️ Document reçu tronqué au milieu de la section 10 (« Chaque entreprise doit disposer… »). La suite reste à ajouter.

---

## 1. Instructions à Claude

Tu es sollicité pour devenir un deuxième conseiller stratégique et technique sur le projet SOLID.

Tu dois considérer ce document comme le contexte de référence du projet. Il rassemble les informations accumulées lors de plusieurs discussions et réflexions.

Ton rôle ne consiste pas à simplement approuver les choix effectués.

Je veux que tu sois critique, exigeant et indépendant.

### Ce que j'attends de toi

- Identifier les mauvaises décisions architecturales avant qu'elles ne deviennent coûteuses.
- Contredire les choix qui ne sont pas pertinents.
- Évaluer la viabilité économique du projet.
- Examiner les coûts de développement, d'hébergement, de maintenance et de support.
- Anticiper les problèmes liés à la croissance du nombre de clients.
- Évaluer la pertinence du modèle SaaS sur le marché malgache.
- Proposer des alternatives lorsqu'elles sont objectivement meilleures.
- Privilégier la simplicité et la maintenabilité plutôt que la complexité technique.
- Réfléchir à la pérennité du produit sur 5 à 10 ans.

**Règle importante :** distingue toujours les faits connus, les décisions prises, les hypothèses et les recommandations. Ne présente pas une supposition comme une réalité.

Lorsque tu avances une recommandation technique, financière ou juridique, appuie-la autant que possible sur des sources fiables et récentes.

Je souhaite que tu considères SOLID comme une future entreprise logicielle, et non comme un simple projet de développement personnel.

---

## 2. Présentation générale

### 2.1. Qu'est-ce que SOLID ?

SOLID est un projet personnel de création d'une plateforme de gestion d'entreprise de type ERP, pensée initialement pour les réalités opérationnelles des entreprises malgaches.

L'objectif est de construire une solution centralisée permettant aux entreprises de gérer leurs activités quotidiennes :

- Ventes et clients.
- Stocks et approvisionnements.
- Livraisons et logistique.
- Finances et trésorerie.
- Ressources humaines.
- Administration et configuration.

Le projet ne doit pas être limité à un ERP traditionnel.

La vision est de créer une plateforme modulaire, évolutive et configurable, dans laquelle une entreprise peut activer uniquement les fonctionnalités dont elle a besoin.

À terme, SOLID doit pouvoir évoluer vers une véritable plateforme SaaS, avec plusieurs entreprises clientes, plusieurs utilisateurs, différents niveaux d'abonnement et des modules métier indépendants.

### 2.2. Vision à long terme

Construire un écosystème logiciel capable de devenir un outil de gestion quotidien pour les PME et entreprises malgaches.

Les ambitions sont les suivantes :

1. Simplifier la gestion des entreprises.
2. Réduire les opérations manuelles et les erreurs humaines.
3. Centraliser les informations métier.
4. Permettre le travail même lorsque la connexion Internet est indisponible.
5. Automatiser progressivement les processus.
6. Introduire l'intelligence artificielle dans les opérations quotidiennes.
7. Construire un produit commercialisable et maintenable sur le long terme.

Une ambition importante est de permettre à des entreprises ayant des moyens techniques limités d'utiliser un système de gestion moderne.

### 2.3. Positionnement de marque

Quelques pistes de branding ont été explorées :

- SOLID
- Solid Mind
- Solid.mg

L'orientation envisagée est celle d'un service numérique moderne, fiable et accessible.

Le nom SOLID doit évoquer la stabilité, la confiance et la solidité des opérations d'une entreprise.

La communication ne doit pas nécessairement présenter SOLID comme un simple ERP. L'idée est de vendre une solution qui aide les entreprises à mieux fonctionner.

Une dimension importante de la vision est :

> Une technologie qui aide concrètement les clients dans leurs opérations quotidiennes.

Le positionnement définitif, la charte graphique et la stratégie commerciale restent à formaliser.

---

## 3. Problème à résoudre et marché cible

### 3.1. Contexte malgache

Le projet est pensé en tenant compte des contraintes du marché malgache :

- Connexion Internet parfois instable.
- Utilisation importante des smartphones.
- Entreprises fonctionnant encore avec Excel, des cahiers ou plusieurs outils non connectés.
- Difficultés à obtenir une vision centralisée des opérations.
- Budget informatique parfois limité.
- Besoin d'accompagnement et de formation.
- Difficultés de maintenance informatique dans certaines entreprises.
- Besoin de solutions adaptées aux méthodes de travail locales.

Ces éléments constituent des hypothèses de marché à valider par des enquêtes auprès de véritables entreprises.

### 3.2. Clientèle potentielle

Les segments à étudier sont :

| Segment | Besoins potentiels |
|---|---|
| PME commerciales | Vente, stock, caisse, clients |
| Distributeurs | Commandes, stock, livraison |
| Grossistes | Gestion de produits, dépôts, clients |
| Entreprises de distribution | Tournées, livreurs, preuves de livraison |
| Prestataires de services | Devis, commandes, factures, paiements |
| Entreprises multisites | Centralisation et suivi des magasins |

Le marché prioritaire n'est pas encore définitivement arrêté.

Il serait probablement risqué de vouloir commercialiser simultanément tous les modules à tous les secteurs.

Une spécialisation initiale sur un segment présentant un problème opérationnel fort pourrait être plus efficace.

### 3.3. Questions de marché à vérifier

Claude devra notamment étudier :

- Quels ERP sont déjà utilisés à Madagascar ?
- Quels sont leurs tarifs ?
- Quelles fonctionnalités sont réellement demandées ?
- Les PME acceptent-elles un abonnement mensuel ?
- Quel est le budget informatique moyen de la clientèle cible ?
- Quel niveau de support attendent-elles ?
- Les clients préfèrent-ils une installation locale ou une solution cloud ?
- Quelle est la valeur commerciale réelle du mode offline ?
- Quels secteurs ont le plus besoin d'une gestion des livraisons ?

Ne pas supposer que le marché est prêt à payer uniquement parce qu'il existe un besoin.

---

## 4. Philosophie produit

Trois principes structurent la conception de SOLID.

### 4.1. Modularité

SOLID doit être composé d'un noyau commun et de modules métier.

L'objectif est de pouvoir faire évoluer un module sans devoir reconstruire toute l'application.

Exemple : une entreprise qui souhaite uniquement gérer ses ventes et ses stocks ne devrait pas être obligée d'utiliser les ressources humaines ou la livraison.

À terme, l'ambition est de permettre une logique proche des packages installables :

- Module Vente.
- Module Stock.
- Module Livraison.
- Module Finance.
- Module RH.

Cette modularité doit être réelle, et pas simplement une séparation visuelle dans le menu.

Il faut réfléchir aux dépendances entre modules, à leur installation, à leur activation, à leurs migrations et à leurs mises à jour.

### 4.2. CORE réutilisable

Le CORE doit fournir les mécanismes communs aux différents modules.

Parmi les capacités déjà envisagées ou développées :

- Gestion générique des utilisateurs et des accès.
- Gestion des menus dynamiques.
- Gestion des états génériques.
- Gestion des opérations CRUD.
- Gestion des API.
- Gestion des migrations.
- Gestion des pièces jointes.
- Génération de listes, fiches et formulaires.
- Filtres et recherche.
- Import et export.
- Gestion des paramètres.
- Composants d'interface réutilisables.

L'objectif est d'éviter de réimplémenter les mêmes mécanismes dans chaque module.

**Attention :** un CORE trop générique peut devenir plus complexe que les fonctionnalités métier qu'il est censé simplifier.

Il faudra déterminer ce qui doit réellement être commun et ce qui doit rester spécifique à chaque métier.

### 4.3. Offline-first

C'est l'un des choix structurants de SOLID.

Le projet vise des utilisateurs qui peuvent travailler dans des environnements où la connexion Internet n'est pas toujours disponible.

Le système doit permettre certaines opérations localement, puis synchroniser les données avec le serveur central lorsque la connexion revient.

Ce n'est pas simplement une application web avec un cache.

Il faut concevoir une véritable stratégie de synchronisation.

---

## 5. Architecture technique actuelle

### 5.1. Technologies utilisées

La stack de développement actuellement retenue est :

| Couche | Technologie |
|---|---|
| Frontend | React |
| Backend | NestJS |
| ORM | TypeORM |
| Communication HTTP | Axios |
| Base de données | À formaliser dans la documentation d'architecture |
| Gestion des changements DB | Migrations TypeORM |
| API | Architecture API centralisée |
| Interface | Composants dynamiques et réutilisables |

Cette stack correspond aux informations connues du projet. Elle ne doit pas être considérée comme une validation définitive de son adéquation à long terme.

### 5.2. Architecture logique envisagée

La structure conceptuelle souhaitée :

```
SOLID PLATFORM
│
├── CORE
│   ├── Authentication
│   ├── Authorization
│   ├── Users
│   ├── Organizations
│   ├── Dynamic Menu
│   ├── CRUD Engine
│   ├── Form Engine
│   ├── List Engine
│   ├── API Management
│   ├── Attachments
│   ├── Workflow / States
│   ├── Import / Export
│   └── Configuration
│
├── BUSINESS MODULES
│   ├── Vente
│   ├── Livraison
│   ├── Stock
│   ├── Finance
│   └── RH
│
├── SYNCHRONIZATION
│   ├── Local Database
│   ├── Sync Queue
│   ├── Conflict Management
│   ├── Retry Mechanism
│   └── Central Database
│
├── AI / AUTOMATION
│   ├── Intelligent Assistant
│   ├── Business Automation
│   └── External Integrations
│
└── ADMINISTRATION
    ├── Organizations
    ├── Users
    ├── Roles
    ├── Permissions
    ├── Modules
    └── Settings
```

Ce schéma représente une vision logique, pas nécessairement la structure physique actuelle du code.

### 5.3. Génération dynamique des interfaces

Une orientation importante consiste à générer une partie des interfaces à partir de configurations.

L'idée est de pouvoir définir :

- Les champs d'un formulaire.
- Les colonnes d'une liste.
- Les filtres disponibles.
- Les actions possibles.
- Les relations entre les données.
- Les règles de validation.
- Les états d'un objet métier.
- Les menus accessibles.

Le système doit pouvoir réutiliser des composants génériques pour produire les écrans.

Exemple : un module Vente peut déclarer une ressource Clients. Le CORE fournit les mécanismes nécessaires pour afficher :

- Une liste de clients.
- Une fiche client.
- Un formulaire de création.
- Un formulaire de modification.
- Des filtres.
- Des opérations d'import/export.

Le but est de limiter le code répétitif.

Cependant, toutes les interfaces ne doivent pas obligatoirement être dynamiques. Les interfaces métier complexes doivent pouvoir utiliser des composants spécifiques.

**Question stratégique :** jusqu'où faut-il pousser la génération dynamique avant que le système devienne difficile à maintenir ?

### 5.4. Migrations et configuration

Les migrations jouent un rôle important dans l'évolution des modules.

L'objectif est de pouvoir installer et faire évoluer les modules sans compromettre les données des autres modules.

Points à examiner :

- Versionnement des modules.
- Dépendances entre modules.
- Migrations ascendantes et descendantes.
- Compatibilité entre versions.
- Gestion des installations partielles.
- Mise à jour sans perte de données.
- Gestion des configurations propres à chaque entreprise.

Il faut notamment éviter qu'une migration d'un module casse le fonctionnement de l'ensemble de la plateforme.

---

## 6. Fonctionnalités métier

Les fonctionnalités ci-dessous représentent le périmètre fonctionnel discuté. Elles ne signifient pas que tous les écrans et workflows sont déjà terminés.

### 6.1. Module VENTE

Objectif : gérer le cycle commercial.

Fonctionnalités envisagées :

- Clients.
- Produits.
- Vente directe.
- Ventes.
- Historique des ventes.
- Gestion des commandes selon le workflow retenu.
- Suivi des opérations commerciales.

Exemples de relations :

```
Client
  └── Ventes
       ├── Lignes de vente
       │    ├── Produits
       │    └── Quantités
       └── Paiements
```

Points à clarifier :

- Gestion des prix.
- Remises.
- Taxes.
- Retours.
- Annulations.
- Facturation.
- Gestion des créances.
- Gestion des différents dépôts.

### 6.2. Module LIVRAISON

Ce module est particulièrement intéressant pour le marché de la distribution.

Il doit permettre de suivre les opérations de livraison depuis la préparation jusqu'à la réception.

Fonctionnalités envisagées :

- Livraisons.
- Bons de livraison (BL).
- Tournées.
- Missions.
- Preuves de livraison.
- Incidents.
- Gestion des chauffeurs.
- Suivi des documents associés.

Le système doit notamment pouvoir prendre en charge les bons de commande et bons de livraison, ainsi que les reçus ou confirmations du chauffeur.

Workflow conceptuel :

```
Commande
   |
   v
Préparation
   |
   v
Bon de livraison
   |
   v
Affectation à une tournée
   |
   v
Mission du chauffeur
   |
   v
Livraison
   |
   +----> Réception confirmée
   |
   +----> Livraison partielle
   |
   +----> Incident
   |
   v
Preuve de livraison
   |
   v
Mise à jour du statut
```

Les preuves peuvent éventuellement inclure des documents ou des photos.

Les fonctionnalités exactes de géolocalisation, de signature et de suivi en temps réel restent à spécifier.

### 6.3. Module STOCK

Objectif : assurer la gestion des stocks et des mouvements.

Le module doit être lié aux ventes et aux livraisons.

Points fonctionnels à concevoir :

- Produits.
- Dépôts et magasins.
- Entrées.
- Sorties.
- Transferts.
- Ajustements.
- Inventaires.
- Historique des mouvements.
- Seuils d'alerte.
- Traçabilité.

Il faut distinguer le stock théorique, le stock disponible et le stock réservé.

La gestion de plusieurs magasins et dépôts est importante dans la vision du produit.

### 6.4. Module FINANCE

Le module Finance doit offrir une vision des mouvements financiers de l'entreprise.

Fonctionnalités déjà envisagées :

- Dashboard financier.
- Tiers.
- Produits et services.
- Caisses.
- Paiements.
- Suivi des opérations financières.

Des fonctionnalités complémentaires sont à étudier :

- Dépenses.
- Recettes.
- Créances.
- Dettes.
- Rapprochement.
- Journaux.
- Rapports.
- Exports comptables.

**Attention :** un module de trésorerie opérationnelle n'est pas automatiquement un logiciel de comptabilité générale.

Il faudra décider si SOLID doit devenir un outil comptable complet ou s'intégrer à des solutions comptables existantes.

### 6.5. Module RH

Module envisagé pour la gestion des ressources humaines.

Son périmètre n'est pas encore suffisamment détaillé.

Les fonctionnalités possibles à étudier :

- Employés.
- Services.
- Fonctions.
- Affectations.
- Présences.
- Congés.
- Avances.
- Rémunérations.
- Documents RH.

Il faudra éviter de développer un système de paie complexe avant d'avoir validé les besoins et les obligations réglementaires locales.

### 6.6. Administration

Fonctionnalités envisagées :

- Gestion des menus.
- Configuration.
- Gestion des devises.
- Utilisateurs.
- Permissions.
- Paramètres de l'entreprise.
- Activation des modules.

L'administration devra permettre une configuration adaptée à chaque entreprise.

---

## 7. Expérience utilisateur et mobilité

La mobilité est une dimension importante de SOLID.

L'objectif est de permettre aux employés de travailler sur le terrain sans dépendre constamment du serveur central.

Une approche de génération dynamique des formulaires et actions mobiles a été envisagée.

Le principe est de réutiliser autant que possible les définitions métier et les mécanismes communs.

L'inspiration fonctionnelle est une logique proche de Moodle : des fonctionnalités peuvent être configurées et exposées selon les besoins.

Exemples d'utilisation :

- Un commercial consulte ses clients.
- Un chauffeur consulte ses missions.
- Un magasinier enregistre une sortie de stock.
- Un employé confirme une livraison.
- Un responsable consulte ses opérations.

Les interfaces doivent être adaptées au rôle et au contexte de l'utilisateur.

Il faut toutefois distinguer les besoins d'une interface mobile terrain et ceux d'une interface d'administration desktop.

---

## 8. Synchronisation offline-first

C'est l'un des risques techniques les plus importants du projet.

Le fonctionnement attendu :

```
          UTILISATEUR
               |
               v
        APPLICATION LOCALE
               |
               v
        BASE LOCALE
               |
               v
          SYNC QUEUE
               |
        Internet disponible ?
           /       \
         NON       OUI
          |         |
       Attente     API
                    |
                    v
              SERVEUR CENTRAL
                    |
                    v
              BASE CENTRALE
```

La synchronisation doit être conçue pour résister aux interruptions réseau.

Problèmes à traiter :

1. Répétition d'une même opération.
2. Synchronisation partielle.
3. Conflits de modification.
4. Suppression d'une donnée pendant une période hors ligne.
5. Ordre des opérations.
6. Reprise après interruption.
7. Données modifiées simultanément sur plusieurs appareils.
8. Gestion des identifiants locaux et centraux.
9. Traçabilité des opérations.
10. Gestion des erreurs définitives.

Les mécanismes à étudier :

- Identifiants UUID.
- Idempotency keys.
- Outbox pattern.
- Journal des changements.
- Versionnement des enregistrements.
- Stratégies de résolution de conflits.
- Retry avec backoff exponentiel.
- Synchronisation incrémentale.
- Observabilité des synchronisations.

Un point particulièrement important : il ne faut pas appliquer aveuglément une stratégie Last Write Wins à toutes les données.

Par exemple, deux ventes réalisées hors ligne ne doivent jamais écraser les opérations l'une de l'autre.

Il faudra définir des règles métier adaptées à chaque type de donnée.

**Question prioritaire :** quelle architecture de synchronisation est suffisamment robuste pour fonctionner avec plusieurs appareils et plusieurs magasins, tout en restant raisonnable à développer et à maintenir ?

---

## 9. Intelligence artificielle et automatisation

L'IA constitue une opportunité de différenciation à long terme.

L'objectif n'est pas d'ajouter un chatbot simplement pour suivre une tendance.

L'IA doit faciliter les opérations métier.

Exemples envisagés :

- Interroger les stocks en langage naturel.
- Consulter les ventes.
- Résumer les performances d'un magasin.
- Identifier les anomalies.
- Lire des factures.
- Extraire les informations de documents.
- Préparer des livraisons.
- Automatiser des confirmations.
- Aider à la prise de décision.

Exemple d'un assistant. Un responsable demande :

> « Quels produits sont presque en rupture dans le magasin d'Antananarivo ? »

L'assistant interroge les données autorisées et retourne une réponse compréhensible.

Autre exemple : un agent reçoit une demande de livraison via WhatsApp. Un système automatisé peut analyser la demande, vérifier les informations et proposer une opération dans SOLID.

Cependant, les actions sensibles doivent être contrôlées.

L'IA ne doit pas être autorisée à modifier librement des données financières ou à annuler des commandes sans mécanisme d'autorisation.

Pistes techniques à étudier :

- API LLM.
- RAG sur les données métier.
- Function calling / outils.
- Automatisation via n8n.
- Intégration WhatsApp.
- Journalisation des actions.
- Validation humaine.

Il faudra aussi évaluer le coût de chaque requête IA et prévoir une architecture permettant de limiter les dépenses.

---

## 10. Modèle SaaS et multi-tenant

C'est un sujet stratégique qui doit être traité avant une commercialisation à grande échelle.

La vision est de proposer SOLID à plusieurs entreprises clientes.

Chaque entreprise doit disposer…

> _(suite du document à ajouter)_
