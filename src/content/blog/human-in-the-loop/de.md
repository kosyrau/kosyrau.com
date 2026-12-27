---
title: "Die 60-80-Prozent-Regel: was beim Menschen bleibt"
description: "Der menschliche Teil der Automatisierung: wer prüft, wie die Übergabe läuft, wie viele Stunden bleiben und warum das Ziel 100 % mehr kostet, als es spart."
date: 2026-04-19
tags: [Automatisierung, KI-Agenten]
keywords: ["Human in the Loop", "Human-in-the-Loop Automatisierung", "wie viel lässt sich automatisieren", "KI Prüfung durch Menschen", "Konfidenzschwelle", "Sonderfälle in der Automatisierung"]
cover: ./cover.webp
coverAlt: "Stich einer Wassermühle an einem Bach, an deren Tür der Müller das Mehl prüft"
---

Eine realistische Automatisierung übernimmt 60 bis 80 Prozent einer regelbasierten Aufgabe. Der Rest bleibt als Prüfung und Sonderfälle bei Menschen, und die meisten Pläne vergessen, diesen Teil zu gestalten. Dieser Artikel zeigt, woher die Zahl kommt, wie Sie die Übergabe aufbauen und wie Sie die Stunden zählen, die bleiben.

## Woher die 60 bis 80 Prozent kommen

Jede Routineaufgabe ist eine Mischung von Fällen. Die meisten sind sauber: Das Dokument hat alle Felder, der Kunde ist bekannt, die Beträge gehen auf. Eine Minderheit ist es nicht: Eine Seite fehlt, der Lieferant hat seine Vorlage geändert, zwei Regeln widersprechen sich.

Die sauberen Fälle lassen sich billig automatisieren, weil eine Regel Tausende von ihnen abdeckt. Die unordentlichen sind teuer, weil jede Art ihre eigene Regel braucht, und es gibt viele Arten, jede davon selten.

Ein erfundenes Beispiel: Von 1.000 Lieferantenrechnungen kommen 700 von 20 Stammlieferanten, deren Layout sich nie ändert. Die anderen 300 kommen von 150 Lieferanten, die je 2 schicken. Die erste Gruppe braucht 20 Regeln. Die zweite bräuchte 150.

Deshalb setze ich in [der Amortisationsformel](/de/blog/automation-payback) 60 bis 80 Prozent als automatisierbaren Anteil für regelbasierte Arbeit mit Dokumenten und Dateneingabe an. Das ist eine Spanne zum Planen, kein Versprechen. [Den Prozess vorher zu messen](/de/blog/measure-process-before-automation) zeigt Ihnen, wo in der Spanne Sie liegen.

## Was beim Menschen bleibt

Stellen Sie sich ein Sieb vor. Schütten Sie die Arbeit eines Monats hindurch, und die feinen, gleichmäßigen Körner fallen durch zur Maschine. Was oben liegen bleibt, ist grob und jedes Mal anders. Sie können die Löcher größer machen, aber dann kommen Steine ins Mehl.

![Stich eines runden Holzsiebs mit groben Körnern über einem Haufen feinen Mehls](./1.webp)

Vier Arten von Arbeit bleiben oben liegen, und es sind verschiedene Aufgaben.

| Was bleibt | Was es ist | Beispiel |
|---|---|---|
| Prüfung | Ergebnisse durchsehen, bei denen das System unsicher ist | Ein Gesamtbetrag, der nicht zu den Positionen passt |
| Sonderfälle | Fälle, die das System ablehnt | Eine Dokumentart, die es noch nie gesehen hat |
| Entscheidungen mit Folgen | Schritte, bei denen ein Fehler Geld, Vertrauen oder ein rechtliches Problem kostet | Eine Erstattung freigeben, eine Erklärung unterschreiben |
| Verantwortung | Die Zahlen beobachten und die Regeln nachführen | Ein Lieferant ändert seine Rechnungsvorlage |

Die vierte Zeile ist die, die in den meisten Plänen fehlt. Eine Automatisierung ist eine kleine Maschine, um die sich jemand kümmern muss. Ohne einen Verantwortlichen gerät sie aus dem Takt mit dem Geschäft um sie herum.

Ich leite ein Zertifizierungszentrum, [Belcert BY](/de/work/belcert). Dort bereitet KI die Dokumente vor, und ich arbeite selbst damit. Für Arbeit dieser Art ist meine Regel einfach: Die Maschine bereitet vor, und ein Mensch steht für das Ergebnis ein.

## Konfidenzschwellen

Die Übergabe beginnt mit einer Entscheidung, die das System bei jedem Fall trifft: durchlassen oder an einen Menschen schicken. Ein Schwellenwert ist die Linie zwischen beidem.

Viele KI-Werkzeuge liefern einen Konfidenzwert, eine Zahl, die sagt, wie sicher das Modell nach eigener Angabe ist. Verlassen Sie sich nicht allein darauf. Bauen Sie den Schwellenwert aus Kontrollen, die Sie nachprüfen können:

- alle Pflichtfelder sind vorhanden;
- die Zahlen gehen auf: Die Positionen ergeben den Gesamtbetrag, die Daten stehen in der richtigen Reihenfolge;
- der Datensatz passt zu etwas, das Sie schon kennen, etwa einem Kunden, einer Bestellung oder einem Vertrag;
- der Fall gehört zu einer Art, die das System schon bearbeitet hat.

Ein Fall, der jede Kontrolle besteht, geht durch. Ein Fall, der an einer einzigen scheitert, geht in die Prüfung, und die Kontrolle, an der er gescheitert ist, wird genannt.

![Stich eines runden Messingmanometers mit unbeschriftetem Zifferblatt über einem Handventil](./2.webp)

Beginnen Sie streng. Schicken Sie in den ersten Wochen mehr in die Prüfung, als nötig scheint. Lockern Sie den Schwellenwert Kontrolle für Kontrolle, und nur dann, wenn das Prüfprotokoll zeigt, dass eine Kontrolle nie etwas abfängt.

## Die Prüfwarteschlange

Eine Prüfwarteschlange ist die Liste der Fälle, die auf einen Menschen warten. Wie sie gestaltet ist, entscheidet, ob eine Prüfung 30 Sekunden dauert oder 10 Minuten.

Zeigen Sie Quelle und Ergebnis nebeneinander: links die gescannte Rechnung, rechts die ausgelesenen Felder, das zweifelhafte Feld hervorgehoben. Der Prüfer soll bestätigen oder korrigieren, nicht neu machen. [KI-Dokumentenverarbeitung: von PDF und Scan zu sauberen Daten](/de/blog/ai-document-processing) geht den ganzen Ablauf durch, vom Scan bis zur Buchung.

Halten Sie jede Korrektur und ihren Grund fest. Nach den gesparten Stunden ist dieses Protokoll das Wertvollste, was die Automatisierung hervorbringt. Es sagt Ihnen, welche Regel als nächste dazukommt und welchen Schwellenwert Sie verschieben.

Geben Sie der Warteschlange einen Verantwortlichen und eine Frist. „Geprüft innerhalb von 4 Arbeitsstunden“ ist eine Regel. „Jemand schaut es sich an“ ist der Weg, auf dem Rechnungen zu spät bezahlt werden.

Prüfen Sie in Stapeln, wo die Frist es erlaubt. 20 Fälle in einem Zug abzuarbeiten, zweimal am Tag, kostet weniger Aufmerksamkeit als 40 einzelne Unterbrechungen.

## Stichproben

Fälle, die automatisch durchgehen, brauchen trotzdem einen Blick, denn ein System kann sich sicher sein und falsch liegen. Stichprobe heißt: Ein Mensch prüft zufällig ausgewählte Fälle, die niemand markiert hat.

Eine kleine Stichprobe sagt viel. Angenommen, die wahre Fehlerquote läge bei 1 Prozent. Die Wahrscheinlichkeit, 300 durchgegangene Fälle hintereinander ohne Fehler zu ziehen, wäre dann 0,99, 300-mal mit sich selbst multipliziert, also etwa 5 Prozent. 300 saubere Stichproben sind also ein guter Beleg dafür, dass die Fehlerquote unter 1 Prozent liegt.

Ziehen Sie mehr Stichproben am Anfang und nach jeder Änderung: einer neuen Dokumentart, einem neuen Lieferanten, einem Modell-Update. Ziehen Sie weniger, sobald die Zahlen stabil sind, aber hören Sie nie auf.

![Stich einer Juwelierlupe und einer Pinzette neben einer kleinen Schale mit Uhrenrädchen](./3.webp)

Stichproben haben einen zweiten Nutzen. Wer nur die schwierigen Fälle zu sehen bekommt, verliert das Gefühl für die gewöhnlichen. Lisanne Bainbridge hat das 1983 in einem Aufsatz mit dem Titel [Ironies of automation](https://doi.org/10.1016/0005-1098%2883%2990046-8) beschrieben: Dem Bediener bleiben die Aufgaben, die der Konstrukteur nicht automatisieren konnte, und er bekommt weniger Übung in den Fähigkeiten, die diese Aufgaben verlangen. Regelmäßige Stichproben halten den Prüfer in Übung.

## Eskalation

Eskalation ist das, was passiert, wenn auch der Prüfer nicht sicher ist. Dafür müssen drei Dinge vorab aufgeschrieben sein: eine namentlich genannte Person für jede Art von Problem, eine Frist und was mit dem Fall geschieht, solange er wartet.

Bestehen Sie auf dem dritten. Solange ein Fall wartet, hält das System ihn fest. Es rät nicht, und es schickt dem Kunden kein halb richtiges Ergebnis, damit die Zahlen gut aussehen.

Wenn ein Kunde wartet, sagen Sie ihm, dass sich ein Mensch den Fall ansieht und wann er Antwort bekommt. Eine angekündigte Verzögerung verzeiht man leichter als Schweigen.

## Die menschliche Arbeit in der Amortisationsrechnung

Der übliche Fehler ist, den automatisierten Anteil so zu rechnen, als koste der Rest nichts zusätzlich. Hier ist ein Beispiel mit erfundenen Zahlen, das beide Seiten rechnet.

3 Mitarbeiter verbringen jeweils 10 Stunden pro Woche damit, Lieferantendokumente zu erfassen: 3 × 10 × 4,33 = 129,9, also rund 130 Stunden im Monat. Bei 10 Minuten pro Dokument sind das 780 Dokumente. Ihre Zeit kostet 25 $ pro Stunde.

Nach der Automatisierung teilen sich die 780 Dokumente in 3 Gruppen:

- **60 % gehen automatisch durch: 468 Dokumente.** Eine Stichprobe von 10 % wird mit je 2 Minuten geprüft: 47 × 2 = 94 Minuten oder 1,6 Stunden.
- **30 % gehen in die Prüfung: 234 Dokumente.** Bei je 4 Minuten, mit Quelle und Ergebnis nebeneinander, sind das 936 Minuten oder 15,6 Stunden.
- **10 % sind Sonderfälle, die von Hand erledigt werden: 78 Dokumente.** Das sind die schwierigen, mit je 12 Minuten: 936 Minuten oder 15,6 Stunden.

Rechnen Sie 4 Stunden im Monat für den Verantwortlichen dazu, der die Protokolle liest und die Regeln nachführt.

Menschliche Arbeit nach der Automatisierung: 1,6 + 15,6 + 15,6 + 4 = 36,8 Stunden im Monat. Gesparte Stunden: 130 − 36,8 = 93,2, das sind 72 % des Ausgangswerts. Beachten Sie: 60 Prozent der Fälle, die automatisch durchgehen, und 72 Prozent gesparte Stunden sind zwei verschiedene Zahlen. Die Formel braucht die zweite.

In Geld sind das 93,2 × 25 $ = 2.330 $ im Monat. Angenommen, das System kostet 8.000 $ in der Umsetzung und 150 $ im Monat im Betrieb. Die Nettoersparnis beträgt 2.180 $ im Monat, und die Amortisationszeit ist 8.000 $ ÷ 2.180 $ = 3,7 Monate.

Ein Plan, der von 100 Prozent ausgegangen wäre, hätte 3.250 $ im Monat und eine Amortisation in 2,5 Monaten versprochen. Er hätte außerdem niemanden für die 36,8 Stunden eingeplant, etwa 8,5 Stunden pro Woche, die weiterhin einen Menschen brauchen.

## Der Preis für das Ziel 100 Prozent

Wer volle Automatisierung anpeilt, schafft sich vier Probleme.

Die Umsetzung wird nie fertig. Für die ersten 70 Prozent der Fälle reichten ein paar Regeln. Jedes weitere Prozent braucht eine neue Regel für einen selteneren Fall, also steigen die Kosten pro Fall, während die Ersparnis pro Fall gleich bleibt.

![Stich einer Holzleiter an einer Backsteinmauer, die kurz vor der Mauerkrone endet](./4.webp)

Das System fängt an zu raten. Ohne einen Weg zu einem Menschen muss ein Fall, der zu keiner Regel passt, trotzdem irgendwohin, also wird er in die nächstliegende gepresst. Diese Fehler sind still. Sie können Wochen später als Kundenbeschwerde oder als falsche Zahlung auftauchen.

Die Leute hören auf hinzusehen. Wenn ein System meistens recht hat, fangen Prüfer an freizugeben, ohne zu lesen. Der Effekt ist so bekannt, dass die KI-Verordnung der EU ihn beim Namen nennt: [Artikel 14](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14) verlangt, dass die Menschen, die Hochrisiko-KI-Systeme beaufsichtigen, sich des „Automatisierungsbias“ bewusst bleiben, der Neigung, sich zu sehr auf die Ausgabe zu verlassen.

Für die Reste ist niemand zuständig. Die Sonderfälle kommen trotzdem, aber weil der Plan sagte, es gebe keine, landen sie bei dem, der gerade am nächsten steht, im ungünstigsten Moment.

Ein System, das für 70 Prozent ausgelegt ist und eine gute Übergabe hat, schlägt ein System, das für 100 Prozent ausgelegt ist und keine hat.

## Was die Regel Ihnen nicht sagen kann

Die Spanne gilt für regelbasierte Arbeit mit Dokumenten und Dateneingabe. Andere Arbeit landet woanders. Eine vollständig strukturierte Aufgabe, etwa Bestellungen aus dem Webshop in eine Buchhaltung zu übertragen, kann deutlich über der Spanne liegen. Eine Aufgabe, die auf Urteilsvermögen beruht, kann weit darunter fallen und es womöglich gar nicht wert sein, automatisiert zu werden, wie ich in [Prozesse, die ich nicht automatisieren würde](/de/blog/processes-not-to-automate) begründe.

Der Anteil steht auch nicht fest. Ein System, das bei 60 Prozent beginnt, kann steigen, wenn das Prüfprotokoll zeigt, welche Regeln dazukommen sollten. Planen Sie mit dem Anfangswert und betrachten Sie den Rest als Zugabe.

Die Regel sagt nichts über das Recht. In manchen Bereichen muss ein Mensch die Entscheidung treffen oder bestätigen, egal was das System kann. Prüfen Sie die aktuellen Regeln für Ihre Branche oder lassen Sie sich fachlich beraten.

Und es ist eine Regel über Aufgaben, nicht über Stellen. Wer 70 Prozent der Stunden aus einer Aufgabe herausnimmt, nimmt nicht 70 Prozent eines Menschen heraus. Es ändert, was dieser Mensch am Dienstagnachmittag tut.

## Die Entscheidungsregel

Automatisieren Sie eine Aufgabe, wenn Sie drei Dinge auf eine Seite schreiben können: wer prüft, wie lange ein Fall warten darf und was das System tut, wenn es nicht sicher ist.

Wenn Sie den Prüfer nicht benennen können, sind Sie nicht so weit, egal wie gut die Technik ist.

Erhöhen Sie den automatisierten Anteil nur auf Belege hin: eine Kontrolle, die in einem Monat nichts abgefangen hat, oder 300 saubere Stichproben in Folge. Erhöhen Sie ihn nie, weil die Warteschlange lästig ist.

## Häufige Fragen

### Was bedeutet Human in the Loop?

Es bedeutet, dass ein Mensch die Arbeit eines automatisierten Systems an festgelegten Stellen prüft, korrigiert oder freigibt, statt dass das System ganz allein läuft. In der Praxis sind das eine Prüfwarteschlange für unsichere Fälle, Stichproben beim Rest und eine namentlich genannte Person für Probleme.

### Wie viel von einer Stelle kann KI automatisieren?

Zählen Sie Aufgaben, nicht Stellen. Bei regelbasierten Aufgaben mit Dokumenten und Dateneingabe planen Sie mit 60 bis 80 Prozent der Stunden, der Rest bleibt als Prüfung und Sonderfälle. Messen Sie Ihren eigenen Prozess, bevor Sie einer allgemeinen Zahl vertrauen. Dieselbe Rechnung hilft vor einer Stellenanzeige: [KI-Mitarbeiter oder neue Einstellung](/de/blog/ai-employee-or-new-hire).

### Frisst die Prüfung durch Menschen die Ersparnis der Automatisierung auf?

Nicht, wenn die Prüfung gut gestaltet ist. Ein vorbereitetes Ergebnis zu bestätigen kostet einen Bruchteil der Zeit, die die Arbeit von Grund auf braucht, deshalb bleiben die meisten Stunden gespart, auch wenn ein Drittel der Fälle geprüft wird. Die Ersparnis verschwindet erst, wenn Prüfer die Arbeit noch einmal machen müssen.

### Wann kann ich den Prüfschritt weglassen?

Lockern Sie ihn Kontrolle für Kontrolle, wenn das Protokoll zeigt, dass eine Kontrolle keine Fehler mehr abfängt. Behalten Sie die Stichproben dauerhaft bei, auch in geringem Umfang. Sie sind Ihr einziger Blick auf die Fälle, die niemand markiert hat.

## Der nächste Schritt

Wenn Sie Ihre eigenen Zahlen im [Amortisationsrechner](/de/lab#roi) durchrechnen, setzen Sie den automatisierbaren Anteil auf 70 Prozent, nicht auf 100 Prozent.
