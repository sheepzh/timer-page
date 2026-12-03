---
title: "Websites blockieren in Chrome, Edge und Firefox"
titleTemplate: false
description: "Kostenlose Open-Source-Erweiterung, um Websites in Chrome, Edge und Firefox zu blockieren: Filtereinstellung, gesperrte Zeitfenster, Tageslimits und Entsperr-Verifizierung."
---

# Websites blockieren in Chrome, Edge und Firefox

Du kennst die Seite. Du öffnest sie, ohne es entschieden zu haben, der Tab ist schon geladen, und zwanzig Minuten später scrollst du immer noch. Eine Sperre ist dann nützlich, wenn sie dir die Entscheidung abnimmt, statt sie dir jedes Mal neu zu überlassen.

So blockierst du Websites mit <a href="/de/install" target="_blank" rel="noopener">Time Tracker - Web Habit Builder</a>, einer kostenlosen Open-Source-Erweiterung für Chrome, Edge und Firefox, die kein Konto verlangt.

## Zwei Filtereinstellungen, zwei verschiedene Wirkungen

Die meisten Blocker können nur die erste.

| Einstellung | Wirkung |
| --- | --- |
| **Blockiere** | Alle Websites sind zugänglich, außer blockierte. Passt, wenn es um drei oder vier konkrete Gewohnheiten geht |
| **Erlaube nur** | Nur erlaubte Websites sind zugänglich, alle anderen sind blockiert, auch die, an die du nie gedacht hast |

„Erlaube nur" ist die Einstellung für einen Arbeitsbrowser, in dem außer Dokumentation und Mail nichts aufgeht. Sie ist strenger, als sie klingt: Fang mit der Blockierliste an und wechsle erst, wenn du ständig Ausnahmen nachträgst.

Dazu kommt die Whitelist. Websites auf der Whitelist werden weder zeitlich erfasst noch blockiert. So hältst du ein Arbeitswerkzeug aus beiden Systemen heraus.

## Eine Seite ganz blockieren, ohne Zeitlimit

Ein Tageslimit rationiert eine Seite. Manchmal soll sie einfach weg sein.

- Trag die Seite in die Blockierliste ein und lass sie dort stehen, oder stelle die Filtereinstellung auf „Erlaube nur" und nimm sie nicht in die Liste auf
- Nutze **nicht erlaubte Zeiträume** für die Stunden, die du zurückwillst, etwa 9:00–12:00 an Arbeitstagen; außerhalb davon läuft die Seite normal
- Setze ein **Wochenlimit**, wenn ein Tageslimit die falsche Form hat, zum Beispiel für eine Seite, die du nur am Wochenende willst

Regeln arbeiten mit URL-Mustern, deshalb deckt eine Regel eine ganze Domain ab, einen Pfad wie `www.youtube.com/shorts` oder eine Subdomain, während `music.youtube.com` offen bleibt. Ein `+` als Präfix schließt einzelne Unterseiten aus einer breiteren Regel aus. Die vollständige Referenz steht in der [Kontrolle-Anleitung](/de/guide/basic/limit).

## Damit die Sperre um 23 Uhr noch hält

Das Blockieren ist der einfache Teil. Entscheidend ist, wie schwer es ist, die Sperre wieder aufzuheben.

Pro Regel wählst du:

- **Direktes Entsperren** auf der Verwaltungsseite, für Regeln, die nur eine Bremse sein sollen
- **Passwort** oder **Verifizierungscode** in drei Schwierigkeitsstufen, unter anderem Text gegen die Uhr abtippen, Ziffern aus dem Nachkommateil von π oder ein 6-stelliger Code aus deiner Authentifikator-App
- **Gar kein Entsperren**: Ist das Tageslimit erreicht, bleibt die Seite bis zum nächsten Tag verdeckt

Zwei Einstellungen mildern das bewusst ab. „Stumm schalten für N Minuten" öffnet die Seite jedes Mal für eine feste Zahl von Minuten, und die Verzögerungsanzahl erlaubt eine begrenzte Zahl von Aufschüben, bevor die Sperre endgültig ist. Eine als **Gesperrt** markierte Regel verlangt die Verifizierung schon vor dem Limit.

Nimm die strenge Stufe für die eine Seite, die dir wirklich die Abende kostet, und lass den Rest beim Passwort. Strenge Regeln können dich im Notfall ausbremsen, und die Warnung in den Einstellungen sagt genau das.

## Warum ein Blocker, der auch misst, mehr wert ist

Eine Blockierliste zeigt, was du meiden wolltest. Sie zeigt nicht, ob die Entscheidung richtig war.

Weil dieselbe Erweiterung die [Zeit pro Website automatisch misst](/de/blog/how-to-track-time-spent-on-websites), kannst du vor dem Schreiben der Regel die Zahlen der letzten Woche lesen: welche Domain 40 Minuten am Tag gekostet hat, in welchen Stunden das passierte, ob die langen Sitzungen ein Besuch waren oder fünfzehn. Dann ist das Limit eine Zahl aus Daten statt eine Schätzung.

Danach zeigt der Bericht, ob die Zeit woanders besser angelegt ist oder nur auf einer anderen Seite landet. Das kann ein reiner Blocker nicht beantworten.

## Fragen, die dabei auftauchen

**Kann ich eine Website dauerhaft blockieren, ohne ein Zeitlimit zu setzen?**
Ja. Entweder über die Blockierliste der Filtereinstellung oder über „Erlaube nur", wenn die Seite nicht in der Liste der erlaubten Websites steht. Ein Zeitlimit ist dafür nicht nötig.

**Funktioniert das auch auf dem Handy?**
Chrome für Android unterstützt überhaupt keine Erweiterungen, das ist eine Plattformgrenze. Firefox für Android schon, dort funktioniert die Sperre. Für iPhone und iPad gibt es keine Erweiterungslösung dieses Typs; dort bleiben Bildschirmsystem und Router die einzigen Ansätze.

**Lässt sich die Sperre umgehen?**
Mit direktem Entsperren ja, mit einem Klick. Mit Passwort, Verifizierungscode oder 2FA wird es eine bewusste Handlung, und mit der strengen Stufe geht es bis zum nächsten Tag gar nicht. Wie schwer du es dir machst, ist die eigentliche Einstellung.

**Was ist mit YouTube konkret?**
Dafür gibt es eine eigene Anleitung mit Tageslimit, Limit pro Besuch und gesperrten Stunden: [YouTube Zeitlimit einstellen und andere Websites begrenzen](/de/blog/limit-time-on-youtube-websites).

## Was diese Erweiterung nicht blockiert

- Sie läuft im Browser. Apps auf dem Handy, andere Browser auf demselben Rechner und Filter auf Netzebene sind außerhalb ihrer Reichweite
- Sie ist kein Kindersicherungs- oder DNS-Produkt und filtert nichts für ein anderes Benutzerkonto auf dem Gerät

Alle Daten bleiben im lokalen Speicher deines Browsers, ohne Konto und ohne Telemetrie. Der Code ist MIT-lizenziert und lässt sich nachlesen.

## Ein Einstieg in fünf Minuten

1. Erweiterung aus dem Store installieren
2. Dashboard öffnen, in den Kontrolle-Bereich wechseln, eine Regel für die Seite anlegen, die du am häufigsten wieder öffnest
3. Zuerst nicht erlaubte Zeiträume für dein Arbeitsfenster setzen, danach ein Tageslimit
4. Entsperrstufe auf Passwort stellen, bei der schlimmsten Seite auf „kein Entsperren"
5. Nach einer Woche in den Bericht sehen und die Zahl anpassen

## Weiterlesen

- [YouTube Zeitlimit einstellen und andere Websites begrenzen](/de/blog/limit-time-on-youtube-websites)
- [Zeit auf Websites messen in Chrome, Edge und Firefox](/de/blog/how-to-track-time-spent-on-websites)
- [Bildschirmzeit ohne Konto messen](/de/blog/screen-time-tracker-without-account)