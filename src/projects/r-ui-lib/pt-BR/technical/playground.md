---
title: Playground de interface
description: Explore e salve layouts de componentes nas execuções de desenvolvimento da R-Ui Lib.
---

# Playground de interface

O playground é uma ferramenta de desenvolvimento para organizar componentes, inspecionar suas propriedades e pré-visualizar interações dentro do Minecraft.

## Abrir

Inicie um cliente de desenvolvimento e pressione **F7** para abrir o playground. A tela fica disponível em execuções de desenvolvimento, não nas instalações de produção do mod. **F8** abre o exemplo de seleção de itens; **F6** mostra uma sequência demonstrativa de notificações toast. Essas teclas podem ser alteradas em Controles.

## Editar e pré-visualizar

Arraste componentes da paleta para a tela. Aninhe-os em contêineres de layout, ajuste propriedades no inspetor e alterne entre **Edit** e **Preview**. No modo de pré-visualização, experimente controles e o comportamento do layout antes de voltar a editar.

Os exemplos incluídos cobrem controles básicos, entradas, layouts, dados, status e rolagem. Eles são carregados diretamente do mod e estão disponíveis antes de salvar qualquer layout.

Com o JEI instalado, slots compatíveis podem aceitar itens arrastados. O exemplo de seleção também mostra como referenciar um item do inventário sem removê-lo.

Com o Create instalado, a paleta ganha a categoria **Create** com `frequencyslots` e o exemplo **Create — Redstone Link frequency**. O inspetor edita o espaçamento e alterna a **Orientation**; em Preview, arraste, clique ou use shift + clique nos itens do picker de inventário, ou arraste do JEI. Sem o Create, a categoria e o exemplo ficam ocultos, e layouts salvos com o par mostram o aviso "Requires Create". No VS Code, **R-Ui Lib: Run Forge Client with Create** e **R-Ui Lib: Run NeoForge Client with Create** iniciam um cliente de desenvolvimento com Create e JEI na pasta separada `runs/create`.

## Salvar e carregar

Salve um layout nomeado pela barra superior. Os layouts ficam em `config/r_ui_lib/ui-playground/` dentro da pasta do jogo. A janela **Load** lista os exemplos incluídos e os layouts salvos. Callbacks demonstrativos são criados pelo playground e não são gravados no JSON.

Os layouts usam a versão de esquema `1`. Arquivos inválidos são rejeitados com uma mensagem na tela para que o jogo continue aberto.

## Conferir Workshop no playground

Pressione F7 no cliente de desenvolvimento, escolha **Theme → Workshop** e depois **Load → Workshop — Reference composition**. Ative **Preview** para interagir. Os exemplos embutidos funcionam antes de qualquer Save e preservam os layouts do usuário. Confira Basic, Input, Layout, Data, Status e Scroll com o mesmo tema. Há exemplos de inventário picker, Select, ajuda, diálogo e toast.

No modo Edit, selecione um componente e use **Style** para escolher superfície, overflow/limite de linhas, ícone, estado selecionado ou posição das abas, conforme o componente. A toolbar e os campos do inspector incluem widgets nativos do editor Minecraft; o preview do canvas contém os componentes da lib. O seletor altera o tema global da sessão de desenvolvimento; telas com override explícito preservam seu tema.

Style também expõe padding de Panel e a opção de ocultar o valor em trilhos finos de ProgressBar.
