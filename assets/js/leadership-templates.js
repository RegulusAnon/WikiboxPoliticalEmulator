/* Ready-to-edit, localized political and royal project templates. */
const leadershipLabels={
  "country": "Country / realm|País / reino|País / reino|Pays / royaume|Страна / государство",
  "vice": "Vice President|Vice-presidente|Vicepresidente|Vice-président|Вице-президент",
  "pm": "Prime Minister|Primeiro-ministro|Primer ministro|Premier ministre|Премьер-министр",
  "president": "President|Presidente|Presidente|Président|Президент",
  "monarch": "Monarch|Monarca|Monarca|Monarque|Монарх",
  "predecessor": "Predecessor|Predecessor|Predecesor|Prédécesseur|Предшественник",
  "successor": "Successor|Sucessor|Sucesor|Successeur|Преемник",
  "party": "Political party|Partido político|Partido político|Parti politique|Политическая партия",
  "cabinet": "Cabinet|Gabinete|Gabinete|Gouvernement|Кабинет",
  "coalition": "Coalition|Coalizão|Coalición|Coalition|Коалиция",
  "deputy": "Deputy|Vice / adjunto|Adjunto|Adjoint|Заместитель",
  "elected": "Elected by|Eleito por|Elegido por|Élu par|Кем избран",
  "appointed": "Appointed by|Nomeado por|Nombrado por|Nommé par|Кем назначен",
  "coronation": "Coronation|Coroação|Coronación|Couronnement|Коронация",
  "accession": "Accession|Ascensão|Acceso al trono|Avènement|Вступление на престол",
  "heir": "Heir apparent|Herdeiro aparente|Heredero aparente|Héritier présomptif désigné|Прямой наследник",
  "consort": "Consort|Consorte|Consorte|Consort|Супруг(а)",
  "regent": "Regent|Regente|Regente|Régent|Регент",
  "coregent": "Co-ruler|Corregente|Corregente|Corégent|Соправитель",
  "house": "Royal house|Casa real|Casa real|Maison royale|Королевский дом",
  "dynasty": "Dynasty|Dinastia|Dinastía|Dynastie|Династия",
  "regnal": "Regnal name|Nome régio|Nombre de reinado|Nom de règne|Тронное имя",
  "titles": "Other titles|Outros títulos|Otros títulos|Autres titres|Другие титулы",
  "father": "Father|Pai|Padre|Père|Отец",
  "mother": "Mother|Mãe|Madre|Mère|Мать",
  "children": "Issue|Descendência|Descendencia|Descendance|Потомство",
  "religion": "Religion|Religião|Religión|Religion|Религия",
  "motto": "Motto|Lema|Lema|Devise|Девиз",
  "claim": "Claimed throne|Trono reivindicado|Trono reclamado|Trône revendiqué|Престол, на который претендует",
  "legitimacy": "Basis of claim|Fundamento da pretensão|Fundamento de la pretensión|Fondement de la prétention|Основание претензии",
  "territory": "Territory|Território|Territorio|Territoire|Территория",
  "district": "Constituency|Circunscrição|Circunscripción|Circonscription|Избирательный округ",
  "legislature": "Legislature|Legislatura|Legislatura|Législature|Созыв",
  "speaker": "Speaker|Presidente da câmara|Presidente de la cámara|Président de la chambre|Председатель палаты",
  "organization": "Organization|Organização|Organización|Organisation|Организация",
  "mission": "Mission / accreditation|Missão / acreditação|Misión / acreditación|Mission / accréditation|Миссия / аккредитация",
  "flag": "Flag|Bandeira|Bandera|Drapeau|Флаг",
  "seal": "Official seal / arms|Selo oficial / brasão|Sello oficial / escudo|Sceau officiel / armoiries|Официальная печать / герб",
  "standard": "Personal standard|Estandarte pessoal|Estandarte personal|Étendard personnel|Личный штандарт",
  "signature": "Signature|Assinatura|Firma|Signature|Подпись",
  "birthplace": "Place of birth|Local de nascimento|Lugar de nacimiento|Lieu de naissance|Место рождения",
  "deathplace": "Place of death|Local de falecimento|Lugar de fallecimiento|Lieu de décès|Место смерти",
  "burial": "Burial|Sepultamento|Sepultura|Sépulture|Место погребения",
  "birthname": "Birth name|Nome de nascimento|Nombre de nacimiento|Nom de naissance|Имя при рождении",
  "native": "Native name|Nome nativo|Nombre nativo|Nom dans la langue d’origine|Имя на родном языке",
  "nationality": "Nationality|Nacionalidade|Nacionalidad|Nationalité|Гражданство",
  "spouse": "Spouse|Cônjuge|Cónyuge|Conjoint|Супруг(а)",
  "education": "Education|Formação|Educación|Formation|Образование",
  "occupation": "Occupation|Ocupação|Ocupación|Profession|Профессия",
  "residence": "Official residence|Residência oficial|Residencia oficial|Résidence officielle|Официальная резиденция",
  "website": "Official website|Website oficial|Sitio oficial|Site officiel|Официальный сайт",
  "honors": "Honours|Honrarias|Honores|Distinctions|Награды",
  "personal": "Personal details|Dados pessoais|Datos personales|Informations personnelles|Личные сведения",
  "dynastic": "Royal house and family|Casa real e família|Casa real y familia|Maison royale et famille|Династия и семья",
  "heraldry": "Heraldry and honours|Heráldica e honrarias|Heráldica y honores|Héraldique et distinctions|Геральдика и награды",
  "biography": "Biography|Biografia|Biografía|Biographie|Биография"
};
const leadershipTemplates=[
  [
    "executive-president",
    "Executive president|Presidente executivo|Presidente ejecutivo|Président exécutif|Исполнительный президент",
    "President of the Republic|Presidente da República|Presidente de la República|Président de la République|Президент Республики",
    "blue",
    [
      "country",
      "vice",
      "pm",
      "predecessor",
      "successor",
      "party",
      "cabinet",
      "seal"
    ],
    false
  ],
  [
    "ceremonial-president",
    "Ceremonial president|Presidente cerimonial|Presidente ceremonial|Président de cérémonie|Церемониальный президент",
    "President of the Republic|Presidente da República|Presidente de la República|Président de la République|Президент Республики",
    "blue",
    [
      "country",
      "pm",
      "predecessor",
      "successor",
      "elected",
      "party",
      "seal"
    ],
    false
  ],
  [
    "vice-president",
    "Vice president|Vice-presidente|Vicepresidente|Vice-président|Вице-президент",
    "Vice President|Vice-presidente|Vicepresidente|Vice-président|Вице-президент",
    "blue",
    [
      "country",
      "president",
      "predecessor",
      "successor",
      "party",
      "seal"
    ],
    false
  ],
  [
    "prime-minister",
    "Prime minister|Primeiro-ministro|Primer ministro|Premier ministre|Премьер-министр",
    "Prime Minister|Primeiro-ministro|Primer ministro|Premier ministre|Премьер-министр",
    "green",
    [
      "country",
      "president",
      "monarch",
      "deputy",
      "predecessor",
      "successor",
      "cabinet",
      "party",
      "coalition"
    ],
    false
  ],
  [
    "constitutional-monarch",
    "Constitutional king / queen|Rei / rainha constitucional|Rey / reina constitucional|Roi / reine constitutionnel(le)|Конституционный король / королева",
    "Monarch|Monarca|Monarca|Monarque|Монарх",
    "royal",
    [
      "country",
      "coronation",
      "predecessor",
      "successor",
      "heir",
      "pm",
      "regent"
    ],
    true
  ],
  [
    "absolute-monarch",
    "Absolute monarch|Monarca absoluto|Monarca absoluto|Monarque absolu|Абсолютный монарх",
    "Monarch|Monarca|Monarca|Monarque|Монарх",
    "royal",
    [
      "country",
      "coronation",
      "predecessor",
      "successor",
      "heir",
      "coregent",
      "regent"
    ],
    true
  ],
  [
    "emperor",
    "Emperor / empress|Imperador / imperatriz|Emperador / emperatriz|Empereur / impératrice|Император / императрица",
    "Emperor / Empress|Imperador / imperatriz|Emperador / emperatriz|Empereur / impératrice|Император / императрица",
    "imperial",
    [
      "country",
      "coronation",
      "predecessor",
      "successor",
      "heir",
      "coregent",
      "pm"
    ],
    true
  ],
  [
    "elective-monarch",
    "Elective monarch|Monarca eletivo|Monarca electivo|Monarque électif|Выборный монарх",
    "Elected monarch|Monarca eleito|Monarca electo|Monarque élu|Избранный монарх",
    "imperial",
    [
      "country",
      "elected",
      "coronation",
      "predecessor",
      "successor",
      "pm"
    ],
    true
  ],
  [
    "sultan",
    "Sultan / emir|Sultão / emir|Sultán / emir|Sultan / émir|Султан / эмир",
    "Sultan|Sultão|Sultán|Sultan|Султан",
    "green",
    [
      "country",
      "accession",
      "predecessor",
      "successor",
      "heir",
      "pm",
      "regent"
    ],
    true
  ],
  [
    "sovereign-prince",
    "Sovereign prince / grand duke|Príncipe soberano / grão-duque|Príncipe soberano / gran duque|Prince souverain / grand-duc|Суверенный князь / великий герцог",
    "Sovereign Prince|Príncipe soberano|Príncipe soberano|Prince souverain|Суверенный князь",
    "royal",
    [
      "country",
      "accession",
      "predecessor",
      "successor",
      "heir",
      "pm"
    ],
    true
  ],
  [
    "regent",
    "Regent|Regente|Regente|Régent|Регент",
    "Regent|Regente|Regente|Régent|Регент",
    "royal",
    [
      "country",
      "monarch",
      "appointed",
      "predecessor",
      "successor",
      "pm"
    ],
    true
  ],
  [
    "pretender",
    "Claimant to the throne|Pretendente ao trono|Pretendiente al trono|Prétendant au trône|Претендент на престол",
    "Claimant to the throne|Pretendente ao trono|Pretendiente al trono|Prétendant au trône|Претендент на престол",
    "royal",
    [
      "claim",
      "legitimacy",
      "predecessor",
      "heir"
    ],
    true
  ],
  [
    "doge",
    "Doge / elected consul|Doge / cônsul eleito|Dux / cónsul electo|Doge / consul élu|Дож / выборный консул",
    "Doge|Doge|Dux|Doge|Дож",
    "imperial",
    [
      "country",
      "elected",
      "coregent",
      "predecessor",
      "successor"
    ],
    false
  ],
  [
    "governor",
    "Governor|Governador|Gobernador|Gouverneur|Губернатор",
    "Governor|Governador|Gobernador|Gouverneur|Губернатор",
    "blue",
    [
      "territory",
      "deputy",
      "predecessor",
      "successor",
      "party",
      "elected"
    ],
    false
  ],
  [
    "parliamentarian",
    "Parliamentarian|Parlamentar|Parlamentario|Parlementaire|Парламентарий",
    "Member of Parliament|Membro do Parlamento|Miembro del Parlamento|Membre du Parlement|Депутат парламента",
    "green",
    [
      "country",
      "district",
      "legislature",
      "predecessor",
      "successor",
      "party"
    ],
    false
  ],
  [
    "ambassador",
    "Ambassador|Embaixador|Embajador|Ambassadeur|Посол",
    "Ambassador|Embaixador|Embajador|Ambassadeur|Посол",
    "blue",
    [
      "country",
      "mission",
      "appointed",
      "predecessor",
      "successor"
    ],
    false
  ]
];

function leadershipL(s){return s.split('|')[LI<0?0:LI]||s.split('|')[0]}
function leadershipText(k){return leadershipL(leadershipLabels[k]||k)}
function leadershipSection(name,kind,keys,color){
  const s=section(name,kind);
  s.color=color||'';
  const types={coronation:'date',accession:'date',flag:'flag',seal:'image',standard:'flag',signature:'image',website:'link',titles:'list',honors:'list'};
  s.fields=keys.map(k=>{const f=field(leadershipText(k),'',types[k]||'text');f.key='leadership-'+k;if(k==='flag'||k==='standard')f.width=96;if(k==='seal'||k==='signature')f.width=125;return f});
  return s;
}
function leadershipProject(id){
  const r=leadershipTemplates.find(x=>x[0]===id);
  if(!r)throw Error(t('invalid'));
  const [key,name,office,palette,keys,royal]=r;
  const colors={blue:'#d7e3f4',green:'#d5e5d1',royal:'#e4d2ac',imperial:'#d9c18a'};
  const p=project(true);
  p.name=leadershipL(name);
  p.style.header=colors[palette];p.style.width=320;
  const s=leadershipSection(leadershipL(office),'office',keys,colors[palette]);
  p.sections.push(s);
  if(royal){
    p.sections.push(leadershipSection(leadershipText('dynastic'),'royal',['regnal','house','dynasty','titles','consort','children','father','mother','religion'],colors[palette]));
    p.sections.push(leadershipSection(leadershipText('personal'),'identity',['birthname','native','birthplace','deathplace','burial','residence']));
    p.sections.push(leadershipSection(leadershipText('heraldry'),'custom',['flag','seal','standard','motto','honors','signature']));
  }else{
    p.sections.push(leadershipSection(leadershipText('personal'),'identity',['birthname','native','birthplace','deathplace','nationality','party','spouse','children','education','occupation','religion','residence','website','signature']));
    p.sections.push(leadershipSection(leadershipText('heraldry'),'custom',['flag','honors']));
  }
  p.article.sections.push({id:uid(),title:leadershipText('biography'),body:'',level:2,hidden:false});
  return p;
}
function leadershipTemplateEditor(){
  const heading=leadershipL('Ready-made templates|Modelos prontos|Plantillas listas|Modèles prêts à l’emploi|Готовые шаблоны');
  const help=leadershipL('Create a new editable project with tailored offices, fields and colors. Your current project is preserved. Empty fields stay out of the exported box.|Crie um novo projeto editável com cargos, campos e cores próprios. Seu projeto atual será preservado. Campos vazios não aparecem na exportação.|Crea un proyecto editable con cargos, campos y colores específicos. Se conserva tu proyecto actual. Los campos vacíos no se exportan.|Créez un projet modifiable avec fonctions, champs et couleurs adaptés. Le projet actuel est conservé. Les champs vides sont masqués à l’export.|Создайте редактируемый проект с подходящими должностями, полями и цветами. Текущий проект сохраняется. Пустые поля не экспортируются.');
  return el('div',{},title(heading),el('p',{class:'muted'},help),el('div',{class:'rolegrid'},leadershipTemplates.map(r=>btn(leadershipL(r[1]),()=>openProject(leadershipProject(r[0])),'rolebtn'))));
}
