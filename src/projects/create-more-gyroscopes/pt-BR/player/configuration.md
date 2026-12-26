---
title: Configurações
description: Todas as opções do arquivo de configuração do mod.
---

# Configurações

## `create_more_gyroscopes-common.toml`

Este arquivo TOML comum fica em `config` da instância ou servidor e é criado na inicialização. Reinicie após editar. O servidor controla a estabilização. Mantenha os valores do cliente iguais para que os óculos exibam os mesmos números.

### Valores padrão

```toml
[gyroscope]
omegaTarget = 3
dampingRatio = 0.9
authorityPerUnit = 5000
feedForwardGain = 1
feedForwardSmoothing = 0.2
yawDamping = 1
referenceRpm = 256
stressImpact = 16

[gyroscope.slab]
authorityMultiplier = 0.5
stressMultiplier = 0.5

[gyroscope.inline]
authorityMultiplier = 0.75
stressMultiplier = 0.75

[gyroscope.mini]
authorityMultiplier = 0.25
stressMultiplier = 0.25

[gyroscope.electric]
authorityMultiplier = 1
maxFePerTick = 20
idleFePerTick = 2
bufferCapacity = 500

[gyroscope.passive]
authorityMultiplier = 1

[gyroscope.mini_battery]
authorityMultiplier = 0.25
maxFePerTick = 5
idleFePerTick = 1
batteryCapacity = 90000
maxChargeRate = 200
```

### Opções

Os limites são inclusivos. O NeoForge corrige valores inválidos ao carregar. Opções decimais usam números decimais e opções de energia usam inteiros.

#### `gyroscope`

| Chave | Efeito | Tipo | Padrão | Limites |
| --- | --- | --- | --- | --- |
| `gyroscope.omegaTarget` | Frequência de resposta alvo (rad/s). | Decimal | 3 | 0.1 – 10 |
| `gyroscope.dampingRatio` | Razão de amortecimento. | Decimal | 0.9 | 0.1 – 2 |
| `gyroscope.authorityPerUnit` | Inércia estabilizada por um giroscópio padrão. | Decimal | 5000 | 100 – 1000000 |
| `gyroscope.feedForwardGain` | Fração de perturbações externas cancelada. | Decimal | 1 | 0 – 1 |
| `gyroscope.feedForwardSmoothing` | Fator do filtro por subetapa de física. | Decimal | 0.2 | 0.01 – 1 |
| `gyroscope.yawDamping` | Amortecimento de yaw por segundo em força máxima. | Decimal | 1 | 0 – 20 |
| `gyroscope.referenceRpm` | RPM para eficácia máxima. | Decimal | 256 | 1 – 4096 |
| `gyroscope.stressImpact` | Stress em SU por RPM. | Decimal | 16 | 0 – 1024 |

#### `gyroscope.slab`

| Chave | Efeito | Tipo | Padrão | Limites |
| --- | --- | --- | --- | --- |
| `gyroscope.slab.authorityMultiplier` | Capacidade relativa ao padrão. | Decimal | 0.5 | 0.01 – 10 |
| `gyroscope.slab.stressMultiplier` | Stress relativo ao padrão. | Decimal | 0.5 | 0 – 10 |

#### `gyroscope.inline`

| Chave | Efeito | Tipo | Padrão | Limites |
| --- | --- | --- | --- | --- |
| `gyroscope.inline.authorityMultiplier` | Capacidade relativa ao padrão. | Decimal | 0.75 | 0.01 – 10 |
| `gyroscope.inline.stressMultiplier` | Stress relativo ao padrão. | Decimal | 0.75 | 0 – 10 |

#### `gyroscope.mini`

| Chave | Efeito | Tipo | Padrão | Limites |
| --- | --- | --- | --- | --- |
| `gyroscope.mini.authorityMultiplier` | Capacidade relativa ao padrão. | Decimal | 0.25 | 0.01 – 10 |
| `gyroscope.mini.stressMultiplier` | Stress relativo ao padrão. | Decimal | 0.25 | 0 – 10 |

#### `gyroscope.electric`

| Chave | Efeito | Tipo | Padrão | Limites |
| --- | --- | --- | --- | --- |
| `gyroscope.electric.authorityMultiplier` | Capacidade relativa ao padrão. | Decimal | 1 | 0.01 – 10 |
| `gyroscope.electric.maxFePerTick` | FE/t em carga máxima. | Inteiro | 20 | 1 – 100000 |
| `gyroscope.electric.idleFePerTick` | FE/t em repouso, limitado ao máximo. | Inteiro | 2 | 0 – 100000 |
| `gyroscope.electric.bufferCapacity` | Buffer em FE, no mínimo dez vezes o consumo máximo; perdido ao quebrar. | Inteiro | 500 | 10 – 10000000 |

#### `gyroscope.passive`

| Chave | Efeito | Tipo | Padrão | Limites |
| --- | --- | --- | --- | --- |
| `gyroscope.passive.authorityMultiplier` | Capacidade relativa ao padrão. | Decimal | 1 | 0.01 – 10 |

#### `gyroscope.mini_battery`

| Chave | Efeito | Tipo | Padrão | Limites |
| --- | --- | --- | --- | --- |
| `gyroscope.mini_battery.authorityMultiplier` | Capacidade relativa ao padrão. | Decimal | 0.25 | 0.01 – 10 |
| `gyroscope.mini_battery.maxFePerTick` | FE/t em carga máxima. | Inteiro | 5 | 1 – 100000 |
| `gyroscope.mini_battery.idleFePerTick` | FE/t em repouso, limitado ao máximo. | Inteiro | 1 | 0 – 100000 |
| `gyroscope.mini_battery.batteryCapacity` | Capacidade da bateria em FE. | Inteiro | 90000 | 100 – 100000000 |
| `gyroscope.mini_battery.maxChargeRate` | Recarga máxima em FE/t. | Inteiro | 200 | 1 – 100000 |

O giroscópio padrão é a referência. Apenas variantes cinéticas têm multiplicador de stress. Modelos passivos amortecem a rotação sem nivelamento ativo. Omega e Damping do controlador respeitam os limites de `omegaTarget` e `dampingRatio`. Consulte [Gyro Controller](gyro-controller).
