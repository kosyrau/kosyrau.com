---
title: "Nativ oder Electron: den Stack für eine Mac-App wählen"
description: "Native Swift-App oder Electron-Hülle für ein Mac-Produkt: Systemzugriff, Speicher, Aussehen, Kenntnisse im Team und Vertrieb im Vergleich."
date: 2026-05-28
tags: [Entwicklung, Tools]
keywords: ["native macOS-App oder Electron", "Swift oder Electron", "Mac-App entwickeln lassen", "SwiftUI App-Entwicklung", "Mac App Store oder Direktvertrieb", "Menüleisten-App"]
cover: ./cover.webp
coverAlt: "Stich einer Schneiderwerkstatt mit einem Mantel auf einer Schneiderpuppe und einer Stange voller Mäntel"
---

Eine Mac-App lässt sich mit Apples eigenen Werkzeugen bauen oder als Webseite, die in eine Desktop-Hülle gepackt ist. Die Wahl ist schwer rückgängig zu machen, sobald Kunden die App haben. Sie entscheidet, was die App auf dem Rechner tun kann, wie sie sich anfühlt, wer sie bauen kann und wie Sie sie verkaufen. Dieser Artikel vergleicht die beiden Wege Punkt für Punkt und endet mit einer Regel für die Wahl.

## Zwei Wege zur Mac-App

Eine **native** App ist in Swift geschrieben, Apples Programmiersprache, meist mit SwiftUI, Apples Baukasten für Oberflächen. Sie nutzt die Buttons, Menüs und Fenster, die macOS selbst bereitstellt.

**Electron** geht den anderen Weg. Die Dokumentation beschreibt es als [ein Framework, mit dem man Desktop-Anwendungen mit JavaScript, HTML und CSS baut](https://www.electronjs.org/docs/latest/): die Technik einer Website, zusammengepackt mit der Browser-Engine Chromium und der Laufzeitumgebung Node.js. Eine Codebasis läuft dann unter Windows, macOS und Linux. Visual Studio Code, Slack und Discord gehören zu den Apps, die auf der Electron-Website selbst aufgeführt sind. Ein Spielzeug kann es also niemand nennen.

Ein Vergleich hilft. Eine native App spricht die Landessprache. Eine Electron-App reist mit Dolmetscher: Sie kann in jedem Land arbeiten, aber der Dolmetscher kommt überallhin mit, und alles läuft über ihn.

Ich sollte sagen, auf welcher Seite ich stehe. [Dotwatt](/de/work/dotwatt), meine macOS-App, die das Laden des Akkus und den Stromverbrauch auf Macs mit Apple Silicon steuert, ist in Swift und SwiftUI geschrieben, und [NewDesk](/de/work/newdesk), das Schreibtische und Arbeitskontexte ordnet, ist in Entwicklung. Dotwatt habe ich nativ gebaut. Ich gehe also mit einer Vorliebe in diesen Vergleich und habe versucht, dem anderen Weg gegenüber fair zu sein.

## Systemzugriff

Fangen Sie mit dem an, was die App anfassen muss. Schreiben Sie die 5 Dinge auf, die sie tut und die eine Website nicht kann: in der Menüleiste sitzen, auf ein globales Tastenkürzel reagieren, den Zustand der Hardware auslesen, die Fenster anderer Apps anordnen, still im Hintergrund laufen.

Eine native App erreicht Apples Frameworks direkt, auch neue in dem Jahr, in dem sie erscheinen. Electron bietet fertigen Zugriff auf das Übliche, etwa Menüs, Mitteilungen und Dateidialoge. Alles jenseits dieser Liste braucht ein natives Modul, ein Stück nativen Code, das an die Web-App angehängt wird, und an diesem Punkt brauchen Sie ohnehin einen nativen Entwickler.

![Stich eines Rings mit eisernen Schlüsseln an einem Haken neben einem Schlüsselloch](./1.webp)

Die Regel ist also einfach. Sind die meisten Ihrer 5 Punkte Systemfunktionen, ist die App von Natur aus nativ. Ein Werkzeug, das Laden und Stromverbrauch steuert, besteht ganz aus Punkten dieser Liste, und für etwas so nah an der Hardware würde ich keinen anderen Weg in Betracht ziehen.

Lauten die 5 Punkte vor allem „funktioniert offline“ und „hat ein Symbol im Dock“, ist das System nicht Ihr Produkt, und der Web-Weg steht offen.

## Speicher und Akku

Jede Electron-App trägt ihre eigene Kopie einer Browser-Engine mit sich. Das ist der Preis dafür, überall gleich auszusehen: Der Download ist größer, und ein Fenster im Leerlauf belegt in der Regel mehr Speicher als ein natives, das dieselbe Aufgabe erledigt.

Der Grund liegt im Aufbau. Die Engine läuft in mehreren Prozessen, wie ein Browser, noch bevor Ihr eigener Code irgendetwas getan hat.

Zahlen nenne ich keine, weil sie von der App abhängen. Sie können die Apps messen, die Sie schon nutzen: Öffnen Sie auf Ihrem Mac die Aktivitätsanzeige und vergleichen Sie sie in den Tabs „Speicher“ und „Energie“.

Wie viel das ausmacht, hängt davon ab, wie die App genutzt wird. Ein Hilfsprogramm, das den ganzen Tag in der Menüleiste eines Laptops läuft, sollte für den Akku fast unsichtbar sein. Ein Akku-Manager, der den Akku leert, wäre ein schwer verkäufliches Produkt. Einem Hauptarbeitswerkzeug, das auf dem Schreibtisch offen bleibt, etwa einem Editor oder einem Team-Chat, verzeiht man deutlich mehr.

Das Handwerk zählt trotzdem mehr als das Framework. Eine nachlässige native App kann Strom verschwenden, und eine sorgfältig gebaute Electron-App kann sich tadellos benehmen.

## Aussehen und Bedienung

Native Bedienelemente bringen das Verhalten des Systems mit: Tastaturnavigation, Unterstützung für Screenreader, Dunkelmodus, Einstellungen zur Textgröße und die üblichen Tastenkürzel. Niemand muss das bauen, und niemand muss daran denken.

Sie folgen dem System auch, wenn Apple es ändert. Als Apple sein Design Liquid Glass einführte, hieß es in den Hinweisen dazu: Eine App, die Standardkomponenten aus SwiftUI, UIKit oder AppKit nutzt, [übernimmt das neueste Erscheinungsbild](https://developer.apple.com/documentation/technologyoverviews/adopting-liquid-glass), wenn sie mit den neuesten Werkzeugen neu gebaut wird.

![Stich eines hohen Standspiegels in einem geschnitzten Holzrahmen](./2.webp)

In einer Web-Hülle zeichnen Sie alles selbst. Das ist ein Vorteil, wenn die Marke eine identische App auf Mac, Windows und im Web will. Auf dem Mac ist es ein Kostenpunkt, denn langjährige Nutzer bemerken Kleinigkeiten: wie eine Liste scrollt, wie Text markiert wird, ob in den Menüs steht, was sie erwarten.

Barrierefreiheit verdient eine eigene Zeile im Plan. In einer Web-Hülle muss die Unterstützung für Screenreader und für die Bedienung nur per Tastatur gebaut und getestet werden wie jede andere Funktion.

Das entscheidet sich daran, wer Ihre Käufer sind. Wer für ein Mac-Hilfsprogramm zahlt, hat sich oft gerade wegen des Bediengefühls für den Mac entschieden. Ein internes Tool für 30 Mitarbeiter hat kein solches Publikum.

## Entwicklungstempo und Kenntnisse im Team

Das stärkste Argument für Electron sind die Leute. Webentwickler sind meist leichter zu finden als Swift-Entwickler, und ein Team, das schon ein Web-Produkt hat, kann vieles davon wiederverwenden. Wenn Windows wichtig ist, spart eine Codebasis für beides viel.

Für nativ spricht ein engeres Argument. Bei einem reinen Mac-Produkt ist ein Entwickler, der SwiftUI kennt, nicht langsamer, und die Standardteile der Oberfläche brauchen wenig Code. Die Kosten kommen an dem Tag, an dem Sie Windows wollen, denn das ist ein eigenes Projekt.

KI-Coding-Tools verkürzen beide Wege, mit den Grenzen, die ich in [Vibe Coding für Gründer](/de/blog/vibe-coding-for-founders) beschrieben habe. Für welchen Stack Sie sich auch entscheiden, die erste Version sollte klein sein. Wie man sie zusammenstreicht, steht in [Ein MVP in sechs bis zwölf Wochen](/de/blog/mvp-in-twelve-weeks).

Auch die Pflege unterscheidet sich. Eine Electron-App muss neuen Electron-Versionen folgen, weil die Browser-Engine darin Sicherheitsupdates braucht. Eine native App muss mit jeder neuen macOS-Version geprüft werden.

Die Frage, die ich am nützlichsten finde: Wer pflegt die App in Jahr 3? Wählen Sie den Stack, den diese Person kennt.

## Vertrieb

Für eine Mac-App gibt es zwei Vertriebswege, und beide Stacks können jeden davon nutzen.

| | Mac App Store | Direkt über Ihre Website |
| --- | --- | --- |
| Apples Prüfung | App Review für jede Version | Ein automatischer Notarisierungs-Scan |
| Sandbox | Pflicht | Optional |
| Zahlungen | Wickelt Apple gegen Provision ab | Ihr eigener Zahlungsanbieter |
| Lizenzen | Übernimmt Apple | Ihre eigenen Lizenzschlüssel |
| Updates | Liefert der Store aus | Ihr eigener Update-Mechanismus |
| Kunden finden | Suche im Store, dazu Ihr Marketing | Nur Ihr Marketing |

Die Sandbox-Zeile entscheidet mehr, als es scheint. Apple schreibt, dass Sie für den Vertrieb über den Mac App Store [die App Sandbox aktivieren müssen](https://developer.apple.com/documentation/security/app-sandbox). Sie beschränkt eine App auf die Systemressourcen, die sie angemeldet hat. Apps, die tief im System arbeiten, können ihre Aufgabe darin oft nicht erfüllen.

Außerhalb des Stores verlangt Apple, dass Sie die App signieren und zur [Notarisierung](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution) einreichen, einer automatischen Prüfung auf Schadcode, die kein App Review ist. Alles andere müssen Sie selbst bauen. Dotwatt hat eigene Lizenzierung, eigene Updates und eigene Zahlungen, und das ist die Arbeit, die der direkte Weg verlangt.

Wer direkt verkauft, ist auch der Verkäufer und kümmert sich um Erstattungen und Umsatzsteuer. Manche Zahlungsanbieter treten als rechtlicher Verkäufer auf und übernehmen das gegen eine höhere Gebühr. Fragen Sie einen Steuerberater, welche Lösung zu Ihrem Land passt.

![Stich eines Siegelstempels aus Messing neben einem versiegelten Umschlag mit Band](./3.webp)

Zur Provision: Apples [Small Business Program](https://developer.apple.com/app-store/small-business-program/) setzt sie zum Zeitpunkt des Schreibens auf 15 Prozent für Entwickler, die im Vorjahr bis zu 1 Million USD verdient haben. Der Standardsatz oberhalb dieser Schwelle ist höher. Prüfen Sie die aktuellen Bedingungen, denn diese Regeln ändern sich.

## Ein Beispiel mit erfundenen Zahlen

Nehmen Sie ein Mac-Hilfsprogramm für 29 $, das sich im ersten Jahr 1.500-mal verkauft, gebaut von einem Entwickler, der 3.000 $ pro Woche kostet.

**Der Stack.** Angenommen, die native Entwicklung dauert 10 Wochen, also 30.000 $, und eine Electron-Entwicklung durch einen Webentwickler dauert 8 Wochen, also 24.000 $. Bei einem reinen Mac-Produkt kostet nativ 6.000 $ mehr.

Kommt Windows dazu, dreht sich das Bild. Electron braucht vielleicht 2 Wochen mehr, zusammen 30.000 $. Nativ braucht ein zweites Projekt von 9 Wochen, zusammen 30.000 $ + 27.000 $ = 57.000 $. Der Abstand beträgt 27.000 $ zugunsten von Electron.

**Der Vertriebsweg.** Der Umsatz beträgt 1.500 × 29 $ = 43.500 $.

| | Mac App Store | Direkt |
| --- | --- | --- |
| Gebühren in Jahr 1 | 15 % = 6.525 $ | 5 % + 0,50 $ pro Verkauf = 2.925 $ |
| Einmalige Entwicklung von Lizenzierung und Updates | 0 $ | 2 Wochen = 6.000 $ |
| Bleibt in Jahr 1 | 36.975 $ | 34.575 $ |
| Bleibt in Jahr 2, gleiche Verkäufe | 36.975 $ | 40.575 $ |

Die direkte Gebühr ist ein erfundener Satz eines Zahlungsanbieters: 5 Prozent von 43.500 $ sind 2.175 $, plus 1.500 × 0,50 $ = 750 $. In Jahr 1 lässt der Store 2.400 $ mehr übrig. Ab Jahr 2 lässt der direkte Weg jedes Jahr 3.600 $ mehr übrig, also macht sich die Arbeit an der Lizenzierung in 6.000 ÷ 3.600 = 1,7 Jahren bezahlt.

In der Tabelle fehlen die Kunden, die die Suche im Store bringen könnte, und die, die Ihre eigene Website vielleicht besser überzeugt. Tragen Sie für beides Ihre eigene Schätzung in die Verkaufszeile ein, bevor Sie entscheiden.

Keine der beiden Antworten liegt vor der Rechnung auf der Hand, und deshalb lohnt es sich, sie zu machen.

## Was der Vergleich auslässt

Es gibt Mittelwege. [Tauri](https://tauri.app/start/) zum Beispiel baut die Oberfläche mit Webtechnik, nutzt aber die Webansicht des Systems, statt einen Browser mitzuliefern, und gibt an, dass eine minimale App kleiner als 600 KB sein kann. Es gibt auch andere plattformübergreifende Toolkits. Für jedes gelten dieselben fünf Punkte: Systemzugriff, Speicher, Aussehen, Kenntnisse und Vertrieb.

Der Vergleich lässt auch den Entwickler außer Acht. Ein guter Entwickler in dem einen Stack schlägt einen durchschnittlichen in dem anderen, und die erfundenen Wochen oben werden bei Ihrem Team anders ausfallen. Lassen Sie sich echte Schätzungen geben.

![Stich einer offenen Werkzeugkiste eines Tischlers mit Säge, Hobel und Holzhammer](./4.webp)

Zuletzt: Apples Regeln stehen nicht fest. Provisionsbedingungen, Sandbox-Anforderungen und Notarisierung haben sich über die Jahre alle geändert. Lesen Sie also die aktuelle Dokumentation, bevor Sie sich auf einen Vertriebsweg festlegen.

## Eine Entscheidungsregel

Wählen Sie **nativ**, wenn das Produkt nur für Apple-Geräte gedacht ist, wenn seine Hauptfunktion eine Systemfunktion ist, wenn es den ganzen Tag im Hintergrund läuft oder wenn die Käufer für Feinschliff zahlen.

Wählen Sie **Electron** oder eine ähnliche Hülle, wenn Windows und Mac ab der ersten Version beide gebraucht werden, wenn es schon eine Web-App und ein Web-Team gibt oder wenn die App vor allem aus Formularen, Listen und Inhalten besteht.

Wählen Sie den **Mac App Store**, wenn die App in die Sandbox passt und Sie lieber eine Provision zahlen, als Zahlungen, Lizenzen und Updates zu bauen. Wählen Sie **direkt**, wenn die App Zugriff braucht, den die Sandbox nicht erlaubt, oder wenn Sie Ihre eigene Kundenliste und Ihre eigene Preisgestaltung wollen. Manche Produkte machen beides.

## Häufige Fragen

### Ist Electron schlecht für Mac-Apps?

Nein. Bekannte Produkte sind damit gebaut. Es kostet meist mehr Speicher und fühlt sich weniger nativ an, und gleicht das mit einer Codebasis für mehrere Systeme aus. Ob dieser Tausch gut ist, hängt vom Produkt ab.

### Kann man eine Electron-App im Mac App Store verkaufen?

Ja. Die Electron-Dokumentation enthält eine Anleitung zur Einreichung im Mac App Store. Die Sandbox-Pflicht gilt genauso, und einige Funktionen sind in diesem Build abgeschaltet.

### Reicht SwiftUI, um eine vollständige Mac-App zu bauen?

Für die meisten Apps ja. Für die Ecken, in die SwiftUI nicht reicht, steht Apples älteres Framework AppKit bereit. Dotwatt ist in Swift und SwiftUI geschrieben.

### Brauche ich den Mac App Store, um eine Mac-App zu verkaufen?

Nein. Sie können über Ihre eigene Website verkaufen, wenn Sie die App signieren und notarisieren lassen und sich selbst um Zahlungen, Lizenzen und Updates kümmern. Das ist mehr Arbeit am Anfang und mehr Kontrolle danach.

Schreiben Sie die 5 Dinge auf, die Ihre App können muss und die eine Website nicht kann, und der Stack wählt sich meist von selbst. Wenn Sie ein Produkt durchsprechen möchten, [melden Sie sich](/de/contact).
