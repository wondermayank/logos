(function(){
  /* Loader */
  var loader=document.getElementById('loader');
  function hideLoader(){ if(loader) loader.classList.add('hide'); }
  window.addEventListener('DOMContentLoaded',function(){ setTimeout(hideLoader,180); });
  setTimeout(hideLoader,1400);

  /* Unified Tool Categories for 3x3 Sidebar Flyout, Header Category Dropdown & 3-Line Menu */
  var TOOL_CATS=[
    {
      id:'libraries',
      label:'Libraries',
      icon:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
      items:[
        {href:'index.html',title:'Home Hub',ico:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h14V10"/>'},
        {href:'svg.html',title:'15.5k+ Logos',ico:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>'},
        {href:'wm_logos.html',title:'WM Logos',ico:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>'},
        {href:'normal.html',title:'Normal Icons',ico:'<circle cx="12" cy="12" r="9"/><path d="M9 12h6M12 9v6"/>'},
        {href:'special.html',title:'Animated Presets',ico:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>'},
        {href:'sprite-builder.html',title:'Sprite Builder',ico:'<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><path d="M17 13v8M13 17h8"/>'},
        {href:'pattern-maker.html',title:'Pattern Maker',ico:'<circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>'}
      ]
    },
    {
      id:'create',
      label:'Create & Edit',
      icon:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
      items:[
        {href:'vector.html',title:'Vectorizer',ico:'<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>'},
        {href:'unlimited-svg.html',title:'WonderSVG Converter',ico:'<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M5 3v4M3 5h4M19 17v4M17 19h4"/>'},
        {href:'editor.html',title:'SVG Editor',ico:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>'},
        {href:'svg_viewer.html',title:'Color Viewer',ico:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/>'},
        {href:'svg_maker.html',title:'SVG Maker',ico:'<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/>'},
        {href:'optimizer.html',title:'SVG Optimizer',ico:'<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>'},
        {href:'adaptive-svg.html',title:'Adaptive Dark/Light',ico:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/>'},
        {href:'Grid%20Designer.html',title:'Grid Designer',ico:'<path d="M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18"/>'},
        {href:'svg_design.html',title:'SVG Design',ico:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 16l2.5-5.5L16 8l-2.5 5.5L8 16z"/>'}
      ]
    },
    {
      id:'motion',
      label:'Motion & 3D',
      icon:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
      items:[
        {href:'animator.html',title:'SVG Animator (30)',ico:'<polygon points="5 3 19 12 5 21 5 3"/>'},
        {href:'logo-form-shader.html',title:'3D Shader & Grid',ico:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M3 9h18M9 21V9"/>'},
        {href:'special.html',title:'Special Animated',ico:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>'}
      ]
    },
    {
      id:'brand',
      label:'Brand & Export',
      icon:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 10h20"/>',
      items:[
        {href:'brand-kit.html',title:'Brand Kit & Posters',ico:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 21V9"/>'},
        {href:'favicon-kit.html',title:'Favicon & App Pack',ico:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20"/>'},
        {href:'sticker-maker.html',title:'Sticker & Stamp',ico:'<path d="M15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9Z"/><path d="M15 3v6h6"/>'},
        {href:'qr-logo.html',title:'QR Logo Maker',ico:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3z"/>'}
      ]
    }
  ];

  var curPage=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  function isCurrent(href){ return href.toLowerCase()===curPage; }
  function findCatForCurrent(){
    for(var i=0;i<TOOL_CATS.length;i++){
      if(TOOL_CATS[i].items.some(function(it){ return isCurrent(it.href); })) return TOOL_CATS[i].id;
    }
    return 'libraries';
  }
  function render3x3Cards(items){
    return '<div class="grid-3x3">'+items.map(function(it,idx){
      var cur=isCurrent(it.href)?' aria-current="page"':'';
      var badge=it.badge?'<span class="card-3x3-badge">'+it.badge+'</span>':'';
      return '<a class="card-3x3'+(it.badge?' has-badge':'')+'" style="--ci:'+idx+'" href="'+it.href+'"'+cur+'>'+badge+'<span class="card-3x3-ico"><svg viewBox="0 0 24 24" aria-hidden="true">'+it.ico+'</svg></span><span>'+it.title+'</span></a>';
    }).join('')+'</div>';
  }

  /* Theme (unified data-theme + .dark + localStorage sync across all pages) */
  var themeBtn=document.getElementById('themeBtn');
  function resolveInitialTheme(){
    try{
      var s=localStorage.getItem('theme');
      if(s==='dark'||s==='light') return s;
    }catch(e){}
    return (window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';
  }
  function syncThemeUI(cur){
    var dark=cur==='dark';
    if(themeBtn) themeBtn.setAttribute('aria-pressed',dark?'true':'false');
    document.querySelectorAll('.mm-theme-label').forEach(function(el){
      el.textContent=dark?'Switch to Light Mode':'Switch to Dark Mode';
    });
  }
  function setTheme(next,save){
    var de=document.documentElement;
    de.setAttribute('data-theme',next);
    de.classList.toggle('dark',next==='dark');
    if(save!==false){
      try{localStorage.setItem('theme',next);}catch(e){}
    }
    var mt=document.getElementById('metaTheme'); if(mt) mt.setAttribute('content',next==='dark'?'#9A7AFB':'#70A1FC');
    var ms=document.getElementById('metaScheme'); if(ms) ms.setAttribute('content',next);
    syncThemeUI(next);
  }
  function toggleThemeWithTransition(anchor){
    var de=document.documentElement,next=de.getAttribute('data-theme')==='dark'?'light':'dark';
    var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduce){ setTheme(next,true); return; }
    if(!document.startViewTransition||!anchor){
      de.classList.add('theme-animating');
      setTheme(next,true);
      clearTimeout(toggleThemeWithTransition._tm);
      toggleThemeWithTransition._tm=setTimeout(function(){ de.classList.remove('theme-animating'); },480);
      return;
    }
    var r=anchor.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
    var rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    try{
      var t=document.startViewTransition(function(){ setTheme(next,true); });
      t.ready.then(function(){
        de.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+rad+'px at '+x+'px '+y+'px)']},{duration:680,easing:'cubic-bezier(.22,1,.36,1)',pseudoElement:'::view-transition-new(root)'});
      }).catch(function(){});
    }catch(e){
      de.classList.add('theme-animating');
      setTheme(next,true);
      setTimeout(function(){ de.classList.remove('theme-animating'); },480);
    }
  }
  setTheme(resolveInitialTheme(),false);
  if(themeBtn){
    themeBtn.addEventListener('click',function(){ toggleThemeWithTransition(themeBtn); });
  }
  window.addEventListener('storage',function(e){
    if(e.key==='theme'&&(e.newValue==='dark'||e.newValue==='light')) setTheme(e.newValue,false);
  });

  /* Header Categories Button + 3x3 Popover */
  var navRight=document.querySelector('header.nav .nav-right');
  var ham=document.getElementById('hamBtn'),menu=document.getElementById('mobileMenu');
  if(navRight){
    /* Ensure clean header: Categories + Theme + 3-line menu */
    var catBtn=document.getElementById('catHeaderBtn');
    if(!catBtn){
      catBtn=document.createElement('button');
      catBtn.type='button';
      catBtn.id='catHeaderBtn';
      catBtn.className='nav-cat-btn';
      catBtn.setAttribute('aria-expanded','false');
      catBtn.setAttribute('aria-label','Categories');
      catBtn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg><span>Categories</span>';
      navRight.insertBefore(catBtn,themeBtn||ham||null);
    }
    var catPop=document.getElementById('headerCatPop');
    if(!catPop){
      catPop=document.createElement('div');
      catPop.id='headerCatPop';
      catPop.className='cat-pop';
      catPop.setAttribute('role','dialog');
      catPop.setAttribute('aria-label','All tool categories');
      document.body.appendChild(catPop);
    }
    var activeHeaderCat=findCatForCurrent();
    function renderHeaderCatPop(){
      var tabs='<div class="cat-tabs">'+TOOL_CATS.map(function(c){
        return '<button type="button" class="cat-tab'+(c.id===activeHeaderCat?' active':'')+'" data-cat="'+c.id+'">'+c.label+'</button>';
      }).join('')+'</div>';
      var catObj=TOOL_CATS.filter(function(c){ return c.id===activeHeaderCat; })[0]||TOOL_CATS[0];
      catPop.innerHTML=tabs+render3x3Cards(catObj.items);
      catPop.querySelectorAll('.cat-tab').forEach(function(b){
        b.addEventListener('click',function(e){ e.stopPropagation(); activeHeaderCat=b.getAttribute('data-cat'); renderHeaderCatPop(); });
      });
    }
    renderHeaderCatPop();
    var hdrTimer=null;
    function openCatPop(){ clearTimeout(hdrTimer); catPop.classList.add('open'); catBtn.setAttribute('aria-expanded','true'); }
    function closeCatPop(){ catPop.classList.remove('open'); catBtn.setAttribute('aria-expanded','false'); }
    catBtn.addEventListener('click',function(e){ e.stopPropagation(); catPop.classList.contains('open')?closeCatPop():openCatPop(); });
    var canHover=window.matchMedia&&matchMedia('(hover:hover)').matches;
    if(canHover){
      catBtn.addEventListener('mouseenter',openCatPop);
      catBtn.addEventListener('mouseleave',function(){ hdrTimer=setTimeout(closeCatPop,180); });
    }
    catPop.addEventListener('mouseenter',function(){ clearTimeout(hdrTimer); });
    catPop.addEventListener('mouseleave',function(){ hdrTimer=setTimeout(closeCatPop,180); });
    document.addEventListener('click',function(e){ if(!catPop.contains(e.target)&&e.target!==catBtn) closeCatPop(); });
  }

  /* 3-Line Menu (#mobileMenu) with ALL links + 3x3 Category Cards */
  if(ham&&menu){
    var mmCatsHtml='<div class="mm-cats"><p class="mm-section-lbl">Categories (3x3)</p>'+
      '<div class="cat-tabs" id="mmCatTabs">'+TOOL_CATS.map(function(c,idx){
        return '<button type="button" class="cat-tab'+(c.id===findCatForCurrent()?' active':'')+'" data-cat="'+c.id+'">'+c.label+'</button>';
      }).join('')+'</div><div id="mmCatGrid"></div></div>';
    menu.innerHTML=
      mmCatsHtml+
      '<a class="mm mm-home" href="index.html"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h14V10"/></svg><span>Home Hub</span></a>'+
      '<a class="mm mm-faq" href="/faq"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/></svg><span>FAQ</span></a>'+
      '<a class="mm mm-new" href="/new"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/></svg><span>New</span></a>'+
      '<a class="mm mm-contact" href="https://wondermayank.in/contact" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 8 8 6 8-6"/></svg><span>Contact</span></a>'+
      '<a href="https://thundertest.indevs.in">Mock Test</a>'+
      '<a href="/about">About</a>'+
      '<button type="button" class="mm mm-theme" aria-label="Toggle dark or light mode"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z"/></svg><span class="mm-theme-label">Toggle Dark Mode</span></button>';

    var activeMmCat=findCatForCurrent();
    function renderMmCat(){
      var catObj=TOOL_CATS.filter(function(c){ return c.id===activeMmCat; })[0]||TOOL_CATS[0];
      var g=document.getElementById('mmCatGrid');
      if(g) g.innerHTML=render3x3Cards(catObj.items);
      menu.querySelectorAll('#mmCatTabs .cat-tab').forEach(function(b){ b.classList.toggle('active',b.getAttribute('data-cat')===activeMmCat); });
    }
    renderMmCat();
    syncThemeUI(document.documentElement.getAttribute('data-theme'));
    menu.querySelectorAll('#mmCatTabs .cat-tab').forEach(function(b){
      b.addEventListener('click',function(e){ e.stopPropagation(); activeMmCat=b.getAttribute('data-cat'); renderMmCat(); });
    });
    menu.querySelectorAll('.mm-theme').forEach(function(btn){
      btn.addEventListener('click',function(){ toggleThemeWithTransition(themeBtn||btn); });
    });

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

  /* Sidebar Category Rail + Hover/Click 3x3 Flyout */
  var side=document.getElementById('sideNav'),tg=document.getElementById('sideToggle');
  if(side&&tg){
    var activeSideCat=findCatForCurrent();
    var sideScroll=side.querySelector('.side-scroll');
    if(sideScroll){
      sideScroll.innerHTML='<div class="side-group"><p class="side-label">Categories</p>'+
        '<a class="side-link" href="index.html" data-direct="1"'+(isCurrent('index.html')?' aria-current="true"':'')+'><span class="side-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg></span><span class="side-text">Home Hub</span></a>'+
        TOOL_CATS.map(function(c){
          var isCurCat=(!isCurrent('index.html')&&c.id===activeSideCat);
          return '<button type="button" class="side-link side-cat-trigger" data-cat="'+c.id+'"'+(isCurCat?' aria-current="true"':'')+'><span class="side-ico"><svg viewBox="0 0 24 24" aria-hidden="true">'+c.icon+'</svg></span><span class="side-text">'+c.label+'</span></button>';
        }).join('')+
        '</div>';
    }
    var fly=document.getElementById('sideCatFlyout');
    if(!fly){
      fly=document.createElement('div');
      fly.id='sideCatFlyout';
      fly.className='side-flyout';
      fly.setAttribute('role','dialog');
      fly.setAttribute('aria-label','Category tools');
      side.parentNode.insertBefore(fly,side.nextSibling);
    }
    var flyTimer=null,openFlyCat=null;
    function showFly(catId){
      clearTimeout(flyTimer);
      openFlyCat=catId;
      var catObj=TOOL_CATS.filter(function(c){ return c.id===catId; })[0]||TOOL_CATS[0];
      fly.innerHTML='<div class="flyout-head"><span>'+catObj.label+'</span><button type="button" class="flyout-close" aria-label="Close">×</button></div>'+render3x3Cards(catObj.items);
      fly.classList.add('open');
      side.querySelectorAll('.side-cat-trigger').forEach(function(b){ b.classList.toggle('fly-active',b.getAttribute('data-cat')===catId); });
      var cls=fly.querySelector('.flyout-close');
      if(cls) cls.addEventListener('click',hideFly);
    }
    function hideFly(){
      fly.classList.remove('open');
      openFlyCat=null;
      side.querySelectorAll('.side-cat-trigger').forEach(function(b){ b.classList.remove('fly-active'); });
    }
    side.querySelectorAll('.side-cat-trigger').forEach(function(btn){
      var cid=btn.getAttribute('data-cat');
      btn.addEventListener('mouseenter',function(){ showFly(cid); });
      btn.addEventListener('mouseleave',function(){ flyTimer=setTimeout(hideFly,220); });
      btn.addEventListener('click',function(e){
        e.stopPropagation();
        if(fly.classList.contains('open')&&openFlyCat===cid) hideFly(); else showFly(cid);
      });
    });
    fly.addEventListener('mouseenter',function(){ clearTimeout(flyTimer); });
    fly.addEventListener('mouseleave',function(){ flyTimer=setTimeout(hideFly,220); });
    document.addEventListener('click',function(e){ if(!fly.contains(e.target)&&!side.contains(e.target)) hideFly(); });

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
        if(es[0].isIntersecting) hideFly();
      },{threshold:0.05}).observe(ft);
    }
  }

  /* Mobile bottom sheets: dock categories + page sidebar */
  var scrim=document.createElement('div'); scrim.className='wm-scrim'; document.body.appendChild(scrim);
  var sheet=null,sheetOpener=null;
  function closeSheet(){
    if(!sheet) return;
    sheet.classList.remove('open');
    if(sheetOpener){ sheetOpener.setAttribute('aria-expanded','false'); if(sheet.contains(document.activeElement)) sheetOpener.focus(); }
    sheet=null; sheetOpener=null;
    document.body.classList.remove('wm-sheet-open');
  }
  function openSheet(el,opener){
    closeSheet();
    sheet=el; sheetOpener=opener;
    el.classList.add('open'); opener.setAttribute('aria-expanded','true');
    document.body.classList.add('wm-sheet-open');
  }
  scrim.addEventListener('click',closeSheet);
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') closeSheet(); });
  function sheetHead(title){
    var h=document.createElement('div'); h.className='wm-sheet-head';
    h.innerHTML='<strong></strong><button type="button" aria-label="Close">×</button>';
    h.firstChild.textContent=title;
    h.lastChild.addEventListener('click',closeSheet);
    return h;
  }

  /* Page sidebar becomes a bottom sheet on small screens */
  var pageSide=document.querySelector('aside.sidebar');
  if(pageSide){
    var sideName=curPage==='svg_viewer.html'?'Select logo':pageSide.querySelector('.sidebar-section')?'Options':'Filters';
    if(sideName==='Select logo') pageSide.classList.add('wm-tall');
    var fab=document.createElement('button');
    fab.type='button'; fab.className='wm-fab'; fab.setAttribute('aria-expanded','false');
    fab.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h10M18 6h2M4 12h2M10 12h10M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg><span>'+sideName+'</span>';
    document.body.appendChild(fab);
    var head=sheetHead(sideName); head.classList.add('wm-side-head');
    pageSide.insertBefore(head,pageSide.firstChild);
    fab.addEventListener('click',function(){ sheet===pageSide?closeSheet():openSheet(pageSide,fab); });
    /* picking a category closes the sheet so the results are visible */
    pageSide.addEventListener('click',function(e){
      if(sideName==='Filters'&&e.target.closest('.sidebar-nav-item,.fpill,.cat-btn,.category-btn,.filter-btn,[data-cat],[data-category]')) closeSheet();
    },true);
    if(window.matchMedia) matchMedia('(min-width:981px)').addEventListener('change',function(m){ if(m.matches) closeSheet(); });
  }

  /* Dock: categories, each opening its sub-categories */
  var dockBar=document.querySelector('.dock .dock-bar');
  if(dockBar){
    var catSheet=document.createElement('div');
    catSheet.className='wm-sheet'; catSheet.id='dockSheet';
    catSheet.setAttribute('role','dialog'); catSheet.setAttribute('aria-label','Tool categories');
    document.body.appendChild(catSheet);
    var shortName={libraries:'Library',create:'Create',motion:'Motion',brand:'Brand'};
    var allIcon='<circle cx="5" cy="5" r="1.6"/><circle cx="12" cy="5" r="1.6"/><circle cx="19" cy="5" r="1.6"/><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/><circle cx="5" cy="19" r="1.6"/><circle cx="12" cy="19" r="1.6"/><circle cx="19" cy="19" r="1.6"/>';
    var onHome=curPage==='index.html';
    var dockItem=function(id,label,icon,current){
      return '<button type="button" class="dock-btn" data-cat="'+id+'" aria-haspopup="dialog" aria-expanded="false"'+(current?' aria-current="page"':'')+'><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icon+'</svg><small>'+label+'</small></button>';
    };
    dockBar.innerHTML=
      '<a class="dock-btn" href="index.html"'+(onHome?' aria-current="page"':'')+'><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg><small>Home</small></a>'+
      TOOL_CATS.map(function(c){ return dockItem(c.id,shortName[c.id]||c.label,c.icon,!onHome&&c.id===findCatForCurrent()); }).join('')+
      dockItem('all','All',allIcon,false);
    var shown=null;
    var showCat=function(id,opener){
      shown=id;
      var cats=id==='all'?TOOL_CATS:TOOL_CATS.filter(function(c){ return c.id===id; });
      catSheet.innerHTML='';
      catSheet.appendChild(sheetHead(id==='all'?'All tools':cats[0].label));
      var body=document.createElement('div');
      body.innerHTML=cats.map(function(c){ return (id==='all'?'<h3>'+c.label+'</h3>':'')+render3x3Cards(c.items); }).join('');
      catSheet.appendChild(body);
      catSheet.scrollTop=0;
      openSheet(catSheet,opener);
    };
    dockBar.querySelectorAll('button.dock-btn').forEach(function(b){
      b.addEventListener('click',function(){
        var id=b.getAttribute('data-cat');
        if(sheet===catSheet&&shown===id) closeSheet(); else showCat(id,b);
      });
    });
    if(window.matchMedia) matchMedia('(min-width:1024px)').addEventListener('change',function(m){ if(m.matches) closeSheet(); });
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

  /* Global Keyboard Shortcuts (/ or Ctrl+K to search, Esc to close modals & flyouts) */
  document.addEventListener('keydown',function(e){
    var tag=(e.target&&e.target.tagName)||'';
    var typing=tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT';
    if((e.key==='/'&&!typing)||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k')){
      var sb=document.getElementById('search')||document.getElementById('logoSearch');
      if(sb){ e.preventDefault(); sb.focus(); sb.select(); }
    } else if(e.key==='Escape'){
      ['optModal','gdModal'].forEach(function(id){ var el=document.getElementById(id); if(el) el.classList.remove('open'); });
      var cp=document.getElementById('headerCatPop'); if(cp) cp.classList.remove('open');
      var sf=document.getElementById('sideCatFlyout'); if(sf) sf.classList.remove('open');
      if(typeof window.closeCopyMenu==='function') window.closeCopyMenu();
    }
  });
})();
