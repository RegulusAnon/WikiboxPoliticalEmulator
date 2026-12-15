# Wikibox Political & Leadership Emulator

[English](README.md) · [Português](README.pt.md) · [Español](README.es.md) · [Français](README.fr.md) · [Русский](README.ru.md)

**Powered by Patheon Team**

## Editor online

**[Acesse o editor online](https://regulusanon.github.io/WikiboxPoliticalEmulator/pt/)**

[English](https://regulusanon.github.io/WikiboxPoliticalEmulator/en/) · [Português](https://regulusanon.github.io/WikiboxPoliticalEmulator/pt/) · [Español](https://regulusanon.github.io/WikiboxPoliticalEmulator/es/) · [Français](https://regulusanon.github.io/WikiboxPoliticalEmulator/fr/) · [Русский](https://regulusanon.github.io/WikiboxPoliticalEmulator/ru/)


## Sobre
Editor estático e local de infoboxes políticas, monárquicas, diplomáticas e biográficas e artigos enciclopédicos. Aceita personagens reais e fictícios, sem endossar orientações políticas. Sem vínculo com a Wikimedia.

## Como usar
1. Extraia o ZIP e abra `pt/index.html` ou `index.html` em um navegador moderno. Não precisa de instalação, build, conta ou servidor. Para persistência consistente, prefira uma origem HTTP(S) única; URLs file:// variam por navegador.
2. Em Dados pessoais, preencha nome, títulos, datas e retratos. Abra Biblioteca de cargos e adicione qualquer cargo ou crie um título próprio. Preencha início, fim, situação e titulares associados. Repita cargos para mandatos simultâneos ou não consecutivos.
3. Selecione uma seção, adicione campos predefinidos ou livres, e use as opções avançadas para renomear, escolher tipo, formatar, ocultar, duplicar ou mover. Arraste pelas alças ou use setas. O campo Grupo recua a seção na navegação. Salve ou importe a seção como JSON reutilizável.
4. Em Aparência, personalize cores, fonte, margens, largura e bordas. No Artigo, escreva introdução, aviso de ficção e seções com índice automático. Use negrito, itálico, links, listas, citações e tabelas simples com barras verticais. Seções eleitorais preenchidas geram tabela e barras de percentual no artigo.
5. Envie imagens locais ou por URL, cole ou arraste ao editor de imagens. Ajuste dimensões, legenda, autoria e enquadramento. Reutilize a biblioteca. SVG enviado é rasterizado em contexto isolado; GIFs são estáticos nas exportações raster. Imagens externas podem exigir permissão CORS.
6. Exporte JSON editável ou backup integral, HTML, Wikitext genérico, TXT, Markdown, PNG, JPEG, WEBP, SVG ou PDF via impressão. Escolha 1×, 2×, 4× ou 8×; PNG aceita transparência. Importe JSON válido. Ctrl/⌘+Z, Shift+Z e S permitem desfazer, refazer e salvar.

## Publicação no GitHub Pages
Crie um repositório, envie o **conteúdo** desta pasta (incluindo `.nojekyll`) para a branch main e acesse Settings → Pages → Deploy from a branch → main / (root) → Save. Abra a URL publicada. Para atualizar, substitua arquivos na mesma branch; exporte o JSON antes. Caminhos relativos permitem subdiretórios. Não exige segredos, servidor ou build.

## Templates, código e contribuição
256 títulos em 11 categorias: chefes de Estado, realeza, chefes de governo, executivo, legislativo, regional, partidário, diplomático, ativismo, judiciário e político-militar/religioso. Há catálogos de campos e 20 exemplos fictícios no menu Exemplos e em `examples/`. Catálogo em `assets/js/catalog.js` e `templates/catalog.json`; tradução em `locales.js`; modelo e validação em `model.js`; visualização/exportação em `render.js`; editor em `app.js`; estilos em `assets/css/app.css`. Para contribuir, altere o código, teste os idiomas e envie pull request. Preserve a compatibilidade do esquema.

## Privacidade e solução de problemas
Projetos ficam no IndexedDB, com fallback localStorage. Limpar dados do site apaga os projetos; faça backup. URLs externas contatam seus servidores. Sem telemetria ou autenticação. O usuário deve verificar fatos biográficos e licenças de imagens. Histórico de desfazer é limitado à sessão (100 snapshots).

## Limitações conhecidas
As cinco rotas traduzem a interface principal e os itens comuns do catálogo; títulos especializados e alguns tipos de campo ainda estão em português ou inglês. Conteúdo autoral não é traduzido. Agrupamento por recuo, sem subabas aninhadas reais. Recorte por enquadramento contain/cover, sem ferramenta livre. Imagens no artigo via infobox, sem editor multimídia independente. Wikitext genérico, sem mapeamento automático para templates MediaWiki; imagens locais exigem upload à wiki. SVG usa foreignObject, não caminhos vetoriais puros. Limites de canvas e CORS dependem do navegador. PDF via impressão. Navegação no Chromium foi bloqueada no ambiente de desenvolvimento; testes de navegador, hospedagem e exportação ponta a ponta ainda são necessários. Sintaxe JS e modelo foram testados localmente.

## Licença e créditos
MIT. Sem dependências de execução ou imagens de terceiros incluídas. Projeto independente da Wikimedia.
