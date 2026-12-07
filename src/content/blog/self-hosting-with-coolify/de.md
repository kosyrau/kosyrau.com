---
title: "Self-Hosting mit Coolify: Produktiv-Apps auf einem Mietserver"
description: "Was Coolify macht, wie Sie einen Mietserver mit Deploy per Push, Volumes und Backups einrichten und wann eine Managed-Plattform der bessere Kauf ist."
date: 2026-11-06
tags: [Entwicklung, Tools]
keywords: ["Coolify", "Self-Hosting mit Coolify", "Coolify oder Vercel", "selbst gehostete PaaS", "Docker-App auf VPS deployen", "Heroku-Alternative"]
cover: ./cover.webp
coverAlt: "Stich einer Wassermühle an einem Fluss mit einer Gestalt am Schleusentor"
---

Jede App, die Sie starten, muss irgendwo laufen. Meist haben Sie die Wahl zwischen einer Managed-Plattform, die jede App einzeln abrechnet, und einem nackten Server, der von Ihnen erwartet, Systemadministrator zu sein. Coolify liegt zwischen beiden, und dieser Artikel erklärt, was es tut, wie ich einen Mietserver für den Produktivbetrieb einrichten würde, was das kostet und wann Sie es lassen sollten.

## Was Coolify ist

[Coolify](https://coolify.io/docs/get-started/introduction) beschreibt sich selbst als quelloffene, selbst hostbare Plattform zum Deployen und Verwalten von Anwendungen, Datenbanken und Diensten. Einfach gesagt ist es eine Verwaltungsoberfläche, die Sie auf einem gemieteten Server installieren und die die Routinearbeit erledigt, die sonst ein Hosting-Anbieter für Sie machen würde.

Ein Server ist hier ein Computer in einem Rechenzentrum, den Sie monatsweise mieten. Für sich genommen ist er eine leere Maschine mit einer Kommandozeile. Coolify gibt ihm ein Dashboard im Browser, in dem Sie ein Code-Repository verbinden, auf Deploy klicken und eine funktionierende Website mit HTTPS bekommen, dem Schloss in der Adresszeile.

Mein Bild dafür ist ein gemietetes Gebäude. Eine Managed-Plattform ist ein Büro mit Vollservice: Alles wird für Sie erledigt, und der Preis gilt pro Schreibtisch. Ein nackter Server ist eine leere Einheit mit einem Schlüsselbund. Coolify ist ein Hausmeister, den Sie in die leere Einheit setzen, einer, der weiß, wie man Mieter hereinlässt, die Schlösser wechselt und dafür sorgt, dass das Licht brennt.

Zwei Details zählen für einen Inhaber. Coolify ist kostenlos, wenn Sie es selbst hosten, Sie zahlen also nur den Server. Und Ihre Apps sind nicht darauf angewiesen, um erreichbar zu bleiben: Laut Dokumentation läuft das, was Sie deployt haben, weiter, auch wenn das Coolify-Dashboard ausfällt.

## Was es ersetzt

Coolifys eigene Website stellt es als Alternative zu Vercel, Heroku, Netlify und Railway vor. Das sind Managed-Plattformen: Sie übergeben ihnen Ihren Code, sie betreiben ihn, und Sie sehen nie einen Server.

Managed-Plattformen sind gute Produkte. Der Einstieg geht schnell, und sie übernehmen die Nachtschichten. Der Preis dafür ist eine Rechnung, die mit jeder App, jeder Datenbank und jedem zusätzlichen Nutzerplatz wächst.

Coolify ersetzt die Plattformschicht und lässt den Server bei Ihnen. Es übernimmt diese Aufgaben:

- Ihre App aus dem Code im Repository bauen;
- eine neue Version live schalten, ohne dass sich jemand auf dem Server anmeldet;
- HTTPS-Zertifikate ausstellen und erneuern;
- jede Domain zur richtigen App leiten;
- Einstellungen und Geheimnisse wie API-Schlüssel speichern;
- Logs und den Verlauf der Deployments anzeigen;
- Datenbanken betreiben und ihre Backups planen.

Es ersetzt nicht den Menschen, der entscheidet, was zu tun ist, wenn die Festplatte voll ist. Dieser Teil bleibt bei Ihnen, und ich komme weiter unten darauf zurück.

![Stich eines Rings mit eisernen Schlüsseln an einem Haken neben einem Vorhängeschloss](./1.webp)

Diese Website wird so deployt. Der Code liegt auf GitHub, Coolify baut ihn aus einem Dockerfile, Cloudflare steht davor, und jeder Push auf den Hauptzweig schaltet eine neue Version live.

## Der Aufbau, Stück für Stück

Ein Produktiv-Setup auf einem Server hat sieben Teile. Keiner davon ist exotisch, und jeder beantwortet eine einfache Frage.

1. **Ein Server.** Mieten Sie einen Linux-Server bei einem beliebigen Anbieter. Die [Installationsanleitung](https://coolify.io/docs/get-started/installation) nennt als Minimum 2 CPU-Kerne, 2 GB Arbeitsspeicher und 10 GB freien Speicherplatz, und sie warnt, die Ressourcen im Blick zu behalten, wenn Apps auf derselben Maschine gebaut werden. Ich würde mehr als das Minimum nehmen, weil sich die Builds und die laufenden Apps den Server teilen.
2. **Coolify selbst.** Die Installation ist ein einziges Skript, das Sie auf dem Server ausführen. Wenn es fertig ist, öffnen Sie das Dashboard im Browser und legen das Admin-Konto an. Tun Sie das sofort: Die Anleitung warnt, dass Admin wird, wer die Registrierungsseite als Erster erreicht.
3. **Eine Domain.** Richten Sie Ihre Domain mit einem DNS-Eintrag auf den Server. DNS ist das Adressbuch des Internets: Es sagt Browsern, welche Maschine für Ihren Namen antwortet.
4. **Cloudflare davor.** Mit einem Eintrag im Proxy-Modus [steht Cloudflare zwischen Ihren Besuchern und Ihrem Server](https://developers.cloudflare.com/dns/proxy-status/) und antwortet mit eigenen Adressen anstelle Ihrer. Statische Dateien können nah am Besucher zwischengespeichert werden, und eine Flut unsinniger Anfragen trifft zuerst auf Cloudflare. Wählen Sie die Einstellung, die auch die Strecke zwischen Cloudflare und Ihrem Server verschlüsselt und prüft.
5. **Ein Docker-Build.** Ein Container ist eine versiegelte Kiste, die Ihre App und alles enthält, was sie zum Laufen braucht. Ein Dockerfile ist das Rezept für diese Kiste und liegt im Repository neben dem Code. Coolify kann aus einem Git-Repository, einem Dockerfile, einer Docker-Compose-Datei oder einem fertigen Image deployen. Ein Dockerfile ist mein Standard, weil dasselbe Rezept auf einem Laptop und auf dem Server dieselbe Kiste ergibt.
6. **Deploy per Push.** Verbinden Sie das Repository über Coolifys GitHub-Integration und schalten Sie das automatische Deployment ein. Von da an startet jeder Push einer Änderung auf den Hauptzweig einen Build und ersetzt die laufende Version. Niemand meldet sich für ein Release auf dem Server an.
7. **Volumes und Backups.** Das ist der Teil, den viele überspringen, deshalb bekommt er einen eigenen Abschnitt.

Die ersten sechs Schritte sind Routinearbeit für einen Entwickler. Am siebten unterscheidet sich ein Produktiv-Setup von einer Demo.

![Stich eines steinernen Torhauses mit hochgezogenem Fallgitter und einer hängenden Laterne](./2.webp)

Eine Gewohnheit hilft vom ersten Tag an: Halten Sie schriftlich fest, was es gibt, also den Server, die Domains, die Apps, die Geheimnisse und die Backups. Wenn eine App als [ein MVP in sechs bis zwölf Wochen](/de/blog/mvp-in-twelve-weeks) beginnt, gehört diese Seite mit Notizen zum Umfang.

## Volumes und Backups

Hier ist die Falle. Jedes Deployment wirft den alten Container weg und startet einen frischen. Coolifys [Seite zu persistentem Speicher](https://coolify.io/docs/knowledge-base/persistent-storage) sagt es direkt: Daten, die nur in das eigene Dateisystem des Containers geschrieben werden, verschwinden, wenn dieser Container entfernt wird.

Alles, was Ihre App sich merken muss, muss also außerhalb der Kiste liegen. Ein Volume ist ein Ordner auf dem Server, der an den Container angehängt ist und bestehen bleibt, wenn der Container ersetzt wird. Hochgeladene Dateien gehören dorthin, eine dateibasierte Datenbank ebenso.

Das CRM dieser Website hält seine Daten in SQLite, einer Datenbank, die als eine einzige Datei gespeichert ist. Eine solche Datei gehört auf ein Volume. Ohne Volume würde das erste Deployment nach dem ersten Lead die Pipeline löschen.

Ein Volume schützt Sie vor einem erneuten Deployment. Es schützt Sie nicht vor einer kaputten Festplatte, einem gelöschten Server oder Ihrem eigenen Fehler. Dieselbe Dokumentationsseite hat eine Überschrift, die besagt, dass persistenter Speicher kein Backup ist, und sie rät, mindestens ein Backup außerhalb des Deployment-Servers aufzubewahren und zu testen, wie Sie es wiederherstellen.

Meine Checkliste für die Datenseite:

- jeder Ordner, in den die App schreibt, liegt auf einem Volume, und es gibt eine Liste davon;
- jede Datenbank hat ein geplantes Backup, mindestens täglich;
- eine Kopie jedes Backups verlässt den Server und geht in einen Speicher bei einem anderen Anbieter;
- die Server-Snapshots des Hosting-Anbieters sind als zweites Sicherheitsnetz eingeschaltet;
- einmal im Quartal stellt jemand ein Backup auf einer Testmaschine wieder her und öffnet die App.

Die letzte Zeile ist die, die zählt. Ein Backup, das Sie nie wiederhergestellt haben, ist eine Hoffnung.

## Die Kosten im Vergleich zu einer Managed-Plattform

Die Lizenz kostet nichts. Auf der [Preisseite](https://coolify.io/pricing) ist das selbst gehostete Coolify zum Zeitpunkt des Schreibens als für immer kostenlos geführt. Es gibt außerdem eine kostenpflichtige Coolify Cloud, bei der das Coolify-Team das Dashboard hostet und Sie weiterhin Ihre eigenen Server mitbringen: 5 $ im Monat für bis zu 2 verbundene Server und 3 $ im Monat für jeden weiteren, zum Zeitpunkt des Schreibens.

Managed-Plattformen rechnen anders. Als ein Anhaltspunkt: [Vercel führt seinen Pro-Tarif](https://vercel.com/pricing) zum Zeitpunkt des Schreibens mit 20 $ im Monat pro Entwicklerplatz, die Nutzung kommt obendrauf. Andere Plattformen rechnen pro App, pro Datenbank oder pro Recheneinheit ab. Prüfen Sie die aktuellen Preislisten, denn sie ändern sich oft.

![Stich eines hölzernen Abakus, daneben ein lederner Münzbeutel](./3.webp)

Ein fairer Vergleich hat eine Zeile, die Preisseiten weglassen, und diese Zeile ist Ihre Zeit. Ich behandle sie genauso wie in [Was KI-Automatisierung wirklich kostet](/de/blog/ai-automation-costs): Der Aufbau ist eine Rechnung, der Betrieb eine zweite und die Wartung die dritte.

| Kostenposten | Managed-Plattform | Ein Server mit Coolify |
| --- | --- | --- |
| Plattformgebühr | Pro App, pro Nutzerplatz oder nach Verbrauch | 0 $ bei Self-Hosting |
| Server | Enthalten | Feste Monatsmiete |
| Backups | Oft enthalten oder als Zusatz | Speicher, den Sie bezahlen und einrichten |
| Updates und Sicherheitspatches | Aufgabe der Plattform | Ihre Aufgabe |
| Ein Ausfall in der Nacht | Aufgabe der Plattform | Ihre Aufgabe, oder niemandes |
| Kosten einer zehnten App | Etwa das Zehnfache der ersten | Nahe null, bis der Server voll ist |

## Ein Beispiel mit erfundenen Zahlen

Nehmen Sie eine Managed-Plattform, die 25 $ im Monat pro App und 15 $ im Monat pro Datenbank berechnet. Nehmen Sie einen Mietserver für 40 $ im Monat, Backup-Speicher für 5 $ im Monat und 2 Stunden Aufmerksamkeit eines Entwicklers im Monat zu 60 $ pro Stunde.

Die selbst gehostete Seite ist fix: 40 $ + 5 $ + 2 × 60 $ = 165 $ im Monat.

Ein Unternehmen mit 2 Apps und 1 Datenbank zahlt der Plattform 2 × 25 $ + 15 $ = 65 $ im Monat. Self-Hosting würde 100 $ im Monat mehr kosten, rein nach Geld verliert es also.

Ein Unternehmen mit 8 Apps und 4 Datenbanken zahlt der Plattform 8 × 25 $ + 4 × 15 $ = 260 $ im Monat. Self-Hosting spart 260 $ − 165 $ = 95 $ im Monat, das sind 1.140 $ im Jahr, und der Abstand wächst mit jeder neuen App.

Ohne die 2 Stunden Aufmerksamkeit sieht der Server nach 45 $ im Monat aus und gewinnt beide Fälle. Viele Vergleiche werden so gemacht, und deshalb führen sie in die Irre. Irgendjemand verbringt diese Stunden, auch wenn sie niemand in Rechnung stellt.

## Was beim Self-Hosting bei Ihnen bleibt

Ein Server ist ein einzelner Ausfallpunkt. Fällt die Maschine aus, fällt alles darauf gemeinsam aus. Eine Managed-Plattform betreibt Ihre App meist auf mehr als einer Maschine, und ein einzelner Mietserver kann das nicht.

Die Updates sind Ihre Sache. Das Betriebssystem, Docker und Coolify selbst brauchen Patches, und ein ungepatchter Server im öffentlichen Internet bleibt nicht lange unbemerkt. Das Dashboard ist außerdem eine einzige Tür zu jeder App, die Sie betreiben, es braucht also ein starkes Passwort und sollte von außen so wenig wie möglich erreichbar sein.

Ein Müller im 19. Jahrhundert besaß das Wasserrad, und damit gehörte ihm auch jede Reparatur des Wasserrads. Self-Hosting ist derselbe Tausch. Sie zahlen keine Miete mehr für die Maschinerie und sind von nun an derjenige, der gerufen wird, wenn sie stehen bleibt.

![Stich einer Ölkanne und eines Schraubenschlüssels, an ein eisernes Zahnrad gelehnt](./4.webp)

Coolify klärt auch keine Rechtsfragen für Sie. Wenn Sie Daten halten, die unter besondere Regeln fallen, etwa Gesundheitsdaten oder Zahlungskartennummern, kommt es darauf an, wo und wie sie gehostet werden. Prüfen Sie die aktuellen Regeln oder fragen Sie einen Fachmann, bevor Sie sie auf einen Server umziehen, den Sie selbst verwalten.

## Eine Regel für die Wahl

Hosten Sie selbst mit Coolify, wenn alle vier Punkte zutreffen:

- Sie betreiben 5 oder mehr Apps oder rechnen binnen eines Jahres damit;
- jemand kann dem Server 1 bis 2 Stunden im Monat geben und ist erreichbar, wenn etwas kaputtgeht;
- eine Stunde Ausfall ist ein Ärgernis und kein Verlust, den Sie in Tausenden von Dollar beziffern können;
- die Daten unterliegen keinen besonderen Hosting-Regeln.

Bleiben Sie auf einer Managed-Plattform, wenn Sie eine oder zwei Apps haben, wenn niemand mit technischem Know-how in Reichweite ist oder wenn jede Minute Ausfall einen Preis hat. Die Plattformgebühr ist dann die günstigste Versicherung, die Sie kaufen können. Es ist dieselbe Überlegung wie bei [der Entscheidung, Software zu bauen oder zu kaufen](/de/blog/build-or-buy-software): Besitzen Sie etwas nur dann, wenn der Besitz Ihnen etwas gibt, das die Miete nicht gibt.

## Häufige Fragen

### Ist Coolify wirklich kostenlos?

Die selbst gehostete Version ist kostenlos und quelloffen. Sie zahlen für den Server, für Backup-Speicher und für die Zeit, die jemand mit der Pflege verbringt. Das gehostete Dashboard, Coolify Cloud, ist eine kostenpflichtige Option.

### Wie groß muss ein Server für Coolify sein?

Das offizielle Minimum sind 2 CPU-Kerne, 2 GB Arbeitsspeicher und 10 GB freier Speicherplatz. Die Apps und ihre Builds brauchen ebenfalls Platz, beginnen Sie also mit einer Größe über dem Minimum und beobachten Sie im ersten Monat die Kurve des Arbeitsspeichers.

### Was passiert mit meinen Apps, wenn Coolify nicht mehr funktioniert?

Laut Coolifys Dokumentation laufen deployte Apps weiter, wenn das Dashboard ausfällt. Sie verlieren den bequemen Weg, sie zu deployen und zu verwalten, bis es wieder da ist, während die Container, die Volumes und die Daten auf Ihrem Server bleiben.

### Ist Self-Hosting für ein kleines Unternehmen sicher?

Es ist so sicher, wie der Mensch, der es pflegt, sorgfältig ist. Mit Updates, einer Firewall, Cloudflare davor und getesteten Backups ist ein Server ein vernünftiges Zuhause für eine Firmenwebsite und interne Tools. Ohne diese vier ist eine Managed-Plattform die sicherere Wahl.

Wenn Sie das einmal eingerichtet und mit den Schlüsseln und den schriftlichen Aufzeichnungen übergeben haben möchten, stehen die Festpreis-Angebote auf der [Leistungsseite](/de/services).
