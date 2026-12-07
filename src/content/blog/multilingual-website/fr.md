---
title: "Un site, cinq langues : ce qu'il faut et ce qui casse"
description: "Préparer un site multilingue : structure des URL, hreflang, contenu stocké par langue, traduction par IA relue par une personne, et les défauts à tester."
date: 2026-10-29
tags: [Sites web, SEO]
keywords: ["site multilingue", "balise hreflang", "traduire son site avec l'IA", "SEO multilingue", "structure d'un site international"]
cover: ./cover.webp
coverAlt: "Gravure d'une bifurcation ferroviaire où une voie se déploie en cinq lignes"
---

Ajouter une deuxième langue ressemble à un travail de traduction. En pratique, c'est un changement de structure : chaque page, chaque titre, chaque formulaire et chaque e-mail existe désormais en plusieurs exemplaires, et les versions doivent renvoyer correctement les unes vers les autres. Cet article passe en revue ce dont un site multilingue a besoin, là où la traduction par IA aide, et ce qui casse le plus facilement.

## Une langue est un multiplicateur

La bonne image, c'est la multiplication. Un site de 30 pages en 1 langue a 30 pages. En 5 langues, il en a 150, et chaque modification ultérieure se fait 5 fois : un nouveau prix, un service renommé, un numéro de téléphone corrigé.

Ce site existe en anglais, en espagnol, en allemand, en français et en russe, avec l'anglais comme langue par défaut. Chaque page écrite pour lui doit donc exister 5 fois, dire la même chose dans chaque version, renvoyer vers ses sœurs et rester à jour quand l'une d'elles change.

C'est pourquoi les décisions qui suivent portent d'abord sur la structure, ensuite sur les mots.

## Les URL et la langue par défaut

Chaque version linguistique a besoin de sa propre adresse. Le guide de Google sur les [sites multilingues](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) recommande des URL différentes pour chaque version linguistique, et déconseille de changer la langue d'une même adresse selon un cookie ou un réglage du navigateur. Une page dont la langue dépend de celui qui la regarde ne peut être ni partagée, ni citée par un lien, ni indexée de façon fiable.

Il y a trois façons courantes de construire les adresses.

| Structure | Exemple | Convient à | Le prix à payer |
|---|---|---|---|
| Sous-dossiers sur un seul domaine | example.com/de/ | La plupart des sites petits et moyens | Toutes les versions partagent un seul hébergement |
| Sous-domaines | de.example.com | Des versions hébergées à des endroits différents | Les visiteurs ne lisent pas forcément la langue ou le pays dans l'adresse |
| Domaines nationaux | example.de | Une entreprise qui vise un pays avec une offre propre | Un domaine à acheter et à entretenir par pays, et chacun ne vise qu'un seul pays |

Pour une entreprise qui ajoute des langues à un seul site, les sous-dossiers demandent le moins de travail. Le guide de Google cite une quatrième option, un paramètre de langue à la fin de l'adresse, et la signale comme déconseillée.

![Gravure d'un globe terrestre sur un pied en laiton tourné, avec un arc de méridien](./1.webp)

Choisissez ensuite une langue par défaut. C'est la version que reçoit un visiteur quand aucune autre ne correspond, et celle que vous écrivez en premier. Décidez tôt si elle se trouve à la racine du site ou dans son propre dossier, car la déplacer plus tard change toutes les adresses.

Encore une règle du même guide : ne redirigez pas automatiquement les visiteurs selon leur localisation ou la langue de leur navigateur. Un germanophone en vacances en Espagne ne veut pas d'espagnol, et une redirection peut empêcher les moteurs de recherche de voir toutes les versions. Affichez une petite suggestion et laissez le visiteur choisir.

## Hreflang, la carte entre les versions

Hreflang est un bout de code qui dit aux moteurs de recherche : cette page existe aussi dans ces langues, à ces adresses. Sans lui, Google peut tout de même trouver les versions par lui-même. Avec lui, une personne qui cherche depuis l'Allemagne a plus de chances de se voir proposer la page allemande.

Sur une page qui existe en anglais et en allemand, cela donne ceci :

```html
<link rel="alternate" hreflang="en" href="https://example.com/pricing" />
<link rel="alternate" hreflang="de" href="https://example.com/de/pricing" />
<link rel="alternate" hreflang="x-default" href="https://example.com/pricing" />
```

Les [règles de Google pour hreflang](https://developers.google.com/search/docs/specialty/international/localized-versions) sont courtes et strictes :

- Chaque version se cite elle-même et cite toutes les autres.
- Les liens doivent aller dans les deux sens. Si la page anglaise renvoie vers l'allemande et que l'allemande ne renvoie pas vers elle, les balises sont ignorées.
- Les adresses s'écrivent en entier, avec `https://` au début.
- La valeur réservée `x-default` désigne la page destinée aux visiteurs dont la langue ne correspond à aucune des autres.

Le même guide dit une chose qui surprend : Google ne se sert ni de hreflang, ni du code de langue dans le HTML de la page, pour déterminer dans quelle langue une page est écrite. Il lit le texte visible. Les balises ne font que relier les versions.

Personne ne devrait écrire ces balises à la main. Elles sont générées à partir d'une seule liste de pages et de langues, de sorte que l'ajout d'une page met à jour toutes les versions d'un coup.

## Le contenu et les métadonnées, langue par langue

Les traductions doivent être stockées, un exemplaire par langue, là où une personne peut les lire et les corriger. Sur ce site, le blog est un ensemble de fichiers Markdown, un fichier par langue pour chaque article. Le texte de l'interface, comme les menus, les boutons et les libellés de formulaire, a sa place dans un dictionnaire par langue.

L'autre solution, un widget qui traduit la page dans le navigateur du visiteur, ne vous donne ni adresse distincte, ni moyen de corriger une phrase ratée.

![Gravure d'un trousseau de cinq clés, chacune taillée différemment](./2.webp)

Trois choses s'oublient facilement une fois le texte visible terminé.

La première, ce sont les métadonnées : le titre et la description de la page affichés dans les résultats de recherche, le texte qui décrit chaque image, et l'aperçu qui apparaît quand un lien est partagé. Une page allemande avec un titre anglais dans Google a l'air d'une erreur, et c'en est une.

La deuxième, c'est l'identité. Le système doit savoir que la page de tarifs allemande et la page de tarifs anglaise sont la même page. Une clé commune pour chaque page rend possibles le sélecteur de langue et les balises hreflang.

La troisième, c'est une règle pour les trous. Tôt ou tard, une page existe en anglais et pas encore en français. Décidez à l'avance ce que voit un visiteur francophone : la page anglaise avec une mention, ou rien. Les deux sont acceptables, un lien cassé ne l'est pas.

## Le sélecteur de langue, les dates et les nombres

Le sélecteur de langue doit mener à la même page dans l'autre langue. Un sélecteur qui renvoie un lecteur d'un article vers la page d'accueil l'oblige à chercher l'article une deuxième fois.

Nommez chaque langue dans ses propres mots : Deutsch, Français, Español, Русский. Les drapeaux représentent des pays, et l'espagnol ou l'anglais appartiennent à plusieurs.

Les formats changent eux aussi avec la langue. 03/04/2026 désigne le 4 mars aux États-Unis et le 3 avril dans la plus grande partie de l'Europe. Le nombre écrit 1,000.50 en anglais s'écrit 1.000,50 en allemand. Les navigateurs et les langages de programmation ont un [outil de formatage intégré](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl) qui prend un code de langue et renvoie la bonne forme : personne ne devrait donc assembler des dates morceau par morceau.

La grammaire s'invite aussi dans l'interface. L'anglais a une forme pour 1 day et une autre pour 2 days. Le russe en a une troisième : 1 день, 2 дня, 5 дней. Un compteur construit comme un nombre suivi d'un mot fixe sera faux dans l'une de ces langues.

L'allemand est l'épreuve habituelle pour la mise en page : les mots sont plus longs, et vos boutons sont les premiers à s'en apercevoir.

## La traduction par IA et la relecture humaine

La traduction par IA a changé le coût d'une deuxième langue. Un modèle produit en quelques heures une première version fluide de tout un site, garde intacte la structure de chaque fichier et emploie chaque fois le même terme si vous lui donnez un glossaire.

Ce qu'il ne peut pas juger, c'est votre marché. Une personne qui lit la langue doit vérifier ces points :

1. **La façon de s'adresser au lecteur.** L'allemand, le français, l'espagnol et le russe ont tous un « vous » de politesse et un « tu » familier. Ce choix donne le ton de tout le site, et il doit être le même partout.
2. **Les termes du métier.** Chaque secteur a des mots que les clients emploient vraiment, et la traduction littérale n'en fait souvent pas partie.
3. **Les termes de recherche.** Dans un autre pays, les gens ne cherchent pas la traduction de votre mot-clé anglais. Ils cherchent avec leurs propres formules.
4. **Les appels à l'action et les prix.** Ils sont courts, ils sont sur les boutons, et ce sont eux qui portent la vente.
5. **Les pages juridiques.** Les conditions générales, la politique de confidentialité et la politique de remboursement demandent un professionnel, car le droit diffère d'un pays à l'autre.

![Gravure d'une paire de lunettes à monture métallique posée sur un gros livre fermé](./3.webp)

La relecture n'a pas à couvrir toutes les pages de la même façon. Je ferais relire en entier par un locuteur natif la page d'accueil, les pages de services et de tarifs, les formulaires et les e-mails automatiques, et le reste par sondage. Chaque correction retourne dans le glossaire, si bien que la traduction suivante part de plus haut. C'est le même partage du travail que dans [la règle des 60-80 %](/fr/blog/human-in-the-loop) : la machine rédige le brouillon, et une personne répond de ce qui est publié.

## Ce qui casse

| Ce qui casse | Comment cela se voit | La correction |
|---|---|---|
| Des langues mélangées sur une page | Une page allemande avec un bouton, un message d'erreur ou un bandeau de cookies en anglais | Mettre chaque texte d'interface dans le dictionnaire, et tester les états d'erreur |
| Des pages manquantes | Le sélecteur mène à une page « introuvable » | Une règle pour les trous, et aucune entrée hreflang pour une version qui n'existe pas |
| Des versions fusionnées dans la recherche | Seule la page anglaise apparaît dans Google | Chaque version se désigne elle-même comme page canonique, et hreflang va dans les deux sens |
| Les formulaires et les e-mails | Un formulaire français auquel répond une confirmation en anglais | Enregistrer la langue avec chaque demande, et traduire chaque e-mail automatique |
| Des traductions périmées | Le prix anglais a changé et la page espagnole affiche l'ancien | Garder les prix à un seul endroit, et signaler les traductions en retard |

La troisième ligne mérite une phrase. Une balise canonique indique à Google quelle adresse est l'exemplaire principal d'une page. Si chaque version linguistique désigne la page anglaise, vous avez demandé à Google d'ignorer les autres. Les [consignes de Google sur les pages canoniques](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) demandent d'indiquer une page canonique dans la même langue.

La quatrième ligne est celle qui coûte de l'argent. Envoyez une demande de test dans chaque langue, comme dans [l'examen d'un site en 30 minutes](/fr/blog/website-audit-30-minutes).

## Un exemple avec des chiffres inventés

Prenons un site de 12 pages et 20 articles de blog, 32 en tout, qui passe de 1 langue à 5.

- Pages : 32 × 5 = 160.
- Entrées hreflang : chaque page cite 5 versions et la valeur par défaut, soit 160 × 6 = 960.
- Mots : à 800 mots par page, 32 × 800 = 25 600 mots, traduits dans 4 nouvelles langues : 102 400 mots.

Passons à la relecture humaine. Disons qu'un relecteur lit et corrige 2 000 mots par heure. Tout vérifier prend 102 400 ÷ 2 000 = 51 heures. Vérifier en entier 8 pages clés représente 8 × 800 × 4 = 25 600 mots, soit 13 heures, et le reste est relu par sondage.

![Gravure d'une lourde chaîne de fer dont un maillon est rompu au milieu](./4.webp)

Le coût courant est la partie qu'on oublie. Si le blog gagne 4 articles par mois, cela fait 4 × 800 × 4 = 12 800 mots de traduction nouvelle chaque mois, aussi longtemps que le site vivra. Ajoutez ces heures au budget que vous avez fixé dans [ce que coûte un site pour une petite entreprise](/fr/blog/website-cost-2026).

## Ce qu'un site traduit ne peut pas faire

Il ne peut pas servir le client. Si quelqu'un vous écrit en français et que la réponse revient en anglais trois jours plus tard, le site français a fait une promesse que l'entreprise n'a pas tenue.

Il ne se positionne pas tout seul dans les résultats de recherche. Hreflang aide Google à choisir quelle version montrer, et chaque langue doit encore gagner ses propres visiteurs.

Il ne couvre pas les exigences locales. Certains pays attendent des pages juridiques, des moyens de paiement ou des conditions pour les consommateurs bien précis, et c'est une question pour un professionnel sur place.

## Une règle de décision

Ajoutez une langue quand trois choses sont vraies :

- Vos statistiques ou votre boîte de réception montrent déjà une demande de personnes qui la parlent.
- Quelqu'un dans l'entreprise peut répondre à une demande dans cette langue en un jour ouvré.
- Vous êtes prêt à mettre à jour chaque page dans cette langue chaque fois que l'original change.

Si seule la première est vraie, commencez plus petit : une seule page d'atterrissage soignée dans cette langue, avec un formulaire qui dit clairement dans quelle langue vous répondez. Si aucune n'est vraie, un meilleur site dans une seule langue fera plus pour vous que cinq sites maigres.

L'outil est rarement l'obstacle. Astro, avec lequel ce site est construit, a un [guide d'internationalisation](https://docs.astro.build/en/guides/internationalization/) pour le routage, et la plupart des frameworks ont un équivalent.

## Questions fréquentes

### Ai-je besoin des balises hreflang ?

Si la même page existe dans plusieurs langues, elles valent la peine d'être ajoutées. Google peut trouver les versions sans elles, mais les balises lui disent quelles pages vont ensemble. Chaque version doit se citer elle-même et citer toutes les autres, et les liens doivent aller dans les deux sens, sinon les balises sont ignorées.

### La traduction par IA est-elle mauvaise pour le SEO ?

Pas en soi. Les [règles de Google sur le spam](https://developers.google.com/search/docs/essentials/spam-policies) visent les pages produites en masse et de peu de valeur pour les utilisateurs, quel que soit l'outil qui les a produites. Traduisez votre propre contenu, faites vérifier les pages importantes par une personne qui lit la langue, et ne publiez que ce que vous seriez content de voir lu par un client.

### Chaque langue doit-elle avoir son propre domaine ?

Pour la plupart des petites entreprises, non. Les sous-dossiers sur un seul domaine sont plus simples à construire et à entretenir. Un domaine national se justifie quand vous servez un pays avec une offre, des prix et une équipe qui lui sont propres.

### Faut-il rediriger les visiteurs selon leur localisation ou la langue du navigateur ?

Google déconseille les redirections automatiques, car elles peuvent empêcher les visiteurs et les moteurs de recherche de voir toutes les versions. Affichez une petite suggestion avec un lien vers l'autre langue, et mémorisez le choix du visiteur.

Si vous préparez un site en plusieurs langues, le périmètre et les prix d'une réalisation sont sur la [page Services](/fr/services).
