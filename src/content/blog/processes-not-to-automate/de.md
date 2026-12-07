---
title: "Prozesse, die ich nicht automatisieren würde"
description: "Sieben Tests und eine Punktetabelle zeigen, welche Prozesse Sie besser vereinfachen, streichen oder Menschen überlassen, statt sie zu automatisieren."
date: 2026-03-04
tags: [Automatisierung, ROI]
keywords: ["was nicht automatisieren", "wann lohnt sich Automatisierung nicht", "Fehler bei der Automatisierung", "Prozesse für Automatisierung auswählen", "Kriterien für Prozessautomatisierung"]
cover: ./cover.webp
coverAlt: "Stich einer Seilfähre, die einen einzelnen Karren über einen ruhigen Fluss bringt"
---

Die Amortisationsrechnung zeigt, welche Prozesse sich zu automatisieren lohnen. Sie zeigt auch, welche nicht, und die bekommen viel weniger Aufmerksamkeit. Dieser Artikel nennt 7 Arten von Prozessen, die ich in Ruhe lassen würde, mit einem Test für jede und einer günstigeren Alternative.

## Die andere Seite der Amortisationsrechnung

Die [Amortisationsformel](/de/blog/automation-payback) hat drei bewegliche Teile: die Stunden, die ein System spart, die Kosten dieser Stunden und die Kosten der Umsetzung. Ein Prozess fällt auf eine von drei Arten durch die Rechnung. Die Stunden sind zu wenige. Die Umsetzung kostet zu viel, meist weil sich der Prozess ständig ändert. Oder ein einziger Fehler kostet mehr als alle gesparten Stunden, und das zählt die Formel überhaupt nicht mit.

Randall Munroe hat die erste dieser Arten als Diagramm gezeichnet, im xkcd-Comic [„Is It Worth the Time?“](https://xkcd.com/1205/). Es zeigt, wie lange Sie daran arbeiten dürfen, eine Routineaufgabe effizienter zu machen, bevor Sie mehr Zeit aufwenden, als Sie in fünf Jahren sparen. Bei einer täglichen Aufgabe 5 Minuten einzusparen ist bis zu 6 Tage Arbeit wert. Bei einer jährlichen Aufgabe 5 Minuten einzusparen ist 25 Minuten wert.

Der Comic bringt seinen Punkt in einem Bild unter, was ich von diesem Artikel nicht behaupten kann. Die beiden anderen Arten, durch die Rechnung zu fallen, brauchen eigene Tests, ebenso ein paar Fälle, die die Rechnung nie zu sehen bekommt.

## Sieben Arten von Prozessen

### 1. Zu selten

Eine Aufgabe, die 4-mal im Jahr anfällt, kann nicht viele Stunden sparen, so mühsam sie sich jedes Mal auch anfühlt. Mühsam und selten ist genau die Kombination, die aus dem Gefühl heraus automatisiert wird.

**Der Test:** Multiplizieren Sie die Häufigkeit pro Jahr mit den Stunden pro Durchgang. Unter etwa 20 Stunden im Jahr macht sich eine Umsetzung zu keinem vernünftigen Preis bezahlt.

**Stattdessen:** Schreiben Sie am Tag nach dem nächsten Durchgang eine einseitige Checkliste, solange die Schritte frisch sind. Das Mühsame an einer seltenen Aufgabe ist vor allem, sich zu erinnern, wie sie geht.

### 2. Zu veränderlich

Eine neue Leistung, ein Preisexperiment, ein Ablauf, den das Team jeden Monat umstellt. Automatisierung schreibt die Schritte in Software fest, und jede Änderung danach ist eine bezahlte Änderung.

**Der Test:** Zählen Sie, wie oft sich die Schritte in den letzten 6 Monaten geändert haben. Mehr als zweimal heißt: warten.

![Stich einer pfeilförmigen Wetterfahne, die sich auf dem First eines Schieferdachs dreht](./1.webp)

**Stattdessen:** Erledigen Sie es von Hand und machen Sie Notizen. Ein Prozess, der 3 Monate lang gleich gelaufen ist, hat sich seine Automatisierung verdient.

### 3. Zu abhängig vom Urteilsvermögen

Einen ungewöhnlichen Auftrag kalkulieren, zwischen zwei Bewerbern wählen, entscheiden, ob ein säumiger Zahler mehr Zeit bekommt. Die Arbeit sieht aus wie eine Folge von Schritten, in Wahrheit ist sie aber eine Entscheidung aus Erfahrung.

**Der Test:** Bitten Sie zwei erfahrene Leute, die Regel aufzuschreiben. Schreiben sie unterschiedliche Regeln auf oder lautet die ehrliche Antwort „kommt darauf an“, gibt es keine Regel, die sich automatisieren ließe.

**Stattdessen:** Automatisieren Sie die Vorbereitung. Ein System kann die Vorgeschichte, die Zahlen und die Dokumente auf einer Seite sammeln, sodass der Mensch in 2 Minuten entscheidet statt in 20. Die Entscheidung bleibt beim Menschen.

Es gibt auch eine rechtliche Seite. In der EU gibt Artikel 22 der [DSGVO](https://eur-lex.europa.eu/eli/reg/2016/679/oj), der Datenschutz-Grundverordnung, Menschen das Recht, keiner Entscheidung unterworfen zu werden, die ausschließlich auf automatisierter Verarbeitung beruht, wenn sie ihnen gegenüber rechtliche Wirkung entfaltet oder sie in ähnlicher Weise erheblich beeinträchtigt. Prüfen Sie die aktuellen Regeln oder fragen Sie einen Anwalt, bevor ein System irgendetwas über einen Menschen entscheidet.

### 4. Zu teuer, wenn es schiefgeht

Lieferanten bezahlen, eine E-Mail an die gesamte Kundenliste schicken, Datensätze löschen, etwas bei einer Behörde einreichen. Ein Mensch macht so einen Fehler einmal. Ein System wiederholt ihn für jeden Datensatz im Stapel.

**Der Test:** Fragen Sie, was ein falscher Lauf kostet und ob er sich rückgängig machen lässt. Lauten die Antworten „viel“ und „nein“, ist Vollautomatisierung die falsche Form.

**Stattdessen:** Automatisieren Sie bis zum letzten Schritt. Das System bereitet den Zahlungslauf oder den Entwurf vor, und ein Mensch sieht ihn an und drückt den Knopf. Setzen Sie außerdem Grenzen: einen Höchstbetrag, eine Höchstzahl von Empfängern.

### 5. Schon kaputt

Wenn ein Prozess Fehler, Nacharbeit und Streit produziert, solange Menschen ihn ausführen, produziert Software dieselben Fehler schneller. Wer ein Durcheinander automatisiert, bekommt ein schnelleres Durcheinander.

**Der Test:** Bitten Sie 3 Leute, die die Arbeit machen, die Schritte zu beschreiben, jeden für sich. Drei verschiedene Beschreibungen bedeuten: Es gibt noch keinen Prozess, nur Gewohnheiten.

![Stich eines verhedderten Haufens Schiffstau auf einem steinernen Kai](./2.webp)

**Stattdessen:** Einigen Sie sich auf einen Weg, lassen Sie ihn einen Monat von Hand laufen und zählen Sie dann die Stunden. Das Zählen beschreibe ich in [So messen Sie einen Prozess, bevor Sie ihn automatisieren](/de/blog/measure-process-before-automation).

### 6. Gar nicht nötig

Der Wochenbericht, den niemand öffnet. Die Freigabe, die immer erteilt wird. Die zweite Erfassung derselben Daten in einer Tabelle, übrig geblieben aus einer Zeit, in der man dem Hauptsystem nicht traute.

**Der Test:** Fragen Sie, wer das Ergebnis nutzt und was derjenige ohne es tun würde. Kann das niemand sagen, setzen Sie den Schritt mit Zustimmung des Verantwortlichen 2 Wochen aus und sehen Sie, wer nachfragt.

**Stattdessen:** Streichen Sie ihn. Null Stunden schlagen 70 Prozent der Stunden.

### 7. Zu persönlich

Die Beschwerde eines langjährigen Kunden. Die schlechte Nachricht über eine Verzögerung. Der Dank nach einem großen Auftrag. Diese Momente tragen die Beziehung, und der Kunde merkt, wer geschrieben hat.

**Der Test:** Fragen Sie, ob der Kunde verärgert wäre, wenn er erführe, dass kein Mensch beteiligt war. Wenn ja, macht es ein Mensch.

**Stattdessen:** Automatisieren Sie die Erinnerung, nicht die Nachricht. Das System bemerkt den Moment und legt der richtigen Person eine Aufgabe vor.

Die erste Antwort auf eine neue Anfrage ist der umgekehrte Fall. Dort hilft eine sofortige automatische Bestätigung, wie ich im Artikel über [Speed to Lead](/de/blog/speed-to-lead) erkläre, denn der Kunde will wissen, dass das Formular funktioniert hat.

## Was Sie stattdessen tun

Drei Werkzeuge sind günstiger als eine Umsetzung, und sie wirken in fester Reihenfolge.

1. **Streichen.** Entfernen Sie die Schritte, die niemand braucht.
2. **Vereinfachen.** Weniger Schritte, weniger Übergaben, ein Ort für die Daten.
3. **Vorlagen.** Eine Checkliste, eine gespeicherte Antwort, ein Dokument mit markierten Lücken, eine Tabelle, in der die Formeln schon stehen.

Jeder Schritt macht den nächsten günstiger. Aus einem Prozess mit 12 Schritten wird einer mit 7, die 7 bekommen eine Checkliste, und was zum Automatisieren übrig bleibt, ist kleiner und klarer als das, womit Sie angefangen haben. Manchmal bleibt nichts übrig, und auch das ist ein gutes Ergebnis.

| Art | Der Test | Stattdessen |
| --- | --- | --- |
| Zu selten | Unter etwa 20 Stunden im Jahr | Checkliste |
| Zu veränderlich | Schritte haben sich in 6 Monaten mehr als zweimal geändert | Von Hand, mit Notizen |
| Urteilsvermögen | Zwei Leute schreiben unterschiedliche Regeln auf | Die Vorbereitung automatisieren |
| Teure Fehler | Ein falscher Lauf lässt sich nicht rückgängig machen | Entwurf vom System, Freigabe vom Menschen |
| Kaputt | Drei Leute beschreiben drei Prozesse | Einigen, laufen lassen, messen |
| Nicht nötig | Niemand kann sagen, wer das Ergebnis nutzt | Streichen |
| Persönlich | Den Kunden würde es stören | Erinnerung für einen Menschen |

Wenn Sie noch nach Kandidaten suchen: Die Checkliste „Wo die Stunden bleiben“ im [Lab](/de/lab) nennt zehn Stellen, an denen kleine Teams Zeit durch Handarbeit verlieren.

## Die Punktetabelle

Für ein schnelles Urteil bewerte ich einen Prozess mit 5 Fragen, jeweils von 0 bis 2.

| Frage | 0 | 1 | 2 |
| --- | --- | --- | --- |
| Häufigkeit: Wie oft läuft er? | Ein paar Mal im Jahr | Monatlich | Wöchentlich oder täglich |
| Stabilität: Haben sich die Schritte in 6 Monaten geändert? | Mehr als zweimal | Ein- oder zweimal | Nein |
| Regeln: Würden zwei Leute dieselbe Regel aufschreiben? | Nein | Für die meisten Fälle | Ja |
| Fehler: Lässt sich ein falscher Lauf rückgängig machen? | Nein, und es ist teuer | Mit Aufwand | Leicht |
| Zustand: Funktioniert er, wenn man ihn von Hand erledigt? | Nein | Größtenteils | Ja |

Die Höchstsumme ist 10. Bei 8 bis 10 rechnen Sie die Amortisation durch und bauen. Bei 5 bis 7 bringen Sie zuerst die schwache Zeile in Ordnung oder automatisieren nur den regelbasierten Teil. Bei 4 oder weniger: streichen, vereinfachen oder mit Vorlagen arbeiten.

![Stich einer Zielscheibe aus Stroh auf einem Ständer, in der drei Pfeile stecken](./3.webp)

Eine Zeile hat ein Vetorecht. Eine 0 bei den Fehlern heißt: Am letzten Schritt bleibt ein Mensch, egal was die Summe sagt.

## Ein Beispiel mit erfundenen Zahlen

Nehmen Sie ein Unternehmen mit 3 Kandidaten und bewerten Sie jeden.

**Jährliche Aktualisierung der Preisliste.** 2 Personen brauchen je 16 Stunden, einmal im Jahr. Das sind 32 Stunden im Jahr oder 32 ÷ 12 = 2,67 Stunden im Monat. Bei 30 $ pro Stunde beträgt die Ersparnis 2,67 × 30 $ = 80 $ im Monat. Eine Umsetzung für 3.500 $ macht sich in 3.500 ÷ 80 = 44 Monaten bezahlt.

**Bestellungen aus E-Mails ins CRM übertragen.** Das ist das Beispiel aus dem Artikel zur Amortisation: 3 × 10 × 4,33 × 0,7 = 90,9 Stunden im Monat, 2.273 $ bei 25 $ pro Stunde, und ein System für 6.000 $, das sich in 2,6 Monaten bezahlt macht.

**Rabattfreigaben.** 1 Führungskraft braucht 3 Stunden pro Woche, und höchstens 30 Prozent davon sind Routine: 1 × 3 × 4,33 × 0,3 = 3,9 Stunden im Monat. Bei 50 $ pro Stunde sind das 195 $ im Monat. Eine Umsetzung für 4.000 $ macht sich in 4.000 ÷ 195 = 20,5 Monaten bezahlt.

| Prozess | Häufigkeit | Stabilität | Regeln | Fehler | Zustand | Punkte | Amortisation | Urteil |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Preisliste | 0 | 2 | 2 | 1 | 2 | 7 | 44 Monate | Checkliste |
| Bestellerfassung | 2 | 2 | 2 | 2 | 1 | 9 | 2,6 Monate | Automatisieren |
| Rabatte | 2 | 1 | 0 | 1 | 2 | 6 | 20,5 Monate | Fakten vorbereiten, Mensch entscheidet |

Die Preisliste kommt auf 7 Punkte und fällt trotzdem durch, weil die Stunden fehlen. Die Rabatte laufen jede Woche und scheitern an den Regeln. Weder die Punktzahl noch die Rechnung reicht für sich allein.

## Was diese Liste auslässt

Die Schwellen sind meine Faustregeln. Zwanzig Stunden im Jahr und zwei Änderungen in 6 Monaten sind Stellen, an denen man anfängt, Fragen zu stellen, und Ihre Zahlen können etwas darüber oder darunter liegen.

Prozesse wechseln außerdem die Art. Ein veränderlicher Ablauf kommt zur Ruhe, eine seltene Aufgabe fällt wöchentlich an, wenn das Unternehmen wächst. Ich würde dieselbe Liste alle 6 Monate neu bewerten.

![Stich einer steinernen Sonnenuhr auf einem Sockel, an dessen Fuß Efeu emporrankt](./4.webp)

KI hat die Grenze bei einer Art von Arbeit verschoben. Freitext lesen, etwa eingehende E-Mails sortieren oder Werte aus Rechnungen ziehen, brauchte früher einen Menschen und lässt sich heute mit einem Prüfschritt automatisieren, wie in der [KI-Dokumentenverarbeitung](/de/blog/ai-document-processing). Die Entscheidung am Ende hat sich nicht verschoben. Wenn sich zwei Menschen nicht auf die Regel einigen können, kann ihr auch ein Modell nicht folgen.

Die Rechnung nimmt das heutige Volumen und zählt nur Stunden. Ein Plan, der die Aufträge im nächsten Jahr verdreifacht, oder die Pflicht, jeden Schritt zu dokumentieren, kann eine Umsetzung rechtfertigen, die die Zahlen allein ablehnen würden.

## Eine Entscheidungsregel

Automatisieren Sie, wenn drei Dinge zusammenkommen: Die Amortisation liegt unter einem Jahr, die Punktzahl beträgt 8 oder mehr, und es gibt kein Veto.

Liegt die Amortisation über zwei Jahren oder die Punktzahl bei 4 oder darunter, tun Sie das Günstige und bewerten Sie den Prozess in 6 Monaten erneut. Dazwischen automatisieren Sie den regelbasierten Teil und lassen den Rest bei einem Menschen.

## Häufige Fragen

### Welche Prozesse sollte man nicht automatisieren?

Die, die zu selten sind, um Stunden zu sparen, die sich noch ändern, die vom Urteilsvermögen abhängen, bei denen Fehler teuer sind, die schon kaputt, unnötig oder persönlich sind. Für jede Art gibt es einen einfachen Test, und für die meisten eine günstigere Lösung als Software: eine Checkliste, einen einfacheren Prozess oder das Streichen.

### Lohnt es sich, eine Aufgabe zu automatisieren, die ich einmal im Monat erledige?

Mit einer Individualentwicklung meist nicht. Eine monatliche Aufgabe von 2 Stunden macht 24 Stunden im Jahr. Bei 30 $ pro Stunde sind das 720 $, ein System für 3.500 $ bräuchte also fast 5 Jahre, um sich bezahlt zu machen. Eine Vorlage oder eine Checkliste ist in einer Stunde erstellt und nimmt den größten Teil des Aufwands weg.

### Sollte ich einen Prozess in Ordnung bringen, bevor ich ihn automatisiere?

Ja. Software wiederholt die Schritte, die Sie ihr geben, auch die falschen. Einigen Sie sich auf einen Weg, die Arbeit zu erledigen, lassen Sie ihn so lange von Hand laufen, bis Sie ihm vertrauen, und automatisieren Sie erst dann.

### Kann KI Entscheidungen automatisieren, die Urteilsvermögen brauchen?

Sie kann sie gut vorbereiten: die Fakten sammeln, die Vorgeschichte zusammenfassen und eine Option vorschlagen. Die Entscheidung würde ich überall dort bei einem Menschen lassen, wo sie einen Kunden, einen Mitarbeiter oder eine große Summe betrifft, und überall dort, wo das Gesetz die Beteiligung eines Menschen verlangt.

## Der nächste Schritt

Tragen Sie die Zahlen Ihres eigenen Kandidaten in den [Amortisationsrechner](/de/lab#roi) ein und bewerten Sie ihn dann mit der Tabelle oben, bevor Sie dem Ergebnis trauen.
