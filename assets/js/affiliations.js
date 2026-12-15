/* Optional religion, party and religious-office records; schema v1 compatible. */
const affiliationLabels={
  "faithTab": "Religion & faith|Religião e fé|Religión y fe|Religion et foi|Религия и вера",
  "partyTab": "Political affiliation|Filiação partidária|Afiliación política|Affiliation politique|Партийная принадлежность",
  "clergyTab": "Religious leadership|Liderança religiosa|Liderazgo religioso|Direction religieuse|Религиозное руководство",
  "faithHelp": "Record current and former affiliations, beliefs and changes of faith. All information is optional and user-supplied; do not infer beliefs from identity.|Registre religiões atuais e anteriores, crenças e mudanças de fé. Todos os dados são opcionais e fornecidos pelo usuário; não presuma crenças pela identidade.|Registra afiliaciones actuales y anteriores, creencias y cambios de fe. Todos los datos son opcionales; no presupongas creencias por la identidad.|Indiquez les affiliations actuelles et anciennes, croyances et changements de foi. Toutes les données sont facultatives; ne présumez pas des croyances à partir de l’identité.|Указывайте нынешние и прежние религии, убеждения и переходы. Все сведения необязательны; не выводите веру из личности.",
  "partyHelp": "Record multiple current or former memberships, including independent periods and party leadership. Dates and affiliations are user-supplied.|Registre filiações atuais ou anteriores, períodos sem partido e cargos partidários. Datas e filiações são fornecidas pelo usuário.|Registra afiliaciones actuales o anteriores, etapas independientes y cargos partidarios. Los datos los proporciona el usuario.|Indiquez les adhésions actuelles ou anciennes, périodes sans parti et responsabilités partisanes. Les données sont fournies par l’utilisateur.|Указывайте нынешнее и прежнее членство, беспартийные периоды и партийные должности. Данные вводятся пользователем.",
  "clergyHelp": "Add religious offices, ordination, succession and ecclesiastical jurisdiction. Roles and titles can be freely renamed; no tradition is assumed.|Adicione cargos religiosos, ordenação, sucessão e jurisdição eclesiástica. Cargos e títulos são livremente editáveis, sem pressupor uma tradição.|Añade cargos religiosos, ordenación, sucesión y jurisdicción. Los cargos y títulos son editables y no presuponen una tradición.|Ajoutez fonctions religieuses, ordination, succession et juridiction. Les titres sont libres et aucune tradition n’est présumée.|Добавляйте религиозные должности, рукоположение, преемственность и юрисдикцию. Названия свободно редактируются.",
  "currentFaith": "Add current faith|Adicionar fé atual|Añadir fe actual|Ajouter foi actuelle|Добавить нынешнюю веру",
  "formerFaith": "Add former faith|Adicionar fé anterior|Añadir fe anterior|Ajouter ancienne foi|Добавить прежнюю веру",
  "currentParty": "Add current party|Adicionar partido atual|Añadir partido actual|Ajouter parti actuel|Добавить нынешнюю партию",
  "formerParty": "Add former party|Adicionar ex-partido|Añadir partido anterior|Ajouter ancien parti|Добавить прежнюю партию",
  "independentPeriod": "Add independent period|Adicionar período sem partido|Añadir período independiente|Ajouter période sans parti|Добавить беспартийный период",
  "customOffice": "Add custom religious office|Adicionar cargo religioso personalizado|Añadir cargo religioso personalizado|Ajouter une fonction religieuse personnalisée|Добавить религиозную должность",
  "faithName": "Religion / faith|Religião / fé|Religión / fe|Religion / foi|Религия / вера",
  "partyName": "Party / movement|Partido / movimento|Partido / movimiento|Parti / mouvement|Партия / движение",
  "officeName": "Religious title / office|Título / cargo religioso|Título / cargo religioso|Titre / fonction religieuse|Религиозный титул / должность",
  "membershipStatus": "Affiliation status|Situação da filiação|Estado de afiliación|Statut d’affiliation|Статус принадлежности",
  "current": "Current|Atual|Actual|Actuelle|Текущая",
  "former": "Former|Anterior|Anterior|Ancienne|Прежняя",
  "independent": "Independent / non-partisan|Independente / sem partido|Independiente / sin partido|Indépendant / sans parti|Независимый / беспартийный",
  "unspecified": "Unspecified / not disclosed|Não especificado / não declarado|No especificado / no declarado|Non précisé / non déclaré|Не указано",
  "noReligion": "No religious affiliation|Sem filiação religiosa|Sin afiliación religiosa|Sans affiliation religieuse|Без религиозной принадлежности",
  "faithTradition": "Religious tradition|Tradição religiosa|Tradición religiosa|Tradition religieuse|Религиозная традиция",
  "denomination": "Denomination / confession|Denominação / confissão|Denominación / confesión|Confession / dénomination|Конфессия",
  "personalFaith": "Personal faith / beliefs|Fé pessoal / crenças|Fe personal / creencias|Foi personnelle / croyances|Личная вера / убеждения",
  "rite": "Rite / school|Rito / escola|Rito / escuela|Rite / école|Обряд / школа",
  "community": "Religious community|Comunidade religiosa|Comunidad religiosa|Communauté religieuse|Религиозная община",
  "conversion": "Conversion / reception date|Data de conversão / recepção|Fecha de conversión / recepción|Date de conversion / réception|Дата обращения / принятия",
  "departure": "Departure / change of affiliation|Saída / mudança de filiação|Salida / cambio de afiliación|Départ / changement d’affiliation|Выход / смена принадлежности",
  "changeReason": "Context of change|Contexto da mudança|Contexto del cambio|Contexte du changement|Контекст перехода",
  "since": "From / since|Desde / início|Desde / inicio|Depuis / début|С / начало",
  "until": "Until / end|Até / término|Hasta / fin|Jusqu’à / fin|До / окончание",
  "basis": "Source / basis of attribution|Fonte / base da atribuição|Fuente / base de atribución|Source / fondement de l’attribution|Источник / основание",
  "selfDeclared": "Self-declared|Autodeclarada|Autodeclarada|Autodéclarée|Самоопределение",
  "documented": "Documented affiliation|Filiação documentada|Afiliación documentada|Affiliation documentée|Документированная принадлежность",
  "reported": "Reported by a source|Atribuída por fonte|Atribuida por una fuente|Attribuée par une source|Указано источником",
  "ideology": "Ideology / political position|Ideologia / posição política|Ideología / posición política|Idéologie / position politique|Идеология / политическая позиция",
  "faction": "Faction / tendency|Facção / corrente|Facción / corriente|Faction / courant|Фракция / течение",
  "partyRole": "Party office|Cargo partidário|Cargo partidario|Fonction partisane|Партийная должность",
  "coalition": "Coalition / alliance|Coalizão / aliança|Coalición / alianza|Coalition / alliance|Коалиция / союз",
  "partySymbol": "Party emblem|Emblema do partido|Emblema del partido|Emblème du parti|Эмблема партии",
  "partyFlag": "Party flag|Bandeira partidária|Bandera del partido|Drapeau du parti|Флаг партии",
  "religiousName": "Religious / pontifical name|Nome religioso / pontifício|Nombre religioso / pontificio|Nom religieux / pontifical|Религиозное / понтификальное имя",
  "birthName": "Birth name|Nome de nascimento|Nombre de nacimiento|Nom de naissance|Имя при рождении",
  "honorific": "Honorific style|Tratamento honorífico|Tratamiento honorífico|Prédicat honorifique|Почётное обращение",
  "institution": "Church / religious institution|Igreja / instituição religiosa|Iglesia / institución religiosa|Église / institution religieuse|Церковь / религиозная организация",
  "jurisdiction": "Jurisdiction / see|Jurisdição / sé|Jurisdicción / sede|Juridiction / siège|Юрисдикция / кафедра",
  "territory": "Territory / diocese|Território / diocese|Territorio / diócesis|Territoire / diocèse|Территория / епархия",
  "predecessor": "Predecessor|Predecessor|Predecesor|Prédécesseur|Предшественник",
  "successor": "Successor|Sucessor|Sucesor|Successeur|Преемник",
  "appointedBy": "Appointed / elected by|Nomeado / eleito por|Nombrado / elegido por|Nommé / élu par|Кем назначен / избран",
  "election": "Election / appointment date|Data de eleição / nomeação|Fecha de elección / nombramiento|Date d’élection / nomination|Дата избрания / назначения",
  "enthronement": "Enthronement / inauguration|Entronização / posse|Entronización / toma de posesión|Intronisation / installation|Интронизация / вступление",
  "ordination": "Ordination|Ordenação|Ordenación|Ordination|Рукоположение",
  "ordainedBy": "Ordained by|Ordenado por|Ordenado por|Ordonné par|Кем рукоположен",
  "consecration": "Consecration|Consagração|Consagración|Consécration|Хиротония",
  "consecratedBy": "Consecrated by|Consagrado por|Consagrado por|Consacré par|Кем хиротонисан",
  "profession": "Religious profession / vows|Profissão religiosa / votos|Profesión religiosa / votos|Profession religieuse / vœux|Монашеские обеты",
  "order": "Religious order / brotherhood|Ordem religiosa / confraria|Orden religiosa / hermandad|Ordre religieux / confrérie|Религиозный орден / братство",
  "education": "Religious education|Formação religiosa|Formación religiosa|Formation religieuse|Религиозное образование",
  "ordinationLineage": "Ordination / spiritual lineage|Linhagem de ordenação / espiritual|Linaje de ordenación / espiritual|Lignée d’ordination / spirituelle|Линия рукоположения / духовная преемственность",
  "teacher": "Spiritual teacher / mentor|Mestre espiritual / mentor|Maestro espiritual / mentor|Maître spirituel / mentor|Духовный учитель / наставник",
  "titles": "Other religious titles|Outros títulos religiosos|Otros títulos religiosos|Autres titres religieux|Другие религиозные титулы",
  "motto": "Motto|Lema|Lema|Devise|Девиз",
  "arms": "Ecclesiastical arms / emblem|Brasão eclesiástico / emblema|Escudo eclesiástico / emblema|Armoiries ecclésiastiques / emblème|Церковный герб / эмблема",
  "seal": "Religious seal|Selo religioso|Sello religioso|Sceau religieux|Религиозная печать",
  "residence": "Official residence|Residência oficial|Residencia oficial|Résidence officielle|Официальная резиденция",
  "works": "Works / teachings|Obras / ensinamentos|Obras / enseñanzas|Œuvres / enseignements|Труды / учения",
  "website": "Official website|Site oficial|Sitio oficial|Site officiel|Официальный сайт",
  "reference": "Source / reference|Fonte / referência|Fuente / referencia|Source / référence|Источник / ссылка",
  "notes": "Notes|Observações|Notas|Notes|Примечания",
  "existing": "Existing biographical fields|Campos biográficos existentes|Campos biográficos existentes|Champs biographiques existants|Существующие биографические поля",
  "existingHelp": "These are already stored in your project. Editing them here edits the original field, without copying it.|Estes campos já estão no seu projeto. Editá-los aqui altera o campo original, sem copiá-lo.|Estos campos ya existen en tu proyecto. Editarlos aquí modifica el original, sin copiarlo.|Ces champs existent déjà. Les modifier ici modifie l’original sans le copier.|Эти поля уже есть в проекте. Здесь редактируются оригиналы без копирования.",
  "personal": "Personal details|Dados pessoais|Datos personales|Informations personnelles|Личные сведения",
  "religiousBio": "Religious biography templates|Modelos de biografias religiosas|Plantillas de biografías religiosas|Modèles de biographies religieuses|Шаблоны религиозных биографий",
  "addRole": "Create office record|Criar registro de cargo|Crear registro de cargo|Créer une fiche de fonction|Создать запись о должности"
};
const affiliationSpecs={
  "faith": [
    [
      "membershipStatus",
      "select",
      [
        "current",
        "former",
        "noReligion",
        "unspecified"
      ]
    ],
    [
      "faithTradition",
      "text"
    ],
    [
      "denomination",
      "text"
    ],
    [
      "personalFaith",
      "multiline"
    ],
    [
      "rite",
      "text"
    ],
    [
      "community",
      "text"
    ],
    [
      "since",
      "text"
    ],
    [
      "until",
      "text"
    ],
    [
      "conversion",
      "text"
    ],
    [
      "departure",
      "text"
    ],
    [
      "changeReason",
      "multiline"
    ],
    [
      "basis",
      "select",
      [
        "selfDeclared",
        "documented",
        "reported",
        "unspecified"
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
  "partyMembership": [
    [
      "membershipStatus",
      "select",
      [
        "current",
        "former",
        "independent",
        "unspecified"
      ]
    ],
    [
      "since",
      "text"
    ],
    [
      "until",
      "text"
    ],
    [
      "partyRole",
      "text"
    ],
    [
      "faction",
      "text"
    ],
    [
      "ideology",
      "text"
    ],
    [
      "coalition",
      "text"
    ],
    [
      "changeReason",
      "multiline"
    ],
    [
      "partySymbol",
      "image",
      88
    ],
    [
      "partyFlag",
      "flag",
      96
    ],
    [
      "basis",
      "select",
      [
        "selfDeclared",
        "documented",
        "reported",
        "unspecified"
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
  "religiousOffice": [
    [
      "religiousName",
      "text"
    ],
    [
      "honorific",
      "text"
    ],
    [
      "institution",
      "text"
    ],
    [
      "faithTradition",
      "text"
    ],
    [
      "denomination",
      "text"
    ],
    [
      "rite",
      "text"
    ],
    [
      "jurisdiction",
      "text"
    ],
    [
      "territory",
      "text"
    ],
    [
      "predecessor",
      "text"
    ],
    [
      "successor",
      "text"
    ],
    [
      "appointedBy",
      "text"
    ],
    [
      "election",
      "text"
    ],
    [
      "enthronement",
      "text"
    ],
    [
      "ordination",
      "text"
    ],
    [
      "ordainedBy",
      "text"
    ],
    [
      "consecration",
      "text"
    ],
    [
      "consecratedBy",
      "text"
    ],
    [
      "profession",
      "text"
    ],
    [
      "order",
      "text"
    ],
    [
      "education",
      "text"
    ],
    [
      "ordinationLineage",
      "text"
    ],
    [
      "teacher",
      "text"
    ],
    [
      "titles",
      "list"
    ],
    [
      "motto",
      "text"
    ],
    [
      "residence",
      "text"
    ],
    [
      "works",
      "list"
    ],
    [
      "arms",
      "arms",
      105
    ],
    [
      "seal",
      "image",
      85
    ],
    [
      "website",
      "link"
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
const clergyRoles=[
  [
    "pope",
    "Pope|Papa|Papa|Pape|Папа римский",
    "#e8d9ae"
  ],
  [
    "patriarch",
    "Patriarch|Patriarca|Patriarca|Patriarche|Патриарх",
    "#e8d9ae"
  ],
  [
    "cardinal",
    "Cardinal|Cardeal|Cardenal|Cardinal|Кардинал",
    "#ead0d4"
  ],
  [
    "archbishop",
    "Archbishop|Arcebispo|Arzobispo|Archevêque|Архиепископ",
    "#e4d9ed"
  ],
  [
    "bishop",
    "Bishop|Bispo|Obispo|Évêque|Епископ",
    "#e4d9ed"
  ],
  [
    "prince-bishop",
    "Prince-bishop|Príncipe-bispo|Príncipe-obispo|Prince-évêque|Князь-епископ",
    "#e8d9ae"
  ],
  [
    "abbot",
    "Abbot / abbess|Abade / abadessa|Abad / abadesa|Abbé / abbesse|Аббат / аббатиса",
    "#deddd1"
  ],
  [
    "priest",
    "Priest / pastor|Sacerdote / pastor|Sacerdote / pastor|Prêtre / pasteur|Священник / пастор",
    "#d7e3f4"
  ],
  [
    "rabbi",
    "Rabbi / chief rabbi|Rabino / rabino-chefe|Rabino / gran rabino|Rabbin / grand rabbin|Раввин / главный раввин",
    "#d7e3f4"
  ],
  [
    "imam",
    "Imam|Imã|Imán|Imam|Имам",
    "#d5e5d1"
  ],
  [
    "mufti",
    "Mufti / grand mufti|Mufti / grão-mufti|Muftí / gran muftí|Mufti / grand mufti|Муфтий / великий муфтий",
    "#d5e5d1"
  ],
  [
    "ayatollah",
    "Ayatollah|Aiatolá|Ayatolá|Ayatollah|Аятолла",
    "#d5e5d1"
  ],
  [
    "caliph",
    "Caliph|Califa|Califa|Calife|Халиф",
    "#e8d9ae"
  ],
  [
    "lama",
    "Lama / Buddhist spiritual leader|Lama / líder espiritual budista|Lama / líder espiritual budista|Lama / guide spirituel bouddhiste|Лама / буддийский духовный лидер",
    "#eddfb7"
  ],
  [
    "guru",
    "Guru / spiritual teacher|Guru / mestre espiritual|Gurú / maestro espiritual|Guru / maître spirituel|Гуру / духовный учитель",
    "#eddfb7"
  ],
  [
    "religious-supreme-leader",
    "Supreme religious leader|Líder religioso supremo|Líder religioso supremo|Dirigeant religieux suprême|Верховный религиозный лидер",
    "#d5e5d1"
  ]
];

function affL(k){const a=(affiliationLabels[k]||k).split('|');return a[LI<0?0:LI]||a[0]}
function affField(spec){const [k,type,extra]=spec;const f=field(affL(k),'',type);f.key='aff-'+k;if(type==='select')f.options=extra.map(affL).join('\n');if(['image','flag','arms'].includes(type))f.width=extra;return f}
function affiliationRecord(kind,name='',status=''){
  const s=section(name,kind);s.fields=(affiliationSpecs[kind]||[]).map(affField);
  if(status){const f=s.fields.find(x=>x.key==='aff-membershipStatus');if(f)f.value=affL(status)}
  return s;
}
function affGroup(kind){return kind==='faith'?'faithTab':kind==='partyMembership'?'partyTab':kind==='religiousOffice'?'clergyTab':''}
function affTitleLabel(kind){return affL(kind==='faith'?'faithName':kind==='partyMembership'?'partyName':'officeName')}
function affiliationVisible(s){
  return !!(s.title.trim()||s.start||s.end||s.status||s.images.some(m=>m.src)||s.fields.some(f=>!f.hidden&&f.value&&f.key!=='aff-membershipStatus'));
}
function addAffiliation(kind,name='',status='',color=''){
  change(()=>{const s=affiliationRecord(kind,name,status);s.color=color;const i=p.sections.map(x=>x.kind).lastIndexOf(kind);if(i<0)p.sections.push(s);else p.sections.splice(i+1,0,s)},true);
}
function affQuickField(f,s,i){
  if(f.hidden||imgTypes.includes(f.type)||!f.key?.startsWith('aff-'))return fieldEditor(f,s,i);
  if(f.type==='select'){const opts=(f.options||'').split('\n').filter(Boolean);return select(f.label,f.value,[['',t('none')],...opts.map(v=>[v,v]),...(f.value&&!opts.includes(f.value)?[[f.value,f.value]]:[])],set(f,'value'))}
  return text(f,'value',f.label,{multi:['list','multiline','reference','note'].includes(f.type),rows:2});
}
function affCard(s){
  return el('div',{class:'block profile-record'},profileHeader(s),
    inp(affTitleLabel(s.kind),s.title,(v,k)=>{change(()=>s.title=v,false,k);drawNav()}),
    chk(s,'hidden',t('hidden'),true),
    s.kind==='religiousOffice'?group(text(s,'ordinal',t('ordinal')),sel(s,'status',t('status'),[['',t('none')],...CATALOG.statuses.map(x=>[x,loc(x)])]),text(s,'start',t('start'),{placeholder:'YYYY-MM-DD'}),text(s,'end',t('end'),{placeholder:'YYYY-MM-DD'})):null,
    group(...s.fields.map((f,i)=>affQuickField(f,s,i))),profileFullEditor(s));
}
// Surface the original religion/party fields from older projects without migrating or duplicating them.
function affiliationLegacyFields(kind){
  const keys=kind==='faith'?['Religião','Denominação religiosa','leadership-religion']:['Partido político','Partido político atual','Partidos políticos anteriores','leadership-party'];
  const names=kind==='faith'?['religion','religião','religión','religion / foi','религия','denomination','denominação religiosa','confession','конфессия','faith','fé','fe','foi','вера']:['political party','party','partido político','partido','parti politique','parti','политическая партия','партия','former parties','ex-partidos','partidos políticos anteriores','partis précédents','бывшие партии'];
  const result=[];
  for(const s of p.sections){if(affGroup(s.kind))continue;for(const f of s.fields){if(keys.includes(f.key)||names.includes(String(f.label||'').trim().toLowerCase()))result.push({s,f})}}
  if(!result.length)return null;
  return el('details',{},el('summary',{},affL('existing')+' ('+result.length+')'),el('p',{class:'muted'},affL('existingHelp')),result.map(({s,f})=>el('div',{class:'block'},el('small',{},s.title),text(f,'value',f.label,{multi:['list','multiline','formatted'].includes(f.type)}))));
}
function faithEditor(){
  const list=p.sections.filter(s=>s.kind==='faith');
  return el('div',{},title(affL('faithTab')),el('p',{class:'muted'},affL('faithHelp')),tools(btn('+ '+affL('currentFaith'),()=>addAffiliation('faith','','current'),'primary'),btn('+ '+affL('formerFaith'),()=>addAffiliation('faith','','former'),'secondary'),btn('+ '+affL('noReligion'),()=>addAffiliation('faith',affL('noReligion'),'noReligion'),'secondary')),affiliationLegacyFields('faith'),list.length?list.map(affCard):el('p',{class:'muted'},profileL('empty')));
}
function partyAffiliationEditor(){
  const list=p.sections.filter(s=>s.kind==='partyMembership');
  return el('div',{},title(affL('partyTab')),el('p',{class:'muted'},affL('partyHelp')),tools(btn('+ '+affL('currentParty'),()=>addAffiliation('partyMembership','','current'),'primary'),btn('+ '+affL('formerParty'),()=>addAffiliation('partyMembership','','former'),'secondary'),btn('+ '+affL('independentPeriod'),()=>addAffiliation('partyMembership',affL('independent'),'independent'),'secondary')),affiliationLegacyFields('partyMembership'),list.length?list.map(affCard):el('p',{class:'muted'},profileL('empty')));
}
function religiousLeadershipEditor(){
  const list=p.sections.filter(s=>s.kind==='religiousOffice');
  return el('div',{},title(affL('clergyTab')),el('p',{class:'muted'},affL('clergyHelp')),btn('+ '+affL('customOffice'),()=>addAffiliation('religiousOffice'),'primary'),el('details',{},el('summary',{},affL('addRole')),el('div',{class:'rolegrid'},clergyRoles.map(r=>btn(affL(r[1]),()=>addAffiliation('religiousOffice',affL(r[1]),'',r[2]),'rolebtn')))),list.length?list.map(affCard):el('p',{class:'muted'},profileL('empty')));
}
function religiousProject(id){
  const r=clergyRoles.find(x=>x[0]===id);if(!r)throw Error(t('invalid'));
  const p=project(true);p.name=affL(r[1]);p.style.header=r[2];p.style.width=320;
  const office=affiliationRecord('religiousOffice',affL(r[1]));office.color=r[2];p.sections.push(office);
  p.sections.push(affiliationRecord('faith','','current'));
  const personal=section(affL('personal'),'identity');
  personal.fields=[['birthName','text'],['religiousName','text'],['honorific','text'],['education','text'],['residence','text'],['website','link']].map(affField);
  p.sections.push(personal);p.article.sections.push({id:uid(),title:affL('clergyTab'),body:'',level:2,hidden:false});
  return p;
}
function religiousTemplatePanel(){return el('div',{},el('h3',{},affL('religiousBio')),el('div',{class:'rolegrid'},clergyRoles.map(r=>btn(affL(r[1]),()=>openProject(religiousProject(r[0])),'rolebtn'))))}
