---
title: Linking
description: Link a remote upgrade to AE2, Refined Storage, or Tom's Simple Storage.
---

# Linking

Each remote upgrade stores its own link to one network endpoint. All thirteen upgrade types use the same linking method; each type can link to Applied Energistics 2, Refined Storage, Tom's Simple Storage, or Integrated Dynamics with Integrated Tunnels. On NeoForge 1.21.1 with SCC 1.5.3+, or 26.1.2 with SCC 1.6.5, they can also link to Super Cool Calculator. Refined Storage and Super Cool Calculator are not available on NeoForge 26.3. You do not need a network-specific version of the upgrade.

## Link an upgrade

1. Craft the remote upgrade you want to use.
2. Hold it in either hand.
3. **Shift-right-click** a compatible block belonging to the network you want to use:
   - **AE2:** Controller, Terminal, ME Wireless Access Point, or any other online network device, except cables. For a terminal mounted on a cable, click the terminal itself. The same network must have an active ME Wireless Access Point covering your position.
   - **Refined Storage:** Controller, Grid, or any other active device on the network, except cables.
   - **Tom's Simple Storage:** Storage/Crafting Terminal, Inventory Connector, or another connected network device, except plain and framed cables. Functional inventory cable connectors are supported. The network must have an available terminal; its normal access rules still apply.
   - **SCC (NeoForge 1.21.1 or 26.1.2):** Controller, Terminal, Network Antenna, or another online network device, except cables. The network must have a Network Antenna with valid coverage. On a multipart host, click the device itself.
4. A confirmation appears when the link is saved. Put the upgrade into a backpack upgrade slot and open its tab to configure the function.

## How a linked upgrade looks

The upgrade changes appearance with its link, in slots, in hand, and in the world:

- **Unlinked:** a green screen with the upgrade's icon in its original colors.
- **Linked:** a dark screen, and the icon takes the color of the network: purple for Applied Energistics 2, blue for Refined Storage, oak brown for Tom's Simple Storage, gold for Super Cool Calculator, and Menril cyan for Integrated Dynamics.
- **Corners:** the four corners always show the supported networks, one each (AE2 top left, SCC top right, Tom's Simple Storage bottom left, Refined Storage bottom right).

When you link an upgrade, a short animation plays: the network color runs around the frame from its corner, sweeps across the screen, and settles. Switching to another network plays the same animation from the previous network's look. Unlinking by crafting returns straight to the green look without animation.

<img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrade_link_states.png" alt="Remote Feeding Upgrade unlinked, then linked to Applied Energistics 2, Refined Storage, Tom's Simple Storage, Super Cool Calculator, and Integrated Dynamics" width="504">

The player must be allowed to interact with the block and access the network. Network availability, wireless range, and permissions remain controlled by the storage mod. The upgrade does not create wireless access or bypass these rules.

## Integrated Dynamics

Available on Forge 1.20.1 and NeoForge 1.21.1/26.1.2/26.3 with Integrated Dynamics and Integrated Tunnels.

1. Connect an **Omni-Directional Connector** to your Integrated network and connect item or fluid interfaces to the storage you want to use.
2. Hold a remote upgrade and **Shift-right-click the Omni**, or another connected functional part on the same network. Plain cables cannot be linked.
3. Install the upgrade in your backpack. For example, use **Deposit** to send backpack items to the connected storage, or **Restock** to bring items back.

You do not need a Portable Storage Terminal in your inventory. The link stays anchored to the selected Omni; an unavailable Omni pauses remote access. The upgrade uses the network’s channels and resource filters. Remote Crafting fetches existing ingredients and does not request autocrafting. The linked icon is Menril cyan with a small top accent.

## Change or remove a link

To switch networks, hold the upgrade and Shift-right-click a compatible block in the new network. The new endpoint replaces the old link; the upgrade's filters and other settings stay with it.

To unlink while keeping the settings, craft the upgrade by itself in a crafting grid. This removes its network endpoint. Crafting or relinking is temporarily blocked while an upgrade has items or fluids pending recovery; recover those first.

An upgrade can report that its network is unavailable if the backend mod is missing, the endpoint is unloaded or missing, its dimension is unavailable, or access is denied. The stored link is retained when a backend mod is absent.

If a delivery cannot be confirmed, the upgrade keeps its pending resource record and pauses automatic retries. Relinking and unlinking remain blocked while that record exists.

Integrated Tunnels is required for these transfers. All thirteen remote upgrades can use the linked network, including Remote Pump for fluids.

## Infinity Boosters

With AE Infinity Booster or RS Infinity Booster installed, an Infinity Card in the linked network extends access across the same dimension. A Dimension Card extends access across dimensions. The card must be in use on the network.
