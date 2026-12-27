---
title: "Logiciel sur mesure ou abonnement de plus : comment trancher"
description: "Choisissez entre un abonnement SaaS et un outil sur mesure avec six questions, une grille de notation et un calcul sur trois ans à refaire avec vos chiffres."
date: 2026-04-04
tags: [Développement, ROI]
keywords: ["développer ou acheter un logiciel", "logiciel sur mesure ou SaaS", "coût total de possession d'un logiciel", "quand développer un logiciel sur mesure", "coût des abonnements SaaS", "make or buy logiciel"]
cover: ./cover.webp
coverAlt: "Gravure d'un chantier naval avec une coque sur la cale et un vapeur à quai"
---

Chaque processus d'une entreprise arrive à la même bifurcation : payer un abonnement de plus, ou faire construire un outil qui fait exactement ce qu'il vous faut. Les deux réponses sont bonnes pour certains processus et coûteuses pour d'autres. Cet article vous donne six questions, une grille de notation et un calcul sur trois ans pour les distinguer.

## La réponse par défaut

Par défaut, on achète. La messagerie, la comptabilité, les paiements, la visioconférence et la paie fonctionnent de la même façon dans toutes les entreprises, et des milliers de clients se partagent le coût du logiciel qui les fait tourner. Construire sa propre version d'une chose commune, c'est payer seul ce que les autres se partagent.

Je suis moi-même cette règle. Ce site encaisse les paiements par PayPal, et je travaille avec n8n, Make et Zapier quand un connecteur tout prêt fait l'affaire.

Je suis aussi assis de l'autre côté de la table. Ce site tourne sur un CRM que j'ai construit pour lui, et l'un de mes propres produits, [Vernu](/fr/work/vernu), est un service par abonnement en cours de développement. Je n'ai donc aucune raison de vous dire qu'une réponse est toujours la bonne.

Un abonnement est le bon point de départ. Six questions décident du moment où il cesse d'être la bonne réponse : l'adéquation, le coût, les données, l'intégration, la rapidité et le risque fournisseur.

## L'adéquation à votre processus

Un logiciel que vous achetez a été conçu pour le client moyen. La question est de savoir à quelle distance de la moyenne se trouve votre processus.

Écrivez le processus étape par étape et marquez chaque étape : l'outil la fait, l'outil la fait tant bien que mal, ou l'outil ne la fait pas. Les étapes du troisième groupe ne disparaissent pas. Elles passent dans un tableur à côté de l'outil, dans du copier-coller ou dans la mémoire de quelqu'un.

Ce travail annexe est le vrai coût d'une mauvaise adéquation, et il n'apparaît jamais sur la facture. [Comment mesurer un processus avant de l'automatiser](/fr/blog/measure-process-before-automation) montre comment compter ces heures.

![Gravure d'une forme à chaussure en bois de cordonnier à côté d'une botte en cuir terminée](./1.webp)

Une règle empirique que j'utilise : si l'outil couvre le processus moyennant de petits contournements, achetez. Si une étape au milieu oblige quelqu'un à transporter des données à la main tous les jours, l'adéquation est mauvaise, aussi bon que soit l'outil.

## Le coût sur trois ans

Comparez sur trois ans, pas sur un mois. Un abonnement paraît bon marché au mois et une réalisation paraît chère à la facture, et les deux impressions trompent. Trois ans, c'est assez long pour que la croissance de l'équipe et une hausse de prix se voient, et assez court pour que vous puissiez encore estimer vos effectifs.

Le côté abonnement du calcul :

- nombre d'utilisateurs × prix par utilisateur × 36 mois, avec l'effectif que vous prévoyez, pas celui que vous avez ;
- la formule dont vous aurez besoin, pas celle par laquelle vous commencez, car l'accès à l'API, les rapports ou les droits d'accès se trouvent souvent dans une formule supérieure ;
- les modules complémentaires et les outils de connexion qui le font dialoguer avec vos autres systèmes ;
- les heures de travail annexe de la question sur l'adéquation, chiffrées au coût de ces personnes.

Le côté sur-mesure :

- le prix de la réalisation ;
- la maintenance, pour laquelle je prévois 15 à 20 % du prix de réalisation par an (une hypothèse de planification, pas une loi) ;
- l'hébergement et, si l'outil utilise l'IA, les frais d'utilisation ;
- la migration : l'import des données et la formation de l'équipe.

C'est le prix par utilisateur qui fait se croiser les deux courbes. Le coût d'un abonnement augmente à chaque embauche. Un outil sur mesure coûte la même chose pour 5 utilisateurs ou pour 50. Un prix à l'usage les croise aussi : [le support par IA, vendu à la demande résolue](/fr/blog/ai-customer-support-cost), en est l'exemple le plus clair.

## Données, intégration, rapidité et risque fournisseur

**Les données.** Avec un abonnement, vos données vivent dans le système du fournisseur, au format du fournisseur. Vérifiez ce que vous pouvez exporter, sous quelle forme, et si l'export comprend l'historique et les pièces jointes. Avec un outil sur mesure, la base de données est à vous. Quand je construis pour un client, le code, les comptes et la documentation appartiennent au client après le dernier paiement, et j'attendrais la même clause de tout prestataire.

**L'intégration.** Un outil qui ne peut pas échanger de données avec vos autres systèmes crée du copier-coller. Vérifiez que l'abonnement a une API, une porte par laquelle d'autres programmes peuvent lire et écrire ses données, et quelle formule l'inclut. Des outils de connexion peuvent combler bien des écarts, et j'en compare trois dans [n8n, Make ou Zapier : comment je choisis pour chaque tâche](/fr/blog/n8n-vs-make-vs-zapier).

![Gravure d'un coffre-fort en fer au couvercle ouvert, une grosse clé dans la serrure](./2.webp)

**La rapidité.** Un abonnement fonctionne dès cette semaine. Une réalisation prend des semaines ou des mois, et l'équipe attend. Si le problème coûte de l'argent maintenant, achetez maintenant et décidez plus tard s'il faut construire, avec de vraies données d'utilisation en main.

**Le risque fournisseur.** Un fournisseur peut augmenter le prix, déplacer vers une formule supérieure une fonction dont vous dépendez, se faire racheter ou fermer. Vous ne maîtrisez rien de tout cela. Le logiciel sur mesure porte le risque inverse : il dépend de celui qui l'a construit. Réduisez ce risque avec de la documentation, des technologies courantes et un code qui vous appartient.

## Comment les outils de programmation par IA ont déplacé le curseur

Construire coûte moins cher qu'avant, et la raison, ce sont les outils de programmation par IA. Dans l'[enquête 2025 de Stack Overflow auprès des développeurs](https://survey.stackoverflow.co/2025/ai), 84 % des répondants ont déclaré utiliser ou prévoir d'utiliser des outils d'IA dans leur travail.

Ce qui est devenu moins cher, c'est la première version : les écrans, les formulaires, la logique standard. Un petit outil interne trop cher pour se justifier il y a quelques années peut aujourd'hui valoir la peine d'être construit. Je décris à quoi cela ressemble dans [Vibe coding pour les fondateurs : ce que l'IA peut livrer et où elle casse](/fr/blog/vibe-coding-for-founders).

Ce qui n'est pas devenu moins cher, c'est tout ce qui entoure le code. Il faut toujours quelqu'un pour définir ce que l'outil doit faire, vérifier qu'il le fait, le sécuriser et le maintenir en marche. La même enquête a montré que les développeurs sont plus nombreux à se méfier de l'exactitude des outils d'IA (46 %) qu'à s'y fier (33 %).

Le gain n'est pas non plus le même pour tous. Dans une [étude de METR de 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), 16 développeurs expérimentés travaillant sur leurs propres grands projets ont mis 19 % de temps en plus avec les outils d'IA que sans, tout en croyant être allés plus vite.

![Gravure d'un compas à pointes sèches en laiton et d'un mètre pliant posés sur une feuille à dessin vierge](./3.webp)

Le curseur a donc bougé, mais pour un seul type d'outil : un petit outil interne avec un cahier des charges clair. Pour ce type-là, construire mérite un second regard là où la réponse était autrefois un achat automatique.

## Une grille de notation

Notez chaque ligne 0, 1 ou 2, puis additionnez.

| Question | 0 point | 1 point | 2 points |
|---|---|---|---|
| Adéquation | L'outil couvre le processus | Petits contournements | Travail annexe à la main tous les jours |
| Coût sur trois ans | Abonnement nettement moins cher | Moins de 20 % d'écart | Sur-mesure nettement moins cher |
| Données | Export complet et facile | Export partiel | Données difficiles à sortir |
| Intégration | Se connecte à tout ce que vous utilisez | Nécessite un outil de connexion | N'atteint pas un système dont vous dépendez |
| Rapidité | Nécessaire ce mois-ci | Nécessaire ce trimestre | Peut attendre une réalisation |
| Risque fournisseur | Facile à remplacer | Pénible à remplacer | L'entreprise s'arrête sans lui |

De 0 à 4, achetez. De 5 à 8, achetez et construisez une fine couche autour : une intégration, ou un petit outil pour la seule étape qui ne convient pas. De 9 à 12, demandez un devis de réalisation et faites le calcul sur trois ans.

Ne sautez pas la réponse du milieu. Un abonnement plus une petite pièce sur mesure offre souvent la même adéquation que le sur-mesure pour une fraction du prix.

## Un exemple sur trois ans avec des chiffres inventés

Prenons une entreprise d'interventions sur le terrain de 12 personnes, abonnée à un outil de planification à 60 $ par utilisateur et par mois. Elle prévoit 15 personnes l'an prochain et 18 l'année suivante.

**Acheter**

- Utilisateurs : année 1, 12 × 60 $ × 12 = 8 640 $. Année 2, 15 × 60 $ × 12 = 10 800 $. Année 3, 18 × 60 $ × 12 = 12 960 $. Au total 32 400 $.
- La formule supérieure pour l'accès à l'API : 150 $ par mois × 36 = 5 400 $.
- Travail annexe : l'outil ne gère pas une étape, donc un coordinateur tient un tableur à côté, 4 heures par semaine. 4 × 4,33 × 30 $ de l'heure = 519,60 $ par mois, soit 18 706 $ sur 36 mois.
- Total : 32 400 $ + 5 400 $ + 18 706 $ = 56 506 $.

**Construire**

- Un outil de planification sur mesure : 18 000 $.
- Maintenance à 18 % par an : 3 240 $ × 3 = 9 720 $.
- Hébergement et utilisation : 80 $ par mois × 36 = 2 880 $.
- La migration : 40 heures d'import et de formation à 30 $ de l'heure = 1 200 $.
- Total : 18 000 $ + 9 720 $ + 2 880 $ + 1 200 $ = 31 800 $.

Avec ces chiffres, le sur-mesure coûte 24 706 $ de moins sur trois ans.

Il n'est pas moins cher dès le premier jour. Le sur-mesure part avec 19 200 $ de retard, le prix plus la migration. Il rattrape environ 1 040 $ par mois en année 1 et 1 220 $ par mois en année 2, et dépasse l'abonnement au mois 18.

![Gravure d'un sablier à côté de trois piles de pièces de hauteur croissante](./4.webp)

Retirez maintenant le travail annexe. Si l'abonnement convenait au processus, le total côté achat serait de 37 800 $ contre 31 800 $. Un écart de 6 000 $ sur trois ans ne paie pas le risque de posséder un logiciel, et j'achèterais.

Réduisez ensuite l'entreprise. Avec 5 utilisateurs, sans croissance et sans travail annexe, l'abonnement coûte 5 × 60 $ × 36 + 5 400 $ = 16 200 $, soit environ la moitié du sur-mesure.

Le prix de l'abonnement n'a jamais été le gros chiffre de cet exemple. C'était le tableur à côté.

## Ce que le calcul laisse de côté

Le calcul chiffre l'argent et les heures. Il ne chiffre pas votre attention. Un outil sur mesure a besoin, dans l'entreprise, d'un responsable qui décide ce qu'il doit faire ensuite, et pour un fondateur débordé, c'est parfois ce qui manque le plus.

Il ignore ce que le fournisseur va livrer. Un bon abonnement s'améliore chaque année sans que vous ayez à intervenir. Un outil sur mesure ne s'améliore que lorsque vous payez pour cela.

Il suppose que le prix de réalisation est juste. Les estimations de logiciel sont souvent trop basses : demandez donc un prix fixe et un périmètre écrit, et ajoutez votre propre marge. [Un MVP en six à douze semaines](/fr/blog/mvp-in-twelve-weeks) explique ce qui entre dans une première version et ce qui est coupé.

Il considère aussi la sécurité et la conformité comme incluses. Avec un abonnement, le fournisseur porte l'essentiel de ce travail. Avec votre propre outil, c'est vous. Pour tout ce qui touche aux paiements, à la paie ou aux documents réglementés, vérifiez les règles en vigueur ou consultez un professionnel avant de construire.

## La règle de décision

Achetez quand le processus est courant, que l'outil convient moyennant de petits contournements et que vous pourriez remplacer le fournisseur sans arrêter l'entreprise.

Construisez quand le processus fait partie de votre façon de gagner de l'argent, que la mauvaise adéquation coûte des heures chaque semaine et que le total du sur-mesure sur trois ans est nettement inférieur à celui de l'abonnement sur trois ans, travail annexe compris.

Entre les deux, prenez l'abonnement et ne construisez que la pièce manquante.

Quel que soit le score, je ne ferais pas construire à une entreprise, pour son usage interne, son propre grand livre comptable, son système de paiement, son envoi d'e-mails ou sa paie. Les règles qui les encadrent changent sans cesse, une erreur coûte cher, et ce travail revient à un éditeur de logiciels.

## Questions fréquentes

### Est-il moins cher de construire son propre logiciel ou de payer un SaaS ?

Pour quelques utilisateurs et un processus courant, l'abonnement est presque toujours moins cher. Le sur-mesure l'emporte quand les frais par utilisateur augmentent avec l'équipe, quand une mauvaise adéquation crée des heures de travail annexe à la main, ou quand il vous faut plusieurs abonnements pour couvrir un seul processus. Comparez les totaux sur trois ans, pas les prix mensuels.

### Combien coûte la maintenance d'un logiciel sur mesure ?

Je prévois 15 à 20 % du prix de réalisation par an, ce qui couvre les mises à jour, les petites corrections et les changements dans les services auxquels l'outil se connecte. Un outil aux nombreuses connexions externes se situe en haut de la fourchette. Demandez au prestataire ce qui est inclus avant de signer.

### Puis-je construire un outil interne avec l'IA et sans développeur ?

Pour un outil simple que vous êtes seul à utiliser, souvent oui. Pour tout ce qui contient des données clients, manipule de l'argent ou doit fonctionner chaque jour pour une équipe, faites-le relire par un développeur. Les outils d'IA produisent du code qui a l'air fini avant d'être sûr.

### Que deviennent mes données si un fournisseur SaaS ferme ?

Normalement, vous avez un préavis et un export, mais l'export peut ne pas tout contenir ou arriver sous une forme qu'un autre système ne sait pas lire. Testez l'export tant que le fournisseur est en bonne santé. Si le test échoue, comptez cela comme un point en faveur du sur-mesure ou d'un autre fournisseur.

## L'étape suivante

Le calcul sur trois ans, c'est la formule de rentabilité avec un horizon plus long. Vous pouvez faire tourner la version courte avec vos propres chiffres dans le [calculateur de rentabilité](/fr/lab#roi).
