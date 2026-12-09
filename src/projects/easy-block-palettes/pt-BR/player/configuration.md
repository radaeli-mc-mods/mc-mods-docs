---
title: Configurações
description: Controles, comandos e arquivos salvos do Easy Block Palettes.
---

# Configurações

O Easy Block Palettes 0.1.0 não tem arquivos de configuração editáveis. Ele não gera um TOML ou JSON próprio em `config/`.

## Tecla de atalho

**Abrir paleta de blocos** usa a tecla **K**. Altere em **Opções → Controles → Teclas → Easy Block Palettes**.

## Comandos do cliente

| Comando | O que faz |
| --- | --- |
| `/ebp` | Abre o editor. |
| `/ebp status` | Mostra o estado e o progresso do índice de blocos. |
| `/ebp inspect "namespace:bloco"` | Mostra o perfil de cores de um bloco ou por que ele foi excluído. |
| `/ebp rebuild` | Analisa todos os blocos de novo, ignorando o índice salvo. Igual a **Reconstruir índice** no editor. |
| `/ebp export` | Grava um relatório de diagnóstico. |

## Arquivos salvos

O mod guarda os dados na pasta `easy_block_palettes` dentro do diretório do jogo: a paleta atual (`draft.json`), o índice de blocos (`index.json.gz` e `manifest.json`) e o relatório de diagnóstico (`diagnostics.json`). São estado salvo, e não configurações, então não há o que editar neles. Apague `draft.json` com o jogo fechado para recomeçar com uma paleta vazia.

Harmonia, variação, prioridade, quantidade de posições e filtros são escolhidos no editor e salvos com a paleta. Veja o [Editor de paletas](palette-editor).
