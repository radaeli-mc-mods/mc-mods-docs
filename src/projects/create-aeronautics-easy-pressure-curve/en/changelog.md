---
title: Changelog
description: "Release notes for Create: Aeronautics Easy Pressure Curve."
---

# Changelog

See the [official changelog](https://github.com/radaelilucca/mc-create-aeronautics-easy-pressure-curve/blob/main/CHANGELOG.md).

## [0.1.0] - Initial release

### Added

- Live air pressure curve changes per dimension, applied on the server and every client without a reboot or a full `/reload`.
- `/pressurecurve` command (`show`, `sample`, `set`, `point add`, `point remove`, `copy-datapack`, `reset`), permission level 2.
- Curves saved with the world; they win over the datapack and survive `/reload`.
- Curve editor screen with a graph that starts filled with the curve in force and its points; open it with a rebindable key (default `F9`) that only works for operators. Dimension dropdown (opens on the current one) and a capped slope range. Apply, revert and reset from the screen. The mod is optional on the client (server required); R-Ui Lib is needed only where the editor is installed.
- `PressureCurveService` API and the `SetPressureCurvePayload` client-to-server payload.
