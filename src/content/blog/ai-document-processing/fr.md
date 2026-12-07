---
title: "Traitement de documents par IA : des PDF aux données propres"
description: "Suivez chaque étape du traitement de documents par IA, du scan à l'écriture comptable, réglez les seuils de confiance et voyez s'il est rentable à votre volume."
date: 2026-02-16
tags: [Documents, Automatisation]
keywords: ["traitement de documents par IA", "traitement intelligent des documents", "extraire les données d'un PDF avec l'IA", "extraction de données de factures", "OCR ou IA", "lecture automatique de documents"]
cover: ./cover.webp
coverAlt: "Gravure d'une cour de fonderie avec des chariots de minerai brut et des barres de métal empilées"
---

Les factures, les bons de livraison et les contrats arrivent en PDF et en scans, et quelqu'un les ressaisit dans le logiciel de comptabilité ou dans le CRM. Cet article explique comment fonctionne le traitement de documents par IA, étape par étape, où il se trompe et comment savoir s'il est rentable à votre volume.

## La chaîne en six étapes

Un système de traitement de documents est une petite chaîne de production. Chaque poste fait un seul travail et transmet le résultat au suivant.

1. **Collecte** : le document entre dans le système.
2. **Classification** : le système détermine de quel type de document il s'agit.
3. **Extraction** : il en tire les valeurs dont vous avez besoin.
4. **Validation** : il contrôle ces valeurs à l'aide de règles.
5. **Vérification humaine** : une personne regarde ce dont le système n'était pas sûr.
6. **Export** : les données propres partent vers la comptabilité, le CRM ou un tableur.

Une image aide à se le représenter : la fonderie. Le minerai brut entre d'un côté sous toutes les formes, et des barres identiques sortent de l'autre. Entre les deux, l'essentiel du travail consiste à contrôler, pas à fondre.

Il faut regarder les étapes une par une, parce qu'elles tombent en panne une par une. Quand un système « ne marche pas », la cause tient le plus souvent à un seul poste : un mauvais scan à la collecte, une règle manquante à la validation, ou pas d'écran de vérification du tout.

## Les étapes en détail

### Collecte et classification

Les documents arrivent par e-mail, par une page de dépôt, depuis un scanner ou en photo prise au téléphone. La collecte consiste à les réunir tous dans une seule file d'attente, en notant d'où vient chacun et quand.

Il existe deux sortes de PDF, et la différence compte beaucoup. Un PDF produit par un logiciel de comptabilité contient du vrai texte, qu'un programme peut lire directement. Un scan est l'image d'une page. Pour lire une image, le système utilise l'OCR, la reconnaissance optique de caractères : un logiciel qui transforme une image de texte en texte.

La qualité du scan fixe le plafond de tout ce qui suit. Les recommandations d'Amazon pour son service Textract [préconisent au moins 150 DPI et des pages à l'endroit, dans le sens de lecture](https://docs.aws.amazon.com/textract/latest/dg/textract-best-practices.html). DPI signifie points par pouce : c'est la finesse du scan. Un scanner réglé sur 300 DPI et une règle qui interdit les photos de téléphone prises de biais éliminent beaucoup d'erreurs avant même que l'IA n'intervienne.

![Gravure de lunettes rondes à monture métallique posées sur une feuille de papier froissée](./1.webp)

La classification, c'est le tri. Un seul e-mail peut contenir une facture, un bon de livraison et un contrat signé dans un même fichier. Le système découpe le fichier en documents, attribue un type à chacun et l'envoie sur la bonne voie, car une facture et un contrat ne demandent ni les mêmes champs ni les mêmes contrôles.

### Extraction

L'extraction transforme une page en valeurs nommées : fournisseur, numéro fiscal, numéro de facture, date, montant hors taxes, taxe, total et tableau des lignes de facture.

Les anciens systèmes avaient besoin d'un gabarit pour chaque mise en page : « le total se trouve en bas à droite ». Un nouveau fournisseur, c'était un nouveau gabarit. Les systèmes actuels lisent une mise en page qu'ils n'ont jamais vue, comme un comptable qui vient d'arriver trouve le total sur une facture qu'il ne connaît pas.

Il existe deux familles d'outils. La première : les services spécialisés des grands fournisseurs de cloud, comme Amazon Textract, [Google Document AI](https://cloud.google.com/document-ai) et [Azure Document Intelligence](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/overview), qui proposent des modèles prêts à l'emploi pour les documents courants, les factures par exemple. La seconde : les modèles de langage généralistes, qui lisent la page et renvoient les champs que vous demandez. Beaucoup de systèmes combinent les deux : un outil lit le texte, un autre l'interprète.

Le résultat, ce sont des données structurées : chaque valeur se trouve dans son propre champ nommé, prête à être utilisée par un programme. Avec chaque valeur, la plupart des outils renvoient un score de confiance : un nombre qui indique à quel point le système est sûr d'avoir bien lu la valeur.

### Validation par des règles

C'est à la validation qu'un système de documents gagne la confiance. Un modèle peut se tromper avec assurance, et de simples règles rattrapent ce que le score de confiance laisse passer.

| Contrôle | Exemple | En cas d'échec |
| --- | --- | --- |
| Arithmétique | La somme des lignes donne le montant hors taxes ; le hors taxes plus la taxe donne le total | Vérification, avec l'écart affiché |
| Format | La date est une vraie date ; le numéro fiscal a la bonne longueur | Vérification |
| Données de référence | Le fournisseur existe dans vos fichiers ; le numéro de commande est ouvert | Vérification, ou demande d'ajout du fournisseur |
| Doublons | Même fournisseur, même numéro et même montant déjà saisis | Blocage et signalement |
| Vraisemblance | Le montant reste dans la fourchette habituelle de ce fournisseur | Vérification |

Ces règles sont de la programmation ordinaire, sans aucune IA, et c'est leur force : elles donnent la même réponse à chaque fois. Un total qui ne correspond pas à la somme de ses lignes est faux, quoi qu'en pense le modèle.

![Gravure d'un pied à coulisse en laiton mesurant une courte barre de métal, à côté de deux autres](./2.webp)

Les données de référence méritent un mot. C'est la liste de ce que votre entreprise sait déjà : fournisseurs, clients, produits, commandes en cours. En rapprochant chaque valeur extraite de cette liste, « une suite de caractères qui ressemble à un nom de société » devient « le fournisseur numéro 214 de nos fichiers ».

### Seuils de confiance et vérification humaine

Un seuil est le niveau de confiance au-dessus duquel une valeur passe sans intervention humaine. Tout ce qui est en dessous part dans une file de vérification.

Il n'y a pas de chiffre universel. Les mêmes recommandations d'Amazon précisent que le bon seuil dépend de l'usage : pour archiver des notes manuscrites, il peut descendre jusqu'à 50 %, et pour des processus métier qui engagent des décisions financières, il peut devoir atteindre 90 % ou plus. Réglez les seuils champ par champ. Un total et un compte bancaire méritent un seuil strict. Une description en texte libre peut passer avec un seuil plus souple.

C'est l'écran de vérification qui décide si les gens adoptent le système. Un bon écran montre le document d'un côté et les champs de l'autre, en ne surlignant que les valeurs douteuses : la personne confirme ou corrige en quelques secondes. Un mauvais écran l'oblige à relire tout le document, et l'économie disparaît.

Deux chiffres décrivent les performances du système. Le taux de passage direct est la part des documents qui passent sans aucune intervention humaine. Le taux d'erreur est la part des valeurs fausses qui sont tout de même arrivées en comptabilité. Un seuil plus strict fait baisser les deux, et le bon réglage se situe là où une erreur de plus coûterait plus cher qu'une minute de vérification de plus.

### Export

Les données propres sortent par une API, c'est-à-dire une porte qu'un programme ouvre à un autre, ou sous forme de fichier d'import que votre logiciel de comptabilité ou votre CRM accepte déjà. Je construis cette liaison avec n8n, Make ou Zapier, et j'ai comparé [les trois outils](/fr/blog/n8n-vs-make-vs-zapier).

Trois détails distinguent un système que l'on peut auditer d'un système que l'on ne peut pas auditer. Chaque écriture garde un lien vers le fichier et la page d'origine. Chaque valeur indique qui l'a approuvée : le système ou une personne nommée. Et l'export peut être répété sans risque : une nouvelle tentative après une panne ne crée jamais de seconde facture.

Les documents sont au cœur de plusieurs de mes propres projets. Chez [BelCert](/fr/work/belcert), le centre de certification que je dirige, la préparation des documents est automatisée par l'IA, et je m'en sers moi-même. [Vernu](/fr/work/vernu), en cours de développement, comprend le traitement des scans et le rapprochement des documents pour les documents comptables signés. Accountant AI, lui aussi en cours de développement, traite les pièces justificatives, qui sont une partie de la tenue de la comptabilité.

## Ce qui tourne mal

| Problème | Ce qui se passe | Ce qui aide |
| --- | --- | --- |
| Écriture manuscrite | Confiance faible, chiffres confondus | Des formulaires à remplir au clavier quand ils dépendent de vous, la vérification pour le reste |
| Tampons et signatures sur le texte | Le texte en dessous est perdu ou mal lu | Règles de validation, vérification des champs concernés |
| Tableaux | Les cellules fusionnées et les tableaux qui continuent sur la page suivante cassent les lignes | Comparer la somme des lignes au total |
| Mauvais scans | Page de travers, ombres, faible résolution | Réglages du scanner ; refuser le fichier et le redemander |
| Valeurs manquantes | Un modèle de langage comble le vide avec une valeur plausible | Une consigne de renvoyer un champ vide, plus des contrôles sur les données de référence |

La dernière ligne est la plus dangereuse. Un chiffre mal lu échoue en général à un contrôle. Une valeur inventée, elle, a l'air juste : une date au bon format, un numéro fiscal de la bonne longueur. La parade : dire au modèle qu'un champ vide est une réponse acceptable, puis vérifier chaque valeur clé à l'aide d'une source extérieure au document.

![Gravure d'un encrier renversé dont l'encre se répand sur une feuille blanche](./3.webp)

Les mises en page bougent aussi avec le temps. Un fournisseur change la présentation de ses factures, et un champ lu correctement pendant un an se met à échouer. Suivez chaque mois le taux de passage direct par fournisseur : une baisse vous montrera où regarder.

## Un exemple avec des chiffres inventés

J'utilise la formule de l'article sur [le calcul de la rentabilité d'une automatisation](/fr/blog/automation-payback). Prenons une entreprise où 2 comptables passent chacun 12 heures par semaine à saisir des factures fournisseurs. Leur temps coûte 28 $ de l'heure, et la tâche est automatisable à 70 %.

- Heures gagnées : 2 × 12 × 4,33 × 0,7 = 72,7 heures par mois.
- Économie : 72,74 × 28 $ = 2 037 $ par mois.
- Moins 90 $ par mois de traitement et d'hébergement : 1 947 $.
- Un système à 7 000 $ est rentabilisé en 7 000 ÷ 1 947 = 3,6 mois.

Maintenant, dégradons les documents. La moitié sont des bons de livraison manuscrits, et seuls 40 % de la tâche sont automatisables.

- Heures gagnées : 2 × 12 × 4,33 × 0,4 = 41,6 heures par mois.
- Économie : 41,57 × 28 $ = 1 164 $, moins 90 $, soit 1 074 $ par mois.
- Délai de rentabilité : 7 000 ÷ 1 074 = 6,5 mois.

Les deux cas sont rentabilisés en moins d'un an, et c'est l'écart entre eux qui compte. La part automatisable vient de vos documents, pas de l'outil : [mesurez donc le processus](/fr/blog/measure-process-before-automation) avant de chiffrer la réalisation.

## Ce que le système ne sait pas faire

Il lit. Il ne décide pas si une facture doit être payée, si un prix est juste ou si une clause de contrat est acceptable. Cela reste à la personne qui signe.

Il n'arrive pas avec une précision garantie. Les chiffres publiés par un éditeur ont été mesurés sur les documents de cet éditeur. Le seul chiffre qui compte est celui d'un test sur les vôtres.

![Gravure de trois épaisses liasses de papiers nouées d'un ruban sur une étagère](./4.webp)

Il ne supprime pas les obligations légales. Les documents contiennent des données personnelles et commerciales, et beaucoup doivent être conservés sous leur forme d'origine pendant un nombre d'années déterminé. Où les fichiers sont traités, combien de temps un prestataire les garde et ce que vous devez conserver : ces questions relèvent des règles en vigueur dans votre pays, et de votre expert-comptable ou de votre avocat.

## Une règle de décision

- **Plus de 200 documents par mois environ, de quelques types qui se répètent :** un candidat sérieux. Faites le calcul de rentabilité.
- **Moins de 30 par mois :** restez en manuel. La réalisation ne sera pas amortie.
- **Chaque document différent, comme des contrats uniques :** utilisez l'IA comme aide à la lecture pour une personne, pas comme une chaîne.

Avant toute réalisation, je ferais un test sur 50 documents réels, les pires compris. Comptez, champ par champ, combien de valeurs sont sorties justes. Si les champs clés sont faux sur plus de 1 document sur 10 une fois la qualité des scans corrigée, limitez le périmètre aux types de documents qui fonctionnent.

## Questions fréquentes

### Quelle est la précision du traitement de documents par IA ?

Elle dépend des documents plus que de l'outil. Les factures propres et dactylographiées sont lues avec peu d'erreurs, l'écriture manuscrite et les mauvais scans avec beaucoup plus. Jugez un système aux erreurs qui restent après la validation et la vérification, mesurées sur un échantillon de vos propres documents.

### Quelle est la différence entre l'OCR et le traitement de documents par IA ?

L'OCR transforme l'image d'une page en texte. Le traitement de documents va plus loin : il détermine quel morceau de texte est le numéro de facture ou le total, contrôle les valeurs à l'aide de règles et les envoie dans votre logiciel de comptabilité.

### L'IA peut-elle lire des documents manuscrits ?

En partie. Des majuscules soignées dans un formulaire sont souvent lues assez bien pour être utiles, alors que l'écriture cursive et les chiffres serrés dans de petites cases reviennent avec une confiance faible. Prévoyez une vérification humaine pour chaque champ manuscrit qui compte.

### Peut-on envoyer sans risque les documents de l'entreprise à un service d'IA ?

Cela dépend des conditions du prestataire : où les données sont traitées, combien de temps elles sont conservées et si elles servent à entraîner des modèles. Lisez les conditions de traitement des données avant le premier envoi, et consultez un professionnel quand les documents contiennent des données réglementées.

## La prochaine étape

Le [Lab](/fr/lab) propose une démo de lecture de documents : un moyen rapide de voir l'idée à l'œuvre avant de lancer un test sur vos propres fichiers.
