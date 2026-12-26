---
title: Changelog
description: "Histórico de versões de Create Aeronautics: More Gyroscopes."
---

# Changelog

[Changelog original](https://github.com/radaeli-mc-mods/mc-more-gyroscopes/blob/main/CHANGELOG.md)

## [0.5.0] - 2026-12-22

### Alterado

- Os sete giroscópios e o Gyro Controller receberam estruturas de ferro industrial com chanfros, colunas de canto lisas e acabamentos próprios para cada fonte de energia.
- Rotores de latão acima de 64 RPM exibem rastros dourados e rotação visual mais rápida.
- As barras de redstone foram redesenhadas e também aparecem nos itens do inventário.

## [0.4.1-beta.1] - 2026-12-16

### Corrigido

- A Wrench do Create gira os blocos quando possível e permite recolhê-los com Shift + clique direito. O Mini Battery Gyroscope mantém a carga.

## [0.4.0-beta.1] - 2026-12-14

### Adicionado

- **Electric Gyroscope** usa Forge Energy, com consumo padrão de 20 FE/t em carga máxima e 2 FE/t em repouso. O buffer padrão é 500 FE, com mínimo de dez vezes o consumo máximo, e é perdido ao quebrar o bloco.
- **Mini Battery Gyroscope** pode ser montado em qualquer face sem eixo. Armazena 90.000 FE, equivalentes a 15 minutos a 5 FE/t, consome carga apenas em naves ativas e mantém a carga ao ser quebrado. A carga aparece na barra de seis segmentos, no item e nos óculos.
- **Passive Gyroscope** amortece pitch, roll e yaw sem energia ou nivelamento ativo.

## [0.3.0-beta.2] - 2026-12-10

### Adicionado

- O controle por Redstone Link ajusta inclinação, rigidez, direção e limite de força. Ao desligar o sinal, a configuração original volta a valer. Arraste itens do inventário ou JEI para definir frequências.

### Alterado

- Os rotores dos modelos Mini e Slab receberam contrapesos e buchas. O Mini passou de 8 para 10 pixels de altura e seu rotor nas paredes aponta para fora.
- R-Ui Lib 0.14.0 ou superior passou a ser necessário no cliente.

## [Unreleased]

### Adicionado

- **Controlador de Giroscópios** — Um por nave. Define a inclinação alvo nos eixos X e Z e um modo de yaw: Livre, Amortecer ou Segurar rumo. Escolha um preset de resposta (Suave, Equilibrado ou Firme) ou ajuste omega e amortecimento no modo Completo, até os limites do config do servidor. Um teto de potência limita quanto da força dos giroscópios da nave ele usa. A tela tem uma visão Simples e uma Completa. Se a nave tiver mais de um controlador, os extras aparecem como inativos nos óculos.
- **Tela de configuração do giroscópio** — Clique com o botão direito num giroscópio com a mão vazia para ligá-lo ou desligá-lo e ajustar a rigidez X e Z. A redstone vizinha continua valendo e prevalece quando é mais forte. Um Controlador na nave sobrescreve a rigidez do próprio giroscópio.
- **API pública** — `com.radaeli.createmoregyroscopes.api` (`GyroControlApi`, `AttitudeCommandTarget`, `GyroStatus`) permite que addons comandem a atitude de uma nave e leiam seu estado.

### Alterado

- O R-Ui Lib agora é uma dependência obrigatória no cliente.

### Observações

- Não é recomendado misturar estes giroscópios com os do Aeroworks na mesma nave: cada mod controla a nave por conta própria.

## [0.1.0-beta.1] - 2026-11-29 - Versão inicial

### Adicionado

- **Giroscópio** — Estabilizador de bloco inteiro, com armação aberta e o maior apoio de nivelamento para aeronaves.
- **Giroscópio Meia-Laje** — Estabilizador de meia altura que cabe em conveses e sob tetos baixos.
- **Giroscópio em Linha** — Estabilizador que se encaixa numa linha de eixos e repassa a rotação para as máquinas do outro lado.
- **Mini Giroscópio** — Estabilizador compacto que se monta em qualquer face e cabe em espaços apertados.
