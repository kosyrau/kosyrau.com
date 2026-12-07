---
title: "Cannibalisation de mots-clés : comment la repérer et la corriger"
description: "Repérez dans Google Search Console les pages de votre site qui se disputent une même requête, choisissez celle qui doit gagner et corrigez le reste."
date: 2026-09-13
tags: [SEO, Sites web]
keywords: ["cannibalisation de mots-clés", "cannibalisation SEO", "corriger la cannibalisation SEO", "détecter la cannibalisation dans la Search Console", "pages en concurrence sur le même mot-clé"]
cover: ./cover.webp
coverAlt: "Gravure de deux moulins à vent très proches sur une même colline, l'un aux ailes immobiles"
---

Quand deux pages de votre site répondent à la même recherche, Google doit en choisir une, et il peut choisir la plus faible ou changer d'avis sans cesse. Aucune des deux n'est alors aussi bien classée que le serait une seule bonne page. Cet article montre comment repérer ces paires dans Google Search Console, choisir la gagnante et corriger le reste.

## Ce qu'est la cannibalisation, et ce qu'elle n'est pas

La cannibalisation de mots-clés, c'est quand plusieurs pages d'un même site se disputent la même requête de recherche. Imaginez un meunier qui construit un second moulin à vent juste derrière le premier. Les deux se partagent désormais le même vent, et chacun tourne plus lentement que ne le ferait un moulin seul.

Le mot qui compte est « se disputent ». Deux pages peuvent contenir le même mot-clé et vivre en paix. Une page de catégorie pour les plans de travail de cuisine et un guide pour nettoyer un plan de travail en quartz partagent une expression, mais les personnes qui cherchent veulent des choses différentes. Ce qu'elles veulent a un nom, l'intention de recherche : ce que la personne essaie d'accomplir. La cannibalisation, ce sont deux pages pour une seule intention.

Ce n'est pas non plus un problème quand deux de vos pages occupent les positions 1 et 2 sur une requête. C'est une bonne journée. N'y touchez pas.

La vraie cannibalisation a trois symptômes :

- La page classée sur une requête alterne sans cesse entre deux de vos URL.
- Les deux pages stagnent quelque part sur la deuxième page de résultats, et aucune ne monte.
- C'est la mauvaise page qui se classe : un article de blog là où vous vouliez la page de service.

Le coût est une simple division. Les liens venus d'autres sites, les liens internes et les clics qui pourraient soutenir une page sont répartis entre deux, et Google reçoit deux demi-réponses là où il en voulait une.

## D'où elle vient

La cannibalisation est un effet secondaire d'un site qui grandit. Personne ne la planifie. Un site garde rarement la taille qu'il avait quand il a été [construit et payé au départ](/fr/blog/website-cost-2026), et chaque nouvelle page est une occasion de répéter une ancienne.

![Gravure de deux boussoles en laiton identiques, côte à côte, dont les aiguilles indiquent des directions différentes](./1.webp)

Les sources habituelles sont peu nombreuses. Un blog traite le même sujet trois fois en trois ans. Des pages de service ne diffèrent que par le nom d'une ville. Chaque couleur ou chaque taille d'un produit a sa propre page. Les archives d'étiquettes et de catégories listent les mêmes articles. Un ancien guide et sa version mise à jour sont tous deux encore en ligne.

Les outils de rédaction par IA accélèrent tout cela, car le dixième article sur un sujet se produit désormais en quelques minutes.

## Comment la repérer dans Search Console

Google Search Console est l'outil gratuit de Google qui montre sur quelles recherches votre site apparaît. Son [rapport sur les performances](https://support.google.com/webmasters/answer/7576553) liste les requêtes et les pages avec leurs clics, leurs impressions (le nombre de fois où votre résultat a été affiché) et leur position moyenne.

Vérifiez une requête à la fois :

1. Ouvrez le rapport sur les performances pour les résultats de recherche. La vue par défaut couvre les 3 derniers mois, ce qui suffit pour un premier passage.
2. Dans l'onglet Requêtes, trouvez une requête qui compte pour l'entreprise et cliquez sur sa ligne. Le rapport est maintenant filtré sur cette requête.
3. Passez à l'onglet Pages. Vous voyez maintenant chacune de vos URL affichées pour cette requête, avec ses propres clics, impressions et position.
4. Si une URL a presque toutes les impressions, il n'y a rien à corriger. Si deux URL ou plus se les partagent, notez la paire.
5. Gardez le filtre sur la requête, ajoutez un filtre de page sur la première URL et ouvrez l'onglet Dates. Recommencez pour la seconde URL. Si une page est affichée les jours où l'autre ne l'est pas, elles alternent.

Le rapport peut aussi mettre deux pages côte à côte. Le guide de Google sur [le filtrage et la comparaison](https://support.google.com/webmasters/answer/17011165) montre comment faire.

![Gravure d'une loupe en laiton posée sur une carte roulée, à côté d'un compas à pointes sèches](./2.webp)

Une remarque sur la lecture des chiffres. Quand les lignes sont regroupées par page, Search Console compte par page. Quand elles sont regroupées par requête, il compte pour le site dans son ensemble. Les totaux des deux onglets seront différents, et ce n'est pas une anomalie.

Requête par requête, c'est lent. Sur un site de plusieurs centaines de pages, demandez à un développeur ou utilisez un outil SEO pour rassembler chaque requête avec ses pages dans un seul tableau, puis filtrez les requêtes qui ont 2 URL ou plus. Pour un coup d'œil rapide sans aucun outil, cherchez dans Google `site:yourdomain.com` suivi du mot-clé et regardez combien de vos pages ressortent.

## Comment lire ce que vous trouvez

La plupart de ce qui ressort ne demande aucune action. Ce tableau sépare les cas.

| Ce que vous voyez pour une requête | Ce que cela signifie | Que faire |
|---|---|---|
| Une page a 90 % des impressions ou plus | Normal | Rien |
| Deux pages, toutes deux dans le top 3 | Vous occupez deux places | Rien |
| Deux pages se partagent les impressions, les positions alternent, toutes deux sous le top 5 | Cannibalisation | Choisir une gagnante et corriger |
| Le mauvais type de page se classe | L'intention ne correspond pas | Recibler, corriger les liens internes |
| Beaucoup d'URL avec quelques impressions chacune | Archives ou quasi-copies | Regrouper |

Ces seuils sont les miens et ils sont approximatifs. Servez-vous-en pour trier la liste, pas pour trancher des débats.

## La page qui gagne

Choisissez la gagnante selon quatre critères, dans cet ordre :

1. L'accord avec ce que veut la personne qui cherche. Tapez la requête vous-même. Si la première page de résultats ne contient que des guides, une page produit y aura du mal, et l'inverse est vrai aussi.
2. Les clics que chaque page obtient déjà sur la requête.
3. Les liens venus d'autres sites. Ils sont difficiles à gagner une seconde fois.
4. La valeur de chaque page pour l'entreprise.

Quand le premier et le dernier se contredisent, l'intention l'emporte. Vous ne ferez pas classer une page de service là où les gens veulent lire. Mettez-y le guide et faites-le pointer vers la page de service.

## Les quatre corrections

**Fusionner et rediriger.** C'est pour deux pages qui ont la même intention. Déplacez les meilleures parties de la page la plus faible dans la gagnante, puis mettez en place une redirection permanente, dite 301, de l'ancienne URL vers la gagnante. Google [considère une redirection permanente](https://developers.google.com/search/docs/crawling-indexing/301-redirects) comme un signal que la cible est la page à afficher dans les résultats. Ne supprimez pas simplement la page la plus faible, car ses visiteurs et ses liens tomberaient sur une erreur.

**Recibler.** C'est pour une page qui mérite d'être gardée mais qui a dérivé vers la mauvaise requête. Réécrivez son titre, ses intertitres et son introduction pour une requête différente, plus précise, et retirez du titre l'expression disputée.

**Balise canonique.** C'est pour des quasi-copies qui doivent toutes deux rester pour les visiteurs : un produit en deux couleurs, une version imprimable, une liste filtrée. La balise est une ligne dans le code de la page qui désigne l'URL préférée. Le [guide de Google sur les URL canoniques](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) qualifie les redirections et la balise canonique de signaux forts, et une entrée dans le sitemap de signal faible. Un signal n'est pas un ordre, et la balise ne convient qu'à des pages presque identiques. Elle ne départagera pas deux articles différents.

![Gravure de deux cordages épissés en un seul cordage plus épais, un épissoir posé à côté](./3.webp)

**Liens internes.** Chaque lien de votre site qui utilise la requête comme texte d'ancre, c'est-à-dire les mots cliquables, doit pointer vers la gagnante. La page perdante doit elle aussi renvoyer vers la gagnante. Le guide de Google donne le même conseil : faire des liens vers l'URL canonique, pas vers le doublon.

La plupart des réparations combinent deux de ces corrections, en général une fusion et une passe sur les liens internes.

## Un exemple avec un site inventé

Un poseur de parquet inventé a trois pages qui apparaissent sur « prix parquet contrecollé ». Voici 3 mois de données Search Console pour cette requête.

| Page | Impressions | Clics | Position moyenne |
|---|---|---|---|
| /blog/prix-parquet-contrecolle | 1 900 | 38 | 11,2 |
| /blog/combien-coute-un-parquet-contrecolle | 1 400 | 21 | 13,5 |
| /services/parquet-contrecolle | 700 | 6 | 18,4 |

Au total, cela fait 4 000 impressions et 65 clics : 65 ÷ 4 000 = 1,6 % des impressions deviennent une visite. Par date, les deux articles de blog se relaient. La page de service, à 18,4, n'a jamais été une vraie candidate sur cette requête.

La première page de résultats sur cette requête est pleine de guides de prix, donc c'est un guide qui gagne. Le premier article a plus de clics et, dans cette histoire, les seuls liens venus d'autres sites. Le second article y est fusionné et son URL reçoit une redirection 301.

La page de service reste, parce qu'elle vend. Elle est reciblée sur « pose parquet contrecollé » plus la ville, le mot « prix » quitte son titre, et elle renvoie vers le guide avec l'ancre « prix parquet contrecollé ». Le guide renvoie à son tour vers la page de service.

Le succès, 2 mois plus tard et toujours inventé, ressemblerait à ceci : une page avec 3 600 impressions, une position moyenne de 7,5 et 126 clics, soit 126 ÷ 3 600 = 3,5 %. Cela fait moins d'impressions, parce que deux résultats n'en font plus qu'un, et environ deux fois plus de clics.

L'échec, ce serait une page en position 11, comme avant. La cannibalisation n'était alors pas ce qui freinait la page, et c'est le contenu ou les liens qu'il faut travailler. Vous avez peu perdu : il y a un doublon de moins à entretenir.

## Ce que la méthode ne peut pas vous dire

Search Console écarte certaines requêtes du rapport pour protéger la vie privée des utilisateurs, et une position est une moyenne. Une page affichée à 11,2 était parfois à 6 et parfois à 20.

L'alternance n'est pas toujours un mal. Les résultats varient selon le lieu et l'appareil, et une seconde page qui apparaît de temps en temps, c'est normal. Sur une requête à 50 impressions par mois, toute régularité apparente est du bruit.

Une fusion est difficile à défaire, et personne ne peut promettre où se classera la page fusionnée. Un creux pendant que Google retraite le changement est possible.

Le rapport ne dit rien non plus des réponses de l'IA. La façon dont les pages y sont citées est un sujet à part, que j'ai traité dans [le SEO pour la recherche par IA](/fr/blog/seo-for-ai-search).

## Une carte des mots-clés et des pages

La prévention tient dans un tableur. Il compte une ligne pour chaque page qui doit se classer sur quelque chose, et quatre colonnes : l'URL, l'unique requête principale, l'intention (acheter, comparer, apprendre ou trouver un lieu) et 2 ou 3 requêtes secondaires.

La règle : une requête principale, une page. Avant d'écrire une nouvelle page, on cherche dans la carte. Si la requête est prise, on améliore la page existante et on n'en ajoute pas de nouvelle.

![Gravure d'un meuble d'apothicaire à petits tiroirs, dont un tiroir est ouvert](./4.webp)

Sur un site avec un blog, je commencerais la carte avant le deuxième article, pas après le cinquantième. Elle prend quelques minutes par page, et c'est le seul outil ici qui agit avant que le problème existe. Elle fait aussi un brief utile pour celui qui écrira ensuite, personne ou machine.

## Une règle pour savoir quand agir

Agissez quand quatre choses sont vraies. La requête compte commercialement. Deux pages ou plus se partagent ses impressions et aucune n'en détient 80 %. Toutes deux sont sous le top 5. Et le phénomène a duré pendant les 3 mois entiers.

N'y touchez pas quand les deux pages sont bien classées ou quand les chiffres sont minuscules. Si la liste est longue, commencez par les requêtes les plus proches d'une vente : celles qui contiennent un prix, un coût, un lieu ou le nom d'un service.

Faites une correction à la fois, notez la date, et regardez de nouveau après 6 à 8 semaines.

## Questions fréquentes

### Est-ce mauvais d'avoir deux pages classées sur le même mot-clé ?

Pas en soi. Si les deux sont près du sommet, vous occupez deux places. C'est un problème seulement quand les pages servent la même intention et qu'aucune n'est bien classée.

### Une balise canonique corrige-t-elle la cannibalisation de mots-clés ?

Seulement pour des pages presque identiques, comme les variantes d'un produit. Pour deux articles différents sur un même sujet, fusionnez-les et redirigez l'ancienne URL.

### Faut-il supprimer la page la plus faible ?

Pas sans redirection. Déplacez d'abord ses parties utiles dans la gagnante, puis faites pointer l'ancienne URL vers la gagnante avec une 301.

### Combien de temps faut-il pour voir un résultat après une fusion de pages ?

Google doit explorer de nouveau les deux URL et traiter la redirection. Je laisse passer 6 à 8 semaines avant de juger, et je ne change rien d'autre sur ces pages entre-temps.

Si deux de vos pages se partagent le même vent, la réparation est en général petite : une fusion, une redirection et quelques liens. Pour de l'aide sur la carte ou sur les corrections, voyez la [page Services](/fr/services).
