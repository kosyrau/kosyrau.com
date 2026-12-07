---
title: "Shopify ou WooCommerce en 2026 : notes de terrain sur les deux"
description: "Shopify et WooCommerce comparés : coût, tunnel de commande, entretien, marketing, canaux d'achat par IA et migration, puis une courte règle de décision."
date: 2026-03-27
tags: [E-commerce, Outils]
keywords: ["Shopify ou WooCommerce", "Shopify vs WooCommerce 2026", "coût WooCommerce ou Shopify", "quelle plateforme e-commerce pour une petite boutique", "migrer de WooCommerce à Shopify"]
cover: ./cover.webp
coverAlt: "Gravure d'une rue avec une galerie marchande couverte face à une boutique isolée sous un échafaudage"
---

Je travaille sur une boutique Shopify et sur une boutique WooCommerce, je vois donc les deux plateformes de l'intérieur. Cet article les compare sur ce qui coûte à un propriétaire de l'argent ou du sommeil : le coût total, la rapidité des changements, le tunnel de commande, l'entretien, le marketing, les canaux d'achat par IA et la migration. Il se termine par une règle pour choisir.

## D'où viennent ces notes

La boutique Shopify est [GreekLife.Store](/fr/work/greeklife). Mon travail y porte sur l'optimisation de la conversion, la personnalisation, les lots et les ventes additionnelles, l'e-mail marketing et l'automatisation des contenus.

La boutique WooCommerce est [Grumpy Dad Co.](/fr/work/grumpy-dad-co) Le périmètre y comprend Google Ads, l'optimisation de la conversion, l'analyse des données, une migration, le support technique et l'optimisation du site.

Relisez les deux listes, car elles contiennent déjà le constat principal. La liste WooCommerce contient « support technique ». La liste Shopify, non.

Je ne partage aucun résultat de l'une ou l'autre boutique. Ce sont des notes sur le comportement des plateformes, pas des études de cas.

## Une boutique louée et un immeuble à soi

Shopify est une boutique louée dans une galerie marchande gérée. Le bailleur fournit le bâtiment, les serrures, l'électricité et la caisse. Vous payez chaque mois, vous décorez dans le respect du règlement, et vous ne pensez jamais au toit.

WooCommerce est votre propre bâtiment sur votre propre terrain. C'est un plugin gratuit et open source qui transforme un site WordPress en boutique. Vous choisissez l'hébergement, vous pouvez abattre n'importe quel mur, et le toit, c'est à vous de le réparer.

Presque toutes les différences ci-dessous découlent de celle-ci.

## Le coût total

Le coût de Shopify a trois composantes : le forfait, les frais de paiement et les applications.

À l'heure où j'écris, la [grille tarifaire américaine](https://www.shopify.com/pricing) de Shopify affiche Basic à 39 $ par mois (29 $ par mois si vous payez à l'année), Grow à 105 $ (79 $) et Advanced à 399 $ (299 $). Plus démarre à 2 300 $ par mois. Les prix varient selon les pays et changent, vérifiez donc la grille en vigueur.

Les frais de paiement sont la plus grosse part, et la même réserve sur les dates s'applique. Avec le service de paiement de Shopify, le forfait Basic prélève 2,9 % plus 30 cents sur un paiement en ligne par carte américaine. Si vous passez par un prestataire de paiement externe, Shopify ajoute ses propres frais à ceux de ce prestataire : 2 % sur Basic, 1 % sur Grow et 0,6 % sur Advanced.

Le coût de WooCommerce a quatre composantes : l'hébergement, les extensions, les frais de paiement et l'entretien.

Le plugin est gratuit. La [page de WooCommerce sur les coûts](https://woocommerce.com/woocommerce-pricing/) situe l'hébergement entre 25 et 350 $ par mois pour la plupart des boutiques et les extensions payantes entre 29 et 299 $ par an chacune, à l'heure où j'écris. Son service de paiement prélève environ 2,5 % à 2,9 % plus 30 cents par paiement par carte, et WooCommerce n'ajoute aucuns frais propres si vous choisissez un autre prestataire.

![Gravure d'une bourse en cuir à cordon à côté d'un pique-notes en métal chargé de reçus](./1.webp)

La quatrième composante est celle que les grilles tarifaires laissent de côté : les heures de quelqu'un pour les mises à jour, les sauvegardes et les corrections. Soit vous payez une personne, soit cette personne, c'est vous.

| | Shopify | WooCommerce |
|---|---|---|
| Logiciel | Forfait mensuel | Plugin gratuit |
| Hébergement et sécurité | Inclus | Vous choisissez et vous payez |
| Modules complémentaires | Applications, surtout au mois | Extensions, surtout à l'année |
| Frais de paiement | Taux carte, plus des frais Shopify avec un prestataire externe | Taux carte du prestataire que vous choisissez |
| Mises à jour et corrections | Faites par Shopify | Faites par vous ou votre développeur |
| Code et données | Sur les serveurs de Shopify, exportables | Sur votre serveur |

Pour le coût d'un site sans boutique, voyez [Ce que coûte un site web de petite entreprise en 2026](/fr/blog/website-cost-2026).

## La rapidité des changements

Sur Shopify, les changements ordinaires vont vite. Une nouvelle section sur la page d'accueil, un lot, une règle de remise ou un scénario e-mail, c'est en général un réglage ou une application, fait le jour même et sans développeur.

La rapidité s'arrête là où commencent les règles de la plateforme. Quand vous voulez quelque chose que le thème, les applications et les réglages n'offrent pas, la réponse est un développement sur mesure ou « impossible ».

Sur WooCommerce, rien n'est impossible et rien n'est gratuit. N'importe quelle page, n'importe quel champ ou règle peut être modifié dans le code. Chaque changement demande quelqu'un qui sache l'écrire, le tester avec les autres plugins et le maintenir en état au fil des mises à jour.

Shopify est donc plus rapide pour les cent changements courants, et WooCommerce est la seule option pour celui qui sort de l'ordinaire.

## Le tunnel de commande

Le tunnel de commande de Shopify est hébergé par Shopify et se ressemble beaucoup d'une boutique à l'autre. Cette uniformité est un atout : il est rapide, il est entretenu pour vous, et les acheteurs l'ont déjà vu. La limite, c'est la personnalisation. La documentation développeur de Shopify indique que les [extensions du tunnel de commande pour les étapes d'information, de livraison et de paiement](https://shopify.dev/docs/api/checkout-ui-extensions) ne sont disponibles qu'avec le forfait Plus.

Le tunnel de commande de WooCommerce est une page de votre propre site. Vous pouvez ajouter, retirer ou réordonner n'importe quel champ et connecter n'importe quel prestataire de paiement qui dispose d'une extension. Chaque problème qui s'y produit est aussi le vôtre. Un conflit de plugins sur la page de commande, c'est votre vente perdue, et personne d'autre ne surveille.

![Gravure d'un comptoir de boutique avec une balance en laiton et un colis ficelé](./2.webp)

Ma règle ici : si votre tunnel de commande est standard (panier, adresse, livraison, paiement), prenez celui qui est entretenu pour vous. Si votre produit exige un tunnel inhabituel, avec des dimensions personnalisées, des devis, des acomptes ou des règles de livraison mixtes, WooCommerce vous donne la marge de manœuvre.

## Applications et plugins

Les deux plateformes grandissent par modules complémentaires, et trop de modules peuvent gâcher l'une comme l'autre.

Une application Shopify tourne le plus souvent sur les serveurs de son éditeur et se connecte à votre boutique. Elle s'installe en quelques minutes et se facture en général au mois. Le risque, c'est la facture : 6 applications à un prix modeste chacune deviennent un second forfait. Les applications ajoutent aussi des scripts à vos pages, et à partir d'un certain nombre elles ralentissent la boutique.

Un plugin WooCommerce tourne à l'intérieur de votre propre site. Beaucoup sont gratuits, et les payants sont en général sous licence annuelle. Le risque, c'est le conflit : deux plugins qui modifient tous deux le panier, ou un plugin qui n'a pas été mis à jour pour la version actuelle de WordPress.

Sur l'une comme sur l'autre, je garde la liste courte et je retire ce qui ne mérite pas sa place.

## Hébergement et entretien

Shopify inclut l'hébergement, la sécurité et les mises à jour dans le forfait. Il n'y a ni serveur à choisir ni logiciel à mettre à jour.

Avec WooCommerce, vous exploitez un empilement : le serveur, PHP (le langage dans lequel WordPress est écrit), WordPress lui-même, WooCommerce, le thème et chaque plugin. Chacun a ses mises à jour, et les mises à jour cassent parfois quelque chose. Il vous faut des sauvegardes, un moyen de tester les changements avant leur mise en ligne, et quelqu'un qui reçoit le message quand le site est en panne.

![Gravure d'une caisse à outils de menuisier ouverte avec un rabot, des ciseaux à bois et un maillet en bois](./3.webp)

C'est gérable, et pour un développeur c'est de la routine. Mais c'est un travail permanent, et le propriétaire d'une boutique devrait décider à l'avance qui en a la charge.

## Marketing et canaux d'achat par IA

Pour le marketing ordinaire, les deux sont proches. Les deux se connectent à Google Ads et à Meta Ads, les deux envoient des flux de produits, et les deux fonctionnent avec les principaux outils d'e-mail. Les connexions de Shopify sont plus rapides à mettre en place. WooCommerce donne plus de contrôle sur ce qui est suivi et comment, parce que le code est à vous.

La question plus récente est la vente par des assistants IA : un acheteur demande un produit à un assistant conversationnel, et l'assistant trouve, compare et parfois achète. Cet assistant est une sorte d'[agent IA](/fr/blog/ai-agents-for-small-business), et il a besoin de votre catalogue sous une forme qu'il peut lire.

Shopify a intégré cela à la plateforme. En décembre 2025, il a annoncé [Agentic Storefronts](https://www.shopify.com/news/winter-26-edition-agentic-storefronts), qui permet aux marchands d'activer ou de désactiver des plateformes d'IA comme canaux de vente depuis l'interface d'administration.

Le chemin de WooCommerce passe par des partenaires et des extensions. Le même mois, il a indiqué que l'[Agentic Commerce Suite de Stripe](https://woocommerce.com/posts/stripe-agentic-commerce-suite-for-woocommerce/) prendrait en charge WooCommerce via l'extension officielle Stripe, avec une liste d'attente au moment de l'annonce.

Ce domaine change de mois en mois, et les règles de chaque canal d'IA sont fixées par son propriétaire, pas par votre plateforme. Je ne choisirais pas une plateforme pour cela aujourd'hui. Je noterais que Shopify livre ces canaux sous forme de réglage, et WooCommerce sous forme de projet.

## Ce qui fait mal dans une migration

Déménager une boutique est possible dans les deux sens, et cela coûte toujours plus que le devis du transfert des données.

Les produits, les clients et les commandes passées se transfèrent bien, par export de fichier ou avec un outil de migration. Le reste se reconstruit à la main : le thème, les modules complémentaires et leurs réglages, les scénarios e-mail, le suivi, les règles de taxes et de livraison.

Les adresses changent aussi. Le [guide de migration](https://help.shopify.com/en/manual/migrating-to-shopify) de Shopify prévient que sa structure de liens sera probablement différente de celle de votre ancienne plateforme et vous demande de préparer des redirections à l'avance. Une redirection envoie un visiteur, et Google, de l'ancienne adresse vers la nouvelle. Oubliez-les et vous perdez le trafic de recherche que ces pages avaient gagné.

![Gravure d'un chariot de déménagement tiré par des chevaux, chargé de caisses, de chaises et d'une armoire](./4.webp)

Les comptes clients sont l'autre point sensible. Les mots de passe sont stockés sous forme brouillée, donc en règle générale ils ne voyagent pas d'une plateforme à l'autre, et les clients doivent en définir de nouveaux. Prévoyez l'e-mail qui l'explique.

## Un exemple avec des chiffres inventés

Prenons une boutique qui vend 30 000 $ par mois en 500 commandes, toutes payées par cartes américaines, et comparons une année sur chaque plateforme.

**Shopify, forfait Basic payé à l'année**

- Forfait : 29 $ × 12 = 348 $.
- Frais de carte à 2,9 % plus 30 cents : 30 000 $ × 0,029 = 870 $, plus 500 × 0,30 $ = 150 $. Soit 1 020 $ par mois, ou 12 240 $ par an.
- Applications : disons 5 applications à 25 $ par mois en moyenne. 125 $ × 12 = 1 500 $.
- Total : 348 $ + 12 240 $ + 1 500 $ = 14 088 $.

**WooCommerce**

- Hébergement : disons 60 $ par mois, soit 720 $ par an.
- Extensions : disons 6 à 99 $ par an, soit 594 $.
- Frais de carte aux mêmes 2,9 % plus 30 cents : 12 240 $.
- Entretien : disons 3 heures par mois à 60 $ de l'heure. 180 $ × 12 = 2 160 $.
- Total : 720 $ + 594 $ + 12 240 $ + 2 160 $ = 15 714 $.

La différence est de 1 626 $ par an sur 360 000 $ de ventes, moins de la moitié de 1 %. Les frais de carte représentent 87 % du total Shopify et 78 % du total WooCommerce.

Deux choses font bouger le résultat. Si la même boutique ne pouvait pas utiliser le service de paiement de Shopify, les frais de 2 % sur Basic ajouteraient 30 000 $ × 0,02 × 12 = 7 200 $ par an, et WooCommerce gagnerait nettement. Si la boutique WooCommerce demandait 10 heures d'entretien par mois au lieu de 3, cette ligne serait de 7 200 $, et Shopify gagnerait avec un écart comparable.

Pour une boutique de cette taille, le prix de la plateforme n'est pas ce qui décide. Ce sont les conditions de paiement et les heures d'entretien.

## Ce que cette comparaison laisse de côté

Elle couvre deux plateformes parmi beaucoup d'autres, et une boutique petite ou moyenne qui vend des produits physiques en ligne. La vente en gros, les abonnements, la vente en magasin et la gestion de plusieurs boutiques changent chacun le tableau.

Les services de paiement ne sont pas disponibles dans tous les pays ni pour toutes les catégories de produits. Vérifiez cela avant toute autre chose, car cela peut trancher la question à lui seul.

Les taxes et les règles de protection des consommateurs varient d'un pays à l'autre. Aucune des deux plateformes ne prend ces décisions à votre place : vérifiez donc les règles en vigueur ou interrogez un comptable.

Mes notes viennent des boutiques sur lesquelles je travaille. C'est le point de vue d'un seul praticien, pas une enquête.

## La règle de décision

Choisissez Shopify si personne dans votre équipe ne veut avoir un serveur à sa charge, si votre tunnel de commande est standard, et si vous préférez payer un abonnement mensuel plutôt qu'un développeur.

Choisissez WooCommerce si votre site est déjà sur WordPress et que le contenu vous amène votre trafic, si votre produit ou votre tunnel de commande ne rentre pas dans le moule standard, et si vous avez une personne nommément désignée pour l'entretien.

Ne migrez pas une boutique qui fonctionne pour une économie de quelques centaines de dollars par an. Migrez quand la plateforme actuelle bloque quelque chose qui vous coûte de l'argent chaque mois, et que cette somme dépasse le coût du déménagement. Le calcul est le même que dans [Comment calculer la rentabilité d'une automatisation](/fr/blog/automation-payback).

Si vous partez de zéro sans raison forte dans un sens ou dans l'autre, commencez sur Shopify. Vous vendrez plus tôt, et la question de posséder le bâtiment peut attendre que vous sachiez ce que vous en attendez.

## Questions fréquentes

### WooCommerce est-il vraiment gratuit ?

Le plugin est gratuit et open source. Faire tourner une boutique avec lui ne l'est pas : vous payez l'hébergement, en général plusieurs extensions, le traitement des paiements et le temps de la personne qui le tient à jour. Prévoyez un budget pour les quatre avant de le comparer à un forfait Shopify.

### Lequel est le moins cher pour une petite boutique, Shopify ou WooCommerce ?

Pour la plupart des petites boutiques, les totaux sont proches, parce que les frais de carte dominent dans les deux cas. Shopify devient plus cher quand il vous faut beaucoup d'applications payantes ou un prestataire de paiement externe. WooCommerce devient plus cher quand l'entretien prend plus d'heures que prévu.

### Puis-je passer de WooCommerce à Shopify sans perdre mes positions dans Google ?

Vous pouvez en garder la plupart si chaque ancienne adresse est redirigée vers la nouvelle et si le contenu des pages reste le même. Les positions peuvent tout de même bouger pendant un moment après la bascule. Les vraies pertes viennent en général de redirections manquantes : listez donc toutes les adresses avant le déménagement.

## L'étape suivante

Si vous hésitez sur une plateforme ou sur une migration, mettez d'abord vos propres chiffres dans le calcul ci-dessus. Un second avis sur ces chiffres, c'est à cela que sert la Séance stratégique de 60 minutes de la [page Services](/fr/services).
