---
title: Loaders and validation
description: R-Ui Lib Minecraft targets, shared code, and repeatable build checks.
---

# Loaders and validation

R-Ui Lib builds two loader artifacts from shared UI code. Loader-specific modules provide bootstrap and API bridges.

| Minecraft | Loader | Loader baseline | Java |
| --- | --- | --- | --- |
| 1.20.1 | Forge | 47.4.20 | 17 |
| 1.21.1 | NeoForge | 21.1.236 | 21 |

Use a Java 21 Gradle runtime for this multi-loader workspace. Gradle toolchains select Java 17 for Forge 1.20.1 and Java 21 for NeoForge 1.21.1.

## Build both artifacts

From the R-Ui Lib repository, run:

```powershell
.\scripts\dev.ps1 -Task buildAll
```

The repository also documents separate loader builds and client runs. Its development script can locate local JDK installations or accept explicit Java 17 and Java 21 paths.

## Validate changes

When changing a shared component, layout, theme, or example, validate both loader targets. Keep the built-in playground catalog and its bundled layouts aligned, and test client-only API access from a development client.

The checked-in repository has loader-specific build and automated test instructions in its Forge/NeoForge guide. Record exactly which commands and runtimes were used when reporting validation; a successful compile alone does not establish in-game behavior.

## Isolated interaction checks

Run the clients sequentially from the library repository:

~~~powershell
.\scripts\dev.ps1 -Task :forge:runClient -Validate -WithJei
.\scripts\dev.ps1 -Task :neoforge:runClient -Validate -WithJei
~~~

Opt-in validation uses each loader's runs/validation directory; ordinary client runs keep runs/client. The harness uses Minecraft's real widgets, runs behavioral assertions, writes results.json to runs/validation/ui-validation and exits automatically. Failed assertions produce failure.txt and fail the run. No screenshots or image comparisons are generated.

Checks cover input, focus, text editing, selection, disabled controls, scrolling, inventory and JEI, color editing, modal dismissal and focus restoration, side tabs and the Workshop theme contract. JVM tests and compiled API examples remain part of buildAll. Use the playground for manual visual review; automated checks do not establish IME, hardware-input, font-pack or full narrator coverage.
