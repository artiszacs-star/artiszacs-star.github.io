/* Līderu saraksts visām spēlēm. Spēle beigās izsauc TL.score('spēle', rezultāts); vārds un rezultāti glabājas Google tabulā, lapā "Rezultāti".
   Lai pievienotu jaunu spēli, ieliec rindu šeit un tabulas skriptā (BOARDS). low: mazāk ir labāk. */
window.TL=window.TL||(()=>{
const API='https://script.google.com/macros/s/AKfycbwrq7z9NFgybcX0ine9O6Pa4TxeF8EzMfEmVHGNe8Pd_RdIvLcIyncQDwBFzJf5G1ilgw/exec';
const m=(en,lv,pl)=>({en,lv,pl}),LV=[m('Easy','Viegls','Łatwy'),m('Medium','Vidējs','Średni'),m('Hard','Grūts','Trudny')],big=m('Biggest win, in bets','Lielākais laimests likmēs','Największa wygrana w stawkach');
const BOARDS=[
{g:'chess',room:'games',url:'/sahs/',how:m('Tournament points for opponents you beat, or puzzles solved in 3 minutes','Turnīra punkti par uzvarētiem pretiniekiem vai 3 minūtēs atrisināti uzdevumi','Punkty turniejowe za pokonanych przeciwników albo zadania rozwiązane w 3 minuty'),v:[['chess-cup',m('Tournament','Turnīrs','Turniej')],['chess-rush',m('Against the clock','Pret laiku','Na czas')]]},
{g:'blocks',room:'games',url:'/dzintara-kluci/',how:m('Most points in one game','Visvairāk punktu vienā spēlē','Najwięcej punktów w jednej grze'),v:[['blocks',m('Classic','Klasika','Klasyczna')],['blocks-day',m('Today\'s challenge','Dienas uzdevums šodien','Wyzwanie na dziś')]]},
{g:'darts',room:'games',url:'/sautrinas/',low:1,how:m('Fewest darts to finish','Vismazāk šautriņu līdz finišam','Najmniej rzutek do końca'),v:[['darts-301','301'],['darts-501','501'],['darts-clock',m('Around the clock','Apkārt pulkstenim','Dookoła zegara')]]},
{g:'novuss',room:'games',url:'/novuss/',low:1,how:m('Fewest shots to finish the 15-round cup','Vismazāk sitienu, lai pabeigtu 15 raundu turnīru','Najmniej uderzeń, by ukończyć turniej 15 rund'),v:[['novuss-cup','']]},
{g:'tank',room:'games',url:'tanku-arena/',how:m('Most points in one battle','Visvairāk punktu vienā kaujā','Najwięcej punktów w jednej bitwie'),v:[['tank','']]},
{g:'vvm',room:'knowledge',url:'/vairak-vai-mazak/',how:m('Most correct answers, theme: everything','Visvairāk pareizu atbilžu, tēma: viss kopā','Najwięcej dobrych odpowiedzi, temat: wszystko'),v:[['vvm-1',m('1 life','1 dzīvība','1 życie')],['vvm-3',m('3 lives','3 dzīvības','3 życia')]]},
{g:'kur',room:'knowledge',url:'/kur-tas-ir/',how:m('Most points in ten places','Visvairāk punktu desmit vietās','Najwięcej punktów za dziesięć miejsc'),v:[['eu',m('Europe','Eiropa','Europa')],['wo',m('World','Pasaule','Świat')],['lv',m('Latvia','Latvija','Łotwa')],['pl',m('Poland','Polija','Polska')]].flatMap(([k,n])=>LV.map((l,i)=>['kur-'+k+i,m(n.en+', '+l.en.toLowerCase(),n.lv+', '+l.lv.toLowerCase(),n.pl+', '+l.pl.toLowerCase())]))},
{g:'varonis',room:'knowledge',url:'varonis/',how:m('Correct answers in total','Pareizas atbildes kopā','Dobre odpowiedzi łącznie'),v:[['varonis','']]},
{g:'rooster',room:'casino',url:'golden-rooster/',how:m('Most chips at the table','Visvairāk žetonu pie galda','Najwięcej żetonów przy stole'),v:[['rooster','']]},
{g:'pyramids',room:'casino',url:'golden-pyramids/',how:big,x:1,v:[['pyramids','']]},
{g:'amber',room:'casino',url:'amber-tide/',how:big,x:1,v:[['amber','']]},
{g:'fruits',room:'casino',url:'burning-fruits/',how:big,x:1,v:[['fruits','']]}];
const T={
en:{ask:'Put your result on the leaderboard',name:'Name or nickname',save:'Save',no:'Not now',note:'Everyone can see it, so use a nickname, not your full name.',res:'Your result: {0}',rank:'{0}, you are number {1}!',first:'{0}, you are in first place!',best:'Your record stays at {0}',list:'Leaderboard',close:'Close',wait:'Saving…',err:{short:'Use at least two letters.',link:'Links and long numbers are not allowed.',words:'Please choose another name.',taken:'Someone already has this name. Try another one.',x:'It was not saved. Try again.'}},
lv:{ask:'Ieliec savu rezultātu līderu sarakstā',name:'Vārds vai segvārds',save:'Saglabāt',no:'Ne tagad',note:'To redzēs visi, tāpēc raksti segvārdu, nevis pilnu vārdu un uzvārdu.',res:'Tavs rezultāts: {0}',rank:'{0}, tu esi {1}. vietā!',first:'{0}, tu esi pirmajā vietā!',best:'Tavs rekords paliek {0}',list:'Līderu saraksts',close:'Aizvērt',wait:'Saglabā…',err:{short:'Vajag vismaz divus burtus.',link:'Saites un gari numuri nav atļauti.',words:'Lūdzu, izvēlies citu vārdu.',taken:'Šāds vārds jau ir aizņemts. Pamēģini citu.',x:'Neizdevās saglabāt. Mēģini vēlreiz.'}},
pl:{ask:'Dodaj swój wynik do rankingu',name:'Imię lub nick',save:'Zapisz',no:'Nie teraz',note:'Zobaczą to wszyscy, więc wpisz nick, a nie imię i nazwisko.',res:'Twój wynik: {0}',rank:'{0}, jesteś na {1}. miejscu!',first:'{0}, jesteś na pierwszym miejscu!',best:'Twój rekord to nadal {0}',list:'Ranking',close:'Zamknij',wait:'Zapisywanie…',err:{short:'Wpisz co najmniej dwie litery.',link:'Linki i długie numery są niedozwolone.',words:'Wybierz inne imię.',taken:'To imię jest już zajęte. Spróbuj innego.',x:'Nie udało się zapisać. Spróbuj ponownie.'}}};
const lang=()=>T[document.documentElement.lang]?document.documentElement.lang:'en',t=(k,...a)=>T[lang()][k].replace(/\{(\d)\}/g,(x,i)=>a[i]),err=e=>T[lang()].err[e]||T[lang()].err.x;
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},obj=k=>{try{return JSON.parse(get(k))||{}}catch(e){return{}}};
let me=get('tl-id');if(!me){me=Math.random().toString(36).slice(2,12)+Date.now().toString(36);put('tl-id',me)}
/* dienas saraksts (…-day) katru dienu UTC pusnaktī sākas no jauna, tāpēc pārlūkā to glabā ar datumu */
const utc=()=>new Date().toISOString().slice(0,10).replace(/-/g,''),key=b=>/-day$/.test(b)?b+'@'+utc():b,bare=b=>b.replace(/@.*/,'');
const find=b=>BOARDS.find(g=>g.v.some(v=>v[0]===bare(b))),nick=()=>get('tl-nick')||'',better=(b,v,w)=>w==null||(find(b).low?v<w:v>w);
const fmt=(b,v)=>new Intl.NumberFormat(lang(),{maximumFractionDigits:1}).format(v)+(find(b).x?'×':'');
const post=o=>fetch(API,{method:'POST',body:JSON.stringify({...o,u:me})}).then(r=>r.json());
/* ---------- kartīte spēles augšā ---------- */
let host,box,timer=0,gone=false;
function card(){
  if(host)return;
  for(const[f,r]of[['figtree-latin-wght-normal','U+0000-00FF,U+2000-206F'],['figtree-latin-ext-wght-normal','U+0100-02BA,U+1E00-1E9F']])try{const x=new FontFace('TLF',`url(/${f}.woff2)`,{weight:'300 900',unicodeRange:r});document.fonts.add(x)}catch(e){}
  host=document.createElement('div');host.style.cssText='position:fixed;z-index:2147483000;top:max(10px,env(safe-area-inset-top));left:0;right:0;height:0;pointer-events:none';const s=host.attachShadow({mode:'open'});
  s.innerHTML=`<style>*{box-sizing:border-box}[hidden]{display:none!important}.c{pointer-events:auto;position:relative;width:min(440px,calc(100vw - 20px));margin:auto;background:#141a18;color:#f8efe4;border-radius:18px;padding:16px 18px;box-shadow:0 0 0 1px #f3cc7055,0 18px 50px #000c;font:400 16px/1.4 TLF,Figtree,system-ui,sans-serif;text-align:left;animation:i .35s cubic-bezier(.2,.8,.3,1)}@keyframes i{from{transform:translateY(-130%)}}
b{font-weight:650;font-size:18px;display:block;padding-right:36px}p{margin:2px 0 0;color:#c9ccc4}form{display:flex;gap:8px;margin:12px 0 8px}input{flex:1;min-width:0;height:46px;border-radius:12px;border:1px solid #ffffff4d;background:#0b0f0e;color:inherit;font:inherit;padding:0 14px}input::placeholder{color:#a9aea6;opacity:1}button,a{font:600 16px TLF,Figtree,system-ui,sans-serif;cursor:pointer;color:inherit}form button{height:46px;border:0;border-radius:99px;background:#f3cc70;color:#171005;padding:0 20px}button:disabled{opacity:.6}small{font-size:14px;color:#b9bdb6;display:block}.e{color:#ffb199;margin:0 0 6px}.f{display:flex;align-items:center;gap:14px}.f small{flex:1}.l{background:none;border:0;min-height:44px;padding:0;text-decoration:underline;text-underline-offset:4px;white-space:nowrap}.x{position:absolute;right:6px;top:6px;width:44px;height:44px;border:0;background:none;font-size:24px;line-height:1;color:#c9ccc4}a{display:inline-block;padding:8px 0 2px;color:#f3cc70;text-underline-offset:4px}:focus-visible{outline:3px solid #fff;outline-offset:2px}
@media(max-height:480px){.c{padding:10px 16px}form{margin:8px 0 4px}}@media(prefers-reduced-motion:reduce){.c{animation:none}}</style><div class="c" role="status" hidden></div>`;
  box=s.querySelector('.c');document.body.append(host);
  /* spēles klausās tastatūru un pirkstus; kartītē rakstītais tām nav jāredz */
  for(const e of['keydown','keyup','keypress','pointerdown','pointerup','mousedown','mouseup','click','touchstart','touchmove','touchend','wheel'])host.addEventListener(e,x=>x.stopPropagation())}
const el=(k,c,x)=>{const e=document.createElement(k);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
function show(...k){card();clearTimeout(timer);box.hidden=true;box.replaceChildren(...k);void box.offsetWidth;box.hidden=false}
const hide=()=>{clearTimeout(timer);if(box)box.hidden=true};
function toast(a,b){const g=find(b),l=el('a','',t('list')),x=el('button','x','×');l.href=g.room==='casino'?'/casino.html#top':'/leaders.html#'+g.g;l.target='_blank';l.rel='noopener';x.setAttribute('aria-label',t('close'));x.onclick=hide;show(el('b','',a),l,x);timer=setTimeout(hide,7000)}
function ask(b,v,e){const f=el('form'),i=el('input'),s=el('button','',t('save')),w=el('p','e',e?err(e):''),n=el('button','l',t('no')),r=el('div','f');
  i.maxLength=20;i.placeholder=t('name');i.setAttribute('aria-label',t('name'));i.autocomplete='nickname';i.value=nick()||(get('tl-name')||'').slice(0,20);w.hidden=!e;n.type='button';f.append(i,s);r.append(el('small','',t('note')),n);
  n.onclick=()=>{gone=true;hide()};
  f.onsubmit=async q=>{q.preventDefault();const x=i.value.trim();const bad=c=>{w.textContent=err(c);w.hidden=false;s.disabled=false;s.textContent=t('save')};if(x.length<2)return bad('short');s.disabled=true;s.textContent=t('wait');const c=await name(x);c?bad(c):(hide(),flush(true))};
  show(el('b','',t('ask')),el('p','',t('res',fmt(b,v))),f,w,r)}
/* ---------- saglabāšana ---------- */
async function name(x){try{const j=await post({a:'name',n:x});if(!j.ok)return j.e||'x';put('tl-nick',j.n);put('tl-name',j.n);return''}catch(e){return'x'}}
let busy=false,tries=0,last=0;
async function flush(loud){if(busy)return;const P=obj('tl-pend'),b=Object.keys(P).find(k=>find(k));if(!b)return;
  if(!nick()){if(loud&&!gone)ask(b,P[b]);return}
  busy=true;const v=P[b];let j=null;try{j=await post({a:'score',n:nick(),b:bare(b),d:b.split('@')[1],v})}catch(e){}busy=false;last=Date.now();
  if(j&&(j.ok||j.e==='bad')){const Q=obj('tl-pend');if(Q[b]===v)delete Q[b];put('tl-pend',JSON.stringify(Q));tries=0;
    if(j.ok){const B=obj('tl-best');B[b]=j.v;put('tl-best',JSON.stringify(B));if(loud)toast(j.r===1?t('first',nick()):t('rank',nick(),j.r),b)}
    return flush(loud)}
  if(j&&['taken','words','link','short'].includes(j.e)){if(!gone)ask(b,v,j.e);return}
  if(tries++<4)setTimeout(()=>flush(loud),4000*tries)}
let later=0;
function score(b,v){b=key(b);const g=find(b);if(!g||!(v>0))return;const P=obj('tl-pend'),B=obj('tl-best');
  if(!better(b,v,B[b])){if(g.room!=='casino'&&!P[b]&&nick())toast(t('best',fmt(b,B[b])),b);return}
  if(better(b,v,P[b])){P[b]=v;put('tl-pend',JSON.stringify(P))}
  tries=0;clearTimeout(later);const w=g.room==='casino'?Math.max(1500,last+20000-Date.now()):600;later=setTimeout(()=>flush(true),w)}
addEventListener('online',()=>flush(false));setTimeout(()=>flush(false),2500);
return{BOARDS,score,fmt,nick,name,lang,err,T,load:()=>fetch(API+'?s=1').then(r=>r.json()).then(j=>{if(!j.ok)throw 0;return j.b}),forget:()=>post({a:'forget'}).then(j=>{if(!j.ok)throw 0;for(const k of['tl-nick','tl-best','tl-pend'])try{localStorage.removeItem(k)}catch(e){}})};
})();
