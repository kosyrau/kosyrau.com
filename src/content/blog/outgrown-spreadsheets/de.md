---
title: "Aus Excel herausgewachsen? Die Anzeichen und wohin danach"
description: "Sieben Anzeichen, dass eine Firma ihren Tabellen entwachsen ist, vier Wege von der aufgeräumten Tabelle bis zur eigenen App und ein Umzug ohne Datenverlust."
date: 2026-12-13
tags: [Betrieb, Entwicklung]
keywords: ["Excel herausgewachsen", "Excel durch Datenbank ersetzen", "Excel Alternative für kleine Unternehmen", "aus Tabelle eine App machen", "von Excel zum CRM wechseln", "wann Excel ablösen"]
cover: ./cover.webp
coverAlt: "Stich eines Schreibers auf einem hohen Hocker an einem Stehpult voller aufgeschlagener Hauptbücher, umgeben von schiefen Bücherstapeln und herabfallenden Blättern"
---

Fast jedes System, das ich gebaut habe, begann als die Tabelle von irgendjemandem. Das ist ein Kompliment an die Tabelle. Sie hat es einer Firma erlaubt, einen Prozess zu führen, bevor jemand genau wusste, wie dieser Prozess aussieht. Der Ärger beginnt später, wenn die Tabelle zum System geworden ist, ohne dass das jemand entschieden hat.

Dieser Artikel nennt die Anzeichen, die vier Auswege und einen Umzug, bei dem weder Daten noch das Vertrauen des Teams verloren gehen.

## Warum Tabellen am Anfang gewinnen

Jeder kann eine öffnen, in einer Sekunde eine Spalte hinzufügen und an einem Nachmittag einen Bericht bauen. Es gibt keinen Anbieter, keine Schulung und keinen Vertrag. Wenn eine Person eine Sache verfolgt, ist eine Tabelle das richtige Werkzeug, und das sage ich Kunden auch.

Die Grenzen liegen nicht dort, wo die meisten sie suchen. Ein Excel-Blatt fasst [1.048.576 Zeilen mal 16.384 Spalten](https://support.microsoft.com/de-de/excel/excel-specifications-and-limits). Google Tabellen hat sein Limit im September 2026 [verdoppelt](https://workspaceupdates.googleblog.com/2026/09/doubled-cell-limits-in-google-sheets-now-generally-available.html), auf 20 Millionen Zellen pro Datei. Kaum ein kleines Unternehmen kommt in die Nähe dieser Zahlen. Es stößt stattdessen an die Grenzen der Menschen: mehrere bearbeiten eine Datei, kopieren zwischen Dateien und vertrauen Formeln, die nur einer von ihnen versteht.

## Sieben Anzeichen, dass Sie herausgewachsen sind

1. **Niemand weiß sicher, welche Datei stimmt.** „Kunden_final_v3“ steckt in einem Mailanhang, und jemand hat letzte Woche „Kunden_final_v2“ aktualisiert.
2. **Eine Person versteht die Formeln.** Ist sie im Urlaub, rührt niemand die Tabelle an, oder jemand tut es und macht sie kaputt.
3. **Dieselben Daten werden zweimal eingegeben.** Ein neuer Auftrag kommt in das Auftragsblatt, dann in das Rechnungsblatt, dann in den Lieferplan.
4. **Die Tabelle soll können, was sie nicht kann.** Erinnerungen, Status mit mehreren Schritten, „sag mir, wenn sich das ändert“, unterschiedliche Rechte für unterschiedliche Zeilen.
5. **Man überschreibt sich gegenseitig.** Den Versionsverlauf gibt es, aber geöffnet wird er erst im Streit.
6. **Sensible Daten liegen in einer Datei, die jeder weiterleiten kann.** Gehälter, Kundenadressen oder Ausweisnummern auf einem Blatt, und die ganze Datei ist einen Download entfernt.
7. **Der Wochenbericht ist Handarbeit.** Jemand verbringt den Montagmorgen damit, Bereiche in eine Übersicht zu kopieren.

Ein Anzeichen ist lästig. Ab drei kostet Sie die Tabelle wahrscheinlich mehr, als ein System kosten würde.

![Stich eines hohen, zur Seite geneigten Stapels gebundener Hauptbücher](./1.webp)

## Die Kosten, die man nicht sieht: Fehler

Fehler in Tabellen sind leise. Eine Formel, die eine Zeile daneben greift, liefert trotzdem eine Zahl, und die Zahl wirkt plausibel.

Raymond Panko von der University of Hawaii hat Prüfungen echter Tabellen gesammelt. In den Prüfungen ab 1997 enthielten [49 von 54 Tabellen](https://arxiv.org/pdf/0802.3457.pdf), also 91 %, Fehler. In den Laborexperimenten, die er ausgewertet hat, machten Menschen in mindestens 1 bis 2 % der Zellen, die sie anlegten, einen Fehler. Bei dieser Quote enthält eine Arbeitsmappe mit 1.000 Formeln zehn oder mehr falsche.

Der bekannteste Fall betraf ein Dateiformat, keine Formel. Im Herbst 2020 fehlten in den Zahlen von Public Health England [15.841 positive COVID-Fälle](https://www.itnews.com.au/news/file-format-fail-behind-englands-covid-case-underreporting-554318) aus der Zeit vom 25. September bis 2. Oktober. Die Testergebnisse wurden in das alte .XLS-Format geladen, das bei 65.536 Zeilen endet, und die Fälle jenseits der Grenze wurden ignoriert.

Ihre Tabelle wird nie eine nationale Epidemie enthalten. Sie wird eine Rechnung enthalten, die nie verschickt wurde, weil ein Filter ihre Zeile ausgeblendet hat.

![Stich einer Schreibfeder und eines Tintenfasses neben einem Tintenklecks auf liniertem Papier](./2.webp)

## Vier Auswege

| Ausweg | Passt, wenn | Laufende Kosten | Was Sie aufgeben |
| --- | --- | --- | --- |
| Eine aufgeräumte Tabelle | 1 bis 3 Personen, ein Prozess, das Problem ist die Struktur | Nichts Neues | Weiterhin keine Erinnerungen, keine Rechte pro Zeile, kein verlässlicher Verlauf |
| Eine No-Code-Datenbank | Bis etwa 15 Personen, ein Prozess, der sich noch ändert, Bedarf an Formularen und Ansichten | Ein Preis pro Nutzer und Monat | Datensatzlimits pro Tarif, eine Rechnung, die mit dem Team wächst |
| Fertige Software für die Aufgabe | Der Prozess ist Standard: Vertrieb, Buchhaltung, Lager | Ein Preis pro Nutzer und Monat | Ihr Prozess passt sich dem Werkzeug an |
| Eine eigene App | Der Prozess ist Ihr Vorteil, oder kein Werkzeug passt ohne Tabelle daneben | Hosting und Wartung | Sie zahlen die Umsetzung und brauchen jemanden, der sie betreut |

### Eine aufgeräumte Tabelle

Oft ist die günstigste Lösung Struktur. Eine Tabelle pro Art von Daten (Kunden, Aufträge, Zahlungen), eine Zeile pro Datensatz, eine ID in der ersten Spalte, Auswahllisten statt Freitext, gesperrte Formelspalten und eine verantwortliche Person. Viele Tabellen, die ich sehe, halten nach einem solchen Tag noch ein Jahr.

### Eine No-Code-Datenbank

Werkzeuge wie Airtable sehen aus wie eine Tabelle, speichern Datensätze aber richtig: Verknüpfungen zwischen Tabellen, Formulare für die Eingabe, eine Ansicht pro Rolle, ein Verlauf pro Datensatz und einfache Automatisierungen. Sie passen zu einem Prozess, der sich noch ändert. Prüfen Sie das Datensatzlimit des Tarifs und den Preis pro Platz, wenn das Team wächst. Beides bestimmt die Rechnung im zweiten Jahr.

### Fertige Software

Steckt in Ihrer Tabelle eine Vertriebspipeline, kaufen Sie ein CRM. Stecken Rechnungen darin, nehmen Sie eine Buchhaltungssoftware. Die Frage ist, wie viel Ihres Prozesses das Werkzeug abdeckt. Meine Methode dafür steht in [Bauen oder kaufen](/de/blog/build-or-buy-software): Jeder Schritt, den das Werkzeug nicht kann, wandert zurück in eine Tabelle daneben.

### Eine eigene App

Eine kleine Datenbank mit Formularen, Rollen und Berichten, gebaut um Ihren Prozess herum. Früher war das der teure Weg. Mit KI-Werkzeugen zum Programmieren dauert eine erste Version für einen internen Prozess Wochen statt Monate, solange jemand mit Erfahrung den Code prüft (siehe [Vibe Coding für Gründer](/de/blog/vibe-coding-for-founders)). Für mein eigenes Geschäft habe ich diesen Weg gewählt, die Gründe stehen in [Warum diese Website auf einem selbst gebauten CRM läuft](/de/blog/building-my-own-crm).

Büros im späten 19. Jahrhundert haben denselben Schritt gemacht. Gebundene Hauptbücher wichen Karteikästen und Aktenschränken, in denen man einen Datensatz herausnehmen, korrigieren und zurückstellen konnte, ohne das ganze Buch abzuschreiben. Eine Datenbank ist der Karteikasten. Die Tabelle ist immer noch das Hauptbuch.

![Stich eines hölzernen Karteischranks mit einer herausgezogenen Schublade](./3.webp)

## Wie Sie wählen

Fünf Fragen ordnen die meisten Fälle:

1. **Wie viele Personen bearbeiten die Daten jede Woche?** Eine bis drei: Räumen Sie die Tabelle auf. Mehr: Ziehen Sie um.
2. **Ist der Prozess Standard?** Eine Vertriebspipeline, Buchhaltung oder eine Lagerliste: kaufen. Ihre eigene Art, Angebote zu kalkulieren oder Einsätze zu planen: eine No-Code-Datenbank oder eine eigene App.
3. **Muss es mit anderen Systemen sprechen?** Das Website-Formular, E-Mail, Buchhaltung, ein Messenger. Prüfen Sie die Integrationen vor allem anderen.
4. **Was kostet ein Fehler?** Ein Tippfehler in einer internen Liste kostet wenig. Ein falscher Preis auf einer Rechnung kann einen Kunden kosten. Je höher der Preis, desto mehr brauchen Sie Prüfungen bei der Eingabe und Rechte.
5. **Wer ist verantwortlich?** Jedes System braucht eine Person auf Ihrer Seite, die entscheidet, was sich ändert.

## Umziehen ohne Datenverlust

1. **Frieren Sie die Struktur ein.** In den Wochen des Umzugs fügt niemand Spalten hinzu.
2. **Bereinigen Sie eine Kopie.** Entfernen Sie Dubletten, bringen Sie Datumsangaben und Telefonnummern in ein Format, trennen Sie Zellen, die zwei Dinge enthalten, etwa „Max, 0151 0000000“.
3. **Ordnen Sie Spalten den Feldern zu.** Eine Zeile pro Spalte: wohin sie geht, welcher Typ, wer sie ausfüllt. Spalten, die niemand erklären kann, sind meist tot.
4. **Importieren und abgleichen.** Laden Sie die Kopie und vergleichen Sie Anzahlen und Summen mit der Tabelle: die Zahl der Kunden, die Summe offener Rechnungen.
5. **Führen Sie zwei Wochen lang beides.** Neue Datensätze kommen ins neue System, die Tabelle bleibt zum Lesen offen. Vergleichen Sie den Wochenbericht aus beiden.
6. **Schalten Sie das Bearbeiten ab.** Stellen Sie die Tabelle auf „nur lesen“ und behalten Sie sie als Archiv. Eine Tabelle, die man noch bearbeiten kann, wird bearbeitet.

Die meisten Umzüge scheitern an Schritt 6, nicht an Schritt 4.

![Stich von drei alten Schlüsseln an einem eisernen Ring](./4.webp)

## Ein Beispiel mit erfundenen Zahlen

Ein Montagebetrieb mit 9 Personen führt seine Aufträge in einer gemeinsamen Google-Tabelle. Drei Disponenten verbringen je 5 Stunden pro Woche damit, Auftragsdaten zwischen dem Auftragsblatt, dem Rechnungsblatt und dem Einsatzplan zu kopieren und die Änderungen der anderen zu prüfen. Etwa zweimal im Monat geht ein Auftrag verloren oder wird zu spät abgerechnet, und der Inhaber beziffert jeden Fall auf 300 $.

Die Kosten heute: 3 × 5 × 4,33 = 64,95 Stunden im Monat. Bei 30 $ pro Stunde sind das 1.948,50 $. Die Fehler kommen mit 2 × 300 $ = 600 $ hinzu. Zusammen: 2.548,50 $ im Monat.

**Variante eins: eine No-Code-Datenbank** zu angenommenen 25 $ pro Nutzer und Monat für 9 Nutzer, also 225 $ im Monat, plus 40 Stunden Einrichtung durch einen Disponenten. Sie beseitigt das Kopieren, aber nicht das ganze Prüfen: sagen wir 60 % der Stunden und die Hälfte der Fehler. Die Ersparnis beträgt 64,95 × 0,6 × 30 $ = 1.169,10 $, plus 300 $ bei den Fehlern, minus 225 $: 1.244,10 $ im Monat. Die 40 Stunden Einrichtung kosten 40 × 30 $ = 1.200 $ und sind im ersten Monat wieder drin.

**Variante zwei: eine eigene App** für 9.000 $, mit 100 $ im Monat für Hosting und Wartung. Sie beseitigt das Kopieren, schickt Rechnungen an die Buchhaltungssoftware und warnt vor Überschneidungen im Einsatzplan: sagen wir 80 % der Stunden und 90 % der Fehler. Die Ersparnis beträgt 64,95 × 0,8 × 30 $ = 1.558,80 $, plus 540 $ bei den Fehlern, minus 100 $: 1.998,80 $ im Monat. Die Amortisation liegt bei 9.000 ÷ 1.998,80 = 4,5 Monaten.

Über drei Jahre spart Variante eins 36 × 1.244,10 $ − 1.200 $ = 43.587,60 $, Variante zwei 36 × 1.998,80 $ − 9.000 $ = 62.956,80 $.

Der Unterschied kommt aus dem Anteil der Arbeit, den jede Variante beseitigt, und dieser Anteil ist in beiden Fällen eine Schätzung. Finden Sie vor der Wahl heraus, welcher Teil der 65 Stunden Kopieren ist und welcher Prüfen. Die Methode steht in [So messen Sie einen Prozess, bevor Sie ihn automatisieren](/de/blog/measure-process-before-automation).

## Was ein neues System nicht behebt

- **Einen Prozess, auf den sich niemand geeinigt hat.** Verschieben Sie ein Durcheinander in eine Datenbank, und Sie bekommen ein strukturiertes Durcheinander.
- **Fehlende Disziplin.** Wer die Tabelle nicht gepflegt hat, pflegt auch die App nicht.
- **Die Tabelle daneben.** Fehlt im neuen System ein Feld, das die Leute brauchen, taucht innerhalb eines Monats eine Tabelle daneben auf. Lassen Sie sich diese Tabelle zeigen und fügen Sie das Feld hinzu.

## Eine Regel für den Umzug

Ziehen Sie um, wenn mindestens drei der sieben Anzeichen zutreffen und mehr als zwei Personen die Daten jede Woche bearbeiten. Treffen nur ein oder zwei zu, räumen Sie zuerst die Tabelle auf. Lassen Sie sie in Ruhe, wenn sie das Werkzeug einer einzigen Person ist und nichts darin Geld oder Kunden steuert.

## Häufige Fragen

### Wann sollte ein kleines Unternehmen mit Excel aufhören?

Wenn mehrere Personen die Tabelle teilen und Geld oder Kunden von ihr abhängen: Rechnungen, Buchungen, Lager. Das Zeilenlimit ist selten der Grund. Versionen, Kopieren und Fehler sind es.

### Was ist die beste Alternative zu Tabellen für ein kleines Unternehmen?

Für einen Standardprozess fertige Software, die dafür gebaut ist, etwa ein CRM oder eine Buchhaltungssoftware. Für einen Prozess, der sich noch ändert, eine No-Code-Datenbank. Für einen Prozess, der Ihr Vorteil ist, eine eigene App. Eine aufgeräumte Tabelle ist öfter die richtige Antwort, als Softwareanbieter zugeben.

### Kann ich aus meiner Tabelle eine App machen?

Ja. Eine Tabelle ist ein gutes Lastenheft: Ihre Spalten sind die Felder, ihre Blätter sind die Tabellen der Datenbank, und ihre Farben sind meist die Status. Eine erste Version einer internen App für einen Prozess dauert Wochen. Stellen Sie die Tabelle während des Umzugs auf „nur lesen“, damit die beiden nie auseinanderlaufen.

### Wie lange dauert der Umzug von Tabellen in eine Datenbank?

Für einen Prozess mit einigen tausend Zeilen planen Sie eine Woche für Bereinigung und Zuordnung, einige Tage für den Import und zwei Wochen Parallelbetrieb. Der Import geht schnell. Zeit kostet die Einigung darauf, was jede Spalte bedeutet.

## Der nächste Schritt

Der [Amortisationsrechner](/de/lab#roi) im Lab macht aus „drei Personen, fünf Stunden pro Woche“ in einer Minute einen Geldbetrag. Ist die Tabelle nur ein Leck unter mehreren, erfasst das [Hours-Back Audit](/de/audit) alle und gibt jeder Lösung einen Preis.
