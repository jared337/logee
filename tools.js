/* Free calculators used on the guides, air freight and carrier tracking pages */
(function(){
  function $(id){return document.getElementById(id);}
  function num(id){var v=parseFloat($(id).value);return isFinite(v)&&v>=0?v:0;}
  function fmt(n,d){return n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
  function live(form,fn){form.addEventListener('input',fn);form.addEventListener('submit',function(e){e.preventDefault();fn();});fn();}

  /* ISO 6346: returns null if the shape is wrong, otherwise the expected check digit */
  function checkDigit(s){
    if(!/^[A-Z]{3}[UJZ]\d{6}/.test(s))return null;
    var sum=0;
    for(var i=0;i<10;i++){
      var c=s.charCodeAt(i),v=c<58?c-48:c-55;
      if(c>=65)v+=Math.floor((v-1)/10);
      sum+=v*Math.pow(2,i);
    }
    return sum%11%10;
  }
  function containerMessage(raw){
    var s=raw.toUpperCase().replace(/[^A-Z0-9]/g,'');
    if(!s)return ['',''];
    var d=checkDigit(s);
    if(d===null||s.length>11)return ['','This isn’t in container number format (four letters, then seven digits). It may be a bill of lading or booking number.'];
    if(s.length===10)return ['','The check digit for '+s+' should be '+d+'.'];
    return +s[10]===d?['good','Valid format: the check digit is correct.']:['bad','The check digit doesn’t match. Check the number for a typing mistake.'];
  }
  function showContainer(input,out){
    input.addEventListener('input',function(){var m=containerMessage(input.value);out.className='tool-msg '+m[0];out.textContent=m[1];});
  }
  if($('cn-in'))showContainer($('cn-in'),$('cn-out'));
  var tr=document.querySelector('.tracker input');
  if(tr){var o=document.createElement('p');o.className='tool-msg';o.setAttribute('role','status');tr.closest('.row').after(o);showContainer(tr,o);}

  if($('lc'))live($('lc'),function(){
    var goods=num('lc-goods'),units=num('lc-units'),duty=goods*num('lc-duty')/100;
    var total=goods+num('lc-freight')+num('lc-ins')+duty+num('lc-fees')+num('lc-del');
    $('lc-total').textContent=fmt(total,2);
    $('lc-dutyout').textContent=fmt(duty,2);
    $('lc-unit').textContent=units>0?fmt(total/units,2):'–';
    $('lc-over').textContent=goods>0?fmt((total/goods-1)*100,1)+'%':'–';
  });

  if($('cw'))live($('cw'),function(){
    var p=num('cw-n'),vol=p*num('cw-l')*num('cw-w')*num('cw-h'),f=num('cw-f')||6000,act=p*num('cw-kg'),dim=vol/f;
    $('cw-act').textContent=fmt(act,1)+' kg';$('cw-dim').textContent=fmt(dim,1)+' kg';
    $('cw-out').textContent=fmt(Math.max(act,dim),1)+' kg';
  });

  if($('rfq-copy'))$('rfq-copy').addEventListener('click',function(){
    var b=this,t=$('rfq-text'),done=function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy template';},2000);};
    var select=function(){t.focus();t.select();b.textContent='Selected: press Ctrl+C';};
    if(navigator.clipboard)navigator.clipboard.writeText(t.value).then(done,select);else select();
  });
})();
