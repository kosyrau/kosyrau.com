---
title: "PayPal, Stripe ou Paddle : quel paiement pour un petit produit"
description: "Choisir entre PayPal, Stripe et Paddle : qui gère la TVA, ce que coûte chaque vente, ce que vous avez le droit de vendre et comment se règlent les litiges."
date: 2026-09-28
tags: [Outils, SaaS]
keywords: ["PayPal ou Stripe", "Stripe ou Paddle", "marchand officiel merchant of record", "solution de paiement pour SaaS", "frais de paiement en ligne", "TVA sur les logiciels"]
cover: ./cover.webp
coverAlt: "Gravure d'un bâtiment de douane sur un quai de pierre, à côté d'un voilier amarré"
---

Choisir un prestataire de paiement ressemble à une comparaison de frais, et les frais se révèlent être la plus petite partie du sujet. La plus grande, c'est de savoir qui devient le vendeur au sens légal, car cela décide qui s'enregistre à la taxe de vente et à la TVA dans les autres pays. Cet article vous donne les deux modèles, les frais publiés de trois prestataires connus, un exemple chiffré et un tableau de décision.

## Deux types de prestataire

Un processeur de paiement déplace de l'argent. Votre entreprise vend le produit, le processeur débite la carte et vous reverse la somme, moins ses frais. C'est vous le vendeur sur le reçu, et toutes les obligations d'un vendeur restent chez vous : taxes, factures, remboursements et litiges.

Un marchand officiel (merchant of record) est un revendeur. Légalement, il achète votre produit et le vend au client dans la même seconde. C'est son nom qui figure sur le reçu, c'est lui qui collecte la taxe, la déclare et la paie, et c'est lui qui répond à la banque quand un acheteur conteste le paiement.

Une comparaison simple aide ici. Un processeur, c'est un terminal de carte posé sur votre propre comptoir. Un marchand officiel, c'est un grand magasin qui met votre produit en rayon, l'encaisse à sa propre caisse et vous envoie la recette.

Stripe et PayPal sont avant tout des processeurs. Paddle est un marchand officiel. La frontière s'est un peu brouillée : Stripe propose aussi une option de marchand officiel, appelée Managed Payments, pour les [produits numériques qui respectent ses règles d'éligibilité](https://docs.stripe.com/payments/managed-payments/eligibility).

## La question fiscale derrière le choix

La taxe sur les produits numériques suit l'acheteur. Si vous vendez un logiciel ou un abonnement à un particulier dans un autre pays, ce pays peut réclamer sa taxe, à son taux, même si vous n'y avez aucun bureau.

L'Union européenne est le cas le plus net. Pour les services numériques vendus à des particuliers, la TVA est due dans le pays du client, et une entreprise située hors de l'UE ne bénéficie d'aucun seuil minimal. Le [guichet unique](https://vat-one-stop-shop.ec.europa.eu/one-stop-shop_en) de l'UE (One Stop Shop) adoucit la règle : vous vous enregistrez dans un seul État membre et vous déposez une déclaration trimestrielle qui les couvre tous.

Les États-Unis fonctionnent État par État, et chaque État fixe ses propres règles sur le moment où un vendeur à distance doit s'enregistrer. D'autres pays ont leurs propres versions.

![Gravure d'une caisse en laiton ouverte, avec des pièces dans son tiroir et une petite clochette](./1.webp)

Avec un processeur, tout cela est votre travail. Le processeur peut vous vendre un outil qui calcule la bonne taxe au moment du paiement, mais l'enregistrement et les déclarations restent chez vous. Avec un marchand officiel, le vendeur, c'est le prestataire : les enregistrements et les déclarations sont donc son travail. C'est ce travail que paient les frais plus élevés.

Je ne suis pas conseiller fiscal, et ces règles changent. Avant de décider, demandez à un comptable quels enregistrements votre produit et vos clients déclencheraient.

## Ce que chacun facture

Ce sont les tarifs publiés pour les États-Unis au moment où j'écris. Les tarifs varient selon le pays : ouvrez donc la page de tarifs du pays où votre entreprise est enregistrée.

| | Stripe | PayPal | Paddle |
|---|---|---|---|
| Modèle | Processeur | Processeur | Marchand officiel |
| Frais par vente | 2,9 % + 30 ¢ pour les cartes nationales | 3,49 % + 0,49 $ pour PayPal Checkout, 2,99 % + 0,49 $ pour les paiements par carte standard | 5 % + 50 ¢ |
| Vente internationale | +1,5 % pour les cartes internationales, +1 % si la devise est convertie | +1,5 % pour les transactions internationales | Aucun supplément sur la page de tarifs |
| Taxe de vente et TVA | À votre charge. Stripe Tax la calcule, à partir de 0,5 % par transaction | À votre charge | Collectées, déclarées et payées par Paddle |
| Abonnements | Stripe Billing, 0,7 % du volume facturé | Disponibles | Inclus |
| Litiges | 15 $ par litige | 20 $ par rétrofacturation sur carte, 15 $ par litige ouvert depuis un compte PayPal | Gérés par Paddle |

Les chiffres viennent de la [page de tarifs de Stripe](https://stripe.com/pricing), des [frais marchands de PayPal](https://www.paypal.com/us/business/paypal-business-fees) et de la [page de tarifs de Paddle](https://www.paddle.com/pricing). Managed Payments de Stripe coûte 3,5 % par transaction réussie, en plus des frais de paiement habituels.

Deux choses dans ce tableau comptent plus que le pourcentage affiché.

La première est la part fixe. Sur une vente à 5 $, les frais de Stripe sont de 2,9 % de 5 $ plus 30 ¢, soit environ 45 ¢, ou 9 % du prix. PayPal Checkout revient à environ 66 ¢, soit 13 %, et Paddle à 75 ¢, soit 15 %.

La page de tarifs de Paddle invite les vendeurs de produits à moins de 10 $ à demander une tarification à part. Les produits bon marché sont sensibles à la part fixe, les produits chers au pourcentage.

La seconde, c'est ce qu'il faut ajouter. Le tarif affiché d'un processeur ne couvre que le paiement par carte, et les abonnements, le calcul des taxes et les cartes étrangères ajoutent chacun une ligne.

## Pays, versements et devises

Chaque prestataire tient deux listes de pays. L'une indique d'où vos clients peuvent payer, et pour les trois elle couvre la plus grande partie du monde. L'autre indique où une entreprise peut ouvrir un compte, et elle est plus courte et différente chez chaque prestataire. Vérifiez cette seconde liste avant de comparer quoi que ce soit d'autre.

Les versements n'ont pas le même rythme. Un processeur envoie en général l'argent sur votre compte bancaire en continu, quelques jours après chaque vente. Un marchand officiel vous paie comme un fournisseur, selon son propre calendrier, qui peut être moins fréquent.

![Gravure d'une barrière de péage en travers d'une route, avec la cabane du gardien](./2.webp)

La devise est le coût discret. Si un acheteur paie en euros et que votre compte est réglé en dollars, quelqu'un convertit l'argent et prend une marge. Comptez cette marge comme un coût de la vente à l'étranger.

## Les abonnements et la page de paiement

Un abonnement est plus qu'un prélèvement répété. Les cartes expirent et sont refusées, des clients changent de formule en plein mois, et il faut bien que quelqu'un relance les paiements échoués et envoie les rappels. Ce processus de relance s'appelle le dunning. Les trois prestataires savent gérer des abonnements, et ils diffèrent par la part que vous assemblez vous-même.

La page de paiement est la partie que voit votre client. La force de PayPal, c'est le bouton que les gens connaissent déjà : un acheteur qui a un compte PayPal paie sans saisir de numéro de carte. La force de Stripe, c'est le contrôle, puisque le formulaire de paiement peut s'intégrer à votre propre page et en reprendre l'apparence. Avec un marchand officiel, la page de paiement et le reçu portent le nom du prestataire à côté du vôtre, et c'est le prestataire qui répond aux questions de facturation des acheteurs.

Il y a une limite qui tranche la question pour beaucoup de petites entreprises. Les marchands officiels sont conçus pour les logiciels et les biens numériques. La [politique d'utilisation acceptable](https://www.paddle.com/help/start/intro-to-paddle/what-am-i-not-allowed-to-sell-on-paddle) de Paddle exclut les produits physiques et les services rendus par des personnes, comme le conseil, et Managed Payments de Stripe exige de même un produit numérique entièrement automatisé. Si vous vendez un service, il vous faut un processeur.

## Litiges et fonds retenus

Une rétrofacturation (chargeback) est un remboursement imposé par la banque de l'acheteur. L'acheteur dit à sa banque que le débit était injustifié, la banque reprend l'argent, et vous disposez d'un court délai pour prouver que la vente était réelle. Vous payez des frais pour chacune, et s'il y en a trop, c'est le compte entier qui est en danger.

Avec un processeur, vous défendez le litige vous-même : vous envoyez la preuve de livraison, les journaux et les e-mails. Avec un marchand officiel, le vendeur, c'est le prestataire : c'est donc lui qui gère le litige.

Chaque prestataire examine aussi les comptes sous l'angle du risque, et un examen peut suspendre les versements tant qu'il dure. Décrivez le produit simplement à l'inscription, publiez une politique de remboursement et répondez vite aux litiges.

## Un exemple avec des chiffres inventés

Prenez une entreprise américaine qui vend une application 30 $ par mois et réalise 300 ventes par mois, soit 9 000 $ au total. Pour garder le calcul court, chaque acheteur paie avec une carte nationale.

- **Stripe comme processeur**, avec Billing et Stripe Tax : 2,9 % + 0,7 % + 0,5 % font 4,1 %. 4,1 % de 30 $ font 1,23 $, plus 30 ¢, soit 1,53 $ par vente. 300 × 1,53 $ = 459 $ par mois.
- **PayPal Checkout** : 3,49 % de 30 $ font 1,05 $, plus 49 ¢, soit 1,54 $ par vente. 300 × 1,54 $ = 462 $ par mois, avant tout outil de calcul des taxes.
- **Paddle** : 5 % de 30 $ font 1,50 $, plus 50 ¢, soit 2,00 $ par vente. 300 × 2,00 $ = 600 $ par mois.

L'écart entre Stripe et Paddle est de 600 $ − 459 $ = 141 $ par mois, soit 1 692 $ par an. C'est le prix à payer pour confier à un autre les enregistrements fiscaux, les déclarations et les litiges.

![Gravure d'un coffre-fort en fer aux bandes rivetées, avec un cadenas et une grande clé](./3.webp)

Changez maintenant une hypothèse. Disons que 120 des 300 acheteurs paient avec des cartes étrangères dans une autre devise. Stripe ajoute 1,5 % et 1 %, soit 2,5 % de 30 $, ce qui fait 75 ¢ sur chacune de ces ventes.

120 × 0,75 $ = 90 $, et le total Stripe monte à 549 $. L'écart se réduit à 51 $ par mois.

La comparaison est donc rarement 2,9 % contre 5 %. Dans cet exemple, c'est 549 $ contre 600 $, et pour ces 51 $ quelqu'un d'autre déclare votre TVA. Si les 300 acheteurs vivaient dans votre propre pays, où vous déclarez déjà vos taxes, les mêmes 141 $ vous achèteraient très peu de chose.

## Ce que la comparaison ne compte pas

Les prix changent, et ils varient selon le pays et le volume. Prenez chaque chiffre ci-dessus comme une photo à un instant donné, et lisez les pages de tarifs en vigueur avant de vous engager.

L'exemple ignore les remboursements, les paiements échoués et le coût de l'intégration, qui pour un petit produit peut dépasser un an d'écart de frais. J'ai écrit sur cette partie du calcul dans [développer ou acheter](/fr/blog/build-or-buy-software).

Un marchand officiel ne reprend pas votre propre comptabilité. Vous déclarez toujours vos revenus et vous payez les impôts de votre propre entreprise. Ce qu'il vous retire, c'est la taxe de vente et la TVA dues sur chaque vente au pays de l'acheteur.

Changer plus tard est possible, et jamais gratuit. Les abonnements actifs sont liés aux cartes enregistrées chez un prestataire, et les déplacer est un projet à part entière. Choisissez en pensant aux deux ou trois prochaines années.

## Un tableau de décision

| Votre situation | Un premier choix raisonnable | Pourquoi |
|---|---|---|
| Un service ou une offre de conseil | PayPal ou Stripe | Les marchands officiels ne vendent pas de services rendus par des personnes |
| Des biens physiques | PayPal ou Stripe, en général via votre plateforme de boutique | La même limite s'applique aux produits physiques |
| Un produit numérique dont les acheteurs sont surtout dans votre pays | Stripe ou PayPal | Vous déclarez déjà vos taxes chez vous, donc les frais les plus bas l'emportent |
| Un logiciel ou un abonnement vendu à des particuliers dans de nombreux pays | Paddle, ou Stripe avec Managed Payments | Les enregistrements et les déclarations passent au prestataire |
| Un produit à moins de 10 $ | Les frais fixes les plus bas que vous puissiez obtenir | La part fixe décide de la marge |
| Des acheteurs qui attendent un bouton familier | PayPal, seul ou à côté des cartes | Un bouton auquel ils font déjà confiance lève un doute à la dernière étape |

Si deux lignes vous correspondent, laissez gagner la ligne fiscale. Un écart de frais vous coûte un montant connu chaque mois. Une déclaration de taxe non déposée coûte un montant inconnu plus tard.

![Gravure d'une malle-poste à quatre chevaux chargée de malles sur une route de campagne](./4.webp)

Pour un produit par abonnement, fixez le prix avant le prestataire. J'en ai parlé dans [fixer le prix d'un SaaS quand l'IA est le premier coût](/fr/blog/saas-pricing-with-ai-costs), et les frais de paiement sont une ligne de plus dans le même calcul.

## Comment j'encaisse moi-même

Les services à prix fixe de ce site s'achètent en ligne avec PayPal. L'acheteur d'un service veut payer et recevoir un reçu, et un bouton PayPal fait cela. Le paiement crée aussi un lead dans le CRM du site.

[Dotwatt](/fr/work/dotwatt), mon application macOS, est un produit d'une autre nature : un logiciel avec ses propres licences, mises à jour et paiements. C'est le schéma général. Un service a besoin d'un moyen de se faire payer, alors qu'un produit logiciel a besoin de paiements reliés à ce que le client reçoit.

Ma règle pour une première version : un seul prestataire et un seul prix. Dans une [première version construite en quelques semaines](/fr/blog/mvp-in-twelve-weeks), un second moyen de paiement est l'une des premières choses que je supprimerais.

## Questions fréquentes

### Stripe est-il moins cher que PayPal ?

Pour un simple paiement par carte américaine, le tarif publié de Stripe est plus bas : 2,9 % + 30 ¢ contre 3,49 % + 0,49 $ pour PayPal Checkout, au moment où j'écris. Une fois ajoutés les abonnements, le calcul des taxes et les cartes étrangères du côté de Stripe, les deux se rapprochent.

### Qu'est-ce qu'un marchand officiel (merchant of record) ?

C'est l'entreprise qui vend légalement au client. Elle figure sur le reçu, facture et paie la taxe de vente ou la TVA, et gère les remboursements et les rétrofacturations. Vous fournissez le produit et vous recevez la recette, moins ses frais.

### Dois-je facturer la TVA sur un produit numérique ?

Souvent, oui, lorsque vous vendez à des particuliers dans un pays qui taxe les services numériques, et l'UE en fait partie. L'obligation exacte dépend de l'endroit où vous et vos acheteurs vous trouvez et du volume de vos ventes. Demandez à un comptable, ou passez par un marchand officiel qui reprend cette obligation.

### Puis-je proposer PayPal et les cartes en même temps ?

Oui, beaucoup de pages de paiement affichent côte à côte un formulaire de carte et un bouton PayPal. Commencez par le moyen que préfèrent la plupart de vos acheteurs et ajoutez le second quand son absence vous coûte des ventes.

Si les paiements sont une pièce d'un produit que vous êtes sur le point de construire, la [page Services](/fr/services) montre ce qu'une réalisation comprend et ce qu'elle coûte.
