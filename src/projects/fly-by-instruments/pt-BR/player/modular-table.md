---
title: Modular Table
---

# Modular Table

![Uma Modular Table com um módulo FMS, uma lâmpada vermelha acesa, uma lâmpada âmbar e um buzzer](../../assets/modular-table.png)

A Modular Table (no jogo em português, Base da Mesa Modular) é o painel do cockpit. É uma placa fina de latão e madeira com um grid de 3 × 3 células. Nas células você instala **módulos**: lâmpadas de alerta, um buzzer, controles de cockpit e o Flight Management System (FMS). As lâmpadas e o buzzer mostram os alertas do [Avionics Computer](avionics-computer).

## Colocar mesas

- Monte a **Modular Table Base** em qualquer face sólida: chão, parede ou teto.
- **Mesas lado a lado**, no mesmo plano e montadas na mesma face, se unem num **painel**. A moldura de latão contorna o grupo todo. Um módulo pode passar de uma mesa para a seguinte, por exemplo uma lâmpada longa sobre duas mesas ou um FMS sobre quatro. Mesas que só se tocam no canto não se unem. Um painel aceita até 256 mesas.
- Ligue o painel à [rede aviônica](avionics-network) com um Wire Connector em qualquer uma das mesas. Uma ligação alimenta todas as mesas do painel. Na borda de uma mesa, o Wire Connector perde a flange externa e encaixa na borda.

### Acoplar uma mesa ao computador

![Uma Modular Table acoplada em cima de um Avionics Computer](../../assets/table-docked.png)

Monte uma mesa **diretamente em qualquer face de um Avionics Computer**, em cima ou numa lateral. A mesa fica acoplada: entra na rede do computador sem fio, e as lâmpadas já mostram os alertas dele.

## Módulos

![Lâmpadas apagadas e acesas, vermelhas e âmbar, um buzzer e uma lâmpada longa](../../assets/table-lamps.png)

| Módulo | Tamanho | O que faz |
| --- | --- | --- |
| **Lamp Module (1×1)** | 1 célula | Luz de alerta, vermelha ou âmbar |
| **Lamp Module (2×1)** | 2 células | Luz de alerta longa. Gire antes de montar para deixá-la em pé (1×2) |
| **Buzzer Module (1×1)** | 1 célula | Apita nos alertas, a partir da posição do módulo no mundo |
| **Módulo de Chave (1×1)** | 1 célula | [Controle de cockpit](#controles-de-cockpit) de duas posições |
| **Módulo de Botão (1×1)** | 1 célula | [Controle de cockpit](#controles-de-cockpit) de pulso |
| **Dial Knob (1×1)** | 1 célula | [Controle de cockpit](#controles-de-cockpit) de várias posições |
| **FMS (2×3)** | 2 × 3 células | Flight Management System: waypoints e bússola de proa |
| **Attitude Indicator** | 2 × 2 células | Horizonte artificial alimentado pela Attitude Reference Unit |

Também há o **Attitude Indicator 3×3** (3 × 3 células), que ocupa a mesa inteira com um mostrador mais largo, e o **Gauge Module** (2 × 1 células), uma barra iluminada para um [probe, Stressometer ou Speedometer](aircraft-systems#gauge-module).

### Instalar e remover

1. Segure um módulo na mão principal e mire na mesa. O grid mostra o espaço do módulo e uma prévia translúcida dele: verde se cabe, vermelho se colide ou passa da borda.
2. Role o scroll para girar o módulo um quarto de volta. Todo módulo pode ser girado, então o FMS também pode ficar deitado. A rotação é lembrada por jogador e tipo de módulo.
3. Clique com o botão direito para instalar. No sobrevivência gasta um item; no criativo ele fica.
4. Clique com o botão direito num módulo instalado usando a **Wrench** do Create para removê-lo. O item volta para o inventário, ou cai se ele estiver cheio.

Quebrar a mesa derruba os módulos dela. Agache e clique com a Wrench na mesa para recolhê-la pela ação do próprio Create.

## Lâmpadas e buzzers

Cada lâmpada ou buzzer escolhe **o que indica**, numa lista curta, como os anunciadores de um cockpit real. A cor da lente vem da indicação e continua visível com a lâmpada apagada.

| Indicação | Acende quando | Cor |
| --- | --- | --- |
| Alerta GPWS | Qualquer função do Avionics Computer está em Alerta | Vermelho |
| Atenção GPWS (padrão) | Qualquer função está em Atenção ou Alerta | Âmbar |
| GPWS INOP | O computador está INOP, ou nenhum computador responde numa rede completa | Âmbar |
| Função específica | Uma função: Terrain ahead, Pull up, Sink rate, Don't sink, Too low ou Bank angle | Âmbar, vermelho em Alerta |
| Redstone Link (só lâmpadas) | O sinal recebido na frequência própria da lâmpada atinge a força mínima | Vermelho ou âmbar, à sua escolha |
| Systems warning / caution | Algum [alerta Systems](aircraft-systems) está em Warning / em Caution ou acima | Vermelho / âmbar |
| Grupo ou probe Systems | Overstress, pouco fluido, pouca energia ou um nome de probe da rede está ativo | Âmbar, vermelho em Warning |
| GPWS e Systems | Qualquer alerta dos dois sistemas, em Warning / em Caution ou acima | Vermelho / âmbar |
| Lua (só lâmpadas) | Um [computador](computer-craft#lampadas-controladas-por-lua) acende a lâmpada | Vermelho ou âmbar, definido em Lua |

Em **Redstone Link**, defina na configuração da lâmpada os dois slots de frequência, o **sinal mínimo** (1–15, padrão 1) e a cor da lente (padrão âmbar). A lâmpada fica apagada até haver uma frequência.

O buzzer responde a **GPWS** (padrão), **Systems** ou ambos, em todo alerta a partir de Caution (padrão) ou apenas nos Warnings vermelhos, no volume que você escolher. O bip é rápido em Alerta e lento em Atenção. A 100% dá para ouvir a até 16 blocos; volumes menores alcançam menos.

Módulos instalados respondem com qualquer item na mão principal, e o item segurado não é usado. A Wrench mantém as próprias ações. Abrir o painel por uma célula vazia exige a mão principal vazia.

| Ação | Resultado |
| --- | --- |
| Clique direito numa lâmpada apagada ou num buzzer em silêncio | Abre a configuração do módulo. As mudanças aplicam na hora |
| Clique direito numa lâmpada acesa ou num buzzer tocando | Reconhece o alerta e silencia os buzzers do painel, como um Master Warning. Um alerta novo ou pior volta a tocar |
| Agachar + clique direito numa lâmpada acesa ou num buzzer tocando | Abre a configuração do módulo |
| Clique direito numa célula vazia | Abre o painel: estado do computador, módulos, lâmpadas acesas, **Testar painel** e **Silenciar** |

Com uma **Wrench** do Create, role sobre uma lâmpada para alternar entre alerta GPWS, atenção GPWS, Systems warning, Systems caution, Redstone Link e Lua, ou sobre um buzzer para mudar o volume de 10 em 10%. Um rótulo ao lado da mira mostra a configuração atual e a próxima.

A mesa também emite um pouco de luz de bloco a partir da lâmpada acesa mais forte (opção do servidor `lampLightLevel`, padrão 5, `0` desliga).

## Controles de cockpit

![Chave, botão e seletor de cockpit](../../assets/controls.png)

Clique com o botão direito num controle para usá-lo. **Agachar + clique direito** abre a configuração. Os modos de Redstone Link usam dois slots de frequência e não enviam nada até haver uma frequência. Computadores podem ler o estado dos três controles e receber um evento a cada mudança; veja [Computer Craft](computer-craft#entradas-dos-controles).

| Controle | Clique direito | Modos (o primeiro é o padrão) |
| --- | --- | --- |
| **Chave** | Alterna entre ligada e desligada | **Redstone Link**: envia força 15 enquanto ligada; **Invertido** envia enquanto desligada. **Inibir GPWS**: enquanto ligada, inibe todas as funções do GPWS ou a que você escolher |
| **Botão** | Pressiona | **Silenciar painel**; **Autoteste GPWS** (testa o painel se não achar um computador); **FMS próximo waypoint**; **FMS limpar destino**; **Pulso Redstone Link**: força 15 por 5–40 ticks, de 5 em 5 (padrão 10) |
| **Dial Knob** | Avança uma posição e volta a zero depois da última | **Redstone Link**: 2–15 passos (padrão 15), convertidos num sinal de 0–15. **Sensibilidade GPWS**: baixa, normal ou alta |

Também dá para rolar o scroll sobre um Dial Knob instalado para subir ou descer uma posição, desde que você não esteja segurando um módulo. O scroll para nas pontas.

Os modos de GPWS agem num [Avionics Computer](avionics-computer) alcançado pela rede aviônica do painel. Os botões de FMS usam primeiro um FMS do mesmo painel; senão, um da mesma rede.

## Flight Management System

![O módulo FMS](../../assets/fms-module.png)

Clique com o botão direito em qualquer célula do FMS para abri-lo. Tudo fica num só painel e cada clique vale na hora.

- **Destino:** o topo do painel mostra **Direto para** o waypoint ativo, com distância, rumo e posição. Um waypoint em outra dimensão mostra "Outra dimensão" no lugar da distância. Sem destino, o painel avisa e a tela do FMS na mesa fica escura.
- **Referência:** escolhe como o rumo é lido. **Norte** (padrão) vai de 000 a 359° no sentido horário a partir do norte, de onde você está. **Aeronave** é a curva à esquerda ou à direita a partir do nariz, como `030° E` ou `030° D`, com 000° em frente. A linha **Nariz** mostra de onde vem o nariz: uma [Attitude Reference Unit](attitude-instruments) utilizável na rede de cabos da mesa e na mesma aeronave; senão, a forma como o FMS foi montado. A escolha fica salva no módulo e não muda os canais de dados nem as leituras em Lua.
- **Waypoints:** a lista mostra cada waypoint com sua distância. Clique num deles para voar direto até ele; clique de novo no ativo para limpar o destino. Clique com o botão direito num waypoint para editá-lo. A lista rola a partir de sete waypoints.
- **Novo waypoint:** abre o editor já preenchido com a sua posição e com o nome pronto para digitar. **Usar minha posição** preenche de novo onde você está. As coordenadas são blocos inteiros; decimais arredondam para baixo. Waypoints novos usam a dimensão atual. Para apagar um waypoint, abra-o e clique em **Excluir** e depois em **Confirmar exclusão**.
- **Limpar destino** remove o waypoint ativo.

Com um destino definido, a tela do FMS na mesa mostra uma bússola que gira com o nariz da aeronave e marca o waypoint.

### Bússola FMS

A seção **Bússola FMS** mostra a primeira Bússola FMS do inventário: fora do inventário, não vinculada, vinculada aqui ou vinculada a outro FMS. Clique em **Vincular bússola** para vinculá-la a este módulo exato; o item não é gasto. Se ela já aponta para outro FMS, o botão vira **Vincular a este FMS** e o clique confirma a troca.

Coloque a bússola vinculada numa **Navigation Table** do Aeronautics e ela aponta para o waypoint ativo. Na mesma nave do FMS o alcance é ilimitado; fora dela, a mesa e o FMS precisam estar a até 256 blocos. O FMS precisa estar carregado e o waypoint na mesma dimensão.

Os waypoints, o destino selecionado e a identidade do módulo acompanham o item do FMS quando você o remove.

## Modelos dos módulos

Todos os módulos de mesa têm vários visuais. Abra a configuração do módulo e aperte **Modelo** para escolher com uma prévia 3D. O modelo é só visual: as cores funcionais e o comportamento não mudam, e a escolha acompanha o item quando você remove o módulo.

Todos os módulos oferecem **Padrão**, **Latão clássico** e **Andesito**. Lâmpadas, buzzer, chave, botão, dial e gauge também oferecem **Ferro industrial** e uma forma alternativa:

| Módulo | Forma alternativa |
| --- | --- |
| Lâmpada (1×1) | Lente joia |
| Lâmpada (2×1) | Anunciador |
| Buzzer | Corneta |
| Chave | Com guarda |
| Botão | Cogumelo |
| Dial Knob | Bico de pato |
| Gauge Module | Mostrador de ponteiro |

O FMS e os Attitude Indicators já são de ferro no visual padrão.

## Mesa Modular Copycat

Uma Modular Table cujo **aro** e **tampo** podem vestir blocos diferentes, como os copycats do Create. No resto, ela funciona como uma mesa normal: une-se a mesas comuns em painéis mistos, assenta num Suporte de Mesa ou Avionics Computer, entra na rede e aceita os mesmos módulos.

1. Fabrique com uma Base da Mesa Modular e um Copycat Panel do Create.
2. Com um bloco inteiro na mão, clique numa área livre da mesa. O contorno mostra a parte mirada. Laterais e fundo são o aro; na frente, vale a parte sob a mira. Um bloco é consumido na sobrevivência e o anterior volta para você.
3. Use a **Wrench** numa parte vestida para tirar só aquele material. Os módulos ficam.

Lajes, cercas e outras formas parciais, blocos com dados próprios, copycats do Create e a própria mesa são recusados. Agache para colocar o bloco da mão ao lado da mesa. Quebrar a mesa devolve a mesa, os módulos e os dois materiais.

## Suporte de Mesa

Um pedestal que segura uma mesa no chão, na parede ou no teto, mesmo sem nada atrás.

- Para colocar um logo abaixo de uma mesa existente, clique na face de trás da mesa.
- Um painel unido se mantém enquanto qualquer uma das mesas estiver num suporte ou tiver apoio sólido, então dá para estender mesas sobre o vazio a partir da que está no suporte. Ao remover o último apoio, as mesas sem apoio caem com seus módulos.
- O suporte não é um dispositivo da rede. Coloque um [Wire Connector](avionics-network) nele e um fio alimenta todo o painel que ele sustenta.
- Gire com a Wrench; agachar + Wrench recolhe.

## EICAS Screen Tile

O módulo experimental fabricável 1×1 une tiles adjacentes do mesmo acabamento. Clique direito para editar páginas e posicionar barras, arcos, leituras, grupos de barras, rótulos e a lista CAS. Selecione fontes da rede ou alertas aviônicos. O tile superior esquerdo guarda o layout. Acabamentos diferentes mantêm telas separadas. Os limites padrão são 6×6 tiles, seis páginas e 32 widgets por página.
