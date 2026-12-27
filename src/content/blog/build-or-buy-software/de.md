---
title: "Bauen oder kaufen: eigene Software oder noch ein Abo"
description: "SaaS-Abo oder eigenes Tool: Entscheiden Sie mit sechs Fragen, einer Punktetabelle und einer Dreijahresrechnung, die Sie mit Ihren Zahlen nachrechnen können."
date: 2026-04-04
tags: [Entwicklung, ROI]
keywords: ["Make or Buy Software", "Individualsoftware oder Standardsoftware", "Individualsoftware oder SaaS", "Gesamtkosten Software", "wann lohnt sich Individualsoftware", "Kosten SaaS-Abo"]
cover: ./cover.webp
coverAlt: "Stich einer Werft mit einem Schiffsrumpf auf der Helling und einem Dampfer am Kai"
---

Jeder Prozess in einem Unternehmen kommt an dieselbe Gabelung: noch ein Abo bezahlen oder ein Tool bauen lassen, das genau das tut, was Sie brauchen. Beide Antworten sind für manche Prozesse richtig und für andere teuer. Dieser Artikel gibt Ihnen sechs Fragen, eine Punktetabelle und eine Rechnung über drei Jahre, um das eine vom anderen zu unterscheiden.

## Die Standardantwort

Die Standardantwort lautet: kaufen. E-Mail, Buchhaltung, Zahlungen, Videogespräche und Lohnabrechnung funktionieren in jedem Unternehmen gleich, und Tausende Kunden teilen sich die Kosten der Software dahinter. Wer von etwas Gewöhnlichem eine eigene Version baut, zahlt allein, was andere sich teilen.

Ich halte mich selbst daran. Diese Website nimmt Zahlungen über PayPal an, und ich arbeite mit n8n, Make und Zapier, wenn eine fertige Anbindung die Aufgabe erledigt.

Ich sitze auch auf der anderen Seite des Tisches. Diese Website läuft auf einem CRM, das ich für sie gebaut habe, und eines meiner eigenen Produkte, [Vernu](/de/work/vernu), ist ein Abo-Dienst in Entwicklung. Ich habe also keinen Grund, Ihnen zu erzählen, dass eine Antwort immer richtig ist.

Ein Abo ist der richtige Anfang. Sechs Fragen entscheiden, wann es nicht mehr die richtige Antwort ist: Passung, Kosten, Daten, Integration, Tempo und Anbieterrisiko.

## Passung zu Ihrem Prozess

Gekaufte Software wurde für den Durchschnittskunden entworfen. Die Frage ist, wie weit Ihr Prozess vom Durchschnitt entfernt ist.

Schreiben Sie den Prozess Schritt für Schritt auf und markieren Sie jeden Schritt: Das Tool erledigt ihn, das Tool erledigt ihn umständlich, oder das Tool erledigt ihn nicht. Die Schritte der dritten Gruppe verschwinden nicht. Sie wandern in eine Tabelle neben dem Tool, in Kopieren und Einfügen oder in jemandes Gedächtnis.

Diese Nebenarbeit ist der wahre Preis, wenn ein Tool schlecht passt, und sie steht nie auf der Rechnung. [Wie Sie einen Prozess messen, bevor Sie ihn automatisieren](/de/blog/measure-process-before-automation) zeigt, wie Sie diese Stunden zählen.

![Stich eines hölzernen Schusterleistens neben einem fertigen Lederstiefel](./1.webp)

Meine Faustregel: Wenn das Tool den Prozess mit kleinen Umwegen abdeckt, kaufen Sie. Wenn bei einem Schritt in der Mitte jeden Tag ein Mensch Daten von Hand hinübertragen muss, passt es schlecht, so gut das Tool auch ist.

## Kosten über drei Jahre

Vergleichen Sie über drei Jahre, nicht über einen Monat. Ein Abo wirkt pro Monat billig, und eine Entwicklung wirkt pro Rechnung teuer, und beide Eindrücke täuschen. Drei Jahre sind lang genug, damit Teamwachstum und eine Preiserhöhung sichtbar werden, und kurz genug, dass Sie Ihre Mitarbeiterzahl noch schätzen können.

Die Abo-Seite der Rechnung:

- Nutzer × Preis pro Nutzer × 36 Monate, mit der Mitarbeiterzahl, die Sie erwarten, nicht mit der heutigen;
- der Tarif, den Sie brauchen werden, nicht der, mit dem Sie anfangen, denn API-Zugang, Berichte oder Berechtigungen gibt es oft erst in einem höheren Tarif;
- Add-ons und Integrationstools, damit es mit Ihren anderen Systemen spricht;
- die Stunden Nebenarbeit aus der Frage nach der Passung, bewertet mit dem, was diese Mitarbeiter kosten.

Die Bau-Seite:

- der Preis der Entwicklung;
- die Wartung, für die ich 15 bis 20 Prozent des Entwicklungspreises pro Jahr ansetze (eine Planungsannahme, kein Gesetz);
- Hosting und, falls das Tool KI nutzt, die Nutzungsgebühren;
- der Umzug: Daten importieren und das Team schulen.

Der Preis pro Nutzer sorgt dafür, dass sich die beiden Linien kreuzen. Die Kosten eines Abos wachsen mit jeder Einstellung. Ein eigenes Tool kostet für 5 Nutzer dasselbe wie für 50. Eine Gebühr pro Nutzung kreuzt sie ebenfalls: [KI-Support, der pro gelöster Anfrage verkauft wird](/de/blog/ai-customer-support-cost), ist das klarste Beispiel.

## Daten, Integration, Tempo und Anbieterrisiko

**Daten.** Bei einem Abo liegen Ihre Daten im System des Anbieters, im Format des Anbieters. Prüfen Sie, was Sie exportieren können, in welcher Form und ob der Export Historie und Anhänge enthält. Bei einem eigenen Tool gehört die Datenbank Ihnen. Wenn ich für einen Kunden baue, gehören Code, Konten und Dokumentation nach der Schlusszahlung dem Kunden, und dieselbe Klausel würde ich von jedem Entwickler erwarten.

**Integration.** Ein Tool, das keine Daten mit Ihren anderen Systemen austauschen kann, erzeugt Kopieren und Einfügen. Prüfen Sie, ob das Abo eine API hat, also eine Tür, durch die andere Programme seine Daten lesen und schreiben können, und in welchem Tarif sie enthalten ist. Integrationstools überbrücken viele Lücken, und drei davon vergleiche ich in [n8n, Make oder Zapier: wie ich für jede Aufgabe wähle](/de/blog/n8n-vs-make-vs-zapier).

![Stich einer eisernen Geldkassette mit offenem Deckel und einem großen Schlüssel im Schloss](./2.webp)

**Tempo.** Ein Abo funktioniert diese Woche. Eine Entwicklung dauert Wochen oder Monate, und das Team wartet. Wenn das Problem jetzt Geld kostet, kaufen Sie jetzt und entscheiden Sie über das Bauen später, mit echten Nutzungsdaten in der Hand.

**Anbieterrisiko.** Ein Anbieter kann den Preis erhöhen, eine Funktion, auf die Sie angewiesen sind, in einen höheren Tarif verschieben, übernommen werden oder schließen. Nichts davon haben Sie in der Hand. Individualsoftware trägt das umgekehrte Risiko: Sie hängt an dem, der sie gebaut hat. Verringern Sie es mit Dokumentation, verbreiteter Technik und Code, der Ihnen gehört.

## Wie KI-Programmiertools die Grenze verschoben haben

Bauen ist billiger geworden, und der Grund sind KI-Programmiertools. In der [Entwicklerumfrage 2025](https://survey.stackoverflow.co/2025/ai) von Stack Overflow gaben 84 Prozent der Befragten an, dass sie KI-Tools bei der Arbeit nutzen oder das vorhaben.

Billiger geworden ist die erste Version: Bildschirme, Formulare, Standardlogik. Ein kleines internes Tool, das vor ein paar Jahren zu teuer war, um es zu rechtfertigen, kann sich heute lohnen. Wie das aussieht, beschreibe ich in [Vibe Coding für Gründer: was KI liefern kann und wo es bricht](/de/blog/vibe-coding-for-founders).

Nicht billiger geworden ist alles rund um den Code. Jemand muss weiterhin festlegen, was das Tool tun soll, prüfen, dass es das tut, es absichern und am Laufen halten. Dieselbe Umfrage ergab, dass mehr Entwickler der Genauigkeit von KI-Tools misstrauen (46 Prozent), als ihr vertrauen (33 Prozent).

Der Gewinn ist auch nicht gleichmäßig verteilt. In einer [Studie von METR aus dem Jahr 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) brauchten 16 erfahrene Entwickler, die an ihren eigenen großen Projekten arbeiteten, mit KI-Tools 19 Prozent länger als ohne, und sie glaubten dabei, schneller gewesen zu sein.

![Stich eines Messingzirkels und eines Zollstocks auf einem leeren Zeichenblatt](./3.webp)

Die Grenze hat sich also verschoben, aber nur für eine Art von Tool: ein kleines internes Tool mit klarer Spezifikation. Bei dieser Art verdient das Bauen einen zweiten Blick, wo die Antwort früher automatisch Kaufen hieß.

## Eine Punktetabelle

Geben Sie jeder Zeile 0, 1 oder 2 Punkte und zählen Sie dann zusammen.

| Frage | 0 Punkte | 1 Punkt | 2 Punkte |
|---|---|---|---|
| Passung | Das Tool deckt den Prozess ab | Kleine Umwege | Tägliche Nebenarbeit von Hand |
| Kosten über drei Jahre | Abo klar günstiger | Höchstens 20 % auseinander | Bauen klar günstiger |
| Daten | Export ist vollständig und einfach | Teilweiser Export | Daten sind schwer herauszubekommen |
| Integration | Verbindet sich mit allem, was Sie nutzen | Braucht ein Integrationstool | Erreicht ein System nicht, von dem Sie abhängen |
| Tempo | Wird diesen Monat gebraucht | Wird dieses Quartal gebraucht | Kann auf eine Entwicklung warten |
| Anbieterrisiko | Leicht zu ersetzen | Mühsam zu ersetzen | Ohne es steht der Betrieb |

Bei 0 bis 4 Punkten kaufen Sie. Bei 5 bis 8 kaufen Sie und bauen eine dünne Schicht darum: eine Integration oder ein kleines Tool für den einen Schritt, der nicht passt. Bei 9 bis 12 holen Sie ein Angebot für eine Entwicklung ein und machen die Rechnung über drei Jahre.

Überspringen Sie die mittlere Antwort nicht. Ein Abo plus ein kleines eigenes Teil passt oft so gut wie eine Eigenentwicklung, zu einem Bruchteil des Preises.

## Ein Dreijahresbeispiel mit erfundenen Zahlen

Nehmen Sie ein Serviceunternehmen mit Außendienst und 12 Mitarbeitern, das für die Einsatzplanung ein Abo zu 60 $ pro Nutzer und Monat hat. Es rechnet mit 15 Mitarbeitern im nächsten Jahr und 18 im Jahr darauf.

**Kaufen**

- Nutzer: Jahr 1, 12 × 60 $ × 12 = 8.640 $. Jahr 2, 15 × 60 $ × 12 = 10.800 $. Jahr 3, 18 × 60 $ × 12 = 12.960 $. Zusammen 32.400 $.
- Der höhere Tarif für den API-Zugang: 150 $ im Monat × 36 = 5.400 $.
- Nebenarbeit: Einen Schritt beherrscht das Tool nicht, also führt ein Disponent 4 Stunden pro Woche eine Tabelle daneben. 4 × 4,33 × 30 $ pro Stunde = 519,60 $ im Monat, also 18.706 $ über 36 Monate.
- Summe: 32.400 $ + 5.400 $ + 18.706 $ = 56.506 $.

**Bauen**

- Ein eigenes Tool für die Einsatzplanung: 18.000 $.
- Wartung zu 18 % pro Jahr: 3.240 $ × 3 = 9.720 $.
- Hosting und Nutzung: 80 $ im Monat × 36 = 2.880 $.
- Der Umzug: 40 Stunden Import und Schulung zu 30 $ pro Stunde = 1.200 $.
- Summe: 18.000 $ + 9.720 $ + 2.880 $ + 1.200 $ = 31.800 $.

Mit diesen Zahlen ist Bauen über drei Jahre um 24.706 $ günstiger.

Günstiger ist es nicht vom ersten Tag an. Die Entwicklung startet mit 19.200 $ Rückstand, dem Preis plus dem Umzug. Sie holt im Jahr 1 rund 1.040 $ pro Monat auf, im Jahr 2 rund 1.220 $ pro Monat, und überholt das Abo im Monat 18.

![Stich einer Sanduhr neben drei Münzstapeln von ansteigender Höhe](./4.webp)

Jetzt streichen Sie die Nebenarbeit. Würde das Abo zum Prozess passen, läge die Summe fürs Kaufen bei 37.800 $ gegenüber 31.800 $. Ein Unterschied von 6.000 $ über drei Jahre wiegt das Risiko eigener Software nicht auf, und ich würde kaufen.

Dann verkleinern Sie das Unternehmen. Mit 5 Nutzern, ohne Wachstum und ohne Nebenarbeit kostet das Abo 5 × 60 $ × 36 + 5.400 $ = 16.200 $, etwa die Hälfte der Entwicklung.

Der Abopreis war in diesem Beispiel nie die große Zahl. Die Tabelle daneben war es.

## Was die Rechnung nicht erfasst

Die Rechnung bewertet Geld und Stunden. Ihre Aufmerksamkeit bewertet sie nicht. Ein eigenes Tool braucht im Unternehmen einen Verantwortlichen, der entscheidet, was es als Nächstes können soll, und für einen viel beschäftigten Gründer kann das das Knappste von allem sein.

Sie übergeht, was der Anbieter noch liefern wird. Ein gutes Abo wird jedes Jahr besser, ohne dass Sie etwas dazu tun. Ein eigenes Tool wird nur besser, wenn Sie dafür bezahlen.

Sie setzt voraus, dass der Entwicklungspreis stimmt. Software-Schätzungen fallen oft zu niedrig aus, verlangen Sie also einen Festpreis und einen schriftlichen Leistungsumfang und rechnen Sie einen eigenen Puffer dazu. [Ein MVP in sechs bis zwölf Wochen](/de/blog/mvp-in-twelve-weeks) behandelt, was in eine erste Version gehört und was gestrichen wird.

Sie behandelt außerdem Sicherheit und Compliance, als wären sie inbegriffen. Bei einem Abo trägt der Anbieter den Großteil dieser Arbeit. Bei Ihrem eigenen Tool tragen Sie ihn. Bei allem, was mit Zahlungen, Lohnabrechnung oder regulierten Unterlagen zu tun hat, prüfen Sie die aktuellen Vorschriften oder holen Sie fachkundigen Rat ein, bevor Sie bauen.

## Die Entscheidungsregel

Kaufen Sie, wenn der Prozess gewöhnlich ist, das Tool mit kleinen Umwegen passt und Sie den Anbieter ersetzen könnten, ohne dass der Betrieb steht.

Bauen Sie, wenn der Prozess Teil dessen ist, womit Sie Ihr Geld verdienen, die schlechte Passung jede Woche Stunden kostet und die Dreijahressumme fürs Bauen klar unter der Dreijahressumme fürs Abo liegt, Nebenarbeit eingerechnet.

Dazwischen kaufen Sie das Abo und bauen nur das fehlende Teil.

Unabhängig von der Punktzahl würde ich keinem Unternehmen raten, für den internen Gebrauch eine eigene Buchhaltung, ein eigenes Zahlungssystem, einen eigenen E-Mail-Versand oder eine eigene Lohnabrechnung zu bauen. Die Regeln dahinter ändern sich ständig, ein Fehler ist teuer, und diese Arbeit gehört in ein Produktunternehmen.

## Häufige Fragen

### Ist es günstiger, eigene Software zu bauen oder für SaaS zu zahlen?

Bei wenigen Nutzern und einem gewöhnlichen Prozess ist das Abo fast immer günstiger. Bauen gewinnt, wenn die Gebühren pro Nutzer mit dem Team wachsen, wenn ein schlecht passendes Tool Stunden manueller Nebenarbeit erzeugt oder wenn Sie mehrere Abos brauchen, um einen Prozess abzudecken. Vergleichen Sie Summen über drei Jahre, nicht Monatspreise.

### Was kostet die Wartung von Individualsoftware?

Ich setze 15 bis 20 Prozent des Entwicklungspreises pro Jahr an, für Updates, kleine Korrekturen und Änderungen bei den Diensten, mit denen das Tool verbunden ist. Ein Tool mit vielen Verbindungen nach außen liegt am oberen Ende. Fragen Sie den Entwickler vor der Unterschrift, was enthalten ist.

### Kann ich ein internes Tool mit KI und ohne Entwickler bauen?

Bei einem einfachen Tool, das nur Sie selbst nutzen, oft ja. Bei allem, was Kundendaten speichert, mit Geld umgeht oder jeden Tag für ein Team funktionieren muss, lassen Sie einen Entwickler drüberschauen. KI-Tools erzeugen Code, der fertig aussieht, bevor er sicher ist.

### Was passiert mit meinen Daten, wenn ein SaaS-Anbieter schließt?

Normalerweise bekommen Sie eine Frist und einen Export, aber der Export enthält womöglich nicht alles oder kommt nicht in einer Form, die ein anderes System lesen kann. Testen Sie den Export, solange es dem Anbieter gut geht. Schlägt der Test fehl, werten Sie das als Punkt fürs Bauen oder für einen anderen Anbieter.

## Der nächste Schritt

Die Dreijahresrechnung ist die Amortisationsformel mit längerem Horizont. Die kurze Version können Sie mit Ihren eigenen Zahlen im [Amortisationsrechner](/de/lab#roi) durchrechnen.
