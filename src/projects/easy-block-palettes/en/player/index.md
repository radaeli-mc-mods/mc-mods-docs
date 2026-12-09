---
title: Install and use
description: Install Easy Block Palettes and create your first palette.
---

# Install and use

## Requirements

- **Minecraft 1.21.1** with **NeoForge 21.1.236** or newer.
- **R-UI Lib 0.12.0** or newer, installed as a separate mod.
- Install both on your **client**. The server does not need Easy Block Palettes.

## Your first palette

1. Join a world and press **K**, or run `/ebp`.
2. Wait for the status bar at the bottom to show **READY**; a progress bar follows the analysis while it runs. The first time, the mod analyzes your block textures; later launches reuse that result until your mods or resource packs change.
3. Press **New random palette** for an instant suggestion, or select a card and pick a reference with the search, **Held** or **Looked at**.
4. Choose a harmony in the options row and press **Generate**.
5. Keep the blocks you like with the lock on their card and generate again.

Your palette is saved automatically and comes back the next time you open the editor.

Next, read the [Palette editor](palette-editor) guide. The key binding is described in [Configuration](configuration).

## When a block is missing

Only blocks whose appearance can be analyzed reliably are suggested. Animated textures, partial transparency, special renderers, item models that change with context and missing textures are left out. Run `/ebp inspect "namespace:block"` to see why a block was excluded.
