---
title: Configurações
description: "Arquivos de configuração do cliente e do servidor: visibilidade do Remote Crafting e reserva de rede do Remote Battery."
---

# Configurações

Digital Storage Expansion oferece um arquivo de configuração do cliente e um do servidor no Forge 1.20.1 e NeoForge 1.21.1 / 26.1.2 / 26.3. O arquivo do cliente se aplica somente ao cliente onde está salvo; o do servidor vale para todo o servidor ou mundo.

## Arquivo do cliente

- **Arquivo:** config/sophisticated_backpacks_digital_storages_expansion-client.toml
- **Formato:** TOML
- **Quem é afetado:** o cliente onde o arquivo está salvo; as configurações do servidor não mudam.
- **Finalidade:** controla se o seletor manual de receitas do Remote Crafting e o botão **Buscar ingredientes** aparecem.

O loader cria o arquivo ao carregar as configurações do cliente. Feche e reinicie o cliente após edições manuais. O botão de visibilidade na interface salva e aplica sua escolha imediatamente. Valores de enum inválidos usam o padrão `AUTO`.

Forge 1.20.1 / NeoForge 1.21.1 / NeoForge 26.1.2 / NeoForge 26.3:

```toml
[crafting]
	#Controls when the recipe selector and Fetch ingredients button are shown.
	#Allowed Values: AUTO, SHOW, HIDE
	manualControls = "AUTO"
```

### crafting.manualControls

| Tipo | Padrão | Valores aceitos | Efeito |
| --- | --- | --- | --- |
| Enum | AUTO | AUTO, SHOW, HIDE | AUTO mostra os controles manuais, exceto quando a transferência do JEI está pronta para a tela da mochila aberta. SHOW sempre os exibe. HIDE sempre os oculta. |

O botão na aba Remote Crafting salva uma escolha explícita SHOW ou HIDE. Para restaurar o comportamento automático, defina manualControls como AUTO neste arquivo. A opção não altera a grade de crafting, a receita selecionada, o resultado, a prioridade de origem nem o reabastecimento.

## Arquivo do servidor

- **Arquivo:** `sophisticated_backpacks_digital_storages_expansion-server.toml`; no NeoForge 26.3, `sophisticated_backpacks_digital_storages_expansion-synced.toml`
- **Local:** `config/` no NeoForge 1.21.1, 26.1.2 e 26.3; `<mundo>/serverconfig/` no Forge 1.20.1.
- **Formato:** TOML
- **Quem é afetado:** todos os jogadores do servidor ou do mundo single-player; edite-o no servidor.
- **Finalidade:** define quanta energia o Remote Battery deixa na rede vinculada.

O loader cria o arquivo quando o servidor ou o mundo inicia. Edite-o com o servidor parado ou reinicie após a edição.

O Minecraft 26.3 não lê o arquivo `-server.toml` de uma versão anterior. Se você mudou algum valor nele, defina-o de novo no arquivo `-synced.toml`.

NeoForge 1.21.1 / NeoForge 26.1.2 / NeoForge 26.3:

```toml
[remoteBattery]
	#Fraction of a linked network's own power capacity that Remote Battery never drains (anti-blackout floor). Energy kept in network storage (FE cells, Integrated Dynamics batteries) has no reserve.
	# Default: 0.2
	# Range: 0.0 ~ 1.0
	networkReserveRatio = 0.2
```

Forge 1.20.1:

```toml
[remoteBattery]
	#Fraction of a linked network's own power capacity that Remote Battery never drains (anti-blackout floor). Energy kept in network storage (FE cells, Integrated Dynamics batteries) has no reserve.
	#Range: 0.0 ~ 1.0
	networkReserveRatio = 0.2
```

### remoteBattery.networkReserveRatio

| Tipo | Padrão | Valores aceitos | Efeito |
| --- | --- | --- | --- |
| Decimal | 0.2 | 0.0 a 1.0, inclusive | Fração da capacidade de energia própria da rede vinculada que o Remote Battery nunca retira. Com 0.2, a recarga pela energia da rede para quando a rede chega a 20% dessa capacidade. 0.0 permite usar toda a energia da rede; 1.0 impede o uso da energia da rede. |

Ao carregar o arquivo, valores fora do intervalo são corrigidos para o limite mais próximo e valores não numéricos, para o padrão. A opção limita apenas a energia própria da rede (grid do AE2, controller do Refined Storage, SCC). A energia armazenada na rede (armazenamento de FE do Applied Flux e do Refined Types, baterias do Integrated Dynamics) e a energia de um Battery Upgrade na mochila não são reservadas. Veja [Remote Battery](upgrades#remote-battery).

Remote Battery carrega no ritmo do Battery Upgrade do Sophisticated Backpacks, definido na configuração desse mod.

Filtros, prioridade de origem e outras opções funcionais são salvos em cada item de upgrade e alterados pela aba da mochila. Consulte [Filtros e prioridade de origem](filters), o [catálogo de upgrades](upgrades) e o [guia de Remote Crafting](crafting).

Remote Pump usa configurações de bomba do Sophisticated Backpacks para os slots de filtros de fluidos e o cálculo de vazão. Essas opções pertencem ao Sophisticated Backpacks, não a este addon; consulte a documentação desse mod para a localização e o comportamento do arquivo.
