---
title: Giroscópios
description: Formatos, posicionamento, receitas, controle por redstone e leituras dos óculos.
---

# Giroscópios

Todos os giroscópios nivelam uma nave montada em relação à vertical do mundo e freiam seus giros. Eles diferem em tamanho, montagem, força e custo.

| Giroscópio | Tamanho | Unidades | Stress por RPM | A 256 RPM | Massa |
| --- | --- | --- | --- | --- | --- |
| Giroscópio | Bloco inteiro | 1 | 16 | 4096 SU | 4 |
| Giroscópio Meia-Laje | Meio bloco | 0.5 | 8 | 2048 SU | 2 |
| Giroscópio em Linha | Seção de 14×14 px, 16 px ao longo do eixo | 0.75 | 12 | 3072 SU | 3 |
| Mini Giroscópio | 8×8×8 px (no chão) | 0.25 | 4 | 1024 SU | 1 |

Unidades e stress são os valores padrão; veja [Configurações](configuration).

## Giroscópio

Clique na parte de baixo de um bloco para prendê-lo no teto; qualquer outra face o coloca no chão. O eixo conecta no lado da montagem: por baixo no chão, por cima no teto.

Receita com formato:

|   |   |   |
| --- | --- | --- |
| — | Flywheel do Create | — |
| Metal Girder | Gyroscopic Mechanism | Metal Girder |
| — | Eixo (Shaft) | — |

## Giroscópio Meia-Laje

Colocado como o giroscópio padrão, mas ocupa apenas a metade inferior ou superior do bloco. Conecte um eixo no lado da montagem. As janelas de inspeção mostram o eixo sob o rotor de latão na carcaça aberta de ferro.

Receita com formato:

|   |   |   |
| --- | --- | --- |
| Bloco de ferro industrial | Gyroscopic Mechanism | Bloco de ferro industrial |
| — | Eixo (Shaft) | — |

## Giroscópio em Linha

Dois mancais de ferro abertos enquadram um rotor de latão, com o eixo visível entre as duas pontas. A seção de 14×14 pixels deixa um pequeno recuo em volta da linha de eixos; o comprimento ocupa os 16 pixels ao longo do eixo. A caixa de seleção e colisão acompanha esse formato nos três eixos.

Coloque-o em uma linha de eixos. Ele se alinha a um eixo vizinho; sem nenhum, segue a direção do seu olhar. Agachado ao lado de um eixo, usa o eixo da face clicada. A rotação atravessa as duas pontas, em qualquer um dos três eixos. Ele nivela a nave do mesmo jeito em qualquer orientação.

Receita com formato:

|   |   |   |
| --- | --- | --- |
| — | Eixo (Shaft) | — |
| Chapa de ferro | Gyroscopic Mechanism | Chapa de ferro |
| — | Eixo (Shaft) | — |

## Mini Giroscópio

Gruda na face clicada, em qualquer um dos seis lados. Seu rotor de latão exposto fica sobre um pé de mancal compacto de ferro, com um eixo de 4 pixels conectado por trás. A base ocupa 8×8 pixels e a altura em repouso é de 8 pixels quando montado no chão. Nas paredes, o rotor continua vertical e a caixa de seleção se estende por 10 pixels a partir da face de montagem. A base recuada mantém os indicadores de sinal mesmo onde o pó de redstone vizinho não encosta visualmente nela.

Receita com formato:

|   |   |   |
| --- | --- | --- |
| Chapa de latão | Gyroscopic Mechanism |  |
| — | Eixo (Shaft) |  |

## Alimentação

Um giroscópio atinge força total a 256 RPM; velocidades menores dão força proporcionalmente menor, e o sentido da rotação não importa. Ele acelera aos poucos depois de uma mudança de velocidade.

Todos os giroscópios de uma nave alimentam um único controlador, então a posição deles na nave não importa. Um giroscópio sem alimentação continua contando no tamanho instalado: ele pode enfraquecer a resposta na proporção das suas unidades.

O Gyroscopic Mechanism das receitas vem do Create Aeronautics. A dica de cada item de giroscópio mostra o fator de potência padrão, a força de nivelamento comparada à do giroscópio padrão no mesmo RPM: 100%, 50%, 75% e 25%.

## Controle por redstone

Os eixos seguem a grade de blocos da nave.

| O sinal chega de | Libera |
| --- | --- |
| Leste ou oeste | Eixo X |
| Norte ou sul | Eixo Z |

Sem sinal, a correção é total. Intensidade 15 libera toda a parcela daquele giroscópio; valores intermediários liberam parte dela. Em uma nave mista, a parcela de cada giroscópio é proporcional às suas unidades e à velocidade. O **Mini Giroscópio** ignora o lado em que está montado. As faixas da base acendem com o sinal.

## Variantes sem eixo

- **Electric Gyroscope** é montado no piso ou teto e usa Forge Energy. Consome 20 FE/t em carga máxima e 2 FE/t em repouso por padrão. O buffer de 500 FE é perdido ao quebrar.
- **Mini Battery Gyroscope** é montado em qualquer face. Carregue a bateria de 90.000 FE antes do voo. Em carga máxima de 5 FE/t dura 15 minutos e mantém a carga ao quebrar. A barra do item e os óculos mostram a carga.
- **Passive Gyroscope** é montado no piso ou teto e amortece pitch, roll e yaw sem energia. Ele não nivela a nave ativamente.

## Tela de configuração

Clique com o botão direito em um giroscópio com a mão vazia para abrir a tela dele.

- **Estado**: **Estabilidade**, **Capacidade da frota**, **Potência** e **Unidades padrão** deste giroscópio.
- **Ativado**: **Ligado** ou **Desligado**. Quando desligado, este giroscópio não contribui com força.
- **Força X** e **Força Z**: a rigidez máxima de cada eixo.

A redstone vizinha continua valendo: se o sinal dá um limite menor, a redstone prevalece, e a tela mostra **Redstone ativa** com os valores de X e Z. Se um [Controlador de Giroscópios](gyro-controller) governa a nave, a rigidez dele sobrescreve estes valores e a tela diz **Controlador da nave sobrescreve rigidez**.

## Leituras dos óculos

| Leitura | Significado |
| --- | --- |
| **Parado** | Este giroscópio está sem rotação |
| **Estabilizado** | Estabilidade de 95% ou mais |
| **Capacidade baixa** | Estabilidade abaixo de 95% e unidades instaladas abaixo das necessárias |
| **Estabilizando** | Unidades suficientes; estabilidade entre 50% e 94% |
| **Corrigindo inclinação** | Unidades suficientes; estabilidade abaixo de 50% |
| **Unidades padrão** | Tamanho instalado / tamanho necessário para a inércia da nave |

## Limites e solução de problemas

- Os giroscópios só agem em naves montadas. No mundo eles apenas giram.
- Sozinhos, eles não mantêm um rumo nem um ângulo de inclinação escolhido. Adicione um [Controlador de Giroscópios](gyro-controller) para isso.
- Se a nave reage pouco, confira se todos estão alimentados e compare as unidades instaladas e necessárias.
- Não use estes e os giroscópios do Aeroworks na mesma nave: cada mod controla a nave por conta própria.
