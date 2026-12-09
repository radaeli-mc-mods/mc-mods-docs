---
title: Configuration
description: Every option in the mod configuration file.
---

# Configuration

## `create_more_gyroscopes-common.toml`

- **Format:** TOML
- **Location:** the `config` folder of the game instance or server
- **Applies to:** Create Aeronautics: More Gyroscopes 0.1.0-beta.1, NeoForge 1.21.1
- **Created:** when the game or server starts with the mod

In multiplayer, the server's file decides how ships are stabilized. This file is not sent to players, so keep the client's copy identical if you change stress values, or goggles may show different numbers. Restart the game or server after editing.

### Default file

```toml
[gyroscope]
	#Target natural frequency in rad/s.
	# Default: 3.0
	# Range: 0.1 ~ 10.0
	omegaTarget = 3.0
	#Closed-loop damping ratio.
	# Default: 0.9
	# Range: 0.1 ~ 2.0
	dampingRatio = 0.9
	#Ship inertia stabilized by one gyro at reference RPM.
	# Default: 5000.0
	# Range: 100.0 ~ 1000000.0
	authorityPerUnit = 5000.0
	#Fraction of observed external disturbances cancelled.
	# Default: 1.0
	# Range: 0.0 ~ 1.0
	feedForwardGain = 1.0
	#Exponential disturbance filter factor per physics substep.
	# Default: 0.2
	# Range: 0.01 ~ 1.0
	feedForwardSmoothing = 0.2
	#Fraction of yaw rate damped per second at full authority.
	# Default: 1.0
	# Range: 0.0 ~ 20.0
	yawDamping = 1.0
	#RPM at which effectiveness saturates.
	# Default: 256.0
	# Range: 1.0 ~ 4096.0
	referenceRpm = 256.0
	#Stress impact in SU per RPM.
	# Default: 16.0
	# Range: 0.0 ~ 1024.0
	stressImpact = 16.0

	[gyroscope.slab]
		#Stabilizing capacity relative to the standard gyroscope.
		# Default: 0.5
		# Range: 0.01 ~ 10.0
		authorityMultiplier = 0.5
		#Stress impact relative to the standard gyroscope.
		# Default: 0.5
		# Range: 0.0 ~ 10.0
		stressMultiplier = 0.5

	[gyroscope.inline]
		#Stabilizing capacity relative to the standard gyroscope.
		# Default: 0.75
		# Range: 0.01 ~ 10.0
		authorityMultiplier = 0.75
		#Stress impact relative to the standard gyroscope.
		# Default: 0.75
		# Range: 0.0 ~ 10.0
		stressMultiplier = 0.75

	[gyroscope.mini]
		#Stabilizing capacity relative to the standard gyroscope.
		# Default: 0.25
		# Range: 0.01 ~ 10.0
		authorityMultiplier = 0.25
		#Stress impact relative to the standard gyroscope.
		# Default: 0.25
		# Range: 0.0 ~ 10.0
		stressMultiplier = 0.25
```

The [Gyro Controller](gyro-controller) cannot exceed these limits: its **Omega** is capped by `gyroscope.omegaTarget` and its **Damping** by `gyroscope.dampingRatio`. Presets scale within those caps.

## Options

Ranges include both ends. NeoForge corrects missing or out-of-range values when it loads the file. The standard gyroscope is the unit of measure, so it has no multipliers.

| Key | Effect | Type | Default | Accepted |
| --- | --- | --- | --- | --- |
| `gyroscope.omegaTarget` | Target response frequency in rad/s. Higher values level the ship faster. | Decimal | `3.0` | `0.1` – `10.0` |
| `gyroscope.dampingRatio` | Damping ratio. Higher values suppress oscillation more strongly. | Decimal | `0.9` | `0.1` – `2.0` |
| `gyroscope.authorityPerUnit` | Average ship inertia one standard unit stabilizes at the reference speed. | Decimal | `5000.0` | `100.0` – `1000000.0` |
| `gyroscope.feedForwardGain` | Fraction of observed outside disturbances that is cancelled. `0.0` turns this off. | Decimal | `1.0` | `0.0` – `1.0` |
| `gyroscope.feedForwardSmoothing` | How quickly the disturbance estimate follows new readings, per physics substep. | Decimal | `0.2` | `0.01` – `1.0` |
| `gyroscope.yawDamping` | Fraction of turning speed removed per second at full strength. `0.0` turns this off. | Decimal | `1.0` | `0.0` – `20.0` |
| `gyroscope.referenceRpm` | RPM at which a gyroscope reaches full strength. | Decimal | `256.0` | `1.0` – `4096.0` |
| `gyroscope.stressImpact` | Stress in SU per RPM of the standard gyroscope. `0.0` removes the stress cost. | Decimal | `16.0` | `0.0` – `1024.0` |
| `gyroscope.slab.authorityMultiplier` | Strength of the slab gyroscope in standard units; multiplies `authorityPerUnit`. | Decimal | `0.5` | `0.01` – `10.0` |
| `gyroscope.slab.stressMultiplier` | Stress of the slab gyroscope relative to the standard one; multiplies `stressImpact`. | Decimal | `0.5` | `0.0` – `10.0` |
| `gyroscope.inline.authorityMultiplier` | Strength of the inline gyroscope in standard units; multiplies `authorityPerUnit`. | Decimal | `0.75` | `0.01` – `10.0` |
| `gyroscope.inline.stressMultiplier` | Stress of the inline gyroscope relative to the standard one; multiplies `stressImpact`. | Decimal | `0.75` | `0.0` – `10.0` |
| `gyroscope.mini.authorityMultiplier` | Strength of the mini gyroscope in standard units; multiplies `authorityPerUnit`. | Decimal | `0.25` | `0.01` – `10.0` |
| `gyroscope.mini.stressMultiplier` | Stress of the mini gyroscope relative to the standard one; multiplies `stressImpact`. | Decimal | `0.25` | `0.0` – `10.0` |

## Example: stronger mini gyroscopes

This partial example makes two minis worth one standard unit, at double their usual stress:

```toml
[gyroscope.mini]
    authorityMultiplier = 0.5
    stressMultiplier = 0.5
```
