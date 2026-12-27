---
title: "WhatsApp und Telegram für Firmen: was automatisieren, was es kostet"
description: "Wie das 24-Stunden-Fenster und die Preise pro Nachricht bei WhatsApp funktionieren, was ein Telegram-Bot kann und was zuerst automatisiert werden sollte."
date: 2026-12-12
tags: [Automatisierung, Marketing]
keywords: ["WhatsApp Business API", "WhatsApp Automatisierung für kleine Unternehmen", "Telegram Bot für Unternehmen", "WhatsApp Chatbot Kosten", "WhatsApp Business App oder API", "WhatsApp 24-Stunden-Fenster"]
cover: ./cover.webp
coverAlt: "Stich eines Postschalters, an dem ein Beamter Umschläge in eine Wand aus Fächern sortiert, während ein Botenjunge wartet"
---

In vielen kleinen Firmen ist der wichtigste Vertriebskanal ein Telefon in irgendeiner Hosentasche. Kunden schreiben per WhatsApp oder Telegram, jemand antwortet zwischen zwei anderen Aufgaben, und das Gespräch landet nie im CRM. Niemand sonst sieht es, niemand kann es messen, und wenn diese Person im Urlaub ist, steht der Kanal still.

Automatisierung von Messengern wird meist als „Chatbot“ verkauft. Der Bot ist dabei der kleinste Teil. Der nützliche Teil ist, dass jedes Gespräch an einem Ort ankommt, rechtzeitig eine erste Antwort bekommt und eine Spur hinterlässt. Dieser Artikel behandelt die Regeln der beiden großen Messenger, ihre Kosten und die Reihenfolge, in der ich automatisieren würde.

## Wo Ihre Kunden schon schreiben

WhatsApp hat 2025 die Marke von 3 Milliarden Nutzern im Monat überschritten, [laut Mark Zuckerberg in Metas Quartalskonferenz](https://nairametrics.com/2025/05/01/whatsapp-crosses-3-billion-monthly-users-as-meta-doubles-down-on-ai-strategy). Telegram meldete im selben Jahr [mehr als 1 Milliarde aktive Nutzer](https://techcrunch.com/2025/03/19/telegram-founder-pavel-durov-says-app-now-has-1b-users-calls-whatsapp-a-cheap-watered-down-imitation/). Welchen der beiden Ihre Kunden bevorzugen, hängt vor allem vom Land ab. Trauen Sie Ihren eigenen Zahlen also mehr als einer weltweiten Statistik.

Bevor Sie etwas bauen, zählen Sie die Anfragen des letzten Monats nach Kanal: Formular, E-Mail, Telefon, WhatsApp, Telegram, Instagram. Das dauert eine Stunde, mit dem Telefon in der einen und einer Tabelle in der anderen Hand. Bringen Messenger weniger als ein Zehntel der Anfragen, beginnen Sie mit dem Kanal, der die meisten bringt.

Postämter im 19. Jahrhundert lösten dasselbe Problem mit einer Wand aus Fächern. Jeder Brief kam in diese eine Wand, sortiert nach Ziel, sodass jeder Beamte den nächsten nehmen konnte. Ein gemeinsamer Posteingang für Messenger ist diese Wand.

![Stich einer Brieftaube auf einer Holzstange mit einer Nachrichtenkapsel am Bein](./1.webp)

## WhatsApp: die App und die Plattform

WhatsApp hat zwei Produkte für Unternehmen, und der Unterschied entscheidet, was sich automatisieren lässt.

Die **WhatsApp Business App** ist die kostenlose App auf dem Telefon. Sie kann eine Begrüßung, eine Abwesenheitsnachricht und gespeicherte Schnellantworten senden und Chats mit Labels versehen. Sie passt zu einem Betrieb, in dem ein oder zwei Personen vom Telefon aus antworten. Sie hat keine API, also kann kein anderes System ihre Chats lesen oder beantworten.

Die **WhatsApp Business Platform**, oft einfach API genannt, ist die Version für Systeme. Sie verbinden eine Nummer über Metas Cloud API oder über einen Anbieter, und dann senden und empfangen Ihr CRM, Ihr Helpdesk oder Ihr eigener Code die Nachrichten. Mehrere Personen können dieselbe Nummer bedienen, und ein Bot kann die erste Antwort übernehmen.

Für jede Automatisierung in diesem Artikel brauchen Sie die Plattform.

## Die Regeln, die einen WhatsApp-Bot prägen

Drei Regeln von Meta entscheiden, was das System darf und was es zahlt.

**Das 24-Stunden-Fenster.** Wenn ein Kunde Ihnen schreibt, öffnet sich ein Kundenservice-Fenster, das 24 Stunden nach seiner letzten Nachricht offen bleibt. Darin können Sie mit beliebigem Text antworten. Außerhalb können Sie nur eine freigegebene Vorlage senden. Seit dem 1. Oktober 2026 sind diese Antworten nicht mehr unbegrenzt kostenlos: Jede Unternehmensnummer hat 1.000 kostenlose Service-Nachrichten im Monat, und jede weitere Antwort wird zu einem Preis berechnet, der vom Land des Empfängers abhängt. Die Einzelheiten stehen auf Metas [Preisseite](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing).

![Stich einer Sanduhr, durch die der Sand rinnt](./2.webp)

**Vorlagen und Preise.** Eine Vorlage ist eine vorab geschriebene und von Meta freigegebene Nachricht mit Platzhaltern für Namen und Termine. Es gibt drei Kategorien: Marketing, Utility (Bestätigungen, Erinnerungen, Bestellstatus) und Authentifizierung (Einmalcodes). Seit dem 1. Juli 2025 berechnet Meta jede Vorlagennachricht einzeln, und der Preis hängt von der Kategorie und vom Land der Empfängernummer ab. Seit dem 1. Oktober 2026 gilt das auch für Utility-Vorlagen innerhalb eines offenen Kundenservice-Fensters, die vorher kostenlos waren.

Es gibt noch eine kostenlose Tür. Beginnt ein Kunde den Chat über eine Click-to-WhatsApp-Anzeige, öffnet Meta ein Free-Entry-Point-Fenster. Solange es offen ist, berechnet Meta keine Ihrer Nachrichten, auch keine Vorlagen, und es kann bis zu 7 Tage offen bleiben.

**Einwilligung und Limits.** Bevor Sie jemandem zuerst schreiben, brauchen Sie seine Nummer und seine [Einwilligung, Nachrichten von Ihrem Unternehmen zu erhalten](https://developers.facebook.com/documentation/business-messaging/whatsapp/getting-opt-in), mit Nennung Ihres Firmennamens. Ein neues Unternehmen kann außerhalb von Kundenservice-Fenstern Vorlagen an 250 Personen in gleitenden 24 Stunden senden. Das [Limit](https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits) steigt mit der Verifizierung des Unternehmens und mit einer Bilanz hochwertiger Nachrichten, und Meta bremst Unternehmen, deren Qualität dauerhaft niedrig bleibt.

![Stich eines Briefumschlags mit Wachssiegel](./3.webp)

2026 kam eine weitere Regel hinzu. Seit dem 15. Januar schließen Metas Bedingungen KI-Assistenten für allgemeine Zwecke, also die ChatGPT-Art, von der Plattform aus. Ein Bot, der Fragen zu Ihrem eigenen Geschäft beantwortet, Termine bucht und an einen Menschen übergibt, ist ein anderer Fall: [Die Regel gilt nicht](https://techcrunch.com/2026/03/05/meta-will-allow-rival-ai-chatbots-on-whatsapp-in-europe-but-for-a-fee/) für Unternehmen, die mit KI ihre eigenen Kunden bedienen.

## Telegram: kostenlose Bots, die nicht zuerst schreiben

Telegram berechnet nichts für gewöhnliche Bot-Nachrichten: [Bots schreiben ihren Nutzern kostenlos](https://core.telegram.org/bots/faq). Der Haken ist das Gegenteil von WhatsApp. Ein Bot [kann kein Gespräch beginnen](https://core.telegram.org/bots). Die Person muss ihn zuerst selbst öffnen, über einen t.me-Link oder eine Schaltfläche auf Ihrer Website, oder ihn zu einer Gruppe hinzufügen.

Dazu kommen Tempolimits: etwa eine Nachricht pro Sekunde in einem Chat, 20 Nachrichten pro Minute in einer Gruppe und etwa 30 Nachrichten pro Sekunde über alle Chats. Schnellere Rundsendungen, bis zu 1.000 pro Sekunde, werden in Telegram Stars bezahlt und setzen einen großen Bot voraus. Für ein kleines Unternehmen spielt keines dieser Limits eine Rolle. Entscheidend ist: Einen Kunden, der Ihren Bot nie geöffnet hat, erreichen Sie über ihn nicht.

Damit eignet sich Telegram für drei Aufgaben: ein Bot, den Kunden von Ihrer Website aus starten, um Fragen zu stellen oder zu buchen; Benachrichtigungen, die sie selbst angefordert haben, etwa zum Bestellstatus; und Hinweise für Ihr eigenes Team.

![Stich einer Telegrafentaste aus Messing auf einem Holzsockel](./4.webp)

## Beide im Vergleich

| | WhatsApp Business Platform | Telegram-Bot |
| --- | --- | --- |
| Wer schreibt zuerst | Sie, mit Einwilligung und freigegebener Vorlage | Nur der Kunde |
| Kostenlose Nachrichten | 1.000 Antworten im Monat pro Nummer und alles in einem Free-Entry-Point-Fenster nach einer Anzeige | Alle gewöhnlichen Nachrichten |
| Kostenpflichtige Nachrichten | Alle Vorlagen und Antworten über die kostenlosen 1.000 im Monat hinaus, Preis nach Kategorie und Land | Nur Rundsendungen über etwa 30 pro Sekunde |
| Freigabe | Meta gibt jede Vorlage frei | Keine für Nachrichten |
| KI | Eigener Assistent für Ihr Geschäft: ja. Assistenten für allgemeine Zwecke: seit 15. Januar 2026 ausgeschlossen | Eigener Assistent im Rahmen der Telegram-Bedingungen |
| Einrichtung | Nummer über Cloud API oder Anbieter, Verifizierung für höhere Limits | Ein Token von @BotFather in wenigen Minuten |
| Am besten für | Kunden, die schon WhatsApp nutzen, Erinnerungen, Bestellstatus | Kunden auf Telegram, abonnierte Benachrichtigungen, Team-Hinweise |

## Was Sie in welcher Reihenfolge automatisieren

1. **Ein Posteingang.** Jeder Chat aus WhatsApp, Telegram und dem Website-Formular landet als Lead mit Quelle im CRM. Schon dieser Schritt beendet das „Der Kunde hat aufs Handy meines Kollegen geschrieben“. Der ganze Weg steht in [Der Weg eines Leads](/de/blog/lead-path-click-to-crm).
2. **Die erste Antwort.** Innerhalb einer Minute, Tag und Nacht: Dank, Öffnungszeiten, die eine Frage, die das Geschäft voranbringt (Adresse, Datum, ein Foto des Gegenstands), und wann ein Mensch antwortet. Warum die Minute zählt, erklärt [Speed to Lead](/de/blog/speed-to-lead).
3. **Antworten aus Ihrem eigenen Wissen.** Preise, Einzugsgebiet, Leistungsumfang. Ein Assistent antwortet aus Ihren Unterlagen und gibt alles Übrige an einen Menschen weiter. Die Startregeln aus [KI-Assistent auf Ihrer Website](/de/blog/ai-assistant-on-website) gelten auch für Messenger.
4. **Buchung und Erinnerungen.** Eine Bestätigung direkt nach der Buchung kann als gewöhnliche Antwort rausgehen, solange der Chat offen ist, und zählt dann zu den 1.000 kostenlosen Service-Nachrichten. Eine Erinnerung am Vortag liegt meist außerhalb des Fensters und ist damit eine kostenpflichtige Utility-Vorlage. Wann Sie sie schicken und was darin steht, lesen Sie in [No-Shows reduzieren](/de/blog/reduce-no-shows).
5. **Statusmeldungen.** „Ihre Bestellung ist unterwegs“, „der Techniker ist in 30 Minuten da“.
6. **Nachfassen und Bewertungen.** Eine Nachricht zu einem Angebot, das nicht angenommen wurde, und die Bitte um eine Bewertung nach dem Auftrag. Bei WhatsApp sind das oft Marketing-Vorlagen, die teuerste Kategorie und der schnellste Weg, blockiert zu werden. Senden Sie wenige. Mehr zu Bewertungen in [Mehr Google-Bewertungen, ohne die Regeln zu brechen](/de/blog/more-google-reviews).

Was bei Menschen bleibt: Preisverhandlungen, Beschwerden, alles zu Erstattungen, Gesundheit oder Recht, und jedes Gespräch, in dem der Kunde nach einem Menschen fragt.

## Ein Beispiel mit erfundenen Zahlen

Ein Reinigungsunternehmen erhält 300 Anfragen im Monat per WhatsApp. Eine Bürokraft beantwortet jede, fragt nach Adresse und Wohnungsgröße, schickt ein Angebot und überträgt die Daten ins CRM: 8 Minuten pro Anfrage. 120 Kunden buchen, und jede Buchung bekommt am Vortag eine Erinnerung.

Die Zeit: 300 × 8 = 2.400 Minuten oder 40 Stunden im Monat. Ein System übernimmt die erste Antwort, die Rückfragen und das Übertragen. Die Bürokraft prüft weiterhin die Angebote und kümmert sich um ungewöhnliche Fälle, etwa 3 Minuten pro Anfrage. Ersparnis: 300 × 5 = 1.500 Minuten oder 25 Stunden im Monat. Bei 25 $ pro Stunde sind das 625 $ im Monat.

Die Nachrichten: Angenommen, das System sendet innerhalb des Fensters 6 Nachrichten pro Anfrage, die Buchungsbestätigung eingeschlossen. Das sind 300 × 6 = 1.800 Service-Nachrichten. Die ersten 1.000 im Monat sind kostenlos, die übrigen 800 kosten Geld. Die 120 Erinnerungen gehen einen Tag später raus, außerhalb des Fensters, als Utility-Vorlagen. Das Nachfassen zu den 180 nicht gebuchten Angeboten läuft über Marketing-Vorlagen. Die Preise unterscheiden sich je nach Land, daher arbeitet das Beispiel mit runden Platzhaltern: 0,02 $ pro Service-Nachricht oder Utility-Vorlage und 0,06 $ pro Marketing-Vorlage. 800 × 0,02 $ + 120 × 0,02 $ + 180 × 0,06 $ = 16,00 $ + 2,40 $ + 10,80 $ = 29,20 $ im Monat.

Dazu kommen 50 $ im Monat für das KI-Modell und das Hosting. Die Nettoersparnis beträgt 625 $ − 29,20 $ − 50 $ = 545,80 $ im Monat. Kostet die Umsetzung 4.500 $, liegt die Amortisation bei 4.500 ÷ 545,80 = 8,2 Monaten.

Die Rechnung für Nachrichten ist die kleinste Zeile dieser Summe. Die größte Zahl fehlt darin: wie viele der 300 Anfragen heute verloren gehen, weil die Antwort kommt, wenn der Kunde schon bei jemand anderem gebucht hat.

## Was ein Messenger-Bot nicht behebt

- **Einen langsamen Menschen nach der Übergabe.** Antwortet der Bot in einer Minute und der Vertrieb in zwei Tagen, wartet der Kunde trotzdem zwei Tage. Messen Sie auch die Zeit bis zur menschlichen Antwort.
- **Eine Nummer, die blockiert wird.** Zu viele Marketing-Nachrichten senken Ihre Qualitätsbewertung, und Meta bremst die Nummer.
- **Kunden, die lieber anrufen.** Manche schreiben nie. Behalten Sie das Telefon und leiten Sie Anrufe ins selbe CRM.
- **Daten.** Nachrichten enthalten Namen, Adressen und manchmal Angaben zu Gesundheit oder Zahlungen. Legen Sie fest, was das System speichert, wo und wie lange. Wie ich das in Projekten handhabe, steht auf der [Seite zu Daten](/de/data).

## Eine Regel für den Start

Automatisieren Sie einen Messenger, wenn alle vier Punkte zutreffen:

- er bringt mindestens ein Fünftel Ihrer Anfragen oder 100 im Monat;
- die erste Antwort dauert während der Arbeitszeit heute länger als 15 Minuten, oder nachts antwortet niemand;
- dieselben fünf Fragen machen den Großteil der Gespräche aus;
- eine Person kann im ersten Monat eine Stunde pro Woche die Antworten des Bots prüfen.

Warten Sie, wenn Nachrichten selten sind, wenn es überwiegend Beschwerden sind oder wenn jedes Gespräch von Anfang an einen Fachmann braucht.

## Häufige Fragen

### Ist die WhatsApp Business API kostenlos?

Teilweise. Seit dem 1. Oktober 2026 hat jede Unternehmensnummer 1.000 kostenlose Service-Nachrichten im Monat, also Antworten innerhalb des 24-Stunden-Kundenservice-Fensters, und jede weitere Antwort kostet Geld. Vorlagen werden pro Nachricht berechnet, nach Kategorie und nach dem Land der Empfängernummer, auch innerhalb des Fensters. Nachrichten in einem Free-Entry-Point-Fenster, das eine Click-to-WhatsApp-Anzeige öffnet, sind kostenlos. Anbieter, die Sie mit der Plattform verbinden, verlangen oft eine eigene Monatsgebühr.

### Kann ein Telegram-Bot einem Kunden zuerst schreiben?

Nein. Ein Bot kann nur Personen schreiben, die ihn geöffnet oder zu einer Gruppe hinzugefügt haben. Setzen Sie einen Link zum Bot auf Ihre Website, in Ihre E-Mails und auf die Quittung, damit Kunden ihn selbst starten.

### Kann ich ChatGPT für mein Unternehmen in WhatsApp nutzen?

Sie können ein KI-Modell in Ihrem eigenen Assistenten nutzen, der Fragen zu Ihrem Geschäft beantwortet, Termine bucht und an einen Menschen übergibt. Seit dem 15. Januar 2026 schließen Metas Bedingungen KI-Assistenten für allgemeine Zwecke, denen man beliebige Fragen stellt, von der WhatsApp Business Platform aus.

### WhatsApp oder Telegram: Was sollte ein kleines Unternehmen zuerst automatisieren?

Den Kanal, den Ihre Kunden schon nutzen. Zählen Sie also die Anfragen des letzten Monats nach Kanal. Wenn Sie Menschen erinnern müssen, die länger nicht geschrieben haben, kann WhatsApp das mit Einwilligung und Vorlagen. Telegram erreicht nur Menschen, die Ihren Bot geöffnet haben.

## Der nächste Schritt

Der [Amortisationsrechner](/de/lab#roi) im Lab hat einen Modus, der Leads statt Stunden zählt. So sehen Sie, was eine schnellere Antwort bei Ihren Zahlen wert ist. Sind Messenger nur ein Leck unter mehreren, ordnet das [Hours-Back Audit](/de/audit) alle nach ihrem Ertrag.
