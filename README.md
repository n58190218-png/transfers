<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>منظّم الحوالات</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap">
<style>
:root{--bg:#f3f6f4;--card:#fff;--ink:#12302b;--mute:#6b7f7a;--line:#dbe5e1;--brand:#0f6b5c;--bi:#fff;--gold:#e0a82e;--c1:#0f6b5c;--c2:#b4541c;--c3:#2a5fb0;--c4:#8a6a00;--c5:#7b3fa0;--c6:#b0243f}
@media (prefers-color-scheme:dark){:root{--bg:#0e1a18;--card:#162623;--ink:#e6f1ee;--mute:#92aaa4;--line:#27403b;--brand:#3fb8a2;--bi:#06201b;--c1:#3fb8a2;--c2:#f0935a;--c3:#7ca6ee;--c4:#e2bf45;--c5:#c392e3;--c6:#f07a92}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"Tajawal",system-ui,sans-serif;font-size:17px;line-height:1.5;background-image:linear-gradient(135deg,var(--line) 25%,transparent 25%),linear-gradient(225deg,var(--line) 25%,transparent 25%);background-size:44px 44px;background-attachment:fixed}
.wrap{max-width:640px;margin:0 auto;padding:16px}
.hide{display:none!important}
.hero{position:relative;overflow:hidden;background:var(--brand);color:var(--bi);padding:26px 20px 26px 60px;margin:6px 0 20px;border:2px solid var(--ink);box-shadow:-6px 6px 0 var(--gold)}
.hero:before{content:"";position:absolute;inset:0;background:conic-gradient(from 45deg,rgba(255,255,255,.14) 0 25%,transparent 0 50%,rgba(255,255,255,.14) 0 75%,transparent 0);background-size:48px 48px}
.hero:after{content:"";position:absolute;left:0;top:0;border-style:solid;border-width:44px 44px 0 0;border-color:var(--gold) transparent transparent transparent}
.hero h1{position:relative;margin:0;font-size:30px;font-weight:800}
textarea,input{width:100%;font:inherit;color:var(--ink);background:var(--card);border:2px solid var(--ink);border-radius:0;padding:12px;margin-top:8px}
textarea{min-height:120px;resize:vertical}
textarea:focus,input:focus,button:focus-visible{outline:3px solid var(--brand);outline-offset:1px}
button{font:inherit;font-weight:700;border:2px solid var(--ink);border-radius:0;padding:12px 16px;cursor:pointer;background:var(--brand);color:var(--bi)}
button.sec{background:transparent;color:var(--mute);border-color:var(--line)}
.row{display:flex;gap:8px;margin-top:8px}.grow{flex:1}
.gold{box-shadow:-4px 4px 0 var(--gold)}
.msg{min-height:22px;margin:8px 2px;color:var(--mute);font-size:15px}
.dtr{display:flex;align-items:center;gap:10px}.dtr label{font-weight:700}
.bar{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;color:var(--mute);font-size:15px}
.bar button{padding:4px 12px;font-size:14px}
.stats{display:flex;gap:8px;margin:14px 0 10px}
.stat{flex:1;background:var(--card);border:2px solid var(--ink);border-inline-start:8px solid var(--gold);padding:10px 12px}
.stat b{display:block;font-size:17px;overflow-wrap:anywhere;color:var(--brand)}.stat span{font-size:14px;color:var(--mute)}
.tabs{display:flex;gap:6px;margin:12px 0}.tabs button{flex:1;background:transparent;color:var(--mute)}
.tabs button.on{background:var(--brand);color:var(--bi);border-color:var(--ink)}
.card{background:var(--card);border:2px solid var(--ink);margin:14px 0;box-shadow:-5px 5px 0 var(--brand);overflow:hidden}
.card:nth-child(even){box-shadow:-5px 5px 0 var(--gold)}
.ch{display:flex;justify-content:space-between;align-items:center;padding:8px 14px;background:var(--brand);color:var(--bi);font-weight:700}
.ch button{background:transparent;color:inherit;border:0;padding:2px 8px;font-size:20px;line-height:1}
.ln{display:flex;gap:10px;align-items:baseline;padding:9px 14px;border-top:1px solid var(--line)}
.lb{flex:0 0 92px;font-weight:700;font-size:15px;border-inline-start:5px solid var(--c);padding-inline-start:8px;color:var(--c)}
.vl{flex:1;word-break:break-word}.vl.n{direction:ltr;text-align:right;font-weight:800}
.tw{overflow-x:auto;border:2px solid var(--ink);background:var(--card);box-shadow:-5px 5px 0 var(--brand);margin:14px 0}
table{border-collapse:collapse;width:100%;min-width:600px;font-size:15px}
th{background:var(--brand);color:var(--bi);padding:9px 8px;white-space:nowrap;border-bottom:4px solid var(--c)}
td{padding:9px 8px;border-top:1px solid var(--line);border-inline-start:1px solid var(--line);text-align:center}
td.n{direction:ltr;font-weight:700}tfoot td{font-weight:800;background:var(--bg)}
td button{background:transparent;color:var(--mute);border:0;padding:0 6px;font-size:20px}
mark{background:#ffd95a;color:#222;padding:0 2px}
.empty{text-align:center;color:var(--mute);padding:28px 8px}
.panel{background:var(--card);border:2px solid var(--ink);box-shadow:-6px 6px 0 var(--gold);padding:20px}
.panel h2{margin:0 0 6px;font-size:20px}.pr b{font-size:44px;color:var(--brand);line-height:1.1}
@media print{.hero{background:none;color:#000;border:0;box-shadow:none;padding:0}.hero:before,.hero:after{display:none}
#src,.row,.dtr,.msg,#q,.tabs,.bar,.x,.ch button{display:none!important}body{background:#fff;background-image:none}.card,.tw,.stat{box-shadow:none}.tw{overflow:visible}table{min-width:0;font-size:12px}}

.lb2{display:flex;justify-content:flex-end;margin-bottom:6px}
.lb2 select{font:inherit;font-weight:700;color:var(--ink);background:var(--card);border:2px solid var(--ink);border-radius:0;padding:6px 10px}
.tot{background:var(--card);border:2px solid var(--ink);border-inline-start:8px solid var(--gold);padding:10px 12px;margin:8px 0;line-height:1.9}
.tot small{display:block;color:var(--mute);font-size:14px}
.tot b{color:var(--brand);font-size:18px;display:inline-block}
td.n{line-height:1.7}
[dir=ltr] .hero{padding:26px 60px 26px 20px;box-shadow:6px 6px 0 var(--gold)}
[dir=ltr] .hero:after{left:auto;right:0;border-width:44px 0 0 44px}
[dir=ltr] .card{box-shadow:5px 5px 0 var(--brand)}
[dir=ltr] .card:nth-child(even){box-shadow:5px 5px 0 var(--gold)}
[dir=ltr] .tw{box-shadow:5px 5px 0 var(--brand)}
[dir=ltr] .panel{box-shadow:6px 6px 0 var(--gold)}
[dir=ltr] .gold{box-shadow:4px 4px 0 var(--gold)}
[dir=ltr] .vl.n{text-align:left}
@media print{.lb2{display:none!important}.tot{box-shadow:none}}
</style>
</head>
<body>
<div class="wrap">
<div class="lb2"><select id="lang" aria-label="Language"><option value="ar">العربية</option><option value="fr">Français</option><option value="en">English</option><option value="ha">Hausa</option></select></div>
<header class="hero"><h1 data-t="title"></h1></header>

<section id="auth" class="hide panel">
  <h2 data-t="login"></h2>
  <input id="em" type="email" data-tp="em" autocomplete="email">
  <input id="pw" type="password" data-tp="pw" autocomplete="current-password">
  <div class="row"><button id="in" class="grow gold" data-t="in"></button><button id="up" class="sec" data-t="up"></button></div>
  <div class="msg" id="amsg" role="status" data-t="trial"></div>
</section>

<section id="wall" class="hide panel">
  <h2 data-t="wall_t"></h2>
  <div class="pr"><b dir="ltr">1 000</b> CFA / <span data-t="month"></span></div>
  <p data-t="wall_p"></p>
  <p data-t="wall_pay"></p>
  <div class="row"><button id="out2" class="sec" data-t="out"></button></div>
</section>

<section id="app" class="hide">
  <div class="bar"><span id="days"></span><button id="out" class="sec" data-t="out"></button></div>
  <textarea id="src" data-tp="paste"></textarea>
  <div class="dtr" style="margin-top:8px"><label for="dt" data-t="date"></label><input id="dt" type="date" style="margin:0"></div>
  <div class="row"><button id="go" class="grow gold" data-t="go"></button><button id="pr" class="sec" data-t="print"></button></div>
  <div class="msg" id="msg" role="status"></div>
  <input id="q" type="search" data-tp="search" style="margin:0">
  <div class="stats"><div class="stat"><b id="n">0</b><span data-t="cnt"></span></div></div>
  <div id="tots"></div>
  <div class="tabs"><button id="t1" class="on" data-t="cards"></button><button id="t2" data-t="table"></button></div>
  <div id="list"></div>
</section>
</div>

<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.109.0"></script>
<script>
var SB_URL="https://jthzzfvucydldtvjbojr.supabase.co", SB_KEY="sb_publishable_UjlS2N_cCu-aQIpnBl9Alw_Alx6XmzR";
var sb=supabase.createClient(SB_URL,SB_KEY), $=function(i){return document.getElementById(i)}, qa=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var data=[], view=1, daysLeft=null, lang="ar";

var L={
ar:{title:"منظّم الحوالات",login:"الدخول",em:"البريد الإلكتروني",pw:"كلمة المرور (6 أحرف على الأقل)",in:"دخول",up:"حساب جديد",trial:"الحساب الجديد يحصل على 7 أيام تجريبية مجانًا.",wall_t:"انتهى اشتراكك",month:"شهريًا",wall_p:"حوالاتك محفوظة وستظهر فور تجديد الاشتراك.",wall_pay:"للدفع عبر NITA أرسل <b dir=\"ltr\">1 000</b> فرنك CFA إلى الرقم <b dir=\"ltr\">91444445</b> ثم أرسل لنا بريد حسابك ليتم تجديد اشتراكك.",out:"خروج",left:"متبقي في اشتراكك {n} يومًا",paste:"الصق رسالة الحوالات هنا",date:"التاريخ",go:"تنظيم الرسالة",print:"طباعة",search:"ابحث باسم المرسل أو المستلم أو الرقم أو التاريخ",cnt:"عدد الحوالات",tam:"مجموع المبالغ",trt:"مجموع المعدلات",cards:"بطاقات",table:"جدول",hint:"الصق رسالة واضغط «تنظيم الرسالة»",nomatch:"لا توجد نتائج مطابقة للبحث",tr:"حوالة",price:"السعر",sender:"المرسل",receiver:"المستلم",num:"الرقم",amount:"المبلغ",rate:"المعدل",dest:"الجهة",datef:"التاريخ",total:"المجموع",nofound:"لم أجد حوالات. تأكد أن الرسالة تحتوي على «المرسل» و«المستلم» و«الرقم».",added:"تمت إضافة {n} حوالة.",savefail:"تعذّر الحفظ. قد يكون اشتراكك انتهى.",loadfail:"تعذّر تحميل الحوالات.",delfail:"تعذّر الحذف.",authfail:"تعذّر الدخول. تأكد من البريد وكلمة المرور.",upfail:"تعذّر إنشاء الحساب: ",upok:"تم إنشاء الحساب. افتح رابط التفعيل في بريدك ثم ادخل.",del:"حذف"},
fr:{title:"Gestionnaire de transferts",login:"Connexion",em:"E-mail",pw:"Mot de passe (6 caractères min.)",in:"Se connecter",up:"Créer un compte",trial:"Un nouveau compte reçoit 7 jours d’essai gratuits.",wall_t:"Votre abonnement a expiré",month:"mois",wall_p:"Vos transferts sont conservés et réapparaîtront dès le renouvellement.",wall_pay:"Pour payer via NITA, envoyez <b dir=\"ltr\">1 000</b> FCFA au numéro <b dir=\"ltr\">91444445</b>, puis envoyez-nous l’e-mail de votre compte pour renouveler l’abonnement.",out:"Déconnexion",left:"Il reste {n} jour(s) d’abonnement",paste:"Collez ici le message des transferts",date:"Date",go:"Organiser le message",print:"Imprimer",search:"Rechercher par expéditeur, destinataire, numéro ou date",cnt:"Nombre de transferts",tam:"Total des montants",trt:"Total des taux",cards:"Cartes",table:"Tableau",hint:"Collez un message puis appuyez sur « Organiser le message »",nomatch:"Aucun résultat",tr:"Transfert",price:"Prix",sender:"Expéditeur",receiver:"Destinataire",num:"Numéro",amount:"Montant",rate:"Taux",dest:"Destination",datef:"Date",total:"Total",nofound:"Aucun transfert trouvé. Vérifiez que le message contient « Expéditeur », « Destinataire » et « Numéro ».",added:"{n} transfert(s) ajouté(s).",savefail:"Échec de l’enregistrement. Votre abonnement a peut-être expiré.",loadfail:"Échec du chargement.",delfail:"Échec de la suppression.",authfail:"Connexion impossible. Vérifiez l’e-mail et le mot de passe.",upfail:"Création impossible : ",upok:"Compte créé. Ouvrez le lien de confirmation dans votre e-mail, puis connectez-vous.",del:"Supprimer"},
en:{title:"Transfer Organizer",login:"Sign in",em:"Email",pw:"Password (at least 6 characters)",in:"Sign in",up:"New account",trial:"A new account gets a free 7-day trial.",wall_t:"Your subscription has expired",month:"month",wall_p:"Your transfers are saved and will reappear once you renew.",wall_pay:"To pay via NITA, send <b dir=\"ltr\">1 000</b> CFA to the number <b dir=\"ltr\">91444445</b>, then send us your account email to renew your subscription.",out:"Sign out",left:"{n} day(s) left in your subscription",paste:"Paste the transfers message here",date:"Date",go:"Organize message",print:"Print",search:"Search by sender, receiver, number or date",cnt:"Number of transfers",tam:"Total amounts",trt:"Total rates",cards:"Cards",table:"Table",hint:"Paste a message and tap “Organize message”",nomatch:"No matching results",tr:"Transfer",price:"Price",sender:"Sender",receiver:"Receiver",num:"Number",amount:"Amount",rate:"Rate",dest:"Destination",datef:"Date",total:"Total",nofound:"No transfers found. Make sure the message contains “Sender”, “Receiver” and “Number”.",added:"{n} transfer(s) added.",savefail:"Could not save. Your subscription may have expired.",loadfail:"Could not load transfers.",delfail:"Could not delete.",authfail:"Could not sign in. Check your email and password.",upfail:"Could not create account: ",upok:"Account created. Open the confirmation link in your email, then sign in.",del:"Delete"},
ha:{title:"Mai tsara Aikawa",login:"Shiga",em:"Imel",pw:"Kalmar sirri (haruffa 6 ko fiye)",in:"Shiga",up:"Buɗe asusu",trial:"Sabon asusu yana samun kwana 7 na gwaji kyauta.",wall_t:"Biyan kuɗin ka ya ƙare",month:"wata",wall_p:"Aikawarka tana nan kuma za ta bayyana idan ka sabunta.",wall_pay:"Don biya ta NITA, aika <b dir=\"ltr\">1 000</b> CFA zuwa lamba <b dir=\"ltr\">91444445</b>, sannan ka aiko mana da imel ɗin asusunka don sabunta biyan.",out:"Fita",left:"Saura kwana {n} a biyan kuɗin ka",paste:"Liƙa saƙon aikawa a nan",date:"Kwanan wata",go:"Tsara saƙon",print:"Buga",search:"Bincika da suna, lamba ko kwanan wata",cnt:"Adadin aikawa",tam:"Jimillar kuɗi",trt:"Jimillar ƙima",cards:"Katuna",table:"Tebur",hint:"Liƙa saƙo sannan ka danna “Tsara saƙon”",nomatch:"Ba a sami sakamako ba",tr:"Aikawa",price:"Farashi",sender:"Mai aikawa",receiver:"Mai karɓa",num:"Lamba",amount:"Kuɗi",rate:"Ƙima",dest:"Wuri",datef:"Kwanan wata",total:"Jimilla",nofound:"Ba a sami aikawa ba. Tabbatar saƙon yana ɗauke da “Mai aikawa”, “Mai karɓa” da “Lamba”.",added:"An ƙara aikawa {n}.",savefail:"Ba a iya ajiyewa ba. Wataƙila biyan kuɗin ka ya ƙare.",loadfail:"Ba a iya lodawa ba.",delfail:"Ba a iya gogewa ba.",authfail:"Ba a iya shiga ba. Duba imel da kalmar sirri.",upfail:"Ba a iya buɗe asusu ba: ",upok:"An buɗe asusu. Buɗe hanyar tabbatarwa a imel ɗinka sannan ka shiga.",del:"Goge"}
};
function t(k,n){var s=(L[lang]&&L[lang][k])||L.ar[k]||k;return n!=null?s.replace("{n}",n):s}

/* العملات: أي وحدة تُكتب في الرسالة تُجمع وحدها، والمعروفة تُسمّى بالعربية أو اللاتينية */
var CUR=[
["din",/دينار|dinar|\b(kwd|lyd|tnd|dzd|bhd|iqd|jod)\b/i,"دينار","Dinar"],
["usd",/دولار|dollar|\busd\b|\$/i,"دولار","USD"],
["eur",/يورو|euro|\beur\b|€/i,"يورو","EUR"],
["riy",/ريال|riyal|\b(sar|qar|omr|yer)\b/i,"ريال","Riyal"],
["dir",/درهم|dirham|\b(aed|mad)\b/i,"درهم","Dirham"],
["gbp",/جنيه|pound|\b(egp|gbp|sdg)\b|£/i,"جنيه","Pound"],
["try",/ليرة|lira|\btry\b/i,"ليرة","Lira"],
["ngn",/نيرة|نيرا|naira|\bngn\b|₦/i,"نيرة","NGN"],
["cny",/يوان|yuan|\b(cny|rmb)\b/i,"يوان","Yuan"],
["cfa",/سيفا|سيفة|فرنك|franc|cfa|xof|xaf/i,"سيفا","CFA"]
];
function dig(s){return s.replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d)}).replace(/[۰-۹]/g,function(d){return "۰۱۲۳۴۵۶۷۸۹".indexOf(d)})}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function hl(s,q){s=esc(s);if(!q)return s;var e=esc(q).replace(/[.*+?^${}()|[\]\\]/g,"\\$&");return s.replace(new RegExp("("+e+")","gi"),"<mark>$1</mark>")}
function unitOf(u,def){u=(u||"").trim();var i;for(i=0;i<CUR.length;i++)if(CUR[i][1].test(u))return CUR[i];if(u)return ["x:"+u.toLowerCase(),null,u,u];for(i=0;i<CUR.length;i++)if(CUR[i][0]===def)return CUR[i]}
function ul(u){return lang==="ar"?u[2]:u[3]}
function sv(s,def,g){
  s=dig(String(s==null?"":s));var m=s.match(/\d[\d.,]*/),raw=m?m[0].replace(/,/g,""):"",n=null;
  var u=unitOf(s.replace(m?m[0]:"","").replace(/[:()\-]/g,""),def);
  if(raw){n=(g&&/^\d{1,3}(\.\d{3})+$/.test(raw))?parseFloat(raw.replace(/\./g,"")):parseFloat(raw);if(isNaN(n))n=null}
  return {n:n,raw:raw,u:u};
}
function fmt(o){return o.u[0]==="din"?o.s.toLocaleString("en",{minimumFractionDigits:3,maximumFractionDigits:3}):o.s.toLocaleString("en",{maximumFractionDigits:3})}
function gl(G){return Object.keys(G).map(function(k){var o=G[k];return '<b dir="ltr">'+fmt(o)+"</b> "+esc(ul(o.u))})}
function tot(title,G){var a=gl(G);return a.length?'<div class="tot"><small>'+title+"</small>"+a.join(" · ")+"</div>":""}

var LBL=/^\s*(المرسل|المستلم|الرقم|المبلغ|المعدل|السعر|الجهة|الجهه|exp[ée]diteur|destinataire|num[ée]ro|montant|taux|prix|destination|sender|receiver|number|amount|rate|price|mai aikawa|mai karɓa|lamba|kuɗi|ƙima|farashi|wuri)\s*[:：]?\s*(.*)$/i;
function kind(l){l=l.toLowerCase();
  if(/^(المرسل|exp|sender|mai aikawa)/.test(l))return "sender";
  if(/^(المستلم|destinataire|receiver|mai kar)/.test(l))return "receiver";
  if(/^(الرقم|num|number|lamba)/.test(l))return "num";
  if(/^(المبلغ|montant|amount|kuɗi)/.test(l))return "amount";
  if(/^(المعدل|taux|rate|ƙima)/.test(l))return "rate";
  if(/^(السعر|prix|price|farashi)/.test(l))return "price";
  return "dest"}
function parse(text){
  text=dig(text).replace(/\u200f|\u200e/g,"");var out=[];
  text.split(/(?=(?:المرسل|exp[ée]diteur|sender|mai aikawa)\s*[:：]?)/i).forEach(function(b){
    var r={};
    b.split(/\n/).forEach(function(l){
      var m=l.match(LBL);if(!m)return;var k=kind(m[1]),v=m[2].trim();
      r[k]=(k==="num")?v.replace(/\s/g,""):v;
    });
    if(r.sender||r.num)out.push(r);
  });
  return out;
}

var COLS=[["sender","sender","--c1"],["receiver","receiver","--c2"],["num","num","--c3"],["amount","amount","--c4"],["rate","rate","--c5"],["dest","dest","--c6"],["datef","date","--c1"]];
var HL={sender:1,receiver:1,num:1}, NUMC={num:1,amount:1,rate:1,date:1};
function cell(r,f){
  if(f==="amount"){var a=sv(r.amount,"din");return a.raw?a.raw+" "+ul(a.u):""}
  if(f==="rate"){var b=sv(r.rate,"cfa",1);return b.raw?b.raw+" "+ul(b.u):""}
  var v=r[f]||"";return f==="date"?v.replace(/-/g," / "):v;
}
function show(id){["auth","wall","app"].forEach(function(x){$(x).classList.toggle("hide",x!==id)})}
function setDays(){$("days").textContent=daysLeft==null?"":t("left",daysLeft)}

function applyLang(){
  var d=document.documentElement;d.lang=lang;d.dir=lang==="ar"?"rtl":"ltr";document.title=t("title");
  qa("[data-t]").forEach(function(e){e.innerHTML=t(e.getAttribute("data-t"))});
  qa("[data-tp]").forEach(function(e){e.placeholder=t(e.getAttribute("data-tp"))});
  $("lang").value=lang;setDays();render();
}

async function boot(){
  var s=await sb.auth.getSession();
  if(!s.data.session){show("auth");return}
  var r=await sb.from("subscriptions").select("active_until").maybeSingle();
  var until=r.data?new Date(r.data.active_until):null;
  if(!until||until<new Date()){show("wall");return}
  daysLeft=Math.ceil((until-new Date())/864e5);setDays();
  show("app");await load();
}
async function load(){
  var r=await sb.from("transfers").select("*").order("created_at");
  if(r.error){$("msg").textContent=t("loadfail");return}
  data=r.data||[];render();
}

function render(){
  var q=dig($("q").value.trim()),ql=q.toLowerCase(),A={},R={};
  var s=data.filter(function(r){return !q||[r.sender,r.receiver,r.num,r.date].join(" ").toLowerCase().indexOf(ql)>-1});
  s.forEach(function(r){
    var a=sv(r.amount,"din");if(a.n!=null){var o=A[a.u[0]]=A[a.u[0]]||{u:a.u,s:0};o.s+=a.n}
    var b=sv(r.rate,"cfa",1);if(b.n!=null){var p=R[b.u[0]]=R[b.u[0]]||{u:b.u,s:0};p.s+=b.n}
  });
  $("n").textContent=s.length;$("tots").innerHTML=tot(t("tam"),A)+tot(t("trt"),R);
  var h="";
  if(!s.length){h='<div class="empty">'+(data.length?t("nomatch"):t("hint"))+"</div>"}
  else if(view===1){
    s.forEach(function(r){
      h+='<div class="card"><div class="ch"><span>'+t("tr")+" "+(data.indexOf(r)+1)+(r.price?" · "+t("price")+" "+esc(r.price):"")+'</span><button data-id="'+esc(r.id)+'" aria-label="'+t("del")+'">×</button></div>';
      COLS.forEach(function(c){var v=cell(r,c[1]);
        h+='<div class="ln"><div class="lb" style="--c:var('+c[2]+')">'+t(c[0])+'</div><div class="vl'+(NUMC[c[1]]?" n":"")+'">'+(v?(HL[c[1]]?hl(v,q):es
