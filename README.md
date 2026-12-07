# Keepsake

Your emulator games and saves in one library, with each game's own artwork, and save editors for the games you play, PS5 games included. A small native app for Windows 10 and 11, by PG.

**[Download the latest release](https://github.com/lilpatter/keepsake/releases/latest)**: `Keepsake_<version>_x64-setup.exe` installs it, `keepsake.exe` runs without installing.

More at [lilpatter.github.io/keepsake](https://lilpatter.github.io/keepsake/).

<p align="center"><img src="screenshots/home.jpg" width="100%" alt="Keepsake's home: LEGO Pirates of the Caribbean in the hero, 100% complete, with Play and Edit Save, and recently saved games below." /></p>

## What it does

- **Every emulator, one library.** RPCS3 (PS3), KytyPS5 (PS5), Vita3K (PS Vita), Lichii and Fritchii (Switch and Switch 2), Cemu (Wii U), Dolphin (GameCube and Wii), Azahar (3DS), Mesen (NES, SNES and Game Boy) and mGBA (Game Boy Advance). Keepsake finds each emulator, its games and every save, for every user and profile. PCSX2, PPSSPP and Xenia are coming.
- **Play.** Start any game straight from Keepsake, without the emulator's game list. Your emulator settings and controllers are used as they are.
- **Big Picture.** A full-screen home for your controller that feels like a PS5's, with search, time played, trophies, saves and an in-game overlay.
- **Edit saves.** Each supported game gets an editor built for it, laid out like the game, with no hex editor. The full list is below.
- **Edit your PS5 saves.** For GTA VI and LEGO Batman: Legacy of the Dark Knight, Keepsake downloads the saves from your own PS5 over your home network, lets you edit them, and sends them back. A free GarlicSaves account decrypts and re-encrypts them.
- **Saves from a real PS3.** Saves copied from a console are decrypted and written back the way RPCS3 keeps them. The backup keeps the encrypted original.
- **Fix FPS.** One click writes faster settings into an RPCS3 game's own configuration, with Undo.
- **Trophies.** Every trophy you've earned in RPCS3 and Vita3K, with the dates. Signed in to PlayStation Network, you also see your PSN trophies, which friends play a game, and a trophy guide for each trophy.
- **PS Remote Play.** Play your PS5 and PS4 games on this PC, streamed from your own console.
- **Real artwork.** Portraits, shop icons and pickups come from your own copy of each game; Keepsake ships no game files. Library art comes from Nintendo's eShop, the Steam store, PlayStation Network and, with your own key, SteamGridDB.
- **Backups.** Every save is copied before Keepsake changes it, and you can back up any save by hand. Restore any backup in one click. Keepsake won't touch a save while its emulator is running.

## Save editors

<!-- save-editors:start -->
<!-- Written from save-editors.json by .github/scripts/save-editors.mjs: edit that file, not this list. -->
Every game in your library gets its saves listed, backed up and restored. These games can also have their saves edited:

| Game | Platform | Editions | What you can edit |
| --- | --- | --- | --- |
| **Grand Theft Auto VI** | PlayStation 5 (your own console) | PPSA01547, PPSA38500, PPSA29660 | Money (cash, BuckMe checking and Family Savings), ammo, stats, weapons, consumables and missing ammo types, downloaded from your PS5 and sent back to it |
| **LEGO Batman: Legacy of the Dark Knight** | PlayStation 5 (your own console) | PPSA16833 | Studs, Wayne Tech chips, skills and Batcave props, every open-world collectible by district on a map of Gotham, each story mission's collectibles, the Batcave challenges, and Mayhem Mode's runs, A.R.G.U.S. agents defeated, money and shops, downloaded from your PS5 and sent back to it |
| **LEGO Batman: The Videogame** | PlayStation 3 (RPCS3) | BLUS30175 | Studs, story and 100% flags for every level, Red Power Bricks, Mini-kits, all 46 characters and 32 vehicles, 20 Extras, 15 suit upgrades and 54 Batman facts |
| **LEGO Batman 2: DC Super Heroes** | PlayStation 3 (RPCS3) | BLES01613, NPEB01032 | Studs, story, Citizens in Peril, Super Hero and Minikits for all 15 levels, the LEGO Gotham City bonus level, all 105 characters and vehicles, the 10 DLC characters and 20 Red Brick Extras |
| **LEGO Indiana Jones: The Original Adventures** | PlayStation 3 (RPCS3) | BLES00254, BLUS30141 | Studs, story, parcels, Artefacts and 100% flags for 18 story and 3 bonus levels, all 83 characters and 24 Extras |
| **LEGO Pirates of the Caribbean: The Video Game** | PlayStation 3 (RPCS3) | BLES01239, BLES01241, BLUS30744 | Studs, story, Red Hats, Minikits and True Pirate for all 20 levels, all 80 characters and 20 Extras |
| **The Legend of Zelda: Ocarina of Time** | Switch 2 (Lichii, Fritchii) | 0400486024DEC000 | Rupees and wallet, hearts, magic, Gold Skulltulas, every item and upgrade, bottles, gear, Spiritual Stones, medallions, songs, keys and masks, in all six save slots |
| **The Legend of Zelda: The Minish Cap** | Game Boy Advance (Mesen, mGBA) | Cartridge saves | Rupees and wallet, hearts, bombs, arrows, shells, swords, items, bottles, Elements, equipment, sword techniques, quest items and butterflies, in all three save files |

Saves from real PS3s and from RPCS3 both work. PS5 saves need your own PS5 on the same network and a free GarlicSaves account. More games are on the way.
<!-- save-editors:end -->

## Screenshots

<p align="center">
  <img src="screenshots/bigpicture.jpg" width="49%" alt="Big Picture: a row of games with the selected one larger, its console badge, Play, completion and time played." />
  <img src="screenshots/ps5lego.jpg" width="49%" alt="Editing a PS5 LEGO Batman: Legacy of the Dark Knight save: studs, Wayne Tech chips, skills, props and open-world collectibles." />
  <img src="screenshots/legomap.jpg" width="49%" alt="The map of Gotham in the LEGO Batman editor: collectible pins in colour, each district outlined with how many of its collectibles the save has." />
  <img src="screenshots/ps5game.jpg" width="49%" alt="A PS5 game's page: trophies earned, time played, and Edit PS5 Save and Start Remote Play." />
  <img src="screenshots/games.jpg" width="49%" alt="Games in a grid, games with saves first, filtered by emulator." />
  <img src="screenshots/editor.jpg" width="49%" alt="Editing a LEGO Batman: The Videogame save: studs, levels, Mini-kits, Red Power Bricks, characters, vehicles, Extras, suit upgrades and Batman facts." />
</p>

## Requirements

Windows 10 or 11 (64-bit) with the WebView2 runtime, which ships with Windows 11. Editing PS5 saves and Remote Play need your own PS5 on the same network.

Keepsake is a Windows app. There's no Mac version yet: the Mac-style sidebar and window buttons are just part of its design.

## Updates

Keepsake updates itself from this page's releases and checks each download against GitHub's SHA-256 digest. Turn it off under Settings › About. **Settings › Download pre-releases** lets it update to betas too; it's off unless you turn it on.

## Credits

Made by [PG](https://lilpatter.github.io).

The PS5 transfers use the GarlicTransfer programs that come with [Save Garage](https://github.com/NotHGM/save-garage) by NotHGM (GPL-3.0). Remote Play uses chiaki-ng and chiaki-stream (AGPL-3.0). Each is downloaded once and run as a separate program.

Not affiliated with any emulator project, any interactive map site, PowerPyx, the Save Garage, GarlicSaves, GarlicTransfer, chiaki-ng or chiaki-stream projects, Nintendo, Sony Interactive Entertainment, Microsoft, Rockstar Games, Warner Bros. Games, Disney, DC, TT Games or the LEGO Group.

---

© 2026 PG. All rights reserved. Keepsake is free to download and use. Its source code is not public.
