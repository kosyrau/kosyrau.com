---
title: "Warum diese Website auf einem selbst gebauten CRM läuft"
description: "Ein Werkstattbericht über das kleine CRM in kosyrau.com: was es tut, warum ich es gebaut habe, was gemietete CRMs besser können und eine Regel für Ihre Entscheidung."
date: 2026-11-14
tags: [Entwicklung, Betrieb]
keywords: ["eigenes CRM entwickeln", "individuelles CRM", "CRM selbst bauen oder mieten", "einfaches CRM für kleine Unternehmen", "CRM mit SQLite"]
cover: ./cover.webp
coverAlt: "Stich einer Schreinerwerkstatt mit einem halb fertigen Schrank voller kleiner Schubladen"
---

Jede Anfrage und jede Zahlung auf dieser Website landet in einem CRM, das ich gebaut habe, nicht in einem, das ich miete. Für die meisten kleinen Unternehmen wäre das die falsche Entscheidung. Dies ist ein Werkstattbericht: was das System tut, warum es hier sinnvoll war, was ein gemietetes CRM weiterhin besser kann, und eine Regel, die Sie auf Ihren eigenen Fall anwenden können.

## Was das CRM tut

Ein CRM, kurz für Customer Relationship Management, ist der Ort, an dem jede Anfrage zusammen mit ihrem Status und ihrem nächsten Schritt festgehalten wird. Ohne CRM lebt die Pipeline in einem Postfach und in jemandes Gedächtnis.

Meines ist klein. Eine Pipeline ist die Reihe der Phasen, die ein Deal durchläuft, von der ersten Nachricht bis bezahlt oder verloren, und das System ist um diese eine Idee herum gebaut. Die ganze Funktionsliste passt in eine Tabelle.

| Teil | Was er tut | Wozu er da ist |
| --- | --- | --- |
| Pipeline-Board | Zeigt jeden Deal als Karte in der Spalte seiner Phase | Ein Blick sagt mir, was wartet |
| Deal-Karte mit Verlauf | Hält alles, was mit einem Deal passiert ist, in zeitlicher Reihenfolge fest | Kein Suchen in E-Mails nach dem Zusammenhang |
| Aufgaben | Hängen einen nächsten Schritt an einen Deal | Ein Deal ohne nächsten Schritt schläft ein |
| Phasenregel | Legt eine Aufgabe an, wenn ein Deal in eine Phase kommt | Das Nachfassen hängt nicht an meinem Gedächtnis |
| Statistik | Fasst die Pipeline in Zahlen zusammen | Ich sehe, wo Deals hängen bleiben |
| CSV-Export | Speichert die Daten als einfache Tabellendatei | Die Daten können gehen, wann immer ich will |
| Ausgehender Webhook | Schickt eine Nachricht an ein anderes System, wenn etwas passiert | Andere Tools können ohne mich reagieren |

Leads kommen aus zwei Quellen: dem Formular auf der Website und PayPal-Zahlungen, denn die Leistungen zum Festpreis lassen sich online kaufen. Die Daten liegen in SQLite, einer Datenbank, die als eine einzige Datei gespeichert wird.

Das Board ist eine alte Idee. Das Fächerregal eines Schreibers in einem Kontor des 19. Jahrhunderts funktionierte genauso: ein Fach pro Phase, und jedes Papier in genau einem Fach.

## Die Gründe für den Eigenbau

Der erste Grund ist die Art, wie Leads hereinkommen. Beide Quellen, das Formular und die Zahlung, sind auf dieser Website ohnehin Code. Einen Deal direkt in die eigene Datenbank der Website zu schreiben, braucht ein paar Zeilen. Ihn an ein fremdes CRM zu schicken, braucht ein Konto, einen API-Schlüssel, eine Anbindung und etwas, das die Anbindung überwacht.

Jede Anbindung ist eine Stelle, an der ein Lead verloren gehen kann, ohne dass es jemand merkt. Diese Kette beschreibe ich in [Der Weg eines Leads vom Klick auf die Anzeige bis zum Deal im CRM](/de/blog/lead-path-click-to-crm). Hier ist die Kette mit Absicht kurz: Der Besucher schickt das Formular ab oder zahlt, und der Deal existiert.

![Stich eines hölzernen Fächerregals mit gefalteten Papieren in mehreren Fächern](./1.webp)

Der zweite Grund ist die Größe des Prozesses. Ich verkaufe eine kurze Liste von Leistungen zu Festpreisen. Dafür braucht es ein Board, eine Karte, Aufgaben und eine Regel. Ein kommerzielles CRM gäbe mir das und dazu ein paar hundert Dinge, die ich nie öffnen würde, und ich würde jeden Monat pro Nutzer dafür zahlen.

Der dritte Grund ist die Kontrolle über die Daten. Eine Datei auf einem Server, den ich selbst verwalte, lässt sich leicht sichern, leicht umziehen und leicht lesen. Die Website selbst ist [mit Coolify selbst gehostet](/de/blog/self-hosting-with-coolify), mit dem CRM kam also kein neuer Ort hinzu, um den ich mich kümmern muss.

Der vierte Grund ist der ehrliche. Ich bin Entwickler, und kleine Systeme für Unternehmen zu bauen ist das, was ich verkaufe. Der übliche Einwand gegen Individualsoftware, dass man dann einen Entwickler auf Abruf braucht, gilt für mich nicht. Für Sie gilt er vermutlich, und deshalb ist die Regel am Ende strenger als meine eigene Entscheidung.

## Was dafür nötig war

Stunden nenne ich nicht, denn meine würden Ihnen wenig über Ihre sagen. Nützlicher ist die Liste der Bausteine. Ein kleines CRM besteht aus sieben davon, hier in der Reihenfolge, in der ich sie bauen würde.

1. **Das Datenmodell.** Vier Arten von Datensätzen: Deals, Phasen, Aufgaben und Verlaufseinträge. Wenn diese stimmen, besteht alles andere aus Bildschirmen.
2. **Der Eingang.** Die Verarbeitung des Formulars und die der Zahlung legen jeweils einen Deal an, sodass eine bezahlte Bestellung und eine einfache Frage in derselben Pipeline ankommen.
3. **Das Board.** Spalten für die Phasen und Karten, die zwischen ihnen wandern. Das ist der Bildschirm, der jeden Tag benutzt wird, also muss er schnell und schlicht sein.
4. **Die Deal-Karte.** Der Kontakt und der Verlauf, also die fortlaufende Aufzeichnung dessen, was mit dem Deal passiert ist. Sie öffnen die Karte und kennen die ganze Geschichte, ohne jemanden zu fragen.
5. **Aufgaben und die Regel.** Kommt ein Deal in eine Phase, erscheint eine Aufgabe. Eine einzige Regel klingt bescheiden, aber sie ist der Unterschied zwischen einer Namensliste und einem Prozess.
6. **Statistik.** Ein paar Zahlen zur Pipeline. Genug, um zu sehen, wo sich Deals stauen.
7. **Die Ausgänge.** CSV-Export und ein ausgehender Webhook. Ein Webhook ist eine Nachricht, die das System bei einem Ereignis an eine Adresse Ihrer Wahl schickt, damit ein anderes Tool darauf reagieren kann.

Der siebte Baustein ist kein Nachgedanke. Ich baue den Ausgang, bevor ich ihn brauche. Wächst das Geschäft über dieses System hinaus, nimmt der Export die Historie mit zu dem, was danach kommt, und bis dahin können andere Tools über den Webhook mithören.

![Stich einer Taschenuhr an einer Kette auf einem geschlossenen Notizbuch](./2.webp)

Dann gibt es den Teil, den niemand als Funktion aufführt. Jedes CRM auf einer öffentlichen Website braucht eine verschlossene Tür, Backups, die den Server verlassen, und einen Weg, Änderungen einzuspielen, ohne das Gespeicherte zu beschädigen. Diese Arbeit ist unsichtbar, wenn sie gut gemacht ist, und sie macht einen ordentlichen Teil des Ganzen aus.

## Was ein gemietetes CRM weiterhin besser kann

Produkte wie HubSpot, Pipedrive und Zoho CRM hatten viele Jahre und viele Ingenieure. Ein System, das für eine einzige Website gebaut wurde, kann da nicht mithalten, und ich würde nichts anderes behaupten.

Ein ausgereiftes gemietetes CRM liegt in diesen Bereichen vorn:

- **E-Mail und Kalender.** Nachrichten und Termine hängen sich von selbst an den richtigen Kontakt. In einem kleinen eigenen System ist das ein Projekt für sich.
- **Telefon.** Eine mobile App, Anrufprotokolle und oft Telefonie. Ein Vertriebsmitarbeiter im Außendienst braucht das vom ersten Tag an.
- **Teams.** Rollen, Berechtigungen, Vertriebsgebiete und ein Protokoll, wer was geändert hat.
- **Integrationen.** Fertige Anbindungen an Buchhaltung, Werbung, Support und Hunderte anderer Tools.
- **Berichte.** Prognosen, Funnels und Dashboards, die ein Vertriebsleiter schon lesen kann.
- **Pflege.** Sicherheitskorrekturen, neue Funktionen und Support kommen, ohne dass Sie darum bitten.
- **Neueinstellungen.** Ein neuer Mitarbeiter kennt das Tool vielleicht schon.

Wenn Sie drei oder mehr Punkte von dieser Liste brauchen, ist die Entscheidung schon gefallen. Mieten Sie.

## Ein Beispiel mit erfundenen Zahlen

Nehmen Sie ein Unternehmen mit 4 Vertriebsmitarbeitern. Ein gemietetes CRM kostet sie 40 $ pro Nutzer und Monat, das sind 4 × 40 $ = 160 $ im Monat. Ein eigenes CRM kostet 7.000 $ in der Entwicklung und braucht jeden Monat 2 Stunden eines Entwicklers zu 70 $ pro Stunde, das sind 140 $ im Monat.

Allein beim Abo spart das Bauen 160 $ − 140 $ = 20 $ im Monat. Die Amortisationszeit beträgt 7.000 $ ÷ 20 $ = 350 Monate, also rund 29 Jahre. Niemand sollte ein CRM bauen, um das Abo zu sparen.

Jetzt kommt die Passung dazu. Angenommen, das gemietete CRM empfängt keine Bestellungen aus dem eigenen Shop des Unternehmens, sodass jeder Vertriebsmitarbeiter 2 Stunden pro Woche damit verbringt, sie hineinzukopieren, zu Kosten von 30 $ pro Stunde. Angenommen, 70 Prozent dieses Kopierens würden in einem System wegfallen, das um den Shop herum gebaut ist. Mit der Formel aus [So berechnen Sie die Amortisation einer Automatisierung](/de/blog/automation-payback):

- Gesparte Stunden: 4 × 2 × 4,33 × 0,7 = 24,2 Stunden im Monat.
- Ersparnis: 24,248 × 30 $ = 727 $ im Monat.
- Gesamtgewinn durch das Bauen: 727 $ + 20 $ = 747 $ im Monat.
- Amortisationszeit: 7.000 $ ÷ 747 $ = 9,4 Monate.

Unter einem Jahr, es sieht also nach einem guten Kandidaten aus. Aber es gibt eine dritte Möglichkeit. Eine Anbindung zwischen dem Shop und dem gemieteten CRM könnte in der Einrichtung 1.500 $ kosten und würde dieselben 727 $ im Monat sparen. Ihre Amortisationszeit beträgt 1.500 $ ÷ 727 $ = 2,1 Monate.

![Stich einer Hansom-Droschke, die mit brennender Laterne am Bordstein wartet](./3.webp)

Das ist der Vergleich, auf den es ankommt. Der faire Gegner eines eigenen CRM ist ein gemietetes CRM plus die Automatisierung, die seine Lücken schließt. Bauen gewinnt nur, wenn sich die Lücke so nicht schließen lässt oder wenn das Schließen mehr kostet als das Bauen.

## Was die Zahlen nicht erfassen

Das Beispiel behandelt die Pflege als 2 ruhige Stunden im Monat. Echte Pflege kommt in Brocken: ein Quartal lang nichts, dann eine Woche, weil ein Zahlungsanbieter seine Schnittstelle ändert.

Es behandelt außerdem den Entwicklungspreis als endgültig. Ein Festpreis für die erste Version ist ehrlich, aber nur für die erste Version, und im zweiten Jahr kommen die Wünsche.

Es lässt weg, dass das Wissen in einem einzigen Kopf steckt. Wenn eine Person das System gebaut hat und diese Person nicht erreichbar ist, sitzt das Unternehmen auf Software, die sonst niemand versteht. Dokumentation und eine saubere Übergabe verringern dieses Risiko, beseitigen es aber nicht.

Es lässt die Funktionen weg, die Sie später haben wollen. Jede für sich ist billig. Zusammen machen sie aus einem kleinen Tool ein zweites Produkt, das Sie pflegen, ohne es je zu verkaufen.

Auf der anderen Seite lässt es weg, was Mieten über die Rechnung hinaus kostet. Preise ändern sich, Tarife werden umgebaut, und die Historie von Jahren aus dem System eines Anbieters herauszuholen ist selten so einfach, wie sie hineinzubringen. Lesen Sie die Exportmöglichkeiten, bevor Sie unterschreiben, und prüfen Sie die aktuelle Preisliste.

## Eine Regel für das eigene CRM

Ich behandle das als engen Sonderfall der größeren Frage in [Bauen oder kaufen: eigene Software oder noch ein Abo](/de/blog/build-or-buy-software). Für ein CRM ist die Regel streng.

Bauen Sie Ihr eigenes nur, wenn alle fünf Punkte zutreffen:

- die Funktionsliste passt auf eine Seite und ist seit einem Jahr stabil;
- Ihre Leads kommen aus Systemen, die Ihnen schon gehören, etwa Ihrer eigenen Website oder Ihrem Shop;
- höchstens 5 Personen werden es nutzen;
- ein Entwickler, dem Sie vertrauen, wird es pflegen, und Code und Konten gehören Ihnen;
- den Export gibt es von der ersten Version an.

Mieten Sie, wenn einer dieser Punkte zutrifft: Das Vertriebsteam lebt in E-Mails und am Telefon, der Prozess ändert sich noch jeden Monat, Sie brauchen Berichte für einen Beirat oder einen Investor, oder es ist kein Entwickler in Reichweite.

![Stich einer Schneiderpuppe mit halb genähter Jacke und einem Maßband](./4.webp)

Die meisten kleinen Unternehmen gehören in die zweite Gruppe, und das ist in Ordnung. Ein gemietetes CRM mit zwei oder drei gut gemachten Automatisierungen drumherum deckt sehr viel ab. Tools wie n8n, Make und Zapier gibt es genau dafür.

## Häufige Fragen

### Ist es günstiger, ein eigenes CRM zu bauen, als für eines zu zahlen?

Selten, wenn Sie nur das Abo rechnen. Eine Entwicklung kostet vorab Tausende Dollar und braucht trotzdem jeden Monat Aufmerksamkeit. Sie rechnet sich, wenn sie Handarbeit beseitigt, die ein gemietetes CRM nicht beseitigen kann, machen Sie also zuerst diese Rechnung.

### Reicht SQLite für ein CRM?

Für ein kleines ja. Die eigenen Hinweise des SQLite-Projekts zu [geeigneten Einsatzfällen](https://www.sqlite.org/whentouse.html) sagen, dass es für die meisten Websites mit geringem bis mittlerem Traffic gut funktioniert, und sie empfehlen eine Client/Server-Datenbank, wenn viele Prozesse im selben Augenblick schreiben müssen. Eine Handvoll Leute, die Karten verschieben, ist davon weit entfernt.

### Kann ich später von einem eigenen CRM zu einem gemieteten wechseln?

Ja, wenn das eigene exportieren kann. Eine CSV-Datei mit Deals, Kontakten und Datumsangaben lässt sich in fast jedes kommerzielle CRM importieren. Der Verlauf mit den Notizen ist schwerer mitzunehmen, entscheiden Sie also früh, wie viel Historie Sie behalten müssen.

### Was braucht ein kleines CRM mindestens?

Eine Pipeline mit Phasen, eine Karte für jeden Deal, einen nächsten Schritt mit Datum und eine automatische Erinnerung. Dazu den Export, damit Sie nie festsitzen. Alles darüber hinaus sollte warten, bis jemand zweimal danach fragt.

Wenn Sie vor derselben Entscheidung stehen, können Sie mir über die [Kontaktseite](/de/contact) den Prozess und seine Zahlen schicken.
