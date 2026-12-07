---
title: "Unterschriebene Dokumente verfolgen: Schluss mit dem Nachhaken"
description: "Ein Register der zur Unterschrift verschickten Dokumente: mit Fristen, automatischen Erinnerungen, Scan-Abgleich und einem Wochenbericht, wer im Verzug ist."
date: 2026-08-13
tags: [Dokumente, Betrieb]
keywords: ["Dokumentenrücklauf überwachen", "unterschriebene Dokumente nachverfolgen", "Belegrücklauf in der Buchhaltung", "automatische Erinnerungen an Geschäftspartner", "fehlende unterschriebene Dokumente"]
cover: ./cover.webp
coverAlt: "Stich eines Hirten, der Schafe am Tor eines steinernen Pferchs zählt"
---

Rechnungen, Abnahmeprotokolle und Verträge gehen zur Unterschrift hinaus, und ein Teil davon kommt nie zurück. Das fällt erst auf, wenn die Periode abgeschlossen wird, und dann verbringt ein Buchhalter Tage am Telefon. Dieser Artikel beschreibt ein System, das die meisten dieser Anrufe ersetzt: ein Register, Fristen, Erinnerungen, Abgleich und ein Bericht.

## Wo unterschriebene Dokumente verloren gehen

Der Weg ist immer derselbe. Ein Dokument entsteht im Buchhaltungssystem und geht per E-Mail, Post oder Kurier an einen Kunden oder Lieferanten. Die andere Seite hat die Ware oder die Leistung schon erhalten und deshalb keinen Grund zur Eile. Das unterschriebene Exemplar wartet in einem Posteingang oder auf einem Schreibtisch.

Auf Ihrer Seite ist für die Frage „Was steht noch aus?“ niemand zuständig. Das Buchhaltungssystem weiß, dass das Dokument ausgestellt wurde. Es weiß nicht, ob ein unterschriebenes Exemplar zurückgekommen ist. Dieses Wissen verteilt sich auf einen Papierordner, ein Postfach und das Gedächtnis eines Buchhalters.

Gemeint sind die Dokumente, die beide Seiten unterschreiben müssen: Verträge und ihre Anlagen, Lieferscheine, Saldenabstimmungen und Abnahmeprotokolle. Ein Abnahmeprotokoll ist ein kurzes Dokument, das beide Parteien unterschreiben, um zu bestätigen, dass eine Arbeit erledigt wurde. Es ist in Belarus und den Nachbarländern üblich.

Das ist das Problem hinter [Vernu](/de/work/vernu), meinem B2B-Produkt für Unternehmen in Belarus, das in Entwicklung ist. Es verfolgt den Rücklauf unterschriebener Buchhaltungsdokumente mit Fristen, automatischen Erinnerungen an Geschäftspartner, Scan-Verarbeitung und Dokumentenabgleich. Die Methode unten hängt an keinem Produkt, und Sie können mit einer Tabelle anfangen.

## Das Register der ausstehenden Dokumente

Der Mittelpunkt des Systems ist eine einzige Liste mit einer Zeile für jedes Dokument, das zur Unterschrift verschickt wurde. Alles andere liest aus dieser Liste oder schreibt in sie.

| Feld | Was darin steht | Wozu es da ist |
|---|---|---|
| Geschäftspartner | Firmenname und eine Kontakt-E-Mail | Wer die Erinnerung bekommt |
| Dokument | Art, Nummer, Datum und Betrag | Womit ein zurückgekommener Scan abgeglichen wird |
| Versendet | Datum und Kanal: E-Mail, Post oder Kurier | Wann die Uhr zu laufen beginnt |
| Rücklauf fällig | Versanddatum plus die vereinbarte Zahl von Tagen | Ab wann das Dokument überfällig ist |
| Status | Versendet, erinnert, Scan erhalten, Original erhalten, Problem | Wo es heute steht |
| Verantwortlicher | Die zuständige Person auf Ihrer Seite | Wer handelt, wenn die Maschine nicht weiterkommt |
| Letzter Kontakt | Datum und Art der letzten Erinnerung | Damit niemand zweimal am selben Tag erinnert |

Drei Regeln sorgen dafür, dass das Register stimmt. Eine Zeile entsteht im Moment des Versands, am besten automatisch aus dem Buchhaltungssystem, denn eine Zeile, die erst später eingetippt wird, wird manchmal gar nicht eingetippt.

Eine Zeile wird nur durch ein zurückgekommenes Dokument geschlossen. „Sie haben versprochen, es am Freitag zu schicken“ ist eine Notiz in der Zeile und kein neuer Status.

![Stich eines Wandregals mit hölzernen Fächern, einige mit gerollten Papieren, einige leer](./1.webp)

Und die Liste der Status bleibt kurz. Fünf reichen. Wenn Sie neben dem Scan auch das Papieroriginal brauchen, zeigen die beiden „erhalten“-Status, welches von beiden angekommen ist.

## Fristen und Erinnerungen

Ein Dokument ohne Fälligkeitsdatum ist nie überfällig, also bekommt jede Zeile eines. Wählen Sie für jede Dokumentart eine Standardfrist, zum Beispiel 10 Tage für ein Abnahmeprotokoll per E-Mail und 20 Tage für Originale per Post. Es hilft, die Frist in Ihre Verträge zu schreiben, damit sich die Erinnerung auf etwas bezieht, dem beide Seiten zugestimmt haben.

Dann legen Sie die Erinnerungsstufen fest. Mit diesen würde ich anfangen:

1. **Am Fälligkeitstag:** eine kurze Erinnerung per E-Mail an den Kontakt, der das Dokument erhalten hat.
2. **7 Tage überfällig:** eine zweite Erinnerung, mit dem Buchhalter des Geschäftspartners in Kopie, wenn Sie die Adresse kennen.
3. **14 Tage überfällig:** Der Fall geht an eine namentlich benannte Person auf Ihrer Seite, die anruft.
4. **30 Tage überfällig:** Der Fall geht an eine Führungskraft, die entscheidet, wie es mit diesem Kunden oder Lieferanten weitergeht.

Die ersten beiden Stufen sind Arbeit für eine Maschine. Die letzten beiden sind Arbeit für Menschen, weil ein Anruf und eine kaufmännische Entscheidung Urteilsvermögen brauchen. Diese Aufteilung folgt der allgemeinen Regel darüber, [was nach der Automatisierung bei den Menschen bleibt](/de/blog/human-in-the-loop).

![Stich einer Sanduhr in gedrechseltem Holzgestell, der Sand zur Hälfte durchgelaufen](./2.webp)

Ein paar Details entscheiden, ob Erinnerungen helfen oder lästig werden:

- Schicken Sie eine Nachricht pro Geschäftspartner, mit allen ausstehenden Dokumenten in einer Tabelle. Ein Kunde mit 12 ausstehenden Dokumenten soll 1 E-Mail bekommen, nicht 12.
- Hängen Sie das Dokument noch einmal an und sagen Sie genau, was zu tun ist: unterschreiben, scannen, auf diese E-Mail antworten, das Original an diese Adresse schicken.
- Senden Sie von einer Adresse, die ein Mensch oder das System tatsächlich liest.
- Hören Sie in dem Moment auf, in dem das Dokument eintrifft. Wenig ärgert einen Kunden mehr als eine Erinnerung an ein Dokument, das er gestern zurückgeschickt hat.
- Lassen Sie Wochenenden und Feiertage aus.

Erinnerungen wirken, weil sie regelmäßig kommen und niemand an sie denken muss. Ein Mensch hakt nach, wenn Zeit ist. Ein Zeitplan hakt jede Woche nach, höflich, mit denselben Worten.

## Zurückgekommene Scans und der Abgleich

Unterschriebene Dokumente kommen meist als Scan zurück: ein PDF oder ein Handyfoto, oft mehrere Dokumente in einer Datei, oft mit einem Namen wie „scan0043“. Sie von Hand zu bearbeiten heißt, jedes zu öffnen, herauszufinden, was es ist, seine Zeile zu suchen und sie abzuhaken. Hier gehen die meisten Minuten hin.

Die automatisierte Variante hat fünf Schritte.

1. **Sammeln.** Alle zurückgekommenen Scans landen an einem Ort: in einem eigenen Postfach oder über einen Upload-Link. Auch Antworten auf Erinnerungen kommen dort an.
2. **Lesen.** KI liest jede Seite und liefert Dokumentart, Nummer, Datum, Geschäftspartner und Betrag. Sie meldet auch, ob das Unterschriftsfeld ausgefüllt ist. Die Technik habe ich in [KI-Dokumentenverarbeitung](/de/blog/ai-document-processing) beschrieben.
3. **Abgleichen.** Das System sucht die Zeile mit derselben Nummer, demselben Datum und demselben Geschäftspartner und nutzt den Betrag als Kontrolle.
4. **Schließen oder weitergeben.** Stimmt alles überein, wird die Zeile geschlossen und der Scan an sie angehängt. Weicht etwas ab, geht der Scan an einen Menschen, mit einer Notiz, was nicht stimmt.
5. **Ablegen.** Die Datei wird nach einer Regel benannt und mit der Zeile verknüpft, sodass „Zeigen Sie mir das unterschriebene Abnahmeprotokoll“ Sekunden dauert.

Die Idee, zwei Hälften abzugleichen, ist sehr alt. Jahrhundertelang hielt das englische Schatzamt eine Schuld auf einem Kerbholz fest, spaltete es in zwei Teile und gab jeder Partei eine Hälfte. Wie es in der [Beschreibung des Science Museum](https://collection.sciencemuseumgroup.org.uk/objects/co60506/tally-sticks-medieval-exchequer-tallies) heißt, war die Schuld beglichen, wenn die Hälften „zusammenpassten“. Die Registerzeile und der zurückgekommene Scan sind dieselben zwei Hälften.

![Stich eines Kerbholzes mit Kerben, der Länge nach in zwei passende Hälften gespalten](./3.webp)

Die Liste der Ausnahmen sollte ausdrücklich sein. Ein Scan geht an einen Menschen, wenn keine Zeile passt, wenn zwei Zeilen passen, wenn der Betrag abweicht, wenn eine Seite fehlt, wenn das Unterschriftsfeld leer ist oder wenn jemand das Dokument von Hand korrigiert hat. Ein Dokument mit durchgestrichenem Betrag darf nie von allein eine Zeile schließen.

Wenn Sie auch Papieroriginale brauchen, setzt der Scan die Zeile auf „Scan erhalten“. Der Umschlag, der später eintrifft, setzt sie auf „Original erhalten“, und das hakt ein Mensch beim Eingang ab.

## Der Bericht, wer im Verzug ist

Das Register liefert einen Bericht, einmal pro Woche, auf einer Seite. Er ist nach Geschäftspartner sortiert und zeigt:

- wie viele Dokumente ihr Fälligkeitsdatum überschritten haben;
- das Alter des ältesten, in Tagen;
- die Gesamtsumme dieser Dokumente;
- den Verantwortlichen auf Ihrer Seite.

Teilen Sie den Verzug in drei Gruppen: bis 14 Tage, 15 bis 30 Tage und über 30. Die erste Gruppe ist Sache der Maschine. Die dritte ist eine Liste für eine Führungskraft.

Der Bericht hat mehr Leser als die Buchhaltung. Ein Kundenbetreuer kann vor einem Termin mit einem Kunden hineinsehen. Ein Geschäftsführer kann sich vor dem Periodenabschluss die fünf schlimmsten Zeilen ansehen, solange noch Zeit zum Handeln ist.

Er zeigt auch Muster. Wenn ein Geschäftspartner jeden Monat im Verzug ist, helfen mehr Erinnerungen nicht, und die Lösung ist eine andere Vereinbarung mit diesem Unternehmen, etwa die Unterschrift bei Lieferung. Und zwei Kennzahlen aus dem Bericht sagen Ihnen, ob das System überhaupt funktioniert: der Anteil der pünktlich zurückgekommenen Dokumente und die durchschnittliche Zahl der Tage bis zum Rücklauf.

## Ein Beispiel mit erfundenen Zahlen

Nehmen wir ein Dienstleistungsunternehmen, das 500 Dokumente im Monat zur Unterschrift verschickt. Zwei Buchhalter kümmern sich um den Rücklauf.

- 35 Prozent sind zum Fälligkeitsdatum nicht zurück: 500 × 0,35 = 175 Dokumente. Jedes braucht mindestens eine Erinnerung von Hand, zu je 4 Minuten: 175 × 4 = 700 Minuten.
- Jeder zurückgekommene Scan wird geöffnet, zugeordnet und abgehakt, zu je 2 Minuten: 500 × 2 = 1.000 Minuten.
- Das Register wird von Hand gepflegt, zu 45 Sekunden pro Dokument: 500 × 0,75 = 375 Minuten.

Das sind 2.075 Minuten oder 34,6 Stunden im Monat. Geteilt durch 4,33 Wochen sind es 8 Stunden pro Woche oder 4 Stunden für jeden Buchhalter.

Nun die [Amortisationsformel](/de/blog/automation-payback). Angenommen, ein System übernimmt 70 Prozent: die Erinnerungen, die sauberen Treffer und die Registereinträge. Die Anrufe, die nicht passenden Scans und die Streitfälle bleiben bei den Menschen.

- Gesparte Stunden: 2 × 4 × 4,33 × 0,7 = 24,25 Stunden im Monat.
- Ersparnis bei 25 $ pro Stunde: 24,25 × 25 $ = 606 $ im Monat.
- Ein System für 4.000 $ macht sich in 4.000 ÷ 606 = 6,6 Monaten bezahlt.

Die Formel lässt die laufenden Kosten aus, also ziehen Sie sie ab. Mit 60 $ im Monat für Hosting und das Lesen durch KI beträgt die Ersparnis 546 $, und die Amortisation dauert 4.000 ÷ 546 = 7,3 Monate.

![Stich eines Zettelspießes aus Messing auf rundem Fuß mit einem Stapel Papierzettel](./4.webp)

Die Stunden sind der Teil, der sich zählen lässt. Das Beispiel lässt die Dokumente aus, die verloren geblieben wären, und das, was eine fehlende Unterschrift kostet, wenn jemand nach ihr fragt.

## Was eine Rücklaufkontrolle nicht kann

Sie kann keinen Geschäftspartner zum Unterschreiben zwingen. Sie macht Verzug sichtbar und Erinnerungen regelmäßig. Der Druck selbst ist kaufmännisch: wer anruft und was Ihr Unternehmen zurückzuhalten bereit ist.

Sie entscheidet nicht, was rechtlich ausreicht. Ob ein Scan genügt, ob ein Stempel nötig ist und wer unterschreiben darf, hängt vom Land, von der Dokumentart und von Ihrem Vertrag ab. Klären Sie die aktuellen Regeln mit Ihrem Buchhalter oder Anwalt und halten Sie die Antwort als Regel im Register fest.

Sie kann nicht alles lesen. Blasse Scans, Handschrift und Fotos zerknitterter Seiten gehen an einen Menschen. Sie sieht, dass eine Unterschrift vorhanden ist, aber sie kann Ihnen nicht sagen, ob die Unterschrift echt ist.

Sie schafft das Papier nicht ab. Originale reisen weiter per Post und brauchen weiter einen Ordner.

Und wo beide Seiten den elektronischen Dokumentenaustausch mit einer rechtlich anerkannten elektronischen Signatur nutzen können, ist das die bessere Lösung, weil der Rückweg entfällt. Die Rücklaufkontrolle ist für die Dokumente und Geschäftspartner da, die bei Papier und Scans bleiben. Das größere Bild der Buchhaltungsarbeit finden Sie in [KI in der Buchhaltung](/de/blog/ai-in-bookkeeping).

## Eine Entscheidungsregel

- **Unter 50 Dokumente im Monat, eine Person:** eine Tabelle mit den sieben Feldern und jede Woche 20 Minuten Durchsicht. Keine Automatisierung.
- **50 bis 200 im Monat:** Behalten Sie die Tabelle als Register und automatisieren Sie die Erinnerungen. Sie sind der Teil, der am günstigsten zu bauen ist und am meisten nützt.
- **Über 200 im Monat oder mehr als eine Person, die nachhakt:** ein vollständiges System mit automatischen Registereinträgen, Erinnerungen und Scan-Abgleich. Prüfen Sie es zuerst mit der Amortisationsformel. Unter einem Jahr ist es ein guter Kandidat.
- **Wenn fehlende Dokumente erst beim Periodenabschluss auffallen:** Beginnen Sie mit dem Register, bei jeder Menge. Was Sie nicht auflisten können, können Sie nicht beheben.

## Häufige Fragen

### Wie behalte ich den Überblick über Dokumente, die zur Unterschrift verschickt wurden?

Führen Sie ein Register mit einer Zeile pro Dokument: Geschäftspartner, Nummer, Datum, Betrag, Versanddatum, Fälligkeitsdatum und Status. Legen Sie die Zeile an, wenn das Dokument hinausgeht, und schließen Sie sie erst, wenn das unterschriebene Exemplar zurück ist. Sehen Sie einmal pro Woche alles durch, was sein Fälligkeitsdatum überschritten hat.

### Wie oft sollte ich einen Kunden an die Rücksendung unterschriebener Dokumente erinnern?

Eine brauchbare Stufenfolge ist eine Erinnerung am Fälligkeitstag, eine zweite 7 Tage später, nach 14 Tagen ein Anruf einer namentlich benannten Person und nach 30 Tagen die Entscheidung einer Führungskraft. Schicken Sie pro Kunde eine Nachricht, die alle ausstehenden Dokumente auflistet.

### Kann KI prüfen, ob ein gescanntes Dokument unterschrieben ist?

Sie kann Nummer, Datum und Betrag lesen und sehen, ob das Unterschriftsfeld ausgefüllt ist. Das reicht, um die meisten sauberen Scans dem Register zuzuordnen. Sie kann nicht bestätigen, dass die Unterschrift echt ist oder dass der Unterzeichner dazu befugt war, also geht alles Unklare an einen Menschen.

### Reicht ein Scan eines unterschriebenen Dokuments aus?

Das hängt vom Land, von der Dokumentart und davon ab, was in Ihrem Vertrag steht. Manchmal wird ein Scan akzeptiert, und manchmal brauchen Sie das Papieroriginal oder eine elektronische Signatur einer bestimmten Art. Fragen Sie Ihren Buchhalter oder Anwalt.

Zählen Sie eine Woche lang Ihre eigenen Stunden für den Rücklauf und tragen Sie sie dann in den [Amortisationsrechner](/de/lab#roi) ein.
