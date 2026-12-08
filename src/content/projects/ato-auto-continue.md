---
title: Auto Continue
summary: A small BepInEx mod for Across the Obelisk that presses Continue on event results, and handles multiplayer correctly.
kind: Game mod
stack: [C#, BepInEx, Harmony]
seam:
  where: BepInEx/plugins/AutoContinue.dll
  what: It presses the game's own Continue button, and in multiplayer only once, because there Continue is a ready toggle.
repo: https://github.com/DorEydan/ato-auto-continue
links:
  - label: Download the latest release
    href: https://github.com/DorEydan/ato-auto-continue/releases/latest
order: 4
---

## What it does

After an event result appears, the mod waits a short, configurable delay and presses Continue using the game's own button. It never picks event options for the player.

## The details that mattered

- It waits while an alert, the settings screen, the card screen or the character window is open.
- In multiplayer, Continue is a ready toggle, so pressing it twice would un-ready the player. The mod presses once per event, doesn't press if the player already readied up, and doesn't press again if they un-ready.
- Settings live in a BepInEx config file created on first launch.

## Where it is now

Tested in the game. The DLL is published as a GitHub release.
