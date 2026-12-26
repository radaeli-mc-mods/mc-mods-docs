---
title: UI playground
description: Explore and save interface component layouts in R-Ui Lib development runs.
---

# UI playground

The playground is a development tool for arranging components, inspecting their properties, and previewing interactions inside Minecraft.

## Open it

Start a development client and press **F7** to open the playground. The screen is available in development runs, not in production installations. **F8** opens the item-selection example; **F6** shows a sample toast sequence. These key bindings can be changed in Controls.

## Edit and preview

Drag components from the palette to the canvas. Nest them in layout containers, adjust properties in the inspector, and switch between **Edit** and **Preview**. Preview lets you try controls and layout behavior before returning to editing.

The bundled examples cover basic controls, input, layouts, data, status, and scrolling. They load directly from the mod and are available before the player saves a layout.

JEI can provide item drag-and-drop for supported item slots when installed. The item-selection example also shows how an inventory item can be referenced without removing it.

With Create installed, the palette gains a **Create** category with `frequencyslots` and a **Create — Redstone Link frequency** example. The inspector edits the gap and switches **Orientation**; in Preview, drag, click, or shift-click items from the inventory picker, or drag from JEI. Without Create the category and example are hidden, and saved layouts that contain the pair show a "Requires Create" placeholder. In VS Code, **R-Ui Lib: Run Forge Client with Create** and **R-Ui Lib: Run NeoForge Client with Create** start a development client with Create and JEI in a separate `runs/create` directory.

## Save and load

Save a named layout from the toolbar. Layouts are written to `config/r_ui_lib/ui-playground/` in the game directory. The **Load** picker lists bundled examples and saved layouts. Demonstration callbacks are created by the playground and are not written into layout JSON.

Layouts use schema version `1`. Invalid files are rejected with an on-screen error so the game can remain open.

## Review Workshop in the playground

Press F7 in a development client, choose **Theme → Workshop**, then **Load → Workshop — Reference composition**. Enable **Preview** to use the controls. Built-in layouts work before any Save; user layouts are preserved. Review Basic, Input, Layout, Data, Status and Scroll with the same theme. Inventory picker, Select, help, dialog and toast examples are included.

In Edit mode select a component and use **Style** to choose surface variant, text overflow/line count, icon, selected state or tab placement where applicable. Toolbars and inspector fields include native Minecraft editor widgets; the canvas preview contains the library components. The theme picker changes the global theme of the development session, while screens with explicit overrides keep their own theme.

Style also exposes Panel padding and a value-label switch for thin ProgressBar tracks.
