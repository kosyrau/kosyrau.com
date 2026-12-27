---
title: "WhatsApp et Telegram en entreprise : quoi automatiser et à quel prix"
description: "La fenêtre de 24 heures et le prix par message de WhatsApp, ce qu'un bot Telegram peut faire ou non, et les tâches de messagerie à automatiser d'abord."
date: 2026-12-12
tags: [Automatisation, Marketing]
keywords: ["API WhatsApp Business", "automatisation WhatsApp pour petite entreprise", "bot Telegram pour entreprise", "prix d'un chatbot WhatsApp", "application ou API WhatsApp Business", "fenêtre de 24 heures WhatsApp"]
cover: ./cover.webp
coverAlt: "Gravure d'un guichet de bureau de poste où un employé trie des enveloppes dans un mur de casiers pendant qu'un jeune coursier attend"
---

Dans beaucoup de petites entreprises, le canal de vente le plus actif est un téléphone dans la poche de quelqu'un. Les clients écrivent sur WhatsApp ou Telegram, quelqu'un répond entre deux tâches, et la conversation n'arrive jamais dans le CRM. Personne d'autre ne la voit, personne ne peut la mesurer, et quand cette personne part en vacances, tout s'arrête.

On vend souvent l'automatisation des messageries comme « un chatbot ». Le bot en est la plus petite partie. Ce qui sert, c'est que chaque conversation arrive au même endroit, reçoit une première réponse à temps et laisse une trace. Cet article présente les règles des deux grandes messageries, ce qu'elles coûtent et l'ordre dans lequel j'automatiserais.

## Là où vos clients écrivent déjà

WhatsApp a dépassé les 3 milliards d'utilisateurs mensuels en 2025, selon [le chiffre donné par Mark Zuckerberg lors de la présentation des résultats de Meta](https://nairametrics.com/2025/05/01/whatsapp-crosses-3-billion-monthly-users-as-meta-doubles-down-on-ai-strategy). Telegram a annoncé [plus d'un milliard d'utilisateurs actifs](https://techcrunch.com/2025/03/19/telegram-founder-pavel-durov-says-app-now-has-1b-users-calls-whatsapp-a-cheap-watered-down-imitation/) la même année. Laquelle des deux vos clients préfèrent dépend surtout du pays, alors fiez-vous à vos propres chiffres plus qu'à un classement mondial.

Avant de construire quoi que ce soit, comptez les demandes du mois dernier par canal : le formulaire, l'e-mail, le téléphone, WhatsApp, Telegram, Instagram. Cela prend une heure, le téléphone dans une main et un tableur dans l'autre. Si les messageries apportent moins d'un dixième de vos demandes, commencez par le canal qui en apporte le plus.

Au XIXe siècle, les bureaux de poste réglaient le même problème avec un mur de casiers. Chaque lettre allait dans ce mur, triée selon sa destination, pour que n'importe quel employé puisse prendre la suivante. Une boîte de réception commune pour les messageries, c'est ce mur.

![Gravure d'un pigeon voyageur sur un perchoir en bois, une capsule à message attachée à la patte](./1.webp)

## WhatsApp : l'application et la plateforme

WhatsApp propose deux produits aux entreprises, et la différence décide de ce que vous pouvez automatiser.

L'**application WhatsApp Business** est l'application gratuite sur un téléphone. Elle envoie un message d'accueil, un message d'absence et des réponses rapides enregistrées, et permet d'étiqueter les conversations. Elle convient à une entreprise où une ou deux personnes répondent depuis leur téléphone. Elle n'a pas d'API, donc aucun autre système ne peut lire ses conversations ni y répondre.

La **WhatsApp Business Platform**, souvent appelée l'API, est la version pour les systèmes. Vous connectez un numéro via la Cloud API de Meta ou via un prestataire, puis votre CRM, votre outil de support ou votre propre code envoie et reçoit les messages. Plusieurs personnes peuvent travailler sur le même numéro, et un bot peut donner la première réponse.

Pour toute l'automatisation décrite dans cet article, il vous faut la plateforme.

## Les règles qui façonnent un bot WhatsApp

Trois règles de Meta décident de ce que le système peut faire et de ce qu'il paie.

**La fenêtre de 24 heures.** Quand un client vous écrit, une fenêtre de service client s'ouvre et reste ouverte 24 heures après son dernier message. Pendant ce temps, vous pouvez répondre avec n'importe quel texte. En dehors, vous ne pouvez envoyer qu'un modèle approuvé. Depuis le 1er octobre 2026, ces réponses ne sont plus gratuites sans limite : chaque numéro d'entreprise dispose de 1 000 messages de service gratuits par mois, et chaque réponse au-delà est facturée à un tarif qui dépend du pays du destinataire. Les détails sont sur la [page des tarifs](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) de Meta.

![Gravure d'un sablier dont le sable s'écoule](./2.webp)

**Les modèles et leurs prix.** Un modèle est un message rédigé à l'avance et approuvé par Meta, avec des blancs pour les noms et les dates. Les modèles relèvent de trois catégories : marketing, utilitaire (confirmations, rappels, suivi de commande) et authentification (codes à usage unique). Depuis le 1er juillet 2025, Meta facture chaque message modèle, et le tarif dépend de la catégorie et du pays du numéro du destinataire. Depuis le 1er octobre 2026, cela vaut aussi pour les modèles utilitaires envoyés pendant une fenêtre de service client ouverte, qui étaient gratuits auparavant.

Il existe une autre porte gratuite. Quand un client démarre la conversation depuis une publicité Click to WhatsApp, Meta ouvre une fenêtre de point d'entrée gratuit. Tant qu'elle est ouverte, Meta ne facture aucun de vos messages, modèles compris, et elle peut rester ouverte jusqu'à 7 jours.

**Le consentement et les limites.** Avant d'écrire le premier à quelqu'un, il vous faut son numéro et son [accord pour recevoir des messages](https://developers.facebook.com/documentation/business-messaging/whatsapp/getting-opt-in) de votre entreprise, avec le nom de l'entreprise indiqué. Une nouvelle entreprise peut envoyer des modèles à 250 personnes en dehors des fenêtres de service client sur 24 heures glissantes. La [limite](https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits) augmente avec la vérification de l'entreprise et un historique de messages de bonne qualité, et Meta ralentit une entreprise dont la qualité reste basse.

![Gravure d'une enveloppe fermée par un cachet de cire](./3.webp)

Une règle de plus est arrivée en 2026. Depuis le 15 janvier, les conditions de Meta interdisent sur la plateforme les assistants IA généralistes, du genre ChatGPT. Un bot qui répond aux questions sur votre propre entreprise, prend des rendez-vous et passe la main à une personne est un autre cas : [la règle ne s'applique pas](https://techcrunch.com/2026/03/05/meta-will-allow-rival-ai-chatbots-on-whatsapp-in-europe-but-for-a-fee/) aux entreprises qui utilisent l'IA pour servir leurs propres clients.

## Telegram : des bots gratuits qui ne peuvent pas écrire en premier

Telegram ne fait pas payer les messages ordinaires des bots : [les bots écrivent à leurs utilisateurs gratuitement](https://core.telegram.org/bots/faq). Le revers est l'inverse de celui de WhatsApp. Un bot [ne peut pas commencer une conversation](https://core.telegram.org/bots). La personne doit l'ouvrir d'abord, depuis un lien t.me ou un bouton sur votre site, ou l'ajouter à un groupe.

Il y a aussi des limites de vitesse : environ un message par seconde dans une même conversation, 20 messages par minute dans un groupe et environ 30 messages par seconde sur l'ensemble des conversations. Les diffusions plus rapides, jusqu'à 1 000 par seconde, se paient en Telegram Stars et demandent un gros bot. Pour une petite entreprise, aucune de ces limites ne compte. Ce qui compte, c'est qu'un client qui n'a jamais ouvert votre bot ne peut pas être joint par lui.

Telegram convient donc à trois usages : un bot que les clients lancent depuis votre site pour poser une question ou réserver, des notifications qu'ils ont demandées, comme le suivi de commande, et des alertes pour votre propre équipe.

![Gravure d'un manipulateur télégraphique en laiton sur un socle en bois](./4.webp)

## Les deux côte à côte

| | WhatsApp Business Platform | Bot Telegram |
| --- | --- | --- |
| Qui écrit en premier | Vous pouvez, avec consentement et un modèle approuvé | Seulement le client |
| Messages gratuits | 1 000 réponses par mois et par numéro, et tout ce qui part dans une fenêtre de point d'entrée gratuit ouverte par une publicité | Tous les messages ordinaires |
| Messages payants | Tous les modèles, et les réponses au-delà des 1 000 gratuites par mois, au tarif de la catégorie et du pays | Seulement les diffusions au-delà d'environ 30 par seconde |
| Approbation | Meta approuve chaque modèle | Aucune pour les messages |
| IA | Votre propre assistant d'entreprise : oui. Les assistants généralistes : interdits depuis le 15 janvier 2026 | Votre propre assistant, dans le respect des conditions de Telegram |
| Mise en place | Un numéro connecté via la Cloud API ou un prestataire, vérification de l'entreprise pour des limites plus hautes | Un jeton de @BotFather en quelques minutes |
| Idéal pour | Les clients qui utilisent déjà WhatsApp, les rappels, le suivi de commande | Les clients qui utilisent Telegram, les notifications sur abonnement, les alertes d'équipe |

## Quoi automatiser, dans l'ordre

1. **Une seule boîte de réception.** Chaque conversation venue de WhatsApp, de Telegram et du formulaire du site arrive dans le CRM comme un lead avec sa source. Cette étape suffit à mettre fin au « le client a écrit sur le téléphone de mon collègue ». Le trajet complet est dans [le parcours d'un lead](/fr/blog/lead-path-click-to-crm).
2. **La première réponse.** En moins d'une minute, de jour comme de nuit : un remerciement, les horaires, la question qui fait avancer l'affaire (l'adresse, la date, une photo de l'objet) et le moment où une personne répondra. Pourquoi la minute compte, c'est dans [speed to lead](/fr/blog/speed-to-lead).
3. **Des réponses tirées de vos propres connaissances.** Les prix, les zones desservies, ce qui est inclus. Un assistant répond à partir de vos documents et passe la main pour tout le reste. Les règles de lancement d'[un assistant IA sur votre site](/fr/blog/ai-assistant-on-website) valent aussi pour les messageries.
4. **Les réservations et les rappels.** Une confirmation envoyée juste après la réservation peut partir comme une réponse ordinaire pendant que la conversation est ouverte, et compte alors parmi les 1 000 messages de service gratuits. Un rappel la veille tombe en général hors de la fenêtre, donc c'est un modèle utilitaire payant. Quand l'envoyer et quoi écrire, c'est dans [réduire les rendez-vous manqués](/fr/blog/reduce-no-shows).
5. **Le suivi.** « Votre commande est partie », « le technicien arrive dans 30 minutes ».
6. **Les relances et les avis.** Une relance sur un devis non accepté et une demande d'avis après l'intervention. Sur WhatsApp, ce sont souvent des modèles marketing, la catégorie la plus chère et le moyen le plus rapide de se faire bloquer. Envoyez-en peu. Plus sur les avis dans [plus d'avis Google sans enfreindre les règles](/fr/blog/more-google-reviews).

Ce qui reste aux personnes : la négociation des prix, les réclamations, tout ce qui touche aux remboursements, à la santé ou au droit, et chaque conversation où le client demande un humain.

## Un exemple avec des chiffres inventés

Une entreprise de nettoyage reçoit 300 demandes par mois sur WhatsApp. Une administratrice répond à chacune, demande l'adresse et la surface du logement, envoie un devis et recopie les informations dans le CRM : 8 minutes par demande. 120 demandes aboutissent à une réservation, et chaque réservation reçoit un rappel la veille.

Le temps : 300 × 8 = 2 400 minutes, soit 40 heures par mois. Un système prend en charge la première réponse, les questions et la recopie. L'administratrice vérifie encore les devis et traite les cas inhabituels, environ 3 minutes par demande. Gain : 300 × 5 = 1 500 minutes, soit 25 heures par mois. À 25 $ de l'heure, cela fait 625 $ par mois.

Les messages : disons que le système envoie 6 messages par demande dans la fenêtre, confirmation de réservation comprise. Cela fait 300 × 6 = 1 800 messages de service. Les 1 000 premiers du mois sont gratuits, les 800 autres sont facturés. Les 120 rappels partent un jour plus tard, hors de la fenêtre, en modèles utilitaires. Les relances sur les 180 devis non réservés partent en modèles marketing. Les tarifs varient selon le pays, donc cet exemple utilise des valeurs rondes : 0,02 $ par message de service ou modèle utilitaire et 0,06 $ par modèle marketing. 800 × 0,02 $ + 120 × 0,02 $ + 180 × 0,06 $ = 16,00 $ + 2,40 $ + 10,80 $ = 29,20 $ par mois.

Ajoutez 50 $ par mois pour le modèle d'IA et l'hébergement. Le gain net est de 625 $ − 29,20 $ − 50 $ = 545,80 $ par mois. Si la construction coûte 4 500 $, l'investissement est remboursé en 4 500 ÷ 545,80 = 8,2 mois.

La facture de messages est la plus petite ligne de ce calcul. Le chiffre le plus important n'y figure pas : combien des 300 demandes sont perdues aujourd'hui parce que la réponse arrive après que le client a déjà réservé quelqu'un d'autre.

## Ce qu'un bot de messagerie ne réglera pas

- **Une personne lente après la passation.** Si le bot répond en une minute et le responsable en deux jours, le client attend toujours deux jours. Mesurez aussi le délai jusqu'à la réponse humaine.
- **Un numéro que les gens bloquent.** Trop de messages marketing font baisser votre note de qualité, et Meta ralentit le numéro.
- **Les clients qui préfèrent appeler.** Certains n'écrivent jamais. Gardez le téléphone et faites arriver les appels dans le même CRM.
- **Les données.** Les messages contiennent des noms, des adresses et parfois des informations de santé ou de paiement. Décidez ce que le système conserve, où et pendant combien de temps. Ma façon de faire dans les projets est sur la [page sur les données](/fr/data).

## Une règle pour démarrer

Automatisez une messagerie quand les quatre conditions sont réunies :

- elle apporte au moins un cinquième de vos demandes, ou 100 par mois ;
- la première réponse prend aujourd'hui plus de 15 minutes pendant les heures de travail, ou personne ne répond la nuit ;
- les cinq mêmes questions font l'essentiel des conversations ;
- une personne peut consacrer une heure par semaine à relire les réponses du bot pendant le premier mois.

Attendez quand les messages sont rares, quand ce sont surtout des réclamations, ou quand chaque conversation demande un spécialiste dès la première ligne.

## Questions fréquentes

### L'API WhatsApp Business est-elle gratuite ?

En partie. Depuis le 1er octobre 2026, chaque numéro d'entreprise dispose de 1 000 messages de service gratuits par mois, c'est-à-dire de réponses dans la fenêtre de service client de 24 heures, et chaque réponse au-delà est facturée. Les modèles sont facturés au message, selon la catégorie et le pays du numéro du destinataire, y compris dans la fenêtre. Les messages envoyés dans une fenêtre de point d'entrée gratuit ouverte par une publicité Click to WhatsApp sont gratuits. Les prestataires qui vous connectent à la plateforme ajoutent souvent leur propre abonnement mensuel.

### Un bot Telegram peut-il écrire le premier à un client ?

Non. Un bot ne peut écrire qu'à une personne qui l'a ouvert ou qui l'a ajouté à un groupe. Mettez un lien vers le bot sur votre site, dans vos e-mails et sur le reçu, pour que les clients le lancent eux-mêmes.

### Puis-je utiliser ChatGPT pour mon entreprise sur WhatsApp ?

Vous pouvez utiliser un modèle d'IA dans votre propre assistant, qui répond aux questions sur votre entreprise, prend des rendez-vous et passe la main à une personne. Depuis le 15 janvier 2026, les conditions de Meta interdisent sur la WhatsApp Business Platform les assistants IA généralistes, ceux à qui l'on demande n'importe quoi.

### WhatsApp ou Telegram : laquelle automatiser d'abord dans une petite entreprise ?

Celle que vos clients utilisent déjà, alors comptez les demandes du mois dernier par canal. Si vous devez relancer des personnes qui ne vous ont pas écrit récemment, WhatsApp le permet avec consentement et modèles. Telegram ne peut joindre que les personnes qui ont ouvert votre bot.

## L'étape suivante

Le [calculateur de rentabilité](/fr/lab#roi) du Lab a un mode qui compte les leads au lieu des heures, pour voir ce que vaut une réponse plus rapide avec vos chiffres. Si les messageries sont une fuite parmi d'autres, l'[Audit Hours-Back](/fr/audit) les classe toutes par rentabilité.
