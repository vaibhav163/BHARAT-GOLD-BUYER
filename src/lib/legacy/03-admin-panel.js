/* Admin panel (#/admin) — WordPress-style CMS stored in localStorage (bgb_admin_data_v1). */
/* ================= ADMIN PANEL (WordPress-style, preview CMS) =================
   Data isi browser ke localStorage mein save hota hai. Koi password code mein
   hardcode NAHI hai — owner pehli baar apna password khud banata hai, aur sirf
   uska hash save hota hai. */
var LS_KEY="bgb_admin_data_v1";
var adminRoot=document.getElementById("adminRoot");
var adminAuthed=false, adminView="dashboard", editingSlug=null, adminMsg="", pendingAction=null;
var editingService=null, editingLocation=null;

function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function loadData(){try{var d=JSON.parse(localStorage.getItem(LS_KEY));return d&&typeof d==="object"?d:null;}catch(e){return null;}}
function saveData(d){try{localStorage.setItem(LS_KEY,JSON.stringify(d));}catch(e){}}
function ensureData(){var d=loadData();if(!d){d={passHash:null,posts:null,pages:null,faqs:null,settings:null,enquiries:[],services:null,locations:null,media:null,mediaExtra:[],popup:null,sections:null,seo:null,customPages:null};saveData(d);}if(!Array.isArray(d.enquiries))d.enquiries=[];if(!Array.isArray(d.mediaExtra))d.mediaExtra=[];return d;}
function slugify(s){return String(s||"").toLowerCase().trim().replace(/[^a-z0-9\s-]/g,"").replace(/[\s_]+/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,"")||"post";}
async function hashPass(pw){
  var salted="bgb-admin::"+pw;
  if(window.crypto&&crypto.subtle&&crypto.subtle.digest){
    try{var buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(salted));
      return "sha256:"+Array.prototype.map.call(new Uint8Array(buf),function(b){return ("0"+b.toString(16)).slice(-2);}).join("");}catch(e){}
  }
  var h=5381;for(var i=0;i<salted.length;i++){h=((h<<5)+h+salted.charCodeAt(i))|0;}
  return "fnv:"+(h>>>0).toString(16)+":"+salted.length;
}

/* ---------- Original content snapshots (Reset ke liye) ---------- */
var ORIG_POSTS=JSON.parse(JSON.stringify(POSTS));
var ORIG_FAQS=JSON.parse(JSON.stringify(ALL_FAQS));
var ORIG_SERVICES=JSON.parse(JSON.stringify(SERVICES));
var ORIG_LOCATIONS=JSON.parse(JSON.stringify(LOCATIONS));
var DEFAULT_PAGES={
  heroTitle:"Cash Against Gold, Silver & Diamonds in Delhi",
  heroDesc:"Turn your unused gold, silver, diamonds and coins into money with professional purity testing, transparent valuation and convenient payment options at our South Extension branch.",
  statYears:"5+", statCustomers:"2000+",
  aboutHeading:"About Bharat Gold Buyer",
  aboutBody:"Bharat Gold Buyer is a precious-metal buying business in South Extension, New Delhi. We buy gold, silver, diamonds and coins directly from customers at our single physical branch — we are not an online jewellery store.",
  phone1:"+91 99907 80499", phone2:"+91 98215 98950",
  email:"bharatgoldbuyer@gmail.com",
  address:"1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi – 110003",
  hours:"Monday to Sunday · 10:00 AM – 8:00 PM (Open All 7 Days)"
};
var DEFAULT_SETTINGS={siteTitle:"Bharat Gold Buyer",tagline:"Sona Lao, Paise Pao",phone1:"+91 99907 80499",phone2:"+91 98215 98950",whatsapp:"919990780499",email:"bharatgoldbuyer@gmail.com"};
function getPages(){var d=loadData();var p=Object.assign({},DEFAULT_PAGES);if(d&&d.pages)Object.assign(p,d.pages);if(d&&d.settings){p.phone1=d.settings.phone1||p.phone1;p.phone2=d.settings.phone2||p.phone2;p.email=d.settings.email||p.email;}return p;}
function getSettings(){var d=loadData();var s=Object.assign({},DEFAULT_SETTINGS);if(d&&d.settings)Object.assign(s,d.settings);return s;}
function getAllPosts(){var d=loadData();if(d&&d.posts)return d.posts;var out={};Object.keys(ORIG_POSTS).forEach(function(k){var p=ORIG_POSTS[k];out[k]={title:p.title,cat:p.cat,date:p.date,img:p.img,alt:p.alt,excerpt:p.excerpt,body:p.body,raw:"",status:"published"};});return out;}

/* ---------- Markdown-style editor -> HTML ---------- */
function mdInline(s){
  s=s.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>");
  s=s.replace(/(^|[^*])\*([^*\n]+)\*/g,"$1<em>$2</em>");
  s=s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,function(m,t,u){if(!/^(https?:\/\/|#\/|#|mailto:|tel:)/.test(u))u="#";return '<a href="'+u+'">'+t+"</a>";});
  return s;
}
function mdToHtml(md){
  var blocks=String(md||"").replace(/\r\n/g,"\n").split(/\n\s*\n/), out=[];
  blocks.forEach(function(b){
    b=b.trim();if(!b)return;
    var mim=b.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
    if(mim&&/^(https?:\/\/|assets\/)/.test(mim[2])){out.push('<p><img class="post-inline-img" src="'+mim[2]+'" alt="'+esc(mim[1])+'" loading="lazy"></p>');return;}
    if(/^<img[\s>]/i.test(b)){
      var sm=b.match(/src="([^"]+)"/i)||b.match(/src='([^']+)'/i), am=b.match(/alt="([^"]*)"/i);
      if(sm&&/^(https?:\/\/|assets\/)/.test(sm[1])){out.push('<p><img class="post-inline-img" src="'+sm[1]+'" alt="'+esc(am?am[1]:"")+'" loading="lazy"></p>');return;}
    }
    var lines=b.split("\n").map(function(x){return x.trim();}).filter(Boolean);
    if(!lines.length)return;
    if(lines.every(function(l){return l.indexOf("- ")===0||l.indexOf("* ")===0;})){
      out.push("<ul>"+lines.map(function(l){return "<li>"+mdInline(esc(l.slice(2)))+"</li>";}).join("")+"</ul>");return;
    }
    var first=lines[0];
    if(first.indexOf("### ")===0){out.push("<h3>"+mdInline(esc(first.slice(4)))+"</h3>");lines.shift();}
    else if(first.indexOf("## ")===0){out.push("<h2>"+mdInline(esc(first.slice(3)))+"</h2>");lines.shift();}
    else if(first.indexOf("# ")===0){out.push("<h2>"+mdInline(esc(first.slice(2)))+"</h2>");lines.shift();}
    if(lines.length)out.push("<p>"+mdInline(esc(lines.join(" ")))+"</p>");
  });
  return out.join("");
}
function looksLikeHtml(s){return /<(p|h2|h3|ul|li|strong|em|a)[\s>]/i.test(s||"");}
function stripText(html){var d=document.createElement("div");d.innerHTML=html||"";return (d.textContent||"").replace(/\s+/g," ").trim();}

/* ---------- Saved content ko live site par apply karna ---------- */
function syncPosts(){
  var d=loadData();if(!d||!d.posts)return;
  Object.keys(POSTS).forEach(function(k){delete POSTS[k];});
  Object.keys(d.posts).forEach(function(k){var p=d.posts[k];
    if(p.status!=="draft")POSTS[k]={title:p.title,cat:p.cat,date:p.date,img:p.img,alt:p.alt||p.title,excerpt:p.excerpt,body:p.body};});
}
function syncFaqs(){
  var d=loadData();if(!d||!Array.isArray(d.faqs))return;
  ALL_FAQS.length=0;d.faqs.forEach(function(f){ALL_FAQS.push([f[0],f[1]]);});
}
function updateDl(scope,p){
  if(!scope)return;
  scope.querySelectorAll("dl").forEach(function(dl){
    var dts=dl.querySelectorAll("dt");
    dts.forEach(function(dt){var dd=dt.nextElementSibling;if(!dd||dd.tagName!=="DD")return;
      var k=dt.textContent.trim();
      if(k==="Address")dd.textContent=p.address;
      else if(k==="Phone")dd.textContent=p.phone1+" · "+p.phone2;
      else if(k==="Email")dd.textContent=p.email;
      else if(k==="Hours")dd.textContent=p.hours;});
  });
}
function applyContent(){
  syncPosts();syncFaqs();
  var d=loadData();if(!d)return;
  var p=getPages(), s=getSettings();
  /* Settings: naam + tagline */
  if(d.settings){
    var wn=document.querySelector(".wordmark .wm-name");if(wn)wn.textContent=s.siteTitle;
    var wt=document.querySelector(".wordmark .wm-tag");if(wt)wt.textContent=s.tagline;
  }
  if(d.pages){
    var h1=document.querySelector(".hero h1");
    if(h1&&p.heroTitle&&p.heroTitle!==DEFAULT_PAGES.heroTitle)h1.textContent=p.heroTitle;
    var lede=document.querySelector(".hero .lede");if(lede)lede.textContent=p.heroDesc;
    var nums=document.querySelectorAll(".statsband .stat .n");
    if(nums.length>=6){nums[4].textContent=p.statYears;nums[5].textContent=p.statCustomers;}
    var ah=document.querySelector("#about h2");if(ah)ah.textContent=p.aboutHeading;
    var aboutCols=document.querySelectorAll("#about .split > div");
    if(aboutCols.length>1){var ap=aboutCols[1].querySelector("p");if(ap)ap.textContent=p.aboutBody;}
    var faqWrap=document.querySelector("#faq .wrap > div");
    if(faqWrap&&typeof faqHTML==="function")faqWrap.innerHTML=faqHTML(ALL_FAQS.slice(0,8));
  }
  if(d.pages||d.settings){
    updateDl(document.querySelector("#visit"),p);
  }
}

/* Blog listing ko dynamic banana — naye/draft posts sahi dikhein */
var origBlogPage=STATICPAGES.blog;
STATICPAGES.blog=function(){
  var order=Object.keys(ORIG_POSTS);
  var keys=order.filter(function(k){return POSTS[k];}).concat(Object.keys(POSTS).filter(function(k){return order.indexOf(k)<0;}));
  if(!keys.length)return {t:"Blog | Bharat Gold Buyer",d:"The Bharat Gold Buyer blog.",body:'<div class="pv"><div class="wrap">'+crumbs([["Blog",null]])+'<p class="eyebrow">Our Blog</p><h1>Guides &amp; Insights on Selling Gold</h1><p class="lede" style="max-width:760px">Abhi koi published article nahi hai. Admin panel se pehla blog publish karein.</p>'+ctaBand()+'</div></div>'};
  var cards=keys.map(function(k){var p=POSTS[k];return '<article class="card"><img src="'+esc(p.img)+'" alt="'+esc(p.alt||p.title)+'" loading="lazy"><div class="pad"><p class="blogmeta">'+(p.date?esc(p.date)+" · ":"")+esc(p.cat)+" · "+readTime(p.body)+'</p><h3>'+esc(p.title)+'</h3><p>'+esc(p.excerpt)+'</p><a class="more" href="#/blog/'+k+'">Read More →</a></div></article>';}).join("");
  return {t:"Blog | Bharat Gold Buyer — Guides on Selling Gold in Delhi",d:"The Bharat Gold Buyer blog: practical guides on selling gold safely in Delhi, gold price calculation, documents needed, purity testing and gold market insights.",body:'<div class="pv"><div class="wrap">'+crumbs([["Blog",null]])+'<p class="eyebrow">Our Blog</p><h1>Guides &amp; Insights on Selling Gold</h1><p class="lede" style="max-width:760px">Practical, honest guides from the Bharat Gold Buyer team — how gold prices are calculated, which documents you need, how purity testing works, and how to sell safely in Delhi.</p><div class="grid c3" style="margin-top:26px">'+cards+'</div>'+ctaBand("Have a Question the Blog Doesn’t Cover?")+'</div></div>'};
};
/* About page par edited heading/body lagana */
var origAboutPage=STATICPAGES.about;
STATICPAGES.about=function(){
  var r=origAboutPage(), d=loadData();
  if(d&&d.pages){
    var p=getPages();
    r.body=r.body.replace(/<h1>About Bharat Gold Buyer<\/h1>/,"<h1>"+esc(p.aboutHeading)+"</h1>");
    var paras=String(p.aboutBody||"").split(/\n\s*\n/).filter(function(x){return x.trim();}).map(function(x){return "<p>"+esc(x.trim())+"</p>";}).join("");
    if(paras)r.body=r.body.replace(/(<div class="prose" style="margin-top:26px">)[\s\S]*?(<\/div>)/,"$1"+paras+"$2");
  }
  return r;
};
/* Branch card (Contact / Locations / service pages) par edited contact details */
var origBranchCard=branchCard;
branchCard=function(){
  var p=getPages();
  return '<div class="shopcard"><p class="eyebrow">Our Only Branch</p><h2 style="font-size:1.4rem;margin-top:0">Bharat Gold Buyer — South Extension</h2><dl><dt>Address</dt><dd>'+esc(p.address)+'</dd><dt>Hours</dt><dd>'+esc(p.hours)+'</dd><dt>Phone</dt><dd>'+esc(p.phone1)+' · '+esc(p.phone2)+'</dd><dt>Email</dt><dd>'+esc(p.email)+'</dd><dt>Nearest Metro</dt><dd>South Extension (Pink Line)</dd></dl><div style="display:flex;flex-wrap:wrap;gap:10px"><a class="btn btn-gold" href="'+TEL1+'">Call</a><a class="btn btn-maroon" href="'+WA+'" target="_blank" rel="noopener">WhatsApp</a><a class="btn btn-outline" href="'+MAPS+'" target="_blank" rel="noopener">Get Directions</a></div></div>';
};

/* ================= ADMIN UPGRADE: Services, Locations, Media, Popup, Sections, SEO =================
   Sab kuch usi bgb_admin_data (localStorage) model mein save hota hai —
   d.services, d.locations, d.media, d.mediaExtra, d.popup, d.sections, d.seo */
var MEDIA_DEFS=[
  {id:"hero",label:"Hero / Gold Jewellery Photo",note:"Homepage ki badi hero photo, gold cards, gallery aur popup mein yehi photo lagi hai — badalne par sab jagah badal jayegi.",orig:"assets/photo-gold.webp"},
  {id:"gold2",label:"Old / Broken Gold Photo",note:"Purana aur toota hua sona — kai service pages aur gallery mein used hai.",orig:"assets/photo-gold2.webp"},
  {id:"silver",label:"Silver (Chandi) Photo",note:"Silver cards, About section aur gallery mein used hai.",orig:"assets/photo-silver.webp"},
  {id:"diamond",label:"Diamond Photo",note:"Diamond cards aur gallery mein used hai.",orig:"assets/photo-diamond.webp"},
  {id:"coins",label:"Gold & Silver Coins Photo",note:"Coins cards, blog aur gallery mein used hai.",orig:"assets/photo-coins.webp"},
  {id:"chart",label:"Gold Rate / Valuation Chart Photo",note:"Rate aur valuation wale pages par used hai.",orig:"assets/gold-rate-chart.webp"}
];
var DEFAULT_POPUP={enabled:true,heading:"Sell Your Old Gold, Silver & Diamonds",text:"Free German Karat Meter purity testing, transparent valuation and instant payment at our South Extension branch. No obligation to sell.",button:"Get Free Valuation"};
var DEFAULT_SECTIONS={stats:true,videos:true,gallery:true,blogs:true,faq:true,popup:true};
var SEO_PAGES=[["home","Home (Homepage)"],["about","About Us"],["what-we-buy","What We Buy"],["how-it-works","How It Works"],["why-choose-us","Why Choose Us"],["locations","Our Locations"],["gallery","Gallery"],["faqs","FAQs"],["blog","Blog"],["contact","Contact Us"],["sitemap","Sitemap"],["privacy-policy","Privacy Policy"],["terms-and-conditions","Terms & Conditions"]];
function getPopup(){var d=loadData();var p=Object.assign({},DEFAULT_POPUP);if(d&&d.popup)Object.assign(p,d.popup);if(d&&d.sections&&typeof d.sections.popup==="boolean")p.enabled=d.sections.popup&&p.enabled!==false;return p;}
function getSections(){var d=loadData();var s=Object.assign({},DEFAULT_SECTIONS);if(d&&d.sections)Object.assign(s,d.sections);if(d&&d.popup&&typeof d.popup.enabled==="boolean")s.popup=d.popup.enabled&&s.popup!==false;return s;}
function mediaMap(){var d=loadData(),map={};if(d&&d.media){MEDIA_DEFS.forEach(function(def){var u=d.media[def.id];if(u)map[def.orig]=u;});}return map;}
function mediaResolve(src){if(!src)return src;var map=mediaMap();return map[src]||src;}
function applyMediaToDom(root){
  if(!root||!root.querySelectorAll)return;
  var map=mediaMap();
  root.querySelectorAll("img").forEach(function(img){
    var orig=img.getAttribute("data-media-orig")||img.getAttribute("src");
    if(!orig||orig.indexOf("assets/logo")===0)return;
    img.setAttribute("data-media-orig",orig);
    var target=map[orig]||orig, cur=img.getAttribute("src");
    if(target&&target!==cur)img.src=target;
  });
}
function syncServices(){
  var d=loadData();if(!d||!d.services)return;
  Object.keys(d.services).forEach(function(k){var ov=d.services[k];if(!ov||!SERVICES[k])return;
    if(ov.h1)SERVICES[k].h1=ov.h1;
    if(typeof ov.lede==="string"&&ov.lede)SERVICES[k].lede=ov.lede;
    if(ov.img)SERVICES[k].img=ov.img;});
}
function syncLocations(){
  var d=loadData();if(!d||!d.locations)return;
  Object.keys(d.locations).forEach(function(k){var ov=d.locations[k];if(!ov||!LOCATIONS[k])return;
    if(ov.h1)LOCATIONS[k].h1=ov.h1;
    if(typeof ov.lede==="string"&&ov.lede)LOCATIONS[k].lede=ov.lede;});
}
function applySections(){
  var s=getSections();
  var map={stats:"secStats",videos:"films",gallery:"homeGallery",blogs:"blog",faq:"faq"};
  Object.keys(map).forEach(function(k){var el=document.getElementById(map[k]);if(el)el.style.display=s[k]===false?"none":"";});
}
function applyPopupSettings(){
  var p=getPopup(), bd=document.getElementById("promoPopup");if(!bd)return;
  var h=bd.querySelector(".popup-body h2");if(h&&p.heading)h.textContent=p.heading;
  var sub=bd.querySelector(".popup-sub");if(sub&&p.text)sub.textContent=p.text;
  var btn=document.getElementById("promoValuation");if(btn&&p.button)btn.textContent=p.button;
}
function defaultCanonical(path){
  if(!path||path==="home")return "https://www.bharatgoldbuyer.com/";
  return "https://www.bharatgoldbuyer.com/"+path+"/";
}
function seoKeyForPath(path){
  if(!path||path==="home")return "home";
  if(path.indexOf("blog/")===0)return "blog:"+path.slice(5);
  if(typeof SERVICES!=="undefined"&&SERVICES[path])return "svc:"+path;
  if(typeof LOCATIONS!=="undefined"&&LOCATIONS[path])return "loc:"+path;
  if(typeof getCustomPages==="function"&&getCustomPages()[path])return "custom:"+path;
  return path;
}
function applySeo(path){
  var d=loadData();
  var key=seoKeyForPath(path||"home");
  var s=(d&&d.seo&&d.seo[key])||null;
  var canonEl=document.querySelector('link[rel="canonical"]');
  if(canonEl)canonEl.setAttribute("href",(s&&s.canonical)||defaultCanonical(path||"home"));
  var oldSc=document.getElementById("bgbPageSchema");
  if(oldSc&&oldSc.parentNode)oldSc.parentNode.removeChild(oldSc);
  if(s&&s.schema){
    try{JSON.parse(s.schema);var sc=document.createElement("script");sc.type="application/ld+json";sc.id="bgbPageSchema";sc.textContent=s.schema;document.head.appendChild(sc);}catch(e){}
  }
  if(!s)return;
  if(s.title)document.title=s.title;
  if(s.desc)metaDesc.setAttribute("content",s.desc);
}
function seoDefaults(){
  var out={home:{title:HOME_TITLE,desc:HOME_DESC}};
  SEO_PAGES.forEach(function(kv){if(kv[0]==="home")return;try{var p=STATICPAGES[kv[0]]();out[kv[0]]={title:p.t,desc:p.d};}catch(e){}});
  return out;
}
/* applyContent ko extend karna — original behaviour bilkul waisa hi, upar se naye syncs */
var _applyContentBase=applyContent;
applyContent=function(){
  _applyContentBase();
  syncServices();syncLocations();syncCustomMenus();
  applySections();applyPopupSettings();
  var m=document.querySelector("main");if(m)applyMediaToDom(m);
  var pp=document.getElementById("promoPopup");if(pp)applyMediaToDom(pp);
};

/* ---------- SERVICES ADMIN ---------- */
function renderServices(){
  if(editingService)return renderServiceEdit();
  var keys=Object.keys(SERVICES);
  var rows=keys.map(function(k){var s=SERVICES[k];
    return "<tr><td><strong>"+esc(s.name)+'</strong><br><span style="color:var(--muted);font-size:.82rem">'+esc(s.h1)+'</span></td><td><div class="admin-row-actions"><button class="btn btn-gold btn-sm" type="button" data-svedit="'+esc(k)+'">Edit Karein</button><a class="btn btn-outline btn-sm" href="#/'+esc(k)+'">Page Dekhein</a></div></td></tr>';}).join("");
  var inner='<h2>Services — Saare 21 Service Pages</h2><p style="color:var(--ink2)">Kisi bhi service page ki <strong>heading, intro text aur photo</strong> yahan se badlein — Save karte hi wo page par dikhega. Baaki page content (benefits, FAQs, steps) waisa hi rahega.</p>'+msgHtml()+
  '<div style="overflow-x:auto"><table class="admin-table"><thead><tr><th>Service Page</th><th>Actions</th></tr></thead><tbody>'+rows+"</tbody></table></div>";
  adminShell(inner);
  adminRoot.querySelectorAll("[data-svedit]").forEach(function(b){b.addEventListener("click",function(){editingService=b.getAttribute("data-svedit");adminMsg="";pendingAction=null;renderAdmin();});});
}
function renderServiceEdit(){
  var slug=editingService, s=SERVICES[slug];
  if(!s){editingService=null;renderAdmin();return;}
  var inner='<h2>Service Edit Karein — '+esc(s.name)+'</h2><p style="color:var(--ink2)">Page: <a href="#/'+esc(slug)+'">#/'+esc(slug)+'</a> · Yahan badla hua text aur photo isi service page par dikhega.</p>'+msgHtml()+
  '<form id="svForm"><img class="thumb-edit" src="'+esc(mediaResolve(s.img))+'" alt="">'+
  '<label class="admin-field">Page Heading (sabse badi heading)<input type="text" id="svH1" value="'+esc(s.h1)+'"></label>'+
  '<label class="admin-field">Intro Text (heading ke neeche wala paragraph)<textarea id="svLede" style="min-height:100px">'+esc(s.lede)+'</textarea></label>'+
  '<label class="admin-field">Photo ka URL / Path (e.g. assets/photo-gold.webp ya https://… photo link)<input type="text" id="svImg" value="'+esc(s.img)+'"></label>'+
  '<p class="admin-msg bad" id="svErr"></p><div style="display:flex;flex-wrap:wrap;gap:10px"><button class="btn btn-gold" type="submit">Save Karein</button><button class="btn btn-outline" type="button" id="svBack">← Saari Services</button><button class="btn btn-outline" type="button" id="svReset">Is Page ko Original Par Reset</button></div></form>';
  adminShell(inner);
  document.getElementById("svBack").addEventListener("click",function(){editingService=null;adminMsg="";renderAdmin();});
  document.getElementById("svReset").addEventListener("click",function(){
    var d=ensureData();if(d.services)delete d.services[slug];saveData(d);
    SERVICES[slug]=JSON.parse(JSON.stringify(ORIG_SERVICES[slug]));syncServices();applyContent();
    adminMsg="✓ Ye service page original content par reset ho gaya.";renderAdmin();
  });
  document.getElementById("svForm").addEventListener("submit",function(ev){
    ev.preventDefault();
    var h1=document.getElementById("svH1").value.trim(), lede=document.getElementById("svLede").value.trim(), img=document.getElementById("svImg").value.trim(), err=document.getElementById("svErr");
    if(h1.length<3){err.textContent="Heading bahut chhoti hai — sahi heading likhein.";return;}
    if(!lede){err.textContent="Intro text khaali hai — kuch likhein.";return;}
    var d=ensureData();if(!d.services)d.services={};
    d.services[slug]={h1:h1,lede:lede,img:img||ORIG_SERVICES[slug].img};
    saveData(d);applyContent();
    editingService=null;adminMsg="✓ Service page save ho gaya — Page Dekhein dabakar check karein.";renderAdmin();
  });
}

/* ---------- LOCATIONS ADMIN ---------- */
function renderLocations(){
  if(editingLocation)return renderLocationEdit();
  var keys=Object.keys(LOCATIONS);
  var rows=keys.map(function(k){var l=LOCATIONS[k];
    return "<tr><td><strong>"+esc(l.name)+'</strong><br><span style="color:var(--muted);font-size:.82rem">'+esc(l.h1)+'</span></td><td><div class="admin-row-actions"><button class="btn btn-gold btn-sm" type="button" data-lcedit="'+esc(k)+'">Edit Karein</button><a class="btn btn-outline btn-sm" href="#/'+esc(k)+'">Page Dekhein</a></div></td></tr>';}).join("");
  var inner='<h2>Locations — Saare 13 Area Pages</h2><p style="color:var(--ink2)">Har area page ki <strong>heading aur intro text</strong> yahan se badlein — Save karte hi page par dikhega. Yaad rahe: branch sirf ek hai (South Extension) — ye pages sirf areas served ke hain.</p>'+msgHtml()+
  '<div style="overflow-x:auto"><table class="admin-table"><thead><tr><th>Location Page</th><th>Actions</th></tr></thead><tbody>'+rows+"</tbody></table></div>";
  adminShell(inner);
  adminRoot.querySelectorAll("[data-lcedit]").forEach(function(b){b.addEventListener("click",function(){editingLocation=b.getAttribute("data-lcedit");adminMsg="";pendingAction=null;renderAdmin();});});
}
function renderLocationEdit(){
  var slug=editingLocation, l=LOCATIONS[slug];
  if(!l){editingLocation=null;renderAdmin();return;}
  var inner='<h2>Location Edit Karein — '+esc(l.name)+'</h2><p style="color:var(--ink2)">Page: <a href="#/'+esc(slug)+'">#/'+esc(slug)+'</a></p>'+msgHtml()+
  '<form id="lcForm"><label class="admin-field">Page Heading (sabse badi heading)<input type="text" id="lcH1" value="'+esc(l.h1)+'"></label>'+
  '<label class="admin-field">Intro Text (heading ke neeche wala paragraph)<textarea id="lcLede" style="min-height:100px">'+esc(l.lede)+'</textarea></label>'+
  '<p class="admin-msg bad" id="lcErr"></p><div style="display:flex;flex-wrap:wrap;gap:10px"><button class="btn btn-gold" type="submit">Save Karein</button><button class="btn btn-outline" type="button" id="lcBack">← Saari Locations</button><button class="btn btn-outline" type="button" id="lcReset">Is Page ko Original Par Reset</button></div></form>';
  adminShell(inner);
  document.getElementById("lcBack").addEventListener("click",function(){editingLocation=null;adminMsg="";renderAdmin();});
  document.getElementById("lcReset").addEventListener("click",function(){
    var d=ensureData();if(d.locations)delete d.locations[slug];saveData(d);
    LOCATIONS[slug]=JSON.parse(JSON.stringify(ORIG_LOCATIONS[slug]));syncLocations();applyContent();
    adminMsg="✓ Ye location page original content par reset ho gaya.";renderAdmin();
  });
  document.getElementById("lcForm").addEventListener("submit",function(ev){
    ev.preventDefault();
    var h1=document.getElementById("lcH1").value.trim(), lede=document.getElementById("lcLede").value.trim(), err=document.getElementById("lcErr");
    if(h1.length<3){err.textContent="Heading bahut chhoti hai — sahi heading likhein.";return;}
    if(!lede){err.textContent="Intro text khaali hai — kuch likhein.";return;}
    var d=ensureData();if(!d.locations)d.locations={};
    d.locations[slug]={h1:h1,lede:lede};
    saveData(d);applyContent();
    editingLocation=null;adminMsg="✓ Location page save ho gaya — Page Dekhein dabakar check karein.";renderAdmin();
  });
}

/* ---------- MEDIA / IMAGES ADMIN ---------- */
function renderMedia(){
  var d=ensureData(), ov=d.media||{};
  var items=MEDIA_DEFS.map(function(def){
    var cur=ov[def.id]||"";
    return '<div class="media-item"><img src="'+esc(cur||def.orig)+'" alt=""><div><strong>'+esc(def.label)+'</strong><p style="color:var(--muted);font-size:.85rem;margin:4px 0 8px">'+esc(def.note)+'<br>Original: '+esc(def.orig)+'</p><label class="admin-field" style="margin:0">Nayi Photo ka URL / Path (khaali = original photo)<input type="text" class="media-url" data-mid="'+def.id+'" value="'+esc(cur)+'" placeholder="'+esc(def.orig)+'"></label></div></div>';
  }).join("");
  var extra=(d.mediaExtra||[]).map(function(m,i){
    return '<div class="media-item"><img src="'+esc(m.url)+'" alt=""><div><strong>'+esc(m.label||"Extra Image")+'</strong><p style="color:var(--muted);font-size:.85rem;margin:4px 0 8px;word-break:break-all">'+esc(m.url)+'</p><p style="font-size:.85rem;color:var(--ink2)">Ye photo library mein add hai. Kisi page par lagani ho to iska URL copy karke Service ya Blog ke photo field mein daalein.</p><button class="btn btn-outline btn-sm" type="button" data-mdel="'+i+'">Delete Karein</button></div></div>';
  }).join("");
  var inner='<h2>Images / Media Library</h2><p style="color:var(--ink2)">Website ki main photos yahan ek jagah hain. Kisi photo ka <strong>URL badlein aur Save dabayein</strong> — wo photo jahan-jahan lagi hai, har jagah nayi photo aa jayegi. Field khaali rakhne par original photo rehti hai.</p>'+msgHtml()+
  '<form id="mForm">'+items+'<button class="btn btn-gold" type="submit">Saari Photos Save Karein</button></form>'+
  '<h3 style="margin-top:30px">Library Mein Add Ki Gayi Photos</h3>'+(extra||'<p style="color:var(--ink2)">Abhi koi extra photo add nahi hai.</p>')+
  '<h3 style="margin-top:26px">+ Nayi Photo Add Karein (URL se)</h3><form id="mAddForm"><label class="admin-field">Photo ka Naam (label)<input type="text" id="mAddLabel" placeholder="e.g. Dukaan ki nayi photo"></label><label class="admin-field">Photo ka URL<input type="text" id="mAddUrl" placeholder="https://…"></label><p class="admin-msg bad" id="mAddErr"></p><button class="btn btn-outline" type="submit">Library Mein Add Karein</button></form>';
  adminShell(inner);
  document.getElementById("mForm").addEventListener("submit",function(ev){
    ev.preventDefault();
    var dd=ensureData();if(!dd.media)dd.media={};
    adminRoot.querySelectorAll(".media-url").forEach(function(inp){
      var v=inp.value.trim(), id=inp.getAttribute("data-mid");
      if(v)dd.media[id]=v;else delete dd.media[id];
    });
    saveData(dd);applyContent();adminMsg="✓ Photos save ho gayi — website par jaakar check karein.";renderAdmin();
  });
  document.getElementById("mAddForm").addEventListener("submit",function(ev){
    ev.preventDefault();
    var url=document.getElementById("mAddUrl").value.trim(), label=document.getElementById("mAddLabel").value.trim(), err=document.getElementById("mAddErr");
    if(!/^https?:\/\//i.test(url)&&url.indexOf("assets/")!==0){err.textContent="Sahi photo URL daalein (https:// se shuru hona chahiye).";return;}
    var dd=ensureData();dd.mediaExtra.push({label:label||"Extra Image",url:url});saveData(dd);
    adminMsg="✓ Photo library mein add ho gayi.";renderAdmin();
  });
  adminRoot.querySelectorAll("[data-mdel]").forEach(function(b){b.addEventListener("click",function(){
    var dd=ensureData();dd.mediaExtra.splice(parseInt(b.getAttribute("data-mdel"),10),1);saveData(dd);
    adminMsg="✓ Photo library se hat gayi.";renderAdmin();
  });});
}

/* ---------- POPUP SETTINGS ADMIN ---------- */
function renderPopupSettings(){
  var p=getPopup();
  var inner='<h2>Popup Settings</h2><p style="color:var(--ink2)">Ye wahi popup hai jo homepage par aane ke <strong>5 second baad</strong> visitor ko dikhta hai (ek session mein sirf ek baar). Yahan se ise on/off karein aur iska text badlein.</p>'+msgHtml()+
  '<form id="ppForm"><label class="toggle"><input type="checkbox" id="ppEnabled"'+(p.enabled!==false?" checked":"")+'><span>Popup On / Off<small>Off karne par popup kisi visitor ko nahi dikhega.</small></span></label>'+
  '<label class="admin-field">Popup Heading<input type="text" id="ppHeading" value="'+esc(p.heading)+'"></label>'+
  '<label class="admin-field">Popup Text<textarea id="ppText" style="min-height:90px">'+esc(p.text)+'</textarea></label>'+
  '<label class="admin-field">Bade Button ka Text<input type="text" id="ppButton" value="'+esc(p.button)+'"></label>'+
  '<button class="btn btn-gold" type="submit">Popup Settings Save Karein</button></form>'+
  '<h3 style="margin-top:28px">Popup Preview (aisa dikhega)</h3><div class="popup-preview"><p class="eyebrow" style="margin-bottom:6px">Bharat Gold Buyer · South Extension</p><h3 id="ppPrevH" style="font-size:1.25rem">'+esc(p.heading)+'</h3><p id="ppPrevT" style="color:var(--ink2)">'+esc(p.text)+'</p><span class="btn btn-gold" style="pointer-events:none">'+esc(p.button)+'</span></div>'+
  '<p style="color:var(--muted);font-size:.88rem;margin-top:14px">Note: Preview dekhne ke liye homepage naye tab/session mein kholein — popup ek session mein ek hi baar aata hai.</p>';
  adminShell(inner);
  function upd(){document.getElementById("ppPrevH").textContent=document.getElementById("ppHeading").value;document.getElementById("ppPrevT").textContent=document.getElementById("ppText").value;}
  document.getElementById("ppHeading").addEventListener("input",upd);
  document.getElementById("ppText").addEventListener("input",upd);
  document.getElementById("ppForm").addEventListener("submit",function(ev){
    ev.preventDefault();
    var d=ensureData();
    var en=document.getElementById("ppEnabled").checked;
    d.popup={enabled:en,heading:document.getElementById("ppHeading").value.trim()||DEFAULT_POPUP.heading,text:document.getElementById("ppText").value.trim()||DEFAULT_POPUP.text,button:document.getElementById("ppButton").value.trim()||DEFAULT_POPUP.button};
    if(!d.sections)d.sections=getSections();
    d.sections.popup=en;
    saveData(d);applyContent();
    adminMsg=en?"✓ Popup settings save ho gayi — popup ON hai.":"✓ Popup settings save ho gayi — popup ab OFF hai, kisi ko nahi dikhega.";renderAdmin();
  });
}

/* ---------- HOMEPAGE SECTIONS ADMIN ---------- */
function renderSections(){
  var s=getSections();
  function row(key,label,desc){
    return '<label class="toggle"><input type="checkbox" data-seckey="'+key+'"'+(s[key]!==false?" checked":"")+'><span>'+label+'<small>'+desc+'</small></span></label>';
  }
  var inner='<h2>Homepage Sections — Dikhao / Chhupao</h2><p style="color:var(--ink2)">Jo section band karenge, wo homepage par <strong>nahi dikhega</strong> (delete nahi hoga — wapas on karte hi aa jayega). Save karte hi homepage badal jayega.</p>'+msgHtml()+
  '<form id="secForm">'+
  row("stats","Stats Band (5+ Years · 2000+ Customers wali patti)","Homepage ke upar wale numbers wala section")+
  row("videos","Promo Videos (Bharat Gold Buyer in Action)","Do animated promo films wala section")+
  row("gallery","Gallery Section","Homepage par photos wali gallery")+
  row("blogs","Latest Blogs Section","Homepage par blog articles wale cards")+
  row("faq","FAQ Section","Homepage ke sawaal-jawaab")+
  row("popup","5-Second Popup","Visitor ko aane par dikhne wala popup (Popup Settings se bhi on/off hota hai)")+
  '<button class="btn btn-gold" type="submit">Sections Save Karein</button></form>';
  adminShell(inner);
  document.getElementById("secForm").addEventListener("submit",function(ev){
    ev.preventDefault();
    var d=ensureData();var out={};
    adminRoot.querySelectorAll("[data-seckey]").forEach(function(c){out[c.getAttribute("data-seckey")]=c.checked;});
    d.sections=out;
    if(!d.popup)d.popup=getPopup();
    d.popup.enabled=out.popup!==false;
    saveData(d);applyContent();
    adminMsg="✓ Homepage sections save ho gaye — homepage par check karein.";renderAdmin();
  });
}

/* ---------- SEO ADMIN ---------- */
function renderSeo(){
  var d=loadData(), ov=(d&&d.seo)||{}, defs=seoDefaults();
  function block(key,label,def){
    var cur=ov[key]||{};
    var title=cur.title||def.title||"", desc=cur.desc||def.desc||"";
    var canon=cur.canonical||def.canonical||"", schema=cur.schema||def.schema||"";
    return '<details class="faq-edit seo-block"><summary>'+esc(label)+' — SEO Edit Karein</summary>'+
    '<label class="admin-field" style="margin-top:10px">SEO Title (browser tab aur Google search mein dikhne wala title)<input type="text" class="seo-title" data-seo-key="'+key+'" data-seo-label="'+esc(label)+'" value="'+esc(title)+'"></label>'+
    '<label class="admin-field">Meta Description (Google search ke neeche wali chhoti line)<textarea class="seo-desc" data-seo-key="'+key+'" style="min-height:60px">'+esc(desc)+'</textarea></label>'+
    '<label class="admin-field">Canonical URL (is page ka asal web address — yahi address Google ko is page ka main URL mana jayega)<input type="text" class="seo-canonical" data-seo-key="'+key+'" value="'+esc(canon)+'" placeholder="https://www.bharatgoldbuyer.com/…"></label>'+
    '<label class="admin-field" style="margin-bottom:4px">Schema (JSON-LD) — Google ke liye structured data. Sirf sahi JSON hi save hoga; galat JSON par error aayega aur kuch save nahi hoga.<textarea class="seo-schema" data-seo-key="'+key+'" style="min-height:110px" placeholder=\'{"@context":"https://schema.org","@type":"WebPage","name":"Page ka naam"}\'>'+esc(schema)+'</textarea></label></details>';
  }
  var mainBlocks=SEO_PAGES.map(function(kv){
    var key=kv[0], def=defs[key]||{title:"",desc:""};
    var full={title:def.title,desc:def.desc,canonical:defaultCanonical(key==="home"?"home":key),schema:key==="home"?DEFAULT_HOME_SCHEMA:(key==="faqs"?DEFAULT_FAQ_SCHEMA:"")};
    return block(key,kv[1],full);
  }).join("");
  var svcBlocks=Object.keys(SERVICES).map(function(k){
    return block("svc:"+k,"Service — "+SERVICES[k].name,{title:SERVICES[k].h1+" | Bharat Gold Buyer",desc:SERVICES[k].lede,canonical:defaultCanonical(k),schema:""});
  }).join("");
  var locBlocks=Object.keys(LOCATIONS).map(function(k){
    return block("loc:"+k,"Location — "+LOCATIONS[k].name,{title:LOCATIONS[k].h1+" | Bharat Gold Buyer",desc:LOCATIONS[k].lede,canonical:defaultCanonical(k),schema:""});
  }).join("");
  var allPosts=getAllPosts();
  var blogBlocks=Object.keys(allPosts).map(function(k){var p=allPosts[k];
    return block("blog:"+k,"Blog — "+p.title,{title:p.title+" | Bharat Gold Buyer Blog",desc:p.excerpt,canonical:defaultCanonical("blog/"+k),schema:""});
  }).join("");
  var cps=getCustomPages();
  var cpBlocks=Object.keys(cps).map(function(k){var cp=cps[k];
    return block("custom:"+k,"Custom Page — "+cp.title,{title:cp.seoTitle||(cp.title+" | Bharat Gold Buyer"),desc:cp.seoDesc||"",canonical:defaultCanonical(k),schema:""});
  }).join("");
  var inner='<h2>SEO Pro — Title, Description, Schema &amp; Canonical</h2><p style="color:var(--ink2)">Website ke <strong>har page</strong> ka SEO yahan se control karein — main pages, saari services, locations, blog posts aur admin se banaye gaye pages. Kisi page ke naam par click karke uske fields kholein: <strong>SEO Title, Meta Description, Canonical URL aur Schema (JSON-LD)</strong>. Save karte hi, jab wo page khulega to wahi title, description, canonical aur schema us page par apply hoga.</p>'+msgHtml()+
  '<p class="admin-msg bad" id="seoErr"></p><form id="seoForm">'+
  '<h3>Main Pages</h3>'+mainBlocks+
  '<h3 style="margin-top:26px">Service Pages (21)</h3>'+svcBlocks+
  '<h3 style="margin-top:26px">Location Pages (13)</h3>'+locBlocks+
  '<h3 style="margin-top:26px">Blog Posts</h3>'+(blogBlocks||'<p style="color:var(--ink2)">Abhi koi blog post nahi hai.</p>')+
  (cpBlocks?'<h3 style="margin-top:26px">Custom Pages (Admin Se Banaye Gaye)</h3>'+cpBlocks:"")+
  '<button class="btn btn-gold" type="submit" style="margin-top:10px">Saara SEO Save Karein</button></form>';
  adminShell(inner);
  document.getElementById("seoForm").addEventListener("submit",function(ev){
    ev.preventDefault();
    var errEl=document.getElementById("seoErr");errEl.textContent="";
    var entries={};
    var badSchema="", badCanon="";
    adminRoot.querySelectorAll(".seo-title").forEach(function(inp){
      var key=inp.getAttribute("data-seo-key"), label=inp.getAttribute("data-seo-label")||key;
      function val(cls){var el=adminRoot.querySelector("."+cls+'[data-seo-key="'+key+'"]');return el?el.value.trim():"";}
      var t=inp.value.trim(), ds=val("seo-desc"), cn=val("seo-canonical"), sch=val("seo-schema");
      if(sch){try{JSON.parse(sch);}catch(e){if(!badSchema)badSchema=label;}}
      if(cn&&!/^https?:\/\//i.test(cn)&&!badCanon)badCanon=label;
      entries[key]={title:t,desc:ds,canonical:cn,schema:sch};
    });
    if(badSchema){errEl.textContent="✗ '"+badSchema+"' page ka Schema galat JSON hai — use theek karein. Galat schema save NAHI hua hai (aur is baar kuch bhi save nahi hua). JSON mein double quotes (\" \") aur sahi brackets { } ka dhyaan rakhein.";errEl.scrollIntoView({block:"center"});return;}
    if(badCanon){errEl.textContent="✗ '"+badCanon+"' page ka Canonical URL sahi nahi hai — ye https:// se shuru hona chahiye, e.g. https://www.bharatgoldbuyer.com/about/ . Kuch save nahi hua.";errEl.scrollIntoView({block:"center"});return;}
    var dd=ensureData();if(!dd.seo)dd.seo={};
    Object.keys(entries).forEach(function(key){
      var e=entries[key];
      var out={};if(e.title)out.title=e.title;if(e.desc)out.desc=e.desc;if(e.canonical)out.canonical=e.canonical;if(e.schema)out.schema=e.schema;
      if(Object.keys(out).length)dd.seo[key]=out;else delete dd.seo[key];
      if(key.indexOf("custom:")===0){
        var slug=key.slice(7), cps2=dd.customPages||{};
        if(cps2[slug]){cps2[slug].seoTitle=e.title;cps2[slug].seoDesc=e.desc;}
      }
    });
    saveData(dd);
    adminMsg="✓ SEO save ho gaya — title, description, canonical aur schema ab un pages par apply honge. Koi page kholkar check karein.";renderAdmin();
  });
}

/* ================= SEO PRO: Default Schemas ================= */
var DEFAULT_HOME_SCHEMA='{"@context":"https://schema.org","@type":["LocalBusiness","JewelryStore"],"@id":"https://www.bharatgoldbuyer.com/#business","name":"Bharat Gold Buyer","slogan":"Sona Lao, Paise Pao","url":"https://www.bharatgoldbuyer.com/","logo":"https://www.bharatgoldbuyer.com/assets/logo.png","image":"https://www.bharatgoldbuyer.com/assets/photo-gold.webp","email":"bharatgoldbuyer@gmail.com","telephone":"+91 9990780499","contactPoint":[{"@type":"ContactPoint","telephone":"+91 9990780499","contactType":"customer service"},{"@type":"ContactPoint","telephone":"+91 9821598950","contactType":"customer service"}],"address":{"@type":"PostalAddress","streetAddress":"1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur","addressLocality":"New Delhi","addressRegion":"Delhi","postalCode":"110003","addressCountry":"IN"},"openingHoursSpecification":{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],"opens":"10:00","closes":"20:00"},"sameAs":["https://www.bharatgoldbuyer.com/"],"areaServed":["Delhi","South Delhi","South Extension","South Extension Part I","Lajpat Nagar","Greater Kailash","Defence Colony","Saket","Kotla Mubarakpur","Hauz Khas","Nehru Place","Kalkaji","Malviya Nagar"],"knowsAbout":["Gold buying","Silver buying","Diamond buying","Gold and silver coin buying","Gold purity testing","Gold valuation","Pledged gold release"]}';
var DEFAULT_FAQ_SCHEMA='{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"Do I need an appointment to sell my gold?","acceptedAnswer":{"@type":"Answer","text":"No appointment is needed. Walk in any day between 10:00 AM and 8:00 PM at our South Extension branch."}},{"@type":"Question","name":"What items do you buy?","acceptedAnswer":{"@type":"Answer","text":"Gold jewellery (including broken or damaged pieces), silver jewellery and articles, diamond jewellery, and gold and silver coins. We also assist with releasing pledged gold."}},{"@type":"Question","name":"How is the price of my gold determined?","acceptedAnswer":{"@type":"Answer","text":"Your gold is weighed, its purity is tested on the German Karat Meter, and the value is calculated as net weight × purity × the applicable buying rate, less any disclosed deductions — all explained in front of you."}},{"@type":"Question","name":"Do you charge for purity testing or valuation?","acceptedAnswer":{"@type":"Answer","text":"No. Testing and valuation are completely free, and there is no obligation to sell afterwards."}},{"@type":"Question","name":"How quickly will I be paid?","acceptedAnswer":{"@type":"Answer","text":"Once you accept the offer and documentation is complete, payment is made in the same visit — by cash, cheque or bank transfer, as per your preference and applicable limits."}}]}';

/* ================= RICH EDITOR: Insert Image + Internal Link =================
   Blog editor aur New Page editor dono mein kaam karta hai. Insert Image photo ko
   content ke andar (featured image se alag) daalta hai — 2, 3 ya zyada photos bhi.
   Internal Link site ke saare existing pages ki list dikhata hai aur hash-route
   wala sahi link (#/...) anchor text ke saath content mein daalta hai. */
var editingCustom=null;
function insertAtCursor(ta,text){
  var s=(typeof ta.selectionStart==="number")?ta.selectionStart:ta.value.length, e=(typeof ta.selectionEnd==="number")?ta.selectionEnd:s;
  ta.value=ta.value.substring(0,s)+text+ta.value.substring(e);
  ta.focus();var pos=s+text.length;try{ta.selectionStart=ta.selectionEnd=pos;}catch(err){}
}
function siteLinkTargets(){
  var out=[{group:"Main Pages",href:"#top",label:"Home (Homepage)"}];
  SEO_PAGES.forEach(function(kv){if(kv[0]==="home")return;out.push({group:"Main Pages",href:"#/"+kv[0],label:kv[1]});});
  Object.keys(SERVICES).forEach(function(k){out.push({group:"Services",href:"#/"+k,label:SERVICES[k].name});});
  Object.keys(LOCATIONS).forEach(function(k){out.push({group:"Locations",href:"#/"+k,label:LOCATIONS[k].name});});
  var posts=getAllPosts();
  Object.keys(posts).forEach(function(k){if(posts[k].status!=="draft")out.push({group:"Blog Posts",href:"#/blog/"+k,label:posts[k].title});});
  var cps=getCustomPages();
  Object.keys(cps).forEach(function(k){if(cps[k].status!=="draft")out.push({group:"Custom Pages",href:"#/"+k,label:cps[k].title});});
  return out;
}
function richToolbarBtns(p){return '<button type="button" id="'+p+'ImgBtn">🖼 Insert Image</button><button type="button" id="'+p+'LinkBtn">🔗 Internal Link</button>';}
function richPanelsHtml(p){
  return '<div class="editor-panel" id="'+p+'ImgPanel" hidden><strong>🖼 Content Mein Photo Dalein</strong><p style="font-size:.86rem;color:var(--ink2);margin:6px 0 4px">Photo content mein wahi jagah aayegi jahan cursor hai. 2–3 ya zyada photos ke liye yehi button baar-baar dabayein — har photo alag jagah daal sakte hain.</p><label class="admin-field">Photo ka URL<input type="text" id="'+p+'ImgUrl" placeholder="https://… ya assets/photo-gold.webp"></label><label class="admin-field">Photo ka Naam (alt text — SEO ke liye achha hota hai)<input type="text" id="'+p+'ImgAlt" placeholder="e.g. Gold jewellery ki photo"></label><p class="admin-msg bad" id="'+p+'ImgErr"></p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-gold btn-sm" type="button" id="'+p+'ImgOk">Photo Dalein</button><button class="btn btn-outline btn-sm" type="button" id="'+p+'ImgCancel">Cancel</button></div></div>'+
  '<div class="editor-panel" id="'+p+'LinkPanel" hidden><strong>🔗 Internal Link Dalein — Site Ke Kisi Page Se Jodein</strong><p style="font-size:.86rem;color:var(--ink2);margin:6px 0 4px">Neeche ki list se page chunein aur link ka text likhein — link apne aap sahi address (#/…) ke saath content mein jud jayega aur published page par click karne se wahi page khulega.</p><label class="admin-field">Page Chunein (saare pages — main, services, locations, blogs)<select id="'+p+'LinkPage"></select></label><label class="admin-field">Link Ka Text (anchor text — khaali chhodein to page ka naam use hoga)<input type="text" id="'+p+'LinkText" placeholder="e.g. hamari Cash for Gold service dekhein"></label><p class="admin-msg bad" id="'+p+'LinkErr"></p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-gold btn-sm" type="button" id="'+p+'LinkOk">Link Dalein</button><button class="btn btn-outline btn-sm" type="button" id="'+p+'LinkCancel">Cancel</button></div></div>';
}
function wireRichEditor(p,ta){
  var imgBtn=document.getElementById(p+"ImgBtn"), linkBtn=document.getElementById(p+"LinkBtn");
  var imgPanel=document.getElementById(p+"ImgPanel"), linkPanel=document.getElementById(p+"LinkPanel");
  if(!imgBtn||!linkBtn||!ta)return;
  function fillLinkSelect(){
    var sel=document.getElementById(p+"LinkPage");if(!sel||sel.options.length)return;
    var groups={}, order=[];
    siteLinkTargets().forEach(function(t){if(!groups[t.group]){groups[t.group]=[];order.push(t.group);}groups[t.group].push(t);});
    sel.innerHTML=order.map(function(g){return '<optgroup label="'+esc(g)+'">'+groups[g].map(function(t){return '<option value="'+esc(t.href)+'">'+esc(t.label)+'</option>';}).join("")+"</optgroup>";}).join("");
  }
  imgBtn.addEventListener("click",function(){imgPanel.hidden=!imgPanel.hidden;linkPanel.hidden=true;if(!imgPanel.hidden){var u=document.getElementById(p+"ImgUrl");if(u)u.focus();}});
  linkBtn.addEventListener("click",function(){fillLinkSelect();linkPanel.hidden=!linkPanel.hidden;imgPanel.hidden=true;});
  document.getElementById(p+"ImgCancel").addEventListener("click",function(){imgPanel.hidden=true;});
  document.getElementById(p+"LinkCancel").addEventListener("click",function(){linkPanel.hidden=true;});
  document.getElementById(p+"ImgOk").addEventListener("click",function(){
    var url=document.getElementById(p+"ImgUrl").value.trim(), alt=document.getElementById(p+"ImgAlt").value.trim(), err=document.getElementById(p+"ImgErr");
    if(!/^(https?:\/\/|assets\/)/i.test(url)||/["'<>\s]/.test(url)){err.textContent="Sahi photo URL daalein — https:// se shuru hone wala photo link, ya assets/ wali photo. URL mein space ya quotes nahi hone chahiye.";return;}
    err.textContent="";
    insertAtCursor(ta,'\n\n<img class="post-inline-img" src="'+url+'" alt="'+alt.replace(/"/g,"")+'">\n\n');
    document.getElementById(p+"ImgUrl").value="";document.getElementById(p+"ImgAlt").value="";
    imgPanel.hidden=true;
  });
  document.getElementById(p+"LinkOk").addEventListener("click",function(){
    var sel=document.getElementById(p+"LinkPage"), err=document.getElementById(p+"LinkErr");
    if(!sel||!sel.value){err.textContent="Pehle list se ek page chunein.";return;}
    var href=sel.value, anchor=document.getElementById(p+"LinkText").value.trim();
    if(!anchor)anchor=sel.options[sel.selectedIndex].textContent;
    err.textContent="";
    if(looksLikeHtml(ta.value))insertAtCursor(ta,' <a href="'+href+'">'+anchor.replace(/</g,"")+"</a> ");
    else insertAtCursor(ta," ["+anchor.replace(/[\[\]]/g,"")+"]("+href+") ");
    linkPanel.hidden=true;
  });
}
function wireEditorTools(ta){
  adminRoot.querySelectorAll("[data-ins]").forEach(function(b){b.addEventListener("click",function(){
    var kind=b.getAttribute("data-ins"), s=ta.selectionStart, e=ta.selectionEnd, sel=ta.value.substring(s,e)||"text", ins="";
    if(kind==="bold")ins="**"+sel+"**";
    if(kind==="h2")ins="\n\n## "+sel+"\n\n";
    if(kind==="link")ins="["+sel+"](https://)";
    if(kind==="list")ins="\n- pehla point\n- dusra point\n";
    ta.value=ta.value.substring(0,s)+ins+ta.value.substring(e);ta.focus();
    ta.selectionStart=ta.selectionEnd=s+ins.length;
  });});
}

/* ================= CUSTOM PAGES (Add New Page) ================= */
function getCustomPages(){var d=loadData();return (d&&d.customPages&&typeof d.customPages==="object")?d.customPages:{};}
function placementLabel(pl){return pl==="services"?"Services ke under":(pl==="company"?"Company / Quick Links ke under":"Standalone (Sitemap)");}
function customPagesSectionHtml(){
  var cps=getCustomPages(), keys=Object.keys(cps);
  var rows=keys.map(function(k){var cp=cps[k];
    return "<tr><td><strong>"+esc(cp.title)+'</strong><br><span style="color:var(--muted);font-size:.82rem">#/'+esc(k)+"</span></td><td>"+esc(placementLabel(cp.placement))+'</td><td><span class="pill '+(cp.status==="draft"?"draft":"")+'">'+(cp.status==="draft"?"Draft":"Published")+'</span></td><td><div class="admin-row-actions"><button class="btn btn-gold btn-sm" type="button" data-cpedit="'+esc(k)+'">Edit</button>'+(cp.status!=="draft"?'<a class="btn btn-outline btn-sm" href="#/'+esc(k)+'">View</a>':"")+'<button class="btn btn-sm '+(pendingAction==="delcp:"+k?"btn-danger":"btn-outline")+'" type="button" data-cpdel="'+esc(k)+'">'+(pendingAction==="delcp:"+k?"Pakka Delete?":"Delete")+"</button></div></td></tr>";}).join("");
  return '<h3 style="margin-top:32px">Custom Pages — Admin Se Banaye Gaye Naye Pages</h3><p style="color:var(--ink2)">Bilkul naya page khud banayein — jaise koi nayi service, offer ya jaankari wala page. Published page apne link (#/…) par khulega aur chune hue placement (Services menu / Company links / Sitemap) mein iska link dikhega. Draft page sirf yahan dikhega, website par nahi khulega.</p><div style="margin:10px 0 16px"><button class="btn btn-gold" type="button" id="cpAdd">+ Add New Page</button></div>'+(keys.length?'<div style="overflow-x:auto"><table class="admin-table"><thead><tr><th>Page</th><th>Placement</th><th>Status</th><th>Actions</th></tr></thead><tbody>'+rows+"</tbody></table></div>":'<p style="color:var(--ink2)">Abhi koi custom page nahi banaya gaya hai. Upar wale button se pehla page banayein.</p>');
}
function wireCustomPagesSection(){
  var add=document.getElementById("cpAdd");if(!add)return;
  add.addEventListener("click",function(){editingCustom="__new";adminMsg="";pendingAction=null;renderAdmin();});
  adminRoot.querySelectorAll("[data-cpedit]").forEach(function(b){b.addEventListener("click",function(){editingCustom=b.getAttribute("data-cpedit");adminMsg="";pendingAction=null;renderAdmin();});});
  adminRoot.querySelectorAll("[data-cpdel]").forEach(function(b){b.addEventListener("click",function(){
    var k=b.getAttribute("data-cpdel");
    if(pendingAction!=="delcp:"+k){pendingAction="delcp:"+k;renderAdmin();return;}
    var d=ensureData();if(d.customPages)delete d.customPages[k];if(d.seo)delete d.seo["custom:"+k];saveData(d);applyContent();
    pendingAction=null;adminMsg="✓ Custom page delete ho gaya.";renderAdmin();
  });});
}
function renderCustomPageEdit(){
  var isNew=editingCustom==="__new";
  var cp=isNew?{title:"",placement:"services",status:"published",raw:"",seoTitle:"",seoDesc:""}:getCustomPages()[editingCustom];
  if(!cp){editingCustom=null;renderAdmin();return;}
  var dd=loadData(), seoE=(dd&&dd.seo)?dd.seo["custom:"+editingCustom]:null;
  var seoTitle=(seoE&&seoE.title)||cp.seoTitle||"", seoDesc=(seoE&&seoE.desc)||cp.seoDesc||"";
  var inner='<h2>'+(isNew?"Add New Page — Naya Page Banayein":"Custom Page Edit Karein")+'</h2><p style="color:var(--ink2)">Page ka title, poora content aur placement chunein — Publish karte hi page website par apne link ke saath khulne lagega. Content mein <strong>🖼 Insert Image</strong> se photos aur <strong>🔗 Internal Link</strong> se site ke dusre pages ke links daal sakte hain.</p>'+msgHtml()+
  '<form id="cpForm"><label class="admin-field">Page Title *<input type="text" id="cpTitle" value="'+esc(cp.title)+'" placeholder="e.g. Sona Bechne Ka Sahi Samay"></label>'+
  '<label class="admin-field">URL Slug (page ka address — title se apne aap banta hai, badal bhi sakte hain)<input type="text" id="cpSlug" value="'+(isNew?"":esc(editingCustom))+'" placeholder="title-se-apne-aap-banega"></label>'+
  '<label class="admin-field">Placement — Page Ka Link Kahan Dikhega?<select id="cpPlacement"><option value="services"'+(cp.placement==="services"?" selected":"")+'>Services ke under — Services menu aur footer mein link</option><option value="company"'+(cp.placement==="company"?" selected":"")+'>Company ke under — footer ke Quick Links mein link</option><option value="standalone"'+(cp.placement==="standalone"?" selected":"")+'>Standalone — sirf Sitemap mein link, page apne URL se khulega</option></select></label>'+
  '<span style="font-weight:600;font-size:.9rem">Page Content *</span><div class="editor-toolbar"><button type="button" data-ins="bold"><b>B</b> Bold</button><button type="button" data-ins="h2">Heading</button><button type="button" data-ins="link">Link</button><button type="button" data-ins="list">• List</button>'+richToolbarBtns("cp")+'</div>'+richPanelsHtml("cp")+
  '<label class="admin-field"><textarea class="tall" id="cpContent" placeholder="Yahan page ka poora content likhein…\n\nNaya paragraph ke liye ek khaali line chhodein. **aise** likhne se bold hoga, ## se heading banegi.">'+esc(cp.raw||"")+"</textarea></label>"+
  '<h3>Is Page Ka SEO</h3><label class="admin-field">SEO Title (khaali chhodein to Page Title hi use hoga)<input type="text" id="cpSeoTitle" value="'+esc(seoTitle)+'" placeholder="Google aur browser tab mein dikhne wala title"></label>'+
  '<label class="admin-field">Meta Description<textarea id="cpSeoDesc" style="min-height:64px" placeholder="Google search ke neeche dikhne wali ek-do line">'+esc(seoDesc)+"</textarea></label>"+
  '<p style="font-size:.86rem;color:var(--ink2)">Schema aur Canonical URL is page ke liye <strong>SEO section</strong> se bhi set kar sakte hain (Custom Pages wali list mein ye page milega).</p>'+
  '<label class="admin-field">Status<select id="cpStatus"><option value="published"'+(cp.status!=="draft"?" selected":"")+'>Published (sabko dikhega)</option><option value="draft"'+(cp.status==="draft"?" selected":"")+'>Draft (sirf admin mein — website par nahi khulega)</option></select></label>'+
  '<p class="admin-msg bad" id="cpErr"></p><div style="display:flex;flex-wrap:wrap;gap:10px"><button class="btn btn-gold" type="submit">Save / Publish Karein</button><button class="btn btn-outline" type="button" id="cpCancel">← Pages Par Wapas</button></div></form>';
  adminShell(inner);
  var titleEl=document.getElementById("cpTitle"), slugEl=document.getElementById("cpSlug"), slugTouched=!isNew;
  slugEl.addEventListener("input",function(){slugTouched=true;});
  titleEl.addEventListener("input",function(){if(!slugTouched)slugEl.value=slugify(titleEl.value);});
  var ta=document.getElementById("cpContent");
  wireEditorTools(ta);wireRichEditor("cp",ta);
  document.getElementById("cpCancel").addEventListener("click",function(){editingCustom=null;adminMsg="";renderAdmin();});
  document.getElementById("cpForm").addEventListener("submit",function(ev){
    ev.preventDefault();
    var err=document.getElementById("cpErr");
    var title=titleEl.value.trim(), raw=ta.value.trim();
    if(title.length<3){err.textContent="Pehle page ka title likhein.";return;}
    if(!raw){err.textContent="Page ka content khaali hai — kuch likhein.";return;}
    var slug=slugify(slugEl.value||title);
    var reserved={admin:1,top:1,enquiry:1,calculator:1,blog:1};
    SEO_PAGES.forEach(function(kv){reserved[kv[0]]=1;});
    if(reserved[slug]||SERVICES[slug]||LOCATIONS[slug]){err.textContent="'"+slug+"' naam ka page website par pehle se hai. Slug thoda badal dein (e.g. "+slug+"-guide).";return;}
    var d=ensureData();if(!d.customPages)d.customPages={};if(!d.seo)d.seo={};
    if(slug!==editingCustom&&d.customPages[slug]){err.textContent="Is slug se ek custom page pehle se hai. Slug badal dein.";return;}
    var prevSeo=null;
    if(!isNew&&editingCustom!==slug&&d.seo["custom:"+editingCustom]){prevSeo=d.seo["custom:"+editingCustom];delete d.seo["custom:"+editingCustom];}
    var body=looksLikeHtml(raw)?raw:mdToHtml(raw);
    var seoTitle=document.getElementById("cpSeoTitle").value.trim(), seoDesc=document.getElementById("cpSeoDesc").value.trim();
    d.customPages[slug]={title:title,placement:document.getElementById("cpPlacement").value,status:document.getElementById("cpStatus").value,raw:raw,body:body,seoTitle:seoTitle,seoDesc:seoDesc};
    if(!isNew&&editingCustom!==slug)delete d.customPages[editingCustom];
    var key="custom:"+slug, newE={};
    if(seoTitle)newE.title=seoTitle;if(seoDesc)newE.desc=seoDesc;
    var baseE=prevSeo||d.seo[key]||{};
    if(baseE.canonical)newE.canonical=baseE.canonical;if(baseE.schema)newE.schema=baseE.schema;
    if(Object.keys(newE).length)d.seo[key]=newE;else delete d.seo[key];
    saveData(d);applyContent();
    editingCustom=null;adminMsg="✓ Page save ho gaya — neeche Custom Pages list mein View dabakar check karein.";renderAdmin();
  });
}
function customPageHTML(slug){
  var cp=getCustomPages()[slug];if(!cp)return notFoundHTML();
  var h='<div class="pv"><div class="wrap">'+crumbs([[cp.title,null]]);
  h+='<div class="post-head"><h1>'+esc(cp.title)+'</h1></div>';
  h+='<div class="post-body" style="margin-top:16px">'+cp.body+'</div>';
  return h+ctaBand()+'</div></div>';
}
function footerUlByHeading(txt){
  var hs=document.querySelectorAll("footer h4");
  for(var i=0;i<hs.length;i++){if(hs[i].textContent.trim()===txt){var n=hs[i].nextElementSibling;if(n&&n.tagName==="UL")return n;}}
  return null;
}
function syncCustomMenus(){
  document.querySelectorAll("[data-cplink]").forEach(function(el){if(el.parentNode)el.parentNode.removeChild(el);});
  var cps=getCustomPages();
  Object.keys(cps).forEach(function(slug){
    var cp=cps[slug];if(!cp||cp.status==="draft")return;
    function mkA(){var a=document.createElement("a");a.setAttribute("href","#/"+slug);a.textContent=cp.title;return a;}
    if(cp.placement==="services"){
      var dm=document.querySelector(".drop .dropmenu");
      if(dm){var a1=mkA();a1.setAttribute("data-cplink","1");dm.appendChild(a1);}
      var det=document.querySelectorAll(".mobilemenu details")[0];
      if(det){var a2=mkA();a2.setAttribute("data-cplink","1");det.appendChild(a2);}
      var ul=footerUlByHeading("Our Services");
      if(ul){var li=document.createElement("li");li.setAttribute("data-cplink","1");li.appendChild(mkA());ul.appendChild(li);}
    }else if(cp.placement==="company"){
      var qul=footerUlByHeading("Quick Links");
      if(qul){var li2=document.createElement("li");li2.setAttribute("data-cplink","1");li2.appendChild(mkA());qul.appendChild(li2);}
      var mmEl=document.getElementById("mobilemenu");
      if(mmEl){var a3=mkA();a3.setAttribute("data-cplink","1");mmEl.appendChild(a3);}
    }
  });
}
/* Sitemap par custom pages bhi list hon */
var origSitemapPage=STATICPAGES.sitemap;
STATICPAGES.sitemap=function(){
  var r=origSitemapPage();
  var cps=getCustomPages(), keys=Object.keys(cps).filter(function(k){return cps[k].status!=="draft";});
  if(keys.length){
    var items=keys.map(function(k){return '<li><a href="#/'+k+'">'+esc(cps[k].title)+"</a></li>";}).join("");
    r.body=r.body.replace('<div><h3>Legal</h3>','<div><h3>More Pages</h3><ul>'+items+'</ul></div><div><h3>Legal</h3>');
  }
  return r;
};

/* ---------- Router mein Admin route jodna ---------- */
var origShowHome=showHome, origShowPage=showPage, origRenderRoute=renderRoute;
showHome=function(){adminRoot.hidden=true;origShowHome();applySeo("home");applySections();var m=document.querySelector("main");if(m)applyMediaToDom(m);};
showPage=function(html,title,desc){adminRoot.hidden=true;origShowPage(html,title,desc);};
renderRoute=function(path){
  if(path==="admin"){showAdmin();return;}
  var cps=getCustomPages();
  if(cps[path]&&cps[path].status!=="draft"){
    var cp=cps[path], dd=loadData(), seoE=(dd&&dd.seo)?dd.seo["custom:"+path]:null;
    showPage(customPageHTML(path),(seoE&&seoE.title)||cp.seoTitle||(cp.title+" | Bharat Gold Buyer"),(seoE&&seoE.desc)||cp.seoDesc||"");
    applySeo(path);
    applyMediaToDom(pageRoot);
    return;
  }
  origRenderRoute(path);
  applySeo(path);
  applyMediaToDom(pageRoot);
};
function showAdmin(){
  homeMain.hidden=true;pageRoot.hidden=true;pageRoot.innerHTML="";
  adminRoot.hidden=false;document.title="Admin | Bharat Gold Buyer";
  window.scrollTo(0,0);renderAdmin();
}

/* ---------- Enquiries: dono forms ki submissions yahan bhi save hongi ---------- */
document.addEventListener("submit",function(e){
  var f=e.target;if(!f||!f.id)return;
  try{
    if(f.id==="enquiryForm"){
      var name=document.getElementById("fName").value.trim(),
          mob=document.getElementById("fMobile").value.replace(/\D/g,""),
          item=document.getElementById("fItem").value,
          wt=document.getElementById("fWeight").value,
          cm=document.getElementById("fContact").value,
          msg=document.getElementById("fMsg").value.trim(),
          ok=document.getElementById("fConsent").checked;
      if(mob.length===12&&mob.indexOf("91")===0)mob=mob.slice(2);
      if(name.length<2||!/^[6-9]\d{9}$/.test(mob)||!item||!cm||!ok)return;
      pushEnquiry({name:name,mobile:mob,item:item,weight:wt,contact:cm,message:msg,source:"Homepage Form"});
    }else if(f.id==="cForm"){
      var n2=document.getElementById("cfName").value.trim(),
          m2=document.getElementById("cfMobile").value.replace(/\D/g,""),
          i2=document.getElementById("cfItem").value,
          g2=document.getElementById("cfMsg").value.trim(),
          ok2=document.getElementById("cfConsent").checked;
      if(m2.length===12&&m2.indexOf("91")===0)m2=m2.slice(2);
      if(n2.length<2||!/^[6-9]\d{9}$/.test(m2)||!i2||!ok2)return;
      pushEnquiry({name:n2,mobile:m2,item:i2,weight:"",contact:"WhatsApp",message:g2,source:"Contact Page"});
    }
  }catch(err){}
});
function pushEnquiry(en){
  var d=ensureData();en.id=Date.now()+"-"+Math.floor(Math.random()*9999);
  en.date=new Date().toISOString();d.enquiries.push(en);saveData(d);
}

/* ================= ADMIN UI ================= */
var STORAGE_NOTE='<div class="admin-note"><strong>Note (preview):</strong> Is preview mein aapke saare edits <strong>isi browser</strong> mein save hote hain — dusre phone ya computer par ye nahi dikhenge. Jab website live production mein jayegi, yehi panel ek <strong>backend database</strong> se connect hoga, phir aap kahin se bhi login karke edit kar sakenge aur blog sach mein sabke liye publish hoga. Koi password is code mein nahi hai — password sirf aapke browser mein hash bankar rehta hai.</div>';
function msgHtml(){return adminMsg?'<p class="admin-msg '+(adminMsg.indexOf("✓")===0?"ok":"bad")+'">'+esc(adminMsg)+'</p>':"";}
function renderAdmin(){
  var d=loadData();
  if(!d||!d.passHash){renderSetup();return;}
  if(!adminAuthed){renderLogin();return;}
  renderDashboard();
}
function renderSetup(){
  adminRoot.innerHTML='<div class="admin-wrap"><div class="admin-login"><p class="eyebrow">Admin Panel</p><h1>Pehli Baar Setup — Apna Password Banayein</h1><p style="color:var(--ink2)">Ye Bharat Gold Buyer website ka admin panel hai — bilkul WordPress jaisa. Pehli baar aapko apna admin password banana hoga. Ye password sirf isi browser mein (hash bankar) save hoga — ise yaad rakhein.</p>'+STORAGE_NOTE+'<form id="aSetup"><label class="admin-field">Naya Admin Password (kam se kam 6 characters)<input type="password" id="aPw1" autocomplete="new-password" placeholder="Apna password likhein"></label><label class="admin-field">Password Dobara Likhein<input type="password" id="aPw2" autocomplete="new-password" placeholder="Wahi password dobara"></label><p class="admin-msg bad" id="aErr"></p><button class="btn btn-gold" type="submit" style="width:100%">Password Banayein &amp; Login Karein</button></form><p style="margin-top:14px;font-size:.88rem"><a href="#top">← Website par wapas jayein</a></p></div></div>';
  document.getElementById("aSetup").addEventListener("submit",async function(e){
    e.preventDefault();
    var p1=document.getElementById("aPw1").value, p2=document.getElementById("aPw2").value, err=document.getElementById("aErr");
    if(p1.length<6){err.textContent="Password kam se kam 6 characters ka hona chahiye.";return;}
    if(p1!==p2){err.textContent="Dono password match nahi ho rahe. Dobara check karein.";return;}
    var d=ensureData();d.passHash=await hashPass(p1);saveData(d);
    adminAuthed=true;adminMsg="✓ Password ban gaya. Welcome!";renderAdmin();
  });
}
function renderLogin(){
  adminRoot.innerHTML='<div class="admin-wrap"><div class="admin-login"><p class="eyebrow">Admin Panel</p><h1>Admin Login</h1><p style="color:var(--ink2)">Bharat Gold Buyer website ko edit karne ke liye apna admin password daalein.</p><form id="aLogin"><label class="admin-field">Admin Password<input type="password" id="aPw" autocomplete="current-password" placeholder="Apna password daalein"></label><p class="admin-msg bad" id="aErr"></p><button class="btn btn-gold" type="submit" style="width:100%">Login Karein</button></form>'+STORAGE_NOTE+'<p style="font-size:.88rem"><a href="#top">← Website par wapas jayein</a></p></div></div>';
  document.getElementById("aLogin").addEventListener("submit",async function(e){
    e.preventDefault();
    var d=loadData(), h=await hashPass(document.getElementById("aPw").value);
    if(d&&h===d.passHash){adminAuthed=true;adminMsg="";renderAdmin();}
    else document.getElementById("aErr").textContent="Galat password. Dobara try karein.";
  });
}
var ADMIN_TABS=[["dashboard","🏠 Dashboard"],["blogs","✎ Blog Posts"],["pages","▤ Pages"],["services","🛠 Services"],["locations","📍 Locations"],["media","🖼 Images / Media"],["popup","💬 Popup Settings"],["sections","👁 Homepage Sections"],["seo","🔍 SEO"],["enquiries","✉ Enquiries"],["settings","⚙ Settings"],["backup","⬇ Backup"]];
function adminShell(inner){
  var side=ADMIN_TABS.map(function(t){return '<button type="button" data-view="'+t[0]+'" class="'+(adminView===t[0]?"on":"")+'">'+t[1]+"</button>";}).join("");
  adminRoot.innerHTML='<div class="admin-wrap"><div class="admin-top"><div><p class="eyebrow" style="margin:0">Bharat Gold Buyer</p><h1 style="font-size:1.5rem;margin:0">Admin Panel</h1></div><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn btn-outline btn-sm" href="#top">Website Dekhein</a><button class="btn btn-maroon btn-sm" type="button" id="aLogout">Logout</button></div></div><div class="admin-shell"><div class="admin-side">'+side+'</div><div class="admin-main">'+inner+"</div></div></div>";
  adminRoot.querySelectorAll("[data-view]").forEach(function(b){b.addEventListener("click",function(){adminView=b.getAttribute("data-view");editingSlug=null;editingService=null;editingLocation=null;editingCustom=null;adminMsg="";pendingAction=null;renderAdmin();});});
  document.getElementById("aLogout").addEventListener("click",function(){adminAuthed=false;renderAdmin();});
}
function renderDashboard(){
  if(adminView==="blogs")return renderBlogs();
  if(adminView==="pages")return renderPages();
  if(adminView==="services")return renderServices();
  if(adminView==="locations")return renderLocations();
  if(adminView==="media")return renderMedia();
  if(adminView==="popup")return renderPopupSettings();
  if(adminView==="sections")return renderSections();
  if(adminView==="seo")return renderSeo();
  if(adminView==="enquiries")return renderEnquiries();
  if(adminView==="settings")return renderSettings();
  if(adminView==="backup")return renderBackup();
  var all=getAllPosts(), keys=Object.keys(all);
  var pub=keys.filter(function(k){return all[k].status!=="draft";}).length;
  var d=ensureData();
  var inner='<h2>Namaste! 👋</h2><p style="color:var(--ink2)">Yahan se aap bina code chhuye poori website edit kar sakte hain — naya blog likhein, page ka text badlein, enquiries dekhein. Left side ke menu se shuru karein.</p>'+msgHtml()+
  '<div class="admin-cards"><div class="admin-stat"><span class="n">'+keys.length+'</span><strong>Blog Posts</strong><br><span style="color:var(--muted);font-size:.86rem">'+pub+' published · '+(keys.length-pub)+' draft</span></div><div class="admin-stat"><span class="n">'+d.enquiries.length+'</span><strong>Enquiries</strong><br><span style="color:var(--muted);font-size:.86rem">Website form se aayi hui</span></div><div class="admin-stat"><span class="n">54</span><strong>Website Pages</strong><br><span style="color:var(--muted);font-size:.86rem">Sab live aur editable</span></div></div>'+
  '<h3 style="margin-top:22px">Quick Actions — Jaldi Wale Kaam</h3><div class="quick-actions"><button class="btn btn-gold" type="button" id="dNewBlog">+ New Blog</button><button class="btn btn-outline" type="button" id="dEditHome">🏠 Edit Homepage</button><button class="btn btn-outline" type="button" id="dEnq">✉ View Enquiries ('+d.enquiries.length+')</button><button class="btn '+(getPopup().enabled!==false?"btn-maroon":"btn-gold")+'" type="button" id="dPopupToggle">💬 Popup: '+(getPopup().enabled!==false?"ON — Band Karein":"OFF — Chalu Karein")+'</button><a class="btn btn-outline" href="#top">🌐 Visit Website</a></div>'+
  STORAGE_NOTE+
  '<h3 style="margin-top:8px">Website Live Kaise Karein (GitHub se)</h3><div class="prose" style="color:var(--ink2);font-size:.95rem"><p><strong>Step 1 — Code GitHub par rakhein:</strong> Website ki files (index.html + assets folder) apne GitHub repository <em>vaibhav163/BHARAT-GOLD-BUYER</em> mein commit/push karein.</p><p><strong>Step 2 — Hosting chunein (free options):</strong> <strong>Vercel</strong> ya <strong>Netlify</strong> par account banakar GitHub repo ko "Import" karein — site turant ek preview URL par live ho jayegi. GitHub Pages bhi chalega: repo ki Settings → Pages → Branch: main.</p><p><strong>Step 3 — Apna domain jodein:</strong> Hosting ke "Domains" section mein <strong>bharatgoldbuyer.com</strong> add karein aur domain registrar par wahi DNS records (A / CNAME) daalein jo hosting dikhayegi. SSL (https) apne aap free mein lag jata hai.</p><p><strong>Step 4 — Har update ke liye:</strong> Is preview panel ke edits sirf is browser mein hain. Production mein blog/pages sach mein sabke liye badalne ke liye yehi panel ek backend database (jaise Supabase/Firebase) se connect hoga — ye deployment ke time ka step hai, uske baad aap is panel se jo publish karenge wo live site par sabko dikhega.</p><p><strong>Step 5 — Check karein:</strong> Live hone ke baad domain kholkar 2–3 pages, calculator aur Call/WhatsApp buttons test karein.</p></div>';
  adminShell(inner);
  document.getElementById("dNewBlog").addEventListener("click",function(){adminView="blogs";editingSlug="__new";renderAdmin();});
  document.getElementById("dEditHome").addEventListener("click",function(){adminView="pages";renderAdmin();});
  document.getElementById("dEnq").addEventListener("click",function(){adminView="enquiries";renderAdmin();});
  document.getElementById("dPopupToggle").addEventListener("click",function(){
    var dd=ensureData();var on=getPopup().enabled!==false;
    if(!dd.popup)dd.popup=getPopup();
    dd.popup.enabled=!on;
    if(!dd.sections)dd.sections=getSections();
    dd.sections.popup=!on;
    saveData(dd);applyContent();
    adminMsg=!on?"✓ Popup ON ho gaya — homepage par 5 second baad dikhega.":"✓ Popup OFF ho gaya — ab kisi visitor ko nahi dikhega.";renderAdmin();
  });
}

/* ---------- BLOG ---------- */
function renderBlogs(){
  if(editingSlug)return renderBlogEdit();
  var all=getAllPosts(), keys=Object.keys(all);
  var rows=keys.map(function(k){var p=all[k];
    return "<tr><td><strong>"+esc(p.title)+'</strong><br><span style="color:var(--muted);font-size:.82rem">#/blog/'+esc(k)+"</span></td><td>"+esc(p.cat)+"</td><td>"+esc(p.date||"—")+'</td><td><span class="pill '+(p.status==="draft"?"draft":"")+'">'+(p.status==="draft"?"Draft":"Published")+'</span></td><td><div class="admin-row-actions"><button class="btn btn-gold btn-sm" type="button" data-edit="'+esc(k)+'">Edit</button>'+(p.status!=="draft"?'<a class="btn btn-outline btn-sm" href="#/blog/'+esc(k)+'">View</a>':"")+'<button class="btn btn-sm '+(pendingAction==="del:"+k?"btn-danger":"btn-outline")+'" type="button" data-del="'+esc(k)+'">'+(pendingAction==="del:"+k?"Pakka Delete?":"Delete")+"</button></div></td></tr>";}).join("");
  var inner='<div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center"><h2 style="margin:0">Blog Posts</h2><button class="btn btn-gold" type="button" id="bNew">+ Add New Blog</button></div><p style="color:var(--ink2)">Blog edit karein, naya likhein, draft save karein ya publish karein. Published blog turant <a href="#/blog">Blog page</a> par dikhega; Draft sirf yahan dikhega, website par nahi.</p>'+msgHtml()+
  '<div style="overflow-x:auto"><table class="admin-table"><thead><tr><th>Title</th><th>Category</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead><tbody>'+(rows||'<tr><td colspan="5">Abhi koi blog nahi hai.</td></tr>')+"</tbody></table></div>";
  adminShell(inner);
  document.getElementById("bNew").addEventListener("click",function(){editingSlug="__new";adminMsg="";renderAdmin();});
  adminRoot.querySelectorAll("[data-edit]").forEach(function(b){b.addEventListener("click",function(){editingSlug=b.getAttribute("data-edit");adminMsg="";pendingAction=null;renderAdmin();});});
  adminRoot.querySelectorAll("[data-del]").forEach(function(b){b.addEventListener("click",function(){
    var k=b.getAttribute("data-del");
    if(pendingAction!=="del:"+k){pendingAction="del:"+k;renderAdmin();return;}
    var d=ensureData();d.posts=getAllPosts();delete d.posts[k];saveData(d);applyContent();
    pendingAction=null;adminMsg="✓ Blog delete ho gaya.";renderAdmin();
  });});
}
function renderBlogEdit(){
  var isNew=editingSlug==="__new";
  var p=isNew?{title:"",cat:"Gold Selling Guide",date:new Date().toISOString().slice(0,10),img:"",excerpt:"",raw:"",body:"",status:"published"}:getAllPosts()[editingSlug];
  if(!p){editingSlug=null;renderAdmin();return;}
  var content=p.raw||p.body||"";
  var dateVal=/^\d{4}-\d{2}-\d{2}$/.test(p.date||"")?p.date:"";
  var inner='<h2>'+(isNew?"Naya Blog Likhein":"Blog Edit Karein")+'</h2><p style="color:var(--ink2)">Bilkul WordPress jaisa: title likhein, neeche content likhein, phir Publish dabayein. Slug title se apne aap ban jata hai (badal bhi sakte hain).</p>'+msgHtml()+
  '<form id="bForm"><label class="admin-field">Blog Title *<input type="text" id="bTitle" value="'+esc(p.title)+'" placeholder="e.g. Gold Bechne Se Pehle Ye 5 Baatein Jaanein"></label>'+
  '<label class="admin-field">URL Slug (page ka address)<input type="text" id="bSlug" value="'+(isNew?"":esc(editingSlug))+'" placeholder="title-se-apne-aap-banega"></label>'+
  '<div style="display:grid;gap:0 16px;grid-template-columns:1fr" class="frow2"><label class="admin-field">Category<input type="text" id="bCat" value="'+esc(p.cat)+'" placeholder="e.g. Gold Selling Guide"></label>'+
  '<label class="admin-field">Date<input type="date" id="bDate" value="'+dateVal+'"></label></div>'+
  '<label class="admin-field">Featured Image URL (photo ka link — khaali chhodein to default gold photo lagegi)<input type="text" id="bImg" value="'+esc(p.img&&p.img.indexOf("assets/")!==0?p.img:"")+'" placeholder="https://… (ya khaali chhodein)"></label>'+
  '<label class="admin-field">Chhota Description (blog list mein dikhega)<textarea id="bExcerpt" style="min-height:70px" placeholder="Ek-do line mein blog kis baare mein hai">'+esc(p.excerpt)+"</textarea></label>"+
  '<span style="font-weight:600;font-size:.9rem">Blog Content *</span><div class="editor-toolbar"><button type="button" data-ins="bold"><b>B</b> Bold</button><button type="button" data-ins="h2">Heading</button><button type="button" data-ins="link">Link</button><button type="button" data-ins="list">• List</button>'+richToolbarBtns("b")+'</div>'+richPanelsHtml("b")+
  '<label class="admin-field"><textarea class="tall" id="bContent" placeholder="Yahan apna blog likhein…\n\nNaya paragraph ke liye ek khaali line chhodein. **aise** likhne se bold hoga, ## se heading banegi.">'+esc(content)+"</textarea></label>"+
  '<label class="admin-field">Status<select id="bStatus"><option value="published"'+(p.status!=="draft"?" selected":"")+'>Published (sabko dikhega)</option><option value="draft"'+(p.status==="draft"?" selected":"")+'>Draft (sirf admin mein)</option></select></label>'+
  '<p class="admin-msg bad" id="bErr"></p><div style="display:flex;flex-wrap:wrap;gap:10px"><button class="btn btn-gold" type="submit">Save / Publish Karein</button><button class="btn btn-outline" type="button" id="bCancel">← Saare Blogs</button></div></form>';
  adminShell(inner);
  var titleEl=document.getElementById("bTitle"), slugEl=document.getElementById("bSlug"), slugTouched=!isNew;
  slugEl.addEventListener("input",function(){slugTouched=true;});
  titleEl.addEventListener("input",function(){if(!slugTouched)slugEl.value=slugify(titleEl.value);});
  var ta=document.getElementById("bContent");
  adminRoot.querySelectorAll("[data-ins]").forEach(function(b){b.addEventListener("click",function(){
    var kind=b.getAttribute("data-ins"), s=ta.selectionStart, e=ta.selectionEnd, sel=ta.value.substring(s,e)||"text", ins="";
    if(kind==="bold")ins="**"+sel+"**";
    if(kind==="h2")ins="\n\n## "+sel+"\n\n";
    if(kind==="link")ins="["+sel+"](https://)";
    if(kind==="list")ins="\n- pehla point\n- dusra point\n";
    ta.value=ta.value.substring(0,s)+ins+ta.value.substring(e);ta.focus();
    ta.selectionStart=ta.selectionEnd=s+ins.length;
  });});
  wireRichEditor("b",ta);
  document.getElementById("bCancel").addEventListener("click",function(){editingSlug=null;adminMsg="";renderAdmin();});
  document.getElementById("bForm").addEventListener("submit",function(ev){
    ev.preventDefault();
    var err=document.getElementById("bErr");
    var title=titleEl.value.trim(), raw=ta.value.trim();
    if(title.length<3){err.textContent="Pehle blog ka title likhein.";return;}
    if(!raw){err.textContent="Blog ka content khaali hai — kuch likhein.";return;}
    var slug=slugify(slugEl.value||title);
    var d=ensureData();d.posts=getAllPosts();
    if(slug!==editingSlug&&d.posts[slug]&&editingSlug!=="__new"){err.textContent="Is slug se ek blog pehle se hai. Slug thoda badal dein.";return;}
    var dateRaw=document.getElementById("bDate").value;
    var dateDisp=dateRaw?new Date(dateRaw+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}).replace(/ /g," "):"";
    dateDisp=dateDisp.replace(/(\d+) (\w+) (\d+)/,"$1 $2 $3");
    var body=looksLikeHtml(raw)?raw:mdToHtml(raw);
    var excerpt=document.getElementById("bExcerpt").value.trim()||stripText(body).slice(0,150)+"…";
    var img=document.getElementById("bImg").value.trim();
    var oldImg=(!isNew&&getAllPosts()[editingSlug])?getAllPosts()[editingSlug].img:"";
    d.posts[slug]={title:title,cat:document.getElementById("bCat").value.trim()||"General",date:dateDisp,img:img||oldImg||"assets/photo-gold.webp",alt:title,excerpt:excerpt,body:body,raw:raw,status:document.getElementById("bStatus").value};
    if(!isNew&&slug!==editingSlug)delete d.posts[editingSlug];
    saveData(d);applyContent();
    editingSlug=null;adminMsg="✓ Blog save ho gaya — Blog page par check karein.";renderAdmin();
  });
}

/* ---------- PAGES ---------- */
function renderPages(){
  if(editingCustom)return renderCustomPageEdit();
  var p=getPages(), faqs=ALL_FAQS;
  var faqBlocks=faqs.map(function(f,i){
    return '<div class="faq-edit"><label class="admin-field">Sawaal '+(i+1)+'<input type="text" class="fq-q" value="'+esc(f[0])+'"></label><label class="admin-field">Jawaab<textarea class="fq-a" style="min-height:70px">'+esc(f[1])+'</textarea></label><button class="btn btn-outline btn-sm" type="button" data-faqdel="'+i+'">Ye FAQ Hatayein</button></div>';
  }).join("");
  var inner='<h2>Pages Edit Karein</h2><p style="color:var(--ink2)">Homepage ka hero text, stats, About, FAQs aur contact details — jo yahan badlenge, wahi live website par dikhega.</p>'+msgHtml()+
  '<form id="pForm"><h3>Homepage — Hero Section</h3><label class="admin-field">Badi Heading (Hero Title)<input type="text" id="pHeroTitle" value="'+esc(p.heroTitle)+'"></label><label class="admin-field">Neeche wala Description<textarea id="pHeroDesc" style="min-height:80px">'+esc(p.heroDesc)+'</textarea></label>'+
  '<h3>Homepage — Stats</h3><div style="display:grid;gap:0 16px;grid-template-columns:1fr 1fr"><label class="admin-field">Years of Experience<input type="text" id="pStatYears" value="'+esc(p.statYears)+'"></label><label class="admin-field">Customers Served<input type="text" id="pStatCustomers" value="'+esc(p.statCustomers)+'"></label></div>'+
  '<h3>About Section</h3><label class="admin-field">About Heading<input type="text" id="pAboutHeading" value="'+esc(p.aboutHeading)+'"></label><label class="admin-field">About Text<textarea id="pAboutBody" style="min-height:90px">'+esc(p.aboutBody)+'</textarea></label>'+
  '<h3>Contact Details (poori site par badlega)</h3><div style="display:grid;gap:0 16px;grid-template-columns:1fr 1fr"><label class="admin-field">Phone 1<input type="text" id="pPhone1" value="'+esc(p.phone1)+'"></label><label class="admin-field">Phone 2<input type="text" id="pPhone2" value="'+esc(p.phone2)+'"></label></div><label class="admin-field">Email<input type="text" id="pEmail" value="'+esc(p.email)+'"></label><label class="admin-field">Address<textarea id="pAddress" style="min-height:70px">'+esc(p.address)+'</textarea></label><label class="admin-field">Opening Hours<input type="text" id="pHours" value="'+esc(p.hours)+'"></label>'+
  '<h3>FAQs (Sawaal–Jawaab)</h3><div id="faqList">'+faqBlocks+'</div><button class="btn btn-outline btn-sm" type="button" id="faqAdd">+ Naya FAQ Jodein</button>'+
  '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:22px"><button class="btn btn-gold" type="submit">Saare Changes Save Karein</button></div></form>'+customPagesSectionHtml();
  adminShell(inner);
  wireCustomPagesSection();
  function collectFaqs(){
    var qs=adminRoot.querySelectorAll(".fq-q"), as=adminRoot.querySelectorAll(".fq-a"), out=[];
    qs.forEach(function(q,i){if(q.value.trim())out.push([q.value.trim(),as[i].value.trim()]);});
    return out;
  }
  function collectPagesForm(){
    return {heroTitle:document.getElementById("pHeroTitle").value.trim()||DEFAULT_PAGES.heroTitle,heroDesc:document.getElementById("pHeroDesc").value.trim(),statYears:document.getElementById("pStatYears").value.trim()||"5+",statCustomers:document.getElementById("pStatCustomers").value.trim()||"2000+",aboutHeading:document.getElementById("pAboutHeading").value.trim()||DEFAULT_PAGES.aboutHeading,aboutBody:document.getElementById("pAboutBody").value.trim(),phone1:document.getElementById("pPhone1").value.trim(),phone2:document.getElementById("pPhone2").value.trim(),email:document.getElementById("pEmail").value.trim(),address:document.getElementById("pAddress").value.trim(),hours:document.getElementById("pHours").value.trim()};
  }
  document.getElementById("faqAdd").addEventListener("click",function(){
    var d=ensureData();d.pages=collectPagesForm();d.faqs=collectFaqs();d.faqs.push(["Naya sawaal yahan likhein","Uska jawaab yahan likhein"]);saveData(d);adminMsg="";renderAdmin();
    window.scrollTo(0,document.body.scrollHeight);
  });
  adminRoot.querySelectorAll("[data-faqdel]").forEach(function(b){b.addEventListener("click",function(){
    var d=ensureData();d.pages=collectPagesForm();var list=collectFaqs();list.splice(parseInt(b.getAttribute("data-faqdel"),10),1);d.faqs=list;saveData(d);adminMsg="";renderAdmin();
  });});
  document.getElementById("pForm").addEventListener("submit",function(ev){
    ev.preventDefault();
    var d=ensureData();d.pages=collectPagesForm();d.faqs=collectFaqs();
    if(!d.settings)d.settings=getSettings();
    d.settings.phone1=d.pages.phone1;d.settings.phone2=d.pages.phone2;d.settings.email=d.pages.email;
    saveData(d);applyContent();adminMsg="✓ Pages save ho gaye — website par jaakar check karein.";renderAdmin();
  });
}

/* ---------- ENQUIRIES ---------- */
function renderEnquiries(){
  var d=ensureData(), list=d.enquiries.slice().reverse();
  var items=list.map(function(en){
    var dt="";try{dt=new Date(en.date).toLocaleString("en-IN",{day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit"});}catch(e){}
    return '<div class="enq-item"><p><strong>'+esc(en.name)+'</strong> · <a href="tel:+91'+esc(String(en.mobile).replace(/\D/g,"").slice(-10))+'">'+esc(en.mobile)+'</a> · '+esc(dt)+'</p><p>Item: <strong>'+esc(en.item)+'</strong>'+(en.weight?' · Weight: '+esc(en.weight)+" g":"")+(en.contact?' · Contact: '+esc(en.contact):"")+'</p>'+(en.message?'<p>Message: '+esc(en.message)+"</p>":"")+'<p style="font-size:.8rem;color:var(--muted)">Source: '+esc(en.source||"Website Form")+'</p><button class="btn btn-outline btn-sm" type="button" data-enqdel="'+esc(en.id)+'">Delete</button></div>';
  }).join("");
  var inner='<h2>Enquiries</h2><p style="color:var(--ink2)">Website ke enquiry form se jo bhi enquiry aayegi, wo yahan list hogi (aur pehle ki tarah WhatsApp wala flow bhi chalta rahega).</p>'+msgHtml()+(items||'<p style="color:var(--ink2)">Abhi koi enquiry nahi aayi hai. Jab koi visitor form bharega, wo yahan dikhegi.</p>')+
  (list.length?'<button class="btn '+(pendingAction==="clearenq"?"btn-danger":"btn-outline")+'" type="button" id="enqClear">'+(pendingAction==="clearenq"?"Pakka? Saari Enquiries Delete Ho Jayengi":"Saari Enquiries Clear Karein")+"</button>":"");
  adminShell(inner);
  adminRoot.querySelectorAll("[data-enqdel]").forEach(function(b){b.addEventListener("click",function(){
    var dd=ensureData();dd.enquiries=dd.enquiries.filter(function(x){return String(x.id)!==b.getAttribute("data-enqdel");});saveData(dd);adminMsg="✓ Enquiry delete ho gayi.";renderAdmin();
  });});
  var clr=document.getElementById("enqClear");
  if(clr)clr.addEventListener("click",function(){
    if(pendingAction!=="clearenq"){pendingAction="clearenq";renderAdmin();return;}
    var dd=ensureData();dd.enquiries=[];saveData(dd);pendingAction=null;adminMsg="✓ Saari enquiries clear ho gayi.";renderAdmin();
  });
}

/* ---------- SETTINGS ---------- */
function renderSettings(){
  var s=getSettings();
  var inner='<h2>Settings</h2><p style="color:var(--ink2)">Site ka naam, tagline aur contact numbers — yahan se badlein.</p>'+msgHtml()+
  '<form id="sForm"><label class="admin-field">Site Title (Business Name)<input type="text" id="sTitle" value="'+esc(s.siteTitle)+'"></label><label class="admin-field">Tagline<input type="text" id="sTagline" value="'+esc(s.tagline)+'"></label><div style="display:grid;gap:0 16px;grid-template-columns:1fr 1fr"><label class="admin-field">Phone 1<input type="text" id="sPhone1" value="'+esc(s.phone1)+'"></label><label class="admin-field">Phone 2<input type="text" id="sPhone2" value="'+esc(s.phone2)+'"></label></div><label class="admin-field">WhatsApp Number (country code ke saath, bina + ke)<input type="text" id="sWa" value="'+esc(s.whatsapp)+'"></label><label class="admin-field">Email<input type="text" id="sEmail" value="'+esc(s.email)+'"></label><button class="btn btn-gold" type="submit">Settings Save Karein</button></form>'+
  '<h3 style="margin-top:30px">Admin Password Badlein</h3><form id="pwForm"><label class="admin-field">Naya Password (kam se kam 6 characters)<input type="password" id="pwNew" autocomplete="new-password"></label><p class="admin-msg bad" id="pwErr"></p><button class="btn btn-outline" type="submit">Password Badlein</button></form>';
  adminShell(inner);
  document.getElementById("sForm").addEventListener("submit",function(ev){
    ev.preventDefault();var d=ensureData();
    d.settings={siteTitle:document.getElementById("sTitle").value.trim()||DEFAULT_SETTINGS.siteTitle,tagline:document.getElementById("sTagline").value.trim()||DEFAULT_SETTINGS.tagline,phone1:document.getElementById("sPhone1").value.trim(),phone2:document.getElementById("sPhone2").value.trim(),whatsapp:document.getElementById("sWa").value.replace(/\D/g,""),email:document.getElementById("sEmail").value.trim()};
    saveData(d);applyContent();adminMsg="✓ Settings save ho gayi.";renderAdmin();
  });
  document.getElementById("pwForm").addEventListener("submit",async function(ev){
    ev.preventDefault();var v=document.getElementById("pwNew").value, err=document.getElementById("pwErr");
    if(v.length<6){err.textContent="Password kam se kam 6 characters ka hona chahiye.";return;}
    var d=ensureData();d.passHash=await hashPass(v);saveData(d);adminMsg="✓ Password badal gaya.";renderAdmin();
  });
}

/* ---------- BACKUP ---------- */
function renderBackup(){
  var inner='<h2>Backup — Export / Import / Reset</h2><p style="color:var(--ink2)">Apne saare admin data (blogs, page edits, FAQs, settings, enquiries) ki ek file download karke safe rakhein. Naye browser ya device par wahi file Import karke sab wapas aa jayega. <strong>Password backup mein shamil nahi hota.</strong></p>'+msgHtml()+
  '<div style="display:flex;flex-wrap:wrap;gap:10px;margin:14px 0"><button class="btn btn-gold" type="button" id="bkExport">⬇ Export JSON (Download)</button><label class="btn btn-outline" style="cursor:pointer">⬆ Import JSON<input type="file" id="bkFile" accept=".json,application/json" style="display:none"></label></div>'+
  '<h3 style="margin-top:26px">Reset — Original Content Wapas</h3><p style="color:var(--ink2)">Saare blog/page edits hat jayenge aur website apni original haalat mein aa jayegi. Aapka admin password aur enquiries bani rahengi.</p><button class="btn '+(pendingAction==="reset"?"btn-danger":"btn-outline")+'" type="button" id="bkReset">'+(pendingAction==="reset"?"Pakka Reset Karein? Ye wapas nahi hoga":"Reset to Original Content")+"</button>"+STORAGE_NOTE;
  adminShell(inner);
  document.getElementById("bkExport").addEventListener("click",function(){
    var d=ensureData();
    var out={app:"Bharat Gold Buyer Admin",version:3,exportedAt:new Date().toISOString(),posts:getAllPosts(),pages:getPages(),faqs:ALL_FAQS,settings:getSettings(),enquiries:d.enquiries,services:d.services||{},locations:d.locations||{},media:d.media||{},mediaExtra:d.mediaExtra||[],popup:getPopup(),sections:getSections(),seo:d.seo||{},customPages:d.customPages||{}};
    var blob=new Blob([JSON.stringify(out,null,2)],{type:"application/json"});
    var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="bharat-gold-buyer-backup.json";document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(a.href);},2000);
    adminMsg="✓ Backup file download ho gayi.";renderAdmin();
  });
  document.getElementById("bkFile").addEventListener("change",function(ev){
    var file=ev.target.files&&ev.target.files[0];if(!file)return;
    var reader=new FileReader();
    reader.onload=function(){
      try{
        var imp=JSON.parse(reader.result);
        if(!imp||typeof imp!=="object")throw new Error("bad");
        var d=ensureData();
        if(imp.posts)d.posts=imp.posts;
        if(imp.pages)d.pages=imp.pages;
        if(imp.faqs)d.faqs=imp.faqs;
        if(imp.settings)d.settings=imp.settings;
        if(imp.services)d.services=imp.services;
        if(imp.locations)d.locations=imp.locations;
        if(imp.media)d.media=imp.media;
        if(Array.isArray(imp.mediaExtra))d.mediaExtra=imp.mediaExtra;
        if(imp.popup)d.popup=imp.popup;
        if(imp.sections)d.sections=imp.sections;
        if(imp.seo)d.seo=imp.seo;
        if(imp.customPages)d.customPages=imp.customPages;
        if(Array.isArray(imp.enquiries))d.enquiries=imp.enquiries;
        saveData(d);applyContent();adminMsg="✓ Backup import ho gaya — website updated hai.";renderAdmin();
      }catch(e){adminMsg="Ye file sahi backup nahi lagti. Export wali JSON file hi chunein.";renderAdmin();}
    };
    reader.readAsText(file);
  });
  document.getElementById("bkReset").addEventListener("click",function(){
    if(pendingAction!=="reset"){pendingAction="reset";renderAdmin();return;}
    var d=ensureData();d.posts=null;d.pages=null;d.faqs=null;d.settings=null;d.services=null;d.locations=null;d.media=null;d.mediaExtra=[];d.popup=null;d.sections=null;d.seo=null;d.customPages=null;saveData(d);
    Object.keys(POSTS).forEach(function(k){delete POSTS[k];});Object.assign(POSTS,JSON.parse(JSON.stringify(ORIG_POSTS)));
    Object.keys(SERVICES).forEach(function(k){delete SERVICES[k];});Object.assign(SERVICES,JSON.parse(JSON.stringify(ORIG_SERVICES)));
    Object.keys(LOCATIONS).forEach(function(k){delete LOCATIONS[k];});Object.assign(LOCATIONS,JSON.parse(JSON.stringify(ORIG_LOCATIONS)));
    ALL_FAQS.length=0;JSON.parse(JSON.stringify(ORIG_FAQS)).forEach(function(f){ALL_FAQS.push(f);});
    pendingAction=null;adminMsg="✓ Website original content par reset ho gayi. Homepage dekhne ke liye page reload ho raha hai…";renderAdmin();
    setTimeout(function(){location.hash="#top";location.reload();},1200);
  });
}

/* ---------- Boot: saved content apply + agar URL #/admin hai to panel kholo ---------- */
applyContent();
if((location.hash||"").indexOf("#/")===0){
  if(location.hash==="#/admin")showAdmin();
  else route();
}
