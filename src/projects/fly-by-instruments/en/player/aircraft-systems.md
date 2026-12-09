---
title: Aircraft systems
description: Watch fuel, batteries and Create stress with the System Probe, Systems alerts and Gauge Module.
---

# Aircraft systems

Aircraft systems watch what happens inside your craft: fuel and other fluids, stored energy and Create kinetic load. These alerts are separate from the GPWS.

## Sources

| Source | What it reports | How to connect it |
| --- | --- | --- |
| System Probe | Fluid or energy of the tank or battery behind it | The probe is its own wire connector |
| Create Stressometer | Stress used, capacity and overstress | Wire Connector on any face |
| Create Speedometer | Rotation speed | Wire Connector on any face |

A source on another aircraft counts as absent, so a ship never warns about another ship's tanks.

## System Probe

Mount it on **any face** of a tank or battery. It works with Create Fluid Tanks and with addon tanks and accumulators that expose the standard NeoForge fluid or energy interfaces. It needs the block behind it and drops if that block is removed.

Right-click it to configure; changes apply at once.

| Setting | Choices | Default |
| --- | --- | --- |
| Name | Up to 24 characters; **Default** restores it | `Fuel` for fluid, `Battery` for energy |
| Mode | Auto (fluid if present, otherwise energy), Fluid, Energy | Auto |
| Caution and Warning | Fill percentage, in steps of 5% | 20% and 5% |
| Inverted | Alert when the container is getting **full** instead; caution must then be below warning | Off |

Probes with the same name share one alert, and the Gauge Module adds their contents. Use different names, such as `Fuel L` and `Fuel R`, for separate alerts. The probe also emits redstone from its faces, from 1 to 15 with the fill level and 0 when empty or without a reading.

## Alerts

The [Avionics Computer](avionics-computer) screen shows a **Systems** section with three groups you can inhibit independently:

| Group | Caution | Warning |
| --- | --- | --- |
| Overstress | Stress at 90% or more | Overstressed |
| Low fluid | A fluid probe reaches its caution level | A fluid probe reaches its warning level |
| Low energy | An energy probe reaches its caution level | An energy probe reaches its warning level |

Show them on [lamps and buzzers](modular-table#lamps-and-buzzers) per group, per probe name, or together with the GPWS.

## Gauge Module

A lit 2×1 bar for a [Modular Table](modular-table), which can also stand upright as 1×2. Right-click it to choose the **source**: a probe name, a Stressometer, a Speedometer, or **Auto** (the first source found, probes first). The bar is brass in normal operation, amber in caution and red in warning, and shows dashes without data. A Speedometer is scaled against 256 RPM in either direction.

## Example: a low fuel lamp

1. Mount a System Probe on your fuel tank.
2. Run an [Avionics Wire](avionics-network) from the probe to a connector on the Avionics Computer, and connect your Modular Table to the same network.
3. Add a Lamp Module and set its indication to the `Fuel` probe.
4. When the tank drops to 20% the lamp turns amber; at 5% it turns red.
