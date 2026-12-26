---
title: Build e verificação do artefato
description: Compile os três targets e execute testes de lógica, redes nativas e verificação dos artefatos.
---

# Build e verificação do artefato

O código usa builds independentes para Forge 1.20.1 (Java 17), NeoForge 1.21.1 (Java 21) e NeoForge 26.1.2 e 26.3 (Java 25). Instale os três JDKs e Node.js para o verificador de artefatos. O wrapper Gradle da raiz coordena os targets:

```powershell
.\gradlew.bat checkAll
.\gradlew.bat buildAll
```

`checkAll` executa os testes Java comuns e as verificações de cada target. `buildAll` também compila e inspeciona os quatro JARs de distribuição. Não exige `clean`. Identidade e versão vêm do `gradle.properties` da raiz; `-Pmod_version=<versão>` é propagado a todos os targets.

Os JARs de distribuição ficam em `targets/<minecraft>/<loader>/build/libs/`. As fontes Java comuns e as texturas compatíveis são incluídas em cada artefato. Os mods de armazenamento e as fixtures de integração não são incorporados.

## Dependências e perfis NeoForge 26.1.2

O build usa NeoForge 26.1.2.124, Java 25, ModDevGradle 2.0.148 e Gradle 9.4.0. `targets/26.1.2/dependencies.lock.json` registra versões auditadas, origens imutáveis de download e hashes SHA-256. Artefatos públicos ausentes são baixados e verificados antes da compilação. SCC 1.6.5 é versionado em `libs/26.1.2/`, acompanhado da licença. Nenhuma dependência usa um caminho em Downloads.

A partir de `targets/26.1.2`, execute um perfil isolado:

```powershell
.\gradlew.bat :neoforge:check -PbackendProfile=all
.\gradlew.bat :neoforge:runClient -PbackendProfile=all
.\gradlew.bat :neoforge:runServer -PbackendProfile=all
.\gradlew.bat :neoforge:runRestartVerify -PbackendProfile=all
```

Os dez perfis estão listados abaixo. Core e Backpacks sempre são carregados; GuideME acompanha AE2. As verificações conferem os backends realmente carregados, executam JUnit com o servidor efêmero oficial e GameTests com blocos, redes e upgrades nativos, acionados pelos fluxos de menu ou tick. Perfis obrigatórios vazios ou incompletos e skips JUnit inesperados fazem o build falhar.

Relatórios XML e HTML JUnit ficam em `neoforge/build/test-results/<perfil>` e `neoforge/build/reports/tests/<perfil>`. Sumários e logs de integração nativa ficam em `neoforge/build/reports/integration/<perfil>`. O CI executa `none`, `integrated`, `full` e `all` separadamente, enquanto a verificação da raiz executa os dez perfis localmente e publica os relatórios mesmo em falha.

O perfil `all` também inicia dois JVMs separados sobre o mesmo mundo de teste. O primeiro salva mochilas com reservas conhecidas e entregas incertas; o segundo verifica o conteúdo dos backends, recupera os recursos conhecidos uma vez e mantém entregas incertas em quarentena. `runRestartVerify` executa as duas fases. Relatórios XML nativos e logs ficam em `neoforge/build/reports/restart/<fase>`. Os hooks de preservação do mundo são exclusivos dos testes e não entram no JAR de produção.

## Dependências e perfis NeoForge 26.3

O build usa NeoForge 26.3.0.119, Java 25, ModDevGradle 2.0.151 e Gradle 9.4.0, com manifestos próprios em `targets/26.3`. Oferece suporte a AE2, Tom's Simple Storage e Integrated Dynamics. Refined Storage, SCC, Applied Flux e Refined Types não têm versão para Minecraft 26.3; um upgrade vinculado a uma rede ausente mantém o vínculo e fica inativo.

Os perfis são `none`, `ae2`, `toms`, `dynamics`, `integrated`, `terminals`, `full` e `all`, com as mesmas verificações e locais de relatório do 26.1.2.

Uma tarefa separada abre o cliente real com todos os backends, executa um roteiro com mouse, teclado e digitação e compara o que o cliente desenha com o que o servidor integrado guarda. Ela precisa de uma tela, por isso não faz parte de `check` nem do CI. A partir de `targets/26.3`:

```powershell
.\gradlew.bat :neoforge:runClientSmoke -PbackendProfile=all
```

O roteiro cobre os modelos dos treze upgrades em cada estado de vínculo, todas as abas e seus botões, o Remote Terminal nas três redes, a lista de receitas do Remote Crafting, a animação de vínculo e as variantes de mochila. O relatório e as capturas ficam em `neoforge/build/reports/client-smoke`.

## Verificações dos artefatos

Na raiz do repositório:

```powershell
.\gradlew.bat verify-forge-1.20.1
.\gradlew.bat verify-neoforge-1.21.1
.\gradlew.bat verify-neoforge-26.1.2
.\gradlew.bat verify-neoforge-26.3
```

O verificador confere metadados, identidade de Minecraft e loader, versão, bytecode, nove upgrades, receitas, tags, traduções, modelos, referências locais a texturas, Mixins e ausência de código de dependências e fixtures.

No Forge, também inspeciona o JAR de produção reobfuscado, seu refmap Mixin, o mapeamento do accessor e o runtime MixinExtras incorporado. Sete fixtures de artefatos danificados exercitam o mesmo verificador. Para inspecionar outro JAR Forge, execute a partir de `targets/1.20.1`:

```powershell
.\gradlew.bat :forge:verifyForgeProductionJar -PforgeProductionJar=C:/path/to/addon.jar
.\gradlew.bat :forge:testForgeProductionJarVerification
```

Caminhos relativos no override são resolvidos a partir de `targets/1.20.1`. O artefato com nomes legíveis em `forge/build/devlibs` não é o JAR de distribuição.

Verificações de artefatos e automação de servidor não comprovam aparência da GUI nem comportamento multiplayer. Valide telas, controles sincronizados, ícones e animações de vínculo e dois jogadores com permissões diferentes em uma sessão separada de cliente e servidor dedicado. Migração de mundos entre versões de Minecraft não faz parte desse contrato de build.

## Integrated Dynamics no NeoForge 26.1.2

Os seis artefatos de `targets/26.1.2/integrated-dependencies.lock.json` são Cyclops Core 1.31.5, Common Capabilities 2.11.8, Integrated Dynamics 1.37.1, Integrated Tunnels 1.13.2, Integrated Terminals 1.11.1 e Integrated Crafting 1.8.1. `:neoforge:verifyIntegratedDependencies` verifica cada SHA-256 antes da compilação. Não são incorporados ao addon.

Os perfis são `none`, `dynamics`, `integrated`, `terminals`, `full`, `ae2`, `rs`, `toms`, `scc` e `all`. `dynamics` omite Tunnels, mantendo o adaptador ausente. `integrated` acrescenta Tunnels; `terminals` acrescenta Terminals; `full` acrescenta Crafting. `all` inclui a pilha Integrated completa e os outros quatro backends. A task VS Code **Digital Storages Expansion: Run NeoForge 26.1.2 Client (Integrated)** usa `all`. Os demais perfis de client usam diretórios separados.

GameTests nativos cobrem os nove upgrades e Omni, canais, filtros de recursos, componentes, contagens long, simulação, capacidade parcial, guards de capabilities em cache e interceptadores de inserção. O suporte JUnit inicializa mundos antes do início do servidor efêmero oficial, permitindo que Cyclops inicialize seus dados salvos. Esse suporte e as fixtures GameTest são excluídos do JAR de produção. O gate de artefato confere o quinto estado de vínculo separadamente do canvas de animação.

O addon 26.1.2 exige Integrated Dynamics 1.37.1 ou mais recente. A versão fixada inclui a correção upstream para partes não-tickantes após recarregar chunks. A autorização do Omni confere a posição salva exata no registro nativo de grupos carregados, inclusive após reiniciar o servidor.

## Atualizações dos ingredientes do crafting remoto

Em todos os targets, a ponte de preenchimento remoto invalida o cache nativo da grade antes de escrever cada ingrediente. O handler Sophisticated fixado recalcula a receita dentro do método de escrita antes de limpar esse cache. A invalidação antecipada permite que uma grade parcial já exibida produza seu resultado nativo assim que o ingrediente faltante chega. A busca manual e as transferências SINGLE/MAX do visualizador usam a mesma ponte, independentemente do backend de armazenamento. A seleção do resultado, o consumo da saída e os recipientes devolvidos continuam sob responsabilidade do Sophisticated.

## Perfis Integrated no Forge e NeoForge 1.21.1

A partir de `targets/1.20.1`, execute `./gradlew :forge:check -PbackendProfile=full`; em `targets/1.21.1`, use `:neoforge:check` com a mesma propriedade. Ambos aceitam `none`, `integrated`, `full` e `all`. Os diretórios Forge de teste e servidor são isolados por perfil em `runs/1.20.1/`; os relatórios ficam em `forge/build/reports/integration/<profile>`. Os cenários obrigatórios exercitam falhas de entrega parcial, restauração da custódia, vários lotes de Restock, desserialização Omni, limpeza nativa de posições, fallback de recipientes e consultas direcionadas.

As fixtures Forge contêm uma adaptação exclusiva de teste para o supplier de cliente do Tom’s 1.7.1: o ramo de cliente é ignorado no servidor dedicado de teste antes da validação de referências exclusiva do ambiente de desenvolvimento do Forge. Os JARs de produção e a execução no lado correspondente permanecem inalterados. Essa fixture e as fixtures de redes nativas ficam fora da distribuição.
