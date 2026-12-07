---
title: "KI-Modell für eine Aufgabe wählen: Kosten, Tempo und Qualität"
description: "Wählen Sie ein KI-Modell mit einem Testset aus eigenen Fällen: Qualität, Tempo und Kosten pro Aufgabe messen und sehen, wann ein kleineres Modell reicht."
date: 2026-08-05
tags: [KI, Tools]
keywords: ["KI-Modell auswählen", "welches KI-Modell für Unternehmen", "KI-Modelle im Vergleich", "LLM Vergleich Kosten und Qualität", "bestes KI-Modell für eine Aufgabe", "KI-Modell testen"]
cover: ./cover.webp
coverAlt: "Stich eines Stallhofs mit einem Zugpferd und einem kleinen Pony neben zwei Karren"
---

Mehrmals im Jahr erscheinen neue KI-Modelle, und jedes führt irgendeine Rangliste an. Eine Rangliste sagt Ihnen nicht, welches Modell Ihre Rechnungen richtig liest, und das zu einem Preis, der sich rechnet. Dieser Artikel beschreibt eine Methode, die das kann: ein kleines Testset aus Ihren eigenen Fällen und drei Zahlen für jedes Modell.

## Tokens und Kontext in einfachen Worten

Zwei Begriffe stehen in jeder Preisliste, deshalb kommen sie zuerst.

Ein Token ist die Einheit, in der ein Modell liest und schreibt. Es ist ein Stück eines Wortes: Nach der Faustregel von OpenAI entspricht [ein Token etwa 4 Zeichen](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them) oder drei Vierteln eines englischen Wortes. Ein Brief von einer Seite hat ein paar Hundert Tokens.

Die Anbieter rechnen pro Million Tokens ab, mit einem Preis für das, was das Modell liest (die Eingabe), und einem höheren für das, was es schreibt (die Ausgabe). Die Preislisten von [OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) und [Google](https://ai.google.dev/gemini-api/docs/pricing) sind alle so aufgebaut. Während ich das schreibe, kostet das größte Modell eines Anbieters pro Token oft 10-mal mehr als das kleinste, manchmal noch weit mehr.

Der Kontext, auch Kontextfenster genannt, ist die Menge Text, die das Modell gleichzeitig im Blick behalten kann: Ihre Anweisungen, das Dokument, das bisherige Gespräch und seine eigene Antwort.

Denken Sie an einen Schreibtisch. Auf einen größeren Schreibtisch passen mehr Papiere. Aber der Schreibtisch wird nach jeder Anfrage abgeräumt, also muss für die nächste alles wieder ausgelegt werden, und Sie zahlen jedes Mal für jede Seite.

Daraus folgen zwei Dinge. Eine lange Eingabe kostet bei jedem Aufruf Geld, auch wenn die Antwort nur ein Wort ist. Und ein Modell erinnert sich nicht an Ihre früheren Anfragen, es sei denn, Ihre Software schickt sie noch einmal mit.

## Die Aufgabe und das Testset

Ranglisten ordnen Modelle nach allgemeinen Tests: Prüfungsfragen, Programmieraufgaben, Rätsel. Sie zeigen, welches Modell im Allgemeinen stark ist. Sie zeigen nicht, welches Modell einen schiefen Scan der Rechnung Ihres Lieferanten lesen kann, und dafür brauchen Sie einen eigenen Test.

Beginnen Sie mit der Aufgabe, aufgeschrieben in einem Satz mit Eingabe und Ausgabe. „Gib aus einer Lieferantenrechnung im PDF-Format den Namen des Lieferanten, die Rechnungsnummer, das Datum, den Gesamtbetrag und den Steuerbetrag zurück.“ Oder: „Gib zu einer Kunden-E-Mail eine von 6 Kategorien und die Bestellnummer zurück, falls es eine gibt.“ Wenn Sie diesen Satz nicht schreiben können, schreibt ihn kein Modell für Sie.

Sammeln Sie dann 20 bis 50 echte Fälle. Echt heißt: aus der Arbeit des letzten Monats genommen und nicht für den Test geschrieben. Nehmen Sie die hässlichen im wahren Verhältnis mit auf: den schräg eingelegten Scan, die E-Mail, die eine Antwort auf eine Antwort ist, das Dokument in einer zweiten Sprache.

![Stich eines Satzes abgestufter Messinggewichte in einem passgenauen Holzkasten](./1.webp)

Schreiben Sie zu jedem Fall die richtige Antwort auf. Das ist der langweilige Teil und zugleich der wertvolle, und machen muss ihn jemand, der die Arbeit kennt. Das Ergebnis nennen Ingenieure ein Evaluationsset, und es wird jedes Modell überleben, das Sie damit auswählen.

Legen Sie zuletzt fest, was „richtig“ heißt, bevor Sie sich ein einziges Ergebnis ansehen. Bei Feldern, die aus einem Dokument ausgelesen werden, muss jedes Feld exakt übereinstimmen. Bei einer Kategorie ist es dieselbe Kategorie. Für eine geschriebene Antwort nehmen Sie eine kurze Checkliste, die ein Mensch beurteilt: Sie beantwortet die Frage, sie erfindet nichts, der Ton stimmt.

Legen Sie gleichzeitig die Bestehensgrenze fest. Zum Beispiel: 95 Prozent der Fälle richtig, den Rest fängt ein Mensch bei der Prüfung ab. Mehr über diese Arbeitsteilung steht in meinem Artikel darüber, [was nach der Automatisierung beim Menschen bleibt](/de/blog/human-in-the-loop).

## Drei Zahlen für jedes Modell

Lassen Sie dieselben Fälle durch zwei Modelle eines Anbieters laufen: das größte und eines der kleineren. Geben Sie beiden dieselben Anweisungen. Halten Sie drei Zahlen fest.

| Zahl | Wie Sie sie messen | Was sie entscheidet |
|---|---|---|
| Qualität | Der Anteil der Testfälle, die nach Ihrer Regel richtig sind | Ob das Modell die Aufgabe überhaupt schafft |
| Tempo | Sekunden von der Anfrage bis zur vollständigen Antwort, im Normalfall und im schlechtesten Fall | Ob ein Mensch darauf warten kann |
| Kosten pro Aufgabe | Eingabe- und Ausgabe-Tokens eines typischen Falls, multipliziert mit der Preisliste | Ob Sie sich Ihre Menge leisten können |

Qualität kommt zuerst, denn eine schnelle, billige, falsche Antwort hat ihren eigenen Preis. Jemand muss sie finden und korrigieren. Beziffern Sie, was ein Fehler kostet, in Minuten Arbeitszeit mal Stundensatz, und der Vergleich wird zur Rechenaufgabe.

Tempo zählt, wenn ein Mensch wartet: ein Kunde im Chat, ein Mitarbeiter, der ein Formular ausfüllt. Bei Arbeit, die im Hintergrund läuft, machen 2 Sekunden oder 20 keinen Unterschied.

Die Kosten pro Aufgabe sind die kleinste der drei Zahlen und die, um die man sich am meisten sorgt. Multiplizieren Sie sie mit der Menge pro Monat, bevor Sie sich eine Meinung bilden. Bei 0,02 $ pro Dokument kosten 2.000 Dokumente 40 $ im Monat, und 2.000.000 kosten 40.000 $.

![Stich eines Vorschlaghammers und eines kleinen Goldschmiedehammers nebeneinander auf einer Werkbank](./2.webp)

Lesen Sie dann die Fehler und nicht nur das Ergebnis. Gehen Sie jeden Fall durch, den ein Modell falsch gelöst hat. Fehler häufen sich oft: alle Scans, alle langen E-Mails, ein Lieferant. Eine Häufung ist eine gute Nachricht, denn eine Häufung lässt sich mit einer Regel abfangen.

Die Auswertung ist einfach. Bestehen beide Modelle, nehmen Sie das kleinere. Besteht nur das große, nehmen Sie es und prüfen Sie, ob klarere Anweisungen und ein, zwei Beispiele das kleine über die Grenze heben.

Besteht keines, sehen Sie sich zuerst die Aufgabenbeschreibung und die Daten an. Ein drittes Modell wird eine vage Aufgabe kaum retten.

## Einfache Fälle an ein günstigeres Modell leiten

Routing heißt, jeden Fall an das günstigste Modell zu schicken, das ihn bewältigt. Eine Poststelle macht dasselbe, wenn sie gewöhnliche Briefe auf den einen Tisch legt und Einschreiben auf den anderen.

Es gibt zwei einfache Arten von Routing.

1. **Nach einer Regel, die sich prüfen lässt, bevor ein Modell läuft.** Die Art des Dokuments, seine Länge, seine Sprache, ob es ein Scan ist. Saubere PDFs gehen an das kleine Modell, Scans an das große.
2. **Per Eskalation.** Das kleine Modell antwortet zuerst. Eine Kontrolle entscheidet dann, ob die Antwort annehmbar ist: Alle Pflichtfelder sind vorhanden, der Gesamtbetrag entspricht der Summe der Positionen. Antworten, die durchfallen, gehen an das große Modell, und was dort durchfällt, geht an einen Menschen.

Routing bringt ein bewegliches Teil mehr. Zwei Fassungen der Anweisungen sind zu pflegen und zwei Modelle nach jeder Änderung zu testen. Es lohnt sich nur bei großen Mengen, und das Beispiel unten zeigt, wo die Grenze liegt.

![Stich eines Weichenhebels neben zwei auseinanderlaufenden Gleisen](./3.webp)

Wie das Lesen von Dokumenten insgesamt funktioniert und was mit den Fällen geschieht, die kein Modell richtig liest, beschreibe ich in meinem Artikel über [KI-Dokumentenverarbeitung](/de/blog/ai-document-processing).

## Ein Plan für Modell-Updates

Ein Modell ist eher ein Abonnement als ein Kauf, denn der Anbieter wird es ändern. Anbieter schalten ältere Modelle nach einem veröffentlichten Zeitplan ab: Sehen Sie sich die Abkündigungsseiten von [OpenAI](https://developers.openai.com/api/docs/deprecations) und [Anthropic](https://platform.claude.com/docs/en/about-claude/model-deprecations) an. Die Vorlaufzeit bemisst sich in Monaten, und nach dem Abschalttermin schlagen Anfragen an das alte Modell fehl.

Vier Gewohnheiten machen daraus einen Routinevorgang:

1. Halten Sie die genaue Modellversion in einer einzigen Einstellung fest, damit ein Wechsel eine Änderung ist und keine Suche durch den Code.
2. Behalten Sie das Testset und lassen Sie es bei jeder Änderung von Modell oder Anweisungen erneut laufen. Die 40 Fälle, mit denen Sie das Modell gewählt haben, schützen jetzt vor einem stillen Qualitätsverlust.
3. Tragen Sie die Abschalttermine des Anbieters in einen Kalender ein, mit einer Erinnerung 2 Monate vorher.
4. Bewahren Sie Anweisungen und Testfälle in einfachen Dateien auf, die an keinen Anbieter gebunden sind, damit sich das Modell eines zweiten Anbieters an einem Nachmittag ausprobieren lässt.

Ein neueres Modell ist bei Ihrer Aufgabe nicht automatisch besser. Es kann im Durchschnitt besser sein und bei Ihren Rechnungen schlechter, und mit dem Testset finden Sie das heraus.

## Ein Beispiel mit erfundenen Zahlen

Ein Unternehmen will Lieferantenrechnungen in seine Buchhaltung einlesen, 8 Felder pro Rechnung. Alle Preise und Ergebnisse unten sind erfunden.

Das Testset besteht aus 40 echten Rechnungen: 30 sauberen PDFs und 10 Scans. Ein Fall gilt nur dann als richtig, wenn alle 8 Felder stimmen.

| Messgröße | Großes Modell | Kleines Modell |
|---|---|---|
| Saubere PDFs richtig | 30 von 30 | 30 von 30 |
| Scans richtig | 9 von 10 | 4 von 10 |
| Insgesamt richtig | 39 von 40 (97,5 %) | 34 von 40 (85 %) |
| Sekunden pro Rechnung | 7 | 2 |
| Kosten pro Rechnung | 0,02 $ | 0,002 $ |

Das Unternehmen verarbeitet 2.000 Rechnungen im Monat, 500 davon sind Scans. Ein Fehler, der bei der Prüfung auffällt, kostet 5 Minuten eines Buchhalters zu 30 $ pro Stunde, also 2,50 $.

- **Alles groß.** Modell: 2.000 × 0,02 $ = 40 $. Fehler: 10 % von 500 Scans sind 50, und 50 × 2,50 $ = 125 $. Summe: 165 $.
- **Alles klein.** Modell: 2.000 × 0,002 $ = 4 $. Fehler: 60 % von 500 Scans sind 300, und 300 × 2,50 $ = 750 $. Summe: 754 $.
- **Mit Routing, PDFs an das kleine und Scans an das große.** Modell: 1.500 × 0,002 $ + 500 × 0,02 $ = 13 $. Fehler: 50 × 2,50 $ = 125 $. Summe: 138 $.

Das kleine Modell sieht 10-mal billiger aus und ist am Ende 4,6-mal teurer, weil Fehler mehr kosten als Tokens. Routing spart 165 $ − 138 $ = 27 $ im Monat, und davon lässt sich kein Router bezahlen. Bei dieser Menge lautet die Antwort: das große Modell für alles, und verbessern sollte man die Scans.

![Stich eines hölzernen Abakus mit zur Seite geschobenen Perlenreihen](./4.webp)

Jetzt nehmen Sie die Menge mal 100. Bei 200.000 Rechnungen im Monat liegt der Posten Modell bei 4.000 $, wenn alles an das große geht. Mit Routing sind es 150.000 × 0,002 $ + 50.000 × 0,02 $ = 1.300 $. Eine Ersparnis von 2.700 $ im Monat rechtfertigt das zusätzliche bewegliche Teil.

Das Tempo hat bei der Entscheidung keine Rolle gespielt. Rechnungen werden im Hintergrund verarbeitet, und niemand wartet auf sie.

## Was der Test Ihnen nicht sagen kann

Ein Test mit 40 Fällen ist ein grobes Instrument. Ein Fall sind 2,5 Prozentpunkte, also sind 95 Prozent und 97,5 Prozent dasselbe Ergebnis. Und 30 von 30 richtig beweist nicht, dass das Modell bei sauberen PDFs nie versagt. Es zeigt, dass Fehler zu selten sind, um in 30 Versuchen aufzutauchen, also zählen Sie die Fehler im echten Betrieb weiter.

Der Test deckt die Fälle ab, an die Sie gedacht haben, und die echte Arbeit bringt andere. Nehmen Sie jeden neuen Fehler in das Set auf, dann wird es jeden Monat nützlicher.

Er sagt nichts darüber, wohin Ihre Daten gehen. Ob Sie Kundendokumente an einen bestimmten Anbieter schicken dürfen und wo sie verarbeitet werden, regeln der Vertrag und das Datenschutzrecht. Prüfen Sie die aktuellen Regeln oder lassen Sie sich fachlich beraten, bevor das erste echte Dokument verschickt wird.

Er misst ein Modell zu einem Zeitpunkt. Antwortzeiten ändern sich mit der Auslastung, und Anbieter aktualisieren ihre Modelle, deshalb wird der Test aufbewahrt und wiederholt.

Er sagt auch nichts über ein Modell, das selbst handelt, also etwa E-Mails verschickt oder Datensätze ändert. Dafür braucht es eine andere Art von Test und engere Grenzen.

## Eine Entscheidungsregel

1. Lässt sich die Aufgabe nicht in einem Satz mit Eingabe und Ausgabe aufschreiben, halten Sie an und beschreiben Sie sie zuerst.
2. Erreicht kein Modell Ihre Bestehensgrenze, bringen Sie die Daten oder die Aufgabe in Ordnung, oder lassen Sie die Arbeit bei Menschen.
3. Besteht das kleine Modell, nehmen Sie es.
4. Besteht nur das große Modell und liegen die Modellkosten unter etwa 100 $ im Monat, nehmen Sie es und hören Sie auf zu optimieren. Ihre Zeit kostet mehr als der Unterschied.
5. Wartet ein Mensch auf die Antwort, legen Sie zuerst ein Zeitlimit fest, zum Beispiel 3 Sekunden, und wählen Sie unter den Modellen, die es einhalten.
6. Bauen Sie Routing erst ein, wenn die monatliche Ersparnis den Aufbau innerhalb eines Jahres bezahlen würde.

## Häufige Fragen

### Welches KI-Modell ist das beste für Unternehmen?

Kein einzelnes. Das Modell an der Spitze einer öffentlichen Rangliste kann bei Ihren Dokumenten gegen ein kleineres verlieren. Testen Sie zwei oder drei an 20 bis 50 eigenen Fällen und lassen Sie die Zahlen entscheiden.

### Reicht ein günstigeres KI-Modell aus?

Bei eng umrissenen Aufgaben mit klaren Regeln, etwa E-Mails sortieren oder Felder aus sauberen Dokumenten auslesen, oft ja. Bei unordentlichen Eingaben und bei Aufgaben, die mehrere Denkschritte brauchen, fällt es eher zurück. Lassen Sie beide auf dieselben Fälle los und zählen Sie.

### Wie viele Testfälle brauche ich?

20 reichen, um einen großen Unterschied zu sehen und Fehlerhäufungen zu finden. 50 ergeben ein ruhigeres Bild. Danach nehmen Sie Fälle auf, sobald echte Fehler auftreten, statt vorab ein großes Set aufzubauen.

### Was ist ein Kontextfenster?

Es ist die Menge Text, die ein Modell auf einmal aufnehmen kann, gemessen in Tokens: Anweisungen, Dokumente, Gespräch und Antwort zusammen. Alles darin wird bei jeder Anfrage bezahlt. Dokumente, die länger sind als das Fenster, müssen erst geteilt oder durchsucht werden, und das habe ich in [RAG, Fine-Tuning oder ein langer Prompt](/de/blog/rag-vs-fine-tuning) behandelt.

Wie das Lesen eines Dokuments in der Praxis aussieht, können Sie mit der Demo eines Dokumentenlesers im [Lab](/de/lab) ausprobieren.
