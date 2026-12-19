---
title: Pathbuilder Sync
summary: Syncs saved characters across devices for a tabletop RPG character builder that stores them in one browser only. A private GitHub repo is the backend.
kind: Userscript for a web app
stack: [JavaScript, GitHub REST API, IndexedDB, integration tests]
seam:
  where: IndexedDB pathbuilder2e_db
  what: The script reads and writes the database the web app already uses, so Pathbuilder needs no account, upgrade or change.
flow:
  - On load, pull what other devices changed
  - Compare each record with the last sync
  - Both sides changed? Keep a renamed copy
  - Upload saves as one commit
  - Other devices offer a reload
repo: https://github.com/DorEydan/pathbuilder-sync
featured: true
order: 2
---

## The problem

Pathbuilder 2e is a character builder for a tabletop role-playing game. Its free web version saves characters only in the browser you made them in. Moving between a PC and a tablet meant exporting and importing by hand, and it was easy to overwrite a newer character with an older one.

## What I built

A userscript, installed with Tampermonkey or Violentmonkey, that turns a private GitHub repository into the sync backend.

- **One file per record.** Every character, portrait, folder and custom pack becomes one file in the repo, so every change is a commit and any old version can be recovered.
- **Nothing is silently overwritten.** If the same character changed on two devices, or a restored backup is older than the synced copy, both versions are kept and the local one gets a name like "Name (tablet copy 12-19 21:30)".
- **Deletions are confirmed.** Deleting travels as a marker file, not a file removal. Deleting several characters at once, or deleted characters coming back, asks before it applies everywhere.
- **A token per device.** Each device has its own fine-grained GitHub token, limited to that one repo, so a lost tablet can be cut off on its own.

## The hard part

Merging without a server. Each device remembers the git hash of every file at its last sync, so comparing the local copy, the remote copy and that base shows exactly who changed what. Uploads go out as a single commit, and the branch only moves if no other device moved it first. If one did, the script pulls and tries again. Remote changes are written into the local database only while the page loads, behind a short loading screen, so nothing changes in a character someone has open.

## Where it is now

Used on two Windows PCs and an Android tablet. The test suite runs the sync engine as several devices against a throwaway branch of a real GitHub repo, including races and conflicts.
