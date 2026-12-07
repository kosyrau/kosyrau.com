---
title: "SEO für die KI-Suche: von AI Mode und ChatGPT zitiert werden"
description: "Wie KI-Antworten ihre Quellen wählen, was eine kleine Firmenwebsite dafür tun kann, wie Sie es messen und was sinkende Klicks für Sie bedeuten."
date: 2026-06-05
tags: [SEO, Marketing]
keywords: ["SEO für KI-Suche", "Generative Engine Optimization", "Google KI-Modus SEO", "von ChatGPT zitiert werden", "AI Overviews optimieren", "GEO vs. SEO"]
cover: ./cover.webp
coverAlt: "Stich eines Bibliothekslesesaals mit hohen Regalen und einem Bibliothekar, der ein einzelnes Buch trägt"
---

Immer mehr Suchen enden in einer KI-Antwort, die eine Handvoll Quellen nennt und allen anderen weniger Besucher schickt. Dieser Artikel erklärt, wie solche Antworten ihre Quellen auswählen und was eine kleine Firmenwebsite tun kann, um dazuzugehören. Es geht auch um die Tricks, die nicht funktionieren, und darum, was in beiden Fällen mit Ihren Klicks passiert.

## Wie eine KI-Antwort ihre Quellen auswählt

Eine KI-Antwort entsteht in 2 Schritten. Zuerst sucht das System: Es schickt Ihre Frage und mehrere verwandte Fragen an einen Index von Webseiten. Dann liest ein Sprachmodell die gefundenen Seiten und schreibt eine Antwort mit Links zu einigen davon.

Der zweite Schritt bekommt die Aufmerksamkeit, aber der erste entscheidet, wer überhaupt im Raum ist. Ingenieure nennen ihn Retrieval, und den Mechanismus erkläre ich in [RAG, Fine-Tuning oder ein langer Prompt](/de/blog/rag-vs-fine-tuning). Hier genügt eine Folge daraus: Eine Seite, die der Suchschritt nie findet, kann nicht zitiert werden, egal wie gut sie geschrieben ist.

Google beschreibt denselben Aufbau in seinem [Leitfaden zu KI-Funktionen für Website-Betreiber](https://developers.google.com/search/docs/appearance/ai-features). AI Overviews und AI Mode greifen auf denselben Index und dieselben Ranking-Systeme zurück wie die gewöhnliche Suche. Eine Seite muss indexiert sein und ein Snippet anzeigen dürfen, und Google sagt, dass darüber hinaus keine besondere Datei und kein besonderes Markup nötig ist.

Der Leitfaden nennt auch eine Technik namens Query Fan-out: Das System zerlegt eine Frage in mehrere engere Suchen und sammelt für jede die Ergebnisse. Fragen Sie nach dem Austausch eines Heizkessels, dann schlägt es Preise, Einbauzeit und Lautstärke womöglich einzeln nach. Jede enge Suche ist eine Tür, durch die eine kleine Website hereinkommen kann.

ChatGPT folgt demselben Muster mit einem eigenen Crawler, einem Programm, das Seiten besucht und ihren Text in einen Index kopiert. OpenAI [dokumentiert einen Crawler namens OAI-SearchBot](https://developers.openai.com/api/docs/bots), der die Suchantworten von ChatGPT speist und getrennt ist von dem, der Trainingsdaten sammelt.

## Seiten, die eine Frage gut beantworten

Fan-out belohnt eine Seite, die eine Frage vollständig klärt. Eine Seite, die 12 Themen streift, verliert gegen 12 Seiten, die jeweils die Arbeit zu Ende bringen.

Beginnen Sie mit Fragen, die Ihre Kunden wirklich stellen. Die Quellen liegen schon im Unternehmen: das Vertriebspostfach, Gesprächsnotizen, die Fragen, die Leute vor der Unterschrift stellen, und die Liste der Suchanfragen in der Google Search Console.

![Stich eines aufgeschlagenen Nachschlagewerks auf einem hölzernen Lesepult mit Lesebändchen](./1.webp)

Bauen Sie dann jede Seite so, dass ein Modell und ein eiliger Mensch dasselbe daraus mitnehmen:

1. Setzen Sie die Antwort in die ersten 2 Sätze unter der Überschrift, in einfachen Worten.
2. Lassen Sie die Einzelheiten folgen: die Zahlen, die Bedingungen, die Ausnahmen.
3. Verwenden Sie eine Überschrift pro Teilfrage, so formuliert, wie ein Kunde sie aussprechen würde.
4. Setzen Sie Vergleiche in eine Tabelle und Schritte in eine nummerierte Liste.
5. Zeigen Sie, wer die Seite geschrieben hat und wann sie zuletzt geprüft wurde.

Das ist gewöhnliches gutes Schreiben, und genau darum geht es. Ein Modell übernimmt meist die Textstelle, die die Frage am direktesten beantwortet. Steht Ihre Antwort unter 3 Absätzen Einleitung, wird stattdessen der erste Satz eines Wettbewerbers zitiert.

## Etwas, das nur Sie veröffentlichen können

Mit einer klaren Antwort kommen Sie in die Auswahl. Zitiert werden Sie, wenn eine Tatsache von Ihnen stammt, denn ein Modell, das eine Zahl wiederholt, muss auf irgendetwas verweisen können.

Ein kleines Unternehmen hat mehr eigenes Material, als es denkt:

- Ihre eigenen Preisspannen, mit dem, was einen Auftrag vom unteren ans obere Ende bringt.
- Zahlen aus Ihrer eigenen Arbeit: wie lange ein typischer Auftrag dauert, was am häufigsten ausfällt, was ein Kunde vorbereiten sollte.
- Ihre eigene Methode: eine Checkliste, eine Formel oder eine Auslegungsregel, die Sie wirklich benutzen.
- Ein Werkzeug: ein Rechner oder ein kurzes Quiz, das eine Antwort liefert.

Diese Website macht es genauso. Die [Amortisationsformel](/de/blog/automation-payback) ist eine Methode, die ich mit ihren 4 Eingaben und ihren Grenzen veröffentlicht habe, und im Lab gibt es einen Rechner, der sie ausführt. Ob eine KI-Antwort sie zitiert, liegt nicht bei mir. Bei mir liegt, dass die Seite existiert, die Methode klar benennt und meinen Namen trägt.

## Crawlbare Seiten und strukturierte Daten

Nichts davon zählt, wenn ein Crawler die Seite nicht lesen kann. Vier Prüfungen decken die meisten kleinen Websites ab.

| Prüfung | Worauf Sie achten | Wo Sie nachsehen |
|---|---|---|
| Die Seite ist indexiert | Kein noindex-Tag, keine Login-Sperre, in der Sitemap aufgeführt | URL-Prüfung in der Search Console |
| Der Text steht im HTML | Die Antwort ist lesbar, wenn JavaScript ausgeschaltet ist | Der Seitenquelltext in Ihrem Browser |
| Crawler sind zugelassen | robots.txt sperrt weder Googlebot noch OAI-SearchBot | ihre-website.com/robots.txt |
| Strukturierte Daten passen zur Seite | Firmenname, Adresse, Leistungen und Preise wiederholen, was ein Besucher lesen kann | Rich Results Test von Google |

Strukturierte Daten sind ein Block von Etiketten im Code der Seite, der einer Maschine sagt, was jede Angabe ist: Das ist der Firmenname, das ist der Preis, das sind die Öffnungszeiten. Laut Googles Leitfaden sind sie für KI-Funktionen nicht erforderlich. Ich würde sie trotzdem einbauen, weil sie das Raten bei den Grundangaben beenden, und zum sichtbaren Text müssen sie ohnehin passen.

![Stich eines hölzernen Karteischranks mit einer weit herausgezogenen langen Schublade](./2.webp)

Die zweite Prüfung verdient einen Satz mehr. Manche Websites setzen die Seite erst im Browser des Besuchers mit JavaScript zusammen, und ein Crawler, der das Skript nicht ausführt, sieht eine leere Hülle. Diese Website ist mit Astro gebaut und ihre Seiten sind vorab erzeugt, der vollständige Text steht also in der Datei, die ein Crawler herunterlädt.

Eine Entscheidung liegt bei Ihnen. OpenAI führt getrennte Crawler für die Suche und für das Training auf, Sie können also in der robots.txt den ersten zulassen und den zweiten ablehnen. Laut der Dokumentation dauert es etwa 24 Stunden, bis eine Änderung greift.

## Erwähnungen außerhalb Ihrer eigenen Website

Der Suchschritt endet nicht bei Ihren eigenen Seiten. Bewertungen, Verzeichniseinträge, die Partnerseite eines Lieferanten, ein Artikel in der Lokalzeitung und die Mitgliederliste eines Fachverbands beschreiben Sie alle in den Worten von jemand anderem, und eine Antwort über Sie kann aus jeder dieser Quellen schöpfen.

Drei Dinge lohnen sich:

- Halten Sie Name, Adresse, Telefonnummer und Leistungsliste überall identisch, angefangen bei Ihrem Google Unternehmensprofil.
- Verdienen Sie Erwähnungen, die es auch ohne SEO gäbe: ein Vortrag, ein Auftrag, über den ein Lieferant berichtet, eine Antwort in einem Fachforum unter Ihrem echten Namen.
- Bitten Sie Kunden auf dem normalen Weg um Bewertungen und antworten Sie darauf.

Gekaufte Erwähnungen sind etwas anderes. Sie sind eng verwandt mit bezahlten Links, die Googles [Spam-Richtlinien](https://developers.google.com/search/docs/essentials/spam-policies) seit Jahren als Manipulation behandeln.

## Was Sie messen sollten

Die Messung ist der schwache Teil dieses Themas, und es ist besser, das von Anfang an zu wissen.

Die Google Search Console hat Auftritte in AI Overviews und AI Mode bisher in ihren normalen Leistungsdaten mitgezählt, ohne sie zu trennen. Am 3. Juni 2026 hat Google [eigene Berichte für generative KI angekündigt](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports), die Impressionen in diesen Funktionen nach Seite, Land und Datum zeigen. Sie werden zuerst für einen Teil der Websites freigeschaltet, Ihre Property hat sie also vielleicht noch nicht.

Die Bing Webmaster Tools haben einen [Bericht „AI Performance“](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview), seit Februar 2026 in der öffentlichen Vorschau. Er zählt, wie oft Ihre Seiten in Copilot und in den KI-Zusammenfassungen von Bing zitiert werden. Er meldet Zitate, keine Klicks.

Bei ChatGPT ist die verlässliche Zahl die der Besuche, die es schickt. ChatGPT versieht seine Links mit utm_source=chatgpt.com, sie erscheinen in Ihrer Webanalyse also als eigene Quelle.

Vor diesem Hintergrund würde ich einmal im Monat 4 Zahlen verfolgen:

1. **Zitierquote.** Führen Sie eine feste Liste mit 20 Kundenfragen. Stellen Sie jede in AI Mode und in ChatGPT und notieren Sie, ob Ihre Website unter den Quellen ist.
2. **Impressionen in KI-Funktionen**, wo der Bericht verfügbar ist.
3. **Besuche aus KI-Quellen** in Ihrer Webanalyse.
4. **Anfragen nach Quelle.** Ergänzen Sie das Formular um die Frage „Wie haben Sie von uns erfahren?“, mit „über einen KI-Assistenten“ als einer der Antworten.

Die vierte Zahl ist die, die die Rechnungen bezahlt.

![Stich eines Pegelpfahls im flachen Wasser mit einem Ruderboot](./3.webp)

Wie Sie eine Anfrage vom ersten Klick bis zum Verkauf verfolgen, steht in [Der Weg eines Leads](/de/blog/lead-path-click-to-crm).

## Ein Beispiel mit erfundenen Zahlen

Nehmen Sie ein erfundenes Unternehmen, das Wärmepumpen einbaut, mit 12 Mitarbeitern und einer Website mit 30 Seiten. Jede Zahl unten ist erfunden, um die Rechnung zu zeigen.

Der Inhaber schreibt 20 Kundenfragen auf und testet jede in AI Mode und in ChatGPT: 40 Antworten. Das Unternehmen wird in 4 davon zitiert: 4 ÷ 40 = 10 %.

In 3 Monaten schreibt das Team 8 Seiten so um, dass die Antwort vorn steht, veröffentlicht eine Preistabelle aus eigenen Aufträgen und entfernt eine robots.txt-Regel, die einen Crawler ausgesperrt hat. Derselbe Test findet jetzt 14 Zitate: 14 ÷ 40 = 35 %.

Die Search Console erzählt eine weniger erfreuliche Geschichte. Die Klicks von Google fallen von 1.500 im Monat auf 1.275, ein Rückgang um 225 oder 15 Prozent.

Die Zahl der Anfragen entscheidet. Vorher schickten 2 Prozent der Besucher eine Anfrage: 1.500 × 0,02 = 30 im Monat. Nachher sind es weniger Besucher, aber besser informierte, und 2,6 Prozent fragen an: 1.275 × 0,026 = 33 im Monat.

Die Besuche gingen zurück, und die Anfragen stiegen um 3. In einem echten Unternehmen könnte diese letzte Zeile genauso gut gleich bleiben oder niedriger ausfallen, und deshalb zählen Sie Anfragen und nicht Klicks.

## Was nicht funktioniert und was sich so nicht beheben lässt

Jede Veränderung in der Suche bringt einen Markt für Abkürzungen hervor. Für diese hier würde ich nicht bezahlen.

- **Versteckter Text.** Weißer Text auf weißem Grund oder im Code versteckte Anweisungen an das Modell: Das ist der älteste Trick überhaupt. Googles Spam-Richtlinien nennen versteckten Text ausdrücklich, und eine Seite, die damit erwischt wird, kann auch ihren Platz in den gewöhnlichen Ergebnissen verlieren.
- **Seiten zu Hunderten.** Für jede Variante einer Frage eine Seite zu erzeugen, jede mit derselben dünnen Antwort, nennt Google Missbrauch von skalierten Inhalten.
- **Eine besondere Datei für KI.** Googles Leitfaden sagt, dass keine neue maschinenlesbare Datei nötig ist, um in den KI-Funktionen zu erscheinen.
- **Garantierte Zitate.** Niemand außerhalb dieser Unternehmen steuert, welche Quellen eine Antwort zeigt, und dieselbe Frage kann eine Stunde später andere Quellen liefern.

Die meisten davon folgen einem Muster. Der Trick zielt auf die Maschine, während die Systeme darauf ausgelegt sind, Seiten zu belohnen, die für Menschen geschrieben wurden.

![Stich eines umgedrehten Zylinders eines Zauberkünstlers neben weißen Handschuhen und einem Zauberstab](./4.webp)

Es gibt auch etwas, das ehrliche Arbeit nicht beheben kann. Zitiert zu werden bringt die Klicks nicht zurück, die KI-Antworten wegnehmen. In einer [Studie des Pew Research Center](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) zum Surfverhalten von 900 Erwachsenen in den USA im März 2025 klickten die Nutzer bei 8 Prozent der Besuche einer Ergebnisseite mit KI-Zusammenfassung auf ein Suchergebnis, gegenüber 15 Prozent ohne. Auf einen Link in der Zusammenfassung klickten sie bei 1 Prozent der Besuche.

Das ist eine Studie in einem Land, nehmen Sie sie also als Richtung, nicht als Prognose für Ihre Website.

Am meisten verlieren werden nach meiner Erwartung die Seiten, die eine einfache Frage beantwortet haben und sonst nichts: eine Definition, eine Öffnungszeit, eine Umrechnungstabelle. Bestehen werden die Seiten, die ein Mensch weiterhin besuchen muss: ein Preis für den eigenen Fall, eine Buchung, ein Rechner, ein Portfolio.

Das Ziel verschiebt sich also. Es kommen weniger Besuche an, und ein Teil dieser Besucher hat schon eine Zusammenfassung gelesen, in der Sie genannt wurden.

## Eine Entscheidungsregel

Machen Sie diese Arbeit, wenn Kunden sich informieren, bevor sie bei Ihnen kaufen, wenn Sie Material haben, das sonst niemand veröffentlichen kann, und wenn Sie Anfragen nach Quelle zählen können. Ein Nachmittag pro Woche über 3 Monate ist ein vernünftiges erstes Budget.

Verschieben Sie sie, wenn Ihre Website noch nicht sauber gecrawlt werden kann oder wenn niemand festhält, woher Anfragen kommen. Beheben Sie das zuerst, denn es zahlt sich auch in der gewöhnlichen Suche aus.

Seien Sie vorsichtig bei jedem separaten „KI-SEO“-Paket, das nicht bei Ihren Seiten und Ihrer Messung anfängt. Googles eigener Leitfaden sagt, dass die üblichen SEO-Praktiken weiter gelten.

## Häufige Fragen

### Unterscheidet sich SEO für die KI-Suche von normalem SEO?

Größtenteils nicht. Bei Google speisen derselbe Index und dieselben Qualitätssignale beides, eine crawlbare Website mit klaren, eigenständigen Seiten ist also für beides die Grundlage. Der Unterschied liegt in der Gewichtung: die Antwort zuerst schreiben, eigene Fakten liefern und neben Klicks auch Zitate zählen.

### Brauche ich eine llms.txt-Datei?

Für Google nicht. Der Leitfaden sagt, dass keine besondere KI-Datei nötig ist, um in AI Overviews oder AI Mode zu erscheinen. Eine anzulegen schadet nicht, aber ich würde diese Stunde in eine Seite stecken, die eine Kundenfrage beantwortet.

### Wie prüfe ich, ob ChatGPT mein Unternehmen erwähnt?

Stellen Sie ihm in einem neuen Chat die Fragen, die Ihre Kunden stellen, und notieren Sie die Quellen, die es auflistet. Wiederholen Sie das jeden Monat mit derselben Liste, denn die Antworten schwanken von einem Durchlauf zum nächsten. Suchen Sie in Ihrer Webanalyse nach Besuchen mit chatgpt.com als Quelle.

Beginnen Sie mit 20 Fragen und einem Nachmittag zum Testen: Das kostet nichts und zeigt, wo Sie stehen. Wenn Sie den ganzen Weg von der Suche bis zum Verkauf verbunden und gemessen haben möchten, deckt das [Growth System](/de/services) genau das ab.
