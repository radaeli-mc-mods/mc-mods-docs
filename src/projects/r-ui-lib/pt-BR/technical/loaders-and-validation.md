---
title: Loaders e validação
description: Alvos de Minecraft da R-Ui Lib, código compartilhado e builds repetíveis.
---

# Loaders e validação

A R-Ui Lib produz artefatos para dois loaders a partir do código de interface compartilhado. Os módulos específicos de cada loader fornecem a inicialização e as integrações com APIs diferentes.

| Minecraft | Loader | Versão mínima do loader | Java |
| --- | --- | --- | --- |
| 1.20.1 | Forge | 47.4.20 | 17 |
| 1.21.1 | NeoForge | 21.1.236 | 21 |

Use Java 21 para executar o Gradle deste workspace multilíder. As toolchains do Gradle selecionam Java 17 para Forge 1.20.1 e Java 21 para NeoForge 1.21.1.

## Compilar os dois artefatos

No repositório da R-Ui Lib, execute:

```powershell
.\scripts\dev.ps1 -Task buildAll
```

O repositório também documenta builds e clientes de desenvolvimento separados para cada loader. O script localiza instalações de JDK ou aceita caminhos explícitos para Java 17 e Java 21.

## Validar mudanças

Ao alterar componentes, layouts, temas ou exemplos compartilhados, valide os dois loaders. Mantenha o catálogo do playground e seus layouts incluídos alinhados e teste acesso client-side à API em um cliente de desenvolvimento.

O repositório traz comandos de build e testes automatizados no guia de Forge/NeoForge. Ao relatar a validação, registre os comandos e runtimes utilizados; uma compilação bem-sucedida, por si só, não confirma o comportamento em jogo.

## Testes de interação em cliente isolado

Execute os clientes sequencialmente no repositório da biblioteca:

~~~powershell
.\scripts\dev.ps1 -Task :forge:runClient -Validate -WithJei
.\scripts\dev.ps1 -Task :neoforge:runClient -Validate -WithJei
~~~

A validação opt-in usa runs/validation de cada loader; a execução comum mantém runs/client. A suíte usa os widgets reais do Minecraft, executa asserções de comportamento, grava results.json em runs/validation/ui-validation e encerra automaticamente. Asserções que falham produzem failure.txt e falham a execução. Não são geradas capturas de tela nem comparações de imagens.

As verificações cobrem entrada, foco, edição de texto, seleção, controles desabilitados, scroll, inventário e JEI, edição de cor, fechamento de modal e retorno do foco, abas laterais e o contrato do tema Workshop. Os testes JVM e os exemplos de API compilados continuam em buildAll. Use o playground para revisão visual manual; a suíte não comprova IME, dispositivos físicos, resource packs de fonte ou cobertura completa do narrador.
