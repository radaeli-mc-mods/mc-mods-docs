---
title: Build and artifact checks
description: Build the three Minecraft targets and run unit tests, native network tests, and artifact checks.
---

# Build and artifact checks

The source tree has independent builds for Forge 1.20.1 (Java 17), NeoForge 1.21.1 (Java 21), and NeoForge 26.1.2 and 26.3 (Java 25). Install all three JDKs, plus Node.js for the artifact verifier. The root Gradle wrapper coordinates the targets:

```powershell
.\gradlew.bat checkAll
.\gradlew.bat buildAll
```

`checkAll` runs the common Java tests and each target's checks. `buildAll` also builds and inspects all four distribution JARs. It does not require `clean`. Project identity and version come from the root `gradle.properties`; `-Pmod_version=<version>` propagates to every target.

Distribution JARs are written to `targets/<minecraft>/<loader>/build/libs/`. Common Java sources and compatible textures are included in each artifact. Backend mods and integration fixtures are not bundled.

## NeoForge 26.1.2 dependencies and profiles

The build uses NeoForge 26.1.2.124, Java 25, ModDevGradle 2.0.148, and Gradle 9.4.0. `targets/26.1.2/dependencies.lock.json` records the audited backend versions, immutable download origins, and SHA-256 hashes. Public artifacts are fetched when missing and verified before compilation. SCC 1.6.5 is versioned under `libs/26.1.2/` with its license. No dependency path points to a Downloads folder.

From `targets/26.1.2`, run one isolated profile:

```powershell
.\gradlew.bat :neoforge:check -PbackendProfile=all
.\gradlew.bat :neoforge:runClient -PbackendProfile=all
.\gradlew.bat :neoforge:runServer -PbackendProfile=all
.\gradlew.bat :neoforge:runRestartVerify -PbackendProfile=all
```

The ten profiles are listed below. Core and Backpacks are always loaded; GuideME is included with AE2. Checks validate the actual loaded backend set, run JUnit with the official ephemeral test server, and run GameTests with native blocks, storage networks, installed upgrades, and native menu or tick flows. Empty or incomplete required profiles and unexpected JUnit skips fail the build.

JUnit XML and HTML reports are under `neoforge/build/test-results/<profile>` and `neoforge/build/reports/tests/<profile>`. Native integration summaries and logs are under `neoforge/build/reports/integration/<profile>`. CI runs `none`, `integrated`, `full`, and `all` separately, while the root check runs all ten profiles locally and uploads reports even on failure.

The `all` check also starts two separate JVMs against the same test world. The first saves backpacks with known reservations and uncertain deliveries; the second verifies native backend contents, restores known resources once, and keeps uncertain deliveries quarantined. `runRestartVerify` runs both phases. Their native XML reports and logs are in `neoforge/build/reports/restart/<phase>`. Test-only world-preservation hooks are excluded from the production JAR.

## NeoForge 26.3 dependencies and profiles

The build uses NeoForge 26.3.0.119, Java 25, ModDevGradle 2.0.151, and Gradle 9.4.0, with its own manifests under `targets/26.3`. It supports AE2, Tom's Simple Storage, and Integrated Dynamics. Refined Storage, SCC, Applied Flux, and Refined Types have no version for Minecraft 26.3; an upgrade linked to an absent network keeps its link and stays inactive.

Profiles are `none`, `ae2`, `toms`, `dynamics`, `integrated`, `terminals`, `full`, and `all`, with the same checks and report locations as 26.1.2.

A separate task opens the real client with every backend, plays a script with mouse, keyboard, and text input, and compares what the client draws with what the integrated server stores. It needs a display, so it is not part of `check` or CI. From `targets/26.3`:

```powershell
.\gradlew.bat :neoforge:runClientSmoke -PbackendProfile=all
```

It covers the models of the thirteen upgrades in each link state, every upgrade tab and its buttons, Remote Terminal on the three networks, the Remote Crafting recipe list, the link animation, and the backpack variants. The report and captures are in `neoforge/build/reports/client-smoke`.

## Artifact checks

From the repository root:

```powershell
.\gradlew.bat verify-forge-1.20.1
.\gradlew.bat verify-neoforge-1.21.1
.\gradlew.bat verify-neoforge-26.1.2
.\gradlew.bat verify-neoforge-26.3
```

The verifier checks metadata, Minecraft and loader identity, version, bytecode, all nine upgrades, recipes, tags, translations, models, local texture references, Mixins, and exclusion of dependency code and test fixtures.

Forge additionally inspects the reobfuscated production JAR, its Mixin refmap and accessor mapping, and the bundled MixinExtras runtime. Seven damaged artifact fixtures exercise the same verifier. To inspect a separate Forge JAR, run from `targets/1.20.1`:

```powershell
.\gradlew.bat :forge:verifyForgeProductionJar -PforgeProductionJar=C:/path/to/addon.jar
.\gradlew.bat :forge:testForgeProductionJarVerification
```

Relative override paths are resolved from `targets/1.20.1`. The named artifact in `forge/build/devlibs` is not the distribution JAR.

Artifact checks and server automation do not establish GUI appearance or multiplayer behavior. Validate screens, synchronized controls, linked icons and animations, and two players with different permissions in a separate client and dedicated-server session. World migration between Minecraft versions is outside this build contract.

## Integrated Dynamics on NeoForge 26.1.2

The six artifacts in `targets/26.1.2/integrated-dependencies.lock.json` are Cyclops Core 1.31.5, Common Capabilities 2.11.8, Integrated Dynamics 1.37.1, Integrated Tunnels 1.13.2, Integrated Terminals 1.11.1, and Integrated Crafting 1.8.1. `:neoforge:verifyIntegratedDependencies` verifies each SHA-256 before compilation. They are not bundled in the addon.

Profiles are `none`, `dynamics`, `integrated`, `terminals`, `full`, `ae2`, `rs`, `toms`, `scc`, and `all`. `dynamics` omits Tunnels, keeping the adapter absent. `integrated` adds Tunnels; `terminals` adds Terminals; `full` adds Crafting. `all` includes the full Integrated stack and the other four backends. The VS Code task **Digital Storages Expansion: Run NeoForge 26.1.2 Client (Integrated)** uses `all`. Other client profiles use separate run directories.

Native GameTests cover all nine upgrades and the Omni, channels, resource filters, components, long counts, simulation, partial capacity, cached capability guards, and insertion interceptors. JUnit support initializes worlds before the official ephemeral server starts, allowing Cyclops to initialize its saved data. This support and GameTest fixtures are excluded from the production JAR. The artifact gate checks the fifth linked state separately from the animation canvas.

The 26.1.2 addon requires Integrated Dynamics 1.37.1 or newer. The pinned version includes the upstream fix for non-ticking parts after chunk reloads. Omni authorization checks the exact saved position in the native loaded-group registry, including after a server restart.

## Remote crafting input updates

On every target, the remote fill bridge invalidates the native crafting input cache before writing each ingredient. The pinned Sophisticated handler recalculates the recipe inside its write method before clearing that cache. Invalidating it first lets an already displayed partial grid produce its native result as soon as the missing ingredient arrives. Manual searches and SINGLE/MAX recipe-viewer transfers use the same bridge, independently of the storage backend. Native result selection, output consumption, and returned containers remain owned by Sophisticated.

## Forge and NeoForge 1.21.1 Integrated profiles

From `targets/1.20.1`, run `./gradlew :forge:check -PbackendProfile=full`; from `targets/1.21.1`, use `:neoforge:check` with the same property. Both targets support `none`, `integrated`, `full`, and `all`. Forge test and server directories are isolated by profile under `runs/1.20.1/`; reports are under `forge/build/reports/integration/<profile>`. Required scenarios exercise partial delivery failures, custody restoration, multiple Restock batches, Omni deserialization, native position cleanup, container fallback, and directed queries.

Forge fixtures include a test-only workaround for Tom’s 1.7.1 client supplier: its client branch is skipped on the dedicated test server before Forge’s development-only referent validation. Production jars and matching-side execution are unchanged. This fixture and all native network fixtures are excluded from the distribution.
