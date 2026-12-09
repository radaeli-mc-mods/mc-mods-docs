---
title: Controlador de Giroscópios
description: Um bloco que define inclinação alvo, comportamento de yaw e resposta de todos os giroscópios de uma nave.
---

# Controlador de Giroscópios

O **Controlador de Giroscópios** comanda todos os giroscópios de uma nave em um só lugar. Sem ele, os giroscópios apenas nivelam a nave. Com ele, você escolhe a inclinação a manter, como a nave lida com o giro e o quão firme ela reage.

Receita com formato:

|   |   |   |
| --- | --- | --- |
| Chapa de latão | Gyroscopic Mechanism | Chapa de latão |
| Tubo de elétrons | Bloco de ferro industrial | Tubo de elétrons |
| — | Comparador | — |

## Um por nave

Coloque um único controlador na nave. Se houver mais, só um governa a nave e os outros aparecem como **Inativo** nos óculos, com o aviso de que outro controlador está ativo. No chão, antes de montar a nave, o controlador mostra **No chão**; monte a nave para ativá-lo.

## A tela

Clique com o botão direito no controlador para abrir a tela. Alterne entre **Simples** e **Completo** no topo.

### Simples

- **Estado** e **Potência da nave**: situação atual da nave.
- **Resposta**: escolha **Suave**, **Equilibrado** ou **Firme**. Se você ajustou valores à mão no modo Completo, um aviso informa que o ajuste personalizado está ativo.
- **Força**: intensidade geral da estabilização. Reduza para manobrar mais fácil.
- **Giro (Rumo)**: **Livre** (sem assistência), **Estável** (freia o giro) ou **Travar Rumo** (mantém o rumo da bússola).

### Completo

- **Telemetria**: estabilidade, capacidade, unidades padrão, inclinação X / Z e rumo atuais.
- **Rigidez dos Eixos**: **Rigidez X** e **Rigidez Z**. Elas sobrescrevem a rigidez individual de cada giroscópio da nave.
- **Atitude Alvo**: **Alvo X** e **Alvo Z**, a inclinação em graus na grade de blocos da nave. Segure Shift para passos de 5°. **Nivelar (0° / 0°)** volta ao nível.
- **Controle de Yaw**: **Livre**, **Amortecer** ou **Segurar Rumo**. Com Segurar Rumo, **Rumo alvo** é a direção a manter, e **Capturar Rumo Atual** usa a direção para onde a nave aponta agora.
- **Ajuste de Resposta**: **Omega (ω)**, **Amortecimento (ζ)** e **Teto de potência**. Omega e amortecimento não passam do `omegaTarget` e do `dampingRatio` do servidor; veja [Configurações](configuration). **Resetar Padrões** restaura os valores iniciais.

## Interação com os giroscópios

Enquanto um controlador governa a nave, a rigidez dele sobrescreve a rigidez X e Z de cada giroscópio. As telas dos giroscópios mostram **Controlador da nave sobrescreve rigidez**. Veja [Giroscópios](gyroscopes#tela-de-configuração).

## Leituras dos óculos

Os óculos mostram o estado do controlador (**Ativo**, **Inativo**, **No chão**), estabilidade e capacidade, o modo de yaw (**Livre**, **Amortecer**, **Segurar** com o rumo) e a inclinação alvo.

## Para autores de addons

Outros mods podem ler e comandar o controlador pela API pública em `com.radaeli.createmoregyroscopes.api`: `GyroControlApi`, `AttitudeCommandTarget` e `GyroStatus`.

## Requisitos e avisos

- A tela exige o **R-Ui Lib** instalado no cliente.
- Não use estes e os giroscópios do Aeroworks na mesma nave: cada mod controla a nave por conta própria.
