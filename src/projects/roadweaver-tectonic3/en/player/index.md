# Tectonic 3 compatibility

This guide covers the [RoadWeaver fork](https://github.com/radaeli-mc-mods/mc-road-weaver-tec-3) with Tectonic v3 on these versions:

| Minecraft | Loaders | Java | Tectonic |
|---|---|---:|---|
| 1.20.1 | Forge, Fabric | 17 | 3.0.17 |
| 1.21.1 | NeoForge, Fabric | 21 | 3.0.28 |
| 26.1.2 | NeoForge, Fabric | 25 | 3.0.28 |
| 26.2 | NeoForge, Fabric | 25 | 3.0.28 |
| 26.3 | NeoForge, Fabric | 25 | 3.0.32 |

## Install and use

Install this fork's RoadWeaver JAR for your Minecraft version and loader on the client and server. Cloth Config is included; on Fabric, install Fabric API too. Use one RoadWeaver JAR per installation. Tectonic remains optional; when installed, it also requires Lithostitched. Tectonic 3.0.28 and later include Apollib. Keep the same worldgen mods and configuration on both sides.

Create or open your world. Roads are planned between configured structures. Press **H** to open the road map; its settings button opens configuration. Wait for planning and generation before approaching new road segments.

## Existing worlds

Back up the world before updating mods. Existing chunks and persisted roads remain. Terrain samples, map images and pending path caches are rebuilt under a worldgen identity that includes the effective Tectonic configuration. Roads are applied while new chunks generate; installing the fork does not pave previously explored chunks.

## Terrain and performance

The fork follows Tectonic's configured vertical limits and fluid levels. Both regular and alternate noise scaling are supported. OpenCL is optional: accurate acceleration needs an FP64 GPU, and incompatible devices or numerical mismatches use CPU sampling. Changing the initial planning radius changes the amount of terrain sampled.

Administrators with permission level 2 can run **/roadweaver diagnostics** to see the active generator limits, fluid model, worldgen identity, backend and fallback reason.

See [Configuration](configuration.md) for defaults and all settings.
