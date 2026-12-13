(function(){
  var root=document.documentElement, btn=document.getElementById('langBtn');
  function set(l){
    root.lang=l; root.dir=(l==='ar')?'rtl':'ltr';
    if(btn) btn.textContent=(l==='ar')?'English':'العربية';
    try{localStorage.setItem('lang',l)}catch(e){}
  }
  var saved=null; try{saved=localStorage.getItem('lang')}catch(e){}
  var q=new URLSearchParams(location.search).get('lang');
  set(q==='ar'||q==='en'?q:(saved||'en'));
  if(btn) btn.addEventListener('click',function(){set(root.lang==='ar'?'en':'ar')});
  document.querySelectorAll('.y').forEach(function(e){e.textContent=new Date().getFullYear()});
  var p=location.pathname.replace(/index\.html$/,'');
  document.querySelectorAll('.links a').forEach(function(a){ if(a.getAttribute('href')===p) a.classList.add('on'); });
})();
