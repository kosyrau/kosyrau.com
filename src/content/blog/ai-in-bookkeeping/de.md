---
title: "KI in der Buchhaltung: was Sie abgeben und was Sie behalten"
description: "Welche Buchhaltungsaufgaben KI übernehmen kann, welche beim Menschen bleiben, wie eine Prüfwarteschlange funktioniert und was Sie an einem Produkt prüfen."
date: 2026-06-28
tags: [Dokumente, Automatisierung]
keywords: ["KI Buchhaltung", "KI im Rechnungswesen", "Buchhaltung automatisieren", "Eingangsrechnungen automatisch verarbeiten", "Bankumsätze automatisch zuordnen", "automatisierte Buchhaltung"]
cover: ./cover.webp
coverAlt: "Stich eines Kontors mit einer Reihe hoher Pulte und einem eisernen Tresor"
---

Buchhaltung besteht vor allem aus Regeln und ist deshalb ein guter Kandidat für KI. Zum Teil verlangt sie ein Urteil und ist deshalb ein riskanter. Dieser Artikel zieht die Grenze zwischen beiden: was Sie abgeben, was Sie behalten, wie die Übergabe beaufsichtigt wird und was Sie an einem Produkt prüfen, bevor Sie ihm Ihre Bücher anvertrauen. Er ist keine Beratung in Buchhaltungsfragen. Die Regeln unterscheiden sich von Land zu Land, klären Sie die Einzelheiten also mit Ihrem Steuerberater.

## Zwei Arten von Arbeit in einem Beruf

Die Woche eines Buchhalters enthält 2 sehr verschiedene Arten von Arbeit.

Die erste ist Abschreiben. Eine Lieferantenrechnung kommt an, und jemand überträgt Lieferant, Datum, Beträge und Steuer in die Buchhaltungssoftware. Auf dem Kontoauszug erscheint eine Zahlung, und jemand sucht die Rechnung, die sie begleicht. Die Antwort steht schon auf dem Papier, und die Arbeit besteht darin, sie zu übertragen.

Die zweite ist Urteilen: ob ein Laptop Aufwand ist oder Anlagevermögen, ob eine Zahlung in dieses Jahr gehört, ob sich Kosten überhaupt absetzen lassen. Hier steht die Antwort nicht auf dem Papier. Sie kommt aus Regeln, aus Erfahrung und am Ende von einem Menschen, der unterschreibt.

Im Kontor des 19. Jahrhunderts gab es dieselbe Teilung. Schreiber übertrugen den ganzen Tag Buchungen, und ein Hauptbuchhalter stand für die Bücher gerade. KI ändert, wer abschreibt. Sie ändert nicht, wer geradesteht.

Ich baue [Accountant AI](/de/work/accountant-ai), eine Plattform, die die Buchhaltung für Unternehmen in Belarus automatisiert: Belege, Bankumsätze, Berichte und Steuern. Sie ist in Entwicklung, das Folgende ist also meine Sicht auf das Problem und kein Bericht über Ergebnisse.

## Was Sie abgeben

Fünf Aufgaben sind regelbasiert genug, um sie einem System zu übergeben, jede mit einer Kontrolle, die beim Menschen bleibt.

| Aufgabe | Was das System tut | Was ein Mensch weiterhin prüft |
|---|---|---|
| Belege lesen | Zieht Lieferant, Datum, Beträge, Steuer und Positionen aus PDFs und Scans | Felder, die das System als zweifelhaft markiert hat |
| Bankumsätze zuordnen | Ordnet jede Zahlung ihrer Rechnung oder bekannten wiederkehrenden Kosten zu | Zahlungen ohne Treffer oder mit mehreren Kandidaten |
| Buchungen kontieren | Schlägt Konto und steuerliche Behandlung aus früheren Buchungen und Regeln vor | Neue Lieferanten, ungewöhnliche Käufe |
| Erinnerungen | Hakt nach Zeitplan bei fehlenden Dokumenten und überfälligen Rechnungen nach | Den Ton gegenüber wichtigen Kunden |
| Berichtsentwürfe | Bereitet die Zahlen der Periode vor und markiert auffällige Bewegungen | Jede Zahl, bevor sie das Unternehmen verlässt |

Das Lesen von Dokumenten ist die ausgereifteste der 5. Ein Modell macht aus einem PDF oder einem Foto Felder, und ein gutes sagt Ihnen zu jedem Feld, wie sicher es sich ist. Die Technik beschreibe ich in [KI-Dokumentenverarbeitung](/de/blog/ai-document-processing).

Zuordnen ist Rechnen plus Geduld. Betrag, Datum, Verwendungszweck und Geschäftspartner passen zusammen oder eben nicht. Viele Buchhaltungsprogramme erledigen einen Teil davon schon mit festen Regeln: QuickBooks Online zum Beispiel hat [Bankregeln](https://quickbooks.intuit.com/learn-support/en-us/banking/how-to-set-and-use-banking-rules-for-downloaded-transactions/00/262188), die wiederkehrende Umsätze kategorisieren. KI dehnt dieselbe Idee auf Fälle aus, die eine feste Regel verfehlt, etwa eine Zahlung, die 3 Rechnungen begleicht.

![Stich einer gusseisernen Kopierpresse mit Spindelgriff und einem gebundenen Buch](./1.webp)

Kontieren heißt, für jede Buchung das Konto und die steuerliche Behandlung zu wählen. Die meisten Buchungen eines Unternehmens wiederholen sich: dieselben Lieferanten, dieselben Arten von Käufen. Ein System, das die Kontierung aus der Historie vorschlägt, liegt bei den Wiederholungen richtig, und es sollte Bescheid sagen, wenn es auf etwas Neues trifft.

Erinnerungen und Berichtsentwürfe brauchen am wenigsten Intelligenz und sparen trotzdem echte Zeit. Ein anderes Produkt von mir, [Vernu](/de/work/vernu), ist um genau eine solche schmale Aufgabe gebaut: verfolgen, ob unterschriebene Buchhaltungsdokumente zurückgekommen sind, und die Geschäftspartner erinnern, wenn nicht. Auch Vernu ist in Entwicklung.

Ein Berichtsentwurf ist nützlich, weil er ein Entwurf ist. Er ist fertig, sobald die Buchungen der Periode drin sind, und ein Mensch kann seine Zeit damit verbringen, die auffälligen Zahlen zu hinterfragen, statt die gewöhnlichen zusammenzutragen.

## Was Sie behalten

Vier Dinge bleiben bei einem Menschen, und kein Produkt sollte etwas anderes behaupten.

**Das Urteil über neue Sachverhalte.** Wenn eine Art von Geschäftsvorfall zum ersten Mal auftritt, muss jemand entscheiden, wie er behandelt wird. Danach kann das System die Entscheidung wiederholen.

**Steuerliche Entscheidungen.** Ob Kosten absetzbar sind, welche Besteuerungsform gilt, wie eine grenzüberschreitende Dienstleistung zu behandeln ist: Diese Entscheidungen haben rechtliche Folgen, und die Regeln ändern sich. Ein System kann die einschlägige Regel zeigen. Die Entscheidung trifft eine qualifizierte Person.

**Die Freigabe.** Eine Periode abzuschließen und einen Bericht einzureichen ist die Erklärung, dass die Zahlen stimmen. Diese Erklärung braucht einen Namen.

**Die Verantwortung.** Sind die Zahlen falsch, treffen die Folgen das Unternehmen und die Personen, die das Gesetz nennt, nicht die Software. Was ein Produkt auch tut: Die Pflicht, korrekte Bücher zu führen, bleibt dort, wo das Gesetz sie hinlegt.

![Stich eines Siegelstempels und Siegellacks neben einem gefalteten Dokument mit Band](./2.webp)

Ein brauchbarer Test für jede einzelne Aufgabe: Fragen Sie, ob sich ein Fehler finden ließe, indem man die Buchung mit einem Dokument vergleicht. Wenn ja, kann die Aufgabe unter Prüfung abgegeben werden. Braucht es Kenntnis des Rechts oder des Geschäfts, um den Fehler zu finden, behalten Sie sie.

## So funktioniert eine Prüfwarteschlange

Die Übergabe ist nur sicher, wenn zweifelhafte Vorgänge bei einem Menschen ankommen. Der Mechanismus heißt Prüfwarteschlange, und er ist einfach.

1. Das System verarbeitet jedes Dokument und gibt jedem Feld einen Konfidenzwert, eine Zahl, die sagt, wie sicher es sich ist.
2. Vorgänge über einem Schwellenwert, den Sie festlegen, gehen direkt als Entwürfe durch.
3. Vorgänge darunter und alles, was eine Regel verletzt, warten in einer Warteschlange, und der Grund steht dabei: neuer Lieferant, Gesamtbetrag ungleich der Summe der Positionen, mögliche Dublette.
4. Ein Mensch öffnet jeden wartenden Vorgang mit dem Originaldokument neben den Feldern, korrigiert ihn oder gibt ihn frei und geht zum nächsten.
5. Korrekturen merkt sich das System, sodass derselbe Lieferant im nächsten Monat nicht wieder in der Warteschlange landet.
6. Auch eine Stichprobe der Vorgänge, die direkt durchgegangen sind, wird geprüft, um selbstsichere Fehler zu erwischen.

Schritt 6 ist der, den man auslässt. Ein System kann zugleich falsch liegen und sich sicher sein, und das findet nur die Stichprobe.

Der Schwellenwert ist ein Regler, keine Tatsache. Stellen Sie ihn am Anfang streng ein, sodass die meisten Vorgänge geprüft werden, und lockern Sie ihn, solange die Fehlerzahl in der Stichprobe niedrig bleibt. Das größere Prinzip, dass ein realistischer Anteil der regelbasierten Arbeit automatisiert wird und der Rest bei Menschen bleibt, steht in [der 60-80-Prozent-Regel](/de/blog/human-in-the-loop).

## Was Sie an einem Produkt prüfen, bevor Sie ihm vertrauen

Eine Demo zeigt das Produkt an seinem besten Tag. Diese 8 Punkte zeigen, wie es sich an Ihrem verhält.

- Es zeigt neben jedem extrahierten Feld das Originaldokument.
- Es sagt, warum ein Vorgang in der Warteschlange liegt und wie sicher es sich beim Rest ist.
- Jede Änderung wird protokolliert: wer oder was welche Buchung geändert hat, und wann.
- Abgeschlossene Perioden sind gesperrt, und das System kann nicht in sie buchen.
- Es kommt mit den Regeln, dem Kontenplan und den Berichtsformaten Ihres Landes zurecht. Ein Produkt, das für ein Steuersystem gebaut wurde, lässt sich nicht auf ein anderes übertragen.
- Sie können alle Ihre Daten in einem brauchbaren Format exportieren.
- Sie wissen, wo die Daten gespeichert sind, wer sie lesen kann und ob sie zum Training von Modellen verwendet werden.
- Es lässt sich an einem vergangenen Monat Ihrer eigenen Dokumente testen, bevor Sie sich festlegen.

Der letzte Punkt ist die eigentliche Probe.

![Stich von zwei Weidenkörben nebeneinander, einer voller gerollter Papiere](./3.webp)

Lassen Sie einen abgeschlossenen Monat durch das Produkt laufen und vergleichen Sie seine Buchungen mit denen Ihres Buchhalters. Zählen Sie 3 Dinge: wie viele Vorgänge direkt durchgingen, wie viele davon falsch waren und wie lange es dauerte, die Warteschlange abzuarbeiten.

## Vorsichtige erste 3 Monate

Vertrauen entsteht in Etappen, und ein Quartal ist dafür ein vernünftiger Zeitraum.

1. **Monat 1: parallel.** Das System verarbeitet jedes Dokument, während der Buchhalter arbeitet wie bisher. Vergleichen Sie am Monatsende die 2 Buchungsstände Zeile für Zeile.
2. **Monat 2: Entwürfe.** Die Buchungen des Systems werden zum Ausgangspunkt, und ein Mensch prüft jede einzelne.
3. **Monat 3: Stichproben.** Vorgänge über dem Schwellenwert gehen mit einer Stichprobe von 10 Prozent durch, und nur die Warteschlange bekommt volle Aufmerksamkeit.

Sagen Sie dem Buchhalter früh, was sich an seiner Arbeit ändert. Wer bisher getippt hat, prüft jetzt und weiß besser als jeder andere, wo der alte Prozess seine Ausnahmen versteckt hat. Aus seinen Korrekturen lernt das System.

Eine Warnung: Tauschen Sie nicht im selben Quartal die Buchhaltungssoftware aus und führen KI ein. Wenn die Zahlen nicht übereinstimmen, wissen Sie nicht, welche Änderung der Grund war.

## Ein Beispiel mit erfundenen Zahlen

Nehmen Sie einen erfundenen Großhändler mit 400 Lieferantenrechnungen im Monat und einem Buchhalter, der 20 Stunden pro Woche mit Erfassen und Zuordnen verbringt.

Zuerst die Warteschlange. Angenommen, das System ist sich bei 85 Prozent der Rechnungen sicher: 400 × 0,85 = 340 gehen direkt durch, und 60 warten auf Prüfung. Bei 2 Minuten pro Stück dauert die Warteschlange 60 × 2 = 120 Minuten.

Eine Stichprobe von 10 Prozent des Rests sind 34 Rechnungen zu je 1 Minute, also 34 Minuten. Die Prüfung kommt auf 154 Minuten im Monat, etwas über 2,5 Stunden.

Von Hand, bei 4 Minuten pro Rechnung, brauchen dieselben 400 Rechnungen 1.600 Minuten, also etwa 27 Stunden.

Nun die Amortisation, mit der Formel aus [So berechnen Sie die Amortisation einer Automatisierung](/de/blog/automation-payback). Angenommen, die Zeit des Buchhalters kostet 30 $ pro Stunde, und 70 Prozent der Arbeit am Erfassen und Zuordnen lassen sich automatisieren.

- Gesparte Stunden: 1 × 20 × 4,33 × 0,7 = 60,6 Stunden im Monat.
- Ersparnis: 60,6 × 30 $ = 1.818 $ im Monat.
- Abzüglich laufender Kosten von 250 $ im Monat: 1.568 $.
- Einmalige Einrichtungskosten von 3.000 $ machen sich in 3.000 $ ÷ 1.568 $ = 1,9 Monaten bezahlt.

Der Buchhalter verschwindet in diesem Beispiel nicht. Etwa 60 Stunden im Monat wandern vom Tippen zum Prüfen, zum Nachhaken und zu den Arbeiten am Monatsende.

## Was KI hier nicht kann

Sie kann kein Dokument verarbeiten, das sie nie bekommen hat. Fehlende Unterlagen sind ein Loch, das kein Modell füllen kann.

Sie kann nicht wissen, was ihr niemand gesagt hat. Eine mündliche Absprache, ein Geschäft, das sich mitten im Jahr ändert, ein privater Einkauf des Inhabers mit der Firmenkarte: Dafür braucht es einen Menschen, der das Unternehmen kennt.

![Stich einer schweren eisernen Geldkassette mit einem Schlüssel im Schloss](./4.webp)

Sie kann sich sicher sein und trotzdem falsch liegen. Ein Sprachmodell erzeugt manchmal einen plausiblen Wert, der nicht auf dem Papier steht, und deshalb muss sich jede Zahl auf einen Beleg zurückführen lassen.

Und sie kann mit Regeländerungen nicht von selbst Schritt halten. Jemand muss dafür zuständig sein, Regeln, Sätze und Berichtsformulare zu aktualisieren, wenn sich das Gesetz ändert.

## Eine Entscheidungsregel

Geben Sie eine Aufgabe ab, wenn sie in großer Menge anfällt, sich von Monat zu Monat wiederholt und sich jedes Ergebnis an einem Beleg prüfen lässt. Beginnen Sie mit dem Lesen von Dokumenten und dem Zuordnen von Bankumsätzen, und halten Sie den Schwellenwert der Warteschlange in den ersten 3 Monaten streng.

Behalten Sie eine Aufgabe, wenn sie eine steuerliche Entscheidung festlegt, eine Periode abschließt oder zum ersten Mal vorkommt.

Wenn ein Produkt die Quelle nicht neben der Zahl zeigen kann oder sich nicht an Ihrem eigenen vergangenen Monat testen lässt, geben Sie ihm nichts ab.

## Häufige Fragen

### Kann KI einen Buchhalter oder Steuerberater ersetzen?

Nein. Sie kann den größten Teil des Tippens und Zuordnens übernehmen, und damit wird aus der Dateneingabe eine Datenprüfung. Urteil, steuerliche Entscheidungen und Freigabe bleiben bei einer qualifizierten Person, ebenso die rechtliche Verantwortung.

### Ist KI-Buchhaltung genau genug, um ihr zu vertrauen?

Bei sauberen, wiederkehrenden Dokumenten kann sie sehr genau sein, und bei ungewöhnlichen macht sie Fehler. Die Genauigkeit bei Ihren eigenen Dokumenten ist die einzige Zahl, die zählt, testen Sie also einen vergangenen Monat und zählen Sie die Fehler. Vertrauen entsteht durch die Prüfwarteschlange und die Stichprobe, nicht durch das Modell allein.

### Welche Buchhaltungsaufgaben sollte man zuerst automatisieren?

Das Lesen von Lieferantenrechnungen und das Zuordnen von Bankumsätzen. Beides fällt in großer Menge an und lässt sich leicht am Original prüfen. Erinnerungen an fehlende Dokumente sind ein günstiger dritter Schritt.

### Ist es sicher, Finanzdokumente einem KI-System zu geben?

Das hängt vom Produkt und von Ihren Pflichten ab. Fragen Sie, wo die Daten gespeichert werden, wer Zugriff hat, ob sie zum Training von Modellen verwendet werden und wie sie gelöscht werden. Wenn Sie Daten anderer Personen verarbeiten, prüfen Sie zuerst, was Ihre lokalen Datenschutzregeln verlangen.

Das Lesen von Dokumenten können Sie selbst ausprobieren, in der Demo eines Dokumentenlesers im [Lab](/de/lab).
