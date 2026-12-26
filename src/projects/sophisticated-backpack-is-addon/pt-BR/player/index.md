---
title: Instalação e uso
description: Requisitos e primeiros passos para Digital Storage Expansion.
---

# Instalação e uso

Instale Digital Storage Expansion no cliente e no servidor, usando as versões correspondentes do Sophisticated Backpacks e Sophisticated Core.

| Minecraft | Loader | Sophisticated Backpacks | Sophisticated Core |
| --- | --- | --- | --- |
| 26.3 | NeoForge 26.3.0.119+ | 3.26.30+ | 1.5.53+ |
| 26.1.2 | NeoForge 26.1.2.124+ | 3.26.20+ | 1.5.34+ |
| 1.21.1 | NeoForge 21.1.238 ou mais recente | 3.26.3 ou mais recente | 1.5.1 ou mais recente |
| 1.20.1 | Forge 47.4.10 ou mais recente | 3.26.12 ou mais recente | 1.5.10 ou mais recente |

Escolha uma das redes compatíveis e instale a versão correspondente ao seu jogo e loader:

| Rede | 1.21.1 NeoForge | 1.20.1 Forge |
| --- | --- | --- |
| Applied Energistics 2 | 19.2.18 ou mais recente | 15.4.11 |
| Refined Storage | 2.0.9 ou mais recente | 1.12.4 |
| Tom's Simple Storage | 2.4.2 ou mais recente | 1.7.1 |
| Super Cool Calculator (SCC 1.5.3+) | NeoForge 1.21.1 | Sem suporte |

Para Minecraft **26.3**, use Java **25** e as versões correspondentes: **AE2 26.3.3-alpha** com **GuideME 26.3.7-alpha** ou **Tom's Storage 2.12.4**. As versões do Integrated Dynamics estão listadas abaixo. Refined Storage e SCC não têm versão para Minecraft 26.3.

Para Minecraft **26.1.2**, use Java **25** e as versões correspondentes: **AE2 26.1.13-beta** com **GuideME 26.1.14-beta**, **Refined Storage 3.2.1**, **Tom's Storage 2.10.3** ou **SCC 1.6.5**. A tabela acima lista os backends para Minecraft 1.21.1 e 1.20.1.

Os mods de armazenamento são dependências opcionais. Você pode instalar mais de um; cada upgrade continua vinculado à rede escolhida. As redes compatíveis oferecem upgrades de itens onde há suporte. Remote Pump transfere fluidos com AE2 e Refined Storage nos dois loaders e com SCC no NeoForge; Tom's Simple Storage só transfere itens.

O Remote Battery também usa o FE guardado no armazenamento da rede quando um addon de armazenamento de energia está instalado: Applied Flux para AE2 (Forge 1.20.1 e NeoForge 1.21.1/26.1.2) e Refined Types para Refined Storage (NeoForge 1.21.1 e 26.1.2). Ambos são opcionais; veja [Remote Battery](upgrades#remote-battery).

Para **Integrated Dynamics**, instale as versões correspondentes abaixo no cliente e no servidor, junto com Integrated Tunnels. São os conjuntos de dependências usados pela branch atual do addon. Integrated Terminals e Integrated Crafting são opcionais. Os nove upgrades remotos são compatíveis, incluindo fluidos no Remote Pump. Siga a configuração do Omni em [Vínculo](linking).

| Minecraft | Integrated Dynamics | Integrated Tunnels | Cyclops Core | Common Capabilities |
| --- | --- | --- | --- | --- |
| 1.20.1 | 1.31.4 | 1.9.0 | 1.22.5 | 2.9.11 |
| 1.21.1 | 1.38.2 | 1.13.0 | 1.30.0 | 2.11.6 |
| 26.1.2 | 1.37.1 | 1.13.2 | 1.31.5 | 2.11.8 |
| 26.3 | 1.33.4 | 1.9.6 | 1.30.0 | 2.11.8 |

No Forge **1.20.1** e no NeoForge **1.21.1 / 26.1.2 / 26.3**, combine uma mochila Sophisticated com um **Crystalized Menril Chunk** (menril cristalizado) do Integrated Dynamics na grade de crafting para aplicar o visual ciano. A mochila mantém seu conteúdo e upgrades. Tingir a mochila novamente remove esse visual. A variante também aparece na aba criativa e sua receita é exibida no JEI quando esses mods estão instalados.

## Primeiros passos

1. Faça um dos oito upgrades de armazenamento usando o upgrade avançado correspondente do Sophisticated Backpacks, 3 diamantes, 2 Pérolas do Ender e 2 redstone. Remote Crafting usa o Crafting Upgrade comum com os mesmos materiais.
2. Segure o upgrade e dê **Shift + clique direito** em um bloco compatível da rede. Use um ME Wireless Access Point do AE2, um Controller do Refined Storage, um Storage Terminal do Tom's Simple Storage ou uma Network Antenna do SCC no NeoForge 1.21.1 ou 26.1.2.
3. Coloque o upgrade vinculado em um slot de upgrade da mochila e abra sua aba para configurá-lo.
4. Use os controles do upgrade ou deixe seu comportamento automático funcionar. Consulte [Vínculo](linking), [Filtros e prioridade de origem](filters) e o [catálogo de upgrades](upgrades).

O upgrade usa a configuração sem fio, o alcance e as permissões da própria rede. O vínculo não concede acesso que a rede negaria.

Consulte [Configurações](configuration) para saber sobre arquivos de configuração do mod.
