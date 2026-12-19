---
title: Job-Hunt Agent
summary: An AI agent that searches job boards, tailors the resume for each posting and applies only after the candidate approves.
kind: AI agent and local web app
stack: [Python, Docker, GitHub Actions, AGENTS.md]
seam:
  where: tools/tracker.py
  what: Nothing is sent until the candidate approves it, and the tracker refuses to apply to the same job twice within 60 days.
flow:
  - A scheduled run searches the job boards
  - Postings are filtered and scored against the candidate's target roles
  - The resume's skills are reordered for each job and exported to PDF
  - The candidate approves which jobs to send
  - Approved applications are sent and logged in the tracker
image:
  src: ../../assets/job-hunt-agent-home.png
  alt: The control panel's home page with sample data. Counters show 2 sent, 2 waiting for approval, 1 that needs the candidate and 0 failed, above a setup checklist with green checks for Python, Word, settings and sites.
  caption: The control panel with sample data. It counts what was sent, what waits for approval and what needs the candidate, and checks the setup step by step.
repo: https://github.com/DorEydan/job-hunt-agent
featured: true
order: 1
---

## The problem

Job hunting means checking a dozen boards every day, rewriting the same resume for each posting and keeping track of where you already applied. Most of it is repetitive, but the part that matters, deciding where to apply, should stay with a person.

## What I built

A job-search agent that any coding agent can run (Claude Code, Codex, Gemini CLI and others), because the whole playbook lives in one `AGENTS.md` file.

- **Search and filter.** It searches the job boards of the candidate's country on a schedule, then filters and scores postings against their target roles and location.
- **Tailor.** For each match it reorders the skills section of the candidate's own resume to fit the posting, and exports it as a small PDF.
- **Approve, then send.** It shows a table of matches and waits. Only the jobs the candidate approves are sent, and each one is logged.
- **Control panel.** A local web panel with a first-run wizard reads the candidate's resume and fills in the setup. It runs from `start.bat` on Windows or with `docker compose up` anywhere.

## The hard part

Making an agent that applies to jobs safe enough to trust. Every send goes through a human approval step. A tracker blocks duplicate applications. Sites that need a sign-in, a CAPTCHA or a new account are marked for the candidate to handle by hand instead of being automated.

The application log is the part that must never be wrong, so it is built like a small database. Only one process writes at a time, behind a file lock that is freed if a run crashes. Saves are atomic, and a damaged or unreadable log stops the run instead of being rewritten. Right before sending, the agent claims the job in the log, so two runs can never send the same application.

## Where it is now

Public on GitHub under the MIT license, with tests that run in GitHub Actions on every push.
