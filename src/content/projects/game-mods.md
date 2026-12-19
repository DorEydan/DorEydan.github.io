---
title: Game Mods
summary: Trainers and mods for Slay the Spire 2 and Across the Obelisk, patched in at runtime with C# and Harmony, that keep multiplayer games in sync.
kind: Game mods
stack: [C#, Harmony, BepInEx, Godot, Unity]
seam:
  where: Harmony patches on the games' own methods, loaded at startup
  what: The mods hook into the game's own code paths, so changes reach other players through the game's networking instead of around it.
flow:
  - Read the game's decompiled code to find the method that owns a behaviour
  - Patch that method at runtime with Harmony
  - In multiplayer, route every change through the game's own synced actions
  - Test with two computers in the same game and compare their state
featured: true
order: 3
---

## What I built

- **Slay the Spire 2 trainer.** An in-game menu for energy, cards, health, gold, relics and potions. It works in multiplayer even when the other players don't have the mod.
- **Across the Obelisk trainer.** A larger trainer with run, deck and unlock tools, card previews, and a multiplayer room mode where the host's changes apply for every player.
- **Across the Obelisk Auto Continue.** A small mod that presses Continue on event results after a short delay, and in multiplayer presses only once, because there Continue is a ready toggle.

## The hard part

Slay the Spire 2 runs multiplayer in lockstep: every computer simulates the whole game and the host compares checksums. A change made on one computer alone breaks the match and disconnects the player. So in multiplayer the trainer never changes state locally. Each change is sent as one of the game's own networked actions, and every player's game applies it the same way. The Across the Obelisk trainer follows the same rule: the host's changes go through the game's own multiplayer messages, and I compared the game state on both computers after each step.

Where a feature could not be made safe for multiplayer, I left it out rather than risk breaking the game.

## Where it is now

Played and tested in real multiplayer sessions on two computers. The source isn't public.
