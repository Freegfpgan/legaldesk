(function(){
  'use strict';

  // 0. Clickjacking / frame busting
  try {
    if(window.top !== window.self){
      window.top.location = window.self.location;
    }
  } catch(e) {
    document.documentElement.innerHTML = '';
  }

  // 1. HTML Escape (XSS protection)
  function esc(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(m){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m];
    });
  }
  window.ldEsc = esc;

  // 2. Safe localStorage helpers
  function safeGet(key, fallback){
    try {
      var raw = localStorage.getItem(key);
      if(!raw) return fallback;
      var val = JSON.parse(raw);
      return (val === null || val === undefined) ? fallback : val;
    } catch(e){ return fallback; }
  }
  function safeSet(key, val){
    try { localStorage.setItem(key, JSON.stringify(val)); return true; }
    catch(e){ if(window.showToast) showToast('Storage full ya blocked'); return false; }
  }
  window.ldSafeGet = safeGet;
  window.ldSafeSet = safeSet;

  // 3. Link hardening
  function fixLinks(){
    document.querySelectorAll('a').forEach(function(a){
      var href = (a.getAttribute('href') || '').trim();
      if(/^(javascript|data|vbscript):/i.test(href)){
        a.removeAttribute('href');
        a.style.opacity = '0.5';
        return;
      }
      if(a.target === '_blank') a.rel = 'noopener noreferrer';
    });
  }

  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if(!a) return;
    var href = (a.getAttribute('href') || '').trim();
    if(/^(javascript|data|vbscript):/i.test(href)){
      e.preventDefault();
      if(window.showToast) showToast('Unsafe link blocked');
    }
    if(a.target === '_blank'){ a.rel = 'noopener noreferrer'; }
  }, true);

  // 4. Safe renderDiary (escaped)
  window.renderDiary = function(){
    var list = document.getElementById('diaryList');
    if(!list) return;
    var diary = safeGet('legaldesk_diary', []);
    if(!Array.isArray(diary) || !diary.length){
      var curLang = (typeof lang !== 'undefined') ? lang : 'hi';
      var empty = (typeof UI_TEXT !== 'undefined' && UI_TEXT[curLang] && UI_TEXT[curLang].emptyDiary) || 'No saved drafts yet.';
      list.innerHTML = '<p style="font-size:13px;color:var(--muted);">' + esc(empty) + '</p>';
      return;
    }
    var h = '';
    diary.forEach(function(it, idx){
      h += '<div class="diary-item"><strong>' + esc(it && it.date) + '</strong><pre>' + esc(it && it.text) + '</pre>' +
           '<button class="action red" onclick="deleteDiary(' + Number(idx) + ')">Delete</button></div>';
    });
    list.innerHTML = h;
    fixLinks();
  };

  // 5. Safe renderCrm (escaped)
  window.renderCrm = function(){
    var box = document.getElementById('crmList');
    if(!box) return;
    var qEl = document.getElementById('crmSearch');
    var q = (qEl && qEl.value ? qEl.value : '').trim().toLowerCase();
    var arr = safeGet('legaldesk_crm', []);
    if(!Array.isArray(arr)) arr = [];
    var filtered = arr.filter(function(c){
      if(!c) return false;
      if(!q) return true;
      var s = [c.name, c.phone, c.opp, c.court, c.caseNo, c.note].map(function(x){ return String(x || ''); }).join(' ').toLowerCase();
      return s.indexOf(q) !== -1;
    });
    if(!filtered.length){
      box.innerHTML = '<div class="sub-card">Koi client save nahi hai.</div>';
      return;
    }
    var h = '';
    filtered.forEach(function(c){
      var cls = c.status === 'Closed' ? 'badge-crm closed' : 'badge-crm';
      h += '<div class="sub-card">' +
        '<div><span class="' + cls + '">' + esc(c.status || 'Active') + '</span> <strong>' + esc(c.name) + '</strong></div>' +
        '<div style="color:#cbd5e1;font-size:12.5px;margin-top:4px;">Opp: ' + esc(c.opp || '—') + ' | Court: ' + esc(c.court || '—') + '</div>' +
        '<div style="color:#cbd5e1;font-size:12.5px;">Mob: ' + esc(c.phone || '—') + (c.caseNo ? ' | Case: ' + esc(c.caseNo) : '') + '</div>' +
        '<div style="color:#cbd5e1;font-size:12.5px;">Next: ' + esc(c.next || '—') + (c.nextNote ? ' (' + esc(c.nextNote) + ')' : '') + '</div>' +
        '<div style="color:#94a3b8;font-size:12px;margin-top:4px;white-space:pre-wrap;">' + esc(c.note || '') + '</div>' +
        '<div style="margin-top:6px;">' +
        '<a class="link-btn" href="#" onclick="copyCrmBrief(' + Number(c.id) + ');return false;">📋 Copy Brief</a>' +
        '<a class="link-btn" style="background:#25D366;color:#000;" href="#" onclick="shareCrmBrief(' + Number(c.id) + ');return false;">🟢 WhatsApp</a>' +
        (c.next ? '<a class="link-btn" href="#" onclick="exportCrmIcs(' + Number(c.id) + ');return false;">📅 .ics</a>' : '') +
        '<a class="link-btn" style="background:#475569;" href="#" onclick="deleteCrm(' + Number(c.id) + ');return false;">Delete</a>' +
        '</div></div>';
    });
    box.innerHTML = h;
    fixLinks();
  };

  // 6. Safe addCrmClient (validation + escaping + safe storage)
  window.addCrmClient = function(){
    var nameEl = document.getElementById('crmName');
    if(!nameEl) return;
    var name = (nameEl.value || '').replace(/[<>]/g, '').trim().slice(0, 80);
    if(!name){ if(window.showToast) showToast('Client Name likhein.'); return; }
    var arr = safeGet('legaldesk_crm', []);
    if(!Array.isArray(arr)) arr = [];
    arr.unshift({
      id: Date.now(),
      name: name,
      phone: (document.getElementById('crmPhone').value || '').replace(/[^0-9+ -]/g, '').trim().slice(0, 18),
      opp: (document.getElementById('crmOpp').value || '').replace(/[<>]/g, '').trim().slice(0, 100),
      court: (document.getElementById('crmCourt').value || '').replace(/[<>]/g, '').trim().slice(0, 100),
      caseNo: (document.getElementById('crmCase').value || '').replace(/[^A-Za-z0-9\/\- ]/g, '').trim().slice(0, 40),
      status: (document.getElementById('crmStatus').value || 'Active').slice(0, 12),
      next: (document.getElementById('crmNext').value || '').slice(0, 10),
      nextNote: (document.getElementById('crmNextNote').value || '').replace(/[<>]/g, '').trim().slice(0, 60),
      note: (document.getElementById('crmNote').value || '').trim().slice(0, 3000)
    });
    if(safeSet('legaldesk_crm', arr.slice(0, 200))){
      ['crmName','crmPhone','crmOpp','crmCourt','crmCase','crmNextNote','crmNote'].forEach(function(id){
        var el = document.getElementById(id);
        if(el) el.value = '';
      });
      window.renderCrm();
      if(window.showToast) showToast('Client save ho gaya!');
    }
  };

  window.deleteCrm = function(id){
    var arr = safeGet('legaldesk_crm', []);
    if(!Array.isArray(arr)) arr = [];
    safeSet('legaldesk_crm', arr.filter(function(c){ return c && Number(c.id) !== Number(id); }));
    window.renderCrm();
  };

  window.deleteDiary = function(idx){
    var diary = safeGet('legaldesk_diary', []);
    if(!Array.isArray(diary)) diary = [];
    diary.splice(Number(idx), 1);
    safeSet('legaldesk_diary', diary);
    window.renderDiary();
  };

  window.saveToDiaryText = function(txt){
    if(!txt) return;
    var diary = safeGet('legaldesk_diary', []);
    if(!Array.isArray(diary)) diary = [];
    diary.unshift({ date: new Date().toLocaleString('en-IN'), text: String(txt).slice(0, 8000) });
    if(safeSet('legaldesk_diary', diary.slice(0, 25))){
      if(window.showToast) showToast('Saved to Diary!');
      window.renderDiary();
    }
  };

  // 7. Input hardening (autocomplete off / inputmode)
  function hardenInputs(){
    var map = {
      crmPhone: { inputmode: 'tel', autocomplete: 'off' },
      crmName: { autocomplete: 'off' },
      crmOpp: { autocomplete: 'off' },
      crmCourt: { autocomplete: 'off' },
      crmNote: { autocomplete: 'off', spellcheck: 'false' },
      senderName: { autocomplete: 'off' },
      senderPhone: { inputmode: 'tel', autocomplete: 'off' },
      senderAddress: { autocomplete: 'off' },
      oppName: { autocomplete: 'off' },
      amount: { inputmode: 'decimal', autocomplete: 'off' },
      oppAddress: { autocomplete: 'off' },
      incident: { autocomplete: 'off', spellcheck: 'false' }
    };
    Object.keys(map).forEach(function(id){
      var el = document.getElementById(id);
      if(!el) return;
      Object.keys(map[id]).forEach(function(attr){
        el.setAttribute(attr, map[id][attr]);
      });
    });
  }

  // 8. Optional PIN Lock
  var pinHashKey = 'ld_pin_hash';
  var unlockSessionKey = 'ld_unlocked';
  var lastActive = Date.now();

  function getPinHash(){ try { return localStorage.getItem(pinHashKey) || ''; } catch(e){ return ''; } }
  function isUnlocked(){ try { return sessionStorage.getItem(unlockSessionKey) === '1'; } catch(e){ return false; } }
  function setUnlocked(v){
    try {
      if(v) sessionStorage.setItem(unlockSessionKey, '1');
      else sessionStorage.removeItem(unlockSessionKey);
    } catch(e){}
  }

  async function sha256(str){
    if(!(window.crypto && crypto.subtle)) throw new Error('Crypto unavailable');
    var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('legaldesk:' + str));
    return Array.from(new Uint8Array(buf)).map(function(b){ return b.toString(16).padStart(2,'0'); }).join('');
  }

  function createLockUI(){
    if(document.getElementById('ldLockOverlay')) return;
    var ov = document.createElement('div');
    ov.id = 'ldLockOverlay';
    ov.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#0f172a;display:none;align-items:center;justify-content:center;padding:18px;';
    ov.innerHTML = '<div style="background:#1e293b;border:1px solid #38bdf8;border-radius:14px;max-width:380px;width:100%;padding:18px;color:#f8fafc;text-align:center;">' +
      '<h2 id="ldLockTitle" style="color:#38bdf8;margin-bottom:10px;">🔒 App Lock</h2>' +
      '<p id="ldLockMsg" style="font-size:13px;color:#cbd5e1;margin-bottom:12px;">Enter PIN to unlock</p>' +
      '<input id="ldPinInput" type="password" inputmode="numeric" maxlength="6" placeholder="••••" style="text-align:center;letter-spacing:6px;font-size:20px;" autocomplete="off" />' +
      '<input id="ldPinConfirm" type="password" inputmode="numeric" maxlength="6" placeholder="Confirm PIN" style="text-align:center;letter-spacing:6px;font-size:20px;margin-top:8px;display:none;" autocomplete="off" />' +
      '<div id="ldLockErr" style="color:#fca5a5;font-size:12px;margin-top:6px;min-height:16px;"></div>' +
      '<button class="action green" id="ldLockPrimary" type="button" style="margin-top:10px;">Unlock</button>' +
      '<button class="action gray" id="ldLockSecondary" type="button" style="margin-top:8px;">Cancel</button>' +
      '<button class="action red" id="ldLockClear" type="button" style="margin-top:8px;display:none;">Forgot PIN? Clear local data</button>' +
      '</div>';
    document.body.appendChild(ov);
  }

  function lockNow(){
    if(!getPinHash()) return;
    setUnlocked(false);
    var ov = document.getElementById('ldLockOverlay');
    if(!ov) return;
    ov.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    document.getElementById('ldPinInput').value = '';
    document.getElementById('ldPinConfirm').style.display = 'none';
    document.getElementById('ldLockTitle').innerText = '🔒 App Locked';
    document.getElementById('ldLockMsg').innerText = 'Enter PIN to unlock';
    document.getElementById('ldLockPrimary').innerText = 'Unlock';
    document.getElementById('ldLockPrimary').onclick = unlockAction;
    document.getElementById('ldLockSecondary').style.display = 'none';
    var clr = document.getElementById('ldLockClear');
    clr.style.display = 'inline-block';
    clr.innerText = 'Forgot PIN? Clear local data';
    clr.onclick = function(){
      if(confirm('Clear all local data (Diary, CRM, PIN)? This cannot be undone.')) clearAllData();
    };
    setTimeout(function(){ document.getElementById('ldPinInput').focus(); }, 100);
  }

  async function unlockAction(){
    var pin = (document.getElementById('ldPinInput').value || '').trim();
    var err = document.getElementById('ldLockErr');
    err.innerText = '';
    if(!/^\d{4,6}$/.test(pin)){ err.innerText = '4-6 digit PIN daalein'; return; }
    try {
      var hash = await sha256(pin);
      if(hash === getPinHash()){
        setUnlocked(true);
        document.getElementById('ldLockOverlay').style.display = 'none';
        document.body.style.overflow = '';
        lastActive = Date.now();
      } else {
        err.innerText = 'Galat PIN! Dobara try karein.';
        document.getElementById('ldPinInput').value = '';
      }
    } catch(e){
      err.innerText = 'Crypto error: ' + e.message;
    }
  }

  function openSetupPin(){
    var ov = document.getElementById('ldLockOverlay');
    ov.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    document.getElementById('ldPinInput').value = '';
    document.getElementById('ldPinConfirm').value = '';
    document.getElementById('ldPinConfirm').style.display = 'block';
    document.getElementById('ldLockTitle').innerText = '🔒 Set App PIN';
    document.getElementById('ldLockMsg').innerText = 'Choose 4-6 digit PIN';
    document.getElementById('ldLockPrimary').innerText = 'Save PIN';
    document.getElementById('ldLockPrimary').onclick = async function(){
      var p1 = (document.getElementById('ldPinInput').value || '').trim();
      var p2 = (document.getElementById('ldPinConfirm').value || '').trim();
      var err = document.getElementById('ldLockErr');
      err.innerText = '';
      if(!/^\d{4,6}$/.test(p1)){ err.innerText = '4-6 digit PIN daalein'; return; }
      if(p1 !== p2){ err.innerText = 'Dono PIN match nahi kar rahe'; return; }
      try {
        localStorage.setItem(pinHashKey, await sha256(p1));
        setUnlocked(true);
        ov.style.display = 'none';
        document.body.style.overflow = '';
        if(window.showToast) showToast('PIN set ho gaya!');
        lastActive = Date.now();
      } catch(e){
        err.innerText = 'Crypto unavailable; PIN set nahi ho sakta.';
      }
    };
    var sec = document.getElementById('ldLockSecondary');
    sec.style.display = 'inline-block';
    sec.innerText = 'Cancel';
    sec.onclick = function(){
      ov.style.display = 'none';
      document.body.style.overflow = '';
    };
    document.getElementById('ldLockClear').style.display = 'none';
    setTimeout(function(){ document.getElementById('ldPinInput').focus(); }, 100);
  }

  function openPinMenu(){
    if(!getPinHash()){ openSetupPin(); return; }
    if(!isUnlocked()){ lockNow(); return; }
    var ov = document.getElementById('ldLockOverlay');
    ov.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    document.getElementById('ldPinInput').value = '';
    document.getElementById('ldPinConfirm').style.display = 'none';
    document.getElementById('ldLockTitle').innerText = '🔒 App PIN';
    document.getElementById('ldLockMsg').innerText = 'App lock active';
    document.getElementById('ldLockPrimary').innerText = 'Lock Now';
    document.getElementById('ldLockPrimary').onclick = function(){
      ov.style.display = 'none';
      document.body.style.overflow = '';
      lockNow();
    };
    var sec = document.getElementById('ldLockSecondary');
    sec.style.display = 'inline-block';
    sec.innerText = 'Remove PIN';
    sec.onclick = async function(){
      var pin = prompt('Current PIN daalein:');
      if(!pin) return;
      try {
        if((await sha256(pin.trim())) === getPinHash()){
          localStorage.removeItem(pinHashKey);
          setUnlocked(false);
          ov.style.display = 'none';
          document.body.style.overflow = '';
          if(window.showToast) showToast('PIN removed');
        } else {
          alert('Galat PIN');
        }
      } catch(e){ alert('Crypto unavailable'); }
    };
    var clr = document.getElementById('ldLockClear');
    clr.style.display = 'inline-block';
    clr.innerText = 'Close';
    clr.onclick = function(){
      ov.style.display = 'none';
      document.body.style.overflow = '';
    };
  }

  function clearAllData(){
    ['legaldesk_diary','legaldesk_crm','legaldesk_case','ld_draft_cache','ld_pin_hash','legaldesk_chamber','ld_v32_fields','ld_zoom_v2','ld_v32_font'].forEach(function(k){
      try { localStorage.removeItem(k); } catch(e){}
    });
    try { sessionStorage.clear(); } catch(e){}
    location.reload();
  }

  function initPinLock(){
    var lb = document.getElementById('ldLockBtn'); if(lb) lb.remove();
var ov = document.getElementById('ldLockOverlay'); if(ov) ov.remove();
try { localStorage.removeItem('ld_pin_hash'); sessionStorage.removeItem('ld_unlocked'); } catch(e){}
return;
    createLockUI();
    var header = document.querySelector('header');
    if(header && !document.getElementById('ldLockBtn')){
      var b = document.createElement('button');
      b.id = 'ldLockBtn';
      b.className = 'lang-btn';
      b.type = 'button';
      b.title = 'App Lock';
      b.style.cssText = 'margin-left:6px;';
      b.innerText = '🔒';
      b.onclick = openPinMenu;
      header.appendChild(b);
    }
    if(getPinHash() && !isUnlocked()) lockNow();

    function activity(){ lastActive = Date.now(); }
    ['click','touchstart','keydown','scroll'].forEach(function(ev){
      window.addEventListener(ev, activity, { passive: true });
    });
    setInterval(function(){
      if(getPinHash() && isUnlocked() && Date.now() - lastActive > 5 * 60 * 1000){
        lockNow();
      }
    }, 30000);
  }

  function initObservers(){
    fixLinks();
    hardenInputs();
    setInterval(function(){ fixLinks(); hardenInputs(); }, 1500);
    if(window.MutationObserver){
      var t = null;
      var obs = new MutationObserver(function(){
        clearTimeout(t);
        t = setTimeout(function(){ fixLinks(); hardenInputs(); }, 150);
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  var origShowTab = window.showTab;
  if(typeof origShowTab === 'function'){
    window.showTab = function(id, btn){
      origShowTab(id, btn);
      setTimeout(fixLinks, 50);
    };
  }

  function init(){
    initPinLock();
    initObservers();
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.ldClearAllData = clearAllData;
  window.ldLockNow = lockNow;
})();