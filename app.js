(function () {
"use strict";
const data=window.MISHKAT_DATA,app=document.getElementById("app"),screen=document.getElementById("screen"),nav=document.getElementById("nav"),toast=document.getElementById("toast");
const iconPaths={
house:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-7h6v7"/>',
book:'<path d="M12 7c-3-3-7-4-10-3v15c4-1 8 0 10 2 2-2 6-3 10-2V4c-3-1-7 0-10 3z"/><path d="M12 7v14"/>',
compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-3 5-5 3 3-5z"/>',
bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
saved:'<path d="M6 3h12v18l-6-4-6 4z"/><path d="m9 10 2 2 4-4"/>',
settings:'<circle cx="12" cy="12" r="3"/><path d="m9 3-1 3-3 1-2 4 2 2v3l3 3 3-1 3 3 4-2 1-3 2-2-1-4-3-1-1-3-4-1z"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/>',
right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',arrow:'<path d="M20 12H4m7-7-7 7 7 7"/>',
layers:'<path d="m12 3-9 5 9 5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
note:'<path d="M14 3H5v18h14V8zM14 3v5h5M8 12h8M8 16h6"/>',
pen:'<path d="m13 6 5 5M3 21l4-1 14-14-4-4L3 16z"/>',
scale:'<path d="M12 3v18M6 21h12M4 7h16M6 7l-4 8h8zm12 0-4 8h8z"/>',
language:'<path d="M3 5h12M9 2v3M5 9c2 3 4 5 8 7M13 5c-1 6-4 10-10 13M14 19l4-11 4 11M16 15h4"/>',
check:'<path d="m5 12 5 5L20 7"/>',circle:'<circle cx="12" cy="12" r="8"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',
share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 10 6-3M9 14l6 3"/>',
copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V4H4v12h4"/>',
image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m3 17 5-5 3 3 4-5 6 7"/>',
map:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',
route:'<circle cx="6" cy="18" r="3"/><circle cx="18" cy="6" r="3"/><path d="M8 16h6a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h7"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
moon:'<path d="M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11z"/>',
spark:'<path d="m12 2 2 7 7 3-7 2-2 8-2-8-7-2 7-3z"/>',
list:'<path d="M8 5h13M8 12h13M8 19h13"/><circle cx="3" cy="5" r=".6"/><circle cx="3" cy="12" r=".6"/><circle cx="3" cy="19" r=".6"/>',
panel:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 13h18"/>',
trash:'<path d="M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3M10 10v7m4-7v7"/>',
download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 10v7m0-10h.01"/>',
wifi:'<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0M8 16a6 6 0 0 1 8 0M12 20h.01"/>',
signal:'<path d="M3 20v-4m6 4v-8m6 8V8m6 12V4"/>',
battery:'<rect x="2" y="6" width="18" height="12" rx="2"/><path d="M22 10v4M5 9h12v6H5z"/>',
select:'<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5M8 12h8"/>',
back:'<path d="M20 12H4m7-7-7 7 7 7"/>'
};
function icon(name){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(iconPaths[name]||iconPaths.book)+'</svg>'}
const num=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[Number(d)]);
const escapeText=s=>String(s??"").replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));
const normalize=s=>String(s).normalize("NFD").replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").trim();
const STORAGE="mishkat.preview.v1";
let savedState={};try{savedState=JSON.parse(localStorage.getItem(STORAGE)||"{}")||{}}catch(e){}
const defaults={route:"welcome",history:[],surah:91,verse:9,block:5,font:28,dark:false,numbers:true,remember:true,notify:false,last:{surah:91,verse:9},bookmarks:[],notes:[],started:false,journey:[true,true,true,false,false,false,false]};
const state={...defaults,...Object.fromEntries(Object.entries(savedState).filter(([k])=>["font","dark","numbers","remember","notify","last","bookmarks","notes","started","journey"].includes(k))),route:savedState.started?"home":"welcome",history:[],indexTab:"السور",query:"",readQuery:"",verseTab:"التفسير",word:0,range:[9,9],rangeStart:true,sourceA:"التفسير الميسر",sourceB:"تفسير السعدي",source:"التفسير الميسر",qiraat:"حفص",tajwid:"الشرح",visual:"النهار",gloss:"الطبيعة",place:"مكة",quiz:0,answer:null,score:0,color:0,format:"طولي",searchTab:"الكل",libTab:"المحفوظات"};
const S=()=>data.find(s=>s.n===state.surah)||data.find(s=>s.n===91);
const V=()=>S().a[state.verse-1]||"";
const verseRef=()=> "سورة "+S().name+" · الآية "+num(state.verse);
const canRead=()=>S().a.length>0;
const saveKey=()=>state.surah+":"+state.verse;
const isSaved=()=>state.bookmarks.includes(saveKey());
const isRoot=()=>["home","index","explore","library"].includes(state.route);
function persist(){try{localStorage.setItem(STORAGE,JSON.stringify(Object.fromEntries(["font","dark","numbers","remember","notify","last","bookmarks","notes","started","journey"].map(k=>[k,state[k]]))))}catch(e){}}
function remember(){if(state.remember&&canRead())state.last={surah:state.surah,verse:state.verse};persist()}
function btn(label,action,ic="",kind=""){return '<button type="button" class="btn '+kind+'" data-action="'+escapeText(action)+'">'+(ic?icon(ic):"")+'<span>'+escapeText(label)+'</span></button>'}
function ib(label,action,ic){return '<button type="button" class="icon" data-action="'+escapeText(action)+'" aria-label="'+escapeText(label)+'">'+icon(ic)+'</button>'}
function head(title,extra="",back=true){return '<header class="header">'+(back?ib("رجوع","back","right"):"")+'<h1>'+escapeText(title)+'</h1><div class="icons">'+extra+'</div></header>'}
function section(title,extra=""){return '<div class="section"><h2>'+escapeText(title)+'</h2>'+extra+'</div>'}
function row(label,action,ic,sub=""){return '<button type="button" class="list-row" data-action="'+escapeText(action)+'"><span class="icon-bg">'+icon(ic)+'</span><span class="grow"><strong>'+escapeText(label)+'</strong>'+(sub?'<div class="sub">'+escapeText(sub)+'</div>':"")+'</span><span class="chev">'+icon("left")+'</span></button>'}
function tile(label,action,ic,sub=""){return '<button type="button" class="tile" data-action="'+escapeText(action)+'">'+icon(ic)+'<span><strong>'+escapeText(label)+'</strong>'+(sub?'<small>'+escapeText(sub)+'</small>':"")+'</span></button>'}
function seg(options,active,cmd){return '<div class="seg" role="group">'+options.map(x=>'<button type="button" aria-pressed="'+(x===active)+'" class="'+(x===active?"active":"")+'" data-action="'+cmd+':'+escapeText(x)+'">'+escapeText(x)+'</button>').join("")+'</div>'}
function fieldSearch(id,placeholder,value){return '<label class="search">'+icon("search")+'<input type="search" id="'+id+'" value="'+escapeText(value)+'" placeholder="'+escapeText(placeholder)+'" aria-label="'+escapeText(placeholder)+'" autocomplete="off"></label>'}
function empty(message){return '<div class="empty">'+icon("book")+'<p>'+escapeText(message)+'</p></div>'}
function progress(p){return '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+p+'"><span style="width:'+p+'%"></span></div>'}
function artwork(){return '<img class="hero-book" src="assets/book.webp" alt="كتاب مفتوح على ضوء هادئ">'}
function heroVerse(){return '<div class="hero"><small>'+verseRef()+'</small><p class="q">'+V()+'</p></div>'}
function tray(items){return '<div class="tray">'+items.map(([label,a,ic,active])=>'<button type="button" class="'+(active?"active":"")+'" data-action="'+escapeText(a)+'">'+icon(ic)+'<span>'+label+'</span></button>').join("")+'</div>'}
const saveAction=()=>[isSaved()?"محفوظ":"حفظ","save",isSaved()?"saved":"bookmark",isSaved()];
const sources=["التفسير الميسر","تفسير السعدي","تفسير ابن كثير"];
const options=selected=>sources.map(s=>'<option '+(s===selected?"selected":"")+'>'+s+'</option>').join("");
const meaning=()=>S().n===91&&state.verse===9?"فاز من طهّر نفسه وأصلحها.":S().n===91&&state.verse===1?"يقسم الله بالشمس وضحاها.":S().n===91&&state.verse===10?"خاب من أفسد نفسه.":"يُعرض التفسير الموثق بعد ربط المصدر.";
const wordMeaning=w=>({"قد":"حرف يفيد التحقيق في هذا السياق.","افلح":"فاز ونال النجاح.","من":"اسم موصول.","زكاها":"طهّرها ونمّاها بالخير.","الشمس":"الشمس المعروفة.","وضحاها":"ضوء الشمس وقت الضحى.","القمر":"القمر المعروف."}[normalize(w)]||"يُعرض المعنى الموثق بعد ربط المعجم.");
const wordButtons=()=>'<div class="actions">'+V().split(/\s+/).filter(Boolean).map((w,i)=>btn(w,"word:"+i,"",i===state.word?"":"plain")).join("")+'</div>';
let toastTimer;
function message(text){toast.textContent=text;toast.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.hidden=true,2400)}
function go(route,replace=false){if(route!==state.route&&!replace)state.history.push(state.route);state.route=route;render()}
function back(){state.route=state.history.pop()||"home";render()}
function openVerse(s,n,route="reader"){const sura=data.find(x=>x.n===s);if(!sura||!sura.a[n-1]){message("المحتوى غير متاح في المعاينة");return}state.surah=s;state.verse=n;state.block=Math.floor((n-1)/5)*5;state.word=0;remember();go(route)}
function showSurah(n){const sura=data.find(x=>x.n===n);if(!sura)return;state.surah=n;state.verse=1;state.block=0;state.word=0;go("surah")}
function continueReading(){openVerse(state.last.surah,state.last.verse)}
function ayahs(range=false,limit=5){if(!canRead())return empty("هذه السورة ستتاح عند ربط API.");return '<div class="ayah-list">'+S().a.slice(state.block,state.block+limit).map((v,i)=>{const n=i+state.block+1;const active=range?n>=Math.min(...state.range)&&n<=Math.max(...state.range):n===state.verse;return '<button type="button" class="ayah '+(active?"active":"")+'" data-action="'+(range?"range:":"ayah:")+n+'"><span class="q">'+v+'</span>'+(state.numbers?'<span class="verse-n">'+num(n)+'</span>':"")+'</button>'}).join("")+'</div>'}
function pagination(){return '<div class="row between"><button type="button" class="icon" data-action="prev" aria-label="الآيات السابقة" '+(state.block===0?"disabled":"")+'>'+icon("right")+'</button><small>الآيات '+num(state.block+1)+'–'+num(Math.min(state.block+5,S().a.length))+' من '+num(S().count)+'</small><button type="button" class="icon" data-action="next" aria-label="الآيات التالية" '+(state.block+5>=S().a.length?"disabled":"")+'>'+icon("left")+'</button></div>'}
function readerHead(title="سورة "+S().name){return head(title,ib("بحث في السورة","go:searchPage","search")+ib("صفحة المصحف","go:page","book"))}
function mushaf(){return '<div class="mushaf-page"><div class="mushaf-title">سورة '+S().name+'</div>'+ayahs()+'<div class="mushaf-foot">مقطع '+num(Math.floor(state.block/5)+1)+' • معاينة</div></div>'}
function surahRows(q){const n=normalize(q);const list=data.filter(s=>state.indexTab==="الأجزاء"?s.n>90:!n||normalize(s.name).includes(n)||String(s.n)===n);return list.length?'<div class="list">'+list.map(s=>'<button type="button" class="list-row" data-action="surah:'+s.n+'"><span class="n">'+num(s.n)+'</span><span class="grow"><strong>'+s.name+'</strong><br><small>'+s.type+' · '+num(s.count)+' آيات'+(s.a.length?"":" · معاينة الفهرس")+'</small></span><span class="chev">'+icon("left")+'</span></button>').join("")+'</div>':empty("لا توجد نتائج.")}
function searchVerses(q,only=null){const n=normalize(q);if(!n)return empty("اكتب كلمة للبحث.");const results=[];(only?[only]:data).forEach(s=>s.a.forEach((v,i)=>{if(normalize(v).includes(n))results.push({s,v,n:i+1})}));return results.length?'<div class="list">'+results.slice(0,40).map(x=>'<button type="button" class="list-row" data-action="open:'+x.s.n+':'+x.n+'"><span class="grow"><small>سورة '+x.s.name+' · '+num(x.n)+'</small><p class="q">'+x.v+'</p></span>'+icon("left")+'</button>').join("")+'</div>':empty("لا توجد نتائج ضمن سور المعاينة.")}
function globalResults(q){if(!normalize(q))return empty("جرّب البحث عن الشمس أو الإخلاص.");let out="";if(state.searchTab!=="الآيات"){const found=data.filter(s=>normalize(s.name).includes(normalize(q)));if(found.length)out+='<h3>السور</h3><div class="list">'+found.map(s=>row("سورة "+s.name,"surah:"+s.n,"book",num(s.count)+" آيات")).join("")+'</div>'}if(state.searchTab!=="السور")out+='<h3 style="margin-top:12px">الآيات</h3>'+searchVerses(q);return out||empty("لا توجد نتائج.")}
const quizQs=[{v:"قَدْ أَفْلَحَ مَن زَكَّاهَا",q:"ما معنى زكّاها؟",o:["طهّرها","أهملها","نسيها"],a:0},{v:"وَالشَّمْسِ وَضُحَاهَا",q:"ما اسم السورة؟",o:["الفلق","الشمس","العصر"],a:1},{v:"قَدْ أَفْلَحَ مَن زَكَّاهَا",q:"أي معنى تدل عليه الآية؟",o:["إهمال النفس","نسيان العمل","تزكية النفس"],a:2}];
const colors=["#dcece6","#e1e6f7","#eee5d1","#cbe2e5","#f1f4f3"];
function view(){
switch(state.route){
case "welcome":return '<div class="welcome"><div class="welcome-art" aria-hidden="true"></div><div><h1 class="wordmark">مشكاة</h1><p class="sub">اقرأ، تدبر، واعمل</p></div>'+btn("ابدأ رحلتك","start","arrow","primary full")+'</div>';
case "home":{const last=data.find(s=>s.n===state.last.surah)||S(),pct=Math.round(state.last.verse/last.count*100);return '<header class="header"><span class="brand">مشكاة</span><div class="icons">'+ib("المحفوظات","go:library","bookmark")+ib("الإعدادات","go:settings","settings")+'</div></header><div><h1>اليوم</h1><p class="sub">وردك ورحلتك مع القرآن</p></div><div class="hero home-hero"><small>وردك اليوم</small><h2>سورة الشمس</h2><p class="q">قَدْ أَفْلَحَ مَن زَكَّاهَا</p><small>الآية ٩</small>'+btn("متابعة القراءة","continue","arrow")+'</div><button type="button" class="surface last-read" data-action="continue"><div class="row between"><strong>متابعة القراءة</strong><small>'+num(pct)+'٪</small></div><small>سورة '+last.name+' · الآية '+num(state.last.verse)+'</small>'+progress(pct)+'</button>'+section("استكشف القرآن",'<button data-action="go:explore" class="sub">عرض الكل</button>')+'<div class="grid">'+tile("السور","go:index","book")+tile("المعاني","open:91:9:word","layers")+'</div><div class="list">'+row("رحلة التدبر","go:journey","route","تابع خطتك اليومية")+'</div>'}
case "index":return head("المصحف",ib("البحث الشامل","go:searchAll","search"),false)+fieldSearch("index-search","ابحث عن سورة",state.query)+seg(["السور","الأجزاء"],state.indexTab,"indexTab")+'<button class="hero row" style="text-align:right" data-action="continue"><div class="row">'+icon("book")+'<span class="grow"><strong>آخر قراءة</strong><br><small>سورة '+(data.find(s=>s.n===state.last.surah)||S()).name+' · الآية '+num(state.last.verse)+'</small></span>'+icon("left")+'</div></button><div id="index-results">'+surahRows(state.query)+'</div>';
case "surah":return head("سورة "+S().name,ib("الحفظ","save","bookmark"))+'<div class="hero" style="text-align:center"><div class="photo sunrise" style="min-height:126px"></div><h1>سورة '+S().name+'</h1><small>'+S().type+' · '+num(S().count)+' آيات</small>'+(canRead()?btn("ابدأ القراءة","startReader","arrow","primary full"):empty("قراءة هذه السورة تحتاج ربط بيانات API."))+'</div><div class="surface"><h3>عن السورة</h3><p>'+escapeText(S().desc||"ستظهر بيانات السورة من المصدر.")+'</p></div>'+(canRead()?'<div class="list">'+row("موضوعات السورة","go:verse","layers")+row("علوم السورة","go:asbab","book")+row("رحلة التدبر","go:journey","route")+'</div>':"");
case "reader":return readerHead()+seg(["قراءة بالآيات","صفحة المصحف"],"قراءة بالآيات","mode")+ayahs()+pagination()+tray([["التفسير","go:verse","book",true],["الكلمات","go:word","language"],["تحديد","go:range","select"],saveAction()])+btn("التفسير المقسوم","go:split","panel","plain");
case "page":return readerHead("صفحة المصحف")+seg(["قراءة بالآيات","صفحة المصحف"],"صفحة المصحف","mode")+mushaf()+pagination()+tray([["الآيات","go:reader","list"],["البحث","go:searchPage","search"],["التفسير","go:split","book",true],["إعدادات","go:settings","settings"]]);
case "sheet":return readerHead("صفحة المصحف")+mushaf()+'<div class="sheet"><div class="handle"></div><div class="row between"><h2>الآية '+num(state.verse)+'</h2>'+ib("إغلاق","back","x")+'</div><p class="q">'+V()+'</p>'+tray([["التفسير","go:verse","book",true],["الكلمات","go:word","language"],saveAction(),["مشاركة","go:share","share"]])+btn("التفسير المقسوم","go:split","panel","plain")+'</div>';
case "split":return readerHead("التفسير المقسوم")+ayahs()+pagination()+'<div class="sheet" style="margin-top:0"><div class="handle"></div><h2>تفسير الآية '+num(state.verse)+'</h2><label class="sub">المصدر<select class="field" id="source">'+options(state.source)+'</select></label><div class="surface"><h3>المعنى التوضيحي</h3><p>'+meaning()+'</p><small>لا يُنسب هذا النص إلى مصدر التفسير المحدد.</small></div>'+btn("مقارنة التفاسير","go:compare","scale","primary")+'</div>';
case "searchPage":return head("البحث في الصفحة")+fieldSearch("page-search","ابحث داخل السورة",state.readQuery)+'<small>سورة '+S().name+'</small><div id="page-results">'+searchVerses(state.readQuery,S())+'</div>';
case "range":return readerHead("تحديد الآيات")+'<small>اضغط على أول وآخر آية لتحديد المقطع.</small>'+ayahs(true)+pagination()+'<div class="surface"><strong>الآيات '+num(Math.min(...state.range))+'–'+num(Math.max(...state.range))+'</strong></div>'+tray([["حفظ","saveRange","bookmark"],["نسخ","copyRange","copy"],["مشاركة","go:share","share"],["تدبر","go:verse","book",true]]);
case "verse":return head("تدبر الآية",ib("حفظ الآية","save",isSaved()?"saved":"bookmark")+ib("مشاركة","go:share","share"))+heroVerse()+seg(["التفسير","المعاني","الفوائد"],state.verseTab,"verseTab")+(state.verseTab==="التفسير"?'<div class="surface"><h3>المعنى الإجمالي</h3><p>'+meaning()+'</p><small>محتوى توضيحي للمعاينة</small></div>'+btn("مصادر التفسير","go:compare","scale","plain"):state.verseTab==="المعاني"?'<div class="surface">'+wordButtons()+'</div>'+btn("معاني الكلمات","go:word","language","primary"):'<div class="surface"><h3>فوائد وتأمل</h3><p>'+(S().n===91&&state.verse===9?"تزكية النفس والإصلاح من أسباب الفلاح.":"دوّن تأملك بعد الرجوع إلى تفسيرها.")+'</p></div>'+btn("إضافة تأمل","go:note","pen","primary"))+'<div class="list">'+row("مقارنة التفاسير","go:compare","scale")+row("أسباب النزول","go:asbab","book")+row("التجويد","go:tajwid","language")+row("القراءات","go:qiraat","layers")+'</div>';
case "compare":return head("مقارنة التفاسير")+heroVerse()+'<div class="grid"><label class="sub">المصدر الأول<select class="field" id="sourceA">'+options(state.sourceA)+'</select></label><label class="sub">المصدر الثاني<select class="field" id="sourceB">'+options(state.sourceB)+'</select></label></div><div class="surface"><h3>'+escapeText(state.sourceA)+'</h3>'+empty("يظهر نص التفسير عند ربط مصدره.")+'</div><div class="surface"><h3>'+escapeText(state.sourceB)+'</h3>'+empty("يظهر نص التفسير عند ربط مصدره.")+'</div>'+btn("العودة إلى الآية","go:verse","book","primary");
case "word":{const words=V().split(/\s+/),w=words[Math.min(state.word,words.length-1)]||"";return head("معاني الكلمات",ib("حفظ الآية","save",isSaved()?"saved":"bookmark"))+'<div class="hero" style="text-align:center"><small>'+verseRef()+'</small><p class="q" style="font-size:51px;line-height:1.65">'+w+'</p></div>'+wordButtons()+'<div class="surface"><h3>المعنى</h3><p>'+wordMeaning(w)+'</p></div><div class="surface"><h3>موضع الكلمة</h3><p class="q">'+V()+'</p></div>'+btn("العودة إلى الآية","go:verse","book","plain")}
case "qiraat":return head("القراءات")+heroVerse()+section("اختر الرواية")+seg(["حفص","ورش"],state.qiraat,"qiraat")+'<div class="surface"><h3>رواية '+state.qiraat+'</h3>'+empty("تُعرض الأوجه والروايات الموثقة عند الربط.")+'</div>'+btn("العودة إلى الآية","go:verse","book","plain");
case "tajwid":return head("التجويد")+heroVerse()+seg(["الشرح","الأحكام","العلامات"],state.tajwid,"tajwid")+'<div class="surface"><h3>'+state.tajwid+'</h3><p>'+(state.tajwid==="الشرح"?"علم يُعنى بقراءة القرآن على الوجه الصحيح.":"تُعرض أحكام الآية من مصدر التجويد الموثق عند الربط.")+'</p></div><div class="surface"><div class="row between"><span>🟢 مد</span><span>🟣 غنة</span><span>🟡 إخفاء</span></div></div>'+btn("العودة إلى الآية","go:verse","book","plain");
case "asbab":return head("أسباب النزول")+heroVerse()+'<div class="surface"><h3>الروايات</h3>'+empty("لم تُربط بيانات أسباب النزول بعد.")+'</div>'+btn("الرجوع إلى السورة","go:surah","book","primary");
case "explore":return head("استكشف",ib("البحث","go:searchAll","search"),false)+'<button type="button" class="feature" data-action="open:91:9:verse"><div><h2>علوم القرآن ومعانيه</h2><small>ابدأ التدبر</small></div></button><div class="grid">'+tile("التفسير","open:91:9:verse","book")+tile("معاني الكلمات","open:91:9:word","language")+tile("القراءات","open:91:1:qiraat","layers")+tile("التجويد","open:91:1:tajwid","language")+tile("أسباب النزول","open:91:9:asbab","book")+tile("فوائد الصفحة","open:91:9:benefits","spark")+tile("تأملات مرئية","go:visual","image")+tile("المعجم المصوّر","go:lexicon","image")+tile("أطلس الأماكن","go:atlas","map")+tile("اختبر فهمك","go:quiz","check")+'</div>';
case "benefits":return head("فوائد الصفحة",ib("مشاركة","go:share","share"))+heroVerse()+'<div class="surface"><h2>تزكية النفس</h2><p>'+(S().n===91&&state.verse===9?"فلاح الإنسان مرتبط بتزكية نفسه وإصلاحها.":"تأمل في معنى الآية بعد الرجوع إلى مصدرها.")+'</p><small>تأمل توضيحي</small></div>'+btn("إضافة إلى دفتر التدبر","go:note","pen","primary")+btn("مشاركة الآية","go:share","share","plain");
case "visual":return head("تأملات مرئية")+'<div class="photo '+(state.visual==="الليل"?"moon":"sunrise")+'" style="min-height:240px"><div><span>آيات الكون</span><p>'+state.visual+'</p></div></div><p class="q">'+(state.visual==="الليل"?"وَاللَّيْلِ إِذَا يَغْشَاهَا":"وَالنَّهَارِ إِذَا جَلَّاهَا")+'</p><div class="grid"><button class="photo sunrise" data-action="visual:النهار"><span>النهار</span></button><button class="photo moon" data-action="visual:الليل"><span>الليل</span></button></div>'+btn("فتح سورة الشمس","open:91:"+(state.visual==="الليل"?4:3),"book","primary");
case "lexicon":return head("المعجم المصوّر")+seg(["الطبيعة","الأماكن"],state.gloss,"gloss")+(state.gloss==="الطبيعة"?'<div class="grid">'+[["الشمس","sunrise"],["القمر","moon"],["الجبل","mountain"],["البحر","sea"]].map(x=>'<button class="photo '+x[1]+'" data-action="glossWord:'+x[0]+'"><span>'+x[0]+'</span></button>').join("")+'</div>':'<div class="list">'+row("مكة","place:مكة","map")+row("المدينة","place:المدينة","map")+'</div>')+'<small>اختر كلمة للبحث ضمن سور المعاينة.</small>';
case "atlas":return head("أطلس الأماكن")+'<div class="atlas">'+icon("map")+'<h1>'+state.place+'</h1><small>معاينة واجهة الخريطة</small></div><h2>الأماكن</h2><div class="list">'+row("مكة","place:مكة","map")+row("المدينة","place:المدينة","map")+'</div><div class="surface"><h3>'+state.place+'</h3><small>تُضاف الخريطة الموثقة في مرحلة ربط المصادر.</small></div>';
case "journey":{const done=state.journey.filter(Boolean).length;return head("رحلة التدبر")+'<div class="hero"><small>خطتي في سورة الشمس</small><h1>'+num(done)+' من ٧</h1><small>مراحل مكتملة</small>'+progress(Math.round(done/7*100))+'</div><div class="list">'+["قراءة الآيات","معاني المفردات","تفسير مختصر","تدبر الآيات","خلاصة وتطبيق","المراجعة","اختبر فهمك"].map((t,i)=>row("اليوم "+num(i+1),"day:"+i,state.journey[i]?"check":"circle",t)).join("")+'</div>'+btn("اختبر فهمك","go:quiz","check","primary")}
case "quiz":{if(state.quiz>=quizQs.length)return head("نتيجتك")+'<div class="hero"><h1>'+num(state.score)+' / ٣</h1><p>اكتملت المراجعة</p></div>'+btn("إعادة الاختبار","restartQuiz","check","primary")+btn("العودة إلى الرحلة","go:journey","route","plain");const q=quizQs[state.quiz];return head("اختبر فهمك")+'<small>السؤال '+num(state.quiz+1)+' من ٣</small>'+progress(Math.round(state.quiz/3*100))+'<div class="hero"><p class="q">'+q.v+'</p></div><h2>'+q.q+'</h2>'+q.o.map((v,i)=>'<button type="button" class="quiz-opt '+(state.answer===i?(i===q.a?"selected":"wrong"):"")+'" data-action="answer:'+i+'"><span>'+v+'</span>'+icon(state.answer===i?(i===q.a?"check":"x"):"circle")+'</button>').join("")+(state.answer!==null?'<small>'+(state.answer===q.a?"إجابة صحيحة":"الإجابة الصحيحة: "+q.o[q.a])+'</small>':"")+'<button class="btn primary" data-action="quizNext" '+(state.answer===null?"disabled":"")+'>التالي '+icon("arrow")+'</button>'}
case "share":return head("مشاركة الآية")+'<div class="share-card" style="min-height:'+(state.format==="طولي"?300:228)+'px;background:'+colors[state.color]+'"><p class="q">'+V()+'</p><small style="color:#3e626a">'+verseRef()+'</small><img src="assets/book.webp" alt="كتاب مفتوح"><strong>مشكاة</strong></div><h3>صيغة الصورة</h3>'+seg(["طولي","مربع"],state.format,"format")+'<h3>اللون</h3><div class="row">'+colors.map((c,i)=>'<button class="swatch '+(state.color===i?"active":"")+'" style="background:'+c+'" data-action="color:'+i+'" aria-label="اللون '+num(i+1)+'"></button>').join("")+'</div>'+btn("تنزيل الصورة","downloadImage","download","primary")+btn("نسخ نص الآية","copyVerse","copy","plain");
case "searchAll":return head("البحث الشامل")+fieldSearch("global-search","ابحث في السور والآيات",state.query)+seg(["الكل","السور","الآيات"],state.searchTab,"searchTab")+'<div id="global-results">'+globalResults(state.query)+'</div>';
case "library":return head("مكتبتي",ib("إضافة ملاحظة","go:note","pen"),false)+seg(["المحفوظات","ملاحظاتي"],state.libTab,"libTab")+(state.libTab==="المحفوظات"?(state.bookmarks.length?'<div class="list">'+state.bookmarks.map(k=>{const [s,n]=k.split(":").map(Number),sr=data.find(x=>x.n===s);return sr?.a[n-1]?'<div class="list-row"><button class="grow" style="text-align:right" data-action="open:'+s+':'+n+'"><small>سورة '+sr.name+' · '+num(n)+'</small><p class="q">'+sr.a[n-1]+'</p></button>'+ib("إزالة","remove:"+k,"trash")+'</div>':""}).join("")+'</div>':empty("لم تحفظ آيات بعد. احفظ آية من شاشة القراءة.")):(state.notes.length?state.notes.map((n,i)=>'<div class="surface"><div class="row"><h3 class="grow">'+escapeText(n.title)+'</h3>'+ib("حذف","deleteNote:"+i,"trash")+'</div><p>'+escapeText(n.body)+'</p><small>'+escapeText(n.ref)+'</small></div>').join(""):empty("أضف أول تأمل لك.")))+btn("إضافة ملاحظة","go:note","pen","primary");
case "note":return head("دفتر التدبر")+heroVerse()+'<label class="sub">عنوان الملاحظة<input id="note-title" class="field" placeholder="عنوان التأمل" maxlength="90"></label><label class="sub">تأملك<textarea id="note-body" class="field" placeholder="اكتب ملاحظتك…" maxlength="4000"></textarea></label>'+btn("حفظ الملاحظة","saveNote","check","primary");
case "settings":return head("الإعدادات")+'<div class="hero"><small>معاينة القراءة</small><p class="q">وَالشَّمْسِ وَضُحَاهَا</p></div><div class="surface"><div class="row between"><strong>حجم الخط</strong><span id="font-value">'+num(state.font)+'</span></div><input type="range" id="fontsize" min="20" max="38" value="'+state.font+'" aria-label="حجم الخط"></div><h3>المظهر</h3>'+seg(["فاتح","داكن"],state.dark?"داكن":"فاتح","theme")+'<div class="surface"><h3>إعدادات القراءة</h3>'+[["remember","حفظ موضع القراءة"],["numbers","عرض أرقام الآيات"],["notify","التنبيهات (معاينة)"]].map(([k,label])=>'<label class="list-row"><span class="grow">'+label+'</span><input type="checkbox" class="switch" data-setting="'+k+'" '+(state[k]?"checked":"")+'></label>').join("")+'</div>'+btn("عن التطبيق","go:about","info","plain");
case "about":return head("عن مشكاة")+'<div class="hero" style="text-align:center">'+artwork()+'<h2>مشكاة</h2><p>اقرأ، تدبر، واعمل.</p></div><div class="surface"><p>نموذج تفاعلي لتجربة التصميم ببيانات قراءة محدودة. لم يُربط بعد بخدمة Surah API، وتحتاج النصوص والمصادر مراجعة قبل النشر.</p></div>'+btn("رجوع","back","right","primary");
default:return head("مشكاة")+empty("الواجهة غير متاحة.")+btn("اليوم","go:home","house","primary")
}}
let priorRoute="";
function render(){app.classList.toggle("dark",state.dark);app.style.setProperty("--verse-size",state.font+"px");screen.innerHTML=view();if(priorRoute!==state.route){screen.scrollTop=0;screen.classList.remove("enter");void screen.offsetWidth;screen.classList.add("enter");priorRoute=state.route}
nav.hidden=!isRoot();nav.innerHTML=[["اليوم","home","house"],["المصحف","index","book"],["استكشف","explore","compass"],["مكتبتي","library","bookmark"]].map(([name,path,ic])=>'<button type="button" class="'+(state.route===path?"active":"")+'" data-action="tab:'+path+'" aria-current="'+(state.route===path?"page":"false")+'">'+icon(ic)+'<span>'+name+'</span></button>').join("");persist()}
function toggleBookmark(){if(!V())return message("لا توجد آية متاحة للحفظ.");const k=saveKey();if(isSaved()){state.bookmarks=state.bookmarks.filter(x=>x!==k);message("أزيلت الآية من المحفوظات")}else{state.bookmarks.push(k);message("حُفظت الآية في مكتبتك")}render()}
async function copyText(t){try{await navigator.clipboard.writeText(t);message("تم نسخ النص")}catch(e){const el=document.createElement("textarea");el.value=t;el.style.position="absolute";el.style.opacity="0";document.body.appendChild(el);el.select();try{message(document.execCommand("copy")?"تم نسخ النص":"النسخ غير متاح")}catch(x){message("النسخ غير متاح")}el.remove()}}
async function downloadImage(){if(!V())return;try{if(document.fonts)await document.fonts.ready;const c=document.createElement("canvas"),ctx=c.getContext("2d");c.width=1080;c.height=state.format==="طولي"?1350:1080;ctx.fillStyle=colors[state.color];ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle="#193b40";ctx.textAlign="center";ctx.direction="rtl";ctx.font='72px Amiri, serif';const words=V().split(/\s+/),lines=[];let line="";for(const w of words){const test=line?line+" "+w:w;if(ctx.measureText(test).width>900&&line){lines.push(line);line=w}else line=test}if(line)lines.push(line);let y=c.height*.33-lines.length*42;for(const l of lines){ctx.fillText(l,540,y);y+=105}ctx.font='35px Tahoma, sans-serif';ctx.fillText(verseRef(),540,y+20);ctx.fillStyle="#326369";ctx.font='bold 45px Tahoma, sans-serif';ctx.fillText("مشكاة",540,c.height-100);const link=document.createElement("a");link.download="mishkat-verse.png";link.href=c.toDataURL("image/png");link.click();message("تم تجهيز الصورة للتنزيل")}catch(e){message("تعذر إنشاء الصورة.")}}
app.addEventListener("click",e=>{const b=e.target.closest?.("button[data-action]");if(!b||b.disabled)return;const [cmd,...args]=b.dataset.action.split(":"),v=args.join(":");
switch(cmd){
case "start":state.started=true;go("home");break;
case "go":if(v==="quiz"){state.quiz=0;state.score=0;state.answer=null}if(v==="range"){state.range=[state.verse,state.verse];state.rangeStart=true}if(v==="searchAll")state.query="";if(["word","verse","share","note","compare","benefits","asbab","qiraat","tajwid","reader","page","split","range","searchPage","sheet"].includes(v)&&!canRead()){state.surah=91;state.verse=9;state.block=5}go(v);break;
case "tab":state.history=[];state.query="";go(v,true);break;
case "back":back();break;
case "continue":continueReading();break;
case "surah":showSurah(Number(v));break;
case "startReader":openVerse(state.surah,1);break;
case "open":openVerse(Number(args[0]),Number(args[1]),args[2]||"reader");break;
case "indexTab":state.indexTab=v;state.query="";render();break;
case "mode":go(v==="صفحة المصحف"?"page":"reader");break;
case "ayah":state.verse=Number(v);state.word=0;remember();if(["sheet","split"].includes(state.route))render();else go("sheet");break;
case "next":state.block=Math.min(state.block+5,Math.floor((S().a.length-1)/5)*5);state.verse=state.block+1;remember();render();break;
case "prev":state.block=Math.max(0,state.block-5);state.verse=state.block+1;remember();render();break;
case "range":{const n=Number(v);if(state.rangeStart){state.range=[n,n];state.rangeStart=false}else{state.range[1]=n;state.rangeStart=true}state.verse=n;render();break}
case "save":toggleBookmark();break;
case "saveRange":for(let i=Math.min(...state.range);i<=Math.max(...state.range);i++){const k=state.surah+":"+i;if(S().a[i-1]&&!state.bookmarks.includes(k))state.bookmarks.push(k)}render();message("حُفظ المقطع");break;
case "copyRange":copyText(S().a.slice(Math.min(...state.range)-1,Math.max(...state.range)).join(" ۞ "));break;
case "copyVerse":copyText(V()+" — "+verseRef());break;
case "downloadImage":downloadImage();break;
case "verseTab":state.verseTab=v;render();break;
case "word":state.word=Number(v);go("word");break;
case "qiraat":state.qiraat=v;render();break;
case "tajwid":state.tajwid=v;render();break;
case "visual":state.visual=v;render();break;
case "gloss":state.gloss=v;render();break;
case "glossWord":state.query=v;state.searchTab="الكل";go("searchAll");break;
case "place":state.place=v;go("atlas");break;
case "day":state.journey[Number(v)]=!state.journey[Number(v)];render();break;
case "answer":if(state.answer===null){state.answer=Number(v);render()}break;
case "quizNext":if(state.answer!==null){if(state.answer===quizQs[state.quiz].a)state.score++;state.quiz++;state.answer=null;render()}break;
case "restartQuiz":state.quiz=0;state.score=0;state.answer=null;render();break;
case "format":state.format=v;render();break;
case "color":state.color=Number(v);render();break;
case "searchTab":state.searchTab=v;render();break;
case "libTab":state.libTab=v;render();break;
case "remove":state.bookmarks=state.bookmarks.filter(k=>k!==v);render();message("أزيلت الآية");break;
case "deleteNote":state.notes.splice(Number(v),1);render();message("حُذفت الملاحظة");break;
case "saveNote":{const title=document.getElementById("note-title").value.trim(),body=document.getElementById("note-body").value.trim();if(!body)return message("اكتب ملاحظتك أولاً");state.notes.unshift({title:title||"تأمل",body,ref:verseRef()});state.libTab="ملاحظاتي";go("library");message("تم حفظ الملاحظة");break}
case "theme":state.dark=v==="داكن";render();break;
}});
app.addEventListener("input",e=>{const t=e.target;switch(t.id){case "index-search":state.query=t.value;document.getElementById("index-results").innerHTML=surahRows(t.value);break;case "page-search":state.readQuery=t.value;document.getElementById("page-results").innerHTML=searchVerses(t.value,S());break;case "global-search":state.query=t.value;document.getElementById("global-results").innerHTML=globalResults(t.value);break;case "fontsize":state.font=Number(t.value);app.style.setProperty("--verse-size",state.font+"px");document.getElementById("font-value").textContent=num(state.font);persist();break}});
app.addEventListener("change",e=>{const t=e.target;if(["source","sourceA","sourceB"].includes(t.id)){state[t.id]=t.value;if(t.id!=="source")render()}if(t.dataset.setting){state[t.dataset.setting]=t.checked;persist();message("تم تحديث الإعداد")}});
let swipe=null;
app.addEventListener("pointerdown",e=>{if(e.pointerType!=="touch"||!state.history.length)return;const r=app.getBoundingClientRect();if(r.right-e.clientX<25)swipe={x:e.clientX,y:e.clientY}});
app.addEventListener("pointerup",e=>{if(swipe&&swipe.x-e.clientX>65&&Math.abs(e.clientY-swipe.y)<45)back();swipe=null});
app.addEventListener("pointercancel",()=>swipe=null);
function tick(){document.getElementById("clock").textContent=num(new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}))}
document.getElementById("status-icons").innerHTML=icon("signal")+icon("wifi")+icon("battery");tick();setInterval(tick,30000);render();
})();
