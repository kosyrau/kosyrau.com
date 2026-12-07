---
title: "Der Weg eines Leads: vom Anzeigenklick bis zum Deal im CRM"
description: "Vom Anzeigenklick bis zum Abschluss: UTM-Parameter, Klick-IDs, versteckte Formularfelder, CRM-Eintrag und ein Wochenbericht, der zeigt, welche Anzeige sich lohnt."
date: 2026-04-11
tags: [Marketing, Betrieb]
keywords: ["Lead-Tracking", "Leads von der Anzeige bis zum Verkauf verfolgen", "UTM-Parameter im CRM", "Offline-Conversions importieren", "Lead-Quelle zuordnen", "welche Anzeige bringt Kunden"]
cover: ./cover.webp
coverAlt: "Stich einer Schleusentreppe mit einem Kanalboot und einem Schleusenwärter am Tor"
---

Viele Unternehmen wissen, was sie für Werbung ausgeben und was sie verkaufen, und können beides nicht verbinden. Die Werbeplattform zählt ausgefüllte Formulare, das CRM zählt Deals, und niemand kann sagen, welche Anzeige welchen Verkauf gebracht hat. Dieser Artikel geht den ganzen Weg eines Leads ab und zeigt, wie seine Quelle an jeder Station an ihm hängen bleibt.

## Die Kette in einem Bild

Stellen Sie sich einen Lead als Koffer auf einer langen Reise vor. Am ersten Bahnhof bindet jemand einen Anhänger an den Griff, auf dem steht, woher er kommt. Danach geht der Koffer durch 4 oder 5 Hände.

Übersteht der Anhänger jede Übergabe, können Sie ihn am Ziel lesen. Verliert ihn ein Gepäckträger, kommt der Koffer trotzdem an, aber niemand weiß, woher.

Die Reise hat sechs Stationen:

1. Der Klick auf die Anzeige.
2. Die Landingpage auf Ihrer Website.
3. Das Formular, der Anruf oder der Chat.
4. Der Eintrag im CRM.
5. Der Verkauf, Tage oder Wochen später.
6. Der Bericht und die Rückmeldung an die Werbeplattform.

Der Anhänger hat zwei Teile: die UTM-Parameter und die Klick-ID. Der Rest des Artikels folgt ihnen von Station zu Station.

Ich betreue Google Ads und Meta Ads für Kundenunternehmen, darunter [EdStone Inc.](/de/work/edstone-inc), und diese Kette ist das Erste, was ich in einem Konto prüfe.

## Das Etikett am Link: UTM-Parameter

UTM-Parameter sind kurze Etiketten, die an das Ende eines Links gehängt werden. Sie schreiben sie selbst, wenn Sie die Anzeige anlegen, und Analysetools lesen sie aus, wenn der Besucher ankommt.

Die [Analytics-Dokumentation](https://support.google.com/analytics/answer/10917952) von Google führt sie auf. Diese fünf erledigen den größten Teil der Arbeit:

| Parameter | Was er sagt | Beispiel |
|---|---|---|
| utm_source | Woher der Besucher kommt | google, facebook, newsletter |
| utm_medium | Die Art des Kanals | cpc, paid_social, email |
| utm_campaign | Welche Kampagne | spring_offer |
| utm_term | Das bezahlte Keyword | kitchen_countertops |
| utm_content | Welche Anzeige oder welcher Link | video_a, banner_b |

Zwei Gewohnheiten ersparen später viel Aufräumarbeit. Schreiben Sie alles klein, denn die Werte unterscheiden Groß- und Kleinschreibung, und aus „Facebook“ und „facebook“ werden zwei verschiedene Quellen. Und führen Sie eine gemeinsame Liste erlaubter Werte, damit nicht 3 Personen 3 Namen für denselben Kanal erfinden.

UTM-Parameter beschreiben die Kampagne. Den einzelnen Klick identifizieren sie nicht. Das ist die Aufgabe des zweiten Teils des Anhängers.

## Die Klick-ID

Klickt jemand auf eine Anzeige, hängt die Werbeplattform einen eigenen Parameter an den Link: einen langen Code, der genau diesen einen Klick identifiziert. Bei Google heißt er [GCLID](https://support.google.com/google-ads/answer/9744275), und eine Einstellung namens automatische Tag-Kennzeichnung schaltet ihn ein. Bei Meta heißt er fbclid.

Sie selbst können aus dem Code nichts herauslesen. Sein Wert liegt darin, dass die Plattform es kann. Zu jeder Klick-ID kennt sie die Kampagne, die Anzeige, das Keyword und die Zielgruppe. Wenn Sie den Code später mit den Worten „aus diesem Klick wurde ein Verkauf über 1.500 $“ zurückgeben, kann die Plattform den Verkauf mit allem verbinden, was sie über den Klick weiß.

![Stich eines leeren Gepäckanhängers, mit einer Schnur an den Griff eines Lederkoffers gebunden](./1.webp)

Die beiden Teile haben also verschiedene Aufgaben. UTM-Parameter sind für Ihre Berichte, in Worten, die Sie gewählt haben. Die Klick-ID ist für das Gespräch mit der Werbeplattform, in einem Code, den sie gewählt hat.

## Versteckte Formularfelder

Jetzt muss der Anhänger aus der Adresszeile ins Formular kommen. An dieser Übergabe reißen die meisten Ketten.

Der Besucher landet auf einer Seite, deren Adresse die UTM-Parameter und die Klick-ID trägt. Er liest, klickt sich auf eine andere Seite weiter, geht vielleicht und kommt am nächsten Tag wieder. Bis er das Formular ausfüllt, steht in der Adresse nichts mehr davon.

Die Lösung hat zwei kleine Teile:

1. **Ein Skript auf jeder Seite** liest die Parameter bei der Ankunft und speichert sie im Browser des Besuchers, in einem First-Party-Cookie. Das ist eine kleine Notiz, die Ihre eigene Website in diesem Browser aufbewahrt.
2. **Versteckte Felder im Formular.** Das Formular hat zusätzliche Felder, die der Besucher nie sieht: Quelle, Medium, Kampagne, Begriff, Inhalt, Klick-ID und Landingpage. Beim Absenden füllt das Skript sie aus den gespeicherten Werten, und sie reisen mit dem Namen und der E-Mail-Adresse mit.

Speichern Sie die erste Quelle und die letzte Quelle getrennt. Ein Besucher, der zuerst über eine Google-Anzeige kam und eine Woche später über einen Newsletter zurückkehrte, hat zwei richtige Antworten, und Sie werden beide haben wollen.

Die meisten Formulartools und Website-Baukästen unterstützen versteckte Felder. Testen Sie mit einem echten Klick auf eine echte Anzeige, bevor Sie der Einrichtung vertrauen, und wiederholen Sie den Test nach jeder Änderung am Formular.

## Der Eintrag im CRM

Das Formular legt nun einen Lead oder einen Deal im CRM an, und die versteckten Felder brauchen einen Platz, an dem sie landen.

Legen Sie am Deal eigene Felder an: Quelle, Medium, Kampagne, Klick-ID, Landingpage und Datum des ersten Besuchs. Ordnen Sie jedes versteckte Feld seinem CRM-Feld zu. Dann schützen Sie die Felder: Niemand ändert sie von Hand, und kein späteres Formular überschreibt die Felder der ersten Quelle.

Das CRM ergänzt, was nur es weiß: die Phase, in der der Deal steht, das Datum jedes Phasenwechsels, den Wert und den Grund, falls der Deal verloren geht. Von hier an trägt jeder Deal beides: woher er kam und was aus ihm wurde.

![Stich einer aufgezogenen hölzernen Karteischublade voller leerer Karten](./2.webp)

Leads, die auf anderem Weg kommen, brauchen dieselben Felder. Auf dieser Website erreichen Leads das eingebaute CRM über das Formular und über PayPal-Zahlungen. Welche Eingänge Sie auch haben, geben Sie jedem einen Quellenwert, selbst wenn er nur „Telefon“ oder „Empfehlung“ lautet, damit der Bericht keine leeren Zeilen hat.

Auch das Tempo gehört hierher. Ein Lead mit perfektem Anhänger ist wenig wert, wenn zwei Tage lang niemand anruft. Darum geht es in [Speed to Lead: eine neue Anfrage innerhalb von fünf Minuten beantworten](/de/blog/speed-to-lead).

## Der Weg zurück zur Werbeplattform

Werbeplattformen optimieren auf das, was Sie ihnen melden. Melden Sie nur „Formular abgeschickt“, finden sie Ihnen mehr Leute, die Formulare abschicken. Melden Sie, aus welchen Leads Kunden wurden, können sie nach mehr Menschen suchen, die diesen Kunden ähneln.

Verkäufe zurückzumelden heißt Import von Offline-Conversions. Erreicht ein Deal eine Phase, die Sie festlegen, etwa „qualifiziert“ oder „gewonnen“, schickt Ihr System der Plattform die Klick-ID, das Datum und den Wert.

Googles aktuelle Variante heißt [erweiterte Conversions für Leads](https://support.google.com/google-ads/answer/15713840). Ihre Website sendet im Moment des Formulars eine gehashte Kopie der E-Mail-Adresse des Leads. Gehasht heißt: nur in eine Richtung unkenntlich gemacht, sodass sie sich abgleichen, aber nicht lesen lässt. Wird aus dem Lead ein Kunde, laden Sie dieselbe gehashte E-Mail-Adresse hoch, und Google empfiehlt, die GCLID mitzuschicken, wo Sie sie haben.

![Stich einer Brieftaube mit einer Nachrichtenhülse am Bein, die auf einem Sims sitzt](./3.webp)

Das Gegenstück bei Meta ist die Conversions API, die Events von Ihrem Server annimmt. Ihre Dokumentation beschreibt, [wie die Klick-ID aufbewahrt wird](https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/fbp-and-fbc), nämlich in einem Cookie namens _fbc, und empfiehlt, diesen Wert mit Ihren Events mitzusenden.

Das Senden lässt sich mit einem Workflow-Tool automatisieren. Das CRM meldet einen Phasenwechsel, und der Workflow formatiert das Event und liefert es ab. Die üblichen Tools vergleiche ich in [n8n, Make oder Zapier: wie ich für jede Aufgabe wähle](/de/blog/n8n-vs-make-vs-zapier).

## Der Wochenbericht

Stehen die Felder, ist der Bericht eine Tabelle, die Sie in einer Tabellenkalkulation bauen könnten: eine Zeile pro Kampagne, mit den Ausgaben aus der Werbeplattform und allem anderen aus dem CRM.

Die Spalten sind Kampagne, Ausgaben, Leads, qualifizierte Leads, gewonnene Deals, Umsatz, Kosten pro Lead und Kosten pro gewonnenem Deal.

Lesen Sie ihn einmal pro Woche, am selben Tag. Schauen Sie zuerst auf die Kosten pro gewonnenem Deal und zuletzt auf die Kosten pro Lead.

## Ein Beispiel mit erfundenen Zahlen

Ein Unternehmen lässt einen Monat lang 2 Kampagnen laufen und gibt für jede 1.200 $ aus. Sein durchschnittlicher Deal ist 1.500 $ wert.

| | Kampagne A | Kampagne B |
|---|---|---|
| Ausgaben | 1.200 $ | 1.200 $ |
| Leads | 60 | 20 |
| Kosten pro Lead | 20 $ | 60 $ |
| Gewonnene Deals | 3 | 6 |
| Umsatz | 4.500 $ | 9.000 $ |
| Kosten pro gewonnenem Deal | 400 $ | 200 $ |
| Umsatz pro 1 $ Werbung | 3,75 $ | 7,50 $ |

Die Werbeplattform sieht nur die ersten drei Zeilen. Aus dieser Sicht ist Kampagne A pro Lead 3-mal günstiger, und der vernünftige Schritt wäre, Budget von B nach A zu verschieben.

Das CRM sieht den Rest. Kampagne B schließt 6 ihrer 20 Leads ab, also 30 Prozent. Kampagne A schließt 3 von 60 ab, also 5 Prozent. Jeder Dollar in B bringt doppelt so viel zurück wie ein Dollar in A.

Ohne den Anhänger an jedem Deal hätte dieses Unternehmen sein Geld in die Kampagne verschoben, die halb so gut verkauft.

## Was die Kette reißen lässt

**Anrufe.** Ein Besucher, der anruft, statt das Formular auszufüllen, hinterlässt keine versteckten Felder. Call-Tracking, das Besuchern aus jeder Quelle eine andere Telefonnummer zeigt, schließt den größten Teil der Lücke. Die günstige Absicherung: Fragen Sie jeden Anrufer, wie er Sie gefunden hat, und tragen Sie die Antwort ins Quellenfeld ein.

**Mehrere Geräte.** Jemand klickt mittags am Handy auf die Anzeige und füllt abends am Laptop das Formular aus. Der Laptop hat die Klick-ID nie gesehen. Der Abgleich über die gehashte E-Mail-Adresse holt einige davon zurück. Der Rest erscheint als Direktzugriffe.

![Stich einer schweren Eisenkette mit einem gebrochenen Glied auf einem Steinboden](./4.webp)

**Kurzlebige Cookies.** Browser begrenzen, wie lange sich das Skript einer Website etwas merken darf. Der Tracking-Schutz von Safari [begrenzt per Skript gesetzte Cookies seit 2019 auf sieben Tage](https://webkit.org/blog/8613/intelligent-tracking-prevention-2-1/) und verkürzt das bei manchen Anzeigenlinks noch weiter. Ein Lead, der nach 2 Wochen zurückkommt, kommt womöglich ohne Anhänger an.

**Einwilligung.** In der EU, im Vereinigten Königreich und an einer Reihe anderer Orte braucht das Speichern von Kennungen für Werbezwecke die Einwilligung des Besuchers. Lehnt ein Besucher ab, wird die Klick-ID nicht gespeichert, und dieser Lead hat keine Anzeigenquelle. Googles [Einwilligungsmodus](https://support.google.com/google-ads/answer/10000067) gibt die Entscheidung des Besuchers an seine Tags weiter. Die Regeln unterscheiden sich von Land zu Land und ändern sich. Prüfen Sie deshalb die aktuellen oder fragen Sie einen Datenschutzexperten, bevor Sie das einrichten.

**Menschen.** Ein Vertriebsmitarbeiter legt einen Deal von Hand an und lässt die Quelle leer, oder er führt zwei Einträge zusammen und behält den falschen. Machen Sie das Quellenfeld zum Pflichtfeld.

**Weiterleitungen und eingebettete Formulare.** Eine Weiterleitung, die alles nach dem Fragezeichen in der Adresse abschneidet, verliert den Anhänger stillschweigend. Dasselbe gilt für ein Formular, das von einem anderen Dienst eingebettet ist und die Cookies Ihrer Seite nicht sehen kann.

Rechnen Sie damit, dass die Kette bei den meisten Leads hält, nicht bei allen. Ein Bericht, in dem 8 von 10 Deals eine bekannte Quelle haben, ist weit nützlicher als ein perfekter Bericht, der nie gebaut wird.

## Die Entscheidungsregel

Bauen Sie die ganze Kette, wenn Sie Geld für Werbung ausgeben, Ihre Verkäufe Tage oder Wochen nach dem ersten Kontakt zustande kommen und ein Mensch verkauft. Dort sieht die Werbeplattform am wenigsten, und dort ändert der Bericht Entscheidungen.

Lassen Sie das meiste weg, wenn Sie über einen Online-Checkout verkaufen. Shop-Plattform und Werbeplattform tauschen die Kaufdaten bereits aus, und Ihre Mühe ist besser darin angelegt, diese Verbindung zu prüfen.

Bekommen Sie weniger als etwa 20 Leads im Monat, fangen Sie kleiner an: UTM-Parameter, versteckte Felder und ein Quellenfeld im CRM. Der Wochenbericht wird zu dünn sein, um danach zu steuern, aber nach ein paar Monaten haben Sie Belege, wo Sie heute Vermutungen haben.

## Häufige Fragen

### Was ist der Unterschied zwischen UTM-Parametern und einer GCLID?

UTM-Parameter sind Etiketten, die Sie selbst schreiben, um Quelle, Kanal und Kampagne in Worten zu beschreiben. Eine GCLID ist ein Code, den Google Ads automatisch anhängt, um einen bestimmten Klick zu identifizieren. Nutzen Sie UTM-Parameter für Ihre eigenen Berichte und die GCLID, um Verkäufe an Google Ads zurückzumelden.

### Wie sehe ich, von welcher Anzeige ein Lead kam?

Erfassen Sie die UTM-Parameter und die Klick-ID, wenn der Besucher ankommt, speichern Sie sie im Browser und geben Sie sie über versteckte Formularfelder in eigene Felder am CRM-Deal weiter. Von da an steht der Name der Kampagne am Deal, neben seinem Wert und seiner Phase.

### Bleiben UTM-Parameter erhalten, wenn ein Besucher auf eine andere Seite wechselt?

Nein. Sie sind Teil der Adresse der ersten Seite und verschwinden beim nächsten Klick. Deshalb muss ein Skript sie bei der Ankunft speichern und später ins Formular eintragen.

### Darf ich Klick-IDs nach der DSGVO in meinem CRM speichern?

Das hängt von der Einwilligung ab und davon, wie Sie die Daten verwenden, und die Antwort fällt von Land zu Land anders aus. Eine vorsichtige Einrichtung behandelt eine Klick-ID als personenbezogenes Datum und erfasst sie nur, wenn der Besucher Marketing-Cookies zugestimmt hat. Das ist keine Rechtsberatung. Lassen Sie Ihre Einrichtung deshalb von einem Datenschutzexperten bestätigen.

## Der nächste Schritt

Wenn Sie diese Kette lieber bauen lassen, als sie selbst zu bauen: Website, Werbung, Analytics und CRM zu verbinden ist der Umfang des Growth System auf der [Leistungsseite](/de/services).
