(function(){
  var bar=document.getElementById('progress'),top=document.getElementById('top');
  var links=[].slice.call(document.querySelectorAll('.toc a'));
  var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))}).filter(Boolean);
  function onScroll(){
    var h=document.documentElement,max=h.scrollHeight-h.clientHeight,y=h.scrollTop;
    bar.style.width=(max>0?y/max*100:0)+'%';
    top.classList.toggle('show',y>600);
    var cur=null;secs.forEach(function(s){if(s.getBoundingClientRect().top<140)cur=s.id});
    links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+cur)});
  }
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  top.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
  var d=document.querySelectorAll('details');
  d.forEach(function(x){x.addEventListener('toggle',function(){if(x.open)d.forEach(function(o){if(o!==x)o.open=false})})});
  var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
