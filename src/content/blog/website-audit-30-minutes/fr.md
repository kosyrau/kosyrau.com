---
title: "Ce que je vérifie sur le site d'un client en 30 minutes"
description: "Faites en 30 minutes la revue de votre propre site : huit contrôles, du premier écran au suivi et à la recherche, avec une liste et un ordre de corrections."
date: 2026-10-14
tags: [Sites web, Marketing]
keywords: ["audit de site web", "checklist audit site internet", "comment auditer son site", "tester les Core Web Vitals", "audit de conversion", "checklist site web PME"]
cover: ./cover.webp
coverAlt: "Gravure d'une devanture de boutique dans une rue commerçante, avec une grande vitrine et un store"
---

Avant de proposer le moindre travail sur un site, je passe 30 minutes à le regarder comme le feraient un client et un moteur de recherche. La revue se compose de huit contrôles dans un ordre fixe, et aucun ne demande d'accès à l'interface d'administration du site. Voici chaque contrôle, à quoi ressemble un contrôle réussi et comment classer ce que vous trouvez.

## Les huit contrôles

L'ordre suit le parcours d'un visiteur : arriver, comprendre, attendre, agir, être enregistré, recevoir une réponse. Les problèmes en début de parcours coûtent plus cher, parce que toutes les étapes suivantes en dépendent.

| # | Contrôle | Minutes | Un contrôle réussi, c'est |
|---|---|---|---|
| 1 | Premier écran | 3 | Un inconnu peut dire ce qui est vendu, à qui et quoi faire ensuite, sans faire défiler |
| 2 | Vitesse | 4 | Les Core Web Vitals sont jugés bons pour les vrais visiteurs |
| 3 | Affichage sur téléphone | 4 | Chaque page s'utilise d'un seul pouce, et rien ne recouvre le bouton principal |
| 4 | Formulaires | 5 | Une demande de test reçoit une confirmation à l'écran et par e-mail |
| 5 | Où vont les leads | 3 | La demande arrive à un seul endroit, avec un responsable et sa source |
| 6 | Suivi et consentement | 5 | Une seule installation de mesure d'audience, des conversions définies, un bandeau de consentement qui fait ce qu'il dit |
| 7 | Bases du référencement | 4 | Les pages sont indexées, les titres sont uniques, la Search Console est connectée |
| 8 | Confiance | 2 | De vraies photos, des personnes nommées, des avis avec leur source, des prix ou des fourchettes de prix |

Trente minutes suffisent pour trouver les problèmes, et c'est trop court pour les corriger. Le résultat est une liste, classée selon ce que coûte chaque problème.

## Le premier écran

Ouvrez la page d'accueil dans une fenêtre de navigation privée, regardez-la 5 secondes et détournez les yeux. Répondez ensuite à trois questions : que vend cette entreprise, à qui s'adresse-t-elle et que dois-je faire ensuite. Si vous avez construit le site, vous ne pouvez pas faire ce test sur vous-même. Demandez à quelqu'un qui ne l'a jamais vu.

Un premier écran réussit le contrôle quand il contient quatre choses :

- Un titre qui nomme le produit ou le service avec les mots du client. « Plans de travail de cuisine, mesurés et posés en une semaine » m'en dit plus que « L'excellence dans chaque détail ».
- La zone desservie, si l'activité est locale.
- Un seul bouton principal, avec un verbe dessus.
- Un numéro de téléphone dans l'en-tête, si les clients ont l'habitude d'appeler.

Faites ensuite le même test sur la page vers laquelle mènent vos annonces. Pour le trafic payant, cette page est la vraie porte d'entrée.

## Vitesse et affichage sur téléphone

Pour la vitesse, j'ouvre [PageSpeed Insights](https://pagespeed.web.dev/), je colle l'adresse et je lis d'abord le bloc du haut. Il affiche les données de terrain : comment la page s'est comportée pour de vrais utilisateurs de Chrome sur les 28 jours précédents. En dessous se trouvent les données de laboratoire, c'est-à-dire un seul test simulé. Ce sont les données de terrain qu'il faut croire, et un site qui a peu de visiteurs n'aura peut-être que le résultat de laboratoire.

Le bloc du haut présente les [Core Web Vitals](https://web.dev/articles/vitals), trois mesures définies par Google. Au moment où j'écris, ce sont :

- **LCP, Largest Contentful Paint.** Le temps qu'il faut au plus gros élément de l'écran pour apparaître. Bon : 2,5 secondes ou moins.
- **INP, Interaction to Next Paint.** La vitesse à laquelle la page réagit à un toucher ou à un clic. Bon : 200 millisecondes ou moins.
- **CLS, Cumulative Layout Shift.** À quel point la page saute pendant son chargement. Bon : 0,1 ou moins.

Chacune est jugée au 75e centile, ce qui veut dire que 3 visites sur 4 doivent respecter le seuil. Un résultat rapide sur la connexion de votre bureau prouve peu de chose, car c'est le quart le plus lent de vos visiteurs qui décide de la note.

![Gravure d'une montre de poche en laiton ouverte, au cadran simple gradué, posée sur sa chaîne enroulée](./1.webp)

Quand une page échoue, la cause se voit en général dans le même rapport : une photographie de plusieurs mégaoctets en haut de la page, un empilement de scripts pour le chat, les pop-ups et le suivi, ou des polices chargées depuis quatre endroits. Je note la cause et je passe à la suite.

Ensuite je prends un vrai téléphone. Une fenêtre d'ordinateur rétrécie ne montre pas ce que rencontre un pouce. De plus, Google [indexe la version mobile](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing) d'un site, donc tout ce qui manque sur le téléphone manque pour la recherche.

Sur le téléphone, je vérifie que le menu s'ouvre et se ferme, que le texte se lit sans zoomer, que le numéro de téléphone lance un appel quand on le touche et qu'aucune bulle de chat ni aucun bandeau de cookies ne recouvre le bouton principal. Ce dernier défaut, le propriétaire du site ne le voit jamais, parce qu'il a fermé le bandeau il y a un an.

## Les formulaires et le parcours d'un lead

Avec l'accord du propriétaire, j'envoie une demande de test et je la signale clairement comme un test. Puis je regarde ce qui se passe.

Sur le site, je regarde combien de champs le formulaire demande, ce qu'il dit quand j'en laisse un vide et ce que l'écran affiche après que j'ai appuyé sur le bouton. Un formulaire qui se vide sans un mot laisse le client se demander s'il doit l'envoyer de nouveau.

Après le site, je suis le message. Il doit produire un e-mail de confirmation pour le client et une notification pour l'entreprise. Les questions sont simples : dans quelle boîte est-il arrivé, a-t-il fini dans les spams, et combien de temps s'est écoulé avant qu'une personne le voie.

![Gravure d'une fente à courrier en laiton dans une porte à panneaux, une enveloppe à moitié engagée](./2.webp)

La panne que je cherche le plus attentivement est la panne silencieuse. Le formulaire fonctionne, le client voit « merci », et la notification part vers une boîte mail que personne n'ouvre. Rien sur le site n'a l'air cassé, donc personne ne répare.

La dernière question est ce que le lead emporte avec lui. Si la demande arrive sans la page, l'annonce ou la recherche qui l'a amenée, vous ne pouvez pas savoir quel marketing fonctionne. J'ai décrit toute la chaîne dans [le parcours d'un lead](/fr/blog/lead-path-click-to-crm), et les raisons de répondre vite dans [speed to lead](/fr/blog/speed-to-lead).

## Suivi et consentement

Sans mesure, chaque décision ultérieure est une supposition. Ce contrôle comporte quatre parties.

1. **La mesure d'audience est installée une seule fois.** Deux copies de la même balise comptent chaque visite deux fois, et les rapports sont plus flatteurs que la réalité des affaires.
2. **Les conversions sont définies.** Une conversion est l'action que vous voulez : un formulaire envoyé, un lien d'appel touché, un achat. Si la mesure d'audience ne compte que les pages vues, elle ne peut pas distinguer une bonne page d'une page fréquentée.
3. **Les plateformes publicitaires reçoivent la conversion.** Sinon, le système publicitaire optimise pour les clics. La configuration côté Meta est décrite dans [le suivi Meta Ads](/fr/blog/meta-ads-tracking).
4. **Le bandeau de consentement fait ce qu'il dit.** Je clique sur « refuser » et je regarde si les balises s'arrêtent vraiment.

Vous n'avez pas besoin d'un logiciel spécial pour cela. Chaque navigateur a un panneau intégré qui liste les requêtes qu'une page envoie, et Tag Assistant de Google montre quelles balises Google se déclenchent et ce qu'elles transmettent. Je recharge la page et je lis la liste.

Sur le consentement, le détail compte si vous avez des visiteurs européens. Le [mode Consentement](https://developers.google.com/tag-platform/security/guides/consent) de Google transmet le choix du visiteur aux balises Google, et un bandeau purement décoratif ne le fait pas. Les règles sur les cookies et le consentement varient selon les pays, donc vérifiez celles en vigueur ou demandez à un professionnel.

## Les bases du référencement

Quatre choses tiennent en 4 minutes.

Premièrement, je tape `site:` suivi du domaine dans Google. Le résultat est une liste approximative des pages que Google a dans son index. Elle est approximative par nature : Google le dit lui-même dans sa [note sur cet opérateur](https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site), il peut ne pas renvoyer toutes les pages indexées. Je cherche des surprises, par exemple 5 pages là où il devrait y en avoir 50, ou des pages de test qui n'ont jamais été destinées au public.

Deuxièmement, les titres. Chaque page a besoin de son propre titre, qui décrit la page, et les [recommandations de Google sur les liens de titre](https://developers.google.com/search/docs/appearance/title-link) mettent en garde contre les titres vagues comme « Accueil ». Un site où chaque page porte seulement le nom de l'entreprise n'a pas été préparé pour la recherche.

![Gravure d'un meuble à fiches en bois avec des rangées de petits tiroirs, dont un est tiré](./3.webp)

Troisièmement, je demande qui peut se connecter à la Search Console, l'outil gratuit de Google qui montre comment le site apparaît dans la recherche. Si personne dans l'entreprise ne le peut, le constat est là. La fonction Inspection de l'URL de l'outil répond à la question de l'indexation pour n'importe quelle page.

Quatrièmement, je cherche un « noindex » oublié. C'est une instruction dans le code de la page qui dit aux moteurs de recherche de passer leur chemin, souvent activée pendant la construction d'un site. Si personne ne la désactive au lancement, le site a l'air terminé et Google ne le référence jamais.

## La confiance

Les 2 dernières minutes vont à la question que se pose un acheteur prudent : y a-t-il une vraie entreprise derrière cette page.

Je cherche des photographies des vraies personnes, des vrais locaux et du vrai travail, un nom et un moyen de joindre quelqu'un, et des avis qui renvoient à l'endroit d'où ils viennent. Je cherche des prix, ou au moins des fourchettes de prix. Un acheteur qui ne trouve pas de prix suppose qu'il est élevé, et c'est l'une des raisons pour lesquelles ma propre page Services affiche des prix fixes.

Je regarde aussi les dates. Une rubrique d'actualités dont la dernière entrée a 3 ans en dit plus au visiteur que l'entrée elle-même.

## Un exemple avec des chiffres inventés

Prenons une entreprise de services locale. Le site reçoit 1 500 visites par mois, 2 % des visiteurs envoient une demande, 1 demande sur 3 devient une commande, et une commande moyenne vaut 600 $.

- Demandes : 1 500 × 2 % = 30 par mois.
- Commandes : 30 ÷ 3 = 10 par mois.
- Chiffre d'affaires venant du site : 10 × 600 $ = 6 000 $ par mois.

La revue trouve trois problèmes. La notification du formulaire part vers une boîte mail lue une fois par semaine, si bien que 6 des 30 demandes reçoivent une réponse trop tard et sont perdues. La page d'accueil met 6 secondes à afficher son image principale sur un téléphone. Et les conversions ne sont pas suivies, alors que l'entreprise dépense 1 000 $ par mois en publicité.

Seul le premier problème a un chiffre aujourd'hui. 6 demandes perdues ÷ 3 = 2 commandes, et 2 × 600 $ = 1 200 $ par mois. Le corriger revient à changer une adresse e-mail.

![Gravure d'un panneau de velours avec une rangée de médailles de concours suspendues à des rubans](./4.webp)

Les deux autres coûtent de l'argent aussi, mais personne ne peut dire combien, et c'est l'argument pour traiter le suivi en deuxième. Une fois les conversions comptées, la page lente reçoit un chiffre elle aussi, tout comme les 1 000 $.

## Ce que 30 minutes ne peuvent pas montrer

La revue est un premier tri. Elle vous dit où regarder de plus près, et elle reste muette sur plusieurs choses.

Elle n'a aucun chiffre de l'intérieur. Les taux de conversion, le coût par lead et les pages où les gens partent demandent tous un accès à la mesure d'audience et aux comptes publicitaires.

Elle ne regarde ni le code, ni l'hébergement, ni les sauvegardes, ni la sécurité. Un site peut réussir les huit contrôles et tourner quand même sur un logiciel dont la dernière mise à jour remonte à des années.

Elle voit une seule visite à un seul moment. Un formulaire qui échoue sur un navigateur, ou une page qui ralentit chaque soir, peut passer entre les mailles.

Et elle ne juge pas l'offre. Un site clair, rapide et bien mesuré pour un service dont personne ne veut ne le vendra pas.

## L'ordre des corrections

Je classe les constats selon une seule règle : corriger d'abord ce qui fait perdre un client qui a déjà essayé de vous joindre.

1. Les formulaires, les notifications et les liens d'appel qui ne fonctionnent pas.
2. La mesure : audience, conversions et consentement.
3. La vitesse et l'affichage sur téléphone, sur les pages qui reçoivent le trafic.
4. Le premier écran.
5. Les bases du référencement.
6. Les éléments de confiance.

Si 2 ou 3 contrôles échouent, réparez le site que vous avez. Si la plupart échouent et que chaque correction est lente sur la plateforme actuelle, chiffrez une refonte et comparez les deux. Les fourchettes de [ce que coûte un site de petite entreprise](/fr/blog/website-cost-2026) aident à faire ce calcul.

## Questions fréquentes

### Comment vérifier la vitesse de mon site ?

Collez votre adresse dans PageSpeed Insights et lisez les données de terrain en haut, dans l'onglet mobile. Elles montrent comment la page s'est comportée pour de vrais visiteurs sur les 28 jours précédents.

### Que sont les Core Web Vitals ?

Ce sont trois mesures de Google sur ce qu'un visiteur ressent face à une page : la vitesse à laquelle le contenu principal apparaît, la rapidité avec laquelle la page réagit et l'ampleur de ses décalages pendant le chargement. Au moment où j'écris, les seuils du « bon » sont 2,5 secondes, 200 millisecondes et 0,1.

### Comment savoir si Google a indexé mon site ?

Cherchez `site:` suivi de votre domaine pour avoir une image approximative. Pour une réponse sûre sur une page, utilisez l'outil Inspection de l'URL dans la Search Console.

### À quelle fréquence faut-il passer mon site en revue ?

Après chaque changement qui touche aux formulaires, au suivi ou au gabarit des pages, envoyez une demande de test. Pour la liste complète, une fois par trimestre est un rythme raisonnable pour une petite entreprise.

Si vous souhaitez un deuxième regard sur votre propre site, [envoyez-moi l'adresse](/fr/contact).
