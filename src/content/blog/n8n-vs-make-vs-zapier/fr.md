---
title: "n8n, Make ou Zapier : comment je choisis pour chaque tâche"
description: "Comparer n8n, Make et Zapier : mode de tarification, auto-hébergement, fonctions d'IA, gestion des erreurs et entretien, puis choisir le bon pour chaque tâche."
date: 2026-01-24
tags: [Outils, Automatisation]
keywords: ["n8n vs Make vs Zapier", "n8n ou Zapier", "Make ou Zapier", "meilleur outil d'automatisation", "n8n auto-hébergé", "outils d'automatisation de workflows"]
cover: ./cover.webp
coverAlt: "Gravure d'une péniche sur un canal, d'un viaduc ferroviaire et d'une route charretière menant à la même ville"
---

n8n, Make et Zapier font au fond le même travail : ils relient les applications qu'une entreprise utilise déjà et font passer les données de l'une à l'autre, sans qu'un développeur écrive chaque connexion à la main. Ils diffèrent par leur façon de facturer, par l'endroit où ils tournent et par qui peut les faire tourner dans la durée. Je travaille avec les 3, et voici comment je choisis entre eux pour une tâche donnée.

## Une idée, trois formes

Toute automatisation sur ces plateformes a le même squelette. Un déclencheur la lance : un formulaire est envoyé, un e-mail arrive, un paiement est encaissé. Des étapes suivent : chercher une information, changer un format, décider quelle branche prendre. Des actions la terminent : créer une affaire, envoyer un message, ajouter une ligne.

Les 3 outils habillent ce squelette différemment.

**Zapier** présente un workflow, qu'il appelle un Zap, comme une liste d'étapes de haut en bas. C'est le plus facile à lire des 3, et il est fait pour des gens qui ne se considèrent pas comme des techniciens.

**Make** présente un workflow, qu'il appelle un scénario, comme un schéma sur un canevas, avec des modules reliés par des traits. Les branches, les boucles sur une liste d'éléments et la remise en forme des données sont toutes visibles et réglables. Il demande plus d'attention et donne plus de contrôle.

**n8n** utilise aussi un canevas, et c'est le plus proche du code. Une étape peut exécuter un script ou appeler directement n'importe quel service web, et le produit entier peut tourner sur votre propre serveur.

Une façon de garder la différence en tête : Zapier est un menu fixe, Make est une cuisine aux tiroirs étiquetés, et n8n est une cuisine où vous pouvez aussi apporter vos propres couteaux. Les 3 servent le dîner.

## Comment chacun facture

L'unité de facturation compte plus que le prix, parce que c'est l'unité qui décide de la façon dont la facture grossit.

**Zapier facture à la tâche.** Une tâche est comptée chaque fois qu'un Zap termine une action avec succès ; le déclencheur ne compte pas, ni les étapes intégrées de filtre et de chemin. L'offre gratuite donne 100 tâches par mois et des Zaps de 2 étapes. Les offres payantes commencent à 19,99 $ par mois, en facturation annuelle, pour 750 tâches à la date où j'écris ([tarifs de Zapier](https://zapier.com/pricing)).

**Make facture au crédit.** Les crédits ont remplacé les « opérations » comme unité de facturation de Make le 27 août 2025. La plupart des exécutions de module consomment 1 crédit, et certaines fonctions d'IA en consomment davantage. L'offre gratuite donne 1 000 crédits par mois ([tarifs de Make](https://www.make.com/en/pricing)).

![Gravure d'une barrière de péage en bois en travers d'une route, à côté de la petite cabane du gardien](./1.webp)

**n8n facture à l'exécution.** Une exécution, c'est un passage du workflow entier, quel que soit son nombre d'étapes. Les offres cloud commencent à 20 € par mois, en facturation annuelle, pour 2 500 exécutions à la date où j'écris ([tarifs de n8n](https://n8n.io/pricing/)). Vous pouvez aussi faire tourner n8n sur votre propre serveur, j'y viens plus bas.

La conséquence se voit facilement. Un workflow avec 1 déclencheur et 9 actions, qui tourne 1 000 fois par mois, représente 9 000 tâches sur Zapier, environ 10 000 crédits sur Make et 1 000 exécutions sur n8n. Les workflows longs coûtent peu sur n8n. Les workflows courts qui tournent rarement coûtent peu partout.

Les prix et les limites des offres changent plusieurs fois par an. Prenez chaque chiffre de cet article comme une photo à un instant donné, et vérifiez les pages en lien avant de décider.

## L'auto-hébergement et l'endroit où vivent les données

Zapier et Make sont des services cloud. Vos données passent par leurs serveurs en allant d'une de vos applications à l'autre. Pour la plupart des petites entreprises, c'est acceptable. Si vous traitez des données réglementées, vérifiez où elles sont traitées et demandez à un professionnel si cela répond à vos obligations.

n8n offre une seconde option. Sa Community Edition peut être installée sur votre propre serveur, et sa [Sustainable Use License](https://github.com/n8n-io/n8n/blob/master/LICENSE.md) autorise l'usage pour les besoins internes de votre entreprise. Ce n'est pas de l'open source au sens strict : vous ne pouvez pas, par exemple, la revendre à d'autres comme service hébergé payant. Pour faire tourner les automatisations de votre propre entreprise, il n'y a pas de frais de licence.

Pas de frais de licence ne veut pas dire gratuit. L'auto-hébergement, c'est un serveur loué, des mises à jour, des sauvegardes et quelqu'un qui remarque quand cela s'arrête. Docker et Coolify font partie des outils avec lesquels je travaille : je tiens donc ce coût pour réel, et pour maîtrisable.

![Gravure d'une pompe à bras en fonte dressée au-dessus d'un abreuvoir en pierre](./2.webp)

L'auto-hébergement se justifie dans 3 cas. Les données doivent rester dans votre propre infrastructure. Le volume est assez élevé pour que le paiement à la tâche fasse mal. Ou bien les systèmes que vous reliez ne sont pas accessibles depuis l'internet public.

## Les fonctions d'IA

Les 3 plateformes ont des étapes qui envoient du texte à un modèle de langage et reçoivent une réponse. Les 3 proposent aussi un moyen de construire un agent, c'est-à-dire une étape où le modèle décide lui-même quel outil connecté appeler. J'ai expliqué ce schéma dans l'article sur les [agents IA pour PME](/fr/blog/ai-agents-for-small-business).

L'usage fiable est le plus simple : une étape d'IA dans un workflow fixe. Classer un e-mail entrant, extraire les champs d'un PDF, rédiger un brouillon de réponse qu'une personne validera. Le workflow reste prévisible, et le modèle fait la seule partie qui demande de lire.

L'usage de l'IA se compte en plus des étapes ordinaires. Sur Zapier, les étapes d'IA peuvent consommer plus d'une tâche. Sur Make, les fonctions d'IA peuvent consommer plus de crédits qu'un module normal. Avec n8n, vous reliez en général votre propre compte chez un fournisseur de modèles et vous payez l'usage à ce fournisseur.

Pour un agent qui parle aux clients, je veux des journaux complets, des tests et le contrôle de chaque outil. Cela me pousse vers n8n ou vers le code.

## La gestion des erreurs

Une démo montre ce qui se passe quand tout fonctionne. La production, c'est ce qui se passe quand une application est en panne, qu'un champ est vide ou que le même événement arrive deux fois. C'est là que les 3 outils diffèrent le plus.

**Zapier** garde un historique des exécutions. Les offres payantes peuvent rejouer automatiquement les étapes en échec et définir une gestion d'erreur propre à une étape. Cela suffit pour des flux simples.

**Make** a le modèle le plus détaillé. Un module peut avoir sa propre route de gestion d'erreur, et Make propose 5 types de gestionnaire : ils réessaient plus tard, sautent l'élément, substituent une valeur, ou arrêtent l'exécution en conservant ou en annulant les modifications déjà faites ([présentation de la gestion des erreurs par Make](https://help.make.com/Overview-of-error-handling)). Les exécutions en échec peuvent être conservées comme exécutions incomplètes, puis corrigées et reprises.

**n8n** utilise un workflow d'erreur. C'est un workflow séparé qui démarre chaque fois qu'un autre échoue et qui en reçoit les détails : il peut ainsi alerter une personne ou inscrire l'échec dans un journal ([guide de n8n sur la gestion des erreurs](https://docs.n8n.io/flow-logic/error-handling/)). Chaque étape peut aussi être réglée pour réessayer.

![Gravure d'un régulateur centrifuge avec deux boules de laiton sur un axe en rotation](./3.webp)

Quel que soit l'outil, j'ajoute 2 choses à chaque workflow en production. La première est une alerte qui arrive à une personne, dans un canal qu'elle lit. La seconde, ce sont des étapes que l'on peut exécuter deux fois sans dégât, pour qu'une nouvelle tentative ne crée pas une deuxième facture.

## La personne qui l'entretient

Le coût le plus élevé ne figure sur aucune grille tarifaire. C'est la personne qui ouvre l'alerte le lundi matin.

Zapier peut être confié à un responsable administratif. Make convient à quelqu'un des opérations qui a la fibre technique. n8n réclame une personne à l'aise avec les formats de données et les services web et, si vous l'hébergez vous-même, avec les serveurs.

Avant de comparer les fonctions, je demande donc qui sera responsable du workflow dans un an. Un outil qui dépasse d'un cran le niveau de son responsable a tendance à être éteint à la première erreur qu'il renvoie.

Trois habitudes réduisent le risque sur n'importe quelle plateforme. Nommez chaque workflow d'après ce qu'il fait. Gardez une description d'une page pour chacun. Et ouvrez chaque compte au nom de l'entreprise, pas à celui d'un prestataire.

## Un exemple avec des chiffres inventés

Prenons une entreprise qui reçoit 1 400 leads par mois depuis son site. Chaque lead lance un workflow de 1 déclencheur et 6 actions : trouver le contact dans le CRM, le créer ou le mettre à jour, créer une affaire, publier dans la messagerie de l'équipe, ajouter une ligne à un tableau, envoyer un e-mail de confirmation.

- Zapier : 6 tâches × 1 400 = 8 400 tâches par mois. Cela entre dans le palier de 10 000 tâches, affiché à 129 $ par mois en facturation annuelle à la date où j'écris.
- Make : environ 7 crédits × 1 400 = 9 800 crédits par mois, puisque le module déclencheur compte aussi. Cela entre dans une offre de 10 000 crédits, affichée à partir de 9 $ par mois en facturation annuelle à la date où j'écris.
- n8n Cloud : 1 400 exécutions par mois. Cela entre dans l'offre de 2 500 exécutions à 20 € par mois en facturation annuelle.

Sur les seules grilles tarifaires, Zapier coûte environ 14 fois le prix de Make : 129 $ ÷ 9 $ = 14,3.

Ajoutons maintenant le responsable. Supposons que la version Zapier soit suivie par le responsable administratif 1 heure par mois, à 35 $. Cela fait 129 $ + 35 $ = 164 $ par mois.

Supposons que la version n8n demande un spécialiste 2 heures par mois, à 80 $. Cela fait 20 € plus 160 $, soit à peu près 180 $ par mois. L'outil bon marché et l'outil cher coûtent maintenant à peu près la même chose.

Changeons ensuite le volume. À 14 000 leads par mois, le workflow Zapier demande 6 × 14 000 = 84 000 tâches, soit plusieurs paliers plus haut dans la grille, alors que les heures d'entretien bougent à peine. n8n demande aussi une offre plus large, mais une exécution couvre toujours les 6 actions.

À faible volume, choisissez selon le responsable. À fort volume, choisissez selon l'unité de facturation.

## Du code à la place des trois

Les plateformes d'automatisation excellent à la périphérie d'une entreprise : faire passer un lead d'un formulaire à un CRM, envoyer une notification, garder 2 listes synchronisées. J'arrête de les utiliser quand le workflow devient le cœur de l'activité.

Je passe au code dès que l'un de ces points est vrai.

- La logique a besoin de tests automatisés et d'un historique des versions.
- Une seule exécution traite des centaines de milliers d'enregistrements.
- Les clients s'en servent directement et attendent une réponse immédiate.
- Le schéma est devenu si grand que personne ne sait plus l'expliquer.

Ce site est un exemple de ce partage. Son CRM est du code : un tableau de pipeline, des tâches, et une règle qui crée une tâche quand une affaire entre dans une étape. Il a aussi un webhook sortant, c'est-à-dire un message qu'un système envoie à un autre quand quelque chose se produit, si bien qu'une plateforme d'automatisation peut prendre le relais à partir de là. Le cœur est en code, et la périphérie est sur une plateforme.

![Gravure d'une enclume de forgeron sur laquelle reposent un marteau et des tenailles](./4.webp)

L'erreur inverse existe aussi : écrire du code pour une notification en 3 étapes. Si une plateforme le fait en 20 minutes, laissez-la faire.

## Ce que cette comparaison laisse de côté

Elle couvre 3 outils parce que je travaille avec eux. D'autres plateformes existent, et l'une d'elles convient peut-être mieux à votre ensemble d'applications.

Elle ne teste pas la vitesse, et elle ne note pas les connecteurs un par un. La qualité du connecteur pour votre CRM ou votre logiciel de comptabilité varie d'une plateforme à l'autre. Construisez un vrai workflow sur une offre gratuite avant de vous engager.

C'est aussi une photo à un instant donné. Les 3 éditeurs changent souvent leurs offres et leurs fonctions.

## Le tableau de décision

| Situation | Mon choix |
| --- | --- |
| Une poignée d'automatisations simples, et un responsable qui n'est pas technicien | Zapier |
| Des branches, des boucles et de la remise en forme de données, un budget serré, un responsable qui a la fibre technique | Make |
| Beaucoup d'étapes ou un fort volume, avec un développeur sous la main | n8n Cloud |
| Des données qui doivent rester sur votre propre infrastructure | n8n, auto-hébergé |
| Une logique au contact des clients, qui demande des tests et un historique des versions | Code |
| Pas encore de réponse claire | L'outil que le futur responsable connaît déjà |

Avant de choisir un outil, mesurez le processus. Une semaine de relevés, comme décrit dans [comment mesurer un processus avant de l'automatiser](/fr/blog/measure-process-before-automation), vous donne le volume, et le volume vous dit quelle unité de facturation vous convient. Ensuite, la [formule de rentabilité](/fr/blog/automation-payback) vous dit s'il faut construire quoi que ce soit.

## Questions fréquentes

### n8n est-il vraiment gratuit ?

La Community Edition n'a pas de frais de licence quand vous la faites tourner vous-même pour l'usage interne de votre entreprise. Vous payez tout de même un serveur et le temps de la personne qui la met à jour et la surveille. La version cloud est un abonnement payant.

### Lequel est le moins cher, Make ou Zapier ?

Dans l'exemple ci-dessus, le prix affiché de Make était environ 14 fois plus bas pour le même workflow. Zapier peut tout de même coûter moins en temps d'entretien pour une équipe sans profils techniques. Comparez le total : l'abonnement plus les heures de la personne qui s'en occupe.

### Puis-je déplacer plus tard mes automatisations de Zapier vers Make ou n8n ?

Je ne connais aucun import qui transporte des workflows d'une de ces plateformes à une autre. Déménager, c'est reconstruire chaque workflow : un après-midi pour 5 d'entre eux, un projet pour 50. Une description d'une page de chaque workflow rend la reconstruction beaucoup plus rapide.

### Ai-je besoin d'un développeur pour utiliser n8n ?

Pas pour des workflows simples sur n8n Cloud. Pour l'auto-hébergement, les scripts sur mesure et le diagnostic des pannes, il vous faut quelqu'un de technique, en interne ou joignable à la demande.

Si vous n'avez pas encore choisi le processus, le Générateur de plan d'automatisation du [Lab](/fr/lab) vous donne une première liste pour démarrer.
