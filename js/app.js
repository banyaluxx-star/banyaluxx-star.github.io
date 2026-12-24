{
const root=document.documentElement,$=id=>document.getElementById(id);
const L=()=>root.dataset.lang==='kz'?'kz':'ru';
const B=(r,k)=>`<span class="ru">${r}</span><span class="kz">${k}</span>`;

/* тарифы: цены только утверждённые владельцем; без цены — «по запросу» */
const T=[
 {f:'cab',img:'img/klass-zal2-s.webp',k:B('Кабинки № 1–3','№ 1–3 кабиналар'),h:B('Классическая кабинка','Классикалық кабина'),p:B('Своя парилка, стол для отдыха. До 6 / 8 / 6 гостей. 1\u00a0гость\u00a0— 2\u00a0000\u00a0₸ в час до 18:00 и 3\u00a0000\u00a0₸ после 18:00. Ребёнок 5–12\u00a0лет\u00a0— 1\u00a0000\u00a0₸ в час.','Өз бу бөлмесі, демалыс үстелі. 6 / 8 / 6 қонаққа дейін. 1\u00a0қонақ\u00a0— 18:00-ге дейін сағатына 2\u00a0000\u00a0₸, 18:00-ден кейін 3\u00a0000\u00a0₸. 5–12\u00a0жастағы бала\u00a0— сағатына 1\u00a0000\u00a0₸.'),d:B('без бассейна · цена от 2 гостей, от 2 часов','бассейнсіз · баға 2 қонақтан бастап, кемінде 2 сағат'),v:B('1\u00a0500\u00a0₸ / гость / час','1\u00a0500\u00a0₸ / қонақ / сағ')},
 {f:'cab',img:'img/vip-zal-s.webp',k:B('VIP · компания 4–10 гостей','VIP · 4–10 қонақтық компания'),h:B('VIP-кабинка с бассейном','Бассейні бар VIP кабина'),p:B('Бассейн с подсветкой, шезлонги, парилка, большой стол. 4 гостя — 8\u00a0000\u00a0₸ в час (2\u00a0000\u00a0₸ с человека), каждый следующий +1\u00a0500\u00a0₸, до 10 гостей. 1–2\u00a0гостя — 5\u00a0000\u00a0₸ в час.','Жарықтандырылған бассейн, шезлонгтар, бу бөлмесі, үлкен үстел. 4 қонақ — сағатына 8\u00a0000\u00a0₸ (адам басына 2\u00a0000\u00a0₸), әр келесі қонақ +1\u00a0500\u00a0₸, 10 қонаққа дейін. 1–2\u00a0қонақ — сағатына 5\u00a0000\u00a0₸.'),d:B('от 2 часов','кемінде 2 сағат'),v:B('8\u00a0000\u00a0₸ / час за 4 гостей','4 қонаққа 8\u00a0000\u00a0₸ / сағ')},
 {f:'cab',img:'img/vip-parilka-s.webp',k:B('Все кабинки','Барлық кабиналар'),h:B('Дети 5–12 лет','5–12 жастағы балалар'),p:B('Ребёнок отдыхает со взрослыми, в обычной кабинке или в VIP.','Бала ересектермен бірге демалады, кәдімгі кабинада немесе VIP-те.'),d:B('в час','сағатына'),v:'+1 000 ₸'},
 {f:'spa',k:B('Массаж','Массаж'),h:B('Классический массаж','Классикалық массаж'),p:B('Классический массаж.','Классикалық массаж.'),v:'10\u00a0000\u00a0₸'},
 {f:'spa',k:B('Массаж','Массаж'),h:B('Массаж спины','Арқа массажы'),p:B('Массаж спины.','Арқа массажы.'),v:'5\u00a0000\u00a0₸'},
 {f:'spa',k:B('Массаж','Массаж'),h:B('Точечный массаж','Нүктелі массаж'),p:B('Точечный массаж тела.','Денеге нүктелі массаж.'),v:'12\u00a0000\u00a0₸'},
 {f:'spa',k:B('Массаж','Массаж'),h:B('Силовой или микс массаж','Күшті немесе микс массаж'),p:B('Цена одинаковая за каждый вид.','Әр түрінің бағасы бірдей.'),v:'15\u00a0000\u00a0₸'},
 {f:'spa',k:B('Массаж','Массаж'),h:B('Массаж головы / шеи','Бас / мойын массажы'),p:B('Голова — 3\u00a0000\u00a0₸, шейно-воротниковая зона — 4\u00a0000\u00a0₸.','Бас — 3\u00a0000\u00a0₸, мойын-жаға аймағы — 4\u00a0000\u00a0₸.'),v:B('от 3\u00a0000\u00a0₸','3\u00a0000\u00a0₸-ден')},
 {f:'spa',k:B('Массаж','Массаж'),h:B('Вакуумные банки','Вакуумды банкалар'),p:B('Банки на спину.','Арқаға банкалар.'),v:'5\u00a0000\u00a0₸'},
 {f:'spa',k:B('Уход','Күтім'),h:B('Пилинг тела','Дене пилингі'),p:B('Взрослый. Детский — 3\u00a0000\u00a0₸.','Ересектерге. Балаларға — 3\u00a0000\u00a0₸.'),v:'7\u00a0000\u00a0₸'},
 {f:'spa',k:B('Уход','Күтім'),h:B('Пилинг + помывка','Пилинг + жуу'),p:B('Два ухода за один раз.','Бір келгенде екі түрлі күтім.'),v:'10\u00a0000\u00a0₸'},
 {f:'spa',k:B('Уход','Күтім'),h:B('Помывка','Жуу'),p:B('Взрослая. Детская — 2\u00a0000\u00a0₸.','Ересектерге. Балаларға — 2\u00a0000\u00a0₸.'),v:'5\u00a0000\u00a0₸'},
 {f:'spa',k:B('Уход','Күтім'),h:B('Скрабирование','Скрабтау'),p:B('Соль и кофе.','Тұз және кофе.'),v:'4\u00a0000\u00a0₸'},
 {f:'spa',k:B('Уход','Күтім'),h:B('Уход для лица','Бетке күтім'),p:B('3 этапа.','3 кезең.'),v:'5\u00a0000\u00a0₸'},
 {f:'spa',k:B('Уход','Күтім'),h:B('Чистка пяток / мытьё головы','Өкше тазалау / шаш жуу'),p:B('Чистка пяток — 3\u00a0000\u00a0₸, мытьё головы — 2\u00a0500\u00a0₸.','Өкше тазалау — 3\u00a0000\u00a0₸, шаш жуу — 2\u00a0500\u00a0₸.'),v:B('от 2\u00a0500\u00a0₸','2\u00a0500\u00a0₸-ден')},
 {f:'more',k:B('Кухня','Ас үй'),h:B('Еда в кабинку','Кабинаға тағам'),p:B('Супы и вторые блюда от 2\u00a0500\u00a0₸, салаты от 2\u00a0000\u00a0₸, шашлык от 1\u00a0000\u00a0₸ за шампур, шашлычные сеты на компанию от 8\u00a0000\u00a0₸. Заказ кухни — от 8\u00a0000\u00a0₸, закажите при бронировании.','Бірінші және екінші тағамдар 2\u00a0500\u00a0₸-ден, салаттар 2\u00a0000\u00a0₸-ден, кәуап бір шампуры 1\u00a0000\u00a0₸-ден, компанияға кәуап сеттері 8\u00a0000\u00a0₸-ден. Ас үйге тапсырыс — 8\u00a0000\u00a0₸-ден, брондау кезінде тапсырыс беріңіз.'),v:B('заказ от 8\u00a0000\u00a0₸','тапсырыс 8\u00a0000\u00a0₸-ден')},
 {f:'more',k:B('Принадлежности','Керек-жарақтар'),h:B('Аренда полотенец, халатов, тапочек','Сүлгі, халат, тәпішке жалға'),p:B('Полотенце, простыня, тапочки, шапка для парения — по 500\u00a0₸, халат — 1\u00a0000\u00a0₸. Дубовый веник — 3\u00a0000\u00a0₸.','Сүлгі, жайма, тәпішке, бу бөрігі — әрқайсысы 500\u00a0₸, халат — 1\u00a0000\u00a0₸. Емен сыпыртқы (веник) — 3\u00a0000\u00a0₸.'),v:B('от 500\u00a0₸','500\u00a0₸-ден')}];
const drawT=f=>{$('tcards').innerHTML=T.filter(t=>f==='all'||t.f===f).map(t=>`<article class="tc"><div class="b"><span class="k">${t.k}</span><h4>${t.h}</h4><p>${t.p}</p>
 <div class="f"><span>${t.d||''}</span>${t.q?`<b class="q">${B('цена у администратора','бағасы администраторда')}</b>`:`<b>${t.v}</b>`}</div></div></article>`).join('')};
$('chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 $('chips').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawT(b.dataset.f)});
drawT('cab');

/* заявка → WhatsApp 5302 */
const CABS=[{id:'1',n:B('№ 1','№ 1'),cap:6,t:{ru:'Кабинка №1',kz:'№1 кабина'}},{id:'2',n:B('№ 2','№ 2'),cap:8,t:{ru:'Кабинка №2',kz:'№2 кабина'}},
 {id:'3',n:B('№ 3','№ 3'),cap:6,t:{ru:'Кабинка №3',kz:'№3 кабина'}},{id:'4',n:'VIP',cap:10,vip:1,t:{ru:'VIP с бассейном',kz:'Бассейні бар VIP'}}];
const OPEN=600,LAST=1560,BUF=15; /* 10:00 … 02:00 последний старт (минуты рабочего дня), уборка 15 мин */
const st={cab:'1',dur:2,start:null,ad:4,ch:0};
let busy=null; /* {updated, busy:[{c,d,s,e}]} из CRM; имён и телефонов нет */
const pad=n=>String(n).padStart(2,'0'),hm=m=>pad(Math.floor(m/60)%24)+':'+pad(m%60);
const today=()=>{const d=new Date();if(d.getHours()<3)d.setDate(d.getDate()-1);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
$('fdate').min=today();$('fdate').value=today();let autoNext=false;
$('fcab').innerHTML=CABS.map(c=>`<button type="button" data-c="${c.id}" aria-pressed="${c.id===st.cab}">${c.n}<small>${B('до '+c.cap,c.cap+' дейін')}</small></button>`).join('');
$('fdur').innerHTML=[2,3,4,5].map(h=>`<button type="button" data-h="${h}" aria-pressed="${h===st.dur}">${h}</button>`).join('');
const USE_BUSY=false; /* запись в тестовом режиме: занятость не показываем */
const fresh=()=>USE_BUSY&&busy&&busy.updated&&(Date.now()-Date.parse(busy.updated))<10*36e5;
const taken=(s)=>{if(!fresh())return false;const d=$('fdate').value,e=s+st.dur*60;
 return busy.busy.some(b=>b.c===st.cab&&b.d===d&&s<b.e+BUF&&b.s<e+BUF)};
const nowMin=()=>{const d=new Date();let m=d.getHours()*60+d.getMinutes();if(m<180)m+=1440;return m};
const DR=()=>{const v=$('fdate').value.slice(5);return v==='12-31'?{o:600,c:1380,m:3,ny:1}:v==='01-01'?{o:840,c:1620,m:2}:{o:600,c:1620,m:2}};
const drawSlots=()=>{if($('fdate').value===today()&&!hasSlots()){nextDay();autoNext=true;st.start=null}
 $('fhint').innerHTML=autoNext&&$('fdate').value!==today()?B('На сегодня время уже закончилось — показываем завтра.','Бүгінге уақыт бітті — ертеңгі күн көрсетілді.'):'';const isToday=$('fdate').value===today();let h='';const R=DR();
 if(st.dur<R.m)st.dur=R.m;$('fdur').querySelectorAll('button').forEach(b=>{b.disabled=+b.dataset.h<R.m;b.setAttribute('aria-pressed',+b.dataset.h===st.dur)});
 for(let s=R.o;s+st.dur*60<=R.c;s+=30){const past=isToday&&s<nowMin()+30,dis=past||taken(s);if(past){continue}
  h+=`<button type="button" data-s="${s}" aria-pressed="${s===st.start}" ${dis?'disabled':''}>${hm(s)}</button>`}
 $('fslots').innerHTML=h||'<p style="grid-column:1/-1;margin:0;font-size:14px"><span class="ru">На этот день время закончилось, выберите другой день.</span><span class="kz">Бұл күнге уақыт бітті, басқа күнді таңдаңыз.</span></p>';
 if(st.start!==null&&!$('fslots').querySelector(`[data-s="${st.start}"]:not(:disabled)`))st.start=null;
 $('avail').innerHTML=fresh()?B('Показано только свободное время. Бронь подтвердит администратор после предоплаты.','Тек бос уақыт көрсетілген. Брондауды алдын ала төлемнен кейін администратор растайды.')
  :B('Выберите желаемое время — администратор ответит в WhatsApp, свободно ли оно, и подтвердит бронь.','Қалаған уақытты таңдаңыз — администратор WhatsApp-та бос па, жоқ па, жауап беріп, брондауды растайды.')};
const cab=()=>CABS.find(c=>c.id===st.cab);
/* один гость в обычной кабинке: 2 000 ₸ в час до 18:00, 3 000 ₸ после (прайс ROSTA); считаем по получасу */
const solo=()=>{let t=0;for(let m=st.start;m<st.start+st.dur*60;m+=30)t+=m<1080?1000:1500;return t};
const calc=()=>{const c=cab();let tot,note='';
 if(c.vip)tot=(5000+Math.max(0,st.ad-2)*1500+st.ch*1000)*st.dur;
 else if(st.ad>1)tot=(st.ad*1500+st.ch*1000)*st.dur;
 else if(st.ch){$('ftot').textContent='—';$('fnote').innerHTML=B('Сумму для одного взрослого с детьми назовёт администратор.','Балалары бар бір ересекке соманы администратор айтады.');return null}
 else{note=B('Один гость: 2\u00a0000\u00a0₸ в час до 18:00, 3\u00a0000\u00a0₸ после 18:00.','Бір қонақ: 18:00-ге дейін сағатына 2\u00a0000\u00a0₸, 18:00-ден кейін 3\u00a0000\u00a0₸.');
  if(st.start===null){$('ftot').textContent='—';$('fnote').innerHTML=note+' '+B('Выберите время, и мы посчитаем сумму.','Уақытты таңдаңыз, соманы есептейміз.');return null}
  tot=solo()}
 $('ftot').textContent=tot.toLocaleString('ru-RU').replace(/\u00a0/g,' ')+' ₸';
 const R=DR(),base=c.vip?5000:3000,pre=R.ny?Math.min(base,Math.floor(tot*.3/100)*100):base,ps=pre.toLocaleString('ru-RU').replace(/\u00a0/g,' ');
 $('fnote').innerHTML=(note?note+' ':'')+B(`Предоплата ${ps} ₸ по Kaspi QR.`,`Алдын ала төлем ${ps} ₸, Kaspi QR арқылы.`)+(R.ny?' '+B('31 декабря работаем до 23:00, минимум 3 часа, предоплата не возвращается.','31 желтоқсанда 23:00-ге дейін жұмыс істейміз, кемінде 3 сағат, алдын ала төлем қайтарылмайды.'):'');return tot};
const hasSlots=()=>{const R=DR();if($('fdate').value!==today())return true;return R.c-st.dur*60>=nowMin()+30};
const nextDay=()=>{const [y,m,d]=$('fdate').value.split('-').map(Number),t=new Date(y,m-1,d+1);$('fdate').value=t.getFullYear()+'-'+pad(t.getMonth()+1)+'-'+pad(t.getDate())};
const fitCab=()=>{const n=st.ad+(cab().vip?0:st.ch);$('fcab').querySelectorAll('button').forEach(b=>{const c=CABS.find(x=>x.id===b.dataset.c);b.disabled=c.cap<st.ad+(c.vip?0:st.ch)});
 if(cab().cap<n){const c=CABS.filter(x=>x.cap>=st.ad+(x.vip?0:st.ch)).sort((a,b)=>a.cap-b.cap)[0];if(c){st.cab=c.id;$('fcab').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.c===c.id))}}};
const draw=()=>{fitCab();['ad','ch'].forEach(k=>$('f'+k).textContent=st[k]);drawSlots();calc()};
$('fcab').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st.cab=b.dataset.c;
 $('fcab').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));st.ad=Math.min(st.ad,cab().cap);if(!cab().vip)st.ch=Math.min(st.ch,cab().cap-st.ad);draw()});
$('fdur').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st.dur=+b.dataset.h;
 $('fdur').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
$('fslots').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;st.start=+b.dataset.s;
 $('fslots').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('ferr').textContent='';calc()});
$('fdate').addEventListener('change',()=>{autoNext=false;if($('fdate').value<today())$('fdate').value=today();draw()});
document.querySelectorAll('.step button').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.n,c=cab();
 let v=st[k]+ +b.dataset.d;const other=k==='ad'?st.ch:st.ad;v=Math.max(k==='ad'?1:0,Math.min(v,k==='ad'?10-other:(c.vip?10:c.cap)-other));st[k]=v;draw()}));
document.querySelectorAll('[data-pick]').forEach(a=>a.addEventListener('click',()=>{const b=$('fcab').querySelector(`[data-c="${a.dataset.pick}"]`);b&&b.click()}));
$('bform').addEventListener('submit',e=>{e.preventDefault();
 if(!$('fdate').value){$('ferr').innerHTML=B('Выберите дату.','Күнді таңдаңыз.');return}
 drawSlots();if(st.start===null){$('ferr').innerHTML=B('Выберите время начала.','Басталу уақытын таңдаңыз.');return}
 const l=L(),c=cab(),[y,m,d]=$('fdate').value.split('-'),tot=calc(),nm=$('fname').value.trim().slice(0,40);
 const nd=new Date(+y,+m-1,+d+1),nt=st.start>=1440||st.start+st.dur*60>1440?(l==='kz'?` (түнгі уақыт: ${d}.${m} → ${pad(nd.getDate())}.${pad(nd.getMonth()+1)})`:` (ночь с ${d}.${m} на ${pad(nd.getDate())}.${pad(nd.getMonth()+1)})`):'';
 const t=l==='kz'
  ?`Сәлеметсіз бе! Сайттан брондауға өтінім:\n• ${c.t.kz}\n• Күні: ${d}.${m}.${y}\n• Уақыты: ${hm(st.start)}–${hm(st.start+st.dur*60)} (${st.dur} сағ)${nt}\n• Қонақтар: ${st.ad} ересек${st.ch?`, ${st.ch} бала (5–12 жас)`:''}${tot?`\n• Алдын ала есеп: ${tot.toLocaleString('ru-RU')} ₸`:''}${nm?`\n• Атым: ${nm}`:''}\nБос па?`
  :`Здравствуйте! Заявка с сайта:\n• ${c.t.ru}\n• Дата: ${d}.${m}.${y}\n• Время: ${hm(st.start)}–${hm(st.start+st.dur*60)} (${st.dur} ч)${nt}\n• Гостей: ${st.ad} взр.${st.ch?`, ${st.ch} дет. (5–12 лет)`:''}${tot?`\n• Предварительно: ${tot.toLocaleString('ru-RU')} ₸`:''}${nm?`\n• Имя: ${nm}`:''}\nСвободно?`;
 location.href='https://wa.me/77755555302?text='+encodeURIComponent(t.replace(/\u00a0/g,' '))});
fetch('busy.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&Array.isArray(j.busy)){busy=j;draw()}}).catch(()=>{});

const setLang=l=>{root.dataset.lang=l;document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a=>{a.href='https://wa.me/77755555302?text='+(l==='kz'?'%D0%A1%D3%99%D0%BB%D0%B5%D0%BC%D0%B5%D1%82%D1%81%D1%96%D0%B7%20%D0%B1%D0%B5%21%20%D0%A1%D0%B0%D0%B9%D1%82%D1%82%D0%B0%D0%BD%20%D0%B6%D0%B0%D0%B7%D1%8B%D0%BF%20%D0%BE%D1%82%D1%8B%D1%80%D0%BC%D1%8B%D0%BD%2C%20%D0%BA%D0%B0%D0%B1%D0%B8%D0%BD%D0%B0%20%D0%B1%D1%80%D0%BE%D0%BD%D0%B4%D0%B0%D2%93%D1%8B%D0%BC%20%D0%BA%D0%B5%D0%BB%D0%B5%D0%B4%D1%96.':'%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%21%20%D0%9F%D0%B8%D1%88%D1%83%20%D1%81%20%D1%81%D0%B0%D0%B9%D1%82%D0%B0%2C%20%D1%85%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%B1%D1%80%D0%BE%D0%BD%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D1%82%D1%8C%20%D0%BA%D0%B0%D0%B1%D0%B8%D0%BD%D0%BA%D1%83.')});root.lang=l==='kz'?'kk':'ru';
 document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
 try{localStorage.setItem('lang',l)}catch(e){}};
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.l)));
let saved='ru';try{saved=localStorage.getItem('lang')||'ru'}catch(e){}
setLang(saved==='kz'?'kz':'ru');draw();

/* шапка, меню, фото */
const nv=$('nv');addEventListener('scroll',()=>nv.classList.toggle('fix',scrollY>130),{passive:true});
const lb=$('lb');document.querySelectorAll('[data-lb]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();lb.querySelector('img').src=a.getAttribute('href');lb.showModal()}));
lb.addEventListener('click',()=>lb.close());
const sticky=$('sticky');if(sticky){const u=()=>sticky.classList.toggle('off',scrollY<innerHeight*.5);addEventListener('scroll',u,{passive:true});u()}
const pl=$('pills');const secs=[...pl.querySelectorAll('a')].map(a=>document.querySelector(a.getAttribute('href')));
addEventListener('scroll',()=>{let k=-1;secs.forEach((s,i)=>{if(s&&s.getBoundingClientRect().top<160)k=i});pl.querySelectorAll('a').forEach((a,i)=>a.classList.toggle('on',i===k))},{passive:true});

/* квиз: какая кабинка подойдёт */
}
