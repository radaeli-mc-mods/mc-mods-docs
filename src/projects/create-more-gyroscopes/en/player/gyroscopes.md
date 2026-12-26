---
title: Gyroscopes
description: Shapes, placement, recipes, redstone control and goggle readings.
---

# Gyroscopes

All gyroscopes level an assembled ship toward the world's vertical and slow down its turning. They differ in size, mounting, strength and cost.

| Gyroscope | Size | Units | Stress per RPM | At 256 RPM | Mass |
| --- | --- | --- | --- | --- | --- |
| Gyroscope | Full block | 1 | 16 | 4096 SU | 4 |
| Slab Gyroscope | Half block | 0.5 | 8 | 2048 SU | 2 |
| Inline Gyroscope | 14×14 px section, 16 px along the shaft | 0.75 | 12 | 3072 SU | 3 |
| Mini Gyroscope | 8×8×8 px (floor mount) | 0.25 | 4 | 1024 SU | 1 |

Units and stress are default values; see [Configuration](configuration).

## Gyroscope

Click the underside of a block to hang it from the ceiling; any other face places it floor-mounted. The shaft connects on the mounting side: below on the floor, above on the ceiling.

Shaped recipe:

|   |   |   |
| --- | --- | --- |
| — | Create Flywheel | — |
| Metal Girder | Gyroscopic Mechanism | Metal Girder |
| — | Shaft | — |

## Slab Gyroscope

Placed like the standard gyroscope, but it occupies only the lower or upper half of its block. Connect a shaft on the mounting side. The inspection windows show the shaft beneath the brass rotor in its open iron housing.

Shaped recipe:

|   |   |   |
| --- | --- | --- |
| Block of Industrial Iron | Gyroscopic Mechanism | Block of Industrial Iron |
| — | Shaft | — |

## Inline Gyroscope

Two open iron bearings frame a brass rotor, with the shaft visible between both ends. Its 14×14-pixel section leaves a small recess around the shaft line; it spans the full 16 pixels along the shaft. The selection and collision box follows this shape on all three axes.

Place it in a shaft line. It lines up with an adjacent shaft; without one it follows the direction you look. While sneaking next to a shaft it uses the axis of the face you click. Rotation passes through both ends, on any of the three axes. It levels the ship the same way on every axis.

Shaped recipe:

|   |   |   |
| --- | --- | --- |
| — | Shaft | — |
| Iron Sheet | Gyroscopic Mechanism | Iron Sheet |
| — | Shaft | — |

## Mini Gyroscope

Sticks to the face you click, on any of six sides. Its exposed brass rotor sits on a compact iron bearing foot, with a shaft 4 pixels long connecting from behind. The footprint is 8×8 pixels and the neutral height is 8 pixels when floor-mounted. On walls, the rotor stays upright and the selection box extends 10 pixels from the mounting face. The recessed base keeps its signal strips even where adjacent redstone dust does not visually reach it.

Shaped recipe:

|   |   |   |
| --- | --- | --- |
| Brass Sheet | Gyroscopic Mechanism |  |
| — | Shaft |  |

## Power

A gyroscope reaches full strength at 256 RPM; slower speeds give proportionally less, and the direction of rotation does not matter. It spins up gradually after the speed changes.

Every gyroscope on a ship feeds one shared controller, so their position on the ship does not matter. A gyroscope without power still counts toward the installed size: it can weaken the response in proportion to its units.

The Gyroscopic Mechanism in the recipes comes from Create Aeronautics. Each gyroscope item's tooltip shows its default power factor, the leveling strength compared with a standard Gyroscope at the same RPM: 100%, 50%, 75% and 25%.

## Redstone control

Axes follow the ship's block grid.

| Signal arrives from | Releases |
| --- | --- |
| East or west | X axis |
| North or south | Z axis |

No signal keeps full correction. Strength 15 releases that gyroscope's whole share; values in between release part of it. On a mixed ship each gyroscope's share is proportional to its units and speed. A **Mini Gyroscope** ignores the side it is mounted on. The strips on the base plate light up with the signal.

## Shaftless variants

- **Electric Gyroscope** mounts on floors or ceilings and uses Forge Energy. At full load it draws 20 FE/t by default and 2 FE/t at idle. Its 500 FE buffer is lost on break.
- **Mini Battery Gyroscope** mounts on any face. Charge its 90,000 FE battery before flight. At 5 FE/t full load it lasts 15 minutes and retains charge when broken. The item bar and goggles show charge.
- **Passive Gyroscope** mounts on floors or ceilings and damps pitch, roll and yaw without power. It does not actively level the ship.

## Configuration screen

Right-click a gyroscope with an empty hand to open its screen.

- **Status**: **Stability**, **Fleet capacity**, **Power** and **Standard units** for this gyroscope.
- **Enabled**: **On** or **Off**. When off, this gyroscope contributes no authority to the ship.
- **X strength** and **Z strength**: the maximum stiffness on each axis.

Neighbouring redstone still applies: if its signal gives a lower cap, the redstone wins, and the screen shows **Redstone cap active** with the X and Z values. If a [Gyro Controller](gyro-controller) governs the ship, its stiffness overrides these values and the screen says **Ship Gyro Controller overrides stiffness**.

## Goggle readings

| Reading | Meaning |
| --- | --- |
| **Not spinning** | This gyroscope has no rotation |
| **Stabilized** | Stability is 95% or higher |
| **Low authority** | Stability is below 95% and installed units are under the needed units |
| **Settling** | Enough units; stability between 50% and 94% |
| **Correcting attitude** | Enough units; stability below 50% |
| **Standard units** | Installed size / size needed for this ship's inertia |

## Limits and troubleshooting

- Gyroscopes act only on assembled ships. In the world they just spin.
- On their own they do not hold a heading or a chosen tilt angle. Add a [Gyro Controller](gyro-controller) for that.
- If the ship reacts weakly, check that every gyroscope is powered and compare the installed and needed units.
- Do not use these and Aeroworks gyroscopes on the same ship: each mod controls the ship on its own.
