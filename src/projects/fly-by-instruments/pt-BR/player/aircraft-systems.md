---
title: Sistemas da aeronave
description: Acompanhe combustível, baterias e carga do Create com o System Probe, os alertas Systems e o Gauge Module.
---

# Sistemas da aeronave

Os sistemas da aeronave acompanham o que acontece dentro da nave: combustível e outros fluidos, energia armazenada e carga cinética do Create. Esses alertas são separados do GPWS.

## Fontes

| Fonte | O que informa | Como ligar |
| --- | --- | --- |
| System Probe | Fluido ou energia do tanque ou bateria atrás dele | O probe é o próprio conector |
| Stressometer do Create | Carga usada, capacidade e sobrecarga | Wire Connector em qualquer face |
| Speedometer do Create | Velocidade de rotação | Wire Connector em qualquer face |

Uma fonte em outra aeronave conta como ausente, então uma nave nunca alerta pelos tanques de outra.

## System Probe

Monte em **qualquer face** de um tanque ou bateria. Funciona com Fluid Tanks do Create e com tanques e acumuladores de addons que expõem as interfaces padrão de fluido ou energia do NeoForge. Precisa do bloco atrás e cai se ele for removido.

Clique com o botão direito para configurar; as mudanças valem na hora.

| Opção | Escolhas | Padrão |
| --- | --- | --- |
| Nome | Até 24 caracteres; **Padrão** restaura | `Fuel` para fluido, `Battery` para energia |
| Modo | Auto (fluido se houver, senão energia), Fluid, Energy | Auto |
| Caution e Warning | Percentual de nível, em passos de 5% | 20% e 5% |
| Invertido | Alerta quando o recipiente está ficando **cheio**; aí caution precisa ser menor que warning | Desligado |

Probes com o mesmo nome compartilham um alerta, e o Gauge Module soma o conteúdo deles. Use nomes diferentes, como `Fuel L` e `Fuel R`, para alertas separados. O probe também emite redstone pelas faces, de 1 a 15 conforme o nível e 0 quando vazio ou sem leitura.

## Alertas

A tela do [Avionics Computer](avionics-computer) tem uma seção **Systems** com três grupos que podem ser inibidos separadamente:

| Grupo | Caution | Warning |
| --- | --- | --- |
| Overstress | Carga em 90% ou mais | Sobrecarga |
| Low fluid | Um probe de fluido chega ao nível caution | Um probe de fluido chega ao nível warning |
| Low energy | Um probe de energia chega ao nível caution | Um probe de energia chega ao nível warning |

Mostre-os em [lâmpadas e buzzers](modular-table#lampadas-e-buzzers) por grupo, por nome de probe ou junto com o GPWS.

## Gauge Module

Uma barra iluminada 2×1 para a [Modular Table](modular-table), que também pode ficar de pé como 1×2. Clique com o botão direito para escolher a **fonte**: um nome de probe, um Stressometer, um Speedometer ou **Auto** (a primeira fonte encontrada, começando pelos probes). A barra fica em latão na operação normal, âmbar em caution e vermelha em warning, e mostra traços sem dados. Um Speedometer é medido contra 256 RPM em qualquer sentido.

## Exemplo: luz de combustível baixo

1. Monte um System Probe no tanque de combustível.
2. Passe um [Avionics Wire](avionics-network) do probe até um conector no Avionics Computer e ligue sua Modular Table à mesma rede.
3. Adicione uma Lamp Module e escolha como indicação o probe `Fuel`.
4. Quando o tanque chegar a 20%, a lâmpada fica âmbar; em 5%, vermelha.
