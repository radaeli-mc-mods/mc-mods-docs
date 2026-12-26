---
title: Componentes e temas
description: Famílias de componentes atuais da R-Ui Lib e personalização visual.
---

# Componentes e temas

A R-Ui Lib compõe telas usando componentes. Adicione elementos a um layout raiz, como `Row`, `Column`, `Stack` ou `Grid`, e mostre essa raiz em uma `UiScreen`.

## Famílias de componentes

| Família | Exemplos | Finalidade |
| --- | --- | --- |
| Layout | `Row`, `Column`, `Stack`, `Grid`, `ScrollView`, `ClipStack` | Posicionar, agrupar, rolar e recortar conteúdo |
| Exibição | `Label`, `Badge`, `Panel`, `Card`, `Divider`, `ItemCard` | Apresentar texto, conteúdo agrupado e prévias de itens |
| Controles | `Button`, `IconButton`, `Toggle`, `Chip`, `Tabs`, `Select`, `Radio`, `RadioGroup`, `SegmentedControl`, `Stepper`, `TextField`, `SearchField`, `Slider` | Permitir escolhas e entrada de valores |
| Dados e retorno visual | `ItemSlot`, `InventoryGrid`, `ProgressBar`, `CurveChart`, `Table`, `Modal`, notificações toast | Selecionar itens, mostrar dados e comunicar resultados |

A API exata é definida pela versão documentada da biblioteca. Use as classes e métodos públicos dessa versão.

`RadioGroup<T>` apresenta opções exclusivas em uma lista vertical, com dicas opcionais e opções desabilitadas. Pode iniciar sem seleção; a seleção pelo mouse é confirmada ao soltar o botão, enquanto Cima/Baixo move e confirma a escolha e Home/End seleciona a primeira ou última opção habilitada. `Stepper<T>` edita um número limitado ou percorre um modelo de opções usando setas, roda do mouse e teclado. Tooltips podem depender da posição: componentes como `Stepper` podem exibir uma dica apenas sobre a parte de seus limites à qual ela se aplica.

Só uma tooltip aparece por vez. A tooltip definida no componente tem prioridade; sem ela, componentes de item (`ItemCard`, `ItemSlot`, `InventoryGrid`, `ItemPreview`) mostram a tooltip vanilla do item sob o cursor, e componentes próprios podem oferecer o mesmo sobrescrevendo `itemTooltipAt(mouseX, mouseY)` (desde a 0.12.0). A tooltip do controle em foco só aparece enquanto o jogador navega pelo teclado, então clicar num botão não deixa a tooltip dele para trás.

Veja [um exemplo de cada componente](./component-examples) para adaptar trechos focados à sua tela.

`Divider` reserva 5 pixels antes e depois da linha por padrão. Em divisores horizontais, o espaçamento é vertical; nos verticais, é horizontal. Use o construtor de quatro argumentos para definir um espaçamento próprio. Por exemplo, `new Divider(Divider.Orientation.HORIZONTAL, 1, null, new Insets(2, 0, 8, 0))` reserva 2 pixels acima e 8 abaixo da linha. Passe `Insets.ZERO` para remover o espaçamento.

## Temas

`UiTheme.DARK` e `UiTheme.LIGHT` oferecem paletas prontas. Defina o padrão global durante a inicialização do cliente:

```java
UiThemes.setGlobalTheme(UiTheme.DARK);
```

Uma tela pode usar seu próprio `UiTheme`. Um tema personalizado combina uma `UiPalette` de cores semânticas ARGB e `UiTokens` de espaçamento, dimensões, tipografia, cantos e animações. Os componentes usam o tema ativo, exceto quando a tela ou o componente define uma personalização local.

## Sliders

Um slider pode ter um controle ou um intervalo com valores inferior e superior. Os valores são limitados à faixa e ajustados ao passo configurado; os controles do intervalo não se cruzam. A tecla Space muda o controle ativo, e os controles do teclado ajustam seu valor.

O callback de mudança roda a cada pixel do arraste. Para um trabalho que deve esperar o jogador terminar, como enviar um pacote, use `setOnCommit(value -> ...)` (desde a 0.15.0).

Enquanto o conteúdo passa da altura visível, a `ScrollView` mantém a barra de rolagem em uma faixa própria em todos os temas. Não reserve espaço para a barra nas suas linhas.

## Filtros de itens

`ItemSlot` guarda uma referência de um item e pode ser esvaziado. A integração com JEI é opcional. `InventoryGrid.playerInventory()` exibe o inventário e a hotbar do jogador; a grade também pode exibir outros contêineres. No modo de interação personalizado, o mod consumidor realiza e sincroniza as alterações.

## Tema Workshop

Disponível desde a R-Ui Lib 0.11.0.

`UiTheme.WORKSHOP` oferece molduras em pixels cinza quente, campos rebaixados, seleção oliva, texto nativo do Minecraft em escala 1.0 e mudanças de estado imediatas. Dark e Light preservam seus renderizadores e transições. Passe o tema para uma tela individual para não alterar a aparência global de outros mods.

```java
import com.radaeli.ruilib.ui.*;
import net.minecraft.network.chat.Component;

public final class WorkshopExample {
    public static UiScreen screen() {
        Column content = new Column(4);
        content.add(new Panel(new Label(Component.literal("Workshop")))
                .setSurface(SurfaceVariant.TITLE_PLATE));
        content.add(new Label(Component.literal("A long title stays inside its row"))
                .setOverflow(UiText.Overflow.ELLIPSIS, 1));
        IconButton play = new IconButton(Component.literal("Play"), UiIcons.PLAY, () -> { });
        play.setSelected(true);
        content.add(play);
        Tabs tabs = new Tabs().setPlacement(Tabs.Placement.RIGHT);
        tabs.addTab(Component.literal("Queue"), UiIcons.PLAY,
                new Label(Component.literal("Upcoming tracks")));
        tabs.addTab(Component.literal("Settings"), UiIcons.SETTINGS,
                new Slider(0, 100, 50, value -> { }));
        content.add(tabs);
        return new UiScreen(Component.literal("Example"), new Panel(content), UiTheme.WORKSHOP);
    }
}
```
`Panel.setSurface` aceita DEFAULT, RAISED, INSET, PLAIN e TITLE_PLATE. O padding inclui a reserva da borda. `Label.setOverflow` aceita VISIBLE, CLIP, ELLIPSIS e WRAP com limite de linhas. A fonte atual do Minecraft mede o texto com seus estilos.

`UiIcon` suporta glyphs e regiões de textura; `UiIcons` fornece símbolos originais em pixels. `IconButton.setIcon`, `setAccessibleName` e `setSelected` atualizam o controle montado; alterar a seleção não executa seu callback. O snapshot do mod deve continuar sendo a fonte do estado. Texturas precisam declarar as dimensões do atlas e uma região válida.

`Tabs.setPlacement` aceita TOP, LEFT e RIGHT; os bounds incluem toda a faixa de abas. Nas laterais, use cima/baixo; no topo, esquerda/direita. Reserve a raiz completa em `jeiGuiBounds()` ao compor uma tela maior. `ScrollView.setSurface(PLAIN)` omite a moldura aninhada.

O desenho das superfícies é delegado a `UiSkin`, com `UiSkinMetrics` e `UiVisualState`. O construtor de dois argumentos `UiTheme(palette, tokens)` continua usando o renderizador original. O record também expõe a skin: confira reflexão/serialização de records ao integrar versões. Controles desabilitados continuam inativos, mas sua explicação pode ser inspecionada.

Use Font e ItemPreview do jogo; não copie um atlas de fonte ou textura de item para reproduzir Workshop. Cores dos itens, amostras de cor e valores matemáticos dos gráficos são preservados.

No diálogo Style, o padding de Panel reserva a moldura e ProgressBar pode ocultar o valor em trilhos finos. As setas de Stepper mostram disponibilidade independente nos limites; canStep(direction) consulta isso sem executar o callback. Nomes de botões alimentam o texto de ajuda; isso não acrescenta integração completa com o narrador Minecraft.

## Ênfase, status e destaques

Disponível desde a R-Ui Lib 0.13.0.

Esta seção de tela combina um selo de status, um card com faixa de destaque e botões com ênfases diferentes:

```java
package com.radaeli.example;

import com.radaeli.ruilib.ui.*;
import net.minecraft.network.chat.Component;

public final class EmphasisExample {
    public static UiScreen screen(Runnable save, Runnable remove) {
        UiTheme theme = UiTheme.DARK;
        Column details = new Column(4);
        details.add(new Badge(Component.literal("Online"), theme.palette().success()));

        Row actions = new Row(6);
        actions.add(new Button(Component.literal("Save"), save)
                .setVariant(ButtonVariant.PRIMARY));
        actions.add(new Button(Component.literal("Delete"), remove)
                .setVariant(ButtonVariant.DANGER));
        details.add(actions);

        Card card = new Card(Component.literal("Station"), details)
                .setAccentStripe(AccentEdge.LEFT, theme.palette().accent());
        return new UiScreen(Component.literal("Example"), card, theme);
    }
}
```

`Button.setVariant` aceita `DEFAULT`, `PRIMARY`, `SUCCESS`, `DANGER` e `GHOST`. `Button.setIcon(UiIcon)` desenha um ícone 4 pixels antes do rótulo e o inclui no tamanho medido; passe `null` para removê-lo. A variante muda apenas a aparência, não o callback.

`Badge` é um selo de status não clicável. O construtor recebe o texto e uma cor ARGB usada no rótulo e no preenchimento translúcido. `setText`, `setColor` e `setTextStyle` o atualizam; o estilo de texto padrão é `SMALL`.

`Panel` e `Card` oferecem `setAccentStripe(edge, color)` e `setAccentStripe(edge, color, thickness)`. `AccentEdge` pode ser `NONE`, `LEFT`, `TOP`, `RIGHT` ou `BOTTOM`. A faixa tem 2 pixels por padrão, acompanha os cantos arredondados, e uma espessura negativa lança `IllegalArgumentException`.

Abas adicionadas com ícone agora o mostram também na faixa superior. `UiIcons` ganhou `HOME`, `REFRESH` e `TRANSFER`.

### Mudanças na paleta e no skin

`UiPalette` tem um novo papel, `accentText`: a cor do conteúdo sobre superfícies na cor de destaque. Os construtores anteriores de 17 e 13 cores continuam compilando; o de 17 cores usa `text` como `accentText`. Em temas não pixelados, rótulos de botões selecionados usam `accentText` e o rótulo da aba superior ativa usa `accent`. Confira esse contraste em paletas próprias.

`UiSkin` ganhou hooks opcionais: `button(context, bounds, state, variant)`, `buttonText(theme, enabled, selected, variant)`, `card(context, bounds, state)` e `tab(context, bounds, state, roundLeft, roundRight)`. Retornar `false` em um hook de pintura mantém o renderizador da biblioteca. Por padrão, o hook `button` com variante repassa apenas `DEFAULT` ao seu hook de três argumentos, então as outras variantes usam o pintor da biblioteca com a sua paleta. Isso inclui `UiTheme.WORKSHOP`.
