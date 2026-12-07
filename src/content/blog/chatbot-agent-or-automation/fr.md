---
title: "Chatbot, agent IA ou automatisation simple : lequel choisir"
description: "Trois questions et un tableau de décision pour savoir si un processus demande un workflow à règles fixes, un chatbot ou un agent IA, et ce que coûte chacun."
date: 2026-03-19
tags: [Agents IA, Automatisation]
keywords: ["chatbot ou agent IA", "agent IA ou workflow d'automatisation", "types d'automatisation par l'IA", "automatisation par règles ou IA", "comment choisir une automatisation IA"]
cover: ./cover.webp
coverAlt: "Gravure d'une bifurcation ferroviaire à trois voies divergentes avec un aiguilleur à son levier"
---

« L'automatisation par l'IA » se vend comme un seul produit. En pratique, ce sont trois machines différentes : un workflow qui suit des règles fixes, un chatbot qui répond à partir de vos connaissances, et un agent qui décide et agit. Cet article vous donne trois questions et un tableau de décision pour choisir entre elles avant de payer pour la mauvaise.

## Trois machines sous un même nom

Un **workflow** est une recette. Quand ceci arrive, fais cela, puis cela. Chaque étape a été décidée par la personne qui l'a construit.

Un **chatbot** est un collègue qui a beaucoup lu, assis au guichet d'accueil. Il répond aux questions à partir des documents que vous lui avez donnés, et il ne fait rien d'autre.

Un **agent** est un employé débutant avec un objectif et un ensemble d'outils. Il lit la situation, choisit lui-même l'étape suivante et l'exécute.

La différence qui compte, c'est qui décide de l'étape suivante. Dans un workflow, le concepteur a tout décidé à l'avance. Dans un chatbot, il n'y a pas d'étape suivante, seulement une réponse. Dans un agent, le modèle décide pendant que le travail se fait.

Les entreprises qui fabriquent les modèles tracent la même ligne. Le guide d'Anthropic, [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), sépare les workflows, où les étapes sont fixées dans le code, des agents, où le modèle dirige son propre processus. Le guide d'OpenAI, [A practical guide to building agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/), dit qu'un simple chatbot n'est pas un agent et que, lorsqu'une tâche n'en a pas clairement besoin, « une solution déterministe peut suffire ». Déterministe signifie que la même entrée donne toujours la même sortie.

## L'automatisation simple : des étapes fixes pour des règles stables

Un workflow relie vos outils et fait circuler les données entre eux selon des règles. Un formulaire est envoyé, une affaire apparaît dans le CRM, une tâche est créée pour un gestionnaire, un e-mail de confirmation part. Rien de tout cela ne demande d'IA. Des outils comme n8n, Make et Zapier existent précisément pour cela, et je les compare dans [n8n, Make ou Zapier : comment je choisis pour chaque tâche](/fr/blog/n8n-vs-make-vs-zapier).

L'idée est plus ancienne que les ordinateurs. Le métier Jacquard de 1804 tissait son motif à partir de cartes perforées, une étape fixe après l'autre.

Le CRM derrière ce site a une règle du même genre : quand une affaire entre dans une étape, une tâche est créée. Il n'a pas d'opinions et ne prend aucune initiative, et c'est ce que j'attends de lui.

![Gravure d'une boîte à musique en laiton ouverte montrant son cylindre à picots et son peigne en acier](./1.webp)

Un workflow peut contenir une étape d'IA et rester un workflow. Lire une facture PDF avec un modèle et écrire les chiffres dans un tableau, c'est une étape fixe dans une séquence fixe. Le modèle remplit les champs. Il ne choisit pas ce qui se passe ensuite.

Les workflows conviennent quand les données d'entrée arrivent sous une forme connue (un formulaire, une ligne de tableur, une notification de paiement) et que les règles tiennent sur une page. Ils peinent quand l'entrée est du texte libre, ou quand une nouvelle branche pousse sur les règles chaque semaine.

## Un chatbot : des réponses tirées de vos connaissances

Un chatbot reçoit une question en langage courant et rédige une réponse à partir de documents que vous avez fournis : une grille tarifaire, des conditions, des descriptions de produits, des textes réglementaires. Le nom technique de « cherche d'abord dans mes documents, réponds ensuite » est RAG, abréviation de retrieval-augmented generation.

Deux de mes propres projets fonctionnent ainsi. Le consultant IA de ce site répond aux questions sur les services, les prix et le déroulement d'un projet, et précise que, pour un devis ferme, il faut quand même passer par moi. КадроВед AI, un assistant RH, répond aux questions de droit du travail à partir du texte de la réglementation.

Un chatbot lit et écrit. Il ne modifie rien dans vos systèmes, ce qui le rend plus sûr qu'un agent. Il n'est pas inoffensif pour autant, car une mauvaise réponse reste la réponse de votre entreprise. En 2024, un tribunal canadien a ordonné à [Air Canada d'indemniser un client](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do) après que le chatbot de son site eut affirmé qu'un tarif de deuil pouvait être demandé après l'achat du billet, ce que les règles de la compagnie n'autorisaient pas.

Les chatbots conviennent quand les gens posent les mêmes 40 questions sous 400 formulations, que les réponses existent par écrit et qu'une personne est disponible pour tout ce qui sort de ces documents.

## Un agent : un objectif, des outils et une boucle

Un agent reçoit un objectif, un ensemble d'outils et la permission de s'en servir. Un outil, ici, est une action que le modèle peut appeler : consulter un agenda, créer une réservation, envoyer un e-mail, émettre un remboursement. [MCP expliqué simplement](/fr/blog/mcp-for-business-owners) explique comment ces outils sont branchés.

L'agent travaille en boucle. Il lit la situation, choisit un outil, regarde le résultat et décide de la suite, jusqu'à ce que l'objectif soit atteint ou qu'il abandonne et appelle une personne.

![Gravure d'une barre à roue à côté d'un habitacle de compas en laiton sur un pont en bois](./2.webp)

Les agents conviennent au travail dont le chemin change d'un cas à l'autre. La même demande prend 2 étapes pour un client et 7 pour un autre, et personne ne peut dessiner le schéma complet.

Cette souplesse a un prix. Un agent fait plusieurs appels au modèle par tâche, donc chaque tâche coûte plus cher à exécuter. Comme il choisit ses propres étapes, vous ne pouvez pas tester tous les chemins avant le lancement, seulement un large échantillon.

Chaque outil que vous lui confiez est aussi une action qu'il peut exécuter au mauvais moment. Je passe en revue les bases dans [Agents IA pour les petites entreprises : ce qu'ils font et ce qu'ils ne font pas](/fr/blog/ai-agents-for-small-business).

## Les trois questions

Pour situer un processus, posez trois questions dans cet ordre.

1. **Les données d'entrée sont-elles structurées ?** Une entrée structurée a des champs fixes : un formulaire web, une ligne dans un tableau, une commande de la boutique. Une entrée non structurée, c'est du texte libre, un message vocal ou une lettre scannée.
2. **Les règles sont-elles stables ?** Des règles stables peuvent être écrites une fois et rester vraies pendant des mois. Des règles instables dépendent du contexte, des exceptions et du jugement.
3. **Une mauvaise action coûte-t-elle cher ?** Une mauvaise étiquette sur un ticket ne coûte rien. Un mauvais remboursement, une mauvaise clause de contrat ou une mauvaise promesse à un client coûtent de l'argent ou de la confiance, et certaines de ces erreurs ne se rattrapent pas.

Une entrée structurée et des règles stables désignent un workflow, quel que soit le risque. Le risque se trouve dans les règles, et vous pouvez les lire.

Une entrée non structurée avec des réponses stables désigne un chatbot, ou un workflow avec une étape d'IA qui transforme le texte en champs. Le modèle s'occupe de la formulation. Les règles décident toujours de l'action.

Une entrée non structurée et des règles instables, c'est le territoire de l'agent. Ici, la troisième question décide du degré de liberté qu'il reçoit. Là où une mauvaise action est peu coûteuse et réversible, l'agent peut agir seul. Là où elle coûte cher, l'agent prépare l'action et une personne l'approuve.

![Gravure d'une lampe de sûreté de mineur à toile métallique posée sur un rebord de pierre brute](./3.webp)

Un test pour la troisième question : imaginez que la machine se trompe 1 fois sur 50. Si vous haussez les épaules et corrigez, automatisez l'action. Si vous perdez un client, gardez une personne à la dernière étape.

## Coûts et défaillances côte à côte

| | Workflow | Chatbot | Agent |
|---|---|---|---|
| Qui décide de l'étape suivante | Le concepteur, à l'avance | Personne, il ne fait que répondre | Le modèle, pendant le travail |
| Entrée qu'il traite | Champs structurés | Questions en texte libre | Texte libre, fichiers, cas mixtes |
| Peut modifier vos systèmes | Oui, selon une règle fixe | Non | Oui, de son propre choix |
| Coût de fonctionnement | Fixe et faible | Au message | À la tâche, plusieurs appels au modèle |
| Défaillance typique | S'arrête sur une entrée inattendue | Une réponse fausse, donnée avec assurance | Une mauvaise action |
| Tests avant le lancement | Chaque branche | Une liste de vraies questions | De nombreux cas, puis une surveillance |

Les défaillances ne font pas toutes le même bruit. Un workflow, en général, s'arrête, et quelqu'un remarque la file d'attente. Un chatbot échoue sans bruit, dans une phrase fluide qui sonne juste. Un agent peut échouer sans bruit et continuer, et c'est pourquoi ses actions ont besoin d'un journal qu'une personne lit.

Le coût de réalisation suit le même ordre : un workflow est le moins cher à construire et à modifier, et un agent est le plus cher, surtout à cause des tests et des garde-fous autour de ses outils.

## Un tableau de décision avec des exemples

| Processus | Entrée | Règles | Mauvaise action | Ce qui convient |
|---|---|---|---|---|
| Formulaire du site vers le CRM, tâche et e-mail de confirmation | Structurée | Stables | Peu coûteuse | Workflow |
| Factures PDF vers un tableau comptable | Semi-structurée | Stables | Repérée au contrôle | Workflow avec une étape de lecture par IA |
| Questions sur les prix, la livraison et les conditions | Texte libre | Écrites | Modérée | Chatbot avec relais vers une personne |
| Réservation et report par chat | Texte libre | Plutôt stables | Réversible | Agent avec une courte liste d'outils |
| Remboursements, modifications de contrat, questions juridiques | Toute entrée | Jugement | Coûteuse | Une personne, avec un brouillon préparé par l'IA |

La plupart des systèmes réels mélangent les trois. Un chatbot répond à la question, un workflow crée l'affaire, et un agent ne traite que les conversations qui n'entrent dans aucun des deux. L'erreur est de confier tout le processus à la machine la plus puissante parce qu'elle peut, en théorie, tout faire.

## Un exemple avec des chiffres inventés

Prenons une entreprise qui loue du matériel de chantier. 2 coordinateurs passent chacun 15 heures par semaine sur les demandes entrantes, et leur temps coûte 30 $ de l'heure. Cela fait 2 × 15 × 4,33 = 129,9 heures par mois. Disons 130 heures, soit 3 900 $.

Les trois questions répartissent ces heures en trois tas.

- **Demandes de réservation venues du formulaire du site : 60 % des heures, soit 78 par mois.** Entrée structurée, règles stables. Un workflow vérifie la disponibilité, crée la réservation et envoie la confirmation. Il prend en charge 80 % de ce tas : 62,4 heures.
- **Questions sur les cautions, la livraison et les conditions : 25 %, soit 32,5 heures.** Du texte libre, mais les réponses sont écrites. Un chatbot répond et passe le reste à un coordinateur. Il prend en charge 60 % de ce tas : 19,5 heures.
- **Modifications, dégâts et litiges : 15 %, soit 19,5 heures.** Règles instables et erreurs coûteuses. Ce tas reste aux personnes.

Heures gagnées : 62,4 + 19,5 = 81,9 par mois, soit 63 % du total. À 30 $ de l'heure, cela fait 2 457 $ par mois.

![Gravure d'une brouette de chantier contenant une pelle, un seau et un rouleau de corde](./4.webp)

Disons que le workflow coûte 3 500 $ à construire et le chatbot 4 000 $, et que les deux ensemble coûtent 150 $ par mois de fonctionnement. L'économie nette est de 2 457 $ − 150 $ = 2 307 $ par mois. Le délai de rentabilité est de 7 500 $ ÷ 2 307 $ = 3,3 mois.

Rien dans ce plan n'a demandé d'agent. Le tas qui ressemble le plus à un travail d'agent, les litiges, est celui où une mauvaise action coûte le plus cher : il est donc resté aux coordinateurs. Le calcul lui-même vient de [Comment calculer la rentabilité d'une automatisation](/fr/blog/automation-payback).

## Ce que les trois questions laissent de côté

Les questions trient les processus. Elles ne vous disent pas si un processus mérite d'être automatisé tout court, et certains travaux devraient rester manuels pour des raisons qui n'ont rien à voir avec la technologie. Je les énumère dans [Les processus que je n'automatiserais pas](/fr/blog/processes-not-to-automate).

Les étiquettes sont aussi moins nettes que mon tableau. Beaucoup de produits vendus comme des agents sont des chatbots ou des workflows avec un modèle à l'intérieur. Ignorez l'étiquette. Demandez qui décide de l'étape suivante et ce que la chose a le droit de modifier.

Un chatbot ne vaut que ce que valent les documents derrière lui. Si vos prix vivent dans trois tableurs qui se contredisent, le chatbot en choisira un. Réparez la source avant de construire la machine.

Aucune des trois ne rend les personnes inutiles. Chacune les déplace vers le contrôle, les exceptions et le jugement.

## La règle de décision

Prenez la machine la plus simple qui convient, dans cet ordre.

Si l'entrée est structurée et que les règles tiennent sur une page, construisez un workflow et arrêtez-vous là.

Si les gens posent des questions et que les réponses sont écrites, ajoutez un chatbot avec un relais clair vers une personne.

Si le chemin change d'un cas à l'autre et qu'un mauvais pas se rattrape à peu de frais, utilisez un agent avec une courte liste d'outils et un journal.

Si une mauvaise action coûte cher, laissez la machine préparer et une personne décider, quelle que soit la machine.

## Questions fréquentes

### Un chatbot est-il un agent IA ?

Pas selon la définition habituelle. Un chatbot répond aux questions à partir des connaissances qu'on lui a données et n'exécute aucune action dans d'autres systèmes. Il devient un agent quand il reçoit des outils, comme la création d'une réservation, et décide lui-même quand s'en servir.

### Ai-je besoin de l'IA pour automatiser un processus ?

Souvent, non. Si l'entrée arrive dans des champs fixes et que les règles sont stables, un workflow à règles fixes fait le travail à moindre coût et se comporte de la même façon à chaque fois. L'IA mérite sa place quand l'entrée est du texte libre, des documents ou de la parole.

### Puis-je commencer par un workflow et ajouter un agent plus tard ?

Oui, et c'est l'ordre que je recommande. Le workflow traite les cas propres dès le premier jour et vous montre, par ses échecs, quels cas n'entrent pas dans les règles. Ces cas sont le cahier des charges d'un futur chatbot ou d'un futur agent.

## L'étape suivante

Le moyen le plus rapide de sentir la différence, c'est de regarder un agent travailler. La démo d'agent commercial du [Lab](/fr/lab) montre chaque appel d'outil au moment où il se produit.
