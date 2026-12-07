---
title: "Chatbot, KI-Agent, Automatisierung: was zu Ihrem Prozess passt"
description: "Drei Fragen und eine Entscheidungstabelle zeigen, ob ein Prozess einen regelbasierten Workflow, einen Chatbot oder einen KI-Agenten braucht und was jeder kostet."
date: 2026-03-19
tags: [KI-Agenten, Automatisierung]
keywords: ["Chatbot oder KI-Agent", "Unterschied Chatbot und KI-Agent", "KI-Agent oder Workflow-Automatisierung", "Arten der KI-Automatisierung", "regelbasierte Automatisierung oder KI", "welche KI-Automatisierung passt"]
cover: ./cover.webp
coverAlt: "Stich eines Eisenbahnknotens mit drei auseinanderlaufenden Gleisen und einem Weichensteller am Hebel"
---

„KI-Automatisierung“ wird als ein Produkt verkauft. In der Praxis sind es drei verschiedene Maschinen: ein Workflow, der festen Regeln folgt, ein Chatbot, der aus Ihrem Wissen antwortet, und ein Agent, der entscheidet und handelt. Dieser Artikel gibt Ihnen drei Fragen und eine Entscheidungstabelle, mit denen Sie zwischen ihnen wählen, bevor Sie für die falsche bezahlen.

## Drei Maschinen unter einem Namen

Ein **Workflow** ist ein Rezept. Wenn dies passiert, tu das, dann das. Jeden Schritt hat derjenige festgelegt, der ihn gebaut hat.

Ein **Chatbot** ist ein belesener Kollege an der Auskunft. Er beantwortet Fragen aus den Dokumenten, die Sie ihm gegeben haben, und sonst tut er nichts.

Ein **Agent** ist ein Berufseinsteiger mit einem Ziel und einem Satz Tools. Er erfasst die Lage, wählt den nächsten Schritt selbst und geht ihn.

Der Unterschied, auf den es ankommt, ist, wer den nächsten Schritt bestimmt. Beim Workflow hat derjenige, der ihn gebaut hat, alles im Voraus entschieden. Beim Chatbot gibt es keinen nächsten Schritt, nur eine Antwort. Beim Agenten entscheidet das Modell, während die Arbeit läuft.

Die Unternehmen, die die Modelle herstellen, ziehen dieselbe Linie. Anthropics Leitfaden [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) trennt Workflows, bei denen die Schritte im Code festgelegt sind, von Agenten, bei denen das Modell seinen Ablauf selbst steuert. OpenAIs Leitfaden [A practical guide to building agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) sagt, dass ein einfacher Chatbot kein Agent ist und dass dann, wenn eine Aufgabe nicht eindeutig einen braucht, „eine deterministische Lösung genügen kann“. Deterministisch heißt, dass dieselbe Eingabe immer dieselbe Ausgabe ergibt.

## Einfache Automatisierung: feste Schritte für stabile Regeln

Ein Workflow verbindet Ihre Tools und bewegt Daten nach Regeln zwischen ihnen. Ein Formular wird abgeschickt, im CRM erscheint ein Deal, für einen Mitarbeiter wird eine Aufgabe angelegt, eine Bestätigungs-E-Mail geht raus. Für nichts davon braucht es KI. Tools wie n8n, Make und Zapier gibt es genau dafür, und ich vergleiche sie in [n8n, Make oder Zapier: wie ich für jede Aufgabe wähle](/de/blog/n8n-vs-make-vs-zapier).

Die Idee ist älter als der Computer. Der Jacquard-Webstuhl von 1804 webte sein Muster nach Lochkarten, einen festen Schritt nach dem anderen.

Das CRM hinter dieser Website hat eine Regel derselben Art: Kommt ein Deal in eine Phase, wird eine Aufgabe angelegt. Sie hat keine Meinung und ergreift keine Initiative, und genau das will ich von ihr.

![Stich einer offenen Spieldose aus Messing mit Stiftwalze und Stahlkamm](./1.webp)

Ein Workflow kann einen KI-Schritt enthalten und trotzdem ein Workflow bleiben. Eine PDF-Rechnung mit einem Modell zu lesen und die Zahlen in eine Tabelle zu schreiben, ist ein fester Schritt in einer festen Abfolge. Das Modell füllt die Felder aus. Es wählt nicht, was als Nächstes passiert.

Workflows passen, wenn die Eingabe in bekannter Form ankommt (ein Formular, eine Tabellenzeile, eine Zahlungsbenachrichtigung) und die Regeln auf eine Seite passen. Schwer tun sie sich, wenn die Eingabe freier Text ist oder wenn den Regeln jede Woche ein neuer Zweig wächst.

## Ein Chatbot: Antworten aus Ihrem Wissen

Ein Chatbot nimmt eine Frage in gewöhnlicher Sprache entgegen und schreibt eine Antwort aus Material, das Sie geliefert haben: eine Preisliste, Richtlinien, Produktbeschreibungen, Vorschriften. Der Fachbegriff für „erst in meinen Dokumenten nachschlagen, dann antworten“ ist RAG, kurz für Retrieval-Augmented Generation.

Zwei meiner eigenen Projekte arbeiten so. Der KI-Berater auf dieser Website beantwortet Fragen zu Leistungen, Preisen und dem Ablauf eines Projekts und sagt dazu, dass es für ein verbindliches Angebot weiterhin mich braucht. КадроВед AI, ein HR-Assistent, beantwortet arbeitsrechtliche Fragen aus dem Text der Vorschriften.

Ein Chatbot liest und schreibt. Er ändert nichts in Ihren Systemen, und das macht ihn sicherer als einen Agenten. Harmlos ist er nicht, denn eine falsche Antwort ist trotzdem die Antwort Ihres Unternehmens. 2024 verpflichtete ein kanadisches Tribunal [Air Canada, einen Kunden zu entschädigen](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do), nachdem der Chatbot auf der Website der Airline erklärt hatte, ein Sondertarif für Trauerfälle lasse sich auch nach dem Ticketkauf noch beantragen, was die Richtlinien der Fluggesellschaft nicht erlaubten.

Chatbots passen, wenn Menschen dieselben 40 Fragen in 400 Formulierungen stellen, die Antworten schriftlich vorliegen und für alles außerhalb dieses Materials ein Mensch erreichbar ist.

## Ein Agent: ein Ziel, Tools und eine Schleife

Ein Agent bekommt ein Ziel, einen Satz Tools und die Erlaubnis, sie zu benutzen. Ein Tool ist hier eine Aktion, die das Modell aufrufen kann: in einem Kalender nachsehen, eine Buchung anlegen, eine E-Mail senden, eine Erstattung auslösen. [MCP in einfachen Worten](/de/blog/mcp-for-business-owners) erklärt, wie diese Tools angebunden werden.

Der Agent arbeitet in einer Schleife. Er erfasst die Lage, wählt ein Tool, sieht sich das Ergebnis an und entscheidet, was als Nächstes zu tun ist, bis das Ziel erreicht ist oder er aufgibt und einen Menschen ruft.

![Stich eines Steuerrads neben einem Kompasshaus aus Messing auf einem Holzdeck](./2.webp)

Agenten passen zu Arbeit, bei der sich der Weg von Fall zu Fall ändert. Dieselbe Anfrage braucht bei einem Kunden 2 Schritte und bei einem anderen 7, und niemand kann das ganze Ablaufdiagramm zeichnen.

Diese Flexibilität hat ihren Preis. Ein Agent ruft das Modell pro Aufgabe mehrmals auf, also kostet jede Aufgabe im Betrieb mehr. Weil er seine Schritte selbst wählt, können Sie vor dem Start nicht jeden Weg testen, nur eine große Stichprobe davon.

Jedes Tool, das Sie ihm geben, ist auch eine Aktion, die er im falschen Moment ausführen kann. Die Grundlagen gehe ich in [KI-Agenten für kleine Unternehmen: was sie tun und was nicht](/de/blog/ai-agents-for-small-business) durch.

## Die drei Fragen

Um einen Prozess einzuordnen, stellen Sie drei Fragen in dieser Reihenfolge.

1. **Ist die Eingabe strukturiert?** Strukturierte Eingabe hat feste Felder: ein Webformular, eine Zeile in einer Tabelle, eine Bestellung aus dem Shop. Unstrukturierte Eingabe ist freier Text, eine Sprachnachricht oder ein gescannter Brief.
2. **Sind die Regeln stabil?** Stabile Regeln lassen sich einmal aufschreiben und gelten dann monatelang. Instabile Regeln hängen von Zusammenhang, Ausnahmen und Ermessen ab.
3. **Ist eine falsche Aktion teuer?** Ein falsches Etikett an einem Ticket kostet nichts. Eine falsche Erstattung, eine falsche Vertragsklausel oder ein falsches Versprechen an einen Kunden kostet Geld oder Vertrauen, und manches davon lässt sich nicht rückgängig machen.

Strukturierte Eingabe und stabile Regeln sprechen für einen Workflow, egal wie hoch das Risiko ist. Das Risiko steckt in den Regeln, und die können Sie lesen.

Unstrukturierte Eingabe mit stabilen Antworten spricht für einen Chatbot oder für einen Workflow mit einem KI-Schritt, der den Text in Felder verwandelt. Das Modell kümmert sich um die Formulierung. Über die Aktion entscheiden weiterhin die Regeln.

Unstrukturierte Eingabe und instabile Regeln sind das Gebiet des Agenten. Hier entscheidet die dritte Frage, wie viel Freiheit er bekommt. Wo eine falsche Aktion billig und umkehrbar ist, kann der Agent allein handeln. Wo sie teuer ist, bereitet der Agent die Aktion vor, und ein Mensch gibt sie frei.

![Stich einer Grubensicherheitslampe mit Drahtgaze auf einem rauen Steinsims](./3.webp)

Ein Test für die dritte Frage: Stellen Sie sich vor, die Maschine macht in 1 von 50 Fällen das Falsche. Wenn Sie mit den Schultern zucken und es korrigieren würden, automatisieren Sie die Aktion. Wenn Sie einen Kunden verlieren würden, lassen Sie beim letzten Schritt einen Menschen.

## Kosten und Fehler nebeneinander

| | Workflow | Chatbot | Agent |
|---|---|---|---|
| Wer den nächsten Schritt bestimmt | Wer ihn gebaut hat, im Voraus | Niemand, er antwortet nur | Das Modell, während der Arbeit |
| Welche Eingabe er verarbeitet | Strukturierte Felder | Fragen in freiem Text | Freier Text, Dateien, gemischte Fälle |
| Kann Ihre Systeme verändern | Ja, nach fester Regel | Nein | Ja, nach eigener Wahl |
| Laufende Kosten | Fest und niedrig | Pro Nachricht | Pro Aufgabe, mehrere Modellaufrufe |
| Typischer Fehler | Bleibt bei unerwarteter Eingabe stehen | Eine selbstsichere falsche Antwort | Eine falsche Aktion |
| Test vor dem Start | Jeder Zweig | Eine Liste echter Fragen | Viele Fälle, danach Überwachung |

Die Fehler unterscheiden sich darin, wie laut sie sind. Ein Workflow bleibt meistens stehen, und jemand bemerkt den Stau. Ein Chatbot scheitert leise, in einem flüssigen Satz, der richtig klingt. Ein Agent kann leise scheitern und weitermachen, und deshalb brauchen seine Aktionen ein Protokoll, das ein Mensch liest.

Die Kosten der Umsetzung folgen derselben Reihenfolge: Ein Workflow ist am günstigsten zu bauen und zu ändern, und ein Agent kostet am meisten, vor allem beim Testen und bei den Leitplanken um seine Tools.

## Eine Entscheidungstabelle mit Beispielen

| Prozess | Eingabe | Regeln | Falsche Aktion | Was passt |
|---|---|---|---|---|
| Website-Formular ins CRM, Aufgabe und Bestätigungs-E-Mail | Strukturiert | Stabil | Billig | Workflow |
| Rechnungs-PDFs in eine Buchhaltungstabelle | Halbstrukturiert | Stabil | Fällt bei der Kontrolle auf | Workflow mit einem KI-Leseschritt |
| Fragen zu Preisen, Lieferung und Richtlinien | Freier Text | Aufgeschrieben | Mittel | Chatbot mit Übergabe an einen Menschen |
| Buchen und Umbuchen per Chat | Freier Text | Überwiegend stabil | Umkehrbar | Agent mit kurzer Tool-Liste |
| Erstattungen, Vertragsänderungen, Rechtsfragen | Beliebig | Ermessen | Teuer | Ein Mensch, mit einem von KI vorbereiteten Entwurf |

Die meisten echten Systeme mischen die drei. Ein Chatbot beantwortet die Frage, ein Workflow legt den Deal an, und ein Agent übernimmt nur die Gespräche, die zu keinem von beiden passen. Der Fehler ist, den ganzen Prozess der stärksten Maschine zu übergeben, weil sie theoretisch alles kann.

## Ein Beispiel mit erfundenen Zahlen

Nehmen Sie ein Unternehmen, das Baumaschinen vermietet. 2 Disponenten verbringen jeweils 15 Stunden pro Woche mit eingehenden Anfragen, und ihre Zeit kostet 30 $ pro Stunde. Das sind 2 × 15 × 4,33 = 129,9 Stunden im Monat. Gerundet 130 Stunden, also 3.900 $.

Die drei Fragen teilen diese Stunden in drei Stapel.

- **Buchungsanfragen aus dem Website-Formular: 60 Prozent der Stunden, 78 im Monat.** Strukturierte Eingabe, stabile Regeln. Ein Workflow prüft die Verfügbarkeit, legt die Buchung an und schickt die Bestätigung. Er übernimmt 80 Prozent dieses Stapels: 62,4 Stunden.
- **Fragen zu Kaution, Lieferung und Bedingungen: 25 Prozent, also 32,5 Stunden.** Freier Text, aber die Antworten sind aufgeschrieben. Ein Chatbot antwortet und übergibt den Rest an einen Disponenten. Er übernimmt 60 Prozent dieses Stapels: 19,5 Stunden.
- **Änderungen, Schäden und Streitfälle: 15 Prozent, also 19,5 Stunden.** Instabile Regeln und teure Fehler. Dieser Stapel bleibt bei Menschen.

Gesparte Stunden: 62,4 + 19,5 = 81,9 im Monat, das sind 63 Prozent der Gesamtzeit. Bei 30 $ pro Stunde sind das 2.457 $ im Monat.

![Stich einer Bauschubkarre mit Schaufel, Eimer und einer Rolle Seil](./4.webp)

Angenommen, der Workflow kostet in der Umsetzung 3.500 $ und der Chatbot 4.000 $, und beide zusammen kosten im Betrieb 150 $ im Monat. Die Nettoersparnis beträgt 2.457 $ − 150 $ = 2.307 $ im Monat. Die Amortisationszeit beträgt 7.500 $ ÷ 2.307 $ = 3,3 Monate.

Nichts in diesem Plan brauchte einen Agenten. Der Stapel, der am meisten nach Agentenarbeit aussieht, die Streitfälle, ist der, bei dem eine falsche Aktion am meisten kostet, also blieb er bei den Disponenten. Die Rechnung selbst stammt aus [So berechnen Sie die Amortisation einer Automatisierung](/de/blog/automation-payback).

## Was die drei Fragen nicht erfassen

Die Fragen sortieren Prozesse. Sie sagen Ihnen nicht, ob sich die Automatisierung eines Prozesses überhaupt lohnt, und manche Arbeit sollte Handarbeit bleiben, aus Gründen, die nichts mit Technik zu tun haben. Diese zähle ich in [Prozesse, die ich nicht automatisieren würde](/de/blog/processes-not-to-automate) auf.

Die Etiketten sind außerdem weniger sauber als meine Tabelle. Viele Produkte, die als Agenten verkauft werden, sind Chatbots oder Workflows mit einem Modell darin. Ignorieren Sie das Etikett. Fragen Sie, wer den nächsten Schritt bestimmt und was das Ding verändern darf.

Ein Chatbot ist nur so gut wie die Dokumente dahinter. Wenn Ihre Preise in drei Tabellen stehen, die einander widersprechen, sucht sich der Chatbot eine aus. Bringen Sie die Quelle in Ordnung, bevor Sie die Maschine bauen.

Keine der drei macht Menschen überflüssig. Jede verschiebt sie zu Kontrolle, Ausnahmen und Ermessensfragen.

## Die Entscheidungsregel

Nehmen Sie die einfachste Maschine, die passt, in dieser Reihenfolge.

Wenn die Eingabe strukturiert ist und die Regeln auf eine Seite passen, bauen Sie einen Workflow und hören dort auf.

Wenn Menschen Fragen stellen und die Antworten aufgeschrieben sind, ergänzen Sie einen Chatbot mit klarer Übergabe an einen Menschen.

Wenn sich der Weg von Fall zu Fall ändert und ein falscher Schritt billig rückgängig zu machen ist, nehmen Sie einen Agenten mit einer kurzen Tool-Liste und einem Protokoll.

Wenn eine falsche Aktion teuer ist, lassen Sie die Maschine vorbereiten und einen Menschen entscheiden, egal welche Maschine es ist.

## Häufige Fragen

### Ist ein Chatbot ein KI-Agent?

Nach der üblichen Definition nicht. Ein Chatbot beantwortet Fragen aus dem Wissen, das er bekommen hat, und führt keine Aktionen in anderen Systemen aus. Zum Agenten wird er, wenn er Tools bekommt, etwa zum Anlegen einer Buchung, und selbst entscheidet, wann er sie einsetzt.

### Brauche ich KI, um einen Prozess zu automatisieren?

Oft nicht. Wenn die Eingabe in festen Feldern ankommt und die Regeln stabil sind, erledigt ein regelbasierter Workflow die Arbeit günstiger und verhält sich jedes Mal gleich. KI verdient ihren Platz, wenn die Eingabe freier Text, Dokumente oder Sprache ist.

### Kann ich mit einem Workflow anfangen und später einen Agenten ergänzen?

Ja, und das ist die Reihenfolge, die ich empfehle. Der Workflow erledigt vom ersten Tag an die sauberen Fälle und zeigt Ihnen an seinen Fehlern, welche Fälle nicht zu den Regeln passen. Diese Fälle sind die Spezifikation für einen späteren Chatbot oder Agenten.

## Der nächste Schritt

Am schnellsten spüren Sie den Unterschied, wenn Sie einem Agenten bei der Arbeit zusehen. Die Demo eines Vertriebsagenten im [Lab](/de/lab) zeigt jeden Tool-Aufruf, sobald er erfolgt.
