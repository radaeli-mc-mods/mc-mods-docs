---
title: Guia de integração
description: Adicione a R-Ui Lib a um mod Forge ou NeoForge e use sua API de interface.
---

# Integrar a R-Ui Lib

A R-Ui Lib é uma dependência executável separada. O mod consumidor compila usando o JAR da biblioteca e declara a dependência para que o jogo carregue ambos os mods; o JAR da biblioteca não é embutido no artefato do consumidor.

## Adicionar a dependência

Coloque o JAR executável no projeto consumidor e adicione-o ao classpath do Gradle:

```groovy
dependencies {
    implementation files("libs/r_ui_lib-1.21.1-neoforge-<version>.jar")
}
```

O JAR contém metadados do loader, então a execução de desenvolvimento pode detectá-lo. Jogadores instalam a biblioteca como um mod separado.

Declare a dependência nos metadados do mod consumidor. Para NeoForge, uma dependência apenas de cliente pode ser declarada assim:

```toml
[[dependencies.${mod_id}]]
modId="r_ui_lib"
type="required"
versionRange="[0.13.0,)"
ordering="AFTER"
side="CLIENT"
```

Ajuste o intervalo de versões e o formato dos metadados à release e ao loader realmente usados pelo seu mod.

## Usar a API pública

As classes públicas de interface ficam em `com.radaeli.ruilib.ui`. Tipos de tela e componentes que usam classes client-side do Minecraft só devem ser acessados pelo código do cliente.

Escolha o tema global durante a inicialização do cliente:

```java
UiThemes.setGlobalTheme(UiTheme.DARK); // ou UiTheme.LIGHT
```

Crie os controles como objetos Java comuns e adicione-os a um componente raiz. `UiScreen` fornece o ciclo de vida da tela, desenho e distribuição de entradas para a árvore de componentes.

## Seleção de itens

`ItemSlot` armazena uma referência de filtro, não uma pilha do inventário. `InventoryGrid` permite ao jogador selecionar itens sem alterar o inventário. Com o JEI instalado, slots compatíveis dentro de uma `UiScreen` também aceitam itens arrastados da interface do JEI.

Para contêineres controlados pelo mod consumidor, use o modo de interação personalizado da grade e aplique e sincronize as alterações de inventário no próprio mod. Nesse modo, a biblioteca não altera o contêiner.

## Frequência do Redstone Link do Create

Disponível desde a R-Ui Lib 0.14.0.

`RedstoneLinkFrequencySlots` (pacote `com.radaeli.ruilib.compat.create`) é um par de slots fantasma para escolher a frequência de um Redstone Link do Create. O componente só fica disponível com o Create instalado. A R-Ui Lib nunca compila contra o Create e a classe não referencia tipos do Create, então a biblioteca e o seu mod carregam normalmente sem ele. Criar o componente sem o Create lança `IllegalStateException`; verifique `CreateCompat.isLoaded()` antes:

```java
import com.radaeli.ruilib.compat.create.CreateCompat;
import com.radaeli.ruilib.compat.create.RedstoneLinkFrequencySlots;

if (CreateCompat.isLoaded()) {
    RedstoneLinkFrequencySlots frequency = new RedstoneLinkFrequencySlots(firstItem, secondItem)
            .setOrientation(RedstoneLinkFrequencySlots.Orientation.HORIZONTAL) // default
            .setGap(2) // default, 0 to 64 px
            .setOnFrequencyChanged((first, second) -> sendFrequencyToServer(first, second));
    content.add(frequency);
}
```

`sendFrequencyToServer` representa o seu próprio código: o componente não conversa com o Create, então aplique as duas pilhas ao seu bloco ou pacote.

- O par sempre desenha dois slots quadrados, de 18 px por padrão (`setSlotSize` aceita de 16 a 64). `VERTICAL` coloca o segundo slot abaixo do primeiro.
- O primeiro slot é vermelho e o segundo azul, como as cores de frequência do Create. Troque-as com `setFirstBackgroundColor` e `setSecondBackgroundColor`.
- Os slots guardam só referências: cada pilha é copiada com quantidade um e nada sai do inventário.
- Dentro de uma `UiScreen`, o jogador pode arrastar um item de um `InventoryGrid` em modo picker até um slot, clicar no item e depois no slot, ou arrastar do JEI. Shift + clique num item do picker preenche o primeiro slot e depois o segundo; isso só mira o par quando ele tem os únicos `ItemSlot`s habilitados da tela ou quando `quickFillTarget()` o indica.
- Enquanto um item do picker é carregado, os dois slots mostram um destaque verde de destino, mais forte sob o cursor. O JEI desenha o próprio destaque verde.
- Clique direito, Delete ou Backspace limpam um slot. No código, use `firstItem()`, `secondItem()`, `setFrequency(first, second)` e `clear()`.

Implemente `QuickFillTarget` no seu componente para receber shift + clique em outro grupo de `ItemSlot`s.

## Telas com slots reais

Disponível desde a R-Ui Lib 0.15.0.

`UiContainerScreen<M>` coloca uma árvore de componentes em volta de um menu vanilla. Os slots são do menu: clicar tira o item, shift + clique, a tecla de jogar fora e as teclas da hotbar funcionam, e o JEI os enxerga. Use-a sempre que o jogador precisar mover itens; `ItemSlot` e `InventoryGrid` lidam só com referências. Neste exemplo parcial, `content()` representa a sua própria árvore de componentes.

```java
public final class CrateScreen extends UiContainerScreen<CrateMenu> {
    public CrateScreen(CrateMenu menu, Inventory inventory, Component title) {
        super(menu, inventory, title, content(), UiTheme.DARK, 176, 166);
    }
}
```

- O menu define a posição de cada slot em relação ao painel, e a tela desenha uma moldura do tema sob cada slot ativo. Deixe esse espaço livre na árvore; `slotBounds(slot)` devolve onde o slot está na tela.
- Os títulos vanilla não são desenhados. Use um `Label`.
- Para placas ao lado do painel, sobrescreva `layoutRoot` e devolva as áreas delas em `sideBounds()`. O JEI desvia delas, e um clique ali não joga fora o item segurado.
- `UiScreen` e `UiContainerScreen` implementam `UiView`, para código que atende às duas.

## Arrastar entre componentes

Disponível desde a R-Ui Lib 0.15.0.

Um componente que implementa `DragSource` pode ser arrastado por qualquer parte dele até um `DropTarget` da mesma tela. Um clique sem movimento continua sendo clique, e um conteúdo `null` indica que não há o que arrastar. Neste exemplo parcial, `binding`, `id`, `icon`, `highlighted` e `swap` são seus.

```java
final class BindingRow extends UiComponent implements DragSource, DropTarget {
    @Override
    public Object dragPayload(double mouseX, double mouseY) {
        return binding.isEmpty() ? null : id;
    }

    @Override
    public void renderDragged(UiContext context, double mouseX, double mouseY) {
        ItemRenderer.render(context, icon, (int) mouseX - 8, (int) mouseY - 8);
    }

    @Override
    public void dragMoved(Object payload, boolean over, double mouseX, double mouseY) {
        highlighted = over && payload != null && !payload.equals(id);
    }

    @Override
    public boolean drop(Object payload, double mouseX, double mouseY) {
        return payload instanceof String other && swap(other, id);
    }
}
```

Escape cancela o arraste. Uma `ScrollView` rola enquanto o cursor fica perto da borda de cima ou de baixo, e `Tabs` abre a aba sobre a qual o cursor para.

Uma tela com vários pares de frequência do Redstone Link sobrescreve `quickFillTarget()` para indicar qual par o shift + clique preenche.

## Verificar um layout

Disponível desde a R-Ui Lib 0.15.0.

`UiLayoutAudit.audit(view, font, width, height)` devolve os erros de layout de uma tela aberta: controles cobertos, conteúdo fora da janela ou do contêiner e texto cortado sem tooltip. Ela percorre cada `ScrollView` e inclui os slots de uma `UiContainerScreen`. Execute-a em um cliente automatizado para cada tela, tamanho de janela e idioma. Um componente próprio que corta texto sobrescreve `contentFits`.

## Publicação e artefatos

Para integração local, compile os artefatos executáveis usando o Gradle Wrapper do projeto e use um JAR compatível. A biblioteca também oferece um fluxo de publicação Maven, que exige configurar o endereço do repositório pela pessoa mantenedora. Nunca inclua credenciais de publicação nos arquivos do projeto.

Consulte [loaders e validação](./loaders-and-validation) para ver os alvos de build e verificações repetíveis.
