---
title: Changelog
description: "Histórico de versões de Create Aeronautics: More Gyroscopes."
---

# Changelog

[Changelog original](https://github.com/radaeli-mc-mods/mc-more-gyroscopes/blob/main/CHANGELOG.md)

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
