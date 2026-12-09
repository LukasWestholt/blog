---
title: 'Lukas FM27 Editor: Football Manager 27 live bearbeiten'
description: 'Mein Live-Editor für FM27: Spieler, Mitarbeiter, Vereine und Wettbewerbe ändern, während das Spiel läuft.'
pubDate: 'Dec 04 2026'
heroImage: '../../assets/images/Produkte/banner-fm27-editor.jpg'
author: 'Lukas Ruminski'
category: 'Projects'
tags: ['FM27', 'Editor', 'Legolukas Studios']
---

## Worum geht es?

Der **Lukas FM27 Editor** ist ein Live-Editor für _Football Manager 27_. Er verbindet sich mit dem laufenden Spiel und
ändert Werte direkt im Speicher. Du musst den Spielstand nicht neu laden, die Änderung ist sofort im Spiel. Der Editor
ist der Nachfolger meines FM26 Editors und bringt alle seine Funktionen mit, angepasst an FM27.

## Was man bearbeiten kann

- **Spieler**: Attribute, Positionen, Persönliches, Verträge, Verletzungen, Sperren, Versprechen, Beziehungen und
  Sprachen.
- **Mitarbeiter**: Attribute, Rollen, Länderkenntnis, Formationen und Tendenzen, Trainerlizenz und Vereinswechsel.
- **Vereine**: Finanzen, Vorstand, Vision, Trikots, Transfersperre, Einrichtungen, Kader- und Mitarbeiterlisten.
- **Wettbewerbe**: Registrierungsregeln, Spielberechtigung, Tabellen, Auswechselregeln, VAR und Preisgelder.
- **Transfers**: Spieler und Mitarbeiter verschieben oder tauschen, auf Wunsch mit Ablöse.
- **Verlauf mit Rückgängig**: Jede Änderung lässt sich wieder zurücknehmen.

## Wie er technisch funktioniert

Der Editor ist in C# geschrieben und läuft unter Windows. Er ändert nur Werte, die Football Manager ohnehin im Speicher
hat, und ruft keine Spielfunktionen auf. Kennt er eine FM-Version noch nicht, warnt er und empfiehlt den Ansichtsmodus,
bis ein passendes Update da ist. Fehler können Tester direkt aus dem Editor heraus melden.

Freigeschaltet wird über meinen eigenen Lizenzserver: entweder mit Anmeldung über das Konto auf legolukas.com oder mit
einem Lizenzschlüssel. Eine Lizenz gilt für bis zu zwei PCs.

## Stand der Beta

Der Editor ist in der **Beta**. Im Spiel geprüft sind bisher unter anderem Spielerattribute, Verträge, Verletzungen,
Mitarbeiterrollen, Vereinsfinanzen, Einrichtungen, Registrierungsregeln und Preisgelder. Firmeneinrichtungen (Corporate
Facilities) fehlen in FM27 noch und kommen mit einem Update.

## Download und Lizenz

Der Download ist kostenlos. Ohne Lizenz läuft der Editor im Ansichtsmodus, du kannst also alles ansehen. Zum Übernehmen
von Änderungen brauchst du eine Lizenz, die es über [Patreon](https://www.patreon.com/c/legolukas) gibt.

Alles Weitere, Download und Anleitung findest du auf der
[Produktseite auf legolukas.com](https://legolukas.com/products/fm27-editor).
