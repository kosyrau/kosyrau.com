---
title: "KI-Leadmagnete: Kunden das Ergebnis vor dem Kauf zeigen"
description: "Planen Sie einen KI-Visualisierer, der Besuchern Ihr Produkt auf dem eigenen Foto zeigt: wie er gebaut wird, was er pro Besucher kostet und wo er passt."
date: 2026-09-05
tags: [Marketing, KI]
keywords: ["KI Leadmagnet", "KI Raumvisualisierer", "Leadgenerierung mit KI", "Küche mit KI visualisieren", "interaktiver Leadmagnet"]
cover: ./cover.webp
coverAlt: "Stich einer Laterna magica, die ein möbliertes Zimmer an die Wand eines Ausstellungsraums wirft"
---

Manche Produkte sind schwer zu kaufen, weil man sie sich schwer vorstellen kann: eine Arbeitsplatte aus Stein, eine Wandfarbe, ein neuer Boden. Ein Werkzeug, das das Produkt auf dem eigenen Foto des Besuchers zeigt, nimmt diesen Zweifel, und der Besucher hinterlässt seine Kontaktdaten, um das Ergebnis zu behalten. Dieser Artikel erklärt, wie ein solches Werkzeug gebaut wird, was es pro Besucher kostet, wie Sie Missbrauch stoppen und wo die Idee passt.

## Warum ein persönliches Bild wirkt

Ein Leadmagnet ist etwas Nützliches, das ein Besucher im Tausch gegen seine Kontaktdaten bekommt. Der Klassiker ist ein PDF-Ratgeber. Seine Schwäche: Er sagt allen dasselbe.

Ein Visualisierer gibt, was ein Ratgeber nicht kann: eine Antwort zum eigenen Raum des Besuchers. Er lädt ein Foto hoch und sieht diese Küche mit diesem Stein. Aus der Frage „Gefällt mir dieses Material?“ wird „Gefällt es mir bei mir zu Hause?“, und genau die zweite Frage hat den Kauf aufgehalten.

Es ist die Umkleidekabine für Produkte, die man nicht anprobieren kann.

Auch der Lead verändert sich. Ein Formular mit „Bitte melden Sie sich“ sagt dem Verkäufer nichts. Ein Lead aus einem Visualisierer kommt mit dem Foto, den Materialien, die der Besucher ausprobiert hat, und denen, die er gespeichert hat, sodass das erste Gespräch dort anfangen kann.

## Wie das Werkzeug gebaut ist

Ein solches Werkzeug habe ich für ein Unternehmen für Arbeitsplatten gebaut: [EdStone Design Studio](/de/work/edstone-design-studio). Ein Besucher lädt ein Foto seiner Küche hoch und sieht sie mit Materialien aus dem Katalog des Unternehmens.

Der Umfang dieses Projekts ist eine gute Landkarte der Bestandteile. Das muss jeder davon in jedem Werkzeug dieser Art leisten:

1. **Foto-Upload.** Er funktioniert vom Handy aus, nimmt ein Bild direkt von der Kamera und prüft Dateityp und Größe.
2. **KI-Designgenerierung.** Ein Bildmodell zeichnet die gewählte Fläche im gewählten Material neu und lässt den Rest des Fotos in Ruhe.
3. **Vergleich von Varianten.** Zwei oder mehr Ergebnisse stehen nebeneinander, oder vorher und nachher.
4. **Gespeicherte Ergebnisse.** Der Besucher kann zu ihnen zurückkehren, und das ist ein fairer Grund, nach einer E-Mail-Adresse zu fragen.
5. **PDF-Export.** Eine Seite mit dem Bild und den Namen der Materialien, um sie dem Partner zu zeigen oder in die Ausstellung mitzubringen.
6. **Anfrageformulare.** Name, Kontakt und die gespeicherten Entwürfe reisen zusammen.
7. **E-Mail-Anbindung und Bereitstellung.** Der Lead erreicht das Postfach des Vertriebs, der Besucher bekommt die Entwürfe per E-Mail, und das Werkzeug läuft auf der eigenen Website des Unternehmens.

Nur der zweite Teil ist KI. Die anderen sechs sind gewöhnliche Webentwicklung, und sie entscheiden, ob das Werkzeug Leads bringt oder nur Bilder.

![Stich einer hölzernen Balgenkamera auf einem Stativ mit einem dunklen Tuch über der Rückseite](./1.webp)

Die Teile müssen nicht gleichzeitig fertig sein. Upload, Generierung und Anfrageformular ergeben eine funktionierende erste Version. Vergleich, gespeicherte Ergebnisse und PDF können folgen, sobald echte Besucher das Werkzeug benutzt haben, und ihr Verhalten zeigt Ihnen, welches der drei sie am meisten vermissen.

## Der Katalog als der schwierige Teil

Ein allgemeines Bildmodell weiß, wie weißer Marmor aussieht. Es weiß nicht, wie Ihre Platte aussieht, und der Besucher muss das sehen, was Sie verkaufen. Deshalb bekommt jede Generierung das echte Produktbild als Referenz: das Katalogbild dieses Steins, dieser Wandfarbe, dieser Diele.

Das heißt, der Katalog muss als Daten vorliegen: ein sauberes, gleichmäßig ausgeleuchtetes Bild pro Produkt, mit Namen, Artikelnummer und der Angabe, ob es auf Lager ist. Lebt der Katalog in einer gedruckten Broschüre, ist seine Aufbereitung die erste Aufgabe, vor jeder KI.

Dann kommt die Ehrlichkeit. Das Ergebnis ist eine Illustration, keine Spezifikation. Ein Modell kann einen Schrankgriff versetzen, eine Wand glätten oder das Licht verändern. Drei Gewohnheiten halten das Bild fair:

- Nutzen Sie ein Modell, das nur die markierte Fläche bearbeitet, statt das ganze Foto neu zu zeichnen.
- Zeigen Sie unter jedem Bild den Produktnamen.
- Sagen Sie neben dem Ergebnis, dass echte Farbe und Maserung abweichen und dass vor einer Bestellung ein Muster oder ein Besuch in der Ausstellung steht.

Um das Modell auszuwählen, lassen Sie 3 oder 4 Kandidaten auf 20 echte Fotos los, wie Kunden sie machen, dunkle Küchen eingeschlossen, und vergleichen Sie zwei Dinge: wie originalgetreu das Material ist und wie gut der Rest des Raums es übersteht. Die Methode steht in meinem Artikel über [die Wahl eines KI-Modells für eine Geschäftsaufgabe](/de/blog/choosing-an-ai-model).

## Der Platz für das Anfrageformular

Das Formular kann an drei Stellen stehen, und jede ist ein anderer Kompromiss.

| Wo das Formular steht | Was der Besucher zuerst bekommt | Wirkung |
|---|---|---|
| Vor dem Upload | Nichts | Die wenigsten Nutzer, keine verschwendeten Kosten, das schwächste Erlebnis |
| Nach dem ersten Ergebnis | Ein Bild, kostenlos | Mehr Nutzer, bekannte Kosten pro Versuch |
| Erst bei Speichern, Vergleichen und PDF | Mehrere Bilder | Die meisten Nutzer, die höchsten Kosten, die am weitesten fortgeschrittenen Leads |

Ich bevorzuge die mittlere Zeile. Zeigen Sie ein Ergebnis, ohne etwas zu verlangen, und fragen Sie dann nach den Kontaktdaten, wenn der Besucher speichern, vergleichen oder exportieren will. Bis dahin hat er gesehen, dass es funktioniert, und hat einen Grund weiterzumachen. Ein Formular vor dem Upload macht aus dem Werkzeug ein Formular mit angehängtem Versprechen.

![Stich eines silbernen Kartentabletts mit ein paar leeren Visitenkarten und einem Bleistift](./2.webp)

Was nach dem Formular passiert, zählt genauso viel. Der Lead sollte schnell bei einem Menschen ankommen, aus den Gründen in [Speed to Lead](/de/blog/speed-to-lead), und er sollte mit vermerkter Quelle im CRM landen, wie in [Der Weg eines Leads](/de/blog/lead-path-click-to-crm) beschrieben.

## Die Kosten pro Besucher

Jedes erzeugte Bild kostet Geld. Das Werkzeug ruft ein Bildmodell über eine API auf, also eine kostenpflichtige Verbindung zu den Servern des Anbieters, und zahlt für jedes Ergebnis.

OpenAI, Google, Black Forest Labs und andere verkaufen solche Modelle. Je nach Anbieter wird der Preis pro Bild, pro Megapixel oder pro Token berechnet, wie Sie in der [Preisliste von Google](https://ai.google.dev/gemini-api/docs/pricing) und der [Preisliste von Black Forest Labs](https://bfl.ai/pricing) sehen. Zum Zeitpunkt des Schreibens kostet ein Bild Cent, nicht Dollar, und bei höherer Auflösung mehr. Prüfen Sie die aktuellen Preise, bevor Sie ein Budget aufstellen.

Drei Dinge vervielfachen diesen Preis: die Zahl der Bilder, die jeder Besucher erzeugt, die Auflösung und die Wiederholungen, wenn ein Ergebnis misslingt. Die Fixkosten sind daneben klein: Hosting, Speicherung der Fotos und Versand der E-Mails.

## Ein Beispiel mit erfundenen Zahlen

Nehmen Sie ein Unternehmen für Bodenbeläge. Jede Zahl hier ist erfunden.

- 2.000 Besucher im Monat erreichen die Seite, und 500 von ihnen probieren das Werkzeug aus.
- Jeder erzeugt im Schnitt 4 Bilder, also 2.000 Bilder.
- Bei angenommenen 0,08 $ pro Bild: 2.000 × 0,08 $ = 160 $.
- Hosting, Speicher und E-Mail kommen mit 40 $ dazu, insgesamt also 200 $ im Monat.
- Kosten pro Person, die das Werkzeug ausprobiert: 200 $ ÷ 500 = 0,40 $.
- 100 der 500 hinterlassen Kontaktdaten: 200 $ ÷ 100 = 2,00 $ pro Lead.

Nun der Ertrag. Angenommen, dieselbe Seite mit einem einfachen Formular brachte bisher 60 Anfragen im Monat, das Werkzeug bringt also 40 zusätzlich. Wenn aus 1 von 10 ein Auftrag wird, sind das 4 zusätzliche Aufträge. Bei einer Marge von je 800 $ bringen sie 3.200 $ im Monat, oder 3.000 $ nach Abzug der laufenden Kosten.

Eine Umsetzung für 9.000 $, und dort beginnt mein eigener veröffentlichter Preis für einen AI Product Build, würde sich in 3 Monaten bezahlt machen.

Zwei dieser Zahlen entscheiden alles und lassen sich nicht im Voraus wissen: wie viele zusätzliche Leads das Werkzeug bringt und wie viele von ihnen kaufen. Nicht jeder, der mit einem Visualisierer spielt, ist ein Käufer. Messen Sie beides 2 oder 3 Monate lang, bevor Sie einer Amortisationszahl glauben, dieser hier eingeschlossen.

## Missbrauch und Limits

Eine öffentliche Seite, die bei jedem Klick Geld ausgibt, wird von Skripten gefunden, und von neugierigen Leuten, die kostenlose Bilder von etwas ganz anderem wollen.

![Stich eines Drehkreuzes aus Messing mit Münzkasten am Eingang eines Pavillons](./3.webp)

Ohne Limits ändert sich das Beispiel schnell. Ein Skript, das 100.000 Anfragen zu 0,08 $ schickt, kostet 8.000 $. Das sind die Schutzmaßnahmen, in der Reihenfolge, in der ich sie einbauen würde:

- Eine Obergrenze pro Besucher, zum Beispiel 6 Bilder am Tag, und mehr, nachdem er eine E-Mail-Adresse hinterlassen hat.
- Eine tägliche Ausgabengrenze für das ganze Werkzeug. Bei 15 $ am Tag kostet der schlimmste Monat 30 × 15 $ = 450 $.
- Zusätzlich ein Ausgabenlimit im Konto des Anbieters, wo der Anbieter eines anbietet, damit ein Programmfehler nicht über Ihre eigene Grenze hinausläuft.
- Eine Bot-Prüfung vor der ersten Generierung.
- Dateiregeln: nur Bilder, mit einer Größenbegrenzung.
- Eine Inhaltsprüfung der Uploads, damit das Werkzeug Fotos ablehnt, die keine Räume zeigen.

Ein weiterer Punkt gehört hierher. Ein Foto vom Zuhause eines Menschen kann zu den personenbezogenen Daten zählen. Sagen Sie, was Sie aufbewahren und wie lange, löschen Sie, was Sie nicht brauchen, und prüfen Sie die Datenschutzregeln, die für Sie gelten, oder lassen Sie sich fachlich beraten.

## Wo die Idee passt

Die Idee passt, wenn vier Dinge auf das Produkt zutreffen. Es ist sichtbar. Es wird nach seinem Aussehen ausgewählt. Es kostet genug, um zu zögern. Und es landet in den eigenen Räumen des Kunden. Arbeitsplatten, Wandfarbe, Bodenbeläge, Gartengestaltung und Möbel erfüllen das alle.

Gleich leicht sind sie nicht. Wandfarbe und Böden sind große ebene Flächen, und das ist der leichtere Fall. Bei Arbeitsplatten muss das Muster des Steins originalgetreu bleiben. Möbel haben ein Maßstabsproblem: Ein Sofa, das auf dem Bild richtig aussieht, passt vielleicht nicht in den Raum, also sollte die Seite das sagen. Ein Gartenbild zeigt eine Stimmung, keinen Pflanzplan.

![Stich einer Malerleiter, eines Pinsels und zweier Farbtöpfe vor einer halb gestrichenen Wand](./4.webp)

Die Idee passt nicht, wenn sich das Ergebnis nicht sehen lässt, wie bei Buchhaltung, Versicherung oder Logistik, oder wenn der Preis so niedrig ist, dass niemand zögert. Ich würde sie auch von allem fernhalten, wo das Bild als Versprechen über einen Körper oder ein gesundheitliches Ergebnis gelesen wird, denn dort richtet ein falsches Bild Schaden an.

Die Besucherzahl ist der letzte Test. Das Werkzeug macht aus Besuchern Leads und bringt selbst keine Besucher, also bekommt eine Seite mit wenigen Besuchern wenige Leads, so gut die Bilder auch sind.

## Was das Bild nicht versprechen kann

Das Bild ist kein Aufmaß und kein Angebot. Es weiß nichts über die Größe des Raums oder den Preis des Auftrags, und jemand muss weiterhin vorbeikommen, messen und kalkulieren.

Farben weichen von Bildschirm zu Bildschirm ab, und natürliche Materialien von Stück zu Stück. Das muss die Seite klar sagen.

Das Werkzeug fasst auch nicht nach. Ein Lead, den niemand anruft, ist nur ein Kostenpunkt, und ein cleveres Bild rettet keine langsame Antwort.

## Eine Regel für die Entscheidung

Bauen Sie eines, wenn alle vier Punkte zutreffen:

1. Kunden wählen nach dem Aussehen und zögern, weil sie sich das Ergebnis nicht vorstellen können.
2. Der Katalog liegt als saubere Bilder vor, oder Sie sind bereit, ihn so aufzubereiten.
3. Ein paar hundert Menschen im Monat erreichen schon die Seite, auf der das Werkzeug stehen würde.
4. Jemand beantwortet jeden Lead noch am selben Tag.

Fehlt einer, bringen Sie zuerst den in Ordnung. Das ist billiger als das Werkzeug. Und fangen Sie klein an: eine Produktkategorie, eine Fläche, ein kostenloses Ergebnis.

## Häufige Fragen

### Was ist ein KI-Leadmagnet?

Das ist ein Werkzeug auf Ihrer Website, das einem Besucher im Tausch gegen seine Kontaktdaten ein persönliches, von KI erzeugtes Ergebnis gibt, etwa seinen eigenen Raum mit Ihrem Produkt darin. Es ersetzt den allgemeinen PDF-Ratgeber durch etwas, das für eine einzelne Person gemacht ist.

### Was kostet der Betrieb eines KI-Visualisierers?

Die laufenden Kosten sind vor allem das Bildmodell: zum Zeitpunkt des Schreibens Cent pro Bild, multipliziert mit den Bildern, die jeder Besucher erzeugt. Im erfundenen Beispiel oben waren es 0,40 $ pro Nutzer und 2,00 $ pro Lead. Die Umsetzung ist ein eigener, einmaliger Kostenpunkt.

### Sind die KI-Bilder genau genug, um danach zu verkaufen?

Sie sind genau genug, um einem Menschen bei der Entscheidung zu helfen, was er sich ansehen soll, und nicht genau genug, um danach zu bestellen. Behandeln Sie jedes als Illustration und setzen Sie ein Muster oder einen Besuch in der Ausstellung zwischen Bild und Bestellung.

### Soll ich vor oder nach dem ersten Ergebnis nach der E-Mail-Adresse fragen?

Danach. Ein kostenloses Ergebnis zeigt, dass das Werkzeug funktioniert, und gibt dem Besucher einen Grund, eine Adresse zu hinterlassen: zum Speichern, Vergleichen oder Exportieren.

Ein Visualisierer verdient seinen Platz, wenn er den Weg von „Ich kann es mir nicht vorstellen“ zu einem Gespräch mit Ihnen verkürzt. Wenn Sie einen für Ihren eigenen Katalog abwägen, [erzählen Sie mir davon](/de/contact).
