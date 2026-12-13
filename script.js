(function(){
var d=document,h=d.querySelector('.hdr'),b=d.getElementById('burger'),n=d.getElementById('nav');
function hh(){d.documentElement.style.setProperty('--hh',h.getBoundingClientRect().bottom+'px')}
function sc(){h.classList.toggle('sc',scrollY>10);hh()}
addEventListener('scroll',sc,{passive:true});addEventListener('resize',hh);sc();
function tg(o){b.setAttribute('aria-expanded',o);n.classList.toggle('open',o);hh()}
b.addEventListener('click',function(){tg(b.getAttribute('aria-expanded')!=='true')});
n.addEventListener('click',function(e){if(e.target.closest('a'))tg(false)});
addEventListener('keydown',function(e){if(e.key==='Escape')tg(false)});
addEventListener('resize',function(){if(innerWidth>900)tg(false)});
var r=d.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
r.forEach(function(el,i){el.style.setProperty('--d',(i%4)*.08+'s');io.observe(el)})}else r.forEach(function(el){el.classList.add('in')});
var f=d.getElementById('wf');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var v=function(k){return f.elements[k].value.trim()},er=d.getElementById('err');
if(!v('n')||!v('p')||!v('m')){er.textContent='Please fill in your name, phone and message.';return}
er.textContent='';var t='Hello ARRAMEDS,\nName: '+v('n')+'\nPhone: '+v('p')+(v('o')?'\nOrganisation: '+v('o'):'')+'\n\n'+v('m');
window.open('https://wa.me/918291724673?text='+encodeURIComponent(t),'_blank','noopener')});
})();
