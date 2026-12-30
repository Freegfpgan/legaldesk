// LegalDesk India v3.2 Polish Module
(function(){
  var CFG = {
    waNumber: '', // apna WhatsApp number daal sakte ho (e.g. '9198XXXXXXXX')
    issuesUrl: 'https://github.com/Freegfpgan/legaldesk/issues'
  };

  // 1. Style + Print Fix + Font Size
  var st = document.createElement('style');
  st.innerHTML =
    '.v32-bar{display:flex;gap:6px;justify-content:center;align-items:center;margin-top:8px;flex-wrap:wrap}' +
    '.v32-btn{background:#1e293b;color:#38bdf8;border:1px solid #334155;border-radius:8px;padding:5px 9px;font-size:12px;font-weight:700;cursor:pointer}' +
    '.v32-btn.red{color:#fca5a5;border-color:#7f1d1d;background:#2a1215}' +
    '@media print{' +
      'body *{visibility:hidden!important}' +
      '#draftOutput,#advDraftOutput,#intakeOutput,#ctBriefOut{visibility:visible!important;position:absolute!important;left:0!important;top:0!important;width:100%!important;max-height:none!important;overflow:visible!important;background:#fff!important;color:#000!important;border:none!important;font-size:13px!important;padding:10px!important}' +
    '}';
  document.head.appendChild(st);

  // 2. SEO / OG / Favicon fallback
  function ensureMeta(){
    if(!document.querySelector('link[rel="icon"]')){
      var fav = document.createElement('link');
      fav.rel = 'icon'; fav.href = 'icon.svg'; fav.type = 'image/svg+xml';
      document.head.appendChild(fav);
    }
    if(!document.querySelector('meta[name="description"]')){
      var md = document.createElement('meta');
      md.name = 'description';
      md.content = 'LegalDesk India - Free Citizen Legal Self-Help & Advocate Practice Desk (Triage, Drafts, Case Tracker, Helplines, BNS/BNSS Section Mapper).';
      document.head.appendChild(md);
    }
    if(!document.querySelector('meta[property="og:title"]')){
      var og = document.createElement('meta');
      og.setAttribute('property', 'og:title');
      og.content = 'LegalDesk India - Free Legal Self-Help & Advocate Desk';
      document.head.appendChild(og);
    }
  }

  // 3. Remove broken SMS CNR button
  function fixCnrBlock(){
    var smsBtn = document.querySelector('button[onclick="smsCnr()"]');
    if(smsBtn && smsBtn.parentNode) smsBtn.parentNode.removeChild(smsBtn);
    if(window.smsCnr){ window.smsCnr = function(){ alert('SMS service अस्थायी रूप से बंद है; कृपया Official eCourts या 1-Click बटन use करें।'); }; }
  }

  // 4. Fix 7 Books PDF links (Official portals instead of 404 pdfs/)
  window.renderBooks = function(){
    var box = document.getElementById('bookList');
    if(!box || typeof LAW_BOOKS === 'undefined') return;
    var h = '';
    LAW_BOOKS.forEach(function(b){
      var title = (typeof lang !== 'undefined' && lang === 'en') ? b.en : b.hi;
      var searchUrl = 'https://www.indiacode.nic.in/handle/123456789/1362/simple-search?query=' + encodeURIComponent(b.en);
      if(b.code === 'constitution'){
        searchUrl = 'https://legislative.gov.in/constitution-of-india/';
      }
      h += '<div class="diary-item"><strong>' + title + '</strong>' +
        '<div class="pdf-grid">' +
        '<a class="link-btn" target="_blank" href="' + searchUrl + '">📥 Official PDF / Page (HI/EN)</a>' +
        '<a class="link-btn" style="background:#475569;" target="_blank" href="' + b.off + '">🌐 Official Portal ↗</a>' +
        '</div>' +
        '<div style="font-size:11px;color:#94a3b8;margin-top:4px;">India Code / Legislative Dept से मुफ्त PDF मिलेगी।</div></div>';
    });
    box.innerHTML = h;
  };

  // 5. Form Auto-save + Restore
  var AUTOSAVE_IDS = ['senderName','senderPhone','senderAddress','oppName','oppAddress','ctNo','ctType','ctCourt','ctVaadi','ctPrativadi','ctAdv'];
  function saveField(el){
    if(!el || !el.id || !el.id.match(/^(sender|opp|ct[A-Z])/)) return;
    var obj = JSON.parse(localStorage.getItem('ld_v32_fields') || '{}');
    obj[el.id] = el.value;
    localStorage.setItem('ld_v32_fields', JSON.stringify(obj));
  }
  function restoreFields(){
    var obj = JSON.parse(localStorage.getItem('ld_v32_fields') || '{}');
    AUTOSAVE_IDS.forEach(function(id){
      var el = document.getElementById(id);
      if(el && !el.value && obj[id]) el.value = obj[id];
    });
  }
  document.addEventListener('input', function(e){
    if(e.target && e.target.id) saveField(e.target);
  });

  // 6. Font Size Toggle + Clear Data + Utility Bar
  var FONT_KEY = 'ld_v32_font';
  function applyFont(px){
    var size = px || parseInt(localStorage.getItem(FONT_KEY) || '16', 10);
    document.documentElement.style.fontSize = size + 'px';
    localStorage.setItem(FONT_KEY, String(size));
  }
  function changeFont(delta){
    var cur = parseInt(localStorage.getItem(FONT_KEY) || '16', 10);
    var next = Math.min(20, Math.max(14, cur + delta));
    applyFont(next);
  }
  function clearAllData(){
    if(!confirm('Kya aap Diary, Case details, CRM aur autosave data sab clear karna chahte hain?')) return;
    ['legaldesk_diary','legaldesk_case','ld_crm','ld_chamber','ld_v32_fields'].forEach(function(k){
      localStorage.removeItem(k);
    });
    alert('Saara local data clear ho gaya!');
    location.reload();
  }

  function injectUtilityBar(){
    var footer = document.querySelector('footer');
    if(!footer || document.getElementById('v32Bar')) return;
    var bar = document.createElement('div');
    bar.id = 'v32Bar';
    bar.className = 'v32-bar';
    bar.innerHTML =
      '<button class="v32-btn" onclick="v32Font(1)">A+</button>' +
      '<button class="v32-btn" onclick="v32Font(-1)">A-</button>' +
      '<button class="v32-btn" onclick="v32FontReset()">A0</button>' +
      '<button class="v32-btn red" onclick="v32ClearData()">🗑️ Clear My Data</button>';
    footer.appendChild(bar);
  }

  // 7. Language Sync for v3/v31/v32 buttons & About Feedback
  var MAP = [
    ['CRM Clients','CRM Clients'],
    ['Reminder .ics','Reminder .ics'],
    ['Court Fee','Court Fee Calc'],
    ['PDF Merge','PDF Merge'],
    ['Chamber Profile','Chamber Profile'],
    ['अधिकार व शब्दकोश','Rights & Dictionary'],
    ['Rights & Dictionary','अधिकार व शब्दकोश'],
    ['🖼️ Adhikar Card (PNG) Banayein','🖼️ Generate Adhikar Card (PNG)'],
    ['🖼️ Generate Adhikar Card (PNG)','🖼️ Adhikar Card (PNG) Banayein'],
    ['🎤 बोलें','🎤 Speak'],
    ['🎤 Speak','🎤 बोलें'],
    ['🔊 सुनो','🔊 Listen'],
    ['🔊 Listen','🔊 सुनो']
  ];

  function syncLangUI(){
    var isEn = (typeof lang !== 'undefined' && lang === 'en');
    // Subtabs & v31 buttons
    document.querySelectorAll('.sub-btn').forEach(function(b){
      var t = b.innerText.trim();
      if(isEn){
        if(t === 'अधिकार व शब्दकोश') b.innerText = 'Rights & Dictionary';
        if(t === 'हेल्पलाइन व मुफ्त सहायता' || t === 'Helplines & Free Aid') b.innerText = 'Helplines & Free Aid';
      } else {
        if(t === 'Rights & Dictionary') b.innerText = 'अधिकार व शब्दकोश';
        if(t === 'Helplines & Free Aid') b.innerText = 'Helplines & मुफ्त सहायता';
      }
    });
    var adBtn = document.getElementById('v31AdBtn');
    if(adBtn) adBtn.innerText = isEn ? '🖼️ Generate Adhikar Card (PNG Poster)' : '🖼️ Adhikar Card (PNG Poster) Banayein';
    var fab = document.getElementById('v31Fab');
    if(fab && !fab.classList.contains('rec')) fab.innerText = isEn ? '🎤 Speak' : '🎤 बोलें';
    var spk = document.getElementById('v3SpeakBtn');
    if(spk && spk.innerText.indexOf('⏹') === -1) spk.innerText = isEn ? '🔊 Listen' : '🔊 सुनो';
    renderBooks();
  }

  // Wrap setLang / toggleLang
  var origSetLang = window.setLang;
  if(typeof origSetLang === 'function'){
    window.setLang = function(l){
      origSetLang(l);
      setTimeout(function(){ syncLangUI(); fixCnrBlock(); }, 50);
    };
  }

  // Wrap About modal to add Feedback section
  var origOpenModal = window.v3OpenModal;
  if(typeof origOpenModal === 'function'){
    window.v3OpenModal = function(type){
      origOpenModal(type);
      if(type === 'about'){
        var box = document.getElementById('v3ModalBox');
        if(box && !document.getElementById('v32Feedback')){
          var fb = document.createElement('div');
          fb.id = 'v32Feedback';
          fb.style.cssText = 'margin-top:10px;padding-top:8px;border-top:1px solid #334155;font-size:12.5px;';
          fb.innerHTML = '<strong>Feedback / Bug Report:</strong><br/>' +
            '<a class="link-btn" style="margin-top:5px;display:inline-block;" target="_blank" href="' + CFG.issuesUrl + '">🐞 GitHub Issues ↗</a>' +
            (CFG.waNumber ? '<a class="link-btn" style="background:#25D366;color:#000;margin-top:5px;display:inline-block;" target="_blank" href="https://wa.me/' + CFG.waNumber + '">💬 WhatsApp</a>' : '') +
            '<div style="color:#94a3b8;margin-top:5px;">Feature request ya galti mile to batayein.</div>';
          box.appendChild(fb);
        }
      }
    };
  }

  // Expose global handlers
  window.v32Font = changeFont;
  window.v32FontReset = function(){ applyFont(16); };
  window.v32ClearData = clearAllData;

  // Init
  function init(){
    applyFont();
    ensureMeta();
    fixCnrBlock();
    renderBooks();
    restoreFields();
    injectUtilityBar();
    syncLangUI();
    setTimeout(function(){ fixCnrBlock(); restoreFields(); injectUtilityBar(); }, 600);
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();