---
title: "Was ich in den ersten 30 Minuten auf einer Kundenwebsite prüfe"
description: "Prüfen Sie Ihre eigene Website in 30 Minuten: acht Prüfungen vom ersten Bildschirm bis zu Tracking und Suche, mit Checkliste und Reihenfolge der Korrekturen."
date: 2026-10-14
tags: [Websites, Marketing]
keywords: ["Website-Audit Checkliste", "eigene Website prüfen", "Website-Check in 30 Minuten", "Core Web Vitals prüfen", "Conversion-Audit", "Website-Checkliste für kleine Unternehmen"]
cover: ./cover.webp
coverAlt: "Stich einer Ladenfront an einer Einkaufsstraße mit großem Schaufenster und Markise"
---

Bevor ich irgendeine Arbeit an einer Website vorschlage, sehe ich sie mir 30 Minuten lang so an, wie ein Kunde und eine Suchmaschine es tun würden. Die Durchsicht besteht aus acht Prüfungen in fester Reihenfolge, und keine davon braucht Zugang zum Adminbereich der Website. Hier ist jede Prüfung, wie „bestanden“ aussieht und wie Sie ordnen, was Sie finden.

## Die acht Prüfungen

Die Reihenfolge folgt dem Weg eines Besuchers: ankommen, verstehen, warten, handeln, erfasst werden, eine Antwort bekommen. Probleme am Anfang des Wegs kosten mehr, weil jeder spätere Schritt von ihnen abhängt.

| # | Prüfung | Minuten | So sieht „bestanden“ aus |
|---|---|---|---|
| 1 | Erster Bildschirm | 3 | Ein Fremder kann ohne Scrollen sagen, was verkauft wird, an wen und was als Nächstes zu tun ist |
| 2 | Tempo | 4 | Die Core Web Vitals sind für echte Besucher als gut bewertet |
| 3 | Ansicht auf dem Smartphone | 4 | Jede Seite lässt sich mit einem Daumen bedienen, und nichts verdeckt den Hauptbutton |
| 4 | Formulare | 5 | Eine Testanfrage bekommt eine Bestätigung auf dem Bildschirm und per E-Mail |
| 5 | Wohin Anfragen gehen | 3 | Die Anfrage landet an einem Ort, mit einem Verantwortlichen und mit ihrer Quelle |
| 6 | Tracking und Einwilligung | 5 | Eine Analytics-Einrichtung, definierte Conversions, ein Consent-Banner, das tut, was es sagt |
| 7 | Grundlagen für die Suche | 4 | Seiten sind indexiert, Titel sind eindeutig, die Search Console ist verbunden |
| 8 | Vertrauen | 2 | Echte Fotos, Menschen mit Namen, Bewertungen mit Quelle, Preise oder Preisspannen |

Dreißig Minuten reichen, um die Probleme zu finden, und sind zu kurz, um sie zu beheben. Das Ergebnis ist eine Liste, geordnet nach dem, was jedes Problem kostet.

## Der erste Bildschirm

Öffnen Sie die Startseite in einem privaten Browserfenster, sehen Sie sie 5 Sekunden lang an und sehen Sie weg. Beantworten Sie dann drei Fragen: Was verkauft dieses Unternehmen, für wen ist es, und was soll ich als Nächstes tun. Wenn Sie die Website gebaut haben, können Sie diesen Test nicht an sich selbst machen. Fragen Sie jemanden, der sie noch nie gesehen hat.

Ein erster Bildschirm besteht, wenn er vier Dinge hat:

- Eine Überschrift, die das Produkt oder die Leistung in den Worten des Kunden nennt. „Küchenarbeitsplatten, in einer Woche vermessen und montiert“ sagt mir mehr als „Exzellenz in jedem Detail“.
- Das Einzugsgebiet, wenn das Geschäft lokal ist.
- Einen Hauptbutton, mit einem Verb darauf.
- Eine Telefonnummer in der Kopfzeile, wenn Kunden üblicherweise anrufen.

Machen Sie dann denselben Test mit der Seite, auf die Ihre Anzeigen führen. Für bezahlten Traffic ist diese Seite die eigentliche Eingangstür.

## Tempo und die Ansicht auf dem Smartphone

Für das Tempo öffne ich [PageSpeed Insights](https://pagespeed.web.dev/), füge die Adresse ein und lese zuerst den obersten Block. Er zeigt Felddaten: wie die Seite in den vergangenen 28 Tagen bei echten Chrome-Nutzern abgeschnitten hat. Darunter stehen Labordaten, das ist ein einzelner simulierter Test. Vertrauen sollten Sie den Felddaten, und eine Website mit wenigen Besuchern hat womöglich nur das Laborergebnis.

Der oberste Block zeigt die [Core Web Vitals](https://web.dev/articles/vitals), drei Messwerte, die Google definiert. Zum Zeitpunkt des Schreibens sind das:

- **LCP, Largest Contentful Paint.** Wie lange es dauert, bis das größte Element auf dem Bildschirm erscheint. Gut sind 2,5 Sekunden oder weniger.
- **INP, Interaction to Next Paint.** Wie schnell die Seite auf ein Antippen oder einen Klick reagiert. Gut sind 200 Millisekunden oder weniger.
- **CLS, Cumulative Layout Shift.** Wie stark die Seite beim Laden springt. Gut ist 0,1 oder weniger.

Jeder Wert wird am 75. Perzentil gemessen, das heißt, 3 von 4 Besuchen müssen die Schwelle einhalten. Ein schnelles Ergebnis über Ihre eigene Büroleitung beweist wenig, weil das langsamste Viertel Ihrer Besucher über die Bewertung entscheidet.

![Stich einer offenen Taschenuhr aus Messing mit schlichtem Strichzifferblatt an einer aufgerollten Kette](./1.webp)

Wenn eine Seite durchfällt, steht die Ursache meist im selben Bericht: ein Foto von mehreren Megabyte ganz oben auf der Seite, ein Stapel Skripte für Chat, Pop-ups und Tracking oder Schriften, die von vier Stellen geladen werden. Ich notiere die Ursache und gehe weiter.

Dann nehme ich ein echtes Smartphone in die Hand. Ein schmal gezogenes Desktop-Fenster zeigt nicht, woran ein Daumen hängen bleibt. Außerdem [indexiert Google die mobile Version](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing) einer Website, also fehlt für die Suche alles, was auf dem Smartphone fehlt.

Auf dem Smartphone prüfe ich, dass sich das Menü öffnet und schließt, dass der Text ohne Zoomen lesbar ist, dass die Telefonnummer beim Antippen einen Anruf startet und dass keine Chatblase und kein Cookie-Banner auf dem Hauptbutton liegt. Diesen letzten Fehler sieht der Inhaber der Website nie, weil er das Banner vor einem Jahr weggeklickt hat.

## Formulare und der Weg einer Anfrage

Mit Erlaubnis des Inhabers schicke ich eine Testanfrage und kennzeichne sie deutlich als Test. Dann beobachte ich, was passiert.

Auf der Website sehe ich mir an, wie viele Felder das Formular verlangt, was es sagt, wenn ich eines leer lasse, und was der Bildschirm zeigt, nachdem ich den Button gedrückt habe. Ein Formular, das sich wortlos leert, lässt den Kunden rätseln, ob er es noch einmal abschicken soll.

Nach der Website folge ich der Nachricht. Sie sollte eine Bestätigungs-E-Mail an den Kunden und eine Benachrichtigung an das Unternehmen auslösen. Die Fragen sind einfach: In wessen Postfach ist sie angekommen, ist sie im Spam gelandet, und wie lange hat es gedauert, bis ein Mensch sie gesehen hat.

![Stich eines Briefschlitzes aus Messing in einer Kassettentür, ein Umschlag steckt zur Hälfte darin](./2.webp)

Am gründlichsten suche ich nach dem stillen Fehler. Das Formular funktioniert, der Kunde sieht „Danke“, und die Benachrichtigung geht an ein Postfach, das niemand öffnet. Auf der Website sieht nichts kaputt aus, also repariert es niemand.

Die letzte Frage ist, was die Anfrage mit sich trägt. Wenn sie ohne die Seite, die Anzeige oder die Suche ankommt, die sie gebracht hat, können Sie nicht sagen, welches Marketing wirkt. Die ganze Kette habe ich in [Der Weg eines Leads](/de/blog/lead-path-click-to-crm) beschrieben, und warum sich schnelles Antworten lohnt, in [Speed to Lead](/de/blog/speed-to-lead).

## Tracking und Einwilligung

Ohne Messung ist jede spätere Entscheidung geraten. Diese Prüfung hat vier Teile.

1. **Analytics ist einmal installiert.** Zwei Kopien desselben Tags zählen jeden Besuch doppelt, und die Berichte sehen besser aus, als sich das Geschäft anfühlt.
2. **Conversions sind definiert.** Eine Conversion ist die Handlung, die Sie wollen: ein abgeschicktes Formular, ein angetippter Anruf-Link, ein Kauf. Wenn Analytics nur Seitenaufrufe zählt, kann es eine gute Seite nicht von einer viel besuchten unterscheiden.
3. **Die Werbeplattformen bekommen die Conversion.** Sonst optimiert das Anzeigensystem auf Klicks. Die Einrichtung auf der Meta-Seite steht in [Meta-Ads-Tracking](/de/blog/meta-ads-tracking).
4. **Das Consent-Banner tut, was es sagt.** Ich klicke auf „Ablehnen“ und sehe nach, ob die Tags wirklich aufhören.

Dafür brauchen Sie keine besondere Software. Jeder Browser hat ein eingebautes Fenster, das die Anfragen auflistet, die eine Seite sendet, und Googles Tag Assistant zeigt, welche Google-Tags auslösen und was sie übergeben. Ich lade die Seite neu und lese die Liste.

Bei der Einwilligung kommt es auf das Detail an, wenn Sie Besucher aus Europa haben. Googles [Consent Mode](https://developers.google.com/tag-platform/security/guides/consent) gibt die Entscheidung des Besuchers an die Google-Tags weiter, und ein Banner, das nur Dekoration ist, tut das nicht. Die Regeln zu Cookies und Einwilligung sind von Land zu Land verschieden, also prüfen Sie die aktuellen oder fragen Sie einen Fachmann.

## Grundlagen für die Suche

Vier Dinge passen in 4 Minuten.

Erstens tippe ich `site:` und danach die Domain bei Google ein. Das Ergebnis ist eine grobe Liste der Seiten, die Google im Index hat. Grob ist sie mit Absicht: Googles eigener [Hinweis zu dem Operator](https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site) sagt, dass er nicht unbedingt jede indexierte Seite ausgibt. Ich suche nach Überraschungen, etwa 5 Seiten, wo es 50 sein sollten, oder Testseiten, die nie öffentlich sein sollten.

Zweitens die Titel. Jede Seite braucht einen eigenen Titel, der die Seite beschreibt, und Googles [Hinweise zu Titellinks](https://developers.google.com/search/docs/appearance/title-link) warnen vor vagen Titeln wie „Home“. Eine Website, bei der jede Seite nur den Firmennamen trägt, ist nicht für die Suche eingerichtet worden.

![Stich eines hölzernen Karteischranks mit Reihen kleiner Schubladen, eine davon herausgezogen](./3.webp)

Drittens frage ich, wer sich in der Search Console anmelden kann, Googles kostenlosem Tool, das zeigt, wie die Website in der Suche erscheint. Wenn das im Unternehmen niemand kann, ist das der Befund. Die URL-Prüfung des Tools beantwortet die Frage nach der Indexierung für jede einzelne Seite.

Viertens suche ich nach einem übrig gebliebenen „noindex“. Das ist eine Anweisung im Code der Seite, die Suchmaschinen sagt, dass sie fernbleiben sollen, und sie wird oft eingeschaltet, während eine Website gebaut wird. Wenn sie beim Start niemand ausschaltet, sieht die Website fertig aus, und Google listet sie nie.

## Vertrauen

Die letzten 2 Minuten gehören der Frage, die ein vorsichtiger Käufer stellt: Steht hinter dieser Seite ein echtes Unternehmen.

Ich suche nach Fotos der tatsächlichen Menschen, Räume und Arbeiten, nach einem Namen und einem Weg, einen Menschen zu erreichen, und nach Bewertungen, die auf den Ort verlinken, von dem sie stammen. Ich suche nach Preisen oder wenigstens Preisspannen. Ein Käufer, der keinen Preis findet, nimmt an, dass er hoch ist, und das ist ein Grund, warum auf meiner eigenen Leistungsseite Festpreise stehen.

Ich sehe mir auch die Daten an. Eine Rubrik „Aktuelles“, deren letzter Eintrag 3 Jahre alt ist, sagt dem Besucher mehr als der Eintrag selbst.

## Ein Beispiel mit erfundenen Zahlen

Nehmen wir einen lokalen Dienstleister. Die Website hat 1.500 Besuche im Monat, 2 Prozent der Besucher schicken eine Anfrage, 1 von 3 Anfragen wird ein Auftrag, und ein durchschnittlicher Auftrag ist 600 $ wert.

- Anfragen: 1.500 × 2 % = 30 im Monat.
- Aufträge: 30 ÷ 3 = 10 im Monat.
- Umsatz über die Website: 10 × 600 $ = 6.000 $ im Monat.

Die Durchsicht findet drei Probleme. Die Benachrichtigung des Formulars geht an ein Postfach, das einmal pro Woche gelesen wird, also werden 6 der 30 Anfragen zu spät beantwortet und gehen verloren. Die Startseite braucht auf dem Smartphone 6 Sekunden, um ihr Hauptbild zu zeigen. Und Conversions werden nicht erfasst, während das Unternehmen 1.000 $ im Monat für Anzeigen ausgibt.

Nur das erste Problem hat heute eine Zahl. 6 verlorene Anfragen ÷ 3 = 2 Aufträge, und 2 × 600 $ = 1.200 $ im Monat. Die Korrektur besteht darin, eine E-Mail-Adresse zu ändern.

![Stich einer Samttafel mit einer Reihe von Preismedaillen an Bändern](./4.webp)

Die anderen beiden kosten ebenfalls Geld, aber niemand kann sagen, wie viel, und das ist das Argument dafür, das Tracking als Zweites anzugehen. Sobald Conversions gezählt werden, bekommt auch die langsame Seite eine Zahl, und die 1.000 $ ebenso.

## Was 30 Minuten nicht zeigen können

Die Durchsicht ist eine Triage. Sie sagt Ihnen, wo Sie genauer hinsehen sollten, und zu mehreren Dingen schweigt sie.

Sie hat keine Zahlen von innen. Conversion-Raten, Kosten pro Lead und die Seiten, auf denen Menschen abspringen, brauchen Zugang zu Analytics und zu den Werbekonten.

Sie sieht sich weder den Code noch das Hosting, die Backups oder die Sicherheit an. Eine Website kann alle acht Prüfungen bestehen und trotzdem auf Software laufen, die zuletzt vor Jahren aktualisiert wurde.

Sie sieht einen einzigen Besuch zu einem einzigen Zeitpunkt. Ein Formular, das in einem bestimmten Browser versagt, oder eine Seite, die jeden Abend langsamer wird, kann durchrutschen.

Und sie beurteilt das Angebot nicht. Eine klare, schnelle, sauber gemessene Website für eine Leistung, die niemand will, wird sie nicht verkaufen.

## Die Reihenfolge der Korrekturen

Ich ordne die Befunde nach einer Regel: Beheben Sie zuerst, was einen Kunden kostet, der schon versucht hat, Sie zu erreichen.

1. Formulare, Benachrichtigungen und Telefon-Links, die versagen.
2. Messung: Analytics, Conversions und Einwilligung.
3. Tempo und die Ansicht auf dem Smartphone, auf den Seiten, die den Traffic bekommen.
4. Der erste Bildschirm.
5. Grundlagen für die Suche.
6. Material, das Vertrauen schafft.

Wenn 2 oder 3 Prüfungen durchfallen, reparieren Sie die Website, die Sie haben. Wenn die meisten durchfallen und jede Korrektur auf der jetzigen Plattform langsam ist, lassen Sie sich einen Preis für einen Neubau nennen und vergleichen Sie beides. Die Spannen in [Was eine Website für kleine Unternehmen kostet](/de/blog/website-cost-2026) helfen bei dieser Rechnung.

## Häufige Fragen

### Wie prüfe ich die Geschwindigkeit meiner Website?

Fügen Sie Ihre Adresse in PageSpeed Insights ein und lesen Sie oben die Felddaten, im Tab für Mobilgeräte. Sie zeigen, wie die Seite in den vergangenen 28 Tagen bei echten Besuchern abgeschnitten hat.

### Was sind die Core Web Vitals?

Das sind drei Messwerte von Google dafür, wie sich eine Seite für einen Besucher anfühlt: wie schnell der Hauptinhalt erscheint, wie rasch die Seite reagiert und wie stark sie sich beim Laden verschiebt. Zum Zeitpunkt des Schreibens liegen die Schwellen für „gut“ bei 2,5 Sekunden, 200 Millisekunden und 0,1.

### Woher weiß ich, ob Google meine Website indexiert hat?

Suchen Sie nach `site:` und danach Ihrer Domain, um ein grobes Bild zu bekommen. Für eine eindeutige Antwort zu einer einzelnen Seite nutzen Sie die URL-Prüfung in der Search Console.

### Wie oft sollte ich meine Website prüfen?

Schicken Sie nach jeder Änderung, die Formulare, Tracking oder die Seitenvorlage berührt, eine Testanfrage. Für die ganze Liste ist einmal im Quartal ein vernünftiger Rhythmus für ein kleines Unternehmen.

Wenn Sie ein zweites Paar Augen für Ihre eigene Website möchten, [schicken Sie mir die Adresse](/de/contact).
