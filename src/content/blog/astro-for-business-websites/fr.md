---
title: "Astro pour les sites d'entreprise : pourquoi ce site est rapide"
description: "Astro construit les pages à l'avance et envoie peu de JavaScript : ce que cela change pour la vitesse, le SEO et l'hébergement, et quand choisir un autre outil."
date: 2026-11-22
tags: [Sites web, Outils]
keywords: ["framework Astro", "Astro pour site d'entreprise", "site statique rapide", "Astro ou Next.js", "Core Web Vitals", "générateur de site statique"]
cover: ./cover.webp
coverAlt: "Gravure d'une imprimerie avec une presse à bras en fer et des piles de feuilles imprimées"
---

Beaucoup de sites d'entreprise sont construits comme des applications, alors qu'ils se contentent d'afficher du texte, des images et un formulaire. Le visiteur le paie en secondes d'attente. Cet article explique comment Astro évite le problème, comment ce site l'utilise et dans quels cas un autre outil est le bon choix.

## Deux façons de livrer une page

Une page web arrive chez le visiteur de l'une de ces deux façons.

Dans la première, le serveur envoie du HTML fini. Le HTML, c'est le texte et la structure d'une page, prêts à être affichés. Le navigateur le reçoit et l'affiche.

Dans la seconde, le serveur envoie une page presque vide et un gros paquet de JavaScript. Le JavaScript est du code qui s'exécute dans le navigateur du visiteur. Le navigateur télécharge le paquet, l'exécute, et la page n'apparaît qu'ensuite.

La seconde façon convient aux vraies applications : messageries, éditeurs en ligne, tableaux de bord. Là, elle vaut son prix, parce que l'écran change à chaque clic. Sur une page qui présente vos services, elle impose à un téléphone un travail d'assemblage avant que quiconque puisse lire une phrase.

Au XIXe siècle, un imprimeur composait le texte une fois, puis tirait autant d'exemplaires que la ville en demandait. Personne ne demandait à chaque lecteur de recomposer le texte chez lui. Une page construite à l'avance, c'est l'exemplaire imprimé. Une page rendue dans le navigateur, c'est une boîte de caractères d'imprimerie avec un mode d'emploi.

## Ce que fait Astro

Astro est un framework, c'est-à-dire un ensemble d'outils pour construire des sites web. Sa documentation le présente comme [le framework web pour créer des sites axés sur le contenu](https://docs.astro.build/en/concepts/why-astro/), tels que les blogs, les sites marketing et les boutiques en ligne. Trois de ses habitudes comptent pour un dirigeant.

**Il construit les pages à l'avance.** Par défaut, les pages Astro sont [pré-rendues à la génération du site, sous forme de pages statiques](https://docs.astro.build/en/guides/on-demand-rendering/). La génération est une étape qui s'exécute une fois après chaque modification et transforme les fichiers sources en HTML fini. Les visiteurs reçoivent le résultat, et aucun code n'a besoin de tourner pour eux.

**Il envoie peu de JavaScript, voire pas du tout.** Les développeurs construisent toujours les pages à partir de composants, ces blocs réutilisables comme un en-tête, une carte de prix ou un pied de page. Astro transforme chacun d'eux en HTML et CSS simples et retire le JavaScript, sauf si le développeur demande de le garder.

![Gravure d'une petite île rocheuse avec une cabane et une barque](./1.webp)

**Il ajoute l'interactivité à de petits endroits bien séparés.** La documentation les appelle des îles : [une île est un composant d'interface enrichi sur une page HTML par ailleurs statique](https://docs.astro.build/en/concepts/islands/). Un calculateur, un carrousel d'images ou une fenêtre de chat reçoit son propre petit script. Le reste de la page reste statique, et le développeur peut demander à une île de ne se charger que lorsque le visiteur fait défiler la page jusqu'à elle.

Astro n'impose pas non plus le choix d'une bibliothèque de composants. Sa documentation cite React, Preact, Svelte, Vue et Solid parmi celles qu'il prend en charge : les compétences qu'un développeur possède déjà restent donc utiles.

Les pages qui doivent être calculées à chaque requête sont possibles aussi. Le développeur les désigne une par une, et elles s'exécutent sur un serveur pendant que tout le reste demeure construit à l'avance.

## Vitesse, référencement et coût d'hébergement

Ces trois habitudes ont des conséquences simples.

| Question | Pages construites à l'avance | Application rendue dans le navigateur |
| --- | --- | --- |
| Quand la page est assemblée | Une fois, à la génération | À chaque visite, sur l'appareil du visiteur |
| Ce qui arrive en premier | La page finie | Une coquille et un script qui construit la page |
| Ce que reçoit un robot d'indexation | Le texte complet dès la première réponse | Souvent une coquille que des scripts doivent remplir |
| Ce que l'hébergement doit faire | Distribuer des fichiers | Distribuer des fichiers, ou exécuter du code à chaque requête |
| Son point faible | Les écrans qui changent à chaque clic | Les téléphones lents et les connexions faibles |

**Vitesse.** Google mesure les visites réelles avec trois indicateurs appelés [Core Web Vitals](https://web.dev/articles/vitals). Le contenu principal doit apparaître dans les 2,5 secondes, la page doit réagir à un appui dans les 200 millisecondes, et la mise en page ne doit pas sauter. Une page avec peu de JavaScript part avec une longueur d'avance sur les deux premiers, parce que le téléphone a moins à télécharger et moins à exécuter.

![Gravure d'un chronomètre en laiton posé à côté d'un cor de poste enroulé](./2.webp)

**Référencement.** Le texte se trouve dans le HTML dès la première réponse : un robot d'indexation qui n'exécute pas les scripts voit donc tout quand même. Sur le classement, les consignes de Google au sujet de [l'expérience sur la page](https://developers.google.com/search/docs/appearance/page-experience) restent mesurées : les Core Web Vitals sont utilisés par ses systèmes de classement, de bons scores ne garantissent pas une place en tête, et un contenu pertinent passe avant tout. La vitesse ne sauvera pas une page pauvre. Elle aide quand vous êtes en concurrence avec des pages aussi utiles que la vôtre.

**Hébergement.** Des pages construites à l'avance sont des fichiers. N'importe quel serveur web peut les distribuer, et un réseau comme Cloudflare peut en garder des copies près des visiteurs. Un pic de trafic signifie plus de téléchargements de fichiers, sans base de données qui travaille davantage pour chaque visiteur. La facture d'hébergement reste ainsi modeste et prévisible, ce qui compte quand vous additionnez [ce que coûte le site web d'une petite entreprise](/fr/blog/website-cost-2026).

## Comment ce site est construit

Ce site est construit avec Astro. Les pages sont construites à l'avance, et le blog est un dossier de fichiers Markdown, un par langue.

Du code serveur ne tourne qu'à trois endroits : le CRM, le chat IA et le paiement. Chacun a sa raison.

[Le CRM que j'ai construit pour ce site](/fr/blog/building-my-own-crm) doit enregistrer les leads. Le chat doit appeler un modèle d'IA avec une clé qui ne doit jamais atteindre le navigateur. Le paiement doit dialoguer avec le prestataire de paiement et enregistrer le résultat.

Tout le reste est statique, y compris la page que vous lisez. Le site est [auto-hébergé avec Coolify](/fr/blog/self-hosting-with-coolify), avec Cloudflare en façade, et chaque envoi de code sur la branche principale reconstruit les pages et les déploie.

Les parties interactives suivent la même logique. Le [calculateur de rentabilité](/fr/lab#roi) en est un bon exemple : un petit outil qui a besoin de code dans le navigateur, posé sur une page par ailleurs construite à l'avance. C'est le modèle en miniature. L'interactivité est l'exception, et la page est rapide parce que les exceptions sont rares.

## Le contenu en fichiers Markdown

Le Markdown, c'est du texte brut avec quelques signes : un dièse pour un titre, des crochets pour un lien. Un article de ce site est un ensemble de tels fichiers, un pour chacune des cinq langues : anglais, espagnol, allemand, français et russe.

Chaque fichier commence par un court bloc de champs : le titre, la description, la date et les étiquettes. Le corps du texte suit. Derrière les articles, il n'y a ni panneau d'administration ni base de données de contenu.

Astro regroupe ces fichiers en [collections de contenu](https://docs.astro.build/en/guides/content-collections/) et peut vérifier chaque fichier par rapport à un schéma, c'est-à-dire une liste de champs obligatoires. Un fichier qui ne respecte pas le schéma produit une erreur à la génération : une date manquante est donc repérée avant la publication de la page.

![Gravure de cinq livres reliés alignés entre deux serre-livres](./3.webp)

Cette organisation a quatre avantages. Le contenu se trouve dans le même dépôt que le code, avec tout son historique. Il n'y a pas de CMS à mettre à jour ni à défendre contre les attaques. Une traduction, c'est un fichier de plus à côté de l'original. Et des fichiers texte sont faciles à lire et à écrire pour n'importe quel outil, outils d'IA compris.

Elle a aussi ses coûts. Publier, c'est enregistrer un fichier dans le dépôt et attendre une génération, ce qui est naturel pour un développeur et étrange pour un responsable marketing. Si plusieurs personnes non techniques publient chaque jour, ajoutez un système de gestion de contenu par-dessus ou choisissez un outil doté d'un éditeur intégré. Les compromis plus larges des cinq langues sont décrits dans [un site, cinq langues](/fr/blog/multilingual-website).

## Un exemple avec des chiffres inventés

Prenons deux versions de la même page de services. Les deux pèsent 250 Ko de HTML, de styles et d'images compressées. La version de type application ajoute 900 Ko de JavaScript. La version construite à l'avance ajoute 40 Ko pour une seule île, un formulaire de contact.

Prenons un visiteur avec une connexion mobile faible de 1,6 mégabit par seconde. Divisez par 8 et vous obtenez 200 Ko par seconde.

- Version application : (250 + 900) ÷ 200 = 5,75 secondes de téléchargement.
- Version construite à l'avance : (250 + 40) ÷ 200 = 1,45 seconde de téléchargement.

L'écart est de 4,3 secondes, et cela avant que le téléphone n'exécute les 900 Ko de code, ce qui prend encore plus de temps sur un appareil bon marché. Face à un objectif de 2,5 secondes pour le contenu principal, la page construite à l'avance a de la marge. La page de type application a manqué l'objectif avant même de commencer à travailler.

Les pages réelles varient, et une équipe soigneuse peut rendre un site de type application bien plus léger que cela. L'exemple montre le sens et l'ampleur de l'effet. Lancez un test de vitesse sur vos propres pages avant de décider quoi que ce soit.

## Quand Astro n'est pas le bon outil

Astro est fait pour le contenu. C'est le mauvais point de départ quand le produit, c'est l'interface.

Un tableau de bord avec des données en direct, un éditeur en ligne, un système de réservation aux nombreuses étapes dépendantes : dans ces cas, l'essentiel de l'écran change à chaque clic et l'état doit survivre d'une vue à la suivante. La documentation d'Astro dit elle-même que la plupart des frameworks modernes ont été conçus pour les applications web et excellent dans les expériences de type application dans le navigateur. Pour un tel produit, partez de l'un d'eux.

![Gravure d'un marteau arrache-clou posé à côté de trois vis sur un établi](./4.webp)

Le CRM de ce site en est la partie la plus proche d'une application. Il est petit, donc il vit dans le même projet. Si ce genre d'écran était le produit principal, je choisirais autrement.

Astro convient mal aussi quand les personnes comptent plus que les pages. Si vos rédacteurs connaissent WordPress et publient tous les jours, ou si votre boutique dépend d'une douzaine d'extensions toutes prêtes, une migration coûterait plus qu'elle ne rapporte. Je travaille aussi avec WordPress, Shopify et WooCommerce, et je ne déplacerais pas une boutique qui marche pour un score de vitesse.

La taille est une limite, elle aussi. Chaque modification lance une génération, et une génération dure plus longtemps à mesure que le nombre de pages augmente. Un site de quelques centaines de pages ne le remarquera pas. Un catalogue de dizaines de milliers de pages a besoin d'un plan pour cela.

Enfin, Astro n'écrit pas le contenu et ne fait pas le design. Un site lent aux textes faibles devient un site rapide aux textes faibles.

## Une règle pour choisir

Choisissez Astro, ou un autre outil qui construit les pages à l'avance, quand ces trois conditions sont réunies :

- la plupart des pages sont du contenu qui change une fois par semaine ou moins souvent ;
- les visiteurs arrivent par la recherche et la publicité, beaucoup sur téléphone ;
- l'interactivité se limite à quelques éléments, comme des formulaires, des calculateurs ou un chat.

Choisissez un framework d'application quand la plupart des écrans se trouvent derrière une connexion et réagissent à chaque clic. Restez sur WordPress ou sur une boutique hébergée quand des personnes non techniques publient chaque jour ou quand des extensions toutes prêtes font l'essentiel du travail.

Beaucoup d'entreprises ont besoin des deux : un site public construit à l'avance et une application séparée derrière la connexion. Ce partage est normal, et c'est en général le moins cher à faire tourner.

## Questions fréquentes

### Astro est-il bon pour le SEO ?

Il donne aux moteurs de recherche ce qu'ils attendent sur le plan technique : le texte complet dans le HTML, un chargement rapide et des pages propres. Il ne remplace ni un contenu utile, ni une structure solide, ni les liens venus d'autres sites. Voyez-le comme un obstacle en moins.

### Astro est-il plus rapide que WordPress ?

Un site WordPress bien réglé, avec du cache, peut être rapide, et un site Astro négligé peut être lent. La différence tient au point de départ. Astro part de pages statiques sans script et vous oblige à ajouter du poids volontairement, alors qu'un site WordPress typique s'alourdit à mesure qu'on ajoute des extensions.

### Un non-développeur peut-il modifier un site Astro ?

Oui, avec de l'aide. Modifier un fichier Markdown est simple, mais la publication passe par le dépôt de code. Les équipes sans développeur branchent en général un système de gestion de contenu pour que les rédacteurs retrouvent un écran familier.

### Un site Astro a-t-il besoin d'un serveur ?

Un site entièrement construit à l'avance, non : c'est un dossier de fichiers que n'importe quel hébergement statique peut servir. Un serveur n'est nécessaire que pour les parties qui exécutent du code à la demande, comme le traitement d'un formulaire, un chat ou le paiement.

Si votre site est lent et que vous voulez savoir si une refonte serait rentable, les options et les prix fixes sont sur la [page Services](/fr/services).
