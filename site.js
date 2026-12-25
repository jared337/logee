/* close the mobile menu after choosing a link */
document.querySelectorAll('.menu a').forEach(function(a){a.addEventListener('click',function(){document.querySelector('.menu').open=false;});});
/* header menus: close on Escape, on a click outside, or when focus leaves it */
(function(){
  document.querySelectorAll('.plat').forEach(function(p){
    document.addEventListener('click',function(e){if(!p.contains(e.target))p.open=false;});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&p.open){p.open=false;p.querySelector('summary').focus();}});
    p.addEventListener('focusout',function(e){if(e.relatedTarget&&!p.contains(e.relatedTarget))p.open=false;});
  });
})();
