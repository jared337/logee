/* close the mobile menu after choosing a link */
document.querySelectorAll('.menu a').forEach(function(a){a.addEventListener('click',function(){document.querySelector('.menu').open=false;});});
