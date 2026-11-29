(function(){
  var t=document.querySelector('.nav-toggle'),m=document.getElementById('menu');
  if(t&&m){
    t.addEventListener('click',function(){var o=m.classList.toggle('open');t.setAttribute('aria-expanded',o)});
    m.addEventListener('click',function(e){if(e.target.closest('a')){m.classList.remove('open');t.setAttribute('aria-expanded','false')}});
  }
  document.querySelectorAll('[data-copy]').forEach(function(b){
    b.addEventListener('click',function(){
      var done=function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1800)};
      var sel=function(){var c=document.getElementById('email-addr');if(c){var r=document.createRange();r.selectNodeContents(c);var s=getSelection();s.removeAllRanges();s.addRange(r);}};
      try{navigator.clipboard.writeText(b.dataset.copy).then(done,sel)}catch(e){sel()}
    });
  });
})();