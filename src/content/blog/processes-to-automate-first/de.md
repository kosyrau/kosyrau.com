---
title: "Zwölf Prozesse, die ein Dienstleister zuerst automatisiert"
description: "12 Prozesse, die ein kleiner Dienstleister automatisieren kann, in Rangfolge: was jeweils Handarbeit bleibt und wie Sie Ihre Liste nach Amortisation ordnen."
date: 2026-06-12
tags: [Automatisierung, ROI]
keywords: ["was zuerst automatisieren", "Geschäftsprozesse automatisieren", "Prozesse automatisieren Beispiele", "Automatisierung für kleine Unternehmen", "Automatisierung für Dienstleister"]
cover: ./cover.webp
coverAlt: "Stich einer Reihe von Windmühlen an einem Kanaldeich unter offenem Himmel"
---

Die meisten kleinen Dienstleister wissen, dass sie etwas automatisieren sollten, und kommen bei der Frage, was genau, nicht weiter. Hier ist die Reihenfolge, in der ich vorgehen würde: 12 Prozesse, was die Automatisierung jeweils übernimmt, was beim Menschen bleibt, und eine Formel, mit der Sie die Liste für Ihr eigenes Unternehmen neu ordnen.

## Wie die Liste geordnet ist

Die Reihenfolge folgt 4 Tests.

1. **Häufigkeit.** Die Aufgabe fällt viele Male pro Woche an, also summieren sich kleine Ersparnisse.
2. **Regeln.** Ein neuer Mitarbeiter könnte sie nach einer einseitigen Anleitung erledigen.
3. **Kosten der Verzögerung.** Ein langsamer oder verpasster Schritt kostet nicht nur Zeit, sondern auch Geld.
4. **Aufwand.** Sie lässt sich mit Werkzeugen bauen, die Sie schon haben.

Ein Prozess, der alle 4 besteht, kommt nach oben. Deshalb beginnt die Liste dort, wo Geld ins Unternehmen kommt, bei den neuen Anfragen, und endet beim internen Berichtswesen.

Den Aufwand gibt es in 3 Größen. Klein heißt: ein paar Stunden bis 2 Tage Einrichtung in einem Werkzeug wie n8n, Make oder Zapier. Mittel heißt: 3 bis 10 Arbeitstage. Groß heißt: 2 bis 4 Wochen, meist weil Dokumente oder mehrere Systeme im Spiel sind.

Das sind meine Arbeitsschätzungen für ein Unternehmen, das schon ein CRM und ein gemeinsames Postfach hat. Mit Ihren Werkzeugen verschieben sie sich.

| # | Prozess | Was die Automatisierung übernimmt | Was Handarbeit bleibt | Aufwand |
|---|---|---|---|---|
| 1 | Lead-Erfassung im CRM | Macht aus jedem Formular, jeder E-Mail und jeder Nachricht einen Deal mit Quelle | Den Lead qualifizieren | Klein |
| 2 | Erste Antwort | Schickt binnen Minuten eine Eingangsbestätigung und benennt einen Verantwortlichen | Die eigentliche Antwort und das Telefonat | Klein |
| 3 | Nachfassen | Legt eine Aufgabe an, wenn es um einen Deal still wird | Was man sagt und wann man aufhört | Klein |
| 4 | Terminvergabe | Bietet freie Termine an, trägt sie in den Kalender ein, schickt Erinnerungen | Ausnahmen und Verschiebungen | Klein |
| 5 | Angebote aus Vorlagen | Füllt eine Vorlage aus dem Deal und einer Preisliste | Preisentscheidung, Freigabe | Mittel |
| 6 | Rechnungen | Erstellt die Rechnung aus dem angenommenen Angebot, mahnt verspätete Zahlungen an | Streitfälle, Ausbuchungen | Mittel |
| 7 | Bewertungsanfragen | Fragt jeden Kunden, sobald der Auftrag abgeschlossen ist | Auf Bewertungen antworten | Klein |
| 8 | Onboarding-E-Mails | Schickt die Begrüßung, die Checkliste und die nächsten Schritte | Das Auftaktgespräch | Klein |
| 9 | Datenerfassung aus Dokumenten | Liest PDFs und Scans in Felder ein | Prüfung zweifelhafter Felder | Groß |
| 10 | Posteingang vorsortieren | Versieht eingehende Post mit Labels, leitet sie weiter, entwirft Routineantworten | Alles Heikle, das Absenden | Mittel |
| 11 | Gesprächsnotizen | Macht aus einem Telefonat eine Zusammenfassung und Aufgaben im CRM | Die Zusammenfassung prüfen | Mittel |
| 12 | Wochenberichte | Trägt die Zahlen jeden Montag auf einer Seite zusammen | Lesen und entscheiden | Mittel |

Lesen Sie die Tabelle als Ausgangsreihenfolge, nicht als Gesetz. Ein Unternehmen, das 5 Angebote im Monat verschickt und 300 Dokumente bekommt, ordnet anders, und die Formel weiter unten klärt solche Fälle.

## Leads: Erfassung, erste Antwort und Nachfassen

Die ersten 3 gehören zusammen, denn jeder schützt Umsatz, für dessen Anbahnung Sie schon bezahlt haben.

Lead-Erfassung heißt: Keine Anfrage hängt davon ab, dass jemand sie abtippt. Ein abgeschicktes Formular, eine E-Mail an die Vertriebsadresse und eine Chatnachricht legen jeweils einen Deal im CRM an, mit vermerkter Quelle. Diese Website arbeitet so: Anfragen aus dem Formular und Zahlungen über PayPal kommen als Deals in dem CRM an, das ich dafür gebaut habe.

![Stich einer Ladenglocke aus Messing an einer gebogenen Feder über einer Tür](./1.webp)

Die erste Antwort ist eine Eingangsbestätigung, die binnen Minuten rausgeht und sagt, wer antwortet und wann. Die eigentliche Antwort kommt weiterhin von einem Menschen. Warum die Minuten zählen, ist das Thema von [Speed to Lead](/de/blog/speed-to-lead).

Das Nachfassen ist der günstigste der 3. Eine Regel achtet auf Deals, bei denen eine festgelegte Zahl von Tagen nichts passiert ist, und legt eine Aufgabe für den Verantwortlichen an. Das CRM dieser Website hat die einfachste Form einer solchen Regel: Kommt ein Deal in eine Phase, erscheint eine Aufgabe. Was geschrieben wird und wann ein Lead tot ist, entscheidet weiterhin der Mensch.

Unter allen 3 liegt eine Voraussetzung: ein einziger Ort, an dem die Deals liegen. Sind die Anfragen über 2 Postfächer, eine Tabelle und irgendein Handy verstreut, legen Sie zuerst diesen Ort fest. Ein einfaches CRM genügt.

## Geld: Termine, Angebote und Rechnungen

Die Terminvergabe steht an vierter Stelle, weil sie bei jeder Buchung einen ganzen E-Mail-Wechsel einspart. Eine Buchungsseite zeigt freie Termine aus dem Kalender, der Kunde wählt einen aus, und vor dem Besuch gehen Erinnerungen raus. Menschen greifen ein, wenn ein Auftrag 2 Teams braucht oder ein Termin verschoben werden muss.

Angebote brauchen länger in der Umsetzung, weil sie Ihre Preisliste in strukturierter Form voraussetzen. Gibt es die, ist ein Angebot für einen Standardauftrag eine Vorlage, die aus dem Deal gefüllt wird: Kunde, Leistungsumfang, Mengen, Preise. Ich würde eine Freigabe durch einen Menschen beibehalten, bevor irgendetwas mit einem Preis das Haus verlässt.

![Stich einer offenen Geldkassette neben einem Belegspieß und einem Federhalter](./2.webp)

Rechnungen ergeben sich aus den Angeboten. Das angenommene Angebot wird zur Rechnung, ohne dass jemand etwas neu eintippt, und bei verspäteter Zahlung gehen nach Plan höfliche Erinnerungen raus. Streitfälle und Ausbuchungen bleiben bei einem Menschen. Eine Rechnung muss außerdem den Buchführungs- und Steuerregeln Ihres Landes entsprechen. Klären Sie den Aufbau deshalb einmal mit Ihrem Buchhalter.

## Kunden nach dem Verkauf: Bewertungen, Onboarding und Dokumente

Bewertungsanfragen sind klein und stetig. Wird ein Auftrag als erledigt markiert, bekommt der Kunde eine einzige Nachricht mit einem direkten Link. Schicken Sie sie jedem Kunden auf dieselbe Weise: Die [Bewertungsrichtlinie](https://support.google.com/contributionpolicy/answer/7400114) von Google erlaubt keine Anreize, und sie erlaubt nicht, nur die Kunden zu fragen, von denen Sie Zufriedenheit erwarten.

Onboarding-E-Mails machen aus einem unterschriebenen Vertrag eine Abfolge: eine Begrüßung, was Sie vom Kunden brauchen, was in Woche 1 passiert. Die Abfolge einmal zu schreiben ist der größte Teil der Arbeit. Bleiben Sie bei 3 oder 4 Nachrichten, jede mit einer einzigen Bitte.

Die Datenerfassung aus Dokumenten ist der erste Punkt der Liste, bei dem Regeln allein nicht reichen und KI nötig ist. Ein Modell liest das PDF oder den Scan, füllt die Felder und markiert die, bei denen es unsicher ist, damit ein Mensch sie prüft. Sie steht auf Platz neun, weil sie den größten Aufwand macht, nicht weil sie am wenigsten spart. In einem Unternehmen, das vom Papierkram lebt, verdient sie vielleicht den ersten Platz.

Ich betreibe ein Zertifizierungszentrum, Belcert BY, in dem die Vorbereitung von Dokumenten mit KI automatisiert ist, und ich nutze das selbst. Die Methode steht in [KI-Dokumentenverarbeitung](/de/blog/ai-document-processing).

## Aufmerksamkeit: Posteingang, Gesprächsnotizen und Wochenberichte

Die letzten 3 sparen eher Aufmerksamkeit als Stunden. Deshalb lässt sich ihre Amortisation schwerer belegen.

Die Vorsortierung des Posteingangs ordnet eingehende Post einigen wenigen Labels zu, leitet jede Nachricht an die richtige Person weiter und entwirft Antworten auf Routinefragen. Abgeschickt wird die Antwort von einem Menschen. Ich würde ein System erst dann selbst aus einem gemeinsamen Postfach senden lassen, wenn seine Entwürfe wochenlang gestimmt haben.

![Stich eines hölzernen Regals mit Postfächern, obenauf eine Handglocke](./3.webp)

Gesprächsnotizen machen aus einem aufgezeichneten Telefonat eine kurze Zusammenfassung, die vereinbarten nächsten Schritte und Aufgaben im CRM. Wer das Gespräch geführt hat, prüft die Zusammenfassung. Für das Aufzeichnen von Telefonaten gelten Einwilligungsregeln, die je nach Land und Bundesstaat verschieden sind. Prüfen Sie Ihre, bevor Sie es einschalten.

Der Wochenbericht holt jeden Montag dieselben Zahlen aus denselben Quellen: neue Leads, verschickte Angebote, erledigte Aufträge, überfällige Rechnungen. Er steht am Ende, weil niemand einen Kunden verliert, wenn der Bericht zu spät kommt. Er lohnt sich trotzdem, denn er zeigt, ob die anderen 11 funktionieren.

## Ihre eigene Reihenfolge mit der Amortisationsformel

Meine Reihenfolge ist ein Ausgangspunkt. Ihre hängt davon ab, wohin Ihre Stunden gehen, und das klärt eine einzige Formel. Sie stammt aus [So berechnen Sie die Amortisation einer Automatisierung](/de/blog/automation-payback):

- Gesparte Stunden pro Monat = Personen × Stunden pro Woche × 4,33 × automatisierbarer Anteil.
- Ersparnis pro Monat = gesparte Stunden × Kosten pro Stunde.
- Amortisationszeit = Kosten der Umsetzung ÷ Ersparnis pro Monat.

Beim Anteil sind für regelbasierte Arbeit 60 bis 80 Prozent realistisch. Der Rest bleibt als Kontrolle und Sonderfälle bei den Mitarbeitern.

Wenn Sie Ihre Stunden noch nicht kennen, beginnen Sie mit der Checkliste „Wo die Stunden bleiben“ im [Lab](/de/lab). Sie nennt 10 Stellen, an denen kleine Teams Zeit an Handarbeit verlieren, und mit ihr finden Sie Ihre Kandidaten schnell.

## Ein Beispiel mit erfundenen Zahlen

Nehmen Sie einen erfundenen Garten- und Landschaftsbaubetrieb mit 9 Mitarbeitern. Der Inhaber wählt 4 Kandidaten aus und füllt für jeden die Formel aus.

| Prozess | Personen × Stunden pro Woche | Anteil | Gesparte Stunden pro Monat | Kosten pro Stunde | Ersparnis pro Monat | Kosten der Umsetzung | Amortisation |
|---|---|---|---|---|---|---|---|
| Lead-Erfassung und erste Antwort | 2 × 4 | 80 % | 27,7 | 30 $ | 831 $ | 1.500 $ | 1,8 Monate |
| Angebote aus Vorlagen | 1 × 8 | 60 % | 20,8 | 45 $ | 936 $ | 4.000 $ | 4,3 Monate |
| Wochenbericht | 1 × 2 | 80 % | 6,9 | 60 $ | 414 $ | 3.000 $ | 7,2 Monate |
| Gesprächsnotizen | 3 × 1 | 70 % | 9,1 | 30 $ | 273 $ | 3.500 $ | 12,8 Monate |

Die erste Zeile, durchgerechnet: 2 × 4 × 4,33 × 0,8 = 27,7 Stunden. 27,7 × 30 $ = 831 $. 1.500 $ ÷ 831 $ = 1,8 Monate.

Die Lead-Erfassung macht sich zuerst bezahlt, die Angebote als Zweites und der Bericht als Drittes. Die Gesprächsnotizen brauchen über ein Jahr, also warten sie.

![Stich eines hölzernen Abakus neben einem kleinen Stapel Münzen](./4.webp)

Beachten Sie: Die Angebote sparen jeden Monat am meisten Geld und landen trotzdem auf Platz zwei, weil ihre Umsetzung mehr kostet. Eine Rangliste allein nach der monatlichen Ersparnis hätte das teuerste Projekt an die erste Stelle gesetzt.

## Was die Liste auslässt

Die Formel zählt Stunden und sonst nichts. Sie zählt nicht die Anfrage, die Sie gewinnen, weil die Antwort nach 5 Minuten kam, und nicht den Kunden, den Sie behalten, weil die Rechnung stimmte. Das ist ein Grund, warum die Lead-Erfassung auf meiner Liste auch dort an erster Stelle steht, wo die Stunden gering sind.

Die Liste setzt außerdem voraus, dass der Prozess funktioniert. Wer einen kaputten Prozess automatisiert, bekommt dieselben Fehler, nur schneller. Und manche Arbeit sollte mit Absicht Handarbeit bleiben: Ich führe eine eigene Liste von [Prozessen, die ich nicht automatisieren würde](/de/blog/processes-not-to-automate).

Auch die laufenden Kosten fehlen. Abos und KI-Nutzung gehen von der monatlichen Ersparnis ab, und jede Automatisierung braucht jemanden, der merkt, wenn sie stehen bleibt.

## Eine Entscheidungsregel

Wählen Sie einen Prozess. Liegt seine Amortisation unter einem Jahr und besteht er die 4 Tests, setzen Sie ihn um, lassen Sie ihn einen Monat laufen und wählen Sie erst dann den nächsten. Liegt die Amortisation über 2 Jahren, automatisieren Sie zuerst etwas anderes.

Fangen Sie nicht 3 auf einmal an. Jeder verändert, wie die Leute arbeiten, und ein Team verkraftet eine Änderung nach der anderen besser als mehrere zugleich.

## Häufige Fragen

### Was sollte ein kleines Unternehmen zuerst automatisieren?

Beginnen Sie mit dem Weg einer neuen Anfrage: Erfassung im CRM, eine sofortige erste Antwort und eine Regel fürs Nachfassen. Das ist günstig umzusetzen, es passiert jeden Tag, und ein verpasster Schritt kostet einen Verkauf. Den Rest lassen Sie dann von der Amortisationsformel ordnen.

### Was kostet es, einen Geschäftsprozess zu automatisieren?

Die Spanne reicht von ein paar Stunden Einrichtung in einem Werkzeug, für das Sie ohnehin zahlen, bis zu mehreren Wochen individueller Arbeit. Mein eigener Automation Sprint zum Festpreis, der einen Prozess in 2 bis 4 Wochen von Anfang bis Ende automatisiert, beginnt zum Zeitpunkt des Schreibens bei 3.500 $. Vergleichen Sie jeden Preis mit der monatlichen Ersparnis aus der Formel, bevor Sie zusagen.

### Welche Aufgaben sollte man nicht automatisieren?

Arbeit, die von Urteilsvermögen, Vertrauen oder einer Beziehung abhängt: ein schwieriges Gespräch, ein Endpreis für einen ungewöhnlichen Auftrag, die Entscheidung, einen Kunden abzulehnen. Auch seltene Aufgaben fallen durch, denn die Umsetzung kostet mehr als die Stunden, die sie spart.

### Brauche ich dafür KI, oder reichen einfache Regeln?

Der größte Teil der Liste braucht nur Regeln: Wenn dies passiert, tue das. KI verdient ihren Platz dort, wo die Eingabe unordentlicher Text ist, etwa Dokumente, E-Mails und Telefonate. Nehmen Sie das einfachere Werkzeug, wann immer es die Arbeit erledigt.

Setzen Sie die Zahlen Ihres besten Kandidaten in den [Amortisationsrechner](/de/lab#roi) ein und sehen Sie, auf welcher Seite der Jahresmarke er landet.
