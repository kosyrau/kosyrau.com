---
title: "Pourquoi ce site tourne sur un CRM que j'ai construit moi-même"
description: "Carnet de chantier du petit CRM intégré à kosyrau.com : ce qu'il fait, pourquoi je l'ai construit, ce que les CRM loués font mieux, et une règle pour votre cas."
date: 2026-11-14
tags: [Développement, Opérations]
keywords: ["créer son propre CRM", "CRM sur mesure", "CRM sur mesure ou CRM SaaS", "CRM simple pour petite entreprise", "CRM SQLite"]
cover: ./cover.webp
coverAlt: "Gravure d'un atelier de menuisier avec un meuble à petits tiroirs à moitié construit"
---

Chaque demande et chaque paiement sur ce site arrivent dans un CRM que j'ai construit, pas dans un CRM que je loue. Pour la plupart des petites entreprises, ce serait le mauvais choix. Voici le carnet de chantier : ce que fait le système, pourquoi il avait du sens ici, ce qu'un CRM loué fait toujours mieux, et une règle que vous pouvez appliquer à votre propre cas.

## Ce que fait le CRM

Un CRM, abréviation de customer relationship management (gestion de la relation client), est l'endroit où chaque demande est notée avec son statut et sa prochaine action. Sans lui, le pipeline vit dans une boîte de réception et dans la mémoire de quelqu'un.

Le mien est petit. Un pipeline, c'est la suite d'étapes que traverse une affaire, du premier message jusqu'à « payée » ou « perdue », et le système est construit autour de cette seule idée. Toute la liste des fonctions tient dans un tableau.

| Élément | Ce qu'il fait | Pourquoi il est là |
| --- | --- | --- |
| Tableau du pipeline | Montre chaque affaire sous forme de fiche dans la colonne de son étape | Un coup d'œil me dit ce qui attend |
| Fiche d'affaire avec son fil | Garde tout ce qui est arrivé à une affaire, dans l'ordre chronologique | Pas besoin de fouiller les e-mails pour retrouver le contexte |
| Tâches | Rattachent une prochaine action à une affaire | Une affaire sans prochaine action s'endort |
| Règle d'étape | Crée une tâche quand une affaire entre dans une étape | La relance ne dépend pas de ma mémoire |
| Statistiques | Résument le pipeline en chiffres | Je vois où les affaires se bloquent |
| Export CSV | Enregistre les données dans un simple fichier de tableau | Les données peuvent partir quand je veux |
| Webhook sortant | Envoie un message à un autre système quand quelque chose se produit | D'autres outils peuvent réagir sans moi |

Les leads arrivent de deux endroits : le formulaire du site et les paiements PayPal, car les services à prix fixe peuvent s'acheter en ligne. Les données sont dans SQLite, une base de données qui tient dans un seul fichier.

Le tableau est une vieille idée. Dans un bureau du XIXe siècle, le casier à cases d'un commis fonctionnait de la même façon : une case par étape, et chaque papier dans une seule case.

## Les raisons de le construire

La première raison tient à la façon dont les leads entrent. Les deux sources de leads, le formulaire et le paiement, sont déjà du code sur ce site. Écrire une affaire directement dans la base de données du site prend quelques lignes. L'envoyer à un CRM extérieur demande un compte, une clé d'API, un connecteur et quelque chose qui surveille le connecteur.

Chaque connecteur est un endroit où un lead peut se perdre sans que personne le remarque. Je décris cette chaîne dans [le parcours d'un lead, du clic sur l'annonce à l'affaire dans le CRM](/fr/blog/lead-path-click-to-crm). Ici, la chaîne est courte exprès : le visiteur envoie le formulaire ou paie, et l'affaire existe.

![Gravure d'un casier en bois à cases avec des papiers pliés dans plusieurs cases](./1.webp)

La deuxième raison est la taille du processus. Je vends une courte liste de services à prix fixe. Il faut pour cela un tableau, une fiche, des tâches et une règle. Un CRM du commerce me donnerait tout cela, plus quelques centaines de choses que je n'ouvrirais jamais, et je paierais la licence chaque mois.

La troisième raison est la maîtrise des données. Un fichier sur un serveur que je gère est facile à sauvegarder, facile à déplacer et facile à lire. Le site lui-même est [auto-hébergé avec Coolify](/fr/blog/self-hosting-with-coolify), donc le CRM n'a pas ajouté un nouvel endroit à surveiller.

La quatrième raison est la plus honnête. Je suis développeur, et construire de petits systèmes pour les entreprises, c'est ce que je vends. L'objection habituelle au logiciel sur mesure, à savoir qu'il faut ensuite un développeur disponible, ne s'applique pas à moi. Elle s'applique probablement à vous, et c'est pourquoi la règle donnée à la fin est plus stricte que mon propre choix.

## Ce qu'il a fallu

Je ne vais pas citer d'heures, parce que les miennes vous en diraient peu sur les vôtres. La liste des pièces est plus utile. Un petit CRM en compte sept, données ici dans l'ordre où je les construirais.

1. **Le modèle de données.** Quatre types d'enregistrement : les affaires, les étapes, les tâches et les entrées du fil. Si ceux-là sont justes, tout le reste n'est qu'écrans.
2. **L'entrée des leads.** Le traitement du formulaire et celui du paiement créent chacun une affaire : une commande payée et une simple question arrivent ainsi dans le même pipeline.
3. **Le tableau.** Des colonnes pour les étapes et des fiches qui passent de l'une à l'autre. C'est l'écran utilisé tous les jours, il doit donc être rapide et sobre.
4. **La fiche de l'affaire.** Le contact et le fil, c'est-à-dire le récit continu de ce qui est arrivé à l'affaire. Ouvrez la fiche et vous connaissez toute l'histoire sans rien demander à personne.
5. **Les tâches et la règle.** Quand une affaire entre dans une étape, une tâche apparaît. Une seule règle, cela paraît modeste, mais c'est la différence entre une liste de noms et un processus.
6. **Les statistiques.** Quelques chiffres sur le pipeline. Assez pour voir où les affaires s'accumulent.
7. **Les sorties.** L'export CSV et un webhook sortant. Un webhook est un message que le système envoie à une adresse de votre choix quand un événement se produit, afin qu'un autre outil puisse agir en conséquence.

La septième pièce n'est pas une idée venue après coup. Je construis la sortie avant d'en avoir besoin. Si l'entreprise devient trop grande pour ce système, l'export emporte l'historique vers ce qui viendra ensuite, et le webhook permet à d'autres outils d'écouter en attendant.

![Gravure d'une montre de poche avec sa chaîne posée sur un carnet fermé](./2.webp)

Il y a ensuite la partie que personne ne cite comme une fonction. Tout CRM sur un site public a besoin d'une porte verrouillée, de sauvegardes qui quittent le serveur et d'un moyen de déployer des modifications sans abîmer ce qui est stocké. Ce travail est invisible quand il est bien fait, et il représente une bonne part du total.

## Ce qu'un CRM loué fait toujours mieux

Des produits comme HubSpot, Pipedrive et Zoho CRM ont derrière eux des années de développement et des équipes entières d'ingénieurs. Un système construit pour un seul site ne rivalise pas avec cela, et je ne prétendrais pas le contraire.

Un CRM loué arrivé à maturité a de l'avance dans ces domaines :

- **E-mail et agenda.** Les messages et les rendez-vous se rattachent d'eux-mêmes au bon contact. Dans un petit système sur mesure, c'est un projet à part entière.
- **Téléphones.** Une application mobile, le journal des appels et souvent la téléphonie. Un commercial sur la route en a besoin dès le premier jour.
- **Équipes.** Rôles, droits d'accès, secteurs et trace de qui a modifié quoi.
- **Intégrations.** Des connexions toutes prêtes avec la comptabilité, la publicité, le support client et des centaines d'autres outils.
- **Rapports.** Des prévisions, des entonnoirs et des tableaux de bord qu'un directeur commercial sait déjà lire.
- **Entretien.** Les correctifs de sécurité, les nouvelles fonctions et l'assistance arrivent sans que vous les demandiez.
- **Recrutement.** Un nouvel employé connaît peut-être déjà l'outil.

Si vous avez besoin de trois éléments de cette liste ou plus, la décision est déjà prise. Louez.

## Un exemple avec des chiffres inventés

Prenons une entreprise de 4 commerciaux. Un CRM loué leur coûte 40 $ par utilisateur et par mois, soit 4 × 40 $ = 160 $ par mois. Un CRM sur mesure coûte 7 000 $ à construire et demande chaque mois 2 heures de développeur à 70 $ de l'heure, soit 140 $ par mois.

Sur le seul abonnement, construire fait économiser 160 $ − 140 $ = 20 $ par mois. Le délai de rentabilité est de 7 000 $ ÷ 20 $ = 350 mois, soit environ 29 ans. Personne ne devrait construire un CRM pour économiser l'abonnement.

Ajoutez maintenant l'adéquation. Supposons que le CRM loué ne reçoive pas les commandes de la boutique de l'entreprise : chaque commercial passe alors 2 heures par semaine à les recopier, pour un coût de 30 $ de l'heure. Supposons que 70 % de cette recopie disparaisse dans un système construit autour de la boutique. Avec la formule de [comment calculer la rentabilité d'une automatisation](/fr/blog/automation-payback) :

- Heures gagnées : 4 × 2 × 4,33 × 0,7 = 24,248 heures par mois.
- Économie : 24,248 × 30 $ = 727 $ par mois.
- Gain total du sur-mesure : 727 $ + 20 $ = 747 $ par mois.
- Délai de rentabilité : 7 000 $ ÷ 747 $ = 9,4 mois.

Moins d'un an : cela ressemble donc à un bon candidat. Mais il existe une troisième option. Un connecteur entre la boutique et le CRM loué pourrait coûter 1 500 $ à mettre en place et ferait économiser les mêmes 727 $ par mois. Son délai de rentabilité est de 1 500 $ ÷ 727 $ = 2,1 mois.

![Gravure d'un fiacre attendant le long d'un trottoir, lanterne allumée](./3.webp)

Voilà la comparaison qui compte. Le vrai rival d'un CRM sur mesure, c'est un CRM loué plus l'automatisation qui comble ses lacunes. Le sur-mesure ne l'emporte que lorsque la lacune ne peut pas être comblée de cette façon, ou lorsque la combler coûte plus cher que construire.

## Ce que les chiffres laissent de côté

L'exemple traite l'entretien comme 2 heures tranquilles par mois. Le vrai entretien arrive par à-coups : rien pendant un trimestre, puis une semaine entière le jour où un prestataire de paiement change son interface.

Il traite aussi le prix de réalisation comme définitif. Un prix fixe n'engage que sur la première version, et c'est la deuxième année qu'arrivent les demandes.

Il laisse de côté le fait que le savoir tient à une seule personne. Si une seule personne a construit le système et qu'elle n'est pas disponible, l'entreprise se retrouve coincée avec un logiciel que personne d'autre ne comprend. La documentation et une passation propre réduisent ce risque sans le supprimer.

Il laisse de côté les fonctions que vous voudrez plus tard. Chacune coûte peu, prise seule. Ensemble, c'est ainsi qu'un petit outil se transforme en un second produit que vous entretenez sans jamais le vendre.

En sens inverse, il laisse de côté ce que la location coûte au-delà de la facture. Les prix changent, les formules sont remaniées, et sortir des années d'historique du système d'un fournisseur est rarement aussi facile que de les y faire entrer. Lisez les options d'export avant de signer, et vérifiez la grille tarifaire en vigueur.

## Une règle pour construire le vôtre

J'y vois un cas particulier de la question plus large traitée dans [logiciel sur mesure ou abonnement de plus](/fr/blog/build-or-buy-software). Pour un CRM, la règle est stricte.

Ne construisez le vôtre que si ces cinq conditions sont réunies :

- la liste des fonctions tient sur une page et n'a pas bougé depuis un an ;
- vos leads viennent de systèmes qui vous appartiennent déjà, comme votre propre site ou votre boutique ;
- 5 personnes ou moins l'utiliseront ;
- un développeur en qui vous avez confiance en assurera la maintenance, et le code et les comptes vous appartiennent ;
- l'export existe dès la première version.

Louez dès que l'une de ces affirmations est vraie : l'équipe commerciale vit dans les e-mails et au téléphone, le processus change encore tous les mois, il vous faut des rapports pour un conseil d'administration ou un investisseur, ou aucun développeur n'est à portée de main.

![Gravure d'un mannequin de tailleur portant une veste à moitié cousue, avec un mètre ruban](./4.webp)

La plupart des petites entreprises tombent dans le second groupe, et c'est très bien ainsi. Un CRM loué entouré de deux ou trois automatisations bien faites couvre beaucoup de terrain. Des outils comme n8n, Make et Zapier existent précisément pour cela.

## Questions fréquentes

### Est-il moins cher de construire son propre CRM que d'en payer un ?

Rarement, si vous ne comptez que l'abonnement. Une réalisation coûte des milliers de dollars au départ et demande quand même une attention mensuelle. Elle se rentabilise quand elle supprime un travail manuel qu'un CRM loué ne peut pas supprimer : faites donc ce calcul avant toute autre chose.

### SQLite suffit-il pour un CRM ?

Pour un petit, oui. Les recommandations du projet SQLite lui-même sur les [usages appropriés](https://www.sqlite.org/whentouse.html) disent qu'il convient bien à la plupart des sites web à trafic faible ou moyen, et conseillent une base de données client/serveur quand de nombreux processus doivent écrire au même instant. Une poignée de personnes qui déplacent des fiches, c'est loin de ce cas.

### Puis-je passer plus tard d'un CRM sur mesure à un CRM loué ?

Oui, si le CRM sur mesure sait exporter. Un fichier CSV avec les affaires, les contacts et les dates s'importe dans presque n'importe quel CRM du commerce. Le fil de notes est plus difficile à transférer : décidez donc tôt de la quantité d'historique que vous devez conserver.

### Quel est le minimum dont un petit CRM a besoin ?

Un pipeline avec des étapes, une fiche pour chaque affaire, une prochaine action avec une date et un rappel automatique. Ajoutez l'export pour ne jamais être enfermé. Tout le reste devrait attendre que quelqu'un le demande deux fois.

Si vous pesez le même choix, la [page Contact](/fr/contact) est l'endroit où m'envoyer le processus et ses chiffres.
