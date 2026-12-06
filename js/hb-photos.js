/* HydroBlox photo viewer: click a photo to see it full size. */
(function(){
var links=[].slice.call(document.querySelectorAll('.ph-a'));if(!links.length)return;
var box=document.createElement('div');box.className='ph-box';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Photo viewer');
box.innerHTML='<button class="ph-x" aria-label="Close">&times;</button><button class="ph-prev" aria-label="Previous photo">&#8249;</button><img alt=""><p></p><button class="ph-next" aria-label="Next photo">&#8250;</button>';
document.body.appendChild(box);
var img=box.querySelector('img'),cap=box.querySelector('p'),cur=0;
function vis(){return links.filter(function(a){return !a.closest('.ph').hidden;});}
function show(i){var v=vis();cur=(i+v.length)%v.length;var a=v[cur];img.src=a.href;img.alt=a.dataset.cap;cap.textContent=a.dataset.cap;}
links.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();show(vis().indexOf(a));box.classList.add('open');box.querySelector('.ph-x').focus();});});
function close(){box.classList.remove('open');img.src='';}
box.querySelector('.ph-x').onclick=close;
box.querySelector('.ph-prev').onclick=function(){show(cur-1);};
box.querySelector('.ph-next').onclick=function(){show(cur+1);};
box.addEventListener('click',function(e){if(e.target===box)close();});
document.addEventListener('keydown',function(e){if(!box.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1);});
var f=document.querySelector('.ph-filter');
if(f)f.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
 f.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b);});
 document.querySelectorAll('.ph[data-cat]').forEach(function(p){p.hidden=b.dataset.f!=='all'&&p.dataset.cat!==b.dataset.f;});});
})();
