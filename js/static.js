(function(){var d=document,q=function(s){return d.querySelector(s)};
var th=q('#thm');if(th)th.onclick=function(){var t=d.documentElement.dataset.theme=='dark'?'light':'dark';d.documentElement.dataset.theme=t;try{localStorage.theme=t}catch(e){}};
var cp=q('#cp');if(cp)cp.onclick=function(){var u=cp.dataset.u;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(function(){cp.textContent='✔ Copied'}).catch(function(){prompt('Copy link:',u)})};
var p=q('#tts'),s=q('#tts2'),ac=q('#ac');
if(p&&ac){if(!window.speechSynthesis){p.style.display=s.style.display='none'}else{
p.onclick=function(){var sy=speechSynthesis;if(sy.speaking&&!sy.paused){sy.pause();p.textContent='▶ Lanjutkan';return}if(sy.paused){sy.resume();p.textContent='⏸ Jeda';return}
var c=ac.cloneNode(true);c.querySelectorAll('.ad,figure,.tw').forEach(function(e){e.remove()});var u=new SpeechSynthesisUtterance((q('h1').textContent+'. '+c.textContent).replace(/\s+/g,' '));u.lang='en-US';u.onend=function(){p.textContent='🔊 Dengarkan'};sy.speak(u);p.textContent='⏸ Jeda'};
s.onclick=function(){speechSynthesis.cancel();p.textContent='🔊 Dengarkan'};addEventListener('pagehide',function(){speechSynthesis.cancel()})}}
d.querySelectorAll('ins.adsbygoogle').forEach(function(){try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}});
})();


/* Banner cookie + Google Consent Mode */
(function(){try{var k='enjCk',v=localStorage.getItem(k)}catch(e){return}
function g(){window.dataLayer=window.dataLayer||[];dataLayer.push(arguments)}
function up(s){g('consent','update',{ad_storage:s,ad_user_data:s,ad_personalization:s,analytics_storage:s})}
if(v){if(v=='1')up('granted');return}
function show(){var d=document,b=d.createElement('div');b.id='ckb';b.setAttribute('role','dialog');b.setAttribute('aria-label','Persetujuan cookie');
b.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#0a3a82;color:#fff;padding:12px 16px;font:14px/1.5 system-ui,sans-serif;display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:center;box-shadow:0 -4px 16px #0004';
b.innerHTML='<span>Kami memakai cookie untuk analitik dan iklan. Lihat <a href="/privacy-policy" style="color:#ffd76a">Privacy Policy</a>.</span><button id="ck1" style="background:#ffb81c;border:0;border-radius:6px;padding:6px 14px;font-weight:700;cursor:pointer">Setuju</button><button id="ck0" style="background:transparent;color:#fff;border:1px solid #fff;border-radius:6px;padding:6px 14px;cursor:pointer">Tolak</button>';
d.body.appendChild(b);
d.getElementById('ck1').onclick=function(){try{localStorage.setItem(k,'1')}catch(e){}up('granted');b.remove()};
d.getElementById('ck0').onclick=function(){try{localStorage.setItem(k,'0')}catch(e){}up('denied');b.remove()}}
if(document.body)show();else document.addEventListener('DOMContentLoaded',show)})();

/* Filter sitemap: ?q= */
(function(){var f=document.getElementById('sq');if(!f)return;var u=document.querySelectorAll('main li');
function fl(){var q=f.value.toLowerCase();u.forEach(function(l){l.style.display=l.textContent.toLowerCase().indexOf(q)<0?'none':''})}
var p=new URLSearchParams(location.search).get('q');if(p){f.value=p;fl()}f.oninput=fl})();
