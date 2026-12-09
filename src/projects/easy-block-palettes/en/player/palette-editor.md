---
title: Palette editor
description: Harmonies, locks, filters and Creative tools in Easy Block Palettes.
---

# Palette editor

A palette has **2 to 8 slots**, five by default. Use the arrows of **Slots** in the options row, or the mouse wheel over it, to change the count. Select a card to edit it in the side panel; on narrow screens the editor opens as a window.

## Harmony, variation and priority

| Option | Values | What it changes |
| --- | --- | --- |
| Harmony | Similar, Monochromatic, Analogous, Complementary, Split complementary, Triadic, Tetradic, Square | Which colors the palette aims for. **Similar** compares whole textures with your reference blocks. |
| Variation | Strict, Free | **Strict** aims exactly at the harmony and takes the best block. **Free** lets each target drift and picks among close matches. |
| Priority | Balanced, Predominant, Contains | **Balanced** compares the whole texture, **Predominant** its main color, and **Contains** any color covering a relevant share of it. |

The first locked slot is the base of the harmony. After generating, each free card shows the color it aimed at; click it to lock that color.

## Locks

| Lock | Effect when you generate |
| --- | --- |
| Free | The block can be replaced. |
| Keep block | The exact block stays in its slot. |
| Keep color | The target color stays; the block can change. |

Click the lock on a card to keep its block, or click one of its color samples to keep that color. **Edit color…** lets you choose any color. **Regenerate** changes only the selected slot, **Clear** empties it, and **New random palette** resets every block and color lock.

## Finding blocks

Search by name or ID, or turn on **Show alternatives** to list blocks close to the selected slot. **Held** uses the block in your main hand and **Looked at** uses the block in your crosshair.

## Filters

**Filters** limits what can be suggested by block type (full blocks, slabs, stairs, fences, fence gates, walls, doors, trapdoors, panes and bars, other), by namespace and by a list of ignored block IDs. New palettes start with full blocks only. Blocks you already locked stay in the palette even when they fall outside the filters.

For example, to build only with vanilla stone shapes: open **Filters**, choose **Slabs + stairs**, enter `minecraft` under **Namespaces** and press **Apply**.

## Creative mode

**Take all** appears only in Creative. It puts slot 1 in hotbar slot 1 and so on, as full stacks, replacing what was there. Empty slots are skipped.
