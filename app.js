const main=document.querySelector('main');
const topics=['Кожа и молодость','Восстановление и стресс','Иммунитет','Мозг и концентрация','Энергия и выносливость','Здоровье и долголетие','Эндокринная сигнализация','Лабораторные растворы'];
const articles=[
 ['Что такое пептиды?','Основы и простые объяснения','molecule','Пептид — цепочка из двух или более аминокислот. Названия коротких цепочек часто подсказывают их длину. Например, трипептид состоит из трёх аминокислот, а тетрапептид — из четырёх.','Важен и порядок звеньев. В названии GHK три буквы обозначают глицин, гистидин и лизин. В обозначении GHK-Cu к этой последовательности добавлен химический символ меди.','В справочнике есть и другие вещества. Например, NAD+ относится к коферментам. Его легко найти по названию или слову «кофермент».'],
 ['Как изучают пептиды?','Исследования и доказательства','scope','Начните с вопроса, на чём провели исследование. Опыт с отдельным белком может показать связывание молекул. На клеточной модели можно наблюдать реакцию клетки. Каждый такой результат относится к конкретным условиям опыта.','Затем посмотрите, что измеряли и с чем сравнивали. Например, скорость перемещения клеток в лабораторной модели и время заживления раны у человека — разные показатели.','Для вывода о пользе и рисках для человека нужны данные клинических исследований. Важно учитывать состав участников, группу сравнения, длительность наблюдения и нежелательные явления.'],
 ['Как работают пептиды?','Механизмы передачи сигналов','chain','Некоторые пептиды передают сигналы между клетками. Молекула связывается с рецептором, который может изменить свою форму и запустить цепочку событий внутри клетки.','Представьте, что два типа клеток получили один сигнал. Даже если они находятся рядом, набор рецепторов у них может различаться. Поэтому и ответ может оказаться разным.','В описаниях встречается слово «лиганд». Оно указывает на способность вещества связываться с мишенью. По одному этому свойству нельзя предсказать результат для всего организма.'],
 ['Словарь терминов','Сложные понятия простыми словами','dna','Аминокислота — одно из звеньев, из которых состоят пептиды и белки.','Рецептор — молекула, обычно белок, которая распознаёт определённый сигнал.','Лиганд — вещество, которое связывается с молекулярной мишенью.','Кофермент — органическая молекула, которая помогает ферменту участвовать в химической реакции.','In vitro — исследование вне живого организма, например на культуре клеток.','In vivo — исследование в живом организме. Важно уточнить, какой именно организм изучали.']
];
const info=[
 ['О справочнике','Здесь собраны пептиды, коферменты и вспомогательные вещества. В каждой записи указано, что представляет собой вещество и какие процессы исследуют с его помощью.','Поиск учитывает название, тип вещества и тему исследования. Закладки хранятся в этом браузере.'],
 ['Источники информации','Описания подготовлены по справочным материалам к отдельным веществам. Для проверки базовых понятий и этапов исследований используйте следующие первоисточники.','<a href="https://www.cancer.gov/publications/dictionaries/cancer-terms/def/peptide">Национальный институт рака США · Пептид</a>','<a href="https://www.cancer.gov/publications/dictionaries/cancer-terms/def/receptor">Национальный институт рака США · Рецептор</a>','<a href="https://www.fda.gov/patients/drug-development-process/step-2-preclinical-research">FDA · Доклинические исследования</a>'],
 ['Важно знать','Материалы носят справочный характер и не являются медицинской рекомендацией. Темы помогают найти исследования и не обозначают показания к применению.','Результаты лабораторных исследований нельзя автоматически переносить на человека. Вопросы о лечении и состоянии здоровья обсудите с врачом.']
];
const icons={
 search:'M17 17l5 5 M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',
 bookmark:'M5 3h14v19l-7-5-7 5z',menu:'M3 5h18M3 12h18M3 19h18',
 arrow:'M2 12h19m-7-7 7 7-7 7',back:'M22 12H3m7-7-7 7 7 7',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.5',
 book:'M2 4q6-2 10 1 4-3 10-1v16q-6-2-10 1-4-3-10-1zM12 5v16M7 9v2m10-2v2',
 shield:'M12 2q4 3 10 3-1 13-10 17Q3 18 2 5q6 0 10-3zM12 8v7m-3.5-3.5h7',
 layers:'M1 7l11-5 11 5-11 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 leaf:'M4 20Q1 4 21 3q0 17-17 17zm-2 3L15 9',
 flask:'M8 2h8m-6 0v8L3 21h18l-7-11V2M7 15h10'
};
const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
// Source rectangles for the supplied artwork, in original layout pixels.
const pieces={logo:[48,12,48,48],hero:[588,78,436,330],wide:[848,0,688,415],leaf:[32,674,126,167],bubbles:[373,674,98,167],helix:[682,674,106,167],molecule:[41,971,225,152],scope:[525,971,222,152],chain:[41,1141,225,152],dna:[525,1141,222,152]};
[117,280,442,597,756,923].forEach((x,i)=>pieces[i]=[x-24,471,48,50]);
function art(key){
 const [x,y,w,h]=pieces[key],wide=key==='wide';
 return `<span aria-hidden="true" class="art a${key}" style="--ratio:${w/h};aspect-ratio:${w}/${h}"><img alt="" src="${wide?'wide':'art'}.png" style="width:${100*(wide?1536:1024)/w}%;left:${-100*x/w}%;top:${-100*y/h}%"></span>`;
}
const goto=(url,text)=>`<a class="goto" href="#${url}">${text} ${icon('arrow')}</a>`;
const heading=(title,url,label)=>`<div class="heading"><h2>${title}</h2>${goto(url,label)}</div>`;
const search=()=>`<form role="search">${icon('search')}<input type="search" aria-label="Поиск по справочнику" placeholder="Найти пептид или тему…" autocomplete="off"></form>`;
const more='<span class="more">'+icon('arrow')+'</span>';
const categories=(count=8)=>'<div class="categories">'+topics.slice(0,count).map((t,i)=>`<a href="#topic/${i}">${i<6?art(i):icon(i===6?'layers':'flask')}<span>${t.replace(' и ','<br>и ')}</span></a>`).join('')+'</div>';
const pictures=['bubbles','leaf','helix','chain','molecule','helix','dna','scope'];
function illustration(p){
 if(!p.image) return art(pictures[p.topic]);
 return `<img class="illustration topic-${p.topic}" src="${p.image}" alt="" loading="lazy" decoding="async">`;
}
const featured={'bpc-157':'В лаборатории изучают, как клетки перемещаются при восстановлении тканей.','ghk-cu':'Комплекс меди и пептида. Исследуют его связь с белками кожи.','epithalon':'Короткий пептид для изучения старения клеток.'};
function card(p){
 return `<a class="card" href="#record/${p.id}"><span class="picture">${illustration(p)}</span><div><h3>${p.name}</h3><span class="tag">${['Кожа и молодость','Восстановление','Иммунитет','Нейробиология','Энергия','Долголетие','Эндокринология','Растворы'][p.topic]}</span><p>${featured[p.id]||p.brief}</p></div>${more}</a>`;
}
const cards=items=>'<div class="cards">'+items.map(card).join('')+'</div>';
const guides=()=>'<div class="guides">'+articles.map(([title,sub,img],i)=>`<a class="guide" href="#article/${i}"><span class="picture">${art(img)}</span><div><h3>${title}</h3><p>${sub}</p></div>${more}</a>`).join('')+'</div>';
const nav=[['home','Главная'],['catalog','Все вещества'],['topics','Все категории'],['guides','База знаний'],['saved','Закладки'],...info.map(([t],i)=>['info/'+i,t])];
document.querySelector('header').innerHTML=`<a class="brand" href="#home">${art('logo')}Справочный каталог</a><a href="#search" aria-label="Поиск">${icon('search')}</a><a href="#saved" aria-label="Закладки">${icon('bookmark')}</a><button aria-label="Меню" aria-expanded="false">${icon('menu')}</button><nav hidden>${nav.map(([url,t])=>`<a href="#${url}">${t}</a>`).join('')}</nav>`;
document.querySelector('footer').innerHTML=info.map(([t],i)=>`<a href="#info/${i}">${icon(['info','book','shield'][i])}<div><b>${t}</b><p>${['Информационный ресурс о пептидах и их свойствах','Научные публикации и открытые материалы',info[2][1].split(' Темы')[0]][i]}</p></div></a>`).join('');
const menu=document.querySelector('nav'),toggle=document.querySelector('header button');
function openMenu(open){menu.hidden=!open;toggle.setAttribute('aria-expanded',open)}
document.addEventListener('click',e=>openMenu(toggle.contains(e.target)&&menu.hidden));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){openMenu(false);toggle.focus()}});
function home(){
 return `<div class="hero">${art('hero')}${art('wide')}<h1>Пептиды простым языком</h1><p>Узнавайте, какие пептиды существуют, как они работают<br> и что о них известно из исследований.</p>${search()}<div class="chips"><a href="#article/0">${icon('leaf')}Понятные описания</a><a href="#catalog">${icon('layers')}Удобный каталог</a><a href="#guides">${icon('book')}Статьи и гайды</a></div></div>
 <div id="results"></div><div id="sections">
 ${heading('Подбор пептидов по цели','topics','Все категории')}${categories(6)}
 ${heading('Популярные пептиды','catalog','Перейти в каталог')}${cards(Object.keys(featured).map(id=>records.find(p=>p.id===id)))}
 ${heading('База знаний','guides','Все статьи')}<p class="intro">Разбираемся в пептидах, исследованиях и биологии простым языком.</p>${guides()}</div>`;
}
let saved=new Set();
try{saved=new Set(JSON.parse(localStorage.getItem('guide.saved')||'[]'))}catch{}
const normalize=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[\s-]/g,'');
const page=(title,body,url='home',label='Главная')=>`<div class="page"><a class="goto" href="#${url}">${icon('back')}${label}</a><h1>${title}</h1>${body}</div>`;
const text=paragraphs=>paragraphs.map(p=>'<p>'+p+'</p>').join('');
const find=id=>records.find(p=>p.id===id);
let previous='';
function render(){
 const route=location.hash.slice(1)||'home';
 const [part,id]=route.split('/');
 const p=find(id),a=articles[id],f=info[id];
 let html;
 if(part==='home')html=home();
 else if(['catalog','search'].includes(part))html=page(part==='search'?'Поиск':'Все вещества',search()+'<div class="controls"><select aria-label="Тема"><option value="">Все категории</option>'+topics.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')+'</select><button id="sort" aria-pressed="false">По алфавиту ↓</button></div><div id="results"></div>');
 else if(part==='topics')html=page('Все категории',categories());
 else if(part==='topic'&&Number.isInteger(+id)&&topics[id])html=page(topics[id],'<p class="note">Темы исследований не обозначают показания к применению.</p>'+cards(records.filter(r=>r.topic===+id)),'topics','Все категории');
 else if(part==='guides')html=page('База знаний',guides());
 else if(part==='article'&&Array.isArray(a))html=page(a[0],`<article>${art(a[2])}${text(a.slice(3))}${goto('info/1','Источники информации')}</article>`,'guides','База знаний');
 else if(part==='info'&&Array.isArray(f))html=page(f[0],'<article>'+text(f.slice(1))+'</article>');
 else if(part==='record'&&p)html=page(p.name,`<article>${illustration(p)}<a href="#topic/${p.topic}" class="tag">${topics[p.topic]}</a><p>${p.category}</p><p>${p.description}</p><button id="save"></button><p role="status"></p></article>`,'catalog','Все вещества');
 else if(part==='saved')html=page('Закладки',saved.size?cards(records.filter(r=>saved.has(r.id))):'<p>Здесь появятся записи, которые вы сохраните.</p>'+goto('catalog','Все вещества'));
 else html=page('Страница не найдена',goto('home','На главную'));
 main.innerHTML=html;
 document.title=main.querySelector('h1').textContent;
 const save=document.querySelector('#save');
 if(save){
  const update=()=>{save.innerHTML=icon('bookmark')+(saved.has(id)?'Удалить из закладок':'В закладки');save.setAttribute('aria-pressed',saved.has(id))};
  update();
  save.onclick=()=>{if(saved.has(id))saved.delete(id);else saved.add(id);update();
   try{localStorage.setItem('guide.saved',JSON.stringify([...saved]))}catch{save.nextElementSibling.textContent='Закладки доступны только до закрытия страницы.'}
  };
 }
 const input=main.querySelector('input');
 if(input){
  const results=document.querySelector('#results'),sections=document.querySelector('#sections');
  const select=main.querySelector('select'),sort=main.querySelector('#sort');
  const filter=()=>{
    const q=input.value.trim();
    if(sections)sections.hidden=!!q;
    if(!q&&sections){results.innerHTML='';return}
    const terms=q.split(/\s+/).map(normalize);
    const matches=records.filter(r=>(!select?.value||r.topic===+select.value)&&terms.every(t=>normalize([r.name,r.category,r.brief,r.description,topics[r.topic]].join('|')).includes(t)));
    if(sort?.getAttribute('aria-pressed')==='true')matches.reverse();
    results.innerHTML='<p role="status">'+(matches.length?'Найдено записей: '+matches.length:'Ничего не найдено. Попробуйте другое название или тему.')+'</p>'+cards(matches);
  };
  if(sort){
   select.onchange=filter;
   sort.onclick=()=>{
    const reverse=sort.getAttribute('aria-pressed')!=='true';
    sort.setAttribute('aria-pressed',reverse);
    sort.textContent=reverse?'По алфавиту ↑':'По алфавиту ↓';
    filter();
   };
  }
  input.oninput=filter;
  input.form.onsubmit=e=>{e.preventDefault();results.scrollIntoView()};
  filter();
 }
 if(previous)main.focus({preventScroll:true});
 window.scrollTo(0,0);
 if(part==='search')input.focus();
 previous=route;
}
window.addEventListener('hashchange',render);
render();


