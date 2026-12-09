---
title: Display Link
description: Show instrument readings with Create's Display Link, without redstone or a computer.
---

# Display Link

Create's **Display Link** can write the mod's readings to signs, Display Boards, Nixie Tubes and Create's other targets. It needs no Avionics Wire, redstone or CC:Tweaked.

## Set it up

1. Holding a Display Link, click the **target** (sign, Display Board or Nixie Tube).
2. Place the link **against the instrument**. On a Modular Table, this places the link without operating the module underneath.
3. Open the link to choose the first target line and the source options.

Create's usual rules for range and powered Display Boards apply. On an aircraft, keep the instrument and the target on the same aircraft. Text refreshes every 10 ticks.

## Sources

**Format** offers full text or **compact** (value only), made for Nixie Tubes, which show two characters per block.

| Instrument | Full text example | Compact |
| --- | --- | --- |
| Radar Altimeter | `AGL: 48 m` | `48` |
| Terrain Scanner | `OBS: 34 m`, or `OBS: CLEAR` | `34`, or `CLR` |
| Advanced Terrain Scanner | `L: -- F: 22m R: 45m` | `-- 22 45` |
| Attitude Reference Unit (heading, pitch and roll, or all) | `HDG 045°`, `P +04° R -12°` | `045`, `+04 -12` |
| Avionics Computer, GPWS Status | `GPWS: NORMAL`, `WARNING: PULL UP` | `OK`, `WARN` |
| Avionics Computer, Systems Status | `SYSTEMS: NORMAL`, `CAUTION: OVERSTRESS` | State only |
| System Probe | `Fuel: 42%` | `42` |
| Modular Table with an FMS | `DST: Airfield` / `312 m · 045°` | `312 045` |

`---` means there is no reading. `INOP` means the instrument stopped responding. On the Advanced scanner, `--` is a sector with no contact and `??` a sector that was not checked, which is never shown as clear. Multi-line targets show up to four lines of GPWS alerts and sensor health, and count the rest as `+N MORE`. An FMS without a selected waypoint shows `NO DEST`.
