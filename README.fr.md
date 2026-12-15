# Wikibox Political & Leadership Emulator

[English](README.md) · [Português](README.pt.md) · [Español](README.es.md) · [Français](README.fr.md) · [Русский](README.ru.md)

**Powered by Patheon Team**

## Éditeur en ligne

**[Ouvrir l’éditeur en ligne](https://regulusanon.github.io/WikiboxPoliticalEmulator/fr/)**

[English](https://regulusanon.github.io/WikiboxPoliticalEmulator/en/) · [Português](https://regulusanon.github.io/WikiboxPoliticalEmulator/pt/) · [Español](https://regulusanon.github.io/WikiboxPoliticalEmulator/es/) · [Français](https://regulusanon.github.io/WikiboxPoliticalEmulator/fr/) · [Русский](https://regulusanon.github.io/WikiboxPoliticalEmulator/ru/)


## Présentation
Éditeur statique et local de fiches politiques, royales, diplomatiques et biographiques et d’articles encyclopédiques. Personnages réels ou fictifs; neutralité politique. Sans affiliation à Wikimedia.

## Utilisation
1. Décompressez le ZIP et ouvrez `fr/index.html`. Aucun compte, compilation ou serveur nécessaire. Pour une conservation fiable, utilisez une même origine HTTP(S).
2. Renseignez nom, titres, dates et portrait. Choisissez une fonction dans la bibliothèque ou créez un titre libre. Ajoutez des mandats successifs, simultanés ou interrompus.
3. Ajoutez sections et champs prédéfinis ou libres; renommez, formatez, masquez, dupliquez et déplacez-les via les options avancées. Glissez les blocs ou utilisez les flèches. Exportez/importez une section en JSON comme modèle.
4. Personnalisez couleurs, dimensions, bordures et polices. Créez un article avec introduction, avertissement fictionnel et sections; sommaire automatique. Le texte prend en charge gras, italique, liens, listes, citations et tableaux simples. Les résultats électoraux produisent tableau et barres.
5. Importez, collez, glissez une image ou entrez son URL. Réglez dimensions, cadrage, légende, attribution et licence. Réutilisez la bibliothèque. Les SVG sont rasterisés; les GIF sont statiques à l’export raster.
6. Exportez JSON éditable ou sauvegarde complète, HTML, Wikitext générique, TXT, Markdown, PNG/JPEG/WEBP/SVG ou PDF par impression. Échelles 1×/2×/4×/8× et transparence PNG. Importez le JSON. Raccourcis Ctrl/⌘+Z, Shift+Z, S.

## GitHub Pages
Créez un dépôt et téléversez le **contenu** du dossier sur main, y compris `.nojekyll`. Settings → Pages → Deploy from a branch → main / (root) → Save. Ouvrez l’URL publiée. Pour mettre à jour, remplacez les fichiers après sauvegarde JSON.

## Modèles et contribution
256 fonctions, 11 catégories: chefs d’État, monarchie, gouvernement, exécutif, législatif, régional, partis, diplomatie, militantisme, justice, politico-militaire/religieux. 20 exemples fictifs dans le menu et `examples/`. Catalogue `assets/js/catalog.js` et `templates/catalog.json`; traductions `locales.js`; modèle `model.js`; export `render.js`; interface `app.js`; styles `assets/css/app.css`. Proposez une pull request après tests et préservation du schéma.

## Confidentialité et dépannage
IndexedDB avec repli localStorage. Effacer les données supprime les projets; sauvegardez en JSON. Les URL externes contactent leurs serveurs. Aucune télémétrie. Vérifiez faits et droits d’image. Historique limité à 100 états par session.

## Limites
Interface principale traduite; certains titres spécialisés restent en portugais et types en anglais. Contenu utilisateur non traduit. Groupes indentés sans véritables sous-onglets. Cadrage sans découpe libre. Images d’article via la fiche. Wikitext générique sans correspondance automatique aux modèles; transférez les images locales au wiki. SVG foreignObject, non vectoriel pur. CORS et canvas peuvent limiter l’export. PDF par impression. Navigation Chromium bloquée dans l’environnement de développement; tests navigateur et hébergement à effectuer. Syntaxe JS et modèle vérifiés.

## Licence et crédits
MIT. Aucune dépendance d’exécution ni image tierce incluse.
