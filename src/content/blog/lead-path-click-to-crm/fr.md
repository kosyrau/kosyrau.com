---
title: "Le parcours d'un lead : du clic sur l'annonce au CRM"
description: "Suivez un lead du clic à la vente : paramètres UTM, identifiant de clic, champs cachés, fiche CRM et rapport hebdomadaire qui montre quelle annonce a rapporté."
date: 2026-04-11
tags: [Marketing, Opérations]
keywords: ["suivi des leads", "suivre un lead du clic à la vente", "paramètres UTM dans le CRM", "suivi des conversions hors ligne", "attribution de la source des leads", "quelle publicité a amené le client"]
cover: ./cover.webp
coverAlt: "Gravure d'une échelle d'écluses sur un canal, avec une péniche et un éclusier à la porte"
---

Beaucoup d'entreprises savent ce qu'elles dépensent en publicité et ce qu'elles vendent, sans pouvoir relier les deux. La plateforme publicitaire compte les formulaires remplis, le CRM compte les affaires, et personne ne peut dire quelle annonce a produit quelle vente. Cet article suit tout le parcours d'un lead et montre comment garder sa source attachée à chaque étape.

## La chaîne en une image

Voyez un lead comme une valise partie pour un long voyage. À la première gare, quelqu'un noue à la poignée une étiquette qui dit d'où elle vient. La valise change ensuite de mains 4 ou 5 fois.

Si l'étiquette survit à chaque relais, vous pouvez la lire à l'arrivée. Si un porteur la fait tomber, la valise arrive quand même, mais personne ne sait d'où.

Le voyage compte six arrêts :

1. Le clic sur l'annonce.
2. La page d'atterrissage sur votre site web.
3. Le formulaire, l'appel ou le chat.
4. La fiche dans le CRM.
5. La vente, des jours ou des semaines plus tard.
6. Le rapport, et le message renvoyé à la plateforme publicitaire.

L'étiquette a deux parties : les paramètres UTM et l'identifiant de clic. La suite de l'article les suit d'arrêt en arrêt.

Je gère Google Ads et Meta Ads pour des entreprises clientes, dont [EdStone Inc.](/fr/work/edstone-inc), et cette chaîne est la première chose que je vérifie dans un compte.

## L'étiquette sur le lien : les paramètres UTM

Les paramètres UTM sont de courtes étiquettes ajoutées à la fin d'un lien. Vous les écrivez vous-même en créant l'annonce, et les outils d'analyse les lisent à l'arrivée du visiteur.

La [documentation de Google Analytics](https://support.google.com/analytics/answer/10917952) en donne la liste. Ces cinq-là font l'essentiel du travail :

| Paramètre | Ce qu'il dit | Exemple |
|---|---|---|
| utm_source | D'où vient le visiteur | google, facebook, newsletter |
| utm_medium | Le type de canal | cpc, paid_social, email |
| utm_campaign | Quelle campagne | spring_offer |
| utm_term | Le mot-clé payant | kitchen_countertops |
| utm_content | Quelle annonce ou quel lien | video_a, banner_b |

Deux habitudes épargnent beaucoup de nettoyage par la suite. Écrivez tout en minuscules, car les valeurs sont sensibles à la casse, et « Facebook » et « facebook » deviennent deux sources différentes. Et tenez une seule liste partagée des valeurs autorisées, pour que 3 personnes n'inventent pas 3 noms pour le même canal.

Les paramètres UTM décrivent la campagne. Ils n'identifient pas le clic lui-même. C'est le rôle de la seconde partie de l'étiquette.

## L'identifiant de clic

Quand quelqu'un clique sur une annonce, la plateforme publicitaire ajoute au lien son propre paramètre : un long code qui identifie ce clic précis. Celui de Google s'appelle [GCLID](https://support.google.com/google-ads/answer/9744275), et un réglage appelé marquage automatique l'active. Celui de Meta s'appelle fbclid.

Vous ne pouvez rien lire vous-même dans ce code. Son intérêt, c'est que la plateforme le peut. Derrière chaque identifiant de clic, elle connaît la campagne, l'annonce, le mot-clé et l'audience. Si vous lui rendez le code plus tard avec les mots « ce clic est devenu une vente de 1 500 $ », la plateforme peut relier la vente à tout ce qu'elle sait du clic.

![Gravure d'une étiquette à bagage vierge attachée par une ficelle à la poignée d'une malle en cuir](./1.webp)

Les deux parties n'ont donc pas le même rôle. Les paramètres UTM servent à vos rapports, dans des mots que vous avez choisis. L'identifiant de clic sert à la conversation avec la plateforme publicitaire, dans un code qu'elle a choisi.

## Les champs cachés du formulaire

Il faut maintenant que l'étiquette passe de la barre d'adresse au formulaire. C'est à ce relais que la plupart des chaînes cassent.

Le visiteur arrive sur une page dont l'adresse porte les paramètres UTM et l'identifiant de clic. Il lit, passe sur une autre page, repart peut-être et revient le lendemain. Au moment où il remplit le formulaire, l'adresse n'en porte plus aucune trace.

La solution tient en deux petites parties :

1. **Un script sur chaque page** lit les paramètres à l'arrivée et les enregistre dans le navigateur du visiteur, dans un cookie propriétaire. C'est une petite note que votre propre site garde dans ce navigateur.
2. **Des champs cachés dans le formulaire.** Le formulaire comporte des champs supplémentaires que le visiteur ne voit jamais : source, support, campagne, terme, contenu, identifiant de clic et page d'atterrissage. À l'envoi, le script les remplit avec les valeurs enregistrées, et ils voyagent avec le nom et l'e-mail.

Enregistrez séparément la première source et la plus récente. Un visiteur venu d'abord par une annonce Google et revenu une semaine plus tard par une newsletter a deux réponses vraies, et vous voudrez les deux.

La plupart des outils de formulaires et de création de sites gèrent les champs cachés. Testez avec un vrai clic sur une vraie annonce avant de vous fier à la configuration, et refaites le test après chaque modification du formulaire.

## La fiche dans le CRM

Le formulaire crée maintenant un lead ou une affaire dans le CRM, et les champs cachés ont besoin d'un endroit où atterrir.

Créez des champs dédiés sur l'affaire : source, support, campagne, identifiant de clic, page d'atterrissage et date de la première visite. Associez chaque champ caché à son champ du CRM. Puis protégez-les : personne ne les modifie à la main, et aucun envoi de formulaire ultérieur n'écrase les champs de première source.

Le CRM ajoute ce que lui seul sait : l'étape où se trouve l'affaire, la date de chaque changement d'étape, le montant, et la raison si l'affaire est perdue. À partir de là, chaque affaire porte à la fois d'où elle vient et ce qu'elle est devenue.

![Gravure d'un tiroir de fichier en bois ouvert, rempli de fiches vierges](./2.webp)

Les leads qui arrivent par un autre chemin ont besoin des mêmes champs. Sur ce site, les leads arrivent dans le CRM intégré par le formulaire et par les paiements PayPal. Quelles que soient vos entrées, donnez à chacune une valeur de source, ne serait-ce que « téléphone » ou « recommandation », pour que le rapport n'ait aucune ligne vide.

La vitesse a sa place ici aussi. Un lead à l'étiquette parfaite ne vaut pas grand-chose si personne n'appelle pendant deux jours, et c'est le sujet de l'article [Speed to lead : répondre à une nouvelle demande en moins de cinq minutes](/fr/blog/speed-to-lead).

## Le chemin du retour vers la plateforme publicitaire

Les plateformes publicitaires optimisent en fonction de ce que vous leur signalez. Si la seule chose que vous signalez est « formulaire envoyé », elles vous trouvent davantage de gens qui envoient des formulaires. Si vous signalez quels leads sont devenus clients, elles peuvent chercher davantage de gens qui ressemblent aux clients.

Renvoyer les ventes à la plateforme s'appelle l'importation des conversions hors connexion. Quand une affaire atteint une étape que vous choisissez, par exemple « qualifiée » ou « gagnée », votre système envoie à la plateforme l'identifiant de clic, la date et le montant.

La version actuelle chez Google s'appelle le [suivi avancé des conversions pour les prospects](https://support.google.com/google-ads/answer/15713840). Votre site envoie une copie hachée de l'e-mail du lead au moment du formulaire. Hachée veut dire brouillée à sens unique, de sorte qu'on peut la rapprocher d'une autre mais pas la lire. Quand le lead devient client, vous importez le même e-mail haché, et Google recommande d'y joindre le GCLID quand vous l'avez.

![Gravure d'un pigeon voyageur portant un tube à message à la patte, perché sur un rebord](./3.webp)

L'équivalent chez Meta est l'API Conversions, qui accepte des évènements envoyés par votre serveur. Sa documentation décrit [comment l'identifiant de clic est conservé](https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/fbp-and-fbc) dans un cookie nommé _fbc et recommande d'envoyer cette valeur avec vos évènements.

L'envoi peut être automatisé avec un outil de workflows. Le CRM annonce un changement d'étape, et le workflow met l'évènement en forme et le livre. Je compare les outils habituels dans [n8n, Make ou Zapier : comment je choisis pour chaque tâche](/fr/blog/n8n-vs-make-vs-zapier).

## Le rapport hebdomadaire

Une fois les champs en place, le rapport est un tableau que vous pourriez monter dans un tableur : une ligne par campagne, avec la dépense tirée de la plateforme publicitaire et tout le reste tiré du CRM.

Les colonnes sont : campagne, dépense, leads, leads qualifiés, affaires gagnées, chiffre d'affaires, coût par lead et coût par affaire gagnée.

Lisez-le une fois par semaine, le même jour. Regardez d'abord le coût par affaire gagnée, et le coût par lead en dernier.

## Un exemple avec des chiffres inventés

Une entreprise fait tourner 2 campagnes pendant un mois et dépense 1 200 $ pour chacune. Son affaire moyenne vaut 1 500 $.

| | Campagne A | Campagne B |
|---|---|---|
| Dépense | 1 200 $ | 1 200 $ |
| Leads | 60 | 20 |
| Coût par lead | 20 $ | 60 $ |
| Affaires gagnées | 3 | 6 |
| Chiffre d'affaires | 4 500 $ | 9 000 $ |
| Coût par affaire gagnée | 400 $ | 200 $ |
| Chiffre d'affaires pour 1 $ de publicité | 3,75 $ | 7,50 $ |

La plateforme publicitaire ne voit que les trois premières lignes. Vue de là, la campagne A coûte 3 fois moins cher par lead, et le geste raisonnable est de déplacer du budget de B vers A.

Le CRM voit le reste. La campagne B conclut 6 de ses 20 leads, soit 30 %. La campagne A en conclut 3 sur 60, soit 5 %. Chaque dollar mis dans B rapporte le double d'un dollar mis dans A.

Sans l'étiquette sur chaque affaire, cette entreprise aurait déplacé son argent vers la campagne qui vend deux fois moins bien.

## Ce qui casse la chaîne

**Les appels téléphoniques.** Un visiteur qui appelle au lieu de remplir le formulaire ne laisse aucun champ caché. Le suivi des appels, qui affiche un numéro de téléphone différent aux visiteurs de chaque source, comble l'essentiel du trou. La solution de secours, bon marché, est de demander à chaque appelant comment il vous a trouvé et de noter la réponse dans le champ source.

**Plusieurs appareils.** Quelqu'un clique sur l'annonce sur son téléphone à midi et remplit le formulaire sur un ordinateur portable le soir. L'ordinateur n'a jamais vu l'identifiant de clic. Le rapprochement par e-mail haché en récupère une partie. Le reste apparaît comme des visites directes.

![Gravure d'une lourde chaîne de fer avec un maillon brisé, posée sur un sol de pierre](./4.webp)

**Les cookies à courte durée de vie.** Les navigateurs limitent le temps pendant lequel le script d'un site peut retenir quelque chose. La protection contre le pistage de Safari [plafonne à sept jours les cookies écrits par un script](https://webkit.org/blog/8613/intelligent-tracking-prevention-2-1/) depuis 2019, et raccourcit encore ce délai pour certains liens publicitaires. Un lead qui revient après 2 semaines peut arriver sans étiquette.

**Le consentement.** Dans l'UE, au Royaume-Uni et dans un certain nombre d'autres pays, stocker des identifiants à des fins publicitaires demande le consentement du visiteur. Quand un visiteur refuse, l'identifiant de clic n'est pas enregistré, et ce lead n'aura pas de source publicitaire. Le [mode Consentement](https://support.google.com/google-ads/answer/10000067) de Google transmet le choix du visiteur à ses balises. Les règles diffèrent selon les pays et changent : vérifiez celles qui sont en vigueur ou interrogez un spécialiste de la protection des données avant de mettre cela en place.

**Les personnes.** Un commercial crée une affaire à la main et laisse la source vide, ou fusionne deux fiches et garde la mauvaise. Rendez le champ source obligatoire.

**Les redirections et les formulaires intégrés.** Une redirection qui supprime tout ce qui suit le point d'interrogation dans l'adresse perd l'étiquette sans bruit. Il en va de même d'un formulaire intégré depuis un autre service, qui ne peut pas voir les cookies de votre page.

Attendez-vous à ce que la chaîne tienne pour la plupart des leads, pas pour tous. Un rapport où 8 affaires sur 10 ont une source connue est bien plus utile qu'un rapport parfait qui ne voit jamais le jour.

## La règle de décision

Construisez la chaîne complète si vous dépensez en publicité, si vos ventes se concluent des jours ou des semaines après le premier contact, et si c'est une personne qui vend. C'est là que la plateforme publicitaire est la plus aveugle et que le rapport change les décisions.

Laissez-en l'essentiel de côté si vous vendez par un tunnel de commande en ligne. La plateforme de boutique et la plateforme publicitaire échangent déjà les données d'achat, et votre effort sera mieux employé à vérifier cette connexion.

Si vous recevez moins de 20 leads par mois environ, commencez plus petit : des paramètres UTM, des champs cachés et un champ source dans le CRM. Le rapport hebdomadaire sera trop maigre pour piloter, mais au bout de quelques mois vous aurez des preuves là où vous avez aujourd'hui des suppositions.

## Questions fréquentes

### Quelle est la différence entre les paramètres UTM et un GCLID ?

Les paramètres UTM sont des étiquettes que vous écrivez vous-même pour décrire la source, le canal et la campagne avec des mots. Un GCLID est un code que Google Ads ajoute automatiquement pour identifier un clic précis. Utilisez les paramètres UTM pour vos propres rapports et le GCLID pour renvoyer les ventes à Google Ads.

### Comment savoir de quelle annonce vient un lead ?

Captez les paramètres UTM et l'identifiant de clic à l'arrivée du visiteur, enregistrez-les dans le navigateur, puis faites-les passer par les champs cachés du formulaire jusqu'à des champs dédiés sur l'affaire dans le CRM. Dès lors, le nom de la campagne figure sur l'affaire, à côté de son montant et de son étape.

### Les paramètres UTM restent-ils quand le visiteur passe à une autre page ?

Non. Ils font partie de l'adresse de la première page et disparaissent au clic suivant. C'est pourquoi un script doit les enregistrer à l'arrivée et les ajouter au formulaire plus tard.

### Puis-je conserver des identifiants de clic dans mon CRM au regard du RGPD ?

Cela dépend du consentement et de l'usage que vous faites des données, et la réponse diffère d'un pays à l'autre. Une configuration prudente traite l'identifiant de clic comme une donnée personnelle et ne le collecte que si le visiteur a accepté les cookies marketing. Ceci n'est pas un conseil juridique : faites confirmer votre configuration par un spécialiste de la protection des données.

## L'étape suivante

Si vous préférez faire construire cette chaîne plutôt que la construire vous-même, relier le site web, la publicité, l'analytique et le CRM est le périmètre du Système de croissance, sur la [page Services](/fr/services).
