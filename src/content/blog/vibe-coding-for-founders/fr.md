---
title: "Vibe coding pour fondateurs : ce que l'IA livre, où ça casse"
description: "Ce que les outils de code par IA peuvent construire pour un fondateur non technique, où le résultat casse et quoi vérifier avant que des clients s'en servent."
date: 2026-02-01
tags: [Développement, IA]
keywords: ["vibe coding", "créer une application avec l'IA", "outils de code IA pour fondateurs", "vibe coding risques de sécurité", "MVP créé avec l'IA", "fondateur non technique"]
cover: ./cover.webp
coverAlt: "Gravure d'une cale de chantier naval avec une coque à moitié bordée et une petite barque à rames terminée"
---

Vous pouvez aujourd'hui décrire une application en langage courant et avoir un logiciel qui fonctionne le soir même. Pour un fondateur non technique, cela change ce qu'on peut tester avant d'embaucher qui que ce soit, et cela ajoute une nouvelle façon de se faire mal. Cet article fait le tri : à quoi sert un logiciel construit par l'IA, où il casse et quoi vérifier avant qu'un client y touche.

## Ce que le terme veut dire

L'expression vient d'une publication du chercheur en IA Andrej Karpathy, en février 2025. Il y décrivait [une nouvelle façon de coder](https://x.com/karpathy/status/1886192184808149383) : vous dites à l'IA ce que vous voulez, vous acceptez ce qu'elle écrit et vous cessez de lire le code. En novembre, le Collins Dictionary avait fait de « vibe coding » son [mot de l'année 2025](https://blog.collinsdictionary.com/language-lovers/collins-word-of-the-year-2025-ai-meets-authenticity-as-society-shifts/).

Depuis, le terme s'est élargi, et on l'emploie maintenant pour 2 choses différentes.

- Le sens d'origine : construire un logiciel sans lire le code.
- Le sens large : toute construction fortement aidée par l'IA, y compris par des ingénieurs qui relisent chaque ligne.

La différence compte ici. Le risque que je décris vient du fait que personne ne lit le code. Il ne vient pas du fait qu'une IA l'a écrit.

Les outils se rangent en 2 familles. Les générateurs d'applications tournent dans le navigateur : vous tapez une description, ils génèrent une application qui fonctionne, l'hébergent et vous la montrent. Les assistants de code s'installent dans l'éditeur d'un programmeur et écrivent ou modifient du code à la demande. Un fondateur sans bagage technique commence en général par la première famille.

## Ce qu'il livre bien

Quatre sortes de choses sortent bien.

**Les prototypes.** Une version de votre idée qu'un client peut parcourir en cliquant. Elle répond à la question à laquelle une présentation ne peut pas répondre : est-ce que les gens comprennent le produit et en veulent.

**Les outils internes.** Un tableau de bord posé sur un tableur, un calculateur de devis, un formulaire qui produit un rapport. Il a 5 utilisateurs, ils connaissent ses bizarreries, et s'il casse ils vous le disent au déjeuner.

**Les landing pages.** Une seule page qui explique une offre et recueille une adresse e-mail. Les sites plus grands relèvent d'un autre budget, dont j'ai parlé dans [ce que coûte un site de petite entreprise en 2026](/fr/blog/website-cost-2026).

**Les scripts à usage unique.** Nettoyer une liste de clients, fusionner 2 exports, renommer 400 fichiers. Le script tourne une fois et on le jette.

Ces 4 cas ont le même profil. La chose est petite, elle a peu d'utilisateurs, elle ne détient ni l'argent ni les données personnelles de quelqu'un d'autre, et vous pourriez la supprimer demain sans dommage.

Un prototype a le plus de valeur quand il est construit pour répondre à une seule question. Décidez d'abord de la question, par exemple : les clients paieront-ils un acompte en ligne. Ne construisez que ce qui la teste, et mettez-le devant 10 vrais clients.

Une comparaison que je trouve utile : l'abri de jardin et la maison. Un abri en kit se monte en un week-end, et il fait son travail. Une maison ressemble à un abri en plus grand, mais elle a des fondations, une installation électrique et une plomberie qu'une personne qualifiée a validées. La différence est dans ce qu'on ne voit pas depuis la rue.

![Gravure d'un petit abri de jardin en bois, la porte entrouverte, avec une brouette](./1.webp)

Une vérification avant de construire ne serait-ce qu'un outil interne : une plateforme existante fait peut-être déjà le travail. Faire passer des données entre 2 applications est un travail pour un outil d'automatisation, et j'en ai comparé 3 dans [n8n, Make ou Zapier](/fr/blog/n8n-vs-make-vs-zapier).

## Les cinq endroits où ça casse

**La sécurité.** Un code peut à la fois fonctionner et ne pas être sûr, et une démo ne teste que le premier point. Veracode a testé du code écrit par plus de 100 modèles de langage et a trouvé une faille de sécurité à risque dans 45 % des tests. Les modèles plus récents et plus grands n'ont pas fait mieux ([rapport GenAI Code Security de Veracode](https://www.veracode.com/resources/analyst-reports/2025-genai-code-security-report/)).

Les cas typiques sont simples. Une clé secrète se trouve dans du code que le navigateur de chaque visiteur télécharge. Une page ne vérifie la connexion que du côté du visiteur, où l'on peut la contourner. Une table de la base de données est lisible par n'importe qui.

Ce dernier cas a une cause connue. Sur les plateformes où le navigateur parle directement à la base de données, chaque table a besoin de ses propres règles d'accès, et la documentation de Supabase [le dit dans un encadré d'avertissement](https://supabase.com/docs/guides/database/postgres/row-level-security).

![Gravure d'un lourd cadenas en fer pendu ouvert au moraillon d'une porte](./2.webp)

**Les paiements.** Le code généré ne doit jamais voir un numéro de carte : utilisez la page de paiement hébergée du prestataire de paiement, pour que les données de carte restent sur ses serveurs. Le [guide de Stripe sur la conformité PCI](https://stripe.com/guides/pci-compliance) explique pourquoi cela vous laisse la forme la plus légère de formalités de conformité. Testez ensuite ce qu'une démo saute : une carte refusée, un remboursement, un abonnement annulé, un paiement confirmé deux fois.

**Les données.** La base de données d'une application change de forme à mesure qu'on ajoute des fonctions. Une IA à qui l'on demande de « corriger l'erreur » peut reconstruire une table et perdre ce qu'elle contenait. Sans sauvegardes, et sans moyen testé de les restaurer, la perte est définitive.

**La maintenance.** Personne n'a lu le code, donc personne ne sait pourquoi il fonctionne. Chaque nouvelle demande peut casser une fonction plus ancienne, et sans tests automatisés c'est un client qui vous l'apprend. Le mois 2 est plus dur que le jour 1.

**La montée en charge.** Une application rapide avec 10 utilisateurs peut caler avec 1 000, parce qu'elle charge tout d'un coup ou répète la même requête coûteuse. Là où l'hébergement ou les services d'IA sont facturés à l'usage, le coût grimpe en même temps que la lenteur.

Le tableau met les 5 côte à côte.

| Domaine | Ce que montre la démo | Ce qu'exige la production |
| --- | --- | --- |
| Sécurité | La connexion fonctionne pour vous | Chaque page et chaque requête vérifie qui demande, côté serveur |
| Paiements | Un paiement de test passe | Une page de paiement hébergée, échecs et remboursements gérés |
| Données | Les enregistrements se sauvegardent et se chargent | Des sauvegardes, une restauration testée, des changements de structure sans danger |
| Maintenance | Les fonctions d'aujourd'hui marchent | Des tests qui repèrent ce que le prochain changement casse |
| Montée en charge | Rapide pour 1 utilisateur | Rapide et abordable pour 1 000 |

## La liste de contrôle avant que des clients y touchent

Passez cette liste avant l'inscription du premier vrai client. Elle prend un après-midi.

![Gravure d'une lampe de sûreté de mineur en laiton, la flamme entourée d'une toile métallique](./3.webp)

Chaque point est quelque chose qu'un fondateur peut vérifier, ou demander, sans lire de code.

1. **Les secrets.** Aucune clé ni aucun mot de passe dans du code que le navigateur peut télécharger, et aucun dans le dépôt de code. Remplacez toute clé qui a été collée un jour dans un prompt.
2. **Les accès.** Connectez-vous comme un utilisateur et essayez d'ouvrir la page d'un autre en changeant l'adresse. Si elle s'ouvre, arrêtez-vous.
3. **Les règles de la base de données.** Les tables sont fermées par défaut, et chacune a une règle qui dit qui peut lire et qui peut écrire.
4. **Les paiements.** Page de paiement hébergée uniquement. Essayez une carte refusée et un remboursement avant le lancement.
5. **Les sauvegardes.** Elles tournent automatiquement chaque jour, et vous en avez restauré une au moins une fois.
6. **Les plafonds.** Tout ce qui coûte de l'argent à l'usage, comme les appels à l'IA, les e-mails et les SMS, a un plafond par utilisateur et par jour.
7. **Les erreurs.** Les pannes vous sont signalées, avec assez de détails pour en trouver la cause.
8. **La propriété.** Le code se trouve dans un dépôt qui vous appartient, et vous pouvez revenir à la version d'hier.
9. **Les pages légales.** Une politique de confidentialité et des conditions qui correspondent à ce que fait l'application. Les paiements et les données personnelles sont réglementés, donc vérifiez les règles en vigueur ou demandez à un professionnel.
10. **Un deuxième regard.** Un ingénieur passe quelques heures à lire les parties qui gèrent les connexions, les paiements et les données.

Les points 2 et 5 prennent environ 10 minutes chacun et ne demandent aucune compétence technique. Commencez par là.

## Un exemple avec des chiffres inventés

Une fondatrice veut un outil de réservation pour toiletteurs canins. Elle estime son propre temps à 50 $ de l'heure. Comparons 3 voies.

**Voie 1 : engager d'abord.** Un développeur construit la première version pour 12 000 $ en 8 semaines. Le premier toiletteur la voit en semaine 8.

**Voie 2 : le prototype, puis la reconstruction.** Elle construit elle-même un prototype en 30 heures sur 2 semaines, avec 100 $ d'abonnements à des outils. Ensuite, 15 toiletteurs l'essaient. Ils ignorent les points de fidélité et demandent des acomptes et des rappels par SMS. Un ingénieur reconstruit l'outil avec ce périmètre plus étroit pour 9 000 $ en 6 semaines.

- Coût : 30 × 50 $ = 1 500 $, plus 100 $, plus 9 000 $ = 10 600 $.
- Premiers retours en semaine 2, lancement en semaine 8.

**Voie 3 : le prototype, puis la consolidation.** Le même prototype, lancé sans acomptes pour l'instant. L'outil n'encaisse aucun paiement et ne stocke que des noms et des heures de rendez-vous, donc un ingénieur relit et corrige le code existant : 30 heures à 90 $ = 2 700 $, sur 2 semaines.

- Coût : 1 500 $ + 100 $ + 2 700 $ = 4 300 $.
- Premiers retours en semaine 2, lancement en semaine 4.

Les voies 2 et 3 coûtent moins que la voie 1, mais l'argent n'est pas le gain principal. Le gain principal, ce sont 6 semaines : les clients ont réagi en semaine 2, avant que le travail coûteux commence. Le prototype a rempli son rôle, celui de poser une question, même sur la voie où rien de son code n'a survécu.

La voie 3 cesse de suffire le jour où l'on ajoute les acomptes. Avec des paiements dans l'application, je prendrais la voie 2.

## Ce que la liste de contrôle ne peut pas faire

Une liste de contrôle n'est pas un audit de sécurité. Une application peut valider les 10 points et avoir quand même une faille que seul un spécialiste trouverait.

![Gravure d'un casque de scaphandrier en laiton avec un tuyau d'air enroulé posé à côté](./4.webp)

Le chiffre de Veracode est une mesure de référence sur des tâches de test. Ce n'est pas une prévision pour votre application, qui peut être meilleure ou pire.

Les outils progressent vite, et une faiblesse que je cite ici sera peut-être corrigée au moment où vous lirez ces lignes. Les catégories resteront, parce qu'elles relèvent de la responsabilité. Quelqu'un doit répondre de l'argent et des données d'un client, et un prompt ne le peut pas.

Dans les domaines réglementés, comme la santé, la finance ou tout ce qui s'adresse aux enfants, cet article ne suffit pas. Commencez par un professionnel.

## La règle de décision

La ligne passe entre le logiciel que vous pouvez vous permettre de perdre et celui dont d'autres personnes dépendent.

| Situation | Qui construit | Pourquoi |
| --- | --- | --- |
| Un prototype à montrer aux clients | Vous, avec l'IA | Rien n'en dépend encore |
| Un outil interne sans données sensibles | Vous, avec l'IA | Peu d'utilisateurs, et ils savent où vous trouver |
| Une landing page ou un script à usage unique | Vous, avec l'IA | Facile à remplacer |
| Encaisse des paiements ou stocke des données personnelles de clients | Un ingénieur le relit avant le lancement | Quelqu'un doit répondre de l'argent et des données |
| Contient les données de plusieurs entreprises dans une même application | Un ingénieur construit le cœur | Une seule erreur montre à un client les données d'un autre |
| Écrit dans la comptabilité, le CRM ou la gestion des stocks | Un ingénieur le relit avant le lancement | Des données fausses se répandent dans des systèmes auxquels vous vous fiez |

Quand vous faites venir un ingénieur, demandez une relecture avant une réécriture : une liste de constats classés par risque, avec une estimation pour chacun. Gardez le prototype dans les deux cas. C'est le cahier des charges le plus clair que vous remettrez jamais.

Les parties qui demandent un ingénieur sont en général celles que personne ne voit. [Dotwatt](/fr/work/dotwatt), mon application macOS, comprend les licences, les mises à jour et les paiements, et aucun des 3 n'apparaît sur une capture d'écran. Ce sont les parties que je ne livrerais jamais sans les avoir lues.

## Questions fréquentes

### Un fondateur non technique peut-il créer une application avec l'IA ?

Oui, pour un prototype ou un outil interne. Les outils produisent une application qui fonctionne à partir d'une description. Ce qu'ils ne produisent pas, c'est une personne qui comprend le résultat, et cela compte dès que des clients en dépendent.

### Un logiciel fait en vibe coding peut-il être lancé sans risque ?

Cela dépend de ce que le logiciel touche. Une landing page ou un calculateur présente peu de risque. Une application avec des connexions, des paiements ou des données personnelles a besoin de la liste de contrôle ci-dessus et de la relecture d'un ingénieur, car un code qui fonctionne peut quand même ne pas être sûr.

### Combien coûte la transformation d'un prototype IA en vrai produit ?

Tout dépend si le code est relu ou reconstruit. Dans l'exemple inventé ci-dessus, une relecture avec corrections est revenue à 2 700 $ et une reconstruction à 9 000 $. Les vrais chiffres suivent le périmètre, donc demandez un devis ferme sur la base d'une liste écrite de fonctions.

### L'IA va-t-elle remplacer les développeurs dans les startups ?

Elle prend déjà en charge une bonne partie de la frappe. Quelqu'un doit encore décider comment le système est assemblé et en répondre quand il tombe en panne. Pour un fondateur, le changement pratique est qu'on a besoin d'un ingénieur plus tard et pour moins d'heures.

Si vous avez un prototype et ne savez pas de quel côté de la ligne il se trouve, [écrivez-moi](/fr/contact) et dites-moi qui s'en servira et quelles données il contient.
