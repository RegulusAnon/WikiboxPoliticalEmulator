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
  ["carbombya-supreme-leader","Carbombya — Supreme Leader (fictional)|Carbombya — Líder suprema (ficção)|Carbombya — Líder suprema (ficción)|Carbombya — Dirigeante suprême (fiction)|Карбомбья — Верховная руководительница (вымысел)","Supreme Leader|Líder suprema|Líder suprema|Dirigeante suprême|Верховная руководительница","blue",[],false],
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
  if(id==='carbombya-supreme-leader')return carbombyaProject();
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
  return el('div',{},title(heading),el('p',{class:'muted'},help),el('div',{class:'rolegrid'},leadershipTemplates.map(r=>btn(leadershipL(r[1]),()=>openProject(leadershipProject(r[0])),'rolebtn'))),religiousTemplatePanel());
}

/* Fictional worldbuilding showcase. All people, institutions and historical events
   below are invented for this example; the country name is user-specified. */
function carbombyaProject(){
  const L=leadershipL, C='Socialist Democratic Federated Republic of Carbombya';
  const name='Samira al-Nahari', party=L('Carbombyan Socialist Unity Party|Partido da Unidade Socialista de Carbombya|Partido de la Unidad Socialista de Carbombya|Parti de l’unité socialiste de Carbombya|Партия социалистического единства Карбомбьи');
  const red='#efd0d0', darkRed='#8e2735', olive='#d8dfc9';
  const p=project(true);p.name='Carbombya — '+name;p.title=name;
  p.honorific=L('Comrade Marshal|Camarada marechal|Camarada mariscal|Camarade maréchale|Товарищ маршал');
  p.subtitle=L('Fictional political biography|Biografia política fictícia|Biografía política ficticia|Biographie politique fictive|Вымышленная политическая биография');
  p.birth='1974-06-12';
  Object.assign(p.style,{width:340,bg:'#f8f9fa',header:red,border:'#a2a9b1',text:'#202122',link:'#0645ad'});
  const portrait=media('',L('Official portrait, 2026 — add your own image|Retrato oficial, 2026 — adicione sua imagem|Retrato oficial, 2026 — añade tu imagen|Portrait officiel, 2026 — ajoutez votre image|Официальный портрет, 2026 — добавьте изображение'));
  portrait.width=230;p.images.push(portrait);
  function f(label,value='',type='text',width=0){const x=field(L(label),value,type);if(width)x.width=width;return x}
  function block(title,kind,fields,color=red){const s=section(L(title),kind);s.color=color;s.fields=fields;p.sections.push(s);return s}
  function office(title,start,fields){const s=block(title,'office',fields);s.start=start;s.status='Em exercício';return s}
  const countryField=()=>f('Country|País|País|Pays|Страна',C);
  office('Supreme Leader of Carbombya|Líder suprema de Carbombya|Líder suprema de Carbombya|Dirigeante suprême de Carbombya|Верховная руководительница Карбомбьи','2022-11-07',[
    countryField(),f('Deputy Supreme Leader|Vice-líder supremo|Vice líder supremo|Dirigeant suprême adjoint|Заместитель верховного руководителя','Karim al-Mazari'),
    f('Chair of the Council of Ministers|Presidente do Conselho de Ministros|Presidente del Consejo de Ministros|Président du Conseil des ministres|Председатель Совета министров','Nadia al-Rashiri'),
    f('Predecessor|Predecessor|Predecesor|Prédécesseur|Предшественник','Hassan al-Mazari'),
    f('Party|Partido|Partido|Parti|Партия',party),
    f('State seal|Selo de Estado|Sello del Estado|Sceau de l’État|Государственная печать','','image',90)
  ]);
  office('General Secretary of the Socialist Unity Party|Secretária-geral do Partido da Unidade Socialista|Secretaria general del Partido de la Unidad Socialista|Secrétaire générale du Parti de l’unité socialiste|Генеральный секретарь Партии социалистического единства','2019-04-18',[
    f('Party|Partido|Partido|Parti|Партия',party),f('Predecessor|Predecessor|Predecesor|Prédécesseur|Предшественник','Farid al-Qasimi'),
    f('Governing body|Órgão dirigente|Órgano directivo|Organe dirigeant|Руководящий орган',L('Central Committee|Comitê Central|Comité Central|Comité central|Центральный комитет'))
  ]);
  office('Chair of the Supreme Defense Council|Presidente do Conselho Supremo de Defesa|Presidenta del Consejo Supremo de Defensa|Présidente du Conseil suprême de défense|Председатель Высшего совета обороны','2022-11-07',[
    countryField(),f('Position|Função|Función|Fonction|Должность',L('Commander-in-chief|Comandante em chefe|Comandante en jefe|Commandante en chef|Верховный главнокомандующий')),
    f('Predecessor|Predecessor|Predecesor|Prédécesseur|Предшественник','Hassan al-Mazari')
  ]);
  const former=block('Minister of Defense|Ministra da Defesa|Ministra de Defensa|Ministre de la Défense|Министр обороны','office',[
    countryField(),f('Head of government|Chefe de governo|Jefe de gobierno|Chef du gouvernement|Глава правительства','Omar al-Karimi'),
    f('Predecessor|Predecessor|Predecesor|Prédécesseur|Предшественник','Jamal al-Safiri'),f('Successor|Sucessor|Sucesor|Successeur|Преемник','Rashid al-Hamari')
  ]);former.start='2014-03-15';former.end='2019-04-18';former.status='Mandato encerrado';
  block('Personal details|Dados pessoais|Datos personales|Informations personnelles|Личные сведения','identity',[
    f('Native name|Nome nativo|Nombre nativo|Nom d’origine|Имя на родном языке','سميرة النهاري'),
    f('Born|Nascimento|Nacimiento|Naissance|Место рождения','Al-Nahra, Carbombya'),
    f('Nationality|Nacionalidade|Nacionalidad|Nationalité|Гражданство',L('Carbombyan|Carbombiana|Carbombiana|Carbombienne|Карбомбьянка')),
    f('Political party|Partido político|Partido político|Parti politique|Политическая партия',party),
    f('Education|Formação|Educación|Formation|Образование',L('National Military Academy|Academia Militar Nacional|Academia Militar Nacional|Académie militaire nationale|Национальная военная академия')),
    f('Occupation|Ocupação|Ocupación|Profession|Профессия',L('Politician and military officer|Política e oficial militar|Política y oficial militar|Femme politique et officier militaire|Политик и военная')),
    f('Official residence|Residência oficial|Residencia oficial|Résidence officielle|Официальная резиденция',L('Federal Palace, Al-Nahra|Palácio Federal, Al-Nahra|Palacio Federal, Al-Nahra|Palais fédéral, Al-Nahra|Федеральный дворец, Аль-Нахра')),
    f('Spouse|Cônjuge|Cónyuge|Conjoint|Супруг'),f('Children|Filhos|Hijos|Enfants|Дети'),f('Signature|Assinatura|Firma|Signature|Подпись','','image',125)
  ]);
  block('Political affiliation|Filiação política|Afiliación política|Affiliation politique|Политическая принадлежность','politics',[
    f('Ideology|Ideologia|Ideología|Idéologie|Идеология',L('Federal socialism (fictional doctrine)|Socialismo federal (doutrina fictícia)|Socialismo federal (doctrina ficticia)|Socialisme fédéral (doctrine fictive)|Федеральный социализм (вымышленная доктрина)')),
    f('Party membership|Filiação partidária|Afiliación partidaria|Adhésion au parti|Членство в партии','1995 – '+L('present|presente|actualidad|présent|настоящее время'))
  ]);
  function record(kind,title,values,color=red){
    const s=profileRecord(kind,L(title));s.color=color;
    for(const [k,v] of Object.entries(values)){const x=s.fields.find(f=>f.key==='profile-'+k);if(!x)throw Error('Unknown field '+k);x.value=v}
    p.sections.push(s);return s;
  }
  record('military','Military service|Serviço militar|Servicio militar|Service militaire|Военная служба',{
    allegiance:C,country:'Carbombya',branch:profileL('army'),rank:L('Marshal of the Federation|Marechal da Federação|Mariscal de la Federación|Maréchale de la Fédération|Маршал Федерации'),
    years:'1992–2022',unit:L('Federal People’s Army|Exército Popular Federal|Ejército Popular Federal|Armée populaire fédérale|Федеральная народная армия'),
    commands:L('General Staff\\nFederal Military Academy|Estado-Maior\\nAcademia Militar Federal|Estado Mayor\\nAcademia Militar Federal|État-major\\nAcadémie militaire fédérale|Генеральный штаб\\nФедеральная военная академия').replace(/\\n/g,'\n'),
    status:profileL('retired')
  },olive);
  record('conflict','Northern Frontier War|Guerra da Fronteira Norte|Guerra de la Frontera Norte|Guerre de la frontière nord|Война на северной границе',{
    type:profileL('war'),dates:'1998–2000',rank:L('Captain|Capitã|Capitana|Capitaine|Капитан'),role:L('Army officer|Oficial do Exército|Oficial del Ejército|Officier de l’armée|Офицер армии'),
    notes:L('Invented historical event.|Evento histórico inventado.|Acontecimiento histórico inventado.|Événement historique inventé.|Вымышленное историческое событие.')
  },olive);
  record('conflict','Federal Constitutional Crisis|Crise Constitucional Federal|Crisis Constitucional Federal|Crise constitutionnelle fédérale|Федеральный конституционный кризис',{
    type:profileL('other'),dates:'2011',role:L('Member of the military liaison commission|Membro da comissão militar de ligação|Miembro de la comisión militar de enlace|Membre de la commission de liaison militaire|Член военной комиссии связи')
  },olive);
  record('award','Order of the Federation|Ordem da Federação|Orden de la Federación|Ordre de la Fédération|Орден Федерации',{
    type:profileL('order'),class:L('Grand Cross|Grã-Cruz|Gran Cruz|Grand-croix|Большой крест'),issuer:C,date:'2019-05-01'
  });
  record('award','Distinguished Service Medal|Medalha de Serviço Distinto|Medalla de Servicio Distinguido|Médaille du service distingué|Медаль за отличную службу',{
    type:profileL('decoration'),issuer:L('Federal People’s Army|Exército Popular Federal|Ejército Popular Federal|Armée populaire fédérale|Федеральная народная армия'),date:'2001-08-12'
  });
  const heraldry=block('State and personal symbols|Símbolos estatais e pessoais|Símbolos estatales y personales|Symboles de l’État et personnels|Государственная и личная символика','portrait',[]);
  for(const cap of ['National flag|Bandeira nacional|Bandera nacional|Drapeau national|Государственный флаг','Personal standard|Estandarte pessoal|Estandarte personal|Étendard personnel|Личный штандарт','Coat of arms|Brasão|Escudo|Armoiries|Герб'])heraldry.images.push(media('',L(cap)));
  p.article.title=name;p.article.fiction=true;
  p.article.notice=L('All biographical details and institutions in this example are invented for worldbuilding.|Todos os dados biográficos e instituições deste exemplo são inventados para worldbuilding.|Todos los datos biográficos e instituciones de este ejemplo son inventados.|Toutes les données biographiques et institutions de cet exemple sont inventées.|Все биографические сведения и учреждения в этом примере вымышлены.');
  p.article.intro=name+' — '+L('fictional politician and retired military officer, Supreme Leader of the |política fictícia e oficial militar reformada, líder suprema da |política ficticia y oficial militar retirada, líder suprema de la |femme politique fictive et militaire à la retraite, dirigeante suprême de la |вымышленный политик и военная в отставке, верховная руководительница государства ')+C+'.';
  for(const [title,body] of [
    ['Early life and education|Primeiros anos e formação|Primeros años y formación|Jeunesse et formation|Ранние годы и образование',L('Born in Al-Nahra in 1974, she entered the National Military Academy in 1992.|Nascida em Al-Nahra em 1974, ingressou na Academia Militar Nacional em 1992.|Nació en Al-Nahra en 1974 e ingresó en la Academia Militar Nacional en 1992.|Née à Al-Nahra en 1974, elle entre à l’Académie militaire nationale en 1992.|Родилась в Аль-Нахре в 1974 году, поступила в Национальную военную академию в 1992 году.')],
    ['Political career|Carreira política|Carrera política|Carrière politique|Политическая карьера',L('She served as defense minister from 2014 to 2019, became party general secretary in 2019 and assumed the supreme leadership in 2022.|Foi ministra da Defesa de 2014 a 2019, tornou-se secretária-geral do partido em 2019 e assumiu a liderança suprema em 2022.|Fue ministra de Defensa de 2014 a 2019, secretaria general del partido en 2019 y líder suprema en 2022.|Ministre de la Défense de 2014 à 2019, elle devient secrétaire générale du parti en 2019 puis dirigeante suprême en 2022.|Занимала пост министра обороны в 2014–2019 годах, стала генеральным секретарём партии в 2019 году и верховной руководительницей в 2022 году.')],
    ['Military career|Carreira militar|Carrera militar|Carrière militaire|Военная карьера',''],
    ['Honours and decorations|Honrarias e condecorações|Honores y condecoraciones|Honneurs et décorations|Награды и отличия','']
  ])p.article.sections.push({id:uid(),title:L(title),body,level:2,hidden:false});
  return p;
}
