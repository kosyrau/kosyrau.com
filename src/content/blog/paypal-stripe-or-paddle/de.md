---
title: "PayPal, Stripe oder Paddle: Zahlungen für ein kleines Produkt"
description: "Wählen Sie PayPal, Stripe oder Paddle danach, wer die Umsatzsteuer übernimmt, was ein Verkauf kostet, was Sie verkaufen dürfen und wie Streitfälle laufen."
date: 2026-09-28
tags: [Tools, SaaS]
keywords: ["PayPal oder Stripe", "Stripe oder Paddle", "Merchant of Record", "Zahlungsanbieter für SaaS", "Zahlungsanbieter Gebühren Vergleich", "Umsatzsteuer digitale Produkte"]
cover: ./cover.webp
coverAlt: "Stich eines Zollhauses an einem steinernen Kai neben einem vertäuten Segelschiff"
---

Die Wahl eines Zahlungsanbieters sieht nach einem Gebührenvergleich aus, und die Gebühren erweisen sich als der kleinere Teil. Der größere Teil ist die Frage, wer rechtlich der Verkäufer wird, denn davon hängt ab, wer sich in anderen Ländern für Sales Tax und Umsatzsteuer registriert. Dieser Artikel zeigt Ihnen die zwei Modelle, die veröffentlichten Gebühren von drei bekannten Anbietern, ein durchgerechnetes Beispiel und eine Entscheidungstabelle.

## Zwei Arten von Anbietern

Ein Zahlungsabwickler bewegt Geld. Ihr Unternehmen verkauft das Produkt, der Abwickler belastet die Karte und zahlt Ihnen den Betrag aus, abzüglich einer Gebühr. Auf dem Beleg stehen Sie als Verkäufer, und alle Pflichten eines Verkäufers bleiben bei Ihnen: Steuern, Rechnungen, Erstattungen und Streitfälle.

Ein Merchant of Record ist ein Wiederverkäufer. Rechtlich kauft er Ihr Produkt und verkauft es in derselben Sekunde an den Kunden. Auf dem Beleg steht sein Name, er erhebt die Steuer, meldet sie an und führt sie ab, und er antwortet der Bank, wenn ein Käufer die Abbuchung beanstandet.

Ein einfacher Vergleich hilft hier. Ein Zahlungsabwickler ist ein Kartenterminal auf Ihrer eigenen Ladentheke. Ein Merchant of Record ist ein Kaufhaus, das Ihr Produkt ins Regal stellt, es an der eigenen Kasse abrechnet und Ihnen den Erlös überweist.

Stripe und PayPal sind im Kern Zahlungsabwickler. Paddle ist ein Merchant of Record. Die Grenze ist etwas unscharf geworden: Auch Stripe bietet eine Merchant-of-Record-Variante namens Managed Payments an, für [digitale Produkte, die seine Zulassungsregeln erfüllen](https://docs.stripe.com/payments/managed-payments/eligibility).

## Die Steuerfrage hinter der Wahl

Die Steuer auf digitale Produkte folgt dem Käufer. Wenn Sie Software oder ein Abo an einen Verbraucher in einem anderen Land verkaufen, kann dieses Land seine Steuer verlangen, zu seinem Satz, auch wenn Sie dort kein Büro haben.

Die Europäische Union ist der klarste Fall. Bei digitalen Dienstleistungen für Verbraucher fällt die Umsatzsteuer im Land des Kunden an, und für ein Unternehmen außerhalb der EU gibt es keine Mindestschwelle. Der [One-Stop-Shop](https://vat-one-stop-shop.ec.europa.eu/one-stop-shop_en) der EU mildert das ab: Sie registrieren sich in einem Mitgliedstaat und geben eine Erklärung pro Quartal ab, die alle abdeckt.

Die USA regeln das Bundesstaat für Bundesstaat, und jeder Staat legt selbst fest, ab wann sich ein Verkäufer von außerhalb registrieren muss. Andere Länder haben ihre eigenen Varianten.

![Stich einer offenen Messingkasse mit Münzen in der Schublade und einer kleinen Glocke](./1.webp)

Bei einem Zahlungsabwickler ist das alles Ihre Aufgabe. Der Abwickler verkauft Ihnen vielleicht ein Werkzeug, das im Checkout die richtige Steuer berechnet, aber Registrierung und Erklärungen bleiben bei Ihnen. Bei einem Merchant of Record ist der Anbieter der Verkäufer, also sind die Registrierungen und die Erklärungen seine Aufgabe. Für diese Arbeit zahlen Sie die höhere Gebühr.

Ich bin kein Steuerberater, und diese Regeln ändern sich. Fragen Sie vor der Entscheidung einen Steuerberater, welche Registrierungen Ihr Produkt und Ihre Kunden auslösen würden.

## Was jeder Anbieter verlangt

Das sind die veröffentlichten US-Sätze zum Zeitpunkt des Schreibens. Die Sätze unterscheiden sich je nach Land, öffnen Sie also die Preisseite für das Land, in dem Ihr Unternehmen registriert ist.

| | Stripe | PayPal | Paddle |
|---|---|---|---|
| Modell | Zahlungsabwickler | Zahlungsabwickler | Merchant of Record |
| Gebühr pro Verkauf | 2,9 % + 30 Cent für inländische Karten | 3,49 % + 0,49 $ für PayPal Checkout, 2,99 % + 0,49 $ für normale Kartenzahlungen | 5 % + 50 Cent |
| Verkauf ins Ausland | +1,5 % für internationale Karten, +1 % bei Währungsumrechnung | +1,5 % für internationale Transaktionen | Kein Aufschlag auf der Preisseite |
| Sales Tax und Umsatzsteuer | Ihre Aufgabe. Stripe Tax berechnet sie, ab 0,5 % pro Transaktion | Ihre Aufgabe | Von Paddle erhoben, gemeldet und abgeführt |
| Abos | Stripe Billing, 0,7 % des abgerechneten Volumens | Verfügbar | Inklusive |
| Streitfälle | 15 $ pro Streitfall | 20 $ pro Karten-Chargeback, 15 $ pro Streitfall, der über ein PayPal-Konto eröffnet wird | Übernimmt Paddle |

Die Zahlen stammen von der [Preisseite von Stripe](https://stripe.com/pricing), aus den [Händlergebühren von PayPal](https://www.paypal.com/us/business/paypal-business-fees) und von der [Preisseite von Paddle](https://www.paddle.com/pricing). Managed Payments von Stripe kostet 3,5 Prozent pro erfolgreicher Transaktion, zusätzlich zur normalen Zahlungsgebühr.

Zwei Dinge in dieser Tabelle sind wichtiger als der Prozentsatz, mit dem geworben wird.

Das erste ist der feste Anteil. Bei einem Verkauf für 5 $ beträgt die Gebühr von Stripe 2,9 Prozent von 5 $ plus 30 Cent, also etwa 45 Cent oder 9 Prozent des Preises. PayPal Checkout kommt auf etwa 66 Cent oder 13 Prozent, Paddle auf 75 Cent oder 15 Prozent.

Die Preisseite von Paddle lädt Verkäufer von Produkten unter 10 $ ein, gesonderte Konditionen anzufragen. Günstige Produkte reagieren empfindlich auf den festen Anteil, teure auf den Prozentsatz.

Das zweite ist, was Sie hinzurechnen müssen. Der beworbene Satz eines Zahlungsabwicklers deckt nur die Kartenzahlung ab, und Abos, Steuerberechnung und ausländische Karten kommen jeweils als eigene Zeile dazu.

## Länder, Auszahlungen und Währungen

Jeder Anbieter führt zwei Länderlisten. Die eine zeigt, von wo Ihre Kunden zahlen können, und bei allen dreien umfasst sie den größten Teil der Welt. Die andere zeigt, wo ein Unternehmen ein Konto eröffnen kann, und sie ist kürzer und bei jedem Anbieter anders. Prüfen Sie diese zweite Liste, bevor Sie irgendetwas anderes vergleichen.

Auszahlungen haben einen unterschiedlichen Rhythmus. Ein Zahlungsabwickler überweist das Geld meist fortlaufend auf Ihr Bankkonto, wenige Tage nach jedem Verkauf. Ein Merchant of Record bezahlt Sie wie einen Lieferanten, nach seinem eigenen Zeitplan, und das kann seltener sein.

![Stich einer Mautstelle mit einem Schlagbaum quer über der Straße und einem Wärterhäuschen](./2.webp)

Die Währung ist der stille Kostenpunkt. Zahlt ein Käufer in Euro und Ihr Konto wird in Dollar abgerechnet, rechnet jemand das Geld um und behält eine Marge ein. Zählen Sie diese Marge zu den Kosten des Verkaufs ins Ausland.

## Abos und der Checkout

Ein Abo ist mehr als eine wiederholte Abbuchung. Karten laufen ab und werden abgelehnt, Kunden wechseln mitten im Monat in einen höheren Tarif, und jemand muss die fehlgeschlagenen Zahlungen erneut versuchen und die Erinnerungen verschicken. Dieses erneute Versuchen heißt Dunning. Alle drei Anbieter können Abos abwickeln, und sie unterscheiden sich darin, wie viel davon Sie selbst zusammenbauen.

Der Checkout ist der Teil, den Ihr Kunde sieht. Die Stärke von PayPal ist der Button, den die Leute schon kennen: Ein Käufer mit PayPal-Konto zahlt, ohne eine Kartennummer einzutippen. Die Stärke von Stripe ist Kontrolle, denn das Zahlungsformular lässt sich direkt in Ihre eigene Seite einbetten und an sie anpassen. Bei einem Merchant of Record tragen Checkout und Beleg den Namen des Anbieters neben Ihrem, und der Anbieter beantwortet die Abrechnungsfragen der Käufer.

Eine Einschränkung entscheidet die Wahl für viele kleine Unternehmen. Merchants of Record sind für Software und digitale Güter gebaut. Die [Nutzungsrichtlinie](https://www.paddle.com/help/start/intro-to-paddle/what-am-i-not-allowed-to-sell-on-paddle) von Paddle schließt physische Produkte und von Menschen erbrachte Dienstleistungen wie Beratung aus, und auch Managed Payments von Stripe verlangt ein vollständig automatisiertes digitales Produkt. Wenn Sie eine Dienstleistung verkaufen, brauchen Sie einen Zahlungsabwickler.

## Streitfälle und einbehaltene Gelder

Ein Chargeback ist eine Rückbuchung, die die Bank des Käufers erzwingt. Der Käufer sagt der Bank, die Abbuchung sei falsch gewesen, die Bank holt das Geld zurück, und Sie bekommen eine kurze Frist, um zu beweisen, dass der Verkauf echt war. Für jeden Fall zahlen Sie eine Gebühr, und zu viele davon gefährden das ganze Konto.

Bei einem Zahlungsabwickler führen Sie den Streitfall selbst: Sie laden den Liefernachweis, die Protokolle und die E-Mails hoch. Bei einem Merchant of Record ist der Anbieter der Verkäufer, also kümmert er sich um den Streitfall.

Jeder Anbieter prüft außerdem Konten auf Risiken, und während einer Prüfung können die Auszahlungen ruhen. Beschreiben Sie das Produkt bei der Anmeldung klar, veröffentlichen Sie Ihre Erstattungsregeln und antworten Sie schnell auf Streitfälle.

## Ein Beispiel mit erfundenen Zahlen

Nehmen Sie ein US-Unternehmen, das eine App für 30 $ im Monat verkauft und 300 Verkäufe im Monat macht, insgesamt 9.000 $. Damit die Rechnung kurz bleibt, zahlt jeder Käufer mit einer inländischen Karte.

- **Stripe als Zahlungsabwickler**, mit Billing und Stripe Tax: 2,9 % + 0,7 % + 0,5 % ergeben 4,1 %. 4,1 % von 30 $ sind 1,23 $, plus 30 Cent macht 1,53 $ pro Verkauf. 300 × 1,53 $ = 459 $ im Monat.
- **PayPal Checkout**: 3,49 % von 30 $ sind 1,05 $, plus 49 Cent macht 1,54 $ pro Verkauf. 300 × 1,54 $ = 462 $ im Monat, noch ohne Steuerwerkzeug.
- **Paddle**: 5 % von 30 $ sind 1,50 $, plus 50 Cent macht 2,00 $ pro Verkauf. 300 × 2,00 $ = 600 $ im Monat.

Der Abstand zwischen Stripe und Paddle beträgt 600 $ − 459 $ = 141 $ im Monat oder 1.692 $ im Jahr. Das ist der Preis dafür, die Steuerregistrierungen, die Erklärungen und die Streitfälle abzugeben.

![Stich einer eisernen Geldkassette mit genieteten Bändern, einem Vorhängeschloss und einem großen Schlüssel](./3.webp)

Ändern Sie nun eine Annahme. Angenommen, 120 der 300 Käufer zahlen mit ausländischen Karten in einer anderen Währung. Stripe schlägt 1,5 % und 1 % auf, also 2,5 % von 30 $, das sind 75 Cent bei jedem dieser Verkäufe.

120 × 0,75 $ = 90 $, und die Summe bei Stripe steigt auf 549 $. Der Abstand schrumpft auf 51 $ im Monat.

Der Vergleich lautet also selten 2,9 Prozent gegen 5 Prozent. In diesem Beispiel lautet er 549 $ gegen 600 $, und für die 51 $ reicht jemand anderes Ihre Umsatzsteuererklärungen ein. Würden alle 300 Käufer in Ihrem eigenen Land leben, wo Sie ohnehin Steuern melden, bekämen Sie für dieselben 141 $ sehr wenig.

## Was der Vergleich auslässt

Preise ändern sich, und sie unterscheiden sich nach Land und nach Volumen. Betrachten Sie jede Zahl oben als Momentaufnahme und lesen Sie die aktuellen Preisseiten, bevor Sie sich festlegen.

Das Beispiel lässt Erstattungen, fehlgeschlagene Zahlungen und die Kosten der Integration außer Acht, und die können bei einem kleinen Produkt ein Jahr an Gebührenunterschieden übersteigen. Über diese Seite der Rechnung habe ich in [Bauen oder kaufen](/de/blog/build-or-buy-software) geschrieben.

Ein Merchant of Record nimmt Ihnen nicht die eigene Buchhaltung ab. Ihre Einnahmen melden Sie weiterhin selbst, und die Steuern Ihres Unternehmens zahlen Sie selbst. Was wegfällt, sind Sales Tax und Umsatzsteuer, die bei jedem Verkauf dem Land des Käufers geschuldet werden.

Ein späterer Wechsel ist möglich und nie kostenlos. Aktive Abos hängen an den Karten, die bei einem Anbieter gespeichert sind, und ihr Umzug ist ein eigenes Projekt. Wählen Sie mit Blick auf die nächsten zwei, drei Jahre.

## Eine Entscheidungstabelle

| Ihre Situation | Eine vernünftige erste Wahl | Warum |
|---|---|---|
| Eine Dienstleistung oder ein Beratungspaket | PayPal oder Stripe | Merchants of Record verkaufen keine von Menschen erbrachten Dienstleistungen |
| Physische Waren | PayPal oder Stripe, meist über Ihre Shop-Plattform | Dieselbe Einschränkung gilt für physische Produkte |
| Ein digitales Produkt mit Käufern vor allem im eigenen Land | Stripe oder PayPal | Zu Hause melden Sie ohnehin Steuern, also gewinnt die niedrigere Gebühr |
| Software oder ein Abo für Verbraucher in vielen Ländern | Paddle oder Stripe mit Managed Payments | Registrierungen und Erklärungen gehen an den Anbieter über |
| Ein Produkt unter 10 $ | Die niedrigste feste Gebühr, die Sie bekommen können | Der feste Anteil entscheidet über die Marge |
| Käufer, die einen vertrauten Button erwarten | PayPal, allein oder neben Karten | Ein Button, dem sie schon vertrauen, räumt im letzten Schritt einen Zweifel aus |

Wenn zwei Zeilen auf Sie passen, lassen Sie die Steuerzeile gewinnen. Ein Gebührenunterschied kostet Sie jeden Monat einen bekannten Betrag. Eine nicht abgegebene Steuererklärung kostet später einen unbekannten Betrag.

![Stich einer Postkutsche mit vier Pferden, die Koffer über eine Landstraße fährt](./4.webp)

Bei einem Abo-Produkt klären Sie zuerst den Preis und dann den Anbieter. Das habe ich in [Preise für ein SaaS, wenn KI der größte Kostenblock ist](/de/blog/saas-pricing-with-ai-costs) behandelt, und die Zahlungsgebühr ist eine weitere Zeile in derselben Rechnung.

## Wie ich selbst Zahlungen annehme

Die Festpreisleistungen auf dieser Website lassen sich online mit PayPal kaufen. Wer eine Dienstleistung kauft, will zahlen und einen Beleg bekommen, und ein PayPal-Button leistet genau das. Die Zahlung legt außerdem einen Lead im eigenen CRM der Website an.

[Dotwatt](/de/work/dotwatt), meine macOS-App, ist eine andere Art von Produkt: Software mit eigener Lizenzierung, eigenen Updates und eigenen Zahlungen. Das ist das allgemeine Muster. Eine Dienstleistung braucht einen Weg zur Bezahlung, ein Softwareprodukt dagegen braucht Zahlungen, die fest mit dem verbunden sind, was der Kunde bekommt.

Meine Regel für eine erste Version lautet: ein Anbieter und ein Preis. In einer [ersten Version, die in Wochen gebaut wird](/de/blog/mvp-in-twelve-weeks), wäre eine zweite Zahlungsart eines der ersten Dinge, die ich streichen würde.

## Häufige Fragen

### Ist Stripe günstiger als PayPal?

Für eine einfache Kartenzahlung in den USA ist der veröffentlichte Satz von Stripe niedriger: 2,9 % + 30 Cent gegenüber 3,49 % + 0,49 $ für PayPal Checkout, zum Zeitpunkt des Schreibens. Sobald Sie auf der Stripe-Seite Abos, Steuerberechnung und ausländische Karten hinzurechnen, liegen die beiden nah beieinander.

### Was ist ein Merchant of Record?

Das ist das Unternehmen, das rechtlich an den Kunden verkauft. Es steht auf dem Beleg, berechnet die Sales Tax oder Umsatzsteuer und führt sie ab, und es kümmert sich um Erstattungen und Chargebacks. Sie liefern das Produkt und erhalten den Erlös abzüglich seiner Gebühr.

### Muss ich auf ein digitales Produkt Umsatzsteuer berechnen?

Oft ja, wenn Sie an Verbraucher in einem Land verkaufen, das digitale Dienstleistungen besteuert, und die EU gehört dazu. Die genaue Pflicht hängt davon ab, wo Sie und Ihre Käufer sitzen und wie viel Sie verkaufen. Fragen Sie einen Steuerberater oder nutzen Sie einen Merchant of Record, der die Pflicht übernimmt.

### Kann ich PayPal und Karten gleichzeitig anbieten?

Ja, viele Checkouts zeigen ein Kartenformular und einen PayPal-Button nebeneinander. Beginnen Sie mit der Zahlungsart, die die meisten Ihrer Käufer bevorzugen, und ergänzen Sie die zweite, wenn ihr Fehlen Sie Verkäufe kostet.

Wenn Zahlungen ein Baustein eines Produkts sind, das Sie gerade bauen wollen, zeigt die [Leistungsseite](/de/services), was eine Umsetzung umfasst und was sie kostet.
