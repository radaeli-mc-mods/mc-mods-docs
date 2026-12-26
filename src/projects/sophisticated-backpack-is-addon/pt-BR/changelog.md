---
title: Changelog
description: Histórico de versões de Digital Storage Expansion.
---

# Changelog

Fonte canônica: [CHANGELOG.md no GitHub](https://github.com/radaelilucca/mc-sophisticated-backpacks-digital-storage/blob/main/CHANGELOG.md).

## [0.12.0-beta.1] - 2026-12-16

### Adicionado

- Suporte opcional a AE Infinity Booster e RS Infinity Booster. Com a placa na rede vinculada, os upgrades acessam a rede a qualquer distância na mesma dimensão com Infinity Card, ou entre dimensões com Dimension Card.
- Upgrades de fluidos e energia do Refined Storage no Forge 1.20.1 passaram a acessar transmissores sem fio na dimensão do jogador.

## [0.11.0-beta.1] - 2026-12-14

### Adicionado

- **Remote Battery** carrega itens FE equipados, no inventário ou na mochila usando energia da rede vinculada ou da bateria da mochila, incluindo energia armazenada pelo Applied Flux e Refined Types.

## [0.10.0] - 2026-12-09

### Adicionado

- Adicionado o Remote Terminal Upgrade - Navegue pelos itens da rede vinculada a partir da mochila e mova-os com Shift+clique configurável.

## [0.9.0] - 2026-12-04

### Adicionado

- Adicionado o Remote Auto-Smelting Upgrade: funde itens da mochila usando combustível da mochila ou da rede vinculada e envia os produtos para um dos dois.

## [0.8.0] - 2026-12-02

### Adicionado

- Adicionado o XP Pump Upgrade: armazena e recupera XP do jogador como fluido usando a rede vinculada ou o tanque da mochila e repara itens com Remendo.

## [0.7.0] - 2026-11-22

### Alterado

- Aprimorado o suporte a Integrated Dynamics para upgrades remotos em todos os loaders.

### Adicionado

- Adicionada a variante de mochila Integrated Dynamics que faltava no 1.20.1 e 26.2.1.

## [0.7.0-beta.2] - 2026-11-22

### Adicionado

- Adicionado suporte inicial a Integrated Dynamics para upgrades remotos no NeoForge 26.1.2.

### Corrigido

- Corrigido um problema que impedia o Remote Crafting de concluir algumas receitas.

## [0.7.0-beta.1] - 2026-11-21

### Adicionado

- Adicionado suporte inicial a Integrated Dynamics para os upgrades remotos no NeoForge 1.21.1 e Forge 1.20.1.

## [0.6.0] - 2026-11-13

### Adicionado

- Adicionada integração com JEI para o Remote Crafting Upgrade. O botão `+` na aba do upgrade agora busca itens na rede vinculada quando disponível.
- Adicionadas variantes de cor para mochilas, uma para cada rede compatível: AE2, Refined Storage, Tom's Simple Storage e SCC. Faça o crafting da mochila com o item marcador da rede para mudar sua cor; o conteúdo é preservado.

### Alterado

- Estabilizado o suporte a Minecraft 26.1.2.

### Corrigido

- Corrigidas as animações de vínculo no 26.1.2.

## [0.6.0-beta.1] - 2026-11-12

### Adicionado

- Adicionado suporte a NeoForge para Minecraft 26.1.2.

### Alterado

- Migrado o projeto para uma base multiloader.

### Problemas conhecidos

- As animações de vínculo no 26.1.2 não funcionam corretamente.

## [0.5.0] - 2026-11-08

### Adicionado

- Adicionado Remote Crafting, que preenche os espaços vazios da bancada com ingredientes da mochila e da rede vinculada para uma receita escolhida.

## [0.4.1] - 2026-11-01

### Corrigido

- Corrigidas falhas de inicialização no Forge 1.20.1, inclusive em instalações apenas com os mods obrigatórios.

## [0.4.0] - 2026-10-31

### Alterado

- Atualizado o visual dos upgrades remotos, com ícones na cor da rede e uma animação breve ao vinculá-los.

## [0.3.0] - 2026-10-30

### Adicionado

- Adicionado suporte ao Super Cool Calculator 1.5.3 para upgrades remotos no NeoForge 1.21.1.

### Corrigido

- Corrigidos os filtros Stored Content de Pickup e Magnet para considerar cada destino de forma independente.
- Corrigida a perda de configurações dos filtros dos upgrades após a sincronização.
- Restaurados os ícones ausentes dos botões de filtro.
- Corrigidos os botões de prioridade de origem para atualizar imediatamente.
- Restaurado o seletor de lista permitida e bloqueada no Remote Feeding Upgrade.

## [0.2.0] - 2026-10-15

### Adicionado

- Suporte a Forge para Minecraft 1.20.1, incluindo os oito upgrades remotos de armazenamento.

### Alterado

- Remote Refill e Remote Alchemy agora usam a grade de filtros nativa do Sophisticated.

## [0.1.0] - 2026-10-12

### Adicionado

- Upgrades Remote Deposit, Restock, Pickup, Magnet, Refill, Feeding, Alchemy e Pump para Sophisticated Backpacks.
- Upgrades universais de itens com vínculo ao Applied Energistics 2, Refined Storage ou Tom's Simple Storage, respeitando o alcance e as regras de acesso de cada rede.
- Filtros configuráveis e prioridade entre a rede e a mochila para coleta, reabastecimento, consumo e transferência de fluidos.
- Transferências remotas de fluidos com AE2 e Refined Storage, incluindo recipientes, tanques próximos e fluidos do mundo.
- Criar o upgrade sozinho remove seu vínculo com a rede e preserva suas configurações.
- Aba criativa própria, texturas personalizadas dos upgrades e traduções em inglês e português brasileiro.
