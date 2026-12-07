---
title: "Automatisation : les chiffres à suivre après le lancement"
description: "Vérifiez qu'une automatisation en service rapporte : une référence, six chiffres, un rapport mensuel d'une page et une décision : corriger, étendre ou arrêter."
date: 2026-08-29
tags: [Automatisation, ROI]
keywords: ["mesurer le ROI d'une automatisation", "indicateurs de suivi d'une automatisation", "KPI automatisation", "rapport de suivi après lancement", "mesure de référence avant automatisation"]
cover: ./cover.webp
coverAlt: "Gravure d'un voilier en mer pendant qu'un marin file la ligne de loch"
---

Une automatisation qui tourne n'est pas encore une automatisation qui rapporte. Le délai de rentabilité calculé avant la réalisation était une estimation, et la seule façon d'en faire un fait est de mesurer après le lancement. Cet article donne les six chiffres à suivre, la référence à laquelle on les compare, et un rapport d'une page qui se termine chaque mois par une décision.

## L'étape d'après le lancement

Mon framework compte six étapes : Discover, Identify, Design, Build, Optimize et Scale. L'essentiel de l'attention va à Build. Optimize est l'étape où l'on mesure le système et où l'on corrige ce qui ne tient pas ses promesses, et c'est là que l'argent promis à l'étape Design apparaît ou n'apparaît pas.

La raison est simple. Avant la réalisation, vous deviez deviner quelle part de la tâche le système reprendrait et comment les gens travailleraient avec lui. [La formule de rentabilité](/fr/blog/automation-payback) ne s'en cache pas : elle demande une part automatisable, et pour un travail fondé sur des règles, avec des documents et de la saisie de données, elle propose 60 à 80 %. Après le lancement, vous n'avez plus besoin de deviner. Vous pouvez compter.

Un constructeur de navires travaille de la même façon. Personne ne connaît la vitesse réelle d'un navire le jour où il glisse à l'eau. Elle se mesure en mer, avec une ligne et une horloge, et s'inscrit dans le journal de bord chaque jour qui suit.

## La référence avant le lancement

Une référence, c'est le même jeu de chiffres, mesuré sur l'ancien processus manuel. Sans elle, chaque chiffre ultérieur reste suspendu en l'air : 50 heures par mois passées en contrôle ne veulent rien dire tant que vous ne savez pas que la tâche en prenait 130.

Mesurez-la pendant 2 semaines avant le début de la réalisation et notez 5 choses :

1. Combien de tâches arrivent par semaine : commandes, factures, demandes.
2. Combien de minutes une personne passe sur une tâche.
3. Combien de temps une tâche attend entre son arrivée et sa clôture.
4. Combien de tâches contiennent une erreur découverte plus tard.
5. Ce que coûte une heure de cette personne, charges et frais généraux compris.

Les détails sont dans mon article [comment mesurer un processus avant de l'automatiser](/fr/blog/measure-process-before-automation).

![Gravure d'une montre de poche en laiton ouverte, posée près d'un sablier sur une table](./1.webp)

Si le système est déjà en service et que personne n'a mesuré, reconstituez la référence. Les anciens enregistrements vous donnent le volume et le temps d'attente. Pour les minutes par tâche, demandez à une personne de traiter 20 tâches à l'ancienne et chronométrez-les. Une référence approximative vaut bien mieux que pas de référence du tout.

## Les six chiffres

Chaque chiffre répond à une question sur le système. Ensemble, ils tiennent dans un tableau.

| Chiffre | Comment l'obtenir | Ce qu'il vous dit |
|---|---|---|
| Heures réellement gagnées | Heures de référence moins les heures que les gens y passent encore | Si l'économie est réelle |
| Part traitée sans intervention humaine | Tâches terminées sans qu'une personne y touche ÷ tâches reçues par le système | Combien de contrôle il reste |
| Taux d'erreur et de correction | Résultats faux dans un échantillon audité, et tâches contrôlées qu'une personne a modifiées | Si la qualité a tenu |
| Délai de traitement | De l'arrivée à la clôture, cas typique et cas les plus lents | Ce que ressent le client |
| Coût de fonctionnement par tâche | Factures mensuelles ÷ tâches | Si l'économie survit aux factures |
| Adoption | Tâches passées par le système ÷ total des tâches | Si l'équipe s'en sert |

**Heures réellement gagnées.** Comptez les heures que les gens y passent encore : contrôler ce que le système signale, corriger ses erreurs et traiter des tâches à l'ancienne. Soustrayez-les de la référence. Ne prenez pas l'économie sur un tableau de bord qui multiplie les « tâches traitées » par un nombre de minutes supposé. C'est encore l'estimation, sous un autre déguisement.

**Part traitée sans intervention humaine.** Certaines tâches passent tout droit. D'autres vont à une personne parce que le système n'est pas sûr ou que les règles exigent une vérification. C'est la part automatisable de la formule, désormais mesurée. J'ai expliqué dans [la règle des 60-80 %](/fr/blog/human-in-the-loop) pourquoi elle atteint rarement 100 % et pourquoi il ne faut pas l'y pousser.

**Taux d'erreur et de correction.** Ce sont deux chiffres. Le taux de correction est la part des tâches contrôlées qu'une personne a modifiées. Le taux d'erreur est la part des tâches non contrôlées qui étaient fausses, et la seule façon de le connaître est d'auditer un échantillon aléatoire chaque mois. Une erreur que personne n'a cherchée n'est pas comptée, si bien qu'un système sans audit affiche toujours zéro.

![Gravure d'un coffret en acajou contenant six cadrans en laiton dont les aiguilles pointent sous des angles différents](./2.webp)

**Délai de traitement.** Mesurez le temps écoulé entre l'arrivée et la clôture, pas le temps de travail. Regardez la tâche typique et la tâche sur 10 la plus lente, car ce sont les lentes qui produisent les réclamations.

**Coût de fonctionnement par tâche.** Additionnez les factures mensuelles d'utilisation de l'IA, de logiciels et d'hébergement, plus la maintenance payante s'il y en a, et divisez par le nombre de tâches. J'ai détaillé ces factures dans [le vrai coût de l'automatisation IA](/fr/blog/ai-automation-costs).

**Adoption.** C'est la part de toutes les tâches qui passent effectivement par le système. Les gens contournent les outils auxquels ils ne font pas confiance, et une tâche faite à l'ancienne n'économise rien. Dans les totaux, une faible adoption ressemble à une panne technique, et c'est le plus souvent une panne humaine.

## D'où viennent les chiffres

Il y a trois sources, et la première est le journal du système lui-même. Il doit contenir une ligne par tâche : quand elle est arrivée, quand elle s'est terminée, si elle a été traitée automatiquement, envoyée à une personne ou si elle a échoué, et si la personne a modifié le résultat. Demandez ce journal au moment où le système est construit. L'ajouter plus tard coûte plus cher, et sans lui la plupart des six chiffres ne peuvent pas être comptés.

La deuxième source, ce sont les factures, qui donnent le coût de fonctionnement. La troisième est un court relevé de temps : quelques jours par mois, les gens notent les minutes passées en contrôle et sur les tâches faites à la main. Personne ne tient une feuille de temps pendant une année entière, et personne n'en a besoin.

## Un exemple avec des chiffres inventés

Reprenons l'entreprise de l'article sur la rentabilité. 3 gestionnaires passent chacun 10 heures par semaine à recopier dans un CRM des commandes reçues par e-mail, à 25 $ de l'heure. Le plan supposait une part automatisable de 70 % : 91 heures et 2 273 $ économisés par mois, et une réalisation à 6 000 $ rentabilisée en 2,6 mois.

La référence est de 3 × 10 × 4,33 = 129,9 heures par mois pour 1 300 commandes, soit environ 6 minutes par commande. Voici le mois 2 après le lancement :

- 1 300 commandes sont arrivées et 1 100 sont passées par le système. Adoption : 1 100 ÷ 1 300 = 85 %.
- 660 ont été terminées sans intervention humaine. Part : 660 ÷ 1 100 = 60 %.
- 440 ont été envoyées en contrôle, à 4 minutes chacune : 1 760 minutes.
- 200 ont été saisies à l'ancienne, à 6 minutes chacune : 1 200 minutes.
- Un audit de 30 commandes automatiques a pris 60 minutes et a trouvé 1 erreur.
- Les factures d'utilisation de l'IA, de logiciels et d'hébergement se sont élevées à 210 $.

Les gens passent désormais 1 760 + 1 200 + 60 = 3 020 minutes, soit 50,3 heures. Les heures réellement gagnées sont 129,9 − 50,3 = 79,6, ce qui vaut 79,6 × 25 $ = 1 990 $. Après les factures, l'économie nette est de 1 780 $ par mois.

Le délai de rentabilité réel est de 6 000 $ ÷ 1 780 $ = 3,4 mois, contre 2,6 dans le plan. Le coût de fonctionnement par tâche est de 210 $ ÷ 1 100 = 0,19 $, contre 2,50 $ pour 6 minutes du temps d'un gestionnaire.

![Gravure d'un fagot de bâtons de taille en bois entaillés, liés par une cordelette, à côté d'un petit couteau](./3.webp)

Le système rapporte donc, un peu plus lentement que prévu, et le rapport montre où se trouve l'écart. Les 200 commandes qui contournent le système coûtent 20 heures par mois, soit 500 $. Sur les 440 commandes contrôlées, les gens en ont modifié 132 et approuvé 308 telles quelles : la règle de contrôle est donc trop prudente. Faire passer la moitié de ces 308 en automatique économiserait 154 × 4 = 616 minutes, soit environ 10 heures.

L'audit demande de la prudence. 1 erreur sur 30, c'est 3,3 %, mais un échantillon de 30 est trop petit pour distinguer 3 % de 1 %. Le mois prochain, il devra porter sur 100 commandes.

Cela donne deux chantiers pour le mois prochain, dans cet ordre : comprendre pourquoi 200 commandes contournent le système, puis assouplir la règle de contrôle en surveillant le taux d'erreur pendant ce temps.

## Le rapport mensuel d'une page

Le rapport tient sur une page, avec la même présentation chaque mois :

- Un tableau avec les six chiffres en lignes et quatre colonnes : référence, plan, mois dernier, ce mois-ci.
- L'économie nette en argent : heures gagnées × coût horaire, moins les factures.
- Trois lignes de texte : ce qui a changé, ce qui a cassé, ce que vous avez décidé.

Il doit se remplir en moins d'une heure. S'il faut plus longtemps, il manque quelque chose dans le journal. La dernière ligne est la plus importante, car un rapport sans décision ne change rien.

Envoyez-le au dirigeant et à la personne qui pilote le processus. Gardez un rythme mensuel pendant les 6 premiers mois, puis passez au trimestre quand les chiffres ne bougent plus.

## Ce que les chiffres ne disent pas

Des heures gagnées ne sont pas de l'argent en banque. Dans l'exemple, le salaire de personne n'a baissé de 1 990 $. L'économie ne devient réelle que si les heures libérées vont à un travail qui ne se faisait pas : demandez donc ce que les gestionnaires en font maintenant.

Le premier mois est brouillon. Les gens apprennent, on ajuste les règles et on corrige de petits défauts. Jugez le système sur les mois 2 et 3.

Un chiffre qui devient un objectif finit faussé. Si l'on félicite l'équipe pour une forte part traitée sans intervention humaine, les cas douteux cessent d'aller en contrôle, et c'est le taux d'erreur qui paie. Lisez les six ensemble, jamais un seul.

Les chiffres ratent aussi ce qui ne s'est jamais produit : le client qui n'est pas parti, l'erreur qui n'a pas été commise. Considérez le résultat comme un minimum.

## La décision : corriger, étendre ou arrêter

Chaque rapport se termine par l'une de ces trois décisions.

| Ce que montre le rapport | Décision |
|---|---|
| Économie nette conforme au plan, erreurs au niveau de la référence ou en dessous, adoption supérieure à 80 % | Étendre : passer au processus suivant |
| Économie inférieure au plan, avec une cause visible dans un seul chiffre | Corriger : un changement par mois, puis mesurer de nouveau |
| Taux d'erreur supérieur à la référence 2 mois de suite | Corriger d'abord : envoyer plus de tâches en contrôle jusqu'à ce qu'il baisse |
| Économie nette toujours négative après 3 mois de corrections | Arrêter et revenir au processus manuel |

Étendre, c'est l'étape Scale du framework : ce qui marche passe au processus suivant. Corriger se fait un changement à la fois. Avec deux changements le même mois, vous ne saurez pas lequel a fait bouger le chiffre.

![Gravure d'un levier d'aiguillage ferroviaire à trois voies, en fer, monté dans un châssis en bois](./4.webp)

Arrêter est la décision difficile, parce que la réalisation est déjà payée. Cet argent est dépensé dans les deux cas. La seule question à laquelle le rapport peut répondre est de savoir si le mois prochain sera meilleur avec le système ou sans lui. Les volumes baissent, un fournisseur change de format, un processus disparaît, et j'ai recensé d'autres causes habituelles dans [pourquoi les projets d'IA s'enlisent](/fr/blog/why-ai-projects-stall).

## Questions fréquentes

### Comment mesurer le ROI d'une automatisation une fois en service ?

Comparez les heures que les gens passent aujourd'hui sur la tâche avec la référence, multipliez la différence par le coût horaire et soustrayez les factures mensuelles. Divisez le coût de réalisation par cette économie mensuelle nette pour obtenir le délai de rentabilité réel.

### Quelle est une bonne part de tâches traitées sans intervention humaine ?

Pour un travail fondé sur des règles, avec des documents et de la saisie de données, 60 à 80 % est une fourchette réaliste. Une part plus élevée n'est une bonne nouvelle que si le taux d'erreur audité reste au niveau de ce que les gens faisaient à la main, ou en dessous.

### Combien de temps attendre après le lancement avant de juger une automatisation ?

2 à 3 mois complets. Le premier mois mêle la formation, les changements de règles et les défauts de jeunesse : il vous en dit donc plus sur le lancement que sur le système.

### Que faire si personne n'a mesuré le processus avant le lancement ?

Reconstituez la référence à partir des anciens enregistrements et d'un échantillon chronométré de 20 tâches faites à la main. Elle sera grossière, et grossière suffit pour voir si l'économie est plus proche de 80 heures par mois ou de 20.

Le plan était une estimation, et le rapport est la réponse. Pour voir ce que vos chiffres mesurés font au délai de rentabilité, entrez-les dans le [calculateur de rentabilité](/fr/lab#roi).
