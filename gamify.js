(function(){
  if(window._gmLoaded) return;
  window._gmLoaded = true;

  var KEY = 'ld_gamify_v1';
  var DEF = {
    xp: 0, streak: 0, lastDate: '', badges: {},
    visitedTabs: {}, triageSeen: {}, draftsMade: {}, ticks: {},
    totalTicks: 0, diarySaved: false, cnrSaved: false, cnrSeen: {}
  };

  function load(){
    try {
      var o = JSON.parse(localStorage.getItem(KEY) || '{}');
      var s = Object.assign({}, DEF, o);
      s.badges = o.badges || {};
      s.visitedTabs = o.visitedTabs || {};
      s.triageSeen = o.triageSeen || {};
      s.draftsMade = o.draftsMade || {};
      s.ticks = o.ticks || {};
      s.cnrSeen = o.cnrSeen || {};
      return s;
    } catch(e){ return Object.assign({}, DEF, {badges:{},visitedTabs:{},triageSeen:{},draftsMade:{},ticks:{},cnrSeen:{}}); }
  }
  function save(){ try { localStorage.setItem(KEY, JSON.stringify(state)); } catch(e){} }
  var state = load();

  var LEVELS = [
    {xp:0, name:'Legal Rookie', hi:'लीगल रूकी', icon:'🐣'},
    {xp:60, name:'Case Explorer', hi:'केस एक्सप्लोरर', icon:'🔍'},
    {xp:180, name:'Kanoon Pro', hi:'कानून प्रो', icon:'⚖️'},
    {xp:360, name:'Nyaya Warrior', hi:'न्याय वॉरियर', icon:'🛡️'},
    {xp:600, name:'Legal Legend', hi:'लीगल लेजेंड', icon:'👑'}
  ];
  function levelIndex(xp){
    var idx = 0;
    for(var i=0;i<LEVELS.length;i++){ if(xp >= LEVELS[i].xp) idx = i; }
    return idx;
  }
  function curLang(){ return (typeof lang !== 'undefined' && lang === 'en') ? 'en' : 'hi'; }

  var BADGES = [
    {id:'first_tab', icon:'🚀', name:'Pehla Kadam', desc:'Pehla tab khola'},
    {id:'triage_start', icon:'🧩', name:'Problem Solver', desc:'Pehli problem guide dekhi'},
    {id:'check_5', icon:'📋', name:'Clause Guard', desc:'5 checklist/steps tick kiye'},
    {id:'draft_1', icon:'✍️', name:'Draft Ninja', desc:'Pehla draft generate kiya'},
    {id:'diary_1', icon:'📔', name:'Diary Keeper', desc:'Pehla diary entry save kiya'},
    {id:'cnr_1', icon:'🔎', name:'CNR Tracker', desc:'Pehla CNR save kiya'},
    {id:'streak_3', icon:'🔥', name:'3-Day Streak', desc:'3 din lagatar visit'},
    {id:'level_4', icon:'🛡️', name:'Nyaya Warrior', desc:'Level 4 tak pahunche'}
  ];

  function ensureUI(){
    var container = document.querySelector('.container');
    if(!container) return;

    if(!document.getElementById('gmHud')){
      var hud = document.createElement('div');
      hud.id = 'gmHud';
      hud.className = 'gm-hud';
      hud.innerHTML =
        '<div class="gm-level" id="gmLevel">' +
          '<span class="gm-lv-icon" id="gmLvIcon">🐣</span>' +
          '<div><div class="gm-lv-name" id="gmLvName">Legal Rookie</div>' +
          '<div class="gm-lv-num" id="gmLvNum">Level 1</div></div>' +
        '</div>' +
        '<div class="gm-xpwrap"><div class="gm-xpbar"><div class="gm-xpfill" id="gmXpFill"></div></div>' +
        '<div class="gm-xptext" id="gmXpText">0 / 60 XP</div></div>' +
        '<div class="gm-right">' +
          '<div class="gm-streak" title="Daily Streak">🔥 <span id="gmStreak">0</span></div>' +
          '<button type="button" class="gm-badgebtn" onclick="gmOpenQuests()">🏆 <span id="gmBadgeCount">0</span>/' + BADGES.length + '</button>' +
        '</div>';
      var disc = container.querySelector('.disclaimer');
      if(disc) container.insertBefore(hud, disc);
      else container.insertBefore(hud, container.firstChild);
    }

    if(!document.getElementById('gmModal')){
      var m = document.createElement('div');
      m.id = 'gmModal';
      m.className = 'gm-modal';
      m.innerHTML =
        '<div class="gm-modal-box">' +
          '<div class="gm-modal-head"><h2>🎮 Quests & Badges</h2>' +
          '<button type="button" class="gm-close" onclick="gmCloseQuests()">✕</button></div>' +
          '<div class="gm-modal-sub">Kaam karo, XP kamao, badges unlock karo!</div>' +
          '<div id="gmBadgeList" class="gm-badge-list"></div>' +
          '<div class="gm-tips">XP Tips: Tab kholo +5 • Problem dekho +10 • Checklist tick +2 (first 60) • Draft +10 • Diary +8 • Naya CNR +10 • Daily visit +5</div>' +
        '</div>';
      m.addEventListener('click', function(e){ if(e.target === m) window.gmCloseQuests(); });
      document.body.appendChild(m);
    }
  }

  function toast(msg){
    if(window.showToast){ window.showToast(msg); return; }
    var t = document.createElement('div');
    t.className = 'ld-toast show';
    t.innerText = msg;
    document.body.appendChild(t);
    setTimeout(function(){ if(t.parentNode) t.parentNode.removeChild(t); }, 2200);
  }

  function confetti(){
    var colors = ['#a3e635','#22d3ee','#e879f9','#fbbf24','#f472b6','#34d399'];
    for(var i=0;i<26;i++){
      var d = document.createElement('div');
      d.className = 'gm-confetti-piece';
      d.style.left = Math.random()*100 + 'vw';
      d.style.background = colors[i % colors.length];
      d.style.animationDelay = (Math.random()*0.25) + 's';
      d.style.transform = 'rotate(' + (Math.random()*360) + 'deg)';
      document.body.appendChild(d);
      (function(el){ setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); }, 1500); })(d);
    }
  }

  function unlockBadge(id){
    if(state.badges[id]) return;
    state.badges[id] = true;
    save();
    var b = null;
    for(var i=0;i<BADGES.length;i++){ if(BADGES[i].id === id){ b = BADGES[i]; break; } }
    if(b){
      toast('🏆 Badge unlocked: ' + b.icon + ' ' + b.name);
      confetti();
    }
    renderHUD();
  }

  function pulseHUD(){
    var hud = document.getElementById('gmHud');
    if(!hud) return;
    hud.classList.remove('gm-pulse');
    void hud.offsetWidth;
    hud.classList.add('gm-pulse');
  }

  function awardXP(amount, reason, silent){
    if(!amount) return;
    var oldIdx = levelIndex(state.xp);
    state.xp += amount;
    var newIdx = levelIndex(state.xp);
    save();
    renderHUD();
    pulseHUD();
    if(!silent && reason) toast('+' + amount + ' XP • ' + reason);
    if(newIdx > oldIdx){
      var L = LEVELS[newIdx];
      toast('🎉 Level Up! ' + L.icon + ' ' + (curLang()==='en' ? L.name : L.hi));
      confetti();
    }
    if(newIdx >= 3) unlockBadge('level_4');
  }

  function renderHUD(){
    if(!document.getElementById('gmHud')) return;
    var idx = levelIndex(state.xp);
    var L = LEVELS[idx];
    var next = LEVELS[idx+1];
    var pct = next ? Math.min(100, Math.round(((state.xp - L.xp) / (next.xp - L.xp)) * 100)) : 100;

    var ic = document.getElementById('gmLvIcon'); if(ic) ic.innerText = L.icon;
    var nm = document.getElementById('gmLvName'); if(nm) nm.innerText = curLang()==='en' ? L.name : L.hi;
    var num = document.getElementById('gmLvNum'); if(num) num.innerText = 'Level ' + (idx+1);
    var fill = document.getElementById('gmXpFill'); if(fill) fill.style.width = pct + '%';
    var txt = document.getElementById('gmXpText');
    if(txt) txt.innerText = next ? (state.xp + ' / ' + next.xp + ' XP') : (state.xp + ' XP • MAX');
    var st = document.getElementById('gmStreak'); if(st) st.innerText = state.streak || 0;
    var bc = document.getElementById('gmBadgeCount');
    if(bc) bc.innerText = Object.keys(state.badges).length;
  }

  function renderBadgeList(){
    var box = document.getElementById('gmBadgeList');
    if(!box) return;
    var h = '';
    for(var i=0;i<BADGES.length;i++){
      var b = BADGES[i];
      var un = !!state.badges[b.id];
      h += '<div class="gm-badge-item ' + (un ? 'unlocked' : 'locked') + '">' +
        '<div class="gm-badge-icon">' + b.icon + '</div>' +
        '<div><strong>' + b.name + '</strong><div class="gm-badge-desc">' + b.desc + '</div></div>' +
        '<div class="gm-badge-state">' + (un ? '✅' : '🔒') + '</div>' +
        '</div>';
    }
    box.innerHTML = h;
  }

  window.gmOpenQuests = function(){
    ensureUI();
    renderBadgeList();
    var m = document.getElementById('gmModal');
    if(m) m.classList.add('show');
  };
  window.gmCloseQuests = function(){
    var m = document.getElementById('gmModal');
    if(m) m.classList.remove('show');
  };

  function pad(n){ return String(n).padStart(2,'0'); }
  function dayStr(d){ return d.getFullYear() + '-' + pad(d.getMonth()+1) + '-' + pad(d.getDate()); }

  function checkDaily(){
    var d = new Date();
    var today = dayStr(d);
    if(state.lastDate === today) return;
    var y = new Date(d.getTime() - 86400000);
    var yest = dayStr(y);
    if(state.lastDate === yest) state.streak = (state.streak || 0) + 1;
    else state.streak = 1;
    state.lastDate = today;
    save();
    awardXP(5, 'Daily check-in', true);
    if(state.streak >= 3) unlockBadge('streak_3');
    renderHUD();
  }

  var origShowTab = window.showTab;
  if(typeof origShowTab === 'function'){
    window.showTab = function(id, btn){
      origShowTab(id, btn);
      if(!state.visitedTabs[id]){
        state.visitedTabs[id] = true;
        save();
        awardXP(5, 'Tab visit');
        unlockBadge('first_tab');
      }
    };
  }

  function checkTriage(val){
    if(!val || state.triageSeen[val]) return;
    state.triageSeen[val] = true;
    save();
    awardXP(10, 'Problem guide dekhi');
    unlockBadge('triage_start');
  }

  var origRenderTriage = window.renderTriage;
  if(typeof origRenderTriage === 'function'){
    window.renderTriage = function(){
      origRenderTriage();
      var sel = document.getElementById('issueSelect');
      if(sel && sel.value) checkTriage(sel.value);
    };
  }
  document.addEventListener('change', function(e){
    if(e.target && e.target.id === 'issueSelect') checkTriage(e.target.value);
  });

  document.addEventListener('change', function(e){
    var t = e.target;
    if(!t || t.type !== 'checkbox' || !t.checked) return;
    if(!t.matches('#checklistArea input[type="checkbox"], .tp-check input[type="checkbox"], .cl-check input[type="checkbox"]')) return;

    var key = '';
    if(t.closest('#checklistArea')){
      var doc = document.getElementById('docSelect');
      var boxes = Array.prototype.slice.call(document.querySelectorAll('#checklistArea input[type="checkbox"]'));
      var idx = boxes.indexOf(t);
      key = 'cl_' + (doc ? doc.value : '') + '_' + idx;
    } else {
      var sel = document.getElementById('issueSelect');
      var steps = Array.prototype.slice.call(document.querySelectorAll('.tp-check input[type="checkbox"]'));
      var sidx = steps.indexOf(t);
      key = 'tp_' + (sel ? sel.value : '') + '_' + sidx;
    }
    if(state.ticks[key]) return;
    state.ticks[key] = true;
    state.totalTicks = (state.totalTicks || 0) + 1;
    save();
    if(state.totalTicks <= 60) awardXP(2, 'Checklist tick', true);
    if(state.totalTicks >= 5) unlockBadge('check_5');
  });

  var origGen = window.generateDraft;
  if(typeof origGen === 'function'){
    window.generateDraft = function(){
      origGen();
      var sel = document.getElementById('draftType');
      var key = sel ? sel.value : 'draft';
      if(!state.draftsMade[key]){
        state.draftsMade[key] = true;
        save();
        awardXP(10, 'Draft generate');
        unlockBadge('draft_1');
      }
    };
  }

  var origSaveDiary = window.saveToDiaryText;
  if(typeof origSaveDiary === 'function'){
    window.saveToDiaryText = function(txt){
      origSaveDiary(txt);
      if(!state.diarySaved){
        state.diarySaved = true;
        save();
        awardXP(8, 'Diary me save');
        unlockBadge('diary_1');
      }
    };
  }

  var origSaveCnr = window.cxSaveCnr;
  if(typeof origSaveCnr === 'function'){
    window.cxSaveCnr = function(){
      origSaveCnr();
      var inp = document.getElementById('quickCnr');
      var cnr = inp ? inp.value.trim().toUpperCase() : '';
      if(cnr && !state.cnrSeen[cnr]){
        state.cnrSeen[cnr] = true;
        if(!state.cnrSaved){ state.cnrSaved = true; unlockBadge('cnr_1'); }
        save();
        awardXP(10, 'Naya CNR save');
      }
    };
  }

  var origSetLang = window.setLang;
  if(typeof origSetLang === 'function'){
    window.setLang = function(l){
      origSetLang(l);
      renderHUD();
    };
  }

  function init(){
    ensureUI();
    checkDaily();
    renderHUD();
    var activeTab = document.querySelector('.tab-btn.active');
    if(activeTab){
      var oc = activeTab.getAttribute('onclick') || '';
      var m = oc.match(/showTab\('([^']+)'/);
      if(m && !state.visitedTabs[m[1]]){
        state.visitedTabs[m[1]] = true;
        save();
      }
    }
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();