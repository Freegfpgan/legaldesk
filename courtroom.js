(function(){
  if(window._crtLoaded) return;
  window._crtLoaded = true;

  var STATION = {
    triage: {en:"Judge's Bench — Issue Triage", hi:"न्यायपीठ — समस्या जांच"},
    checklist: {en:"Evidence Room — Document Check", hi:"साक्ष्य कक्ष — दस्तावेज़ जांच"},
    advocate: {en:"Counsel Chamber — Advocate Desk", hi:"अधिवक्ता कक्ष — Advocate Desk"},
    lawlib: {en:"Law Library — Books & Helplines", hi:"विधि पुस्तकालय — पुस्तकें व हेल्पलाइन"},
    casetrack: {en:"Case Records — CNR Tracker", hi:"केस अभिलेख — CNR ट्रैकर"}
  };

  function curLang(){ return (typeof lang !== 'undefined' && lang === 'en') ? 'en' : 'hi'; }

  function tapGavel(msg){
    var g = document.getElementById('crtGavel');
    var b = document.getElementById('crtOrder');
    if(g){
      g.classList.remove('tap');
      void g.offsetWidth;
      g.classList.add('tap');
    }
    if(b && msg){
      b.innerText = '⚖️ ' + msg;
      b.classList.remove('show');
      void b.offsetWidth;
      b.classList.add('show');
      clearTimeout(window._crtOrderT);
      window._crtOrderT = setTimeout(function(){ b.classList.remove('show'); }, 1700);
    }
  }
  window.crtTapGavel = tapGavel;

  function setStation(id){
    var st = document.getElementById('crtStation');
    if(!st) return;
    var d = STATION[id] || STATION.triage;
    var lc = curLang();
    st.innerHTML = '📍 <strong>' + (lc === 'en' ? 'Chamber' : 'कक्ष') + ':</strong> ' +
      (lc === 'en' ? d.en : d.hi) + ' <span class="crt-st-dot">●</span> ' +
      (lc === 'en' ? 'Court is in session' : 'न्यायालय सत्राधीन है');
  }

  function measureHeader(){
    var h = document.querySelector('header');
    if(!h) return;
    var hh = h.offsetHeight + 10;
    document.documentElement.style.setProperty('--hh', hh + 'px');
  }

  function buildDecor(){
    var container = document.querySelector('.container');
    if(!container) return;

    // Ceiling beam
    if(!document.querySelector('.crt-ceiling')){
      var c = document.createElement('div');
      c.className = 'crt-ceiling';
      document.body.appendChild(c);
    }

    // Warm light cone
    if(!document.querySelector('.crt-light')){
      var l = document.createElement('div');
      l.className = 'crt-light';
      document.body.appendChild(l);
    }

    // Pillars (desktop)
    if(!document.querySelector('.crt-pillar-l')){
      var pl = document.createElement('div');
      pl.className = 'crt-pillar crt-pillar-l';
      document.body.appendChild(pl);
      var pr = document.createElement('div');
      pr.className = 'crt-pillar crt-pillar-r';
      document.body.appendChild(pr);
    }

    // Hanging lamp (desktop)
    if(!document.querySelector('.crt-lamp')){
      var lamp = document.createElement('div');
      lamp.className = 'crt-lamp';
      lamp.innerHTML = '<span class="crt-lamp-cord"></span><span class="crt-lamp-shade"></span><span class="crt-lamp-bulb"></span>';
      document.body.appendChild(lamp);
    }

    // Dust particles
    if(!document.querySelector('.crt-dust')){
      var dust = document.createElement('div');
      dust.className = 'crt-dust';
      for(var i=0;i<18;i++){
        var s = document.createElement('span');
        var size = (Math.random()*4 + 2).toFixed(1);
        s.style.left = (Math.random()*100).toFixed(1) + 'vw';
        s.style.width = size + 'px';
        s.style.height = size + 'px';
        s.style.animationDuration = (Math.random()*16 + 12).toFixed(1) + 's';
        s.style.animationDelay = (-Math.random()*18).toFixed(1) + 's';
        s.style.opacity = (Math.random()*0.5 + 0.25).toFixed(2);
        dust.appendChild(s);
      }
      document.body.appendChild(dust);
    }

    // Gavel + Order bubble
    if(!document.getElementById('crtGavel')){
      var g = document.createElement('div');
      g.id = 'crtGavel';
      g.className = 'crt-gavel';
      g.innerHTML = '<span class="crt-gavel-head"></span><span class="crt-gavel-handle"></span><span class="crt-gavel-base"></span>';
      g.title = 'Gavel';
      g.addEventListener('click', function(){ tapGavel('Order! Order!'); });
      document.body.appendChild(g);

      var ob = document.createElement('div');
      ob.id = 'crtOrder';
      ob.className = 'crt-order';
      document.body.appendChild(ob);
    }

    // Bench line in header
    var header = document.querySelector('header');
    if(header && !header.querySelector('.crt-bench-line')){
      var bl = document.createElement('div');
      bl.className = 'crt-bench-line';
      bl.innerText = '⚖️ NYAYA MANDIR • COURT OF JUSTICE • सत्यमेव जयते ⚖️';
      header.appendChild(bl);
    }

    // Station plaque under tabs
    var tabs = document.querySelector('.tabs');
    if(tabs && !document.getElementById('crtStation')){
      var st = document.createElement('div');
      st.id = 'crtStation';
      st.className = 'crt-station';
      tabs.parentNode.insertBefore(st, tabs.nextSibling);
    }
  }

  function wrapShowTab(){
    var orig = window.showTab;
    if(typeof orig !== 'function') return;
    window.showTab = function(id, btn){
      orig(id, btn);
      var panel = document.getElementById(id);
      if(panel){
        panel.classList.remove('crt-enter');
        void panel.offsetWidth;
        panel.classList.add('crt-enter');
      }
      setStation(id);
      var msg = 'Court is in session';
      if(id === 'triage') msg = 'Judge’s Bench — Issue Triage';
      else if(id === 'checklist') msg = 'Evidence Room opened';
      else if(id === 'advocate') msg = 'Counsel Chamber opened';
      else if(id === 'lawlib') msg = 'Law Library opened';
      else if(id === 'casetrack') msg = 'Case Records opened';
      tapGavel(msg);
    };
  }

  function wrapActions(){
    var gen = window.generateDraft;
    if(typeof gen === 'function'){
      window.generateDraft = function(){
        gen();
        tapGavel('Order! Draft prepared.');
      };
    }
    var sd = window.saveToDiaryText;
    if(typeof sd === 'function'){
      window.saveToDiaryText = function(txt){
        sd(txt);
        if(txt) tapGavel('Order! Filed in Diary.');
      };
    }
    var cnr = window.cxSaveCnr;
    if(typeof cnr === 'function'){
      window.cxSaveCnr = function(){
        cnr();
        var inp = document.getElementById('quickCnr');
        if(inp && inp.value && inp.value.trim().length === 16) tapGavel('Order! Case record saved.');
      };
    }
    var langWrap = window.setLang;
    if(typeof langWrap === 'function'){
      window.setLang = function(l){
        langWrap(l);
        var active = document.querySelector('.tab-btn.active');
        if(active){
          var oc = active.getAttribute('onclick') || '';
          var m = oc.match(/showTab\('([^']+)'/);
          if(m) setStation(m[1]);
        }
        measureHeader();
      };
    }
  }

  function init(){
    buildDecor();
    measureHeader();
    window.addEventListener('resize', measureHeader);
    setTimeout(measureHeader, 300);

    wrapShowTab();
    wrapActions();

    var active = document.querySelector('.tab-btn.active');
    var activeId = 'triage';
    if(active){
      var oc = active.getAttribute('onclick') || '';
      var m = oc.match(/showTab\('([^']+)'/);
      if(m) activeId = m[1];
    }
    setStation(activeId);

    // First load: All rise
    setTimeout(function(){
      tapGavel('All rise! Court is now in session.');
      if(window.showToast) window.showToast('🔔 All rise! Court is now in session.');
    }, 500);
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();