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

Clique com o botão direito em qualquer sensor para abrir a tela de saída. **Cada mudança aplica na hora**: não há botão Aplicar nem Cancelar. O cabeçalho mostra o sensor e para onde vai o sinal: **Faces do bloco** ou **Vi…1467 tokens truncated… changes.

## [0.3.0] - 2026-10-14

### Added

- Added support for Minecraft 1.20.1 on Forge.

## [0.2.0] - 2026-09-28

### Added

- Preserve locked hotbar items when clearing the inventory in Creative mode.

### Fixed

- Fixed crashes when opening the Creative inventory on Fabric and NeoForge.
- Fixed locked-slot frames not appearing on Forge.

## [0.1.1] - 2026-09-20

### Fixed

- Fixed dedicated NeoForge servers failing to start when Hotbar Locker loaded.

## [0.1.0] - 2026-09-19

### Added

- Lock individual hotbar slots against automatic item replacement.
- Redirect vanilla pick actions to an available unlocked slot.
- Show lock frames, confirmations, and distinct lock/unlock sounds.
- Add optional Create Toolbox handling that respects locked slots.
- Support Fabric, Forge, and NeoForge for Minecraft 1.21.1.

The [source repository CHANGELOG](https://github.com/radaelilucca/mc-hotbar-locker/blob/main/CHANGELOG.md) is the canonical release record.

## Antecipação de terreno

Com um Terrain Scanner frontal conectado ao Avionics Computer, o GPWS verifica a trajetória à frente. A página ARC do Navigation Display mostra o mapa TAWS quando há um scanner na nave. TERRAIN e PULL UP abrem o mapa automaticamente. Consulte [Configurações](configuration) para distância de antecipação e memória dos contatos.
