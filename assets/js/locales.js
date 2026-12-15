/* Locale keys share stable data identifiers; user content is never translated. */
const LANG=document.documentElement.lang; const LANGS=['en','pt','es','fr','ru']; const LI=LANGS.indexOf(LANG);
const strings={};
function translations(key,s){strings[key]=s.split('|')}
const rows=`projects|Projects|Projetos|Proyectos|Projets|Проекты
new|New|Novo|Nuevo|Nouveau|Новый
blank|Blank project|Projeto vazio|Proyecto vacío|Projet vide|Пустой проект
rename|Rename|Renomear|Renombrar|Renommer|Переименовать
copy|Duplicate|Duplicar|Duplicar|Dupliquer|Дублировать
delete|Delete|Excluir|Eliminar|Supprimer|Удалить
undo|Undo|Desfazer|Deshacer|Annuler|Отменить
redo|Redo|Refazer|Rehacer|Rétablir|Повторить
import|Import|Importar|Importar|Importer|Импорт
export|Export|Exportar|Exportar|Exporter|Экспорт
saved|Saved locally|Salvo localmente|Guardado localmente|Enregistré localement|Сохранено локально
saving|Saving…|Salvando…|Guardando…|Enregistrement…|Сохранение…
error|Error|Erro|Error|Erreur|Ошибка
sections|Sections|Seções|Secciones|Sections|Разделы
library|Office library|Biblioteca de cargos|Biblioteca de cargos|Bibliothèque de fonctions|Библиотека должностей
add|Add|Adicionar|Añadir|Ajouter|Добавить
addSection|Add section|Nova seção|Nueva sección|Nouvelle section|Новый раздел
addOffice|Add office|Novo cargo|Nuevo cargo|Nouvelle fonction|Новая должность
addField|Add field|Novo campo|Nuevo campo|Nouveau champ|Новое поле
addImage|Add image|Nova imagem|Nueva imagen|Nouvelle image|Новое изображение
search|Search fields or offices|Buscar campos ou cargos|Buscar campos o cargos|Rechercher champs ou fonctions|Поиск полей и должностей
identity|Personal details|Dados pessoais|Datos personales|Informations personnelles|Личные данные
office|Office|Cargo|Cargo|Fonction|Должность
royal|Royal and dynastic|Realeza e dinastia|Realeza y dinastía|Royauté et dynastie|Монархия и династия
politics|Political career|Trajetória política|Trayectoria política|Carrière politique|Политическая карьера
election|Election|Eleição|Elección|Élection|Выборы
activism|Activism|Ativismo|Activismo|Activisme|Активизм
military|Military service|Serviço militar|Servicio militar|Service militaire|Военная служба
article|Article|Artigo|Artículo|Article|Статья
appearance|Appearance|Aparência|Apariencia|Apparence|Оформление
media|Image library|Biblioteca de imagens|Biblioteca de imágenes|Bibliothèque d’images|Библиотека изображений
help|Help|Ajuda|Ayuda|Aide|Помощь
examples|Examples|Exemplos|Ejemplos|Exemples|Примеры
preview|Live preview|Prévia ao vivo|Vista previa|Aperçu en direct|Предпросмотр
box|Infobox|Wikibox|Ficha|Infobox|Карточка
mobile|Mobile|Celular|Móvil|Mobile|Мобильный
zoom|Zoom|Zoom|Zoom|Zoom|Масштаб
dark|Dark interface|Interface escura|Interfaz oscura|Interface sombre|Тёмный интерфейс
fullscreen|Fullscreen|Tela cheia|Pantalla completa|Plein écran|Полный экран
name|Name|Nome|Nombre|Nom|Имя
title|Title|Título|Título|Titre|Заголовок
subtitle|Subtitle|Subtítulo|Subtítulo|Sous-titre|Подзаголовок
label|Label|Rótulo|Etiqueta|Libellé|Метка
value|Value|Conteúdo|Contenido|Valeur|Значение
type|Type|Tipo|Tipo|Type|Тип
hidden|Hidden|Oculto|Oculto|Masqué|Скрыто
up|Move up|Subir|Subir|Monter|Вверх
down|Move down|Descer|Bajar|Descendre|Вниз
move|Move to section|Mover para seção|Mover a sección|Déplacer vers section|Переместить в раздел
color|Background|Fundo|Fondo|Fond|Фон
textColor|Text color|Cor do texto|Color del texto|Couleur du texte|Цвет текста
border|Border|Borda|Borde|Bordure|Рамка
width|Width|Largura|Ancho|Largeur|Ширина
height|Height|Altura|Altura|Hauteur|Высота
font|Font|Fonte|Fuente|Police|Шрифт
fontSize|Font size|Tamanho da fonte|Tamaño de fuente|Taille de police|Размер шрифта
align|Alignment|Alinhamento|Alineación|Alignement|Выравнивание
left|Left|Esquerda|Izquierda|Gauche|Слева
right|Right|Direita|Derecha|Droite|Справа
center|Center|Centro|Centro|Centre|По центру
start|Start|Início|Inicio|Début|Начало
end|End|Fim|Fin|Fin|Конец
status|Status|Situação|Estado|Statut|Статус
ordinal|Ordinal|Ordinal|Ordinal|Ordinal|Порядковый номер
caption|Caption|Legenda|Leyenda|Légende|Подпись
credit|Attribution / license|Autoria / licença|Autoría / licencia|Auteur / licence|Автор / лицензия
url|Image URL|URL da imagem|URL de imagen|URL de l’image|URL изображения
upload|Upload image|Enviar imagem|Subir imagen|Importer une image|Загрузить изображение
choose|Choose|Selecionar|Elegir|Choisir|Выбрать
none|None|Nenhum|Ninguno|Aucun|Нет
intro|Introduction|Introdução|Introducción|Introduction|Введение
notice|Context notice|Aviso contextual|Aviso contextual|Avis contextuel|Контекстное примечание
fiction|Fictional / alternate history|Ficção / história alternativa|Ficción / historia alternativa|Fiction / histoire alternative|Вымысел / альтернативная история
body|Text|Texto|Texto|Texte|Текст
contents|Contents|Índice|Índice|Sommaire|Содержание
addArticle|Add article section|Nova seção do artigo|Nueva sección del artículo|Nouvelle section d’article|Новый раздел статьи
level|Heading level|Nível de título|Nivel de título|Niveau de titre|Уровень заголовка
presets|Presets|Predefinições|Preajustes|Préréglages|Пресеты
spacing|Cell spacing|Espaçamento|Espaciado|Espacement|Интервал
ratio|Label column (%)|Coluna de rótulos (%)|Columna de etiquetas (%)|Colonne des libellés (%)|Столбец меток (%)
lineHeight|Line height|Altura da linha|Interlineado|Interligne|Межстрочный интервал
linkColor|Link color|Cor dos links|Color de enlaces|Couleur des liens|Цвет ссылок
headerColor|Header color|Cor de cabeçalho|Color del encabezado|Couleur d’en-tête|Цвет заголовка
transparent|Transparent background|Fundo transparente|Fondo transparente|Fond transparent|Прозрачный фон
scale|Resolution|Resolução|Resolución|Résolution|Разрешение
print|Print / PDF|Imprimir / PDF|Imprimir / PDF|Imprimer / PDF|Печать / PDF
confirm|Delete this item?|Excluir este item?|¿Eliminar este elemento?|Supprimer cet élément ?|Удалить этот элемент?
invalid|Invalid project or unsupported data.|Projeto inválido ou dados incompatíveis.|Proyecto inválido o datos incompatibles.|Projet invalide ou données incompatibles.|Неверный проект или данные.
imageError|Image could not be loaded. Use a local upload.|Imagem indisponível. Use upload local.|Imagen no disponible. Usa una carga local.|Image indisponible. Importez un fichier local.|Изображение недоступно. Загрузите файл.
exportError|Export failed. Check image permissions or reduce resolution.|Falha na exportação. Verifique permissões das imagens ou reduza a resolução.|Error de exportación. Revisa permisos o reduce resolución.|Échec de l’export. Vérifiez les images ou réduisez la résolution.|Ошибка экспорта. Проверьте изображения или уменьшите разрешение.
empty|No content yet|Sem conteúdo|Sin contenido|Aucun contenu|Нет содержимого
current|Incumbent|Em exercício|En ejercicio|En fonction|В должности
term|In office|No cargo|En el cargo|En fonction|В должности
duration|Duration|Duração|Duración|Durée|Срок
age|Age|Idade|Edad|Âge|Возраст
years|years|anos|años|ans|лет
days|days|dias|días|jours|дней
refs|References|Referências|Referencias|Références|Источники
exportSection|Save section template|Salvar template da seção|Guardar plantilla de sección|Enregistrer le modèle de section|Сохранить шаблон раздела
importSection|Import section template|Importar template de seção|Importar plantilla de sección|Importer un modèle de section|Импорт шаблона раздела
bold|Bold|Negrito|Negrita|Gras|Жирный
italic|Italic|Itálico|Cursiva|Italique|Курсив
full|Full width|Largura total|Ancho completo|Pleine largeur|Полная ширина
icon|Icon|Ícone|Icono|Icône|Значок
parent|Group / parent|Grupo / superior|Grupo / superior|Groupe / parent|Группа / родитель
history|History|Histórico|Historial|Historique|История
restore|Restore|Restaurar|Restaurar|Restaurer|Восстановить
mainImage|Main portrait|Retrato principal|Retrato principal|Portrait principal|Главный портрет
projectName|Project name|Nome do projeto|Nombre del proyecto|Nom du projet|Имя проекта
crop|Crop to frame|Recortar ao quadro|Recortar al marco|Recadrer|Обрезать по рамке
presetSave|Save style preset|Salvar estilo|Guardar estilo|Enregistrer style|Сохранить стиль
presetLoad|Load style preset|Carregar estilo|Cargar estilo|Charger style|Загрузить стиль
filter|Filter|Filtrar|Filtrar|Filtrer|Фильтр
addPreset|Add predefined field|Adicionar campo predefinido|Añadir campo predefinido|Ajouter un champ prédéfini|Добавить готовое поле
working|Working…|Processando…|Procesando…|Traitement…|Обработка…
noHeader|Hide heading|Ocultar cabeçalho|Ocultar encabezado|Masquer l’en-tête|Скрыть заголовок
fit|Fit|Ajuste|Ajuste|Ajustement|Подгонка
side|Infobox side|Posição da Wikibox|Lado de ficha|Position de l’infobox|Положение карточки
articleHeading|Article heading|Título do artigo|Título del artículo|Titre de l’article|Название статьи
notes|Notes|Notas|Notas|Notes|Примечания
separator|Separator|Separador|Separador|Séparateur|Разделитель
newProject|Untitled project|Projeto sem título|Proyecto sin título|Projet sans titre|Без названия
storageError|Local storage unavailable. Download JSON backups.|Armazenamento indisponível. Baixe backups JSON.|Almacenamiento no disponible. Descarga copias JSON.|Stockage indisponible. Téléchargez des sauvegardes JSON.|Хранилище недоступно. Скачайте резервные копии JSON.
helpText|Choose a template or add a section. Fill only the fields you need. Drag handles reorder blocks; arrows also work. Export JSON for backups. Article text supports **bold**, *italic*, [label](https://example.org), lists and tables with pipes.|Escolha um template ou adicione uma seção. Preencha apenas os campos necessários. Arraste os blocos ou use as setas. Exporte JSON para backup. O artigo aceita **negrito**, *itálico*, [rótulo](https://example.org), listas e tabelas com barras.|Elige una plantilla o sección. Rellena solo los campos necesarios. Arrastra o usa flechas. Exporta JSON para copias. El artículo admite **negrita**, *cursiva*, enlaces, listas y tablas.|Choisissez un modèle ou une section. Remplissez les champs utiles. Glissez ou utilisez les flèches. Exportez JSON pour sauvegarder. L’article accepte **gras**, *italique*, liens, listes et tableaux.|Выберите шаблон или раздел. Заполните нужные поля. Перетаскивайте блоки или используйте стрелки. Экспортируйте JSON для копий. Статья поддерживает **жирный**, *курсив*, ссылки, списки и таблицы.`;
for(const row of rows.split('\n')){const [k,...v]=row.split('|');strings[k]=v}
const t=k=>strings[k]?.[LI]||k;
const names={};
// Catalog translation covers common labels and roles; untranslated specialized entries remain editable Portuguese.
const catalogRows=`Presidente da República|President of the Republic|Presidente de la República|Président de la République|Президент Республики
Vice-presidente|Vice president|Vicepresidente|Vice-président|Вице-президент
Primeiro-ministro|Prime Minister|Primer ministro|Premier ministre|Премьер-министр
Chanceler|Chancellor|Canciller|Chancelier|Канцлер
Presidente do Conselho de Ministros|President of the Council of Ministers|Presidente del Consejo de Ministros|Président du Conseil des ministres|Председатель Совета министров
Rei e rainha|King and Queen|Rey y reina|Roi et reine|Король и королева
Imperador e imperatriz|Emperor and Empress|Emperador y emperatriz|Empereur et impératrice|Император и императрица
Monarca constitucional|Constitutional monarch|Monarca constitucional|Monarque constitutionnel|Конституционный монарх
Monarca eletivo|Elective monarch|Monarca electivo|Monarque électif|Выборный монарх
Pretendente ao trono|Claimant to the throne|Pretendiente al trono|Prétendant au trône|Претендент на престол
Regente|Regent|Regente|Régent|Регент
Governador|Governor|Gobernador|Gouverneur|Губернатор
Governador regional|Regional governor|Gobernador regional|Gouverneur régional|Региональный губернатор
Senador|Senator|Senador|Sénateur|Сенатор
Membro do Parlamento|Member of Parliament|Miembro del Parlamento|Membre du Parlement|Член парламента
Deputado federal|Federal deputy|Diputado federal|Député fédéral|Федеральный депутат
Embaixador|Ambassador|Embajador|Ambassadeur|Посол
Presidente de partido|Party president|Presidente de partido|Président de parti|Председатель партии
Líder partidário|Party leader|Líder de partido|Chef de parti|Лидер партии
Ativista político|Political activist|Activista político|Militant politique|Политический активист
Dissidente político|Political dissident|Disidente político|Dissident politique|Политический диссидент
Secretário-geral de organização internacional|Secretary-General of an international organization|Secretario general de una organización internacional|Secrétaire général d’une organisation internationale|Генеральный секретарь международной организации
Líder político-religioso|Political-religious leader|Líder político-religioso|Dirigeant politico-religieux|Политико-религиозный лидер
Presidente de Suprema Corte|Chief Justice|Presidente de la Corte Suprema|Président de la Cour suprême|Председатель Верховного суда
Chefe de Estado de facto|De facto head of state|Jefe de Estado de facto|Chef d’État de facto|Фактический глава государства
Doge|Doge|Dux|Doge|Дож
Cônsul|Consul|Cónsul|Consul|Консул
Líder supremo|Supreme leader|Líder supremo|Guide suprême|Верховный лидер
Papa|Pope|Papa|Pape|Папа
Patriarca|Patriarch|Patriarca|Patriarche|Патриарх
Nome completo|Full name|Nombre completo|Nom complet|Полное имя
Nome oficial|Official name|Nombre oficial|Nom officiel|Официальное имя
Nome de nascimento|Birth name|Nombre de nacimiento|Nom de naissance|Имя при рождении
Nome régio|Regnal name|Nombre de reinado|Nom de règne|Тронное имя
Nome em idioma nativo|Native name|Nombre nativo|Nom natif|Имя на родном языке
Data e local de nascimento|Birth date and place|Fecha y lugar de nacimiento|Date et lieu de naissance|Дата и место рождения
Data e local de falecimento|Death date and place|Fecha y lugar de fallecimiento|Date et lieu de décès|Дата и место смерти
Nacionalidade|Nationality|Nacionalidad|Nationalité|Национальность
Religião|Religion|Religión|Religion|Религия
Idiomas|Languages|Idiomas|Langues|Языки
Educação|Education|Educación|Éducation|Образование
Alma mater|Alma mater|Alma mater|Alma mater|Альма-матер
Cônjuges|Spouses|Cónyuges|Conjoints|Супруги
Filhos|Children|Hijos|Enfants|Дети
Pais|Parents|Padres|Parents|Родители
Assinatura|Signature|Firma|Signature|Подпись
Website oficial|Official website|Sitio web oficial|Site officiel|Официальный сайт
Predecessor|Predecessor|Predecesor|Prédécesseur|Предшественник
Sucessor|Successor|Sucesor|Successeur|Преемник
País, território ou organização|Country, territory or organization|País, territorio u organización|Pays, territoire ou organisation|Страна, территория или организация
Partido político|Political party|Partido político|Parti politique|Политическая партия
Partido político atual|Current political party|Partido político actual|Parti politique actuel|Текущая партия
Ideologia política|Political ideology|Ideología política|Idéologie politique|Политическая идеология
Casa real|Royal house|Casa real|Maison royale|Королевский дом
Dinastia|Dynasty|Dinastía|Dynastie|Династия
Herdeiro aparente|Heir apparent|Heredero aparente|Héritier apparent|Наследник престола
Consorte|Consort|Consorte|Consort|Консорт
Gabinete|Cabinet|Gabinete|Cabinet|Кабинет
Circunscrição eleitoral|Constituency|Circunscripción|Circonscription|Избирательный округ
Nome da eleição|Election name|Nombre de la elección|Nom de l’élection|Название выборов
Ano|Year|Año|Année|Год
Número de votos|Votes|Votos|Voix|Голоса
Percentual de votos|Vote share|Porcentaje de votos|Part des voix|Доля голосов
Movimento político|Political movement|Movimiento político|Mouvement politique|Политическое движение
Organização|Organization|Organización|Organisation|Организация
País|Country|País|Pays|Страна
Patente|Rank|Rango|Grade|Звание
Referências|References|Referencias|Références|Источники
Biografia|Biography|Biografía|Biographie|Биография
Carreira política|Political career|Carrera política|Carrière politique|Политическая карьера
Vida pessoal|Personal life|Vida personal|Vie personnelle|Личная жизнь
Legado|Legacy|Legado|Héritage|Наследие
Em exercício|Incumbent|En ejercicio|En fonction|Действующий
Eleito|Elected|Electo|Élu|Избран
Interino|Acting|Interino|Intérimaire|Исполняющий обязанности
Mandato encerrado|Term ended|Mandato finalizado|Mandat terminé|Срок завершён
Reeleito|Re-elected|Reelegido|Réélu|Переизбран
Derrotado|Defeated|Derrotado|Battu|Проиграл`;
for(const row of catalogRows.split('\n')){const [pt,en,es,fr,ru]=row.split('|');names[pt]=[en,pt,es,fr,ru]}
const loc=s=>names[s]?.[LI]||s;
const catNames=['Heads of state|Chefes de Estado|Jefes de Estado|Chefs d’État|Главы государств','Monarchs|Monarcas|Monarcas|Monarques|Монархи','Heads of government|Chefes de Governo|Jefes de Gobierno|Chefs de gouvernement|Главы правительств','Executive|Executivo|Ejecutivo|Exécutif|Исполнительная власть','Legislature|Legislativo|Legislativo|Législatif|Законодательная власть','Regional and local|Regional e municipal|Regional y municipal|Régional et local|Региональные и местные','Party leadership|Liderança partidária|Liderazgo partidario|Direction de parti|Партийное руководство','Diplomacy|Diplomacia|Diplomacia|Diplomatie|Дипломатия','Activism|Ativismo|Activismo|Activisme|Активизм','Judiciary|Judiciário|Judicial|Justice|Судебная власть','Military and religious|Militar e religioso|Militar y religioso|Militaire et religieux|Военные и религиозные'];
translations('options','Options (one per line)|Opções (uma por linha)|Opciones (una por línea)|Options (une par ligne)|Варианты (по одному на строку)');
