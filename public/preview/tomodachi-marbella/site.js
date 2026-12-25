(function(){
 var $=function(s){return document.querySelector(s)},nav=$('#nav'),btn=$('.mb'),hero=$('.hero');
 function toggle(o){nav.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':''}
 btn.onclick=function(){toggle(!nav.classList.contains('open'))};
 $('#links').onclick=function(e){if(e.target.closest('a'))toggle(false)};
 addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);btn.focus()}});
 matchMedia('(min-width:1101px)').addEventListener('change',function(){toggle(false)});
 // only the front page has the black and white hero that the bar inverts over
 if(hero){var solid=function(){nav.classList.toggle('on',scrollY>hero.offsetHeight*.25)};addEventListener('scroll',solid,{passive:true});solid()}
 var tabs=[].slice.call(document.querySelectorAll('.tabs button'));
 function pick(i,focus){tabs.forEach(function(t,j){var on=i===j,p=document.getElementById(t.getAttribute('aria-controls'));t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;p.hidden=!on;if(on)p.scrollLeft=0});if(focus)tabs[i].focus()}
 tabs.forEach(function(t,i){t.onclick=function(){pick(i)};t.onkeydown=function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d)pick((i+d+tabs.length)%tabs.length,true)}});
 if(tabs.length)pick(0);
})();
