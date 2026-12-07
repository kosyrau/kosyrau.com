---
title: "Suivi des documents signés : ne plus courir après les papiers"
description: "Créez un registre des documents envoyés pour signature : échéances, relances automatiques, rapprochement des scans et rapport hebdomadaire des retards."
date: 2026-08-13
tags: [Documents, Opérations]
keywords: ["suivi des documents signés", "retour des documents signés", "relance documents non signés", "relance automatique des clients", "suivi des pièces comptables"]
cover: ./cover.webp
coverAlt: "Gravure d'un berger comptant ses moutons à la porte d'un enclos de pierre"
---

Factures, procès-verbaux de réception et contrats partent à la signature, et une partie ne revient jamais. Personne ne s'en aperçoit avant la clôture de la période, et là un comptable passe des jours au téléphone. Cet article décrit un système qui remplace la plupart de ces appels : un registre, des échéances, des relances, un rapprochement et un seul rapport.

## Où se perdent les documents signés

Le parcours est toujours le même. Un document est créé dans le logiciel comptable et envoyé à un client ou à un fournisseur par e-mail, par la poste ou par coursier. L'autre partie a déjà reçu la marchandise ou la prestation, elle n'a donc aucune raison de se presser. L'exemplaire signé attend dans une boîte de réception ou sur un bureau.

De votre côté, personne n'est responsable de la question « qu'est-ce qui n'est pas encore revenu ». Le logiciel comptable sait que le document a été émis. Il ne sait pas si un exemplaire signé est revenu. Cette information est dispersée entre un classeur papier, une boîte mail et la mémoire d'un comptable.

Les documents concernés sont ceux que les deux parties doivent signer : les contrats et leurs annexes, les bons de livraison, les relevés de rapprochement et les procès-verbaux de réception. Un procès-verbal de réception est un court document que les deux parties signent pour confirmer qu'un travail a été fait. Il est courant en Biélorussie et dans les pays voisins.

C'est le problème à l'origine de [Vernu](/fr/work/vernu), mon produit B2B pour les entreprises de Biélorussie, actuellement en développement. Il suit le retour des documents comptables signés, avec des échéances, des relances automatiques aux tiers, le traitement des scans et le rapprochement des documents. La méthode ci-dessous ne dépend d'aucun produit, et vous pouvez la démarrer dans un tableur.

## Le registre de ce qui n'est pas revenu

Le centre du système est une liste unique, avec une ligne par document envoyé pour signature. Tout le reste lit cette liste ou y écrit.

| Champ | Ce qu'il contient | À quoi il sert |
|---|---|---|
| Tiers | Nom de la société et e-mail d'un contact | À qui adresser la relance |
| Document | Type, numéro, date et montant | Ce avec quoi on rapproche le scan retourné |
| Envoi | Date et canal : e-mail, poste ou coursier | Le moment où le délai commence à courir |
| Retour attendu | Date d'envoi plus le nombre de jours convenu | Le moment où le document passe en retard |
| Statut | Envoyé, relancé, scan reçu, original reçu, problème | Où il en est aujourd'hui |
| Responsable | La personne responsable de votre côté | Qui agit quand la machine ne peut pas |
| Dernier contact | Date et nature de la dernière relance | Pour que personne ne relance deux fois le même jour |

Trois règles gardent le registre honnête. Une ligne est créée au moment de l'envoi, et dans l'idéal automatiquement depuis le logiciel comptable, car une ligne saisie plus tard est une ligne qui, parfois, n'est pas saisie.

Une ligne n'est close que par un document retourné. « Ils ont promis de l'envoyer vendredi » est une note dans la ligne, pas un nouveau statut.

![Gravure d'un casier mural en bois dont certaines cases contiennent des papiers roulés et d'autres sont vides](./1.webp)

Et la liste des statuts reste courte. Cinq suffisent. Si vous avez besoin de l'original papier en plus du scan, les deux statuts « reçu » indiquent lequel des deux est arrivé.

## Échéances et relances

Un document sans date d'échéance n'est jamais en retard, donc chaque ligne en reçoit une. Choisissez un délai standard pour chaque type de document, par exemple 10 jours pour un procès-verbal envoyé par e-mail et 20 jours pour des originaux envoyés par la poste. Il est utile d'inscrire ce délai dans vos contrats, pour que la relance renvoie à quelque chose que les deux parties ont accepté.

Fixez ensuite une échelle de relances. Voici celle par laquelle je commencerais :

1. **À la date d'échéance :** une courte relance par e-mail au contact qui a reçu le document.
2. **7 jours de retard :** une deuxième relance, avec le comptable du tiers en copie si vous connaissez son adresse.
3. **14 jours de retard :** le dossier passe à une personne désignée de votre côté, qui téléphone.
4. **30 jours de retard :** le dossier passe à un responsable, qui décide de la suite avec ce client ou ce fournisseur.

Les deux premières étapes sont un travail de machine. Les deux dernières sont un travail de personnes, car un appel téléphonique et une décision commerciale demandent du jugement. Ce partage suit la règle générale sur [ce qui reste aux personnes après l'automatisation](/fr/blog/human-in-the-loop).

![Gravure d'un sablier dans une monture en bois tourné, la moitié du sable écoulée](./2.webp)

Quelques détails décident si les relances aident ou agacent :

- Envoyez un seul message par tiers, avec tous les documents en attente dans un tableau. Un client qui a 12 documents en attente doit recevoir 1 e-mail, pas 12.
- Joignez de nouveau le document et dites exactement quoi faire : signer, scanner, répondre à cet e-mail, envoyer l'original par la poste à cette adresse.
- Envoyez depuis une adresse qu'une personne ou le système lit vraiment.
- Arrêtez dès que le document arrive. Peu de choses irritent autant un client qu'une relance pour un document qu'il a renvoyé la veille.
- Sautez les week-ends et les jours fériés.

Les relances fonctionnent parce qu'elles sont régulières et que personne n'a à y penser. Une personne relance quand elle a le temps. Un calendrier relance chaque semaine, poliment, avec les mêmes mots.

## Scans retournés et rapprochement

Les documents signés reviennent le plus souvent sous forme de scans : un PDF ou une photo prise au téléphone, souvent plusieurs documents dans un même fichier, souvent avec un nom du genre « scan0043 ». Les traiter à la main, c'est ouvrir chacun, comprendre de quoi il s'agit, trouver sa ligne et la cocher. C'est là que part l'essentiel des minutes.

La version automatisée compte cinq étapes.

1. **Collecter.** Tous les scans retournés arrivent au même endroit : une boîte mail dédiée ou un lien de dépôt. Les réponses aux relances y arrivent aussi.
2. **Lire.** L'IA lit chaque page et renvoie le type de document, son numéro, sa date, le tiers et le montant. Elle signale aussi si la zone de signature est remplie. J'ai décrit la technique dans [Traitement de documents par IA](/fr/blog/ai-document-processing).
3. **Rapprocher.** Le système cherche la ligne qui porte le même numéro, la même date et le même tiers, et se sert du montant comme contrôle.
4. **Clore ou transmettre.** Si tout concorde, la ligne est close et le scan y est joint. Si quelque chose cloche, le scan part chez une personne avec une note qui dit ce qui cloche.
5. **Archiver.** Le fichier est nommé selon une règle et relié à la ligne, si bien que « montrez-moi le procès-verbal signé » prend quelques secondes.

L'idée de rapprocher deux moitiés est très ancienne. Pendant des siècles, l'Échiquier anglais a consigné les dettes sur un bâton à encoches, fendu en deux, dont chaque partie recevait une moitié. Comme le dit la [description du Science Museum](https://collection.sciencemuseumgroup.org.uk/objects/co60506/tally-sticks-medieval-exchequer-tallies), la dette était réglée quand les moitiés « concordaient ». La ligne du registre et le scan retourné sont ces deux mêmes moitiés.

![Gravure d'un bâton de taille en bois à encoches, fendu dans la longueur en deux moitiés qui s'ajustent](./3.webp)

La liste des exceptions doit être explicite. Un scan part chez une personne quand aucune ligne ne correspond, quand deux lignes correspondent, quand le montant diffère, quand une page manque, quand la zone de signature est vide ou quand quelqu'un a corrigé le document à la main. Un document dont le montant est barré ne doit jamais clore une ligne tout seul.

Si vous avez aussi besoin des originaux papier, le scan fait passer la ligne à « scan reçu ». L'enveloppe qui arrive plus tard la fait passer à « original reçu », et une personne le coche à la réception.

## Le rapport des retardataires

Le registre produit un seul rapport, une fois par semaine, sur une page. Il est trié par tiers et indique :

- le nombre de documents dont l'échéance est dépassée ;
- l'ancienneté du plus vieux, en jours ;
- le montant total de ces documents ;
- le responsable de votre côté.

Regroupez les retards en trois tranches : jusqu'à 14 jours, de 15 à 30 jours, et plus de 30. La première tranche est l'affaire de la machine. La troisième est une liste pour un responsable.

Le rapport a d'autres lecteurs que le service comptable. Un chargé de compte peut le consulter avant un rendez-vous avec un client. Un dirigeant peut regarder les cinq pires lignes avant la clôture de la période, tant qu'il est encore temps d'agir.

Il fait aussi apparaître des habitudes. Si un tiers est en retard tous les mois, davantage de relances n'y changeront rien, et la solution est un autre arrangement avec cette société, par exemple la signature à la livraison. Et deux chiffres du rapport vous disent si le système fonctionne tout court : la part des documents retournés à temps et le nombre moyen de jours avant le retour.

## Un exemple avec des chiffres inventés

Prenons une société de services qui envoie 500 documents par mois pour signature. Deux comptables s'occupent des retours.

- 35 % ne sont pas revenus à l'échéance : 500 × 0,35 = 175 documents. Chacun demande au moins une relance à la main, à 4 minutes : 175 × 4 = 700 minutes.
- Chaque scan retourné est ouvert, identifié et coché, à 2 minutes : 500 × 2 = 1 000 minutes.
- Le registre est mis à jour à la main, à 45 secondes par document : 500 × 0,75 = 375 minutes.

Cela fait 2 075 minutes, soit 34,6 heures par mois. Divisé par 4,33 semaines, cela donne 8 heures par semaine, soit 4 heures pour chaque comptable.

Maintenant, la [formule de rentabilité](/fr/blog/automation-payback). Supposons qu'un système prenne en charge 70 % : les relances, les rapprochements sans accroc et les saisies dans le registre. Les appels téléphoniques, les scans qui ne correspondent pas et les litiges restent aux personnes.

- Heures gagnées : 2 × 4 × 4,33 × 0,7 = 24,25 heures par mois.
- Économie à 25 $ de l'heure : 24,25 × 25 $ = 606 $ par mois.
- Un système à 4 000 $ est rentabilisé en 4 000 ÷ 606 = 6,6 mois.

La formule ignore les coûts de fonctionnement, il faut donc les déduire. Avec 60 $ par mois pour l'hébergement et la lecture par l'IA, l'économie est de 546 $, et le délai de rentabilité de 4 000 ÷ 546 = 7,3 mois.

![Gravure d'un pique-notes en laiton sur un socle rond, garni d'une pile de fiches en papier](./4.webp)

Les heures sont la partie qui se compte. L'exemple laisse de côté les documents qui seraient restés perdus, et ce que coûte une seule signature manquante le jour où quelqu'un la demande.

## Ce qu'un système de suivi ne peut pas faire

Il ne peut pas obliger un tiers à signer. Il rend les retards visibles et les relances régulières. La pression, elle, est commerciale : qui téléphone, et ce que votre entreprise est prête à retenir.

Il ne décide pas de ce qui suffit sur le plan juridique. Savoir si un scan suffit, s'il faut un tampon et qui peut signer dépend du pays, du type de document et de votre contrat. Vérifiez les règles en vigueur auprès de votre comptable ou de votre avocat, et consignez la réponse dans le registre sous forme de règle.

Il ne peut pas tout lire. Les scans pâles, l'écriture manuscrite et les photos de pages froissées vont à une personne. Il voit qu'une signature est présente, et il ne peut pas vous dire qu'elle est authentique.

Il ne supprime pas le papier. Les originaux voyagent toujours par la poste et ont toujours besoin d'un classeur.

Et là où les deux parties peuvent utiliser l'échange électronique de documents avec une signature électronique reconnue par la loi, c'est la meilleure solution, car le trajet retour disparaît. Le suivi est fait pour les documents et les tiers qui restent au papier et aux scans. Pour une vue plus large du travail comptable, voyez [L'IA en comptabilité](/fr/blog/ai-in-bookkeeping).

## Une règle de décision

- **Moins de 50 documents par mois, une seule personne :** un tableur avec les sept champs et une revue de 20 minutes chaque semaine. Pas d'automatisation.
- **De 50 à 200 par mois :** gardez le tableur comme registre et automatisez les relances. C'est la partie la moins chère à construire et la plus utile.
- **Plus de 200 par mois, ou plus d'une personne qui relance :** un système complet avec saisies automatiques dans le registre, relances et rapprochement des scans. Vérifiez-le d'abord avec la formule de rentabilité. Rentabilisé en moins d'un an, c'est un bon candidat.
- **Si les documents manquants ne sont découverts qu'à la clôture de la période :** commencez par le registre, quel que soit le volume. On ne peut pas corriger ce qu'on ne peut pas lister.

## Questions fréquentes

### Comment suivre les documents envoyés pour signature ?

Tenez un registre unique avec une ligne par document : tiers, numéro, date, montant, date d'envoi, date d'échéance et statut. Créez la ligne quand le document part, et ne la fermez que lorsque l'exemplaire signé est revenu. Passez en revue une fois par semaine tout ce qui a dépassé son échéance.

### À quelle fréquence relancer un client pour qu'il renvoie des documents signés ?

Une échelle qui fonctionne : une relance à la date d'échéance, une deuxième 7 jours plus tard, un appel d'une personne désignée après 14 jours et la décision d'un responsable après 30. Envoyez un seul message par client, avec la liste de tous les documents en attente.

### L'IA peut-elle vérifier qu'un document scanné est signé ?

Elle peut lire le numéro, la date et le montant, et voir si la zone de signature est remplie. Cela suffit pour rapprocher du registre la plupart des scans propres. Elle ne peut pas confirmer que la signature est authentique ni que le signataire était habilité, donc tout ce qui n'est pas clair va à une personne.

### Un scan d'un document signé suffit-il ?

Cela dépend du pays, du type de document et de ce que dit votre contrat. Parfois un scan est accepté, parfois il faut l'original papier ou une signature électronique d'un type précis. Demandez à votre comptable ou à votre avocat.

Comptez pendant une semaine vos propres heures passées sur les retours, puis saisissez-les dans le [calculateur de rentabilité](/fr/lab#roi).
