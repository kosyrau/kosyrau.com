---
title: "SaaS-Preise, wenn KI der größte Kostenblock ist"
description: "Was kostet ein Nutzer pro Monat an KI-Aufrufen? So wählen Sie zwischen Nutzerpreis, Verbrauch, Credits und Tarifen und setzen Limits, die Ihre Marge schützen."
date: 2026-07-21
tags: [SaaS, Preise]
keywords: ["KI-SaaS Preismodell", "nutzungsbasierte Preise", "Credit-Modell SaaS", "LLM-Kosten pro Nutzer", "SaaS-Preisstrategie", "Marge bei KI-Funktionen"]
cover: ./cover.webp
coverAlt: "Stich eines Zollhauses an einer Landstraße mit einem Reisenden, der am Schlagbaum wartet"
---

Klassische Software kostet fast nichts, wenn ein weiterer Nutzer dazukommt, deshalb funktioniert ein fester Monatspreis. Ein Produkt auf Basis von KI-Modellen zahlt für jede Anfrage, und ein einziger eifriger Kunde kann mehr kosten, als er zahlt. Dieser Artikel zeigt, wie Sie die Kosten pro Nutzer ausrechnen, ein Preismodell wählen und Limits setzen, bevor die erste große Rechnung des Modellanbieters kommt.

Ich baue eigene KI-SaaS-Produkte: [Accountant AI](/de/work/accountant-ai), [КадроВед AI](/de/work/kadroved), einen HR-Assistenten, und [SubmitPilot](/de/work/submitpilot). Mit der Methode unten gehe ich die Frage selbst durch.

## Warum der Pauschalpreis nicht hält

Ein Pauschaltarif ist eine Wette darauf, dass alle Kunden ungefähr gleich viel kosten. Bei klassischer Software ist die Wette sicher. Ein Kunde, der sich 50-mal am Tag anmeldet, verbraucht etwas mehr Serverzeit als einer, der sich zweimal anmeldet, und der Unterschied ist zu klein, um ihn zu sehen.

Bei KI steht der Unterschied auf der Rechnung. Jede Frage, jedes erzeugte Dokument und jede verarbeitete Datei ist ein bezahlter Aufruf eines Modells. Ein Kunde, der das Produkt 10-mal so viel nutzt, kostet etwa 10-mal so viel.

Gleichmäßig ist die Nutzung auch selten. Rechnen Sie damit, dass eine kleine Gruppe von Vielnutzern einen großen Teil der Anfragen erzeugt, und prüfen Sie die tatsächliche Verteilung in Ihren eigenen Logs. Bei einem Pauschalpreis verlieren Sie ausgerechnet an den Kunden Geld, die das Produkt am meisten mögen.

## Kosten pro Nutzer und Monat

Beginnen Sie mit der Einheit, in der die Anbieter abrechnen. Ein Token ist ein Stück eines Wortes: Nach der Faustregel von OpenAI ist [ein Token etwa drei Viertel eines englischen Wortes](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them). Das Modell liest Tokens, das ist die Eingabe: Ihre Anweisungen, die Frage des Kunden, alle Dokumente, die Sie anhängen. Dann schreibt es Tokens, das ist die Ausgabe.

Die Preislisten von [OpenAI](https://developers.openai.com/api/docs/pricing), [Anthropic](https://platform.claude.com/docs/en/about-claude/pricing) und [Google](https://ai.google.dev/gemini-api/docs/pricing) sind gleich aufgebaut: ein Preis pro Million Eingabe-Tokens und ein höherer Preis pro Million Ausgabe-Tokens, für jedes Modell anders. Zum Zeitpunkt des Schreibens kostet die Ausgabe bei allen dreien ein Mehrfaches der Eingabe, und die größten Modelle kosten ein Vielfaches der kleinsten. Prüfen Sie die aktuellen Listen, denn sie ändern sich.

Die Kosten einer Aktion in Ihrem Produkt sind dann:

Kosten pro Aktion = (Eingabe-Tokens × Eingabepreis + Ausgabe-Tokens × Ausgabepreis) ÷ 1.000.000

Drei Dinge machen die echte Zahl höher als die erste Schätzung:

- **Versteckte Eingabe.** Die Anweisungen, die Sie mit jeder Anfrage mitschicken, die Textstellen, die Sie heraussuchen und anhängen, der Gesprächsverlauf. In einem Chat schickt jede neue Nachricht die früheren noch einmal mit.
- **Mehrere Aufrufe pro Aktion.** Hinter einem einzigen Button „Bericht erstellen“ können 5 Aufrufe stecken.
- **Wiederholungen und Fehlschläge.** Ein Aufruf, der ins Zeitlimit läuft oder etwas Unbrauchbares liefert, wird trotzdem bezahlt.

Schätzen Sie also nicht anhand des Prompts, den Sie geschrieben haben. Protokollieren Sie vom ersten Tag an die Tokens jedes echten Aufrufs, zusammen mit dem Kunden und der Aktion, und lesen Sie die Zahlen aus dem Log ab.

![Stich eines Kohlehaufens auf einer eisernen Plattformwaage mit Laufgewicht](./1.webp)

Nehmen Sie dann zwei Zahlen pro Monat. Die erste ist der typische Kunde, der in der Mitte der Liste. Die zweite ist der Vielnutzer, der mehr verbraucht als 95 von 100 anderen. Ein Durchschnitt allein versteckt genau die Kunden, die den Tarif sprengen.

## Vier Preismodelle

| Modell | So funktioniert es | Passt bei | Größtes Risiko |
|---|---|---|---|
| Pro Nutzer | Ein fester Preis pro Nutzer und Monat | Niedriger, gleichmäßiger Nutzung pro Nutzer | Vielnutzer kosten mehr, als sie zahlen |
| Nach Verbrauch | Der Kunde zahlt pro Dokument, Antwort oder Aufgabe | Stark unterschiedlichen Mengen von Kunde zu Kunde | Die Rechnung ist schwer vorherzusagen, deshalb zögern Käufer |
| Credits | Der Kunde kauft ein Paket; jede Aktion verbraucht einen Teil | Sehr unterschiedlich teuren Aktionen | Credits muss man erklären, und ungenutzte führen zu Streit |
| Tarife mit Limit | Ein fester Preis enthält eine feste Menge; mehr kostet extra | Den meisten Geschäftsprodukten | Das Limit muss aus echten Daten kommen |

Preise pro Nutzer lassen sich am leichtesten verkaufen, weil ein Käufer zwei Zahlen multiplizieren kann und damit sein Budget hat. Sie halten nur, solange die KI-Kosten pro Nutzer klein sind neben dem Preis.

Reine Abrechnung nach Verbrauch ist bei den Kosten am ehrlichsten und am schwersten zu kaufen. Wer ein Tool freigibt, will wissen, was es nächsten Monat kostet.

Credits setzen eine einzige Währung zwischen Ihre Kosten und die Aktionen des Kunden. Das hilft, wenn eine kurze Antwort und eine 40-seitige Analyse im selben Produkt stecken. Außerdem können Sie ändern, was eine Aktion kostet, ohne die Tarife umzuschreiben.

![Stich einer Rolle Papierfahrkarten neben der stählernen Lochzange eines Schaffners](./2.webp)

Mit Tarifen mit Limit würde ich bei den meisten Geschäftsprodukten anfangen: ein bekannter Monatspreis, eine klare enthaltene Menge und ein veröffentlichter Preis für mehr. Das liest sich wie ein Handytarif, und den kann jeder schon lesen.

Welches Modell Sie auch wählen, verkaufen Sie in Einheiten, die der Kunde kennt: Dokumente, Antworten, Berichte. Tokens sind Ihre Kosteneinheit, und außerhalb Ihres Teams sollte niemand in ihnen denken müssen.

## Regeln für die Marge

Die Kosten setzen die Untergrenze eines Preises. Der Wert setzt den Preis selbst. Wenn das Produkt einem Kunden 20 Stunden im Monat spart, richten Sie den Preis an diesen Stunden aus, und nutzen Sie die Kosten nur, um zu prüfen, dass kein Tarif Verlust machen kann.

Meine Arbeitsregeln für diese Prüfung:

1. Beim typischen Kunden eines Tarifs bleiben die KI-Kosten unter 25 Prozent des Tarifpreises.
2. Bei einem Kunden, der alles nutzt, was der Tarif enthält, bleiben sie unter 50 Prozent.
3. Kein Kunde kann mehr kosten, als er zahlt. Jeder Tarif hat ein Limit oder darüber einen Preis nach Verbrauch.
4. Die kostenlose Testphase hat eine Obergrenze in Einheiten. Sie ist nie „14 Tage unbegrenzt“.

Die Prozentsätze sind meine Faustregeln, und kein Branchenstandard steht dahinter. Der Spielraum, den sie lassen, ist für alles andere da, was ein Produkt kostet: Hosting, Support, Zahlungsgebühren und den Monat, in dem ein Prompt schwerer wird als geplant. Diese Posten bin ich in [Was KI-Automatisierung wirklich kostet](/de/blog/ai-automation-costs) durchgegangen.

Bevor Sie einen Preis anheben, sehen Sie sich die Kostenseite an. Schicken Sie einfache Anfragen an ein kleineres Modell. Kürzen Sie, was Sie an jeden Aufruf anhängen. Nutzen Sie die Rabatte der Anbieter für Arbeit, die warten kann: Zum Zeitpunkt des Schreibens führen OpenAI, Anthropic und Google in ihren Preislisten jeweils die Stapelverarbeitung zum halben Preis und wiederholte Eingabe, die aus einem Cache gelesen wird, zu einem Bruchteil des normalen Tarifs.

## Limits, Fair Use und die Verbrauchsanzeige

Ein Limit schützt die Marge nur, wenn das Produkt weiß, was zu tun ist, sobald ein Kunde es erreicht. Entscheiden Sie das vor dem Start, und schreiben Sie es auf die Preisseite.

Es gibt drei ehrliche Möglichkeiten. Die erste ist ein harter Stopp bis zum nächsten Zeitraum, mit einem Button zum Nachkaufen. Die zweite ist bezahlter Mehrverbrauch zu einem veröffentlichten Preis pro Einheit. Die dritte ist eine weiche Landung: Das Produkt arbeitet auf einem kleineren, günstigeren Modell weiter oder langsamer, bis der Zeitraum neu beginnt.

Was nicht funktioniert, ist ein vager Satz zu „Fair Use“ ohne Zahl dahinter. Der Kunde kann damit nicht planen, und am Ende setzen Sie ihn per E-Mail durch.

Fügen Sie ein zweites, technisches Limit hinzu: eine Obergrenze für Anfragen pro Minute für jedes Konto. Mit dem Preismodell hat es nichts zu tun. Es verhindert, dass ein Skript, ein Fehler oder gestohlene Zugangsdaten in einer Stunde das Budget eines Monats ausgeben.

![Stich einer dicken Kerze mit Ringmarkierungen, zur Hälfte heruntergebrannt in einem Messinghalter](./3.webp)

Zeigen Sie den Kunden dann, wo sie stehen:

- eine Anzeige im Dashboard: verbraucht und enthalten, in den Einheiten des Tarifs;
- eine Warnung per E-Mail und im Produkt bei 80 Prozent und bei 100 Prozent;
- ein Verbrauchsprotokoll mit Datum, Aktion und verbrauchten Einheiten;
- das Datum, an dem der Zähler zurückgesetzt wird, und der Preis für mehr, direkt neben der Anzeige.

Eine sichtbare Anzeige macht aus dem Limit statt einer Überraschung eine Entscheidung, die der Kunde im Voraus trifft. Sie sollte auch weniger Supportnachrichten bedeuten, die mit „Warum geht es nicht weiter“ beginnen.

## Ein Beispiel mit erfundenen Zahlen

Nehmen Sie einen Dokumentenassistenten für kleine Firmen. Die Preise hier sind erfunden, damit sich leicht rechnen lässt, und sind die Preisliste keines Anbieters.

Eine Antwort sendet 6.000 Eingabe-Tokens (Anweisungen, angehängte Textstellen, die Frage) und liefert 500 Ausgabe-Tokens zurück. Das Modell kostet 3 $ pro Million Eingabe-Tokens und 15 $ pro Million Ausgabe-Tokens.

- Eingabe: 6.000 × 3 $ ÷ 1.000.000 = 0,018 $
- Ausgabe: 500 × 15 $ ÷ 1.000.000 = 0,0075 $
- Eine Antwort: 0,0255 $. Mit 15 Prozent Aufschlag für Wiederholungen 0,0293 $. Sagen wir 0,03 $.

Das Log zeigt, dass ein typischer Nutzer 200 Fragen im Monat stellt und ein Vielnutzer 1.500. Von 100 Nutzern sind 95 typisch und 5 Vielnutzer.

- Typischer Nutzer: 200 × 0,03 $ = 6 $ im Monat.
- Vielnutzer: 1.500 × 0,03 $ = 45 $ im Monat.

Bei einem Pauschaltarif von 29 $ pro Nutzer passt der typische Nutzer: 6 $ sind 21 Prozent des Preises. Jeder Vielnutzer kostet 45 $ und zahlt 29 $, ein Verlust von 16 $ im Monat, noch vor allen anderen Kosten.

Die ganze Kundenbasis kostet 95 × 6 $ + 5 × 45 $ = 795 $ bei 2.900 $ Umsatz, das sind 27 Prozent. Auf die 5 Vielnutzer entfallen davon 225 $. 5 Prozent der Kunden erzeugen also 28 Prozent der Kosten.

![Stich eines hölzernen Schleusentors, halb hochgezogen in einem schmalen Mühlkanal](./4.webp)

Nun ein Tarif mit Limit. Der Tarif für 29 $ enthält 400 Antworten, und ein Paket mit 500 weiteren kostet 30 $.

- Ein Nutzer am Limit kostet 400 × 0,03 $ = 12 $, das sind 41 Prozent von 29 $. Regel 2 hält.
- Ein Paket kostet im Betrieb 500 × 0,03 $ = 15 $, die Hälfte seines Preises.
- Ein Vielnutzer braucht 1.500 − 400 = 1.100 zusätzliche Antworten, also 3 Pakete. Er zahlt 29 $ + 90 $ = 119 $ und kostet 45 $, das sind 38 Prozent.

Kein Tarif macht Verlust, der Tarif des typischen Nutzers hat sich nicht geändert, und Vielnutzer zahlen im Verhältnis zu dem, was sie verbrauchen. Rechnen Sie damit, dass einige von ihnen widersprechen. Auf dieses Gespräch sollten Sie sich vorbereiten, und es ist leichter, als sie mit Verlust zu bedienen.

## Was die Methode nicht erfasst

Modellpreise bewegen sich, und verschiedene Modelle zählen für denselben Text unterschiedlich viele Tokens. Wiederholen Sie die Rechnung jedes Mal, wenn Sie das Modell wechseln.

Die Methode deckt nur den KI-Posten ab. Hosting, Support, Zahlungsgebühren und die Kosten, einen Kunden zu gewinnen, brauchen eigene Zeilen. Steuer- und Rechnungsregeln für die Abrechnung nach Verbrauch unterscheiden sich von Land zu Land, fragen Sie also einen Steuerberater, bevor Sie Mehrverbrauch in Rechnung stellen.

Sie sagt nichts darüber, was Kunden zahlen werden. Das ergibt sich aus dem Wert des Ergebnisses und daraus, was die Alternativen kosten, und der einzige verlässliche Test ist, den Preis echten Käufern zu zeigen.

Sie setzt außerdem voraus, dass Sie den Verbrauch pro Kunde messen können. Wenn das Produkt noch nicht sagen kann, wer was verbraucht hat, bauen Sie das zuerst. Ich würde es in die erste Version nehmen, neben Login und Abrechnung, wenn es darum geht, [was ein MVP behält und was es streicht](/de/blog/mvp-in-twelve-weeks).

## Eine Entscheidungsregel

- Liegen die KI-Kosten des Vielnutzers unter 10 Prozent des Tarifpreises, rechnen Sie pro Nutzer ab und machen Sie weiter. KI ist dann noch nicht Ihr größter Kostenblock.
- Passt der typische Nutzer unter 25 Prozent und der Vielnutzer nicht, nehmen Sie Tarife mit Limit und bezahlten Paketen.
- Unterscheiden sich die Kunden in der Menge um das 10-Fache oder mehr, oder kosten die Aktionen sehr unterschiedlich viel, verkaufen Sie nach Verbrauch oder über Credits, mit einer monatlichen Mindestgebühr.
- Kostet schon der typische Nutzer mehr als die Hälfte jedes Preises, den der Markt akzeptiert, kann die Preisseite das nicht reparieren. Senken Sie zuerst die Kosten pro Aktion.

## Häufige Fragen

### Was kostet eine KI-Funktion pro Nutzer?

Das hängt von drei Zahlen ab: Aktionen pro Nutzer und Monat, Tokens pro Aktion und dem Preis des Modells pro Million Tokens. Multiplizieren Sie sie, schlagen Sie einen Puffer für Wiederholungen auf und rechnen Sie getrennt für den typischen Nutzer und den Vielnutzer. Die ehrliche Quelle für die ersten beiden Zahlen ist Ihr eigenes Log.

### Soll ein KI-Produkt pro Nutzer oder nach Verbrauch abrechnen?

Pro Nutzer funktioniert, wenn die KI-Kosten pro Nutzer klein und gleichmäßig sind. Wenn die Nutzung von Kunde zu Kunde stark schwankt, gibt ein fester Tarif mit enthaltener Menge und veröffentlichtem Preis für mehr den Käufern eine planbare Rechnung und schützt Ihre Marge.

### Wie funktionieren KI-Credits?

Ein Credit ist die eigene Einheit des Produkts. Der Kunde kauft eine Anzahl Credits, und jede Aktion verbraucht einige davon nach einer öffentlichen Tabelle. Halten Sie die Tabelle kurz, und sagen Sie klar, ob ungenutzte Credits in den nächsten Monat übergehen.

### Welche Marge sollte ein KI-SaaS anstreben?

Eine einzelne Zahl gibt es nicht. Ich prüfe, dass die KI-Kosten bei einem typischen Kunden unter etwa einem Viertel des Preises bleiben und bei einem, der alles Enthaltene nutzt, unter der Hälfte, und dass kein Tarif mit Verlust laufen kann.

Rechnen Sie die Zahlen für Ihr eigenes Produkt durch, bevor Sie einen Preis veröffentlichen. Wenn Sie ein zweites Paar Augen dafür möchten, [schreiben Sie mir](/de/contact).
