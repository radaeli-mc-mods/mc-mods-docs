# Configuration

Preferences are local to the client. Use Settings to change intervals, biome preference and startup mode. UI changes are saved immediately.

## config/better_radio-client.toml

Created by the loader when client configuration loads. Both loaders default showNowPlaying to true. For manual editing, close the game and restart afterwards.

Forge 1.20.1:

```toml
#Show Better Radio's temporary playback toast above the experience bar
showNowPlaying = true
```

NeoForge 1.21.1:

```toml
#Show Better Radio playback notifications using R-UI Lib toasts
showNowPlaying = true
```

| Key | Type / default | Effect |
| --- | --- | --- |
| showNowPlaying | boolean / true; true, false | Enables playback and startup notifications. |

## config/better_radio-player.json

Player-managed installation-wide file, loaded when the client initializes. Prefer the UI for editing. History, queue and audio position are not persistent preferences.

Initial document with no playlist or saved pause (null fields are omitted):

```json
{
  "version": 1,
  "playlist": [],
  "shuffle": false,
  "mode": "FREE_FLOW",
  "musicFrequency": "BALANCED",
  "biomeBiasPercent": 100,
  "startupMode": "LAST_USED",
  "playlistFrequency": "NON_STOP"
}
```

| Key | Values and effect |
| --- | --- |
| version | 1 |
| playlist | Saved track references; empty by default. |
| playlist[].id | Nonblank string identifying the audio. |
| playlist[].biomeIds | Biome ID array; absent means empty. |
| playlist[].sourceIds | Source array; absent means empty. |
| shuffle | true / false; false |
| mode | FREE_FLOW / PLAYLIST; FREE_FLOW |
| musicFrequency | FREQUENT (1–2 min), BALANCED (2–5 min), OCCASIONAL (5–10 min), NON_STOP (2–4 sec); BALANCED |
| playlistFrequency | FREQUENT / BALANCED / OCCASIONAL / NON_STOP; NON_STOP |
| biomeBiasPercent | Integer 0–100 inclusive; default 100. UI steps by 5. 0: equal weights; 100: 3:1 weight for biome-associated music. |
| startupMode | LAST_USED / FREE_FLOW / PLAYLIST; LAST_USED |
| pausedTrack | Optional reference with id, biomeIds and sourceIds, like playlist[]. No audio position saved. |

Intervals are independent per mode. Startup mode applies on the next world entry; a playlist with no available tracks uses Free flow. Missing/invalid frequency or startup fields use defaults. Missing/out-of-range bias uses 100. Invalid documents or unknown versions use defaults; a copy is preserved before replacement. Save failures retain changes in memory.
