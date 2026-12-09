---
title: Instalação e uso
description: Instale o Easy Block Palettes e crie sua primeira paleta.
---

# Instalação e uso

## Requisitos

- **Minecraft 1.21.1** com **NeoForge 21.1.236** ou mais recente.
- **R-UI Lib 0.12.0** ou mais recente, instalada como mod separado.
- Instale os dois no **cliente**. O servidor não precisa do Easy Block Palettes.

## Sua primeira paleta

1. Entre em um mundo e aperte **K**, ou rode `/ebp`.
2. Aguarde a barra de status no rodapé mostrar **PRONTO**; uma barra de progresso acompanha a análise enquanto ela roda. Na primeira vez o mod analisa as texturas dos blocos; nas próximas ele reaproveita o resultado até seus mods ou resource packs mudarem.
3. Use **Nova paleta aleatória** para uma sugestão imediata, ou selecione um card e escolha uma referência pela busca, por **Na mão** ou por **Observado**.
4. Escolha uma harmonia na linha de opções e use **Gerar**.
5. Mantenha os blocos de que gostar com a trava do card e gere de novo.

A paleta é salva automaticamente e volta na próxima vez que você abrir o editor.

Em seguida, leia o guia do [Editor de paletas](palette-editor). A tecla de atalho está descrita em [Configurações](configuration).

## Quando um bloco não aparece

Só são sugeridos blocos cuja aparência pode ser analisada com confiança. Texturas animadas, transparência parcial, renderizadores especiais, modelos de item que mudam conforme o contexto e texturas ausentes ficam de fora. Rode `/ebp inspect "namespace:bloco"` para ver por que um bloco foi excluído.
