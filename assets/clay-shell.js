(function(){
  /* Loader */
  var loader=document.getElementById('loader');
  function hideLoader(){ if(loader) loader.classList.add('hide'); }
  window.addEventListener('DOMContentLoaded',function(){ setTimeout(hideLoader,180); });
  setTimeout(hideLoader,1400);

  /* Theme */
  var themeBtn=document.getElementById('themeBtn');
  function syncIcons(){
    if(!themeBtn) return;
    var dark=document.documentElement.getAttribute('data-theme')==='dark';
    themeBtn.setAttribute('aria-pressed',dark?'true':'false');
  }
  syncIcons();
  if(themeBtn){
    themeBtn.addEventListener('click',function(){
      var de=document.documentElement,next=de.getAttribute('data-theme')==='dark'?'light':'dark';
      function apply(){
        de.setAttribute('data-theme',next);
        try{localStorage.setItem('theme',next);}catch(e){}
        var mt=document.getElementById('metaTheme'); if(mt) mt.setAttribute('content',next==='dark'?'#9A7AFB':'#70A1FC');
        var ms=document.getElementById('metaScheme'); if(ms) ms.setAttribute('content',next);
        syncIcons();
      }
      var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
      if(!document.startViewTransition||reduce){ apply(); return; }
      var r=themeBtn.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
      var rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
      var t=document.startViewTransition(apply);
      t.ready.then(function(){
        de.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+rad+'px at '+x+'px '+y+'px)']},{duration:600,easing:'cubic-bezier(.4,0,.2,1)',pseudoElement:'::view-transition-new(root)'});
      });
    });
  }

  /* Mobile Menu */
  var ham=document.getElementById('hamBtn'),menu=document.getElementById('mobileMenu');
  if(ham&&menu){
    ham.addEventListener('click',function(){
      var open=menu.classList.toggle('open');
      ham.setAttribute('aria-expanded',open?'true':'false');
    });
    menu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click',function(){ menu.classList.remove('open'); ham.setAttribute('aria-expanded','false'); });
    });
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape'&&menu.classList.contains('open')){ menu.classList.remove('open'); ham.setAttribute('aria-expanded','false'); ham.focus(); }
    });
  }

  /* Sidebar 3-state toggle */
  var side=document.getElementById('sideNav'),tg=document.getElementById('sideToggle');
  if(side&&tg){
    var links=[].slice.call(side.querySelectorAll('.side-link'));
    links.forEach(function(a,i){ a.style.setProperty('--i',i); var t=a.querySelector('.side-text'); if(t) a.title=t.textContent; });
    var ST=['min','rail','open'],LBL={min:'Show sidebar icons',rail:'Show sidebar labels',open:'Hide sidebar'};
    function state(){ return side.classList.contains('open')?'open':side.classList.contains('min')?'min':'rail'; }
    function setState(n){
      side.classList.toggle('min',n==='min');
      side.classList.toggle('open',n==='open');
      tg.setAttribute('aria-expanded',n==='min'?'false':'true');
      tg.setAttribute('aria-label',LBL[n]); tg.title=LBL[n];
    }
    setState('rail');
    tg.addEventListener('click',function(e){ e.stopPropagation(); setState(ST[(ST.indexOf(state())+1)%3]); });
    var ft=document.querySelector('footer.wmf');
    if(ft&&window.IntersectionObserver){
      new IntersectionObserver(function(es){
        side.classList.toggle('gone',es[0].isIntersecting);
      },{threshold:0.05}).observe(ft);
    }
  }

  /* Mobile Bottom Dock + ToTop */
  var dock=document.querySelector('.dock'),toTop=document.getElementById('toTop');
  if(dock){
    var ind=dock.querySelector('.dock-indicator');
    var btns=[].slice.call(dock.querySelectorAll('.dock-btn'));
    var active=btns.filter(function(b){ return b.getAttribute('aria-current')==='page'; })[0]||btns[0];
    function place(){ if(ind&&active) ind.style.setProperty('--dx',(active.offsetLeft+(active.offsetWidth-ind.offsetWidth)/2)+'px'); }
    if(ind){
      ind.classList.add('no-anim'); place(); void ind.offsetWidth; ind.classList.remove('no-anim');
      requestAnimationFrame(function(){ requestAnimationFrame(place); });
      window.addEventListener('resize',place);
    }
    btns.forEach(function(b){
      b.addEventListener('pointerdown',function(){
        var r=document.createElement('span'); r.className='dock-ripple'; b.appendChild(r);
        setTimeout(function(){ r.remove(); },600);
      });
    });
  }
  var lastY=window.pageYOffset,tick=false;
  window.addEventListener('scroll',function(){
    if(tick) return; tick=true;
    requestAnimationFrame(function(){
      var y=window.pageYOffset,d=y-lastY;
      if(dock&&Math.abs(d)>8){ dock.classList.toggle('hide',d>0&&y>160); lastY=y; }
      if(dock&&(window.innerHeight+y)>=document.documentElement.scrollHeight-4) dock.classList.remove('hide');
      if(toTop) toTop.classList.toggle('show',y>360);
      tick=false;
    });
  },{passive:true});

  /* Global Keyboard Shortcuts (/ or Ctrl+K to search, Esc to close modals) */
  document.addEventListener('keydown',function(e){
    var tag=(e.target&&e.target.tagName)||'';
    var typing=tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT';
    if((e.key==='/'&&!typing)||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){
      var sb=document.getElementById('search')||document.getElementById('logoSearch');
      if(sb){ e.preventDefault(); sb.focus(); sb.select(); }
    } else if(e.key==='Escape'){
      ['optModal','gdModal'].forEach(function(id){ var el=document.getElementById(id); if(el) el.classList.remove('open'); });
      if(typeof window.closeCopyMenu==='function') window.closeCopyMenu();
    }
  });
})();
