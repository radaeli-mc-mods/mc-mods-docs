---
title: Remote Terminal
description: Search and move items between a backpack, your inventory and the linked network from one panel.
---

# Remote Terminal

> Available since version 0.10.0 on Forge 1.20.1 and NeoForge 1.21.1 and 26.1.2, and on NeoForge 26.3.

The Remote Terminal is a twelfth upgrade, `remote_terminal_upgrade`. Install it in a backpack, [link it](linking) to a network and open its tab to browse and move that network's items without a separate wireless terminal for each storage mod. Only one can be installed per backpack. Range, power and security follow the same rules as the other linked upgrades; the terminal never extends them.

## Open the panel

The backpack opens centered with the terminal closed, even if it was the last tab you used. Click the tab to open the panel along the right edge of the screen. If there is not enough room, the backpack screen shifts left, and the grid loses columns (from 9 down to 5) as a last resort. The panel is only as tall as the network's contents need, up to the height of the backpack screen.

## Search, sort and read the grid

- Type in the search line. Plain words match item names; `@mod` matches the mod and `#tag` matches an item tag. Every term must match. Right-click the field to clear it. Enter and Esc return the keyboard to the backpack.
- Sort by amount, name or mod, and flip the direction with the toolbar buttons.
- Amounts are compact (`1.2k`, `45k`, `1.4M`); the tooltip shows the exact number.
- The footer shows a status dot (green connected, amber connecting or deposit-only, red offline or disabled, grey not linked), the network name and the number of listed item types.

## Move items

| Action | Result |
| --- | --- |
| Left-click an item | Take up to one stack onto the cursor. |
| Right-click an item | Take half a stack onto the cursor. |
| Shift + click an item | Send up to one stack to the destination chosen in the toolbar. |
| Click with a stack on the cursor | Insert the stack into the network; right-click inserts one item. |

The amount always comes from what the network actually hands over, so a full inventory or a missing permission never loses items: leftovers return to the network, then to your inventory or the ground.

## Shift-click destinations

Three toolbar buttons choose where Shift + click sends a stack: from the network (inventory or backpack), from a backpack slot (inventory or network) and from an inventory slot (backpack or network). The defaults keep the normal vanilla behavior. With the network as the destination and the tab open, Shift + click sends the stack to the network and leaves what does not fit in its slot. Without a connection or insert permission, the normal Shift-click behavior applies.

## Backend notes

The listing works with AE2, Refined Storage, Tom's Simple Storage, Integrated Dynamics with Integrated Tunnels, and SCC (NeoForge only). A network where you only have deposit permission shows no contents. On NeoForge 1.21.1, Tom's Simple Storage can only accept items after its terminal has been read once; opening the Remote Terminal tab does that.
