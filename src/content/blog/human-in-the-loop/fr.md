---
title: "La règle des 60-80 % : ce que l'automatisation laisse aux humains"
description: "Prévoyez la part humaine d'une automatisation : qui vérifie, le passage de relais, les heures restantes et pourquoi viser 100 % coûte plus qu'il ne rapporte."
date: 2026-04-19
tags: [Automatisation, Agents IA]
keywords: ["humain dans la boucle", "human in the loop", "quelle part d'un processus automatiser", "file de vérification IA", "seuil de confiance IA", "gérer les exceptions en automatisation"]
cover: ./cover.webp
coverAlt: "Gravure d'un moulin à eau au bord d'un ruisseau, le meunier examinant la farine sur le pas de la porte"
---

Une automatisation réaliste prend en charge 60 à 80 % d'une tâche fondée sur des règles. Le reste revient aux personnes, pour la vérification et les exceptions, et la plupart des plans oublient de concevoir cette partie. Cet article montre d'où vient ce chiffre, comment construire le passage de relais et comment compter les heures qui restent.

## D'où viennent les 60-80 %

Toute tâche de routine est un mélange de cas. La plupart sont propres : le document contient tous les champs, le client est connu, les montants tombent juste. Une minorité ne l'est pas : il manque une page, le fournisseur a changé de modèle, deux règles se contredisent.

Les cas propres coûtent peu à automatiser, car une seule règle en couvre des milliers. Les cas désordonnés coûtent cher, car chaque type de cas demande sa propre règle, et ces types sont nombreux, chacun étant rare.

Une illustration inventée : sur 1 000 factures fournisseurs, 700 viennent de 20 fournisseurs réguliers dont la mise en page ne change jamais. Les 300 autres viennent de 150 fournisseurs qui en envoient 2 chacun. Le premier groupe demande 20 règles. Le second en demanderait 150.

C'est pourquoi je retiens 60 à 80 % comme part automatisable pour un travail fondé sur des règles, avec des documents et de la saisie de données, dans [la formule de rentabilité](/fr/blog/automation-payback). C'est une fourchette pour planifier, pas une promesse. [Mesurer d'abord le processus](/fr/blog/measure-process-before-automation) vous dit où vous vous situez dans la fourchette.

## Ce qui reste aux personnes

Imaginez un tamis. Versez-y un mois de travail, et les grains fins et réguliers passent au travers, vers la machine. Ce qui reste dessus est grossier et différent à chaque fois. Vous pouvez agrandir les trous, mais alors des cailloux se retrouvent dans la farine.

![Gravure d'un tamis rond en bois retenant des grains grossiers au-dessus d'un tas de farine fine](./1.webp)

Quatre sortes de travail restent dessus, et ce sont des tâches différentes.

| Ce qui reste | Ce que c'est | Exemple |
|---|---|---|
| Vérification | Contrôler un résultat dont le système n'est pas sûr | Un total qui ne correspond pas aux lignes |
| Exceptions | Les cas que le système refuse | Un type de document qu'il n'a jamais vu |
| Décisions lourdes de conséquences | Les étapes où une erreur coûte de l'argent, de la confiance ou un problème juridique | Valider un remboursement, signer une déclaration |
| Responsabilité | Surveiller les chiffres et mettre les règles à jour | Un fournisseur change son modèle de facture |

La quatrième ligne est celle que la plupart des plans oublient. Une automatisation est une petite machine dont quelqu'un doit s'occuper. Sans responsable, elle cesse peu à peu d'être en phase avec l'entreprise qui l'entoure.

Je dirige un centre de certification, [Belcert BY](/fr/work/belcert). L'IA y prépare les documents, et je m'en sers moi-même. Pour ce genre de travail, ma règle est simple : la machine prépare, et une personne répond du résultat.

## Les seuils de confiance

Le passage de relais commence par une décision que le système prend pour chaque cas : le laisser passer, ou l'envoyer à une personne. Un seuil est la ligne entre les deux.

Beaucoup d'outils d'IA renvoient un score de confiance, un nombre qui indique à quel point le modèle se dit sûr de lui. Ne vous fiez pas à lui seul. Construisez le seuil à partir de contrôles que vous pouvez vérifier :

- tous les champs obligatoires sont présents ;
- les chiffres tombent juste : les lignes font le total, les dates sont dans l'ordre ;
- la fiche correspond à quelque chose que vous connaissez déjà, comme un client, une commande ou un contrat ;
- le cas est d'un type que le système a déjà traité.

Un cas qui réussit tous les contrôles passe. Un cas qui échoue à un seul d'entre eux part en vérification, avec le nom du contrôle en cause.

![Gravure d'un manomètre rond en laiton, au cadran sans graduations, au-dessus d'une vanne manuelle](./2.webp)

Commencez strict. Les premières semaines, envoyez en vérification plus de cas qu'il ne semble nécessaire. Desserrez le seuil un contrôle à la fois, et seulement quand l'historique des vérifications montre qu'un contrôle n'attrape jamais rien.

## La file de vérification

Une file de vérification est la liste des cas qui attendent une personne. Sa conception décide si une vérification prend 30 secondes ou 10 minutes.

Montrez la source et le résultat côte à côte : la facture scannée à gauche, les champs extraits à droite, le champ douteux mis en évidence. La personne qui vérifie doit confirmer ou corriger, pas refaire. [Traitement de documents par IA : des PDF aux données propres](/fr/blog/ai-document-processing) suit toute la chaîne, du scan à l'écriture comptable.

Enregistrez chaque correction et sa raison. Après les heures gagnées, cet historique est ce que l'automatisation produit de plus précieux. Il vous dit quelle règle ajouter ensuite et quel seuil déplacer.

Donnez à la file un responsable et un délai. « Vérifié sous 4 heures ouvrées » est une règle. « Quelqu'un y jettera un œil », c'est ainsi que des factures sont payées en retard.

Vérifiez par lots quand le délai le permet. Traiter 20 cas d'une traite, deux fois par jour, coûte moins d'attention que 40 interruptions séparées.

## L'échantillonnage

Les cas qui passent automatiquement méritent quand même un coup d'œil, car un système peut se tromper avec assurance. L'échantillonnage consiste à faire contrôler par une personne quelques cas, pris au hasard, parmi ceux que personne n'a signalés.

Un petit échantillon en dit long. Supposons que le vrai taux d'erreur soit de 1 %. La probabilité de tirer 300 cas acceptés d'affilée sans aucune erreur serait alors de 0,99 multiplié 300 fois par lui-même, soit environ 5 %. Donc 300 échantillons sans erreur sont un bon indice que le taux d'erreur est inférieur à 1 %.

Échantillonnez davantage au début et après chaque changement : un nouveau type de document, un nouveau fournisseur, une mise à jour du modèle. Échantillonnez moins une fois les chiffres stables, mais n'arrêtez jamais.

![Gravure d'une loupe d'horloger et de brucelles à côté d'un petit plateau de rouages de montre](./3.webp)

L'échantillonnage a une seconde utilité. Les personnes qui ne voient que les cas difficiles perdent la main sur les cas ordinaires. Lisanne Bainbridge l'a décrit en 1983 dans un article intitulé [Ironies of automation](https://doi.org/10.1016/0005-1098%2883%2990046-8) : il reste à l'opérateur les tâches que le concepteur n'a pas su automatiser, et il s'exerce moins aux compétences que ces tâches exigent. Un échantillonnage régulier permet à la personne qui vérifie de garder la main.

## L'escalade

L'escalade, c'est ce qui se passe quand la personne qui vérifie n'est pas sûre non plus. Elle demande trois choses écrites à l'avance : une personne désignée pour chaque sorte de problème, un délai, et ce qu'il advient du cas pendant qu'il attend.

Insistez sur la troisième. Tant qu'un cas attend, le système le retient. Il ne devine pas, et il n'envoie pas au client un résultat à moitié juste pour que les chiffres restent flatteurs.

Si un client attend, dites-lui qu'une personne examine son dossier et quand il aura une réponse. Un retard annoncé se pardonne plus facilement qu'un silence.

## Le travail humain dans le calcul de rentabilité

L'erreur habituelle consiste à compter la part automatisée comme si le reste ne coûtait rien de plus. Voici un exemple avec des chiffres inventés qui compte les deux côtés.

3 personnes passent chacune 10 heures par semaine à saisir des documents de fournisseurs : 3 × 10 × 4,33 = 129,9, disons 130 heures par mois. À 10 minutes par document, cela fait 780 documents. Leur temps coûte 25 $ de l'heure.

Après l'automatisation, les 780 documents se répartissent en 3 groupes :

- **60 % passent automatiquement : 468 documents.** Un échantillon de 10 % est contrôlé à raison de 2 minutes par document : 47 × 2 = 94 minutes, soit 1,6 heure.
- **30 % partent en vérification : 234 documents.** À 4 minutes chacun, avec la source et le résultat côte à côte, cela fait 936 minutes, soit 15,6 heures.
- **10 % sont des exceptions traitées à la main : 78 documents.** Ce sont les cas difficiles, à 12 minutes chacun : 936 minutes, soit 15,6 heures.

Ajoutez 4 heures par mois pour le responsable qui lit les journaux et met les règles à jour.

Travail humain après l'automatisation : 1,6 + 15,6 + 15,6 + 4 = 36,8 heures par mois. Heures gagnées : 130 − 36,8 = 93,2, soit 72 % du total de départ. Notez que 60 % des cas qui passent automatiquement et 72 % des heures gagnées sont deux chiffres différents. La formule a besoin du second.

En argent, 93,2 × 25 $ = 2 330 $ par mois. Disons que le système coûte 8 000 $ à réaliser et 150 $ par mois à faire tourner. L'économie nette est de 2 180 $ par mois, et le délai de rentabilité est de 8 000 $ ÷ 2 180 $ = 3,7 mois.

Un plan qui aurait supposé 100 % aurait promis 3 250 $ par mois et une rentabilité en 2,5 mois. Et il n'aurait prévu personne pour les 36,8 heures, soit environ 8,5 heures par semaine, qui demandent encore quelqu'un.

## Le prix à payer quand on vise 100 %

Viser l'automatisation totale crée quatre problèmes.

Le chantier ne finit jamais. Les premiers 70 % des cas ont demandé quelques règles. Chaque pour cent de plus demande une nouvelle règle pour un cas plus rare : le coût par cas grimpe, alors que l'économie par cas reste la même.

![Gravure d'une échelle en bois contre un mur de briques, qui s'arrête avant le sommet](./4.webp)

Le système se met à deviner. Sans chemin vers une personne, un cas qui n'entre dans aucune règle doit quand même aller quelque part : il est donc casé de force dans la plus proche. Ces erreurs sont silencieuses. Elles peuvent ressortir des semaines plus tard sous la forme d'une réclamation client ou d'un paiement erroné.

Les gens cessent de regarder. Quand un système a raison la plupart du temps, les personnes qui vérifient se mettent à valider sans lire. L'effet est assez connu pour que l'AI Act de l'UE le nomme : l'[article 14](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14) demande que les personnes qui supervisent des systèmes d'IA à haut risque restent conscientes du « biais d'automatisation », la tendance à se fier excessivement aux résultats.

Personne n'est responsable des restes. Les exceptions arrivent quand même, mais comme le plan disait qu'il n'y en aurait pas, elles retombent sur la personne la plus proche, au pire moment.

Un système conçu pour 70 % avec un bon passage de relais vaut mieux qu'un système conçu pour 100 % sans aucun.

## Ce que la règle ne peut pas vous dire

La fourchette vaut pour un travail fondé sur des règles, avec des documents et de la saisie de données. Les autres travaux se situent ailleurs. Une tâche entièrement structurée, comme recopier des commandes en ligne dans un logiciel de comptabilité, peut aller bien au-dessus de la fourchette. Une tâche qui repose sur le jugement peut tomber bien en dessous et ne pas valoir la peine d'être automatisée du tout, comme je l'explique dans [Les processus que je n'automatiserais pas](/fr/blog/processes-not-to-automate).

La part n'est pas figée non plus. Un système qui démarre à 60 % peut monter à mesure que l'historique des vérifications montre quelles règles ajouter. Planifiez sur le chiffre de départ et considérez le reste comme un bonus.

La règle ne dit rien du droit. Dans certains domaines, une personne doit prendre ou confirmer la décision, quoi que le système sache faire. Vérifiez les règles en vigueur dans votre secteur ou consultez un professionnel.

Et c'est une règle sur les tâches, pas sur les postes. Retirer 70 % des heures d'une tâche ne supprime pas 70 % d'une personne. Cela change ce que cette personne fait le mardi après-midi.

## La règle de décision

Automatisez une tâche quand vous pouvez écrire trois choses sur une page : qui vérifie, combien de temps un cas peut attendre, et ce que fait le système quand il n'est pas sûr.

Si vous ne pouvez pas nommer la personne qui vérifie, vous n'êtes pas prêt, aussi bonne que soit la technologie.

N'augmentez la part automatisée que preuves à l'appui : un contrôle qui n'a rien attrapé en un mois, ou 300 échantillons sans erreur d'affilée. Ne l'augmentez jamais parce que la file est pénible.

## Questions fréquentes

### Que veut dire « humain dans la boucle » (human in the loop) ?

Cela veut dire qu'une personne contrôle, corrige ou valide le travail d'un système automatisé à des points définis, au lieu que le système tourne entièrement seul. En pratique, c'est une file de vérification pour les cas incertains, des contrôles au hasard sur le reste et une personne désignée pour les problèmes.

### Quelle part d'un poste l'IA peut-elle automatiser ?

Comptez les tâches, pas les postes. Pour des tâches fondées sur des règles, avec des documents et de la saisie de données, prévoyez 60 à 80 % des heures, le reste demeurant sous forme de vérification et d'exceptions. Mesurez votre propre processus avant de vous fier à un chiffre général. Le même décompte aide avant une offre d'emploi : [employé IA ou embauche](/fr/blog/ai-employee-or-new-hire).

### La vérification humaine annule-t-elle les gains de l'automatisation ?

Pas si la vérification est bien conçue. Confirmer un résultat préparé prend une fraction du temps qu'il faut pour faire le travail de zéro : la plupart des heures restent donc gagnées, même quand un tiers des cas est vérifié. Le gain ne disparaît que lorsque les personnes qui vérifient doivent refaire le travail.

### Quand puis-je supprimer l'étape de vérification ?

Desserrez-la un contrôle à la fois, quand l'historique montre qu'un contrôle a cessé d'attraper des erreurs. Gardez l'échantillonnage aléatoire en permanence, même à un taux faible. C'est votre seule vue sur les cas que personne n'a signalés.

## La prochaine étape

Quand vous ferez le calcul avec vos propres chiffres dans le [calculateur de rentabilité](/fr/lab#roi), réglez la part automatisable sur 70 %, pas sur 100 %.
