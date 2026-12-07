---
title: "Astro für Firmenwebsites: warum diese Website schnell lädt"
description: "Wie Astro Seiten vorab baut und wenig JavaScript ausliefert, was das für Tempo, Suche und Hosting bedeutet und wann ein anderes Tool besser passt."
date: 2026-11-22
tags: [Websites, Tools]
keywords: ["Astro Framework", "Astro für Firmenwebsites", "schnelle statische Website", "Astro oder Next.js", "Core Web Vitals", "Ladezeit der Website verbessern"]
cover: ./cover.webp
coverAlt: "Stich einer Druckerei mit eiserner Handpresse und Stapeln bedruckter Bögen"
---

Viele Firmenwebsites sind wie Anwendungen gebaut, obwohl sie nur Text, Bilder und ein Formular zeigen. Der Besucher bezahlt das mit Sekunden Wartezeit. Dieser Artikel erklärt, wie Astro das Problem vermeidet, wie diese Website es einsetzt und wann ein anderes Tool die richtige Wahl ist.

## Zwei Wege, eine Seite auszuliefern

Eine Webseite erreicht den Besucher auf einem von zwei Wegen.

Beim ersten schickt der Server fertiges HTML. HTML ist der Text und die Struktur einer Seite, fertig zum Anzeigen. Der Browser empfängt es und zeigt es an.

Beim zweiten schickt der Server eine fast leere Seite und ein großes Paket JavaScript. JavaScript ist Code, der im Browser des Besuchers läuft. Der Browser lädt das Paket herunter, führt es aus, und erst dann erscheint die Seite.

Der zweite Weg passt zu echten Anwendungen: E-Mail-Programme, Online-Editoren, Dashboards. Dort ist er seinen Preis wert, weil sich der Bildschirm mit jedem Klick ändert. Auf einer Seite, die Ihre Leistungen erklärt, lässt er ein Smartphone Montagearbeit leisten, bevor jemand einen Satz lesen kann.

Ein Drucker im 19. Jahrhundert setzte den Text einmal und zog dann so viele Abzüge, wie die Stadt brauchte. Niemand verlangte von den Lesern, den Text zu Hause noch einmal zu setzen. Eine vorab gebaute Seite ist der gedruckte Abzug. Eine Seite, die erst im Browser entsteht, ist ein Setzkasten mit Anleitung.

## Was Astro macht

Astro ist ein Framework, also ein Satz von Werkzeugen zum Bauen von Websites. Die Dokumentation nennt es [das Web-Framework für inhaltsorientierte Websites](https://docs.astro.build/en/concepts/why-astro/) wie Blogs, Marketingseiten und Onlineshops. Drei seiner Gewohnheiten sind für einen Inhaber wichtig.

**Es baut die Seiten vorab.** Standardmäßig werden Astro-Seiten [beim Build als statische Seiten vorgerendert](https://docs.astro.build/en/guides/on-demand-rendering/). Der Build ist ein Schritt, der nach jeder Änderung einmal läuft und aus den Quelldateien fertiges HTML macht. Die Besucher bekommen das Ergebnis, und für sie muss kein Code mehr laufen.

**Es schickt wenig oder gar kein JavaScript.** Entwickler bauen die Seiten weiterhin aus Komponenten, also wiederverwendbaren Bausteinen wie Kopfzeile, Preiskarte oder Fußzeile. Astro macht aus jeder davon schlichtes HTML und CSS und entfernt das JavaScript, sofern der Entwickler es nicht ausdrücklich behalten will.

![Stich einer kleinen Felseninsel mit Hütte und Ruderboot](./1.webp)

**Es fügt Interaktivität an kleinen, getrennten Stellen hinzu.** Die Dokumentation nennt sie Inseln: [Eine Insel ist eine erweiterte UI-Komponente auf einer sonst statischen HTML-Seite](https://docs.astro.build/en/concepts/islands/). Ein Rechner, ein Bilderkarussell oder ein Chatfenster bekommt sein eigenes kleines Skript. Der Rest der Seite bleibt statisch, und der Entwickler kann festlegen, dass eine Insel erst lädt, wenn der Besucher zu ihr scrollt.

Astro schreibt außerdem keine Komponentenbibliothek vor. Die Dokumentation führt React, Preact, Svelte, Vue und Solid unter den unterstützten auf, ein Entwickler nimmt sein vorhandenes Können also mit.

Seiten, die für jeden Aufruf neu berechnet werden müssen, sind ebenfalls möglich. Der Entwickler kennzeichnet sie einzeln, und sie laufen auf einem Server, während alles andere vorab gebaut bleibt.

## Tempo, Suche und Hosting-Kosten

Diese drei Gewohnheiten haben handfeste Folgen.

| Frage | Vorab gebaute Seiten | App, die im Browser entsteht |
| --- | --- | --- |
| Wann die Seite zusammengebaut wird | Einmal, beim Build | Bei jedem Besuch, auf dem Gerät des Besuchers |
| Was zuerst ankommt | Die fertige Seite | Eine leere Hülle und ein Skript, das die Seite aufbaut |
| Was ein Crawler bekommt | Den vollen Text in der ersten Antwort | Oft eine Hülle, die erst Skripte füllen müssen |
| Was das Hosting leisten muss | Dateien ausliefern | Dateien ausliefern oder für jeden Aufruf Code ausführen |
| Wo es schwierig wird | Bildschirme, die sich mit jedem Klick ändern | Langsame Smartphones und schwache Verbindungen |

**Tempo.** Google misst echte Besuche mit drei Kennzahlen, den [Core Web Vitals](https://web.dev/articles/vitals). Der Hauptinhalt soll innerhalb von 2,5 Sekunden erscheinen, die Seite soll auf ein Antippen innerhalb von 200 Millisekunden reagieren, und das Layout soll nicht springen. Eine Seite mit wenig JavaScript hat bei den ersten beiden einen Vorsprung, weil das Smartphone weniger herunterladen und weniger ausführen muss.

![Stich einer Stoppuhr aus Messing neben einem gewundenen Posthorn](./2.webp)

**Suche.** Der Text steht schon in der ersten Antwort im HTML, und auch ein Crawler, der keine Skripte ausführt, sieht alles. Beim Ranking bleibt Google in den eigenen Hinweisen zur [Nutzerfreundlichkeit von Seiten](https://developers.google.com/search/docs/appearance/page-experience) nüchtern: Die Ranking-Systeme nutzen die Core Web Vitals, gute Werte garantieren keinen Spitzenplatz, und relevanter Inhalt kommt zuerst. Tempo rettet keine dünne Seite. Es hilft, wenn Sie gegen Seiten antreten, die so nützlich sind wie Ihre.

**Hosting.** Vorab gebaute Seiten sind Dateien. Jeder Webserver kann sie ausliefern, und ein Netzwerk wie Cloudflare kann Kopien in der Nähe der Besucher vorhalten. Ein Besucheransturm bedeutet mehr Datei-Downloads, aber keine Datenbank, die für jeden Besucher zusätzlich arbeiten muss. Das hält die Hosting-Rechnung klein und planbar, und das zählt, wenn Sie zusammenrechnen, [was eine Website für ein kleines Unternehmen kostet](/de/blog/website-cost-2026).

## Wie diese Website aufgebaut ist

Diese Website ist mit Astro gebaut. Die Seiten sind vorab gebaut, und der Blog ist ein Ordner mit Markdown-Dateien, eine pro Sprache.

Servercode läuft nur an drei Stellen: im CRM, im KI-Chat und im Checkout. Jede hat ihren Grund.

[Das CRM, das ich für diese Website gebaut habe](/de/blog/building-my-own-crm), muss Leads speichern. Der Chat muss ein KI-Modell mit einem Schlüssel aufrufen, der nie in den Browser gelangen darf. Der Checkout muss mit dem Zahlungsanbieter sprechen und das Ergebnis festhalten.

Alles andere ist statisch, auch die Seite, die Sie gerade lesen. Die Website ist [mit Coolify selbst gehostet](/de/blog/self-hosting-with-coolify), davor steht Cloudflare, und jeder Push auf den Hauptzweig baut die Seiten neu und veröffentlicht sie.

Die interaktiven Teile folgen derselben Logik. Der [Amortisationsrechner](/de/lab#roi) ist ein gutes Beispiel: ein kleines Tool, das Code im Browser braucht, auf einer Seite, die sonst vorab gebaut ist. Das ist das Muster im Kleinen. Interaktivität ist die Ausnahme, und die Seite ist schnell, weil Ausnahmen selten sind.

## Inhalte als Markdown-Dateien

Markdown ist einfacher Text mit ein paar Zeichen: eine Raute für eine Überschrift, eckige Klammern für einen Link. Ein Artikel auf dieser Website besteht aus mehreren solchen Dateien, je einer für die fünf Sprachen: Englisch, Spanisch, Deutsch, Französisch und Russisch.

Jede Datei beginnt mit einem kurzen Block von Feldern: Titel, Beschreibung, Datum und Schlagwörter. Danach folgt der Text. Hinter den Artikeln steht kein Admin-Bereich und keine Inhaltsdatenbank.

Astro fasst solche Dateien zu [Inhaltssammlungen (Content Collections)](https://docs.astro.build/en/guides/content-collections/) zusammen und kann jede Datei gegen ein Schema prüfen, also gegen eine Liste von Pflichtfeldern. Eine Datei, die das Schema verletzt, erzeugt beim Build einen Fehler, ein fehlendes Datum fällt also auf, bevor die Seite veröffentlicht wird.

![Stich von fünf gebundenen Büchern in einer Reihe zwischen zwei Buchstützen](./3.webp)

Diese Anordnung hat vier Vorteile. Die Inhalte liegen im selben Repository wie der Code, mit vollständiger Historie. Es gibt kein CMS, das man aktualisieren oder gegen Angriffe verteidigen muss. Eine Übersetzung ist eine weitere Datei neben dem Original. Und Textdateien kann jedes Tool leicht lesen und schreiben, KI-Tools eingeschlossen.

Sie hat auch ihren Preis. Veröffentlichen heißt, eine Datei zu committen und auf einen Build zu warten, was für einen Entwickler selbstverständlich und für einen Marketingleiter befremdlich ist. Wenn mehrere Nichttechniker jeden Tag veröffentlichen, setzen Sie ein Content-Management-System darüber oder wählen Sie ein Tool mit eingebautem Editor. Die weiteren Abwägungen bei fünf Sprachen stehen in [Eine Website, fünf Sprachen](/de/blog/multilingual-website).

## Ein Beispiel mit erfundenen Zahlen

Nehmen Sie zwei Versionen derselben Leistungsseite. Beide bringen 250 KB an HTML, Styles und komprimierten Bildern mit. Bei der Version im App-Stil kommen 900 KB JavaScript dazu. Bei der vorab gebauten Version kommen 40 KB für eine Insel dazu, ein Kontaktformular.

Nehmen Sie einen Besucher mit einer schwachen Mobilfunkverbindung von 1,6 Megabit pro Sekunde. Geteilt durch 8 ergibt das 200 KB pro Sekunde.

- App-Stil: (250 + 900) ÷ 200 = 5,75 Sekunden Download.
- Vorab gebaut: (250 + 40) ÷ 200 = 1,45 Sekunden Download.

Der Unterschied beträgt 4,3 Sekunden, und da hat das Smartphone die 900 KB Code noch nicht ausgeführt, was auf einem billigen Gerät zusätzlich Zeit kostet. Gemessen am Ziel von 2,5 Sekunden für den Hauptinhalt hat die vorab gebaute Seite Luft. Die Seite im App-Stil hat das Ziel verfehlt, bevor sie zu arbeiten anfängt.

Echte Seiten sind verschieden, und ein sorgfältiges Team kann eine Website im App-Stil deutlich schlanker bauen als hier. Das Beispiel zeigt die Richtung und die Größenordnung des Effekts. Lassen Sie einen Geschwindigkeitstest über Ihre eigenen Seiten laufen, bevor Sie irgendetwas entscheiden.

## Wo Astro das falsche Werkzeug ist

Astro ist für Inhalte gebaut. Es ist der falsche Ausgangspunkt, wenn die Oberfläche selbst das Produkt ist.

Ein Dashboard mit Live-Daten, ein Online-Editor, ein Buchungssystem mit vielen voneinander abhängigen Schritten: Hier ändert sich mit jedem Klick der größte Teil des Bildschirms, und der Zustand muss von einer Ansicht zur nächsten erhalten bleiben. Astros eigene Dokumentation sagt, dass die meisten modernen Frameworks für Webanwendungen entworfen wurden und ihre Stärke bei anwendungsähnlichen Erlebnissen im Browser haben. Für ein solches Produkt fangen Sie mit einem von ihnen an.

![Stich eines Klauenhammers neben drei Schrauben auf einer Werkbank](./4.webp)

Das CRM dieser Website ist der Teil, der einer App am nächsten kommt. Es ist klein, also wohnt es im selben Projekt. Wären solche Bildschirme das Hauptprodukt, würde ich anders wählen.

Astro passt auch schlecht, wenn die Menschen wichtiger sind als die Seiten. Wenn Ihre Redakteure WordPress kennen und täglich veröffentlichen oder Ihr Shop an einem Dutzend fertiger Erweiterungen hängt, kostet ein Umzug mehr, als er einbringt. Ich arbeite auch mit WordPress, Shopify und WooCommerce, und einen funktionierenden Shop würde ich nicht wegen eines Geschwindigkeitswerts umziehen.

Auch die Größe setzt eine Grenze. Jede Änderung startet einen Build, und ein Build dauert länger, je mehr Seiten es gibt. Eine Website mit ein paar hundert Seiten merkt davon nichts. Ein Katalog mit Zehntausenden Seiten braucht dafür einen Plan.

Und schließlich schreibt Astro weder die Inhalte noch macht es das Design. Aus einer langsamen Website mit schwachen Texten wird eine schnelle Website mit schwachen Texten.

## Eine Regel für die Wahl

Wählen Sie Astro oder ein anderes Tool, das Seiten vorab baut, wenn alle drei Punkte zutreffen:

- die meisten Seiten sind Inhalte, die sich wöchentlich oder seltener ändern;
- die Besucher kommen über Suche und Anzeigen, viele davon mit dem Smartphone;
- Interaktivität beschränkt sich auf wenige Teile wie Formulare, Rechner oder einen Chat.

Wählen Sie ein Anwendungs-Framework, wenn die meisten Bildschirme hinter einem Login liegen und auf jeden Klick reagieren. Bleiben Sie bei WordPress oder einem gehosteten Shop, wenn Nichttechniker jeden Tag veröffentlichen oder fertige Plugins den Großteil der Arbeit erledigen.

Viele Unternehmen brauchen beides: eine vorab gebaute öffentliche Website und eine getrennte Anwendung hinter dem Login. Diese Aufteilung ist normal und im Betrieb meist die günstigste.

## Häufige Fragen

### Ist Astro gut für SEO?

Astro liefert Suchmaschinen, was sie auf der technischen Seite wollen: den vollen Text im HTML, schnelles Laden und saubere Seiten. Es ersetzt weder nützliche Inhalte noch eine vernünftige Struktur noch Links von anderen Websites. Sehen Sie es so: Astro räumt ein Hindernis aus dem Weg.

### Ist Astro schneller als WordPress?

Eine gut eingestellte WordPress-Website mit Caching kann schnell sein, und eine nachlässig gebaute Astro-Website kann langsam sein. Der Unterschied liegt im Ausgangszustand. Astro beginnt mit statischen Seiten ohne Skripte, und Gewicht kommt nur absichtlich dazu, während eine typische WordPress-Website mit jedem Plugin zulegt.

### Kann jemand ohne Entwicklerkenntnisse eine Astro-Website bearbeiten?

Ja, mit Hilfe. Eine Markdown-Datei zu bearbeiten ist einfach, aber die Veröffentlichung läuft über das Code-Repository. Teams ohne Entwickler binden meist ein Content-Management-System an, damit die Redakteure eine vertraute Oberfläche bekommen.

### Braucht eine Astro-Website einen Server?

Eine vollständig vorab gebaute Website nicht: Sie ist ein Ordner mit Dateien, den jedes statische Hosting ausliefern kann. Einen Server braucht es nur für die Teile, die bei einem Aufruf Code ausführen, etwa die Verarbeitung eines Formulars, einen Chat oder den Checkout.

Wenn Ihre Website langsam ist und Sie wissen möchten, ob sich ein Neubau bezahlt machen würde, finden Sie die Möglichkeiten und Festpreise auf der [Leistungsseite](/de/services).
