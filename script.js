(function(){
  var r=document.documentElement,b=document.getElementById('theme');
  if(b)b.addEventListener('click',function(){
    var t=r.dataset.theme==='dark'?'light':'dark';r.dataset.theme=t;
    try{localStorage.setItem('theme',t)}catch(e){}
  });
  var cap=document.getElementById('cap');
  if(cap){var d=cap.textContent;
    document.querySelectorAll('.hole').forEach(function(h){
      var s=function(){cap.textContent=h.dataset.label},x=function(){cap.textContent=d};
      h.addEventListener('mouseenter',s);h.addEventListener('focus',s);
      h.addEventListener('mouseleave',x);h.addEventListener('blur',x);
    });
  }
})();
