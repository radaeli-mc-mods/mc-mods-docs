---
title: Gyro Controller
description: One block that sets target tilt, yaw behavior and response for every gyroscope on a ship.
---

# Gyro Controller

The **Gyro Controller** commands every gyroscope on a ship from one place. Without it, gyroscopes just level the ship. With it, you choose a tilt to hold, how the ship handles turning, and how firmly it reacts.

Shaped recipe:

|   |   |   |
| --- | --- | --- |
| Brass Sheet | Gyroscopic Mechanism | Brass Sheet |
| Electron Tube | Block of Industrial Iron | Electron Tube |
| — | Comparator | — |

## One per ship

Place a single controller on the ship. If there are more, only one governs the ship and the others show **Inactive** in goggles with the note that another controller is active. On the ground, before the ship is assembled, the controller shows **On Ground**; assemble the ship to activate it.

## The screen

Right-click the controller to open its screen. Switch between **Simple** and **Advanced** at the top.

### Simple

- **Status** and **Ship power**: live state of the ship.
- **Feel**: pick **Gentle**, **Balanced** or **Firm**. If you tuned values by hand in Advanced, a note says custom tuning is active.
- **Strength**: overall stabilizing power. Lower it to steer more easily.
- **Turning**: **Free** (no yaw assist), **Steady** (resists spin) or **Lock Heading** (holds the compass heading).

### Advanced

- **Telemetry**: stability, capacity, standard units, current tilt X / Z and current heading.
- **Axis Stiffness**: **X stiffness** and **Z stiffness**. These override the stiffness of every individual gyroscope on the ship.
- **Target Attitude**: **Target X** and **Target Z**, the tilt in degrees along the ship's block grid. Hold Shift for 5° steps. **Level (0° / 0°)** returns to level.
- **Yaw Control**: **Free**, **Damp** or **Hold Heading**. With Hold Heading, **Target heading** is the direction to keep, and **Capture Current Heading** sets it to the way the ship points now.
- **Response Tuning**: **Omega (ω)**, **Damping (ζ)** and **Authority limit**. Omega and damping cannot go above the server's `omegaTarget` and `dampingRatio`; see [Configuration](configuration). **Reset Defaults** restores the starting values.

## Interaction with gyroscopes

While a controller governs the ship, its stiffness overrides each gyroscope's own X and Z stiffness. Gyroscope screens say **Ship Gyro Controller overrides stiffness**. See [Gyroscopes](gyroscopes#configuration-screen).

## Goggle readings

Goggles show the controller state (**Active**, **Inactive**, **On Ground**), stability and capacity, the yaw mode (**Free**, **Damp**, **Hold** with the heading) and the target tilt.

## For addon authors

Other mods can read and command the controller through the public API in `com.radaeli.createmoregyroscopes.api`: `GyroControlApi`, `AttitudeCommandTarget` and `GyroStatus`.

## Requirements and warnings

- The screen needs **R-Ui Lib** installed on the client.
- Do not use these and Aeroworks gyroscopes on the same ship: each mod controls the ship on its own.
