---
title: "Was KI-Automatisierung wirklich kostet: Aufbau, Betrieb, Wartung"
description: "Das ganze Budget einer KI-Automatisierung: Bestandsaufnahme, Umsetzung, Integrationen, Modellnutzung, Hosting, Überwachung und Wartung. Mit Rechenbeispiel."
date: 2026-05-05
tags: [Automatisierung, ROI]
keywords: ["Kosten KI-Automatisierung", "was kostet KI-Automatisierung", "laufende Kosten KI", "Token-Kosten LLM", "Wartungskosten Automatisierung", "Budget für Automatisierung"]
cover: ./cover.webp
coverAlt: "Stich einer Dampflokomotive, die an einem kleinen Depot Wasser und Kohle aufnimmt"
---

Die einfache Amortisationsformel fragt nach einer einzigen Kostenposition: dem Preis der Umsetzung. Eine laufende Automatisierung hat mehrere weitere, manche zahlt man einmal, manche jeden Monat, und die monatlichen entscheiden, ob die Ersparnis echt ist. Dieser Artikel listet sie auf, erklärt, wie KI-Nutzung bepreist wird, und rechnet ein vollständiges Budget für einen Prozess durch.

## Zwei Arten von Kosten

Denken Sie an einen Lieferwagen. Der Kaufpreis ist eine Zahl, und Kraftstoff, Versicherung und Wartung sind ein zweiter Block, der nie aufhört. Bei einer Automatisierung ist es genauso: Es gibt das, was Sie für die Anschaffung zahlen, und das, was Sie zahlen, damit sie weiterläuft.

| Kosten | Wann | Wovon sie abhängen |
| --- | --- | --- |
| Bestandsaufnahme | Einmalig | Wie gut der Prozess bereits verstanden ist |
| Umsetzung | Einmalig | Die Zahl der Schritte und Ausnahmen |
| Integrationen | Einmalig, danach Pflege | Die Zahl der berührten Systeme |
| Tests und Schulung | Einmalig | Die Stunden Ihres eigenen Teams |
| Modellnutzung | Monatlich | Menge und Länge der Dokumente |
| Hosting und Plattform | Monatlich | Weitgehend fix |
| Überwachung | Monatlich | Die Stunden eines Mitarbeiters |
| Wartung und Änderungen | Monatlich | Wie oft sich Ihr Geschäft ändert |

Die [Amortisationsformel mit vier Zahlen](/de/blog/automation-payback) nutzt nur die zweite Zeile. Für einen ersten Blick reicht das. Bevor Sie etwas unterschreiben, füllen Sie die anderen sieben aus.

## Die Bestandsaufnahme vor der Umsetzung

Bei der Bestandsaufnahme finden Sie heraus, wie der Prozess wirklich läuft: wer was tut, wie oft, und wo sich die Ausnahmen verstecken. Den Teil mit dem Messen habe ich im Artikel darüber behandelt, [wie Sie einen Prozess messen, bevor Sie ihn automatisieren](/de/blog/measure-process-before-automation).

Sie hat einen Preis, auch wenn niemand eine Rechnung dafür stellt. Ihre Leute verbringen Stunden damit, ihre Arbeit zu erklären und Beispiele herauszusuchen. Wenn ein Externer den Prozess aufnimmt, kommt ein Honorar dazu. Mein eigenes AI Business Audit, zu finden auf [der Leistungsseite](/de/services), kostet 950 $ und dauert 1 bis 2 Wochen.

Wer die Bestandsaufnahme überspringt, spart die Kosten nicht. Er verschiebt sie in die Umsetzung, wo dieselben Fragen als Änderungswünsche wieder auftauchen, zu einem höheren Preis.

## Die Umsetzung und die Integrationen

Die Umsetzung ist die Zahl, nach der alle fragen, und für einen einzelnen Prozess sollte sie ein Festpreis sein, vereinbart vor Beginn der Arbeit.

Am stärksten bewegen diesen Preis die Integrationen. Eine Integration ist eine Verbindung zwischen der Automatisierung und einem Ihrer Systeme: dem Postfach, dem CRM, der Buchhaltungssoftware, einer gemeinsam genutzten Tabelle. Jedes davon muss erreicht, gelesen, beschrieben und getestet werden.

![Stich zweier Eisenrohre, verbunden durch einen verschraubten Flansch mit Handrad](./1.webp)

Systeme mit einer API, einer Tür, die Software anderer Software anbietet, lassen sich günstig anbinden. Alte Desktop-Programme und Portale, durch die sich nur ein Mensch klicken kann, sind teuer. Zählen Sie also die Systeme, bevor Sie ein Angebot anfragen. Ein Prozess, der 2 Systeme berührt, und einer, der 5 berührt, sind verschiedene Projekte, auch wenn die Schritte gleich aussehen.

Jede Integration ist außerdem ein künftiger Wartungsposten. Wenn der andere Anbieter sein System ändert, ist es Ihre Verbindung, die bricht.

## Modellnutzung und Token-Preise

Das KI-Modell ist gemietet, und die Miete läuft über einen Zähler. Die Einheit ist das Token, ein Stück eines Wortes. Die Faustregel von OpenAI für Englisch lautet: [Ein Token ist etwa drei Viertel eines Wortes](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them), 100 Tokens sind also ungefähr 75 Wörter.

Anbieter wie [OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) und [Google](https://ai.google.dev/gemini-api/docs/pricing) veröffentlichen Preise pro Million Tokens. Drei Dinge an diesen Preislisten zählen für ein Budget.

- **Eingabe und Ausgabe haben getrennte Preise.** Eingabe ist alles, was Sie senden: die Anweisungen und das Dokument. Ausgabe ist das, was das Modell zurückschreibt, und sie kostet pro Token ein Mehrfaches.
- **Modelle gibt es in verschiedenen Größen.** Die kleineren kosten einen Bruchteil der größten, und viele Routineaufgaben brauchen das größte nicht.
- **Es gibt Rabatte.** Arbeit, die warten kann, kostet über die Stapelverarbeitung oft etwa die Hälfte, und Text, der sich in jeder Anfrage wiederholt, etwa die Anweisungen, kann zu einem reduzierten Cache-Tarif abgerechnet werden.

Aktuelle Preise nenne ich nicht, weil sie sich ändern. Lesen Sie die Preisliste an dem Tag, an dem Sie das Budget aufstellen, und notieren Sie das Datum neben allem, was Sie daraus übernehmen.

## Die monatliche Nutzung schätzen

Um die Rechnung zu schätzen, brauchen Sie keinen Entwickler. Sie brauchen eine Stichprobe und eine Multiplikation.

1. Zählen Sie die Einheiten pro Monat: Dokumente, E-Mails oder Bestellungen.
2. Lassen Sie 20 echte durch das Modell laufen und lesen Sie die Token-Zahlen im Nutzungsbericht des Anbieters ab: Eingabe und Ausgabe pro Einheit.
3. Rechnen Sie Einheiten × Tokens pro Einheit ÷ 1.000.000 × Preis pro Million. Tun Sie das getrennt für Eingabe und Ausgabe.
4. Schlagen Sie 30 Prozent für Wiederholungsversuche, längere Dokumente und Wachstum auf.

Zwei Details werden oft übersehen. Das erste: Die Anweisungen werden mit jeder einzelnen Einheit mitgeschickt, ein langer Prompt wird also tausendfach bezahlt.

![Stich eines Gaszählers aus Messing mit leeren Zifferblättern und einer aufgerollten Zuleitung](./2.webp)

Das zweite: Das Verhältnis von drei Vierteln gilt für englischen Text. Andere Sprachen und unsaubere Scans können für dieselbe Seite mehr Tokens ergeben, ein Grund mehr, zu messen und nicht zu raten.

## Hosting, Überwachung und Wartung

**Hosting** ist der Ort, an dem die Automatisierung läuft. Das ist entweder ein Abonnement bei einer Automatisierungsplattform oder ein kleiner Server, und es ist meist der berechenbarste Posten. Die Plattformen habe ich in [n8n, Make oder Zapier](/de/blog/n8n-vs-make-vs-zapier) verglichen.

**Überwachung** ist der Posten, den die meisten Budgets vergessen. Automatisierungen fallen leise aus: Ein Lieferant ändert das Layout einer E-Mail, ein Passwort läuft ab, ein Feld wird umbenannt. Jemand muss die Warnung sehen und die Warteschlange der Fälle abarbeiten, mit denen das System nicht zurechtkam. Dieser Jemand hat einen Stundensatz.

**Wartung** ist die Arbeit, das System am Leben zu halten, während sich die Welt darum herum bewegt. Anbieter stellen alte Modellversionen ein, und der Nachfolger muss vor dem Wechsel an Ihren Dokumenten getestet werden. Angebundene Systeme bekommen Updates. Als Faustregel plane ich 15 bis 20 Prozent des Umsetzungspreises pro Jahr ein.

## Änderungswünsche und Schulung

Ihr Geschäft bleibt für die Automatisierung nicht stehen. Ein neuer Dokumenttyp, ein neuer Lieferant oder eine neue Freigaberegel bedeuten jeweils ein kleines Stück Zusatzarbeit. Ich lege für Änderungen etwa 10 Prozent des Umsetzungspreises pro Jahr zurück, und einem Budget, in dem in dieser Zeile nichts steht, würde ich misstrauen.

Schulung wird in Stunden bezahlt. Die Leute, die die Aufgabe früher erledigt haben, prüfen jetzt die Ergebnisse des Systems und kümmern sich um die Ausnahmen, und diese neue Arbeit müssen sie lernen. Um den Anteil, der bei ihnen bleibt, geht es in [der 60–80-Prozent-Regel](/de/blog/human-in-the-loop).

![Stich einer Ölkanne, eines Schraubenschlüssels und eines gefalteten Lappens auf einer Werkbank](./3.webp)

Zählen Sie diese Kontrollzeit nicht doppelt. Die Amortisationsformel lässt ohnehin 20 bis 40 Prozent der Stunden bei den Mitarbeitern. Sie steckt also schon in der Ersparnis und kommt nicht zu den Kosten hinzu.

## Ein durchgerechnetes Budget mit erfundenen Zahlen

Nehmen Sie das Beispiel aus dem Artikel zur Amortisation. Drei Mitarbeiter verbringen jeweils 10 Stunden pro Woche damit, Bestellungen aus E-Mails in ein CRM zu übertragen, ihre Zeit kostet 25 $ pro Stunde, und 70 Prozent lassen sich automatisieren. Die Ersparnis beträgt 3 × 10 × 4,33 × 0,7 × 25 $ = 2.273 $ im Monat. Bei einer Umsetzung für 6.000 $ liegt die einfache Amortisationszeit bei 2,6 Monaten.

Nun die vollständigen einmaligen Kosten.

| Einmaliger Posten | Betrag |
| --- | --- |
| Bestandsaufnahme | 950 $ |
| Umsetzung | 6.000 $ |
| Eine zusätzliche Integration mit dem Buchhaltungssystem | 1.200 $ |
| Tests und Schulung: 24 Mitarbeiterstunden × 25 $ | 600 $ |
| **Gesamt** | **8.750 $** |

Für die Modellnutzung: Angenommen, es sind 2.000 Bestellungen im Monat, und die Stichprobe zeigt 2.500 Eingabe-Tokens und 500 Ausgabe-Tokens pro Bestellung. Bei einem erfundenen Preis von 3 $ pro Million Eingabe-Tokens und 15 $ pro Million Ausgabe-Tokens kostet die Eingabe 5 Millionen Tokens × 3 $ = 15 $ und die Ausgabe 1 Million Tokens × 15 $ = 15 $. Mit 30 Prozent Aufschlag werden aus 30 $ dann 39 $.

| Monatlicher Posten | Betrag |
| --- | --- |
| Modellnutzung | 39 $ |
| Plattform und Hosting | 50 $ |
| Überwachung: 1,5 Stunden pro Woche × 4,33 × 25 $ | 162 $ |
| Wartung: 15 % von 6.000 $ ÷ 12 | 75 $ |
| Änderungen: 10 % von 6.000 $ ÷ 12 | 50 $ |
| **Gesamt** | **376 $** |

Die Nettoersparnis beträgt 2.273 $ − 376 $ = 1.897 $ im Monat, und die Amortisationszeit 8.750 $ ÷ 1.897 $ = 4,6 Monate. Das ist fast das Doppelte der einfachen Antwort, und das Projekt ist immer noch ein guter Kandidat.

Zwei Dinge fallen auf. Die Modellnutzung, der Posten, um den sich die meisten sorgen, ist der kleinste. Der Mensch, der das System im Auge behält, ist der größte.

Machen Sie den Prozess nun kleiner: 1 Mitarbeiter statt 3. Die Ersparnis sinkt auf 758 $ im Monat, während sich die laufenden Kosten kaum bewegen, weil nur die Modellnutzung der Menge folgt. Selbst bei denselben 376 $ beträgt die Nettoersparnis 382 $ und die Amortisationszeit 8.750 $ ÷ 382 $ = 23 Monate. Dieselbe Umsetzung ist von einem leichten Ja zu einem zweifelhaften geworden.

## Laufende Kosten im Blick

Laufende Kosten wachsen, wenn niemand hinsieht. Vier Gewohnheiten halten sie sichtbar.

- **Eine Zeile pro Automatisierung** in der Monatsabrechnung, kein Anteil an einer allgemeinen Softwarerechnung.
- **Ein eigener Schlüssel pro Automatisierung.** Ein Schlüssel ist das Passwort, mit dem sich Ihr System beim Modellanbieter anmeldet. Mit einem Schlüssel pro Prozess teilt der Nutzungsbericht des Anbieters die Rechnung für Sie auf.
- **Ein Ausgabenlimit oder eine Warnung** in der Konsole des Anbieters, sofern es das gibt, etwas über der Schätzung angesetzt.
- **Kosten pro Einheit.** Teilen Sie die laufenden Kosten des Monats durch die verarbeiteten Einheiten. Im Beispiel sind 376 $ ÷ 2.000 Bestellungen etwa 0,19 $ pro Bestellung.

Diese letzte Zahl ist die, die Sie über die Zeit beobachten sollten.

![Stich eines gläsernen Wasserstandsanzeigers an einem Kessel, daneben eine Handlaterne](./4.webp)

Steigen die Kosten pro Einheit bei gleichbleibender Menge, hat sich etwas geändert: ein längerer Prompt, mehr Wiederholungsversuche oder ein größeres Modell, als die Aufgabe braucht.

## Was ein Budget nicht vorhersagen kann

Ein Budget ist eine Schätzung aus der Zeit, bevor das System echter Arbeit begegnet ist. Anbieter ändern Preise, in beide Richtungen. Die Menge wächst oder schrumpft. Die Genauigkeit kann nachlassen, wenn die eingehenden Dokumente ihre Form ändern, und die Kosten eines einzigen Fehlers, der durchrutscht, etwa einer falschen Rechnung an einen Kunden, stehen in keiner Tabelle.

Behandeln Sie die Zahlen also als ersten Entwurf. Ersetzen Sie nach 3 Monaten echtem Betrieb jede Schätzung durch die tatsächliche Zahl und rechnen Sie die Amortisation neu.

## Eine Entscheidungsregel

Ziehen Sie die monatlichen laufenden Kosten von der Ersparnis ab, bevor Sie teilen. Liegt die Netto-Amortisationszeit unter einem Jahr, ist der Prozess ein guter Kandidat. Liegt sie über zwei Jahren, automatisieren Sie zuerst etwas anderes.

Ich füge zwei eigene Prüfungen hinzu. Fressen die laufenden Kosten mehr als etwa ein Drittel der Bruttoersparnis, ist der Prozess zu klein oder die Konstruktion zu schwer. Und wenn sich niemand benennen lässt, der das System im Auge behält, bauen Sie es noch nicht.

## Häufige Fragen

### Was kostet KI-Automatisierung für ein kleines Unternehmen?

Rechnen Sie für einen Prozess mit einmaligen Kosten für Bestandsaufnahme, Umsetzung und Integrationen, dazu mit monatlichen Kosten für den Betrieb. Mein Automation Sprint, der einen Prozess von Anfang bis Ende abdeckt, beginnt bei 3.500 $. Die monatliche Seite hängt von der Menge ab und davon, wer das System überwacht, und das durchgerechnete Budget oben zeigt, wie Sie sie schätzen.

### Was sind Tokens bei KI-Preisen?

Tokens sind die Textstücke, die ein Modell liest und schreibt, jedes ungefähr drei Viertel eines englischen Wortes. Die Anbieter rechnen pro Million Tokens ab, mit einem Preis für das, was Sie senden, und einem höheren für das, was das Modell zurückschreibt.

### Ist das KI-Modell der größte laufende Kostenposten?

Oft nicht. Im durchgerechneten Budget oben ist es der kleinste Posten, und die Stunden des Menschen, der das System überwacht, kosten viermal so viel. Zum Hauptposten wird das Modell bei großen Mengen oder wenn mit jeder Anfrage sehr lange Dokumente mitgeschickt werden.

### Wie viel sollte ich für die Wartung einplanen?

Meine Faustregel sind 15 bis 20 Prozent des Umsetzungspreises pro Jahr, dazu etwa 10 Prozent für Änderungen und ein bis zwei Stunden pro Woche, in denen jemand ein Auge darauf hat.

Rechnen Sie die Bruttoersparnis im [Amortisationsrechner](/de/lab#roi) aus, und ziehen Sie dann Ihre monatlichen laufenden Kosten ab, bevor Sie dem Ergebnis trauen.
