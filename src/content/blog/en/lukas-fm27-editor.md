---
title: 'Lukas FM27 Editor: edit Football Manager 27 live'
description: 'My live editor for FM27: change players, staff, clubs and competitions while the game is running.'
pubDate: 'Dec 04 2026'
heroImage: '../../../assets/images/Produkte/banner-fm27-editor-en.jpg'
author: 'Lukas Ruminski'
category: 'Projects'
tags: ['FM27', 'Editor', 'Legolukas Studios']
---

## What is it?

The **Lukas FM27 Editor** is a live editor for _Football Manager 27_. It connects to the running game and changes values
directly in memory. You don't have to reload your save; the change shows up in the game right away. It is the successor
of my FM26 Editor and brings over all of its features, adapted to FM27.

## What you can edit

- **Players**: attributes, positions, personal details, contracts, injuries, bans, promises, relationships and
  languages.
- **Staff**: attributes, roles, nation knowledge, formations and tendencies, coaching badge and club moves.
- **Clubs**: finances, board, vision, kits, transfer embargo, facilities, squad and staff lists.
- **Competitions**: registration rules, eligibility, league tables, substitution rules, VAR and prize money.
- **Transfers**: move or swap players and staff, with a fee if you like.
- **History with undo**: every change can be taken back.

## How it works

The editor is written in C# and runs on Windows. It only changes values Football Manager already holds in memory and
does not call any game functions. If it does not know an FM version yet, it warns you and recommends view mode until a
matching update is out. Testers can report bugs straight from the editor.

Activation runs through my own license server: either by signing in with your legolukas.com account or with a license
key. A license works on up to two PCs.

## State of the beta

The editor is in **beta**. Tested in game so far are, among others, player attributes, contracts, injuries, staff roles,
club finances, facilities, registration rules and prize money. Corporate facilities are not in FM27 yet and will come
with an update.

## Download and license

The download is free. Without a license the editor runs in view mode, so you can look at everything. To write changes
into the game you need a license, which you get through [Patreon](https://www.patreon.com/c/legolukas).

Everything else, the download and a guide are on the
[product page at legolukas.com](https://legolukas.com/products/fm27-editor).
