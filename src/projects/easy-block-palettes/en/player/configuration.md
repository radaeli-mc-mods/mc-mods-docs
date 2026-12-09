---
title: Configuration
description: Easy Block Palettes controls, commands and saved files.
---

# Configuration

Easy Block Palettes 0.1.0 has no editable configuration files. It does not generate a mod-specific TOML or JSON config in `config/`.

## Key binding

**Open block palette** is bound to **K**. Change it under **Options → Controls → Key Binds → Easy Block Palettes**.

## Client commands

| Command | What it does |
| --- | --- |
| `/ebp` | Opens the editor. |
| `/ebp status` | Shows the state and progress of the block index. |
| `/ebp inspect "namespace:block"` | Shows a block's color profile or why it was excluded. |
| `/ebp rebuild` | Analyzes every block again, ignoring the saved index. Same as **Rebuild index** in the editor. |
| `/ebp export` | Writes a diagnostics report. |

## Saved files

The mod keeps its data in the `easy_block_palettes` folder inside your game directory: your current palette (`draft.json`), the block index (`index.json.gz` and `manifest.json`) and the diagnostics report (`diagnostics.json`). These are saved state rather than settings, so there is nothing in them to edit. Delete `draft.json` while the game is closed to start over with an empty palette.

Harmony, variation, priority, slot count and filters are chosen in the editor and saved with your palette. See [Palette editor](palette-editor).
