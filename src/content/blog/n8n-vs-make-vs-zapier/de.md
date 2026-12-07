---
title: "n8n, Make oder Zapier: wie ich für jede Aufgabe wähle"
description: "n8n, Make und Zapier im Vergleich: Preismodell, Self-Hosting, KI-Funktionen, Fehlerbehandlung und Pflege. So finden Sie das passende Tool für jede Aufgabe."
date: 2026-01-24
tags: [Tools, Automatisierung]
keywords: ["n8n vs Make vs Zapier", "n8n oder Zapier", "Make oder Zapier", "Automatisierungstool Vergleich", "n8n selbst hosten", "Tools für Workflow-Automatisierung"]
cover: ./cover.webp
coverAlt: "Stich eines Kanalkahns, eines Eisenbahnviadukts und einer Fahrstraße, die in dieselbe Stadt führen"
---

n8n, Make und Zapier erledigen dieselbe Grundaufgabe: Sie verbinden die Apps, die ein Unternehmen schon nutzt, und bewegen Daten zwischen ihnen, ohne dass ein Entwickler jede Verbindung von Hand schreibt. Sie unterscheiden sich darin, wie sie abrechnen, wo sie laufen und wer sie am Laufen halten kann. Ich arbeite mit allen 3, und so wähle ich für eine bestimmte Aufgabe zwischen ihnen.

## Eine Idee in drei Formen

Jede Automatisierung auf diesen Plattformen hat dasselbe Skelett. Ein Auslöser startet sie: Ein Formular wird abgeschickt, eine E-Mail trifft ein, eine Zahlung geht ein. Dann folgen Schritte: etwas nachschlagen, ein Format ändern, entscheiden, welcher Zweig genommen wird. Aktionen schließen sie ab: einen Deal anlegen, eine Nachricht senden, eine Zeile hinzufügen.

Die 3 Tools kleiden dieses Skelett unterschiedlich ein.

**Zapier** zeigt einen Workflow, den es Zap nennt, als Liste von Schritten von oben nach unten. Es ist von den 3 am leichtesten zu lesen und für Menschen gebaut, die sich selbst nicht als Techniker sehen.

**Make** zeigt einen Workflow, den es Szenario nennt, als Diagramm auf einer Arbeitsfläche, mit Modulen, die durch Linien verbunden sind. Verzweigungen, Schleifen über eine Liste von Einträgen und das Umformen von Daten sind sichtbar und einstellbar. Es verlangt mehr Aufmerksamkeit und gibt mehr Kontrolle.

**n8n** nutzt ebenfalls eine Arbeitsfläche und ist am nächsten am Code. Ein Schritt kann ein Skript ausführen oder jeden Webdienst direkt aufrufen, und das ganze Produkt kann auf Ihrem eigenen Server laufen.

Eine Eselsbrücke für den Unterschied: Zapier ist ein festes Menü, Make ist eine Küche mit beschrifteten Schubladen, und n8n ist eine Küche, in die Sie auch Ihre eigenen Messer mitbringen dürfen. Alle 3 bringen das Abendessen auf den Tisch.

## Wie jedes Tool abrechnet

Die Abrechnungseinheit zählt mehr als der Preis, denn die Einheit entscheidet, wie die Rechnung wächst.

**Zapier rechnet pro Task ab.** Ein Task wird jedes Mal gezählt, wenn ein Zap eine Aktion erfolgreich abschließt. Der Auslöser zählt nicht, und die eingebauten Filter- und Pfad-Schritte zählen auch nicht. Der kostenlose Tarif enthält 100 Tasks im Monat und Zaps mit 2 Schritten. Bezahlte Tarife kosten zum Zeitpunkt des Schreibens ab 19,99 $ im Monat bei jährlicher Abrechnung, für 750 Tasks ([Zapier-Preise](https://zapier.com/pricing)).

**Make rechnet pro Credit ab.** Credits haben am 27. August 2025 die „Operations“ als Abrechnungseinheit von Make abgelöst. Die meisten Modulläufe verbrauchen 1 Credit, manche KI-Funktionen mehr. Der kostenlose Tarif enthält 1.000 Credits im Monat ([Make-Preise](https://www.make.com/en/pricing)).

![Stich eines hölzernen Schlagbaums quer über einer Straße neben einem kleinen Wärterhäuschen](./1.webp)

**n8n rechnet pro Ausführung ab.** Eine Ausführung ist ein Durchlauf des ganzen Workflows, egal wie viele Schritte er hat. Cloud-Tarife kosten zum Zeitpunkt des Schreibens ab 20 € im Monat bei jährlicher Abrechnung, für 2.500 Ausführungen ([n8n-Preise](https://n8n.io/pricing/)). Sie können n8n auch auf Ihrem eigenen Server betreiben, dazu komme ich weiter unten.

Die Folge ist leicht zu sehen. Ein Workflow mit 1 Auslöser und 9 Aktionen, der 1.000-mal im Monat läuft, bedeutet 9.000 Tasks bei Zapier, etwa 10.000 Credits bei Make und 1.000 Ausführungen bei n8n. Lange Workflows sind bei n8n günstig. Kurze Workflows, die selten laufen, sind überall günstig.

Preise und Tarifgrenzen ändern sich mehrmals im Jahr. Behandeln Sie jede Zahl in diesem Artikel als Momentaufnahme und prüfen Sie die verlinkten Seiten, bevor Sie entscheiden.

## Self-Hosting und wo die Daten liegen

Zapier und Make sind Cloud-Dienste. Ihre Daten laufen auf dem Weg zwischen Ihren Apps über deren Server. Für die meisten kleinen Unternehmen ist das vertretbar. Wenn Sie mit regulierten Daten arbeiten, prüfen Sie, wo sie verarbeitet werden, und fragen Sie einen Fachmann, ob das Ihren Pflichten genügt.

n8n bietet eine zweite Möglichkeit. Die Community Edition lässt sich auf Ihrem eigenen Server installieren, und die [Sustainable Use License](https://github.com/n8n-io/n8n/blob/master/LICENSE.md) erlaubt die Nutzung für Ihre eigenen internen Geschäftszwecke. Open Source im strengen Sinn ist das nicht: Sie dürfen n8n zum Beispiel nicht als bezahlten gehosteten Dienst an andere weiterverkaufen. Für die Automatisierungen Ihres eigenen Unternehmens fällt keine Lizenzgebühr an.

Keine Lizenzgebühr heißt nicht kostenlos. Self-Hosting bedeutet einen gemieteten Server, Updates, Backups und jemanden, der merkt, wenn es stehen bleibt. Docker und Coolify gehören zu den Werkzeugen, mit denen ich arbeite. Deshalb halte ich diese Kosten für real und zugleich beherrschbar.

![Stich einer gusseisernen Handpumpe über einem steinernen Wassertrog](./2.webp)

Self-Hosting lohnt sich in 3 Fällen. Die Daten müssen in Ihrer eigenen Infrastruktur bleiben. Das Volumen ist so hoch, dass die Abrechnung pro Task wehtut. Oder die Systeme, die Sie verbinden, sind aus dem öffentlichen Internet nicht erreichbar.

## KI-Funktionen

Alle 3 Plattformen haben Schritte, die Text an ein Sprachmodell schicken und eine Antwort zurückbekommen. Alle 3 bieten auch einen Weg, einen Agenten zu bauen, also einen Schritt, in dem das Modell selbst entscheidet, welches angebundene Tool es aufruft. Dieses Muster habe ich im Artikel über [KI-Agenten für kleine Unternehmen](/de/blog/ai-agents-for-small-business) erklärt.

Der verlässliche Einsatz ist der schlichte: ein KI-Schritt in einem festen Workflow. Eine eingehende E-Mail einordnen, die Felder aus einem PDF ziehen, eine Antwort entwerfen, die ein Mensch freigibt. Der Workflow bleibt vorhersehbar, und das Modell erledigt den einen Teil, für den man lesen muss.

KI-Nutzung wird zusätzlich zu den normalen Schritten gezählt. Bei Zapier können KI-Schritte mehr als einen Task verbrauchen. Bei Make können KI-Funktionen mehr Credits verbrauchen als ein normales Modul. Bei n8n verbinden Sie meist Ihr eigenes Konto bei einem Modellanbieter und zahlen die Nutzung an diesen Anbieter.

Für einen Agenten, der mit Kunden spricht, will ich vollständige Protokolle, Tests und Kontrolle über jedes Tool. Das führt mich zu n8n oder zu Code.

## Fehlerbehandlung

Eine Demo zeigt, was passiert, wenn alles funktioniert. Der Echtbetrieb ist das, was passiert, wenn eine App ausfällt, ein Feld leer ist oder dasselbe Ereignis zweimal ankommt. Hier unterscheiden sich die 3 Tools am stärksten.

**Zapier** führt einen Verlauf der Durchläufe. Bezahlte Tarife können fehlgeschlagene Schritte automatisch wiederholen und für einen Schritt eine eigene Fehlerbehandlung festlegen. Für einfache Abläufe reicht das.

**Make** hat das detaillierteste Modell. Ein Modul kann eine eigene Route zur Fehlerbehandlung haben, und Make bietet 5 Arten von Handlern: Sie versuchen es später erneut, überspringen den Eintrag, setzen einen Ersatzwert ein oder stoppen den Lauf und behalten dabei die bisherigen Änderungen oder machen sie rückgängig ([Makes Überblick zur Fehlerbehandlung](https://help.make.com/Overview-of-error-handling)). Fehlgeschlagene Läufe lassen sich als unvollständige Ausführungen speichern, dann korrigieren und fortsetzen.

**n8n** nutzt einen Fehler-Workflow. Das ist ein eigener Workflow, der startet, sobald ein anderer fehlschlägt, und die Details erhält. So kann er einen Menschen alarmieren oder den Fehler in ein Protokoll schreiben ([n8n-Leitfaden zur Fehlerbehandlung](https://docs.n8n.io/flow-logic/error-handling/)). Einzelne Schritte lassen sich außerdem auf Wiederholung einstellen.

![Stich eines Fliehkraftreglers mit zwei Messingkugeln an einer rotierenden Welle](./3.webp)

Egal welches Tool, ich ergänze in jedem produktiven Workflow 2 Dinge. Das erste ist ein Alarm, der einen Menschen in einem Kanal erreicht, den er auch liest. Das zweite sind Schritte, die man gefahrlos zweimal ausführen kann, damit eine Wiederholung keine zweite Rechnung erzeugt.

## Die Person, die es pflegt

Der größte Kostenpunkt steht auf keiner Preisliste. Es ist die Person, die am Montagmorgen den Alarm öffnet.

Zapier kann von der Büroleitung betreut werden. Make passt zu jemandem im operativen Bereich mit technischer Ader. n8n verlangt jemanden, der sich mit Datenformaten und Webdiensten wohlfühlt und, wenn Sie selbst hosten, auch mit Servern.

Bevor ich also Funktionen vergleiche, frage ich, wer in einem Jahr für den Workflow verantwortlich ist. Ein Tool, das für seinen Verantwortlichen eine Stufe zu anspruchsvoll ist, wird meist beim ersten Fehler abgeschaltet.

Drei Gewohnheiten senken das Risiko auf jeder Plattform. Benennen Sie jeden Workflow nach dem, was er tut. Führen Sie zu jedem eine Beschreibung auf einer Seite. Und registrieren Sie jedes Konto auf den Namen des Unternehmens, nicht auf den eines Dienstleisters.

## Ein Beispiel mit erfundenen Zahlen

Nehmen Sie ein Unternehmen, das 1.400 Leads im Monat über die Website bekommt. Jeder Lead durchläuft einen Workflow mit 1 Auslöser und 6 Aktionen: den Kontakt im CRM suchen, ihn anlegen oder aktualisieren, einen Deal anlegen, im Team-Chat posten, eine Zeile in eine Tabelle schreiben, eine Bestätigungs-E-Mail senden.

- Zapier: 6 Tasks × 1.400 = 8.400 Tasks im Monat. Das passt in die Stufe mit 10.000 Tasks, zum Zeitpunkt des Schreibens gelistet mit 129 $ im Monat bei jährlicher Abrechnung.
- Make: etwa 7 Credits × 1.400 = 9.800 Credits im Monat, weil das Auslöser-Modul mitzählt. Das passt in einen Tarif mit 10.000 Credits, zum Zeitpunkt des Schreibens gelistet ab 9 $ im Monat bei jährlicher Abrechnung.
- n8n Cloud: 1.400 Ausführungen im Monat. Das passt in den Tarif mit 2.500 Ausführungen für 20 € im Monat bei jährlicher Abrechnung.

Nach den Preislisten allein kostet Zapier etwa das 14-Fache von Make: 129 $ ÷ 9 $ = 14,3.

Rechnen Sie nun den Verantwortlichen dazu. Angenommen, die Zapier-Version wird von der Büroleitung betreut, 1 Stunde im Monat zu 35 $. Das sind 129 $ + 35 $ = 164 $ im Monat.

Angenommen, die n8n-Version braucht einen Spezialisten für 2 Stunden im Monat zu 80 $. Das sind 20 € plus 160 $, also grob 180 $ im Monat. Das günstige Tool und das teure Tool kosten jetzt etwa gleich viel.

Ändern Sie dann das Volumen. Bei 14.000 Leads im Monat braucht der Zapier-Workflow 6 × 14.000 = 84.000 Tasks, das sind mehrere Stufen weiter oben auf der Preisliste, während sich die Wartungsstunden kaum bewegen. n8n braucht auch einen größeren Tarif, aber eine Ausführung deckt weiterhin alle 6 Aktionen ab.

Bei geringem Volumen wählen Sie nach dem Verantwortlichen. Bei hohem Volumen wählen Sie nach der Abrechnungseinheit.

## Code anstelle aller drei

Automatisierungsplattformen sind gut an den Rändern eines Unternehmens: einen Lead vom Formular ins CRM bringen, eine Benachrichtigung senden, 2 Listen im Gleichschritt halten. Ich höre auf, sie zu nutzen, wenn der Workflow zum Kern wird.

Ich wechsle zu Code, wenn einer dieser Punkte zutrifft.

- Die Logik braucht automatisierte Tests und eine Versionshistorie.
- Ein Durchlauf verarbeitet Hunderttausende Datensätze.
- Kunden arbeiten direkt damit und erwarten eine sofortige Antwort.
- Das Diagramm ist so groß geworden, dass niemand es mehr erklären kann.

Diese Website ist ein Beispiel für die Aufteilung. Ihr CRM ist Code: ein Pipeline-Board, Aufgaben und eine Regel, die eine Aufgabe anlegt, wenn ein Deal in eine Phase kommt. Es hat auch einen ausgehenden Webhook, also eine Nachricht, die ein System einem anderen schickt, wenn etwas passiert. Von dort kann eine Automatisierungsplattform übernehmen. Der Kern steht in Code, und die Ränder liegen auf einer Plattform.

![Stich eines Schmiedeambosses, auf dem ein Hammer und eine Zange liegen](./4.webp)

Den umgekehrten Fehler gibt es auch: Code für eine Benachrichtigung mit 3 Schritten zu schreiben. Wenn eine Plattform das in 20 Minuten erledigt, lassen Sie sie.

## Was dieser Vergleich auslässt

Er behandelt 3 Tools, weil ich mit ihnen arbeite. Es gibt andere Plattformen, und eine davon passt vielleicht besser zu Ihren Apps.

Er testet keine Geschwindigkeit und bewertet keine einzelnen Konnektoren. Die Qualität des Konnektors für Ihr CRM oder Ihre Buchhaltungssoftware ist von Plattform zu Plattform verschieden. Bauen Sie einen echten Workflow in einem kostenlosen Tarif, bevor Sie sich festlegen.

Er ist außerdem eine Momentaufnahme. Alle 3 Anbieter ändern ihre Tarife und Funktionen oft.

## Die Entscheidungstabelle

| Situation | Meine Wahl |
| --- | --- |
| Eine Handvoll einfacher Automatisierungen, und der Verantwortliche ist kein Techniker | Zapier |
| Verzweigungen, Schleifen und Umformen von Daten, ein knappes Budget, ein technisch interessierter Verantwortlicher | Make |
| Viele Schritte oder hohes Volumen, mit einem Entwickler in Reichweite | n8n Cloud |
| Daten, die in Ihrer eigenen Infrastruktur bleiben müssen | n8n, selbst gehostet |
| Logik mit direktem Kundenkontakt, die Tests und eine Versionshistorie braucht | Code |
| Noch keine klare Antwort | Das Tool, das der künftige Verantwortliche schon kennt |

Bevor Sie irgendein Tool wählen, messen Sie den Prozess. Eine Woche Mitschreiben, wie in [Wie Sie einen Prozess messen, bevor Sie ihn automatisieren](/de/blog/measure-process-before-automation) beschrieben, liefert Ihnen das Volumen, und das Volumen sagt Ihnen, welche Abrechnungseinheit zu Ihnen passt. Danach sagt Ihnen die [Amortisationsformel](/de/blog/automation-payback), ob Sie überhaupt bauen sollten.

## Häufige Fragen

### Ist n8n wirklich kostenlos?

Für die Community Edition fällt keine Lizenzgebühr an, wenn Sie sie selbst für die interne Nutzung Ihres eigenen Unternehmens betreiben. Sie zahlen trotzdem für einen Server und für die Zeit der Person, die sie aktualisiert und überwacht. Die Cloud-Version ist ein bezahltes Abo.

### Was ist günstiger, Make oder Zapier?

Im Beispiel oben war der Listenpreis von Make für denselben Workflow etwa 14-mal niedriger. Zapier kann trotzdem weniger Wartungszeit kosten, wenn im Team keine Techniker sind. Vergleichen Sie die Summe: das Abo plus die Stunden der Person, die sich darum kümmert.

### Kann ich meine Automatisierungen später von Zapier zu Make oder n8n umziehen?

Ich kenne keinen Import, der Workflows von einer dieser Plattformen auf eine andere überträgt. Ein Umzug heißt, jeden Workflow neu zu bauen. Bei 5 Workflows ist das ein Nachmittag, bei 50 ein Projekt. Eine Beschreibung jedes Workflows auf einer Seite macht den Neubau deutlich schneller.

### Brauche ich einen Entwickler, um n8n zu nutzen?

Für einfache Workflows in n8n Cloud nicht. Für Self-Hosting, eigene Skripte und die Fehlersuche brauchen Sie jemanden mit technischem Wissen, im Haus oder auf Abruf.

Wenn Sie den Prozess noch nicht ausgewählt haben, gibt Ihnen der Generator für Automatisierungspläne im [Lab](/de/lab) eine erste Liste für den Anfang.
