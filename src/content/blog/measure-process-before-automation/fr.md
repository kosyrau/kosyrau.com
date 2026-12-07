---
title: "Comment mesurer un processus avant de l'automatiser"
description: "Un relevé de temps d'une semaine, un coût horaire complet et la part automatisable : de quoi calculer la rentabilité sur des mesures, pas sur des suppositions."
date: 2026-01-09
tags: [Automatisation, ROI]
keywords: ["mesurer un processus avant de l'automatiser", "relevé de temps par tâche", "coût horaire chargé", "calcul du ROI d'une automatisation", "quel processus automatiser", "rentabilité d'un projet d'automatisation"]
cover: ./cover.webp
coverAlt: "Gravure d'une charrette de foin chargée, arrêtée sur un pont-bascule près d'une petite cabane en briques"
---

La formule de rentabilité d'une automatisation demande 4 chiffres, et la plupart des gens devinent les 4. Une donnée devinée donne une rentabilité devinée. Cet article montre comment mesurer chaque chiffre en une semaine environ, avec un relevé de temps, une fiche de paie et un échantillon de cas réels.

## Les quatre chiffres et d'où ils viennent

La [formule de rentabilité](/fr/blog/automation-payback) est courte.

- Heures gagnées par mois = personnes × heures par semaine × 4,33 × part automatisable.
- Économie par mois = heures gagnées × coût horaire.
- Délai de rentabilité = coût de réalisation ÷ économie par mois.

Le 4,33 est le nombre de semaines dans un mois moyen : 52 semaines divisées par 12.

Chaque donnée a sa supposition habituelle et une meilleure source.

| Chiffre | La supposition habituelle | Une meilleure source | Effort |
| --- | --- | --- | --- |
| Personnes | « Toute l'équipe » | Les noms de ceux qui ont touché à la tâche cette semaine | 10 minutes |
| Heures par semaine | « Environ 10 chacun » | Un relevé d'une semaine, ou un comptage des éléments × un échantillon chronométré | 1 semaine, quelques minutes par jour |
| Coût horaire | Le salaire du contrat | Salaire plus charges, avantages et frais généraux, divisé par les heures travaillées | 1 heure avec votre comptable |
| Part automatisable | « Presque tout » | Un échantillon de 50 cas réels, triés en standard et exception | 2 heures |

Mon hypothèse de travail : tout chiffre rond est une supposition tant qu'il n'a pas été relevé. « Environ 10 heures » et « environ 70 % », c'est la façon dont les gens décrivent une impression. Cette impression vous aide à choisir le processus à regarder. Elle ne peut pas vous dire combien y dépenser.

## Le relevé de temps sur une semaine

Une semaine est la période la plus courte qui couvre un cycle normal : l'arriéré du lundi, le calme du milieu de semaine, les rapports du vendredi. Si la tâche connaît un pic en fin de mois, relevez aussi cette semaine-là et gardez les 2 séries de chiffres séparées.

Il y a 2 façons de faire le relevé, et la seconde est en général la meilleure.

**Le carnet.** Toute personne qui touche à la tâche note une heure de début et une heure de fin, chaque fois qu'elle s'y met. Une feuille de papier sur le bureau suffit. Cela convient aux tâches sans unité que l'on puisse compter, comme répondre aux questions des fournisseurs.

**Le comptage et l'échantillon.** La plupart des tâches de bureau ont une unité : une commande, une facture, une demande. Votre système sait déjà combien ont été traitées cette semaine, alors chronométrez-en un échantillon, faites la moyenne et multipliez. L'équipe est moins sollicitée, et personne n'a à reconstituer sa journée de mémoire.

![Gravure d'un sablier posé sur un registre fermé, une plume en travers](./1.webp)

Quelques règles gardent le relevé honnête.

1. Notez au moment où cela se passe. Une ligne écrite à 17 h est une supposition horodatée.
2. Comptez les reprises : les corrections, les messages « c'est quel client », le second coup d'œil.
3. Dites à l'équipe ce qui est mesuré. C'est le processus, et les feuilles peuvent être anonymes si cela aide.
4. Choisissez une semaine ordinaire. Évitez la semaine d'un audit, d'un jour férié ou d'un lancement de produit.
5. Pour chaque élément, notez 2 choses de plus : s'il a suivi le parcours standard, et quand il est arrivé et quand il a été terminé.

La règle 5 coûte quelques secondes par élément. Elle vous donnera plus tard la part automatisable et le temps d'attente, sans seconde série de mesures.

Si vous n'avez pas décidé quel processus relever, la liste de contrôle « Où passent les heures », dans [le Lab](/fr/lab), recense 10 endroits où les petites équipes perdent du temps en travail manuel.

## Le coût horaire complet

Le salaire du contrat n'est pas ce que vous coûte une heure. S'y ajoutent les charges patronales, les avantages et les congés payés. Viennent ensuite les frais généraux que porte chaque personne : licences logicielles, matériel, un bureau, une part d'encadrement.

Pour donner un ordre de grandeur, le Bureau of Labor Statistics des États-Unis a indiqué qu'en juin 2025 les employeurs privés payaient en moyenne 45,65 $ par heure travaillée. Les salaires en représentaient 70,2 %, et les avantages les 29,8 % restants ([Employer Costs for Employee Compensation](https://www.bls.gov/news.release/archives/ecec_09122025.htm)). Sur ces moyennes, une heure coûte environ 1,4 fois le salaire, avant tous frais généraux.

Votre pays et votre entreprise seront différents. Prenez les vrais chiffres auprès de votre comptable, qui est aussi la personne à interroger sur les cotisations sociales.

Le calcul tient sur une ligne.

Coût horaire complet = (salaire annuel + charges patronales et avantages + frais généraux par personne) ÷ heures réellement travaillées dans l'année.

Les mots « réellement travaillées » comptent. Une année à temps plein, c'est 52 × 40 = 2 080 heures. Retirez les jours fériés et les congés. Avec 5 semaines d'absence, il reste 1 880 heures, et le même coût annuel se répartit sur moins d'heures.

![Gravure d'une série de poids en laiton emboîtés, posés dans un bloc de bois](./2.webp)

Une mise en garde dans l'autre sens. Le coût complet suppose qu'une heure libérée vaut ce qu'elle coûte. C'est vrai quand la personne passe à un autre travail utile, ou quand vous évitez une embauche. Si les heures libérées risquent de se diluer dans la journée, soyez honnête et prenez un chiffre plus bas.

## La part automatisable

La part qu'un système peut prendre en charge est le chiffre le plus souvent deviné trop haut. Estimez-la à partir de cas, pas à partir d'une description du processus.

Prenez 50 éléments récents. Pour chacun, posez une seule question : aurait-il pu être traité en suivant des règles écrites, sans décision d'une personne ? Triez les éléments en 2 piles, standard et exception.

Puis pesez les piles en temps, pas en nombre. Les exceptions prennent plus de temps que les éléments standard, si bien que 70 % des éléments font en général moins de 70 % des heures.

Trois conditions empêchent l'estimation de dériver vers le haut. Un élément ne compte comme standard que si les 3 sont réunies.

- **L'entrée** arrive sous une forme numérique régulière. Un formulaire web, c'est facile. La photo d'une note manuscrite, non.
- **Les règles** sont écrites, ou la personne qui fait le travail peut les écrire sur une page. Une règle qui vit dans une seule tête n'est pas encore une règle.
- **La destination** accepte des données venant d'un logiciel. Il faut pour cela une API, c'est-à-dire une porte qui laisse un programme envoyer des données à un autre, ou au moins un import de fichier.

Pour un travail fondé sur des règles, avec des documents et de la saisie de données, 60 à 80 % est une part réaliste. Le reste revient aux personnes, pour le contrôle et les exceptions. Si votre estimation dépasse 80 %, recomptez les exceptions.

Le travail qui consiste à lire du texte libre et à décider quoi en faire est plus difficile à classer. Un [agent IA](/fr/blog/ai-agents-for-small-business) peut en prendre une partie, et la même méthode d'échantillonnage vous dit combien.

## Les erreurs et le temps d'attente

Deux autres mesures restent en dehors de la formule. Toutes deux comptent souvent plus pour le client que les heures.

**Les erreurs.** Pendant la semaine de relevé, comptez chaque élément qu'il a fallu corriger. Notez combien de temps a pris chaque correction et, quand vous le pouvez, ce que coûte une erreur passée inaperçue : un remboursement, une seconde livraison, un appel d'excuses. Le taux d'erreur, c'est éléments corrigés ÷ total des éléments.

**L'attente.** Le temps de travail et le temps écoulé sont deux choses différentes. Une commande qui se saisit en 4 minutes peut d'abord rester 3 heures dans une boîte de réception. À partir des heures d'arrivée et de fin notées dans votre relevé, calculez le temps écoulé moyen par élément.

![Gravure d'une péniche de canal qui attend en contrebas d'une porte d'écluse en bois fermée](./3.webp)

L'automatisation supprime en général plus d'attente que de travail. Un système n'a ni pause déjeuner ni autres tâches dans sa file, si bien qu'un élément est pris en charge à l'instant où il arrive.

Gardez ces 2 chiffres à côté du délai de rentabilité, pas dedans. Ce sont eux qui départagent quand la rentabilité n'est ni clairement bonne ni clairement mauvaise.

## Un exemple avec des chiffres inventés

Prenez un grossiste où 3 gestionnaires recopient dans le CRM des commandes reçues par e-mail. Quand on leur demande combien de temps cela prend, ils répondent environ 10 heures par semaine chacun. Le salaire est de 25 $ de l'heure, et tout le monde s'accorde à dire qu'environ 70 % pourraient être automatisés.

Avec les chiffres devinés, la formule donne ceci.

- Heures gagnées : 3 × 10 × 4,33 × 0,7 = 90,93 heures par mois.
- Économie : 90,93 × 25 $ = 2 273 $ par mois.
- Un système à 6 000 $ est rentabilisé en 2,6 mois.

Puis ils mesurent pendant une semaine.

**Les heures.** Le CRM affiche 300 commandes saisies. Un échantillon chronométré de 50 contient 36 commandes standard à 2,5 minutes chacune et 14 exceptions à 6 minutes chacune.

- L'échantillon : 90 + 84 = 174 minutes pour 50 commandes, soit 3,48 minutes en moyenne.
- La semaine : 300 × 3,48 = 1 044 minutes, soit 17,4 heures pour l'équipe et 5,8 heures chacun.

**Le coût horaire.** Le salaire annuel est de 25 $ × 2 080 = 52 000 $. Les charges patronales et les avantages ajoutent 15 600 $, et les frais généraux par personne 4 400 $. Le total est de 72 000 $, et divisé par 1 880 heures travaillées, cela fait 38,30 $ de l'heure.

**La part.** Sur les 50 commandes, 36 sont standard, soit 72 % en nombre. En temps, la pile standard pèse 90 minutes sur 174, soit 52 %.

![Gravure d'un tamis à grain rond retenant de gros grains au-dessus d'un tas de grain fin](./4.webp)

Reprenons la formule, avec des données mesurées.

- Heures gagnées : 3 × 5,8 × 4,33 × 0,52 = 39,2 heures par mois.
- Économie : 39,2 × 38,30 $ = 1 501 $ par mois.
- Le même système à 6 000 $ est rentabilisé en 6 000 $ ÷ 1 501 $ = 4,0 mois.

Le projet reste un bon candidat. Mais le délai de rentabilité est de 4,0 mois, pas de 2,6, et les raisons sont maintenant sur la table.

La tâche prend à chaque gestionnaire 5,8 heures par semaine, pas 10. L'heure coûte 38,30 $, pas 25 $. Et seule la moitié du temps environ consiste à suivre des règles.

L'écart entre 5,8 et 10 ne vient pas d'une négligence de qui que ce soit. Une tâche qui interrompt la journée 20 fois paraît bien plus grosse que ses minutes.

Le relevé a montré 2 autres choses que la formule ignore. Il a fallu corriger 15 commandes, à 12 minutes chacune, soit 3 heures de plus par semaine. Et une commande attendait en moyenne 3 heures et 20 minutes avant que quelqu'un l'ouvre.

## Ce que la mesure ne dit pas

Une semaine est un échantillon. Une activité saisonnière devrait refaire la mesure pendant un mois chargé et pendant un mois creux.

Les gens peuvent travailler un peu différemment quand ils se savent chronométrés. Un comptage tiré du système et un échantillon au chronomètre y sont moins exposés qu'un carnet.

La mesure ne dit rien des coûts de fonctionnement. L'hébergement et l'utilisation de l'IA se déduisent de l'économie mensuelle lorsqu'ils sont importants.

Elle traite aussi toutes les heures comme égales. Une heure gagnée par la personne qui est votre goulot d'étranglement vaut plus que ce que dit le coût complet. La formule donne un minimum, pas un maximum.

## La règle de décision

Au bout de la semaine, vous avez de vrais chiffres. Voici comment je les lis.

- Rentabilité en moins d'un an : un bon candidat. Passez à la conception.
- Rentabilité en plus de 2 ans : automatisez d'abord autre chose.
- Entre 1 et 2 ans : regardez les erreurs et l'attente. Si les clients les ressentent, cela peut faire pencher la décision.
- Temps total de la tâche inférieur à 5 heures par semaine : un développement sur mesure est rarement rentable. Essayez un outil du commerce, ou laissez la tâche tranquille.
- Part automatisable inférieure à 40 % en temps : standardisez d'abord l'entrée, puis mesurez de nouveau.
- Pas 2 cas pareils : le processus n'est pas prêt. Écrivez les règles avant d'acheter le moindre logiciel.

Mesurer d'abord est la partie bon marché d'un projet. Dans mon propre framework, les 3 premières étapes, Discover, Identify et Design, ont lieu avant qu'une ligne de code soit écrite, et une semaine de relevé couvre l'essentiel des 2 premières. L'audit de ma [page Services](/fr/services) est le même exercice à l'échelle de l'entreprise : une carte des processus avec les fuites marquées, et pour chaque étape une estimation du coût et de la rentabilité.

## Questions fréquentes

### Combien de temps faut-il mesurer un processus avant de l'automatiser ?

Une semaine ordinaire suffit pour un processus qui se répète chaque semaine. Ajoutez une seconde semaine si la tâche connaît un pic en fin de mois ou une forte saisonnalité.

### Qu'est-ce qu'un coût horaire complet ?

C'est ce que coûte à l'entreprise une heure de travail d'une personne : le salaire plus les charges patronales, les avantages et les frais généraux, divisé par les heures réellement travaillées. Sur les moyennes américaines citées plus haut, les salaires font environ 70 % de l'ensemble salaires et avantages, si bien que le coût complet se situe nettement au-dessus du taux du contrat.

### Quel pourcentage d'un processus peut être automatisé ?

Pour un travail fondé sur des règles, avec des documents et de la saisie de données, 60 à 80 % est réaliste. Mesurez-le en temps sur un échantillon de cas réels, car les exceptions prennent plus de temps que les éléments standard. Dans l'exemple ci-dessus, 72 % des commandes ne faisaient que 52 % du temps.

### Faut-il un logiciel de suivi du temps pour mesurer un processus ?

Non. Un comptage tiré du système que vous utilisez déjà, un chronomètre et une feuille de papier suffisent pour une semaine. Un logiciel ne se justifie que si vous comptez continuer à mesurer une fois l'automatisation en service.

Une fois les 4 chiffres mesurés, le calcul prend une minute. Entrez-les dans le [calculateur de rentabilité](/fr/lab#roi) et voyez de quel côté de l'année vous tombez.
