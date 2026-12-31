/* Mesure d'audience — extrait de index.html pour que la page n'ait
   AUCUN script en ligne : la politique de sécurité peut alors refuser
   tout script qui ne vient pas du site. */
(function(){
  window.dataLayer=window.dataLayer||[];
  function gtag(){window.dataLayer.push(arguments)}
  window.gtag=gtag;
  var off=/[?&]ga=0(&|$)/.test(location.search);
  try{if(localStorage.getItem('ga_off')==='1')off=true}catch(e){}
  if(off)return;
  var s=document.createElement('script');
  s.async=true;
  s.src='https://www.googletagmanager.com/gtag/js?id=G-TNY1XY2XXW';
  document.head.appendChild(s);
  gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
  gtag('js',new Date());
  gtag('config','G-TNY1XY2XXW',{send_page_view:false,allow_ad_personalization_signals:false,debug_mode:/^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/.test(location.hostname)||/[?&]ga_debug=1/.test(location.search)});
})();
