---
title: "KI für HR-Dokumente: wo ein Mensch noch prüfen muss"
description: "HR-Dokumente zwischen KI und Mensch aufteilen: was ein System entwirft und berechnet, welche drei Dinge ein Mensch prüft und wie Sie die Prüfung einbauen."
date: 2026-10-06
tags: [Dokumente, Automatisierung]
keywords: ["KI für HR-Dokumente", "Personaldokumente automatisieren", "KI-Assistent für die Personalabteilung", "Arbeitsvertrag mit KI erstellen", "KI-Assistent Arbeitsrecht"]
cover: ./cover.webp
coverAlt: "Stich einer Registratur mit hohen Fächerregalen, einer Leiter und einem Schreiber"
---

Der Papierkram im Personalwesen ist Routine und zugleich reguliert: dieselben Verträge, Anordnungen und Mitteilungen, jede mit einem Datum oder einer Klausel, bei der ein Fehler teuer wird. KI kann das meiste davon vorbereiten, und drei Dinge muss weiterhin ein Mensch prüfen. Dieser Artikel zeigt, welche drei das sind und wie Sie die Prüfung so in den Prozess einbauen, dass sie nicht vom Gedächtnis eines Einzelnen abhängt.

## Ein guter Kandidat mit einem juristischen Haken

Die meisten HR-Dokumente sind gleich aufgebaut. Es gibt eine Vorlage, einen Satz Fakten über eine Person und eine Regel aus dem Arbeitsrecht oder aus einer internen Richtlinie. Ein Arbeitsvertrag, eine Urlaubsanordnung, eine Mitteilung über geänderte Arbeitsbedingungen: Jedes davon ist ein Formular, gefüllt mit Namen, Datumsangaben, Beträgen und ein oder zwei Klauseln, die nach einer Regel gewählt werden.

Das macht die Arbeit zu einem guten Kandidaten für die Automatisierung. Sie fällt häufig an, sie folgt Regeln, und die Eingaben liegen schon in einem HR-System oder in einer Tabelle.

Riskant ist sie auch, aus zwei Gründen. Die Dokumente sind rechtlich verbindlich, also kann ein falsches Datum oder eine fehlende Klausel in einem Streit oder einem Bußgeld enden. Und das Recht ändert sich, also kann ein Dokument, das im Frühjahr richtig war, im Herbst falsch sein.

Der Ausweg ist, die Arbeit zu teilen. Die Maschine bereitet vor, und ein Mensch prüft und unterschreibt.

## Drei Aufgaben, die KI gut erledigt

**Entwürfe aus Vorlage und Daten.** Mit einer Vorlage und den Fakten füllt ein KI-System das Dokument aus, wählt die Klausel, die zum Fall passt, und hält die Formulierungen über Hunderte von Dateien hinweg einheitlich. Es übernimmt das Abschreiben, das sonst ein Mensch von Hand erledigen würde, und es überspringt an einem Freitagnachmittag kein Feld.

**Antworten mit Quellenangabe.** Ein Personalsachbearbeiter stellt eine Frage in einfachen Worten: wie lange vorher eine Änderung des Dienstplans angekündigt werden muss oder ob eine bestimmte Zulage gilt. Ein gut gebauter Assistent sucht zuerst in einer Vorschriftensammlung nach den passenden Stellen, schreibt dann die Antwort aus diesen Stellen und zeigt, welchen Artikel er verwendet hat. Dieser Ansatz heißt RAG, Retrieval-Augmented Generation, und ich habe ihn in [RAG, Fine-Tuning oder ein langer Prompt](/de/blog/rag-vs-fine-tuning) mit den Alternativen verglichen.

Auf die Quellenangabe kommt es an. Eine Antwort ohne Quelle muss von Grund auf neu recherchiert werden. Eine Antwort mit Quelle muss man nur aufschlagen und lesen.

![Stich einer eisernen Briefkopierpresse mit Spindelgriff und einem Stapel Papier](./1.webp)

**Rechner.** Urlaubstage, Ankündigungsfristen, Dienstjahre und Stichtage sind Arithmetik mit festen Regeln. Das gehört in gewöhnlichen Code, der jedes Mal gleich rechnet, und das Sprachmodell sollte nicht zählen. Ein Modell, das Arbeitstage zählen soll, liefert immer eine selbstsichere Zahl, und Selbstsicherheit ist kein Kalender. Seine Aufgabe ist, die Eingaben in normaler Sprache einzusammeln und das Ergebnis zu erklären.

Diese drei Aufgaben sind der Kern von [КадроВед AI](/de/work/kadroved), einem HR-Assistenten, den ich für Arbeitsrecht und Personalverwaltung in Belarus gebaut habe. Er antwortet auf Grundlage der Vorschriften, hat Rechner und erzeugt Dokumente, vorn ein Telegram-Bot, dahinter ein Admin-Panel.

Achten Sie darauf, was die drei Aufgaben gemeinsam haben. Das System bereitet etwas vor, und ein Mensch liest es, bevor es zählt. Keine der drei ist eine Entscheidung.

## Drei Dinge, die weiterhin ein Mensch prüfen muss

**Die Fakten des Falls.** Das System weiß nur, was man ihm gesagt hat. Steht in der Anfrage „befristeter Vertrag“ und die tatsächliche Vereinbarung ist eine andere, dann ist der Entwurf ein korrektes Dokument für die falsche Situation. Die erste Frage des Prüfers lautet, ob das Dokument beschreibt, was tatsächlich passiert ist. Ob sich der Text gut liest, kommt an zweiter Stelle.

**Datumsangaben.** An ihnen hängt im Personalwesen das meiste rechtliche Gewicht: der Tag, an dem ein Vertrag beginnt, der Tag, an dem eine Mitteilung übergeben wurde, der Tag, an dem eine Frist abläuft. Ein Datum, das am Anfang falsch eingetippt wurde, wandert in jedes folgende Dokument. Prüfen Sie jedes gegen seine Quelle, also den Antrag, die unterschriebene Mitteilung oder den Stundenzettel.

**Die aktuelle Fassung des Gesetzes.** Eine Vorschriftensammlung ist eine Momentaufnahme. Jemand muss sie aktuell halten, und der Prüfer muss sehen, aus welcher Fassung eine Antwort stammt. Zeigt die Quellenangabe den Artikel und das Datum seiner Fassung, dauert die Prüfung einen Augenblick. Zeigt sie nichts, sucht der Prüfer wieder von Hand.

![Stich einer Sanduhr neben einem mit Band zusammengebundenen Bündel Federkiele](./2.webp)

Bei keinem der drei geht es um Stil. KI-Entwürfe lesen sich meist gut, und das ist die Falle: Ein flüssiges Dokument mit einem falschen Datum sieht fertig aus. Ein menschlicher Prüfer, der sauberen Text sieht, neigt dazu, ihm zu vertrauen, also muss die Prüfung auf bestimmte Felder zeigen.

## Die Prüfung als Schritt im Prozess

Eine Prüfung, die davon abhängt, dass jemand an sie denkt, fällt in einer vollen Woche aus. Bauen Sie sie in den Ablauf ein, sodass ein Dokument ohne sie nicht endgültig werden kann.

1. **Sortieren Sie Dokumente nach Risiko.** Eine Arbeitsbescheinigung und eine Entlassungsanordnung brauchen nicht dieselbe Aufmerksamkeit. Geben Sie jeder Dokumentart eine Prüfstufe, wie in der Tabelle unten.
2. **Zeigen Sie die Quellen neben dem Entwurf.** Der Prüfer sieht die verwendeten Fakten, die Vorlage und den zitierten Artikel mit Datum, alles auf einem Bildschirm.
3. **Schreiben Sie für jede Dokumentart eine kurze Checkliste.** Drei bis fünf Zeilen, die die zu vergleichenden Felder nennen, etwa den Beginn gegen den Antrag.
4. **Halten Sie die Freigabe fest.** Ein Name und eine Uhrzeit auf jedem Dokument. Ein Entwurf ohne beides bleibt ein Entwurf.
5. **Bewahren Sie die Korrekturen auf.** Jede Änderung eines Prüfers ist ein Signal, dass die Vorlage, die Datenquelle oder die Sammlung nachgebessert werden muss.
6. **Benennen Sie einen Verantwortlichen für die Vorschriftensammlung.** Eine Person, mit einem Zeitplan für Aktualisierungen und einem Vermerk, was sich geändert hat.

| Dokument | Was die KI vorbereitet | Was ein Mensch prüft | Prüfstufe |
|---|---|---|---|
| Arbeitsbescheinigung | Den vollständigen Text aus den HR-Daten | Name, Position, Datumsangaben | Kurzer Blick |
| Urlaubsanordnung | Die Anordnung, mit der Zahl der Tage aus dem Rechner | Datumsangaben gegen den Antrag, verbleibende Tage | Kurzer Blick |
| Arbeitsvertrag | Einen Entwurf aus der Vorlage mit passenden Klauseln | Vertragsart, Vergütung, Beginn, besondere Bedingungen | Vollständig lesen |
| Mitteilung über geänderte Bedingungen | Einen Entwurf mit berechneter Ankündigungsfrist | Den Grund, das Übergabedatum, die Frist | Vollständig lesen |
| Entlassungs- oder Disziplinaranordnung | Einen Entwurf und die zitierten Artikel | Alles, mit einem Anwalt, wenn der Fall strittig ist | Vollständig lesen und eine zweite Person |

Die Tabelle ist ein Beispiel, und die richtigen Stufen hängen von Ihrem Land und Ihrem Unternehmen ab. Das Prinzip gilt überall: Je mehr ein Fehler kostet, desto mehr vom Dokument liest ein Mensch.

![Stich eines Messingpetschafts und einer Stange Siegellack neben einem versiegelten Brief](./3.webp)

Das ist dieselbe Teilung, die ich in [der 60-80-Prozent-Regel](/de/blog/human-in-the-loop) beschrieben habe. Das System übernimmt den regelbasierten Anteil, und Prüfung und Sonderfälle bleiben bei den Menschen.

Legen Sie die Prüfung dorthin, wo das HR-Team ohnehin arbeitet. Landen Entwürfe in einem separaten Werkzeug, das niemand öffnet, wird die Prüfung zur zweiten Aufgabe und wird aufgeschoben. Ein Entwurf, der im HR-System oder im Team-Chat erscheint, mit den Quellen und einem Freigabe-Knopf daneben, wird geprüft.

## Ein Beispiel mit erfundenen Zahlen

Nehmen Sie ein Unternehmen mit 2 Personalsachbearbeitern. Jeder verbringt 10 Stunden pro Woche mit Routinedokumenten, ihre Zeit kostet 30 $ pro Stunde, und ein Probelauf mit echten Dokumenten zeigt, dass ein System 60 Prozent der Arbeit vorbereiten kann. Die Formel stammt aus [So berechnen Sie die Amortisation einer Automatisierung](/de/blog/automation-payback).

- Gesparte Stunden: 2 × 10 × 4,33 × 0,6 = 52 Stunden im Monat.
- Ersparnis: 51,96 × 30 $ = 1.559 $ im Monat.
- Laufende Kosten für KI-Nutzung, Hosting und Aktualisierung der Sammlung: 150 $ im Monat, es bleiben 1.409 $.
- Ein System für 6.000 $ macht sich in 6.000 $ ÷ 1.409 $ = 4,3 Monaten bezahlt.

Nun zur Prüfung. Angenommen, das Team erstellt 120 Dokumente im Monat: 90 mit einem kurzen Blick von 2 Minuten und 30 mit vollständigem Lesen von 10 Minuten. Das sind 90 × 2 + 30 × 10 = 480 Minuten, also 8 Stunden im Monat.

Diese 8 Stunden stecken schon in dem Anteil, der bei den Menschen bleibt. Die 40 Prozent, die nicht automatisiert wurden, sind 2 × 10 × 4,33 × 0,4 = 35 Stunden im Monat, die Prüfung nimmt also etwa ein Viertel davon. Der Rest geht an ungewöhnliche Fälle, Unterschriften und Gespräche mit Mitarbeitern.

Die zweite Rechnung zeigt: Prüfung hat einen Preis, und Sie sollten ihn vor der Umsetzung einrechnen. Würde die Prüfung 30 Stunden im Monat dauern, würde die Ersparnis schrumpfen und die Amortisation sich in die Länge ziehen.

## Was KI hier nicht kann

Sie ist kein Anwalt, und was sie liefert, ist keine Rechtsberatung. Dieser Artikel auch nicht. Arbeitsrecht ist von Land zu Land verschieden und ändert sich oft, prüfen Sie also die geltenden Regeln oder lassen Sie sich fachlich beraten, bevor Sie sich auf ein Dokument verlassen.

Sie kann nicht wissen, was ihr niemand gesagt hat. Eine mündliche Absprache, ein Konflikt hinter einer Entlassung, ein Versprechen aus dem Vorstellungsgespräch: Nichts davon steht in den Daten, und alles davon kann wichtig sein.

Sie bewältigt den Normalfall. Vorlagen decken die Fälle ab, die sich wiederholen. Ein Streit, ein ungewöhnlicher Vertrag oder eine Situation, die die Richtlinie nie vorgesehen hat, gehört vom ersten Schritt an zu einem Menschen, wie ich in [Prozesse, die ich nicht automatisieren würde](/de/blog/processes-not-to-automate) dargelegt habe.

![Stich einer Messinglupe auf einem Stapel geschlossener gebundener Mappen](./4.webp)

Sie soll Dokumente vorbereiten und Entscheidungen über Menschen den Führungskräften überlassen. Eine Anordnung zu entwerfen ist Vorbereitung. Zu entscheiden, wen man einstellt, befördert oder entlässt, ist etwas anderes, und der AI Act der EU führt KI für die Personalauswahl und für Entscheidungen über Beförderung oder Kündigung unter seinen [Hochrisiko-Anwendungen](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689) auf. Halten Sie das Werkzeug auf der Papierkram-Seite dieser Linie.

Sie kann sich nicht selbst aktuell halten. Eine Vorschriftensammlung ändert sich nur, wenn jemand den neuen Text einspielt, und eine Vorlage ändert sich nur, wenn jemand sie bearbeitet. Planen Sie jeden Monat Zeit für diese Pflege ein, sonst veraltet das System, ohne dass es jemand merkt.

Sie arbeitet außerdem mit personenbezogenen Daten. Mitarbeiterdaten sind sensibel, und die meisten Länder regeln, wo und wie sie verarbeitet werden. Bevor Sie ein HR-System mit einem KI-Dienst verbinden, klären Sie, wohin die Daten gehen, wer sie sehen kann und was Ihre lokalen Vorschriften verlangen.

## Eine Entscheidungsregel

Automatisieren Sie HR-Dokumente, wenn all das zutrifft:

- Dieselben Dokumentarten fallen jede Woche an.
- Es gibt freigegebene Vorlagen, und jemand ist für sie verantwortlich.
- Die Arbeit unterliegt dem Recht eines einzigen Landes.
- Eine qualifizierte Person hat Zeit für die Prüfung, und ihr Name steht auf der Freigabe.
- Die Amortisation nach der Formel liegt unter einem Jahr, Prüfzeit und laufende Kosten eingerechnet.

Warten Sie, wenn es nur um eine Handvoll Dokumente im Monat geht, wenn es noch keine Vorlagen gibt oder wenn die Arbeit überwiegend aus Streitfällen und Ausnahmen besteht. Im zweiten Fall bringen Sie zuerst die Vorlagen in Ordnung. Das allein verhindert Fehler, ganz ohne KI.

Wenn Sie dann anfangen, beginnen Sie mit der niedrigsten Prüfstufe: Bescheinigungen und Urlaubsanordnungen. Sie fallen häufig an, das Risiko ist klein, und das Team lernt, wie sich der Prüfschritt anfühlt, bevor je ein Vertrag hindurchgeht.

## Häufige Fragen

### Kann KI einen Arbeitsvertrag schreiben?

Sie kann einen aus Ihrer Vorlage und den Fakten entwerfen, die Sie ihr geben, und der Entwurf ist meist sauber. Eine qualifizierte Person muss trotzdem Vertragsart, Vergütung, Datumsangaben und besondere Bedingungen bestätigen, bevor jemand unterschreibt. Behandeln Sie den Entwurf als Vorbereitung, nicht als Rechtsberatung.

### Kann KI einen Personalsachbearbeiter ersetzen?

Nein. Sie übernimmt das Abschreiben und den ersten Entwurf. Das Urteil bleibt beim Sachbearbeiter: die Fakten, die Ausnahmen, das Gespräch mit dem Mitarbeiter und die Unterschrift.

### Woher weiß ich, dass die Antwort auf dem geltenden Recht beruht?

Verlangen Sie vom System, zu jeder Antwort den Artikel und das Datum seiner Fassung zu zeigen. Machen Sie dann eine Person dafür verantwortlich, die Vorschriftensammlung nach Zeitplan zu aktualisieren. Behandeln Sie eine Antwort, die ihre Quelle nicht zeigen kann, als Hinweis, weiter zu recherchieren.

### Ist es sicher, Mitarbeiterdaten in ein KI-Werkzeug zu geben?

Das hängt davon ab, wohin die Daten gehen und wer sie sehen kann. Lesen Sie die Bedingungen des Anbieters, klären Sie, wo die Daten gespeichert werden, und geben Sie nur die Felder weiter, die ein Dokument braucht. Wenn Sie unsicher sind, was die Vorschriften Ihres Landes verlangen, lassen Sie sich fachlich beraten.

Ob sich die Automatisierung Ihrer eigenen HR-Dokumente lohnt, sehen Sie, wenn Sie Ihre Stunden in den [Amortisationsrechner](/de/lab#roi) eintragen.
