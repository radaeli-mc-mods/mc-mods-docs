---
title: Vínculo
description: Vincule um upgrade remoto ao AE2, Refined Storage ou Tom's Simple Storage.
---

# Vínculo

Cada upgrade remoto guarda seu próprio vínculo com um ponto da rede. Os treze tipos usam o mesmo método: podem se conectar ao Applied Energistics 2, Refined Storage, Tom's Simple Storage ou Integrated Dynamics com Integrated Tunnels. Com SCC 1.5.3+ no NeoForge 1.21.1 ou SCC 1.6.5 no NeoForge 26.1.2, também podem se conectar ao Super Cool Calculator. Refined Storage e Super Cool Calculator não estão disponíveis no NeoForge 26.3. Não é preciso obter uma variante do upgrade para cada rede.

## Vincular um upgrade

1. Faça o upgrade remoto que deseja usar.
2. Segure-o em qualquer uma das mãos.
3. Dê **Shift + clique direito** em um bloco compatível da rede desejada:
   - **AE2:** Controller, Terminal, ME Wireless Access Point ou outro dispositivo online da rede, exceto cabos. Em terminais montados em cabos, clique no próprio terminal. A mesma rede precisa ter um ME Wireless Access Point ativo cobrindo sua posição.
   - **Refined Storage:** Controller, Grid ou outro dispositivo ativo da rede, exceto cabos.
   - **Tom's Simple Storage:** Storage/Crafting Terminal, Inventory Connector ou outro dispositivo conectado à rede, exceto cabos normais e emoldurados. Conectores de cabo de inventário funcionais são aceitos. A rede precisa ter um terminal disponível; suas regras normais de acesso continuam valendo.
   - **SCC (NeoForge 1.21.1 ou 26.1.2):** Controller, Terminal, Network Antenna ou outro dispositivo online da rede, exceto cabos. A rede precisa ter uma Network Antenna com cobertura válida. Em um host multipart, clique no próprio dispositivo.
4. Uma mensagem confirma quando o vínculo é salvo. Coloque o upgrade em um slot de upgrade da mochila e abra sua aba para configurá-lo.

## Como fica um upgrade vinculado

O upgrade muda de aparência conforme o vínculo, nos slots, na mão e no mundo:

- **Sem vínculo:** tela verde, com o ícone do upgrade nas cores originais.
- **Vinculado:** tela escura, e o ícone assume a cor da rede: roxo para Applied Energistics 2, azul para Refined Storage, carvalho para Tom's Simple Storage dourado para Super Cool Calculator e ciano Menril para Integrated Dynamics.
- **Quinas:** as quatro quinas sempre mostram as redes compatíveis, uma em cada (AE2 em cima à esquerda, SCC em cima à direita, Tom's Simple Storage embaixo à esquerda, Refined Storage embaixo à direita).

Ao vincular, toca uma animação curta: a cor da rede corre pelo aro a partir da quina dela, varre a tela e assenta. Trocar para outra rede toca a mesma animação a partir do visual da rede anterior. Desvincular pela criação volta direto ao visual verde, sem animação.

<img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrade_link_states.png" alt="Remote Feeding Upgrade sem vínculo e vinculado ao Applied Energistics 2, Refined Storage, Tom's Simple Storage, Super Cool Calculator e Integrated Dynamics" width="504">

O jogador precisa ter permissão para interagir com o bloco e acessar a rede. A disponibilidade da rede, o alcance sem fio e as permissões continuam sob controle do mod de armazenamento. O upgrade não cria acesso sem fio nem contorna essas regras.

## Integrated Dynamics

Disponível no Forge 1.20.1 e NeoForge 1.21.1/26.1.2/26.3 com Integrated Dynamics e Integrated Tunnels.

1. Conecte um **Omni-Directional Connector** à rede Integrated e conecte interfaces de itens ou fluidos aos armazenamentos que deseja usar.
2. Segure um upgrade remoto e dê **Shift + clique direito no Omni**, ou em outra parte funcional conectada à mesma rede. Cabos simples não podem ser vinculados.
3. Instale o upgrade na mochila. Por exemplo, use **Deposit** para enviar itens da mochila ao armazenamento conectado ou **Restock** para trazer itens de volta.

Não é necessário carregar um Portable Storage Terminal. O vínculo fica ancorado no Omni selecionado; se ele ficar indisponível, o acesso remoto pausa. O upgrade usa os canais e filtros de recursos da rede. Remote Crafting busca ingredientes existentes e não solicita autocrafting. O ícone vinculado é ciano Menril com uma pequena marca superior.

## Trocar ou remover o vínculo

Para trocar de rede, segure o upgrade e dê Shift + clique direito em um bloco compatível da nova rede. O novo ponto substitui o antigo; filtros e outras configurações permanecem no upgrade.

Para desvincular sem perder as configurações, coloque o upgrade sozinho em uma grade de criação. Isso remove o ponto da rede. A criação ou a troca de vínculo fica temporariamente bloqueada enquanto houver itens ou fluidos aguardando recuperação; recupere-os primeiro.

O upgrade pode indicar que a rede está indisponível se o mod de integração estiver ausente, o ponto estiver descarregado ou não existir, a dimensão estiver indisponível ou o acesso for negado. O vínculo é mantido se o mod da rede estiver ausente.

Se uma entrega não puder ser confirmada, o upgrade mantém o registro do recurso pendente e pausa as tentativas automáticas. Troca e remoção do vínculo continuam bloqueadas enquanto esse registro existir.

Integrated Tunnels é necessário para essas transferências. Os treze upgrades remotos podem usar a rede vinculada, incluindo Remote Pump para fluidos.

## Infinity Boosters

Com AE Infinity Booster ou RS Infinity Booster instalado, uma Infinity Card em uso na rede vinculada permite acesso a qualquer distância na mesma dimensão. Uma Dimension Card permite acesso entre dimensões.
