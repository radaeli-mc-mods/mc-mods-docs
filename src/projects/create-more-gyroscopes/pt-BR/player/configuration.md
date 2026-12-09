---
title: Configurações
description: Todas as opções do arquivo de configuração do mod.
---

# Configurações

## `create_more_gyroscopes-common.toml`

- **Formato:** TOML
- **Local:** pasta `config` da instância do jogo ou do servidor
- **Vale para:** Create Aeronautics: More Gyroscopes 0.1.0-beta.1, NeoForge 1.21.1
- **Criação:** quando o jogo ou o servidor inicia com o mod

No multiplayer, o arquivo do servidor define como as naves são estabilizadas. Esse arquivo não é enviado aos jogadores; se mudar valores de stress, mantenha a cópia do cliente igual, ou os óculos podem mostrar números diferentes. Reinicie o jogo ou o servidor depois de editar.

### Arquivo padrão

```toml
[gyroscope]
	#Target natural frequency in rad/s.
	# Default: 3.0
	# Range: 0.1 ~ 10.0
	omegaTarget = 3.0
	#Closed-loop damping ratio.
	# Default: 0.9
	# Range: 0.1 ~ 2.0
	dampingRatio = 0.9
	#Ship inertia stabilized by one gyro at reference RPM.
	# Default: 5000.0
	# Range: 100.0 ~ 1000000.0
	authorityPerUnit = 5000.0
	#Fraction of observed external disturbances cancelled.
	# Default: 1.0
	# Range: 0.0 ~ 1.0
	feedForwardGain = 1.0
	#Exponential disturbance filter factor per physics substep.
	# Default: 0.2
	# Range: 0.01 ~ 1.0
	feedForwardSmoothing = 0.2
	#Fraction of yaw rate damped per second at full authority.
	# Default: 1.0
	# Range: 0.0 ~ 20.0
	yawDamping = 1.0
	#RPM at which effectiveness saturates.
	# Default: 256.0
	# Range: 1.0 ~ 4096.0
	referenceRpm = 256.0
	#Stress impact in SU per RPM.
	# Default: 16.0
	# Range: 0.0 ~ 1024.0
	stressImpact = 16.0

	[gyroscope.slab]
		#Stabilizing capacity relative to the standard gyroscope.
		# Default: 0.5
		# Range: 0.01 ~ 10.0
		authorityMultiplier = 0.5
		#Stress impact relative to the standard gyroscope.
		# Default: 0.5
		# Range: 0.0 ~ 10.0
		stressMultiplier = 0.5

	[gyroscope.inline]
		#Stabilizing capacity relative to the standard gyroscope.
		# Default: 0.75
		# Range: 0.01 ~ 10.0
		authorityMultiplier = 0.75
		#Stress impact relative to the standard gyroscope.
		# Default: 0.75
		# Range: 0.0 ~ 10.0
		stressMultiplier = 0.75

	[gyroscope.mini]
		#Stabilizing capacity relative to the standard gyroscope.
		# Default: 0.25
		# Range: 0.01 ~ 10.0
		authorityMultiplier = 0.25
		#Stress impact relative to the standard gyroscope.
		# Default: 0.25
		# Range: 0.0 ~ 10.0
		stressMultiplier = 0.25
```

O [Controlador de Giroscópios](gyro-controller) não passa destes limites: o **Omega** dele é limitado por `gyroscope.omegaTarget` e o **Amortecimento** por `gyroscope.dampingRatio`. Os presets ficam dentro desses tetos.

## Opções

Os intervalos incluem as duas pontas. O NeoForge corrige valores ausentes ou fora do intervalo ao carregar o arquivo. O giroscópio padrão é a unidade de medida, por isso não tem multiplicadores.

| Chave | Efeito | Tipo | Padrão | Aceita |
| --- | --- | --- | --- | --- |
| `gyroscope.omegaTarget` | Frequência de resposta desejada, em rad/s. Valores maiores nivelam a nave mais rápido. | Decimal | `3.0` | `0.1` – `10.0` |
| `gyroscope.dampingRatio` | Razão de amortecimento. Valores maiores suprimem mais a oscilação. | Decimal | `0.9` | `0.1` – `2.0` |
| `gyroscope.authorityPerUnit` | Inércia média da nave que uma unidade padrão estabiliza na velocidade de referência. | Decimal | `5000.0` | `100.0` – `1000000.0` |
| `gyroscope.feedForwardGain` | Fração das perturbações externas observadas que é cancelada. `0.0` desativa. | Decimal | `1.0` | `0.0` – `1.0` |
| `gyroscope.feedForwardSmoothing` | Rapidez com que a estimativa de perturbação acompanha novas leituras, por subpasso de física. | Decimal | `0.2` | `0.01` – `1.0` |
| `gyroscope.yawDamping` | Fração da velocidade de giro removida por segundo com força total. `0.0` desativa. | Decimal | `1.0` | `0.0` – `20.0` |
| `gyroscope.referenceRpm` | RPM em que o giroscópio atinge força total. | Decimal | `256.0` | `1.0` – `4096.0` |
| `gyroscope.stressImpact` | Stress em SU por RPM do giroscópio padrão. `0.0` remove o custo de stress. | Decimal | `16.0` | `0.0` – `1024.0` |
| `gyroscope.slab.authorityMultiplier` | Força do giroscópio meia-laje em unidades padrão; multiplica `authorityPerUnit`. | Decimal | `0.5` | `0.01` – `10.0` |
| `gyroscope.slab.stressMultiplier` | Stress do giroscópio meia-laje em relação ao padrão; multiplica `stressImpact`. | Decimal | `0.5` | `0.0` – `10.0` |
| `gyroscope.inline.authorityMultiplier` | Força do giroscópio em linha em unidades padrão; multiplica `authorityPerUnit`. | Decimal | `0.75` | `0.01` – `10.0` |
| `gyroscope.inline.stressMultiplier` | Stress do giroscópio em linha em relação ao padrão; multiplica `stressImpact`. | Decimal | `0.75` | `0.0` – `10.0` |
| `gyroscope.mini.authorityMultiplier` | Força do giroscópio mini em unidades padrão; multiplica `authorityPerUnit`. | Decimal | `0.25` | `0.01` – `10.0` |
| `gyroscope.mini.stressMultiplier` | Stress do giroscópio mini em relação ao padrão; multiplica `stressImpact`. | Decimal | `0.25` | `0.0` – `10.0` |

## Exemplo: mini giroscópios mais fortes

Este exemplo parcial faz dois minis valerem uma unidade padrão, com o dobro do stress normal:

```toml
[gyroscope.mini]
    authorityMultiplier = 0.5
    stressMultiplier = 0.5
```
