---
title: Spire Trainer
summary: A trainer mod for Slay the Spire 2 that works in multiplayer, even when the other players don't have it.
kind: Game mod
stack: [C#, Godot, Harmony]
seam:
  where: ActionQueueSynchronizer.RequestEnqueue(ConsoleCmdGameAction)
  what: Every cheat is sent as the game's own networked console command, so every player's game runs it and stays in sync.
flow:
  - The player picks a cheat in the F1 menu
  - The mod turns it into one of the game's own console commands
  - The game's action queue sends the command to every player
  - Each player's unmodified game runs the same command
  - The checksums still match, so nobody gets disconnected
repo: https://github.com/DorEydan/SpireTrainer
featured: true
order: 2
---

## The problem

Slay the Spire 2 multiplayer is deterministic lockstep: every computer simulates the whole game, and the host compares checksums. A trainer that edits gold, health or the deck on one computer causes a checksum mismatch, and the host disconnects that player.

## What I built

A trainer opened with F1. It changes energy, cards, health, block, gold, relics and potions, and offers better card rewards. In multiplayer it works without the friend installing anything.

## The hard part

The mod never changes game state locally in multiplayer. Each action goes through the game's own networked dev-console action, so every player's unmodified game runs the same command and the checksums still match.

Card rewards needed a different trick. The game syncs a reward pick as an index into cards that every player generated identically. So the mod leaves the real reward alone, shows its own cards on the local screen only, and on a pick sends "skip" plus a networked "add card" command.

Some features couldn't be made multiplayer-safe, like lowering potion slots or stunning enemies. I left them out or used the closest safe action instead of breaking sync.

## Where it is now

Built and played in multiplayer sessions with a friend who doesn't have the mod. The source is on GitHub.
