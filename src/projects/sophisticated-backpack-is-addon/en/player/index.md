---
title: Install and use
description: Requirements and first steps for Digital Storage Expansion.
---

# Install and use

Install Digital Storage Expansion on both the client and server, with the matching Sophisticated Backpacks and Sophisticated Core versions.

| Minecraft | Loader | Sophisticated Backpacks | Sophisticated Core |
| --- | --- | --- | --- |
| 26.3 | NeoForge 26.3.0.119+ | 3.26.30+ | 1.5.53+ |
| 26.1.2 | NeoForge 26.1.2.124+ | 3.26.20+ | 1.5.34+ |
| 1.21.1 | NeoForge 21.1.238 or newer | 3.26.3 or newer | 1.5.1 or newer |
| 1.20.1 | Forge 47.4.10 or newer | 3.26.12 or newer | 1.5.10 or newer |

Choose any supported storage mod and its compatible version for your game and loader:

| Network | 1.21.1 NeoForge | 1.20.1 Forge |
| --- | --- | --- |
| Applied Energistics 2 | 19.2.18 or newer | 15.4.11 |
| Refined Storage | 2.0.9 or newer | 1.12.4 |
| Tom's Simple Storage | 2.4.2 or newer | 1.7.1 |
| Super Cool Calculator (SCC 1.5.3+) | NeoForge 1.21.1 | Not supported |

For Minecraft **26.3**, use Java **25** and the matching versions: **AE2 26.3.3-alpha** with **GuideME 26.3.7-alpha**, or **Tom's Storage 2.12.4**. Integrated Dynamics versions are listed below. Refined Storage and SCC have no version for Minecraft 26.3.

For Minecraft **26.1.2**, use Java **25** and the matching versions: **AE2 26.1.13-beta** with **GuideME 26.1.14-beta**, **Refined Storage 3.2.1**, **Tom's Storage 2.10.3**, or **SCC 1.6.5**. The table above lists backend versions for Minecraft 1.21.1 and 1.20.1.

Storage mods are optional dependencies. You can install more than one; each upgrade remains linked to the network you selected for it. All supported networks support item upgrades where available. Remote Pump's fluid transfer works with AE2 and Refined Storage on both loaders, and SCC on NeoForge; Integrated Dynamics with Integrated Tunnels supports fluids on every supported target. Tom's Simple Storage is item-only.

Remote Battery also draws FE kept in network storage when an energy storage addon is installed: Applied Flux for AE2 (Forge 1.20.1 and NeoForge 1.21.1/26.1.2) and Refined Types for Refined Storage (NeoForge 1.21.1 and 26.1.2). Both are optional; see [Remote Battery](upgrades#remote-battery).

For **Integrated Dynamics**, install the matching versions below on both client and server, alongside Integrated Tunnels. These are the dependency sets used by the current addon branch. Integrated Terminals and Integrated Crafting are optional. All nine remote upgrades are supported, including Remote Pump fluids. Follow the Omni setup in [Linking](linking).

| Minecraft | Integrated Dynamics | Integrated Tunnels | Cyclops Core | Common Capabilities |
| --- | --- | --- | --- | --- |
| 1.20.1 | 1.31.4 | 1.9.0 | 1.22.5 | 2.9.11 |
| 1.21.1 | 1.38.2 | 1.13.0 | 1.30.0 | 2.11.6 |
| 26.1.2 | 1.37.1 | 1.13.2 | 1.31.5 | 2.11.8 |
| 26.3 | 1.33.4 | 1.9.6 | 1.30.0 | 2.11.8 |

On Forge **1.20.1** and NeoForge **1.21.1 / 26.1.2 / 26.3**, craft a Sophisticated backpack with one **Crystalized Menril Chunk** from Integrated Dynamics to apply its cyan backpack appearance. The backpack keeps its contents and upgrades. Dyeing it again removes this appearance. The variant is also available in the creative tab and its recipe is shown in JEI when those mods are installed.

## First steps

1. Craft one of the eight storage upgrades from its matching advanced Sophisticated Backpacks upgrade, 3 diamonds, 2 Ender Pearls, and 2 redstone dust. Remote Crafting uses the regular Crafting Upgrade with the same materials.
2. Hold that upgrade and **Shift-right-click** a compatible network block. Use an ME Wireless Access Point for AE2, a Controller for Refined Storage, a Storage Terminal for Tom's Simple Storage, or a Network Antenna for SCC on NeoForge 1.21.1 or 26.1.2.
3. Put the linked upgrade into a backpack upgrade slot and open its tab to configure it.
4. Use the upgrade's controls or automatic behavior in game. See [Linking](linking), [Filters and source priority](filters), and the [upgrade catalog](upgrades).

The upgrade uses the network's own wireless setup, range, and permissions. Linking does not grant access that your network would otherwise deny.

See [Configuration](configuration) for the mod's configuration-file status.
