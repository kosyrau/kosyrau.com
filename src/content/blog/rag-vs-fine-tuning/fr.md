---
title: "RAG, fine-tuning ou long prompt : apprendre votre métier à l'IA"
description: "Choisir entre long prompt, RAG et fine-tuning pour répondre à partir de vos documents : un exemple de coût, une méthode de test et une règle de décision."
date: 2026-05-20
tags: [IA, Documents]
keywords: ["RAG ou fine-tuning", "RAG explication simple", "entraîner une IA sur les données de son entreprise", "base de connaissances IA", "RAG en entreprise", "génération augmentée par récupération"]
cover: ./cover.webp
coverAlt: "Gravure d'une salle de lecture de bibliothèque avec de hauts rayonnages et une échelle roulante"
---

Un modèle d'IA sait beaucoup de choses sur le monde et rien sur votre entreprise : votre grille tarifaire, vos contrats, vos procédures. Il existe trois façons de combler cet écart, et elles diffèrent beaucoup en coût et en effort. Cet article explique chacune, montre quand elle convient et vous donne un moyen de tester le résultat avant que quiconque s'y fie.

## Trois façons et une analogie

Imaginez un nouveau collaborateur compétent, le jour de son arrivée. Il a fait de bonnes études et n'a jamais vu votre manuel interne.

**Le long prompt**, c'est lui remettre le manuel entier et lui demander de le relire avant chaque réponse. Cela marche bien tant que le manuel est mince.

**Le RAG**, abréviation de « retrieval-augmented generation », c'est lui donner une armoire à dossiers avec un bon index. Pour chaque question, il sort les quelques pages qui comptent, les lit, répond et vous dit quelles pages il a utilisées.

**Le fine-tuning**, c'est l'envoyer en formation. Il en revient avec de nouvelles habitudes : un ton, un format, une façon de trier les cas. Il n'en revient pas en connaissant la grille tarifaire de ce mois-ci.

| | Long prompt | RAG | Fine-tuning |
| --- | --- | --- | --- |
| Ce que cela change | Ce que le modèle lit à chaque fois | Ce que le modèle lit à chaque fois | La façon dont le modèle se comporte |
| Convient à | Un petit ensemble de documents | Des archives volumineuses ou qui grossissent | Un style ou un format fixe à fort volume |
| Casse quand | Les documents dépassent la limite de lecture du modèle | La recherche rapporte les mauvaises pages | Les faits changent |
| Effort de réalisation | Des jours | Des semaines | Des semaines, plus de nombreux exemples rédigés |

## Le long prompt

Chaque modèle a une fenêtre de contexte : la quantité de texte qu'il peut lire en une fois, mesurée en tokens. Un token représente environ trois quarts d'un mot. J'ai expliqué comment les tokens sont comptés et facturés dans [le vrai coût de l'automatisation IA](/fr/blog/ai-automation-costs).

Ces fenêtres ont grandi. Google écrit que beaucoup de ses modèles Gemini acceptent [1 million de tokens ou plus](https://ai.google.dev/gemini-api/docs/long-context). Anthropic indique qu'une base de connaissances de moins de 200 000 tokens, soit environ 500 pages, [peut simplement être incluse dans le prompt](https://www.anthropic.com/engineering/contextual-retrieval), sans aucune récupération.

Pour une petite entreprise, la première option suffit donc souvent. Il n'y a pas d'étape de recherche qui puisse mal tourner, la réalisation est courte, et la mise à jour consiste à remplacer un fichier.

![Gravure d'un épais manuel fermé à fermoirs de laiton, à côté de lunettes repliées](./1.webp)

Elle a deux coûts. Vous payez chaque page à chaque question, même si les fournisseurs facturent le texte répété à un tarif réduit, celui du cache. Et les entrées très longues sont lues de façon moins égale : une étude de 2023 intitulée [Lost in the Middle](https://arxiv.org/abs/2307.03172) a constaté que les modèles exploitaient le mieux l'information placée au début ou à la fin d'une longue entrée, et le moins bien celle du milieu. Les modèles ont progressé depuis, mais c'est une raison de tester avec des questions dont la réponse se trouve loin à l'intérieur des documents.

## La récupération, étape par étape

Le nom RAG vient d'[un article de recherche de 2020](https://arxiv.org/abs/2005.11401), et l'idée est simple : chercher d'abord, puis répondre à partir de ce que la recherche a trouvé. Cela se fait en cinq étapes.

1. **Découper.** Chaque document est découpé en fragments, des passages de quelques centaines de tokens, avec le titre dont ils dépendent.
2. **Indexer.** Les fragments sont stockés pour deux types de recherche. L'une se fait par le sens : un embedding transforme un passage en une liste de nombres, de sorte que les passages qui parlent de la même chose se retrouvent proches les uns des autres. L'autre se fait par les mots exacts, ce qui attrape les numéros d'article et les codes produit.
3. **Chercher.** Pour chaque question, le système trouve les fragments les plus susceptibles de contenir la réponse. Un second passage peut les reclasser, pour que seuls les meilleurs arrivent au modèle.
4. **Répondre.** Le modèle reçoit la question, ces fragments et une consigne : ne répondre qu'à partir de ce texte, et le dire quand la réponse n'y est pas.
5. **Citer.** La réponse montre de quel document et de quel passage vient chaque affirmation.

La plupart des échecs se produisent aux étapes 1 et 3. Un tableau coupé en deux, ou une clause séparée du titre qui lui donne son sens, ne peut plus être retrouvé. Quand la recherche rapporte les mauvaises pages, le modèle répond à partir des mauvaises pages, poliment et avec aisance.

## Des sources dans chaque réponse

Une réponse qui indique sa source se vérifie en 10 secondes. Une réponse qui n'en a pas, il faut soit la croire, soit refaire la recherche, ce qui retire tout intérêt à la question.

Les citations révèlent aussi les erreurs du système lui-même. Si le passage cité n'a rien à voir avec la question, vous savez que la recherche a échoué, et vous savez où regarder.

Une bonne citation est étroite : le document, la section et la phrase citée. « Voir le manuel » n'est pas une source.

Dans certains domaines, la référence fait l'essentiel de la réponse. КадроВед AI, un assistant RH que j'ai construit pour la Biélorussie, [répond aux questions de droit du travail avec du RAG sur les textes réglementaires](/fr/work/kadroved) et génère des documents RH. Le droit est le cas le plus net pour la récupération : le texte change, et une réponse n'est utile que si elle nomme le texte réglementaire sur lequel elle s'appuie.

![Gravure d'un livre ouvert avec une loupe posée sur la page](./2.webp)

Le même soin s'applique à vous, lecteur de ces réponses. Sur les questions juridiques, fiscales ou RH, traitez le résultat comme un brouillon avec des références, vérifiez les règles en vigueur et consultez un professionnel quand la décision compte.

## Le fine-tuning

Le fine-tuning consiste à poursuivre l'entraînement d'un modèle existant sur vos propres exemples : de nombreuses paires « telle entrée, telle sortie idéale ». Ensuite, le modèle se comporte ainsi par défaut, sans qu'on le lui dise à chaque fois.

C'est le bon outil pour le comportement, pas pour la connaissance. Le guide d'OpenAI sur le sujet [sépare les deux problèmes](https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy) : quand le modèle manque d'information, donnez-lui du contexte par la récupération, et quand il a l'information mais répond de façon irrégulière, envisagez le fine-tuning.

Pour une petite entreprise en 2026, je le traite comme un dernier recours, pour trois raisons. Préparer de bons exemples prend du temps aux équipes, et le modèle entraîné est à refaire quand le modèle de base est retiré.

La troisième raison, c'est que l'option elle-même se referme. En mai 2026, OpenAI [a commencé à fermer le fine-tuning en libre-service aux organisations qui ne l'avaient jamais utilisé](https://developers.openai.com/api/docs/deprecations). Les modèles ouverts que vous hébergez vous-même peuvent toujours être ajustés, mais alors vous faites tourner des serveurs.

## Une comparaison de coûts avec des chiffres inventés

Prenez une entreprise qui a 400 pages de procédures et de grilles tarifaires, et des salariés qui posent 1 500 questions par mois.

À 500 mots par page, cela fait 200 000 mots, soit environ 267 000 tokens. Prenez un prix inventé de 3 $ par million de tokens en entrée et de 15 $ par million de tokens en sortie, et des réponses de 300 tokens chacune. La sortie est la même dans chaque option : 1 500 × 300 = 450 000 tokens, ce qui coûte 6,75 $.

**Long prompt.** Chaque question envoie les 267 000 tokens. Cela fait 1 500 × 267 000 = 400,5 millions de tokens, soit 1 201,50 $ par mois au plein tarif. Si le texte en cache est facturé au dixième, cela tombe à environ 120 $, et avec la sortie le mois coûte environ 127 $.

Une réserve sur cette remise : le texte n'est gardé en cache que peu de temps, elle dépend donc de questions qui arrivent régulièrement tout au long de la journée.

**RAG.** Chaque question envoie 6 fragments de 400 tokens plus 600 tokens de consignes et de question, 3 000 en tout. Cela fait 4,5 millions de tokens, soit 13,50 $. Ajoutez 6,75 $ de sortie et 30 $, chiffre inventé, pour héberger l'index de recherche, et le mois coûte environ 50 $.

| | Réalisation (inventé) | Par mois |
| --- | --- | --- |
| Long prompt, avec cache | 1 000 $ | 127 $ |
| RAG | 4 000 $ | 50 $ |

Le RAG fait économiser 77 $ par mois et coûte 3 000 $ de plus à réaliser. Sur le seul coût, il lui faut 3 000 ÷ 77 = 39 mois pour rattraper son retard : à cette taille, le long prompt gagne.

![Gravure de deux piles de pièces inégales à côté d'une petite bourse en cuir](./3.webp)

Multipliez maintenant les questions par 10. Au tarif du cache, le long prompt coûte 1 201,50 $ + 67,50 $ = 1 269 $ par mois. Le RAG coûte 135 $ + 67,50 $ + 30 $ = 232,50 $. La différence est d'environ 1 036 $ par mois, et le surcoût de réalisation est rentabilisé en moins de 3 mois.

La leçon : c'est le volume et la taille des documents qui décident, pas la mode. Le fine-tuning est absent du tableau parce qu'il ne résout pas cette tâche : il ne connaîtrait pas la grille tarifaire.

## Un jeu de test pour la qualité

Quelle que soit la voie choisie, testez-la de la même façon, avec des questions dont vous connaissez déjà la réponse.

1. Rassemblez 50 vraies questions de salariés ou de clients.
2. Incluez-en 10 dont la réponse ne figure pas du tout dans les documents.
3. Demandez à la personne qui connaît le sujet d'écrire la bonne réponse et la page où elle se trouve.
4. Passez les 50 et notez trois choses : la réponse est juste, la source citée est la bonne, et les 10 questions sans réponse reçoivent « je ne sais pas ».
5. Changez une seule chose à la fois et repassez le jeu.

Un score comme « 44 sur 50 », un dirigeant le lit sans glossaire. Je ne lancerais pas tant qu'une seule des 10 questions sans réponse reçoit une réponse inventée et pleine d'assurance.

Quand une question échoue, regardez d'abord le passage cité. Si le passage est le mauvais, la faute est dans la recherche. Si le passage est le bon et que la réponse est quand même fausse, la faute est dans les consignes ou dans le modèle.

Gardez le jeu. Repassez-le chaque fois que les documents, les consignes ou le modèle changent.

## Ce qu'aucune des trois ne sait faire

Aucune ne répare les documents. Deux versions d'une grille tarifaire qui se contredisent produiront deux réponses. Les scans au texte médiocre doivent d'abord être nettoyés, ce que j'ai traité dans [le traitement de documents par IA](/fr/blog/ai-document-processing).

Aucune ne gère les droits d'accès si vous ne les construisez pas. Un système de récupération montrera le fichier des salaires à quiconque le demande, si le fichier des salaires est dans l'index.

![Gravure d'un cadenas en laiton sur le moraillon qui ferme les portes d'une haute armoire](./4.webp)

La récupération est aussi faible sur les questions qui portent sur tout à la fois, comme « lesquels de nos 300 contrats ont une clause de pénalité ». Elle trouve des passages, elle ne compte pas à travers toutes les archives. Il faut pour cela une autre conception, où chaque contrat est lu une fois et où les faits vont dans un tableau.

Et aucune n'a raison à tous les coups. Pour les décisions qui comptent, une personne vérifie toujours, ce qui est le sujet de [la règle des 60-80 %](/fr/blog/human-in-the-loop).

## Une règle de décision

- **Commencez par un long prompt** quand les documents tiennent largement dans la fenêtre du modèle et que le nombre de questions est modeste.
- **Passez au RAG** quand les documents ne tiennent plus, quand tout le monde n'a pas le droit de voir les mêmes documents, quand chaque réponse doit renvoyer à un passage exact dans des archives volumineuses, ou quand le volume rend coûteux de tout relire.
- **Envisagez le fine-tuning** seulement une fois les faits réglés, quand le problème qui reste est le comportement : un format, un ton ou un classement répété à fort volume.

Les trois se combinent. Un système peut récupérer les faits et utiliser quand même un modèle ajusté pour les rédiger dans le style de la maison.

## Questions fréquentes

### Qu'est-ce que le RAG, en termes simples ?

Le RAG est une façon d'obliger un modèle d'IA à se documenter avant de répondre. Le système cherche dans vos documents les passages liés à une question et les donne au modèle, qui répond à partir de ce texte et le cite.

### Le RAG est-il meilleur que le fine-tuning ?

Ils résolvent des problèmes différents. Le RAG donne à un modèle des faits qu'il n'a pas, et le fine-tuning change sa façon de se comporter. Pour répondre à partir des documents d'une entreprise, la récupération ou un long prompt est presque toujours le bon point de départ.

### À partir de combien de documents le RAG devient-il utile ?

À titre indicatif, quelques centaines de pages tiennent encore dans un long prompt. Au-delà, ou quand le nombre de questions devient important, la récupération devient le choix pratique. L'exemple de coût ci-dessus montre comment vérifier avec vos propres chiffres.

### Le RAG empêche-t-il l'IA d'inventer ?

Il réduit le phénomène et le rend visible, parce que chaque affirmation peut être rattachée à un passage. Il ne le supprime pas, et c'est pourquoi le jeu de test contient des questions sans réponse.

Il y a une démo de lecture de documents dans [le Lab](/fr/lab) si vous voulez d'abord essayer l'idée à petite échelle.
