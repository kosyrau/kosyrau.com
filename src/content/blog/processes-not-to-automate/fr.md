---
title: "Les processus que je n'automatiserais pas"
description: "Sept tests et une grille de notation pour repérer les processus qu'il vaut mieux simplifier, supprimer ou laisser aux personnes plutôt qu'automatiser."
date: 2026-03-04
tags: [Automatisation, ROI]
keywords: ["que ne pas automatiser", "quand ne pas automatiser un processus", "erreurs d'automatisation", "quels processus automatiser", "critères pour automatiser un processus"]
cover: ./cover.webp
coverAlt: "Gravure d'un bac à câble transportant une seule charrette sur une rivière calme"
---

Le calcul de rentabilité montre quels processus méritent d'être automatisés. Il montre aussi lesquels ne le méritent pas, et ceux-là reçoivent beaucoup moins d'attention. Cet article énumère 7 types de processus que je laisserais tranquilles, avec un test pour chacun et une solution moins chère à la place.

## L'autre face du calcul de rentabilité

La [formule de rentabilité](/fr/blog/automation-payback) a trois éléments variables : les heures qu'un système fait gagner, le coût de ces heures et le coût de la réalisation. Un processus échoue au calcul de trois façons. Les heures sont trop peu nombreuses. La réalisation coûte trop cher, en général parce que le processus change sans cesse. Ou bien une seule erreur coûte plus que toutes les heures gagnées, ce que la formule ne compte pas du tout.

Randall Munroe a dessiné le premier cas sous forme de tableau dans la bande dessinée xkcd [« Is It Worth the Time? »](https://xkcd.com/1205/). On y voit combien de temps vous pouvez passer à rendre une tâche routinière plus efficace avant de dépenser plus de temps que vous n'en gagnez sur cinq ans. Gagner 5 minutes sur une tâche quotidienne vaut jusqu'à 6 jours de travail. Gagner 5 minutes sur une tâche annuelle vaut 25 minutes.

La BD fait passer son idée en une seule image, ce que je ne peux pas dire de cet article. Les deux autres façons d'échouer demandent leurs propres tests, tout comme quelques cas que le calcul ne voit jamais.

## Sept types de processus

### 1. Trop rare

Une tâche effectuée 4 fois par an ne peut pas faire gagner beaucoup d'heures, si pénible que soit chaque occurrence. Pénible et rare : c'est la combinaison qu'on automatise sous le coup de l'émotion.

**Le test :** multipliez le nombre de fois par an par les heures que prend chaque fois. En dessous d'environ 20 heures par an, une réalisation ne sera rentable à aucun prix raisonnable.

**À la place :** rédigez une checklist d'une page le lendemain de la prochaine fois où vous ferez la tâche, tant que les étapes sont fraîches. L'essentiel de la peine d'une tâche rare, c'est de se rappeler comment elle se déroule.

### 2. Trop changeant

Un nouveau service, un essai de tarification, une routine que l'équipe réorganise chaque mois. L'automatisation fige les étapes dans un logiciel, et chaque changement ultérieur est un changement payant.

**Le test :** comptez combien de fois les étapes ont changé au cours des 6 derniers mois. Plus de deux fois, attendez.

![Gravure d'une girouette en forme de flèche tournant sur le faîte d'un toit d'ardoise](./1.webp)

**À la place :** faites-le à la main et prenez des notes. Un processus qui tourne de la même façon depuis 3 mois a mérité son automatisation.

### 3. Trop dépendant du jugement

Chiffrer un chantier inhabituel, choisir entre deux candidats, décider si un mauvais payeur obtient un délai. Le travail ressemble à une suite d'étapes, et c'est en réalité une décision prise à partir de l'expérience.

**Le test :** demandez à deux personnes expérimentées d'écrire la règle. Si elles écrivent des règles différentes, ou si la réponse honnête est « ça dépend », il n'y a pas de règle à automatiser.

**À la place :** automatisez la préparation. Un système peut réunir l'historique, les chiffres et les documents sur une seule page, pour que la personne décide en 2 minutes au lieu de 20. La décision reste à la personne.

Il y a aussi un aspect juridique. Dans l'UE, l'article 22 du [RGPD](https://eur-lex.europa.eu/eli/reg/2016/679/oj), le règlement sur la protection des données, donne aux personnes le droit de ne pas faire l'objet d'une décision fondée exclusivement sur un traitement automatisé lorsqu'elle produit des effets juridiques à leur égard ou les affecte de manière significative de façon similaire. Vérifiez les règles en vigueur ou consultez un juriste avant qu'un système ne décide quoi que ce soit au sujet d'une personne.

### 4. Trop coûteux en cas d'erreur

Payer des fournisseurs, écrire à toute la liste de clients, supprimer des enregistrements, déposer une déclaration auprès d'une administration. Une personne commet ce genre d'erreur une fois. Un système la répète pour chaque enregistrement du lot.

**Le test :** demandez-vous ce que coûte une seule exécution ratée et si elle peut être annulée. Si les réponses sont « beaucoup » et « non », l'automatisation complète n'est pas la bonne forme.

**À la place :** automatisez jusqu'à la dernière étape. Le système prépare le lot de paiements ou le brouillon, et une personne le regarde et appuie sur le bouton. Ajoutez aussi des limites : un montant maximal, un nombre maximal de destinataires.

### 5. Déjà cassé

Si un processus produit des erreurs, des reprises et des disputes quand des personnes l'exécutent, un logiciel produira les mêmes erreurs plus tôt. Automatiser un désordre donne un désordre plus rapide.

**Le test :** demandez à 3 personnes qui font le travail d'en décrire les étapes, séparément. Trois descriptions différentes signifient qu'il n'y a pas encore de processus, seulement des habitudes.

![Gravure d'un tas de cordage de navire emmêlé sur un quai de pierre](./2.webp)

**À la place :** mettez-vous d'accord sur une seule façon de faire, appliquez-la à la main pendant un mois, puis comptez les heures. Je décris ce comptage dans [comment mesurer un processus avant de l'automatiser](/fr/blog/measure-process-before-automation).

### 6. Pas nécessaire du tout

Le rapport hebdomadaire que personne n'ouvre. La validation qui est toujours accordée. La seconde saisie des mêmes données dans un tableur, héritée d'une époque où l'on ne faisait pas confiance au système principal.

**Le test :** demandez qui utilise le résultat et ce que cette personne ferait sans lui. Si personne ne sait le dire, suspendez l'étape pendant 2 semaines avec l'accord de son responsable et voyez qui la réclame.

**À la place :** supprimez-la. Zéro heure, c'est mieux que 70 % des heures.

### 7. Trop personnel

La réclamation d'un client de longue date. Une mauvaise nouvelle au sujet d'un retard. Un remerciement après une grosse commande. C'est sur ces moments que repose la relation, et le client sait reconnaître qui a écrit.

**Le test :** demandez-vous si le client serait contrarié d'apprendre qu'aucune personne n'est intervenue. Si oui, c'est une personne qui s'en charge.

**À la place :** automatisez le rappel, mais pas le message. Le système repère le moment et place une tâche devant la bonne personne.

La première réponse à une nouvelle demande est le cas inverse. Là, une confirmation automatique immédiate est utile, comme je l'explique dans l'article sur [la rapidité de réponse à un lead](/fr/blog/speed-to-lead), parce que le client veut savoir que le formulaire a fonctionné.

## Que faire à la place

Trois outils coûtent moins cher qu'une réalisation, et ils s'utilisent dans un ordre fixe.

1. **Supprimer.** Retirez les étapes dont personne n'a besoin.
2. **Simplifier.** Moins d'étapes, moins de passages de relais, un seul endroit pour les données.
3. **Faire un modèle.** Une checklist, une réponse enregistrée, un document dont les blancs sont marqués, un tableur où les formules sont déjà en place.

Chaque étape rend la suivante moins chère. Un processus de 12 étapes en devient un de 7, les 7 reçoivent une checklist, et ce qui reste à automatiser est plus petit et plus clair que ce que vous aviez au départ. Parfois il ne reste rien, et c'est un bon résultat aussi.

| Type | Le test | À la place |
| --- | --- | --- |
| Trop rare | Moins d'environ 20 heures par an | Checklist |
| Trop changeant | Les étapes ont changé plus de deux fois en 6 mois | À la main, avec des notes |
| Jugement | Deux personnes écrivent des règles différentes | Automatiser la préparation |
| Erreurs coûteuses | Une exécution ratée ne peut pas être annulée | Brouillon par le système, validation par une personne |
| Cassé | Trois personnes décrivent trois processus | Se mettre d'accord, appliquer, mesurer |
| Pas nécessaire | Personne ne peut nommer l'utilisateur du résultat | Supprimer |
| Personnel | Le client s'en formaliserait | Rappel à une personne |

Si vous cherchez encore des candidats, la checklist « Où passent les heures » du [Lab](/fr/lab) énumère dix endroits où les petites équipes perdent du temps en travail manuel.

## La grille de notation

Pour un verdict rapide, je note un processus sur 5 questions, de 0 à 2 chacune.

| Question | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Fréquence : à quel rythme a-t-il lieu ? | Quelques fois par an | Chaque mois | Chaque semaine ou chaque jour |
| Stabilité : les étapes ont-elles changé en 6 mois ? | Plus de deux fois | Une ou deux fois | Non |
| Règles : deux personnes écriraient-elles la même règle ? | Non | Pour la plupart des cas | Oui |
| Erreurs : une exécution ratée peut-elle être annulée ? | Non, et elle coûte cher | Avec des efforts | Facilement |
| État : fonctionne-t-il quand on le fait à la main ? | Non | En grande partie | Oui |

Le total est sur 10. De 8 à 10, faites le calcul de rentabilité et construisez. De 5 à 7, corrigez d'abord la ligne faible ou n'automatisez que la partie fondée sur des règles. À 4 ou moins, supprimez, simplifiez ou faites un modèle.

![Gravure d'une cible de tir à l'arc en paille sur un support, avec trois flèches plantées dedans](./3.webp)

Une ligne a un droit de veto. Un 0 pour les erreurs signifie qu'une personne reste à la dernière étape, quel que soit le total.

## Un exemple avec des chiffres inventés

Prenez une entreprise avec 3 candidats et notez chacun.

**Mise à jour annuelle de la grille tarifaire.** 2 personnes y passent 16 heures chacune, une fois par an. Cela fait 32 heures par an, soit 32 ÷ 12 = 2,67 heures par mois. À 30 $ de l'heure, l'économie est de 2,67 × 30 $ = 80 $ par mois. Une réalisation à 3 500 $ est rentabilisée en 3 500 ÷ 80 = 44 mois.

**Saisie des commandes des e-mails dans le CRM.** C'est l'exemple de l'article sur la rentabilité : 3 × 10 × 4,33 × 0,7 = 90,9 heures par mois, 2 273 $ à 25 $ de l'heure, et un système à 6 000 $ rentabilisé en 2,6 mois.

**Validation des remises.** 1 responsable y passe 3 heures par semaine, et au plus 30 % de ce temps est de la routine : 1 × 3 × 4,33 × 0,3 = 3,9 heures par mois. À 50 $ de l'heure, cela fait 195 $ par mois. Une réalisation à 4 000 $ est rentabilisée en 4 000 ÷ 195 = 20,5 mois.

| Processus | Fréquence | Stabilité | Règles | Erreurs | État | Note | Rentabilité | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Grille tarifaire | 0 | 2 | 2 | 1 | 2 | 7 | 44 mois | Checklist |
| Saisie des commandes | 2 | 2 | 2 | 2 | 1 | 9 | 2,6 mois | Automatiser |
| Remises | 2 | 1 | 0 | 1 | 2 | 6 | 20,5 mois | Préparer les faits, la personne décide |

La grille tarifaire obtient 7 et échoue quand même, parce que les heures n'y sont pas. Les remises ont lieu chaque semaine et échouent sur les règles. Ni la note ni le calcul ne suffisent seuls.

## Ce que cette liste laisse de côté

Les seuils sont mes règles empiriques. Vingt heures par an et deux changements en 6 mois sont des points à partir desquels se poser des questions, et vos chiffres peuvent se situer un peu d'un côté ou de l'autre.

Les processus passent aussi d'un type à l'autre. Une routine changeante se stabilise, une tâche rare devient hebdomadaire quand l'entreprise grandit. Je noterais de nouveau la même liste tous les 6 mois.

![Gravure d'un cadran solaire en pierre sur un piédestal, avec du lierre qui grimpe à sa base](./4.webp)

L'IA a déplacé la limite pour un type de travail. Lire du texte libre, par exemple trier les e-mails entrants ou extraire des valeurs de factures, exigeait autrefois une personne et peut maintenant être automatisé avec une étape de contrôle, comme dans le [traitement de documents par IA](/fr/blog/ai-document-processing). La décision finale, elle, n'a pas bougé. Si deux personnes ne peuvent pas s'accorder sur la règle, un modèle ne peut pas la suivre non plus.

Le calcul utilise le volume d'aujourd'hui et ne compte que les heures. Un plan qui triplera les commandes l'an prochain, ou l'obligation de garder une trace de chaque étape, peut justifier une réalisation que les chiffres seuls refuseraient.

## Une règle de décision

Automatisez quand trois conditions sont réunies : la rentabilité arrive en moins d'un an, la note est de 8 ou plus, et il n'y a pas de veto.

Si la rentabilité demande plus de deux ans ou si la note est de 4 ou moins, faites la chose bon marché et notez de nouveau le processus dans 6 mois. Entre les deux, automatisez la partie fondée sur des règles et laissez le reste à une personne.

## Questions fréquentes

### Quels processus ne faut-il pas automatiser ?

Ceux qui sont trop rares pour faire gagner des heures, encore en train de changer, dépendants du jugement, coûteux en cas d'erreur, déjà cassés, inutiles ou personnels. Chacun a un test simple, et la plupart ont une solution moins chère qu'un logiciel : une checklist, un processus plus simple ou la suppression.

### Vaut-il la peine d'automatiser une tâche que je fais une fois par mois ?

En général non, pas avec une réalisation sur mesure. Une tâche mensuelle de 2 heures représente 24 heures par an. À 30 $ de l'heure, cela fait 720 $ : un système à 3 500 $ mettrait donc presque 5 ans à être rentabilisé. Un modèle ou une checklist se prépare en une heure et supprime l'essentiel de l'effort.

### Faut-il corriger un processus avant de l'automatiser ?

Oui. Un logiciel répète les étapes que vous lui donnez, y compris les mauvaises. Mettez-vous d'accord sur une seule façon de faire le travail, appliquez-la à la main assez longtemps pour lui faire confiance, et seulement alors automatisez.

### L'IA peut-elle automatiser des décisions qui demandent du jugement ?

Elle peut bien les préparer : rassembler les faits, résumer l'historique et suggérer une option. Je laisserais la décision à une personne partout où elle touche un client, un salarié ou une grosse somme, et là où la loi exige une intervention humaine.

## L'étape suivante

Entrez les chiffres de votre propre candidat dans le [calculateur de rentabilité](/fr/lab#roi), puis notez-le avec la grille ci-dessus avant de vous fier au résultat.
