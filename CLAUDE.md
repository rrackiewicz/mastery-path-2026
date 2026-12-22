# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository

**mastery-path-2026-apex**: product design docs and prototype tests for Pathforge (working codename; "Mastery Path" is the old name). Design docs live in `docs/`. **Start with `docs/handoff.md`**: where the project is, where it's going, and how to work on it. Then read `docs/vision.md`. There's no product code yet. The working prototypes are Claude artifacts, described in the handoff.

## Key Conventions

- Do NOT place files in the root directory. All project files belong in subdirectories.
- Record every style or interaction decision in `docs/style-guide.md`, as the principle behind it, not just the value.
- Add a dated entry to `docs/landing-page-log.md` every session, and update `docs/handoff.md` at the end of a session.
- Commit only when asked.

## Prototype tests

- `python3 prototypes/tests/extract.py <path to Main.dc.html>` pulls the prototype's script into `prototypes/tests/comp.js`, which is git-ignored.
- `node prototypes/tests/editor.test.js` runs the editor engine tests against a stand-in DOM. They cover rich text, marks, links, tags, lists, rules, the style cascade and undo.
- `node --check prototypes/tests/comp.js` checks the script's syntax before an update.

## Architecture

There's no production architecture yet. The intended stack and data model (Postgres, JSONB node documents, rich text as runs with marks, the style cascade) are in `docs/data-and-ml-strategy.md` and `docs/style-cascade.md`. Principles for the eventual React build are in the Foundations section of `docs/style-guide.md`.
