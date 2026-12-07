---
title: "Vibe Coding für Gründer: was KI liefern kann und wo es hakt"
description: "Was KI-Coding-Tools für Gründer ohne technischen Hintergrund bauen können, wo das Ergebnis versagt und was Sie prüfen sollten, bevor Kunden es nutzen."
date: 2026-02-01
tags: [Entwicklung, KI]
keywords: ["Vibe Coding", "KI-Coding-Tools für Gründer", "App mit KI erstellen", "Vibe Coding Sicherheitsrisiken", "MVP mit KI bauen", "Gründen ohne Programmierkenntnisse"]
cover: ./cover.webp
coverAlt: "Stich einer Werfthelling mit halb beplanktem Rumpf und einem kleinen fertigen Ruderboot"
---

Sie können eine App heute in einfachen Worten beschreiben und haben am Abend funktionierende Software. Für Gründer ohne technischen Hintergrund ändert das, was sich testen lässt, bevor jemand eingestellt wird, und es kommt eine neue Art hinzu, sich die Finger zu verbrennen. Dieser Artikel sortiert, wofür mit KI gebaute Software taugt, wo sie versagt und was Sie prüfen sollten, bevor ein Kunde sie anfasst.

## Was der Begriff bedeutet

Der Ausdruck stammt aus einem Beitrag des KI-Forschers Andrej Karpathy vom Februar 2025. Er beschrieb [eine neue Art des Programmierens](https://x.com/karpathy/status/1886192184808149383), bei der man der KI sagt, was man will, annimmt, was sie schreibt, und den Code nicht mehr liest. Im November hatte das Collins Dictionary „vibe coding“ bereits zu seinem [Wort des Jahres 2025](https://blog.collinsdictionary.com/language-lovers/collins-word-of-the-year-2025-ai-meets-authenticity-as-society-shifts/) gemacht.

Seitdem hat sich der Begriff gedehnt, und heute meint man damit 2 verschiedene Dinge.

- Die ursprüngliche Bedeutung: Software bauen, ohne den Code zu lesen.
- Die weite Bedeutung: jedes Bauen mit viel KI-Hilfe, auch durch Entwickler, die jede Zeile prüfen.

Der Unterschied ist hier wichtig. Das Risiko, das ich beschreibe, entsteht dadurch, dass niemand den Code liest. Es entsteht nicht dadurch, dass eine KI ihn geschrieben hat.

Die Tools gehören zu 2 Familien. App-Baukästen laufen im Browser: Sie tippen eine Beschreibung ein, und der Baukasten erzeugt eine funktionierende App, hostet sie und zeigt sie Ihnen. Coding-Assistenten sitzen im Editor eines Programmierers und schreiben oder ändern Code auf Anfrage. Ein Gründer ohne technischen Hintergrund beginnt meist mit der ersten Familie.

## Was es gut liefert

Vier Arten von Dingen gelingen gut.

**Prototypen.** Eine Version Ihrer Idee, durch die sich ein Kunde klicken kann. Sie beantwortet die Frage, die eine Präsentation nicht beantworten kann: ob Menschen das Produkt verstehen und haben wollen.

**Interne Tools.** Ein Dashboard über einer Tabelle, ein Angebotsrechner, ein Formular, das einen Bericht erzeugt. Es hat 5 Nutzer, sie kennen seine Eigenheiten, und wenn es kaputtgeht, sagen sie es Ihnen beim Mittagessen.

**Landingpages.** Eine Seite, die ein Angebot erklärt und eine E-Mail-Adresse einsammelt. Größere Websites sind ein anderes Budget, darüber habe ich in [Was eine Website für kleine Unternehmen 2026 kostet](/de/blog/website-cost-2026) geschrieben.

**Einmal-Skripte.** Eine Kundenliste bereinigen, 2 Exporte zusammenführen, 400 Dateien umbenennen. Das Skript läuft einmal und wird weggeworfen.

Diese 4 haben ein gemeinsames Profil. Die Sache ist klein, sie hat wenige Nutzer, sie verwahrt weder fremdes Geld noch fremde personenbezogene Daten, und Sie könnten sie morgen ohne Schaden löschen.

Ein Prototyp ist am meisten wert, wenn er gebaut wird, um eine Frage zu beantworten. Legen Sie zuerst die Frage fest, zum Beispiel, ob Kunden online eine Anzahlung leisten. Bauen Sie nur, was diese Frage prüft, und zeigen Sie es 10 echten Kunden.

Einen Vergleich finde ich nützlich: der Gartenschuppen und das Haus. Einen Schuppen aus dem Bausatz stellen Sie an einem Wochenende auf, und er erfüllt seinen Zweck. Ein Haus sieht aus wie ein größerer Schuppen, aber es hat ein Fundament, Elektrik und Wasserleitungen, die ein Fachmann abgenommen hat. Der Unterschied liegt in dem, was man von der Straße aus nicht sieht.

![Stich eines kleinen hölzernen Gartenschuppens mit angelehnter Tür und einer Schubkarre](./1.webp)

Eine Prüfung, bevor Sie auch nur ein internes Tool bauen: Vielleicht erledigt eine vorhandene Plattform die Aufgabe schon. Daten zwischen 2 Apps zu bewegen ist Arbeit für ein Automatisierungstool, und 3 davon habe ich in [n8n, Make oder Zapier](/de/blog/n8n-vs-make-vs-zapier) verglichen.

## Die fünf Stellen, an denen es hakt

**Sicherheit.** Code kann funktionieren und gleichzeitig unsicher sein, und eine Demo prüft nur das Erste. Veracode hat Code getestet, den mehr als 100 Sprachmodelle geschrieben hatten, und in 45 Prozent der Tests eine riskante Sicherheitslücke gefunden. Neuere und größere Modelle schnitten nicht besser ab ([Veracodes Bericht zur Sicherheit von KI-generiertem Code](https://www.veracode.com/resources/analyst-reports/2025-genai-code-security-report/)).

Die typischen Fälle sind schlicht. Ein geheimer Schlüssel steht in Code, den der Browser jedes Besuchers herunterlädt. Eine Seite prüft die Anmeldung nur auf der Seite des Besuchers, wo sich die Prüfung überspringen lässt. Eine Datenbanktabelle ist für jeden lesbar.

Dieser letzte Fall hat eine bekannte Ursache. Auf Plattformen, bei denen der Browser direkt mit der Datenbank spricht, braucht jede Tabelle eigene Zugriffsregeln, und die Dokumentation von Supabase [sagt das in einem Warnkasten](https://supabase.com/docs/guides/database/postgres/row-level-security).

![Stich eines schweren eisernen Vorhängeschlosses, das offen am Riegel einer Tür hängt](./2.webp)

**Zahlungen.** Generierter Code sollte nie eine Kartennummer sehen: Nutzen Sie die gehostete Bezahlseite des Zahlungsanbieters, damit die Kartendaten auf dessen Servern bleiben. Der [Leitfaden zur PCI-Konformität](https://stripe.com/guides/pci-compliance) von Stripe erklärt, warum Ihnen damit die leichteste Form des Nachweisaufwands bleibt. Testen Sie dann, was eine Demo überspringt: eine abgelehnte Karte, eine Erstattung, ein gekündigtes Abo, eine doppelt bestätigte Zahlung.

**Daten.** Die Datenbank einer App ändert ihre Form, wenn Funktionen hinzukommen. Eine KI, die „den Fehler beheben“ soll, baut womöglich eine Tabelle neu auf und verliert, was darin stand. Ohne Backups und ohne einen erprobten Weg, sie zurückzuspielen, ist der Verlust endgültig.

**Wartung.** Niemand hat den Code gelesen, also weiß niemand, warum er funktioniert. Jede neue Anfrage kann eine ältere Funktion kaputtmachen, und ohne automatisierte Tests erfahren Sie es von einem Kunden. Monat 2 ist schwerer als Tag 1.

**Skalierung.** Eine App, die mit 10 Nutzern flott ist, kann mit 1.000 ins Stocken geraten, weil sie alles auf einmal lädt oder dieselbe teure Anfrage wiederholt. Wo Hosting oder KI-Dienste nach Nutzung abgerechnet werden, steigen die Kosten zusammen mit der Langsamkeit.

Die Tabelle stellt die 5 nebeneinander.

| Bereich | Was die Demo zeigt | Was der echte Betrieb braucht |
| --- | --- | --- |
| Sicherheit | Die Anmeldung funktioniert bei Ihnen | Jede Seite und jede Anfrage prüft auf dem Server, wer fragt |
| Zahlungen | Eine Testzahlung geht durch | Gehostete Bezahlseite, Fehler und Erstattungen sind abgedeckt |
| Daten | Datensätze werden gespeichert und geladen | Backups, eine erprobte Wiederherstellung, sichere Strukturänderungen |
| Wartung | Die Funktionen von heute laufen | Tests, die auffangen, was die nächste Änderung kaputtmacht |
| Skalierung | Schnell für 1 Nutzer | Schnell und bezahlbar für 1.000 |

## Die Checkliste, bevor Kunden es anfassen

Gehen Sie diese Liste durch, bevor sich der erste echte Kunde registriert. Das dauert einen Nachmittag.

![Stich einer Grubensicherheitslampe aus Messing mit Drahtgewebe um die Flamme](./3.webp)

Jeden Punkt kann ein Gründer prüfen oder erfragen, ohne Code zu lesen.

1. **Geheimnisse.** Keine Schlüssel oder Passwörter in Code, den der Browser herunterladen kann, und keine im Code-Repository. Ersetzen Sie jeden Schlüssel, der je in einen Prompt kopiert wurde.
2. **Zugriff.** Melden Sie sich als ein Nutzer an und versuchen Sie, die Seite eines anderen Nutzers zu öffnen, indem Sie die Adresse ändern. Wenn sie sich öffnet, stoppen Sie.
3. **Datenbankregeln.** Tabellen sind standardmäßig geschlossen, und jede hat eine Regel, wer lesen und wer schreiben darf.
4. **Zahlungen.** Nur die gehostete Bezahlseite. Probieren Sie vor dem Start eine abgelehnte Karte und eine Erstattung aus.
5. **Backups.** Sie laufen jeden Tag automatisch, und Sie haben mindestens einmal eines zurückgespielt.
6. **Limits.** Alles, was pro Nutzung Geld kostet, etwa KI-Aufrufe, E-Mails und SMS, hat eine Obergrenze pro Nutzer und pro Tag.
7. **Fehler.** Ausfälle werden Ihnen gemeldet, mit genug Details, um die Ursache zu finden.
8. **Eigentum.** Der Code liegt in einem Repository, das Ihnen gehört, und Sie können zur Version von gestern zurück.
9. **Rechtliche Seiten.** Eine Datenschutzerklärung und Nutzungsbedingungen, die zu dem passen, was die App tut. Zahlungen und personenbezogene Daten sind reguliert, also prüfen Sie die aktuellen Regeln oder fragen Sie einen Fachmann.
10. **Ein zweites Paar Augen.** Ein Entwickler liest ein paar Stunden lang die Teile, die Anmeldungen, Zahlungen und Daten verarbeiten.

Die Punkte 2 und 5 dauern jeweils etwa 10 Minuten und verlangen kein technisches Können. Fangen Sie dort an.

## Ein Beispiel mit erfundenen Zahlen

Eine Gründerin will ein Buchungstool für Hundefriseure. Ihre eigene Zeit setzt sie mit 50 $ pro Stunde an. Vergleichen wir 3 Wege.

**Weg 1: zuerst beauftragen.** Ein Entwickler baut die erste Version für 12.000 $ in 8 Wochen. Der erste Hundefriseur sieht sie in Woche 8.

**Weg 2: Prototyp, dann Neubau.** Sie baut selbst einen Prototyp in 30 Stunden über 2 Wochen, mit 100 $ für Tool-Abos. Dann probieren ihn 15 Hundefriseure aus. Sie ignorieren die Treuepunkte und fragen nach Anzahlungen und SMS-Erinnerungen. Ein Entwickler baut das Tool mit diesem engeren Umfang neu, für 9.000 $ in 6 Wochen.

- Kosten: 30 × 50 $ = 1.500 $, plus 100 $, plus 9.000 $ = 10.600 $.
- Erste Rückmeldung in Woche 2, Start in Woche 8.

**Weg 3: Prototyp, dann absichern.** Derselbe Prototyp, vorerst ohne Anzahlungen gestartet. Das Tool nimmt keine Zahlungen an und speichert nur Namen und Terminzeiten, also prüft und korrigiert ein Entwickler den vorhandenen Code: 30 Stunden zu 90 $ = 2.700 $, über 2 Wochen.

- Kosten: 1.500 $ + 100 $ + 2.700 $ = 4.300 $.
- Erste Rückmeldung in Woche 2, Start in Woche 4.

Die Wege 2 und 3 kosten weniger als Weg 1, aber Geld ist nicht der Hauptgewinn. Der Hauptgewinn sind 6 Wochen: Die Kunden haben in Woche 2 reagiert, bevor die teure Arbeit begann. Der Prototyp hat seine Aufgabe als Frage erfüllt, sogar auf dem Weg, auf dem nichts von seinem Code überlebt hat.

Weg 3 reicht an dem Tag nicht mehr, an dem Anzahlungen hinzukommen. Mit Zahlungen in der App würde ich Weg 2 nehmen.

## Was die Checkliste nicht kann

Eine Checkliste ist kein Sicherheitsaudit. Eine App kann alle 10 Punkte bestehen und trotzdem eine Lücke haben, die nur ein Spezialist finden würde.

![Stich eines Taucherhelms aus Messing, daneben ein aufgerollter Luftschlauch](./4.webp)

Die Veracode-Zahl ist ein Vergleichswert über Testaufgaben hinweg. Sie ist keine Prognose für Ihre App, die besser oder schlechter sein kann.

Die Tools werden schnell besser, und eine Schwäche, die ich hier nenne, ist vielleicht behoben, wenn Sie das lesen. Die Kategorien bleiben, weil es bei ihnen um Verantwortung geht. Jemand muss für das Geld und die Daten eines Kunden einstehen, und ein Prompt kann das nicht.

In regulierten Bereichen wie Gesundheit, Finanzen oder allem, was sich an Kinder richtet, reicht dieser Artikel nicht. Beginnen Sie mit einem Fachmann.

## Die Entscheidungsregel

Die Linie verläuft zwischen Software, deren Verlust Sie sich leisten können, und Software, auf die andere Menschen angewiesen sind.

| Situation | Wer baut | Warum |
| --- | --- | --- |
| Ein Prototyp, den Sie Kunden zeigen | Sie, mit KI | Noch hängt nichts davon ab |
| Ein internes Tool ohne sensible Daten | Sie, mit KI | Wenige Nutzer, und sie erreichen Sie |
| Eine Landingpage oder ein Einmal-Skript | Sie, mit KI | Leicht zu ersetzen |
| Nimmt Zahlungen an oder speichert personenbezogene Daten von Kunden | Ein Entwickler prüft es vor dem Start | Jemand muss für Geld und Daten einstehen |
| Hält die Daten mehrerer Unternehmen in einer App | Ein Entwickler baut den Kern | Ein Fehler zeigt einem Kunden die Datensätze eines anderen |
| Schreibt in Buchhaltung, CRM oder Warenwirtschaft | Ein Entwickler prüft es vor dem Start | Falsche Daten verbreiten sich in Systemen, denen Sie vertrauen |

Wenn Sie einen Entwickler hinzuziehen, bitten Sie um eine Prüfung vor einem Neuschreiben: eine Liste der Befunde, nach Risiko geordnet, mit einer Schätzung für jeden. Behalten Sie den Prototyp in jedem Fall. Er ist die klarste Spezifikation, die Sie je übergeben werden.

Die Teile, die einen Entwickler brauchen, sind meist die, die niemand sieht. [Dotwatt](/de/work/dotwatt), meine macOS-App, enthält Lizenzierung, Updates und Zahlungen, und keines der 3 taucht in einem Screenshot auf. Das sind die Teile, die ich nie ungelesen ausliefern würde.

## Häufige Fragen

### Kann ein Gründer ohne technischen Hintergrund eine App mit KI bauen?

Ja, einen Prototyp oder ein internes Tool. Die Tools erzeugen aus einer Beschreibung eine funktionierende App. Was sie nicht erzeugen, ist ein Mensch, der das Ergebnis versteht, und das zählt, sobald Kunden darauf angewiesen sind.

### Ist per Vibe Coding gebaute Software sicher genug für den Start?

Das hängt davon ab, womit die Software in Berührung kommt. Eine Landingpage oder ein Rechner ist ein geringes Risiko. Eine App mit Anmeldungen, Zahlungen oder personenbezogenen Daten braucht die Checkliste oben und die Prüfung durch einen Entwickler, weil Code, der funktioniert, trotzdem unsicher sein kann.

### Was kostet es, aus einem KI-Prototyp ein echtes Produkt zu machen?

Das hängt davon ab, ob der Code geprüft oder neu gebaut wird. Im erfundenen Beispiel oben kam eine Prüfung mit Korrekturen auf 2.700 $ und ein Neubau auf 9.000 $. Echte Zahlen folgen dem Umfang, also bitten Sie um ein Festpreisangebot zu einer schriftlichen Liste von Funktionen.

### Wird KI in Start-ups die Entwickler ersetzen?

Sie übernimmt schon heute einen großen Teil des Tippens. Jemand muss weiterhin entscheiden, wie das System zusammengesetzt ist, und dafür einstehen, wenn es ausfällt. Für einen Gründer ist die praktische Änderung, dass ein Entwickler später und für weniger Stunden gebraucht wird.

Wenn Sie einen Prototyp haben und nicht sicher sind, auf welcher Seite der Linie er liegt, [schreiben Sie mir](/de/contact) und sagen Sie, wer ihn nutzen wird und welche Daten er hält.
