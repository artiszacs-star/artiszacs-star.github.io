/* Visas spēles vienā sarakstā. Lai pievienotu jaunu spēli, nokopē vienu rindu un ieliec bildi mapē img.
   room: casino, games vai knowledge. shots: īsti kadri no spēles, nav obligāti */
const U='https://artiszacs-star.github.io/';
const GAMES=[
{room:'games',img:'/sautrinas/cover',url:'/sautrinas/',name:{en:'Darts',lv:'Šautriņas',pl:'Rzutki'},d:{en:'3D darts you throw with a flick of your hand. 301, 501 and around the clock.',lv:'3D šautriņas, ko met ar rokas kustību. 301, 501 un apkārt pulkstenim.',pl:'Rzutki 3D, którymi rzucasz ruchem ręki. 301, 501 i dookoła zegara.'}},
{room:'games',img:'/novuss/cover',url:'/novuss/',name:'Novuss',d:{en:'The Latvian table game in 3D. Play against the computer or a friend.',lv:'Latvijas galda spēle 3D. Spēlē pret datoru vai draugu.',pl:'Łotewska gra stołowa w 3D. Zagraj z komputerem lub znajomym.'}},
{room:'games',img:'tank',shots:['shot-2','shot-1','shot-3'],url:U+'tanku-arena/',name:{en:'Tank Arena',lv:'Tanku arēna',pl:'Tank Arena'},d:{en:'3D tank battles on seven maps, alone or with a crew. Story mode with ten rooms and bosses.',lv:'3D tanku kaujas septiņās kartēs, vienam vai ar komandu. Stāsta režīms ar desmit istabām un bosiem.',pl:'Bitwy czołgów 3D na siedmiu mapach, solo lub z załogą. Tryb fabularny z dziesięcioma pokojami i bossami.'}},
{room:'casino',img:'rooster',url:U+'golden-rooster/',name:'Golden Rooster Blackjack',d:{en:'Blackjack with a dealer and two other players.',lv:'Blekdžeks ar dīleri un vēl diviem spēlētājiem.',pl:'Blackjack z krupierką i dwojgiem innych graczy.'}},
{room:'casino',img:'pyramids',url:U+'golden-pyramids/',name:'Golden Pyramids',d:{en:'Egyptian slot, six by six, with a pyramid bonus.',lv:'Ēģiptes automāts, seši reiz seši, ar piramīdu bonusu.',pl:'Egipski automat sześć na sześć z bonusem piramid.'}},
{room:'casino',img:'amber',url:U+'amber-tide/',name:'Amber Tide',d:{en:'Baltic Sea slot at sunset.',lv:'Baltijas jūras automāts saulrietā.',pl:'Automat znad Bałtyku o zachodzie słońca.'}},
{room:'casino',img:'fruits',url:U+'burning-fruits/',name:'Burning Fruits',d:{en:'Classic fruit slot with glowing fruit.',lv:'Klasisks augļu automāts ar kvēlojošiem augļiem.',pl:'Klasyczny automat z płonącymi owocami.'}},
{room:'knowledge',img:'/vairak-vai-mazak/cover',url:'/vairak-vai-mazak/',name:{en:'More or less',lv:'Vairāk vai mazāk',pl:'Więcej czy mniej'},d:{en:'Two pictures, one question: which weighs more, runs faster or stands taller? One mistake ends the run.',lv:'Divas bildes, viens jautājums: kas sver vairāk, skrien ātrāk vai ir augstāks? Spēlē līdz pirmajai kļūdai.',pl:'Dwa zdjęcia, jedno pytanie: co waży więcej, biegnie szybciej lub jest wyższe? Grasz do pierwszego błędu.'}},
{room:'knowledge',img:'/kur-tas-ir/cover',url:'/kur-tas-ir/',name:{en:'Where is it?',lv:'Kur tas ir?',pl:'Gdzie to jest?'},d:{en:'Find cities, castles and mountains on a golden globe. Latvia, Poland, Europe and the world, alone or with a friend.',lv:'Atrodi pilsētas, pilis un kalnus uz zelta globusa. Latvija, Polija, Eiropa un pasaule, vienam vai divatā.',pl:'Znajdź miasta, zamki i góry na złotym globusie. Łotwa, Polska, Europa i świat, solo lub we dwoje.'}},
{room:'knowledge',img:'varonis',url:U+'varonis/',name:{en:'Quiz Hero',lv:'Zināšanu varonis',pl:'Bohater wiedzy'},d:{en:'Ten questions matched to your age, up to 12th grade: maths, geography, science, history and languages.',lv:'Desmit jautājumi tavam vecumam, līdz 12. klasei: matemātika, ģeogrāfija, dabaszinības, vēsture un valodas.',pl:'Dziesięć pytań dopasowanych do wieku, do 12. klasy: matematyka, geografia, przyroda, historia i języki.'}}
];
const T={
en:{casino:'Casino',games:'Games',knowledge:'Knowledge Games',play:'Play',shots:'In the game',foot:'Just relax and play',h1:'Where would you like to sit?',sub:'Three rooms of free browser games. No sign-up and nothing to install.',dc:'Blackjack and slots, for adults',dg:'Darts, novuss and tank battles',dk:'Quizzes, geography, and more or less',
pc:'Blackjack and slot machines with free virtual credits.',pg:'Games that run right in your browser.',pk:'Learn something while you play.',more:'More on the way',moreP:'New games will join this room when they are finished.',gH:'Are you 18 or older?',gP:'The casino uses virtual credits only. There is no real money.',yes:'Yes, enter',no:'No, go back',nH:'Only for fun',nP:"Credits can't be bought, exchanged or paid out. Results here say nothing about your chances in games for real money."},
lv:{casino:'Kazino',games:'Spēles',knowledge:'Zināšanu spēles',play:'Spēlēt',shots:'Kadri no spēles',foot:'Atpūties un spēlē',h1:'Kur tu gribētu apsēsties?',sub:'Trīs istabas ar bezmaksas pārlūka spēlēm. Bez reģistrācijas un bez instalēšanas.',dc:'Blekdžeks un spēļu automāti pieaugušajiem',dg:'Šautriņas, novuss un tanku kaujas',dk:'Testi, ģeogrāfija un vairāk vai mazāk',
pc:'Blekdžeks un spēļu automāti ar bezmaksas virtuāliem kredītiem.',pg:'Spēles, ko spēlē tieši pārlūkā.',pk:'Uzzini ko jaunu, kamēr spēlē.',more:'Būs vēl',moreP:'Jaunas spēles šajā istabā parādīsies, kad būs pabeigtas.',gH:'Vai tev ir 18 gadi?',gP:'Kazino ir tikai virtuāli kredīti. Īstas naudas šeit nav.',yes:'Jā, ieiet',no:'Nē, atpakaļ',nH:'Tikai izklaidei',nP:'Kredītus nevar nopirkt, apmainīt vai izmaksāt. Rezultāti šeit neko nesaka par izredzēm spēlēs par īstu naudu.'},
pl:{casino:'Kasyno',games:'Gry',knowledge:'Gry edukacyjne',play:'Graj',shots:'Kadry z gry',foot:'Zrelaksuj się i graj',h1:'Gdzie chcesz usiąść?',sub:'Trzy pokoje z darmowymi grami w przeglądarce. Bez rejestracji i bez instalacji.',dc:'Blackjack i automaty dla dorosłych',dg:'Rzutki, novuss i bitwy czołgów',dk:'Quizy, geografia oraz więcej czy mniej',
pc:'Blackjack i automaty z darmowymi wirtualnymi kredytami.',pg:'Gry prosto w przeglądarce.',pk:'Ucz się podczas zabawy.',more:'Będzie więcej',moreP:'Nowe gry pojawią się w tym pokoju, gdy będą gotowe.',gH:'Czy masz ukończone 18 lat?',gP:'Kasyno używa tylko wirtualnych kredytów. Nie ma tu prawdziwych pieniędzy.',yes:'Tak, wchodzę',no:'Nie, wróć',nH:'Tylko dla zabawy',nP:'Kredytów nie można kupić, wymienić ani wypłacić. Wyniki nie mówią nic o szansach w grach na prawdziwe pieniądze.'}
};
{
const room=document.body.dataset.room||'';
document.querySelector('header').innerHTML='<div class="wrap"><a class="logo" href="index.html"><img src="emblem.webp" alt="" width="58" height="58">Turret Lounge</a><nav aria-label="Menu">'+['casino','games','knowledge'].map(r=>`<a href="${r}.html" data-t="${r}"${r===room?' aria-current="page"':''}></a>`).join('')+'</nav><div class="lang" role="group" aria-label="Language">'+['en','lv','pl'].map(l=>`<button data-l="${l}">${l.toUpperCase()}</button>`).join('')+'</div></div>';
document.querySelector('footer').innerHTML='<div class="wrap"><img src="logo.webp" alt="Turret Lounge" loading="lazy"><span>© 2026 Turret Lounge</span><span data-t="foot"></span></div>';
const box=document.getElementById('list');
const set=l=>{
  document.documentElement.lang=l;const tx=v=>typeof v==='string'?v:v[l];
  if(box){const L=GAMES.filter(g=>g.room===room);box.className='grid'+(L.length===1?' one':'');box.style.gridTemplateColumns=L.length===3?'repeat(auto-fit,minmax(min(100%,320px),1fr))':'';
    box.innerHTML=L.map(g=>`<a class="card" href="${g.url}"><div class="im"><img src="${g.img}.webp" alt=""></div><div class="tx"><h3>${tx(g.name)}</h3><span>${tx(g.d)}</span><b>${T[l].play}</b></div></a>${g.shots?`<div class="shots"><h2>${T[l].shots}</h2><div>${g.shots.map(s=>`<img src="${s}.webp" alt="" width="960" height="600" loading="lazy">`).join('')}</div></div>`:''}`).join('')}
  for(const e of document.querySelectorAll('[data-t]'))e.textContent=T[l][e.dataset.t];
  for(const b of document.querySelectorAll('.lang button'))b.setAttribute('aria-pressed',String(b.dataset.l===l));
};
let s=null;try{s=localStorage.getItem('tl-lang')}catch(e){}
const n=(navigator.language||'en').slice(0,2);set(T[s]?s:T[n]?n:'en');
for(const b of document.querySelectorAll('.lang button'))b.addEventListener('click',()=>{set(b.dataset.l);try{localStorage.setItem('tl-lang',b.dataset.l)}catch(e){}});
const gate=document.getElementById('gate');
if(gate){const open=()=>{gate.hidden=true;document.getElementById('room').hidden=false};
  let ok=false;try{ok=sessionStorage.getItem('tl-18')==='1'}catch(e){}if(ok)open();
  document.getElementById('yes').addEventListener('click',()=>{try{sessionStorage.setItem('tl-18','1')}catch(e){}open();scrollTo(0,0)})}
}
