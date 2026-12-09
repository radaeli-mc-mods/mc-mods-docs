---
title: Avionics Computer and GPWS
---

# Avionics Computer and GPWS

![Avionics Computer in normal operation (left) and in a warning (right)](../../assets/avionics-computer.png)

The Avionics Computer is the heart of a craft. It reads every sensor on its network, gives each one a role, and runs a **GPWS** (Ground Proximity Warning System) on those readings. It warns you about terrain ahead, a fast descent, flying too low or banking too steeply. It is also the [Computer Craft](computer-craft#avionics-computer-api) entry point for the whole network.

It works like a real GPWS: **set it up once, then it just works.** There is nothing to arm and no thresholds to edit. The computer is active while it is in the world. You only choose a sensitivity and, if you want, turn individual functions off.

## Set it up

1. Place the Avionics Computer anywhere on the craft. It faces you when placed.
2. Connect it and the sensors to the same network, with the [Avionics Wire](avionics-network). A Radar Altimeter is required. Terrain Scanners are optional but add the terrain functions.
3. Open each Terrain Scanner's screen and set **Looks at** to the side of the craft it watches: front, rear, left or right. The computer never guesses the side from how the block is turned. A scanner without a side shows "side not set" on the computer.
4. Wire the alerts to a [Modular Table](modular-table) with lamps and buzzers, or read them with Computer Craft.

A [Modular Table](modular-table#dock-a-table-on-the-computer) mounted directly on the computer joins its network without any wire.

## The block

The front has a small screen and a test button:

| Screen | Meaning |
| --- | --- |
| Blinking cursor `>_` | Normal operation |
| Blinking amber `!` | Caution |
| Blinking red `!` | Warning, or the self-test |
| Steady amber `x` | GPWS INOP: the computer cannot work (see the screen for the reason) |

A freshly placed computer shows INOP until its first evaluation. **Click the button** to run a 3-second self-test that raises every function to Warning. **Click anywhere else** on the block to open its screen.

## The screen

- **Header:** the sensitivity and what matters now: `NORMAL`, `CAUTION · <function>`, `WARNING · <function>`, `GPWS INOP` (with the network reason) or `SELF-TEST`.
- **Sensors:** each sensor with its role and live reading, or its problem: "no recent reading", "other aircraft", "partial sweep", "side not set".
- **Functions:** each function is active, in caution or warning, INOP with a reason, or inhibited. **Click a function** to inhibit it or turn it back on. GPWS INOP cannot be inhibited.
- **Footer:** **Sensitivity** cycles low → normal → high. **Test** runs the self-test.

### Sensor roles

| Sensor | Role |
| --- | --- |
| The Radar Altimeter with the lowest valid height | Primary altimeter |
| Other Radar Altimeters | Secondary altimeter |
| Terrain Scanner | Front, rear, left or right scanner: the side chosen in its own screen |

The computer uses the nearest valid Attitude Reference Unit on the same aircraft for its bank angle, and falls back to its own orientation when no unit is available. The unit's Nose axis also determines the Pull up cone when available. Terrain scanners continue to provide directional information for terrain warnings. A **front** scanner with a complete scan provides coverage within its chosen aperture, including 30° or 35°. Narrowing the view does not indicate a sensor failure or INOP. Pull up can also use the altimeter’s time to ground when an installed scanner lacks complete front coverage.

## Missing readings and sensor health

A sensor can be operating without a measurement. The computer distinguishes this from a failed or unresponsive sensor. A function waiting for an altitude measurement, a complete sweep or a second trend sample displays **NO DATA** instead of a sensor failure.

The Radar Altimeter remembers its last valid distance. If that distance was in the upper 10% of its configured range and returns disappear, the GPWS treats the situation as **no terrain below** while the altimeter continues responding. This works above negative-Y terrain too. It does not display the old distance as a current altitude. When returns resume, the descent trend starts afresh to avoid a false drop. Obstacle warnings and actual sensor failures remain active.

Without near-range history, missing returns leave the altitude functions without data; they do not by themselves trigger GPWS INOP. An absent sensor, failed acquisition, lost availability response or incomplete network still can.

## Low flight and terrain ahead

Terrain ahead and obstacle-based Pull up alerts account for the aircraft’s direction of travel and climb or descent. During level flight, ground below the projected flight path does not trigger those obstacle alerts. Ground reached by a descending path, walls and raised terrain can still alert. A one-block margin below the sensor remains protected. While hovering or stationary, the sensor’s height is the reference; a vertical descent keeps ground contacts relevant.

For example, a scanner looking down onto flat ground five blocks below the aircraft can keep reporting that ground without raising Terrain ahead during level flight. A wall ahead at flight height still triggers the alert. You may choose a 35° aperture to concentrate the view ahead; it simply observes a smaller area.

The scanner’s own readings and redstone outputs still report detected ground. Too low, Sink rate and the altimeter’s time-to-ground protection remain independent and can still warn about dangerously low flight or descent.

## Functions

Values are gameplay values in blocks, blocks per second, seconds and degrees, not real aviation limits.

| Function | Alert |
| --- | --- |
| Terrain ahead | Caution for a contact threatening the flight path within 32 blocks (8 on approach). |
| Pull up | Immediate Warning for a contact threatening the flight path within 8 blocks in the 45° forward cone, or 2 seconds or less to the ground while descending. |
| Sink rate | Caution from 6 blocks/s of descent, Warning from 12. |
| Don't sink | Warning after losing 4 blocks or more right after takeoff or during a climb (5-second window). |
| Too low | Away from the ground: Caution at 8 blocks or less, Warning at 3; on approach, 3 and 1. |
| Bank angle | Caution from 30°, Warning from 45°. |
| GPWS INOP | Caution when the network is incomplete, there is no Radar Altimeter, or a sensor failed or stopped reporting. |

- **Sensitivity** shifts the limits by 20%. High warns earlier: distance limits grow, and the descent, altitude-loss and bank limits shrink.
- **Only one alert at a time**, the most urgent: Pull up, then Terrain ahead, Too low, Sink rate, Don't sink and Bank angle. Warnings come before cautions. GPWS INOP only shows when no risk alert is active.
- **On the ground** (very low and almost still for a second) the risk functions stay quiet.
- Alerts need two readings in a row to start and to clear, except Pull up, which fires on the first.
- **Unavailable functions explain why:** missing measurements, partial sweeps and trend settling show NO DATA. Missing required sensors show INOP with a reason. A partial sweep with no contact is never treated as a clear path.

The computer never scans terrain itself and never loads chunks. It uses what the sensors already measured, at the same rate as the sensors.

## Older worlds

The GPWS Computer from earlier builds loads as an Avionics Computer and keeps its sensitivity. Profiles, modes and custom rules are gone. Lua programs must use the `avionics_computer` peripheral instead of `gpws`.

## Systems alerts

Below the GPWS, the computer screen has a separate **Systems** section for the health of the craft: Create overstress and the fluid and energy levels read by System Probes. Each group can be inhibited on its own. See [Aircraft systems](aircraft-systems).
