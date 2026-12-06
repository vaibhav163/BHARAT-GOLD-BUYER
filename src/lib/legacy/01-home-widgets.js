/* Home widgets: mobile menu, reveal-on-scroll, gold calculator, AI assistant, promo films. */
// Mobile menu
var burger=document.getElementById('burger'), mm=document.getElementById('mobilemenu');
burger.addEventListener('click',function(){var open=mm.classList.toggle('open');burger.setAttribute('aria-expanded',open);});
mm.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){mm.classList.remove('open');});});

// Reveal on scroll (subtle)
if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
}else{document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');});}

// Calculator
var purity=91.6;
document.querySelectorAll('#purityRow button').forEach(function(b){
  b.addEventListener('click',function(){
    document.querySelectorAll('#purityRow button').forEach(function(x){x.classList.remove('sel');});
    b.classList.add('sel'); purity=parseFloat(b.getAttribute('data-p'));
    document.getElementById('cPurityCustom').value='';
  });
});
function inr(n){return '₹'+n.toLocaleString('en-IN',{maximumFractionDigits:2});}
document.getElementById('cBtn').addEventListener('click',function(){
  var gross=parseFloat(document.getElementById('cGross').value),
      non=parseFloat(document.getElementById('cNonGold').value)||0,
      custom=parseFloat(document.getElementById('cPurityCustom').value),
      rate=parseFloat(document.getElementById('cRate').value),
      ded=parseFloat(document.getElementById('cDed').value)||0,
      err=document.getElementById('cErr'), pur=isNaN(custom)?purity:custom;
  err.textContent='';
  if(isNaN(gross)||gross<=0){err.textContent='Please enter a valid gross weight greater than 0.';return;}
  if(non<0||ded<0){err.textContent='Weights and deductions cannot be negative.';return;}
  if(non>gross){err.textContent='Non-gold component weight cannot exceed the gross weight.';return;}
  if(isNaN(pur)||pur<=0||pur>100){err.textContent='Please choose a purity, or enter a custom purity between 1% and 100%.';return;}
  if(isNaN(rate)||rate<=0){err.textContent='Please enter today\u2019s pure-gold buying rate per gram — call us on +91 9990780499 for the current rate. We never guess a rate for you.';return;}
  var net=gross-non, value=net*(pur/100)*rate, total=value-ded;
  if(total<0){err.textContent='Deductions exceed the estimated metal value. Please check the amounts.';return;}
  document.getElementById('rNet').textContent=net.toFixed(2)+' g';
  document.getElementById('rPur').textContent=pur+'%';
  document.getElementById('rVal').textContent=inr(value);
  document.getElementById('rDed').textContent=inr(ded);
  document.getElementById('rTotal').textContent=inr(total);
});

// Enquiry form
document.getElementById('enquiryForm').addEventListener('submit',function(e){
  e.preventDefault();
  var name=document.getElementById('fName').value.trim(),
      mob=document.getElementById('fMobile').value.replace(/\D/g,''),
      item=document.getElementById('fItem').value,
      contact=document.getElementById('fContact').value,
      consent=document.getElementById('fConsent').checked,
      err=document.getElementById('fErr');
  err.textContent='';
  if(name.length<2){err.textContent='Please enter your full name.';return;}
  if(mob.length===12&&mob.indexOf('91')===0)mob=mob.slice(2);
  if(!/^[6-9]\d{9}$/.test(mob)){err.textContent='Please enter a valid 10-digit Indian mobile number.';return;}
  if(!item){err.textContent='Please select the item type.';return;}
  if(!contact){err.textContent='Please select your preferred contact method.';return;}
  if(!consent){err.textContent='Please tick the consent box so we can contact you about your enquiry.';return;}
  document.getElementById('fSuccess').style.display='block';
  document.getElementById('fSuccess').scrollIntoView({behavior:'smooth',block:'center'});
});

// AI Assistant (scripted knowledge base — clearly labelled in panel)
var chatPanel=document.getElementById('chatPanel'), chatBody=document.getElementById('chatBody');
var OPENING='Welcome to Bharat Gold Buyer! How can I help you today? Ask me about selling gold, silver, diamonds, gold valuation, required documents or visiting our South Extension branch.';
var started=false;
function addMsg(text,who){var d=document.createElement('div');d.className='msg '+who;d.textContent=text;chatBody.appendChild(d);chatBody.scrollTop=chatBody.scrollHeight;}
function toggleChat(open){
  chatPanel.classList.toggle('open',open);
  if(open&&!started){started=true;addMsg(OPENING,'bot');}
  if(open)setTimeout(function(){document.getElementById('chatInput').focus();},80);
}
document.getElementById('chatBtn').addEventListener('click',function(){toggleChat(!chatPanel.classList.contains('open'));});
document.getElementById('barChat').addEventListener('click',function(){toggleChat(true);});

var KB=[
 {k:['without bill','no bill','bill nahi','bina bill'],en:'Yes, in many cases you can sell gold without the original purchase bill, subject to ownership verification. Please carry a valid photo ID and address proof; a PAN card is required for transactions of ₹2 lakh and above.',hi:'Haan, kai cases mein bina original bill ke bhi sona becha ja sakta hai — ownership verification zaroori hoga. Valid photo ID aur address proof laayein; ₹2 lakh ya usse zyada ke transaction par PAN card chahiye.'},
 {k:['document','documents','id proof','pan','kagaz','dastavez'],en:'Please carry a valid photo ID and address proof. A PAN card is required for transactions of ₹2 lakh and above. Please do not share ID numbers here in chat — just bring the documents to the branch.',hi:'Valid photo ID aur address proof laayein. ₹2 lakh ya usse zyada par PAN card zaroori hai. Chat mein ID number share na karein — documents branch par laayein.'},
 {k:['rate','price today','today rate','aaj ka rate','bhav'],en:'Gold buying rates change daily, so I can\u2019t quote a live rate here. For today\u2019s buying rate, please call +91 9990780499 or WhatsApp us — the team will confirm the current rate. Your final offer depends on tested purity and weight.',hi:'Gold ka buying rate roz badalta hai, isliye main yahan live rate nahi bata sakta. Aaj ke rate ke liye +91 9990780499 par call ya WhatsApp karein. Final offer tested purity aur weight par nirbhar karega.'},
 {k:['value','calculator','calculate','kitna milega','valuation'],en:'Your gold\u2019s value = net weight × purity × today\u2019s pure-gold buying rate, minus any disclosed deductions. Try the Gold Value Calculator on this page for an indicative estimate, or visit us for a free, accurate valuation after machine testing.',hi:'Aapke sone ki value = net weight × purity × aaj ka pure-gold buying rate, minus disclosed deductions. Is page par Gold Value Calculator se indicative estimate dekhein, ya free accurate valuation ke liye branch aayein.'},
 {k:['silver','chandi'],en:'Yes, we buy silver jewellery, utensils and articles. Bring them to our South Extension branch for free testing and a transparent valuation — no obligation to sell.',hi:'Haan, hum chandi ke zevar, bartan aur articles kharidte hain. South Extension branch par laayein — free testing aur transparent valuation, bechne ki koi majboori nahi.'},
 {k:['diamond','heera'],en:'Yes, we buy diamond jewellery — rings, earrings, pendants and sets. The diamonds and the metal setting are assessed together at the branch during your free valuation.',hi:'Haan, hum diamond jewellery kharidte hain — rings, earrings, pendants aur sets. Branch par free valuation mein diamond aur metal dono assess hote hain.'},
 {k:['sell gold','sell my gold','gold sell','sona bech','bechna'],en:'Selling your gold is simple: 1) Visit our South Extension branch (no appointment needed, 10 AM–8 PM, all 7 days). 2) We weigh and test your gold on the German Karat Meter in front of you — free. 3) If you accept the offer, you\u2019re paid promptly by cash, cheque or bank transfer.',hi:'Sona bechna aasan hai: 1) South Extension branch aayein (appointment nahi chahiye, subah 10–raat 8, saato din). 2) German Karat Meter par aapke saamne free testing aur valuation. 3) Offer pasand aaye to cash, cheque ya bank transfer se turant payment.'},
 {k:['locate','branch','address','direction','kahan','pata','metro'],en:'Our single branch is at 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi – 110003. Nearest metro: South Extension (Pink Line). We have only this one branch — other areas listed on the site are areas we serve.',hi:'Hamari ek hi branch hai: 1515, Upper Ground Floor, Wazir Nagar, South Extension Part I, Kotla Mubarakpur, New Delhi – 110003. Nearest metro: South Extension (Pink Line).'},
 {k:['team','speak','call','human','baat'],en:'You can reach our team right away: Call +91 9990780499 or +91 9821598950, WhatsApp https://wa.me/919990780499, or use the Call / WhatsApp buttons below. Open all 7 days, 10 AM–8 PM.',hi:'Aap team se turant baat kar sakte hain: Call +91 9990780499 ya +91 9821598950, WhatsApp https://wa.me/919990780499. Hum saato din subah 10–raat 8 khule hain.'},
 {k:['time','open','timing','kab','hours'],en:'We are open Monday to Sunday, 10:00 AM – 8:00 PM, all 7 days. No appointment is needed.',hi:'Hum Monday se Sunday, subah 10:00 – raat 8:00, saato din khule hain. Appointment ki zaroorat nahi hai.'},
 {k:['test','purity','karat meter','xrf'],en:'We test purity with a German Karat Meter (XRF) — it is non-destructive and the reading is shown to you. Testing and valuation are completely free, with no obligation to sell.',hi:'Hum German Karat Meter (XRF) se purity test karte hain — yeh non-destructive hai aur reading aapko dikhayi jaati hai. Testing aur valuation bilkul free hai.'},
 {k:['pledge','girvi','loan gold'],en:'We assist with releasing pledged gold from banks and finance companies so you can sell it at a fair value. Visit the branch or call +91 9990780499 and the team will explain the process for your case.',hi:'Hum bank ya finance company mein girvi rakha sona chhudane mein madad karte hain. Branch aayein ya +91 9990780499 par call karein — team aapke case ke hisaab se process samjhayegi.'}
];
var FALLBACK={en:'I can help with selling gold, silver, diamonds and coins, valuation, required documents, today\u2019s buying rate and visiting our South Extension branch. For anything else, please call our team on +91 9990780499 — they\u2019ll be happy to help.',hi:'Main sona, chandi, diamond bechne, valuation, documents, aaj ke rate aur branch visit mein madad kar sakta hoon. Iske alawa kisi bhi sawal ke liye team ko +91 9990780499 par call karein.'};
function isHindi(t){return /[\u0900-\u097F]/.test(t)||/\b(kya|hai|mera|meri|chahiye|bechna|kahan|kab|kaise|kitna|nahi|bina|aaj|sone|sona|chandi|girvi|laayein|karein)\b/i.test(t);}
function answer(q){
  var t=q.toLowerCase(), hindi=isHindi(q);
  for(var i=0;i<KB.length;i++){for(var j=0;j<KB[i].k.length;j++){if(t.indexOf(KB[i].k[j])>-1)return hindi?KB[i].hi:KB[i].en;}}
  return hindi?FALLBACK.hi:FALLBACK.en;
}
var QUICK=['Sell My Gold','Check Gold Value','Sell Silver','Sell Diamonds','Sell Gold Without Bill','Required Documents','Today\u2019s Gold Buying Rate','Locate Our Branch','Speak to Our Team'];
var qwrap=document.getElementById('chatQuick');
QUICK.forEach(function(label){var b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',function(){addMsg(label,'user');setTimeout(function(){addMsg(answer(label),'bot');},250);});qwrap.appendChild(b);});
document.getElementById('chatForm').addEventListener('submit',function(e){
  e.preventDefault();var inp=document.getElementById('chatInput'),v=inp.value.trim();if(!v)return;
  addMsg(v,'user');inp.value='';setTimeout(function(){addMsg(answer(v),'bot');},250);
});

// Image safety net: if any image ever fails to load, swap in a verified local photo so no section renders blank/broken
document.addEventListener('error',function(e){
  var t=e.target;
  if(t&&t.tagName==='IMG'&&!t.getAttribute('data-fbk')){t.setAttribute('data-fbk','1');t.src='assets/photo-gold.webp';}
},true);

// Promo films: animated poster-card players (illustrative imagery, labelled in the section)
var promoTimers=[];
document.querySelectorAll('[data-promo]').forEach(function(card){
  var scenes=card.querySelectorAll('.promo-scene'),
      btn=card.querySelector('.promo-play'),
      bar=card.querySelector('.promo-bar i'),
      SCENE_MS=4000, TOTAL=SCENE_MS*scenes.length,
      t=0, timer=null;
  function render(){
    var idx=Math.min(scenes.length-1,Math.floor(t/SCENE_MS));
    scenes.forEach(function(sc,i){sc.classList.toggle('active',i===idx);});
    bar.style.width=(Math.min(100,(t/TOTAL)*100))+'%';
  }
  function stop(){if(timer){clearInterval(timer);timer=null;}card.classList.remove('playing');btn.textContent='\u25B6';btn.setAttribute('aria-label','Play promotional film');}
  function play(){
    if(t>=TOTAL)t=0;
    card.classList.add('playing');btn.textContent='\u275A\u275A';btn.setAttribute('aria-label','Pause promotional film');
    timer=setInterval(function(){
      t+=100;
      if(t>=TOTAL){t=TOTAL;render();stop();btn.textContent='\u21BB';btn.setAttribute('aria-label','Replay promotional film');return;}
      render();
    },100);
    promoTimers.push(timer);
  }
  btn.addEventListener('click',function(){ if(timer){stop();} else {play();} });
  card._promoStop=stop;
});
document.addEventListener('visibilitychange',function(){
  if(document.hidden)document.querySelectorAll('[data-promo]').forEach(function(c){if(c._promoStop)c._promoStop();});
});
window.addEventListener('hashchange',function(){
  document.querySelectorAll('[data-promo]').forEach(function(c){if(c._promoStop)c._promoStop();});
});
