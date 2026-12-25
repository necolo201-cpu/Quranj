/* Runs without a browser. Checks routing, rendered actions, local state, and search. */
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const assert=require("node:assert/strict");
const root=path.join(__dirname,"..");
const events={},storage={},nodes={};
const noop=()=>{};
function node(id){return nodes[id]||(nodes[id]={id,innerHTML:"",textContent:"",value:"",hidden:false,scrollTop:0,offsetWidth:400,style:{setProperty:noop},classList:{toggle:noop,add:noop,remove:noop},addEventListener:(event,fn)=>events[event]=fn});}
const context={window:{},document:{getElementById:node},localStorage:{getItem:k=>storage[k]||null,setItem:(k,v)=>storage[k]=v},setTimeout:()=>1,clearTimeout:noop,setInterval:noop,console};
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root,"data.js"),"utf8"),context);
vm.runInContext(fs.readFileSync(path.join(root,"app.js"),"utf8"),context);
function has(s){assert.ok(node("screen").innerHTML.includes(s),"Missing: "+s)}
function click(action,visible=true){if(visible)assert.ok((node("screen").innerHTML+node("nav").innerHTML+Object.values(nodes).map(n=>n.innerHTML).join("")).includes('data-action="'+action+'"'),"Action not rendered: "+action);events.click({target:{closest:()=>({dataset:{action}})}})}
has("ابدأ رحلتك");click("start");has("اليوم");click("tab:index");has("المصحف");
events.input({target:{id:"index-search",value:"الشمس"}});assert.ok(node("index-results").innerHTML.includes("الشمس"));
click("surah:91");has("سورة الشمس");click("startReader");has("وَالشَّمْسِ");click("ayah:1");has("الآية ١");click("go:verse");has("تدبر الآية");click("save");
click("verseTab:المعاني");click("go:word");has("معاني الكلمات");
for(let i=0;i<5;i++)click("back");click("tab:library");has("وَالشَّمْسِ");click("go:note");node("note-title").value="تجربة";node("note-body").value="ملاحظتي";click("saveNote");has("ملاحظتي");
click("tab:explore");has("استكشف");click("go:quiz");for(let i=0;i<3;i++){click("answer:"+i);click("quizNext")}has("٣ / ٣");
click("back");click("tab:home");click("go:settings");click("theme:داكن");assert.equal(JSON.parse(storage["mishkat.preview.v1"]).dark,true);
events.input({target:{id:"fontsize",value:"32"}});assert.equal(JSON.parse(storage["mishkat.preview.v1"]).font,32);
const routes={welcome:"ابدأ رحلتك",home:"اليوم",index:"المصحف",surah:"سورة الشمس",reader:"سورة الشمس",page:"صفحة المصحف",sheet:"الآية",split:"التفسير المقسوم",searchPage:"البحث في الصفحة",range:"تحديد الآيات",verse:"تدبر الآية",compare:"مقارنة التفاسير",word:"معاني الكلمات",qiraat:"القراءات",tajwid:"التجويد",asbab:"أسباب النزول",explore:"استكشف",benefits:"فوائد الصفحة",visual:"تأملات مرئية",lexicon:"المعجم المصوّر",atlas:"أطلس الأماكن",journey:"رحلة التدبر",quiz:"اختبر فهمك",share:"مشاركة الآية",searchAll:"البحث الشامل",library:"مكتبتي",note:"دفتر التدبر",settings:"الإعدادات",about:"عن مشكاة"};
for(const [route,text] of Object.entries(routes)){click("go:"+route,false);has(text)}
assert.equal(context.window.MISHKAT_DATA.find(s=>s.n===91).a.length,15);
console.log("PASS: "+Object.keys(routes).length+" route states, index search, verse selection, bookmarks, notes, quiz scoring, theme and font preference.");
