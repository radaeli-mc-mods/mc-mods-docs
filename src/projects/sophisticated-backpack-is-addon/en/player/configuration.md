---
title: Configuration
description: "Client and server configuration files: Remote Crafting visibility and Remote Battery network reserve."
---

# Configuration

Digital Storage Expansion provides a client configuration file and a server configuration file on Forge 1.20.1 and NeoForge 1.21.1 / 26.1.2 / 26.3. The client file applies only to the player’s client; the server file applies to the whole server or world.

## Client file

- **File:** config/sophisticated_backpacks_digital_storages_expansion-client.toml
- **Format:** TOML
- **Who it affects:** the client where the file is stored; it does not change server settings.
- **Purpose:** controls whether Remote Crafting’s manual recipe selector and **Fetch ingredients** button are shown.

The loader creates this file when client configuration loads. Close and restart the client after manual edits. The in-game visibility toggle saves and applies its choice immediately. Invalid enum values use the default `AUTO`.

Forge 1.20.1 / NeoForge 1.21.1 / NeoForge 26.1.2 / NeoForge 26.3:

```toml
[crafting]
	#Controls when the recipe selector and Fetch ingredients button are shown.
	#Allowed Values: AUTO, SHOW, HIDE
	manualControls = "AUTO"
```

### crafting.manualControls

| Type | Default | Accepted values | Effect |
| --- | --- | --- | --- |
| Enum | AUTO | AUTO, SHOW, HIDE | AUTO shows manual controls unless JEI transfer is ready for the open backpack screen. SHOW always displays them. HIDE always conceals them. |

The button in the Remote Crafting tab saves an explicit SHOW or HIDE choice. To restore automatic behavior, set manualControls to AUTO in this file. The setting does not change the crafting grid, selected recipe, result, source priority, or refill behavior.

## Server file

- **File:** `sophisticated_backpacks_digital_storages_expansion-server.toml`; on NeoForge 26.3, `sophisticated_backpacks_digital_storages_expansion-synced.toml`
- **Location:** `config/` on NeoForge 1.21.1, 26.1.2 and 26.3; `<world>/serverconfig/` on Forge 1.20.1.
- **Format:** TOML
- **Who it affects:** every player on the server or single-player world; edit it on the server.
- **Purpose:** sets how much energy Remote Battery leaves in a linked network.

The loader creates this file when the server or world starts. Edit it while the server is stopped, or restart after editing.

Minecraft 26.3 does not read the `-server.toml` file of an earlier version. If you changed a value there, set it again in the `-synced.toml` file.

NeoForge 1.21.1 / NeoForge 26.1.2 / NeoForge 26.3:

```toml
[remoteBattery]
	#Fraction of a linked network's own power capacity that Remote Battery never drains (anti-blackout floor). Energy kept in network storage (FE cells, Integrated Dynamics batteries) has no reserve.
	# Default: 0.2
	# Range: 0.0 ~ 1.0
	networkReserveRatio = 0.2
```

Forge 1.20.1:

```toml
[remoteBattery]
	#Fraction of a linked network's own power capacity that Remote Battery never drains (anti-blackout floor). Energy kept in network storage (FE cells, Integrated Dynamics batteries) has no reserve.
	#Range: 0.0 ~ 1.0
	networkReserveRatio = 0.2
```

### remoteBattery.networkReserveRatio

| Type | Default | Accepted values | Effect |
| --- | --- | --- | --- |
| Decimal | 0.2 | 0.0 to 1.0, inclusive | Share of the linked network's own power capacity that Remote Battery never takes. With 0.2, charging from network power stops once the network holds 20% of its power capacity. 0.0 lets it use all network power; 1.0 prevents it from using network power. |

When the file loads, values outside the range are corrected to the nearest limit and non-numeric values to the default. The setting only limits the network's own power (AE2 grid, Refined Storage controller, SCC). Energy stored in the network (Applied Flux and Refined Types FE storage, Integrated Dynamics batteries) and energy from a Battery Upgrade in the backpack are not reserved. See [Remote Battery](upgrades#remote-battery).

Remote Battery charges at the rate of Sophisticated Backpacks' Battery Upgrade, set in that mod's own configuration.

Upgrade filters, source priority, and other function settings are saved on each upgrade item and changed in its backpack tab. See [Filters and source priority](filters), the [upgrade catalog](upgrades), and the [Remote Crafting guide](crafting).

Remote Pump uses Sophisticated Backpacks pump settings for fluid filter slots and throughput calculation. Those settings belong to Sophisticated Backpacks, not this addon; consult that mod’s configuration documentation for their file location and behavior.
