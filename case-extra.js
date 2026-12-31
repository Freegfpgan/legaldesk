(function(){
  function esc(s){ return (window.ldEsc ? window.ldEsc(s) : String(s || '').replace(/[&<>"']/g, function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]; })); }
  function curLang(){ return (typeof lang !== 'undefined' && lang === 'en') ? 'en' : 'hi'; }

  var T = {
    hi: {
      title: "🔍 CNR Number से Turant Case Status",
      subtitle: "16 अक्षरों का CNR नंबर डालें (बिना स्पेस/हाइफ़न) — जैसे: MHAU010012342023",
      placeholder: "16-CHARACTER CNR NUMBER",
      labelPh: "केस का नाम / Label (Optional)",
      cnt: "अक्षर",
      paste: "📋 Paste",
      clear: "✕ Clear",
      copy: "📋 Copy CNR",
      share: "📤 Share CNR",
      save: "💾 Save CNR",
      direct: "⚡ 1-Click Case Status (Free)",
      official: "🌐 Official eCourts पर खोलें (CAPTCHA)",
      validMsg: "✅ सही CNR फॉर्मेट (16 अक्षर)",
      errLen: "CNR ठीक 16 अक्षरों का होना चाहिए (जैसे MHAU010012342023)।",
      errEmpty: "पहले 16 अक्षरों का CNR नंबर डालें।",
      copied: "CNR copy हो गया!",
      saved: "CNR save हो गया!",
      saveErr: "Save करने से पहले सही 16-अक्षर CNR डालें।",
      savedTitle: "📁 मेरे Saved CNRs",
      savedEmpty: "अभी कोई CNR save नहीं किया है।",
      privacy: "आपके Saved CNR और labels सिर्फ इसी फोन में save होते हैं (कोई server tracking नहीं)।",
      open1: "⚡ Status",
      openOff: "🌐 eCourts",
      del: "Delete",
      fallbackNote: "अगर 1-Click link पर status न खुले, तो Official eCourts खोलें और CAPTCHA भरें (CNR अपने आप copy हो जाएगा)।",
      whereTitle: "❓ CNR Number कहाँ मिलेगा?",
      whereList: [
        "कोर्ट की Receipt / Summons / Order copy के ऊपर",
        "eCourts Services App या services.ecourts.gov.in पर case search करके",
        "FIR / Chargesheet / Advocate के केस papers में",
        "Format: 16 characters (State/District code + Case No. + Year)"
      ],
      altTitle: "🌐 अन्य Official Status Links",
      altLinks: [
        ["eCourts Services App", "https://play.google.com/store/apps/details?id=in.gov.ecourts.eCourtsServices"],
        ["NJDG Portal", "https://njdg.ecourts.gov.in/njdg_v3/"],
        ["Supreme Court Status", "https://main.sci.gov.in/case-status"],
        ["eCourts Main", "https://ecourts.gov.in"]
      ],
      confirmDel: "इस saved CNR को delete करना है?",
      shareText: "CNR Case Status Check (LegalDesk India): "
    },
    en: {
      title: "🔍 Instant Case Status by CNR Number",
      subtitle: "Enter 16-character CNR number (no spaces/hyphens) — e.g. MHAU010012342023",
      placeholder: "16-CHARACTER CNR NUMBER",
      labelPh: "Case Name / Label (Optional)",
      cnt: "chars",
      paste: "📋 Paste",
      clear: "✕ Clear",
      copy: "📋 Copy CNR",
      share: "📤 Share CNR",
      save: "💾 Save CNR",
      direct: "⚡ 1-Click Case Status (Free)",
      official: "🌐 Open on Official eCourts (CAPTCHA)",
      validMsg: "✅ Valid CNR format (16 characters)",
      errLen: "CNR must be exactly 16 characters (e.g. MHAU010012342023).",
      errEmpty: "Please enter a 16-character CNR number first.",
      copied: "CNR copied!",
      saved: "CNR saved!",
      saveErr: "Enter a valid 16-character CNR before saving.",
      savedTitle: "📁 My Saved CNRs",
      savedEmpty: "No CNR saved yet.",
      privacy: "Your saved CNRs and labels stay only on this phone (no server tracking).",
      open1: "⚡ Status",
      openOff: "🌐 eCourts",
      del: "Delete",
      fallbackNote: "If 1-Click link doesn't open status, use Official eCourts and enter CAPTCHA (CNR is copied automatically).",
      whereTitle: "❓ Where to find CNR Number?",
      whereList: [
        "Top of Court receipt / summons / order copy",
        "Via eCourts Services App or services.ecourts.gov.in case search",
        "In FIR / Chargesheet / Advocate case papers",
        "Format: 16 characters (State/District code + Case No. + Year)"
      ],
      altTitle: "🌐 Other Official Status Links",
      altLinks: [
        ["eCourts Services App", "https://play.google.com/store/apps/details?id=in.gov.ecourts.eCourtsServices"],
        ["NJDG Portal", "https://njdg.ecourts.gov.in/njdg_v3/"],
        ["Supreme Court Status", "https://main.sci.gov.in/case-status"],
        ["eCourts Main", "https://ecourts.gov.in"]
      ],
      confirmDel: "Delete this saved CNR?",
      shareText: "CNR Case Status Check (LegalDesk India): "
    }
  };

  var st = document.createElement('style');
  st.innerHTML = `
    .cx-row{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
    .cx-input-wrap{position:relative}
    .cx-input-wrap input{padding-right:38px;text-transform:uppercase;letter-spacing:1px}
    .cx-inner-btn{position:absolute;right:6px;top:50%;transform:translateY(-50%);background:#334155;color:#e2e8f0;border:none;border-radius:6px;padding:4px 7px;font-size:11px;font-weight:700;cursor:pointer}
    .cx-counter{display:flex;justify-content:space-between;font-size:11.5px;color:#94a3b8;margin-top:4px}
    .cx-counter.ok{color:#22c55e}
    .cx-err{color:#fca5a5;font-size:12px;margin-top:4px;min-height:16px}
    .cx-box{background:#0f172a;border:1px solid #334155;border-radius:10px;padding:11px;margin-top:10px;font-size:13px}
    .cx-saved-item{background:#0f172a;border:1px solid #334155;border-radius:9px;padding:9px;margin-top:7px;font-size:12.5px}
    .cx-saved-cnr{font-family:monospace;color:#38bdf8;font-weight:700;letter-spacing:.5px}
    .cx-mini-btn{display:inline-block;background:#1e293b;color:#e2e8f0;border:1px solid #334155;border-radius:7px;padding:5px 8px;font-size:11.5px;font-weight:700;text-decoration:none;cursor:pointer;margin:3px 4px 0 0}
    .cx-mini-btn.green{background:#16a34a;color:#fff;border-color:#16a34a}
    .cx-mini-btn.blue{background:#1d4ed8;color:#fff;border-color:#1d4ed8}
    .cx-mini-btn.red{background:#7f1d1d;color:#fecaca;border-color:#ef4444}
    .cx-alt-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:6px;margin-top:7px}
    .cx-alt-link{display:block;text-align:center;background:#1e293b;color:#e0f2fe;border:1px solid #334155;border-radius:8px;padding:8px 6px;font-size:12px;font-weight:700;text-decoration:none}
    .cx-alt-link:hover{background:#0284c7;color:#fff}
    @media(max-width:420px){.cx-row{flex-direction:column}.cx-row button{width:100%}}
  `;
  document.head.appendChild(st);

  function sanitizeCnr(v){
    return String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16);
  }

  function getSaved(){
    try {
      var arr = JSON.parse(localStorage.getItem('legaldesk_saved_cnrs') || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch(e){ return []; }
  }
  function saveSaved(arr){
    try { localStorage.setItem('legaldesk_saved_cnrs', JSON.stringify(arr.slice(0, 15))); } catch(e){}
  }

  function toast(msg){
    if(window.showToast) showToast(msg);
    else alert(msg);
  }
  function copySafe(txt, okMsg){
    if(window.copyTextSafe) copyTextSafe(txt, okMsg);
    else if(navigator.clipboard) navigator.clipboard.writeText(txt).then(function(){ toast(okMsg); });
    else alert(txt);
  }

  function showInlineError(msg){
    var el = document.getElementById('cxErr');
    if(el) el.innerText = msg || '';
  }

  function updateCounter(){
    var inp = document.getElementById('quickCnr');
    var cnt = document.getElementById('cxCounter');
    var err = document.getElementById('cxErr');
    var val = inp ? sanitizeCnr(inp.value) : '';
    if(inp && inp.value !== val) inp.value = val;
    var len = val.length;
    if(cnt){
      var lc = curLang();
      cnt.innerText = len + ' / 16 ' + T[lc].cnt;
      cnt.className = 'cx-counter' + (len === 16 ? ' ok' : '');
    }
    if(err){
      if(len === 0) err.innerText = '';
      else if(len < 16) err.innerText = '';
      else if(len === 16) err.innerText = T[curLang()].validMsg, err.style.color = '#86efac';
      else err.style.color = '#fca5a5';
    }
  }

  function validateCnr(showErr){
    var lc = curLang();
    var inp = document.getElementById('quickCnr');
    var v = inp ? sanitizeCnr(inp.value) : '';
    if(!v){
      if(showErr) showInlineError(T[lc].errEmpty);
      return '';
    }
    if(v.length !== 16){
      if(showErr) showInlineError(T[lc].errLen);
      return '';
    }
    showInlineError(T[lc].validMsg);
    var errEl = document.getElementById('cxErr');
    if(errEl) errEl.style.color = '#86efac';
    return v;
  }

  window.cxOnInput = function(){
    var inp = document.getElementById('quickCnr');
    if(inp) inp.value = sanitizeCnr(inp.value);
    var err = document.getElementById('cxErr');
    if(err) err.style.color = '#fca5a5';
    updateCounter();
  };

  window.cxPaste = function(){
    var inp = document.getElementById('quickCnr');
    if(!inp) return;
    if(navigator.clipboard && navigator.clipboard.readText){
      navigator.clipboard.readText().then(function(txt){
        inp.value = sanitizeCnr(txt);
        updateCounter();
      }).catch(function(){
        toast('Clipboard permission denied. Paste manually.');
        inp.focus();
      });
    } else {
      toast('Paste manually in CNR box.');
      inp.focus();
    }
  };

  window.cxClear = function(){
    var inp = document.getElementById('quickCnr');
    var lbl = document.getElementById('cxLabel');
    if(inp) inp.value = '';
    if(lbl) lbl.value = '';
    showInlineError('');
    updateCounter();
    if(inp) inp.focus();
  };

  window.cxCopyCnr = function(){
    var cnr = validateCnr(true);
    if(!cnr) return;
    copySafe(cnr, T[curLang()].copied);
  };

  window.cxShareCnr = function(){
    var cnr = validateCnr(true);
    if(!cnr) return;
    var lc = curLang();
    var txt = T[lc].shareText + cnr + '\nhttps://ecourtsindia.com/cnr/' + cnr;
    if(navigator.share){
      navigator.share({ title: 'LegalDesk CNR', text: txt }).catch(function(){});
    } else {
      window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
    }
  };

  window.cxOpenDirect = function(){
    var cnr = validateCnr(true);
    if(!cnr) return;
    window.open('https://ecourtsindia.com/cnr/' + cnr, '_blank');
  };

  window.cxOpenOfficial = function(){
    var cnr = validateCnr(true);
    if(!cnr) return;
    if(navigator.clipboard) navigator.clipboard.writeText(cnr).catch(function(){});
    toast(T[curLang()].copied + ' Official eCourts khol rahe hain...');
    window.open('https://services.ecourts.gov.in/ecourtindia_v6/', '_blank');
  };

  window.cxSaveCnr = function(){
    var lc = curLang();
    var cnr = validateCnr(true);
    if(!cnr){ toast(T[lc].saveErr); return; }
    var lblEl = document.getElementById('cxLabel');
    var label = (lblEl && lblEl.value ? lblEl.value : '').replace(/[<>]/g, '').trim().slice(0, 60);
    var arr = getSaved();
    // duplicate update
    var found = false;
    for(var i=0;i<arr.length;i++){
      if(arr[i].cnr === cnr){
        if(label) arr[i].label = label;
        arr[i].date = new Date().toLocaleString('en-IN');
        found = true;
        break;
      }
    }
    if(!found){
      arr.unshift({ id: Date.now(), cnr: cnr, label: label, date: new Date().toLocaleString('en-IN') });
    }
    saveSaved(arr);
    if(lblEl) lblEl.value = '';
    toast(T[lc].saved);
    renderSavedList();
  };

  window.cxDeleteSaved = function(id){
    var lc = curLang();
    if(!confirm(T[lc].confirmDel)) return;
    var arr = getSaved().filter(function(x){ return x.id !== id; });
    saveSaved(arr);
    renderSavedList();
  };

  window.cxOpenSavedDirect = function(cnr){
    cnr = sanitizeCnr(cnr);
    if(cnr.length === 16) window.open('https://ecourtsindia.com/cnr/' + cnr, '_blank');
  };
  window.cxOpenSavedOfficial = function(cnr){
    cnr = sanitizeCnr(cnr);
    if(cnr.length !== 16) return;
    if(navigator.clipboard) navigator.clipboard.writeText(cnr).catch(function(){});
    toast(T[curLang()].copied);
    window.open('https://services.ecourts.gov.in/ecourtindia_v6/', '_blank');
  };
  window.cxCopySaved = function(cnr){
    cnr = sanitizeCnr(cnr);
    if(cnr) copySafe(cnr, T[curLang()].copied);
  };

  function renderSavedList(){
    var box = document.getElementById('cxSavedList');
    if(!box) return;
    var lc = curLang();
    var arr = getSaved();
    if(!arr.length){
      box.innerHTML = '<div style="font-size:12.5px;color:#94a3b8;">' + esc(T[lc].savedEmpty) + '</div>';
      return;
    }
    var h = '';
    arr.forEach(function(x){
      h += '<div class="cx-saved-item">' +
        '<div><strong>' + esc(x.label || 'Saved Case') + '</strong> <span style="color:#94a3b8;font-size:11px;">• ' + esc(x.date || '') + '</span></div>' +
        '<div class="cx-saved-cnr" style="margin:4px 0;">' + esc(x.cnr) + '</div>' +
        '<div>' +
          '<button type="button" class="cx-mini-btn green" onclick="cxOpenSavedDirect(\'' + esc(x.cnr) + '\')">' + esc(T[lc].open1) + '</button>' +
          '<button type="button" class="cx-mini-btn blue" onclick="cxOpenSavedOfficial(\'' + esc(x.cnr) + '\')">' + esc(T[lc].openOff) + '</button>' +
          '<button type="button" class="cx-mini-btn" onclick="cxCopySaved(\'' + esc(x.cnr) + '\')">📋 Copy</button>' +
          '<button type="button" class="cx-mini-btn red" onclick="cxDeleteSaved(' + Number(x.id) + ')">' + esc(T[lc].del) + '</button>' +
        '</div>' +
      '</div>';
    });
    box.innerHTML = h;
  }

  // Backward compatibility wrappers
  window.getCnrValue = function(){ return validateCnr(false); };
  window.openCnrDirect = window.cxOpenDirect;
  window.openOfficialEcourts = window.cxOpenOfficial;

  function renderCaseTracker(){
    var panel = document.getElementById('casetrack');
    if(!panel) return;
    var lc = curLang();
    var t = T[lc];

    var altHtml = '';
    t.altLinks.forEach(function(l){
      altHtml += '<a class="cx-alt-link" target="_blank" rel="noopener noreferrer" href="' + esc(l[1]) + '">' + esc(l[0]) + ' ↗</a>';
    });

    var whereHtml = '';
    t.whereList.forEach(function(w){
      whereHtml += '<li>' + esc(w) + '</li>';
    });

    panel.innerHTML =
      '<div class="card" style="border:1px solid var(--accent);">' +
        '<h2>' + esc(t.title) + '</h2>' +
        '<p style="font-size:12px;color:var(--muted);margin-bottom:8px;">' + esc(t.subtitle) + '</p>' +

        '<div class="cx-input-wrap">' +
          '<input id="quickCnr" maxlength="16" placeholder="' + esc(t.placeholder) + '" oninput="cxOnInput()" autocomplete="off" autocapitalize="characters" spellcheck="false" />' +
          '<button type="button" class="cx-inner-btn" onclick="cxPaste()">Paste</button>' +
        '</div>' +
        '<div class="cx-counter" id="cxCounter">0 / 16 ' + esc(t.cnt) + '</div>' +
        '<div class="cx-err" id="cxErr"></div>' +

        '<label style="margin-top:6px;">' + esc(t.labelPh) + '</label>' +
        '<input id="cxLabel" maxlength="60" placeholder="' + esc(t.labelPh) + '" autocomplete="off" />' +

        '<div class="cx-row">' +
          '<button type="button" class="action green" onclick="cxOpenDirect()">' + esc(t.direct) + '</button>' +
          '<button type="button" class="action" onclick="cxOpenOfficial()">' + esc(t.official) + '</button>' +
        '</div>' +
        '<div class="cx-row">' +
          '<button type="button" class="action" style="background:#334155;" onclick="cxCopyCnr()">' + esc(t.copy) + '</button>' +
          '<button type="button" class="action" style="background:#334155;" onclick="cxShareCnr()">' + esc(t.share) + '</button>' +
          '<button type="button" class="action" style="background:#7c3aed;" onclick="cxSaveCnr()">' + esc(t.save) + '</button>' +
          '<button type="button" class="action gray" onclick="cxClear()">' + esc(t.clear) + '</button>' +
        '</div>' +
        '<p style="font-size:11.5px;color:#94a3b8;margin-top:7px;">' + esc(t.fallbackNote) + '</p>' +
      '</div>' +

      '<div class="card">' +
        '<h3>' + esc(t.savedTitle) + '</h3>' +
        '<div id="cxSavedList" style="margin-top:6px;"></div>' +
        '<p style="font-size:11.5px;color:#94a3b8;margin-top:8px;">' + esc(t.privacy) + '</p>' +
      '</div>' +

      '<div class="card">' +
        '<h3>' + esc(t.whereTitle) + '</h3>' +
        '<ul style="font-size:13px;margin:6px 0 0 18px;">' + whereHtml + '</ul>' +
        '<div style="margin-top:10px;">' +
          '<h3>' + esc(t.altTitle) + '</h3>' +
          '<div class="cx-alt-grid">' + altHtml + '</div>' +
        '</div>' +
      '</div>';

    updateCounter();
    renderSavedList();
  }

  var origShowTab = window.showTab;
  if(typeof origShowTab === 'function'){
    window.showTab = function(id, btn){
      origShowTab(id, btn);
      if(id === 'casetrack') renderCaseTracker();
    };
  }

  var origSetLang = window.setLang;
  if(typeof origSetLang === 'function'){
    window.setLang = function(l){
      origSetLang(l);
      setTimeout(function(){
        var ct = document.getElementById('casetrack');
        if(ct && ct.classList.contains('active')) renderCaseTracker();
      }, 20);
    };
  }

  function init(){
    if(document.getElementById('casetrack')) renderCaseTracker();
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();