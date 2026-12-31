/* Mesure d'audience — extrait de index.html pour que la page n'ait
   AUCUN script en ligne : la politique de sécurité peut alors refuser
   tout script qui ne vient pas du site. */
(function(){
  window.dataLayer=window.dataLayer||[];
  function gtag(){window.dataLayer.push(arguments)}
  window.gtag=gtag;
  var off=/[?&]ga=0(&|$)/.test(location.search);
  try{if(localStorage.getItem('ga_off')==='1')off=true}catch(e){}
  /* le choix du visiteur, mémorisé : « non » veut dire qu'on ne charge même pas
     gtag — pas une ligne ne part vers Google */
  var choix=null;
  try{choix=localStorage.getItem('kh_mesure')}catch(e){}
  if(choix==='non')off=true;
  if(off)return;
  var s=document.createElement('script');
  s.async=true;
  s.src='https://www.googletagmanager.com/gtag/js?id=G-TNY1XY2XXW';
  document.head.appendChild(s);
  gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
  gtag('js',new Date());
  gtag('config','G-TNY1XY2XXW',{send_page_view:false,allow_ad_personalization_signals:false,debug_mode:/^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/.test(location.hostname)||/[?&]ga_debug=1/.test(location.search)});
  /* ---- le bandeau de mesure : discret, une fois, refermable ------------- */
  function bandeau(){
    if(document.querySelector('#kh-bandeau'))return;
    var st=document.createElement('style');
    st.textContent='#kh-bandeau{position:fixed;left:50%;transform:translateX(-50%);bottom:16px;z-index:9999;'+
      'display:flex;align-items:center;gap:14px;flex-wrap:wrap;justify-content:center;'+
      'max-width:min(680px,calc(100% - 24px));padding:14px 16px;border-radius:16px;'+
      'background:#fffdf7;border:1px solid #e7e5df;box-shadow:0 18px 40px #17181722;'+
      'font:14px/1.45 "DM Sans",Arial,sans-serif;color:#171817}'+
      '#kh-bandeau p{margin:0;flex:1 1 260px;min-width:0;text-align:left}'+
      '#kh-bandeau a{color:#8a6a2b;text-decoration:underline}'+
      '#kh-bandeau .kh-b{display:flex;gap:8px;flex:0 0 auto}'+
      '#kh-bandeau button{font:600 13px/1 "DM Sans",Arial,sans-serif;padding:10px 16px;'+
      'border-radius:999px;border:1px solid #e4e2dd;background:#fff;color:#171817;cursor:pointer}'+
      '#kh-bandeau button[data-oui]{background:#171817;color:#fff;border-color:#171817}'+
      '#kh-bandeau button:hover{transform:translateY(-1px)}'+
      '@media(max-width:560px){#kh-bandeau{bottom:10px;padding:12px;gap:10px}'+
      '#kh-bandeau p{font-size:13px}#kh-bandeau .kh-b{width:100%}#kh-bandeau button{flex:1}}';
    document.head.appendChild(st);
    var b=document.createElement('div');
    b.id='kh-bandeau';
    b.setAttribute('role','dialog');
    b.setAttribute('aria-label','Mesure d’audience');
    b.innerHTML='<p>On mesure l’audience du site (Google Analytics 4), sans publicité et sans revendre vos données. '+
      '<a href="/legal">En savoir plus</a></p><div class="kh-b"><button type="button" data-non>Refuser</button>'+
      '<button type="button" data-oui>D’accord</button></div>';
    document.body.appendChild(b);
    var oui=b.querySelector('[data-oui]'), non=b.querySelector('[data-non]');
    function retenir(v){
      try{localStorage.setItem('kh_mesure',v)}catch(e){}
      if(v==='non'&&typeof gtag==='function')gtag('consent','update',{analytics_storage:'denied'});
      b.remove();
    }
    oui.addEventListener('click',function(){retenir('oui')});
    non.addEventListener('click',function(){retenir('non')});
  }
  if(!choix){
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bandeau);
    else bandeau();
  }
})();
