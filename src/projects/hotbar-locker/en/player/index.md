---
title: Install and use
description: Install Hotbar Locker and lock hotbar slots in game.
---

# Install and use

## Requirements

- **Minecraft 1.20.1:** Fabric Loader 0.17.2 + Fabric API 0.92.6+1.20.1, or Forge 47.4.0 (Java 17).
- **Minecraft 1.21.1:** Fabric Loader 0.16.9 + Fabric API 0.110.0+1.21.1, Forge 52.0.53, or NeoForge 21.1.236 (Java 21).
- **Minecraft 1.21.11:** Fabric Loader 0.20.1 + Fabric API 0.141.7+1.21.11, Forge 61.2.6, or NeoForge 21.11.48 (Java 21).
- **Minecraft 26.1.2:** Fabric Loader 0.20.1 + Fabric API 0.155.3+26.1.2, or NeoForge 26.1.2.124 (Java 25).
- **Minecraft 26.2:** Fabric Loader 0.20.1 + Fabric API 0.161.0+26.2, or NeoForge 26.2.0.93 (Java 25).
- **Minecraft 26.3:** Fabric Loader 0.20.1 + Fabric API 0.162.0+26.3, or NeoForge 26.3.0.83 (Java 25).
- Install the mod on both the client and server.
- Create is optional. On Minecraft 1.20.1 (Forge) and 1.21.1 (Fabric, Forge, and NeoForge), Hotbar Locker also protects locked slots from Create Toolbox equipment.

## Lock a slot

1. Open **Options → Controls → Key Binds** and find **Hotbar Locker**.
2. Assign a key to **Toggle hotbar slot lock**.
3. Select the hotbar slot to protect and press the assigned key.
4. Look for the gold frame, padlock, and confirmation message. Press the key again on that slot to unlock it.

Locks belong to your player and remain after saving, reconnecting, or respawning. The visual frame traces around the slot as it locks; the padlock appears after the trace. The selected slot's outline is gold while it remains locked.

## What a lock protects

Locks block automatic replacement. Pick block places an item in an unlocked hotbar slot when possible. If all hotbar slots are locked, Creative pick uses an available main-inventory slot; if there is no room, it leaves locked items alone. Create Toolbox equipment is redirected to an unlocked slot when possible and safely rejected when all hotbar slots are locked.

You can still select, use, consume, damage, and move locked items manually. Clearing the Creative inventory preserves locked hotbar stacks.

See [Configuration](configuration) for the key binding and the absence of editable mod configuration files.
