# Wikibox Political & Leadership Emulator

[English](README.md) · [Português](README.pt.md) · [Español](README.es.md) · [Français](README.fr.md) · [Русский](README.ru.md)

**Powered by Patheon Team**

## Editor en línea

**[Abre el editor en línea](https://regulusanon.github.io/WikiboxPoliticalEmulator/es/)**

[English](https://regulusanon.github.io/WikiboxPoliticalEmulator/en/) · [Português](https://regulusanon.github.io/WikiboxPoliticalEmulator/pt/) · [Español](https://regulusanon.github.io/WikiboxPoliticalEmulator/es/) · [Français](https://regulusanon.github.io/WikiboxPoliticalEmulator/fr/) · [Русский](https://regulusanon.github.io/WikiboxPoliticalEmulator/ru/)


## Acerca del proyecto
Editor estático y local de fichas políticas, monárquicas, diplomáticas y biográficas, con artículos enciclopédicos. Admite personas reales o ficticias y no respalda ideologías. Sin afiliación con Wikimedia.

## Uso
1. Extrae el ZIP y abre `es/index.html`. No requiere compilación, cuentas ni servidor. Para conservar datos de forma consistente, usa un único origen HTTP(S).
2. Introduce nombre, títulos, fechas y retrato. Elige un cargo en la biblioteca o crea uno personalizado. Introduce mandatos, estados y titulares asociados; añade cargos simultáneos o repetidos.
3. Añade secciones y campos predefinidos o personalizados. En las opciones avanzadas puedes cambiar nombre, tipo, formato, visibilidad y posición, duplicar y mover campos. Arrastra los bloques o usa flechas. Guarda/importa una sección como plantilla JSON.
4. Personaliza colores, fuentes, bordes y dimensiones. En Artículo añade introducción, aviso ficticio y secciones; el índice es automático. Admite negrita, cursiva, enlaces, listas, citas y tablas simples. Los resultados electorales rellenados producen tabla y barras.
5. Sube, pega o arrastra imágenes, o introduce URLs. Ajusta dimensiones, encuadre, pie y licencia. Reutiliza imágenes de la biblioteca. SVG se rasteriza; GIF estático en exportaciones raster.
6. Exporta JSON editable o copia completa, HTML, Wikitext genérico, TXT, Markdown, PNG/JPEG/WEBP/SVG o PDF mediante impresión. Escalas 1×/2×/4×/8×, transparencia PNG. Importa JSON. Atajos Ctrl/⌘+Z, Shift+Z, S.

## GitHub Pages
Crea un repositorio y sube el **contenido** de esta carpeta a main, incluido `.nojekyll`. En Settings → Pages selecciona Deploy from a branch, main / (root), Save. Abre la URL publicada. Actualiza reemplazando archivos, después de exportar una copia JSON.

## Plantillas y contribución
256 cargos en 11 categorías: jefes de Estado, realeza, gobierno, ejecutivo, legislativo, regional, partidos, diplomacia, activismo, justicia y autoridades político-militares/religiosas. 20 ejemplos ficticios en Examples y `examples/`. Catálogo `assets/js/catalog.js` y `templates/catalog.json`; traducciones `locales.js`; almacenamiento `model.js`; exportación `render.js`; edición `app.js`; estilos `assets/css/app.css`. Contribuye mediante pull request, comprobando los idiomas y preservando el esquema.

## Privacidad y problemas
IndexedDB con alternativa localStorage; borrar datos elimina proyectos. Guarda copias JSON. Las URLs externas contactan sus servidores. Sin telemetría. Verifica datos y derechos de imágenes. Historial de sesión de hasta 100 estados.

## Limitaciones
Interfaz principal traducida; parte del catálogo especializado sigue en portugués y algunos tipos en inglés. No traduce contenido del usuario. Grupos con sangría, no subpestañas reales. Recorte mediante encuadre, sin recorte libre. Imágenes de artículo mediante la ficha. Wikitext genérico, sin mapeo automático de plantillas. Imágenes locales deben subirse a la wiki. SVG usa foreignObject, no vectores puros. Exportación depende de CORS y límites de canvas. PDF por impresión. Chromium bloqueó la navegación en el entorno de desarrollo; faltan pruebas integrales en navegador y alojamiento. Se comprobaron sintaxis JS y modelo.

## Licencia y créditos
MIT. Sin dependencias de ejecución ni imágenes de terceros incluidas.
