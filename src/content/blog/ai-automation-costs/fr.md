---
title: "Le vrai coût de l'automatisation IA : créer, exploiter, maintenir"
description: "Tout le budget d'une automatisation IA : cadrage, réalisation, intégrations, usage du modèle, hébergement, surveillance, maintenance, et un exemple chiffré."
date: 2026-05-05
tags: [Automatisation, ROI]
keywords: ["coût d'une automatisation IA", "combien coûte l'automatisation par l'IA", "coûts de fonctionnement de l'IA", "prix des tokens LLM", "coût de maintenance d'une automatisation", "budget d'automatisation"]
cover: ./cover.webp
coverAlt: "Gravure d'une locomotive à vapeur qui fait le plein d'eau et de charbon dans un petit dépôt"
---

La formule de rentabilité simple demande un seul coût : le prix de la réalisation. Une automatisation qui tourne en a plusieurs autres, certains payés une fois et d'autres chaque mois, et ce sont les coûts mensuels qui décident si l'économie est réelle. Cet article les énumère, explique comment l'utilisation de l'IA est tarifée, et déroule un budget complet pour un processus.

## Deux sortes de coûts

Pensez à une camionnette de livraison. Le prix d'achat est un chiffre, et le carburant, l'assurance et l'entretien forment une autre série de dépenses, qui ne s'arrête jamais. Une automatisation fonctionne de la même façon : il y a ce que vous payez pour l'obtenir, et ce que vous payez pour qu'elle continue de tourner.

| Coût | Quand | Ce qui le fait varier |
| --- | --- | --- |
| Cadrage | Une fois | À quel point le processus est déjà compris |
| Réalisation | Une fois | Le nombre d'étapes et d'exceptions |
| Intégrations | Une fois, puis entretien | Le nombre de systèmes touchés |
| Tests et formation | Une fois | Les heures de votre propre équipe |
| Utilisation du modèle | Chaque mois | Le volume et la longueur des documents |
| Hébergement et plateforme | Chaque mois | Fixe pour l'essentiel |
| Surveillance | Chaque mois | Les heures de quelqu'un |
| Maintenance et modifications | Chaque mois | La fréquence à laquelle votre activité change |

La [formule de rentabilité à quatre chiffres](/fr/blog/automation-payback) n'utilise que la deuxième ligne. C'est très bien pour un premier coup d'œil. Avant de signer quoi que ce soit, remplissez les sept autres.

## Le cadrage avant la réalisation

Le cadrage, c'est le travail qui consiste à découvrir comment le processus se déroule vraiment : qui fait quoi, à quelle fréquence, et où se cachent les exceptions. J'ai traité la partie mesure dans l'article sur [la façon de mesurer un processus avant de l'automatiser](/fr/blog/measure-process-before-automation).

Il a un prix même quand personne ne le facture. Vos collaborateurs passent des heures à expliquer leur travail et à sortir des exemples. Si une personne extérieure fait la cartographie, il y a aussi des honoraires. Mon Audit IA d'entreprise, qui figure sur [la page Services](/fr/services), coûte 950 $ et prend 1 à 2 semaines.

Sauter le cadrage ne supprime pas le coût. Cela le déplace dans la réalisation, où les mêmes questions ressurgissent sous forme de demandes de modification, à un prix plus élevé.

## La réalisation et les intégrations

La réalisation est le chiffre que tout le monde demande, et pour un processus elle devrait avoir un prix fixe, convenu avant le début du travail.

Ce qui fait le plus bouger ce prix, ce sont les intégrations. Une intégration est une connexion entre l'automatisation et l'un de vos systèmes : la boîte e-mail, le CRM, le logiciel de comptabilité, un tableur partagé. Pour chacun, il faut s'y connecter, y lire, y écrire et tester.

![Gravure de deux tuyaux en fer réunis par une bride boulonnée, avec un volant de manœuvre](./1.webp)

Les systèmes dotés d'une API, une porte qu'un logiciel ouvre aux autres logiciels, coûtent peu à connecter. Les vieux programmes installés sur un poste et les portails où seule une personne peut cliquer coûtent cher. Comptez donc les systèmes avant de demander un devis. Un processus qui touche 2 systèmes et un autre qui en touche 5 sont des projets différents, même quand les étapes se ressemblent.

Chaque intégration est aussi une future ligne de maintenance. Quand l'autre éditeur modifie son système, c'est votre connexion qui casse.

## Utilisation du modèle et prix des tokens

Le modèle d'IA se loue, et le loyer se paie au compteur. L'unité est le token, un morceau de mot. L'ordre de grandeur donné par OpenAI pour l'anglais est qu'[un token correspond à environ trois quarts d'un mot](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them), donc 100 tokens font à peu près 75 mots.

Des fournisseurs comme [OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) et [Google](https://ai.google.dev/gemini-api/docs/pricing) publient des prix par million de tokens. Trois choses dans ces grilles tarifaires comptent pour un budget.

- **L'entrée et la sortie sont tarifées séparément.** L'entrée, c'est tout ce que vous envoyez : les instructions et le document. La sortie, c'est ce que le modèle écrit en retour, et elle coûte plusieurs fois plus cher par token.
- **Les modèles existent en plusieurs tailles.** Les petits modèles coûtent une fraction du prix des plus grands, et beaucoup de tâches courantes n'ont pas besoin du plus grand.
- **Il y a des remises.** Le travail qui peut attendre est souvent à moitié prix environ grâce au traitement par lots, et le texte répété dans chaque requête, comme les instructions, peut être facturé à tarif réduit grâce à la mise en cache.

Je ne cite pas les prix actuels parce qu'ils changent. Lisez la grille tarifaire le jour où vous faites le budget, et notez la date à côté de tout ce que vous en recopiez.

## Une estimation de l'utilisation mensuelle

Vous n'avez pas besoin d'un développeur pour estimer la facture. Il vous faut un échantillon et une multiplication.

1. Comptez les unités par mois : documents, e-mails ou commandes.
2. Passez-en 20 vraies dans le modèle et relevez le nombre de tokens dans le rapport d'utilisation du fournisseur : entrée et sortie par unité.
3. Multipliez unités × tokens par unité ÷ 1 000 000 × le prix par million. Faites-le séparément pour l'entrée et la sortie.
4. Ajoutez 30 % pour les nouvelles tentatives, les documents plus longs et la croissance.

Deux détails piègent les gens. Le premier, c'est que les instructions sont envoyées avec chaque unité, si bien qu'un long prompt se paie des milliers de fois.

![Gravure d'un compteur à gaz en laiton aux cadrans vierges, avec un tuyau d'alimentation enroulé](./2.webp)

Le second, c'est que le ratio de trois quarts vaut pour un texte anglais. D'autres langues et des scans brouillons peuvent produire plus de tokens pour la même page, ce qui est une raison de plus de mesurer plutôt que de deviner.

## Hébergement, surveillance et maintenance

**L'hébergement**, c'est l'endroit où vit l'automatisation. C'est soit un abonnement à une plateforme d'automatisation, soit un petit serveur, et c'est en général la ligne la plus prévisible. J'ai comparé les plateformes dans [n8n, Make ou Zapier](/fr/blog/n8n-vs-make-vs-zapier).

**La surveillance** est la ligne que la plupart des budgets oublient. Les automatisations tombent en panne sans bruit : un fournisseur change la mise en page d'un e-mail, un mot de passe expire, un champ est renommé. Quelqu'un doit voir l'alerte et vider la file des éléments que le système n'a pas su traiter. Ce quelqu'un a un coût horaire.

**La maintenance**, c'est le travail qui la garde en vie pendant que le monde autour d'elle bouge. Les fournisseurs retirent les anciennes versions de modèles, et la remplaçante doit être testée sur vos documents avant la bascule. Les systèmes connectés sont mis à jour. Comme repère, je prévois 15 % à 20 % du prix de la réalisation par an.

## Demandes de modification et formation

Votre activité ne restera pas immobile pour l'automatisation. Un nouveau type de document, un nouveau fournisseur ou une nouvelle règle de validation représentent chacun un petit travail supplémentaire. Je réserve environ 10 % du prix de la réalisation par an pour les modifications, et je me méfierais d'un budget où cette ligne est vide.

La formation se paie en heures. Les personnes qui faisaient la tâche contrôlent maintenant ce que produit le système et traitent les exceptions, et elles doivent apprendre ce nouveau métier. La part qui leur reste est le sujet de [la règle des 60-80 %](/fr/blog/human-in-the-loop).

![Gravure d'une burette d'huile, d'une clé plate et d'un chiffon plié sur un établi](./3.webp)

Ne comptez pas ce temps de contrôle deux fois. La formule de rentabilité laisse déjà 20 % à 40 % des heures aux personnes, il est donc à l'intérieur de l'économie, pas en plus des coûts.

## Un budget détaillé avec des chiffres inventés

Reprenez l'exemple de l'article sur la rentabilité. Trois gestionnaires passent chacun 10 heures par semaine à recopier des commandes des e-mails dans un CRM, leur temps coûte 25 $ de l'heure, et la tâche est automatisable à 70 %. L'économie est de 3 × 10 × 4,33 × 0,7 × 25 $ = 2 273 $ par mois. Pour une réalisation à 6 000 $, le délai de rentabilité simple est de 2,6 mois.

Maintenant, le coût ponctuel complet.

| Poste ponctuel | Montant |
| --- | --- |
| Cadrage | 950 $ |
| Réalisation | 6 000 $ |
| Une intégration supplémentaire avec le logiciel de comptabilité | 1 200 $ |
| Tests et formation : 24 heures de salariés × 25 $ | 600 $ |
| **Total** | **8 750 $** |

Pour l'utilisation du modèle, disons qu'il y a 2 000 commandes par mois, et que l'échantillon montre 2 500 tokens en entrée et 500 tokens en sortie par commande. À un prix inventé de 3 $ par million de tokens en entrée et de 15 $ par million de tokens en sortie, l'entrée fait 5 millions de tokens × 3 $ = 15 $ et la sortie 1 million de tokens × 15 $ = 15 $. Avec 30 % en plus, 30 $ deviennent 39 $.

| Poste mensuel | Montant |
| --- | --- |
| Utilisation du modèle | 39 $ |
| Plateforme et hébergement | 50 $ |
| Surveillance : 1,5 heure par semaine × 4,33 × 25 $ | 162 $ |
| Maintenance : 15 % de 6 000 $ ÷ 12 | 75 $ |
| Modifications : 10 % de 6 000 $ ÷ 12 | 50 $ |
| **Total** | **376 $** |

L'économie nette est de 2 273 $ − 376 $ = 1 897 $ par mois, et le délai de rentabilité est de 8 750 $ ÷ 1 897 $ = 4,6 mois. C'est presque le double de la réponse simple, et le projet reste un bon candidat.

Deux choses ressortent. L'utilisation du modèle, le coût qui inquiète le plus les gens, est la plus petite ligne. La personne qui surveille le système est la plus grosse.

Maintenant, réduisez le processus : 1 gestionnaire au lieu de 3. L'économie tombe à 758 $ par mois, alors que les coûts de fonctionnement bougent à peine, car seule l'utilisation du modèle suit le volume. Même avec les mêmes 376 $, l'économie nette est de 382 $ et le délai de rentabilité de 8 750 $ ÷ 382 $ = 23 mois. La même réalisation est passée d'un oui facile à un oui douteux.

## Des coûts de fonctionnement bien en vue

Les coûts de fonctionnement grossissent quand personne ne les regarde. Quatre habitudes les gardent visibles.

- **Une ligne par automatisation** dans les comptes mensuels, et non une part d'une facture générale de logiciels.
- **Une clé distincte par automatisation.** Une clé est le mot de passe que votre système utilise auprès du fournisseur du modèle. Avec une clé par processus, le rapport d'utilisation du fournisseur répartit la facture pour vous.
- **Une limite de dépense ou une alerte** dans la console du fournisseur, là où elle est proposée, réglée un peu au-dessus de l'estimation.
- **Le coût par unité.** Divisez le coût de fonctionnement du mois par le nombre d'unités traitées. Dans l'exemple, 376 $ ÷ 2 000 commandes font environ 0,19 $ par commande.

Ce dernier chiffre est celui à suivre dans le temps.

![Gravure d'un niveau d'eau en verre sur une chaudière, avec une lanterne à main à côté](./4.webp)

Si le coût par unité monte alors que le volume est stable, quelque chose a changé : un prompt plus long, davantage de nouvelles tentatives ou un modèle plus gros que ce dont la tâche a besoin.

## Ce qu'un budget ne peut pas prévoir

Un budget est une estimation faite avant que le système ait rencontré du vrai travail. Les fournisseurs changent leurs prix, dans les deux sens. Le volume augmente ou diminue. La précision peut dériver quand les documents entrants changent de forme, et le coût d'une erreur qui passe entre les mailles, comme une facture fausse envoyée à un client, n'entre dans aucun tableau.

Traitez donc les chiffres comme un premier jet. Après 3 mois d'utilisation réelle, remplacez chaque estimation par le chiffre réel et refaites le calcul de rentabilité.

## Une règle de décision

Déduisez les coûts de fonctionnement mensuels de l'économie avant de diviser. Si le délai de rentabilité net est inférieur à un an, le processus est un bon candidat. S'il dépasse deux ans, automatisez d'abord autre chose.

J'ajoute deux vérifications de mon cru. Si les coûts de fonctionnement mangent plus d'un tiers environ de l'économie brute, le processus est trop petit ou la conception trop lourde. Et si personne ne peut être désigné comme la personne qui surveille le système, ne le construisez pas encore.

## Questions fréquentes

### Combien coûte une automatisation IA pour une petite entreprise ?

Pour un processus, comptez un coût ponctuel pour le cadrage, la réalisation et les intégrations, plus un coût mensuel de fonctionnement. Mon Sprint d'automatisation, qui couvre un processus de bout en bout, commence à 3 500 $. La partie mensuelle dépend du volume et de la personne qui surveille le système, et le budget détaillé ci-dessus montre comment l'estimer.

### Que sont les tokens dans la tarification de l'IA ?

Les tokens sont les morceaux de texte qu'un modèle lit et écrit, soit à peu près trois quarts d'un mot anglais chacun. Les fournisseurs facturent par million de tokens, avec un prix pour ce que vous envoyez et un prix plus élevé pour ce que le modèle écrit en retour.

### Le modèle d'IA est-il le plus gros coût de fonctionnement ?

Souvent non. Dans le budget détaillé ci-dessus, c'est la plus petite ligne, et les heures de la personne qui surveille le système coûtent quatre fois plus. Le modèle devient le coût principal à fort volume ou quand de très longs documents sont envoyés avec chaque requête.

### Quel budget prévoir pour la maintenance ?

Mon repère est de 15 % à 20 % du prix de la réalisation par an, plus environ 10 % pour les modifications et une heure ou deux par semaine de l'attention de quelqu'un.

Calculez l'économie brute dans le [calculateur de rentabilité](/fr/lab#roi), puis déduisez vos coûts de fonctionnement mensuels avant de vous fier au résultat.
