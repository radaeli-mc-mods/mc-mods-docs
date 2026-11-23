# Renderizador de media kit

O motor compartilhado em `../media-kit` (pasta irmã do addon) exporta seções PNG e banners WebP animados para páginas de projeto sem abrir o Minecraft. O addon mantém seu manifesto, imagens e lançadores em `tools/media-kit`. Usa Node.js 22+, HTML/CSS, Playwright e fontes Shantell Sans locais. Não altera o mod nem publica páginas.

## Instalação e geração

A partir de `tools/media-kit` do addon:

```powershell
Push-Location ../../../media-kit
npm ci
npx playwright install chromium
Pop-Location
node cli.mjs render --manifest manifests/addon.json --all
node cli.mjs render --manifest manifests/addon.json --section collection
```

As dependências e o lockfile ficam no motor compartilhado; os lançadores do addon não exigem instalação npm local. Se o motor estiver em outro local, defina `$env:MEDIA_KIT_HOME` com seu diretório. O lockfile fixa as dependências e a versão do Playwright determina o Chromium. Após instalar, a geração usa apenas arquivos locais. Se os caches diferirem entre instalação e execução, configure PLAYWRIGHT_BROWSERS_PATH com o diretório usado na instalação.

Os IDs são logo, collection, supplies, utilities e linking. A saída padrão é docs/gallery/media-kit, com os cinco PNGs e preview.html autocontido. A geração individual atualiza seu PNG e reconstrói a prévia completa, exigindo as imagens de todas as seções.

## Conteúdo e parâmetros

O manifesto JSON contém theme, outputDir, sections e blockAssets opcional e provenanceFile (obrigatório para prepare-assets). sections é um objeto indexado pelo ID. Cada seção declara layout (hero, features, gallery ou alternating), title opcional e, opcionalmente, eyebrow, description e note. Hero usa image e alt; os demais usam entries não vazio. Cada entrada tem id, title, description, image, alt e, opcionalmente, bullets, pixelated, secondaryImage e secondaryAlt. Use pixelated para sprites. Textos aceitam **negrito** com dois asteriscos e destaque com [accent]texto[/accent]; HTML é escapado.

Imagens e caminhos do manifesto resolvem relativamente ao manifesto. --output-dir resolve relativamente à pasta do comando. --overrides arquivo.json mescla objetos recursivamente e substitui arrays. --set caminho=valor é repetível e aplica depois dos overrides; índices usam ponto, como sections.collection.entries.0.title. Valores são interpretados como JSON quando válidos, ou como strings. Chaves relacionadas a protótipos são rejeitadas.

```powershell
node cli.mjs render --manifest manifests/addon.json --section logo --set 'sections.logo.title=Meu título'
node cli.mjs render --manifest manifests/addon.json --all --overrides custom.json
node cli.mjs render --manifest manifests/addon.json --section logo --width 1200 --scale 2 --output-dir .cache/custom
```

--width aceita 400–4096 pixels CSS; --scale aceita valores maiores que zero até 4. A altura acompanha o conteúdo. Largura 1200 com escala 2 produz PNG de 2400 pixels. Layouts estreitos podem falhar por overflow e exigem adaptar o tema.

## Tema e reutilização

O tema digital fica em ../media-kit/themes/digital, relativo à raiz do addon. Copie esse diretório e passe o caminho absoluto da cópia por --theme ou pelo campo theme do manifesto. Nomes de temas resolvem dentro do motor compartilhado. theme.json contém largura padrão e tokens CSS; theme.css controla a composição completa: cores, fontes, tamanhos, alinhamentos, paddings, gaps, imagens, bordas, raios e sombras. Parâmetros explícitos de exportação têm precedência sobre o tema.

Para outro mod, mantenha o manifesto e as imagens no próprio projeto e chame o mesmo motor a partir da raiz desse projeto:

```powershell
node ../media-kit/cli.mjs render --manifest tools/media-kit/manifests/mod.json --all
```

A CLI compartilhada exige --manifest e não assume conteúdo do addon. O lançador do addon mantém seu manifesto padrão. Os caminhos de imagens, JARs e saída padrão continuam relativos ao manifesto. Não há nomes de upgrades embutidos no renderizador e blockAssets não é obrigatório.

## Assets dos endpoints

```powershell
node cli.mjs prepare-assets --manifest manifests/addon.json
```

O helper lê os JARs locais de 1.21.1 declarados nas receitas: jar, model, parts opcional e output. Usa Three.js para recortes isométricos transparentes. AE2 combina antena, chassis e status. Resolve parents, aliases de textura, cuboides, UVs e rotações necessários às cinco receitas. Texturas animadas usam o primeiro frame. Loaders personalizados não suportados e recursos ausentes causam erro. Não reproduz iluminação, código de renderização personalizado nem animações do jogo.

Os recortes ficam preservados como entradas locais; gerar seções não exige os JARs. assets/blocks/provenance.json registra origem, estado e SHA-256. Artes das dependências pertencem aos autores originais; JARs não são distribuídos pela ferramenta. Logo e sprites são cópias dos assets existentes do projeto, preservando P07.

## Verificação

```powershell
node verify.mjs
```

O comando verifica exportação real, personalização, tema e falhas de entrada; cria prévias reduzidas para 800 pixels em .cache/verification. Inspecione-as junto dos PNGs originais. Fontes e imagens carregam antes da captura; overflow horizontal é rejeitado. Gerar imagens não valida gameplay nem publica a página.

## Composição da apresentação

A fonte local é Shantell Sans. As seções de upgrades não têm cabeçalho; começam diretamente pelos itens. Apenas hero exige title. O layout alternating apresenta lista vertical: imagens à esquerda nos itens ímpares e à direita nos pares. introImage e introAlt inserem uma imagem entre o cabeçalho e a lista. outroImage, outroAlt e outroCaption inserem uma imagem com legenda depois da lista. Linking usa esse bloco final com upgrade_link_states.png e explica que a aparência muda conforme a rede vinculada. Os itens alternados têm fundos, espaçamento, padding e profundidade interna configuráveis no tema. Receitas de assets aceitam rotation como três ângulos X/Y/Z em graus, aplicados antes do enquadramento. O Access Point usa rotação X de 90 graus para ficar em pé.

## Banner animado

Use `format: "webp"` em uma seção hero com `image` apontando para um WebP animado local. O addon usa diretamente docs/gallery/logo_animated.webp. O renderizador decodifica cada quadro, ajusta a imagem à área definida pelo tema e compõe sobre o texto e fundo renderizados pelo navegador. Preserva tempos, pausas, repetições, transparência e escala de exportação, com WebP sem perdas. A saída é logo.webp; logo.png permanece como alternativa estática determinística do primeiro quadro. preview.html incorpora a fonte animada na mesma composição. As demais seções continuam em PNG; `format: "png"` força saída estática. A animação é suportada apenas na imagem principal de hero.

O campo `provenanceFile` do manifesto aponta para `../assets/blocks/provenance.json`, relativo ao manifesto. A verificação gera exportações novas no cache antes de conferir as prévias; não depende dos PNGs antigos da galeria.
