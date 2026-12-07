---
title: "Speed to Lead: neue Anfragen in fünf Minuten beantworten"
description: "Automatische Erstantwort, Zuteilung und Nachfassfolge für neue Anfragen aufbauen und ausrechnen, was langsame Antworten Sie jeden Monat kosten."
date: 2026-02-09
tags: [Marketing, Automatisierung]
keywords: ["Speed to Lead", "Reaktionszeit auf Anfragen", "Leads in 5 Minuten beantworten", "Lead-Nachfassen automatisieren", "automatische Antwort auf Anfragen", "Lead-Routing im CRM"]
cover: ./cover.webp
coverAlt: "Stich einer Feuerwache mit offenen Toren und einer bereitstehenden, von Pferden gezogenen Spritze"
---

Die meisten Anfragen gehen an das Unternehmen, das zuerst mit etwas Brauchbarem antwortet, und die meisten Unternehmen antworten Stunden später. Dieser Artikel zeigt, wie jede neue Anfrage innerhalb von 5 Minuten eine Antwort bekommt, ohne dass jemand das Postfach bewacht, und wie Sie ausrechnen, was langsame Antworten Sie heute kosten.

## Was die Forschung gemessen hat

Die bekannteste Studie ist [„The Short Life of Online Sales Leads“](https://hbr.org/2011/03/the-short-life-of-online-sales-leads), im März 2011 in der Harvard Business Review veröffentlicht von James Oldroyd, Kristina McElheran und David Elkington. Die Autoren schickten eine Testanfrage über die Websites von 2.241 US-Unternehmen und stoppten die Zeit bis zur Antwort.

Nur 37 Prozent der Unternehmen antworteten innerhalb einer Stunde. Weitere 24 Prozent brauchten mehr als 24 Stunden, und 23 Prozent antworteten nie. Bei den Unternehmen, die innerhalb von 30 Tagen antworteten, lag die durchschnittliche Wartezeit bei 42 Stunden.

Der zweite Teil der Studie untersuchte 1,25 Millionen echte Leads, die 42 Unternehmen erhalten hatten. Firmen, die einen neuen Lead innerhalb einer Stunde zu erreichen versuchten, kamen mit fast 7-mal so hoher Wahrscheinlichkeit zu einem ernsthaften Gespräch mit einem Entscheider wie Firmen, die es eine Stunde später versuchten. Gegenüber Firmen, die 24 Stunden oder länger warteten, war der Abstand mehr als das 60-Fache.

Die Studie ist von 2011 und hat US-Unternehmen gemessen, nehmen Sie die Vielfachen also als Richtung, nicht als Prognose für Ihr Geschäft. Der Mechanismus ist allerdings nicht gealtert. Wer gerade ein Formular abgeschickt hat, sitzt noch am Bildschirm und füllt oft dasselbe Formular auf zwei anderen Websites aus.

Die 5 Minuten im Titel sind ein Arbeitsziel, strenger als die Stunde in der Studie. Die Zahl stammt aus einer früheren Studie über Vertriebsanrufe, die meist aus zweiter Hand zitiert wird, deshalb wiederhole ich ihre Zahlen nicht.

## Die drei Teile einer schnellen Antwort

Eine schnelle Antwort besteht aus drei getrennten Aufgaben, und nur die erste muss sofort passieren.

1. **Eingangsbestätigung.** Innerhalb einer Minute erfährt die Person, dass die Anfrage angekommen ist, was als Nächstes passiert und wann.
2. **Zuteilung.** Die Anfrage landet bei der richtigen Person, mit allem, was für den Anruf nötig ist.
3. **Nachfassen.** Erreicht der erste Versuch den Kunden nicht, folgen die nächsten Versuche nach Plan, ohne dass jemand daran denken muss.

Denken Sie an den Empfangschef an der Tür eines Restaurants. Sie warten 10 Minuten auf einen Tisch, wenn Sie in den ersten 10 Sekunden jemand begrüßt und Ihnen gesagt hat, wie lange es dauert. Sie gehen nach 3 Minuten, wenn niemand aufgeschaut hat.

![Stich eines glühenden Hufeisens, das mit einer Zange auf dem Amboss eines Schmieds gehalten wird](./1.webp)

Das System ist der Empfangschef. Es begrüßt, nimmt den Namen auf und sagt die Wahrheit über die Wartezeit. Gekocht wird das Essen weiterhin von Menschen.

## Die vier Schritte

### Schritt 1: eine Tür für alle Kanäle

Anfragen kommen über ein Website-Formular, einen Anruf, eine E-Mail, ein Chatfenster und die Lead-Formulare in Anzeigen von Google und Meta. Das übliche Problem ist, dass jeder Kanal sein eigenes Postfach und seine eigenen Gewohnheiten hat, sodass das Formular in 10 Minuten eine Antwort bekommt und der verpasste Anruf erst morgen.

Der erste Schritt: Jeder Kanal legt denselben Datensatz an einem Ort an, in einem CRM, dem System, in dem jede Anfrage und jeder Deal festgehalten wird. Jeder Datensatz braucht dieselben 5 Felder: wer, wie erreichbar, was gefragt wurde, woher die Anfrage kam und die genaue Uhrzeit.

Die Leitungen dahinter sind eine Reihe kleiner Verbindungen. Ein Formular sendet einen Webhook, also eine Nachricht, die ein Programm einem anderen in dem Moment schickt, in dem etwas passiert. Ein verpasster Anruf legt über Ihren Telefonanbieter denselben Datensatz an. Ich baue diese Verbindungen mit n8n, Make oder Zapier und habe beschrieben, [wie ich zwischen den dreien wähle](/de/blog/n8n-vs-make-vs-zapier).

Der Zeitstempel ist wichtiger, als er aussieht. Ohne den Moment des Eingangs und den Moment der ersten Antwort in einem Datensatz können Sie die Reaktionszeit nicht messen.

### Schritt 2: die automatische Erstantwort

Die erste Antwort schickt das System, in dem Kanal, den die Person benutzt hat, innerhalb einer Minute. Auf ein Formular folgt eine E-Mail und, wenn die Person eine Mobilnummer angegeben und SMS zugestimmt hat, eine kurze SMS. Auf einen verpassten Anruf folgt eine SMS: „Leider haben wir Ihren Anruf verpasst. Wir rufen innerhalb von 15 Minuten zurück. Antworten Sie hier, wenn Ihnen Schreiben lieber ist.“

Eine gute Erstantwort leistet 4 Dinge:

- bestätigt, dass die Anfrage angekommen ist, und wiederholt, was gefragt wurde, damit die Person sieht, dass sie gelesen wurde;
- nennt, wer sich meldet, und gibt ein ehrliches Zeitfenster an;
- bietet sofort etwas Nützliches an: eine Preisspanne, eine Checkliste zur Vorbereitung oder einen Link zur Terminbuchung;
- sagt, wie man antworten kann, damit das Gespräch auch von der Kundenseite aus beginnen kann.

Schreiben Sie zwei Fassungen. Die Fassung für die Geschäftszeiten verspricht einen Anruf innerhalb von Minuten. Die Abendfassung sagt klar, dass das Büro geschlossen ist, und nennt die Uhrzeit des Anrufs am nächsten Morgen.

Verkleiden Sie das System nicht als Menschen. Eine Nachricht mit der Unterschrift „Anna“, die keine Rückfrage beantworten kann, verspielt das Vertrauen, das die Geschwindigkeit gerade erst gewonnen hat. Eine ehrliche Zeile genügt: „Dies ist eine automatische Bestätigung. Ein Mitarbeiter ruft Sie an.“

### Schritt 3: die Zuteilung an einen Menschen

Das System hat jetzt Minuten, um die Anfrage jemandem vorzulegen, der sprechen kann. Zuteilungsregeln entscheiden, wer das ist: nach Leistung, nach Gebiet, nach Sprache, nach Auftragsgröße oder der Reihe nach.

Die Benachrichtigung muss ausreichen, um zu handeln, ohne einen Laptop aufzuklappen. Sie enthält den Namen, die Telefonnummer, das Anliegen in den eigenen Worten des Kunden und die Quelle, alles in einer Nachricht auf dem Handy. Muss der Mitarbeiter sich erst irgendwo anmelden, um die Nummer zu finden, sind die 5 Minuten vorbei.

![Stich eines hölzernen Wegweisers mit drei unbeschrifteten Armen an einer ländlichen Kreuzung](./2.webp)

Drei Regeln sorgen dafür, dass die Zuteilung verlässlich bleibt. Jede Anfrage hat einen namentlich benannten Verantwortlichen, nie „das Team“. Das CRM legt in dem Moment, in dem die Anfrage eingeht, eine Aufgabe mit Frist an. Übernimmt sie niemand innerhalb einer festgelegten Zeit, etwa 10 Minuten, geht sie an eine zweite Person oder an den Inhaber des Unternehmens.

Das CRM, das ich für diese Website gebaut habe, hat eine Regel dieser Art: Kommt ein Deal in eine Phase, wird eine Aufgabe angelegt. Das beseitigt die häufigste Ursache einer langsamen Antwort: Alle haben angenommen, dass sich schon jemand anderes darum kümmert.

### Schritt 4: die Nachfassfolge

Viele Menschen nehmen beim ersten Anruf nicht ab. Der Wert des Systems zeigt sich in dem, was danach passiert, denn der zweite und der dritte Versuch sind die, die vergessen werden.

| Wann | Kanal | Wer | Was gesagt wird |
| --- | --- | --- | --- |
| Innerhalb von 1 Minute | E-Mail oder SMS | System | Anfrage erhalten, wer anruft und wann |
| Innerhalb von 5 Minuten | Anruf | Mensch | Das eigentliche Gespräch |
| Nach 1 Stunde | Anruf, dann SMS | Mensch, dann System | „Wir haben versucht, Sie zu erreichen. Wann passt es Ihnen?“ |
| Am nächsten Morgen | E-Mail | System | Noch einmal das Nützliche, dazu ein Buchungslink |
| Tag 3 | Anruf | Mensch | Ein zweiter echter Versuch |
| Tag 7 | E-Mail oder SMS | System | „Soll ich Ihre Anfrage schließen?“ |

Zwei Stoppregeln sind so wichtig wie die Schritte. Die Folge endet in dem Moment, in dem der Kunde über irgendeinen Kanal antwortet, damit niemand eine Stunde nach einem angenehmen Gespräch eine Erinnerung bekommt. Eine Abmeldung gilt endgültig und für alle Kanäle zugleich.

## Was das System sendet und was ein Mensch sagt

Die Aufteilung, die ich verwende: Das System kümmert sich um Fakten und Zeitpunkte, ein Mensch um das Urteil und um alles, was schiefgehen kann.

| Das System | Ein Mensch |
| --- | --- |
| Bestätigt den Eingang und klärt die Erwartungen | Nennt das Angebot und erklärt es |
| Stellt 2 oder 3 feste Qualifizierungsfragen | Geht auf Einwände und ungewöhnliche Wünsche ein |
| Bietet Zeiten für einen Anruf oder einen Besuch an | Überbringt schlechte Nachrichten: keine freien Termine, ein höherer Preis |
| Schickt Erinnerungen und hält jeden Schritt fest | Beantwortet Beschwerden |
| Weist Aufgaben zu, eskaliert und schließt sie | Entscheidet, wann das Nachfassen aufhört |

Ein KI-Agent kann diese Grenze ein Stück verschieben. Er kann die Qualifizierungsfragen als Gespräch stellen und den Anruf buchen. Wo das funktioniert, beschreibe ich im Artikel darüber, [was KI-Agenten für ein kleines Unternehmen tun](/de/blog/ai-agents-for-small-business), und im [Lab](/de/lab) gibt es die Demo eines Vertriebsagenten für eine erfundene Reinigungsfirma, in der jeder Schritt des Agenten gezeigt wird.

![Stich eines Taschentuchs mit einem Knoten in einer Ecke neben einem Paar Handschuhe](./3.webp)

Ich habe Marketing- und Kommunikationsautomatisierung für Umzugsunternehmen gebaut, darunter [Boosted Movers](/de/work/boosted-movers) und Dependable Movers. Umzüge sind ein typischer Fall, in dem Tempo zählt: Wer einen Umzug plant, kann an einem Abend mehrere Firmen anschreiben, und die Angebote sind leicht zu vergleichen.

## Ein Beispiel mit erfundenen Zahlen

Nehmen Sie ein erfundenes Umzugsunternehmen. Es bekommt 120 Anfragen im Monat, und ein durchschnittlicher Auftrag bringt 900 $. Die Hälfte der Anfragen bekommt innerhalb einer Stunde einen Anruf. Die andere Hälfte kommt am Abend oder an vollen Tagen und bekommt den Anruf am nächsten Tag.

Angenommen, das CRM zeigt diese Abschlussquoten, also den Anteil der Anfragen, aus denen Aufträge werden:

- 60 schnelle Anfragen mit 22 % Abschlussquote: 60 × 0,22 = 13,2 Aufträge.
- 60 langsame Anfragen mit 8 % Abschlussquote: 60 × 0,08 = 4,8 Aufträge.
- Zusammen: 18 Aufträge und 16.200 $ im Monat.

Jetzt bekommt jede Anfrage innerhalb von 5 Minuten eine Antwort. Seien Sie mit der Prognose vorsichtig und nehmen Sie an, dass die langsame Hälfte auf 15 Prozent steigt, nicht auf 22 Prozent, weil manche dieser Leute spät in der Nacht geschrieben und sich schon entschieden hatten.

- Langsame Hälfte nach der Änderung: 60 × 0,15 = 9 Aufträge, das sind 4,2 Aufträge mehr.
- Zusätzlicher Umsatz: 4,2 × 900 $ = 3.780 $ im Monat.
- Zusätzliche Marge bei 40 % nach den Kosten für Team und Lkw: 3.780 $ × 0,4 = 1.512 $ im Monat.
- Abzüglich 60 $ im Monat für SMS und Tools: 1.452 $.
- Eine Umsetzung für 3.500 $ macht sich in 3.500 ÷ 1.452 = 2,4 Monaten bezahlt.

Jeder Prozentsatz hier ist erfunden. Ihre eigenen kommen aus drei Spalten im CRM: der Zeit der Anfrage, der Zeit der ersten Antwort und ob daraus ein Verkauf wurde. Teilen Sie die Anfragen des letzten Quartals in schnelle und langsame und vergleichen Sie die beiden Abschlussquoten. Gibt es die Spalten noch nicht, zeigt der Artikel [So messen Sie einen Prozess, bevor Sie ihn automatisieren](/de/blog/measure-process-before-automation), wie Sie sie erheben.

## Was Tempo nicht behebt

Tempo repariert kein schwaches Angebot und keine falsche Zielgruppe. Wenn die Anzeigen Leute bringen, die sich die Leistung nicht leisten können, liefert eine schnelle Antwort dasselbe Nein, nur früher.

Eine schnelle falsche Antwort ist schlechter als eine langsamere richtige. Der automatische Teil darf nie einen Preis, einen Termin oder ein Versprechen erfinden. Er sagt nur, was immer stimmt, und gibt den Rest an einen Menschen weiter.

![Stich eines zerrissenen Fischernetzes auf einem Holzrahmen, durch das Fische schlüpfen](./4.webp)

Die Studie zeigt, dass schnelle Firmen mehr Leads qualifizieren. Sie beweist nicht, dass Tempo allein den ganzen Unterschied verursacht, denn ein Unternehmen, das schnell antwortet, macht vermutlich auch anderes gut. Ihre eigenen beiden Abschlussquoten sind ein besserer Beleg als jedes veröffentlichte Vielfache.

SMS und Anrufe sind reguliert, und die Regeln zur Einwilligung unterscheiden sich je nach Land. Prüfen Sie die aktuellen Regeln oder fragen Sie einen Anwalt, bevor die erste automatische SMS rausgeht.

## Eine Entscheidungsregel

Nehmen Sie die Anfragen des letzten Monats und ermitteln Sie den Median der Zeit bis zur ersten Antwort während der Geschäftszeiten. Der Median ist der mittlere Wert: Die Hälfte der Antworten war schneller, die Hälfte langsamer.

- **Über eine Stunde, und Sie bezahlen für Leads über Anzeigen:** Automatisieren Sie das vor allem anderen.
- **Schon unter 15 Minuten:** Lassen Sie die Erstantwort weg und bauen Sie nur die Nachfassfolge.
- **Weniger als 10 Anfragen im Monat:** Eine Benachrichtigung auf dem Handy und eine gespeicherte Vorlage genügen.
- **Die meisten Anfragen kommen außerhalb der Geschäftszeiten:** Bauen Sie zuerst die automatische Antwort und eine Aufgabenliste für den Morgen.

## Häufige Fragen

### Was ist eine gute Reaktionszeit auf Leads?

Unter 5 Minuten während der Geschäftszeiten ist ein solides Ziel für ein Formular oder einen verpassten Anruf. Die Studie in der Harvard Business Review hat einen starken Abfall zwischen der ersten und der zweiten Stunde gemessen, eine Stunde ist also die äußerste Grenze.

### Zählt eine automatische Antwort als Reaktion?

Sie zählt als Eingangsbestätigung, und die ist für sich schon nützlich: Die Person fragt sich nicht mehr, ob das Formular funktioniert hat. Das Gespräch ersetzt sie nicht.

### Ist es besser, per SMS oder per E-Mail zu antworten?

Antworten Sie in dem Kanal, den die Person benutzt hat, und ergänzen Sie eine SMS, wenn sie eine Mobilnummer angegeben und dem Empfang von SMS zugestimmt hat. Eine SMS wird schneller gelesen, und eine E-Mail fasst mehr Einzelheiten. Bei einem verpassten Anruf ist eine SMS die natürliche Antwort.

## Der nächste Schritt

Wenn die Reaktionszeit in Ihrem eigenen CRM-Export länger ist, als Sie erwartet haben: Erstantwort, Zuteilung und Nachfassen sind eine typische Aufgabe für einen [Automation Sprint](/de/services).
