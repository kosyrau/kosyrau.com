---
title: "Ein MVP in sechs bis zwölf Wochen: Umfang, Stack, Streichliste"
description: "Eine erste Produktversion, die in 6 bis 12 Wochen live geht: was hineinkommt, was gestrichen wird, der Wochenplan und die Fehler, die Monate kosten."
date: 2026-03-12
tags: [Entwicklung, SaaS]
keywords: ["MVP entwickeln", "MVP entwickeln lassen", "MVP Kosten", "MVP Umfang festlegen", "SaaS MVP Checkliste", "Minimum Viable Product Zeitplan"]
cover: ./cover.webp
coverAlt: "Stich eines kleinen Boots auf einer Helling neben den Spanten eines größeren Schiffs"
---

Der sicherste Weg, aus einer ersten Version von 3 Monaten ein Jahr zu machen, ist, nichts wegzulassen. Dieser Artikel zeigt, wie ich den Umfang einer ersten Version festlege, die in 6 bis 12 Wochen live geht: was hineinkommt, was gestrichen wird, wofür jede Woche da ist und welche Fehler Monate kosten.

## Ein Nutzer, eine Aufgabe, ein Weg zur Zahlung

MVP steht für Minimum Viable Product, das kleinste brauchbare Produkt. Eric Ries, der den Begriff bekannt gemacht hat, [definierte es 2009](https://www.startuplessonslearned.com/2009/08/minimum-viable-product-guide.html) als die Version eines neuen Produkts, mit der ein Team bei geringstem Aufwand am meisten über seine Kunden lernt, gestützt auf Belege.

Einfach gesagt ist ein MVP ein Test mit Kasse. Es ist dazu da, eine Frage zu beantworten: Zahlt eine bestimmte Art von Mensch dafür, dass eine bestimmte Aufgabe erledigt wird? Alles, was bei dieser Antwort nicht hilft, kann warten.

Der Umfang einer ersten Version passt also in einen Satz mit drei Lücken:

> **Ein Nutzer** kann **eine Aufgabe erledigen** und **auf einem Weg dafür bezahlen**.

Bei [SubmitPilot](/de/work/submitpilot), einem Dienst, den ich gebaut habe, lauten die ersten beiden Lücken so: Ein Startup bestellt Einträge in Verzeichnissen, mit einer Produktbeschreibung, die an jedes Verzeichnis angepasst ist, und bekommt einen Bericht. Es gibt einen Nutzer und eine Aufgabe. Was das Produkt sonst noch könnte, steht nicht im Satz, und genau dafür schreibt man ihn.

Der Satz erledigt den größten Teil des Streichens für Sie. Eine Funktion für eine zweite Art von Nutzer besteht ihn nicht. Eine Funktion für eine zweite Aufgabe besteht ihn nicht. Ein zweiter Zahlungsweg besteht ihn nicht. Jede davon kann eine gute Idee sein, und jede gehört auf eine Liste namens „später“.

Wenn Sie die Lücken nicht füllen können, steht gerade Auswählen an, nicht Bauen. In meinem Framework mit sechs Schritten passieren die ersten drei, Discover, Identify und Design, bevor eine Zeile Code geschrieben wird, und an ihrem Ende steht dieser Satz.

## Was hineinkommt und was gestrichen wird

Fünf Dinge stecken in jeder ersten Version, deren Umfang ich festlege. Es sind die Kernfunktion, die Anmeldung, die Zahlung, Analytics und eine Admin-Seite.

Die Kernfunktion ist die Aufgabe aus dem Satz, und sie funktioniert von Anfang bis Ende. Mit der Anmeldung merkt sich das Produkt, wer der Nutzer ist. Die Zahlung ist der Beweis, dass die Aufgabe Geld wert ist. Analytics heißt hier: 3 bis 5 erfasste Ereignisse auf dem Weg zur Zahlung, genug, um zu sehen, wo die Leute abspringen. Die Admin-Seite ist ein schlichter Bildschirm, auf dem Sie Nutzer, Bestellungen und Fehler sehen, ohne einen Entwickler zu bitten, die Datenbank zu öffnen.

Die Admin-Seite ist der erste Streichkandidat, und ich behalte sie. [КадроВед AI](/de/work/kadroved), ein HR-Assistent, den ich gebaut habe, hat neben seinen Rechnern und der Dokumentenerstellung ein Admin-Panel, weil jemand das Produkt nach dem Start betreiben muss.

| Bereich | In der ersten Version | Gestrichen, bis es einen Grund gibt |
| --- | --- | --- |
| Nutzer | Eine Art von Nutzer | Teams, Rollen, Berechtigungen |
| Anmeldung | Anmeldung per E-Mail über einen fertigen Dienst | Ein eigenes Login-System, ein unternehmensweites Login |
| Kernfunktion | Die eine Aufgabe, von Anfang bis Ende | Die zweite und die dritte Aufgabe |
| Zahlung | Ein Preis, eine gehostete Bezahlseite | Tarife, Gutscheine, Logik für Testphasen |
| Analytics | 3 bis 5 Ereignisse auf dem Weg zur Zahlung | Dashboards und individuelle Berichte |
| Admin | Eine schlichte Seite: Nutzer, Bestellungen, Fehler | Ein vollständiges Backoffice |
| Plattformen | Eine Web-App, die auch auf dem Handy funktioniert | Native mobile Apps |
| Sprachen | Eine | Übersetzungen |
| Design | Ein sauberer Standardsatz von Komponenten | Ein eigenes Designsystem, Animation |
| Integrationen | Die eine, ohne die die Aufgabe nicht läuft | Alle anderen |

„Bis es einen Grund gibt“ hat eine genaue Bedeutung. Eine gestrichene Funktion kommt zurück, wenn zahlende Nutzer danach fragen oder wenn ihr Fehlen sichtbar einen Verkauf verhindert. Eine Funktion, die nur Sie vermissen, bleibt auf der Liste.

![Stich einer Gartenschere neben einem Haufen abgeschnittener Äste und einem gestutzten Baum](./1.webp)

Streichen ist unbequem, weil jeder Punkt in der rechten Spalte einmal jemandes Liebling war. Es hilft, sich zu merken: Die rechte Spalte ist eine Warteschlange, und über die Reihenfolge entscheiden später die, die bezahlt haben.

### Ein Beispiel mit erfundenen Zahlen

Nehmen Sie ein erfundenes Produkt: ein Online-Buchungstool für Hundefriseure. Der Satz lautet „Ein Saloninhaber nimmt Buchungen online an und zahlt eine Monatsgebühr per Karte“. Die vollständige Wunschliste des Gründers, geschätzt in Arbeitstagen, sieht so aus.

In der ersten Version:

- Buchungskalender mit Erinnerungen per E-Mail: 15 Tage.
- Anmeldung: 2 Tage.
- Zahlung: 4 Tage.
- Admin-Seite: 4 Tage.
- Analytics: 1 Tag.
- Tests mit echten Nutzern, Korrekturen und Start: 9 Tage.

Das sind 15 + 2 + 4 + 4 + 1 + 9 = 35 Tage oder 35 ÷ 5 = 7 Wochen.

Gestrichen:

- Mobile App: 30 Tage.
- Mitarbeiterkonten mit Rollen: 8 Tage.
- Erinnerungen per SMS: 5 Tage.
- Eine zweite Sprache: 6 Tage.
- Eine Schnittstelle für andere Software, API genannt: 7 Tage.
- Individuelle Berichte: 8 Tage.

Das sind 30 + 8 + 5 + 6 + 7 + 8 = 64 Tage oder 12,8 Wochen. Die ganze Liste würde 35 + 64 = 99 Tage dauern, knapp 20 Wochen, und der Gründer würde 13 Wochen später erfahren, ob Salons zahlen.

Dasselbe Beispiel zeigt, wonach der Test sucht. Angenommen, die Entwicklung kostet 9.000 $, die Gebühr beträgt 29 $ im Monat und das Hosting kostet 40 $ im Monat. Bei 30 zahlenden Salons bringt das Produkt 30 × 29 $ = 870 $, abzüglich 40 $ sind das 830 $ im Monat, und die Entwicklung macht sich in 9.000 ÷ 830 = 10,8 Monaten bezahlt. Ob 30 Salons zahlen werden, ist genau das, was die erste Version herausfinden soll.

## Der Plan Woche für Woche

Mein AI Product Build dauert 6 bis 12 Wochen, zu einem Festpreis, der vor Beginn der Arbeit vereinbart wird. Die Phasen sind an beiden Enden der Spanne dieselben. Eine schwierigere Kernfunktion dehnt die Mitte.

| Umsetzung in 6 Wochen | Umsetzung in 12 Wochen | Was passiert | Was Sie am Ende sehen |
| --- | --- | --- | --- |
| Woche 1 | Wochen 1-2 | Der Satz zum Umfang, der Weg des Nutzers auf Papier, die Liste der zu speichernden Daten, der riskanteste Teil benannt | Ein Umfang auf einer Seite und klickbare Bildschirme |
| Woche 2 | Wochen 3-4 | Der riskanteste Teil wird zuerst gebaut | Der Beleg, dass das Schwierige funktioniert |
| Wochen 3-4 | Wochen 5-8 | Kernfunktion von Anfang bis Ende, Anmeldung | Sie erledigen die Aufgabe selbst auf einer Testadresse |
| Woche 5 | Wochen 9-10 | Zahlung, Admin-Seite, Analytics | Eine echte Zahlung geht durch |
| Woche 6 | Wochen 11-12 | 5 echte Nutzer, Korrekturen, Start, Übergabe | Ein Produkt im Livebetrieb, mit Code und Konten auf Ihren Namen |

Zwei Entscheidungen in diesem Plan sind bewusst so getroffen. Der riskanteste Teil kommt zuerst, denn ein Risiko, das in Woche 2 auffällt, kostet ein Gespräch, und dasselbe Risiko in Woche 10 kostet den Starttermin. In einem KI-Produkt ist der riskanteste Teil fast immer die KI-Funktion selbst. Sie wird deshalb mit echten Eingaben getestet, bevor irgendetwas um sie herum gebaut wird.

![Stich von fünf Steinstufen, die zu einer schlichten Holztür hinaufführen](./2.webp)

Die zweite Entscheidung: Am Ende jeder Phase sehen Sie etwas, das funktioniert. Ein Plan, der bis zur letzten Woche nichts zeigt, versteckt seine Probleme bis zur letzten Woche.

## Die Wahl des Stacks

Der Stack ist der Satz von Technologien, aus denen ein Produkt gebaut ist. Für eine erste Version halte ich mich an vier Regeln, und keine davon nennt eine Marke.

**Verbreitet und gut dokumentiert.** Nach der letzten Zahlung gehören Code, Konten und Dokumentation dem Kunden, also muss ein anderer Entwickler das Produkt übernehmen können. Verbreitete Werkzeuge machen das möglich. Ungewöhnliche binden Sie an den, der sie ausgesucht hat.

**Web zuerst.** Eine Web-App, die im Browser eines Handys funktioniert, erreicht mit einer einzigen Codebasis jedes Gerät. Native Apps eignen sich für Aufgaben, die an das Gerät gebunden sind. [Dotwatt](/de/work/dotwatt), meine macOS-App, ist nativ, geschrieben in Swift und SwiftUI, weil sie das Laden des Akkus auf Macs mit Apple Silicon steuert, und das kann eine Webseite nicht.

**Mieten, was nicht Ihr Produkt ist.** Anmeldung, Zahlung, E-Mail-Versand und Dateispeicher sind gelöste Probleme mit fertigen Diensten. Mit der gehosteten Bezahlseite eines Zahlungsanbieters berühren Kartendaten Ihr System nie. Die Regeln zu Umsatzsteuer und Rechnungsstellung sind von Land zu Land verschieden. Prüfen Sie also die aktuellen Regeln oder fragen Sie vor dem ersten Verkauf einen Steuerberater.

![Stich einer offenen Werkzeugkiste eines Tischlers mit Hobel, Säge und Holzhammer](./3.webp)

**Leicht zu verlassen.** Das KI-Modell wird über seine API angesprochen, und sein Name steht in einer Einstellung. Ein Wechsel des Anbieters ist damit eine Änderung der Konfiguration. Das Hosting sollte genauso leicht umzuziehen sein.

KI-Coding-Tools verkürzen das Bauen. Die Entscheidungen über den Umfang treffen sie nicht, wie ich in [Vibe Coding für Gründer](/de/blog/vibe-coding-for-founders) erkläre.

## Fehler, die Monate kosten

1. **Eine zweite Art von Nutzer.** „Und die Mitarbeiter des Salons können sich auch anmelden“ verdoppelt die Zahl der Bildschirme und bringt Berechtigungen mit.
2. **Die Zahlung bis zum Schluss aufgeschoben.** Der Weg zur Zahlung ist das, was getestet wird. Wer ihn zuletzt baut, findet seine Probleme zuletzt.
3. **Bauen, was man mieten kann.** Ein selbst gebautes Login- oder Abrechnungssystem kostet Wochen und testet nichts an der Idee.
4. **Kein einzelner Entscheider.** Wenn jeder Bildschirm an ein Gremium geht, wartet jede Woche Arbeit auf eine Woche Meinungen.
5. **Hinzufügen, ohne zu streichen.** Eine neue Idee während der Umsetzung ersetzt entweder etwas gleich Großes oder kommt auf die Liste „später“.
6. **Feinschliff vor Nutzern.** Wochen für visuelle Details, bevor 5 Leute das Produkt ausprobiert haben, sind Wochen für Vermutungen.
7. **Der KI-Teil zuletzt getestet.** Hängt die Funktion von einem Modell ab, entscheidet dessen Qualität bei echten Eingaben alles, und sie sollte in Woche 2 bekannt sein.

## Was eine erste Version nicht kann

Sie zeigt, ob einige Menschen zahlen. Sie zeigt nicht, wie groß der Markt ist, und sie bringt die Kunden nicht. Die ersten 10 Nutzer zu finden ist eine eigene Aufgabe, und sie beginnt vor Woche 1.

Sie ist nicht für 100.000 Nutzer gebaut. Teile davon werden neu geschrieben, wenn das Produkt wächst, und das ist ein Zeichen von Erfolg, nicht von schlechtem Handwerk.

![Stich eines einzelnen Marktstands mit gestreifter Markise und ein paar Kisten](./4.webp)

Manche Produkte lassen sich nicht so weit zusammenstreichen. Ein Marktplatz hat von Natur aus zwei Arten von Nutzern. Ein Produkt im Gesundheits- oder Finanzbereich bringt zusätzlich zur Entwicklung Compliance-Arbeit mit und braucht fachlichen Rat, bevor der Umfang feststeht. Alles mit Hardware folgt einem eigenen Kalender.

Eine KI-Funktion ist beim Start auch nie fertig. Ihre Antworten müssen an echten Fällen geprüft werden, solange das Produkt lebt.

## Eine Entscheidungsregel

- **Bauen Sie**, wenn Sie den Satz zum Umfang schreiben können, 10 Menschen nennen können, die das Problem haben, und mit mindestens 5 von ihnen gesprochen haben.
- **Testen Sie zuerst günstiger**, wenn sich die Aufgabe von Hand erledigen lässt, hinter einem Formular, einer Tabelle und einem Automatisierungstool. Ein Monat davon lehrt mehr als ein Monat Bauen. Die Tools behandelt mein Vergleich von [n8n, Make und Zapier](/de/blog/n8n-vs-make-vs-zapier).
- **Bauen Sie noch nicht**, wenn Sie sich nicht zwischen zwei Nutzern oder zwei Aufgaben entscheiden können. Eine Stunde für diese Wahl ist günstiger als jeder Code.

## Häufige Fragen

### Wie lange dauert es, ein MVP zu bauen?

Für ein Produkt mit einem Nutzer, einer Aufgabe und einem Weg zur Zahlung sind 6 bis 12 Wochen realistisch, und das ist auch die Spanne meines eigenen Angebots. Wenn eine erste Version viel länger dauert, liegt es meist an zusätzlichem Umfang, nicht an langsamem Programmieren.

### Was kostet ein MVP?

Mein AI Product Build beginnt bei 9.000 $, und der Preis steht fest, bevor die Arbeit beginnt. Angebote anderswo gehen weit auseinander. Vergleichen Sie also, was enthalten ist: wem Code und Konten nach der letzten Zahlung gehören und ob Zahlung, Analytics und eine Admin-Seite zum Umfang gehören.

### Welche Funktionen sollte ein MVP haben?

Fünf: die Kernfunktion, die die eine Aufgabe erledigt, Anmeldung, Zahlung, einfache Analytics und eine schlichte Admin-Seite. Alles andere wartet, bis zahlende Nutzer danach fragen.

### Sollte ich ein MVP mit No-Code-Tools oder mit eigenem Code bauen?

No-Code-Tools sind ein guter Weg, die Nachfrage zu testen, wenn sich die Aufgabe von Hand liefern lässt, hinter einem Formular und einer Automatisierung. Eigener Code ist die richtige Wahl, wenn die Software selbst das Produkt ist: wenn sie eine eigene KI-Funktion braucht, Geschwindigkeit oder Zugriff auf das Gerät.

## Der nächste Schritt

Umfang, Phasen und Preise des AI Product Build stehen auf der [Leistungsseite](/de/services).
