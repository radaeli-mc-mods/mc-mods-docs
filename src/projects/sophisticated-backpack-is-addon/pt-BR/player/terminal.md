---
title: Remote Terminal
description: Pesquise e mova itens entre a mochila, o inventário e a rede vinculada em um único painel.
---

# Remote Terminal

> Disponível desde a versão 0.10.0 no Forge 1.20.1 e no NeoForge 1.21.1 e 26.1.2, e também no NeoForge 26.3.

O Remote Terminal é o décimo segundo upgrade, `remote_terminal_upgrade`. Instale-o na mochila, [vincule-o](linking) a uma rede e abra sua aba para consultar e mover os itens dessa rede sem um terminal sem fio para cada mod de armazenamento. Só é possível instalar um por mochila. Alcance, energia e segurança seguem as mesmas regras dos demais upgrades vinculados; o terminal nunca as amplia.

## Abrir o painel

A mochila abre centralizada com o terminal fechado, mesmo que tenha sido a última aba usada. Clique na aba para abrir o painel junto à borda direita da tela. Se faltar espaço, a tela da mochila é deslocada para a esquerda e, em último caso, a grade perde colunas (de 9 até 5). O painel só tem a altura que o conteúdo da rede exige, até a altura da tela da mochila.

## Buscar, ordenar e ler a grade

- Digite na linha de busca. Palavras simples correspondem ao nome do item; `@mod` corresponde ao mod e `#tag` a uma tag de item. Todos os termos precisam corresponder. O clique direito no campo limpa a busca. Enter e Esc devolvem o teclado à mochila.
- Ordene por quantidade, nome ou mod e inverta o sentido com os botões da barra de ferramentas.
- As quantidades são compactas (`1.2k`, `45k`, `1.4M`); o tooltip mostra o número exato.
- O rodapé mostra um ponto de status (verde conectado, âmbar conectando ou somente depósito, vermelho offline ou desativado, cinza sem vínculo), o nome da rede e o número de tipos de item listados.

## Mover itens

| Ação | Resultado |
| --- | --- |
| Clique esquerdo em um item | Retira até uma stack para o cursor. |
| Clique direito em um item | Retira meia stack para o cursor. |
| Shift + clique em um item | Envia até uma stack ao destino escolhido na barra de ferramentas. |
| Clique com uma stack no cursor | Insere a stack na rede; o clique direito insere uma unidade. |

A quantidade sempre vem do que a rede realmente entrega, então inventário cheio ou falta de permissão nunca perde itens: a sobra volta à rede e, depois, ao inventário ou ao chão.

## Destinos do Shift+clique

Três botões da barra de ferramentas escolhem para onde o Shift + clique envia uma stack: da rede (inventário ou mochila), de um slot da mochila (inventário ou rede) e de um slot do inventário (mochila ou rede). O padrão mantém o comportamento normal do jogo. Com a rede como destino e a aba aberta, o Shift + clique envia a stack à rede e deixa no slot o que não couber. Sem conexão ou sem permissão de inserção, vale o Shift+clique normal.

## Observações por backend

A listagem funciona com AE2, Refined Storage, Tom's Simple Storage, Integrated Dynamics com Integrated Tunnels e SCC (somente NeoForge). Em uma rede em que você só tem permissão de depósito, o conteúdo não aparece. No NeoForge 1.21.1, o Tom's Simple Storage só aceita itens depois que o terminal dele foi lido uma vez; abrir a aba do Remote Terminal faz essa leitura.
