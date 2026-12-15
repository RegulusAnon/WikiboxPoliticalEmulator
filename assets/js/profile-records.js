/* Optional, repeatable biographical records. Uses the existing project/section/field schema. */
const profileLabels={
  "portraits": "Portraits & imagery|Retratos e imagens|Retratos e imágenes|Portraits et images|Портреты и изображения",
  "awards": "Awards & decorations|Premiações e condecorações|Premios y condecoraciones|Prix et décorations|Награды и отличия",
  "service": "Military career|Carreira militar|Carrera militar|Carrière militaire|Военная карьера",
  "conflicts": "Wars, battles & conflicts|Guerras, batalhas e conflitos|Guerras, batallas y conflictos|Guerres, batailles et conflits|Войны, сражения и конфликты",
  "main": "Main portrait & other top images|Retrato principal e imagens de topo|Retrato principal e imágenes superiores|Portrait principal et images d’en-tête|Главный портрет и верхние изображения",
  "mainHelp": "The first image is the main portrait. Reorder images to change the lead portrait. Use captions and credits for attribution.|A primeira imagem é o retrato principal. Reordene as imagens para mudar o retrato de destaque. Use legendas e créditos.|La primera imagen es el retrato principal. Reordena las imágenes y añade pies y créditos.|La première image est le portrait principal. Réorganisez les images et ajoutez légendes et crédits.|Первое изображение — главный портрет. Меняйте порядок, добавляйте подписи и авторство.",
  "gallery": "Portrait gallery|Galeria de retratos|Galería de retratos|Galerie de portraits|Галерея портретов",
  "official": "Official portrait|Retrato oficial|Retrato oficial|Portrait officiel|Официальный портрет",
  "historical": "Historical portrait / painting|Retrato histórico / pintura|Retrato histórico / pintura|Portrait historique / peinture|Исторический портрет / картина",
  "militaryPortrait": "Military portrait|Retrato militar|Retrato militar|Portrait militaire|Военный портрет",
  "signature": "Signature|Assinatura|Firma|Signature|Подпись",
  "arms": "Coat of arms / emblem|Brasão / emblema|Escudo / emblema|Armoiries / emblème|Герб / эмблема",
  "standard": "Personal standard / flag|Estandarte pessoal / bandeira|Estandarte personal / bandera|Étendard personnel / drapeau|Личный штандарт / флаг",
  "customImage": "Custom image section|Seção de imagens personalizada|Sección de imágenes personalizada|Section d’images personnalisée|Раздел изображений",
  "addPortrait": "Add image section|Adicionar seção de imagens|Añadir sección de imágenes|Ajouter une section d’images|Добавить раздел изображений",
  "addAward": "Add award or decoration|Adicionar prêmio ou condecoração|Añadir premio o condecoración|Ajouter une récompense|Добавить награду",
  "addService": "Add service record|Adicionar período de serviço|Añadir período de servicio|Ajouter une période de service|Добавить период службы",
  "addConflict": "Add conflict or event|Adicionar conflito ou evento|Añadir conflicto o evento|Ajouter un conflit ou événement|Добавить конфликт или событие",
  "award": "Award / decoration|Prêmio / condecoração|Premio / condecoración|Prix / décoration|Награда / отличие",
  "event": "Conflict / event|Conflito / evento|Conflicto / evento|Conflit / événement|Конфликт / событие",
  "period": "Service record|Período de serviço|Período de servicio|Période de service|Период службы",
  "awardName": "Name of award|Nome da premiação|Nombre del premio|Nom de la récompense|Название награды",
  "eventName": "Name of conflict or event|Nome do conflito ou evento|Nombre del conflicto o evento|Nom du conflit ou événement|Название конфликта или события",
  "type": "Category|Categoria|Categoría|Catégorie|Категория",
  "medal": "Medal|Medalha|Medalla|Médaille|Медаль",
  "order": "Order of merit / chivalry|Ordem de mérito / cavalaria|Orden de mérito / caballería|Ordre de mérite / chevalerie|Орден заслуг / рыцарский орден",
  "decoration": "Military decoration|Condecoração militar|Condecoración militar|Décoration militaire|Военная награда",
  "civil": "Civil decoration|Condecoração civil|Condecoración civil|Décoration civile|Гражданская награда",
  "prize": "Prize|Prêmio|Premio|Prix|Премия",
  "honor": "Honorary distinction|Distinção honorífica|Distinción honorífica|Distinction honorifique|Почётное отличие",
  "citation": "Unit citation|Menção honrosa de unidade|Mención de unidad|Citation collective|Коллективная награда",
  "other": "Other / custom|Outro / personalizado|Otro / personalizado|Autre / personnalisé|Другое",
  "class": "Class / grade|Classe / grau|Clase / grado|Classe / grade|Степень / класс",
  "issuer": "Awarding authority|Autoridade concedente|Autoridad concedente|Autorité d’attribution|Кем награждён",
  "date": "Date awarded|Data de concessão|Fecha de concesión|Date d’attribution|Дата награждения",
  "reason": "Citation / reason|Motivo / menção|Motivo / mención|Motif / citation|Основание награждения",
  "ribbon": "Ribbon bar|Barreta / fita|Pasador / cinta|Barrette / ruban|Орденская планка",
  "medalImage": "Medal / insignia image|Imagem da medalha / insígnia|Imagen de medalla / insignia|Image de médaille / insigne|Изображение медали / знака",
  "reference": "Source / reference|Fonte / referência|Fuente / referencia|Source / référence|Источник / ссылка",
  "notes": "Notes|Observações|Notas|Notes|Примечания",
  "allegiance": "Allegiance|Lealdade|Lealtad|Allégeance|Принадлежность",
  "country": "Country|País|País|Pays|Страна",
  "branch": "Service branch|Força / ramo de serviço|Rama de servicio|Branche militaire|Вид вооружённых сил",
  "army": "Army|Exército|Ejército|Armée de terre|Сухопутные войска",
  "navy": "Navy|Marinha|Armada|Marine|Военно-морской флот",
  "air": "Air force|Força aérea|Fuerza aérea|Armée de l’air|Военно-воздушные силы",
  "marine": "Marine corps|Corpo de fuzileiros|Infantería de marina|Infanterie de marine|Морская пехота",
  "guard": "National / royal guard|Guarda nacional / real|Guardia nacional / real|Garde nationale / royale|Национальная / королевская гвардия",
  "reserve": "Reserve|Reserva|Reserva|Réserve|Резерв",
  "rank": "Rank|Patente|Rango|Grade|Воинское звание",
  "rankImage": "Rank insignia|Insígnia de patente|Insignia de rango|Insigne de grade|Знак различия звания",
  "years": "Years of service|Anos de serviço|Años de servicio|Années de service|Годы службы",
  "unit": "Unit / formation|Unidade / formação|Unidad / formación|Unité / formation|Часть / соединение",
  "commands": "Commands held|Comandos exercidos|Mandos ejercidos|Commandements|Командные должности",
  "training": "Military education|Formação militar|Formación militar|Formation militaire|Военное образование",
  "status": "Service status|Situação militar|Situación militar|Statut militaire|Статус службы",
  "active": "Active duty|Serviço ativo|Servicio activo|Service actif|Действительная служба",
  "retired": "Retired|Reformado / aposentado|Retirado|Retraité|В отставке",
  "discharged": "Discharged|Desligado / licenciado|Licenciado|Libéré du service|Уволен со службы",
  "war": "War|Guerra|Guerra|Guerre|Война",
  "battle": "Battle|Batalha|Batalla|Bataille|Сражение",
  "campaign": "Campaign|Campanha|Campaña|Campagne|Кампания",
  "coup": "Coup d’état|Golpe de Estado|Golpe de Estado|Coup d’État|Государственный переворот",
  "civilWar": "Civil war|Guerra civil|Guerra civil|Guerre civile|Гражданская война",
  "rebellion": "Rebellion / uprising|Rebelião / levante|Rebelión / levantamiento|Rébellion / soulèvement|Восстание / мятеж",
  "revolution": "Revolution|Revolução|Revolución|Révolution|Революция",
  "intervention": "Military intervention|Intervenção militar|Intervención militar|Intervention militaire|Военное вмешательство",
  "operation": "Historical military operation|Operação militar histórica|Operación militar histórica|Opération militaire historique|Историческая военная операция",
  "siege": "Siege|Cerco|Asedio|Siège|Осада",
  "peacekeeping": "Peacekeeping mission|Missão de paz|Misión de paz|Mission de maintien de la paix|Миротворческая миссия",
  "dates": "Date / period|Data / período|Fecha / período|Date / période|Дата / период",
  "theater": "Location / theater|Local / teatro|Lugar / teatro|Lieu / théâtre|Место / театр",
  "side": "Side / affiliation|Lado / afiliação|Bando / afiliación|Camp / affiliation|Сторона / принадлежность",
  "role": "Role / capacity|Função / participação|Función / participación|Rôle / participation|Роль / участие",
  "outcome": "Outcome / historical context|Resultado / contexto histórico|Resultado / contexto histórico|Résultat / contexte historique|Итог / исторический контекст",
  "linkedWar": "Related war or campaign|Guerra ou campanha relacionada|Guerra o campaña relacionada|Guerre ou campagne associée|Связанная война или кампания",
  "awardHelp": "Record one distinction at a time, with optional medal and ribbon images. Entries are editable, reorderable and exported with the infobox.|Registre uma distinção por vez, com imagens opcionais de medalha e barreta. Os registros são editáveis, reordenáveis e exportados com a Wikibox.|Registra una distinción por vez, con imágenes opcionales. Las entradas son editables, reordenables y exportables.|Enregistrez une distinction à la fois, avec images facultatives. Les entrées sont modifiables, réordonnables et exportables.|Добавляйте награды по одной с необязательными изображениями. Записи можно редактировать, перемещать и экспортировать.",
  "serviceHelp": "Document military service and historical participation. Add separate records for different ranks, branches and conflicts; distinguish documented participation from claims.|Documente o serviço militar e a participação histórica. Adicione registros separados para diferentes patentes, forças e conflitos; diferencie participação documentada de alegações.|Documenta el servicio militar y la participación histórica. Añade registros por rango, rama y conflicto; distingue hechos de afirmaciones.|Documentez le service militaire et la participation historique. Ajoutez des fiches par grade, branche et conflit; distinguez faits et affirmations.|Документируйте службу и историческое участие. Добавляйте записи по званиям, видам войск и конфликтам; отличайте подтверждённые сведения от утверждений.",
  "advanced": "Open full section editor|Abrir editor completo da seção|Abrir editor completo de sección|Ouvrir l’éditeur complet|Открыть полный редактор раздела",
  "empty": "No entries yet.|Nenhum registro ainda.|Aún no hay registros.|Aucune entrée.|Записей пока нет.",
  "expand": "Add missing military fields|Adicionar campos militares ausentes|Añadir campos militares ausentes|Ajouter les champs militaires manquants|Добавить недостающие военные поля"
};
const profileSpecs={
  "award": [
    [
      "type",
      "select",
      [
        "medal",
        "order",
        "decoration",
        "civil",
        "prize",
        "honor",
        "citation",
        "other"
      ]
    ],
    [
      "class",
      "text"
    ],
    [
      "issuer",
      "text"
    ],
    [
      "date",
      "text"
    ],
    [
      "reason",
      "multiline"
    ],
    [
      "medalImage",
      "image",
      100
    ],
    [
      "ribbon",
      "image",
      82
    ],
    [
      "reference",
      "reference"
    ],
    [
      "notes",
      "multiline"
    ]
  ],
  "military": [
    [
      "allegiance",
      "text"
    ],
    [
      "country",
      "text"
    ],
    [
      "branch",
      "select",
      [
        "army",
        "navy",
        "air",
        "marine",
        "guard",
        "reserve",
        "other"
      ]
    ],
    [
      "rank",
      "text"
    ],
    [
      "rankImage",
      "image",
      90
    ],
    [
      "years",
      "text"
    ],
    [
      "unit",
      "text"
    ],
    [
      "commands",
      "list"
    ],
    [
      "training",
      "text"
    ],
    [
      "status",
      "select",
      [
        "active",
        "reserve",
        "retired",
        "discharged",
        "other"
      ]
    ],
    [
      "reference",
      "reference"
    ],
    [
      "notes",
      "multiline"
    ]
  ],
  "conflict": [
    [
      "type",
      "select",
      [
        "war",
        "battle",
        "campaign",
        "coup",
        "civilWar",
        "rebellion",
        "revolution",
        "intervention",
        "operation",
        "siege",
        "peacekeeping",
        "other"
      ]
    ],
    [
      "dates",
      "text"
    ],
    [
      "linkedWar",
      "text"
    ],
    [
      "theater",
      "text"
    ],
    [
      "side",
      "text"
    ],
    [
      "rank",
      "text"
    ],
    [
      "role",
      "text"
    ],
    [
      "outcome",
      "multiline"
    ],
    [
      "reference",
      "reference"
    ],
    [
      "notes",
      "multiline"
    ]
  ]
};

function profileL(k){const list=(profileLabels[k]||k).split('|');return list[LI<0?0:LI]||list[0]}
function profileField(spec){const [k,type,extra]=spec;const f=field(profileL(k),'',type);f.key='profile-'+k;if(type==='select')f.options=extra.map(profileL).join('\n');if(type==='image')f.width=extra;return f}
function profileRecord(kind,titleValue=''){
  const s=section(titleValue,kind);
  s.fields=(profileSpecs[kind]||[]).map(profileField);
  return s;
}
function profileAdd(kind,name=''){change(()=>{const s=profileRecord(kind,name);let index=p.sections.map(x=>x.kind).lastIndexOf(kind);if(index<0&&kind==='conflict')index=p.sections.map(x=>x.kind).lastIndexOf('military');if(index<0)p.sections.push(s);else p.sections.splice(index+1,0,s)},true)}
function profileEntryLabel(s){if(affGroup(s.kind))return s.title||affTitleLabel(s.kind);return s.title||profileL(s.kind==='award'?'award':s.kind==='conflict'?'event':s.kind==='military'?'period':'gallery')}
function profileHeader(s){let i=p.sections.indexOf(s);return tools(el('strong',{class:'grow',dir:'auto'},profileEntryLabel(s)),btn('↑',()=>change(()=>move(p.sections,i,-1),true),'quiet',t('up')),btn('↓',()=>change(()=>move(p.sections,i,1),true),'quiet',t('down')),btn('⧉',()=>change(()=>p.sections.splice(i+1,0,renew(s)),true),'quiet',t('copy')),btn('×',()=>askDelete(()=>p.sections.splice(i,1)),'danger',t('delete')))}
function profileFullEditor(s){return btn(profileL('advanced'),()=>{active=s.id;search='';$('#fieldSearch').value='';drawNav();drawEditor()},'secondary')}
function profileQuickField(f,s,i){if(f.hidden||imgTypes.includes(f.type)||!f.key?.startsWith('profile-'))return fieldEditor(f,s,i);
  if(f.type==='select'){const options=(f.options||'').split('\n').filter(Boolean);return select(f.label,f.value,[['',t('none')],...options.map(v=>[v,v]),...(f.value&&!options.includes(f.value)?[[f.value,f.value]]:[])],set(f,'value'))}
  return text(f,'value',f.label,{multi:['list','multiline','reference','note'].includes(f.type),rows:2});
}
function profileExpandService(s){const aliases={country:'País',rank:'Patente',years:'Anos de serviço',branch:'Força ou ramo de serviço',allegiance:'Lealdade institucional',unit:'Unidade',commands:'Comandos exercidos',training:'Formação militar'};change(()=>{for(const spec of profileSpecs.military){let k=spec[0];if(!s.fields.some(f=>f.key==='profile-'+k||f.key===aliases[k]||f.label===profileL(k)))s.fields.push(profileField(spec))}},true)}
function profileCard(s){
  const label=s.kind==='award'?'awardName':s.kind==='conflict'?'eventName':'period';
  const card=el('div',{class:'block profile-record'},profileHeader(s),
    inp(profileL(label),s.title,(v,k)=>{change(()=>s.title=v,false,k);drawNav()}),
    chk(s,'hidden',t('hidden'),true),
    s.kind==='military'?btn(profileL('expand'),()=>profileExpandService(s),'secondary'):null,
    group(...s.fields.map((f,i)=>profileQuickField(f,s,i))),
    s.images.length?imageList(s.images):null,profileFullEditor(s));
  return card;
}
function profileAwardsEditor(){const list=p.sections.filter(s=>s.kind==='award');return el('div',{},title(profileL('awards')),el('p',{class:'muted'},profileL('awardHelp')),btn('+ '+profileL('addAward'),()=>profileAdd('award'),'primary'),list.length?list.map(profileCard):el('p',{class:'muted'},profileL('empty')))}
function profileMilitaryEditor(){const service=p.sections.filter(s=>s.kind==='military'),events=p.sections.filter(s=>s.kind==='conflict');return el('div',{},title(profileL('service')),el('p',{class:'muted'},profileL('serviceHelp')),btn('+ '+profileL('addService'),()=>profileAdd('military',profileL('period')),'primary'),service.length?service.map(profileCard):el('p',{class:'muted'},profileL('empty')),el('h3',{},profileL('conflicts')),btn('+ '+profileL('addConflict'),()=>profileAdd('conflict'),'primary'),events.length?events.map(profileCard):el('p',{class:'muted'},profileL('empty')))}
function profilePortraitEditor(){const list=p.sections.filter(s=>s.kind==='portrait');return el('div',{},title(profileL('portraits')),el('h3',{},profileL('main')),el('p',{class:'muted'},profileL('mainHelp')),imageList(p.images),el('h3',{},profileL('addPortrait')),el('div',{class:'rolegrid'},['gallery','official','historical','militaryPortrait','signature','arms','standard','customImage'].map(k=>btn(profileL(k),()=>profileAdd('portrait',profileL(k)),'rolebtn'))),list.map(s=>el('div',{class:'block'},profileHeader(s),inp(t('title'),s.title,(v,k)=>{change(()=>s.title=v,false,k);drawNav()}),chk(s,'hidden',t('hidden'),true),imageList(s.images),profileFullEditor(s))))}
function profileVisible(s){if(affGroup(s.kind))return affiliationVisible(s);return s.fields.some(f=>!f.hidden&&(f.value||['separator','space'].includes(f.type)))||s.images.some(m=>m.src)||s.start||s.end||s.status||(['award','conflict'].includes(s.kind)&&s.title.trim())}
