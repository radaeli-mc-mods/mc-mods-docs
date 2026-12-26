---
title: Changelog da R-Ui Lib
description: Histórico de versões da R-Ui Lib.
---

# Changelog da R-Ui Lib

## [0.15.0] - 2026-12-24

### Adicionado

- Adicionadas telas com slots reais do inventário, para que os mods deixem você tirar itens, usar shift + clique e soltá-los na mesma tela das configurações.
- Adicionado o arraste de conteúdo entre controles, com Escape para cancelar, rolagem perto das bordas de uma lista e abas que abrem quando você para sobre elas.
- Adicionada uma forma de telas com vários pares de frequência do Redstone Link escolherem qual deles o shift + clique preenche.
- Adicionado um callback de slider que espera você soltar a alça.
- Adicionada uma verificação automática de layout que autores de mods podem executar para encontrar botões cobertos e textos cortados.

### Corrigido

- Corrigida a barra de rolagem que cobria a borda direita das listas e recebia os cliques destinados aos botões ali.
- Corrigidos os campos de texto que escondiam a dica em todos os temas, exceto o Workshop.
- Corrigidas as quantidades dos itens que apareciam através de um diálogo aberto.

## [0.14.1] - 2026-12-12

### Corrigido

- Corrigido o JEI, que não aparecia em telas da biblioteca abertas diretamente nem acompanhava uma tela cujo tamanho ou conteúdo mudava.

## [0.14.0] - 2026-12-09

### Adicionado

- Adicionado um par de slots vermelho e azul para frequências do Redstone Link que os mods podem mostrar com o Create instalado, sem impedir que a biblioteca e esses mods carreguem sem o Create.
- Adicionado o preenchimento dos slots de frequência arrastando, clicando ou usando shift + clique em um item do inventário, ou arrastando um item do JEI, com destaque verde nos slots de destino.
- Adicionado um exemplo do Create ao playground de desenvolvimento, exibido apenas com o Create instalado.

## [0.13.0] - 2026-12-07

### Adicionado

- Adicionadas variantes semânticas de destaque para botões (`DEFAULT`, `PRIMARY`, `SUCCESS`, `DANGER` e `GHOST`) e suporte a ícones iniciais opcionais em botões.
- Adicionado o componente compacto `Badge` em formato de pílula de status com tonalidade semântica translúcida e estilo de texto configurável.
- Adicionadas faixas de destaque nas bordas internas (`AccentEdge`) para painéis e cards, recortadas de forma limpa aos cantos arredondados.
- Adicionados o cálculo de largura e a renderização de ícones iniciais em abas no topo.
- Adicionados os ícones em pixels integrados `HOME`, `REFRESH` e `TRANSFER`.
- Adicionado o papel de cor `accentText` à paleta (com construtor compatível em código-fonte) nos temas Workshop, Dark e Light, além de ganchos opcionais em `UiSkin` para desenhar botões por variante, cards e segmentos de aba.

### Alterado

- Alterados o texto de botões selecionados e os rótulos das abas superiores ativas em temas não pixelados para usar as cores de contraste de destaque do tema (`accentText` e `accent`).

## [0.12.0] - 2026-12-05

### Adicionado

- Componentes próprios podem mostrar a tooltip vanilla do item sob o cursor.

### Corrigido

- Tooltips de controles clicados não ficam mais na tela depois que o cursor sai deles; tooltips de foco agora acompanham apenas a navegação pelo teclado.
- Cards de item, slots de item e grades de inventário não mostram mais a tooltip do item junto com a própria tooltip.
- Steppers do tema Workshop não escondem mais o valor no tamanho natural.

## [0.11.0] - 2026-11-27

### Adicionado

- Adicionado o tema Workshop com molduras em pixels, controles rebaixados, texto nativo do Minecraft e seleção oliva.
- Adicionadas abas laterais, ícones em pixels reutilizáveis e estado selecionado para botões de ícone.
- Adicionadas superfícies em relevo, rebaixadas e de título, além de recorte, reticências e quebra de linha para texto formatado.
- Adicionadas dicas de ajuda para controles desabilitados e foco pelo teclado.
- Adicionadas páginas de referência Workshop e controles de estilo no playground.

### Corrigido

- Corrigida a perda do foco pelo teclado ao fechar diálogos.
- Corrigidas notificações ocultas atrás do fundo dos diálogos.

## [0.10.0] - 2026-11-08

### Adicionado

- Adicionados gráficos interativos de curvas com pontos de controle e alças de tangente arrastáveis, edição de pontos, eixos, grade e tooltips personalizáveis.

### Corrigido

- Corrigido o travamento de seletores de opções sem valor inicial no primeiro passo.
- Corrigidas as setas e o tooltip restrito ao rótulo do stepper, que não respondiam antes do primeiro desenho.

## [0.9.0] - 2026-11-06

### Adicionado

- Adicionado espaçamento padrão ao redor de divisores horizontais e verticais, mantendo-os afastados do conteúdo próximo.

## [0.8.0] - 2026-10-28

### Adicionado

- Adicionados botões de opção e grupos verticais com dicas, opções desabilitadas e navegação pelo teclado.
- Adicionados steppers para números limitados e listas de opções, com setas, roda do mouse e teclado.
- Adicionadas caixas compactas de informação que exibem dicas de ajuda.
- Adicionadas tooltips posicionais, para que um componente possa exibir sua dica em apenas parte de sua área.

## [0.7.0] - 2026-10-26

### Adicionado

- Adicionados cards selecionáveis com controles filhos independentes e foco pelo teclado.
- Adicionada seleção segmentada com opções desabilitadas e navegação pelo teclado.
- Adicionados ícones integrados de cadeado aberto e fechado.

### Corrigido

- Corrigidas as tooltips personalizadas nas amostras de cores.

## [0.6.0] - 2026-10-26

### Adicionado

- Adicionadas prévias de itens redimensionáveis e amostras de cores selecionáveis.
- Adicionado seletor de cores RGB e hexadecimal com prévia, aplicar e cancelar.
- Adicionada rolagem horizontal e fundos locais opcionais para painéis.

### Corrigido

- Corrigidas prévias de itens que apareciam sobre diálogos modais.

## [0.5.0] - 2026-10-14

### Adicionado

- Adicionado suporte a Forge 1.20.1 junto ao NeoForge 1.21.1, com a mesma API de componentes e playground de desenvolvimento.
- Adicionado um layout de referência pronto para carregar para cada categoria de componentes do playground, disponível antes mesmo de salvar um layout.

### Corrigido

- Corrigidas a seleção de texto ao arrastar e a posição do cursor em campos de texto nos dois loaders suportados.

## [0.4.0] - 2026-10-09

### Adicionado

- Adicionada seleção por menu com descrições de opções, navegação pelo teclado, rolagem do mouse e menus que permanecem visíveis fora de painéis roláveis.
- Adicionadas leituras personalizáveis para sliders, com porcentagens e outras unidades.
- Adicionado alinhamento centralizado de abas e métodos auxiliares para atualizar botões e seletores de itens.

### Corrigido

- Adicionado um pequeno espaço entre linhas de texto de notificações toast para facilitar a leitura.

## [0.3.0] - 2026-10-07

### Adicionado

- Adicionada seleção opcional com dois controles para intervalos ordenados, com suporte a mouse, rolagem, teclado e edição no playground.
- Adicionadas ações interativas opcionais nos cabeçalhos de diálogos.

### Alterado

- Aumentado o espaçamento entre o conteúdo toast e a faixa de destaque à esquerda.
- Traduzida toda a documentação para inglês dos EUA e adicionado um README que identifica claramente a biblioteca como alpha e em construção.

### Corrigido

- Corrigidas cintilações no fim dos fades de toast e de texto, e mantidas as faixas de destaque dentro das bordas arredondadas.
- Corrigidos o alinhamento vertical do texto e os cliques na área interna dos campos de texto.
- Corrigidos os cantos internos das abas para que abas adjacentes formem uma faixa contínua.
- Corrigido o posicionamento de tooltips temáticas sobre itens renderizados.
- Corrigidos o alinhamento de linhas e colunas e permitido que telas reservem os limites visíveis do painel para o JEI.

## [0.2.0] - 2026-10-06

### Adicionado

- Adicionada `InventoryGrid` para renderizar contêineres genéricos ou o inventário principal e a hotbar do jogador, com um modo de seleção que copia itens para `ItemSlot` sem alterar o inventário de origem.
- Adicionados callbacks de interação personalizados, dimensões configuráveis do grid e destaque sutil da hotbar no layout de inventário do jogador.
- Adicionados fundos configuráveis para `ItemSlot`, com cores nomeadas do tema e valores ARGB arbitrários, incluindo controles no inspetor do playground.
- Adicionada uma tela de exemplo para testar inventários e a transferência de itens do JEI para slots fantasma.

O [CHANGELOG no repositório](https://github.com/radaelilucca/mc-r-ui-lib/blob/main/CHANGELOG.md) é o registro oficial das versões.
