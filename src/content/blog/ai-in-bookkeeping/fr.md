---
title: "L'IA en comptabilité : ce qu'on confie, ce qu'on garde"
description: "Quelles tâches comptables confier à l'IA, lesquelles laisser à une personne, comment marche une file de vérification et que contrôler avant de se fier à un produit."
date: 2026-06-28
tags: [Documents, Automatisation]
keywords: ["IA en comptabilité", "comptabilité automatisée par IA", "automatisation de la comptabilité", "saisie comptable automatique", "traitement des factures par IA", "rapprochement bancaire automatique"]
cover: ./cover.webp
coverAlt: "Gravure d'un comptoir avec une rangée de hauts pupitres et un coffre-fort en fer"
---

La tenue de la comptabilité est surtout affaire de règles, ce qui en fait un bon candidat pour l'IA, et en partie affaire de jugement, ce qui en fait un candidat risqué. Cet article trace la ligne entre les 2 : ce qu'il faut confier, ce qu'il faut garder, comment on surveille ce transfert, et ce qu'il faut contrôler dans un produit avant de lui confier vos comptes. Ce n'est pas un conseil comptable. Les règles diffèrent selon les pays : validez les détails avec votre expert-comptable.

## Deux sortes de travail dans un même métier

La semaine d'un comptable contient 2 sortes de travail très différentes.

La première, c'est la recopie. Une facture fournisseur arrive, et quelqu'un reporte le fournisseur, la date, les montants et la taxe dans le logiciel de comptabilité. Un paiement apparaît sur le relevé bancaire, et quelqu'un retrouve la facture qu'il règle. La réponse existe déjà sur la page, et le travail consiste à la déplacer.

La seconde, c'est le jugement : un ordinateur portable est-il une charge ou une immobilisation, un paiement se rattache-t-il à cet exercice, une dépense est-elle seulement déductible. Ici, la réponse n'est pas sur la page. Elle vient des règles, de l'expérience et, au bout du compte, d'une personne qui signe.

Un comptoir du XIXe siècle connaissait le même partage. Des commis recopiaient des écritures toute la journée, et un chef comptable répondait des livres. L'IA change celui qui recopie. Elle ne change pas celui qui répond.

Je construis [Accountant AI](/fr/work/accountant-ai), une plateforme qui automatise la tenue de la comptabilité des entreprises en Biélorussie : pièces justificatives, opérations bancaires, rapports et impôts. Elle est en cours de développement : ce qui suit est donc ma façon d'aborder le problème, pas un compte rendu de résultats.

## Ce qu'il faut confier

Cinq tâches suivent assez de règles pour être confiées à un système, chacune avec un contrôle qui reste humain.

| Tâche | Ce que fait le système | Ce qu'une personne vérifie encore |
|---|---|---|
| Lecture des pièces justificatives | Extrait le fournisseur, la date, les montants, la taxe et les lignes des PDF et des scans | Les champs que le système a signalés comme douteux |
| Rapprochement des opérations bancaires | Associe chaque paiement à sa facture ou à une dépense récurrente connue | Les paiements sans correspondance ou avec plusieurs candidats |
| Imputation des écritures | Propose le compte et le traitement fiscal d'après les écritures passées et les règles | Les nouveaux fournisseurs, les achats inhabituels |
| Relances | Réclame les documents manquants et relance les factures en retard selon un calendrier | Le ton avec les clients importants |
| Brouillons de rapports | Prépare les chiffres de la période et signale les mouvements inhabituels | Chaque chiffre avant qu'il ne sorte de l'entreprise |

La lecture des documents est la plus mûre des 5. Un modèle transforme un PDF ou une photo en champs, et un bon modèle vous dit à quel point il est sûr de chaque champ. Je détaille la technique dans l'article sur [le traitement de documents par IA](/fr/blog/ai-document-processing).

Le rapprochement, c'est de l'arithmétique et de la patience. Montant, date, référence et tiers concordent ou ne concordent pas. Beaucoup de logiciels comptables en font déjà une partie avec des règles fixes : QuickBooks Online, par exemple, propose des [règles bancaires](https://quickbooks.intuit.com/learn-support/en-us/banking/how-to-set-and-use-banking-rules-for-downloaded-transactions/00/262188) qui classent les opérations récurrentes. L'IA étend la même idée aux cas qu'une règle fixe manque, comme un paiement qui règle 3 factures.

![Gravure d'une presse à copier en fonte avec une vis à poignée et un livre relié](./1.webp)

L'imputation consiste à choisir le compte et le traitement fiscal de chaque écriture. La plupart des écritures d'une entreprise se répètent : les mêmes fournisseurs, les mêmes types d'achats. Un système qui propose l'imputation d'après l'historique aura raison sur ce qui se répète, et il doit le dire quand il rencontre quelque chose de nouveau.

Les relances et les brouillons de rapports demandent le moins d'intelligence et font pourtant gagner un temps réel. Un autre de mes produits, [Vernu](/fr/work/vernu), est construit autour d'une tâche étroite de ce genre : suivre si les documents comptables signés sont revenus, et relancer les partenaires commerciaux quand ce n'est pas le cas. Il est lui aussi en cours de développement.

Un brouillon de rapport est utile justement parce que c'est un brouillon. Il est prêt dès que les écritures de la période sont saisies, et une personne peut passer son temps à questionner les chiffres inhabituels au lieu d'assembler les chiffres ordinaires.

## Ce qu'il faut garder

Quatre choses restent à une personne, et aucun produit ne devrait prétendre le contraire.

**Le jugement sur les situations nouvelles.** La première fois qu'un type d'opération apparaît, quelqu'un doit décider comment le traiter. Ensuite, le système peut répéter la décision.

**Les positions fiscales.** Une dépense est-elle déductible, quel régime s'applique, comment traiter une prestation transfrontalière : ces décisions ont des conséquences juridiques, et les règles changent. Un système peut montrer la règle applicable. C'est une personne qualifiée qui prend position.

**La signature.** Clôturer une période et déposer un rapport, c'est affirmer que les chiffres sont justes. Cette affirmation a besoin d'un nom.

**La responsabilité.** Si les chiffres sont faux, les conséquences retombent sur l'entreprise et sur les personnes que la loi désigne, pas sur le logiciel. Quoi que fasse un produit, l'obligation de tenir des comptes exacts reste là où la loi la place.

![Gravure d'un sceau à cire et d'un bâton de cire à cacheter à côté d'un document plié et enrubanné](./2.webp)

Un test utile pour n'importe quelle tâche : demandez-vous si une erreur pourrait être trouvée en comparant l'écriture à un document. Si oui, la tâche peut être confiée, sous vérification. Si trouver l'erreur demande de connaître la loi ou l'entreprise, gardez-la.

## Comment fonctionne une file de vérification

Le transfert n'est sûr que si les éléments douteux arrivent jusqu'à une personne. Ce mécanisme s'appelle une file de vérification, et il est simple.

1. Le système traite chaque document et donne à chaque champ un score de confiance, un nombre qui indique à quel point il est sûr.
2. Les éléments au-dessus d'un seuil que vous fixez passent directement, à l'état de brouillons.
3. Les éléments en dessous, et tout ce qui enfreint une règle, attendent dans une file avec le motif affiché : nouveau fournisseur, total différent de la somme des lignes, doublon possible.
4. Une personne ouvre chaque élément de la file avec le document d'origine à côté des champs, le corrige ou l'approuve, et passe au suivant.
5. Les corrections sont mémorisées : le même fournisseur ne se retrouve pas dans la file le mois suivant.
6. Un échantillon des éléments passés directement est contrôlé lui aussi, pour attraper les erreurs commises avec assurance.

L'étape 6 est celle que l'on saute. Un système peut avoir tort et être sûr de lui en même temps, et seul l'échantillonnage le révèle.

Le seuil est un curseur, pas une donnée. Fixez-le strict au départ, pour que la plupart des éléments soient vérifiés, et desserrez-le tant que le nombre d'erreurs dans l'échantillon reste bas. Le principe plus général, à savoir qu'une part réaliste du travail fondé sur des règles est automatisée et que le reste revient aux personnes, se trouve dans [la règle des 60-80 %](/fr/blog/human-in-the-loop).

## Ce qu'il faut contrôler dans un produit avant de s'y fier

Une démo montre le produit sous son meilleur jour. Ces 8 points montrent comment il se comporte un jour ordinaire chez vous.

- Il affiche le document d'origine à côté de chaque champ extrait.
- Il dit pourquoi un élément est dans la file, et à quel point il est sûr du reste.
- Chaque modification est tracée : qui ou quoi a modifié quelle écriture, et quand.
- Les périodes clôturées sont verrouillées, et le système ne peut pas y passer d'écritures.
- Il gère les règles, le plan comptable et les formats de rapports de votre pays. Un produit conçu pour un système fiscal ne se transpose pas à un autre.
- Vous pouvez exporter toutes vos données dans un format exploitable.
- Vous savez où les données sont stockées, qui peut les lire et si elles servent à entraîner des modèles.
- Il peut être testé sur un mois passé de vos propres documents avant que vous ne vous engagiez.

Le dernier point est le vrai test.

![Gravure de deux paniers en osier côte à côte, dont l'un est rempli de papiers roulés](./3.webp)

Faites passer un mois clôturé dans le produit et comparez ses écritures à celles de votre comptable. Comptez 3 choses : combien d'éléments sont passés directement, combien d'entre eux étaient faux, et combien de temps il a fallu pour vider la file.

## Les 3 premiers mois, avec prudence

La confiance se construit par étapes, et un trimestre est une durée raisonnable pour cela.

1. **Mois 1 : en parallèle.** Le système traite chaque document pendant que le comptable travaille comme avant. À la fin du mois, comparez les 2 jeux d'écritures ligne par ligne.
2. **Mois 2 : des brouillons.** Les écritures du système deviennent le point de départ, et une personne vérifie chacune d'elles.
3. **Mois 3 : l'échantillonnage.** Les éléments au-dessus du seuil passent avec un échantillon de 10 %, et seule la file reçoit toute l'attention.

Dites tôt au comptable ce qui change dans son travail. La personne qui saisissait vérifie désormais, et elle sait mieux que quiconque où l'ancien processus cachait ses exceptions. C'est de ses corrections que le système apprend.

Une mise en garde : ne changez pas de logiciel de comptabilité et n'ajoutez pas l'IA dans le même trimestre. Si les chiffres ne concordent pas, vous ne saurez pas lequel des deux changements en est la cause.

## Un exemple avec des chiffres inventés

Prenons un grossiste inventé, avec 400 factures fournisseurs par mois et un comptable qui passe 20 heures par semaine à la saisie et au rapprochement.

La file d'abord. Disons que le système est sûr de lui pour 85 % des factures : 400 × 0,85 = 340 passent directement et 60 attendent la vérification. À 2 minutes chacune, la file prend 60 × 2 = 120 minutes.

Un échantillon de 10 % du reste, c'est 34 factures à 1 minute chacune, soit 34 minutes. La vérification revient à 154 minutes par mois, un peu plus de 2,5 heures.

À la main, à 4 minutes par facture, les mêmes 400 prennent 1 600 minutes, soit environ 27 heures.

Passons à la rentabilité, avec la formule de l'article sur [le calcul de la rentabilité d'une automatisation](/fr/blog/automation-payback). Supposons que le temps du comptable coûte 30 $ de l'heure et que 70 % du travail de saisie et de rapprochement soit automatisable.

- Heures gagnées : 1 × 20 × 4,33 × 0,7 = 60,6 heures par mois.
- Économie : 60,6 × 30 $ = 1 818 $ par mois.
- Moins un coût de fonctionnement de 250 $ par mois : 1 568 $.
- Un coût de mise en place unique de 3 000 $ est rentabilisé en 3 000 $ ÷ 1 568 $ = 1,9 mois.

Dans cet exemple, le comptable ne disparaît pas. Environ 60 heures par mois passent de la saisie à la vérification, aux relances et aux travaux de fin de mois.

## Ce que l'IA ne peut pas faire ici

Elle ne peut pas traiter un document qu'elle n'a jamais reçu. Une pièce manquante est un trou qu'aucun modèle ne peut combler.

Elle ne peut pas savoir ce qu'on ne lui a pas dit. Un accord verbal, un contrat qui change en cours d'année, un achat personnel du dirigeant avec la carte de la société : il faut pour cela une personne qui connaît l'entreprise.

![Gravure d'un lourd coffre en fer avec une clé dans la serrure](./4.webp)

Elle peut se tromper avec assurance. Un modèle de langage produit parfois une valeur plausible qui ne figure pas sur la page : c'est pourquoi chaque chiffre doit pouvoir être rattaché à une pièce justificative.

Et elle ne peut pas suivre toute seule les changements de règles. Quelqu'un doit être chargé de mettre à jour les règles, les taux et les formulaires de rapports quand la loi change.

## Une règle de décision

Confiez une tâche quand elle représente un gros volume, se répète d'un mois sur l'autre, et que chaque résultat peut être vérifié d'après une pièce justificative. Commencez par la lecture des documents et le rapprochement bancaire, et gardez un seuil strict pour la file pendant les 3 premiers mois.

Gardez une tâche quand elle fixe une position fiscale, clôture une période ou se présente pour la première fois.

Si un produit ne peut pas montrer la source à côté du chiffre, ou ne peut pas être testé sur un mois passé de vos propres documents, ne lui confiez rien.

## Questions fréquentes

### L'IA peut-elle remplacer un comptable ou un expert-comptable ?

Non. Elle peut reprendre l'essentiel de la saisie et du rapprochement, ce qui fait passer le métier de la saisie des données à leur vérification. Le jugement, les positions fiscales et la signature restent à une personne qualifiée, tout comme la responsabilité juridique.

### La comptabilité tenue par l'IA est-elle assez précise pour qu'on s'y fie ?

Sur des documents propres et répétitifs, elle peut être très précise, et sur des documents inhabituels, elle fera des erreurs. La précision sur vos propres documents est le seul chiffre qui compte : testez donc un mois passé et comptez les erreurs. La confiance vient de la file de vérification et de l'échantillonnage, pas du modèle seul.

### Quelles tâches comptables automatiser en premier ?

La lecture des factures fournisseurs et le rapprochement des opérations bancaires. Les deux représentent un gros volume et se vérifient facilement d'après l'original. Les relances pour documents manquants viennent en troisième, à peu de frais.

### Peut-on confier sans risque des documents financiers à un système d'IA ?

Cela dépend du produit et de vos obligations. Demandez où les données sont stockées, qui peut y accéder, si elles servent à entraîner des modèles et comment elles sont supprimées. Si vous traitez les données d'autres personnes, vérifiez d'abord ce qu'exigent les règles de protection des données de votre pays.

Vous pouvez essayer vous-même la lecture de documents avec la démo de lecture de documents, dans [le Lab](/fr/lab).
