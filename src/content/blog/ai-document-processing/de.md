---
title: "KI-Dokumentenverarbeitung: von PDF und Scan zu sauberen Daten"
description: "Jeder Schritt der KI-Dokumentenverarbeitung vom Scan bis zur Buchung, dazu Schwellenwerte und die Rechnung, ob sie sich bei Ihrer Menge lohnt."
date: 2026-02-16
tags: [Dokumente, Automatisierung]
keywords: ["KI Dokumentenverarbeitung", "intelligente Dokumentenverarbeitung", "Daten aus PDF auslesen mit KI", "Rechnungen automatisch auslesen", "OCR oder KI", "Dokumente automatisch verarbeiten"]
cover: ./cover.webp
coverAlt: "Stich eines Gießereihofs mit Karren voll rohem Erz und gestapelten Metallbarren"
---

Rechnungen, Lieferscheine und Verträge kommen als PDF und als Scan, und jemand tippt sie in die Buchhaltung oder ins CRM ab. Dieser Artikel erklärt Schritt für Schritt, wie KI-Dokumentenverarbeitung funktioniert, wo sie danebengeht und woran Sie erkennen, ob sie sich bei Ihrer Menge lohnt.

## Der Ablauf in sechs Schritten

Ein System zur Dokumentenverarbeitung ist eine kurze Fertigungsstraße. Jede Station erledigt eine Aufgabe und gibt das Ergebnis weiter.

1. **Erfassung**: Das Dokument gelangt ins System.
2. **Klassifizierung**: Das System bestimmt, um welche Art von Dokument es sich handelt.
3. **Extraktion**: Es zieht die Werte heraus, die Sie brauchen.
4. **Validierung**: Es prüft diese Werte anhand von Regeln.
5. **Prüfung durch einen Menschen**: Eine Person sieht sich an, wo das System unsicher war.
6. **Export**: Saubere Daten gehen in die Buchhaltung, ins CRM oder in eine Tabelle.

Ein hilfreiches Bild ist eine Gießerei. An einem Ende kommt rohes Erz in allen Formen an, am anderen verlassen gleiche Barren die Halle. Die meiste Arbeit dazwischen ist Prüfen, nicht Schmelzen.

Die Schritte zählen einzeln, weil sie einzeln ausfallen. Wenn ein System „nicht funktioniert“, liegt es meist an einer Station: ein schlechter Scan bei der Erfassung, eine fehlende Regel bei der Validierung oder gar keine Prüfansicht.

## Die Schritte im Einzelnen

### Erfassung und Klassifizierung

Dokumente kommen per E-Mail, über eine Upload-Seite, vom Scanner oder als Foto vom Handy. Erfassung heißt, sie alle in einer Warteschlange zu sammeln und festzuhalten, woher jedes kam und wann.

Es gibt zwei Arten von PDF, und der Unterschied entscheidet viel. Ein PDF aus einer Buchhaltungssoftware enthält echten Text, den ein Programm direkt lesen kann. Ein Scan ist ein Bild einer Seite. Um ein Bild zu lesen, nutzt das System OCR, optische Zeichenerkennung: Software, die aus dem Bild eines Textes Text macht.

Die Scanqualität setzt die Obergrenze für alles, was danach kommt. Amazon [empfiehlt in den Hinweisen zu seinem Dienst Textract mindestens 150 DPI und aufrecht ausgerichtete Seiten](https://docs.aws.amazon.com/textract/latest/dg/textract-best-practices.html). DPI heißt „dots per inch“, Punkte pro Zoll: die Feinheit des Scans. Ein auf 300 DPI eingestellter Scanner und eine Regel gegen schräg aufgenommene Handyfotos beseitigen viele Fehler, bevor überhaupt KI im Spiel ist.

![Stich einer runden Drahtbrille auf einem zerknitterten Blatt Papier](./1.webp)

Die Klassifizierung ist der Sortierschritt. Eine E-Mail kann eine Rechnung, einen Lieferschein und einen unterschriebenen Vertrag in einer einzigen Datei enthalten. Das System teilt die Datei in Dokumente auf, kennzeichnet jedes nach seiner Art und schickt es auf den richtigen Weg, denn eine Rechnung und ein Vertrag brauchen unterschiedliche Felder und unterschiedliche Prüfungen.

### Extraktion

Die Extraktion macht aus einer Seite benannte Werte: Lieferant, Steuernummer, Rechnungsnummer, Datum, Nettobetrag, Steuer, Gesamtbetrag und die Tabelle der Positionen.

Ältere Systeme brauchten für jedes Layout eine Vorlage: „Der Gesamtbetrag steht in der Ecke unten rechts.“ Ein neuer Lieferant bedeutete eine neue Vorlage. Heutige Systeme lesen ein Layout, das sie noch nie gesehen haben, so wie ein neuer Buchhalter den Gesamtbetrag auf einer unbekannten Rechnung findet.

Es gibt zwei Familien von Werkzeugen. Die erste sind spezialisierte Dokumentendienste der großen Cloud-Anbieter wie Amazon Textract, [Google Document AI](https://cloud.google.com/document-ai) und [Azure Document Intelligence](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/overview), die fertige Modelle für gängige Dokumente wie Rechnungen mitbringen. Die zweite sind allgemeine Sprachmodelle, die die Seite lesen und die Felder zurückgeben, nach denen Sie fragen. Viele Systeme kombinieren beides: Ein Werkzeug liest den Text, ein anderes deutet ihn.

Das Ergebnis sind strukturierte Daten, das heißt, jeder Wert steht in einem eigenen benannten Feld und ist bereit für ein Programm. Zu jedem Wert liefern die meisten Werkzeuge einen Konfidenzwert: eine Zahl, die sagt, wie sicher sich das System ist, den Wert richtig gelesen zu haben.

### Validierung anhand von Regeln

Bei der Validierung verdient sich ein Dokumentensystem das Vertrauen. Ein Modell kann sich sicher sein und trotzdem falsch liegen, und einfache Regeln fangen ab, was der Konfidenzwert durchlässt.

| Prüfung | Beispiel | Wenn sie fehlschlägt |
| --- | --- | --- |
| Rechnerisch | Die Positionen ergeben zusammen den Nettobetrag; Netto plus Steuer ergibt den Gesamtbetrag | Zur Prüfung, mit angezeigter Differenz |
| Format | Das Datum ist ein echtes Datum; die Steuernummer hat die richtige Länge | Zur Prüfung |
| Stammdaten | Der Lieferant steht in Ihren Daten; die Bestellnummer ist offen | Zur Prüfung oder die Bitte, den Lieferanten anzulegen |
| Dubletten | Gleicher Lieferant, gleiche Nummer und gleicher Betrag sind schon erfasst | Anhalten und markieren |
| Plausibilität | Der Betrag liegt im üblichen Rahmen für diesen Lieferanten | Zur Prüfung |

Diese Regeln sind gewöhnliche Programmierung ohne KI, und genau das ist ihre Stärke: Sie geben jedes Mal dieselbe Antwort. Ein Gesamtbetrag, der nicht zur Summe seiner Positionen passt, ist falsch, egal was das Modell meint.

![Stich eines Messschiebers aus Messing, der einen kurzen Metallbarren misst, daneben zwei weitere](./2.webp)

Die Stammdaten verdienen ein Wort. Das ist die Liste dessen, was Ihr Unternehmen schon kennt: Lieferanten, Kunden, Produkte, offene Bestellungen. Der Abgleich jedes extrahierten Werts mit dieser Liste macht aus „einer Zeichenfolge, die wie ein Firmenname aussieht“ den „Lieferanten Nummer 214 in unseren Daten“.

### Schwellenwerte und Prüfung durch einen Menschen

Ein Schwellenwert ist der Konfidenzwert, ab dem ein Wert ohne einen Menschen durchgeht. Alles darunter landet in einer Prüfwarteschlange.

Eine allgemeingültige Zahl gibt es nicht. Dieselben Hinweise von Amazon sagen, dass der richtige Schwellenwert von der Anwendung abhängt: Beim Archivieren handschriftlicher Notizen können schon 50 Prozent genügen, bei Geschäftsprozessen mit finanziellen Entscheidungen können 90 Prozent oder mehr nötig sein. Legen Sie Schwellenwerte pro Feld fest. Ein Gesamtbetrag und eine Bankverbindung verdienen einen strengen. Eine Freitextbeschreibung kommt mit einem lockeren durch.

Die Prüfansicht entscheidet, ob die Leute das System annehmen. Eine gute zeigt auf der einen Seite das Dokument und auf der anderen die Felder, hervorgehoben sind nur die zweifelhaften Werte, sodass der Prüfer in Sekunden bestätigt oder korrigiert. Eine schlechte zwingt ihn, das ganze Dokument noch einmal zu lesen, und die Ersparnis ist weg.

Zwei Zahlen beschreiben, wie gut das System arbeitet. Die Durchlaufquote ist der Anteil der Dokumente, die ohne menschlichen Eingriff durchgehen. Die Fehlerquote ist der Anteil falscher Werte, die trotzdem in der Buchhaltung angekommen sind. Ein strengerer Schwellenwert senkt beide, und richtig eingestellt ist er an dem Punkt, an dem ein weiterer Fehler mehr kosten würde als eine weitere Minute Prüfung.

### Export

Saubere Daten verlassen das System über eine API, also eine Tür, die ein Programm einem anderen öffnet, oder als Importdatei, die Ihre Buchhaltung oder Ihr CRM ohnehin annimmt. Diese Verbindung baue ich mit n8n, Make oder Zapier, und ich habe [die drei Werkzeuge](/de/blog/n8n-vs-make-vs-zapier) verglichen.

Drei Details trennen ein System, das Sie nachprüfen können, von einem, bei dem das nicht geht. Jeder Eintrag behält einen Verweis auf die Originaldatei und die Seite. Zu jedem Wert ist vermerkt, wer ihn freigegeben hat: das System oder eine namentlich genannte Person. Und der Export lässt sich gefahrlos wiederholen, sodass ein neuer Versuch nach einem Fehler nie eine zweite Rechnung anlegt.

Dokumente stehen im Mittelpunkt mehrerer meiner eigenen Projekte. Bei [BelCert](/de/work/belcert), dem Zertifizierungszentrum, das ich leite, ist die Vorbereitung der Dokumente mit KI automatisiert, und ich nutze sie selbst. [Vernu](/de/work/vernu) ist in Entwicklung und umfasst die Verarbeitung von Scans und den Dokumentenabgleich für unterschriebene Buchhaltungsdokumente. Accountant AI, ebenfalls in Entwicklung, deckt Belege als einen Teil der Buchhaltung ab.

## Was schiefgeht

| Problem | Was passiert | Was hilft |
| --- | --- | --- |
| Handschrift | Niedrige Konfidenz, verwechselte Ziffern | Getippte Formulare, wo Sie das bestimmen können, Prüfung für den Rest |
| Stempel und Unterschriften über dem Text | Der Text darunter geht verloren oder wird falsch gelesen | Validierungsregeln, Prüfung der betroffenen Felder |
| Tabellen | Verbundene Zellen und Tabellen, die auf der nächsten Seite weiterlaufen, zerreißen die Zeilen | Die Summe der Positionen mit dem Gesamtbetrag vergleichen |
| Schlechte Scans | Schieflage, Schatten, geringe Auflösung | Scannereinstellungen; die Datei ablehnen und neu anfordern |
| Fehlende Werte | Ein Sprachmodell füllt die Lücke mit einem plausiblen Wert | Die Anweisung, ein leeres Feld zurückzugeben, dazu Abgleich mit den Stammdaten |

Die letzte Zeile ist die gefährliche. Eine falsch gelesene Ziffer fällt meist bei einer Prüfung durch. Ein erfundener Wert sieht richtig aus: ein Datum im korrekten Format, eine Steuernummer in der korrekten Länge. Die Abwehr besteht darin, dem Modell zu sagen, dass ein leeres Feld eine zulässige Antwort ist, und dann jeden wichtigen Wert gegen etwas außerhalb des Dokuments zu prüfen.

![Stich eines umgestürzten Tintenfasses, dessen Tinte sich über ein leeres Blatt ausbreitet](./3.webp)

Auch Layouts verändern sich. Ein Lieferant gestaltet seine Rechnung um, und ein Feld, das ein Jahr lang richtig gelesen wurde, fängt an, Fehler zu machen. Beobachten Sie jeden Monat die Durchlaufquote pro Lieferant, dann zeigt Ihnen ein Rückgang, wo Sie nachsehen müssen.

## Ein Beispiel mit erfundenen Zahlen

Ich nehme die Formel aus dem Artikel darüber, [wie Sie die Amortisation einer Automatisierung berechnen](/de/blog/automation-payback). Nehmen Sie ein Unternehmen, in dem 2 Buchhalter jeweils 12 Stunden pro Woche Lieferantenrechnungen erfassen. Ihre Zeit kostet 28 $ pro Stunde, und 70 Prozent der Aufgabe lassen sich automatisieren.

- Gesparte Stunden: 2 × 12 × 4,33 × 0,7 = 72,7 Stunden im Monat.
- Ersparnis: 72,74 × 28 $ = 2.037 $ im Monat.
- Abzüglich 90 $ im Monat für Verarbeitung und Hosting: 1.947 $.
- Ein System für 7.000 $ macht sich in 7.000 ÷ 1.947 = 3,6 Monaten bezahlt.

Machen Sie nun die Dokumente schlechter. Die Hälfte sind handgeschriebene Lieferscheine, und nur 40 Prozent der Aufgabe lassen sich automatisieren.

- Gesparte Stunden: 2 × 12 × 4,33 × 0,4 = 41,6 Stunden im Monat.
- Ersparnis: 41,57 × 28 $ = 1.164 $, abzüglich 90 $ sind 1.074 $ im Monat.
- Amortisation: 7.000 ÷ 1.074 = 6,5 Monate.

Beide Fälle amortisieren sich innerhalb eines Jahres, und auf den Abstand zwischen ihnen kommt es an. Der automatisierbare Anteil ergibt sich aus Ihren Dokumenten, nicht aus dem Werkzeug, also [messen Sie den Prozess](/de/blog/measure-process-before-automation), bevor Sie die Umsetzung kalkulieren.

## Was das System nicht kann

Es liest. Es entscheidet nicht, ob eine Rechnung bezahlt werden soll, ob ein Preis fair ist oder ob eine Vertragsklausel annehmbar ist. Das bleibt bei dem, der unterschreibt.

Es kommt nicht mit einer garantierten Genauigkeit. Die Zahlen, die ein Anbieter veröffentlicht, wurden an den Dokumenten dieses Anbieters gemessen. Die einzige Zahl, die zählt, stammt aus einem Test mit Ihren eigenen.

![Stich von drei dicken, mit Band verschnürten Papierbündeln auf einem Regalbrett](./4.webp)

Es nimmt Ihnen keine gesetzlichen Pflichten ab. Dokumente enthalten personenbezogene und geschäftliche Daten, und viele müssen eine festgelegte Zahl von Jahren in ihrer ursprünglichen Form aufbewahrt werden. Wo die Dateien verarbeitet werden, wie lange ein Anbieter sie speichert und was Sie aufbewahren müssen, sind Fragen an die geltenden Regeln in Ihrem Land und an Ihren Steuerberater oder Anwalt.

## Eine Entscheidungsregel

- **Mehr als etwa 200 Dokumente im Monat von wenigen wiederkehrenden Arten:** ein starker Kandidat. Rechnen Sie die Amortisation durch.
- **Weniger als 30 im Monat:** Bleiben Sie bei der Handarbeit. Die Umsetzung holt ihre Kosten nicht wieder herein.
- **Jedes Dokument anders, etwa einmalige Verträge:** Nutzen Sie KI als Lesehilfe für einen Menschen, nicht als automatischen Ablauf.

Vor jeder Umsetzung würde ich einen Test mit 50 echten Dokumenten machen, die schlechtesten eingeschlossen. Zählen Sie Feld für Feld, wie viele Werte richtig herauskamen. Wenn die wichtigen Felder bei mehr als 1 von 10 Dokumenten falsch sind, nachdem Sie die Scanqualität in Ordnung gebracht haben, beschränken Sie den Umfang auf die Dokumentarten, die funktionieren.

## Häufige Fragen

### Wie genau ist KI-Dokumentenverarbeitung?

Das hängt mehr von den Dokumenten ab als vom Werkzeug. Saubere getippte Rechnungen werden mit wenigen Fehlern gelesen, Handschrift oder schlechte Scans mit deutlich mehr. Beurteilen Sie ein System nach den Fehlern, die nach Validierung und Prüfung übrig bleiben, gemessen an einer Stichprobe Ihrer eigenen Dokumente.

### Was ist der Unterschied zwischen OCR und KI-Dokumentenverarbeitung?

OCR macht aus dem Bild einer Seite Text. Dokumentenverarbeitung geht weiter: Sie erkennt, welches Textstück die Rechnungsnummer oder der Gesamtbetrag ist, prüft die Werte anhand von Regeln und schickt sie an Ihre Buchhaltung.

### Kann KI handschriftliche Dokumente lesen?

Teilweise. Saubere Druckbuchstaben in einem Formular werden oft gut genug gelesen, um brauchbar zu sein, während Schreibschrift und Ziffern, die in kleine Kästchen gequetscht sind, mit niedriger Konfidenz zurückkommen. Planen Sie für jedes handschriftliche Feld, auf das es ankommt, eine Prüfung durch einen Menschen ein.

### Ist es sicher, Firmendokumente an einen KI-Dienst zu schicken?

Das hängt von den Bedingungen des Anbieters ab: wo die Daten verarbeitet werden, wie lange sie gespeichert bleiben und ob sie zum Training von Modellen verwendet werden. Lesen Sie die Bedingungen zur Datenverarbeitung vor dem ersten Upload, und lassen Sie sich fachlich beraten, wenn die Dokumente regulierte Daten enthalten.

## Der nächste Schritt

Im [Lab](/de/lab) finden Sie die Demo eines Dokumentenlesers: ein schneller Weg, die Idee bei der Arbeit zu sehen, bevor Sie einen Test mit Ihren eigenen Dateien machen.
