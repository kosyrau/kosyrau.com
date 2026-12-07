---
title: "Agentic Commerce: Ihren Onlineshop auf KI-Käufer vorbereiten"
description: "Einen kleinen Onlineshop für KI-Einkaufsassistenten rüsten: saubere Produktdaten, strukturierte Daten, Richtlinien, Feeds, Bewertungen. Und was warten kann."
date: 2026-05-12
tags: [E-Commerce, KI]
keywords: ["Agentic Commerce", "KI-Shopping-Agenten", "ChatGPT Shopping", "Onlineshop für KI optimieren", "Produktfeed optimieren", "strukturierte Daten für Produkte"]
cover: ./cover.webp
coverAlt: "Stich einer Apotheke mit Schubladenreihen und einem Laufburschen"
---

Manche Ihrer Kunden fragen inzwischen einen KI-Assistenten, was sie kaufen sollen, und der Assistent liest Ihren Shop, bevor es ein Mensch tut. Im vergangenen Jahr haben die großen Plattformen Wege geöffnet, auf denen Shops in diesen Assistenten erscheinen können, und die Regeln haben sich schon mehr als einmal geändert. Dieser Artikel erklärt, wo die Dinge im Frühjahr 2026 stehen und was ein kleiner Shop in diesem Monat sinnvoll tun kann.

## Was Agentic Commerce bedeutet

Agentic Commerce ist Einkaufen, bei dem ein KI-Assistent einem Menschen einen Teil der Arbeit abnimmt. Er findet Produkte, vergleicht sie und beginnt in manchen Fällen den Kauf oder schließt ihn ab. „Agentic“ kommt von Agent: eine KI, die nicht nur Fragen beantwortet, sondern auch handeln kann. Was Agenten können und was nicht, habe ich in [KI-Agenten für kleine Unternehmen](/de/blog/ai-agents-for-small-business) beschrieben.

Ein hilfreiches Bild ist der Bote. Sie schicken jemanden mit einer Liste zum Einkaufen: eine wasserdichte Jacke, unter 150 $, Lieferung bis Freitag. Der Bote bewundert keine Schaufenster. Er liest Etiketten, fragt nach dem Preis, prüft den Bestand und geht nach nebenan, wenn ein Laden keine Antwort hat.

Es gibt drei Stufen, und sie sind unterschiedlich weit.

1. **Produktsuche.** Der Assistent empfiehlt Produkte und verlinkt auf sie.
2. **Übergabe.** Der Assistent schickt den Käufer zum Bezahlen in Ihren Checkout.
3. **Checkout im Assistenten.** Der Kauf wird direkt im Assistenten abgeschlossen.

## Der Stand im Frühjahr 2026

Drei Ankündigungen prägen das Bild. Alles in diesem Abschnitt ist der Stand zum Zeitpunkt des Schreibens, und diese Programme ändern sich schnell. Lesen Sie deshalb die Seiten der jeweiligen Plattform, bevor Sie handeln.

| Plattform | Was sie gesagt hat | Was das für einen kleinen Shop bedeutet |
| --- | --- | --- |
| OpenAI (ChatGPT) | März 2026: Schwerpunkt auf der Produktsuche, Händler behalten ihren eigenen Checkout | Der Verkauf findet weiterhin auf Ihrer Website statt |
| Shopify | März 2026: Agentic Storefronts für Händler geöffnet, Verwaltung im Adminbereich | Shopify-Shops werden von der Plattform angebunden |
| Google | Januar 2026: ein neues Protokoll und ein Checkout bei teilnahmeberechtigten Einträgen | Der Weg hinein führt über einen Merchant-Center-Feed |

**OpenAI.** Am 24. März 2026 schrieb OpenAI, die erste Version seines Checkouts im Chat, Instant Checkout, habe „nicht das Maß an Flexibilität geboten“, das man sich gewünscht hatte. Nach eigenen Angaben [lässt es Händler nun ihren eigenen Checkout nutzen](https://openai.com/index/powering-product-discovery-in-chatgpt/) und konzentriert sich selbst auf die Produktsuche; ihre Produktfeeds übermitteln die Händler über das Agentic Commerce Protocol von OpenAI.

**Shopify.** Am selben Tag kündigte Shopify an, dass [Millionen von Händlern an ChatGPT-Nutzer verkaufen können](https://www.shopify.com/news/agentic-commerce-momentum), und zwar über Agentic Storefronts, verwaltet im Shopify-Adminbereich und ohne zusätzliche Apps. Gefunden werden die Produkte über Shopify Catalog, der Kauf wird im eigenen Checkout des Händlers abgeschlossen, und laut Shopify fallen über die üblichen Zahlungsgebühren hinaus keine Transaktionsgebühren an. Als weitere Kanäle nennt die Ankündigung Microsoft Copilot, den AI Mode in der Google Suche und die Gemini-App.

**Google.** Im Januar 2026 hat Google [das Universal Commerce Protocol vorgestellt](https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/), entwickelt mit Shopify, Etsy, Wayfair, Target und Walmart, und einen Checkout bei teilnahmeberechtigten Produkteinträgen im AI Mode und in der Gemini-App angekündigt. Den Anfang machen teilnahmeberechtigte US-Händler, und rechtlich bleibt der Händler der Verkäufer.

![Stich eines geflochtenen Einkaufskorbs, unter dessen Deckel eine gefaltete Liste steckt](./1.webp)

Ein Protokoll ist hier ein vereinbartes Format, mit dem zwei Programme einander verstehen. Eines davon habe ich in [MCP in einfachen Worten](/de/blog/mcp-for-business-owners) erklärt.

So lese ich das alles: Die Produktsuche in Assistenten ist Realität, der Checkout in Assistenten ist noch nicht entschieden. Innerhalb weniger Monate ist einer der größten Anbieter von „Kaufen im Chat“ wieder in Richtung „Kaufen auf der Website des Händlers“ gerückt. Auf jedem Weg gleich bleibt der Ausgangspunkt: Produktdaten, die eine Maschine lesen kann.

## Produktdaten

Ein Assistent wählt nach Daten aus. Steht auf dem Etikett nicht, dass es die 500-ml-Flasche ist, lässt der Bote sie stehen.

Ich habe auf beiden großen Plattformen gearbeitet: Conversion-Optimierung und Content-Automatisierung für [GreekLife.Store](/de/work/greeklife) auf Shopify, Conversion-Optimierung und Analytics für [Grumpy Dad Co.](/de/work/grumpy-dad-co) auf WooCommerce. Die Arbeit am Katalog, um die es unten geht, ist auf beiden dieselbe.

- **Titel, die sagen, was das Ding ist.** Marke, Produktart und das wichtigste Merkmal: „Leinenschürze, marineblau, verstellbar“. Ein poetischer Name allein sagt einer Maschine nichts.
- **Beschreibungen, die die Fragen der Käufer beantworten.** Für wen es gedacht ist, woraus es besteht, Maße, Kompatibilität, Lieferumfang, Pflege.
- **Merkmale in Feldern.** Größe, Farbe, Material und Gewicht gehören in eigene Felder oder Varianten, damit Software danach filtern kann.
- **Kennungen.** Tragen Sie die Marke und die GTIN ein, die Nummer unter dem Strichcode, wo immer ein Produkt eine hat.
- **Ein klares Bild.** Mindestens ein Foto sollte das Produkt allein zeigen, ohne Requisiten, die seine Form verdecken.
- **Richtiger Preis und Bestand.** Ein falscher Preis ist schlimmer als ein fehlender, denn der Käufer merkt es im Checkout.

## Strukturierte Daten

Strukturierte Daten sind ein kleiner Codeblock auf der Produktseite. Er wiederholt die wichtigsten Fakten in einem Format, das Maschinen lesen, ohne raten zu müssen. Käufer sehen ihn nie.

Google dokumentiert genau, was es für [Händlereinträge](https://developers.google.com/search/docs/appearance/structured-data/merchant-listing) haben will: Pflicht sind der Produktname, ein Bild und ein Angebot mit Preis und Währung, empfohlen sind Marke, GTIN, Versanddetails, Rückgaberichtlinie, Sternebewertungen und Rezensionen. Die meisten Themes für Shopify und WooCommerce liefern die Grundlagen mit. Die Lücken liegen meist bei den empfohlenen Feldern.

![Stich eines mit Schnur verschnürten Papierpakets, an dem ein leerer Gepäckanhänger hängt](./2.webp)

Um zu sehen, was eine Seite heute angibt, fügen Sie die Adresse eines Produkts in den Rich Results Test von Google ein und vergleichen das Ergebnis mit dieser Liste. Zehn Minuten mit Ihren 3 Bestsellern zeigen, ob das Theme seine Arbeit macht.

Kein Assistent veröffentlicht sein vollständiges Rezept. Ich kann also nicht versprechen, dass ein bestimmtes Feld ein Produkt nach oben bringt. Strukturierte Daten sind trotzdem der günstigste Weg, Preis, Verfügbarkeit und Kennungen eindeutig anzugeben, und sie helfen auch in der gewöhnlichen Suche.

## Richtlinien, die eine Maschine lesen kann

Die zweite Frage des Boten, nach „Was kostet es?“, lautet: „Und wenn es nicht passt?“ Versand, Rückgabe und Garantie gehören auf einfache Textseiten mit Zahlen: die Kosten, die Lieferzeit je Land, die Rückgabefrist, wer die Rücksendung bezahlt.

Vermeiden Sie Richtlinien in Bildern oder PDF-Dateien, und vermeiden Sie vage Sätze wie „Rückgaben sind in den meisten Fällen möglich“. Wenn ein Mensch Ihnen eine E-Mail schreiben muss, um die Rückgabefrist zu erfahren, erfährt ein Assistent sie gar nicht.

Bei Shopify füllen Sie die Richtlinienseiten im Adminbereich aus. Auf jeder Plattform lassen sich dieselben Angaben in strukturierten Daten wiederholen; Googles Dokumentation behandelt dort auch Rückgabe- und Versandrichtlinien.

## Feeds, Bewertungen und Crawler

Ein Produktfeed ist eine Datei oder eine Verbindung, die jedes Produkt mit seinen Feldern auflistet und nach Zeitplan an eine Plattform geschickt wird. So gelangt Ihr Katalog in ein System, ohne dass dieses System Ihre Website selbst crawlen muss.

Bei Google geht der Feed ins Merchant Center, und Google hat erklärt, dort neue Attribute für das Einkaufen im Dialog zu ergänzen. Bei ChatGPT sind Shopify-Händler laut OpenAI bereits über Shopify Catalog abgedeckt. WooCommerce hat im Oktober 2025 erklärt, dass es [mit Stripe an der Unterstützung des Agentic Commerce Protocol arbeitet](https://developer.woocommerce.com/2025/10/03/ai-agentic-commerce-in-woocommerce/). Für einen Woo-Shop ist der Merchant-Center-Feed deshalb heute der praktische erste Schritt. Die weiteren Unterschiede zwischen den Plattformen stehen in meinem [Vergleich Shopify oder WooCommerce](/de/blog/shopify-vs-woocommerce).

Bewertungen zählen aus einem einfachen Grund: Wird ein Assistent gefragt, ob eine Jacke klein ausfällt, kann er nur aus dem antworten, was Käufer geschrieben haben. Lassen Sie echte Bewertungen als Text auf der Produktseite stehen, und erfinden Sie nie welche.

![Stich einer Ladenglocke aus Messing an einer gebogenen Feder über einer Tür](./3.webp)

Zuletzt: Prüfen Sie die Tür. Eine Datei namens robots.txt sagt Crawlern, was sie lesen dürfen. OpenAI [dokumentiert seine Crawler](https://developers.openai.com/api/docs/bots) getrennt: OAI-SearchBot ist für die Suche da, und Websites, die ihn ausschließen, erscheinen nicht in den Suchantworten von ChatGPT. GPTBot dagegen sammelt Trainingsdaten und lässt sich einzeln sperren. Eine pauschale Regel „alle KI-Bots sperren“, die ein Plugin oder eine Sicherheitseinstellung hinzugefügt hat, versteckt den Shop womöglich genau vor dem Assistenten, den Ihre Kunden nutzen.

## Eine Katalogprüfung mit erfundenen Zahlen

Nehmen Sie einen Shop mit 300 Produkten. Exportieren Sie den Katalog in eine Tabelle und prüfen Sie jedes Produkt anhand von fünf Prüfpunkten.

| Prüfpunkt | Produkte mit Mangel | Minuten je Produkt | Stunden |
| --- | --- | --- | --- |
| Titel nennt Produktart und wichtigstes Merkmal | 90 | 3 | 4,5 |
| Beschreibung beantwortet Größe, Material und Verwendung | 150 | 8 | 20 |
| Marke und GTIN eingetragen | 210 | 2 | 7 |
| Größe und Farbe als Merkmale gespeichert | 60 | 5 | 5 |
| Hauptbild zeigt das Produkt allein | 45 | 10 | 7,5 |
| **Gesamt** | | | **44** |

Bei 25 $ pro Stunde kosten 44 Stunden 1.100 $. Das ist zu viel für eine Woche in einem kleinen Team, also setzen Sie Prioritäten. Angenommen, 60 der 300 Produkte, ein Fünftel, bringen 70 Prozent des Umsatzes. Diese zuerst zu korrigieren, kostet etwa ein Fünftel der Zeit: 44 × 0,2 = 8,8 Stunden oder 220 $.

Das ist eine realistische erste Woche. Die übrigen 35 Stunden lassen sich auf die nächsten zwei Monate verteilen, und ein KI-Tool kann die Beschreibungen entwerfen, solange ein Mensch jede Angabe am echten Produkt prüft.

## Womit Sie warten sollten

Manche Arbeit bleibt besser liegen, bis der Boden nicht mehr schwankt.

- **Eine eigene Anbindung an ein Checkout-Protokoll.** Die Plattformen bauen diese Anbindungen für ihre Händler, und die Bedingungen haben sich innerhalb von Monaten geändert. Wenn Sie keine eigene Plattform betreiben, überlassen Sie das Ihrer.
- **Dienste, die eine Platzierung in einem Assistenten versprechen.** Kein Assistent veröffentlicht, wie er Produkte rankt, also kann niemand einen Platz garantieren.
- **Ein Redesign „für Agenten“.** Eine Seite, die für einen Menschen klar ist und saubere Daten enthält, ist für eine Maschine bereits lesbar.

Warten heißt nicht ignorieren. Lesen Sie einmal im Monat die Ankündigungen Ihrer Plattform, und schalten Sie einen neuen Kanal ein, sobald er in dem Adminbereich auftaucht, den Sie ohnehin nutzen.

## Was diese Checkliste nicht leisten kann

Saubere Daten sorgen dafür, dass ein Produkt gefunden werden kann. Sie sorgen nicht dafür, dass ein Assistent es empfiehlt. Darüber entscheiden weiterhin Preis, Lieferzeit und das, was Käufer sagen, so wie bei menschlichen Käufern auch.

![Stich eines Stapels kleiner Apothekerschubladen, eine davon herausgezogen](./4.webp)

Auch die Messbarkeit ist begrenzt. Bei manchen Bestellungen ist ein Assistent als Quelle angegeben, und viele Gespräche, die einen Kauf beeinflusst haben, hinterlassen keine Spur.

Auch der Standort zählt. Diese Programme sind in den USA gestartet. Ein Shop, der nur in Europa oder Kanada verkauft, merkt deshalb womöglich noch wenig davon.

## Eine Entscheidungsregel

Wenn eine Aufgabe die Produktseite auch für einen menschlichen Käufer besser macht, erledigen Sie sie jetzt. Wenn sie erst Sinn ergibt, sobald Agenten selbstständig kaufen, warten Sie, bis Ihre Plattform es liefert.

Nach dieser Regel sind Produktdaten, strukturierte Daten, Richtlinien, der Feed, Bewertungen und die Prüfung der robots.txt die Arbeit dieses Monats. Nichts davon ist verloren, wenn die Assistenten länger brauchen als erwartet, denn dieselben Daten speisen Google Shopping und die gewöhnliche Suche.

## Häufige Fragen

### Was ist Agentic Commerce?

Es ist Einkaufen, bei dem ein KI-Assistent für einen Menschen Produkte findet, vergleicht und manchmal kauft. Zum Zeitpunkt des Schreibens geht es dabei meist um die Produktsuche: Der Assistent empfiehlt, und der Käufer zahlt auf der Website des Shops.

### Kann ChatGPT Produkte in meinem Shop kaufen?

Zum Zeitpunkt des Schreibens empfiehlt ChatGPT Produkte, und OpenAI hat erklärt, dass Händler ihren eigenen Checkout nutzen. Der Käufer wird also zum Bezahlen an Ihre Website übergeben. Prüfen Sie die aktuellen Seiten von OpenAI, denn das hat sich schon einmal geändert.

### Muss ich meinen Shopify-Shop für KI-Shopping umbauen?

Laut der Ankündigung von Shopify vom März 2026 werden Händler über Agentic Storefronts im Adminbereich angebunden, ohne zusätzliche Apps. Was bleibt, ist Ihr Teil: korrekte Produktdaten, vollständige Richtlinien und echte Bewertungen.

### Helfen strukturierte Daten KI-Assistenten, meine Produkte zu finden?

Wie sehr, kann außerhalb der Assistenten niemand sagen. Google dokumentiert und nutzt sie, sie machen Preis und Bestand eindeutig, und sie kosten wenig. Ich würde es also tun.

Beginnen Sie mit den 20 Produkten, die sich am besten verkaufen, und prüfen Sie sie anhand der fünf Prüfpunkte. Wenn Sie lieber erst darüber sprechen möchten: Ein Strategiegespräch finden Sie auf [der Leistungsseite](/de/services).
