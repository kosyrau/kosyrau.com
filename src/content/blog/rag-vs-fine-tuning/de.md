---
title: "RAG, Fine-Tuning oder ein langer Prompt: KI mit Firmenwissen"
description: "Langer Prompt, RAG oder Fine-Tuning für Antworten aus Ihren eigenen Dokumenten: mit Kostenbeispiel, Testmethode und Entscheidungsregel."
date: 2026-05-20
tags: [KI, Dokumente]
keywords: ["RAG oder Fine-Tuning", "Retrieval Augmented Generation einfach erklärt", "KI mit eigenen Daten trainieren", "KI-Wissensdatenbank für Unternehmen", "RAG im Unternehmen", "langer Kontext oder RAG"]
cover: ./cover.webp
coverAlt: "Stich eines Bibliothekslesesaals mit hohen Regalen und einer Rollleiter"
---

Ein KI-Modell weiß sehr viel über die Welt und nichts über Ihr Unternehmen: Ihre Preisliste, Ihre Verträge, Ihre Abläufe. Es gibt drei Wege, diese Lücke zu schließen, und sie unterscheiden sich stark in Kosten und Aufwand. Dieser Artikel erklärt jeden, zeigt, wann er passt, und gibt Ihnen eine Methode, das Ergebnis zu testen, bevor sich jemand darauf verlässt.

## Drei Wege und ein Vergleich

Stellen Sie sich einen fähigen neuen Mitarbeiter an seinem ersten Tag vor. Er ist gut ausgebildet und hat Ihr Handbuch nie gesehen.

**Der lange Prompt** heißt: Sie drücken ihm das ganze Handbuch in die Hand und bitten ihn, es vor jeder Antwort noch einmal zu lesen. Das funktioniert gut, solange das Handbuch dünn ist.

**RAG**, kurz für Retrieval-Augmented Generation, heißt: Sie geben ihm einen Aktenschrank mit einem guten Register. Zu jeder Frage zieht er die wenigen Seiten, auf die es ankommt, liest sie, antwortet und sagt Ihnen, welche Seiten er benutzt hat.

**Fine-Tuning** heißt: Sie schicken ihn auf eine Schulung. Er kommt mit neuen Gewohnheiten zurück: einem Ton, einem Format, einer Art, Fälle zu sortieren. Die Preisliste dieses Monats kennt er danach nicht.

| | Langer Prompt | RAG | Fine-Tuning |
| --- | --- | --- | --- |
| Was sich ändert | Was das Modell jedes Mal liest | Was das Modell jedes Mal liest | Wie sich das Modell verhält |
| Passt für | Einen kleinen Satz von Dokumenten | Ein großes oder wachsendes Archiv | Einen festen Stil oder ein festes Format bei hohem Volumen |
| Scheitert, wenn | Die Dokumente über die Lesegrenze des Modells hinauswachsen | Die Suche die falschen Seiten liefert | Sich Fakten ändern |
| Aufwand für die Umsetzung | Tage | Wochen | Wochen, dazu viele ausgearbeitete Beispiele |

## Der lange Prompt

Jedes Modell hat ein Kontextfenster: die Textmenge, die es in einem Durchgang lesen kann, gemessen in Tokens. Ein Token ist etwa drei Viertel eines Wortes. Wie Tokens gezählt und berechnet werden, habe ich in [Was KI-Automatisierung wirklich kostet](/de/blog/ai-automation-costs) erklärt.

Diese Fenster sind gewachsen. Google schreibt, dass viele seiner Gemini-Modelle [1 Million Tokens oder mehr](https://ai.google.dev/gemini-api/docs/long-context) annehmen. Anthropic empfiehlt: Eine Wissensbasis unter 200.000 Tokens, etwa 500 Seiten, [kann man einfach in den Prompt aufnehmen](https://www.anthropic.com/engineering/contextual-retrieval), ganz ohne Suchschritt.

Für ein kleines Unternehmen reicht also oft die erste Möglichkeit. Es gibt keinen Suchschritt, der danebengehen kann, die Umsetzung ist kurz, und aktualisieren heißt: eine Datei austauschen.

![Stich eines dicken geschlossenen Handbuchs mit Messingschließen neben einer zusammengeklappten Brille](./1.webp)

Das hat zwei Preise. Sie zahlen bei jeder Frage für jede Seite, auch wenn die Anbieter wiederholten Text zu einem ermäßigten Cache-Tarif abrechnen. Und sehr lange Eingaben werden weniger gleichmäßig gelesen: Eine Studie von 2023 mit dem Titel [Lost in the Middle](https://arxiv.org/abs/2307.03172) ergab, dass Modelle Informationen am Anfang oder Ende einer langen Eingabe am besten nutzten und in der Mitte am schlechtesten. Die Modelle sind seither besser geworden, aber es ist ein Grund, mit Fragen zu testen, deren Antworten tief in den Dokumenten liegen.

## RAG Schritt für Schritt

Der Name RAG stammt aus [einer Forschungsarbeit von 2020](https://arxiv.org/abs/2005.11401), und die Idee ist einfach: erst suchen, dann aus dem antworten, was die Suche gefunden hat. Das läuft in fünf Schritten.

1. **Zerlegen.** Jedes Dokument wird in Chunks geschnitten, Abschnitte von einigen hundert Tokens, zusammen mit der Überschrift, zu der sie gehören.
2. **Indexieren.** Die Chunks werden für zwei Arten von Suche abgelegt. Die eine geht nach Bedeutung: Ein Embedding macht aus einem Abschnitt eine Zahlenliste, sodass Abschnitte über dasselbe Thema nah beieinanderliegen. Die andere geht nach dem genauen Wortlaut, und die findet Artikelnummern und Produktcodes.
3. **Suchen.** Zu jeder Frage findet das System die Chunks, die die Antwort am wahrscheinlichsten enthalten. Ein zweiter Durchgang kann sie neu ordnen, damit nur die wenigen besten das Modell erreichen.
4. **Antworten.** Das Modell bekommt die Frage, diese Chunks und eine Anweisung: Antworte nur aus diesem Text, und sag es, wenn die Antwort nicht darin steht.
5. **Belegen.** Die Antwort zeigt, aus welchem Dokument und welchem Abschnitt jede Aussage stammt.

Die meisten Fehler passieren in den Schritten 1 und 3. Eine Tabelle, die in der Mitte zerschnitten wurde, oder eine Klausel, getrennt von der Überschrift, die ihr den Sinn gibt, lässt sich nicht wiederfinden. Bringt die Suche die falschen Seiten, antwortet das Modell aus den falschen Seiten, höflich und flüssig.

## Quellen in jeder Antwort

Eine Antwort, die auf ihre Quelle zeigt, lässt sich in 10 Sekunden prüfen. Einer Antwort ohne Quelle muss man entweder glauben oder alles noch einmal nachschlagen, und dann hätte man nicht fragen müssen.

Quellenangaben legen auch die Fehler des Systems selbst offen. Hat die zitierte Stelle nichts mit der Frage zu tun, wissen Sie, dass die Suche versagt hat, und Sie wissen, wo Sie nachsehen müssen.

Eine gute Quellenangabe ist eng gefasst: das Dokument, der Abschnitt und der zitierte Satz. „Siehe Handbuch“ ist keine Quelle.

In manchen Fachgebieten ist der Verweis der größte Teil der Antwort. КадроВед AI, ein HR-Assistent, den ich für Belarus gebaut habe, [beantwortet arbeitsrechtliche Fragen mit RAG über die Vorschriften](/de/work/kadroved) und erzeugt Personaldokumente. Recht ist der klarste Fall für RAG: Der Text ändert sich, und eine Antwort nützt nur, wenn sie die Vorschrift nennt, auf der sie beruht.

![Stich eines aufgeschlagenen Buchs mit einer Lupe auf der Seite](./2.webp)

Dieselbe Sorgfalt gilt für Sie als Leser solcher Antworten. Bei Rechts-, Steuer- oder Personalfragen behandeln Sie die Ausgabe als Entwurf mit Verweisen, prüfen Sie die aktuellen Regeln und fragen Sie einen Fachmann, wenn die Entscheidung Gewicht hat.

## Fine-Tuning

Fine-Tuning heißt, ein vorhandenes Modell mit Ihren eigenen Beispielen weiterzutrainieren: viele Paare nach dem Muster „diese Eingabe, diese ideale Ausgabe“. Danach verhält sich das Modell von sich aus so, ohne dass man es ihm jedes Mal sagt.

Es ist das richtige Werkzeug für Verhalten, nicht für Wissen. OpenAIs eigener Leitfaden zum Thema [trennt die beiden Probleme](https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy): Fehlen dem Modell Informationen, geben Sie ihm über eine Suche Kontext. Hat es die Informationen und antwortet trotzdem uneinheitlich, ziehen Sie Fine-Tuning in Betracht.

Für ein kleines Unternehmen im Jahr 2026 ist es für mich das letzte Mittel, aus drei Gründen. Gute Beispiele vorzubereiten kostet die Zeit von Menschen, und das trainierte Modell muss neu trainiert werden, wenn das Basismodell abgeschaltet wird.

Der dritte Grund: Die Möglichkeit selbst wird eingeschränkt. Im Mai 2026 hat OpenAI [begonnen, das Fine-Tuning im Self-Service für Organisationen zu schließen, die es zuvor nicht genutzt hatten](https://developers.openai.com/api/docs/deprecations). Offene Modelle, die Sie selbst hosten, lassen sich weiterhin trainieren, aber dann betreiben Sie Server.

## Ein Kostenvergleich mit erfundenen Zahlen

Nehmen Sie ein Unternehmen mit 400 Seiten Abläufen und Preislisten und Mitarbeitern, die 1.500 Fragen im Monat stellen.

Bei 500 Wörtern pro Seite sind das 200.000 Wörter oder etwa 267.000 Tokens. Rechnen Sie mit einem erfundenen Preis von 3 $ pro Million Eingabe-Tokens und 15 $ pro Million Ausgabe-Tokens und mit Antworten von je 300 Tokens. Die Ausgabe ist in jeder Variante gleich: 1.500 × 300 = 450.000 Tokens, das kostet 6,75 $.

**Langer Prompt.** Jede Frage schickt alle 267.000 Tokens mit. Das sind 1.500 × 267.000 = 400,5 Millionen Tokens oder 1.201,50 $ im Monat zum vollen Preis. Wird Text aus dem Cache mit einem Zehntel berechnet, sinkt das auf etwa 120 $, und mit der Ausgabe kostet der Monat etwa 127 $.

Ein Vorbehalt zu diesem Rabatt: Text bleibt nur kurze Zeit im Cache. Der Rabatt hängt also davon ab, dass die Fragen gleichmäßig über den Tag eintreffen.

**RAG.** Jede Frage schickt 6 Chunks von 400 Tokens plus 600 Tokens für Anweisungen und Frage, insgesamt 3.000. Das sind 4,5 Millionen Tokens oder 13,50 $. Dazu kommen 6,75 $ für die Ausgabe und erfundene 30 $ für das Hosting des Suchindex, und der Monat kostet etwa 50 $.

| | Umsetzung (erfunden) | Pro Monat |
| --- | --- | --- |
| Langer Prompt, mit Cache | 1.000 $ | 127 $ |
| RAG | 4.000 $ | 50 $ |

RAG spart 77 $ im Monat und kostet in der Umsetzung 3.000 $ mehr. Rein nach Kosten braucht es 3.000 ÷ 77 = 39 Monate, um aufzuholen. Bei dieser Größe gewinnt also der lange Prompt.

![Stich zweier ungleich hoher Münzstapel neben einem kleinen Lederbeutel](./3.webp)

Multiplizieren Sie die Fragen nun mit 10. Zum Cache-Tarif kostet der lange Prompt 1.201,50 $ + 67,50 $ = 1.269 $ im Monat. RAG kostet 135 $ + 67,50 $ + 30 $ = 232,50 $. Der Unterschied beträgt etwa 1.036 $ im Monat, und der Mehraufwand der Umsetzung macht sich in weniger als 3 Monaten bezahlt.

Die Lehre: Es entscheiden Volumen und Dokumentenmenge, nicht die Mode. Fine-Tuning fehlt in der Tabelle, weil es diese Aufgabe nicht löst: Es würde die Preisliste nicht kennen.

## Ein Testsatz für die Qualität

Welchen Weg Sie auch nehmen, testen Sie ihn auf dieselbe Weise: mit Fragen, deren Antworten Sie schon kennen.

1. Sammeln Sie 50 echte Fragen von Mitarbeitern oder Kunden.
2. Darunter sollen 10 sein, deren Antwort gar nicht in den Dokumenten steht.
3. Lassen Sie die Person, die sich im Thema auskennt, die richtige Antwort aufschreiben und die Seite, auf der sie steht.
4. Lassen Sie alle 50 durchlaufen und bewerten Sie drei Dinge: Die Antwort stimmt, die genannte Quelle ist die richtige, und auf die 10 unbeantwortbaren Fragen kommt „Ich weiß es nicht“.
5. Ändern Sie immer nur eine Sache und lassen Sie den Satz erneut durchlaufen.

Ein Ergebnis wie „44 von 50“ kann ein Inhaber ohne Glossar lesen. Ich würde nicht live gehen, solange auch nur eine der 10 unbeantwortbaren Fragen eine selbstsichere erfundene Antwort bekommt.

Fällt eine Frage durch, sehen Sie sich zuerst die zitierte Stelle an. Ist die Stelle falsch, liegt der Fehler in der Suche. Ist die Stelle richtig und die Antwort trotzdem falsch, liegt der Fehler in den Anweisungen oder im Modell.

Behalten Sie den Satz. Lassen Sie ihn jedes Mal neu durchlaufen, wenn sich die Dokumente, die Anweisungen oder das Modell ändern.

## Was keiner der drei kann

Keiner von ihnen repariert die Dokumente. Zwei Fassungen einer Preisliste, die sich widersprechen, ergeben zwei Antworten. Scans mit schlechtem Text müssen zuerst bereinigt werden. Darum ging es in [KI-Dokumentenverarbeitung](/de/blog/ai-document-processing).

Keiner von ihnen kümmert sich um Zugriffsrechte, wenn Sie sie nicht einbauen. Ein RAG-System zeigt die Gehaltsliste jedem, der fragt, wenn die Gehaltsliste im Index liegt.

![Stich eines Vorhängeschlosses aus Messing an einer Überfalle vor den Türen eines hohen Schranks](./4.webp)

RAG ist außerdem schwach bei Fragen über alles auf einmal, etwa „Welche unserer 300 Verträge haben eine Vertragsstrafenklausel“. Es findet Stellen, zählt aber nicht über das ganze Archiv hinweg. Dafür braucht es einen anderen Aufbau, bei dem jeder Vertrag einmal gelesen wird und die Fakten in eine Tabelle wandern.

Und keiner von ihnen liegt jedes Mal richtig. Bei Entscheidungen, die Gewicht haben, prüft weiterhin ein Mensch. Das ist das Thema [der 60-80-Prozent-Regel](/de/blog/human-in-the-loop).

## Eine Entscheidungsregel

- **Beginnen Sie mit einem langen Prompt**, wenn die Dokumente mit Luft ins Fenster des Modells passen und die Zahl der Fragen überschaubar ist.
- **Wechseln Sie zu RAG**, wenn die Dokumente nicht mehr hineinpassen, wenn verschiedene Personen verschiedene Dokumente sehen dürfen, wenn jede Antwort auf eine genaue Stelle in einem großen Archiv zeigen muss oder wenn das Volumen es teuer macht, jedes Mal alles neu zu lesen.
- **Ziehen Sie Fine-Tuning erst in Betracht**, wenn die Fakten geklärt sind und das verbleibende Problem das Verhalten ist: ein Format, ein Ton oder eine Einordnung, die sich in hohem Volumen wiederholt.

Die drei lassen sich kombinieren. Ein System kann die Fakten per Suche holen und trotzdem ein per Fine-Tuning angepasstes Modell nutzen, um sie im Stil des Hauses zu schreiben.

## Häufige Fragen

### Was ist RAG in einfachen Worten?

RAG ist ein Verfahren, bei dem ein KI-Modell nachschlägt, bevor es antwortet. Das System sucht in Ihren Dokumenten die Stellen, die zu einer Frage gehören, und gibt sie dem Modell. Das Modell antwortet aus diesem Text und nennt ihn als Quelle.

### Ist RAG besser als Fine-Tuning?

Sie lösen verschiedene Probleme. RAG gibt einem Modell Fakten, die es nicht hat, und Fine-Tuning ändert, wie es sich verhält. Für Antworten aus Unternehmensdokumenten ist RAG oder ein langer Prompt fast immer der richtige Anfang.

### Ab wie vielen Dokumenten lohnt sich RAG?

Als grobe Orientierung: Ein paar hundert Seiten passen noch in einen langen Prompt. Darüber hinaus, oder wenn die Zahl der Fragen groß wird, ist RAG die praktische Wahl. Das Kostenbeispiel oben zeigt, wie Sie das mit Ihren eigenen Zahlen prüfen.

### Verhindert RAG, dass KI Dinge erfindet?

Es verringert das und macht es sichtbar, weil sich jede Aussage zu einer Stelle zurückverfolgen lässt. Es beseitigt es nicht. Deshalb enthält der Testsatz Fragen ohne Antwort.

Im [Lab](/de/lab) gibt es die Demo eines Dokumentenlesers, wenn Sie die Idee zuerst im Kleinen ausprobieren möchten.
