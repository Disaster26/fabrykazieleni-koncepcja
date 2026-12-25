(function(){
'use strict';
var q=function(s,k){return (k||document).querySelector(s)},qa=function(s,k){return [].slice.call((k||document).querySelectorAll(s))};
// menu na telefonie
var b=q('.burger'),m=q('#menu'),z=q('.zaslona');
function menu(t){b.setAttribute('aria-expanded',t);m.classList.toggle('jest',t);z.classList.toggle('jest',t);document.documentElement.classList.toggle('menu-otw',t)}
var otw=function(){return m.classList.contains('jest')};
b.onclick=function(){menu(!otw())};
z.addEventListener('click',function(){menu(false)});
document.addEventListener('click',function(e){if(otw()&&!e.target.closest('header'))menu(false)});
m.addEventListener('click',function(e){if(e.target.closest('a'))menu(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&otw()){menu(false);b.focus()}});
matchMedia('(min-width:1024px)').addEventListener('change',function(){menu(false)});
// lista usług
var g=q('.grupa'),gb=q('.gr');
function lista(t){g.classList.toggle('jest',t);gb.setAttribute('aria-expanded',t)}
gb.onclick=function(){lista(!g.classList.contains('jest'))};
document.addEventListener('click',function(e){if(!e.target.closest('.grupa'))lista(false)});
g.addEventListener('keydown',function(e){if(e.key==='Escape'){lista(false);gb.focus()}});
g.addEventListener('focusout',function(e){if(!g.contains(e.relatedTarget))lista(false)});
// filmy: odtwarzacz dopiero po kliknięciu
qa('[data-film]').forEach(function(f){f.onclick=function(){var v=document.createElement('video');v.controls=v.autoplay=v.playsInline=v.muted=true;v.poster=q('img',f).currentSrc;v.setAttribute('aria-label',f.getAttribute('aria-label').replace('Odtwórz film: ',''));v.src=f.dataset.film;f.replaceWith(v);v.focus()}});
// galeria: palec, mysz, strzałki
var t=q('.tasma'),st=qa('.strz button'),px=null,sx=0,ruch=false;
if(t){
var krok=function(k){t.scrollBy({left:k*(t.children[1].offsetLeft-t.children[0].offsetLeft),behavior:'smooth'})};
st[0].onclick=function(){krok(-1)};st[1].onclick=function(){krok(1)};
t.addEventListener('pointerdown',function(e){ruch=false;if(e.pointerType==='mouse'&&e.button===0){px=e.clientX;sx=t.scrollLeft}});
addEventListener('pointermove',function(e){if(px===null)return;var d=e.clientX-px;if(Math.abs(d)>6){ruch=true;t.classList.add('ciagnie')}if(ruch)t.scrollLeft=sx-d});
addEventListener('pointerup',function(){px=null;t.classList.remove('ciagnie')});
t.addEventListener('dragstart',function(e){e.preventDefault()});
t.addEventListener('keydown',function(e){if(e.target!==t)return;if(e.key==='ArrowRight'){e.preventDefault();krok(1)}if(e.key==='ArrowLeft'){e.preventDefault();krok(-1)}});
}
// powiększanie zdjęć
var l=q('.lupa'),li=q('img',l),lc=q('figcaption',l),F=qa('.foto'),n=0,tx=null;
if(F.length<2)q('.p',l).hidden=q('.n',l).hidden=true;
function pokaz(i){n=(i+F.length)%F.length;var a=F[n],o=q('img',a);li.width=a.dataset.w;li.height=a.dataset.h;li.src=a.getAttribute('href');li.alt=lc.textContent=o.alt}
F.forEach(function(a,i){a.addEventListener('click',function(e){e.preventDefault();if(ruch){ruch=false;return}pokaz(i);l.showModal()})});
q('.p',l).onclick=function(){pokaz(n-1)};q('.n',l).onclick=function(){pokaz(n+1)};q('.x',l).onclick=function(){l.close()};
l.addEventListener('click',function(e){if(e.target===l||e.target.tagName==='FIGURE')l.close()});
l.addEventListener('keydown',function(e){if(e.key==='ArrowRight')pokaz(n+1);if(e.key==='ArrowLeft')pokaz(n-1)});
l.addEventListener('touchstart',function(e){tx=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
l.addEventListener('touchend',function(e){if(tx===null)return;var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>45)pokaz(n+(d<0?1:-1));tx=null});
// cookies: zgoda "tak", "nie" albo "wybor"; osobno mapa (fz-mapa) i statystyki (fz-stat)
var c=q('#cookies'),mp=q('#mapa'),wy=q('#wybor'),zm=q('#z-mapa'),zs=q('#z-stat'),bw=q('[data-z=wybor]',c);
function czyt(k){try{return localStorage.getItem(k)}catch(e){return null}}
function zap(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var pusta=mp&&mp.innerHTML;
function mapa(t){if(!mp||t===mp.classList.contains('jest'))return;mp.classList.toggle('jest',t);mp.innerHTML=t?'<iframe title="Mapa: Kraków i okolice" loading="lazy" src="https://www.google.com/maps?q=Krak%C3%B3w&z=9&hl=pl&output=embed"></iframe>':pusta}
function panel(t){wy.hidden=!t;bw.setAttribute('aria-expanded',t);bw.textContent=t?'Zapisz wybór':'Ustawienia'}
function zgoda(v,m,s){zap('fz-zgoda',v);zap('fz-mapa',m?'tak':'nie');zap('fz-stat',s?'tak':'nie');c.hidden=true;panel(false);mapa(!!m)}
c.addEventListener('click',function(e){var v=e.target.dataset.z;if(v==='tak')zgoda(v,1,1);else if(v==='nie')zgoda(v,0,0);else if(v==='wybor'){if(wy.hidden)panel(true);else zgoda(v,zm.checked,zs.checked)}});
q('#ust').onclick=function(){zm.checked=czyt('fz-mapa')==='tak';zs.checked=czyt('fz-stat')==='tak';panel(true);c.hidden=false};
if(mp)mp.addEventListener('click',function(e){if(e.target.closest('button'))zgoda('wybor',1,czyt('fz-stat')==='tak')});
if(czyt('fz-mapa')==='tak')mapa(true);
// formularz pokazowy
var f=q('form'),w=q('.wynik');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var zle=qa('[required]',f).filter(function(x){return !x.value.trim()});w.hidden=false;
qa('[required]',f).forEach(function(x){x.toggleAttribute('aria-invalid',false)});if(zle.length){w.textContent='Podaj imię i numer telefonu.';zle.forEach(function(x){x.setAttribute('aria-invalid','true')});zle[0].focus()}else w.textContent='To podgląd strony, więc wiadomość nie została wysłana. Najszybciej: 501 803 568.'});
})();
