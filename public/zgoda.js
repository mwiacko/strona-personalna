// Consent Mode v2: domyślnie wszystko wyłączone, GA4 działa dopiero po akceptacji.
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
var K="zgoda",S=function(v){var g=v?"granted":"denied";gtag("consent","update",{analytics_storage:g,ad_storage:g,ad_user_data:g,ad_personalization:g})};
gtag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",wait_for_update:500});
var z;try{z=localStorage.getItem(K)}catch(e){}
if(z==="1")S(1);
function zgoda(){
  var o=document.getElementById("zgoda");if(o)o.remove();
  var d=document.createElement("div");
  d.id="zgoda";d.style.cssText="position:fixed;left:0;right:0;bottom:0;z-index:9;background:#efe6d2;border-top:2px solid #4e6b3a;padding:14px 20px;font:17px/1.4 'EB Garamond',Georgia,serif;color:#3b2f22;display:flex;gap:14px;flex-wrap:wrap;align-items:center;justify-content:center";
  d.innerHTML='<span>Używam Google Analytics do anonimowych statystyk odwiedzin. Zgadzasz się? <a href="/polityka-prywatnosci" style="color:#4e6b3a">Polityka prywatności</a></span>';
  [["Akceptuję",1],["Odrzucam",0]].forEach(function(b){
    var e=document.createElement("button");e.textContent=b[0];
    e.style.cssText="font:italic 18px 'Cormorant Garamond',Georgia,serif;padding:4px 18px;cursor:pointer;border:1px solid #4e6b3a;"+(b[1]?"background:#4e6b3a;color:#efe6d2":"background:none;color:#4e6b3a");
    e.onclick=function(){try{localStorage.setItem(K,b[1])}catch(x){}S(b[1]);d.remove()};d.appendChild(e)});
  document.body.appendChild(d)}
if(!z)addEventListener("DOMContentLoaded",zgoda);
