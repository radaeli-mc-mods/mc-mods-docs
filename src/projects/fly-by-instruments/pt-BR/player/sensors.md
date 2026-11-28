---
title: Sensors
---

# Sensors

Esta página cobre os sensores lançados: Radar Altimeter, Terrain Scanner e Advanced Terrain Scanner. Ela explica posicionamento, controles no jogo e saída de redstone. Para leituras em Lua, consulte o guia [Computer Craft](computer-craft).

## Radar Altimeter

![Modelo do Radar Altimeter](../../assets/radar-altimeter.png)

Coloque o Radar Altimeter com a lente de vidro apontada para baixo. Ele mede a distância livre abaixo da lente, até o alcance máximo configurado (128 blocos por padrão). O canal `altitude` sai por todas as faces do bloco. No mapeamento normal, o limite inferior configurado produz sinal 0 e o superior produz 15; **Invertido** troca essas associações. Valores intermediários são escalados dentro da faixa. O padrão é de 0–32 blocos.

A falta de retorno de altitude, por si só, não significa falha do sensor. O [GPWS](avionics-computer#falta-de-leitura-e-funcionamento-dos-sensores) usa a última leitura válida próxima do limite para reconhecer voo fora do alcance do radar enquanto o sensor continua operante.

## Terrain Scanner

![Modelo do Terrain Scanner Basic](../../assets/terrain-scanner.png)

Coloque o scanner apontado para a área que deseja observar. O bocal indica a direção frontal. Ele acompanha sua orientação horizontal e pode ser instalado de ponta-cabeça sem mudar essa direção. O scanner Basic usa nove raios distribuídos por uma abertura fixa de 90° e emite o canal `front` por todas as faces do bloco.

Abra o scanner e escolha em **Olha para** o lado da aeronave que ele vigia: frente da aeronave, traseira da aeronave, lado esquerdo ou lado direito. Um scanner novo começa como **Não definido**. Só o [Avionics Computer](avionics-computer) usa essa opção; a saída de redstone não depende dela.

O scanner considera o obstáculo detectado mais próximo. No mapeamento normal, o sinal fica mais forte perto de um obstáculo: o limite inferior configurado produz 15, o superior produz 0 e valores intermediários são escalados dentro da faixa. **Invertido** troca os sinais das extremidades. O padrão é de 4–32 blocos.

## Advanced Terrain Scanner

![Modelo do Advanced Terrain Scanner](../../assets/terrain-scanner-advanced.png)

O Advanced possui canais independentes `front`, `left` e `right`. Sua **Abertura** pode ser ajustada entre 30° e 180°, de 5 em 5°, e começa em 90°. A tela mostra uma seção Frente, Esquerda e Direita, cada uma com a própria faixa de distância e frequências opcionais de Redstone Link do Create. Os canais laterais só são ativados acima de 50° de abertura; abaixo disso a seção deles mostra "Exige abertura acima de 50°". Como o scanner Basic, ele tem a opção **Olha para**.

Cada canal usa a mesma escala de proximidade do scanner Basic: no mapeamento normal, 15 no limite inferior ou mais perto, 0 no limite superior ou mais longe e intensidade escalada entre os dois. **Invertido** troca os sinais de forma independente para Frente, Esquerda e Direita. O padrão é de 4–32 blocos por canal. Com saída pelas faces, o Advanced envia o canal `front` pela face traseira, oposta à lente; `left` e `right` usam as faces laterais correspondentes.

Todas as aberturas aceitas funcionam com o [GPWS](avionics-computer#voo-baixo-e-terreno-a-frente), inclusive 35°. Um campo menor reduz a área observada sem indicar INOP. O GPWS filtra o chão abaixo da trajetória projetada; as distâncias e saídas de redstone do próprio scanner continuam incluindo esse chão.

## Configurar saídas de redstone

Clique com o botão direito em qualquer sensor para abrir a tela de saída. **Cada mudança aplica na hora**: não há botão Aplicar nem Cancelar. O cabeçalho mostra o sensor e para onde vai o sinal: **Faces do bloco** ou **Via Link**.

Cada canal tem a escolha **Mapeamento do sinal** e dois controles de distância, em blocos (1 bloco = 1 m). As linhas aparecem na ordem **Sinal 0**, depois **Sinal 15**, e mostram o limite associado e sua distância. Escolher **Invertido** troca as duas extremidades automaticamente:

- Radar Altimeter normal: **Baixo · sinal 0** e **Alto · sinal 15**. Invertido: **Baixo · sinal 15** e **Alto · sinal 0**. Faixa padrão 0–32.
- Terrain Scanners normal: **Longe · sinal 0** e **Perto · sinal 15**. Invertido: **Perto · sinal 0** e **Longe · sinal 15**. Faixa padrão 4–32.

Clique nas setas ou use a roda do mouse; com Shift o passo é 10. Os limites de distância nunca se cruzam nem passam do alcance máximo do sensor (128 blocos por padrão). Leituras indisponíveis emitem 0. Uma varredura válida sem contato usa a extremidade distante e emite 15 quando ela estiver associada ao sinal 15.

Os dois slots de frequência (vermelho e azul) de um canal escolhem para onde vai o sinal:

- Deixe os dois vazios para emitir redstone pelas faces do bloco.
- Clique num slot para abrir **Frequência do Link**: clique num item do inventário para copiá-lo para o slot, ou arraste-o até um slot. Os itens são copiados, nunca gastos. **Concluir** ou Esc volta. Clique direito num slot o limpa.
- Com os dois slots preenchidos, o canal transmite pelo Redstone Link do Create. O estado ao lado dos slots mostra **Faces do bloco**, **Par incompleto**, **Via Link** ou **Desligado (Link)**.
- No Advanced Terrain Scanner o roteamento é global. Um par completo em qualquer canal passa o sensor inteiro para o Redstone Link, e os canais sem par completo ficam desligados. Dê um par a cada canal que quiser usar.

As configurações ficam salvas no sensor.

## Limites das leituras

Os sensores não carregam chunks. Terrenos em chunks descarregados não são escaneados; por isso, um Terrain Scanner pode ter cobertura incompleta perto desses limites. Uma leitura indisponível não é uma medição de distância zero. Posicione os sensores de modo que a direção de medição e o terreno observado estejam em chunks carregados.
