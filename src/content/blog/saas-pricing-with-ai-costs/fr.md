---
title: "Fixer le prix d'un SaaS quand l'IA est le plus gros coût"
description: "Calculez le coût mensuel d'un utilisateur en appels d'IA, choisissez entre prix par utilisateur, usage, crédits et forfaits, et protégez la marge par des limites."
date: 2026-07-21
tags: [SaaS, Tarifs]
keywords: ["tarification SaaS IA", "tarification à l'usage", "tarification par crédits", "coût LLM par utilisateur", "stratégie de prix SaaS", "marge des fonctionnalités IA"]
cover: ./cover.webp
coverAlt: "Gravure d'une maison de péage au bord d'une route de campagne, un voyageur attendant à la barrière"
---

Un logiciel classique ne coûte presque rien à fournir à un utilisateur de plus, donc un prix mensuel fixe fonctionne. Un produit bâti sur des modèles d'IA paie chaque requête, et un seul client assidu peut coûter plus qu'il ne paie. Cet article montre comment calculer le coût par utilisateur, choisir un modèle de tarification et fixer des limites avant que n'arrive la première grosse facture du fournisseur du modèle.

Je construis mes propres produits SaaS d'IA : [Accountant AI](/fr/work/accountant-ai), [КадроВед AI](/fr/work/kadroved), un assistant RH, et [SubmitPilot](/fr/work/submitpilot). La méthode ci-dessous est celle que j'utilise pour traiter la question.

## Pourquoi le prix fixe ne tient pas

Une formule à prix fixe est un pari : tous les clients coûtent à peu près la même chose à servir. Avec un logiciel classique, le pari est sûr. Un client qui se connecte 50 fois par jour consomme un peu plus de temps serveur qu'un client qui se connecte deux fois, et la différence est trop petite pour se voir.

Avec l'IA, la différence se voit sur la facture. Chaque question, chaque document généré et chaque fichier traité est un appel payant à un modèle. Un client qui utilise le produit 10 fois plus coûte environ 10 fois plus.

L'usage est rarement régulier, d'ailleurs. Attendez-vous à ce qu'un petit groupe de gros utilisateurs produise une grande part des requêtes, et vérifiez la répartition réelle dans vos propres journaux. Avec un prix fixe, les clients qui aiment le plus le produit sont ceux sur lesquels vous perdez de l'argent.

## Le coût par utilisateur et par mois

Commencez par l'unité dans laquelle les fournisseurs facturent. Un token est un morceau de mot : selon le repère donné par OpenAI, [un token représente environ trois quarts d'un mot anglais](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them). Le modèle lit des tokens, c'est l'entrée : vos instructions, la question du client, les documents que vous joignez. Puis il écrit des tokens, c'est la sortie.

Les grilles tarifaires d'[OpenAI](https://developers.openai.com/api/docs/pricing), d'[Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) et de [Google](https://ai.google.dev/gemini-api/docs/pricing) sont construites de la même façon : un prix par million de tokens d'entrée et un prix plus élevé par million de tokens de sortie, différents pour chaque modèle. À l'heure où j'écris, la sortie coûte plusieurs fois plus cher que l'entrée chez les trois, et les plus grands modèles coûtent bien des fois plus cher que les plus petits. Consultez les grilles en vigueur, car elles changent.

Le coût d'une action dans votre produit est alors :

coût par action = (tokens d'entrée × prix d'entrée + tokens de sortie × prix de sortie) ÷ 1 000 000

Trois choses rendent le chiffre réel plus élevé que la première estimation :

- **L'entrée cachée.** Les instructions que vous envoyez avec chaque requête, les passages que vous allez chercher et joignez, l'historique de la conversation. Dans un chat, chaque nouveau message renvoie les précédents.
- **Plusieurs appels par action.** Un seul bouton « Générer le rapport » peut cacher 5 appels.
- **Les nouvelles tentatives et les échecs.** Un appel qui expire ou renvoie un résultat inutilisable est payé quand même.

N'estimez donc pas à partir du prompt que vous avez écrit. Enregistrez les tokens de chaque appel réel dès le premier jour, avec le client et l'action concernés, et lisez les chiffres dans le journal.

![Gravure d'un tas de charbon sur une bascule en fer à poids coulissant](./1.webp)

Relevez ensuite deux chiffres par mois. Le premier est celui du client type, celui du milieu de la liste. Le second est celui du gros client, celui qui consomme plus que 95 autres sur 100. Une moyenne seule cache justement les clients qui font craquer la formule.

## Quatre modèles de tarification

| Modèle | Comment il fonctionne | Convient quand | Risque principal |
|---|---|---|---|
| Par utilisateur | Un prix fixe par utilisateur et par mois | L'usage par utilisateur est faible et régulier | Les gros utilisateurs coûtent plus qu'ils ne paient |
| À l'usage | Le client paie au document, à la réponse ou à la tâche | Les volumes varient beaucoup d'un client à l'autre | La facture est difficile à prévoir, donc les acheteurs hésitent |
| Crédits | Le client achète un pack ; chaque action en consomme une partie | Le coût des actions varie beaucoup | Les crédits demandent des explications, et ceux qui restent provoquent des litiges |
| Forfaits avec limite | Un prix fixe comprend une quantité définie ; au-delà, c'est en supplément | La plupart des produits professionnels | La limite doit venir de données réelles |

Le prix par utilisateur est le plus facile à vendre, car un acheteur multiplie deux nombres et obtient un budget. Il ne tient que tant que le coût d'IA par utilisateur reste petit à côté du prix.

La tarification purement à l'usage est la plus honnête sur les coûts et la plus difficile à acheter. La personne qui valide un outil veut savoir ce qu'il coûtera le mois prochain.

Les crédits placent une monnaie unique entre vos coûts et les actions du client. C'est utile quand une réponse courte et une analyse de 40 pages cohabitent dans le même produit. Cela vous permet aussi de changer le coût d'une action sans réécrire les formules.

![Gravure d'un rouleau de tickets en papier à côté de la pince à poinçonner en acier d'un contrôleur](./2.webp)

C'est par les forfaits avec limite que je commencerais pour la plupart des produits professionnels : un prix mensuel connu, une quantité incluse claire et un prix affiché pour le supplément. Cela se lit comme un forfait téléphonique, et tout le monde sait déjà en lire un.

Quel que soit le modèle choisi, vendez dans des unités que le client reconnaît : documents, réponses, rapports. Les tokens sont votre unité de coût, et personne en dehors de votre équipe ne devrait avoir à raisonner en tokens.

## Les règles de marge

Le coût fixe le plancher d'un prix. La valeur fixe le prix lui-même. Si le produit fait gagner 20 heures par mois à un client, fixez le prix par rapport à ces heures, et servez-vous du coût uniquement pour vérifier qu'aucune formule ne peut perdre de l'argent.

Mes règles de travail pour cette vérification :

1. Pour le client type d'une formule, le coût d'IA reste sous 25 % du prix de la formule.
2. Pour un client qui consomme tout ce que la formule comprend, il reste sous 50 %.
3. Aucun client ne peut coûter plus qu'il ne paie. Chaque formule a une limite, ou un prix à l'unité au-delà.
4. L'essai gratuit a un plafond en unités. Il n'est jamais « illimité pendant 14 jours ».

Ces pourcentages sont mes repères personnels, et aucune norme du secteur ne les soutient. La place qu'ils laissent sert à tout ce qu'un produit coûte par ailleurs : l'hébergement, le support, les frais de paiement, et le mois où un prompt devient plus lourd que prévu. J'ai passé ces lignes en revue dans [le vrai coût de l'automatisation IA](/fr/blog/ai-automation-costs).

Avant d'augmenter un prix, regardez du côté des coûts. Envoyez les requêtes faciles à un modèle plus petit. Raccourcissez ce que vous joignez à chaque appel. Utilisez les remises des fournisseurs pour le travail qui peut attendre : à l'heure où j'écris, OpenAI, Anthropic et Google affichent chacun le traitement par lots à moitié prix, et l'entrée répétée lue depuis un cache à une fraction du tarif normal.

## Limites, usage raisonnable et compteur de consommation

Une limite ne protège la marge que si le produit sait quoi faire quand un client l'atteint. Décidez-le avant le lancement, et écrivez-le sur la page des tarifs.

Il y a trois options honnêtes. La première est un arrêt net jusqu'à la période suivante, avec un bouton pour acheter davantage. La deuxième est un dépassement payant, à un prix à l'unité affiché. La troisième est un atterrissage en douceur : le produit continue de fonctionner sur un modèle plus petit et moins cher, ou plus lentement, jusqu'à la remise à zéro de la période.

Ce qui ne fonctionne pas, c'est une vague mention d'« usage raisonnable » sans chiffre derrière. Le client ne peut rien planifier avec, et vous finissez par la faire respecter par e-mail.

Ajoutez une seconde limite, technique : un plafond de requêtes par minute pour chaque compte. Elle n'a rien à voir avec la tarification. Elle empêche un script, un bug ou un identifiant volé de dépenser un mois de budget en une heure.

![Gravure d'une grosse bougie marquée d'anneaux, à moitié consumée dans un bougeoir en laiton](./3.webp)

Montrez ensuite aux clients où ils en sont :

- un compteur dans le tableau de bord : consommé et inclus, dans les unités de la formule ;
- une alerte par e-mail et dans le produit à 80 % et à 100 % ;
- un journal de consommation avec la date, l'action et les unités dépensées ;
- la date de remise à zéro et le prix du supplément, juste à côté du compteur.

Avec un compteur visible, la limite n'est plus une surprise : c'est une décision que le client prend à l'avance. Cela devrait aussi faire baisser le nombre de messages au support qui commencent par « pourquoi ça s'est arrêté ».

## Un exemple avec des chiffres inventés

Prenons un assistant documentaire pour petites entreprises. Les prix sont inventés ici pour faciliter le calcul et ne correspondent à la grille d'aucun fournisseur.

Une réponse envoie 6 000 tokens d'entrée (instructions, passages joints, question) et renvoie 500 tokens de sortie. Le modèle coûte 3 $ par million de tokens d'entrée et 15 $ par million de tokens de sortie.

- Entrée : 6 000 × 3 $ ÷ 1 000 000 = 0,018 $
- Sortie : 500 × 15 $ ÷ 1 000 000 = 0,0075 $
- Une réponse : 0,0255 $. Avec 15 % de plus pour les nouvelles tentatives, 0,0293 $. Disons 0,03 $.

Le journal montre qu'un utilisateur type pose 200 questions par mois et un gros utilisateur 1 500. Sur 100 utilisateurs, 95 sont des utilisateurs types et 5 de gros utilisateurs.

- Utilisateur type : 200 × 0,03 $ = 6 $ par mois.
- Gros utilisateur : 1 500 × 0,03 $ = 45 $ par mois.

Avec une formule fixe à 29 $ par utilisateur, l'utilisateur type ne pose pas de problème : 6 $, c'est 21 % du prix. Chaque gros utilisateur coûte 45 $ et paie 29 $, soit une perte de 16 $ par mois avant tout autre coût.

Toute la base coûte 95 × 6 $ + 5 × 45 $ = 795 $ pour 2 900 $ de chiffre d'affaires, soit 27 %. Les 5 gros utilisateurs en représentent 225 $. Donc 5 % des clients produisent 28 % du coût.

![Gravure d'une vanne en bois à demi levée dans l'étroit canal d'un moulin](./4.webp)

Maintenant, un forfait avec limite. La formule à 29 $ comprend 400 réponses, et un pack de 500 réponses supplémentaires coûte 30 $.

- Un utilisateur à la limite coûte 400 × 0,03 $ = 12 $, soit 41 % de 29 $. La règle 2 est respectée.
- Un pack coûte 500 × 0,03 $ = 15 $ à servir, la moitié de son prix.
- Un gros utilisateur a besoin de 1 500 − 400 = 1 100 réponses supplémentaires, donc de 3 packs. Il paie 29 $ + 90 $ = 119 $ et coûte 45 $, soit 38 %.

Aucune formule ne perd d'argent, la formule de l'utilisateur type n'a pas changé, et les gros utilisateurs paient en proportion de ce qu'ils consomment. Attendez-vous à ce que certains protestent. C'est une conversation à préparer, et elle est plus facile que de les servir à perte.

## Ce que la méthode laisse de côté

Les prix des modèles bougent, et des modèles différents comptent différemment les tokens d'un même texte. Refaites le calcul chaque fois que vous changez de modèle.

La méthode ne couvre que la ligne IA. L'hébergement, le support, les frais de paiement et le coût d'acquisition d'un client demandent leurs propres lignes. Les règles fiscales et de facturation applicables à la facturation à l'usage varient d'un pays à l'autre : interrogez donc un comptable avant de facturer un dépassement.

Elle ne dit rien de ce que les clients accepteront de payer. Cela dépend de la valeur du résultat et du coût des alternatives, et le seul test fiable consiste à montrer le prix à de vrais acheteurs.

Elle suppose aussi que vous savez mesurer la consommation par client. Si le produit ne sait pas encore dire qui a dépensé quoi, construisez cela d'abord. Je le mettrais dans la première version, à côté de la connexion et de la facturation, au moment de décider [ce qu'un MVP garde et ce qu'il coupe](/fr/blog/mvp-in-twelve-weeks).

## Une règle de décision

- Si le coût d'IA du gros utilisateur est inférieur à 10 % du prix de la formule, facturez par utilisateur et passez à autre chose. L'IA n'est pas encore votre plus gros coût.
- Si l'utilisateur type tient sous 25 % et le gros utilisateur non, prenez des forfaits avec limite et des packs payants.
- Si les volumes varient d'un facteur 10 ou plus d'un client à l'autre, ou si le coût des actions varie fortement, vendez de l'usage ou des crédits avec un minimum mensuel.
- Si même l'utilisateur type coûte plus de la moitié de n'importe quel prix que le marché acceptera, la page des tarifs n'y peut rien. Réduisez d'abord le coût par action.

## Questions fréquentes

### Combien coûte une fonctionnalité d'IA par utilisateur ?

Cela dépend de trois nombres : les actions par utilisateur et par mois, les tokens par action, et le prix du modèle par million de tokens. Multipliez-les, ajoutez une marge pour les nouvelles tentatives, et faites le calcul séparément pour l'utilisateur type et pour le gros utilisateur. La source honnête pour les deux premiers nombres, c'est votre propre journal.

### Un produit d'IA doit-il facturer par utilisateur ou à l'usage ?

Le prix par utilisateur fonctionne quand le coût d'IA par utilisateur est faible et régulier. Quand l'usage varie beaucoup d'un client à l'autre, un forfait fixe avec une quantité incluse et un prix affiché pour le supplément donne aux acheteurs une facture prévisible et protège votre marge.

### Comment fonctionnent les crédits d'IA ?

Un crédit est l'unité propre au produit. Le client achète un certain nombre de crédits, et chaque action en consomme une partie selon un barème public. Gardez le barème court, et dites clairement si les crédits non utilisés sont reportés au mois suivant.

### Quelle marge un SaaS d'IA doit-il viser ?

Il n'y a pas de chiffre unique. Je vérifie que le coût d'IA reste sous environ un quart du prix pour un client type et sous la moitié pour un client qui consomme tout ce qui est inclus, et qu'aucune formule ne peut tourner à perte.

Faites les calculs pour votre propre produit avant de publier un prix. Si vous voulez un second regard dessus, [écrivez-moi](/fr/contact).
