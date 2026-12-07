---
title: "Eine Website, fünf Sprachen: was nötig ist und was kaputtgeht"
description: "Eine mehrsprachige Website planen: URL-Struktur, hreflang, Inhalte pro Sprache, KI-Übersetzung mit menschlicher Prüfung und die Fehler, die Sie testen sollten."
date: 2026-10-29
tags: [Websites, SEO]
keywords: ["mehrsprachige Website", "hreflang einrichten", "Website übersetzen mit KI", "mehrsprachiges SEO", "Website mehrsprachig machen", "internationale Website-Struktur"]
cover: ./cover.webp
coverAlt: "Stich eines Eisenbahnknotens, an dem sich ein Gleis in fünf Strecken auffächert"
---

Eine zweite Sprache sieht nach einem Übersetzungsauftrag aus. In der Praxis ist sie ein Umbau der Struktur: Jede Seite, jeder Titel, jedes Formular und jede E-Mail existiert nun mehrfach, und die Versionen müssen richtig aufeinander verweisen. Dieser Artikel listet auf, was eine mehrsprachige Website braucht, wo KI-Übersetzung hilft und was am leichtesten kaputtgeht.

## Eine Sprache als Multiplikator

Das nützliche Denkmodell ist die Multiplikation. Eine Website mit 30 Seiten in 1 Sprache hat 30 Seiten. In 5 Sprachen hat sie 150, und jede spätere Änderung wird 5-mal gemacht: ein neuer Preis, eine umbenannte Leistung, eine korrigierte Telefonnummer.

Diese Website läuft auf Englisch, Spanisch, Deutsch, Französisch und Russisch, mit Englisch als Standardsprache. Jede Seite, die für sie geschrieben wird, muss also 5-mal existieren, in jeder Version dasselbe sagen, auf ihre anderen Sprachversionen verlinken und im Gleichschritt bleiben, wenn sich eine von ihnen ändert.

Deshalb geht es in den Entscheidungen unten zuerst um Struktur und erst danach um Wörter.

## URLs und die Standardsprache

Jede Sprachversion braucht eine eigene Adresse. Googles Leitfaden zu [mehrsprachigen Websites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites) empfiehlt unterschiedliche URLs für jede Sprachversion und rät davon ab, die Sprache einer Adresse per Cookie oder Browsereinstellung umzuschalten. Eine Seite, deren Sprache davon abhängt, wer gerade hinschaut, lässt sich nicht zuverlässig teilen, verlinken oder indexieren.

Es gibt drei gängige Wege, die Adressen aufzubauen.

| Struktur | Beispiel | Geeignet für | Der Preis |
|---|---|---|---|
| Unterordner auf einer Domain | example.com/de/ | Die meisten kleinen und mittelgroßen Websites | Alle Versionen teilen sich einen Host |
| Subdomains | de.example.com | Versionen, die an verschiedenen Orten gehostet werden | Besucher erkennen Sprache oder Land womöglich nicht an der Adresse |
| Länderdomains | example.de | Ein Unternehmen, das ein Land mit einem eigenen Angebot anspricht | Pro Land eine Domain, die gekauft und gepflegt werden muss, und jede zielt auf ein einziges Land |

Für ein Unternehmen, das einer Website Sprachen hinzufügt, machen Unterordner am wenigsten Arbeit. Googles Leitfaden nennt eine vierte Möglichkeit, einen Sprachparameter am Ende der Adresse, und kennzeichnet sie als nicht empfohlen.

![Stich eines Erdglobus auf einem gedrechselten Messingständer mit gebogenem Meridianbügel](./1.webp)

Wählen Sie dann eine Standardsprache. Das ist die Version, die ein Besucher bekommt, wenn nichts anderes passt, und die, die Sie zuerst schreiben. Entscheiden Sie früh, ob sie im Stammverzeichnis der Website liegt oder in einem eigenen Ordner, denn ein späterer Umzug ändert jede Adresse.

Noch eine Regel aus demselben Leitfaden: Leiten Sie Besucher nicht automatisch nach Standort oder Browsersprache um. Wer Deutsch spricht und in Spanien Urlaub macht, will kein Spanisch, und eine Weiterleitung kann Suchmaschinen daran hindern, alle Versionen zu sehen. Zeigen Sie einen kleinen Hinweis und lassen Sie den Besucher wählen.

## Hreflang, die Landkarte zwischen den Versionen

Hreflang ist ein Stück Code, das Suchmaschinen sagt: Diese Seite gibt es auch in diesen Sprachen, unter diesen Adressen. Ohne hreflang findet Google die Versionen vielleicht trotzdem von selbst. Mit hreflang bekommt jemand, der in Deutschland sucht, eher die deutsche Seite angezeigt.

Auf einer Seite, die es auf Englisch und Deutsch gibt, sieht das so aus:

```html
<link rel="alternate" hreflang="en" href="https://example.com/pricing" />
<link rel="alternate" hreflang="de" href="https://example.com/de/pricing" />
<link rel="alternate" hreflang="x-default" href="https://example.com/pricing" />
```

Googles [Regeln für hreflang](https://developers.google.com/search/docs/specialty/international/localized-versions) sind kurz und streng:

- Jede Version nennt sich selbst und jede andere Version.
- Die Verweise müssen in beide Richtungen gehen. Zeigt die englische Seite auf die deutsche und die deutsche nicht zurück, werden die Tags ignoriert.
- Adressen werden vollständig geschrieben, mit `https://` am Anfang.
- Der reservierte Wert `x-default` benennt die Seite für Besucher, deren Sprache zu keiner der anderen passt.

Derselbe Leitfaden sagt etwas, das viele überrascht: Google nutzt weder hreflang noch den Sprachcode im HTML der Seite, um herauszufinden, in welcher Sprache eine Seite geschrieben ist. Es liest den sichtbaren Text. Die Tags verbinden nur die Versionen.

Niemand sollte diese Tags von Hand schreiben. Sie werden aus einer einzigen Liste von Seiten und Sprachen erzeugt, sodass eine neue Seite alle Versionen auf einmal aktualisiert.

## Inhalte und Metadaten pro Sprache

Übersetzungen werden gespeichert, eine Kopie pro Sprache, an einem Ort, an dem ein Mensch sie lesen und korrigieren kann. Auf dieser Website ist der Blog ein Satz von Markdown-Dateien, eine Datei pro Sprache für jeden Artikel. Texte der Oberfläche wie Menüs, Buttons und Formularbeschriftungen gehören in ein Wörterbuch pro Sprache.

Die Alternative, ein Widget, das die Seite im Browser des Besuchers übersetzt, gibt Ihnen keine eigene Adresse und keine Möglichkeit, einen schlechten Satz zu korrigieren.

![Stich eines Rings mit fünf Schlüsseln, jeder mit einem anders geschnittenen Bart](./2.webp)

Drei Dinge werden leicht vergessen, wenn der sichtbare Text fertig ist.

Das erste sind die Metadaten: Seitentitel und Beschreibung, die in den Suchergebnissen stehen, der Text, der jedes Bild beschreibt, und die Vorschau, die erscheint, wenn ein Link geteilt wird. Eine deutsche Seite mit englischem Titel bei Google sieht nach einem Fehler aus, und es ist auch einer.

Das zweite ist die Identität. Das System muss wissen, dass die deutsche Preisseite und die englische Preisseite dieselbe Seite sind. Ein gemeinsamer Schlüssel für jede Seite macht den Sprachumschalter und die hreflang-Tags erst möglich.

Das dritte ist eine Regel für Lücken. Früher oder später gibt es eine Seite auf Englisch und noch nicht auf Französisch. Legen Sie vorher fest, was ein französischer Besucher sieht: die englische Seite mit einem Hinweis oder nichts. Beides ist in Ordnung, ein toter Link ist es nicht.

## Der Umschalter, Datumsangaben und Zahlen

Der Sprachumschalter sollte zur selben Seite in der anderen Sprache führen. Ein Umschalter, der einen Leser von einem Artikel auf die Startseite schickt, lässt ihn den Artikel noch einmal suchen.

Beschriften Sie jede Sprache in ihren eigenen Worten: Deutsch, Français, Español, Русский. Flaggen stehen für Länder, und Spanisch oder Englisch gehört zu vielen.

Auch Formate ändern sich mit der Sprache. 03/04/2026 ist in den USA der 4. März und im größten Teil Europas der 3. April. Die Zahl, die man im Englischen 1,000.50 schreibt, schreibt man im Deutschen 1.000,50. Browser und Programmiersprachen haben einen [eingebauten Formatierer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl), der einen Sprachcode entgegennimmt und die richtige Form zurückgibt. Niemand sollte also Datumsangaben aus Einzelteilen zusammensetzen.

Die Grammatik reicht ebenfalls bis in die Oberfläche. Das Englische hat eine Form für 1 day und eine andere für 2 days. Das Russische hat eine dritte: 1 день, 2 дня, 5 дней. Ein Zähler, der aus einer Zahl und einem festen Wort gebaut ist, wird in einer der beiden Sprachen falsch sein.

Deutsch ist der übliche Belastungstest für das Layout: Die Wörter sind länger, und Ihre Buttons merken es als Erste.

## KI-Übersetzung und die Prüfung durch einen Menschen

KI-Übersetzung hat verändert, was eine zweite Sprache kostet. Ein Modell liefert in Stunden eine flüssige erste Fassung einer ganzen Website, lässt die Struktur jeder Datei unangetastet und verwendet jedes Mal denselben Begriff, wenn Sie ihm ein Glossar geben.

Was es nicht beurteilen kann, ist Ihr Markt. Ein Mensch, der die Sprache liest, muss diese Dinge prüfen:

1. **Die Anrede.** Deutsch, Französisch, Spanisch und Russisch kennen alle eine förmliche und eine vertraute Anrede. Die Wahl bestimmt den Ton der ganzen Website, und sie muss überall dieselbe sein.
2. **Fachbegriffe.** Jede Branche hat Wörter, die Kunden wirklich benutzen, und die wörtliche Übersetzung gehört oft nicht dazu.
3. **Suchbegriffe.** Menschen in einem anderen Land suchen nicht nach der Übersetzung Ihres englischen Keywords. Sie suchen mit ihren eigenen Formulierungen.
4. **Handlungsaufforderungen und Preise.** Sie sind kurz, stehen auf Buttons und tragen den Verkauf.
5. **Rechtliche Seiten.** AGB, Datenschutz und Erstattungsregeln brauchen einen Fachmann, weil das Recht von Land zu Land verschieden ist.

![Stich einer Drahtbrille, die auf einem dicken geschlossenen Buch liegt](./3.webp)

Die Prüfung muss nicht jede Seite gleich gründlich abdecken. Ich würde einen Muttersprachler die Startseite, die Leistungs- und Preisseiten, die Formulare und die automatischen E-Mails vollständig durchgehen lassen und den Rest in Stichproben. Jede Korrektur wandert zurück ins Glossar, sodass die nächste Übersetzung von einem besseren Stand ausgeht. Es ist dieselbe Arbeitsteilung wie in [der 60-80-Prozent-Regel](/de/blog/human-in-the-loop): Die Maschine entwirft, und ein Mensch verantwortet, was veröffentlicht wird.

## Was kaputtgeht

| Was kaputtgeht | Wie es sich zeigt | Die Lösung |
|---|---|---|
| Gemischte Sprachen auf einer Seite | Eine deutsche Seite mit englischem Button, englischer Fehlermeldung oder englischem Cookie-Banner | Jeden Text der Oberfläche ins Wörterbuch verschieben und die Fehlerzustände testen |
| Fehlende Seiten | Der Umschalter führt auf eine Seite „nicht gefunden“ | Eine Regel für Lücken und kein hreflang-Eintrag für eine Version, die es nicht gibt |
| Versionen in der Suche zusammengelegt | Bei Google erscheint nur die englische Seite | Jede Version nennt sich selbst als kanonische Seite, und hreflang geht in beide Richtungen |
| Formulare und E-Mails | Ein französisches Formular, beantwortet mit einer englischen Bestätigung | Die Sprache zu jeder Anfrage speichern und jede automatische E-Mail übersetzen |
| Veraltete Übersetzungen | Der englische Preis hat sich geändert, und die spanische Seite zeigt den alten | Preise an einer Stelle halten und Übersetzungen kennzeichnen, die hinterherhinken |

Die dritte Zeile verdient eine kurze Erklärung. Ein Canonical-Tag sagt Google, welche Adresse die Hauptkopie einer Seite ist. Wenn jede Sprachversion die englische Seite nennt, haben Sie Google gebeten, die anderen zu ignorieren. Googles [Hinweise zu kanonischen Seiten](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) sagen, dass die kanonische Seite in derselben Sprache angegeben werden soll.

Die vierte Zeile ist die, die Geld kostet. Schicken Sie in jeder Sprache eine Testanfrage ab, wie in [der Website-Prüfung in 30 Minuten](/de/blog/website-audit-30-minutes).

## Ein Beispiel mit erfundenen Zahlen

Nehmen Sie eine Website mit 12 Seiten und 20 Blogartikeln, zusammen 32, die von 1 Sprache auf 5 geht.

- Seiten: 32 × 5 = 160.
- Hreflang-Einträge: Jede Seite nennt 5 Versionen und die Standardversion, also 160 × 6 = 960.
- Wörter: Bei 800 Wörtern pro Seite sind es 32 × 800 = 25.600 Wörter, übersetzt in 4 neue Sprachen: 102.400 Wörter.

Nun die Prüfung durch einen Menschen. Angenommen, ein Prüfer liest und korrigiert 2.000 Wörter pro Stunde. Alles zu prüfen dauert 102.400 ÷ 2.000 = 51 Stunden. 8 Schlüsselseiten vollständig zu prüfen sind 8 × 800 × 4 = 25.600 Wörter oder 13 Stunden, und der Rest wird in Stichproben geprüft.

![Stich einer schweren Eisenkette, bei der ein Glied in der Mitte aufgebrochen ist](./4.webp)

Die laufenden Kosten sind der Teil, den man vergisst. Kommen im Blog 4 Artikel pro Monat dazu, sind das jeden Monat 4 × 800 × 4 = 12.800 Wörter neue Übersetzung, solange die Website lebt. Rechnen Sie diese Stunden zu dem Budget dazu, das Sie in [Was eine Website für ein kleines Unternehmen kostet](/de/blog/website-cost-2026) festgelegt haben.

## Was eine übersetzte Website nicht kann

Sie kann den Kunden nicht bedienen. Wenn Ihnen jemand auf Französisch schreibt und die Antwort drei Tage später auf Englisch zurückkommt, hat die französische Website ein Versprechen gegeben, das das Unternehmen nicht gehalten hat.

Sie landet nicht von selbst oben in den Suchergebnissen. Hreflang hilft Google bei der Wahl, welche Version es zeigt, und jede Sprache muss sich ihre Besucher trotzdem selbst verdienen.

Sie deckt keine lokalen Anforderungen ab. Manche Länder erwarten bestimmte rechtliche Seiten, Zahlungsarten oder Verbraucherbedingungen, und das ist eine Frage für einen Fachmann vor Ort.

## Eine Entscheidungsregel

Nehmen Sie eine Sprache dazu, wenn drei Dinge zutreffen:

- Ihre Webanalyse oder Ihr Posteingang zeigen bereits Nachfrage von Menschen, die sie sprechen.
- Jemand im Unternehmen kann eine Anfrage in dieser Sprache innerhalb eines Werktags beantworten.
- Sie sind bereit, jede Seite in dieser Sprache zu aktualisieren, sobald sich das Original ändert.

Trifft nur das Erste zu, fangen Sie kleiner an: mit einer gut gemachten Landingpage in dieser Sprache und einem Formular, das klar sagt, in welcher Sprache Sie antworten. Trifft nichts davon zu, bringt Ihnen eine bessere Website in einer Sprache mehr als fünf dünne.

Das Werkzeug ist selten das Hindernis. Astro, mit dem diese Website gebaut ist, hat einen [Leitfaden zur Internationalisierung](https://docs.astro.build/en/guides/internationalization/) für das Routing, und die meisten Frameworks haben etwas Vergleichbares.

## Häufige Fragen

### Brauche ich hreflang-Tags?

Wenn dieselbe Seite in mehr als einer Sprache existiert, lohnen sie sich. Google findet die Versionen vielleicht auch ohne sie, aber die Tags sagen ihm, welche Seiten zusammengehören. Jede Version muss sich selbst und alle anderen nennen, und die Verweise müssen in beide Richtungen gehen, sonst werden die Tags ignoriert.

### Schadet KI-Übersetzung dem SEO?

An sich nicht. Googles [Spamrichtlinien](https://developers.google.com/search/docs/essentials/spam-policies) richten sich gegen Seiten, die massenhaft und mit wenig Nutzen für die Nutzer erstellt werden, egal mit welchem Werkzeug. Übersetzen Sie Ihre eigenen Inhalte, lassen Sie die wichtigen Seiten von jemandem prüfen, der die Sprache liest, und veröffentlichen Sie nur, was Sie einem Kunden gern zu lesen geben.

### Sollte jede Sprache eine eigene Domain haben?

Für die meisten kleinen Unternehmen nicht. Unterordner auf einer Domain sind einfacher zu bauen und zu pflegen. Eine Länderdomain ist sinnvoll, wenn Sie ein Land mit eigenem Angebot, eigenen Preisen und eigenem Team bedienen.

### Sollte ich Besucher nach Standort oder Browsersprache umleiten?

Google rät von automatischen Weiterleitungen ab, weil sie Besucher und Suchmaschinen daran hindern können, alle Versionen zu sehen. Zeigen Sie einen kleinen Hinweis mit einem Link zur anderen Sprache und merken Sie sich die Wahl des Besuchers.

Wenn Sie eine Website in mehr als einer Sprache planen, stehen Umfang und Preise einer Umsetzung auf der [Leistungsseite](/de/services).
