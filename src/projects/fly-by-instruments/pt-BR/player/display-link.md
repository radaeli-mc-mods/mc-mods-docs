---
title: Display Link
description: Mostre leituras dos instrumentos com o Display Link do Create, sem redstone nem computador.
---

# Display Link

O **Display Link** do Create escreve as leituras do mod em placas, Display Boards, Nixie Tubes e nos outros destinos do Create. Não precisa de Avionics Wire, redstone nem CC:Tweaked.

## Montagem

1. Com um Display Link na mão, clique no **destino** (placa, Display Board ou Nixie Tube).
2. Coloque o link **encostado no instrumento**. Numa Modular Table, isso coloca o link sem acionar o módulo embaixo.
3. Abra o link para escolher a primeira linha do destino e as opções da fonte.

Valem as regras do Create para alcance e Display Boards com rotação. Numa aeronave, mantenha o instrumento e o destino na mesma aeronave. O texto é atualizado a cada 10 ticks.

## Fontes

**Format** oferece texto completo ou **compacto** (só o valor), pensado para Nixie Tubes, que mostram dois caracteres por bloco. Os exemplos são os textos em inglês.

| Instrumento | Exemplo completo | Compacto |
| --- | --- | --- |
| Radar Altimeter | `AGL: 48 m` | `48` |
| Terrain Scanner | `OBS: 34 m` ou `OBS: CLEAR` | `34` ou `CLR` |
| Advanced Terrain Scanner | `L: -- F: 22m R: 45m` | `-- 22 45` |
| Attitude Reference Unit (proa, pitch e roll, ou tudo) | `HDG 045°`, `P +04° R -12°` | `045`, `+04 -12` |
| Avionics Computer, GPWS Status | `GPWS: NORMAL`, `WARNING: PULL UP` | `OK`, `WARN` |
| Avionics Computer, Systems Status | `SYSTEMS: NORMAL`, `CAUTION: OVERSTRESS` | Só o estado |
| System Probe | `Fuel: 42%` | `42` |
| Modular Table com FMS | `DST: Airfield` / `312 m · 045°` | `312 045` |

`---` significa que não há leitura. `INOP` significa que o instrumento parou de responder. No scanner avançado, `--` é um setor sem contato e `??` um setor não verificado, que nunca aparece como livre. Destinos com várias linhas mostram até quatro linhas de alertas GPWS e saúde dos sensores e contam o restante como `+N MORE`. Um FMS sem waypoint selecionado mostra `NO DEST`.
