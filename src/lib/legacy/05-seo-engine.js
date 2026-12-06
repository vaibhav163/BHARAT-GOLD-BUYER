/* Site-wide SEO engine — schema, Open Graph/Twitter tags, robots meta per route. */
/* ================= SITE-WIDE SEO ENGINE =================
   Har page render par chalta hai (applySeo ke turant baad, jo admin ke saved
   title/description/canonical/custom-schema ko pehle apply karta hai — ye engine
   unhe override NAHI karta, sirf unke upar default structured data, Open Graph /
   Twitter tags aur robots meta jodta hai):
   - BreadcrumbList schema — visible breadcrumb se matching, har inner page par
   - FAQPage schema — page par asal mein dikh rahe Q&A se (DOM se padhkar)
   - Service schema — service pages par; Article schema — blog posts par
   - og:/twitter: tags — current page ke title, description, canonical aur photo se
   - robots: normal pages par index,follow; 404 par noindex,follow; admin par noindex,nofollow */
var BGB_BASE="https://www.bharatgoldbuyer.com/";
var BGB_STATIC_LABELS={"about":"About Us","what-we-buy":"What We Buy","how-it-works":"How It Works","why-choose-us":"Why Choose Us","locations":"Our Locations","gallery":"Gallery","faqs":"FAQs","blog":"Blog","contact":"Contact Us","sitemap":"Sitemap","privacy-policy":"Privacy Policy","terms-and-conditions":"Terms & Conditions"};
var BGB_STATIC_IMGS={"about":"assets/photo-gold2.webp","what-we-buy":"assets/photo-gold.webp","how-it-works":"assets/photo-gold.webp","why-choose-us":"assets/photo-gold.webp","locations":"assets/photo-gold.webp","gallery":"assets/photo-gold.webp","faqs":"assets/photo-gold.webp","blog":"assets/photo-gold.webp","contact":"assets/photo-gold.webp","sitemap":"assets/photo-gold.webp","privacy-policy":"assets/logo.png","terms-and-conditions":"assets/logo.png"};
function bgbAbs(src){if(!src)return BGB_BASE+"assets/photo-gold.webp";if(/^https?:\/\//i.test(src))return src;return BGB_BASE+src.replace(/^\//,"");}
function bgbSetMeta(sel,val){var el=document.querySelector(sel);if(el&&val!=null)el.setAttribute("content",val);}
function bgbSetRobots(v){bgbSetMeta('meta[name="robots"]',v);}
function bgbIsoDate(dstr){
  var m=/^(\d{1,2})\s+([A-Za-z]{3,9})\s+(\d{4})$/.exec(String(dstr||"").trim());if(!m)return "";
  var mon={jan:"01",feb:"02",mar:"03",apr:"04",may:"05",jun:"06",jul:"07",aug:"08",sep:"09",oct:"10",nov:"11",dec:"12"}[m[2].slice(0,3).toLowerCase()];
  if(!mon)return "";
  return m[3]+"-"+mon+"-"+("0"+m[1]).slice(-2);
}
function bgbFaqSchemaFromDom(root){
  if(!root)return null;
  var items=[];
  root.querySelectorAll(".faq details").forEach(function(det){
    var q=det.querySelector("summary"), a=det.querySelector("p");
    if(q&&a){var qt=q.textContent.replace(/\s+/g," ").trim(), at=a.textContent.replace(/\s+/g," ").trim();if(qt&&at)items.push({"@type":"Question","name":qt,"acceptedAnswer":{"@type":"Answer","text":at}});}
  });
  return items.length?{"@type":"FAQPage","mainEntity":items}:null;
}
function bgbIsKnown(path){
  if(!path||path==="home")return true;
  if(typeof SERVICES!=="undefined"&&SERVICES[path])return true;
  if(typeof LOCATIONS!=="undefined"&&LOCATIONS[path])return true;
  if(typeof STATICPAGES!=="undefined"&&STATICPAGES[path])return true;
  if(path.indexOf("blog/")===0&&typeof POSTS!=="undefined"&&POSTS[path.slice(5)])return true;
  if(typeof getCustomPages==="function"){var cp=getCustomPages()[path];if(cp&&cp.status!=="draft")return true;}
  return false;
}
function bgbSeoEnhance(path){
  path=path||"home";
  var canonEl=document.querySelector('link[rel="canonical"]');
  var defEl=document.getElementById("bgbDefaultSchema");
  function dropDefault(){if(defEl&&defEl.parentNode)defEl.parentNode.removeChild(defEl);defEl=null;}
  if(path==="admin"){bgbSetRobots("noindex, nofollow");dropDefault();return;}
  var known=bgbIsKnown(path);
  var isPost=path.indexOf("blog/")===0&&typeof POSTS!=="undefined"&&POSTS[path.slice(5)];
  /* --- 404 handling --- */
  if(!known){
    bgbSetRobots("noindex, follow");
    if(canonEl)canonEl.setAttribute("href",BGB_BASE);
    if(typeof metaDesc!=="undefined"&&metaDesc)metaDesc.setAttribute("content","Page not found on the Bharat Gold Buyer website. Visit our homepage, services, locations or contact page — or call +91 9990780499 for a free gold valuation in South Extension, New Delhi.");
    dropDefault();
    bgbUpdateSocial("website",BGB_BASE+"assets/photo-gold.webp",BGB_BASE);
    return;
  }
  bgbSetRobots("index, follow");
  var canon=canonEl?canonEl.getAttribute("href"):BGB_BASE;
  var graph=[], img=BGB_BASE+"assets/photo-gold.webp", ogType="website";
  function crumbsSchema(trail){
    return {"@type":"BreadcrumbList","itemListElement":trail.map(function(c,i){return {"@type":"ListItem","position":i+1,"name":c[0],"item":c[1]};})};
  }
  if(path==="home"){
    var hf=bgbFaqSchemaFromDom(document.querySelector("main"));
    if(hf)graph.push(hf);
  }else if(typeof SERVICES!=="undefined"&&SERVICES[path]){
    var s=SERVICES[path];
    graph.push({"@type":"Service","name":s.name,"serviceType":s.name,"description":s.lede,"url":canon,"provider":{"@id":BGB_BASE+"#business"},"areaServed":["Delhi","South Delhi","South Extension"]});
    graph.push(crumbsSchema([["Home",BGB_BASE],["Our Services",BGB_BASE+"what-we-buy/"],[s.name,canon]]));
    var sf=bgbFaqSchemaFromDom(document.getElementById("pageRoot"));
    if(sf)graph.push(sf);
    img=bgbAbs(typeof mediaResolve==="function"?mediaResolve(s.img):s.img);
  }else if(typeof LOCATIONS!=="undefined"&&LOCATIONS[path]){
    var l=LOCATIONS[path];
    graph.push(crumbsSchema([["Home",BGB_BASE],["Our Locations",BGB_BASE+"locations/"],[l.name,canon]]));
    var lf=bgbFaqSchemaFromDom(document.getElementById("pageRoot"));
    if(lf)graph.push(lf);
    img=bgbAbs(typeof mediaResolve==="function"?mediaResolve(l.img):l.img);
  }else if(isPost){
    var p=POSTS[path.slice(5)];
    var art={"@type":"Article","headline":p.title,"description":p.excerpt,"image":bgbAbs(p.img),"author":{"@type":"Organization","name":"Bharat Gold Buyer","url":BGB_BASE},"publisher":{"@type":"Organization","name":"Bharat Gold Buyer","url":BGB_BASE,"logo":{"@type":"ImageObject","url":BGB_BASE+"assets/logo.png"}},"mainEntityOfPage":canon};
    var iso=bgbIsoDate(p.date);if(iso)art.datePublished=iso;
    graph.push(art);
    graph.push(crumbsSchema([["Home",BGB_BASE],["Blog",BGB_BASE+"blog/"],[p.title,canon]]));
    img=bgbAbs(p.img);ogType="article";
  }else if(typeof getCustomPages==="function"&&getCustomPages()[path]){
    var cp2=getCustomPages()[path];
    graph.push(crumbsSchema([["Home",BGB_BASE],[cp2.title,canon]]));
  }else{
    var lbl=BGB_STATIC_LABELS[path]||path;
    graph.push(crumbsSchema([["Home",BGB_BASE],[lbl,canon]]));
    var pf=bgbFaqSchemaFromDom(document.getElementById("pageRoot"));
    if(pf)graph.push(pf);
    if(BGB_STATIC_IMGS[path])img=bgbAbs(BGB_STATIC_IMGS[path]);
  }
  dropDefault();
  if(graph.length){
    var sc=document.createElement("script");
    sc.type="application/ld+json";sc.id="bgbDefaultSchema";
    sc.textContent=JSON.stringify({"@context":"https://schema.org","@graph":graph});
    document.head.appendChild(sc);
  }
  bgbUpdateSocial(ogType,img,canon);
}
function bgbUpdateSocial(ogType,img,url){
  var t=document.title||"Bharat Gold Buyer";
  var d=(typeof metaDesc!=="undefined"&&metaDesc)?metaDesc.getAttribute("content"):"";
  bgbSetMeta('meta[property="og:type"]',ogType||"website");
  bgbSetMeta('meta[property="og:title"]',t);
  bgbSetMeta('meta[property="og:description"]',d);
  bgbSetMeta('meta[property="og:url"]',url||BGB_BASE);
  bgbSetMeta('meta[property="og:image"]',img||BGB_BASE+"assets/photo-gold.webp");
  bgbSetMeta('meta[name="twitter:card"]',"summary_large_image");
  bgbSetMeta('meta[name="twitter:title"]',t);
  bgbSetMeta('meta[name="twitter:description"]',d);
  bgbSetMeta('meta[name="twitter:image"]',img||BGB_BASE+"assets/photo-gold.webp");
}
/* applySeo (admin ke saved overrides wala) ko wrap karna — original bilkul waisa hi
   chalega; uske baad ye engine default schema + social tags + robots set karega. */
var _bgbApplySeoOrig=applySeo;
applySeo=function(path){_bgbApplySeoOrig(path);try{bgbSeoEnhance(path||"home");}catch(e){}};
var _bgbShowAdminOrig=showAdmin;
showAdmin=function(){_bgbShowAdminOrig();try{bgbSeoEnhance("admin");}catch(e){}};
/* Pehle load par current route ke liye SEO initialize karna */
(function(){
  var h=location.hash||"";
  try{
    if(h==="#/admin")bgbSeoEnhance("admin");
    else if(h.indexOf("#/")===0)applySeo(h.slice(2));
    else applySeo("home");
  }catch(e){}
})();
