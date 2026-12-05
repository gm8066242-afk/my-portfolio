var $=function(s,r){return(r||document).querySelectorAll(s)};
// filter
$('.chip').forEach(function(c){c.addEventListener('click',function(){
  $('.chip').forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false')});
  var f=c.dataset.f;
  $('.card').forEach(function(k){k.hidden=!(f==='all'||k.dataset.cat.indexOf(f)>-1)});
})});
// case study toggle
$('.row button').forEach(function(b){b.addEventListener('click',function(){
  var k=b.closest('.card'),o=k.dataset.open==='true';
  k.dataset.open=o?'false':'true';b.setAttribute('aria-expanded',String(!o));
  b.textContent=o?'Read case study':'Hide case study';
})});
// progress + active nav
var bar=document.getElementById('bar');
addEventListener('scroll',function(){var h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
var links=$('header.top nav a');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
$('section[id]').forEach(function(s){io.observe(s)});
// photo: hide a missing image so the placeholder shows
var im=document.querySelector('.photo img');
function hideIm(){im.style.display='none'}
im.addEventListener('error',hideIm);
if(im.complete&&!im.naturalWidth)hideIm();
// theme
document.getElementById('theme').addEventListener('click',function(){
  var r=document.documentElement,dark=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
  r.dataset.theme=dark?'light':'dark';
});
// copy email
document.getElementById('copy').addEventListener('click',function(){
  var b=this,t=document.getElementById('mail').textContent;
  try{navigator.clipboard.writeText(t).then(function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy email'},1800)},function(){location.href='mailto:'+t})}catch(e){location.href='mailto:'+t}
});
