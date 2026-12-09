---
title: Catálogo de upgrades
description: O que cada upgrade de Digital Storage Expansion faz.
---

# Catálogo de upgrades

O mod adiciona doze upgrades para Sophisticated Backpacks. Cada função tem um único item universal: vincule-o ao AE2, Refined Storage, Tom's Simple Storage ou Integrated Dynamics com Integrated Tunnels nos três targets compatíveis; SCC 1.5.3 ou mais recente também é compatível no NeoForge 1.21.1. Não é preciso obter um item diferente para cada rede.

Os ícones abaixo mostram cada upgrade sem vínculo. Depois de vinculado, a tela do upgrade escurece e o ícone assume a cor da rede; veja [Vínculo](linking#como-fica-um-upgrade-vinculado).

| Ícone | Upgrade | O que faz |
| --- | --- | --- |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_deposit_upgrade.png" alt="Remote Deposit" width="32"> | **Remote Deposit** | Deposita itens correspondentes da mochila na rede vinculada pelo botão da aba. |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_restock_upgrade.png" alt="Remote Restock" width="32"> | **Remote Restock** | Traz itens correspondentes da rede vinculada para a mochila pelo botão da aba. |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_pickup_upgrade.png" alt="Remote Pickup" width="32"> | **Remote Pickup** | Encaminha itens recém-coletados que correspondam ao filtro para a mochila ou rede. |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_magnet_upgrade.png" alt="Remote Magnet" width="32"> | **Remote Magnet** | Coleta itens caídos próximos que correspondam ao filtro e os encaminha à mochila ou rede. |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_refill_upgrade.png" alt="Remote Refill" width="32"> | **Remote Refill** | Reabastece slots configurados do inventário do jogador usando a mochila ou a rede. |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_feeding_upgrade.png" alt="Remote Feeding" width="32"> | **Remote Feeding** | Alimenta o jogador que carrega a mochila com a comida configurada quando as condições de fome ou ferimento são atendidas. |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_alchemy_upgrade.png" alt="Remote Alchemy" width="32"> | **Remote Alchemy** | Usa automaticamente consumíveis configurados quando as condições de cada slot são atendidas. |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_pump_upgrade.png" alt="Remote Pump" width="32"> | **Remote Pump** | Transfere fluidos configurados entre o tanque da mochila ou a rede e recipientes, blocos próximos com suporte a fluidos ou fluidos do mundo. Tom's Simple Storage só transfere itens. |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_xp_pump_upgrade.png" alt="Remote XP Pump" width="32"> | **Remote XP Pump** | Armazena e recupera XP do jogador como fluido na rede vinculada ou no tanque da mochila e repara itens com Remendo. Tom's Simple Storage não oferece transferência de fluidos. |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_auto_smelting_upgrade.png" alt="Remote Auto-Smelting" width="32"> | **Remote Auto-Smelting** | Funde itens da mochila, busca combustível na mochila ou na rede e envia os produtos para um dos dois. |
| <img src="https://raw.githubusercontent.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/main/docs/gallery/upgrades/remote_crafting_upgrade.png" alt="Remote Crafting" width="32"> | **Remote Crafting** | Escolha uma receita na mochila e preencha os espaços vazios da bancada com ingredientes da mochila e da rede vinculada. Os ingredientes que já estão na bancada permanecem no lugar. |
| | **Remote Terminal** | Navegue e busque na rede vinculada em uma aba da mochila, retire ou insira itens e escolha para onde o Shift + clique envia os stacks. Veja o [guia](terminal). |

## Remote Auto-Smelting

Fabrique-o a partir do Auto-Smelting Upgrade do Sophisticated; os slots da fornalha e os filtros são mantidos. Ele não pode ficar na mesma mochila que um Smelting ou Auto-Smelting Upgrade.

1. Instale-o na mochila e [vincule-o](linking) à rede.
2. Adicione os itens a fundir ao **filtro de entrada** ou mude esse filtro para lista de bloqueio. A entrada vem somente da mochila.
3. Escolha **Linked network first** (padrão) ou **Backpack first** para os produtos. O que não couber vai para o outro destino ou aguarda no slot de saída.
4. Se quiser, configure o **filtro de combustível** e o botão de combustível, que alterna entre 1, 8 (padrão), 16, 32 e 64 itens por busca na rede.

Com o filtro de combustível vazio, qualquer combustível serve, carvão primeiro, mas ferramentas e itens com dados próprios nunca são retirados da rede. Com Backpack first, a rede só é usada quando a mochila não tem combustível adequado. O complemento de combustível do Sophisticated a partir da mochila continua valendo.

Recipientes vazios, como o balde de um balde de lava, voltam à rede, depois à mochila, ou ficam no slot de combustível. Uma mochila colocada usa o jogador mais próximo em até 3 blocos para acessar a rede; sem ele, continua fundindo com o que a mochila tem.

Com JEI instalado no Forge 1.20.1 ou NeoForge 1.21.1/26.1.2, Remote Crafting preenche a bancada com itens da mochila, do inventário do jogador e da rede vinculada. Segure Shift ao usar o botão de transferência de receitas para preencher o máximo de execuções que os itens disponíveis permitem. Com `Refill crafting grid` habilitado, o crafting também busca da rede o ingrediente consumido quando as fontes locais se esgotam.

Consulte [Vínculo](linking) para conectar um upgrade. Veja [Filtros e prioridade de origem](filters) para as listas permitidas/bloqueadas, correspondência com itens guardados e Backpack first ou Linked network first.
No **NeoForge 26.1.2**, os doze upgrades também funcionam com **SCC 1.6.5**, mantendo a limitação de fluidos sem componentes adicionais no Pump.

Para ver controles manuais, transferências em lote e a opção de visibilidade do cliente, consulte o [guia de Remote Crafting](crafting).

Restock pode buscar várias pilhas do mesmo item em um clique, até o estoque disponível e a capacidade da mochila. Pedidos muito grandes podem atingir um limite por operação; clique novamente para continuar.
