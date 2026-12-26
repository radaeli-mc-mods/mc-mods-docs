---
title: "Changelog de Aeronautics: Fly by Instruments"
description: "Histórico de versões de Aeronautics: Fly by Instruments."
---

# Changelog de Aeronautics: Fly by Instruments

## [0.6.0-beta.5] - 2026-12-17

### Adicionado

- O **EICAS Screen Tile (Experimental)** forma telas de até 6×6 células. O editor organiza barras, arcos, leituras e alertas em até seis páginas. Alertas piscam até serem reconhecidos e podem abrir sua página. A navegação funciona pela tela, Pushbutton, Dial ou CC:Tweaked. O texto cresce com o widget.
- A página ARC do Navigation Display ganhou o mapa de terreno TAWS. Com um Terrain Scanner na nave, o cliente mostra o terreno carregado em verde, âmbar e vermelho conforme a altura relativa ao painel. O Advanced Scanner oferece mais detalhe. Alertas TERRAIN e PULL UP abrem o mapa em 125 blocos com aro vermelho piscante. Ative pela tela, por Pushbutton ou por `setNavTerrain`. O novo alcance desloca as posições do Dial Knob.
- Com um Terrain Scanner frontal, o GPWS acompanha a trajetória por até 24 segundos, com limite padrão de 256 blocos, para detectar obstáculos entre os raios.
- O modo **Items** do System Probe mede inventários, inclusive Create Vaults por qualquer bloco. Um filtro de nove espaços limita os itens contados e o alerta `low_items` indica nível baixo.

### Alterado

- Os Terrain Scanners giram os raios a cada leitura e guardam resultados por um segundo, reduzindo as lacunas entre raios ao longo de quatro leituras. Em CC:Tweaked, use a direção do contato em vez de supor uma direção fixa para `rayIndex`. Os contatos incluem `ageTicks` e `terrain_scanner_scan_changed` ocorre quando o contato mais próximo se move.

## [0.6.0-beta.4] - 2026-12-17

### Adicionado

- O **Turn Coordinator** fabricável em 1×1 e 2×2 lê a unidade de atitude mais próxima. O avião em miniatura inclina com a taxa de curva e alcança L/R na taxa padrão configurável de 3°/s. A esfera mostra a derrapagem e o 2×2 acrescenta leitura digital. Há modos Day/Night/Auto e acesso por CC:Tweaked. A unidade de atitude agora suaviza curva e derrapagem também nas saídas Display Link, CC:Tweaked e de cabo.

### Alterado

- A aba criativa foi dividida em Sensors, Table & Wiring, Flight Instruments, Warnings e Controls, com banners animados.
- Os ícones do Altimeter, Vertical Speed Indicator, Attitude Indicator 3×3 e Navigation Display foram redesenhados para facilitar sua identificação.

### Corrigido

- Os acabamentos de latão e andesito dos instrumentos Altimeter e Vertical Speed Indicator 2×2 não usam mais o visual padrão na mesa.

## [0.6.0-beta.3] - 2026-12-16

### Adicionado

- **Altimeter Module** e **Vertical Speed Indicator** fabricáveis em 1×1 e 2×2 leem a unidade de atitude mais próxima. Oferecem referência de altitude selecionável, altitude alvo pela tela ou Dial Knob com alerta para lâmpadas, velocidade em blocos por segundo ou minuto, Day/Night/Auto e acesso por CC:Tweaked.
- O Attitude Indicator permite escolher altura acima do solo, altitude barométrica ou automática para a escala de altitude.
- A unidade de atitude fornece altitude e velocidade vertical a Display Links e CC:Tweaked.

### Alterado

- As telas dos instrumentos continuam legíveis com shader packs, especialmente Complementary.

### Corrigido

- O Toggle Switch de inibição do GPWS não reativa mais alertas silenciados manualmente no Avionics Computer. O silêncio permanece até ser revertido no computador ou por CC:Tweaked.

## [0.6.0-beta.2] - 2026-12-14

### Adicionado

- **Navigation Display** fabricável em 2×2 e 3×3 mostra bússola HSI ou mapa, rumo da unidade de atitude e, com FMS, ponteiro de curso, desvio, direção, distância, velocidade e ETA do destino. Inclui quatro alcances, North Up, Day/Night/Auto, alcance por Dial Knob, páginas por Pushbutton e acesso por CC:Tweaked.
- A junta esférica do Table Holder permite inclinar o painel inteiro em passos de 5° com a mão vazia e prévia 3D. Os suportes acompanham com hastes telescópicas até o limite do servidor, 45° por padrão. Inclui Ponder e CC:Tweaked.

### Corrigido

- Modular Tables não derrubam mais cópias dos módulos ao entrar em uma contraption móvel.

## [0.6.0-beta.1] - 2026-12-12

### Adicionado

- **Aural Warning Module** fabricável é um alto-falante 1×1 que anuncia alertas GPWS, marcas de altitude, mínimos, Master Caution e GPWS TEST OK por prioridade, com uma voz por rede. Configure volume, alcance, marcas, mínimos e grupos no módulo. Um Dial Knob pode selecionar mínimos. O silêncio do painel preserva PULL UP salvo autorização do servidor. CC:Tweaked pode ler ajustes, definir mínimos, tocar e ouvir anúncios.

### Alterado

- As telas usam painéis e controles R-Ui Lib com contorno de latão, seleção, copiar/colar e navegação por Tab. Requer R-Ui Lib 0.14.1 ou superior.
- Frequências de Redstone Link são preenchidas na própria tela arrastando itens ou clicando no item e no espaço. Clique direito limpa o espaço.
- TERRAIN e PULL UP usam o tempo até alcançar o terreno, com avisos a 20 e 10 segundos, respectivamente, mais restritos na aproximação. Voar para longe ou pairar não dispara o alerta.

### Corrigido

- O Buzzer não repete os títulos Systems e GPWS and systems em cada opção.
- Too low fica silencioso durante a subida de decolagem e volta ao nivelar ou descer baixo.

## [0.5.0-beta.6] - 2026-12-08

### Adicionado

- Adicionados **modelos de módulos**: todos os módulos de mesa têm novos acabamentos e a maioria também uma nova forma, escolhidos no botão **Modelo** da tela, com prévia 3D.
- Adicionada a **Mesa Modular Copycat** fabricável, uma Modular Table cujo aro e tampo podem vestir o bloco que você escolher, com cena Ponder própria.
- Adicionado o **Suporte de Mesa** fabricável, um apoio para chão, parede e teto que sustenta painéis inteiros, mesmo sobre o vazio, e os conecta à rede aviônica, com cena Ponder própria.

## [0.5.0-beta.5] - 2026-12-08

### Adicionado

- Adicionado o **Attitude Indicator 3×3** fabricável, um módulo que ocupa a Modular Table inteira com mostrador mais largo, escala de pitch mais fina com linhas numeradas e modelos próprios de mesa e parede; é fabricado a partir do módulo 2×2 e aparece nas cenas Ponder do Attitude Indicator.
- Adicionada aos Attitude Indicators a opção de mostrador **Dia / Noite / Auto**, escolhida na tela do módulo ou pelo CC:Tweaked; módulos existentes continuam seguindo o ciclo do dia.

### Alterado

- Todas as telas e rótulos de módulos ganharam um tema de latão e ferro industrial: painéis emoldurados, placas de título com luz de estado e títulos de seção em latão.
- Redesenhados o mostrador do Attitude Indicator, com moldura e fitas de velocidade e altitude mais claras, e a bússola do FMS, agora uma rosa com marcador de proa em latão e símbolo de aeronave.

## [0.5.0-beta.4] - 2026-12-06

### Adicionado

- Adicionado o **System Probe** fabricável: montado em qualquer face de um tanque ou bateria (Create e addons), acompanha fluido ou FE, avisa nos níveis definidos por você sob o nome escolhido (**Fuel** ou **Battery** por padrão), emite redstone, funciona com CC:Tweaked, recebe Avionics Wires direto na tampa e tem cena Ponder.
- Adicionados alertas **Systems** ao **Avionics Computer**, separados do GPWS: **Overstress** a partir de Stressometers do Create e um alerta por nome de probe, cada um com inibição, seção de tela e eventos CC:Tweaked; **Speedometers** e **Stressometers** do Create agora entram na rede aviônica com um Wire Connector.
- Adicionadas indicações Systems às lâmpadas e buzzers da mesa, por grupo de alerta, por nome de probe ou junto com o GPWS.
- Adicionado o **Gauge Module** fabricável, uma barra iluminada 2×1 para Modular Tables que mostra um probe, Stressometer ou Speedometer colorido pelo nível de alerta, em todas as faces e rotações, com cena Ponder.
- Adicionadas fontes de **Display Link** para o System Probe e o estado Systems do Avionics Computer.

## [0.5.0-beta.3] - 2026-12-05

### Adicionado

- Adicionado suporte nativo ao **Display Link** do Create: o **Radar Altimeter**, os dois **Terrain Scanners**, a **Attitude Reference Unit**, o **Avionics Computer** e o **FMS** de uma Modular Table escrevem suas leituras em placas, **Display Boards** e **Nixie Tubes**, com formato compacto para Nixie Tubes, `---` ou `INOP` sem leitura e cena Ponder. Com um Display Link na mão sobre um módulo, o clique coloca o link em vez de acionar o módulo.

## [0.5.0-beta.2] - 2026-12-05

### Adicionado

- Adicionado o modo de indicação **Lua** (`lua`) para Lamp Modules 1×1 e 2×1, selecionável na tela da lâmpada e no ciclo da Wrench.
- Adicionados controles de lâmpada ao `modular_table` do CC:Tweaked (`setLampState`, `clearLampState`, `getLampState`), com cores `amber`/`red`, pisca `solid`/`slow`/`fast` e brilho `0..15`.
- Adicionadas APIs de entrada ao `modular_table` (`getInputs`, `getInputState`) e eventos de transição (`modular_table_switch_toggled`, `modular_table_button_pressed`, `modular_table_dial_changed`).
- Adicionados eventos de transição do GPWS (`gpws_state_changed`, `gpws_alert_changed`) e consulta e controle em lote de inibições (`getInhibited`, `setInhibited("all", ...)`) no peripheral `avionics_computer`.
- Adicionado um script de exemplo de cockpit interativo em `docs/examples/interactive-cockpit.lua`.

### Corrigido

- Corrigido um deadlock na simulação do servidor ao conectar uma **Network Bridge** a um computador CC:Tweaked por Wired Modem (`attach()` não consulta mais chunks fora da thread do servidor).
- Corrigidos na **Network Bridge** o `getConnectedDevices()` que omitia Modular Tables unidas, o `getSignals()` que perdia metadados de canal e o cancelamento do peripheral ao remover o bloco ou descarregar o chunk.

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
