{
'use strict';
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAY_LEN=330;

/* ---------- ingredients ---------- */
// k: s spirit, l liqueur, j juice/syrup, m mixer (pours faster). a: exported bottle art
const ING={
 vodka:{n:'Vodka',c:'#E3EEF1',k:'s',a:'vodka'},gin:{n:'Gin',c:'#D3EBEC',k:'s',a:'gin'},rum:{n:'Rum',c:'#EDE7D8',k:'s',a:'white-rum'},
 whiskey:{n:'Whiskey',c:'#B8641F',k:'s',a:'whiskey'},tequila:{n:'Tequila',c:'#EFE3AE',k:'s',a:'tequila'},triple:{n:'Triple sec',c:'#F4D27A',k:'l',a:'triple-sec'},
 syrup:{n:'Syrup',c:'#F2ECDD',k:'j',a:'simple-syrup'},lime:{n:'Lime',c:'#C9E27C',k:'j',a:'lime-juice'},
 tonic:{n:'Tonic',c:'#E4F4F4',k:'m',b:['#9FC7C8','#4E7F85','#6E9FA4','#DCEFF0']},soda:{n:'Soda',c:'#EEF8FB',k:'m',b:['#B9D6DE','#5F8794','#82A9B5','#F0F6F7']},
 cola:{n:'Cola',c:'#3A1A0E',k:'m',b:['#5A2A18','#2A120A','#3E1C10','#C8312B']},lemon:{n:'Lemon',c:'#F2E37A',k:'j',b:['#D9C95A','#8E7F25','#B4A43A','#F5EAA8']},
 ginger:{n:'Ginger beer',c:'#E2C88E',k:'m',b:['#C9A86A','#7A5A2C','#A0804A','#EFE0BC']},dryv:{n:'Dry vermouth',c:'#E4DFBA',k:'l',b:['#B8B57E','#5E6A3A','#8A905A','#E8E2C4']},
 olivej:{n:'Olive juice',c:'#C8C48A',k:'j',b:['#8E9A4E','#4A5A26','#6E7A3A','#DCE0B0']},kahlua:{n:'Kahlúa',c:'#3B1D10',k:'l',b:['#4A2414','#21100A','#36190E','#E9C46A']},
 cream:{n:'Cream',c:'#F7F1E4',k:'j',b:['#E9E2D2','#A59C8A','#CFC6B4','#FFFFFF']},espresso:{n:'Espresso',c:'#2A140A',k:'j',b:['#5A3A28','#24140C','#3A2418','#C9A06A']},
 cran:{n:'Cranberry',c:'#C2183B',k:'j',b:['#B8243E','#5E0E1E','#8A1A2E','#F2C9CF']},campari:{n:'Campari',c:'#D8262B',k:'l',b:['#D23A36','#6E1010','#A8201E','#F6E2C8']},
 sweetv:{n:'Sweet verm.',c:'#8E1D2E',k:'l',b:['#8E2A36','#3E0E16','#6A1A26','#E8D0A8']},grapef:{n:'Grapefruit',c:'#F6B4A0',k:'m',b:['#EFA088','#9A4E3A','#C87A62','#FCE2D8']},
 amaretto:{n:'Amaretto',c:'#B86A2A',k:'l',b:['#B8722E','#5A3010','#8A5020','#F2D8A8']},pine:{n:'Pineapple',c:'#F6D96A',k:'j',b:['#E8C84A','#8A7010','#B8A030','#FBEFB8']},
 coco:{n:'Coconut',c:'#FBF6EA',k:'j',b:['#F2EADA','#9A8A6A','#CFC2A4','#7A5434']},champ:{n:'Champagne',c:'#F3E2A6',k:'m',b:['#2E4A36','#122418','#203A28','#E2C27D']},
 oj:{n:'Orange juice',c:'#F7A93B',k:'m',b:['#F0A040','#9A5A10','#C87A28','#FDE6C0']},aperol:{n:'Aperol',c:'#F2652A',k:'l',b:['#EE6A34','#8A2A08','#BC4A1E','#F6E6C8']},
 elder:{n:'Elderflower',c:'#F1EBC4',k:'l',b:['#D8D2A4','#6A7040','#A4A874','#F6F2DA']}};
const RAILORDER=['vodka','gin','rum','whiskey','tequila','triple','syrup','lime','soda','tonic','cola','lemon','ginger','dryv','olivej','kahlua','cream','espresso','cran','campari','sweetv','grapef','amaretto','pine','coco','champ','oj','aperol','elder'];

const RAILGROUPS=[['rail','SPEED RAIL',['vodka','gin','rum','whiskey','tequila','triple','syrup','lime']],['mix','MIXERS',['soda','tonic','cola','ginger','grapef','oj','champ']],['juice','JUICES',['lemon','cran','pine','coco','cream','espresso','olivej']],['liq','LIQUEURS',['dryv','sweetv','kahlua','campari','aperol','amaretto','elder']]];
/* ---------- garnishes ---------- */
const GARN={limeWedge:['Lime wedge','lime-wedge','WEDGE'],limeWheel:['Lime wheel','lime-wheel','WHEEL'],lemonWheel:['Lemon wheel','lemon-wheel','LEMON'],orangePeel:['Orange peel','orange-peel','PEEL'],
 orangeWheel:['Orange wheel','orange-wheel','ORANGE'],cherry:['Cherry','cherry','CHERRY'],olive:['Olive','olive','OLIVE'],mint:['Mint','mint','MINT'],saltRim:['Salt rim','salt-rim','SALT'],
 beans:['Coffee beans','coffee-beans','BEANS'],pineapple:['Pineapple','pineapple','PINEAPPLE']};

/* ---------- glasses ---------- */
const GL={
 rocks:{n:'Rocks',night:1,vol:8,o:'M22 64 L28 150 L92 150 L98 64',i:'M24 66 L30 148 L90 148 L96 66Z',top:68,bot:146,rim:[22,98,64],sh:'lin',art:'rocks-glass',ic:'rocks',h:68},
 highball:{n:'Highball',night:1,vol:10,o:'M32 10 L35 150 L85 150 L88 10',i:'M34 12 L37 147 L83 147 L86 12Z',top:14,bot:146,rim:[32,88,10],sh:'lin',art:'highball-glass',ic:'highball',h:107},
 mug:{n:'Mug',night:3,vol:10,o:'M28 40 L31 150 L85 150 L88 40 M88 62 Q114 66 112 96 Q110 124 86 124',i:'M30 42 L33 148 L83 148 L86 42Z',top:44,bot:146,rim:[28,88,40],sh:'lin',art:'mule-mug',ic:'mug',mug:1,h:69},
 martini:{n:'Martini',night:4,vol:5,o:'M8 30 L60 92 L112 30 M60 92 L60 144 M36 150 Q60 140 84 150',i:'M12 32 L60 88 L108 32Z',top:34,bot:88,rim:[8,112,30],sh:'cone',art:'martini-glass',ic:'martini',h:99},
 coupe:{n:'Coupe',night:8,vol:6,o:'M12 44 Q60 116 108 44 M60 91 L60 144 M36 150 Q60 140 84 150',i:'M14 46 Q60 112 106 46Z',top:48,bot:90,rim:[12,108,44],sh:'bowl',art:'coupe-glass',ic:'coupe',h:79},
 wine:{n:'Wine',night:13,vol:9,o:'M30 14 Q24 76 60 88 Q96 76 90 14 M60 88 L60 144 M38 150 Q60 140 82 150',i:'M32 16 Q27 74 60 85 Q93 74 88 16Z',top:18,bot:84,rim:[30,90,14],sh:'bowl',art:'wine-glass',ic:'wine',h:110}};
const GLORDER=['rocks','highball','martini','coupe','mug','wine'];
const METH={build:'Build',shake:'Shake',stir:'Stir'};

/* ---------- drinks ---------- */
const DR={
 gt:{n:'Gin & Tonic',a:'gin-tonic',night:1,g:'highball',ice:1,m:'build',i:[['gin',2],['tonic',4]],gar:['limeWedge'],p:3},
 ofash:{n:'Old Fashioned',a:'old-fashioned',night:1,g:'rocks',ice:1,m:'stir',i:[['whiskey',2],['syrup',.5]],bit:2,gar:['orangePeel','cherry'],p:4},
 marg:{n:'Margarita',a:'margarita',night:1,g:'rocks',ice:1,m:'shake',i:[['tequila',2],['lime',1],['triple',1]],gar:['saltRim','limeWheel'],p:4},
 vsoda:{n:'Vodka Soda',a:'vodka-soda',night:1,g:'highball',ice:1,m:'build',i:[['vodka',2],['soda',4]],gar:['limeWedge'],p:2.5},
 rc:{n:'Rum & Coke',a:'rum-coke',night:1,g:'highball',ice:1,m:'build',i:[['rum',2],['cola',4]],gar:['limeWedge'],p:2.5},
 wsour:{n:'Whiskey Sour',a:'whiskey-sour',night:2,g:'rocks',ice:1,m:'shake',i:[['whiskey',2],['lemon',.75],['syrup',.75]],gar:['cherry','orangePeel'],p:4},
 collins:{n:'Tom Collins',a:'tom-collins',night:2,g:'highball',ice:1,m:'shake',i:[['gin',2],['lemon',.75],['syrup',.5],['soda',2]],gar:['lemonWheel','cherry'],p:4},
 lit:{n:'Long Island Iced Tea',a:'long-island-iced-tea',night:2,g:'highball',ice:1,m:'shake',i:[['vodka',.5],['gin',.5],['rum',.5],['tequila',.5],['triple',.5],['lemon',.75],['syrup',.5],['cola',1]],gar:['lemonWheel'],p:5.5},
 mmule:{n:'Moscow Mule',a:'moscow-mule',night:3,g:'mug',ice:1,m:'build',i:[['vodka',2],['lime',.5],['ginger',4]],gar:['limeWedge'],p:4},
 xmule:{n:'Mexican Mule',a:'mexican-mule',night:3,g:'mug',ice:1,m:'build',i:[['tequila',2],['lime',.5],['ginger',4]],gar:['limeWheel'],p:4},
 mart:{n:'Martini',a:'martini',night:4,g:'martini',ice:0,m:'stir',i:[['gin',2.5],['dryv',.5]],gar:['olive'],p:5},
 dirty:{n:'Dirty Martini',a:'dirty-martini',night:4,g:'martini',ice:0,m:'shake',i:[['vodka',2.5],['dryv',.25],['olivej',.5]],gar:['olive'],p:5},
 wrus:{n:'White Russian',a:'white-russian',night:5,g:'rocks',ice:1,m:'build',i:[['vodka',2],['kahlua',1],['cream',1]],gar:[],p:4.5},
 brus:{n:'Black Russian',a:'black-russian',night:5,g:'rocks',ice:1,m:'stir',i:[['vodka',2],['kahlua',1]],gar:[],p:4},
 espm:{n:'Espresso Martini',a:'espresso-martini',night:6,g:'martini',ice:0,m:'shake',i:[['vodka',2],['kahlua',.5],['espresso',1],['syrup',.25]],gar:['beans'],p:6},
 cosmo:{n:'Cosmopolitan',a:'cosmopolitan',night:7,g:'martini',ice:0,m:'shake',i:[['vodka',1.5],['triple',.5],['cran',1],['lime',.5]],gar:['orangePeel'],p:5.5},
 mojito:{n:'Mojito',a:'mojito',night:8,g:'highball',ice:1,m:'build',i:[['rum',2],['lime',1],['syrup',.75],['soda',2]],gar:['mint','limeWheel'],p:5.5},
 daiq:{n:'Daiquiri',a:'daiquiri',night:8,g:'coupe',ice:0,m:'shake',i:[['rum',2],['lime',1],['syrup',.75]],gar:['limeWheel'],p:5},
 negroni:{n:'Negroni',a:'negroni',night:9,g:'rocks',ice:1,m:'stir',i:[['gin',1],['campari',1],['sweetv',1]],gar:['orangePeel'],p:6},
 manh:{n:'Manhattan',a:'manhattan',night:9,g:'coupe',ice:0,m:'stir',i:[['whiskey',2],['sweetv',1]],bit:2,gar:['cherry'],p:6},
 paloma:{n:'Paloma',a:'paloma',night:10,g:'highball',ice:1,m:'build',i:[['tequila',2],['lime',.5],['grapef',4]],gar:['saltRim','limeWedge'],p:5},
 amsour:{n:'Amaretto Sour',a:'amaretto-sour',night:11,g:'rocks',ice:1,m:'shake',i:[['amaretto',1.5],['lemon',1],['syrup',.5]],gar:['cherry','orangePeel'],p:5.5},
 godf:{n:'Godfather',a:'godfather',night:11,g:'rocks',ice:1,m:'stir',i:[['whiskey',1.5],['amaretto',.75]],gar:['orangePeel'],p:6},
 pina:{n:'Piña Colada',a:'pina-colada',night:12,g:'highball',ice:1,m:'shake',i:[['rum',2],['pine',3],['coco',1.5]],gar:['pineapple','cherry'],p:6.5},
 mimosa:{n:'Mimosa',a:'mimosa',night:13,g:'wine',ice:0,m:'build',i:[['champ',3],['oj',3]],gar:['orangeWheel'],p:5},
 screw:{n:'Screwdriver',a:'screwdriver',night:13,g:'highball',ice:1,m:'build',i:[['vodka',2],['oj',4]],gar:['orangeWheel'],p:4},
 aperol:{n:'Aperol Spritz',a:'aperol-spritz',night:14,g:'wine',ice:1,m:'build',i:[['champ',3],['aperol',2],['soda',1]],gar:['orangeWheel'],p:6.5},
 campsp:{n:'Campari Spritz',a:'campari-spritz',night:14,g:'wine',ice:1,m:'build',i:[['champ',3],['campari',2],['soda',1]],gar:['orangeWheel'],p:6.5},
 hugo:{n:'Hugo Spritz',a:'hugo-spritz',night:15,g:'wine',ice:1,m:'build',i:[['champ',3],['elder',1],['soda',1]],gar:['mint','limeWheel'],p:7}};
const DORDER=Object.keys(DR);
const NOTES={gt:'Build it tall. Gin first, then top with tonic.',ofash:'Stir slow with ice. Express the peel over the glass.',marg:'Salt the rim before you pour. Shake hard.',vsoda:'Easiest drink on the menu. Lots of ice.',rc:'Rum first, cola on top, lime to finish.',wsour:'Shake with ice until the tin frosts.',collins:'Shake the base, then top with soda.',lit:'Five spirits, half an ounce each. Count carefully.',mmule:'Always in the copper mug.',xmule:'A mule with tequila instead of vodka.',mart:'Stirred, never shaken. Keep it cold.',dirty:'A splash of olive brine makes it dirty.',wrus:'Float the cream on top.',brus:'Just vodka and Kahlúa over ice.',espm:'Shake hard for the foam. Three beans on top.',cosmo:'Pink, tart and served up.',mojito:'Mint and lime, topped with soda.',daiq:'Rum, lime and sugar. Simple and perfect.',negroni:'Equal parts. Stir and add a peel.',manh:'Whiskey and sweet vermouth, two dashes of bitters.',paloma:'Grapefruit and tequila with a salted rim.',amsour:'Nutty and tart. Shake it well.',godf:'Whiskey and amaretto over ice.',pina:'Shake with pineapple and coconut.',mimosa:'Half champagne, half orange juice.',screw:'Vodka and orange juice. Done.',aperol:'Champagne, Aperol, splash of soda.',campsp:'Like the Aperol Spritz, but bolder.',hugo:'Elderflower, mint and bubbles.'};

/* ---------- upgrades / decor ---------- */
const UPS=[
 {id:'jukebox',n:'Jukebox',a:'up-jukebox',d:'Guests wait 10% longer before walking out',c:[80,140,220]},
 {id:'jar',n:'Bigger tip jar',a:'tipjar',d:'+15% on every tip',c:[100,200]},
 {id:'stools',n:'Comfy stools',a:'up-stool',d:'Seated guests are more patient',c:[60,120,200]},
 {id:'mat',n:'Rubber bar mat',a:'up-mat',d:'Wider sweet spot when you stir or shake',c:[70]},
 {id:'book',n:'Recipe notebook',a:'up-book',d:'Shows a fill line in every glass',c:[180]}];
const DECOR=[
 {id:'pendants',n:'Edison pendants',a:'decor-pendants',c:40,night:1,pin:[150,300]},
 {id:'print',n:'Framed print',a:'decor-print',c:35,night:1,pin:[300,12]},
 {id:'booth',n:'Velvet booth',a:'decor-booth',c:150,night:1,seats:4,pin:[300,250]},
 {id:'stools2',n:'Two bar stools',a:'up-stool',c:70,night:1,seats:2,pin:[236,130]},
 {id:'neon',n:'Neon coupe sign',a:'decor-neon',c:60,night:1,pin:[120,8]},
 {id:'lamp',n:'Table lamps',a:'decor-lamp',c:25,night:1,pin:[250,420]},
 {id:'cart',n:'Bar cart',a:'decor-cart',c:160,night:1,pin:[300,560]},
 {id:'hightop',n:'High-top table',a:'up-stool',c:120,night:9,seats:2,pin:[180,460]},
 {id:'mirror',n:'Back bar mirror',a:'decor-mirror',c:90,night:7,pin:[60,14]},
 {id:'disco',n:'Disco ball',a:'decor-disco',c:200,night:10,pin:[180,330]}];
const BASE_SEATS=14;
const RANKS=[[0,'Barback'],[4000,'Bar rookie'],[15000,'Bartender'],[35000,'Head bartender'],[65000,'Mixologist'],[110000,'Bar manager'],[170000,'Legend of the bar']];

/* ---------- regulars ---------- */
const REGS=[
 {id:'marco',n:'Marco',d:'ofash',look:{hair:'short',beard:true,hairC:'#2A1A14',skin:'#B9805C',skin2:'#93603F',shirt:'#2B3A4C',eye:'#3B2416',k:'marco'},need:{type:'serve',d:'ofash',n:3},hint:'3 great Old Fashioneds',why:'Loved your Old Fashioneds',perk:'+10% TIPS',sp:0},
 {id:'priya',n:'Priya',d:'marg',look:{hair:'long',hairC:'#1A1210',skin:'#9C6346',skin2:'#7C4A32',shirt:'#B5613A',eye:'#2A160E',lip:'#7E3A36',lip2:'#9C4A44',k:'priya'},need:{type:'serve',d:'marg',n:3},hint:'3 great Margaritas',why:'Came back for your Margaritas',perk:'WAITS LONGER',sp:1},
 {id:'june',n:'June',d:'gt',look:{hair:'bun',hairC:'#A8642E',skin:'#E2B697',skin2:'#BE8E70',shirt:'#7C2E3E',eye:'#2F4A3A',brow:'#8A4E22',lip:'#B04A4E',lip2:'#C9625E',faceRx:20,k:'june'},need:{type:'serve',d:'gt',n:3},hint:'3 great G&Ts',why:'Your G&Ts won her over',perk:'BRINGS A FRIEND',sp:2},
 {id:'rosa',n:'Rosa',d:'cosmo',look:{hair:'curly',hairC:'#3A2216',skin:'#C88A64',skin2:'#A46A48',shirt:'#B23A6A',eye:'#2A1A10',lip:'#8E3A44',lip2:'#B04A56'},need:{type:'serve',d:'cosmo',n:3},hint:'Serve 3 Cosmos',why:'Hooked on your Cosmos',perk:'+50 PTS A DRINK',sp:1},
 {id:'dante',n:'Dante',d:'daiq',look:{hair:'bald',beard:true,hairC:'#1E1612',skin:'#6E4A34',skin2:'#563626',shirt:'#3A5A4A',eye:'#1A0E08'},need:{type:'night',n:8},hint:'Reach Night 8',why:'Found your bar on Night 8',perk:'DOUBLE TIPS',sp:0},
 {id:'nia',n:'Nia',d:'mojito',look:{hair:'long',hairC:'#2C1A10',skin:'#8A5A3E',skin2:'#6A422C',shirt:'#2F7F86',eye:'#2A160E',lip:'#6E3430',lip2:'#8A4440'},need:{type:'perfect',d:'mojito'},hint:'A perfect Mojito',why:'That Mojito was perfect',perk:'WAITS LONGER',sp:2},
 {id:'theo',n:'Theo',d:'wsour',look:{hair:'short',hairC:'#C9A15A',skin:'#EBC3A3',skin2:'#C99A7A',shirt:'#4A3A6A',eye:'#3A5A7A'},need:{type:'clean',n:2},hint:'A night with no walkouts',why:'No one walked out on your watch',perk:'+$2 A DRINK',sp:0},
 {id:'bea',n:'Bea',d:'paloma',look:{hair:'bun',hairC:'#1A1210',skin:'#D9A07A',skin2:'#B47E5A',shirt:'#C9783A',eye:'#2A160E',lip:'#A04040',lip2:'#C05A56'},need:{type:'night',n:10},hint:'Reach Night 10',why:'Wandered in on Night 10',perk:'+10% TIPS',sp:1}];

const NAMES=['Avery','Jules','Kenji','Leah','Omar','Felix','Gwen','Hugo','Ines','Jamal','Kit','Luca','Mina','Noor','Otis','Pia','Quinn','Rafi','Sana','Tess','Uma','Vic','Wren','Xavi','Yara','Zeke','Cleo','Desi','Eli','Fern','Gus','Hana','Ivy','Ruth','Sam','Lou','Max','Ada','Ben','Cal'];

/* ---------- lounge layout (390 x 600) ---------- */
const LINE=[[64,214],[64,282],[64,350],[64,418],[64,486]];
const DOOR=[40,640];
const SEATPOS=[[109,170],[155,170],[201,170],[255,52],[255,99],
 [338,240],[338,284],[338,392],[338,436],[160,562],[214,568],[268,562],[156,478],[262,478]];
const EXTRA_SEATS={stools2:[[109,206],[201,206]],booth:[[244,240],[244,284],[244,392],[244,436]],hightop:[[178,430],[214,430]]};
/* ---------- save ---------- */
const KEY='lastcall.v2';
const fresh=()=>({v:2,name:'',bar:'Last Call',night:1,xp:0,bank:0,up:{},decor:{},regs:{},great:{},sound:true,music:true,vib:true,seenHow:false,started:false,best:{},stats:{served:0}});
let save=fresh();
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&s.v===2)save=Object.assign(fresh(),s)}catch(e){}
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(save))}catch(e){}};

/* ---------- utils ---------- */
const rngOf=str=>{let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}let a=h>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const FR={.25:'¼',.5:'½',.75:'¾'};
const oz=a=>{const w=Math.floor(a+1e-6),f=+(a-w).toFixed(2);return (w||!FR[f]?w:'')+(FR[f]||'')};
const money=v=>'$'+(Math.round(v*100)/100).toFixed(2);
const money0=v=>'$'+Math.floor(v);
const rankOf=xp=>{let r=0;RANKS.forEach((x,i)=>{if(xp>=x[0])r=i});return r};
const art=n=>`art/${n}.svg`;
const drinkArt=k=>`art/drinks/${DR[k].a}.svg`;
const icon=n=>`art/icon-${n}.svg`;
const dlist=night=>DORDER.filter(k=>DR[k].night<=night);
const glassesFor=night=>GLORDER.filter(g=>GL[g].night<=night);
const ingsFor=drinks=>RAILORDER.filter(i=>drinks.some(k=>DR[k].i.some(x=>x[0]===i)));
const seatsOwned=()=>BASE_SEATS+DECOR.reduce((s,d)=>s+(save.decor[d.id]&&d.seats?d.seats:0),0);
const MAXSEATS=BASE_SEATS+DECOR.reduce((s,d)=>s+(d.seats||0),0);
let toastT=0;
function toast(m){const t=$('toast');t.innerHTML=`<div>${esc(m)}</div>`;clearTimeout(toastT);toastT=setTimeout(()=>t.innerHTML='',2200)}
function buzz(ms=12){if(save.vib)try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}}

/* ---------- sound ---------- */
let AC=null;
function snd(f,d=.12,type='sine',v=.06){if(!save.sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,AC.currentTime);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
const chime=()=>{snd(880,.15);setTimeout(()=>snd(1320,.22),90)};
const coin=()=>{snd(1568,.08,'triangle',.05);setTimeout(()=>snd(2093,.12,'triangle',.05),70)};
// soft lounge music: slow jazzy chord loop
let musicT=null;
function music(on){clearInterval(musicT);musicT=null;if(!on||!save.music||!save.sound)return;const ch=[[220,277,330,415],[196,247,294,370],[175,220,262,330],[165,208,247,311]];let i=0;
 const play=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();ch[i%4].forEach((f,k)=>{const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f;const t=AC.currentTime+k*.04;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.012,t+.3);g.gain.exponentialRampToValueAtTime(.0001,t+2.6);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+2.7)});i++}catch(e){}};
 play();musicT=setInterval(play,2800)}

/* ---------- small svgs ---------- */
const heartSVG=on=>`<svg viewBox="0 0 12 12"><path d="M6 10.5S1 7.4 1 4.2C1 2.6 2.2 1.5 3.6 1.5c1 0 1.9.6 2.4 1.4.5-.8 1.4-1.4 2.4-1.4C9.8 1.5 11 2.6 11 4.2c0 3.2-5 6.3-5 6.3z" fill="${on?'#FFC977':'none'}" stroke="#FFC977" stroke-opacity="${on?1:.45}" stroke-width="1.1"/></svg>`;
const starSVG=on=>`<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.2 6.6.7-5 4.5 1.4 6.6L12 17.1 6.1 20.5l1.4-6.6-5-4.5 6.6-.7z" fill="${on?'#FFC977':'none'}" stroke="#FFC977" stroke-opacity="${on?1:.4}" stroke-width="1.3" stroke-linejoin="round" ${on?'style="filter:drop-shadow(0 0 5px #F4A24C)"':''}/></svg>`;
const lockSVG='<svg width="10" height="11" viewBox="0 0 10 11"><rect x="1.5" y="4.5" width="7" height="5.5" rx="1.2" fill="#F3E6D0" fill-opacity=".6"/><path d="M3 4.5V3a2 2 0 0 1 4 0v1.5" fill="none" stroke="#F3E6D0" stroke-opacity=".6" stroke-width="1.2"/></svg>';
const checkSVG='<svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#8CD9D9" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function bottleSVG(id){const b=ING[id].b,lbl=ING[id].n.split(' ')[0].slice(0,7).toUpperCase();
 return `<svg viewBox="0 0 34 108" width="34" height="108"><path d="M11 21H23V37C23 39.6 25.3 42.3 30 45C32.6 47 34 50.6 34 56V108H0V56C0 50.6 1.3 47 4 45C8.6 42.3 11 39.6 11 37V21Z" fill="${b[0]}"/><path d="M3 59H31V106H3V59Z" fill="${b[1]}"/><path d="M5 60H27V105H5V60Z" fill="${b[2]}"/><path opacity=".55" d="M13 24H16V40C8.6 45.3 5 50.6 5 56V70H2V56C2 49.3 5.6 43.6 13 39V24Z" fill="#fff"/><rect x="5" y="73" width="24" height="22" rx="2" fill="${b[3]}"/><text x="17" y="87" text-anchor="middle" font-family="Courier Prime,monospace" font-weight="700" font-size="5.2" fill="#2B2622">${lbl}</text><rect x="9" y="15" width="16" height="7" rx="2" fill="#293D48"/><path d="M13 16V8C13 6 14 4.6 16 4L25 0L27 4L19 8V16H13Z" fill="#B9C4C8"/></svg>`}
const bottleHTML=id=>ING[id].a?`<img src="${art('bottle-'+ING[id].a)}" alt="">`:bottleSVG(id);

/* ---------- portraits (rim-lit) ---------- */
function pshapes(o){const fr=o.faceRx||21;
 const hairBack=o.hair==='long'?`<path d="M32 58C28 24 47 18 60 18s34 6 29 38l3 38c-9 6-18 1-19-10H47c-1 11-11 16-20 10z" class="h"/>`:o.hair==='bun'?`<circle cx="60" cy="16" r="11" class="h"/>`:o.hair==='curly'?`<circle cx="44" cy="34" r="12" class="h"/><circle cx="60" cy="26" r="14" class="h"/><circle cx="76" cy="34" r="12" class="h"/><circle cx="38" cy="48" r="8" class="h"/><circle cx="82" cy="48" r="8" class="h"/>`:'';
 const hairTop=o.hair==='short'?`<path d="M37 52C33 24 52 18 64 21c15 2 24 11 19 31-3-9-11-15-23-15-11 0-19 5-23 15z" class="h"/>`:o.hair==='long'?`<path d="M38 52c1-19 13-28 26-26 13 2 21 11 19 26-6-11-16-15-27-12-8 2-14 6-18 12z" class="h"/>`:o.hair==='curly'?`<path d="M40 46c2-12 10-18 20-18s18 6 20 18c-6-6-12-8-20-8s-14 2-20 8z" class="h"/>`:o.hair==='bald'?'':`<path d="M38 50c0-18 12-26 22-26s22 8 22 26c-5-9-13-13-22-13s-17 4-22 13z" class="h"/>`;
 const beard=o.beard?`<path d="M39 56c1 22 12 30 21 30s20-8 21-30c-5 8-10 11-14 11-3-2-11-2-14 0-4 0-9-3-14-11z" class="h"/>`:'';
 return {hairBack,hairTop,beard,body:`<path d="M4 124c3-30 25-40 56-40s53 10 56 40z" class="s"/>`,neck:`<path d="M51 66h18v22c-4 4-14 4-18 0z" class="k2"/>`,ears:`<ellipse cx="38.5" cy="55" rx="4" ry="6" class="k"/><ellipse cx="81.5" cy="55" rx="4" ry="6" class="k"/>`,face:`<ellipse cx="60" cy="52" rx="${fr}" ry="25" class="k"/>`}}
let pid=0;
function silSVG(o){const s=pshapes(o),u='s'+(pid++);const all=s.hairBack+s.body+s.neck+s.face+s.hairTop+s.beard;const g=(f,dx,dy=0)=>`<g transform="translate(${dx} ${dy})">${all.replace(/class="[a-z0-9]+"/g,`fill="${f}"`)}</g>`;
 return `<svg viewBox="0 0 120 120"><defs><radialGradient id="${u}" cx=".8" cy=".2" r=".95"><stop offset="0" stop-color="#2E2630"/><stop offset=".5" stop-color="#141D2C"/><stop offset="1" stop-color="#0A1220"/></radialGradient></defs><rect width="120" height="120" fill="url(#${u})"/>${g('#F2A541',2.6,-1)}${g('#3FA6A8',-2.6,0)}${g('#070C16',0)}${s.ears.replace(/class="[a-z0-9]+"/g,'fill="#070C16"')}</svg>`}
const EXTRA={marco:{cloth:'<path d="M44 86l16 22 16-22-6-2-10 12-10-12z" fill="#E8DCC4"/><path d="M50 86l10 14 10-14 6 2-16 22-16-22z" fill="#2F7F86"/><path d="M34 92l18 28-12 4-14-26zM86 92l-18 28 12 4 14-26z" fill="#1C2A3A"/>',detail:'<path d="M50 74l1.5 6M55 77l1 5M60 78v5M65 77l-1 5M70 74l-1.5 6" stroke="#0E0805" stroke-width=".9" opacity=".6" stroke-linecap="round"/><path d="M52 69q8-3 16 0" fill="none" stroke="#1A100C" stroke-width="2.2" stroke-linecap="round"/><path d="M62 24c8 0 14 4 18 12" fill="none" stroke="#F2A541" stroke-width="1" opacity=".6" stroke-linecap="round"/>'},
 priya:{cloth:'<path d="M42 86q18 20 36 0" fill="none" stroke="#E2C27D" stroke-width="1.4"/><circle cx="60" cy="96" r="2.4" fill="#E2C27D"/>',detail:'<circle cx="37.5" cy="64" r="2.8" fill="none" stroke="#E2C27D" stroke-width="1.4"/><circle cx="82.5" cy="64" r="2.8" fill="none" stroke="#E2C27D" stroke-width="1.4"/><path d="M66 28c10 2 16 10 17 22M84 58l2 30" fill="none" stroke="#F2A541" stroke-width="1" opacity=".55" stroke-linecap="round"/>'},
 june:{cloth:'<path d="M46 84q14 8 28 0v8q-14 8-28 0z" fill="#93394B"/>',detail:'<path d="M54 10c6-2 12 0 15 6M60 30c8 1 14 6 16 14" fill="none" stroke="#F2A541" stroke-width="1" opacity=".7" stroke-linecap="round"/><g fill="#7A4A2A" opacity=".55"><circle cx="49" cy="61" r=".7"/><circle cx="52" cy="62" r=".7"/><circle cx="68" cy="62" r=".7"/><circle cx="71" cy="61" r=".7"/></g>'}};
function rimSVG(o){const s=pshapes(o),u='r'+(pid++),x=EXTRA[o.k]||{};
 const silo=s.hairBack+s.body+s.neck+s.face+s.hairTop+s.beard;
 const g=(f,dx,dy=0)=>`<g transform="translate(${dx} ${dy})">${silo.replace(/class="[a-z0-9]+"/g,`fill="${f}"`)}</g>`;
 const col=t=>t.replace(/class="h"/g,`fill="${o.hairC}"`).replace(/class="s"/g,`fill="${o.shirt}"`).replace(/class="k2"/g,`fill="${o.skin2}"`).replace(/class="k"/g,`fill="${o.skin}"`);
 const shade=t=>t.replace(/class="[a-z0-9]+"/g,`fill="url(#${u}s)"`);const L=t=>t?col(t)+shade(t):'';
 const eye=cx=>`<path d="M${cx-4.5} 53.2q4.5-3.6 9 0q-4.5 2.6-9 0z" fill="#EADCC6"/><circle cx="${cx+.3}" cy="53" r="2" fill="${o.eye||'#2A1A14'}"/><circle cx="${cx+1}" cy="52.3" r=".6" fill="#fff"/><path d="M${cx-4.8} 52.9q4.8-4 9.6 0" fill="none" stroke="#1A100C" stroke-width="1.2" stroke-linecap="round"/>`;
 const lips=o.beard?`<path d="M55 71.5q5-2 10 0q-5 2.5-10 0z" fill="#7A4434"/>`:`<path d="M54.5 70q2.8-1.8 5.5-.4q2.7-1.4 5.5.4q-2.7 1-11 0z" fill="${o.lip||'#8E4A44'}"/><path d="M54.5 70q5.5 4.2 11 0q-5.5 1.6-11 0z" fill="${o.lip2||'#A85A52'}"/>`;
 return `<svg viewBox="0 0 120 120"><defs><radialGradient id="${u}b" cx=".8" cy=".2" r=".95"><stop offset="0" stop-color="#3A2A22"/><stop offset=".45" stop-color="#16202F"/><stop offset="1" stop-color="#0A1220"/></radialGradient><linearGradient id="${u}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#06101C" stop-opacity=".6"/><stop offset=".55" stop-color="#06101C" stop-opacity=".1"/><stop offset=".8" stop-color="#F2A541" stop-opacity="0"/><stop offset="1" stop-color="#F2A541" stop-opacity=".3"/></linearGradient></defs><rect width="120" height="120" fill="url(#${u}b)"/>${g('#F2A541',2.8,-1)}${g('#3FA6A8',-2.6,0)}${L(s.hairBack)}${L(s.body)}${x.cloth||''}${L(s.neck)}${L(s.ears)}${L(s.face)}<path d="M42 60c2 10 8 16 14 17-9 0-15-8-14-17z" fill="#06101C" opacity=".15"/><ellipse cx="72" cy="61" rx="5" ry="3" fill="#E06A4C" opacity=".18"/>${eye(51)}${eye(69)}<path d="M45 47.5q5-3.4 10-1.6M65 45.9q5-1.8 10 1.6" fill="none" stroke="${o.brow||o.hairC}" stroke-width="2.6" stroke-linecap="round"/><path d="M59 53c-1 4-3 7-3.4 9.6 1.4 1.2 3.6 1.4 5.6.4" fill="none" stroke="${o.skin2}" stroke-width="1.5" stroke-linecap="round"/>${lips}${L(s.hairTop)}${L(s.beard)}${x.detail||''}<path d="M79 38c6 8 6 21 0 32" fill="none" stroke="#F2A541" stroke-width="1.4" stroke-linecap="round" opacity=".85"/></svg>`}
const portrait=(r,met)=>`<div class="pt">${met?rimSVG(r.look):silSVG(r.look)}</div>`;

/* ---------- glass + liquid ---------- */
function hOf(g,f){f=Math.max(0,f);const h=g.sh==='cone'?Math.cbrt(f):g.sh==='bowl'?Math.sqrt(f):f;return g.bot-(g.bot-g.top)*Math.min(h,1.04)}
function garnSVG(id,g){const [x1,x2,y]=g.rim,cx=(x1+x2)/2;
 return {limeWedge:`<path d="M${x2-8} ${y-14} L${x2+14} ${y-1} L${x2-4} ${y+9}Z" fill="#9CCC4A" stroke="#4F7D1E" stroke-width="2"/><path d="M${x2-5} ${y-9} L${x2+7} ${y-1} L${x2-2} ${y+4}" fill="#E6F5B0"/>`,
 limeWheel:`<g transform="translate(${x2-4} ${y-4})"><circle r="13" fill="#CFE98A" stroke="#5D9128" stroke-width="3"/><path d="M0-12V12M-12 0H12M-8.5-8.5 8.5 8.5M8.5-8.5-8.5 8.5" stroke="#5D9128" stroke-width="1.3"/></g>`,
 lemonWheel:`<g transform="translate(${x2-4} ${y-4})"><circle r="13" fill="#F8EC9A" stroke="#D9B92A" stroke-width="3"/><path d="M0-12V12M-12 0H12M-8.5-8.5 8.5 8.5M8.5-8.5-8.5 8.5" stroke="#D9B92A" stroke-width="1.3"/></g>`,
 orangeWheel:`<g transform="translate(${x1+6} ${y-4})"><circle r="14" fill="#FBC47A" stroke="#E8761A" stroke-width="3"/><path d="M0-13V13M-13 0H13M-9-9 9 9M9-9-9 9" stroke="#E8761A" stroke-width="1.3"/></g>`,
 orangePeel:`<path d="M${x1+14} ${y+2} q-12 -8 -4 -18 q8 -10 -2 -18" fill="none" stroke="#FF8A1F" stroke-width="6" stroke-linecap="round"/>`,
 cherry:`<circle cx="${cx-6}" cy="${y+12}" r="6.5" fill="#D61F3C"/><circle cx="${cx-8}" cy="${y+10}" r="1.8" fill="#fff" opacity=".7"/><path d="M${cx-6} ${y+6} Q${cx-2} ${y-10} ${cx+8} ${y-14}" stroke="#4D7A1D" stroke-width="2" fill="none"/>`,
 olive:`<path d="M${cx-22} ${y-16} L${cx+8} ${y+26}" stroke="#D8C08A" stroke-width="2.5"/><ellipse cx="${cx}" cy="${y+16}" rx="7" ry="5.5" transform="rotate(54 ${cx} ${y+16})" fill="#7D9A2E"/><circle cx="${cx+2}" cy="${y+17}" r="2" fill="#D6402C"/>`,
 mint:`<g fill="#3FAE54"><ellipse cx="${x1+16}" cy="${y-8}" rx="6" ry="11" transform="rotate(-25 ${x1+16} ${y-8})"/><ellipse cx="${x1+26}" cy="${y-10}" rx="6" ry="11" transform="rotate(20 ${x1+26} ${y-10})"/><ellipse cx="${x1+21}" cy="${y-18}" rx="5" ry="9"/></g>`,
 beans:`<g fill="#4A2512" stroke="#2A1208"><ellipse cx="${cx-9}" cy="${hOf(g,.9)}" rx="4" ry="3"/><ellipse cx="${cx}" cy="${hOf(g,.9)-1}" rx="4" ry="3"/><ellipse cx="${cx+9}" cy="${hOf(g,.9)}" rx="4" ry="3"/></g>`,
 pineapple:`<g transform="translate(${x2-2} ${y-6})"><path d="M-14 10 L0 -12 L14 10Z" fill="#F6D45A" stroke="#C99A1A" stroke-width="2"/><path d="M-6-14l6 6 6-6-3 10h-6z" fill="#5A9A3A"/></g>`,
 saltRim:`<path d="M${x1} ${y} L${x2} ${y}" stroke="#FFFFFF" stroke-width="5" stroke-dasharray="2 2"/>`}[id]||''}
function glassSVG(tk,o={}){const g=GL[tk.glass];let acc=0,lay='';
 for(const [i,a] of tk.seq){const y0=hOf(g,acc/g.vol);acc+=a;const y1=hOf(g,acc/g.vol);lay+=`<rect x="0" y="${y1.toFixed(1)}" width="120" height="${Math.max(0,y0-y1+.6).toFixed(1)}" fill="${ING[i].c}"/>`}
 const cid='c'+tk.id+(o.k||'');
 let ice='';if(tk.ice){const b=g.bot,t2=Math.max(g.top,b-64);ice=[[.3,.2],[.6,.38],[.38,.62],[.62,.82]].map(([fx,fy],k)=>{const x=g.rim[0]+(g.rim[1]-g.rim[0])*fx-9,y=b-(b-t2)*fy-9;return `<rect x="${x}" y="${y}" width="18" height="18" rx="4" transform="rotate(${k*17-10} ${x+9} ${y+9})" fill="#ffffff40" stroke="#ffffffb0" stroke-width="1.2"/>`}).join('')}
 let gl='';if(o.guide){const d=DR[tk.drink],tt=d.i.reduce((s,x)=>s+x[1],0),y=hOf(g,tt/g.vol);gl=`<path d="M0 ${y} H120" stroke="#FFC977" stroke-width="1.6" stroke-dasharray="4 3"/>`}
 const over=acc>g.vol+.05?`<g fill="${ING[tk.seq.at(-1)[0]].c}"><circle cx="${g.rim[0]-3}" cy="${g.rim[2]+18}" r="3"/><circle cx="${g.rim[1]+3}" cy="${g.rim[2]+30}" r="3.5"/><ellipse cx="60" cy="156" rx="40" ry="3" opacity=".7"/></g>`:'';
 const gar=(tk.garn||[]).map(x=>garnSVG(x,g)).join('');
 const sh=o.shadow?`<ellipse cx="60" cy="152" rx="44" ry="5" fill="#000" opacity=".35"/>`:'';
 return `<svg viewBox="-8 -24 136 184"><defs><clipPath id="${cid}"><path d="${g.i}"/></clipPath></defs>${sh}
 ${g.mug?`<path d="${g.o}" fill="none" stroke="#B8682E" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`:''}
 <path d="${g.i}" fill="#ffffff10"/><g clip-path="url(#${cid})">${lay}${ice}${gl}<rect x="${g.rim[0]+6}" y="0" width="5" height="160" fill="#ffffff" opacity=".14"/></g>
 ${g.mug?`<path d="${g.i}" fill="#C8763A" opacity=".55"/><path d="${g.o}" fill="none" stroke="#E79A5C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`:`<path d="${g.o}" fill="none" stroke="#E8F2F5" stroke-opacity=".85" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`}
 ${gar}${over}</svg>`}
/* ---------- navigation ---------- */
const SCR=['home','welcome','howto','drinks','bar','shop','regs','chal','end','game'];
let cur='home';
function go(id){cur=id;$('toast').innerHTML='';SCR.forEach(s=>$(s).classList.toggle('hidden',s!==id));closeModal();
 ({home:renderHome,howto:()=>renderHow(0),drinks:renderDrinks,bar:renderBar,shop:renderShop,regs:renderRegs,chal:renderChal,welcome:renderWelcome}[id]||(()=>{}))();
 if(id!=='game')music(false)}
function modal(html,cls=''){$('modal').innerHTML=`<div class="modal ${cls}">${html}</div>`}
function closeModal(){$('modal').innerHTML=''}

/* ---------- home ---------- */
function renderHome(){
 const r=RANKS[rankOf(save.xp)][1];
 $('h-meta').textContent=save.started?`NIGHT ${save.night}  ·  ${r.toUpperCase()}  ·  ${money0(save.bank)} TIPS`:'YOUR BAR IS WAITING';
 $('b-cont').textContent=save.started?`Continue · Night ${save.night}`:'Start your first night';
}
function newGameCheck(){
 if(!save.started){startCareer();return}
 const met=REGS.filter(r=>save.regs[r.id]).length,dec=Object.keys(save.decor).length;
 modal(`<div class="card" style="border-color:rgba(240,128,120,.6)"><svg width="42" height="42" viewBox="0 0 42 42"><circle cx="21" cy="21" r="19.5" fill="none" stroke="#F08078" stroke-width="1.5"/><path d="M21 11v13" stroke="#F08078" stroke-width="2.2" stroke-linecap="round"/><circle cx="21" cy="30" r="1.6" fill="#F08078"/></svg>
 <h2 class="neon" style="font-size:44px;color:#FFEDE6;text-shadow:0 0 10px rgba(240,128,120,.8)">Start over?</h2>
 <p class="mut" style="margin:0;font-size:14px">This wipes your bar and starts again from Night 1. You'll lose:</p>
 <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">${[`Night ${save.night}`,`${money0(save.bank)} tips`,`${dlist(save.night).length} drinks`,`${dec} decor`,`${met} regulars`].map(s=>`<span class="pill" style="background:rgba(240,128,120,.12);border:1px solid rgba(240,128,120,.5);color:#FFBFB8">${s}</span>`).join('')}</div>
 <div style="display:grid;gap:10px;width:100%;margin-top:6px"><button class="btn p" data-close>Keep my bar</button><button class="btn o" id="b-wipe" style="border-color:rgba(240,128,120,.8);color:#F08078">Start over</button></div></div>`);
}
function wipe(){const keep={name:save.name,bar:save.bar,sound:save.sound,music:save.music,vib:save.vib,seenHow:save.seenHow};save=Object.assign(fresh(),keep);persist();closeModal();welcomeMode='new';go('welcome')}

/* ---------- welcome ---------- */
let welcomeMode='first';
function renderWelcome(){$('w-name').value=save.name||'';$('w-bar').value=welcomeMode==='new'?'':(save.bar&&save.bar!=='Last Call'?save.bar:'');
 const t=document.querySelector('#welcome .cap');if(t)t.textContent=welcomeMode==='new'?'Fresh start · name your new bar':'Welcome behind the bar';
 const sb=document.querySelector('#wform button[type=submit]');if(sb)sb.textContent=welcomeMode==='new'?'Open night 1':'Open the bar';
 const nt=document.querySelector('#wform p');if(nt)nt.style.display=save.seenHow?'none':''}

/* ---------- how to play ---------- */
const HOW=[
 {t:'Take the order',b:'Guests line up at the bar. Tap one to take their order. The whole recipe is printed on their ticket.',art:()=>`<div style="transform:scale(1.25)">${slipHTML({id:0,no:12,drink:'ofash',glass:null,seq:[],garn:[],bit:0},true)}</div>`},
 {t:'Pour',b:'Pick the glass, then hold a bottle on the rail. Let go when the pour count hits the line.',art:()=>`<img src="${art('glass-rocks-glass')}" style="height:120px"><img src="${art('bottle-whiskey')}" style="height:150px;transform:rotate(-35deg) translateY(-30px)">`},
 {t:'Mix',b:'Circle your finger to stir, or hold to shake. Stop while the meter is in the glowing zone.',art:()=>`<img src="${art('mixglass')}" style="height:190px"><img src="${art('shaker')}" style="height:170px">`},
 {t:'Garnish & serve',b:'Drag the garnish onto the rim, add any dashes, then swipe up to serve.',art:()=>`<img src="${art('caddy-steel-tray')}" style="width:300px;position:absolute;bottom:60px"><img src="${art('caddy-lime-wedges')}" style="height:70px;position:absolute;left:40px;bottom:94px"><img src="${art('caddy-maraschino-cherries')}" style="height:70px;position:absolute;left:140px;bottom:94px"><img src="${art('caddy-orange-peel-twists')}" style="height:70px;position:absolute;left:230px;bottom:94px">`},
 {t:'Tips & walkouts',b:'Great drinks earn big tips. Make guests wait too long and they walk out. Keep the line moving until closing.',art:()=>`<img src="${art('tipjar')}" style="height:180px">`}];
let howI=0,howNext=null;
function renderHow(i){howI=i;const h=HOW[i];
 $('hw-body').innerHTML=`<div class="win">${h.art()}</div><div class="num">${i+1}</div><h2 class="neon">${h.t}</h2><p class="b">${h.b}</p>`;
 $('hw-dots').innerHTML=HOW.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('');
 $('hw-btns').innerHTML=(i?`<button class="btn o" id="hw-back">Back</button>`:'')+`<button class="btn p" id="hw-next" ${i?'':'style="grid-column:1/-1"'}>${i===HOW.length-1?(howNext?'Start shift':'Got it'):'Next'}</button>`;
 $('hw-skip').style.visibility=i===HOW.length-1?'hidden':'visible';}
function howDone(){save.seenHow=true;persist();if(howNext){const f=howNext;howNext=null;f()}else go('home')}

/* ---------- drinks ---------- */
let dFilter='all';
function renderDrinks(){
 const n=dlist(save.night).length;$('d-count').innerHTML=`<b>${n}</b>&nbsp;/ ${DORDER.length} UNLOCKED`;
 $('d-filters').innerHTML=['all',...GLORDER].map(g=>`<button data-df="${g}" class="${dFilter===g?'on':''}">${g==='all'?'ALL':GL[g].n.toUpperCase()}</button>`).join('');
 const ks=DORDER.filter(k=>dFilter==='all'||DR[k].g===dFilter),on=ks.filter(k=>DR[k].night<=save.night),off=ks.filter(k=>DR[k].night>save.night);
 const tile=(k,l)=>`<button class="dtile ${l?'lock':''}" data-drink="${k}"><img src="${drinkArt(k)}" alt=""><span>${l?'???':esc(DR[k].n)}</span>${l?`<span class="nt">${lockSVG} NIGHT ${DR[k].night}</span>`:''}</button>`;
 $('d-list').innerHTML=(on.length?`<div class="dsec">ON THE MENU</div><div class="dgrid">${on.map(k=>tile(k,0)).join('')}</div>`:'')+(off.length?`<div class="dsec">COMING UP</div><div class="dgrid">${off.map(k=>tile(k,1)).join('')}</div>`:'');
}
function recipeReceipt(k){const d=DR[k];
 const lines=d.i.map(([i,a])=>`<div class="ln"><span>${oz(a)} oz</span><i></i><span>${esc(ING[i].n.toLowerCase())}</span></div>`).join('')+(d.bit?`<div class="ln"><span>${d.bit} dash</span><i></i><span>bitters</span></div>`:'');
 const tags=[[d.m,METH[d.m].toUpperCase()],[GL[d.g].ic,GL[d.g].n.toUpperCase()],...d.gar.map(x=>[GARN[x][1],GARN[x][2]])].map(([ic,l])=>`<span class="tag"><img src="${icon(ic)}" alt="">${l}</span>`).join('');
 return `<div class="receipt"><div style="font-size:10px;letter-spacing:.12em;opacity:.6;margin-bottom:6px">RECIPE</div>${lines}<div class="tags" style="margin-top:12px">${tags}</div></div>`}
function drinkCard(k){const d=DR[k],on=d.night<=save.night;
 modal(`<div class="card" style="gap:10px"><img src="${drinkArt(k)}" style="height:150px;${on?'filter:drop-shadow(0 0 16px rgba(244,162,76,.45))':'filter:brightness(0) opacity(.45)'}" alt="">
 <div class="rname" style="font-size:22px">${on?esc(d.n.toUpperCase()):'???'}</div>
 <span class="pill ${on?'own':'lock'}">${on?checkSVG+' On the menu':lockSVG+' Unlocks night '+d.night}</span>
 ${on?`<div class="mut" style="font-size:13px">Night ${d.night} · ${METH[d.m]==='Build'?'Built':METH[d.m]==='Stir'?'Stirred':'Shaken'} · ${GL[d.g].n}</div>${recipeReceipt(k)}<div style="text-align:left;width:100%"><div class="cap" style="font-size:10px">Bartender's note</div><p style="margin:4px 0 0;font-size:14px">${NOTES[k]}</p></div>`:'<p class="mut" style="margin:0">Keep opening the bar to unlock this one.</p>'}
 <button class="btn o s" data-close>Close</button></div>`)}

/* ---------- the bar ---------- */
function loungeHTML(opts={}){
 let h=`<img class="bg" src="${art('lounge')}" alt="" style="position:absolute;inset:0;width:390px;height:600px">`;
 const D=save.decor;
 if(D.neon)h+=`<div class="glowd" style="left:60px;top:-30px;width:140px;height:90px;background:radial-gradient(rgba(255,120,170,.45),transparent 70%)"></div>`;
 if(D.lamp)[[297,265],[297,414],[214,517]].forEach(([x,y])=>h+=`<div class="glowd" style="left:${x-40}px;top:${y-40}px;width:80px;height:80px;background:radial-gradient(rgba(255,190,110,.45),transparent 70%)"></div>`);
 if(D.disco)h+=`<div class="glowd" style="left:110px;top:250px;width:160px;height:160px;background:radial-gradient(rgba(140,217,217,.35),transparent 70%)"></div>`+[[140,280],[230,300],[170,360],[250,380],[120,340]].map(([x,y])=>`<i class="glowd" style="left:${x}px;top:${y}px;width:5px;height:5px;background:#fff;box-shadow:0 0 6px #8CD9D9"></i>`).join('');
 if(D.mirror)h+=`<div class="glowd" style="left:24px;top:20px;width:160px;height:20px;border-radius:6px;background:linear-gradient(90deg,rgba(140,217,217,.0),rgba(140,217,217,.35),rgba(140,217,217,0))"></div>`;
 if(D.cart)h+=`<img src="${art('decor-cart')}" style="position:absolute;left:300px;top:530px;width:60px">`;
 if(D.booth)h+=`<div style="position:absolute;left:224px;top:214px;width:20px;height:96px;border-radius:8px;background:#1F6B4E;box-shadow:inset 0 0 0 3px #2A8A64"></div><div style="position:absolute;left:224px;top:366px;width:20px;height:96px;border-radius:8px;background:#1F6B4E;box-shadow:inset 0 0 0 3px #2A8A64"></div>`;
 if(D.stools2)[[109,206],[201,206]].forEach(([x,y])=>h+=`<div style="position:absolute;left:${x-13}px;top:${y-13}px;width:26px;height:26px;border-radius:50%;background:radial-gradient(#9A6A3A,#5A3A1E);border:2px solid #C9A45C"></div>`);
 if(D.hightop)h+=`<div style="position:absolute;left:180px;top:410px;width:30px;height:30px;border-radius:50%;background:radial-gradient(#7A4A2A,#3A2210);border:2px solid #C9A45C"></div>`;
 if(opts.pins)DECOR.filter(d=>D[d.id]).forEach(d=>h+=`<span class="pin" style="left:${d.pin[0]-40}px;top:${d.pin[1]}px"><i></i>${d.n.toUpperCase()}</span>`);
 return h}
function fitLounge(box,inner,mode){const w=box.clientWidth,h=box.clientHeight;const s=mode==='cover'?Math.max(w/390,h/600):Math.min(w/390,h/600);inner.style.transform=`scale(${s})`;inner.style.left=((w-390*s)/2)+'px';inner.style.top=(mode==='cover'?Math.min(0,(h-600*s)/2):(h-600*s)/2)+'px';return s}
function renderBar(){
 $('bar-bank').innerHTML=`<b>${money0(save.bank)}</b>&nbsp;TIPS`;
 $('bar-rank').textContent=`NIGHT ${save.night}  ·  ${RANKS[rankOf(save.xp)][1].toUpperCase()}`;
 $('bar-win').innerHTML=`<div class="lw" id="bar-lw">${loungeHTML({pins:1})}</div><div class="fade"></div><button class="neon nm" id="b-rename" aria-label="Rename your bar">${esc(save.bar||'Last Call')}<svg width="14" height="14" viewBox="0 0 14 14" style="margin-left:8px;vertical-align:middle"><path d="M2 12l1-3 6.5-6.5 2 2L5 11z" fill="none" stroke="#FFC977" stroke-width="1.4" stroke-linejoin="round"/></svg></button>`;
 requestAnimationFrame(()=>{const b=$('bar-win');if(b)fitLounge(b,$('bar-lw'),'cover')});
 const upN=UPS.reduce((s,u)=>s+(save.up[u.id]||0),0),upMax=UPS.reduce((s,u)=>s+u.c.length,0);
 $('bar-stats').innerHTML=[[`${seatsOwned()} / ${MAXSEATS}`,'SEATS'],[`${upN} / ${upMax}`,'UPGRADES'],[`${Object.keys(save.decor).length} / ${DECOR.length}`,'DECOR']].map(([v,l])=>`<div class="panel"><b>${v}</b><small>${l}</small></div>`).join('');
 const met=REGS.filter(r=>save.regs[r.id]);
 $('bar-regs').innerHTML=`<div class="faces">${(met.length?met:REGS.slice(0,3)).slice(0,3).map(r=>portrait(r,!!save.regs[r.id])).join('')}</div><div style="flex:1;margin-left:12px"><div style="font-size:13px;letter-spacing:.1em">${met.length} REGULAR${met.length===1?'':'S'}</div><div style="font-size:10px;letter-spacing:.12em;color:var(--amber)">${REGS.length-met.length} MORE TO MEET</div></div><svg width="14" height="14" viewBox="0 0 14 14"><path d="M5 3l4 4-4 4" fill="none" stroke="#FFC977" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function renameBar(){modal(`<form class="card" id="rnform"><h2 class="neon" style="font-size:38px">Rename your bar</h2><div class="field" style="width:100%;text-align:left"><label for="rn-bar">BAR NAME</label><input id="rn-bar" maxlength="18" autocomplete="off" value="${esc(save.bar||'')}" placeholder="Last Call"></div><div style="display:grid;gap:10px;width:100%"><button class="btn p" type="submit">Save</button><button class="btn o s" type="button" data-close>Cancel</button></div></form>`);
 const i=$('rn-bar');i.focus();i.select();$('rnform').onsubmit=e=>{e.preventDefault();save.bar=(i.value||'').trim().slice(0,18)||'Last Call';persist();closeModal();renderBar();toast('Your bar is now '+save.bar)}}
/* ---------- shop ---------- */
let shopTab='decor';
function renderShop(){
 $('shop-bank').innerHTML=`<b>${money0(save.bank)}</b>&nbsp;TIPS`;
 document.querySelectorAll('#shop-tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===shopTab));
 $('shop-note').textContent=shopTab==='decor'?'MAKE IT YOURS  ·  SOME PIECES ADD SEATS':'HELPS YOU ON SHIFT  ·  STACKS BY LEVEL';
 if(shopTab==='decor'){
  $('shop-list').innerHTML=`<div class="sgrid">${DECOR.map(d=>{const own=save.decor[d.id],lock=d.night>save.night,poor=save.bank<d.c;
   const p=own?`<span class="pill own">${checkSVG} In your bar</span>`:lock?`<span class="pill lock">${lockSVG} Night ${d.night}</span>`:`<span class="pill ${poor?'poor':'buy'}">$${d.c}</span>`;
   return `<button class="sitem panel ${own?'own':''} ${lock?'lock':''}" ${!own&&!lock?`data-buyd="${d.id}"`:''}>${d.seats?`<span class="seat">+${d.seats} SEATS</span>`:''}<div class="art"><img src="${art(d.a)}" alt=""></div><h4 style="${lock?'opacity:.5':''}">${d.n}</h4>${p}</button>`}).join('')}</div>`;
 }else{
  $('shop-list').innerHTML=UPS.map(u=>{const lv=save.up[u.id]||0,max=u.c.length,cost=u.c[lv],poor=save.bank<cost;
   const p=lv>=max?`<span class="pill own">${checkSVG} Maxed</span>`:`<span class="pill ${poor?'poor':'buy'}">$${cost}</span>`;
   return `<button class="urow panel" ${lv<max?`data-buyu="${u.id}"`:''}><div class="art"><img src="${art(u.a)}" alt=""></div><div style="flex:1"><h4>${u.n}</h4><p>${u.d}</p><div class="lv">${Array.from({length:max},(_,i)=>`<i class="${i<lv?'on':''}"></i>`).join('')}&nbsp;LV ${lv}/${max}</div></div>${p}</button>`}).join('');
 }}
function buyDecor(id){const d=DECOR.find(x=>x.id===id);if(save.decor[id])return;if(save.bank<d.c){toast(`You need ${money0(d.c-save.bank)} more in tips`);return}
 save.bank=Math.round((save.bank-d.c)*100)/100;save.decor[id]=1;persist();coin();chime();toast(`${d.n} added to your bar${d.seats?` (+${d.seats} seats)`:''}`);renderShop()}
function buyUp(id){const u=UPS.find(x=>x.id===id),lv=save.up[id]||0,c=u.c[lv];if(lv>=u.c.length)return;if(save.bank<c){toast(`You need ${money0(c-save.bank)} more in tips`);return}
 save.bank=Math.round((save.bank-c)*100)/100;save.up[id]=lv+1;persist();coin();chime();toast(`${u.n} is now level ${lv+1}`);renderShop()}

/* ---------- regulars ---------- */
function renderRegs(){const met=REGS.filter(r=>save.regs[r.id]).length;
 $('regs-count').innerHTML=`<b>${met}</b>&nbsp;/ ${REGS.length} MET`;
 $('regs-list').innerHTML=`<div class="rgrid">${REGS.map(r=>{const m=save.regs[r.id];
  if(!m)return `<div class="rcard lock">${portrait(r,0)}<div style="font-size:17px;letter-spacing:.14em;color:rgba(243,230,208,.45)">???</div><div style="font-size:9px;letter-spacing:.12em;color:rgba(243,230,208,.45)">TO MEET</div><div style="font-size:11px;letter-spacing:.08em;color:var(--amber);opacity:.85;text-transform:uppercase">${r.hint}</div></div>`;
  return `<div class="rcard panel">${portrait(r,1)}<div class="rname">${r.n.toUpperCase()}</div><div class="fav"><img src="${drinkArt(r.d)}" alt="">${DR[r.d].n.toUpperCase()}</div><div class="hearts">${[0,1,2,3,4].map(i=>heartSVG(i<m.h)).join('')}</div><span class="pill own" style="font-size:9px">${r.perk}</span></div>`}).join('')}</div>`}

/* ---------- challenge ---------- */
let incoming=null;
function parseCode(s){const m=String(s||'').trim().toUpperCase().match(/^([A-Z0-9]{4,5})(?:[-\s]+(\d+)(?:[-\s]+(.+))?)?$/);if(!m)return null;return{seed:m[1],score:m[2]!=null?+m[2]:null,name:m[3]?m[3].trim().slice(0,14):'Your friend',raw:String(s).trim()}}
function renderChal(){if(incoming&&!$('c-code').value)$('c-code').value=incoming.raw;updOpp()}
function updOpp(){const p=parseCode($('c-code').value);
 $('c-opp').innerHTML=p&&p.score!=null?`<div style="display:flex;align-items:center;gap:12px"><div style="width:44px;height:44px;border-radius:50%;background:rgba(63,166,168,.25);border:1px solid var(--teal);display:flex;align-items:center;justify-content:center;color:var(--teal2);font-size:20px">${esc(p.name[0]||'?')}</div><div style="flex:1"><div style="font-size:11px;letter-spacing:.12em" class="mut">${esc(p.name.toUpperCase())} SCORED</div><div style="font-size:24px;color:var(--amber)">${p.score.toLocaleString()}</div></div><span style="color:var(--amber);font-size:14px">Beat it →</span></div>`:''}
const newSeed=()=>{const c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<4;i++)s+=c[Math.floor(Math.random()*c.length)];return s};
/* ---------- shift setup ---------- */
let G=null;
const up=id=>(G&&G.mode==='career'&&save.up[id])||0;
function makeShift(mode,seed,opp){
 const night=mode==='challenge'?4:save.night,rng=rngOf(seed+'|'+mode);
 const drinks=dlist(night);
 const seats=mode==='challenge'?BASE_SEATS:seatsOwned();
 let n=mode==='challenge'?12:Math.min(28,8+Math.round(night*1.5)+Math.floor((seats-BASE_SEATS)/2));
 const fresh=mode==='career'?drinks.filter(k=>DR[k].night===night):[];
 const sched=[];const used=new Set();
 const gap=mode==='challenge'?16:Math.max(11,21-night*.7);
 for(let i=0;i<n;i++){let nm;do{nm=NAMES[Math.floor(rng()*NAMES.length)]}while(used.has(nm));used.add(nm);
  const drink=i<fresh.length&&i<3?fresh[i]:drinks[Math.floor(rng()*drinks.length)];
  sched.push({at:i<3?1+i*2.2:6+(i-3)*gap+(rng()-.5)*gap*.5,name:nm,drink,sp:Math.floor(rng()*3),hue:Math.floor(rng()*360),reg:null})}
 if(mode==='career'){const met=REGS.filter(r=>save.regs[r.id]&&DR[r.d].night<=night);
  met.forEach(r=>{if(rng()<.5){const i=1+Math.floor(rng()*(sched.length-1));const s=sched[i];if(s.reg)return;Object.assign(s,{name:r.n,drink:r.d,reg:r.id,sp:r.sp,hue:0});
   if(r.id==='june'){used.add('Kit');sched.splice(i+1,0,{at:s.at+3,name:'June\'s friend',drink:drinks[Math.floor(rng()*drinks.length)],sp:(r.sp+1)%3,hue:Math.floor(rng()*360),reg:null})}}})}
 sched.sort((a,b)=>a.at-b.at);
 const dayLen=Math.max(150,sched.at(-1).at+70);
 return {dayLen,mode,seed,opp,night,drinks,glasses:glassesFor(night),ings:ingsFor(drinks),sched,next:0,t:0,custs:[],tickets:[],active:null,station:null,
  score:0,tips:0,served:0,walk:0,avgs:[],perfect:{},great:{},paused:false,over:false,sheet:false,uid:1,ticketNo:10,lastCall:false,total:sched.length,newRegs:[],lineDirty:true,pair:null,afterServe:null,pouring:null};
}
const cust=id=>G.custs.find(c=>c.id===id);
const act=()=>G&&G.tickets.find(t=>t.id===G.active);
const reg=c=>c&&c.reg?REGS.find(r=>r.id===c.reg):null;
const inBar=id=>G.custs.some(c=>c.reg===id&&c.state!=='gone'&&c.state!=='leave');
const waitsLonger=c=>(c.reg==='priya'||c.reg==='nia')?1.5:1;
const allowed=(d,c)=>(38+6*d.i.length+(d.m!=='build'?10:0)+6*d.gar.length+(d.bit?4:0))*(1+.12*up('stools'))*waitsLonger(c);
const zone=m=>{const w=up('mat')?5:0;return m==='shake'?[62-w,80+w]:[55-w,70+w]};

function startCareer(){if(!save.seenHow){howNext=()=>startShift('career',newSeed());go('howto');return}startShift('career',newSeed())}
function startShift(mode,seed,opp){
 save.started=save.started||mode==='career';persist();
 G=makeShift(mode,seed,opp);
 go('game');
 $('st').classList.add('hidden');$('gmodal').innerHTML='';
 $('lw').innerHTML=loungeHTML()+`<div class="jar"><img src="${art('tipjar')}" alt=""><b id="g-tips">$0.00</b></div><div class="door" id="g-door"></div>`;
 fitGame();renderSlips();frameUI();music(true);
 toast(mode==='challenge'?`Challenge ${seed}. Same guests for both of you. Go!`:`Doors open. Night ${G.night}`);
}
let gScale=1;
function fitGame(){const b=$('lounge');if(!b||!G)return;const w=b.clientWidth,h=b.clientHeight-210;const s=Math.min(w/390,(h)/600);gScale=s;const lw=$('lw');lw.style.transform=`scale(${s})`;lw.style.left=((w-390*s)/2)+'px';lw.style.top=Math.max(44,(h-600*s)/2+30)+'px'}
addEventListener('resize',()=>{fitGame();if(cur==='bar'&&$('bar-lw'))fitLounge($('bar-win'),$('bar-lw'),'cover')});

/* ---------- customers ---------- */
function addCust(s){
 const pm=32*(1+.1*up('jukebox'));
 const c={id:G.uid++,name:s.name,drink:s.drink,reg:s.reg,sp:s.sp,hue:s.hue,state:'door',x:DOOR[0],y:DOOR[1],pmax:pm,pat:pm,line:-1,seat:-1};
 c.pmax*=waitsLonger(c);c.pat=c.pmax;
 G.custs.push(c);snd(660,.1,'triangle');snd(990,.18,'triangle');
 const el=document.createElement('button');el.className='cu';el.id='cu'+c.id;el.dataset.cu=c.id;el.setAttribute('aria-label',c.name);
 el.innerHTML=`<img src="${art('cust-customer-'+['one','two','three'][c.sp])}" alt="" style="${c.hue?`filter:hue-rotate(${c.hue}deg) saturate(1.1)`:''}"><svg class="ring" viewBox="0 0 58 62"><circle cx="29" cy="31" r="26" fill="none" stroke="rgba(0,0,0,.3)" stroke-width="3"/><circle id="rg${c.id}" cx="29" cy="31" r="26" fill="none" stroke="#FFC977" stroke-width="3" stroke-linecap="round" pathLength="100" stroke-dasharray="100 100" transform="rotate(-90 29 31)"/></svg><span class="bub" id="bb${c.id}"></span>${c.reg?`<span class="tagn">${c.name.toUpperCase()}</span>`:''}`;
 el.style.left=c.x+'px';el.style.top=c.y+'px';$('lw').appendChild(el);
 G.lineDirty=true;
}
function place(c,x,y){c.x=x;c.y=y;const e=$('cu'+c.id);if(e){e.style.left=x+'px';e.style.top=y+'px'}}
function layoutLine(){
 const q=G.custs.filter(c=>c.state==='door'||c.state==='line').sort((a,b)=>a.id-b.id);
 q.forEach((c,i)=>{if(i<LINE.length){if(c.state==='door'){c.state='line'}if(c.line!==i){c.line=i;place(c,LINE[i][0],LINE[i][1])}}else{c.state='door';c.line=-1;place(c,DOOR[0],DOOR[1])}});
 const d=q.length-LINE.length;$('g-door').textContent=d>0?`+${d} AT THE DOOR`:'';
 G.custs.forEach(updBubble);G.lineDirty=false;if(!G.tickets.length)renderSlips();
}
function freeSeats(){const taken=new Set(G.custs.filter(c=>c.state==='seat'||c.state==='drink').map(c=>c.seat));
 let pos=SEATPOS.map((p,i)=>i);if(G.mode==='career'){let k=SEATPOS.length;for(const id of Object.keys(EXTRA_SEATS)){EXTRA_SEATS[id].forEach(()=>{if(save.decor[id])pos.push(k);k++})}}
 return pos.filter(i=>!taken.has(i))}
const ALLSEATS=[...SEATPOS,...Object.values(EXTRA_SEATS).flat()];
function updBubble(c){const b=$('bb'+c.id);if(!b)return;
 if(c.state==='line'&&c.line===0||c.state==='line'){b.className='bub ord';b.textContent='!';b.style.display=''}
 else if(c.state==='seat'){b.className='bub';b.innerHTML=`<img src="${drinkArt(c.drink)}" alt="">`;b.style.display=''}
 else if(c.state==='leave'&&c.say){b.className='bub'+(c.mood==='mad'?' mad':'');b.textContent=c.say;b.style.fontSize='11px';b.style.display=''}
 else b.style.display='none'}
function takeOrder(id){
 const c=cust(id);if(!c||c.state!=='line')return;
 const fs=freeSeats();if(!fs.length){toast('No free seats. Serve someone first!');return}
 const seat=fs.find(i=>i<5)??fs[0];
 c.state='seat';c.seat=seat;c.orderAt=G.t;c.line=-1;
 const tk={id:G.uid++,no:++G.ticketNo,cust:c.id,drink:c.drink,glass:null,ice:false,pours:{},seq:[],mixed:null,mixP:0,garn:[],bit:0};
 G.tickets.push(tk);c.ticket=tk.id;place(c,ALLSEATS[seat][0],ALLSEATS[seat][1]);
 snd(520,.08,'square',.04);buzz();
 toast(`${c.reg?c.name+' wants the usual: ':''}${DR[c.drink].n}${c.reg?'':' for '+c.name}`);
 G.lineDirty=true;renderSlips();
 if(!G.station){openTicket(tk.id)}
}
function leave(c,say,mood){c.state='leave';c.leaveT=G.t;c.say=say;c.mood=mood;updBubble(c);const e=$('cu'+c.id);if(e){setTimeout(()=>{if(e)e.classList.add('leave')},900)}place(c,DOOR[0],DOOR[1]-40);G.lineDirty=true}
function walkout(c,pen){
 G.walk++;G.score=Math.max(0,G.score-pen);
 if(c.ticket){const pr=G.pair&&G.pair.includes(c.ticket);G.tickets=G.tickets.filter(t=>t.id!==c.ticket);if(pr){const o=G.pair.find(x=>x!==c.ticket);G.pair=null;if(G.active===c.ticket&&G.station&&G.tickets.some(t=>t.id===o)){G.active=o;renderStation()}}if(G.active===c.ticket){G.active=null;if(G.station){closeStation()}}}
 leave(c,'I\'m out','mad');snd(180,.35,'sawtooth',.06);buzz(60);toast(`${c.name} walked out (−${pen})`);renderSlips();
}

/* ---------- slips ---------- */
function slipHTML(tk,demo){const d=DR[tk.drink];
 const P=tk.glass&&tk.seq.length,M=tk.mixed||d.m==='build'&&P,Gr=tk.garn.length||tk.bit;
 const r=d.i.map(([i,a])=>`${oz(a).padEnd(3)}oz ${ING[i].n.toLowerCase()}`).join('\n')+(d.bit?`\n${d.bit} dash bitters`:'');
 const ic=[[d.m,METH[d.m].toUpperCase()],[GL[d.g].ic,GL[d.g].n.toUpperCase()],...d.gar.map(x=>[GARN[x][1],GARN[x][2]]),...(d.bit?[['bitters','BITTERS']]:[])].map(([a,l])=>`<span><img src="${icon(a)}" alt="">${l}</span>`).join('');
 return `<button class="slip ${!demo&&G&&tk.id===G.active?'on':''}" ${demo?'':`data-tk="${tk.id}"`}><div class="no">ORDER #${tk.no}</div>${demo?'':`<div class="ok"><i class="${P?'on':''}"></i><i class="${M?'on':''}"></i><i class="${Gr?'on':''}"></i></div>`}<img class="d" src="${drinkArt(tk.drink)}" alt=""><h5>${esc(d.n)}</h5><div class="r">${esc(r)}</div><div class="ic">${ic}</div></button>`}
function renderSlips(){if(!G)return;const s=$('slips');
 s.innerHTML=G.tickets.length?G.tickets.map(t=>slipHTML(t)).join(''):`<div class="noslip">${G.custs.some(c=>c.state==='line')?'Tap a guest in line to take their order':'Waiting for guests…'}</div>`}

/* ---------- loop ---------- */
let last=0;
function step(dt){
 G.t+=dt;
 while(G.next<G.sched.length&&G.sched[G.next].at<=G.t)addCust(G.sched[G.next++]);
 for(const c of G.custs){
  if(c.state==='line'||c.state==='door'){c.pat-=dt*(c.state==='door'?.4:1);if(c.pat<=0){G.walk++;G.score=Math.max(0,G.score-200);leave(c,'Ugh','mad');toast(`${c.name} gave up waiting (−200)`);snd(180,.35,'sawtooth',.06)}}
  else if(c.state==='seat'){const f=(G.t-c.orderAt)/allowed(DR[c.drink],c);if(f>2)walkout(c,250)}
  else if(c.state==='leave'&&G.t-c.leaveT>2){c.state='gone';$('cu'+c.id)?.remove()}
 }
 if(G.lineDirty)layoutLine();
 if(G.pouring)pourTick(dt);
 if(G.shaking)shakeTick(dt);
 if(!G.lastCall&&G.t>G.dayLen-30){G.lastCall=true;toast('Last call! 30 minutes to close');snd(740,.2,'triangle');setTimeout(()=>snd(740,.3,'triangle'),220)}
 frameUI();
 if(G.next>=G.sched.length&&!G.custs.some(c=>c.state!=='gone'))endShift();
}
function frameUI(){
 const m=18*60+Math.min(G.t,G.dayLen)/G.dayLen*360,hh=Math.floor(m/60)%24,mm=Math.floor(m%60/5)*5;
 const ck=$('g-clock');ck.textContent=G.t>G.dayLen?'CLOSING':((hh%12)||12)+':'+String(mm).padStart(2,'0')+(hh<24&&hh>=12?' PM':' AM');ck.classList.toggle('late',G.t>G.dayLen-30);
 $('g-night').innerHTML=G.mode==='challenge'?`<b>${G.seed}</b>`:`NIGHT <b>${G.night}</b>`;
 $('g-score').innerHTML=`<b>${G.score.toLocaleString()}</b>`;
 const tj=$('g-tips');if(tj)tj.textContent=money(G.tips);
 for(const c of G.custs){const r=$('rg'+c.id);if(!r)continue;let f=0,col='#FFC977';
  if(c.state==='line'||c.state==='door')f=c.pat/c.pmax;else if(c.state==='seat'){const x=(G.t-c.orderAt)/allowed(DR[c.drink],c);f=1-x/2;col=x<.7?'#7FD6A7':x<1?'#FFC977':'#F08078'}
  r.style.strokeDasharray=`${clamp(f,0,1)*100} 100`;r.style.stroke=col;r.parentNode.style.display=(c.state==='leave'||c.state==='gone')?'none':''}
 const bd=$('tab-bd');if(bd){const n=G.custs.filter(c=>c.state==='line').length;bd.textContent=n;bd.style.display=n?'':'none'}
}
function loop(ts){requestAnimationFrame(loop);const dt=Math.min(.1,Math.max(0,(ts-last)/1000));last=ts;if(!G||G.over||G.paused||G.sheet||cur!=='game')return;step(dt)}

/* ---------- scoring ---------- */
function pourScore(tk,d){let s=100;if(tk.glass!==d.g)s-=35;if(!!tk.ice!==!!d.ice)s-=15;
 d.i.forEach(([i,a])=>{const e=Math.abs((tk.pours[i]||0)-a);s-=Math.min(30,e*28*(ING[i].k==='m'?.45:1))});
 Object.keys(tk.pours).forEach(i=>{if(!d.i.some(x=>x[0]===i))s-=Math.min(30,tk.pours[i]*25+5)});
 const tot=Object.values(tk.pours).reduce((a,b)=>a+b,0);if(tk.glass&&tot>GL[tk.glass].vol+.05)s-=20;
 return Math.round(clamp(s,0,100))}
function mixScore(tk,d){if(d.m==='build')return !tk.mixed||tk.mixed==='build'?100:40;if(!tk.mixed||tk.mixed==='build')return 0;
 const z=zone(d.m),p=tk.mixP;let s=p>=z[0]&&p<=z[1]?100:Math.max(0,100-(p<z[0]?z[0]-p:p-z[1])*3.5);if(tk.mixed!==d.m)s*=.5;return Math.round(s)}
function garnScore(tk,d){let s=100;d.gar.forEach(x=>{if(!tk.garn.includes(x))s-=35});tk.garn.forEach(x=>{if(!d.gar.includes(x))s-=20});s-=Math.abs((d.bit||0)-tk.bit)*15;return Math.round(clamp(s,0,100))}
function waitScore(d,c){const o=(G.t-c.orderAt)-allowed(d,c);return Math.round(o<=0?100:clamp(100-o*1.4,0,100))}
const starsOf=a=>a>=90?3:a>=70?2:a>=45?1:0;

/* ---------- serve ---------- */
function serve(id){
 if(id)G.active=id;const tk=act();if(!tk)return;if(!tk.glass||!tk.seq.length){toast('Pour the drink before serving it');return}
 const d=DR[tk.drink],c=cust(tk.cust);
 const s={POUR:pourScore(tk,d),MIX:mixScore(tk,d),GARNISH:garnScore(tk,d),WAIT:waitScore(d,c)};
 const avg=(s.POUR+s.MIX+s.GARNISH+s.WAIT)/4;let pts=Math.round(avg*10);
 let mult=(1+.15*up('jar'))*(inBar('marco')?1.1:1)*(inBar('bea')?1.1:1)*(c.reg==='dante'?2:1);
 let tip=Math.round(d.p*(avg/100)**2*mult*100)/100+(c.reg==='theo'?2:0);
 if(inBar('rosa'))pts+=50;
 G.score+=pts;G.tips+=tip;G.served++;G.avgs.push(avg);
 if(avg>=80)G.great[tk.drink]=(G.great[tk.drink]||0)+1;if(avg>=90)G.perfect[tk.drink]=1;
 if(c.reg&&avg>=90&&G.mode==='career'){const m=save.regs[c.reg];if(m&&m.h<5){m.h++;persist()}}
 const say=avg>=90?'Perfect!':avg>=75?'Cheers!':avg>=50?'It\'s fine':'Ugh.';
 const partner=G.pair?G.pair.find(x=>x!==tk.id):null;G.pair=null;G.afterServe=partner&&G.tickets.some(t=>t.id===partner)?partner:null;
 G.tickets=G.tickets.filter(x=>x.id!==tk.id);G.active=null;closeStation();
 leave(c,say,avg>=50?'ok':'mad');
 avg>=75?chime():snd(300,.25,'sawtooth',.05);coin();buzz(20);
 const st=starsOf(avg);
 G.sheet=true;
 $('gmodal').innerHTML=`<div class="modal" style="align-items:flex-end;padding:0;background:rgba(4,8,16,.6)"><div class="sheet" style="width:100%"><div class="grab"></div>
 <img class="d" src="${drinkArt(tk.drink)}" alt=""><div style="font-size:15px;letter-spacing:.06em">${esc(d.n)}</div><div class="stars">${[0,1,2].map(i=>starSVG(i<st)).join('')}</div>
 <div class="rname">${esc(c.name.toUpperCase())}</div>
 <div class="bars">${Object.entries(s).map(([k,v])=>`<div><span>${k}</span><i><b style="width:${v}%"></b></i><span>${v}</span></div>`).join('')}</div>
 <div style="display:flex;justify-content:space-between;width:100%;font-size:18px;padding-top:4px;border-top:1px solid var(--line)"><span style="color:var(--amber)">★ +${pts}</span><span style="color:var(--amber)">+${money(tip)} tip</span></div>
 <button class="btn o s" id="b-nextord">Next order</button></div></div>`;
 renderSlips();
}
function nextOrder(){$('gmodal').innerHTML='';G.sheet=false;const id=G.afterServe&&G.tickets.some(t=>t.id===G.afterServe)?G.afterServe:(G.tickets[0]&&G.tickets[0].id);G.afterServe=null;if(id)openTicket(id)}

/* ---------- pause ---------- */
function pauseGame(){if(!G||G.over)return;endHolds();G.paused=true;music(false);
 const waiting=G.custs.filter(c=>c.state==='line'||c.state==='door').length;
 $('gmodal').innerHTML=`<div class="modal pause"><div class="card"><svg width="40" height="40" viewBox="0 0 40 40" style="filter:drop-shadow(0 0 6px #F4A24C)"><circle cx="20" cy="20" r="18.5" fill="none" stroke="#FFC977" stroke-width="1.5"/><rect x="14" y="12" width="4" height="16" rx="1.5" fill="#FFC977"/><rect x="22" y="12" width="4" height="16" rx="1.5" fill="#FFC977"/></svg>
 <h2 class="neon" style="font-size:46px">Paused</h2><div class="cap" style="font-size:12px">${G.mode==='career'?'Night '+G.night:'Challenge '+G.seed}  ·  ${$('g-clock').textContent}  ·  ${waiting} waiting</div>
 <span class="pill own" style="text-transform:none;letter-spacing:.02em;font-size:11px">The clock's stopped. Nobody walks out.</span>
 <div class="panel" style="width:100%;padding:0">${[['sound','Sound effects'],['music','Music'],['vib','Vibration']].map(([k,l])=>`<button class="tg ${save[k]?'on':''}" data-tg="${k}">${l}<i></i></button>`).join('')}</div>
 <div style="display:grid;gap:10px;width:100%"><button class="btn p" id="b-resume">Resume</button><button class="btn o" id="b-phow">How to play</button></div>
 <button id="b-quit" style="display:grid;gap:3px;padding:6px"><span style="color:var(--rose);letter-spacing:.14em;font-size:13px">QUIT SHIFT</span><span class="mut" style="font-size:10px">You'll lose tonight's score and tips</span></button></div></div>`}
function resume(){if(!G)return;G.paused=false;$('gmodal').innerHTML='';music(true)}
addEventListener('visibilitychange',()=>{if(document.hidden&&G&&!G.over&&cur==='game'&&!G.paused)pauseGame()});

/* ---------- end of shift ---------- */
function checkRegulars(){const out=[];
 for(const r of REGS){if(save.regs[r.id])continue;const n=r.need;let ok=false;
  if(n.type==='serve')ok=(save.great[n.d]||0)>=n.n;
  else if(n.type==='perfect')ok=!!G.perfect[n.d];
  else if(n.type==='night')ok=G.night>=n.n;
  else if(n.type==='clean')ok=G.night>=n.n&&G.walk===0&&G.served>=4;
  if(ok){save.regs[r.id]={h:1,night:G.night};out.push(r)}}
 return out}
function endShift(){
 G.over=true;endHolds();closeStation();music(false);
 const avg=G.avgs.length?G.avgs.reduce((a,b)=>a+b,0)/G.avgs.length:0;const tips=Math.round(G.tips*100)/100;
 const body=$('end-body');
 if(G.mode==='career'){
  Object.entries(G.great).forEach(([k,v])=>save.great[k]=(save.great[k]||0)+v);
  const r0=rankOf(save.xp);save.xp+=G.score;save.bank=Math.round((save.bank+tips)*100)/100;save.stats.served+=G.served;
  const newRegs=checkRegulars();const night=G.night;save.night++;persist();
  const r=rankOf(save.xp),nx=RANKS[r+1],pr=nx?(save.xp-RANKS[r][0])/(nx[0]-RANKS[r][0])*100:100;
  const tom=DORDER.filter(k=>DR[k].night===save.night),newGl=GLORDER.filter(g=>GL[g].night===save.night);
  const newIng=ingsFor(dlist(save.night)).filter(i=>!ingsFor(dlist(night)).includes(i));
  body.innerHTML=`<div style="padding:calc(var(--sat) + 40px) 24px calc(var(--sab) + 24px);display:grid;gap:14px">
  <h1 class="neon" style="font-size:56px;text-align:center">Closing time</h1><div class="cap" style="text-align:center;font-size:13px;opacity:.85">Night ${night}  ·  6 PM to midnight</div>
  <div class="stats" style="margin:4px 0 0;grid-template-columns:1fr 1fr">${[['SCORE',G.score.toLocaleString(),1],['TIPS',money(tips),1],['SERVED',`${G.served} of ${G.total}`,0],['WALKOUTS',G.walk,0]].map(([l,v,a])=>`<div class="panel" style="height:78px"><small style="color:var(--mut)">${l}</small><b style="font-size:25px;${a?'color:var(--amber)':''}">${v}</b></div>`).join('')}</div>
  <div style="display:flex;justify-content:center;align-items:center;gap:10px"><span class="mut" style="font-size:11px;letter-spacing:.12em">AVG DRINK</span><div class="stars" style="gap:3px">${[0,1,2].map(i=>starSVG(i<starsOf(avg))).join('').replace(/<svg /g,'<svg style="width:20px;height:20px" ')}</div></div>
  <div class="panel" style="padding:14px 16px;display:grid;gap:8px"><div style="display:flex;justify-content:space-between"><span style="letter-spacing:.1em">${RANKS[r][1].toUpperCase()}${r>r0?' <span style="color:var(--amber)">· PROMOTED!</span>':''}</span><span style="color:var(--amber);font-size:13px">+${G.score.toLocaleString()} tonight</span></div><div class="meter" style="height:10px"><div class="f" style="width:${pr}%"></div></div><small class="mut" style="font-size:11px">${nx?`${(nx[0]-save.xp).toLocaleString()} pts to ${nx[1]}`:'Top rank reached'}</small></div>
  ${tom.length||newGl.length?`<div class="panel" style="padding:14px 16px;display:grid;gap:10px"><div class="cap" style="font-size:11px">Tomorrow night</div>${newIng.length?`<div style="font-size:13px">NEW: ${newIng.map(i=>ING[i].n.toUpperCase()).join(', ')}</div>`:''}${newGl.length?`<div style="font-size:13px">NEW GLASS: ${newGl.map(g=>GL[g].n.toUpperCase()).join(', ')}</div>`:''}<div style="display:flex;gap:10px;overflow-x:auto">${tom.map(k=>`<div style="display:grid;justify-items:center;gap:4px;flex:none;width:84px"><img src="${drinkArt(k)}" style="height:70px" alt=""><span style="font-size:11px;text-align:center">${DR[k].n}</span></div>`).join('')}</div></div>`:''}
  ${newRegs.map(r=>`<span class="pill own" style="justify-self:center">${r.n.toUpperCase()} IS NOW A REGULAR</span>`).join('')}
  <div style="display:grid;gap:10px;margin-top:6px"><button class="btn p" id="b-nextn">Next night</button><div class="row2"><button class="btn o" data-go="bar">The Bar</button><button class="btn o" data-go="home">Home</button></div></div></div>`;
  go('end');
  if(newRegs.length)showNewRegular(newRegs,0,night);
 }else{
  const me=save.name||'You',code=`${G.seed}-${G.score}-${me.replace(/\s+/g,'').toUpperCase()}`;const o=G.opp;
  let head='Shift over',vs='';
  if(o&&o.score!=null){const w=G.score>o.score,t=G.score===o.score;head=t?'Dead even!':w?'You win!':`${o.name} wins`;
   const pl=(init,nm,sc,win,col)=>`<div class="panel" style="flex:1;display:grid;justify-items:center;gap:6px;padding:14px 6px;${win?'border:1.5px solid var(--amber);box-shadow:0 0 14px rgba(244,162,76,.35)':''}">${win?'<svg width="26" height="18" viewBox="0 0 26 18" style="filter:drop-shadow(0 0 4px #F4A24C)"><path d="M2 15L3 4l6 5 4-8 4 8 6-5 1 11z" fill="#FFC977"/><rect x="2" y="15" width="22" height="2.5" rx="1" fill="#FFC977"/></svg>':'<i style="height:18px"></i>'}<div style="width:54px;height:54px;border-radius:50%;border:1.5px solid ${col};background:${col}33;display:flex;align-items:center;justify-content:center;font-size:24px;color:${col}">${esc(init)}</div><div style="font-size:12px;letter-spacing:.12em" class="mut">${esc(nm.toUpperCase())}</div><div style="font-size:30px;color:${win?'var(--amber)':'var(--cream)'}">${sc.toLocaleString()}</div></div>`;
   vs=`<div style="display:flex;align-items:center;gap:8px">${pl(me[0],me+' (you)',G.score,w,'#FFC977')}<span class="neon" style="font-size:26px;opacity:.6">vs</span>${pl(o.name[0],o.name,o.score,!w&&!t,'#8CD9D9')}</div>`}
  const link=shareLink(G.seed,G.score,me);
  const msg=`I scored ${G.score.toLocaleString()} on Last Call challenge ${G.seed}. Can you beat it? Code: ${code}`+(link?' '+link:'');
  body.innerHTML=`<div style="padding:calc(var(--sat) + 40px) 24px calc(var(--sab) + 24px);display:grid;gap:14px">
  <div class="cap" style="text-align:center">Challenge · ${esc(G.seed)}</div><h1 class="neon" style="font-size:56px;text-align:center">${esc(head)}</h1>${vs}
  <div class="stats" style="margin:0;grid-template-columns:1fr 1fr">${[['SERVED',`${G.served} of ${G.total}`],['TIPS',money(tips)],['AVG DRINK',(avg/100*3).toFixed(1)+' ★'],['WALKOUTS',G.walk]].map(([l,v])=>`<div class="panel" style="height:70px"><small style="color:var(--mut)">${l}</small><b>${v}</b></div>`).join('')}</div>
  ${o&&o.score!=null?'':`<p class="mut" style="text-align:center;margin:0;font-size:14px">Send your code. Your friend plays the exact same guests.</p>`}
  <div class="panel" style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-style:dashed"><span><span class="mut" style="font-size:10px;letter-spacing:.14em">YOUR CODE&nbsp;</span> <span style="letter-spacing:.06em">${esc(code)}</span></span><button id="b-copy" style="color:var(--amber);font-size:12px;letter-spacing:.14em;height:40px">COPY</button></div>
  <div style="display:grid;gap:10px"><button class="btn p" id="b-sendc">${o&&o.score!=null?`Send to ${esc(o.name)}`:'Copy message to send'}</button><div class="row2"><button class="btn o" id="b-rematch">Rematch</button><button class="btn o" data-go="home">Home</button></div></div></div>`;
  body.dataset.msg=msg;body.dataset.code=code;go('end');
 }
}
function shareLink(seed,score,name){let framed=true;try{framed=window.self!==window.top}catch(e){}if(framed||!/^https?:$/.test(location.protocol))return '';return location.origin+location.pathname+'?c='+seed+'&s='+score+'&n='+encodeURIComponent(name)}
function showNewRegular(list,i,night){const r=list[i];if(!r)return;
 let rays='';for(let k=0;k<16;k++){const a=k*Math.PI/8,a2=a+.09;rays+=`<path d="M200 200L${(200+260*Math.cos(a)).toFixed(1)} ${(200+260*Math.sin(a)).toFixed(1)}L${(200+260*Math.cos(a2)).toFixed(1)} ${(200+260*Math.sin(a2)).toFixed(1)}z"/>`}
 const d=DR[r.d];
 modal(`<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;padding:calc(var(--sat) + 40px) 24px calc(var(--sab) + 24px);gap:10px;overflow:auto">
 <svg viewBox="0 0 400 400" style="position:absolute;left:50%;top:40px;width:420px;margin-left:-210px;pointer-events:none"><defs><radialGradient id="nrg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFC977" stop-opacity=".55"/><stop offset=".4" stop-color="#F2A541" stop-opacity=".18"/><stop offset="1" stop-color="#F2A541" stop-opacity="0"/></radialGradient></defs><g fill="url(#nrg)">${rays}</g></svg>
 <div class="cap" style="font-size:12px;position:relative">Closing time · Night ${night}</div><h2 class="neon" style="font-size:50px;position:relative">New regular!</h2>
 <div class="pt" style="width:176px;height:176px;border-width:3px;position:relative;box-shadow:0 0 24px rgba(244,162,76,.55),0 0 50px rgba(244,162,76,.35);margin-top:6px">${rimSVG(r.look)}</div>
 <div class="rname" style="font-size:34px;letter-spacing:.18em;position:relative">${r.n.toUpperCase()}</div><div class="mut" style="position:relative;margin-top:-6px">${r.why}</div>
 <div class="panel" style="width:100%;max-width:342px;padding:16px 18px;display:grid;gap:14px;text-align:left;background:rgba(13,22,40,.85);border-color:rgba(201,164,92,.6);position:relative">
  <div style="display:flex;gap:14px;align-items:center"><img src="${drinkArt(r.d)}" style="height:58px" alt=""><div><div class="cap" style="font-size:10px">Usual</div><div style="font-size:19px">${d.n}</div><div class="mut" style="font-size:11px">${METH[d.m]}  ·  ${GL[d.g].n}${d.gar.length?'  ·  '+d.gar.map(x=>GARN[x][0]).join(', '):''}</div></div></div>
  <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--line);padding-top:12px"><div><div class="cap" style="font-size:10px;margin-bottom:6px">Perk</div><span class="pill own">${r.perk}</span></div><div style="text-align:right"><div class="cap" style="font-size:10px;margin-bottom:6px">Loyalty</div><div class="hearts">${[0,1,2,3,4].map(k=>heartSVG(k<1)).join('').replace(/<svg /g,'<svg style="width:14px;height:14px" ')}</div></div></div>
  <div class="mut" style="font-size:11px">Make their usual perfectly to fill their hearts.</div></div>
 <div style="display:grid;gap:10px;width:100%;max-width:342px;position:relative"><button class="btn p" id="b-cheers" data-i="${i}">Cheers!</button><button class="btn o" data-go="regs">See regulars</button></div></div>`);
 chime();$('b-cheers').onclick=()=>{closeModal();showNewRegular(list,i+1,night)}}
/* ---------- stations ---------- */
// G.pair: [ticketId, ticketId] when two drinks are made side by side. G.active is the glass you're working on.
const pairTks=()=>G.pair?G.pair.map(id=>G.tickets.find(t=>t.id===id)).filter(Boolean):[];
function cleanPair(){if(G.pair&&pairTks().length<2)G.pair=null}
function openTicket(id,st){const tk=G.tickets.find(t=>t.id===id);if(!tk)return;
 if(G.pair&&!G.pair.includes(id))G.pair=null;
 if(G.active!==id){G.mixMode=null;G.mixP=0;G.turns=0}
 G.active=id;const d=DR[tk.drink];
 G.station=st||(!tk.glass||!tk.seq.length?'pour':(!tk.mixed&&d.m!=='build'?'mix':'garnish'));
 $('st').classList.remove('hidden');renderStation();renderSlips()}
function closeStation(){if(!G)return;endHolds();G.station=null;$('st').classList.add('hidden');renderSlips();G.lineDirty=true}
function setTarget(id){if(G.active===id)return;endHolds();G.active=id;G.mixMode=null;G.mixP=0;G.turns=0;snd(1300,.04,'triangle',.03);renderStation();renderSlips()}
function okIcons(tk){const d=DR[tk.drink];const ok=[tk.glass===d.g,!!tk.mixed||d.m==='build'];
 return [[d.m],[GL[d.g].ic],...d.gar.map(x=>[GARN[x][1]])].map(([a],k)=>`<img src="${icon(a)}" alt="" class="${(k===0&&ok[1])||(k===1&&ok[0])||(k>1&&tk.garn.includes(d.gar[k-2]))?'on':''}">`).join('')}
function ostrip(tk){const d=DR[tk.drink],c=cust(tk.cust);
 if(G.pair){return pairTks().map(t=>{const dd=DR[t.drink],on=t.id===G.active;return `<button class="half ${on?'on':''}" data-tgt="${t.id}"><img class="d" src="${drinkArt(t.drink)}" alt=""><div><div style="font-size:9px;opacity:.6">#${t.no}${on?' · WORKING':''}</div><h5>${esc(dd.n)}</h5><div class="r">${dd.i.map(([i,a])=>`${oz(a)} ${ING[i].n.toLowerCase()}`).join(' · ')}${dd.bit?` · ${dd.bit} dash`:''}</div></div></button>`}).join('')}
 return `<img class="d" src="${drinkArt(tk.drink)}" alt=""><div><div style="font-size:10px;opacity:.6">ORDER #${tk.no}${c&&c.reg?' · '+esc(c.name.toUpperCase()):''}</div><h5>${esc(d.n)}</h5><div class="r">${d.i.map(([i,a])=>`${oz(a)} ${ING[i].n.toLowerCase()}`).join(' · ')}${d.bit?` · ${d.bit} dash bitters`:''}</div></div><div class="ic">${okIcons(tk)}</div>`}
function renderStation(){cleanPair();const tk=act();if(!tk){closeStation();return}
 $('ostrip').innerHTML=ostrip(tk);$('ostrip').classList.toggle('two',!!G.pair);
 $('stabs').innerHTML=[['bar','BAR'],['pour','POUR'],['mix','MIX'],['garnish','GARNISH']].map(([k,l])=>`<button data-st="${k}" class="${G.station===k?'on':''}">${l}${k==='bar'?'<span class="bd" id="tab-bd" style="display:none"></span>':''}</button>`).join('');
 const b=$('sbody');b.innerHTML=G.station==='pour'?pourView(tk):G.station==='mix'?mixView(tk):garnView(tk);
 if(G.station==='pour'&&tk.glass)updPour(tk);
 frameUI();}

/* ----- glasses on the bar top ----- */
function glassBox(tk,sc=1){const g=GL[tk.glass];const h=Math.round((170+g.h*1.55)*sc);return {h,w:Math.round(h*136/184)}}
function glassesHTML(tk,o){// o: {bottom|top, guide}
 const list=G.pair?pairTks():[tk];const sc=G.pair?.72:1;
 return list.map((t,k)=>{const x=G.pair?(k?68:28):(o.x||36);const pos=o.top!=null?`top:${o.top}px`:`bottom:${o.bottom}px`;
  if(!t.glass){return `<button class="bigg empty ${t.id===G.active?'tgt':''}" data-tgt="${t.id}" style="left:${x}%;${pos};width:110px;height:170px"><span>#${t.no}<br>PICK A GLASS</span></button>`}
  const {h,w}=glassBox(t,sc);
  return `<div class="bigg ${G.pair&&t.id===G.active?'tgt':''}" id="g${t.id}" data-tgt="${t.id}" data-gl="${t.id}" style="left:${x}%;${pos};width:${w}px;height:${h}px;touch-action:none">${glassSVG(t,{guide:o.guide,shadow:1,k:'s'})}${G.pair?`<span class="gno">#${t.no}</span>`:''}</div>`}).join('')}
function canPair(){return !G.pair&&G.tickets.some(t=>t.id!==G.active)}

/* ----- pour ----- */
function pourView(tk){
 if(!tk.glass){const max=Math.max(...GLORDER.map(g=>GL[g].h));
  return `<h2 class="neon sttl">Pick a glass${G.pair?` · #${tk.no}`:''}</h2><div class="ggrid">${GLORDER.map(g=>{const lock=!G.glasses.includes(g);return `<button class="gcard panel ${lock?'lock':''}" ${lock?'':`data-glass="${g}"`}><img src="${art('glass-'+GL[g].art)}" style="height:${Math.round(GL[g].h/max*92)}px" alt=""><span>${lock?lockSVG+' NIGHT '+GL[g].night:GL[g].n.toUpperCase()}</span></button>`}).join('')}</div>
  <p class="mut" style="text-align:center;font-size:13px;margin:14px 24px">Check the ticket: this one goes in a <b style="font-weight:400;color:var(--amber)">${GL[DR[tk.drink].g].n.toLowerCase()}</b> glass.</p>`}
 return `${glassesHTML(tk,{bottom:222,guide:up('book')})}
 <div class="dial ${G.pair?'mid':''}" id="dial"></div>${G.pair?'':'<div class="pours" id="pours"></div>'}
 <div class="ctrls" style="bottom:176px"><button data-act="ice" class="${tk.ice?'on':''}">${tk.ice?'ICE IN':'ADD ICE'}</button><button data-act="dump">DUMP</button><button data-act="reglass">GLASS</button>${G.pair?'<button data-act="split">✕ SPLIT</button>':canPair()?'<button data-act="pair" class="add">+ 2ND DRINK</button>':''}</div>
 ${railHTML(tk)}`}
function railHTML(tk){const d=DR[tk.drink];const groups=RAILGROUPS.map(([k,l,a])=>[k,l,a.filter(i=>G.ings.includes(i))]).filter(g=>g[2].length);
 if(!groups.some(g=>g[0]===G.railTab))G.railTab=groups[0][0];
 const tks=G.pair?pairTks():[tk];
 const need=k=>{const g=groups.find(x=>x[0]===k);return g[2].some(i=>tks.some(t=>{const r=DR[t.drink].i.find(x=>x[0]===i);return r&&(t.pours[i]||0)<r[1]-.12}))};
 const cur=groups.find(g=>g[0]===G.railTab);
 return `<div class="rtabs">${groups.map(([k,l])=>`<button data-rt="${k}" class="${k===G.railTab?'on':''}">${l}${need(k)?'<i></i>':''}</button>`).join('')}</div>
 <div class="rail" id="rail">${cur[2].map(i=>`<div class="bt" data-pour="${i}">${bottleHTML(i)}<span>${ING[i].n}</span></div>`).join('')}</div>`}
function updPour(tk){
 const g=$('g'+tk.id);if(g){const no=g.querySelector('.gno');g.innerHTML=glassSVG(tk,{guide:up('book'),shadow:1,k:'s'})+(no?no.outerHTML:'')}
 const d=DR[tk.drink];const pl=G.pouring?[...G.pouring.values()].at(-1):null;const cur=pl?pl.i:(tk.seq.length?tk.seq.at(-1)[0]:null);
 const dl=$('dial');if(dl){if(!cur){dl.innerHTML=`<small>POUR COUNT</small><div class="mut" style="font-size:11px;margin-top:6px">Hold a bottle<br>on the rail</div>`}else{
  const tgt=(d.i.find(x=>x[0]===cur)||[0,0])[1],n=Math.max(4,Math.round(tgt*4)),got=(tk.pours[cur]||0)*4;let seg='';
  for(let k=0;k<n;k++){const a0=-90+k*360/n+3,a1=-90+(k+1)*360/n-3,r=40,p=(a)=>[50+r*Math.cos(a*Math.PI/180),50+r*Math.sin(a*Math.PI/180)],[x0,y0]=p(a0),[x1,y1]=p(a1);
   seg+=`<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="${k<Math.floor(got+1e-6)?(got>n+.5?'#F08078':'#FFC977'):'rgba(243,230,208,.18)'}" stroke-width="9" fill="none" ${k<got?'style="filter:drop-shadow(0 0 3px #F4A24C)"':''}/>`}
  dl.innerHTML=`<small>POUR COUNT${G.pair?' · #'+tk.no:''}</small><svg viewBox="0 0 100 100" width="96" height="96">${seg}<text x="50" y="55" text-anchor="middle" font-size="26" fill="#FFF6E2" font-family="Chocolate Classical Sans">${Math.floor(got+1e-6)}</text><text x="50" y="70" text-anchor="middle" font-size="9" fill="#FFC977" font-family="Chocolate Classical Sans">${tgt?'of '+n:'NOT IN IT'}</text></svg><div style="font-size:11px">${oz(Math.round((tk.pours[cur]||0)*4)/4)||'0'} oz ${ING[cur].n.toLowerCase()}</div>`}}
 const pp=$('pours');if(pp){const keys=[...new Set([...d.i.map(x=>x[0]),...Object.keys(tk.pours)])];
  pp.innerHTML=keys.map(i=>{const t=(d.i.find(x=>x[0]===i)||[0,0])[1],gv=Math.round((tk.pours[i]||0)*4)/4;return `<div class="${t&&Math.abs((tk.pours[i]||0)-t)<.13?'ok':''}"><span>${ING[i].n.toUpperCase()}</span><b>${oz(gv)||'0'}/${t?oz(t):'—'}</b></div>`}).join('')}
}
// pointerId -> {i, el, pb, st}. Two fingers can pour two bottles at once into the glass you're working on.
function startPour(i,el,pid){const tk=act();if(!tk)return;if(!tk.glass){toast('Pick a glass first');return}
 if(!G.pouring)G.pouring=new Map();if(G.pouring.size>=2||G.pouring.has(pid))return;
 const side=G.pouring.size?'l':'r';el.classList.add('down');buzz(8);
 const sb=$('sbody'),bg=$('g'+tk.id);let pb=null,st=null;
 if(bg){const r=bg.getBoundingClientRect(),s=sb.getBoundingClientRect();
  pb=document.createElement('div');pb.className='pourb';pb.innerHTML=bottleHTML(i);const bw=40,bh=124;pb.style.width=bw+'px';pb.style.height=bh+'px';
  const gd=GL[tk.glass],rimY=r.top-s.top+(gd.rim[2]+24)/184*r.height,botY=r.top-s.top+(gd.bot+24)/184*r.height;
  pb.style.left=(r.left-s.left+(side==='r'?r.width*.6:r.width*.4-bw))+'px';pb.style.top=(rimY-bh*.78)+'px';pb.style.transform=`rotate(${side==='r'?-118:118}deg)`;sb.appendChild(pb);
  st=document.createElement('div');st.className='stream';st.style.background=ING[i].c;st.style.left=(r.left-s.left+r.width*(side==='r'?.54:.44))+'px';st.style.top=(rimY-26)+'px';st.style.height=Math.max(20,botY-rimY+10)+'px';st.style.opacity=.9;sb.appendChild(st)}
 G.pouring.set(pid,{i,el,pb,st})}
function pourTick(dt){const tk=act();if(!tk||!G.pouring||!G.pouring.size){stopPour();return}
 const d=DR[tk.drink];
 for(const {i} of G.pouring.values()){const a=(ING[i].k==='m'?1:.5)*dt;tk.pours[i]=(tk.pours[i]||0)+a;const l=tk.seq.at(-1);if(l&&l[0]===i)l[1]+=a;else tk.seq.push([i,a]);
  const t=(d.i.find(x=>x[0]===i)||[0,0])[1];const before=Math.floor((tk.pours[i]-a)*4),after=Math.floor(tk.pours[i]*4);if(after>before){snd(t&&after===Math.round(t*4)?1320:880,.04,'triangle',.03);if(t&&after===Math.round(t*4))buzz(15)}}
 updPour(tk)}
function stopPour(pid){if(!G||!G.pouring)return;const ids=pid==null?[...G.pouring.keys()]:[pid];let any=false;
 for(const k of ids){const p=G.pouring.get(k);if(!p)continue;any=true;p.el.classList.remove('down');p.pb&&p.pb.remove();p.st&&p.st.remove();G.pouring.delete(k)}
 if(!G.pouring.size)G.pouring=null;if(!any)return;renderSlips();const tk=act();if(tk){$('ostrip').innerHTML=ostrip(tk);updPour(tk);const r=document.querySelector('.rtabs');if(r){const tmp=document.createElement('div');tmp.innerHTML=railHTML(tk);r.replaceWith(tmp.children[0])}}}

/* ----- mix ----- */
function mixView(tk){const d=DR[tk.drink];
 const who=G.pair?`<div class="cap" style="text-align:center;font-size:11px;margin-top:6px">Mixing #${tk.no} · ${esc(d.n)} <span class="mut">(tap the other ticket to switch)</span></div>`:'';
 if(!tk.glass||!tk.seq.length)return `${who}<div style="display:grid;place-content:center;height:100%;gap:14px;padding:24px;text-align:center"><h2 class="neon sttl">Pour first</h2><p class="mut" style="margin:0">Build the drink in its glass, then come back to mix.</p><button class="btn o s" data-st="pour">Go to pour</button></div>`;
 const m=G.mixMode||null,z=zone(m==='shake'?'shake':'stir');
 const seg=`${who}<div class="seg">${['shake','stir','build'].map(k=>`<button data-mm="${k}" class="${m===k?'on':''}">${k==='build'?'BUILT':k.toUpperCase()}</button>`).join('')}</div>`;
 if(!m)return `${seg}<div style="display:grid;place-content:center;height:70%;text-align:center;gap:8px;padding:24px"><img src="${icon(d.m)}" style="width:44px;height:44px;margin:0 auto;filter:invert(.9) sepia(.4)" alt=""><h2 class="neon" style="font-size:34px">Shake, stir or built?</h2><p class="mut" style="margin:0">Check the ticket and pick how this one gets mixed.</p></div>`;
 if(m==='build')return `${seg}<div style="display:grid;place-content:center;height:70%;text-align:center;gap:14px;padding:24px"><h2 class="neon" style="font-size:34px">Built in the glass</h2><p class="mut" style="margin:0">No shaker, no spoon. It's ready for garnish.</p><button class="btn p s" data-act="built">Mark as built</button></div>`;
 const p=G.mixP||0,dg=GL[tk.glass].n.toUpperCase();
 const meter=`<div style="position:absolute;left:24px;right:24px;bottom:84px"><div style="display:flex;justify-content:space-between;font-size:11px;letter-spacing:.12em;margin-bottom:6px"><span class="cap" style="font-size:11px">${m==='stir'?'DILUTION':'CHILL'}</span><span id="mtxt">${m==='stir'?(G.turns||0)+' TURNS':Math.round(p)+'%'}</span></div><div class="meter"><div class="z" style="left:${z[0]}%;width:${z[1]-z[0]}%"></div><div class="f" id="mfill" style="width:${Math.min(100,p)}%"></div></div></div>`;
 const btn=`<div style="position:absolute;left:24px;right:24px;bottom:16px"><button class="btn p s" data-act="mixdone" ${p>0?'':'disabled'}>${m==='stir'?'Strain into '+dg:'Pour into '+dg}</button></div>`;
 if(m==='stir')return `${seg}<p class="mut" style="text-align:center;font-size:13px;margin:2px 0">Circle your finger around the glass</p><div id="stirpad" style="position:absolute;left:0;right:0;top:${G.pair?92:70}px;bottom:130px;touch-action:none;display:flex;align-items:center;justify-content:center"><div style="position:absolute;width:250px;height:250px;border-radius:50%;border:2px dashed rgba(255,201,119,.55)"></div><img id="mixtool" src="${art('mixglass')}" style="height:230px;position:relative" alt=""><div id="finger" style="position:absolute;width:30px;height:30px;border-radius:50%;background:rgba(255,201,119,.35);border:2px solid var(--amber);display:none;margin:-15px 0 0 -15px"></div></div>${meter}${btn}`;
 return `${seg}<p class="mut" style="text-align:center;font-size:13px;margin:2px 0">Hold the shaker. Let go in the glowing zone</p><div id="shakepad" style="position:absolute;left:0;right:0;top:${G.pair?92:70}px;bottom:130px;touch-action:none;display:flex;align-items:center;justify-content:center"><img id="mixtool" src="${art('shaker')}" style="height:240px;transition:transform .05s" alt=""></div>${meter}${btn}`}
function setMix(p){G.mixP=clamp(p,0,100);const f=$('mfill');if(f)f.style.width=G.mixP+'%';const t=$('mtxt');if(t)t.textContent=G.mixMode==='stir'?(G.turns||0)+' TURNS':Math.round(G.mixP)+'%';const b=document.querySelector('[data-act=mixdone]');if(b)b.disabled=!(G.mixP>0)}
function shakeTick(dt){setMix((G.mixP||0)+28*dt);const t=$('mixtool');if(t)t.style.transform=`rotate(${Math.sin(G.t*40)*14}deg) translateY(${Math.sin(G.t*55)*8}px)`;if(Math.random()<.2)snd(200+Math.random()*120,.03,'square',.015)}
function afterMix(tk){// in a pair, move on to the other drink if it still needs mixing
 const other=pairTks().find(t=>t.id!==tk.id);
 if(other&&other.glass&&other.seq.length&&!other.mixed&&DR[other.drink].m!=='build'){G.active=other.id;G.mixMode=null;G.mixP=0;G.turns=0;G.station='mix';renderStation();renderSlips();toast(`Now mix #${other.no}`);return}
 openTicket(tk.id,'garnish')}
function mixDone(){const tk=act();if(!tk)return;tk.mixed=G.mixMode;tk.mixP=G.mixP||0;const s=mixScore(tk,DR[tk.drink]);s>=95?chime():snd(420,.12,'triangle');G.mixMode=null;G.mixP=0;G.turns=0;afterMix(tk)}

/* ----- garnish ----- */
const CADDY=[['lime-wedges','limeWedge',23,31,51,70],['lime-wheels','limeWheel',77,27,64,82],['maraschino-cherries','cherry',133,27,54,78],['orange-peel-twists','orangePeel',195,32,50,75],['green-olives','olive',241,39,68,72],['fresh-mint','mint',302,22,71,79]];
function garnView(tk){
 if(!tk.glass||!tk.seq.length)return `<div style="display:grid;place-content:center;height:100%;gap:14px;padding:24px;text-align:center"><h2 class="neon sttl">Pour first</h2><p class="mut" style="margin:0">There's nothing to garnish yet.</p><button class="btn o s" data-st="pour">Go to pour</button></div>`;
 const ex=['saltRim','lemonWheel','orangeWheel','pineapple','beans'].filter(x=>G.drinks.some(k=>DR[k].gar.includes(x)));
 const hasBit=G.drinks.some(k=>DR[k].bit);
 return `<div class="swipe" style="top:6px">︿<br>SWIPE UP ON A GLASS TO SERVE</div>
 ${glassesHTML(tk,{top:G.pair?70:44})}
 ${hasBit?`<button id="dash" data-act="dash" style="position:absolute;right:14px;top:${G.pair?24:70}px;display:grid;justify-items:center;gap:3px;z-index:2"><img src="${icon('bitters')}" style="width:40px;height:40px;filter:invert(.9) sepia(.5)" alt=""><span class="cap" style="font-size:9px">TAP TO DASH${G.pair?' #'+tk.no:''}</span><span style="font-size:14px;color:var(--amber)">${tk.bit}</span></button>`:''}
 <button data-act="clear" style="position:absolute;left:14px;top:${G.pair?30:74}px;font-size:11px;letter-spacing:.12em;color:var(--mut);height:40px;z-index:2">CLEAR${G.pair?' #'+tk.no:''}</button>
 ${ex.length?`<div class="extras" style="bottom:160px">${ex.map(x=>`<button data-gx="${x}" class="gx-src"><img src="${icon(GARN[x][1])}" alt="">${GARN[x][2]}</button>`).join('')}</div>`:''}
 <div class="caddy"><img src="${art('caddy-steel-tray')}" style="left:10px;top:40px;width:368px"><img src="${art('caddy-compartments')}" style="left:18px;top:47px;width:348px">${CADDY.map(([a,g,x,y,wd,ht])=>`<img class="gx gx-src" data-gx="${g}" src="${art('caddy-'+a)}" style="left:${x}px;top:${y}px;width:${wd}px;height:${ht}px" alt="${GARN[g][0]}">`).join('')}</div>
 <button class="btn p s" data-act="serve" style="position:absolute;right:16px;bottom:118px;width:auto;padding:0 16px;min-height:38px;font-size:12px;z-index:2">Serve${G.pair?' #'+tk.no:''}</button>`}
function addGarn(g,id){const tk=id?G.tickets.find(t=>t.id===id):act();if(!tk)return;if(!tk.garn.includes(g)){tk.garn.push(g);snd(900,.06,'triangle',.04);buzz(10)}
 if(G.pair&&tk.id!==G.active){G.active=tk.id;renderStation();renderSlips();return}
 const el=$('g'+tk.id);if(el){const no=el.querySelector('.gno');el.innerHTML=glassSVG(tk,{shadow:1,k:'s'})+(no?no.outerHTML:'')}$('ostrip').innerHTML=ostrip(tk);renderSlips()}

/* ---------- pointer handling ---------- */
let drag=null,stir=null,swipe=null;
function endHolds(){stopPour();if(G&&G.shaking){G.shaking=false}}
document.addEventListener('pointerdown',e=>{
 if(!G||G.over||G.paused||G.sheet||cur!=='game')return;
 const b=e.target.closest('[data-pour]');if(b){e.preventDefault();startPour(b.dataset.pour,b,e.pointerId);return}
 const gx=e.target.closest('.gx-src');if(gx){e.preventDefault();const im=gx.tagName==='IMG'?gx.src:gx.querySelector('img').src;const gh=document.createElement('img');gh.src=im;gh.className='ghost';$('app').appendChild(gh);drag={g:gx.dataset.gx,el:gh,x0:e.clientX,y0:e.clientY,moved:false,pid:e.pointerId};moveGhost(e);return}
 if(e.target.closest('#shakepad')){e.preventDefault();G.shaking=true;buzz(10);return}
 const sp=e.target.closest('#stirpad');if(sp){e.preventDefault();const r=$('mixtool').getBoundingClientRect();stir={cx:r.left+r.width/2,cy:r.top+r.height/2,a:null,acc:G.turns?G.turns*2*Math.PI:0};const f=$('finger');if(f)f.style.display='block';stirMove(e);return}
 const gl=e.target.closest('[data-gl]');if(gl&&G.station==='garnish'){swipe={y0:e.clientY,id:+gl.dataset.gl}}
});
function moveGhost(e){if(!drag)return;const a=$('app').getBoundingClientRect();drag.el.style.left=(e.clientX-a.left)+'px';drag.el.style.top=(e.clientY-a.top)+'px';if(Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)>8)drag.moved=true}
function stirMove(e){const dx=e.clientX-stir.cx,dy=e.clientY-stir.cy,a=Math.atan2(dy,dx);const f=$('finger'),p=$('stirpad').getBoundingClientRect();if(f){f.style.left=(e.clientX-p.left)+'px';f.style.top=(e.clientY-p.top)+'px'}
 if(Math.hypot(dx,dy)<40)return;if(stir.a!=null){let d=a-stir.a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;stir.acc+=Math.abs(d);const turns=Math.floor(stir.acc/(2*Math.PI));if(turns>(G.turns||0)){G.turns=turns;snd(1200,.03,'triangle',.02)}setMix(stir.acc/(2*Math.PI)*4.6);const t=$('mixtool');if(t)t.style.transform=`rotate(${Math.sin(stir.acc)*3}deg)`}stir.a=a}
document.addEventListener('pointermove',e=>{if(drag&&e.pointerId===drag.pid){moveGhost(e)}else if(stir){stirMove(e)}});
function glassAt(x,y){for(const el of document.querySelectorAll('[data-gl]')){const r=el.getBoundingClientRect();if(x>r.left-24&&x<r.right+24&&y>r.top-40&&y<r.bottom)return +el.dataset.gl}return null}
document.addEventListener('pointerup',e=>{
 if(drag&&e.pointerId===drag.pid){const d=drag;drag=null;d.el.remove();const id=glassAt(e.clientX,e.clientY);if(id)addGarn(d.g,id);else if(!d.moved)addGarn(d.g)}
 if(stir){stir=null;const f=$('finger');if(f)f.style.display='none'}
 if(swipe){const s=swipe;swipe=null;if(s.y0-e.clientY>70)serve(s.id)}
 if(G&&G.shaking){G.shaking=false;const t=$('mixtool');if(t)t.style.transform=''}
 stopPour(e.pointerId)});
document.addEventListener('pointercancel',e=>{if(drag){drag.el.remove();drag=null}stir=null;swipe=null;if(G)G.shaking=false;stopPour(e.pointerId)});
/* ---------- clicks ---------- */
document.addEventListener('click',e=>{
 const t=e.target.closest('button,[data-close],[data-tgt]');if(!t)return;
 if(t.dataset.close!=null){closeModal();return}
 if(t.dataset.go){if(t.dataset.go==='bar'&&G&&!G.over)G=null;go(t.dataset.go);return}
 if(t.dataset.df){dFilter=t.dataset.df;renderDrinks();return}
 if(t.dataset.drink){drinkCard(t.dataset.drink);return}
 if(t.dataset.tab){shopTab=t.dataset.tab;renderShop();return}
 if(t.dataset.buyd){buyDecor(t.dataset.buyd);return}
 if(t.dataset.buyu){buyUp(t.dataset.buyu);return}
 if(t.dataset.tg){const k=t.dataset.tg;save[k]=!save[k];persist();t.classList.toggle('on',save[k]);return}
 switch(t.id){
  case 'b-cont':save.started?startShift('career',newSeed()):startCareer();return;
  case 'b-new':newGameCheck();return;
  case 'b-wipe':wipe();return;
  case 'b-rename':renameBar();return;
  case 'hw-next':howI<HOW.length-1?renderHow(howI+1):howDone();return;
  case 'hw-back':renderHow(howI-1);return;
  case 'hw-skip':howDone();return;
  case 'b-accept':{const p=parseCode($('c-code').value);if(!p){toast('That code looks off. It should look like 8F3K-9120-JORDAN');return}startShift('challenge',p.seed,p.score!=null?p:null);return}
  case 'b-newch':startShift('challenge',newSeed(),null);return;
  case 'b-nextn':startShift('career',newSeed());return;
  case 'b-rematch':if(G)startShift('challenge',G.seed,G.opp);return;
  case 'b-copy':case 'b-sendc':{const b=$('end-body'),m=t.id==='b-copy'?b.dataset.code:b.dataset.msg;
   const done=()=>{t.textContent=t.id==='b-copy'?'COPIED':'Copied! Paste it in a text';};
   try{navigator.clipboard.writeText(m).then(done,()=>{t.textContent='Select the code above'})}catch(_){t.textContent='Select the code above'}return}
  case 'b-pause':pauseGame();return;
  case 'b-resume':resume();return;
  case 'b-phow':modal(`<div class="card" style="text-align:left;justify-items:stretch"><h2 class="neon" style="font-size:36px;text-align:center">How to play</h2>${HOW.map((h,i)=>`<div><b style="font-weight:400;color:var(--amber)">${i+1}. ${h.t}</b><div class="mut" style="font-size:14px">${h.b}</div></div>`).join('')}<button class="btn o s" data-close>Back to pause</button></div>`);return;
  case 'b-quit':G.over=true;G.paused=false;music(false);$('gmodal').innerHTML='';go('home');return;
  case 'b-nextord':nextOrder();return;
 }
 if(!G||G.over||G.paused||cur!=='game')return;
 if(t.dataset.cu){const c=cust(+t.dataset.cu);if(c&&c.state==='line')takeOrder(c.id);else if(c&&c.ticket&&c.state==='seat')openTicket(c.ticket);return}
 if(t.dataset.tk){const id=+t.dataset.tk;if(G.pair&&G.pair.includes(id)&&G.station){setTarget(id);return}openTicket(id);return}
 if(t.dataset.st){if(t.dataset.st==='bar'){closeStation();return}G.station=t.dataset.st;renderStation();return}
 if(t.dataset.tgt){setTarget(+t.dataset.tgt);return}
 const tk=act();if(!tk)return;
 if(t.dataset.glass){tk.glass=t.dataset.glass;tk.ice=false;snd(1500,.05,'triangle',.04);buzz(8);renderStation();renderSlips();return}
 if(t.dataset.rt){G.railTab=t.dataset.rt;const r=document.querySelector('.rtabs');if(r){const tmp=document.createElement('div');tmp.innerHTML=railHTML(tk);r.replaceWith(tmp.children[0]);$('rail').replaceWith(tmp.children[0])}snd(1100,.03,'triangle',.03);return}
 if(t.dataset.mm){G.mixMode=t.dataset.mm;G.mixP=0;G.turns=0;renderStation();return}
 switch(t.dataset.act){
  case 'ice':tk.ice=!tk.ice;snd(1200,.06,'triangle',.04);renderStation();break;
  case 'dump':tk.pours={};tk.seq=[];tk.ice=false;tk.mixed=null;tk.garn=[];tk.bit=0;snd(300,.15,'sine');renderStation();renderSlips();break;
  case 'reglass':tk.pours={};tk.seq=[];tk.ice=false;tk.glass=null;tk.mixed=null;tk.garn=[];tk.bit=0;renderStation();renderSlips();break;
  case 'built':tk.mixed='build';tk.mixP=0;G.mixMode=null;snd(900,.08,'triangle');openTicket(tk.id,'garnish');break;
  case 'mixdone':mixDone();break;
  case 'dash':tk.bit=Math.min(5,tk.bit+1);snd(1000+tk.bit*80,.05,'triangle',.04);buzz(6);renderStation();break;
  case 'clear':tk.garn=[];tk.bit=0;renderStation();renderSlips();break;
  case 'serve':serve();break;
  case 'pair':{const o=G.tickets.find(x=>x.id!==tk.id&&!(x.glass&&x.seq.length&&x.mixed))||G.tickets.find(x=>x.id!==tk.id);if(o){G.pair=[tk.id,o.id];snd(1100,.05,'triangle',.04);toast(`#${o.no} added. Tap a glass to pour into it`);renderStation();renderSlips()}break}
  case 'split':G.pair=null;renderStation();break;
 }
});
$('wform').addEventListener('submit',e=>{e.preventDefault();save.name=($('w-name').value||'').trim().slice(0,14)||'Bartender';save.bar=($('w-bar').value||'').trim().slice(0,18)||'Last Call';persist();
 if(save.seenHow&&welcomeMode==='new'){welcomeMode='first';startShift('career',newSeed());return}welcomeMode='first';
 howNext=()=>startShift('career',newSeed());go('howto')});
$('c-code').addEventListener('input',updOpp);
document.addEventListener('contextmenu',e=>{if(cur==='game')e.preventDefault()});
document.addEventListener('keydown',e=>{if(cur==='game'&&G&&!G.over&&e.key==='Escape'){G.paused?resume():pauseGame()}});

/* ---------- boot ---------- */
try{window.claude?.hot?.snapshot?.(()=>save)}catch(e){}
function boot(){
 try{const q=new URLSearchParams(location.search);if(q.get('c')){const p=parseCode(q.get('c')+(q.get('s')?'-'+q.get('s')+'-'+(q.get('n')||'Friend'):''));if(p){incoming=p;go(save.name?'chal':'welcome');if(!save.name)howNext=()=>go('chal');return}}}catch(e){}
 go(save.name?'home':'welcome');
}
boot();
requestAnimationFrame(t=>{last=t;requestAnimationFrame(loop)});
try{let framed=true;try{framed=window.self!==window.top}catch(e){}if(!framed&&'serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
}
