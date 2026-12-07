---
title: "Keyword-Kannibalisierung finden und beheben"
description: "Finden Sie in der Google Search Console eigene Seiten, die um dieselbe Suchanfrage konkurrieren, wählen Sie die Gewinnerseite und beheben Sie den Rest."
date: 2026-09-13
tags: [SEO, Websites]
keywords: ["Keyword-Kannibalisierung", "Keyword-Kannibalismus", "Keyword-Kannibalisierung beheben", "Kannibalisierung in der Search Console finden", "mehrere Seiten ranken für dasselbe Keyword"]
cover: ./cover.webp
coverAlt: "Stich von zwei Windmühlen dicht beieinander auf einem Hügel, eine davon mit stillstehenden Flügeln"
---

Wenn zwei Seiten Ihrer Website dieselbe Suche beantworten, muss Google sich für eine entscheiden, und es wählt womöglich die schwächere Seite oder überlegt es sich immer wieder anders. Dann rankt keine der beiden so gut, wie es eine gute Seite täte. Dieser Artikel zeigt, wie Sie solche Paare in der Google Search Console finden, die Gewinnerseite wählen und den Rest beheben.

## Was Kannibalisierung ist und was nicht

Keyword-Kannibalisierung heißt, dass mehrere Seiten einer Website um dieselbe Suchanfrage konkurrieren. Stellen Sie sich einen Müller vor, der direkt hinter seine Windmühle eine zweite baut. Beide teilen sich jetzt einen Wind, und jede dreht sich langsamer, als es eine einzelne Mühle täte.

Das Wort, auf das es ankommt, ist „konkurrieren“. Zwei Seiten können dasselbe Keyword enthalten und in Frieden leben. Eine Kategorieseite für Küchenarbeitsplatten und ein Ratgeber zur Reinigung einer Quarzarbeitsplatte teilen sich einen Begriff, aber die Suchenden wollen Verschiedenes. Dieses Wollen hat einen Namen, Suchintention: das, was die Person erledigen will. Kannibalisierung bedeutet: zwei Seiten, eine Intention.

Es ist auch kein Problem, wenn zwei Ihrer Seiten bei einer Suchanfrage auf Position 1 und 2 stehen. Das ist ein guter Tag. Lassen Sie es so.

Die echte Kannibalisierung hat drei Symptome:

- Die Seite, die für eine Suchanfrage rankt, wechselt ständig zwischen zwei Ihrer URLs.
- Beide Seiten stehen irgendwo auf der zweiten Ergebnisseite, und keine steigt.
- Die falsche Seite rankt: ein Blogartikel, wo Sie die Leistungsseite wollten.

Der Preis ist eine schlichte Division. Die Links von anderen Websites, die internen Links und die Klicks, die eine Seite stützen könnten, verteilen sich auf zwei, und Google bekommt zwei halbe Antworten, wo es eine wollte.

## Woher sie kommt

Kannibalisierung ist eine Nebenwirkung einer Website, die wächst. Niemand plant sie. Eine Website bleibt selten so groß, wie sie war, als sie [zum ersten Mal gebaut und bezahlt wurde](/de/blog/website-cost-2026), und jede neue Seite ist eine Gelegenheit, eine alte zu wiederholen.

![Stich von zwei gleichen Messingkompassen nebeneinander, deren Nadeln in verschiedene Richtungen zeigen](./1.webp)

Die üblichen Ursachen sind überschaubar. Ein Blog behandelt dasselbe Thema dreimal in drei Jahren. Leistungsseiten unterscheiden sich nur durch den Namen einer Stadt. Jede Farbe oder Größe eines Produkts bekommt eine eigene Seite. Schlagwort- und Kategoriearchive listen dieselben Beiträge auf. Ein alter Ratgeber und seine aktualisierte Fassung sind beide noch online.

KI-Schreibwerkzeuge beschleunigen all das, denn der zehnte Artikel zu einem Thema ist jetzt in Minuten geschrieben.

## So finden Sie sie in der Search Console

Die Google Search Console ist Googles kostenloses Werkzeug, das zeigt, bei welchen Suchen Ihre Website erscheint. Ihr [Leistungsbericht](https://support.google.com/webmasters/answer/7576553) listet Suchanfragen und Seiten mit ihren Klicks, Impressionen (wie oft Ihr Ergebnis angezeigt wurde) und der durchschnittlichen Position auf.

Prüfen Sie eine Suchanfrage nach der anderen:

1. Öffnen Sie den Leistungsbericht für Suchergebnisse. Die Standardansicht umfasst die letzten 3 Monate, das reicht für einen ersten Durchgang.
2. Suchen Sie auf dem Tab „Suchanfragen“ eine Suchanfrage, die für das Geschäft wichtig ist, und klicken Sie auf ihre Zeile. Der Bericht ist jetzt nach dieser Suchanfrage gefiltert.
3. Wechseln Sie zum Tab „Seiten“. Sie sehen jetzt jede Ihrer URLs, die für die Suchanfrage angezeigt wurde, mit eigenen Klicks, Impressionen und eigener Position.
4. Hat eine URL fast alle Impressionen, gibt es nichts zu beheben. Teilen sich zwei oder mehr die Impressionen, notieren Sie das Paar.
5. Behalten Sie den Filter für die Suchanfrage, fügen Sie einen Seitenfilter für die erste URL hinzu und öffnen Sie den Tab „Zeiträume“. Wiederholen Sie das für die zweite URL. Wird die eine Seite an den Tagen angezeigt, an denen die andere fehlt, wechseln sie sich ab.

Der Bericht kann auch zwei Seiten nebeneinanderstellen. Googles Anleitung zum [Filtern und Vergleichen](https://support.google.com/webmasters/answer/17011165) zeigt, wie das geht.

![Stich einer Messinglupe auf einer zusammengerollten Landkarte neben einem Stechzirkel](./2.webp)

Ein Hinweis zum Lesen der Zahlen. Sind die Zeilen nach Seite gruppiert, zählt die Search Console pro Seite. Sind sie nach Suchanfrage gruppiert, zählt sie für die Website als Ganzes. Die Summen auf den beiden Tabs weichen voneinander ab, und das ist kein Fehler.

Suchanfrage für Suchanfrage ist langsam. Bitten Sie bei einer Website mit Hunderten von Seiten einen Entwickler oder nutzen Sie ein SEO-Tool, um jede Suchanfrage mit ihren Seiten in eine Tabelle zu ziehen, und filtern Sie dann nach Suchanfragen mit 2 oder mehr URLs. Für einen schnellen Blick ohne Werkzeug suchen Sie bei Google nach `site:yourdomain.com`, gefolgt vom Keyword, und sehen Sie, wie viele Ihrer Seiten erscheinen.

## So lesen Sie, was Sie finden

Das meiste, was auftaucht, erfordert nichts. Diese Tabelle trennt die Fälle.

| Was Sie bei einer Suchanfrage sehen | Was es bedeutet | Was zu tun ist |
|---|---|---|
| Eine Seite hat 90 % oder mehr der Impressionen | Normal | Nichts |
| Zwei Seiten, beide in den Top 3 | Sie halten zwei Plätze | Nichts |
| Zwei Seiten teilen sich die Impressionen, die Positionen wechseln, beide unterhalb der Top 5 | Kannibalisierung | Gewinnerseite wählen und beheben |
| Der falsche Seitentyp rankt | Die Intention passt nicht | Neu ausrichten, interne Links korrigieren |
| Viele URLs mit jeweils wenigen Impressionen | Archive oder Beinahe-Kopien | Zusammenführen |

Die Schwellenwerte sind meine eigenen, und sie sind grob. Nutzen Sie sie, um die Liste zu sortieren, nicht um Streit zu entscheiden.

## Die Seite, die gewinnt

Wählen Sie die Gewinnerseite nach vier Kriterien, in dieser Reihenfolge:

1. Wie gut die Seite zu dem passt, was der Suchende will. Geben Sie die Suchanfrage selbst ein. Besteht die erste Ergebnisseite nur aus Ratgebern, hat es eine Produktseite dort schwer, und umgekehrt gilt dasselbe.
2. Die Klicks, die jede Seite für die Suchanfrage schon bekommt.
3. Die Links von anderen Websites. Ein zweites Mal sind sie schwer zu verdienen.
4. Der Wert jeder Seite für das Geschäft.

Widersprechen sich das erste und das letzte, gewinnt die Intention. Eine Leistungsseite bringen Sie dort nicht nach oben, wo die Leute lesen wollen. Stellen Sie den Ratgeber dorthin und lassen Sie ihn auf die Leistungsseite verlinken.

## Die vier Korrekturen

**Zusammenführen und weiterleiten.** Das ist die Lösung für zwei Seiten mit derselben Intention. Übernehmen Sie die besten Teile der schwächeren Seite in die Gewinnerseite und richten Sie dann eine dauerhafte Weiterleitung, bekannt als 301, von der alten URL auf die Gewinnerseite ein. Google [wertet eine dauerhafte Weiterleitung](https://developers.google.com/search/docs/crawling-indexing/301-redirects) als Signal dafür, dass das Ziel die Seite ist, die in den Ergebnissen erscheinen soll. Löschen Sie die schwächere Seite nicht einfach, denn ihre Besucher und Links würden auf einer Fehlerseite landen.

**Neu ausrichten.** Das ist die Lösung für eine Seite, die es wert ist, behalten zu werden, aber auf die falsche Suchanfrage abgedriftet ist. Schreiben Sie Titel, Überschriften und Einstieg für eine andere, genauere Suchanfrage um und nehmen Sie den umkämpften Begriff aus dem Titel.

**Canonical-Tag.** Das ist die Lösung für Beinahe-Kopien, die für Besucher beide bleiben müssen: ein Produkt in zwei Farben, eine Druckversion, eine gefilterte Liste. Das Tag ist eine Zeile im Code der Seite, die die bevorzugte URL nennt. Googles [Anleitung zu kanonischen URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) nennt Weiterleitungen und das Canonical-Tag starke Signale und einen Sitemap-Eintrag ein schwaches. Ein Signal ist kein Befehl, und das Tag passt nur zu Seiten, die nahezu identisch sind. Zwischen zwei verschiedenen Artikeln entscheidet es nichts.

![Stich von zwei Tauen, die zu einem einzigen dickeren Tau gespleißt sind, daneben ein Marlspieker](./3.webp)

**Interne Links.** Jeder Link innerhalb Ihrer Website, der die Suchanfrage als Ankertext nutzt, also als die anklickbaren Wörter, sollte auf die Gewinnerseite zeigen. Auch die unterlegene Seite sollte auf die Gewinnerseite verlinken. Googles Anleitung rät dasselbe: Verlinken Sie auf die kanonische URL, nicht auf das Duplikat.

Die meisten Reparaturen verbinden zwei davon, meist eine Zusammenführung und eine Runde interner Links.

## Ein Beispiel mit einer erfundenen Website

Ein erfundener Bodenleger hat drei Seiten, die für „Fertigparkett Kosten“ erscheinen. Das sind 3 Monate Search-Console-Daten für diese Suchanfrage.

| Seite | Impressionen | Klicks | Durchschnittliche Position |
|---|---|---|---|
| /blog/fertigparkett-kosten | 1.900 | 38 | 11,2 |
| /blog/was-kostet-fertigparkett | 1.400 | 21 | 13,5 |
| /leistungen/fertigparkett | 700 | 6 | 18,4 |

Zusammen sind das 4.000 Impressionen und 65 Klicks, also werden 65 ÷ 4.000 = 1,6 % der Impressionen zu einem Besuch. Nach Datum betrachtet wechseln sich die beiden Blogartikel ab. Die Leistungsseite, auf Position 18,4, war für diese Suchanfrage nie ein ernsthafter Anwärter.

Die erste Ergebnisseite für diese Suchanfrage ist voller Preisratgeber, also gewinnt ein Ratgeber. Der erste Artikel hat mehr Klicks und, in dieser Geschichte, die einzigen Links von anderen Websites. Der zweite Artikel wird in ihn eingearbeitet, und seine URL bekommt eine 301-Weiterleitung.

Die Leistungsseite bleibt, denn sie verkauft. Sie wird neu ausgerichtet auf „Fertigparkett verlegen“ plus die Stadt, das Wort „Kosten“ verschwindet aus ihrem Titel, und sie verlinkt mit dem Ankertext „Fertigparkett Kosten“ auf den Ratgeber. Der Ratgeber verlinkt zurück auf die Leistungsseite.

Erfolg, 2 Monate später und immer noch erfunden, sähe so aus: eine Seite mit 3.600 Impressionen, einer durchschnittlichen Position von 7,5 und 126 Klicks, das sind 126 ÷ 3.600 = 3,5 %. Das sind weniger Impressionen, weil aus zwei Einträgen einer wurde, und etwa doppelt so viele Klicks.

Misserfolg sähe so aus: eine Seite auf Position 11, wie vorher. Dann war es nicht die Kannibalisierung, die die Seite gebremst hat, und Inhalt oder Links brauchen Arbeit. Verloren haben Sie wenig: Es gibt ein Duplikat weniger zu pflegen.

## Was die Methode Ihnen nicht sagen kann

Die Search Console lässt manche Suchanfragen aus dem Bericht weg, um die Privatsphäre der Nutzer zu schützen, und eine Position ist ein Durchschnitt. Eine Seite, die mit 11,2 angezeigt wird, stand manchmal auf 6 und manchmal auf 20.

Ein Wechsel ist nicht immer ein Schaden. Ergebnisse unterscheiden sich nach Ort und Gerät, und dass ab und zu eine zweite Seite auftaucht, ist normal. Bei einer Suchanfrage mit 50 Impressionen im Monat ist jedes Muster Rauschen.

Eine Zusammenführung lässt sich schwer rückgängig machen, und niemand kann versprechen, wo die zusammengeführte Seite ranken wird. Ein Einbruch, während Google die Änderung neu verarbeitet, ist möglich.

Der Bericht sagt auch nichts über KI-Antworten. Wie Seiten dort zitiert werden, ist ein eigenes Thema, das ich in [SEO für die KI-Suche](/de/blog/seo-for-ai-search) behandelt habe.

## Eine Karte der Keywords und Seiten

Vorbeugung ist eine Tabelle. Sie hat eine Zeile für jede Seite, die für etwas ranken soll, und vier Spalten: die URL, die eine Hauptsuchanfrage, die Intention (kaufen, vergleichen, lernen oder einen Ort finden) und 2 oder 3 Nebensuchanfragen.

Die Regel lautet: eine Hauptsuchanfrage, eine Seite. Bevor jemand eine neue Seite schreibt, sucht er in der Karte. Ist die Suchanfrage vergeben, wird die bestehende Seite verbessert, und es kommt keine neue dazu.

![Stich eines Apothekerschranks mit kleinen Schubladen, von denen eine herausgezogen ist](./4.webp)

Bei einer Website mit Blog würde ich die Karte vor dem zweiten Artikel anfangen, nicht nach dem fünfzigsten. Sie kostet Minuten pro Seite und ist das einzige Werkzeug hier, das wirkt, bevor das Problem da ist. Sie ist außerdem ein brauchbares Briefing für den, der als Nächster schreibt, Mensch oder Maschine.

## Eine Regel, wann Sie handeln

Handeln Sie, wenn vier Dinge zutreffen. Die Suchanfrage ist geschäftlich wichtig. Zwei oder mehr Seiten teilen sich ihre Impressionen, und keine hält 80 Prozent davon. Beide stehen unterhalb der Top 5. Und das Muster hat sich über die ganzen 3 Monate gehalten.

Lassen Sie es so, wenn beide Seiten weit oben ranken oder die Zahlen winzig sind. Ist die Liste lang, beginnen Sie mit den Suchanfragen, die einem Verkauf am nächsten sind: denen, die einen Preis, Kosten, einen Ort oder den Namen einer Leistung enthalten.

Nehmen Sie immer nur eine Korrektur vor, notieren Sie das Datum und sehen Sie nach 6 bis 8 Wochen wieder nach.

## Häufige Fragen

### Ist es schlecht, wenn zwei Seiten für dasselbe Keyword ranken?

An sich nicht. Stehen beide weit oben, halten Sie zwei Plätze. Ein Problem ist es nur, wenn die Seiten dieselbe Intention bedienen und keine gut rankt.

### Behebt ein Canonical-Tag Keyword-Kannibalisierung?

Nur bei Seiten, die fast identisch sind, etwa Produktvarianten. Zwei verschiedene Artikel zu einem Thema führen Sie zusammen und leiten die alte URL weiter.

### Sollte ich die schwächere Seite löschen?

Nicht ohne Weiterleitung. Übernehmen Sie zuerst ihre brauchbaren Teile in die Gewinnerseite und leiten Sie dann die alte URL mit einer 301 auf die Gewinnerseite.

### Wie lange dauert es, bis man nach dem Zusammenführen ein Ergebnis sieht?

Google muss beide URLs erneut crawlen und die Weiterleitung verarbeiten. Ich warte 6 bis 8 Wochen, bevor ich urteile, und ändere in der Zwischenzeit nichts anderes an diesen Seiten.

Wenn sich zwei Ihrer eigenen Seiten einen Wind teilen, ist die Reparatur meist klein: eine Zusammenführung, eine Weiterleitung und ein paar Links. Hilfe bei der Karte oder den Korrekturen finden Sie auf der [Leistungsseite](/de/services).
