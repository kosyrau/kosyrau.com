---
title: "Douze processus à automatiser d'abord dans une PME de services"
description: "Une liste classée de 12 processus qu'une petite société de services peut automatiser, ce qui reste manuel dans chacun, et comment ordonner votre propre liste."
date: 2026-06-12
tags: [Automatisation, ROI]
keywords: ["quoi automatiser en premier", "processus à automatiser en entreprise", "idées d'automatisation pour PME", "automatisation pour société de services", "priorités d'automatisation"]
cover: ./cover.webp
coverAlt: "Gravure d'une rangée de moulins à vent le long d'une digue de canal, sous un ciel dégagé"
---

La plupart des petites sociétés de services savent qu'elles devraient automatiser quelque chose et butent sur la question de savoir quoi. Voici l'ordre dans lequel je travaillerais : 12 processus, ce que fait l'automatisation dans chacun, ce qui reste à une personne, et une formule pour reclasser la liste selon votre propre entreprise.

## Comment la liste est classée

L'ordre suit 4 tests.

1. **La fréquence.** La tâche revient de nombreuses fois par semaine, donc les petits gains s'additionnent.
2. **Les règles.** Un nouvel employé pourrait la faire à partir d'une consigne d'une page.
3. **Le coût du retard.** Une étape lente ou manquée fait perdre de l'argent en plus du temps.
4. **L'effort.** Elle peut se construire avec des outils que vous possédez déjà.

Un processus qui réussit les 4 passe en tête. C'est pourquoi la liste commence là où l'argent entre dans l'entreprise, avec les nouvelles demandes, et se termine par les rapports internes.

L'effort existe en 3 tailles. Petit veut dire de quelques heures à 2 jours de configuration dans un outil comme n8n, Make ou Zapier. Moyen veut dire 3 à 10 jours ouvrés. Grand veut dire 2 à 4 semaines, en général parce que des documents ou plusieurs systèmes sont en jeu.

Ce sont mes estimations de travail pour une entreprise qui a déjà un CRM et une boîte de réception partagée. Vos outils les feront bouger.

| # | Processus | Ce que fait l'automatisation | Ce qui reste manuel | Effort |
|---|---|---|---|---|
| 1 | Capture des leads dans le CRM | Transforme chaque formulaire, e-mail et message en affaire, avec sa source | Qualifier le lead | Petit |
| 2 | Première réponse | Envoie un accusé de réception en quelques minutes et désigne un responsable | La vraie réponse et l'appel | Petit |
| 3 | Relances | Crée une tâche quand une affaire ne bouge plus | Quoi dire, quand arrêter | Petit |
| 4 | Prise de rendez-vous | Propose les créneaux libres, réserve dans l'agenda, envoie les rappels | Les exceptions et les changements | Petit |
| 5 | Devis à partir de modèles | Remplit un modèle à partir de l'affaire et d'une grille tarifaire | Le jugement sur le prix, la validation | Moyen |
| 6 | Factures | Crée la facture à partir du devis accepté, relance les retards de paiement | Les litiges, les abandons de créance | Moyen |
| 7 | Demandes d'avis | Sollicite chaque client une fois le chantier clos | Répondre aux avis | Petit |
| 8 | E-mails d'accueil | Envoie le message de bienvenue, la checklist et les prochaines étapes | L'appel de lancement | Petit |
| 9 | Saisie des données de documents | Lit les PDF et les scans et remplit les champs | Le contrôle des champs douteux | Grand |
| 10 | Tri de la boîte de réception | Étiquette et oriente le courrier entrant, rédige des brouillons de réponses courantes | Tout ce qui est sensible, appuyer sur Envoyer | Moyen |
| 11 | Comptes rendus d'appels | Transforme un appel en résumé et en tâches dans le CRM | Vérifier le résumé | Moyen |
| 12 | Rapports hebdomadaires | Réunit les chiffres sur une page chaque lundi | Le lire et décider | Moyen |

Lisez ce tableau comme un ordre par défaut, pas comme une loi. Une entreprise qui envoie 5 devis par mois et reçoit 300 documents les classera autrement, et la formule plus bas tranche ces cas.

## Les leads : capture, première réponse et relances

Les 3 premiers vont ensemble, parce que chacun protège un chiffre d'affaires que vous avez déjà payé pour attirer.

La capture des leads signifie qu'aucune demande ne dépend de quelqu'un qui la recopie. Un formulaire envoyé, un e-mail à l'adresse commerciale et un message de chat créent chacun une affaire dans le CRM, avec la source enregistrée. Ce site fonctionne ainsi : les demandes du formulaire et les paiements PayPal arrivent sous forme d'affaires dans le CRM que j'ai construit pour lui.

![Gravure d'une sonnette de boutique en laiton sur un ressort courbe, au-dessus d'une porte](./1.webp)

La première réponse est un accusé de réception, envoyé en quelques minutes, qui dit qui répondra et quand. La vraie réponse vient toujours d'une personne. Pourquoi ces minutes comptent, c'est le sujet de [la rapidité de réponse à un lead](/fr/blog/speed-to-lead).

Les relances sont le moins cher des 3. Une règle surveille les affaires sans activité depuis un nombre de jours défini et crée une tâche pour leur responsable. Le CRM de ce site a la version la plus simple d'une telle règle : quand une affaire entre dans une étape, une tâche apparaît. La personne décide toujours quoi écrire et à quel moment un lead est mort.

Les 3 reposent sur un préalable : un endroit unique où vivent les affaires. Si les demandes sont dispersées entre 2 boîtes de réception, un tableur et le téléphone de quelqu'un, choisissez d'abord cet endroit. Un CRM simple suffit.

## L'argent : rendez-vous, devis et factures

La prise de rendez-vous vient en quatrième position parce qu'elle supprime tout un échange d'e-mails pour chaque réservation. Une page de réservation affiche les créneaux libres de l'agenda, le client en choisit un, et les rappels partent avant la visite. Les personnes interviennent quand un chantier demande 2 équipes ou qu'un créneau doit être déplacé.

Les devis sont plus longs à construire parce qu'ils exigent votre grille tarifaire sous une forme structurée. Une fois qu'elle existe, un devis pour un chantier standard est un modèle rempli à partir de l'affaire : client, périmètre, quantités, prix. Je garderais une validation humaine avant que quoi que ce soit portant un prix ne sorte de la maison.

![Gravure d'une caisse à monnaie ouverte à côté d'un pique-notes et d'un porte-plume](./2.webp)

Les factures découlent des devis. Le devis accepté devient la facture sans ressaisie, et des rappels polis partent selon un calendrier quand le paiement est en retard. Les litiges et les abandons de créance restent à une personne. Une facture doit aussi respecter les règles comptables et fiscales de votre pays : faites donc vérifier une fois la présentation par votre comptable.

## Les clients après la vente : avis, accueil et documents

Les demandes d'avis sont petites et régulières. Quand un chantier est marqué comme terminé, le client reçoit un seul message avec un lien direct. Envoyez-le à chaque client de la même façon : le [règlement de Google sur les avis](https://support.google.com/contributionpolicy/answer/7400114) n'autorise pas les contreparties, et il n'autorise pas à ne solliciter que les clients que vous supposez satisfaits.

Les e-mails d'accueil transforment un contrat signé en séquence : un message de bienvenue, ce dont vous avez besoin de la part du client, ce qui se passe la semaine 1. Écrire la séquence une fois représente l'essentiel du travail. Limitez-la à 3 ou 4 messages, chacun avec une seule demande.

La saisie des données de documents est le premier point de la liste où les règles seules ne suffisent pas et où il faut de l'IA. Un modèle lit le PDF ou le scan, remplit les champs et signale ceux dont il n'est pas sûr pour qu'une personne les vérifie. Elle est neuvième parce qu'elle demande le plus d'effort, pas parce qu'elle fait gagner le moins. Dans une entreprise qui vit de la paperasse, elle peut mériter la première place.

Je dirige un centre de certification, Belcert BY, où la préparation des documents est automatisée avec l'IA, et je m'en sers moi-même. La méthode est décrite dans [le traitement de documents par IA](/fr/blog/ai-document-processing).

## L'attention : tri de la boîte de réception, comptes rendus d'appels et rapports hebdomadaires

Les 3 derniers font gagner de l'attention plus que des heures, ce qui rend leur rentabilité plus difficile à prouver.

Le tri de la boîte de réception range le courrier entrant sous quelques étiquettes, oriente chaque message vers la bonne personne et rédige des brouillons de réponses aux questions courantes. C'est une personne qui envoie la réponse. Je ne laisserais pas un système envoyer seul depuis une boîte de réception partagée tant que ses brouillons n'ont pas été justes pendant des semaines.

![Gravure d'un casier en bois à compartiments, surmonté d'une clochette à main](./3.webp)

Les comptes rendus d'appels transforment un appel enregistré en un court résumé, les prochaines étapes convenues et des tâches dans le CRM. La personne qui a pris l'appel vérifie le résumé. L'enregistrement des appels obéit à des règles de consentement qui varient selon le pays et l'État : vérifiez donc les vôtres avant de l'activer.

Le rapport hebdomadaire tire chaque lundi les mêmes chiffres des mêmes endroits : nouveaux leads, devis envoyés, chantiers terminés, factures en retard. Il est dernier parce que personne ne perd un client quand le rapport est en retard. Il vaut tout de même la peine, puisqu'il montre si les 11 autres fonctionnent.

## Votre propre ordre avec la formule de rentabilité

Mon ordre est un ordre par défaut. Le vôtre dépend de l'endroit où passent vos heures, et une formule règle la question. Elle vient de [comment calculer la rentabilité d'une automatisation](/fr/blog/automation-payback) :

- Heures gagnées par mois = personnes × heures par semaine × 4,33 × part automatisable.
- Économie par mois = heures gagnées × coût horaire.
- Délai de rentabilité = coût de réalisation ÷ économie par mois.

Pour la part automatisable, 60 à 80 % est réaliste pour un travail fondé sur des règles. Le reste revient aux personnes, pour le contrôle et les exceptions.

Si vous ne connaissez pas encore vos heures, commencez par la checklist « Où passent les heures » dans [le Lab](/fr/lab). Elle énumère 10 endroits où les petites équipes perdent du temps en travail manuel, et c'est un moyen rapide de trouver vos candidats.

## Un exemple avec des chiffres inventés

Prenez une entreprise de paysagisme inventée, avec 9 salariés. Le dirigeant choisit 4 candidats et remplit la formule pour chacun.

| Processus | Personnes × heures par semaine | Part | Heures gagnées par mois | Coût horaire | Économie par mois | Coût de réalisation | Rentabilité |
|---|---|---|---|---|---|---|---|
| Capture des leads et première réponse | 2 × 4 | 80 % | 27,7 | 30 $ | 831 $ | 1 500 $ | 1,8 mois |
| Devis à partir de modèles | 1 × 8 | 60 % | 20,8 | 45 $ | 936 $ | 4 000 $ | 4,3 mois |
| Rapport hebdomadaire | 1 × 2 | 80 % | 6,9 | 60 $ | 414 $ | 3 000 $ | 7,2 mois |
| Comptes rendus d'appels | 3 × 1 | 70 % | 9,1 | 30 $ | 273 $ | 3 500 $ | 12,8 mois |

La première ligne, pas à pas : 2 × 4 × 4,33 × 0,8 = 27,7 heures. 27,7 × 30 $ = 831 $. 1 500 $ ÷ 831 $ = 1,8 mois.

La capture des leads est rentabilisée en premier, les devis en deuxième et le rapport en troisième. Les comptes rendus d'appels demandent plus d'un an, donc ils attendent.

![Gravure d'un boulier en bois à côté d'une petite pile de pièces](./4.webp)

Remarquez que les devis font économiser le plus d'argent chaque mois et arrivent quand même deuxièmes, parce qu'ils coûtent plus cher à construire. Un classement sur la seule économie mensuelle aurait placé le projet le plus cher en premier.

## Ce que la liste laisse de côté

La formule compte les heures et rien d'autre. Elle ne compte pas la demande que vous gagnez parce que la réponse est arrivée en 5 minutes, ni le client que vous gardez parce que la facture était juste. C'est une des raisons pour lesquelles la capture des leads est première sur ma liste, même là où les heures sont peu nombreuses.

La liste suppose aussi que le processus fonctionne. Automatiser un processus cassé vous donne les mêmes défauts, plus vite. Et certains travaux doivent rester manuels à dessein : je tiens une liste à part des [processus que je n'automatiserais pas](/fr/blog/processes-not-to-automate).

Les coûts de fonctionnement manquent aussi. Les abonnements et l'utilisation de l'IA se déduisent de l'économie mensuelle, et chaque automatisation a besoin de quelqu'un qui remarque quand elle s'arrête.

## Une règle de décision

Choisissez un seul processus. Si sa rentabilité arrive en moins d'un an et qu'il réussit les 4 tests, construisez-le, faites-le tourner un mois, et seulement alors choisissez le suivant. Si la rentabilité demande plus de 2 ans, automatisez d'abord autre chose.

N'en lancez pas 3 à la fois. Chacun change la façon dont les gens travaillent, et une équipe absorbe mieux un changement à la fois que plusieurs.

## Questions fréquentes

### Que doit automatiser une petite entreprise en premier ?

Commencez par le parcours d'une nouvelle demande : la capture dans le CRM, une première réponse immédiate et une règle de relance. C'est peu coûteux à construire, cela arrive tous les jours, et une étape manquée coûte une vente. Laissez ensuite la formule de rentabilité ordonner le reste.

### Combien coûte l'automatisation d'un processus d'entreprise ?

Cela va de quelques heures de configuration dans un outil que vous payez déjà à plusieurs semaines de travail sur mesure. Mon propre Sprint d'automatisation à prix fixe, qui automatise un processus de bout en bout en 2 à 4 semaines, démarre à 3 500 $ au moment où j'écris. Comparez tout prix à l'économie mensuelle donnée par la formule avant de l'accepter.

### Quelles tâches ne faut-il pas automatiser ?

Le travail qui dépend du jugement, de la confiance ou d'une relation : une conversation difficile, un prix final sur un chantier inhabituel, la décision de refuser un client. Les tâches rares échouent aussi au test, puisque la réalisation coûte plus que les heures qu'elle fait gagner.

### Ai-je besoin d'IA pour cela, ou des règles simples suffisent-elles ?

L'essentiel de la liste ne demande que des règles : quand ceci arrive, faire cela. L'IA mérite sa place là où ce qui entre est du texte désordonné, comme les documents, les e-mails et les appels. Prenez l'outil le plus simple chaque fois qu'il fait le travail.

Entrez vos propres chiffres pour le premier candidat dans le [calculateur de rentabilité](/fr/lab#roi) et voyez s'il passe sous la barre d'un an.
