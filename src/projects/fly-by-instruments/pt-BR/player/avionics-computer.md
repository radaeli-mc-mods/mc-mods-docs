---
title: Avionics Computer e GPWS
---

# Avionics Computer e GPWS

![Avionics Computer em operação normal (esquerda) e em alerta (direita)](../../assets/avionics-computer.png)

O Avionics Computer é o centro da aeronave. Ele lê todos os sensores da rede, atribui um papel a cada um e roda um **GPWS** (Ground Proximity Warning System, sistema de alerta de proximidade do solo) sobre essas leituras. Ele avisa sobre terreno à frente, descida rápida, voo baixo demais e inclinação excessiva. Também é o ponto de entrada do [Computer Craft](computer-craft#avionics-computer-api) para a rede inteira.

Funciona como um GPWS real: **configura uma vez e depois só funciona.** Não há o que armar nem limites para editar. O computador fica ativo enquanto estiver no mundo. Você só escolhe a sensibilidade e, se quiser, desliga funções individuais.

## Configurar

1. Coloque o Avionics Computer em qualquer lugar da aeronave. Ele fica virado para você ao ser colocado.
2. Ligue o computador e os sensores na mesma rede, com o [Avionics Wire](avionics-network). O Radar Altimeter é obrigatório. Os Terrain Scanners são opcionais e ativam as funções de terreno.
3. Abra a tela de cada Terrain Scanner e escolha em **Olha para** o lado da aeronave que ele vigia: frente, traseira, esquerda ou direita. O computador nunca deduz o lado pela direção do bloco. Um scanner sem lado aparece como "lado não definido" no computador.
4. Mostre os alertas numa [Modular Table](modular-table) com lâmpadas e buzzers, ou leia-os pelo Computer Craft.

Uma [Modular Table](modular-table#acoplar-uma-mesa-ao-computador) montada diretamente no computador entra na rede dele sem fio.

## O bloco

A frente tem uma pequena tela e um botão de teste:

| Tela | Significado |
| --- | --- |
| Cursor `>_` piscando | Operação normal |
| `!` âmbar piscando | Atenção |
| `!` vermelho piscando | Alerta, ou o autoteste |
| `x` âmbar fixo | GPWS INOP: o computador não consegue funcionar (o motivo aparece na tela dele) |

Um computador recém-colocado mostra INOP até a primeira avaliação. **Clique no botão** para rodar o autoteste de 3 segundos, que leva todas as funções a Alerta. **Clique no resto do bloco** para abrir a tela.

## A tela

- **Cabeçalho:** a sensibilidade e o que importa agora: `NORMAL`, `ATENÇÃO · <função>`, `ALERTA · <função>`, `GPWS INOP` (com o motivo de rede) ou `AUTOTESTE`.
- **Sensores:** cada sensor com o papel e a leitura ao vivo, ou o problema: "sem leitura recente", "outra aeronave", "varredura parcial", "lado não definido".
- **Funções:** cada função aparece ativa, em atenção ou alerta, INOP com motivo, ou inibida. **Clique numa função** para inibi-la ou reativá-la. GPWS INOP não pode ser inibido.
- **Rodapé:** **Sensibilidade** cicla baixa → normal → alta. **Testar** roda o autoteste.

### Papéis dos sensores

| Sensor | Papel |
| --- | --- |
| O Radar Altimeter com a menor altura válida | Altímetro principal |
| Os outros Radar Altimeters | Altímetro secundário |
| Terrain Scanner | Scanner frontal, traseiro, esquerdo ou direito: o lado escolhido na tela dele |

O computador usa a Attitude Reference Unit válida mais próxima na mesma aeronave para o Bank angle; sem uma unidade disponível, recorre à própria orientação. O eixo Nose da unidade também orienta o cone do Pull up quando disponível. Os scanners continuam indicando as direções para alertas de terreno. Um scanner **frontal** com varredura completa fornece cobertura dentro da abertura escolhida, inclusive 30° ou 35°. Reduzir o campo observado não indica falha do sensor nem INOP. O Pull up também pode usar o tempo até o solo pelo altímetro quando um scanner instalado não oferece cobertura frontal completa.

## Falta de leitura e funcionamento dos sensores

Um sensor pode estar operante sem conseguir medir. O computador diferencia isso de um sensor avariado ou sem resposta. Uma função que aguarda uma medição de altitude, uma varredura completa ou uma segunda amostra de tendência mostra **SEM DADOS**, em vez de indicar falha do sensor.

O Radar Altimeter guarda a última distância válida. Se ela estava nos 10% finais do alcance configurado e os retornos somem, o GPWS considera **sem terreno abaixo** enquanto o altímetro continuar respondendo. Isso funciona também sobre terreno com Y negativo. A distância antiga não é exibida como altitude atual. Quando os retornos voltam, a tendência de descida recomeça para evitar uma falsa queda. Alertas de obstáculos e falhas reais dos sensores continuam ativos.

Sem histórico próximo do limite, a falta de retorno deixa as funções de altitude sem dados; isso, por si só, não dispara GPWS INOP. Falta do sensor, falha de aquisição, perda da confirmação de funcionamento ou rede incompleta ainda podem dispará-lo.

## Voo baixo e terreno à frente

Os alertas de Terrain ahead e de obstáculos do Pull up consideram a direção do movimento e a subida ou descida da aeronave. Em voo nivelado, o chão abaixo da trajetória projetada não dispara esses alertas de obstáculos. Solo alcançado por uma trajetória de descida, paredes e terreno elevado ainda podem alertar. Uma margem de um bloco abaixo do sensor continua protegida. Parado ou pairando, a altura do sensor é a referência; em descida vertical, os contatos com o solo continuam relevantes.

Por exemplo, um scanner que observa chão plano cinco blocos abaixo da aeronave pode continuar informando esse chão sem disparar Terrain ahead em voo nivelado. Uma parede à frente na altura do voo continua disparando o alerta. Você pode escolher uma abertura de 35° para concentrar a observação à frente; ela apenas cobre uma área menor.

As leituras e saídas de redstone do próprio scanner continuam informando o chão detectado. Too low, Sink rate e a proteção de tempo até o solo pelo altímetro continuam independentes e ainda podem avisar sobre voo perigosamente baixo ou descida.

## Funções

Os valores são de gameplay, em blocos, blocos por segundo, segundos e graus, não limites aeronáuticos reais.

| Função | Alerta |
| --- | --- |
| Terrain ahead | Atenção com contato que ameaça a trajetória a até 32 blocos (8 na aproximação). |
| Pull up | Alerta imediato com contato que ameaça a trajetória a até 8 blocos no cone frontal de 45°, ou com 2 segundos ou menos até o solo em descida. |
| Sink rate | Atenção a partir de 6 blocos/s de descida, Alerta a partir de 12. |
| Don't sink | Alerta ao perder 4 blocos ou mais logo após decolar ou durante a subida (janela de 5 segundos). |
| Too low | Fora do solo: Atenção a até 8 blocos, Alerta a até 3; na aproximação, 3 e 1. |
| Bank angle | Atenção a partir de 30°, Alerta a partir de 45°. |
| GPWS INOP | Atenção quando a rede está incompleta, falta o Radar Altimeter ou um sensor falhou ou parou de responder. |

- **A sensibilidade** desloca os limites em 20%. A alta avisa antes: os limites de distância crescem, e os de descida, perda de altitude e inclinação diminuem.
- **Um alerta por vez**, o mais urgente: Pull up, depois Terrain ahead, Too low, Sink rate, Don't sink e Bank angle. Alertas vêm antes de atenções. GPWS INOP só aparece sem alerta de risco.
- **No solo** (muito baixo e quase parado por um segundo) as funções de risco ficam quietas.
- Os alertas pedem duas leituras seguidas para começar e para limpar, exceto o Pull up, que dispara na primeira.
- **Funções indisponíveis explicam o motivo:** falta de medição, varredura parcial e estabilização da tendência mostram SEM DADOS. Falta de um sensor necessário mostra INOP com motivo. Varredura parcial sem contato nunca é tratada como caminho livre.

O computador nunca varre o terreno sozinho nem carrega chunks. Ele usa o que os sensores já mediram, na mesma cadência deles.

## Mundos antigos

O GPWS Computer das versões anteriores carrega como Avionics Computer e mantém a sensibilidade. Perfis, modos e regras próprias deixaram de existir. Programas Lua precisam usar o peripheral `avionics_computer` em vez de `gpws`.

## Alertas Systems

Além do GPWS, a tela do computador tem uma seção **Systems** separada para a saúde da aeronave: sobrecarga do Create e os níveis de fluido e energia lidos pelos System Probes. Cada grupo pode ser inibido separadamente. Veja [Sistemas da aeronave](aircraft-systems).
