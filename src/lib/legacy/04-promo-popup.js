/* Promo popup — once per session, 5 seconds after landing on the homepage. */
/* ================= PROMO POPUP =================
   Homepage par aane ke exactly 5 second baad ek baar dikhta hai.
   Ek browser session mein sirf ek baar — sessionStorage flag se.
   #/admin par kabhi nahi dikhta, aur internal page navigation par
   dobara trigger nahi hota (timer sirf initial page load par set hota hai). */
(function(){
  var FLAG="bgb_promo_popup_seen_v1";
  var backdrop=document.getElementById("promoPopup");
  var closeBtn=document.getElementById("promoClose");
  if(!backdrop||!closeBtn)return;
  var seen=false;
  try{seen=sessionStorage.getItem(FLAG)==="1";}catch(e){}
  if(seen)return;
  /* Visitor seedha kisi sub-page ya admin par land kare to popup schedule hi nahi hota */
  if((location.hash||"").indexOf("#/")===0)return;
  var lastFocus=null, isOpen=false;
  function markSeen(){try{sessionStorage.setItem(FLAG,"1");}catch(e){}}
  function openPopup(){
    if(isOpen)return;
    /* Admin Popup Settings check: owner ne popup OFF kiya hai to bilkul nahi dikhega,
       aur edited heading/text/button yahin live apply hote hain */
    try{
      var _ad=JSON.parse(localStorage.getItem("bgb_admin_data_v1"));
      if(_ad){
        if(_ad.popup&&_ad.popup.enabled===false)return;
        if(_ad.sections&&_ad.sections.popup===false)return;
        if(_ad.popup){
          var _h=backdrop.querySelector(".popup-body h2");if(_h&&_ad.popup.heading)_h.textContent=_ad.popup.heading;
          var _s=backdrop.querySelector(".popup-sub");if(_s&&_ad.popup.text)_s.textContent=_ad.popup.text;
          var _b=document.getElementById("promoValuation");if(_b&&_ad.popup.button)_b.textContent=_ad.popup.button;
        }
      }
    }catch(e){}
    /* Fire-time check: is waqt homepage par hi hona chahiye — admin ya sub-page par nahi */
    var mainEl=document.querySelector("main");
    var adminEl=document.getElementById("adminRoot");
    var pageEl=document.getElementById("pageRoot");
    if(adminEl&&!adminEl.hidden)return;
    if(pageEl&&!pageEl.hidden)return;
    if(mainEl&&mainEl.hidden)return;
    if((location.hash||"")==="#/admin")return;
    isOpen=true;
    markSeen();
    lastFocus=document.activeElement;
    backdrop.hidden=false;
    document.body.classList.add("popup-open");
    closeBtn.focus();
  }
  function closePopup(){
    if(!isOpen)return;
    isOpen=false;
    backdrop.hidden=true;
    document.body.classList.remove("popup-open");
    if(lastFocus&&lastFocus.focus)try{lastFocus.focus();}catch(e){}
  }
  setTimeout(openPopup,5000);
  closeBtn.addEventListener("click",closePopup);
  backdrop.addEventListener("click",function(e){if(e.target===backdrop)closePopup();});
  document.addEventListener("keydown",function(e){
    if(isOpen&&(e.key==="Escape"||e.key==="Esc"))closePopup();
  });
  /* "Get Free Valuation": popup band karke enquiry form par le jaata hai —
     #enquiry navigation site ke existing click handler se hoti hai */
  document.getElementById("promoValuation").addEventListener("click",function(){closePopup();});
  document.getElementById("promoCall").addEventListener("click",function(){closePopup();});
  document.getElementById("promoWhatsApp").addEventListener("click",function(){closePopup();});
})();
