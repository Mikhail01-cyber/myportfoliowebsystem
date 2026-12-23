/* ALL JAVASCRIPT FOR THE SITE. Sections, in order: intro curtain, smooth wheel scrolling + arrow-key scene jumps,
   cursor-driven 3D parallax, gold cursor ring, magnetic buttons, tilt + reveal on content pages, gallery lightbox,
   contact form (opens email app), story book on About, hero cursor lens (portrait swaps to another character). */
(function(){var d=document,de=d.documentElement,B=d.body,tour=B.classList.contains('tour'),fine=matchMedia('(pointer:fine)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;de.classList.add('js');
function lerp(a,b,t){return a+(b-a)*t}
/* intro curtain, once per visit */
if(tour&&!sessionStorage.getItem('seen')){var pre=d.createElement('div'),t0=Date.now(),fin=false;pre.className='pre';pre.innerHTML='<b>Michael Antoni Aguilar</b><i></i><small>Prologue</small>';B.appendChild(pre);
function done(){if(fin)return;fin=true;sessionStorage.setItem('seen','1');setTimeout(function(){pre.classList.add('out');setTimeout(function(){pre.remove()},1000)},Math.max(0,1100-(Date.now()-t0)))}
Promise.all([d.fonts?d.fonts.ready:0,new Promise(function(r){d.readyState==='complete'?r():addEventListener('load',r)})]).then(done);setTimeout(done,5000)}
/* smooth wheel scrolling + scene keys (tour only) */
if(tour&&!calm){var cur=scrollY,tgt=scrollY,last=scrollY,busy=false,mx=function(){return de.scrollHeight-innerHeight};
function tick(){if(Math.abs(scrollY-last)>3){cur=tgt=scrollY;busy=false;return}cur=lerp(cur,tgt,.09);if(Math.abs(tgt-cur)<.5)cur=tgt;scrollTo(0,cur);last=scrollY;if(cur!==tgt)requestAnimationFrame(tick);else busy=false}
function run(){if(!busy){busy=true;requestAnimationFrame(tick)}}
addEventListener('wheel',function(e){if(e.ctrlKey)return;e.preventDefault();tgt=Math.max(0,Math.min(mx(),tgt+e.deltaY*(e.deltaMode?32:1.25)));run()},{passive:false});
addEventListener('scroll',function(){if(!busy)cur=tgt=last=scrollY});
var stops=[0,.25,.45,.7,.97];addEventListener('keydown',function(e){var f=e.key==='ArrowRight'||e.key==='PageDown'?1:e.key==='ArrowLeft'||e.key==='PageUp'?-1:0;if(!f||/INPUT|TEXTAREA/.test(e.target.tagName))return;e.preventDefault();var p=tgt/mx(),i=f>0?stops.findIndex(function(s){return s>p+.02}):stops.slice().reverse().findIndex(function(s){return s<p-.02});if(f<0&&i>=0)i=stops.length-1-i;if(i<0)return;tgt=stops[i]*mx();run()})}
/* 3D parallax: the camera's vanishing point follows the cursor */
var stage=d.querySelector('.stage');if(stage&&fine&&!calm){var gx=0,gy=0,px=0,py=0;addEventListener('pointermove',function(e){gx=e.clientX/innerWidth*2-1;gy=e.clientY/innerHeight*2-1});(function l(){px=lerp(px,gx,.06);py=lerp(py,gy,.06);stage.style.perspectiveOrigin=(50+px*5)+'% '+(50+py*4)+'%';requestAnimationFrame(l)})()}
/* gold cursor ring */
if(fine&&!calm){var c=d.createElement('div'),cx=0,cy=0,qx=0,qy=0;c.className='cur';B.appendChild(c);addEventListener('pointermove',function(e){qx=e.clientX;qy=e.clientY;c.classList.add('on')});(function l(){cx=lerp(cx,qx,.22);cy=lerp(cy,qy,.22);c.style.transform='translate3d('+cx+'px,'+cy+'px,0)';requestAnimationFrame(l)})();d.addEventListener('pointerover',function(e){c.classList.toggle('hot',!!(e.target.closest&&e.target.closest('a,button,.panel,.card,figure,label,.leaf')))})}
/* magnetic buttons */
d.querySelectorAll('.btn').forEach(function(b){b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.translate=((e.clientX-r.left-r.width/2)*.25)+'px '+((e.clientY-r.top-r.height/2)*.35)+'px'});b.addEventListener('pointerleave',function(){b.style.translate=''})});
if(!tour){/* tilt + reveal on content pages */
if(fine)d.querySelectorAll('.card,.masonry figure').forEach(function(k){k.addEventListener('pointermove',function(e){var r=k.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;k.style.transform='perspective(800px) rotateY('+x*8+'deg) rotateX('+-y*8+'deg) translateY(-6px)'});k.addEventListener('pointerleave',function(){k.style.transform=''})});
if('IntersectionObserver'in window&&!calm){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){var t=en.target;t.classList.add('in');io.unobserve(t);setTimeout(function(){t.style.transitionDelay=''},1200)}})},{threshold:.1});d.querySelectorAll('.wrap h2,.wrap .eyebrow,.card,.tl>div,.facts>div,.steps li,.masonry figure,.chips span,.arch,form label').forEach(function(el,i){el.classList.add('rv');el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)})}}
/* gallery lightbox */
d.querySelectorAll('.masonry figure').forEach(function(f){f.style.cursor='zoom-in';f.addEventListener('click',function(){var o=d.createElement('div');o.className='lb';o.innerHTML='<img src="'+f.querySelector('img').src+'" alt=""><p>'+f.querySelector('figcaption').textContent+'</p>';o.onclick=function(){o.remove()};B.appendChild(o)})});
addEventListener('keydown',function(e){if(e.key==='Escape'){var o=d.querySelector('.lb');if(o)o.remove()}});
/* contact form: open the visitor's email app with the message filled in */
var fm=d.querySelector('form[action^="mailto"]');if(fm)fm.addEventListener('submit',function(e){e.preventDefault();var f=new FormData(fm);location.href='mailto:michaelaguilar065@gmail.com?subject='+encodeURIComponent('Portfolio message from '+f.get('name'))+'&body='+encodeURIComponent(f.get('message')+'\n\n'+f.get('name')+' ('+f.get('email')+')');var n=d.createElement('p');n.textContent='Opening your email app. If nothing opens, write to michaelaguilar065@gmail.com.';fm.appendChild(n)});
/* story book */
var bk=d.getElementById('book');if(bk){var lv=[].slice.call(bk.querySelectorAll('.leaf')),t=0;function z(){lv.forEach(function(l,i){l.classList.toggle('t',i<t);l.style.zIndex=i<t?i+1:lv.length-i})}function go(n){t=Math.max(0,Math.min(lv.length,n));z()}z();
lv.forEach(function(l,i){l.addEventListener('click',function(e){if(e.target.closest('a'))return;go(i<t?i:i+1)})});d.getElementById('next').onclick=function(){go(t+1)};d.getElementById('prev').onclick=function(){go(t-1)};bk.addEventListener('keydown',function(e){if(e.key==='ArrowRight')go(t+1);if(e.key==='ArrowLeft')go(t-1)})}
/* hero cursor lens: the portrait turns into another character under the cursor */
var me=d.querySelector('.me');if(me){var x=0,y=0,r=0,tx=0,ty=0,tr=0,raf=0,held=false;function set(){me.style.setProperty('--x',x+'px');me.style.setProperty('--y',y+'px');me.style.setProperty('--r',r+'px')}
function step(){x=lerp(x,tx,.2);y=lerp(y,ty,.2);r=lerp(r,tr,.12);set();if(Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(tr-r)>.6)raf=requestAnimationFrame(step);else raf=0}function go2(){if(!raf)raf=requestAnimationFrame(step)}
addEventListener('pointermove',function(e){var b=me.getBoundingClientRect(),dd=Math.hypot(e.clientX-(b.left+b.width/2),e.clientY-(b.top+b.height/2));tx=e.clientX-b.left;ty=e.clientY-b.top;tr=held?b.height:Math.max(0,1-dd/(b.height*.75))*b.width*.6;go2()});
d.addEventListener('pointerleave',function(){tr=0;go2()});me.addEventListener('click',function(){held=!held;tr=held?me.getBoundingClientRect().height:0;go2()})}
})();
