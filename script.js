(function(){
var b=document.querySelector('.burger'),m=document.getElementById('menu');
b.addEventListener('click',function(){var o=m.classList.toggle('open');b.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});
document.getElementById('yr').textContent=new Date().getFullYear();
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
document.querySelectorAll('[data-n]').forEach(function(el){var n=+el.dataset.n,s=el.dataset.s||'',t=0;
new IntersectionObserver(function(e,o){if(!e[0].isIntersecting)return;o.disconnect();var i=setInterval(function(){t+=Math.ceil(n/40);if(t>=n){t=n;clearInterval(i)}el.textContent=t+s},30)}).observe(el)});
document.querySelectorAll('form[data-ajax]').forEach(function(f){
var steps=f.querySelectorAll('.fstep'),i=0,nx=f.querySelector('[data-next]'),bk=f.querySelector('[data-back]'),sb=f.querySelector('[data-submit]'),pr=document.querySelector('.prog i');
function show(){if(!steps.length)return;steps.forEach(function(s,k){s.classList.toggle('on',k===i)});bk.style.visibility=i?'visible':'hidden';nx.style.display=i<steps.length-1?'':'none';sb.style.display=i===steps.length-1?'':'none';if(pr)pr.style.width=((i+1)/steps.length*100)+'%'}
if(steps.length){nx.onclick=function(){var ok=true;steps[i].querySelectorAll('[required]').forEach(function(r){if(!r.reportValidity())ok=false});if(ok){i++;show()}};bk.onclick=function(){i--;show()};show()}
f.addEventListener('submit',function(e){e.preventDefault();var msg=f.querySelector('.msg'),btn=f.querySelector('[type=submit]');btn.disabled=true;msg.textContent='Sending...';
fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(function(r){if(r.ok){f.reset();msg.className='msg ok';msg.textContent=f.dataset.thanks;if(steps.length){i=0;show()}}else{throw 0}}).catch(function(){msg.className='msg err';msg.textContent='Something went wrong. Please try again or email jeremiahliteraryhouse@gmail.com.'}).finally(function(){btn.disabled=false})})})})();