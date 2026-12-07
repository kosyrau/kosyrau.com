---
title: "macOS natif ou Electron : choisir la stack d'une application Mac"
description: "Choisir entre une application native en Swift et une coque Electron pour un produit Mac : accès au système, mémoire, apparence, compétences et distribution."
date: 2026-05-28
tags: [Développement, Outils]
keywords: ["macOS natif ou Electron", "Swift ou Electron", "développement d'application SwiftUI", "distribuer une application Mac", "Mac App Store ou vente directe", "application de barre des menus"]
cover: ./cover.webp
coverAlt: "Gravure d'un atelier de tailleur, avec un manteau sur un mannequin et une tringle de manteaux"
---

Une application Mac peut être construite avec les outils d'Apple ou comme une page web enveloppée dans une coque d'application de bureau, et ce choix est difficile à défaire une fois que les clients ont l'application. Il décide de ce que l'application peut faire sur la machine, de l'impression qu'elle donne à l'usage, de qui peut la construire et de la façon dont vous la vendez. Cet article compare les deux voies point par point et se termine par une règle pour choisir.

## Deux voies vers une application Mac

Une application **native** est écrite en Swift, le langage de programmation d'Apple, en général avec SwiftUI, la boîte à outils d'Apple pour construire des interfaces. Elle utilise les boutons, les menus et les fenêtres que macOS fournit lui-même.

**Electron** prend l'autre route. Sa documentation le décrit comme [un framework pour construire des applications de bureau avec JavaScript, HTML et CSS](https://www.electronjs.org/docs/latest/) : les technologies d'un site web, emballées avec le moteur de navigateur Chromium et l'environnement d'exécution Node.js. Un seul code tourne alors sur Windows, macOS et Linux. Visual Studio Code, Slack et Discord figurent parmi les applications citées sur le site d'Electron lui-même : personne ne peut donc parler d'un jouet.

Une comparaison aide. Une application native parle la langue du pays. Une application Electron voyage avec un interprète : elle peut travailler dans n'importe quel pays, mais l'interprète vient partout et tout passe par lui.

Je dois annoncer de quel côté je suis. [Dotwatt](/fr/work/dotwatt), mon application macOS qui gère la charge de la batterie et la consommation d'énergie sur les Mac Apple Silicon, est écrite en Swift et SwiftUI, et [NewDesk](/fr/work/newdesk), qui organise les bureaux et les contextes de travail, est en cours de développement. J'ai construit Dotwatt en natif : j'aborde donc cette comparaison avec une préférence, et j'ai essayé d'être juste envers l'autre voie.

## L'accès au système

Commencez par ce que l'application doit toucher. Notez les 5 choses qu'elle fait et qu'un site web ne peut pas faire : se loger dans la barre des menus, réagir à un raccourci clavier global, lire l'état du matériel, disposer les fenêtres d'autres applications, tourner discrètement en arrière-plan.

Une application native accède directement aux frameworks d'Apple, y compris aux nouveaux l'année même de leur sortie. Electron offre un accès tout prêt aux éléments courants, comme les menus, les notifications et les boîtes de dialogue de fichiers. Tout ce qui dépasse cette liste demande un module natif, un morceau de code natif rattaché à l'application web, et à ce stade il vous faut de toute façon un développeur natif.

![Gravure d'un trousseau de clés en fer suspendu à un crochet, à côté d'un trou de serrure](./1.webp)

La règle est donc simple. Si la plupart de vos 5 points sont des fonctions du système, l'application est native par nature. Un outil qui gère la charge et l'énergie vit tout entier sur cette liste, et pour quelque chose d'aussi proche du matériel je n'envisagerais pas une autre voie.

Si les 5 points sont surtout « fonctionne hors ligne » et « a une icône dans le Dock », le système n'est pas votre produit, et la voie du web est ouverte.

## Mémoire et batterie

Chaque application Electron transporte sa propre copie d'un moteur de navigateur. C'est le prix d'une apparence identique partout : le téléchargement est plus lourd, et une fenêtre au repos utilise en général plus de mémoire qu'une fenêtre native qui fait le même travail.

La raison est structurelle. Le moteur tourne en plusieurs processus, comme le fait un navigateur, avant même que votre propre code ait fait quoi que ce soit.

Je ne donne pas de chiffres, parce qu'ils dépendent de l'application. Vous pouvez mesurer les applications que vous utilisez déjà : ouvrez le Moniteur d'activité sur votre Mac et comparez-les dans les onglets Mémoire et Énergie.

L'importance de tout cela dépend de la façon dont vit l'application. Un utilitaire qui tourne toute la journée dans la barre des menus d'un portable devrait être presque invisible pour la batterie. Un gestionnaire de batterie qui viderait la batterie serait un produit difficile à vendre. À un outil de travail principal qui reste ouvert sur un bureau, comme un éditeur ou une messagerie d'équipe, on pardonne beaucoup plus.

La qualité de l'ingénierie compte tout de même plus que le framework. Une application native bâclée peut gaspiller de l'énergie, et une application Electron construite avec soin peut être parfaitement bien élevée.

## Apparence et comportement

Les contrôles natifs apportent avec eux le comportement du système : la navigation au clavier, la prise en charge des lecteurs d'écran, le mode sombre, les réglages de taille du texte et les raccourcis standard. Personne n'a à les construire, et personne n'a à y penser.

Ils suivent aussi le système quand Apple le change. Quand Apple a présenté son design Liquid Glass, ses consignes indiquaient qu'une application utilisant les composants standard de SwiftUI, UIKit ou AppKit [adopte la dernière apparence](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass) lorsqu'elle est recompilée avec les derniers outils.

![Gravure d'une haute psyché dans un cadre en bois sculpté](./2.webp)

Dans une coque web, vous dessinez tout vous-même. C'est un avantage quand la marque veut une seule application identique sur Mac, sur Windows et sur le web. C'est un coût sur le Mac, où les utilisateurs de longue date remarquent les petites choses : comment une liste défile, comment le texte se sélectionne, si les menus contiennent ce qu'ils attendent.

L'accessibilité mérite sa propre ligne dans le plan. Dans une coque web, la prise en charge des lecteurs d'écran et de l'usage au clavier seul doit être construite et testée comme n'importe quelle autre fonction.

Ce sont vos acheteurs qui tranchent. Les gens qui paient pour un utilitaire Mac ont souvent choisi le Mac pour son agrément d'usage. Un outil interne pour 30 salariés n'a pas ce public.

## Vitesse de développement et compétences de l'équipe

L'argument le plus fort d'Electron, ce sont les personnes. Les développeurs web sont en général plus faciles à trouver que les développeurs Swift, et une équipe qui a déjà un produit web peut en réutiliser une bonne partie. Si Windows compte, un seul code pour les deux est une grosse économie.

Le natif a un argument plus étroit. Pour un produit réservé au Mac, un développeur qui connaît SwiftUI n'est pas plus lent, et les parties standard de l'interface demandent peu de code. Le coût apparaît le jour où vous voulez Windows, parce que c'est un projet à part.

Les outils de programmation par IA raccourcissent les deux voies, avec les limites que j'ai décrites dans [le vibe coding pour les fondateurs](/fr/blog/vibe-coding-for-founders). Quelle que soit la stack choisie, la première version doit être petite, et j'ai expliqué comment la réduire dans [un MVP en six à douze semaines](/fr/blog/mvp-in-twelve-weeks).

L'entretien diffère aussi. Une application Electron doit suivre les nouvelles versions d'Electron, parce que le moteur de navigateur qu'elle contient a besoin de mises à jour de sécurité. Une application native doit être vérifiée avec chaque nouvelle version de macOS.

La question que je trouve la plus utile est de savoir qui entretiendra l'application en année 3. Choisissez la stack que cette personne connaît.

## La distribution

Il y a deux boutiques pour une application Mac, et les deux stacks peuvent utiliser l'une ou l'autre.

| | Mac App Store | En direct depuis votre site |
| --- | --- | --- |
| Contrôle d'Apple | App Review pour chaque version | Une analyse automatisée de notarisation |
| Sandbox | Obligatoire | Facultative |
| Paiements | Gérés par Apple contre une commission | Votre propre prestataire de paiement |
| Licences | Gérées par Apple | Vos propres clés de licence |
| Mises à jour | Livrées par le Store | Votre propre mécanisme de mise à jour |
| Trouver des clients | La recherche du Store, plus votre marketing | Votre marketing seulement |

La ligne sandbox décide de plus de choses qu'il n'y paraît. Apple précise que pour distribuer par le Mac App Store, [vous devez activer l'App Sandbox](https://developer.apple.com/documentation/security/app-sandbox), qui limite une application aux ressources système qu'elle a déclarées. Les applications qui travaillent en profondeur dans le système ne peuvent souvent pas faire leur travail à l'intérieur.

Hors du Store, Apple vous demande de signer l'application et de la soumettre à la [notarisation](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution), une analyse automatisée à la recherche de contenu malveillant, qui n'est pas l'App Review. Tout le reste est à construire par vous. Dotwatt a ses propres licences, mises à jour et paiements, et c'est le travail que demande la voie directe.

Vendre en direct fait aussi de vous le vendeur, avec les remboursements et la taxe sur les ventes à gérer. Certains prestataires de paiement agissent comme vendeur légal et s'en chargent contre des frais plus élevés. Demandez à un comptable quel montage convient à votre pays.

![Gravure d'un sceau en laiton à côté d'une enveloppe cachetée ornée d'un ruban](./3.webp)

Pour la commission, le [Small Business Program](https://developer.apple.com/app-store/small-business-program/) d'Apple la fixe à 15 % pour les développeurs qui ont gagné jusqu'à 1 million USD l'année précédente, à la date où j'écris. Le taux standard au-dessus de ce seuil est plus élevé. Vérifiez les conditions en vigueur, car ces règles changent.

## Un exemple avec des chiffres inventés

Prenons un utilitaire Mac vendu 29 $, qui s'écoule à 1 500 exemplaires la première année, construit par un seul développeur qui coûte 3 000 $ par semaine.

**La stack.** Disons que la version native prend 10 semaines, soit 30 000 $, et qu'une version Electron par un développeur web prend 8 semaines, soit 24 000 $. Pour un produit réservé au Mac, le natif coûte 6 000 $ de plus.

Ajoutez Windows, et le tableau se retourne. Electron demande peut-être 2 semaines de plus, pour 30 000 $ au total. Le natif demande un second projet de 9 semaines, pour 30 000 $ + 27 000 $ = 57 000 $. L'écart est de 27 000 $ en faveur d'Electron.

**La boutique.** Le chiffre d'affaires est de 1 500 × 29 $ = 43 500 $.

| | Mac App Store | En direct |
| --- | --- | --- |
| Frais la 1re année | 15 % = 6 525 $ | 5 % + 0,50 $ par vente = 2 925 $ |
| Développement ponctuel des licences et des mises à jour | 0 $ | 2 semaines = 6 000 $ |
| Reste la 1re année | 36 975 $ | 34 575 $ |
| Reste la 2e année, mêmes ventes | 36 975 $ | 40 575 $ |

Les frais en direct correspondent à un tarif inventé de prestataire de paiement : 5 % de 43 500 $ font 2 175 $, plus 1 500 × 0,50 $ = 750 $. La 1re année, le Store laisse 2 400 $ de plus. À partir de la 2e année, la voie directe laisse 3 600 $ de plus chaque année, si bien que le travail sur les licences est rentabilisé en 6 000 ÷ 3 600 = 1,7 an.

Le tableau laisse de côté les clients que la recherche du Store pourrait amener et ceux que votre propre site convertirait peut-être mieux. Mettez votre propre estimation pour les deux dans la ligne des ventes avant de décider.

Aucune des deux réponses n'est évidente avant le calcul, et c'est bien la raison de le faire.

## Ce que la comparaison laisse de côté

Il existe des voies intermédiaires. [Tauri](https://tauri.app/start/), par exemple, construit l'interface avec les technologies du web mais utilise la vue web du système au lieu d'embarquer un navigateur, et indique qu'une application minimale peut peser moins de 600 Ko. D'autres boîtes à outils multiplateformes existent aussi. Les cinq mêmes points s'appliquent à chacune : accès au système, mémoire, apparence, compétences et distribution.

La comparaison ignore aussi celui qui construit. Un bon développeur dans l'une des stacks vaut mieux qu'un développeur moyen dans l'autre, et les semaines inventées ci-dessus seront différentes pour votre équipe. Demandez de vraies estimations.

![Gravure d'une caisse à outils de menuisier ouverte, avec une scie, un rabot et un maillet](./4.webp)

Enfin, les règles d'Apple ne sont pas figées. Les conditions de commission, les exigences de sandbox et la notarisation ont toutes changé au fil des ans : lisez donc la documentation en vigueur avant de vous engager pour une boutique.

## Une règle de décision

Choisissez le **natif** quand le produit est réservé aux appareils Apple, quand sa fonction principale est une fonction du système, quand il tourne en arrière-plan toute la journée, ou quand les acheteurs paient pour la finition.

Choisissez **Electron** ou une coque similaire quand il faut Windows et Mac dès la première version, quand une application web et une équipe web existent déjà, ou quand l'application est surtout faite de formulaires, de listes et de contenu.

Choisissez le **Mac App Store** quand l'application tient dans la sandbox et que vous préférez payer une commission plutôt que de construire les paiements, les licences et les mises à jour. Choisissez la **vente directe** quand l'application a besoin d'accès que la sandbox ne permet pas, ou quand vous voulez votre propre liste de clients et vos propres prix. Certains produits font les deux.

## Questions fréquentes

### Electron est-il mauvais pour les applications Mac ?

Non. Des produits connus sont construits avec. Il coûte en général plus de mémoire et donne une impression moins native, et il compense cela par un seul code pour plusieurs systèmes. Que le compromis soit bon ou non dépend du produit.

### Une application Electron peut-elle être vendue sur le Mac App Store ?

Oui. La documentation d'Electron comprend un guide de soumission au Mac App Store. L'exigence de sandbox s'applique de la même façon, et certaines fonctions sont désactivées dans cette version.

### SwiftUI suffit-il pour construire une application Mac complète ?

Pour la plupart des applications, oui, avec AppKit, le framework plus ancien d'Apple, disponible pour les recoins que SwiftUI n'atteint pas. Dotwatt est écrit en Swift et SwiftUI.

### Ai-je besoin du Mac App Store pour vendre une application Mac ?

Non. Vous pouvez vendre depuis votre propre site si vous signez et faites notariser l'application, et si vous vous occupez vous-même des paiements, des licences et des mises à jour. C'est plus de travail au départ et plus de contrôle ensuite.

Notez les 5 choses que votre application doit faire et qu'un site web ne peut pas faire, et la stack se choisit en général toute seule. Si vous souhaitez parler d'un produit, [écrivez-moi](/fr/contact).
