---
title: Upgrade catalog
description: What each Digital Storage Expansion upgrade does.
---

# Upgrade catalog

The mod adds thirteen upgrades for Sophisticated Backpacks. Each is a single universal item for its function: link it to AE2, Refined Storage, Tom's Simple Storage, or Integrated Dynamics with Integrated Tunnels on all three supported targets; SCC 1.5.3 or newer is also supported on NeoForge 1.21.1. No separate item is needed for each network.

The icons below show each upgrade unlinked. Once linked, an upgrade's screen darkens and its icon takes the color of its network; see [Linking](linking#how-a-linked-upgrade-looks).

| Icon | Upgrade | What it does |
| --- | --- | --- |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_deposit_upgrade.png" alt="Remote Deposit" width="32"> | **Remote Deposit** | Deposit matching items from the backpack into the linked network with its tab button. |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_restock_upgrade.png" alt="Remote Restock" width="32"> | **Remote Restock** | Retrieve matching items from the linked network into the backpack with its tab button. |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_pickup_upgrade.png" alt="Remote Pickup" width="32"> | **Remote Pickup** | Route newly collected items that match its filter to the backpack or network. |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_magnet_upgrade.png" alt="Remote Magnet" width="32"> | **Remote Magnet** | Collect nearby item drops that match its filter and route them to the backpack or network. |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_refill_upgrade.png" alt="Remote Refill" width="32"> | **Remote Refill** | Replenish configured player inventory slots from the backpack or network. |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_feeding_upgrade.png" alt="Remote Feeding" width="32"> | **Remote Feeding** | Feed the player carrying the backpack with configured food when hunger or injury conditions call for it. |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_alchemy_upgrade.png" alt="Remote Alchemy" width="32"> | **Remote Alchemy** | Automatically use configured consumables when their per-slot conditions are met. |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_pump_upgrade.png" alt="Remote Pump" width="32"> | **Remote Pump** | Transfer configured fluids between the backpack tank or network and containers, nearby fluid handlers, or world fluids. Tom's Simple Storage is item-only. |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_xp_pump_upgrade.png" alt="Remote XP Pump" width="32"> | **Remote XP Pump** | Store and retrieve player XP as fluid using the linked network or backpack tank, and repair Mending items. Tom's Simple Storage does not support fluid transfers. |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_battery_upgrade.png" alt="Remote Battery" width="32"> | **Remote Battery** | Charge FE items in your hands, armor, inventory or backpack with energy from the linked network or the backpack's Battery Upgrade. Tom's Simple Storage does not support energy. |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_auto_smelting_upgrade.png" alt="Remote Auto-Smelting" width="32"> | **Remote Auto-Smelting** | Smelt items from the backpack, fetch fuel from the backpack or network, and send the results to either one. |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_crafting_upgrade.png" alt="Remote Crafting" width="32"> | **Remote Crafting** | Choose a recipe in the backpack and fill its empty crafting slots with ingredients from the backpack and linked network. Ingredients already in the grid stay in place. |
| | **Remote Terminal** | Browse and search the linked network from a backpack tab, take or insert items, and choose where Shift + click sends stacks. See the [guide](terminal). |

## Remote Battery

Craft it from Sophisticated's Battery Upgrade. It can share a backpack with a Battery Upgrade and takes no inventory columns; a backpack holds one Remote Battery.

1. Install it in the backpack and [link it](linking) to your network.
2. Use the three toggles to choose what is charged: **hands and armor** (on by default), **player inventory** (on by default) and **items in this backpack** (off by default).
3. Choose **Linked network first** (default) or **Backpack first**. The backpack source is a Battery Upgrade installed in the same backpack; whatever the first source cannot cover comes from the other.

It charges items that accept Forge Energy (FE), at the same rate as the backpack's Battery Upgrade, while a player carries the backpack. Only single items are charged, never stacks or other backpacks. A placed backpack does not charge anything.

The network's own power always keeps 20% of its capacity, so charging never leaves the network without power; server administrators can change this share in the [configuration](configuration). Stored energy has no reserve and can be used up completely. Energy stored in the network comes first, before the network's own power:

- **AE2:** with Applied Flux installed (not available on 26.3), FE in FE storage cells and in energy blocks reached through storage buses is used first. After that, the network's own power is used, converted at 1 AE = 2 FE.
- **Refined Storage (1.21.1 and 26.1.2):** with Refined Types installed, FE in energy disks, energy storage blocks and energy blocks reached through external storage is used first. After that, the controller's energy is used.
- **Integrated Dynamics:** batteries and Integrated Tunnels energy interfaces on the network are all stored energy. FE and RF are the same unit, so no conversion is needed.

Tom's Simple Storage has no energy, so a Remote Battery linked to it pauses and shows a message in its tab.

## Remote Auto-Smelting

Craft it from Sophisticated's Auto-Smelting Upgrade; furnace slots and filters are kept. It cannot share a backpack with a Smelting or Auto-Smelting Upgrade.

1. Install it in the backpack and [link it](linking) to your network.
2. Add the items to smelt to the **input filter**, or switch that filter to a block list. Input comes only from the backpack.
3. Choose **Linked network first** (default) or **Backpack first** for the results. Whatever does not fit goes to the other destination, or waits in the output slot.
4. Optionally set the **fuel filter** and the **Fuel** button, which cycles through 1, 8 (default), 16, 32 and 64 items per network pull.

With an empty fuel filter, any fuel works, coal first, but tools and items carrying custom data are never taken from the network. With Backpack first, the network is used only when the backpack has no suitable fuel. Sophisticated's own fuel top-up from the backpack still applies.

Empty containers, such as the bucket left by a lava bucket, return to the network, then the backpack, or stay in the fuel slot. A placed backpack uses the nearest player within 3 blocks for network access; without one, it keeps smelting with what the backpack holds.

With JEI installed on Forge 1.20.1 or NeoForge 1.21.1/26.1.2/26.3, Remote Crafting can fill its grid from the backpack, player inventory, and linked network. Hold Shift while using the recipe transfer button to fill as many recipe batches as available items allow. When `Refill crafting grid` is enabled, crafting also retrieves a consumed ingredient from the linked network after local sources run out.

Use [Linking](linking) to connect an upgrade. See [Filters and source priority](filters) for allow/block filters, stored-item matching, and Backpack first versus Linked network first.
On **NeoForge 26.1.2**, all thirteen upgrades also support **SCC 1.6.5**, with the same plain-fluid limitation for Pump.

For manual controls, batch transfers, and the client visibility setting, see the [Remote Crafting guide](crafting).

Restock can retrieve several stacks of the same item in one click, up to available stock and backpack capacity. Very large requests may reach an operation limit; click again to continue.
