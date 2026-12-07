---
title: "Choisir un modèle d'IA en entreprise : coût, vitesse et qualité"
description: "Choisissez un modèle d'IA avec un jeu de test tiré de vos cas : mesurez la qualité, la vitesse et le coût par tâche, et voyez quand un petit modèle suffit."
date: 2026-08-05
tags: [IA, Outils]
keywords: ["comment choisir un modèle d'IA", "comparatif LLM pour entreprise", "quel modèle d'IA choisir", "coût et qualité des modèles d'IA", "routage de modèles d'IA", "évaluer un modèle d'IA"]
cover: ./cover.webp
coverAlt: "Gravure d'une cour d'écurie avec un cheval de trait et un petit poney à côté de deux charrettes"
---

De nouveaux modèles d'IA sortent plusieurs fois par an, et chacun arrive en tête d'un classement ou d'un autre. Un classement ne vous dira pas quel modèle lit correctement vos factures à un prix raisonnable. Cet article donne une méthode qui le peut : un petit jeu de test tiré de vos propres cas, et trois chiffres par modèle.

## Tokens et contexte, en mots simples

Deux termes reviennent dans toutes les grilles tarifaires, alors commençons par eux.

Un token est l'unité qu'un modèle lit et écrit. C'est un morceau de mot : selon la règle approximative d'OpenAI, [un token correspond à environ 4 caractères](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them), soit les trois quarts d'un mot anglais. Une lettre d'une page représente quelques centaines de tokens.

Les fournisseurs facturent au million de tokens, avec un prix pour ce que le modèle lit (l'entrée) et un prix plus élevé pour ce qu'il écrit (la sortie). Les grilles tarifaires d'[OpenAI](https://developers.openai.com/api/docs/pricing), d'[Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) et de [Google](https://ai.google.dev/gemini-api/docs/pricing) suivent toutes cette structure. À l'heure où j'écris, le plus grand modèle de la gamme d'un fournisseur coûte souvent 10 fois plus cher par token que le plus petit, et parfois bien davantage.

Le contexte, ou fenêtre de contexte, est la quantité de texte que le modèle peut garder sous les yeux en une fois : vos instructions, le document, la conversation jusque-là et sa propre réponse.

Pensez à un bureau. Un bureau plus grand accueille plus de papiers. Mais il est débarrassé après chaque demande : il faut tout y reposer pour la suivante, et vous payez chaque page à chaque fois.

Deux conséquences en découlent. Une entrée longue coûte de l'argent à chaque appel, même quand la réponse tient en un mot. Et un modèle ne se souvient pas de vos demandes précédentes, sauf si votre logiciel les lui renvoie.

## La tâche et le jeu de test

Les classements comparent les modèles sur des tests généraux : questions d'examen, problèmes de programmation, casse-têtes. Ils montrent quel modèle est fort en général. Ils ne montrent pas lequel sait lire le scan de travers d'une facture de votre fournisseur, et pour cela il vous faut votre propre test.

Commencez par la tâche, écrite en une phrase, avec son entrée et sa sortie. « À partir d'une facture fournisseur en PDF, renvoyer le nom du fournisseur, le numéro de facture, la date, le total et le montant de la taxe. » Ou encore : « À partir d'un e-mail de client, renvoyer l'une des 6 catégories et le numéro de commande, s'il y en a un. » Si vous n'arrivez pas à écrire cette phrase, aucun modèle ne l'écrira à votre place.

Rassemblez ensuite 20 à 50 cas réels. Réels, c'est-à-dire tirés du travail du mois dernier et non rédigés pour le test. Gardez les cas ingrats dans leur vraie proportion : le scan de biais, l'e-mail qui répond à une réponse, le document dans une deuxième langue.

![Gravure d'une série de poids gradués en laiton dans un coffret en bois à leur mesure](./1.webp)

Pour chaque cas, notez la bonne réponse. C'est la partie fastidieuse, mais aussi la plus précieuse, et elle revient à quelqu'un qui connaît le métier. Le résultat est ce que les ingénieurs appellent un jeu d'évaluation, et il survivra à tous les modèles que vous choisirez grâce à lui.

Enfin, décidez ce que « correct » veut dire avant de regarder le moindre résultat. Pour des champs extraits d'un document, chaque champ correspond exactement. Pour une catégorie, c'est la même catégorie. Pour une réponse rédigée, utilisez une courte liste de contrôle, jugée par une personne : elle répond à la question, elle n'invente rien, le ton est juste.

Fixez le seuil de réussite au même moment. Par exemple : 95 % de cas corrects, le reste étant rattrapé par une personne à la vérification. J'ai détaillé ce partage du travail dans [ce qui reste aux personnes après l'automatisation](/fr/blog/human-in-the-loop).

## Trois chiffres par modèle

Faites passer les mêmes cas par deux modèles d'un même fournisseur : le plus grand et l'un des plus petits. Donnez aux deux les mêmes instructions. Notez trois chiffres.

| Chiffre | Comment le mesurer | Ce qu'il décide |
|---|---|---|
| Qualité | La part des cas de test corrects selon votre règle | Si le modèle est capable ou non de faire le travail |
| Vitesse | Les secondes entre la demande et la réponse complète, dans le cas habituel et dans le pire | Si une personne peut l'attendre |
| Coût par tâche | Les tokens d'entrée et de sortie d'un cas type, multipliés par le tarif | Si votre volume reste abordable |

La qualité passe en premier, car une réponse rapide, bon marché et fausse a son propre coût. Quelqu'un doit la trouver et la corriger. Donnez un prix à une erreur, en minutes de travail d'une personne multipliées par le coût horaire, et la comparaison devient de l'arithmétique.

La vitesse compte quand une personne attend : un client dans un chat, un salarié qui remplit un formulaire. Pour un travail fait en arrière-plan, 2 secondes ou 20, cela ne change rien.

Le coût par tâche est le plus petit des trois chiffres et celui qui inquiète le plus. Multipliez-le par le volume mensuel avant de vous faire une opinion. À 0,02 $ par document, 2 000 documents coûtent 40 $ par mois, et 2 000 000 coûtent 40 000 $.

![Gravure d'une masse et d'un petit marteau de bijoutier côte à côte sur un établi](./2.webp)

Lisez ensuite les échecs, et pas seulement le score. Passez en revue chaque cas où chaque modèle s'est trompé. Les échecs se regroupent souvent : tous les scans, tous les longs e-mails, un même fournisseur. Un groupe est une bonne nouvelle, car un groupe se traite avec une règle.

La lecture est simple. Si les deux modèles atteignent le seuil, prenez le plus petit. Si seul le grand l'atteint, prenez-le, et vérifiez si des instructions plus claires et un ou deux exemples font monter le petit au niveau.

Si aucun des deux n'y arrive, regardez d'abord la définition de la tâche et les données. Il y a peu de chances qu'un troisième modèle sauve une tâche floue.

## Router les cas faciles vers un modèle moins cher

Le routage consiste à envoyer chaque cas au modèle le moins cher capable de le traiter. Un service courrier fait la même chose quand il pose les lettres ordinaires sur un bureau et les recommandés sur un autre.

Il y a deux façons simples de router.

1. **Par une règle vérifiable avant qu'un modèle ne tourne.** Le type de document, sa longueur, sa langue, le fait que ce soit un scan ou non. Les PDF propres vont au petit modèle et les scans au grand.
2. **Par escalade.** Le petit modèle répond en premier. Un contrôle décide ensuite si la réponse est acceptable : tous les champs obligatoires sont présents, le total est égal à la somme des lignes. Les réponses qui échouent passent au grand modèle, et ce qui échoue là passe à une personne.

Le routage ajoute un rouage de plus. Il y a deux jeux d'instructions à entretenir et deux modèles à tester après chaque changement. Il n'est rentable qu'à partir d'un certain volume, et l'exemple plus bas montre où se situe la limite.

![Gravure d'un levier d'aiguillage ferroviaire dressé près de deux voies qui s'écartent](./3.webp)

Pour la lecture de documents en général, y compris ce qu'il faut faire des cas qu'aucun modèle ne réussit, voyez mon article sur [le traitement de documents par IA](/fr/blog/ai-document-processing).

## Un plan pour les mises à jour de modèles

Un modèle tient plus de l'abonnement que de l'achat, car le fournisseur le modifiera. Les fournisseurs retirent les anciens modèles selon un calendrier publié : voyez les pages de retrait des modèles d'[OpenAI](https://developers.openai.com/api/docs/deprecations) et d'[Anthropic](https://platform.claude.com/docs/en/about-claude/model-deprecations). Le préavis se compte en mois, et après la date de retrait les demandes envoyées à l'ancien modèle échouent.

Quatre habitudes en font un événement de routine :

1. Gardez la version exacte du modèle dans un seul réglage : en changer tient alors en une seule modification, et non en une fouille dans le code.
2. Conservez le jeu de test et relancez-le à chaque changement de modèle ou d'instructions. Les 40 cas qui ont servi à choisir le modèle protègent désormais contre une baisse de qualité silencieuse.
3. Inscrivez les dates de retrait du fournisseur dans un agenda, avec un rappel 2 mois avant.
4. Gardez les instructions et les cas de test dans de simples fichiers qui ne dépendent d'aucun fournisseur : le modèle d'un deuxième fournisseur s'essaie alors en un après-midi.

Un modèle plus récent n'est pas automatiquement meilleur pour votre tâche. Il peut être meilleur en moyenne et moins bon sur vos factures, et c'est le jeu de test qui vous le dira.

## Un exemple avec des chiffres inventés

Une entreprise veut faire lire ses factures fournisseurs et les saisir dans son logiciel de comptabilité, 8 champs par facture. Tous les prix et tous les scores ci-dessous sont inventés.

Le jeu de test compte 40 factures réelles : 30 PDF propres et 10 scans. Un cas n'est compté correct que si les 8 champs correspondent.

| Mesure | Grand modèle | Petit modèle |
|---|---|---|
| PDF propres corrects | 30 sur 30 | 30 sur 30 |
| Scans corrects | 9 sur 10 | 4 sur 10 |
| Total correct | 39 sur 40 (97,5 %) | 34 sur 40 (85 %) |
| Secondes par facture | 7 | 2 |
| Coût par facture | 0,02 $ | 0,002 $ |

L'entreprise traite 2 000 factures par mois, dont 500 scans. Une erreur rattrapée à la vérification coûte 5 minutes du temps d'un comptable à 30 $ de l'heure, soit 2,50 $.

- **Tout au grand modèle.** Modèle : 2 000 × 0,02 $ = 40 $. Erreurs : 10 % de 500 scans font 50, et 50 × 2,50 $ = 125 $. Total : 165 $.
- **Tout au petit modèle.** Modèle : 2 000 × 0,002 $ = 4 $. Erreurs : 60 % de 500 scans font 300, et 300 × 2,50 $ = 750 $. Total : 754 $.
- **Avec routage, les PDF au petit et les scans au grand.** Modèle : 1 500 × 0,002 $ + 500 × 0,02 $ = 13 $. Erreurs : 50 × 2,50 $ = 125 $. Total : 138 $.

Le petit modèle paraît 10 fois moins cher et se révèle 4,6 fois plus coûteux, parce que les erreurs coûtent plus que les tokens. Le routage fait gagner 165 $ − 138 $ = 27 $ par mois, ce qui ne paiera pas un routeur. À ce volume, la réponse est le grand modèle pour tout, et ce sont les scans qu'il faut améliorer.

![Gravure d'un boulier en bois dont les rangées de boules sont poussées d'un côté](./4.webp)

Multipliez maintenant le volume par 100. À 200 000 factures par mois, la ligne du modèle s'élève à 4 000 $ si tout va au grand. Avec routage, elle est de 150 000 × 0,002 $ + 50 000 × 0,02 $ = 1 300 $. Une économie de 2 700 $ par mois justifie ce rouage supplémentaire.

La vitesse n'est jamais entrée dans la décision. Les factures sont traitées en arrière-plan, et personne ne les attend.

## Ce que le test ne peut pas vous dire

Un test de 40 cas est un instrument grossier. Un cas pèse 2,5 points de pourcentage : 95 % et 97,5 % sont donc le même résultat. Et 30 cas corrects sur 30 ne prouvent pas que le modèle ne se trompe jamais sur les PDF propres. Ils montrent que les échecs sont trop rares pour apparaître en 30 essais, alors continuez à compter les erreurs en usage réel.

Le test couvre les cas que vous avez pensé à y mettre, et le travail réel en apportera d'autres. Ajoutez chaque nouvel échec au jeu de test, et il deviendra plus utile de mois en mois.

Il ne dit pas où vont vos données. Savoir si vous avez le droit d'envoyer des documents de clients à tel fournisseur, et où ils sont traités, relève du contrat et du droit de la protection des données. Vérifiez les règles en vigueur, ou consultez un professionnel, avant d'envoyer le premier document réel.

Il mesure un modèle à un instant donné. Les temps de réponse varient avec la charge, et les fournisseurs mettent leurs modèles à jour : c'est pourquoi on garde le test et on le refait.

Il ne dit rien non plus d'un modèle qui agit, par exemple qui envoie des e-mails ou modifie des fiches. Cela demande un autre type de test et des limites plus strictes.

## Une règle de décision

1. Si la tâche ne s'écrit pas en une phrase, avec une entrée et une sortie, arrêtez-vous et définissez-la.
2. Si aucun modèle n'atteint votre seuil de réussite, corrigez les données ou la tâche, ou laissez le travail aux personnes.
3. Si le petit modèle atteint le seuil, utilisez-le.
4. Si seul le grand modèle l'atteint et que le coût mensuel du modèle reste sous 100 $ environ, utilisez-le et arrêtez d'optimiser. Votre temps coûte plus cher que la différence.
5. Si une personne attend la réponse, fixez d'abord un délai maximal, par exemple 3 secondes, et choisissez parmi les modèles qui le respectent.
6. N'ajoutez le routage que lorsque l'économie mensuelle rembourserait sa mise en place en moins d'un an.

## Questions fréquentes

### Quel est le meilleur modèle d'IA pour une entreprise ?

Aucun en particulier. Le modèle en tête d'un classement public peut faire moins bien qu'un plus petit sur vos documents. Testez-en deux ou trois sur 20 à 50 de vos propres cas et laissez les chiffres décider.

### Un modèle d'IA moins cher suffit-il ?

Pour des tâches étroites aux règles claires, comme trier des e-mails ou extraire des champs de documents propres, souvent oui. Il a tendance à décrocher sur des entrées désordonnées et sur les tâches qui demandent plusieurs étapes de raisonnement. Faites tourner les deux sur les mêmes cas et comptez.

### Combien de cas de test me faut-il ?

20 suffisent pour voir un grand écart et repérer des groupes d'échecs. 50 donnent une image plus stable. Ensuite, ajoutez des cas à mesure que de vrais échecs apparaissent, au lieu de bâtir un grand jeu à l'avance.

### Qu'est-ce qu'une fenêtre de contexte ?

C'est la quantité de texte qu'un modèle peut prendre en une fois, mesurée en tokens : instructions, documents, conversation et réponse réunis. Tout ce qui s'y trouve est payé à chaque demande. Les documents plus longs que la fenêtre doivent d'abord être découpés ou passés par une recherche, ce que j'ai expliqué dans [RAG, fine-tuning ou long prompt](/fr/blog/rag-vs-fine-tuning).

Pour voir à quoi ressemble la lecture d'un document en pratique, essayez la démo de lecture de documents dans le [Lab](/fr/lab).
