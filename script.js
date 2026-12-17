(function(){
var d=document,h=d.querySelector('.hdr'),b=d.getElementById('burger'),n=d.getElementById('nav');
function hh(){d.documentElement.style.setProperty('--hh',h.getBoundingClientRect().bottom+'px')}
function sc(){h.classList.toggle('sc',scrollY>10);hh()}
addEventListener('scroll',sc,{passive:true});addEventListener('resize',hh);sc();
function tg(o){b.setAttribute('aria-expanded',o);n.classList.toggle('open',o);hh()}
b.addEventListener('click',function(){tg(b.getAttribute('aria-expanded')!=='true')});
n.addEventListener('click',function(e){if(e.target.closest('a'))tg(false)});
addEventListener('keydown',function(e){if(e.key==='Escape')tg(false)});
addEventListener('resize',function(){if(innerWidth>1240)tg(false)});
var r=d.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
r.forEach(function(el,i){el.style.setProperty('--d',(i%4)*.08+'s');io.observe(el)})}else r.forEach(function(el){el.classList.add('in')});
var f=d.getElementById('wf');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var v=function(k){return f.elements[k].value.trim()},er=d.getElementById('err');
if(!v('n')||!v('p')||!v('m')){er.textContent='Please fill in your name, phone and message.';return}
er.textContent='';var t='Hello ARRAMEDS,\nName: '+v('n')+'\nPhone: '+v('p')+(v('o')?'\nOrganisation: '+v('o'):'')+(v('t')?'\nEnquiry type: '+v('t'):'')+'\n\n'+v('m');
window.open('https://wa.me/918291724673?text='+encodeURIComponent(t),'_blank','noopener')});
var hs=d.querySelector('.hero');
if(hs){var sl=[].slice.call(hs.querySelectorAll('.slide')),dt=[].slice.call(hs.querySelectorAll('.hdot')),pp=hs.querySelector('.hpp'),cur=0,tm,paused=false,hov=false,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function go(i){cur=(i+sl.length)%sl.length;sl.forEach(function(e,k){var on=k===cur;e.classList.toggle('is-on',on);e.setAttribute('aria-hidden',on?'false':'true');if('inert' in e)e.inert=!on});dt.forEach(function(e,k){e.setAttribute('aria-current',k===cur?'true':'false')})}
function stop(){clearInterval(tm);tm=0}
function play(){stop();if(!rm&&!paused&&!hov)tm=setInterval(function(){go(cur+1)},6500)}
dt.forEach(function(e,k){e.addEventListener('click',function(){go(k);play()})});
hs.querySelector('.hprev').addEventListener('click',function(){go(cur-1);play()});
hs.querySelector('.hnext').addEventListener('click',function(){go(cur+1);play()});
pp.addEventListener('click',function(){paused=!paused;pp.setAttribute('aria-pressed',paused);pp.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');play()});
hs.addEventListener('mouseenter',function(){hov=true;stop()});hs.addEventListener('mouseleave',function(){hov=false;play()});
hs.addEventListener('focusin',function(){hov=true;stop()});hs.addEventListener('focusout',function(){hov=false;play()});
var sx=null;hs.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
hs.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>50){go(cur+(dx<0?1:-1));play()}},{passive:true});
go(0);if(rm){paused=true;pp.setAttribute('aria-pressed','true');pp.setAttribute('aria-label','Play slideshow')}play()}
})();
