---
title: "IA et documents RH : ce qu'une personne doit encore vérifier"
description: "Répartissez les documents RH entre l'IA et l'humain : ce qu'un système peut rédiger et calculer, les trois points à vérifier et comment intégrer ce contrôle."
date: 2026-10-06
tags: [Documents, Automatisation]
keywords: ["IA pour les documents RH", "automatisation des documents RH", "assistant RH IA", "générateur de contrat de travail", "assistant IA en droit du travail"]
cover: ./cover.webp
coverAlt: "Gravure d'un bureau d'enregistrement aux hautes étagères à casiers, avec une échelle et un commis"
---

Les documents RH sont à la fois répétitifs et réglementés : les mêmes contrats, les mêmes décisions, les mêmes notifications, chacun avec une date ou une clause où l'erreur coûte cher. L'IA peut en préparer la plus grande partie, et une personne doit encore vérifier trois choses. Cet article montre lesquelles, et comment intégrer cette vérification au processus pour qu'elle ne dépende de la mémoire de personne.

## Un bon candidat, avec un risque juridique

La plupart des documents RH sont construits de la même façon. Il y a un modèle, un ensemble de faits sur une personne et une règle tirée du code du travail ou d'une politique interne. Un contrat de travail, une décision d'octroi de congé, une notification de modification des conditions de travail : chacun est un formulaire rempli de noms, de dates, de montants et d'une ou deux clauses choisies selon une règle.

Ce travail est donc un bon candidat à l'automatisation. Il est fréquent, il suit des règles, et les données de départ se trouvent déjà dans un logiciel RH ou un tableur.

Il est aussi risqué, pour deux raisons. Ces documents ont une valeur juridique : une date fausse ou une clause manquante peut finir en litige ou en amende. Et la loi change : un document juste au printemps peut être faux à l'automne.

La solution est de partager le travail. La machine prépare, une personne vérifie et signe.

## Trois tâches que l'IA fait bien

**Des brouillons à partir d'un modèle et de données.** À partir d'un modèle et des faits, un système d'IA remplit le document, choisit la clause qui correspond au cas et garde la même formulation sur des centaines de dossiers. Il fait le travail de copie qu'une personne ferait sinon à la main, et il ne saute pas un champ un vendredi après-midi.

**Des réponses avec la référence.** Un gestionnaire RH pose une question en langage courant : quel préavis exige un changement d'horaires, ou si telle indemnité s'applique. Un assistant bien construit cherche d'abord, dans une bibliothèque de textes réglementaires, les passages qui correspondent, puis rédige la réponse à partir de ces passages et indique l'article utilisé. Cette approche s'appelle le RAG, la génération augmentée par la recherche, et je l'ai comparée aux autres solutions dans [RAG, fine-tuning ou long prompt](/fr/blog/rag-vs-fine-tuning).

Tout l'intérêt est dans la référence. Une réponse sans source, il faut refaire toute la recherche depuis le début. Une réponse avec sa source, il suffit de l'ouvrir et de la lire.

![Gravure d'une presse à copier les lettres en fer, avec sa vis à poignée et une pile de papier](./1.webp)

**Des calculateurs.** Jours de congé, délais de préavis, ancienneté et échéances : c'est de l'arithmétique à règles fixes. Cela doit rester du code ordinaire, identique à chaque fois, et ce n'est pas au modèle de langage de compter. Un modèle à qui l'on demande de compter des jours ouvrés donnera toujours un chiffre plein d'assurance, et l'assurance n'est pas un calendrier. Son rôle est de recueillir les données en langage courant et d'expliquer le résultat.

Ces trois tâches forment le cœur de [КадроВед AI](/fr/work/kadroved), un assistant RH que j'ai construit pour le droit du travail et l'administration du personnel en Biélorussie. Il répond à partir de la réglementation, dispose de calculateurs et génère des documents, avec un bot Telegram côté utilisateur et un panneau d'administration derrière.

Remarquez ce que ces trois tâches ont en commun. Le système prépare quelque chose, et une personne le lit avant que cela ne compte. Aucune des trois ne consiste à décider.

## Trois choses qu'une personne doit encore vérifier

**Les faits du dossier.** Le système ne sait que ce qu'on lui a dit. Si la demande indique « contrat à durée déterminée » alors que la situation réelle est autre, le brouillon sera un document correct pour la mauvaise situation. La première question de la personne qui vérifie : le document décrit-il ce qui s'est réellement passé ? Que le texte se lise bien vient en second.

**Les dates.** En RH, les dates portent l'essentiel du poids juridique : le jour où un contrat commence, le jour où une notification a été remise, le jour où un délai expire. Une date mal saisie au départ se retrouve dans tous les documents qui suivent. Vérifiez chacune d'après sa source : la demande du salarié, la notification signée ou le relevé d'heures.

**La version en vigueur de la loi.** Une bibliothèque de textes réglementaires est une photographie à un instant donné. Quelqu'un doit la tenir à jour, et la personne qui vérifie doit voir de quelle version vient une réponse. Si la référence indique l'article et la date de sa version, la vérification prend un instant. Si elle n'indique rien, il faut reprendre la recherche à la main.

![Gravure d'un sablier posé à côté d'un faisceau de plumes d'oie nouées d'un ruban](./2.webp)

Aucune des trois ne porte sur le style. Les brouillons de l'IA se lisent bien en général, et c'est le piège : un document fluide avec une date fausse a l'air terminé. Une personne qui voit un texte propre a tendance à lui faire confiance : la vérification doit donc viser des champs précis.

## La vérification comme étape du processus

Une vérification qui dépend de la mémoire de quelqu'un passera à la trappe lors d'une semaine chargée. Intégrez-la au circuit, de sorte qu'un document ne puisse pas devenir définitif sans y passer.

1. **Classez les documents par risque.** Une attestation de travail et une décision de licenciement ne demandent pas la même attention. Attribuez à chaque type de document un niveau de vérification, comme dans le tableau ci-dessous.
2. **Affichez les sources à côté du brouillon.** La personne qui vérifie voit les faits utilisés, le modèle et l'article cité avec sa date, le tout sur un seul écran.
3. **Rédigez une courte liste de contrôle pour chaque type de document.** Trois à cinq lignes qui nomment les champs à comparer, par exemple la date de début avec la demande.
4. **Enregistrez l'approbation.** Un nom et une heure sur chaque document. Un brouillon sans eux reste un brouillon.
5. **Conservez les corrections.** Chaque modification faite à la vérification signale que le modèle, la source de données ou la bibliothèque est à corriger.
6. **Désignez un responsable de la bibliothèque réglementaire.** Une seule personne, avec un calendrier de mises à jour et une note de ce qui a changé.

| Document | Ce que l'IA prépare | Ce qu'une personne vérifie | Niveau de vérification |
|---|---|---|---|
| Attestation de travail | Le texte complet à partir des données RH | Nom, poste, dates | Coup d'œil |
| Décision de congé | La décision, avec le nombre de jours donné par le calculateur | Les dates d'après la demande, le solde de jours | Coup d'œil |
| Contrat de travail | Un brouillon à partir du modèle, avec les clauses correspondantes | Type de contrat, rémunération, date de début, conditions particulières | Lecture complète |
| Notification de modification des conditions | Un brouillon avec le délai de préavis calculé | Le motif, la date de remise, l'échéance | Lecture complète |
| Décision de licenciement ou de sanction disciplinaire | Un brouillon et les articles cités | Tout, avec un juriste si le dossier est contesté | Lecture complète et une deuxième personne |

Ce tableau est une illustration, et les bons niveaux dépendent de votre pays et de votre entreprise. Le principe vaut partout : plus une erreur coûte cher, plus la part du document lue par une personne est grande.

![Gravure d'un sceau en laiton et d'un bâton de cire à cacheter à côté d'une lettre scellée](./3.webp)

C'est le même partage que celui que j'ai décrit dans [la règle des 60-80 %](/fr/blog/human-in-the-loop). Le système prend la part qui suit des règles, et la vérification et les exceptions restent aux personnes.

Placez la vérification là où l'équipe RH travaille déjà. Si les brouillons arrivent dans un outil à part que personne n'ouvre, la vérification devient un second travail et se trouve repoussée. Un brouillon qui apparaît dans le logiciel RH ou dans la messagerie de l'équipe, avec les sources et un bouton d'approbation à côté, est vérifié.

## Un exemple avec des chiffres inventés

Prenons une entreprise avec 2 gestionnaires RH. Chacun passe 10 heures par semaine sur des documents courants, leur temps coûte 30 $ de l'heure, et un essai sur des documents réels montre que 60 % du travail peut être préparé par un système. La formule est celle de l'article sur [le calcul de la rentabilité d'une automatisation](/fr/blog/automation-payback).

- Heures gagnées : 2 × 10 × 4,33 × 0,6 = 51,96 heures par mois.
- Économie : 51,96 × 30 $ = 1 559 $ par mois.
- Coûts de fonctionnement pour l'utilisation de l'IA, l'hébergement et les mises à jour de la bibliothèque : 150 $ par mois, ce qui laisse 1 409 $.
- Un système à 6 000 $ est rentabilisé en 6 000 $ ÷ 1 409 $ = 4,3 mois.

Passons à la vérification. Disons que l'équipe produit 120 documents par mois : 90 avec un coup d'œil de 2 minutes et 30 avec une lecture complète de 10 minutes. Cela fait 90 × 2 + 30 × 10 = 480 minutes, soit 8 heures par mois.

Ces 8 heures sont déjà comprises dans la part qui reste aux personnes. Les 40 % non automatisés représentent 2 × 10 × 4,33 × 0,4 = 35 heures par mois : la vérification en prend donc environ un quart. Le reste va aux cas inhabituels, aux signatures et aux échanges avec les salariés.

Le second calcul sert à montrer que la vérification a un prix, et qu'il faut le compter avant la réalisation. Si la vérification prenait 30 heures par mois, l'économie fondrait et le délai de rentabilité s'allongerait.

## Ce que l'IA ne peut pas faire ici

Elle n'est pas juriste, et ce qu'elle produit n'est pas un conseil juridique. Cet article non plus. Le droit du travail diffère d'un pays à l'autre et change souvent : vérifiez les règles en vigueur ou consultez un professionnel avant de vous fier à un document.

Elle ne peut pas savoir ce que personne ne lui a dit. Un accord verbal, un conflit derrière un licenciement, une promesse faite en entretien : rien de cela n'est dans les données, et tout cela peut compter.

Elle traite le cas courant. Les modèles couvrent les cas qui se répètent. Un litige, un contrat inhabituel ou une situation que la politique interne n'avait pas prévue reviennent à une personne dès la première étape, comme je l'ai défendu dans [les processus que je n'automatiserais pas](/fr/blog/processes-not-to-automate).

![Gravure d'une loupe en laiton posée sur une pile de dossiers reliés fermés](./4.webp)

Elle doit préparer les documents et laisser aux managers les décisions qui concernent les personnes. Rédiger le texte d'une décision, c'est de la préparation. Décider qui embaucher, promouvoir ou licencier, c'est autre chose, et l'AI Act européen classe l'IA utilisée pour le recrutement et pour les décisions de promotion ou de rupture du contrat parmi ses [usages à haut risque](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689). Gardez l'outil du côté administratif de cette frontière.

Elle ne peut pas se tenir à jour toute seule. Une bibliothèque réglementaire ne change que si quelqu'un y charge le nouveau texte, et un modèle ne change que si quelqu'un le modifie. Prévoyez chaque mois du temps pour cet entretien, sinon le système se périme sans que personne ne s'en aperçoive.

Elle travaille aussi avec des données personnelles. Les dossiers des salariés sont sensibles, et la plupart des pays encadrent le lieu et la manière dont ils sont traités. Avant de relier un logiciel RH à un service d'IA, renseignez-vous : où vont les données, qui peut les voir et ce qu'exigent les règles de votre pays.

## Une règle de décision

Automatisez les documents RH quand toutes ces conditions sont réunies :

- Les mêmes types de documents reviennent chaque semaine.
- Des modèles validés existent, et quelqu'un en est responsable.
- Le travail relève du droit d'un seul pays.
- Une personne qualifiée a le temps de vérifier, et son nom figure sur l'approbation.
- Le délai de rentabilité selon la formule est inférieur à un an, temps de vérification et coûts de fonctionnement compris.

Attendez quand le volume se limite à une poignée de documents par mois, quand il n'y a pas encore de modèles, ou quand l'essentiel du travail est fait de litiges et d'exceptions. Dans le deuxième cas, mettez d'abord les modèles en ordre. Cela suffit déjà à éviter des erreurs, sans aucune IA.

Quand vous vous lancez, commencez par le niveau de vérification le plus bas : les attestations et les décisions de congé. Elles sont fréquentes, le risque est faible, et l'équipe se fait la main sur l'étape de vérification avant qu'un contrat n'y passe.

## Questions fréquentes

### L'IA peut-elle rédiger un contrat de travail ?

Elle peut en préparer un brouillon à partir de votre modèle et des faits que vous lui donnez, et ce brouillon est en général propre. Une personne qualifiée doit encore confirmer le type de contrat, la rémunération, les dates et les éventuelles conditions particulières avant toute signature. Considérez le brouillon comme une préparation, pas comme un conseil juridique.

### L'IA peut-elle remplacer un gestionnaire RH ?

Non. Elle prend en charge la copie et le premier jet. Le gestionnaire garde le jugement : les faits, les exceptions, l'échange avec le salarié et la signature.

### Comment savoir si la réponse s'appuie sur la loi en vigueur ?

Demandez au système d'indiquer, à chaque réponse, l'article et la date de sa version. Puis confiez à une seule personne la mise à jour de la bibliothèque réglementaire, selon un calendrier. Traitez une réponse qui ne peut pas montrer sa source comme une piste à creuser.

### Peut-on confier sans risque les données des salariés à un outil d'IA ?

Cela dépend de l'endroit où vont les données et de qui peut les voir. Lisez les conditions du prestataire, renseignez-vous sur le lieu de stockage des données, et ne transmettez que les champs dont un document a besoin. Si vous n'êtes pas sûr de ce qu'exigent les règles de votre pays, consultez un professionnel.

Pour voir si vos propres documents RH valent la peine d'être automatisés, saisissez vos heures dans le [calculateur de rentabilité](/fr/lab#roi).
