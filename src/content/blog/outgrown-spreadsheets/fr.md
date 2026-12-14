---
title: "Votre entreprise a dépassé Excel ? Les signes et quoi choisir ensuite"
description: "Sept signes qu'une entreprise a dépassé ses tableurs, quatre issues, du tableur mieux rangé à une application à vous, et comment migrer sans perdre de données."
date: 2026-12-13
tags: [Opérations, Développement]
keywords: ["remplacer Excel", "remplacer Excel par une base de données", "alternative à Excel pour petite entreprise", "transformer un tableur en application", "passer d'Excel à un CRM", "quand arrêter d'utiliser Excel"]
cover: ./cover.webp
coverAlt: "Gravure d'un commis sur un haut tabouret devant un pupitre couvert de registres ouverts, avec des piles de livres qui penchent et des papiers qui tombent au sol"
---

Presque tous les systèmes que j'ai construits ont commencé comme le tableur de quelqu'un. C'est un compliment pour le tableur. Il a permis à une entreprise de faire tourner un processus avant que quiconque sache exactement en quoi il consistait. Les ennuis viennent plus tard, quand le tableur est devenu le système sans que personne l'ait décidé.

Cet article présente les signes, les quatre issues et une façon de migrer sans perdre de données ni la confiance de l'équipe.

## Pourquoi les tableurs gagnent au début

Tout le monde peut en ouvrir un, ajouter une colonne en une seconde et monter un rapport en un après-midi. Pas de fournisseur, pas de formation, pas de contrat. Pour une personne qui suit une seule chose, un tableur est le bon outil, et je le dis aux clients.

Les limites ne sont pas là où on les cherche. Une feuille Excel contient [1 048 576 lignes sur 16 384 colonnes](https://support.microsoft.com/fr-fr/excel/excel-specifications-and-limits). Google Sheets a [doublé sa limite](https://workspaceupdates.googleblog.com/2026/09/doubled-cell-limits-in-google-sheets-now-generally-available.html) en septembre 2026, à 20 millions de cellules par fichier. Très peu de petites entreprises approchent ces chiffres. Elles se heurtent plutôt aux limites des personnes : plusieurs qui modifient le même fichier, qui copient d'un fichier à l'autre et qui se fient à des formules qu'une seule d'entre elles comprend.

## Sept signes que vous l'avez dépassé

1. **Personne ne sait quel fichier est le bon.** « Clients_final_v3 » traîne dans une pièce jointe, et quelqu'un a mis à jour « Clients_final_v2 » la semaine dernière.
2. **Une seule personne comprend les formules.** Quand elle est en vacances, personne ne touche au tableur, ou quelqu'un y touche et le casse.
3. **Les mêmes données sont saisies deux fois.** Une nouvelle commande va dans l'onglet des commandes, puis dans celui des factures, puis dans le planning des livraisons.
4. **On demande au tableur ce qu'il ne sait pas faire.** Des rappels, des statuts en plusieurs étapes, « préviens-moi quand ceci change », des droits différents selon les lignes.
5. **Les gens écrasent le travail des autres.** L'historique des versions existe, mais personne ne l'ouvre avant qu'il y ait une dispute.
6. **Des données sensibles sont dans un fichier que n'importe qui peut transférer.** Des salaires, des adresses de clients ou des numéros de passeport dans un onglet, et tout le fichier à un téléchargement près.
7. **Le rapport hebdomadaire est un travail manuel.** Quelqu'un passe le lundi matin à copier des plages dans un récapitulatif.

Un signe, c'est une gêne. Trois ou plus, et le tableur vous coûte probablement plus cher qu'un système.

![Gravure d'une haute pile de registres reliés qui penche d'un côté](./1.webp)

## Le coût qu'on ne voit pas : les erreurs

Les erreurs de tableur sont silencieuses. Une formule décalée d'une ligne renvoie quand même un nombre, et ce nombre a l'air plausible.

Raymond Panko, de l'université d'Hawaï, a rassemblé des audits de vrais tableurs. Dans les audits menés depuis 1997, [49 tableurs sur 54](https://arxiv.org/pdf/0802.3457.pdf), soit 91 %, contenaient des erreurs. Dans les expériences en laboratoire qu'il a passées en revue, les participants se trompaient dans au moins 1 % à 2 % des cellules qu'ils créaient. À ce rythme, un classeur de 1 000 formules en contient dix fausses ou plus.

Le cas le plus connu venait d'un format de fichier, pas d'une formule. À l'automne 2020, Public Health England a laissé [15 841 cas positifs de COVID](https://www.itnews.com.au/news/file-format-fail-behind-englands-covid-case-underreporting-554318) hors de ses chiffres entre le 25 septembre et le 2 octobre. Les résultats des tests étaient chargés dans l'ancien format .XLS, qui s'arrête à 65 536 lignes, et les cas au-delà de la limite ont été ignorés.

Votre tableur ne contiendra jamais une épidémie nationale. Il contiendra une facture jamais envoyée parce qu'un filtre a masqué sa ligne.

![Gravure d'une plume et d'un encrier à côté d'une tache d'encre sur une feuille réglée](./2.webp)

## Quatre issues

| Issue | Convient quand | Coût de fonctionnement | Ce à quoi vous renoncez |
| --- | --- | --- | --- |
| Un tableur mieux rangé | De 1 à 3 personnes, un processus, le problème est la structure | Rien de nouveau | Toujours pas de rappels, pas de droits par ligne, pas d'historique fiable |
| Une base de données no-code | Jusqu'à environ 15 personnes, un processus qui change encore, un besoin de formulaires et de vues | Un prix par utilisateur et par mois | Des limites d'enregistrements par offre, une facture qui grandit avec l'équipe |
| Un logiciel prêt à l'emploi | Le processus est standard : ventes, comptabilité, stock | Un prix par utilisateur et par mois | Votre processus se plie à l'outil |
| Une application à vous | Le processus est votre avantage, ou aucun outil ne convient sans un tableur à côté | Hébergement et maintenance | Vous payez la construction et il faut quelqu'un pour l'entretenir |

### Un tableur mieux rangé

Souvent, la solution la moins chère, c'est la structure. Un tableau par type de chose (clients, commandes, paiements), une ligne par enregistrement, un identifiant dans la première colonne, des listes déroulantes au lieu du texte libre, des colonnes de formules verrouillées et un seul responsable. Beaucoup de tableurs que je vois tiennent encore un an après une journée de ce travail.

### Une base de données no-code

Des outils comme Airtable ressemblent à un tableur mais gèrent vraiment les enregistrements : liens entre tables, formulaires de saisie, une vue par rôle, un historique par enregistrement et des automatisations simples. Ils conviennent à un processus qui change encore. Vérifiez la limite d'enregistrements de l'offre et le prix par utilisateur à mesure que l'équipe grandit. Les deux décident de la facture de la deuxième année.

### Un logiciel prêt à l'emploi

Si votre tableur contient un pipeline de ventes, achetez un CRM. S'il contient des factures, prenez un logiciel de comptabilité. La question est de savoir quelle part de votre processus l'outil couvre. Ma méthode pour y répondre est dans [logiciel sur mesure ou abonnement de plus](/fr/blog/build-or-buy-software) : chaque étape que l'outil ne gère pas repart dans un tableur à côté de lui.

### Une application à vous

Une petite base de données avec des formulaires, des rôles et des rapports, construite autour de votre processus. C'était l'option chère. Avec les outils de programmation par IA, une première version pour un processus interne prend des semaines, pas des mois, à condition qu'une personne expérimentée relise le code (voir [vibe coding pour fondateurs](/fr/blog/vibe-coding-for-founders)). J'ai fait ce choix pour ma propre activité, et mes raisons sont dans [pourquoi ce site tourne sur un CRM que j'ai construit moi-même](/fr/blog/building-my-own-crm).

Les bureaux de la fin du XIXe siècle ont fait le même pas. Les registres reliés ont cédé la place aux fichiers à fiches et aux classeurs, où l'on pouvait sortir une fiche, la corriger et la remettre en place sans recopier tout le registre. Une base de données, c'est le fichier à fiches. Le tableur reste le registre.

![Gravure d'un meuble à fiches en bois avec un tiroir sorti](./3.webp)

## Comment choisir

Cinq questions tranchent la plupart des cas :

1. **Combien de personnes modifient les données chaque semaine ?** Une à trois : rangez le tableur. Plus : migrez.
2. **Le processus est-il standard ?** Un pipeline de ventes, la comptabilité ou une liste de stock : achetez. Votre propre façon de chiffrer ou de planifier : une base no-code ou votre propre application.
3. **Doit-il communiquer avec d'autres systèmes ?** Le formulaire du site, l'e-mail, la comptabilité, une messagerie. Vérifiez les intégrations avant tout le reste.
4. **Combien coûte une erreur ?** Une faute de frappe dans une liste interne coûte peu. Un mauvais prix sur une facture peut coûter un client. Plus l'erreur coûte cher, plus il vous faut des contrôles et des droits.
5. **Qui en sera responsable ?** Tout système a besoin d'une personne de votre côté qui décide de ce qui change.

## Migrer sans perdre de données

1. **Figez la structure.** Pendant les semaines de la migration, personne n'ajoute de colonnes.
2. **Nettoyez une copie.** Supprimez les doublons, mettez les dates et les numéros de téléphone dans un seul format, séparez les cellules qui contiennent deux choses, comme « Jean, 555-0100 ».
3. **Associez les colonnes aux champs.** Une ligne par colonne : où elle va, de quel type elle est et qui la remplit. Les colonnes que personne ne sait expliquer sont en général mortes.
4. **Importez et comparez.** Chargez la copie, puis vérifiez les nombres et les totaux par rapport au tableur : le nombre de clients, la somme des factures impayées.
5. **Faites tourner les deux pendant deux semaines.** Les nouveaux enregistrements vont dans le nouveau système, et le tableur reste ouvert en lecture. Comparez le rapport hebdomadaire des deux.
6. **Coupez la modification.** Passez le tableur en lecture seule et gardez-le comme archive. Un tableur encore modifiable sera modifié.

La plupart des migrations échouent à l'étape 6, pas à l'étape 4.

![Gravure de trois vieilles clés sur un anneau de fer](./4.webp)

## Un exemple avec des chiffres inventés

Une entreprise d'installation de 9 personnes gère ses chantiers dans un Google Sheet partagé. Trois coordinateurs passent chacun 5 heures par semaine à recopier les informations des chantiers entre l'onglet des chantiers, celui des factures et le planning des équipes, et à vérifier les modifications des autres. Environ deux fois par mois, un chantier est oublié ou facturé en retard, et le dirigeant estime chaque cas à 300 $.

Le coût actuel : 3 × 5 × 4,33 = 64,95 heures par mois. À 30 $ de l'heure, cela fait 1 948,50 $. Les erreurs ajoutent 2 × 300 $ = 600 $. Au total : 2 548,50 $ par mois.

**Option un : une base de données no-code** à un prix supposé de 25 $ par utilisateur et par mois pour 9 utilisateurs, soit 225 $ par mois, plus 40 heures de paramétrage par un coordinateur. Elle supprime la recopie mais pas toute la vérification : disons 60 % des heures et la moitié des erreurs. Le gain est de 64,95 × 0,6 × 30 $ = 1 169,10 $, plus 300 $ d'erreurs, moins 225 $ : 1 244,10 $ par mois. Les 40 heures de paramétrage coûtent 40 × 30 $ = 1 200 $ et sont remboursées dès le premier mois.

**Option deux : une application à eux** pour 9 000 $, avec 100 $ par mois d'hébergement et de maintenance. Elle supprime la recopie, envoie les factures au logiciel de comptabilité et signale les conflits dans le planning : disons 80 % des heures et 90 % des erreurs. Le gain est de 64,95 × 0,8 × 30 $ = 1 558,80 $, plus 540 $ d'erreurs, moins 100 $ : 1 998,80 $ par mois. L'investissement est remboursé en 9 000 ÷ 1 998,80 = 4,5 mois.

Sur trois ans, l'option un fait gagner 36 × 1 244,10 $ − 1 200 $ = 43 587,60 $, et l'option deux 36 × 1 998,80 $ − 9 000 $ = 62 956,80 $.

L'écart vient de la part du travail que chaque option supprime, et cette part est une estimation dans les deux cas. Avant de choisir, déterminez quelle partie des 65 heures relève de la recopie et quelle partie de la vérification. La méthode est dans [comment mesurer un processus avant de l'automatiser](/fr/blog/measure-process-before-automation).

## Ce qu'un nouveau système ne réglera pas

- **Un processus sur lequel personne ne s'est mis d'accord.** Mettez un désordre dans une base de données et vous obtenez un désordre structuré.
- **Le manque de discipline.** Si les coordinateurs ne mettaient pas le tableur à jour, ils ne mettront pas l'application à jour.
- **Le tableur d'à côté.** S'il manque au nouveau système un champ dont les gens ont besoin, un tableur apparaît à côté de lui dans le mois. Demandez à voir ce tableur et ajoutez le champ.

## Une règle pour migrer

Migrez quand au moins trois des sept signes sont réunis et que plus de deux personnes modifient les données chaque semaine. Si un ou deux signes seulement sont réunis, rangez d'abord le tableur. Laissez-le tel quel si c'est l'outil d'une seule personne et que rien de ce qu'il contient ne touche à l'argent ou aux clients.

## Questions fréquentes

### Quand une petite entreprise doit-elle arrêter d'utiliser Excel ?

Quand plusieurs personnes partagent le tableur et que de l'argent ou des clients en dépendent : factures, réservations, stock. La limite de lignes est rarement la raison. Les versions, la recopie et les erreurs le sont.

### Quelle est la meilleure alternative aux tableurs pour une petite entreprise ?

Pour un processus standard, un logiciel conçu pour lui, comme un CRM ou un logiciel de comptabilité. Pour un processus qui change encore, une base de données no-code. Pour un processus qui fait votre avantage, une application à vous. Un tableur mieux rangé est la bonne réponse plus souvent que ne l'admettent les éditeurs.

### Puis-je transformer mon tableur en application ?

Oui. Un tableur est un bon cahier des charges : ses colonnes sont les champs, ses onglets sont les tables et ses couleurs sont souvent les statuts. Une première version d'une application interne pour un processus prend des semaines. Gardez le tableur en lecture seule pendant la migration pour que les deux ne divergent pas.

### Combien de temps faut-il pour passer des tableurs à une base de données ?

Pour un processus de quelques milliers de lignes, prévoyez une semaine pour nettoyer et associer les données, quelques jours pour l'import et deux semaines avec les deux en parallèle. L'import est rapide. C'est de se mettre d'accord sur le sens de chaque colonne qui prend du temps.

## L'étape suivante

Le [calculateur de rentabilité](/fr/lab#roi) du Lab transforme « trois personnes, cinq heures par semaine » en argent en une minute. Si le tableur est une fuite parmi d'autres, l'[Audit Hours-Back](/fr/audit) les repère toutes et chiffre chaque solution.
