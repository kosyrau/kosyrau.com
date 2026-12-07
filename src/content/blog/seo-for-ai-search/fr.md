---
title: "SEO pour la recherche par IA : être cité par AI Mode et ChatGPT"
description: "Comment les réponses d'IA choisissent leurs sources, ce qu'un site de PME peut faire pour être cité, comment le mesurer, et ce que change la baisse des clics."
date: 2026-06-05
tags: [SEO, Marketing]
keywords: ["SEO pour la recherche IA", "référencement IA générative", "GEO référencement", "comment être cité par ChatGPT", "Mode IA Google référencement", "optimisation AI Overviews", "GEO ou SEO"]
cover: ./cover.webp
coverAlt: "Gravure d'une salle de lecture de bibliothèque aux hauts rayonnages, avec un bibliothécaire portant un seul livre"
---

De plus en plus de recherches se terminent par une réponse d'IA qui nomme une poignée de sources et envoie moins de visiteurs à toutes les autres. Cet article explique comment ces réponses choisissent leurs sources et ce qu'un site de petite entreprise peut faire pour en faire partie. Il traite aussi des astuces qui ne marchent pas, et de ce qui arrive à vos clics dans un cas comme dans l'autre.

## Comment une réponse d'IA choisit ses sources

Une réponse d'IA se fabrique en 2 étapes. D'abord le système cherche : il lance votre question, et plusieurs questions voisines, dans un index de pages web. Ensuite un modèle de langage lit les pages trouvées et rédige une réponse avec des liens vers certaines d'entre elles.

La seconde étape attire l'attention, mais c'est la première qui décide qui est dans la salle. Les ingénieurs l'appellent la récupération, et j'explique le mécanisme dans [RAG, fine-tuning ou long prompt](/fr/blog/rag-vs-fine-tuning). Une seule conséquence suffit ici : une page que l'étape de recherche ne trouve jamais ne peut pas être citée, si bien écrite soit-elle.

Google décrit le même schéma dans son [guide des fonctionnalités d'IA pour les propriétaires de sites](https://developers.google.com/search/docs/appearance/ai-features). AI Overviews et AI Mode s'appuient sur le même index et les mêmes systèmes de classement que la recherche ordinaire. Une page doit être indexée et autorisée à afficher un extrait, et Google précise qu'aucun fichier ni balisage spécial n'est nécessaire en plus.

Le guide nomme aussi une technique appelée « query fan-out » : le système découpe une question en plusieurs recherches plus étroites et rassemble des résultats pour chacune. Interrogez-le sur le remplacement d'une chaudière et il cherchera peut-être séparément les prix, la durée d'installation et le bruit. Chaque recherche étroite est une porte par laquelle un petit site peut entrer.

ChatGPT suit le même schéma avec son propre robot d'exploration, un programme qui visite les pages et copie leur texte dans un index. OpenAI [documente un robot appelé OAI-SearchBot](https://developers.openai.com/api/docs/bots) qui alimente les réponses de recherche de ChatGPT, distinct de celui qui collecte les données d'entraînement.

## Des pages qui répondent bien à une seule question

Le fan-out récompense une page qui règle une question complètement. Une page qui effleure 12 sujets perd face à 12 pages qui vont chacune au bout du travail.

Partez des questions que vos clients posent vraiment. Les sources sont déjà dans l'entreprise : la boîte de réception commerciale, les notes d'appels, les questions que les gens posent avant de signer, et la liste Requêtes de Google Search Console.

![Gravure d'un ouvrage de référence ouvert sur un lutrin en bois, avec un signet en ruban](./1.webp)

Mettez ensuite chaque page en forme pour qu'un modèle et une personne pressée en tirent la même chose :

1. Placez la réponse dans les 2 premières phrases sous le titre, en mots simples.
2. Poursuivez avec le détail : les chiffres, les conditions, les exceptions.
3. Utilisez un titre par sous-question, formulé comme un client le dirait.
4. Mettez les comparaisons dans un tableau et les étapes dans une liste numérotée.
5. Indiquez qui a écrit la page et quand elle a été vérifiée pour la dernière fois.

C'est simplement bien écrire, et c'est tout l'intérêt. Un modèle a tendance à reprendre le passage qui répond le plus directement à la question. Si votre réponse se trouve sous 3 paragraphes d'introduction, c'est la première phrase d'un concurrent qui est citée à sa place.

## Ce que vous seul pouvez publier

Une réponse claire vous vaut d'être pris en compte. Être à l'origine d'un fait vous vaut d'être cité, car un modèle qui répète un chiffre a besoin d'un endroit vers lequel pointer.

Une petite entreprise a plus de matière originale qu'elle ne le pense :

- Vos propres fourchettes de prix, avec ce qui fait passer une prestation du bas au haut de la fourchette.
- Des chiffres tirés de votre propre travail : combien de temps prend une prestation type, ce qui pose problème le plus souvent, ce qu'un client doit préparer.
- Votre propre méthode : une liste de contrôle, une formule ou une règle de dimensionnement que vous utilisez vraiment.
- Un outil : un calculateur ou un court quiz qui produit une réponse.

Ce site fait la même chose. La [formule de rentabilité](/fr/blog/automation-payback) est une méthode que j'ai publiée avec ses 4 données d'entrée et ses limites, et le Lab a un calculateur qui l'applique. Qu'une réponse d'IA la cite ou non ne dépend pas de moi. Ce qui dépend de moi, c'est que la page existe, expose la méthode clairement et porte mon nom.

## Pages explorables et données structurées

Rien de ce qui précède ne compte si un robot d'exploration ne peut pas lire la page. Quatre vérifications couvrent la plupart des petits sites.

| Vérification | Ce qu'il faut regarder | Où regarder |
|---|---|---|
| La page est indexée | Pas de balise noindex, pas d'accès réservé aux connectés, présente dans le sitemap | Inspection de l'URL dans Search Console |
| Le texte est dans le HTML | La réponse est lisible avec JavaScript désactivé | Le code source de la page dans votre navigateur |
| Les robots sont autorisés | robots.txt ne bloque ni Googlebot ni OAI-SearchBot | votresite.com/robots.txt |
| Les données structurées correspondent à la page | Nom de l'entreprise, adresse, services et prix reprennent ce qu'un visiteur peut lire | Le test des résultats enrichis de Google |

Les données structurées sont un bloc d'étiquettes dans le code de la page qui dit à une machine ce qu'est chaque fait : ceci est le nom de l'entreprise, ceci est le prix, ceci est l'horaire d'ouverture. Le guide de Google dit qu'elles ne sont pas exigées pour les fonctionnalités d'IA. Je les ajouterais quand même, parce qu'elles évitent les suppositions sur l'essentiel, et qu'elles doivent de toute façon correspondre au texte visible.

![Gravure d'un meuble à fiches en bois dont un long tiroir est tiré](./2.webp)

La deuxième vérification mérite une phrase de plus. Certains sites assemblent la page dans le navigateur du visiteur avec JavaScript, et un robot qui n'exécute pas le script voit une coquille vide. Ce site est construit avec Astro et ses pages sont générées à l'avance, donc le texte complet est dans le fichier qu'un robot télécharge.

Un choix vous appartient. OpenAI liste des robots distincts pour la recherche et pour l'entraînement, vous pouvez donc autoriser le premier et refuser le second dans robots.txt. Sa documentation indique qu'un changement met environ 24 heures à s'appliquer.

## Les mentions hors de votre site

L'étape de recherche ne s'arrête pas à vos propres pages. Les avis, les fiches d'annuaires, la page partenaires d'un fournisseur, un article de la presse locale et la liste des membres d'une organisation professionnelle vous décrivent tous avec les mots de quelqu'un d'autre, et une réponse à votre sujet peut puiser dans n'importe lequel.

Trois choses valent la peine :

- Gardez le nom, l'adresse, le numéro de téléphone et la liste des services identiques partout, en commençant par votre fiche d'établissement Google.
- Gagnez des mentions qui existeraient sans le SEO : une conférence, un chantier raconté par un fournisseur, une réponse sur un forum professionnel sous votre vrai nom.
- Demandez des avis à vos clients de la façon habituelle, et répondez-y.

Les mentions achetées, c'est autre chose. Elles sont cousines des liens payants, que les [règles de Google concernant le spam](https://developers.google.com/search/docs/essentials/spam-policies) traitent comme de la manipulation depuis des années.

## Ce qu'il faut mesurer

La mesure est le point faible de ce sujet, et mieux vaut le savoir dès le départ.

Google Search Console a jusqu'ici compté les apparitions dans AI Overviews et AI Mode à l'intérieur de ses totaux Performances habituels, sans les séparer. Le 3 juin 2026, Google a [annoncé des rapports dédiés à l'IA générative](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) qui montrent les impressions dans ces fonctionnalités par page, par pays et par date. Ils sont d'abord déployés sur une partie des sites, votre propriété ne les a donc peut-être pas encore.

Bing Webmaster Tools propose un [rapport AI Performance](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview), en préversion publique depuis février 2026. Il compte combien de fois vos pages sont citées dans Copilot et dans les résumés IA de Bing. Il rapporte des citations, pas des clics.

Pour ChatGPT, le chiffre fiable, ce sont les visites qu'il envoie. ChatGPT marque ses liens avec utm_source=chatgpt.com, ils apparaissent donc dans vos statistiques comme une source à part.

Cela posé, je suivrais 4 chiffres une fois par mois :

1. **Le taux de citation.** Gardez une liste fixe de 20 questions de clients. Posez chacune dans AI Mode et dans ChatGPT, et notez si votre site figure parmi les sources.
2. **Les impressions dans les fonctionnalités d'IA**, là où le rapport est disponible.
3. **Les visites venues de sources IA** dans vos statistiques.
4. **Les demandes par source.** Ajoutez « Comment nous avez-vous connus ? » au formulaire, avec « un assistant IA » parmi les choix.

Le quatrième chiffre est celui qui paie les factures.

![Gravure d'une échelle de marée plantée en eau peu profonde, avec une barque à rames](./3.webp)

La façon de suivre une demande du premier clic jusqu'à la vente est décrite dans [le parcours d'un lead](/fr/blog/lead-path-click-to-crm).

## Un exemple avec des chiffres inventés

Prenons une entreprise fictive qui installe des pompes à chaleur, avec 12 salariés et un site de 30 pages. Tous les chiffres ci-dessous sont inventés pour montrer le calcul.

Le dirigeant note 20 questions de clients et teste chacune dans AI Mode et dans ChatGPT : 40 réponses. L'entreprise est citée dans 4 d'entre elles : 4 ÷ 40 = 10 %.

En 3 mois, l'équipe réécrit 8 pages en plaçant la réponse d'abord, publie un tableau de prix tiré de ses propres chantiers et supprime une règle de robots.txt qui bloquait un robot. Le même test trouve maintenant 14 citations : 14 ÷ 40 = 35 %.

Search Console raconte une histoire moins réjouissante. Les clics venus de Google passent de 1 500 par mois à 1 275, soit une baisse de 225, ou 15 %.

Le nombre de demandes tranche. Avant, 2 % des visiteurs envoyaient une demande : 1 500 × 0,02 = 30 par mois. Après, les visiteurs sont moins nombreux mais mieux informés, et 2,6 % font une demande : 1 275 × 0,026 = 33 par mois.

Le trafic a baissé et les demandes ont augmenté de 3. Dans une vraie entreprise, cette dernière ligne pourrait tout aussi bien rester stable ou baisser, et c'est pour cela que l'on compte les demandes et non les clics.

## Ce qui ne marche pas et ce que ce travail ne peut pas réparer

Chaque changement dans la recherche fait naître un marché de raccourcis. Voici ceux pour lesquels je ne paierais pas.

- **Le texte caché.** Du texte blanc sur fond blanc, ou des instructions au modèle glissées dans le code : c'est la plus vieille astuce qui soit. Les règles de Google concernant le spam nomment directement le texte caché, et une page prise à l'utiliser peut aussi perdre sa place dans les résultats ordinaires.
- **Les pages par centaines.** Générer une page pour chaque variante d'une question, chacune avec la même réponse mince, c'est ce que Google appelle l'utilisation abusive de contenu à grande échelle.
- **Un fichier spécial pour l'IA.** Le guide de Google dit qu'aucun nouveau fichier lisible par machine n'est nécessaire pour apparaître dans ses fonctionnalités d'IA.
- **Les citations garanties.** Personne en dehors de ces entreprises ne contrôle les sources qu'une réponse affiche, et la même question peut renvoyer des sources différentes une heure plus tard.

La plupart ont un point commun. L'astuce vise la machine, alors que les systèmes sont conçus pour récompenser les pages écrites pour des personnes.

![Gravure d'un haut-de-forme de prestidigitateur retourné, à côté de gants blancs et d'une baguette](./4.webp)

Il y a aussi une chose que le travail honnête ne peut pas réparer. Être cité ne ramène pas les clics que les réponses d'IA suppriment. Dans une [étude du Pew Research Center](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) sur la navigation de 900 adultes américains en mars 2025, les gens ont cliqué sur un résultat de recherche dans 8 % des visites d'une page de résultats avec un résumé IA, contre 15 % sans résumé. Ils ont cliqué sur un lien à l'intérieur du résumé dans 1 % des visites.

C'est une seule étude dans un seul pays : prenez-la donc comme une direction, pas comme une prévision pour votre site.

Les pages qui, selon moi, perdront le plus sont celles qui répondaient à une question simple et rien de plus : une définition, un horaire d'ouverture, une table de conversion. Les pages qui tiennent sont celles qu'une personne a encore besoin de visiter : un prix pour son propre cas, une réservation, un calculateur, un portfolio.

L'objectif se déplace donc. Moins de visites arrivent, et une partie de ces visiteurs ont déjà lu un résumé qui vous nommait.

## Une règle de décision

Faites ce travail si vos clients se renseignent avant d'acheter chez vous, si vous avez de la matière que personne d'autre ne peut publier, et si vous pouvez compter les demandes par source. Un après-midi par semaine pendant 3 mois est un premier budget raisonnable.

Remettez-le à plus tard si votre site ne peut pas encore être exploré correctement, ou si personne ne note d'où viennent les demandes. Corrigez cela d'abord, car c'est rentable aussi dans la recherche ordinaire.

Méfiez-vous de toute offre « SEO pour l'IA » vendue à part qui ne commence pas par vos pages et votre mesure. Le guide de Google dit lui-même que les pratiques SEO habituelles restent valables.

## Questions fréquentes

### Le SEO pour la recherche par IA est-il différent du SEO classique ?

Pour l'essentiel, non. Chez Google, le même index et les mêmes signaux de qualité alimentent les deux, donc un site explorable avec des pages claires et originales est la base dans les deux cas. La différence est une question d'accent : écrire la réponse d'abord, avoir ses propres faits, et compter les citations en plus des clics.

### Ai-je besoin d'un fichier llms.txt ?

Pas pour Google. Son guide dit qu'aucun fichier spécial pour l'IA n'est nécessaire pour apparaître dans AI Overviews ou AI Mode. En ajouter un ne fait pas de mal, mais je consacrerais cette heure à une page qui répond à une question de client.

### Comment vérifier si ChatGPT mentionne mon entreprise ?

Posez-lui les questions que posent vos clients, dans une nouvelle conversation, et notez les sources qu'il indique. Recommencez chaque mois avec la même liste, car les réponses varient d'un essai à l'autre. Dans vos statistiques, cherchez les visites dont la source est chatgpt.com.

Commencez par 20 questions et un après-midi de tests : cela ne coûte rien et montre où vous en êtes. Si vous voulez que tout le parcours, de la recherche à la vente, soit relié et mesuré, c'est ce que couvre le [Système de croissance](/fr/services).
