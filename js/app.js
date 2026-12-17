(function(){
'use strict';
/* ---------- data ---------- */
const ICONS={
  asbob:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L3 17.7 6.3 21l6.3-6.3a4 4 0 0 0 5.1-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
  foto:'<rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8 7l1.5-2h5L16 7"/>',
  sport:'<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-8h5l3 8M10 8H8M12 16l3-8"/>',
  qurilish:'<path d="M7 3v18M17 3v18M7 7h10M7 12h10M7 17h10"/>',
  maishiy:'<path d="M3 11l9-7 9 7v9H3z"/><path d="M10 20v-6h4v6"/>',
  elektron:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  bayram:'<path d="M4 20l5-14 9 9z"/><path d="M14 4v2M19 9h2M17 5l1-1"/>'
};
const CATS=[{id:'asbob',n:'Asboblar',h:170},{id:'foto',n:'Foto va video',h:265},{id:'sport',n:'Sport',h:25},{id:'qurilish',n:'Qurilish',h:45},{id:'maishiy',n:'Maishiy',h:330},{id:'elektron',n:'Elektronika',h:210},{id:'bayram',n:'Bayram',h:350}];
const REGIONS=['Toshkent','Samarqand','Buxoro','Andijon','Namangan','Farg‘ona'];
const cat=id=>CATS.find(c=>c.id===id)||CATS[0];
const iso=d=>d.toISOString().slice(0,10);
const addDays=(n)=>{const d=new Date();d.setDate(d.getDate()+n);return iso(d)};
const L=(id,title,c,region,price,owner,desc,rt)=>({id,title,cat:c,region,price,owner,desc,status:'faol',avFrom:addDays(0),avTo:addDays(90),photo:'',
  reviews:rt.map(r=>({by:r[0],s:r[1],t:r[2]}))});
const state={
  user:null,tab:'renter',atab:'ads',q:'',cat:'',region:'',maxp:300000,sort:'new',current:null,revFor:null,seq:100,
  listings:[
    L(1,'Bosch perforator 800 Vt','asbob','Toshkent',35000,'Siz','Beton va g‘isht uchun, 3 ta burg‘i bilan. Chilonzor metrosi yonidan olib ketiladi.',[['Anvar',5,'Toza va ishlaydigan holatda berdi.']]),
    L(2,'Canon EOS 90D kamera','foto','Samarqand',120000,'Dilnoza','18-135 mm obyektiv, 2 ta batareya, 64 GB karta. To‘y va sayohat uchun.',[['Jasur',5,'Rasmlar a’lo chiqdi.'],['Madina',4,'Batareya tezroq tugadi, qolgani yaxshi.']]),
    L(3,'Tog‘ velosipedi 27.5"','sport','Toshkent',50000,'Bobur','21 tezlikli, dubulg‘a bilan. Yangi shinalar.',[['Sardor',5,'Juda qulay.']]),
    L(4,'Alyumin narvon 6 metr','qurilish','Andijon',25000,'Rustam','Ikki bo‘limli, 6 metrgacha cho‘ziladi. Ta’mir uchun.',[]),
    L(5,'Epson proyektor Full HD','elektron','Buxoro',90000,'Gulnora','HDMI kabel va ekran bilan. Taqdimot va kino kechasi uchun.',[['Aziz',4,'Yorug‘ xonada xiralashadi.']]),
    L(6,'Bug‘li tozalagich Karcher','maishiy','Namangan',60000,'Otabek','Gilam va divan uchun. Kimyoviy vosita ham bor.',[['Lola',5,'Divan yangidek bo‘ldi.']]),
    L(7,'Shamol generatori 3 kVt','qurilish','Farg‘ona',150000,'Shohruh','Benzinli, 3 kVt. Bog‘ va to‘ylar uchun.',[]),
    L(8,'Palatka 4 kishilik','sport','Samarqand',40000,'Nigora','Suv o‘tkazmaydi, tez yig‘iladi. Qopi va qoziqlari bilan.',[['Eldor',5,'Yomg‘irda ham quruq.']]),
    L(9,'Karaoke tizimi 2 mikrofon','bayram','Toshkent',110000,'Kamola','Kolonka va 2 simsiz mikrofon. Tug‘ilgan kun uchun.',[['Dilshod',4,'Ovozi baland, hamma xursand.']]),
    L(10,'DJI Mini 3 dron','foto','Toshkent',200000,'Timur','4K video, 3 ta batareya. Birinchi uchishda yordam beraman.',[['Sherzod',5,'Zo‘r kadrlar.']]),
    L(11,'Akkumulyatorli otvyortka','asbob','Buxoro',20000,'Farrux','18V, 2 ta batareya va bitlar to‘plami.',[['Aziza',5,'Hamma narsa joyida.']]),
    L(12,'Yoga va trening to‘plami','sport','Andijon',15000,'Zilola','Gilamcha, gantellar, rezina lenta.',[])
  ],
  orders:[
    {id:1,item:2,renter:'Siz',owner:'Dilnoza',from:addDays(-2),to:addDays(0),status:'topshirilgan',reviewed:false},
    {id:2,item:1,renter:'Dilshod',owner:'Siz',from:addDays(1),to:addDays(3),status:'kutilmoqda',reviewed:false}
  ],
  chats:{},
  complaints:[{id:1,item:7,by:'Aziz',t:'E’londagi rasm boshqa buyumniki ko‘rinadi.',open:true},{id:2,item:4,by:'Madina',t:'Narx sahifada boshqacha yozilgan.',open:true}],
  users:[{n:'Dilnoza',t:'+998 90 111 22 33',blocked:false},{n:'Bobur',t:'+998 91 222 33 44',blocked:false},{n:'Rustam',t:'+998 93 333 44 55',blocked:false},{n:'Gulnora',t:'+998 94 444 55 66',blocked:false},{n:'Dilshod',t:'+998 97 555 66 77',blocked:false}]
};
const STAT=['kutilmoqda','tasdiqlangan','topshirilgan','qaytarilgan','yakunlangan'];
const STAT_N={kutilmoqda:'Kutilmoqda',tasdiqlangan:'Tasdiqlangan',topshirilgan:'Topshirilgan',qaytarilgan:'Qaytarilgan',yakunlangan:'Yakunlangan',rad:'Rad etilgan'};

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' so‘m';
const item=id=>state.listings.find(x=>x.id===id);
const rating=l=>l.reviews.length?(l.reviews.reduce((a,r)=>a+r.s,0)/l.reviews.length):0;
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}
const me=()=>state.user?state.user.n:'Siz';
function tile(l,cls){
  const c=cat(l.cat);
  const st=l.photo?`style="--h:${c.h};background-image:url('${l.photo}')"`:`style="--h:${c.h}"`;
  return `<div class="tile ${cls||''}" ${st}>${l.photo?'':`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[l.cat]}</svg>`}</div>`;
}
function daysBetween(a,b){return Math.round((new Date(b)-new Date(a))/864e5)+1}
function open(id){$(id).classList.add('on')}
function closeAll(){$$('.ov').forEach(o=>o.classList.remove('on'))}

/* ---------- filters / grid ---------- */
function fillSelects(){
  const opt=(arr,first)=>(first?`<option value="">${first}</option>`:'')+arr.map(r=>`<option>${r}</option>`).join('');
  $('#hr').innerHTML=opt(REGIONS,'Barcha hududlar');$('#fr').innerHTML=opt(REGIONS,'Barcha hududlar');
  $('#nr').innerHTML=opt(REGIONS);
  $('#nc').innerHTML=CATS.map(c=>`<option value="${c.id}">${c.n}</option>`).join('');
  $('#chips').innerHTML=`<button class="chip" data-cat="" aria-pressed="true">Hammasi</button>`+CATS.map(c=>`<button class="chip" data-cat="${c.id}" aria-pressed="false">${c.n}</button>`).join('');
}
function filtered(){
  let r=state.listings.filter(l=>l.status==='faol'
    &&(!state.cat||l.cat===state.cat)&&(!state.region||l.region===state.region)&&l.price<=state.maxp
    &&(!state.q||l.title.toLowerCase().includes(state.q.toLowerCase())));
  const s=state.sort;
  if(s==='cheap')r.sort((a,b)=>a.price-b.price);
  else if(s==='exp')r.sort((a,b)=>b.price-a.price);
  else if(s==='rate')r.sort((a,b)=>rating(b)-rating(a));
  else r.sort((a,b)=>b.id-a.id);
  return r;
}
function renderGrid(){
  const r=filtered();
  $('#count').textContent=r.length+' ta buyum topildi';
  $('#fpv').textContent=state.maxp>=300000?'cheklovsiz':money(state.maxp);
  $('#grid').innerHTML=r.length?r.map(l=>{const rt=rating(l);return `<button class="card" data-open="${l.id}">${tile(l)}
    <div class="body"><h3>${esc(l.title)}</h3>
    <div class="meta"><span>${l.region}</span><span>${cat(l.cat).n}</span></div>
    <div class="meta" style="justify-content:space-between"><span class="price num">${money(l.price)} <small>/ kun</small></span>
    <span class="star">${rt?'★ '+rt.toFixed(1):'Yangi'}</span></div></div></button>`}).join('')
    :`<div class="empty" style="grid-column:1/-1">Bu filtrlar bo‘yicha buyum topilmadi. Filtrlarni tozalab ko‘ring.</div>`;
  $('#s1').textContent=state.listings.filter(l=>l.status==='faol').length;
}
function renderStack(){
  const pick=[state.listings[0],state.listings[1],state.listings[2]];
  $('#stack').innerHTML=pick.map(l=>`<div class="c">${tile(l,'ic')}<div><b>${esc(l.title.split(' ').slice(0,2).join(' '))}</b><small>${l.region}</small></div><span class="p num">${money(l.price)}</span></div>`).join('');
  $$('#stack .tile').forEach(t=>t.classList.add('ic'));
}

/* ---------- item modal ---------- */
function openItem(id){
  const l=item(id);state.current=id;
  const c=cat(l.cat),rt=rating(l);
  const msgs=state.chats[id]||(state.chats[id]=[{me:false,t:`Salom! ${l.title} bo‘yicha savolingiz bo‘lsa yozing.`}]);
  $('#mItem').innerHTML=`<button class="x" data-close aria-label="Yopish">×</button>
  <div class="det">${tile(l)}
    <div class="in">
      <span class="badge">${c.n}</span>
      <h2>${esc(l.title)}</h2>
      <div class="meta"><span>${l.region}</span><span>Egasi: ${esc(l.owner)}</span><span class="star">${rt?'★ '+rt.toFixed(1)+' ('+l.reviews.length+')':'Hali baho yo‘q'}</span></div>
      <p>${esc(l.desc)}</p>
      <p class="note">Mavjud: ${l.avFrom} dan ${l.avTo} gacha</p>
      <p class="price num" style="font-size:22px">${money(l.price)} <small>/ kun</small></p>
      <button class="btn ghost sm" data-report="${l.id}" style="justify-self:start">Shikoyat qilish</button>
    </div></div>
  <div class="sub2">
    <div class="book">
      <h3 style="font-size:16px;font-family:var(--f-body)">Ijara so‘rovi</h3>
      <div class="two"><div class="field"><label for="bf">Dan</label><input id="bf" type="date" min="${l.avFrom}" max="${l.avTo}" value="${addDays(1)}"></div>
      <div class="field"><label for="bt">Gacha</label><input id="bt" type="date" min="${l.avFrom}" max="${l.avTo}" value="${addDays(2)}"></div></div>
      <div class="calc" id="bsum"></div>
      <button class="btn" id="bsend">So‘rov yuborish</button>
      <p class="note">To‘lov va depozit keyingi versiyada. Hozircha kelishuv egasi bilan.</p>
    </div>
    <div>
      <h3 style="font-size:16px;font-family:var(--f-body);margin-bottom:8px">Egasi bilan chat</h3>
      <div class="chat"><div class="msgs" id="msgs">${msgs.map(m=>`<div class="m ${m.me?'me':''}">${esc(m.t)}</div>`).join('')}</div>
      <form class="cin" id="cform"><input id="cin" placeholder="Xabar yozing" aria-label="Xabar" autocomplete="off"><button class="btn sm" type="submit">Yuborish</button></form></div>
    </div>
  </div>
  <div style="padding:0 22px 22px"><h3 style="font-size:16px;font-family:var(--f-body)">Sharhlar (${l.reviews.length})</h3>
    <div class="rev">${l.reviews.length?l.reviews.map(r=>`<div><b>${esc(r.by)} · ${'★'.repeat(r.s)}</b><br>${esc(r.t)}</div>`).join(''):'<p class="note">Hali sharh yo‘q.</p>'}</div></div>`;
  open('#ovItem');updateSum();
  const m=$('#msgs');m.scrollTop=m.scrollHeight;
}
function updateSum(){
  const l=item(state.current);if(!l)return;
  const f=$('#bf').value,t=$('#bt').value;
  const box=$('#bsum');
  if(!f||!t||t<f){box.innerHTML='<p class="note">Sanalarni to‘g‘ri tanlang.</p>';$('#bsend').disabled=true;return}
  const d=daysBetween(f,t),sum=d*l.price;
  box.innerHTML=`<div class="row"><span>${d} kun × ${money(l.price)}</span><b class="num">${money(sum)}</b></div>
   <div class="row"><span>Platforma komissiyasi (10%)</span><span class="num">${money(sum*.1)}</span></div>
   <div class="row t"><span>Egasiga qoladi</span><span class="num">${money(sum*.9)}</span></div>`;
  $('#bsend').disabled=false;
}

/* ---------- views ---------- */
function route(){
  let h=(location.hash||'#bosh').slice(1);
  const map={bosh:'bosh',buyumlar:'bosh',joylash:'joylash',buyurtmalar:'buyurtmalar',admin:'admin'};
  const v=map[h]||'bosh';
  $$('.view').forEach(e=>e.classList.toggle('on',e.id==='v-'+v));
  $$('#nav a').forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==='#'+h||(h===''&&a.dataset.v==='bosh'&&a.getAttribute('href')==='#bosh')?'page':'false'));
  if(v==='buyurtmalar')renderOrders();
  if(v==='admin')renderAdmin();
  if(v==='joylash'){renderPrev()}
  if(h==='buyumlar')setTimeout(()=>$('#buyumlar').scrollIntoView({behavior:'smooth'}),30);
  else if(v==='bosh')window.scrollTo(0,0);
}
function renderPrev(photo){
  const c=cat($('#nc').value);
  const p=$('#prev');p.style.setProperty('--h',c.h);
  p.style.backgroundImage=photo?`url('${photo}')`:'none';
  p.innerHTML=photo?'':`<svg class="ico" viewBox="0 0 24 24">${ICONS[$('#nc').value]}</svg>`;
}

/* orders */
function renderOrders(){
  const mine=state.tab==='renter'?state.orders.filter(o=>o.renter===me()):state.orders.filter(o=>o.owner===me());
  $('#orders').innerHTML=mine.length?mine.slice().reverse().map(o=>{
    const l=item(o.item);if(!l)return'';
    const idx=STAT.indexOf(o.status);
    const days=daysBetween(o.from,o.to),sum=days*l.price;
    const bc=o.status==='rad'?'b':o.status==='yakunlangan'?'o':o.status==='kutilmoqda'?'w':'';
    let acts='';
    if(state.tab==='owner'){
      if(o.status==='kutilmoqda')acts=`<button class="btn sm" data-o="${o.id}" data-s="tasdiqlangan">Tasdiqlash</button><button class="btn ghost sm" data-o="${o.id}" data-s="rad">Rad etish</button>`;
      if(o.status==='tasdiqlangan')acts=`<button class="btn sm" data-o="${o.id}" data-s="topshirilgan">Buyumni topshirdim</button>`;
      if(o.status==='qaytarilgan')acts=`<button class="btn sm" data-o="${o.id}" data-s="yakunlangan">Qaytarilganini qabul qildim</button>`;
    }else{
      if(o.status==='topshirilgan')acts=`<button class="btn sm" data-o="${o.id}" data-s="qaytarilgan">Buyumni qaytardim</button>`;
      if(o.status==='yakunlangan'&&!o.reviewed)acts=`<button class="btn alt sm" data-rev="${o.id}">Sharh qoldirish</button>`;
    }
    return `<div class="order">${tile(l)}
      <div style="min-width:0"><h3 style="font-family:var(--f-body);font-size:16px">${esc(l.title)}</h3>
      <div class="meta"><span class="badge ${bc}">${STAT_N[o.status]}</span><span class="num">${o.from} — ${o.to}</span><span>${state.tab==='owner'?'Ijarachi: '+esc(o.renter):'Egasi: '+esc(o.owner)}</span><span class="num">${money(sum)}</span></div>
      <div class="prog">${STAT.map((_,i)=>`<i class="${o.status!=='rad'&&i<=idx?'d':''}"></i>`).join('')}</div></div>
      <div class="oact">${acts}</div></div>`}).join('')
    :`<div class="empty">Bu yerda hali buyurtma yo‘q. Bosh sahifadan buyum tanlab so‘rov yuboring.</div>`;
  $$('.tab[data-t]').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===state.tab));
}

/* admin */
function renderAdmin(){
  const comm=state.orders.filter(o=>o.status==='yakunlangan').reduce((a,o)=>a+daysBetween(o.from,o.to)*(item(o.item)||{price:0}).price*.1,0);
  $('#kpis').innerHTML=[[state.users.length+1,'foydalanuvchi'],[state.listings.filter(l=>l.status==='faol').length,'faol e’lon'],[state.orders.length,'buyurtma'],[money(comm),'komissiya (yakunlangan)']].map(k=>`<div class="kpi"><b>${k[0]}</b><span>${k[1]}</span></div>`).join('');
  $$('.tab[data-a]').forEach(b=>b.setAttribute('aria-selected',b.dataset.a===state.atab));
  let h='';
  if(state.atab==='ads')h=`<thead><tr><th>Buyum</th><th>Egasi</th><th>Narx</th><th>Holat</th><th></th></tr></thead><tbody>`+state.listings.map(l=>`<tr><td>${esc(l.title)}</td><td>${esc(l.owner)}</td><td class="num">${money(l.price)}</td><td><span class="badge ${l.status==='faol'?'o':'w'}">${l.status==='faol'?'Faol':'Yashirilgan'}</span></td><td style="white-space:nowrap"><button class="btn ghost sm" data-hide="${l.id}">${l.status==='faol'?'Yashirish':'Faollashtirish'}</button> <button class="btn bad sm" data-del="${l.id}">O‘chirish</button></td></tr>`).join('')+'</tbody>';
  if(state.atab==='rep')h=`<thead><tr><th>Buyum</th><th>Kim yozdi</th><th>Shikoyat</th><th></th></tr></thead><tbody>`+(state.complaints.length?state.complaints.map(c=>`<tr><td>${esc((item(c.item)||{title:'(o‘chirilgan)'}).title)}</td><td>${esc(c.by)}</td><td>${esc(c.t)}</td><td>${c.open?`<button class="btn sm" data-res="${c.id}">Hal qilindi</button>`:'<span class="badge o">Yopilgan</span>'}</td></tr>`).join(''):'<tr><td colspan="4">Shikoyat yo‘q.</td></tr>')+'</tbody>';
  if(state.atab==='usr')h=`<thead><tr><th>Ism</th><th>Telefon</th><th>Holat</th><th></th></tr></thead><tbody>`+state.users.map((u,i)=>`<tr><td>${esc(u.n)}</td><td class="num">${esc(u.t)}</td><td><span class="badge ${u.blocked?'b':'o'}">${u.blocked?'Bloklangan':'Faol'}</span></td><td><button class="btn ghost sm" data-blk="${i}">${u.blocked?'Blokdan chiqarish':'Bloklash'}</button></td></tr>`).join('')+'</tbody>';
  $('#atable').innerHTML=h;
}

/* ---------- events ---------- */
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-open],[data-close],[data-cat],[data-o],[data-rev],[data-t],[data-a],[data-hide],[data-del],[data-res],[data-blk],[data-report],#bsend,#reset,#authBtn,#addBtn');
  if(!t){if(e.target.classList.contains('ov'))closeAll();return}
  if(t.dataset.open){openItem(+t.dataset.open)}
  else if('close' in t.dataset){closeAll()}
  else if(t.dataset.cat!==undefined&&t.classList.contains('chip')){state.cat=t.dataset.cat;$$('.chip').forEach(c=>c.setAttribute('aria-pressed',c===t));renderGrid()}
  else if(t.dataset.o){const o=state.orders.find(x=>x.id==t.dataset.o);o.status=t.dataset.s;toast('Holat: '+STAT_N[o.status]);renderOrders()}
  else if(t.dataset.rev){state.revFor=+t.dataset.rev;open('#ovRev')}
  else if(t.dataset.t){state.tab=t.dataset.t;renderOrders()}
  else if(t.dataset.a){state.atab=t.dataset.a;renderAdmin()}
  else if(t.dataset.hide){const l=item(+t.dataset.hide);l.status=l.status==='faol'?'yashirin':'faol';renderAdmin();renderGrid()}
  else if(t.dataset.del){state.listings=state.listings.filter(l=>l.id!=t.dataset.del);renderAdmin();renderGrid();renderStack();toast('E’lon o‘chirildi')}
  else if(t.dataset.res){state.complaints.find(c=>c.id==t.dataset.res).open=false;renderAdmin()}
  else if(t.dataset.blk){const u=state.users[+t.dataset.blk];u.blocked=!u.blocked;renderAdmin()}
  else if(t.dataset.report){state.complaints.push({id:++state.seq,item:+t.dataset.report,by:me(),t:'Foydalanuvchi shikoyati (tafsilot keyin).',open:true});toast('Shikoyat adminga yuborildi')}
  else if(t.id==='bsend'){
    const l=item(state.current);
    state.orders.push({id:++state.seq,item:l.id,renter:me(),owner:l.owner,from:$('#bf').value,to:$('#bt').value,status:'kutilmoqda',reviewed:false});
    closeAll();toast('So‘rov yuborildi. Buyurtmalarim bo‘limida kuzating.');
  }
  else if(t.id==='reset'){Object.assign(state,{q:'',cat:'',region:'',maxp:300000});$('#fq').value='';$('#fr').value='';$('#fp').value=300000;$$('.chip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.cat===''));renderGrid()}
  else if(t.id==='authBtn'){if(state.user){state.user=null;paintUser()}else open('#ovAuth')}
  else if(t.id==='addBtn'){location.hash='#joylash'}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
document.addEventListener('input',e=>{
  const id=e.target.id;
  if(id==='fq'){state.q=e.target.value;renderGrid()}
  if(id==='fp'){state.maxp=+e.target.value;renderGrid()}
  if(id==='cp'){const v=+e.target.value||0;$('#c1').textContent=money(v);$('#c2').textContent=money(v*.1);$('#c3').textContent=money(v*.9)}
  if(id==='bf'||id==='bt')updateSum();
});
document.addEventListener('change',e=>{
  const id=e.target.id;
  if(id==='fr'){state.region=e.target.value;renderGrid()}
  if(id==='sort'){state.sort=e.target.value;renderGrid()}
  if(id==='nc')renderPrev(window._photo);
  if(id==='nph'){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{window._photo=r.result;renderPrev(r.result)};r.readAsDataURL(f)}
});
document.addEventListener('submit',e=>{
  e.preventDefault();const id=e.target.id;
  if(id==='heroSearch'){state.q=$('#hq').value;state.region=$('#hr').value;$('#fq').value=state.q;$('#fr').value=state.region;renderGrid();location.hash='#buyumlar';if(location.hash==='#buyumlar')$('#buyumlar').scrollIntoView({behavior:'smooth'})}
  if(id==='authForm'){state.user={n:$('#un').value.trim(),t:$('#ut').value};state.users.push({n:state.user.n,t:state.user.t,blocked:false});
    state.orders.forEach(o=>{if(o.renter==='Siz')o.renter=state.user.n;if(o.owner==='Siz')o.owner=state.user.n});
    state.listings.forEach(l=>{if(l.owner==='Siz')l.owner=state.user.n});
    closeAll();paintUser();toast('Xush kelibsiz, '+state.user.n+'!')}
  if(id==='newForm'){
    const l=L(++state.seq,$('#nt').value.trim(),$('#nc').value,$('#nr').value,+$('#np').value,me(),$('#nd').value.trim(),[]);
    l.avFrom=$('#na').value;l.avTo=$('#nb').value;l.photo=window._photo||'';
    if(l.avTo<l.avFrom){toast('Tugash sanasi boshlanishidan oldin bo‘lmasin');return}
    state.listings.unshift(l);window._photo='';e.target.reset();toast('E’lon joylandi');renderGrid();renderStack();location.hash='#buyumlar'}
  if(id==='revForm'){
    const o=state.orders.find(x=>x.id===state.revFor);const l=item(o.item);
    l.reviews.push({by:me(),s:+$('#rs').value,t:$('#rt').value.trim()});o.reviewed=true;
    $('#rt').value='';closeAll();renderOrders();renderGrid();toast('Sharhingiz uchun rahmat!')}
  if(id==='cform'){
    const inp=$('#cin');const v=inp.value.trim();if(!v)return;
    const arr=state.chats[state.current];arr.push({me:true,t:v});inp.value='';
    const cur=state.current;
    const add=(m)=>{if(state.current===cur&&$('#msgs')){$('#msgs').insertAdjacentHTML('beforeend',`<div class="m ${m.me?'me':''}">${esc(m.t)}</div>`);$('#msgs').scrollTop=1e6}};
    add({me:true,t:v});
    setTimeout(()=>{const m={me:false,t:'Rahmat, xabaringiz uchun! Sanani tanlab so‘rov yuboring, tasdiqlayman.'};arr.push(m);add(m)},900);
  }
});
function paintUser(){
  $('#who').textContent=state.user?state.user.n:'';
  $('#authBtn').textContent=state.user?'Chiqish':'Kirish';
  renderOrders();
}
window.addEventListener('hashchange',route);

/* ---------- init ---------- */
fillSelects();
$('#na').value=addDays(0);$('#nb').value=addDays(60);$('#na').min=addDays(0);
$('#cp').dispatchEvent(new Event('input',{bubbles:true}));
renderGrid();renderStack();renderOrders();route();
})();
