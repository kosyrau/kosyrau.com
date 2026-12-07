---
title: "Un MVP en six à douze semaines : périmètre, stack, quoi couper"
description: "Cadrer une première version qui sort en 6 à 12 semaines : ce qui entre, ce qu'on coupe, un plan semaine par semaine et les erreurs qui ajoutent des mois."
date: 2026-03-12
tags: [Développement, SaaS]
keywords: ["comment créer un MVP", "délai de développement d'un MVP", "périmètre d'un MVP", "coût de développement d'un MVP", "MVP SaaS", "produit minimum viable"]
cover: ./cover.webp
coverAlt: "Gravure d'une petite barque sur une cale de lancement, à côté de la membrure d'un plus grand navire"
---

Le plus sûr moyen de transformer une première version de 3 mois en une année de travail, c'est de ne rien laisser de côté. Cet article montre comment je cadre une première version qui sort en 6 à 12 semaines : ce qui entre, ce qui est coupé, à quoi sert chaque semaine et quelles erreurs ajoutent des mois.

## Un utilisateur, une tâche, un chemin vers le paiement

MVP signifie minimum viable product, produit minimum viable. Eric Ries, qui a popularisé le terme, [l'a défini en 2009](https://www.startuplessonslearned.com/2009/08/minimum-viable-product-guide.html) comme la version d'un nouveau produit qui permet à une équipe d'en apprendre le plus possible sur ses clients, preuves à l'appui, pour le moins d'effort.

En clair, un MVP est un test avec une caisse. Il existe pour répondre à une seule question : un type précis de personne paiera-t-il pour qu'une tâche précise soit faite ? Tout ce qui n'aide pas à répondre à cette question peut attendre.

Le périmètre d'une première version tient donc en une phrase à trois blancs :

> **Un utilisateur** peut **accomplir une tâche** et **la payer d'une seule façon**.

Pour [SubmitPilot](/fr/work/submitpilot), un service que j'ai construit, les deux premiers blancs donnent : une startup commande des inscriptions dans des annuaires, avec une description du produit adaptée à chacun, et reçoit un rapport. Il y a un utilisateur et une tâche. Tout ce que le produit pourrait faire d'autre est absent de la phrase, et c'est justement pour cela qu'on l'écrit.

La phrase fait l'essentiel des coupes à votre place. Une fonction qui sert un deuxième type d'utilisateur ne passe pas. Une fonction qui sert une deuxième tâche ne passe pas. Une deuxième façon de payer ne passe pas. Chacune peut être une bonne idée, et chacune a sa place sur une liste intitulée « plus tard ».

Si vous ne pouvez pas remplir les blancs, le travail du moment est de choisir, pas de construire. Dans mon framework en six étapes, les trois premières, Discover, Identify et Design, se passent avant la moindre ligne de code, et c'est à cette phrase qu'elles aboutissent.

## Ce qui entre et ce qui est coupé

Cinq choses figurent dans chaque première version que je cadre. Ce sont la fonction principale, la connexion, le paiement, les statistiques et une page d'administration.

La fonction principale, c'est la tâche de la phrase, qui fonctionne du début à la fin. La connexion permet au produit de se souvenir de qui est l'utilisateur. Le paiement est la preuve que la tâche vaut de l'argent. Les statistiques, ici, ce sont 3 à 5 événements enregistrés le long du chemin vers le paiement, assez pour voir où les gens s'arrêtent. La page d'administration est un écran simple où vous voyez les utilisateurs, les commandes et les erreurs sans demander à un développeur d'ouvrir la base de données.

La page d'administration est la première candidate à la coupe, et je la garde. [КадроВед AI](/fr/work/kadroved), un assistant RH que j'ai construit, a un panneau d'administration à côté de ses calculateurs et de sa génération de documents, parce qu'il faut bien que quelqu'un fasse tourner le produit après le lancement.

| Domaine | Dans la première version | Coupé jusqu'à ce qu'il y ait une raison |
| --- | --- | --- |
| Utilisateurs | Un seul type d'utilisateur | Équipes, rôles, droits d'accès |
| Connexion | Connexion par e-mail via un service prêt à l'emploi | Un système de connexion maison, la connexion unique pour toute l'entreprise |
| Fonction principale | La tâche unique, du début à la fin | La deuxième et la troisième tâche |
| Paiement | Un seul prix, une seule page de paiement hébergée | Formules, codes promo, logique de période d'essai |
| Statistiques | 3 à 5 événements sur le chemin vers le paiement | Tableaux de bord et rapports sur mesure |
| Administration | Une page simple : utilisateurs, commandes, erreurs | Un back-office complet |
| Plateformes | Une application web qui fonctionne aussi sur téléphone | Applications mobiles natives |
| Langues | Une seule | Traductions |
| Design | Un jeu de composants standard et propre | Un design system sur mesure, des animations |
| Intégrations | Celle sans laquelle la tâche ne peut pas se faire | Toutes les autres |

« Jusqu'à ce qu'il y ait une raison » a un sens précis. Une fonction coupée revient quand des utilisateurs payants la demandent, ou quand son absence bloque visiblement une vente. Une fonction qui ne manque qu'à vous reste sur la liste.

![Gravure d'un sécateur posé à côté d'un tas de branches coupées et d'un arbre taillé](./1.webp)

Couper est inconfortable, parce que chaque élément de droite était le préféré de quelqu'un. Il est utile de se rappeler que la colonne de droite est une file d'attente, dont l'ordre sera décidé plus tard par des gens qui ont payé.

### Un exemple avec des chiffres inventés

Prenons un produit inventé : un outil de réservation en ligne pour toiletteurs canins. La phrase est « le gérant d'un salon prend des réservations en ligne et paie un abonnement mensuel par carte ». La liste de souhaits complète du fondateur, estimée en jours de travail, ressemble à ceci.

Dans la première version :

- Agenda de réservation avec rappels par e-mail : 15 jours.
- Connexion : 2 jours.
- Paiement : 4 jours.
- Page d'administration : 4 jours.
- Statistiques : 1 jour.
- Tests avec de vrais utilisateurs, corrections et lancement : 9 jours.

Cela fait 15 + 2 + 4 + 4 + 1 + 9 = 35 jours, soit 35 ÷ 5 = 7 semaines.

Coupé :

- Application mobile : 30 jours.
- Comptes pour le personnel, avec rôles : 8 jours.
- Rappels par SMS : 5 jours.
- Une deuxième langue : 6 jours.
- Une connexion pour d'autres logiciels, appelée API : 7 jours.
- Rapports sur mesure : 8 jours.

Cela fait 30 + 8 + 5 + 6 + 7 + 8 = 64 jours, soit 12,8 semaines. La liste entière prendrait 35 + 64 = 99 jours, près de 20 semaines, et le fondateur saurait 13 semaines plus tard si les salons paient.

Le même exemple montre ce que le test cherche. Disons que la réalisation coûte 9 000 $, que l'abonnement est de 29 $ par mois et que l'hébergement coûte 40 $ par mois. Avec 30 salons payants, le produit rapporte 30 × 29 $ = 870 $, moins 40 $, soit 830 $ par mois, et la réalisation est rentabilisée en 9 000 ÷ 830 = 10,8 mois. Savoir si 30 salons paieront, c'est exactement ce que la première version doit établir.

## Le plan semaine par semaine

Mon Développement de produit IA dure de 6 à 12 semaines, avec un prix fixe convenu avant le début du travail. Les étapes sont les mêmes aux deux bouts de la fourchette. Une fonction principale plus difficile allonge le milieu.

| Réalisation en 6 semaines | Réalisation en 12 semaines | Ce qui se passe | Ce que vous voyez à la fin |
| --- | --- | --- | --- |
| Semaine 1 | Semaines 1-2 | La phrase de périmètre, le parcours de l'utilisateur sur papier, la liste des données à stocker, la partie la plus risquée nommée | Un périmètre d'une page et des écrans cliquables |
| Semaine 2 | Semaines 3-4 | La partie la plus risquée est construite en premier | La preuve que le point difficile fonctionne |
| Semaines 3-4 | Semaines 5-8 | La fonction principale du début à la fin, la connexion | Vous accomplissez la tâche vous-même sur une adresse de test |
| Semaine 5 | Semaines 9-10 | Paiement, page d'administration, statistiques | Un vrai paiement passe |
| Semaine 6 | Semaines 11-12 | 5 vrais utilisateurs, corrections, lancement, passation | Un produit en ligne, avec le code et les comptes à votre nom |

Deux choix de ce plan sont délibérés. La partie la plus risquée passe en premier, parce qu'un risque découvert en semaine 2 coûte une conversation, et le même risque découvert en semaine 10 coûte la date de lancement. Dans un produit d'IA, la partie la plus risquée est presque toujours la fonction d'IA elle-même : elle est donc testée sur des données réelles avant que quoi que ce soit ne soit construit autour.

![Gravure de cinq marches de pierre menant à une simple porte en bois](./2.webp)

Le second choix, c'est que vous voyez quelque chose qui fonctionne à la fin de chaque étape. Un plan qui ne montre rien avant la dernière semaine cache ses problèmes jusqu'à la dernière semaine.

## Le choix de la stack

La stack, c'est l'ensemble des technologies avec lesquelles un produit est construit. Pour une première version, je suis quatre règles, et aucune ne cite de marque.

**Répandue et bien documentée.** Après le dernier paiement, le code, les comptes et la documentation appartiennent au client : un autre développeur doit donc pouvoir reprendre le produit. Les outils répandus le permettent. Les outils rares vous lient à celui qui les a choisis.

**Le web d'abord.** Une application web qui fonctionne dans le navigateur d'un téléphone atteint tous les appareils avec un seul code. Les applications natives sont faites pour les tâches qui vivent sur l'appareil. [Dotwatt](/fr/work/dotwatt), mon application macOS, est native, écrite en Swift et SwiftUI, parce qu'elle gère la charge de la batterie sur les Mac Apple Silicon et qu'une page web ne peut pas faire cela.

**Louez ce qui n'est pas votre produit.** La connexion, le paiement, l'envoi d'e-mails et le stockage de fichiers sont des problèmes résolus, avec des services prêts à l'emploi. Avec la page de paiement hébergée d'un prestataire de paiement, les données de carte ne touchent jamais votre système. Les règles de taxe sur les ventes et de facturation diffèrent selon les pays : vérifiez les règles en vigueur ou interrogez un comptable avant la première vente.

![Gravure d'une caisse à outils de menuisier ouverte contenant un rabot, une scie et un maillet](./3.webp)

**Facile à quitter.** Le modèle d'IA est appelé par son API, et son nom figure dans un réglage : changer de fournisseur revient donc à changer la configuration. L'hébergement devrait être tout aussi facile à déplacer.

Les outils de programmation par IA raccourcissent la construction. Ils ne prennent pas les décisions de périmètre, comme je l'explique dans [le vibe coding pour les fondateurs](/fr/blog/vibe-coding-for-founders).

## Les erreurs qui ajoutent des mois

1. **Un deuxième type d'utilisateur.** « Et le personnel du salon peut aussi se connecter » double le nombre d'écrans et amène avec lui les droits d'accès.
2. **Le paiement laissé pour la fin.** Le chemin vers le paiement est ce que l'on teste. Le construire en dernier, c'est découvrir ses problèmes en dernier.
3. **Construire ce qui peut se louer.** Un système de connexion ou de facturation maison prend des semaines et ne teste rien de l'idée.
4. **Pas de décideur unique.** Quand chaque écran passe devant un comité, chaque semaine de travail attend une semaine d'avis.
5. **Ajouter sans retirer.** Une nouvelle idée en cours de réalisation remplace quelque chose de même taille, ou bien elle va sur la liste « plus tard ».
6. **Les finitions avant les utilisateurs.** Des semaines passées sur le détail visuel avant que 5 personnes aient essayé le produit sont des semaines passées sur des suppositions.
7. **La partie IA testée en dernier.** Si la fonction dépend d'un modèle, sa qualité sur des données réelles décide de tout, et elle doit être connue en semaine 2.

## Ce qu'une première version ne peut pas faire

Elle montre si certaines personnes paient. Elle ne montre pas la taille du marché, et elle n'amène pas les clients. Trouver les 10 premiers utilisateurs est un travail à part, et il commence avant la semaine 1.

Elle n'est pas construite pour 100 000 utilisateurs. Certaines parties seront réécrites quand le produit grandira, et c'est un signe de réussite, pas de mauvaise ingénierie.

![Gravure d'un étal de marché isolé, avec un auvent rayé et quelques cageots](./4.webp)

Certains produits ne se réduisent pas autant. Une place de marché a par nature deux types d'utilisateur. Un produit de santé ou de finance ajoute à la réalisation un travail de conformité, et demande un avis professionnel avant que le périmètre soit fixé. Tout ce qui comporte du matériel suit son propre calendrier.

Une fonction d'IA n'est par ailleurs jamais terminée au lancement. Ses réponses doivent être vérifiées sur des cas réels aussi longtemps que le produit vit.

## Une règle de décision

- **Construisez** quand vous pouvez écrire la phrase de périmètre, nommer 10 personnes qui ont le problème, et que vous avez parlé à au moins 5 d'entre elles.
- **Testez d'abord à moindre coût** quand la tâche peut être faite à la main derrière un formulaire, un tableur et un outil d'automatisation. Un mois de cela en apprend plus qu'un mois de construction. Ma comparaison de [n8n, Make et Zapier](/fr/blog/n8n-vs-make-vs-zapier) présente les outils.
- **Ne construisez pas encore** quand vous ne pouvez pas choisir entre deux utilisateurs ou deux tâches. Une heure passée sur ce choix coûte moins cher que n'importe quel code.

## Questions fréquentes

### Combien de temps faut-il pour construire un MVP ?

Pour un produit avec un utilisateur, une tâche et un chemin vers le paiement, 6 à 12 semaines est réaliste, et c'est la fourchette de mon propre service de réalisation. Quand une première version prend beaucoup plus longtemps, la cause est en général un périmètre qui a grossi, pas un code écrit lentement.

### Combien coûte un MVP ?

Mon Développement de produit IA commence à 9 000 $, et le prix est fixé avant le début du travail. Ailleurs, les offres varient beaucoup. Comparez donc ce qui est inclus : qui possède le code et les comptes après le dernier paiement, et si le paiement, les statistiques et une page d'administration font partie du périmètre.

### Quelles fonctions un MVP doit-il avoir ?

Cinq : la fonction principale qui accomplit la tâche unique, la connexion, le paiement, des statistiques de base et une page d'administration simple. Tout le reste attend que des utilisateurs payants le demandent.

### Faut-il construire un MVP avec des outils no-code ou du code sur mesure ?

Les outils no-code sont un bon moyen de tester la demande quand la tâche peut être livrée à la main derrière un formulaire et une automatisation. Le code sur mesure est le bon choix quand le logiciel lui-même est le produit : quand il lui faut une fonction d'IA propre, de la vitesse ou l'accès à l'appareil.

## L'étape suivante

Le périmètre, les étapes et les prix du Développement de produit IA sont sur la [page Services](/fr/services).
