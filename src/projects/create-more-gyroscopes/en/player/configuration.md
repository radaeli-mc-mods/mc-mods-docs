---
title: Configuration
description: Every option in the mod configuration file.
---

# Configuration

## `create_more_gyroscopes-common.toml`

This common TOML file is in the instance or server `config` directory and is created on startup. Restart after editing. The server controls stabilization. Keep client values aligned for matching goggles readings.

### Default values

```toml
[gyroscope]
omegaTarget = 3
dampingRatio = 0.9
authorityPerUnit = 5000
feedForwardGain = 1
feedForwardSmoothing = 0.2
yawDamping = 1
referenceRpm = 256
stressImpact = 16

[gyroscope.slab]
authorityMultiplier = 0.5
stressMultiplier = 0.5

[gyroscope.inline]
authorityMultiplier = 0.75
stressMultiplier = 0.75

[gyroscope.mini]
authorityMultiplier = 0.25
stressMultiplier = 0.25

[gyroscope.electric]
authorityMultiplier = 1
maxFePerTick = 20
idleFePerTick = 2
bufferCapacity = 500

[gyroscope.passive]
authorityMultiplier = 1

[gyroscope.mini_battery]
authorityMultiplier = 0.25
maxFePerTick = 5
idleFePerTick = 1
batteryCapacity = 90000
maxChargeRate = 200
```

### Options

All ranges are inclusive. NeoForge corrects invalid values on load. Decimal options use decimal numbers, while energy options use integers.

#### `gyroscope`

| Key | Effect | Type | Default | Range |
| --- | --- | --- | --- | --- |
| `gyroscope.omegaTarget` | Target response frequency (rad/s). | Decimal | 3 | 0.1 – 10 |
| `gyroscope.dampingRatio` | Damping ratio. | Decimal | 0.9 | 0.1 – 2 |
| `gyroscope.authorityPerUnit` | Ship inertia stabilized by one standard gyro. | Decimal | 5000 | 100 – 1000000 |
| `gyroscope.feedForwardGain` | Fraction of external disturbances cancelled. | Decimal | 1 | 0 – 1 |
| `gyroscope.feedForwardSmoothing` | Disturbance filter factor per physics substep. | Decimal | 0.2 | 0.01 – 1 |
| `gyroscope.yawDamping` | Yaw rate damping per second at full authority. | Decimal | 1 | 0 – 20 |
| `gyroscope.referenceRpm` | RPM at full effectiveness. | Decimal | 256 | 1 – 4096 |
| `gyroscope.stressImpact` | Stress in SU per RPM. | Decimal | 16 | 0 – 1024 |

#### `gyroscope.slab`

| Key | Effect | Type | Default | Range |
| --- | --- | --- | --- | --- |
| `gyroscope.slab.authorityMultiplier` | Capacity relative to standard. | Decimal | 0.5 | 0.01 – 10 |
| `gyroscope.slab.stressMultiplier` | Stress relative to standard. | Decimal | 0.5 | 0 – 10 |

#### `gyroscope.inline`

| Key | Effect | Type | Default | Range |
| --- | --- | --- | --- | --- |
| `gyroscope.inline.authorityMultiplier` | Capacity relative to standard. | Decimal | 0.75 | 0.01 – 10 |
| `gyroscope.inline.stressMultiplier` | Stress relative to standard. | Decimal | 0.75 | 0 – 10 |

#### `gyroscope.mini`

| Key | Effect | Type | Default | Range |
| --- | --- | --- | --- | --- |
| `gyroscope.mini.authorityMultiplier` | Capacity relative to standard. | Decimal | 0.25 | 0.01 – 10 |
| `gyroscope.mini.stressMultiplier` | Stress relative to standard. | Decimal | 0.25 | 0 – 10 |

#### `gyroscope.electric`

| Key | Effect | Type | Default | Range |
| --- | --- | --- | --- | --- |
| `gyroscope.electric.authorityMultiplier` | Capacity relative to standard. | Decimal | 1 | 0.01 – 10 |
| `gyroscope.electric.maxFePerTick` | Full-load FE/t. | Integer | 20 | 1 – 100000 |
| `gyroscope.electric.idleFePerTick` | Idle FE/t, capped at maximum draw. | Integer | 2 | 0 – 100000 |
| `gyroscope.electric.bufferCapacity` | Buffer in FE, at least ten times maximum draw; lost on break. | Integer | 500 | 10 – 10000000 |

#### `gyroscope.passive`

| Key | Effect | Type | Default | Range |
| --- | --- | --- | --- | --- |
| `gyroscope.passive.authorityMultiplier` | Capacity relative to standard. | Decimal | 1 | 0.01 – 10 |

#### `gyroscope.mini_battery`

| Key | Effect | Type | Default | Range |
| --- | --- | --- | --- | --- |
| `gyroscope.mini_battery.authorityMultiplier` | Capacity relative to standard. | Decimal | 0.25 | 0.01 – 10 |
| `gyroscope.mini_battery.maxFePerTick` | Full-load FE/t. | Integer | 5 | 1 – 100000 |
| `gyroscope.mini_battery.idleFePerTick` | Idle FE/t, capped at maximum draw. | Integer | 1 | 0 – 100000 |
| `gyroscope.mini_battery.batteryCapacity` | Battery capacity in FE. | Integer | 90000 | 100 – 100000000 |
| `gyroscope.mini_battery.maxChargeRate` | Maximum recharge in FE/t. | Integer | 200 | 1 – 100000 |

The standard gyroscope defines the baseline. Only kinetic variants have a stress multiplier. Passive units damp rotation without active leveling. The controller's Omega and Damping are capped by `omegaTarget` and `dampingRatio`. See [Gyro Controller](gyro-controller).
