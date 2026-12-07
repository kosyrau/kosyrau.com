---
title: "Coolify : auto-héberger ses applications sur un serveur loué"
description: "Ce que fait Coolify, comment configurer un serveur loué avec déploiement à chaque push, volumes et sauvegardes, et quand une plateforme gérée vaut mieux."
date: 2026-11-06
tags: [Développement, Outils]
keywords: ["Coolify", "auto-hébergement avec Coolify", "Coolify ou Vercel", "PaaS auto-hébergé", "déployer une application Docker sur un VPS", "alternative à Heroku"]
cover: ./cover.webp
coverAlt: "Gravure d'un moulin à eau au bord d'une rivière, avec une silhouette près de la vanne"
---

Chaque application que vous lancez doit tourner quelque part. Le choix habituel se fait entre une plateforme gérée, qui facture chaque application, et un serveur nu, qui attend de vous que vous soyez administrateur système. Coolify se place entre les deux, et cet article explique ce qu'il fait, comment je configurerais un serveur loué pour la production, ce que cela coûte et quand il ne faut pas le faire.

## Ce qu'est Coolify

[Coolify](https://coolify.io/docs/get-started/introduction) se décrit comme une plateforme open source et auto-hébergeable pour déployer et gérer des applications, des bases de données et des services. En clair, c'est un panneau de contrôle que vous installez sur un serveur que vous louez, et il fait le travail de routine qu'un hébergeur ferait sinon pour vous.

Un serveur, ici, c'est un ordinateur dans un centre de données que vous louez au mois. Seul, c'est une machine vide avec une ligne de commande. Coolify lui donne un tableau de bord dans le navigateur, où vous connectez un dépôt de code, lancez le déploiement et obtenez un site web qui fonctionne en HTTPS, le cadenas dans la barre d'adresse.

L'image que j'utilise est celle d'un immeuble loué. Une plateforme gérée, c'est un bureau avec services : tout est fait pour vous et le prix est au poste. Un serveur nu, c'est un local vide avec un trousseau de clés. Coolify est un gardien que vous installez dans le local vide, quelqu'un qui sait faire entrer les locataires, changer les serrures et garder les lumières allumées.

Deux détails comptent pour un dirigeant. Coolify est gratuit quand vous l'hébergez vous-même, donc vous ne payez que le serveur. Et vos applications ne dépendent pas de lui pour rester en ligne : d'après sa documentation, ce que vous avez déployé continue de tourner même si le tableau de bord de Coolify tombe.

## Ce qu'il remplace

Le site de Coolify le présente lui-même comme une alternative à Vercel, Heroku, Netlify et Railway. Ce sont des plateformes gérées : vous leur confiez votre code, elles le font tourner, et vous ne voyez jamais un serveur.

Les plateformes gérées sont de bons produits. On démarre vite avec elles, et ce sont elles qui assurent les nuits de garde. La contrepartie est une facture qui grandit avec chaque application, chaque base de données et chaque poste supplémentaire.

Coolify remplace la couche plateforme et vous laisse le serveur. Il prend en charge ces tâches :

- construire votre application à partir du code du dépôt ;
- mettre une nouvelle version en ligne sans que personne se connecte au serveur ;
- émettre et renouveler les certificats HTTPS ;
- diriger chaque domaine vers la bonne application ;
- stocker les réglages et les secrets, comme les clés d'API ;
- afficher les journaux et l'historique des déploiements ;
- faire tourner les bases de données et planifier leurs sauvegardes.

Il ne remplace pas la personne qui décide quoi faire quand le disque est plein. Cette part vous revient, et j'y reviens plus bas.

![Gravure d'un anneau de clés en fer suspendu à un crochet à côté d'un cadenas](./1.webp)

Ce site est déployé de cette façon. Le code est sur GitHub, Coolify le construit à partir d'un Dockerfile, Cloudflare se tient devant, et chaque push sur la branche principale met une nouvelle version en ligne.

## L'installation, pièce par pièce

Une installation de production sur un serveur compte sept éléments. Aucun n'est exotique, et chacun répond à une question simple.

1. **Un serveur.** Louez un serveur Linux chez n'importe quel hébergeur. Le [guide d'installation](https://coolify.io/docs/get-started/installation) donne comme minimum 2 cœurs de processeur, 2 Go de mémoire et 10 Go de disque libre, et il vous prévient de surveiller les ressources quand les applications sont construites sur la même machine. Je prendrais plus que le minimum, car les constructions et les applications en service se la partagent.
2. **Coolify lui-même.** L'installation tient en un script que vous lancez sur le serveur. Quand il a fini, vous ouvrez le tableau de bord dans un navigateur et vous créez le compte administrateur. Faites-le tout de suite : le guide prévient que le premier qui atteint la page d'inscription devient l'administrateur.
3. **Un domaine.** Faites pointer votre domaine vers le serveur avec un enregistrement DNS. Le DNS est le carnet d'adresses d'Internet : il indique aux navigateurs quelle machine répond à votre nom.
4. **Cloudflare devant.** Avec un enregistrement en mode proxy, [Cloudflare se place entre vos visiteurs et votre serveur](https://developers.cloudflare.com/dns/proxy-status/) et répond avec ses propres adresses à la place des vôtres. Les fichiers statiques peuvent être mis en cache près du visiteur, et un flot de trafic indésirable rencontre d'abord Cloudflare. Choisissez le réglage qui chiffre et vérifie aussi le trajet entre Cloudflare et votre serveur.
5. **Une construction Docker.** Un conteneur est une boîte scellée qui contient votre application et tout ce qu'il lui faut pour tourner. Un Dockerfile est la recette de cette boîte, rangée dans le dépôt à côté du code. Coolify peut déployer depuis un dépôt Git, un Dockerfile, un fichier Docker Compose ou une image déjà construite. Le Dockerfile est mon choix par défaut, car la même recette produit la même boîte sur un ordinateur portable et sur le serveur.
6. **Le déploiement à chaque push.** Connectez le dépôt par l'intégration GitHub de Coolify et activez le déploiement automatique. À partir de là, pousser une modification sur la branche principale lance une construction et remplace la version en service. Personne ne se connecte au serveur pour publier.
7. **Les volumes et les sauvegardes.** C'est la partie que l'on saute, elle a donc droit à sa propre section.

Les six premières étapes sont du travail de routine pour un développeur. La septième est ce qui distingue une installation de production d'une démo.

![Gravure d'un corps de garde en pierre avec une herse relevée et une lanterne suspendue](./2.webp)

Une habitude aide dès le premier jour : tenez une trace écrite du serveur, des domaines, des applications, des secrets et des sauvegardes. Si une application commence comme [un MVP en six à douze semaines](/fr/blog/mvp-in-twelve-weeks), cette page de notes fait partie du périmètre.

## Volumes et sauvegardes

Voici le piège. Chaque déploiement jette l'ancien conteneur et en démarre un neuf. La [page de Coolify sur le stockage persistant](https://coolify.io/docs/knowledge-base/persistent-storage) le dit sans détour : les données écrites uniquement dans le système de fichiers du conteneur disparaissent quand ce conteneur est supprimé.

Tout ce dont votre application doit se souvenir doit donc vivre hors de la boîte. Un volume est un dossier du serveur, rattaché au conteneur, qui survit quand le conteneur est remplacé. Les fichiers envoyés par les utilisateurs y vont, tout comme une base de données stockée dans un fichier.

Le CRM de ce site garde ses données dans SQLite, une base de données stockée dans un seul fichier. Un tel fichier a sa place sur un volume. Sans volume, le premier déploiement après le premier lead effacerait le pipeline.

Un volume vous protège d'un redéploiement. Il ne vous protège ni d'un disque mort, ni d'un serveur supprimé, ni de votre propre erreur. La même page de documentation a un titre qui dit que le stockage persistant n'est pas une sauvegarde, et elle conseille de garder au moins une sauvegarde hors du serveur de déploiement et de tester la façon dont vous la restaurerez.

Ma liste de contrôle côté données :

- chaque dossier dans lequel l'application écrit est sur un volume, et il en existe une liste ;
- chaque base de données a une sauvegarde planifiée, au moins quotidienne ;
- une copie de chaque sauvegarde quitte le serveur pour un stockage chez un autre fournisseur ;
- les instantanés de serveur proposés par l'hébergeur sont activés comme second filet ;
- une fois par trimestre, quelqu'un restaure une sauvegarde sur une machine de test et ouvre l'application.

La dernière ligne est celle qui compte. Une sauvegarde que vous n'avez jamais restaurée est un espoir.

## Les coûts face à une plateforme gérée

La licence ne coûte rien. Sur la [page des tarifs](https://coolify.io/pricing), Coolify auto-hébergé est affiché comme gratuit pour toujours à l'heure où j'écris. Il existe aussi un Coolify Cloud payant, où l'équipe de Coolify héberge le tableau de bord et où vous apportez toujours vos propres serveurs : 5 $ par mois jusqu'à 2 serveurs connectés et 3 $ par mois pour chaque serveur supplémentaire, à l'heure où j'écris.

Les plateformes gérées tarifent autrement. À titre de repère, [Vercel affiche sa formule Pro](https://vercel.com/pricing) à 20 $ par mois et par développeur à l'heure où j'écris, plus la consommation. D'autres plateformes facturent par application, par base de données ou par unité de calcul. Consultez les grilles en vigueur, car elles changent souvent.

![Gravure d'un boulier en bois avec une bourse en cuir posée à côté](./3.webp)

Une comparaison honnête comporte une ligne que les pages de tarifs laissent de côté, et cette ligne, c'est votre temps. Je la traite comme dans [le vrai coût de l'automatisation IA](/fr/blog/ai-automation-costs) : construire est une facture, faire tourner en est une autre, et la maintenance est la troisième.

| Ligne de coût | Plateforme gérée | Un serveur avec Coolify |
| --- | --- | --- |
| Frais de plateforme | Par application, par poste ou à l'usage | 0 $ en auto-hébergement |
| Serveur | Inclus | Loyer mensuel fixe |
| Sauvegardes | Souvent incluses ou en option | Un stockage que vous payez et configurez |
| Mises à jour et correctifs de sécurité | Le travail de la plateforme | Votre travail |
| Une panne la nuit | Le travail de la plateforme | Votre travail, ou celui de personne |
| Coût d'une dixième application | Environ dix fois la première | Proche de zéro tant que le serveur n'est pas plein |

## Un exemple avec des chiffres inventés

Prenons une plateforme gérée qui facture 25 $ par mois par application et 15 $ par mois par base de données. Prenons un serveur loué à 40 $ par mois, un stockage de sauvegardes à 5 $ par mois et 2 heures par mois de l'attention d'un développeur à 60 $ de l'heure.

Le côté auto-hébergé est fixe : 40 $ + 5 $ + 2 × 60 $ = 165 $ par mois.

Une entreprise avec 2 applications et 1 base de données paie à la plateforme 2 × 25 $ + 15 $ = 65 $ par mois. L'auto-hébergement coûterait 100 $ de plus par mois, donc sur l'argent seul, il perd.

Une entreprise avec 8 applications et 4 bases de données paie à la plateforme 8 × 25 $ + 4 × 15 $ = 260 $ par mois. L'auto-hébergement fait économiser 260 $ − 165 $ = 95 $ par mois, soit 1 140 $ par an, et l'écart se creuse à chaque nouvelle application.

Sans les 2 heures d'attention, le serveur a l'air de coûter 45 $ par mois et gagne dans les deux cas. Beaucoup de comparaisons sont faites ainsi, et c'est pour cela qu'elles trompent. Quelqu'un passe ces heures, même quand personne ne les facture.

## Ce que l'auto-hébergement vous laisse

Un serveur, c'est un point de défaillance unique. Si la machine tombe, tout ce qu'elle porte tombe avec elle. Une plateforme gérée fait en général tourner votre application sur plus d'une machine, ce qu'un seul serveur loué ne peut pas faire.

Les mises à jour sont pour vous. Le système d'exploitation, Docker et Coolify lui-même ont tous besoin de correctifs, et un serveur non corrigé sur l'Internet public ne reste pas longtemps inaperçu. Le tableau de bord est aussi une porte unique vers toutes vos applications : il lui faut donc un mot de passe solide et une exposition aussi réduite que possible.

Dans les années 1800, un meunier possédait la roue à eau, et donc chaque réparation de la roue à eau lui revenait. L'auto-hébergement est le même marché. Vous cessez de payer un loyer pour la machinerie et vous devenez celui qu'on appelle quand elle s'arrête.

![Gravure d'une burette d'huile et d'une clé plate appuyées contre une roue dentée en fer](./4.webp)

Coolify ne règle pas non plus les questions juridiques à votre place. Si vous détenez des données soumises à des règles particulières, comme des dossiers médicaux ou des numéros de carte de paiement, le lieu et la manière dont elles sont hébergées comptent. Vérifiez les règles en vigueur ou consultez un professionnel avant de les déplacer sur un serveur que vous gérez vous-même.

## Une règle pour choisir

Auto-hébergez avec Coolify quand ces quatre conditions sont toutes réunies :

- vous faites tourner 5 applications ou plus, ou vous pensez y arriver d'ici un an ;
- quelqu'un peut consacrer 1 à 2 heures par mois au serveur et reste joignable quand il tombe en panne ;
- une heure d'indisponibilité est une gêne, et non une perte qui se compte en milliers de dollars ;
- les données ne relèvent pas de règles d'hébergement particulières.

Restez sur une plateforme gérée quand vous avez une ou deux applications, quand personne de technique n'est à portée de main, ou quand chaque minute d'indisponibilité a un prix. Les frais de plateforme sont alors l'assurance la moins chère que vous puissiez acheter. C'est le même raisonnement que j'applique pour [décider de construire ou d'acheter un logiciel](/fr/blog/build-or-buy-software) : ne possédez la chose que si la posséder vous apporte ce que la location ne vous apporte pas.

## Questions fréquentes

### Coolify est-il vraiment gratuit ?

La version auto-hébergée est gratuite et open source. Vous payez le serveur, le stockage des sauvegardes et le temps que quelqu'un passe à s'en occuper. Le tableau de bord hébergé, Coolify Cloud, est une option payante.

### Quelle taille de serveur faut-il pour Coolify ?

Le minimum officiel est de 2 cœurs de processeur, 2 Go de mémoire et 10 Go de disque libre. Les applications et leurs constructions ont aussi besoin de place : commencez donc une taille au-dessus du minimum et surveillez le graphique de mémoire pendant le premier mois.

### Qu'arrive-t-il à mes applications si Coolify cesse de fonctionner ?

D'après la documentation de Coolify, les applications déployées continuent de tourner si le tableau de bord tombe. Vous perdez le moyen pratique de les déployer et de les gérer jusqu'à son retour, tandis que les conteneurs, les volumes et les données restent sur votre serveur.

### L'auto-hébergement est-il sûr pour une petite entreprise ?

Il est aussi sûr que la personne qui l'entretient est soigneuse. Avec des mises à jour, un pare-feu, Cloudflare devant et des sauvegardes testées, un serveur est un foyer raisonnable pour le site d'une entreprise et ses outils internes. Sans ces quatre éléments, une plateforme gérée est le choix le plus sûr.

Si vous souhaitez que tout cela soit mis en place une fois et remis avec les clés et la trace écrite, les options à prix fixe sont sur la [page Services](/fr/services).
