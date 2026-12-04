---
title: "Changelog de Aeronautics: Fly by Instruments"
description: "Histórico de versões de Aeronautics: Fly by Instruments."
---

# Changelog de Aeronautics: Fly by Instruments

## [0.5.0-beta.1] - 2026-12-04

### Adicionado

- Adicionado o módulo fabricável **Toggle Switch** para Modular Tables, que pode enviar um sinal de Redstone Link, opcionalmente invertido, ou inibir funções do GPWS.
- Adicionado o módulo fabricável **Pushbutton** para Modular Tables, que pode silenciar o painel, rodar o autoteste do GPWS, selecionar o próximo waypoint do FMS, limpar o destino do FMS ou enviar um pulso de Redstone Link com duração ajustável.
- Adicionado o módulo fabricável **Dial Knob** para Modular Tables, um controle por posições que pode enviar um sinal analógico de Redstone Link ou definir a sensibilidade do GPWS.
- Adicionada a indicação Redstone Link para as lâmpadas da mesa, com frequência própria, força mínima do sinal e lente vermelha ou âmbar.
- Adicionada ao **FMS** a opção de mostrar o rumo do waypoint como uma curva à esquerda ou à direita a partir do nariz da aeronave, em vez de a partir do norte. O nariz, também usado pela bússola do FMS, vem de uma **Attitude Reference Unit** conectada ou da forma como o FMS foi montado.

### Alterado

- Todos os módulos de mesa agora podem ser girados antes da montagem, rolando o scroll com o módulo na mão e mirando numa mesa, então o **FMS** também pode ficar deitado.
- O destaque de posicionamento agora inclui uma prévia translúcida do módulo, verde quando cabe e vermelha quando não cabe.
- Os módulos instalados agora respondem com qualquer item na mão principal, sem usar o item segurado. A Wrench continua removendo módulos.
- As telas de configuração têm mais espaço em volta das seções, e telas mais altas que a janela agora encolhem ou rolam para caber.

### Corrigido

- Corrigido o compartilhamento de dados de **Modular Tables** unidas com a rede aviônica, que exigia um fio em cada mesa.

## [0.4.3] - 2026-11-15

### Alterado

- Adicionada a opção de inverter o sinal de redstone dos sensores.

### Corrigido

- Corrigida a saída de redstone do Advanced Terrain Scanner, que usava a face frontal em vez da traseira.

## [0.4.2] - 2026-11-14

### Adicionado

- Adicionadas leituras independentes de disponibilidade dos sensores para programas CC:Tweaked.
- Adicionados o estado e as configurações da Attitude Reference Unit às dicas dos Engineer's Goggles.

### Alterado

- Atualizados o modelo, a animação e as luzes de estado da Attitude Reference Unit.

### Corrigido

- Corrigidos os buzzers do cockpit ficando inaudíveis ao afastar a Contraption Camera da contraption.
- Corrigido o GPWS indicando INOP em sensores operantes sem leitura ou quando o Radar Altimeter sai do alcance.
- Corrigidos alertas falsos de Terrain ahead e Pull up causados pelo chão abaixo da trajetória em voo nivelado.
- Corrigidos avisos falsos de disponibilidade do GPWS com aberturas do Terrain Scanner menores que 45°.

## [0.4.1] - 2026-11-11

### Alterado

- Tornado o CC: Tweaked opcional para usar sensores, instrumentos de cockpit e GPWS sem ele.

## [0.4.0] - 2026-11-08

### Adicionado

- Adicionada a Attitude Reference Unit, que mede pitch, roll, rumo, razão de curva, velocidade vertical e derrapagem, com calibração de nível e amortecimento opcional.
- Adicionado o Attitude Indicator para Modular Tables, que mostra leituras de uma Attitude Reference Unit conectada com fitas opcionais de altitude e velocidade.
- Adicionado acesso às configurações e leituras da Attitude Reference Unit por CC:Tweaked e pela rede aviônica.
- Adicionadas leituras do Velocity Sensor à rede aviônica e à fita opcional de velocidade do Attitude Indicator.
- Adicionadas receitas para a Attitude Reference Unit e o Attitude Indicator.
- Adicionados três tutoriais Ponder em inglês e português brasileiro para os novos instrumentos.

### Alterado

- Atualizado o alerta de inclinação do Avionics Computer para usar uma Attitude Reference Unit conectada quando disponível.
- Atualizado o Attitude Indicator com cores para dia e noite, marcações simplificadas de pitch e inclinação, leitura de altitude maior e carcaça de ferro pintado com detalhes de latão polido.
- Atualizada a receita da Attitude Reference Unit para usar grades de ferro, uma válvula eletrônica, mecanismos de precisão, um mecanismo giroscópico e vidro.
- Removida a marca Experimental da Attitude Reference Unit e do Attitude Indicator.

### Corrigido

- Corrigida a caixa de seleção do Attitude Indicator, que se estendia além das mesas na parede e no teto.

## [0.3.0] - 2026-11-01

### Adicionado

- Adicionados onze tutoriais Ponder em inglês e português brasileiro para sensores, fios, painéis de cockpit e navegação FMS.

### Alterado

- Removida a marca Experimental dos blocos e módulos aviônicos; a Network Bridge continua Experimental e exclusiva do criativo.

### Corrigido

- Corrigidos fios que continuavam conectados ou visíveis após remover um conector ou suporte.
- Corrigida a devolução duplicada de fios ao remover seus nós.
- Corrigido o Advanced Terrain Scanner emitindo sinais de redstone pelas faces erradas.
- Corrigidos buzzers do mesmo canal do painel tocando fora de sincronia.
- Corrigidas lâmpadas acesas do painel sendo encobertas pelo céu e pelas nuvens com shaders.
- Corrigida a dica do buzzer para explicar o silenciamento e a configuração com Shift + clique.

## [0.2.0] - 2026-10-28

Um conjunto aviônico experimental: um computador de alerta de proximidade do solo, um painel de cockpit e fios físicos.

### Adicionado

- Adicionado o Avionics Computer, um sistema experimental de alerta de proximidade do solo que lê os sensores e avisa sobre terreno à frente, pull up, razão de descida, perda de altitude, voo baixo demais e inclinação excessiva.
- Adicionada uma tela de estado ao Avionics Computer com os papéis dos sensores, a sensibilidade, a inibição de cada função e um botão de autoteste.
- Adicionado o Avionics Wire experimental, com Wire Connectors de latão e Wire Supports de ferro, que pende entre os dispositivos para ligá-los.
- Adicionada a Wiring View, ligada com V, que mostra todos os fios através dos blocos, coloridos pelo estado da rede.
- Adicionado o corte de um único fio com a Wrench do Create na Wiring View.
- Adicionada a opção "Olha para" nos Terrain Scanners, que diz ao Avionics Computer qual lado da nave cada um vigia.
- Adicionadas Modular Tables unidas: mesas lado a lado formam um painel, e módulos podem ocupar várias mesas.
- Adicionado o acoplamento: uma Modular Table montada num Avionics Computer entra na rede dele sem fio.
- Adicionadas as indicações das lâmpadas (alerta GPWS, atenção, INOP ou uma função) e lâmpadas âmbar.
- Adicionado o silenciamento do alarme ao clicar numa lâmpada acesa ou buzzer tocando; Shift + clique no buzzer abre sua configuração.
- Adicionada uma bússola de proa na tela do FMS, que marca o waypoint selecionado.
- Adicionado o vínculo de uma FMS Compass com um clique pela tela do FMS.
- Adicionada luz de bloco das lâmpadas acesas da mesa.
- Adicionadas receitas para Avionics Computer, Modular Table, lâmpadas, buzzer, FMS, FMS Compass, Avionics Wire, Wire Connector e Wire Support; a Network Bridge continua exclusiva do criativo.
- Adicionadas dicas no estilo do Create com resumo ao segurar Shift para todos os blocos e módulos.

### Alterado

- Alterada a tela dos sensores para um novo layout em que as mudanças aplicam na hora, com um novo seletor de frequência do Redstone Link.
- Alterado o visual da Modular Table, das lâmpadas, do buzzer, do FMS e dos blocos aviônicos experimentais para o estilo do Create.
- Alterada a tela do FMS para um painel único, com destino, distância e rumo no topo e seleção direta de waypoints (clique direito para editar).
- Alterados novos waypoints para começarem na posição atual com o nome pronto para digitar; excluir agora pede um segundo clique.
- Renomeado o item Flight Management System Module para FMS.
- Alterada a Modular Table Base para 4 pixels de espessura, então os módulos ficam 1 pixel mais altos.
- Alterada a versão exigida do R-UI Lib para 0.8.0 ou mais recente.

### Removido

- Removido o GPWS Computer, que agora carrega como Avionics Computer e mantém só a sensibilidade.
- Removidos os perfis, modos e regras próprias de alerta do GPWS.
- Removido o peripheral `gpws` do CC:Tweaked; programas precisam usar `avionics_computer`.
- Removido `cableCount` do estado da Network Bridge e do Avionics Computer no CC:Tweaked.
- Removido o bloco Avionics Cable experimental; use Avionics Wire para ligar os dispositivos. Cabos já colocados desaparecem ao carregar o mundo.

## [0.1.0] - 2026-10-25

Primeiro lançamento, com foco em sensores de voo para Create Aeronautics.

### Adicionado

- Adicionado o Radar Altimeter, que mede a altura da nave em relação ao terreno abaixo.
- Adicionado o Terrain Scanner, que detecta obstáculos à frente da nave.
- Adicionado o Advanced Terrain Scanner, que monitora frente, esquerda e direita separadamente com campo de visão ajustável.
- Adicionado um sinal de redstone para cada sensor, crescente com a altitude ou com a proximidade de obstáculos.
- Adicionada uma tela de configuração da faixa do sinal e de transmissão sem fio pelo Redstone Link.
- Adicionado suporte a CC:Tweaked para computadores lerem o que cada sensor detecta.
- Adicionadas receitas para criar os três sensores com componentes do Create.
- Adicionado suporte a sensores instalados em naves Aeronautics em movimento.
- Adicionadas configurações de servidor para alcance dos sensores e frequência de atualização.
- Adicionados instrumentos em desenvolvimento, marcados como Experimental na aba criativa e sem receitas.

O [CHANGELOG no repositório](https://github.com/radaelilucca/mc-fly-by-instruments/blob/main/CHANGELOG.md) é o registro oficial das versões.
