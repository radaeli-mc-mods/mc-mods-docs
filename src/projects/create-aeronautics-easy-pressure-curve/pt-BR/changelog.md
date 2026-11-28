---
title: Changelog
description: "Notas de versão do Create: Aeronautics Easy Pressure Curve."
---

# Changelog

Consulte o [changelog oficial](https://github.com/radaelilucca/mc-create-aeronautics-easy-pressure-curve/blob/main/CHANGELOG.md).

## [0.1.0] - Versão inicial

### Adicionado

- Alterações na curva de pressão do ar por dimensão, aplicadas ao vivo no servidor e em todos os clientes sem reiniciar nem executar um `/reload` completo.
- Comando `/pressurecurve` (`show`, `sample`, `set`, `point add`, `point remove`, `copy-datapack`, `reset`), com nível de permissão 2.
- Curvas salvas com o mundo, com prioridade sobre o datapack e preservadas após `/reload`.
- Editor com gráfico preenchido com a curva vigente e seus pontos; tecla reconfigurável `F9`, exclusiva para operadores. Seletor de dimensão aberto na dimensão atual e inclinação limitada. Aplique, reverta e restaure pela tela. O mod é opcional no cliente e obrigatório no servidor; R-Ui Lib é necessário somente onde o editor está instalado.
- API `PressureCurveService` e payload cliente-servidor `SetPressureCurvePayload`.
