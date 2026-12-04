---
title: Modular Table
---

# Modular Table

![A Modular Table with an FMS module, a lit red lamp, an amber lamp and a buzzer](../../assets/modular-table.png)

The Modular Table is the cockpit panel. It is a thin brass-and-wood slab with a 3 × 3 grid of cells. You install **modules** in the cells: warning lamps, a buzzer, cockpit controls and the Flight Management System (FMS). Lamps and buzzers show the alerts of the [Avionics Computer](avionics-computer).

## Place tables

- Mount the **Modular Table Base** on any solid face: floor, wall or ceiling.
- **Tables side by side**, on the same plane and mounted on the same face, join into one **panel**. The brass frame runs around the whole group. A module can cross from one table into the next, for example a long lamp over two tables or an FMS over four. Tables touching only at a corner do not join. A panel holds up to 256 tables.
- Connect the panel to the [avionics network](avionics-network) with a Wire Connector on any of its tables. One connection feeds every table of the panel. On a table's edge, a Wire Connector drops its outer flange and fits the edge.

### Dock a table on the computer

![A Modular Table docked on top of an Avionics Computer](../../assets/table-docked.png)

Mount a table **directly on any face of an Avionics Computer**, on top or on a side. The table is then docked: it is on the computer's network without any wire, and the lamps show its alerts right away.

## Modules

![Lamps off and lit, red and amber, a buzzer, and a long lamp](../../assets/table-lamps.png)

| Module | Size | What it does |
| --- | --- | --- |
| **Lamp Module (1×1)** | 1 cell | A warning light, red or amber |
| **Lamp Module (2×1)** | 2 cells | A long warning light. Turn it before mounting to stand it upright (1×2) |
| **Buzzer Module (1×1)** | 1 cell | Beeps on alerts, from the module's position in the world |
| **Toggle Switch Module (1×1)** | 1 cell | A two-position [cockpit control](#cockpit-controls) |
| **Pushbutton Module (1×1)** | 1 cell | A momentary [cockpit control](#cockpit-controls) |
| **Dial Knob (1×1)** | 1 cell | A stepped [cockpit control](#cockpit-controls) |
| **FMS (2×3)** | 2 × 3 cells | Flight Management System: waypoints and a heading compass |
| **Attitude Indicator** | 2 × 2 cells | Artificial horizon fed by an Attitude Reference Unit |

### Install and remove

1. Hold a module in your main hand and aim at the table. The grid shows the module's footprint and a translucent preview of it: green if it fits, red if it collides or crosses an edge.
2. Scroll to turn the module a quarter turn. Every module can be turned, so the FMS can also lie sideways. The rotation is remembered per player and module type.
3. Right-click to install. One item is used in survival; creative keeps it.
4. Right-click an installed module with a Create **Wrench** to remove it. The item returns to your inventory, or drops if it is full.

Breaking the table drops its modules. Sneak and right-click the table with a Wrench to pick it up with Create's own action.

## Lamps and buzzers

Each lamp or buzzer chooses **what it indicates**, from a short list like a real cockpit's annunciators. The lens colour comes from the indication and stays visible when the lamp is off.

| Indication | Lights when | Colour |
| --- | --- | --- |
| GPWS warning | Any Avionics Computer function is in Warning | Red |
| GPWS caution (default) | Any function is in Caution or Warning | Amber |
| GPWS INOP | The computer is INOP, or no computer answers on a complete network | Amber |
| Single function | One function: Terrain ahead, Pull up, Sink rate, Don't sink, Too low or Bank angle | Amber, red in Warning |
| Redstone Link (lamps only) | The signal received on the lamp's own frequency reaches the minimum strength | Red or amber, your choice |

For **Redstone Link**, set the two frequency slots, the **minimum signal** (1–15, default 1) and the lens colour (default amber) in the lamp's settings. The lamp stays dark until a frequency is set.

The buzzer sounds on **GPWS caution** (default, every alert) or **GPWS warning** (red alerts only), at a volume you choose. It beeps fast in a Warning and slowly in a Caution. At 100% it can be heard up to 16 blocks away; lower volumes reach less.

Installed modules respond with any item in the main hand, and the held item is not used. The Wrench keeps its own actions. Opening the panel from an empty cell needs an empty main hand.

| Action | Result |
| --- | --- |
| Right-click a lamp that is off, or a silent buzzer | Opens that module's settings. Changes apply at once |
| Right-click a lit lamp or a sounding buzzer | Acknowledges the alert and silences the panel's buzzers, like a Master Warning. A new or worse alert sounds again |
| Sneak + right-click a lit lamp or a sounding buzzer | Opens its settings |
| Right-click an empty cell | Opens the panel: computer state, modules, lit lamps, **Test panel** and **Silence** |

With a Create **Wrench**, scroll over a lamp to switch between GPWS warning and GPWS caution, or over a buzzer to change the volume in steps of 10%. A label next to the crosshair shows the current and next setting.

The table also gives off a little block light from its brightest lit lamp (`lampLightLevel` server option, default 5, `0` turns it off).

## Cockpit controls

![Toggle Switch, Pushbutton and Dial Knob](../../assets/controls.png)

Right-click a control to use it. **Sneak + right-click** opens its settings. Redstone Link modes use two frequency slots and send nothing until a frequency is set. The **Lua input** mode appears in all three settings screens, but it does not do anything yet.

| Control | Right-click | Modes (first is the default) |
| --- | --- | --- |
| **Toggle Switch** | Flips between ON and OFF | **Redstone Link**: sends strength 15 while ON; **Inverted** sends it while OFF instead. **Inhibit GPWS**: while ON, inhibits all GPWS functions or the one you choose |
| **Pushbutton** | Presses it | **Silence panel**; **GPWS self-test** (tests the panel if no computer is found); **FMS next waypoint**; **FMS clear target**; **Redstone Link pulse**: strength 15 for 5–40 ticks, in steps of 5 (default 10) |
| **Dial Knob** | Advances one position, wrapping to zero after the last | **Redstone Link**: 2–15 steps (default 15), scaled to a 0–15 signal. **GPWS sensitivity**: Low, Normal or High |

You can also scroll over an installed Dial Knob to move it one position up or down, as long as you are not holding a module. Scrolling stops at the ends.

The GPWS modes act on an [Avionics Computer](avionics-computer) reached through the panel's avionics network. The FMS buttons use an FMS on the same panel first, otherwise one on the same network.

## Flight Management System

![The FMS module](../../assets/fms-module.png)

Right-click any cell of the FMS to open it. Everything is on one panel and every click applies at once.

- **Destination:** the top of the panel shows **Direct to** the active waypoint, with its distance, bearing and position. A waypoint in another dimension shows "Another dimension" instead of a distance. With no destination the panel says so, and the FMS screen on the table stays dark.
- **Reference:** chooses how the bearing reads. **North** (default) is 000–359° clockwise from north, from where you stand. **Airship** is the turn left or right from the nose, such as `030° L` or `030° R`, with 000° ahead. The **Nose** line shows where the nose comes from: a usable [Attitude Reference Unit](attitude-instruments) on the table's cable network and on the same craft, otherwise the way the FMS is mounted. The choice is saved in the module and does not change the data channels or Lua readings.
- **Waypoints:** the list shows each waypoint with its distance. Click one to fly direct to it; click the active one again to clear the destination. Right-click a waypoint to edit it. The list scrolls after seven waypoints.
- **New waypoint:** opens the editor already filled with your position and the name ready to type. **Use my position** fills in where you stand again. Coordinates are whole blocks; decimals round down. New waypoints use your current dimension. To delete a waypoint, open it and click **Delete**, then **Confirm delete**.
- **Clear destination** removes the active waypoint.

With a destination set, the FMS screen on the table shows a compass that turns with the airship's nose and marks the waypoint.

### FMS Compass

The **FMS Compass** section shows the first FMS Compass in your inventory: not in inventory, not linked, linked here, or linked to another FMS. Click **Link compass** to link it to this exact module; the item is not used up. If it already points to another FMS, the button reads **Relink to this FMS** and the click confirms the change.

Put the linked compass in an Aeronautics **Navigation Table** and it steers toward the active waypoint. On the same ship as the FMS the range is unlimited; otherwise the table and the FMS must be within 256 blocks. The FMS must be loaded and the waypoint in the same dimension.

Waypoints, the selected destination and the module's identity travel with the FMS item when you remove it.
