---
title: Sensors
---

# Sensors

This page covers the released sensor blocks: Radar Altimeter, Terrain Scanner, and Advanced Terrain Scanner. It explains placement, in-game controls, and redstone output. For Lua readings, use the [Computer Craft guide](computer-craft).

## Radar Altimeter

![Radar Altimeter model](../../assets/radar-altimeter.png)

Place the Radar Altimeter with its glass lens facing down. It measures clearance below the lens, up to the configured maximum range (128 blocks by default). It emits the `altitude` channel on every block face. Normal mapping assigns signal 0 to the lower distance limit and signal 15 to the upper limit; **Inverted** swaps these assignments. Values between the limits are scaled across the range. The default range is 0–32 blocks.

A missing altitude return does not by itself mean that the sensor has failed. The [GPWS](avionics-computer#missing-readings-and-sensor-health) uses its latest valid reading near the range limit to recognize flight beyond radar range while the sensor remains operating.

## Terrain Scanner

![Basic Terrain Scanner model](../../assets/terrain-scanner.png)

Place the scanner facing the area you want to watch. Its nozzle marks the forward direction. It follows its horizontal facing and can be mounted upside down while keeping that same direction. The Basic scanner uses nine rays across a fixed 90° aperture and emits its `front` channel from all block faces.

Open the scanner and set **Looks at** to the side of the craft it watches: aircraft front, aircraft rear, left side or right side. A new scanner starts as **Not set**. Only the [Avionics Computer](avionics-computer) uses this setting; the redstone output does not depend on it.

The scanner reports the closest detected obstacle. Normal mapping is strongest near an obstacle: the configured lower distance produces 15, the upper distance produces 0, and values between them are scaled across the range. **Inverted** swaps the endpoint signals. The default range is 4–32 blocks.

## Advanced Terrain Scanner

![Advanced Terrain Scanner model](../../assets/terrain-scanner-advanced.png)

The Advanced scanner has independent `front`, `left`, and `right` channels. Its **Aperture** can be set from 30° to 180° in 5° steps and starts at 90°. The screen shows a Front, Left and Right section, each with its own distance range and optional Create Redstone Link frequencies. Side channels activate only above a 50° aperture; below that their section shows "Needs aperture above 50°". Like the Basic scanner, it has a **Looks at** setting.

Each channel uses the same proximity scale as the Basic scanner: normal mapping gives 15 at or nearer than the lower bound, 0 at or beyond the upper bound, and a scaled value between them. **Inverted** swaps those signals independently for Front, Left, and Right. Defaults are 4–32 blocks per channel. With block-face output, the Advanced scanner sends the `front` channel through its rear face, opposite the lens; `left` and `right` use the corresponding side faces.

All supported apertures work with the [GPWS](avionics-computer#low-flight-and-terrain-ahead), including 35°. A narrower view reduces the area observed without indicating INOP. The GPWS filters ground below the projected flight path; the scanner’s own distance readings and redstone outputs still include that ground.

## Configure redstone outputs

Right-click any sensor to open its output screen. **Every change applies at once**: there is no Apply or Cancel button. The header shows the sensor and where its signal goes: **Block faces** or **Via Link**.

Each channel has a **Signal mapping** choice and two distance controls, in blocks (1 block = 1 m). The rows appear in signal order, **Signal 0** then **Signal 15**, and show the associated endpoint and distance. Choosing **Inverted** swaps both endpoints automatically:

- Radar Altimeter normal: **Low · signal 0** and **High · signal 15**. Inverted: **Low · signal 15** and **High · signal 0**. Default range 0–32.
- Terrain Scanners normal: **Far · signal 0** and **Near · signal 15**. Inverted: **Near · signal 0** and **Far · signal 15**. Default range 4–32.

Click the arrows or use the mouse wheel; hold Shift to step by 10. The two distance ends never cross and never pass the sensor's maximum range (128 blocks by default). Unavailable readings emit 0. A valid terrain scan with no contact uses the far endpoint, so it emits 15 when that endpoint is mapped to signal 15.

The two frequency slots (red and blue) of a channel choose where its signal goes:

- Leave both empty to emit redstone from the block faces.
- Click a slot to open **Link frequency**: click an inventory item to copy it into the slot, or drag it onto a slot. Items are copied, never used up. **Done** or Esc goes back. Right-click a slot to clear it.
- With both slots filled, the channel broadcasts through Create's Redstone Link. The status next to the slots reads **Block faces**, **Incomplete pair**, **Via Link** or **Off (Link mode)**.
- On the Advanced Terrain Scanner, routing is global. A complete pair on any channel switches the whole sensor to Redstone Link, and channels without a complete pair are off. Give every channel you want to use a pair.

Settings are stored with the sensor.

## Reading limits

Sensors do not load chunks. Unloaded terrain is not scanned; a terrain scanner can therefore have incomplete coverage near unloaded chunks. A missing reading is not the same as a zero-distance measurement. Place sensors so their measurement direction and intended terrain are available in loaded chunks.

## Terrain awareness

With a front Terrain Scanner connected to the Avionics Computer, GPWS checks the flight path ahead. The Navigation Display's ARC page can show a TAWS terrain map when a scanner is on the aircraft. TERRAIN and PULL UP open it automatically. See [Configuration](configuration) for look-ahead distance and contact memory.
