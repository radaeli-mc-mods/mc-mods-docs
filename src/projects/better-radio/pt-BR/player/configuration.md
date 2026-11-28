# Configurações

Preferências são locais ao cliente. Use a aba Configurações para alterar os intervalos, a preferência de bioma e o modo inicial. As alterações pela interface são salvas imediatamente.

## config/better_radio-client.toml

Criado pelo loader ao carregar a configuração de cliente. Ambos os loaders usam showNowPlaying=true por padrão. Para edição manual, feche o jogo e reinicie depois.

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

| Chave | Tipo / padrão | Efeito |
| --- | --- | --- |
| showNowPlaying | boolean / true; true, false | Ativa os avisos de reprodução e inicialização. |

## config/better_radio-player.json

Arquivo gerenciado pelo player para toda a instalação, carregado ao inicializar o cliente. Prefira editar pela interface. Histórico, fila e posição do áudio não são preferências persistentes.

Documento inicial sem playlist ou pausa salva (campos nulos são omitidos):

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

| Chave | Valores e efeito |
| --- | --- |
| version | 1 |
| playlist | Lista de referências salvas; padrão vazio. |
| playlist[].id | String não vazia identificando o áudio. |
| playlist[].biomeIds | Lista de IDs de biomas; ausência usa lista vazia. |
| playlist[].sourceIds | Lista de fontes; ausência usa lista vazia. |
| shuffle | true / false; false |
| mode | FREE_FLOW / PLAYLIST; FREE_FLOW |
| musicFrequency | FREQUENT (1–2 min), BALANCED (2–5 min), OCCASIONAL (5–10 min), NON_STOP (2–4 sec); BALANCED |
| playlistFrequency | FREQUENT / BALANCED / OCCASIONAL / NON_STOP; NON_STOP |
| biomeBiasPercent | Inteiro 0–100, inclusive; padrão 100. A interface usa passos de 5. 0: pesos iguais; 100: peso 3:1 para músicas do bioma. |
| startupMode | LAST_USED / FREE_FLOW / PLAYLIST; LAST_USED |
| pausedTrack | Referência opcional com id, biomeIds e sourceIds, como playlist[]. Sem posição de áudio salva. |

Intervalos são independentes por modo. Modo inicial vale na próxima entrada no mundo; playlist sem faixas disponíveis usa Free flow. Campos de frequência ou modo inicial ausentes/inválidos usam os padrões. Bias ausente ou fora do limite usa 100. Documento inválido ou versão desconhecida usa preferências padrão; uma cópia é preservada antes de substituir o arquivo. Erros de salvamento preservam as mudanças em memória.
