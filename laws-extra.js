(function(){
  function esc(s){ return (window.ldEsc ? window.ldEsc(s) : String(s || '')); }
  function curLang(){ return (typeof lang !== 'undefined' && lang === 'en') ? 'en' : 'hi'; }

  var bookFilter = 'all';
  var bookSearch = '';
  var helpFilter = 'all';
  var helpSearch = '';

  var st = document.createElement('style');
  st.innerHTML = `
    .lx-search-wrap{position:relative;margin-bottom:8px}
    .lx-search-wrap input{padding-right:34px}
    .lx-clear{position:absolute;right:8px;top:50%;transform:translateY(-50%);background:#334155;color:#e2e8f0;border:none;border-radius:99px;width:24px;height:24px;font-size:12px;line-height:24px;text-align:center;cursor:pointer;display:none}
    .lx-clear.show{display:block}
    .lx-group-title{grid-column:1/-1;font-size:13.5px;font-weight:800;color:#38bdf8;margin:10px 0 2px;padding-left:2px;border-left:3px solid #38bdf8;padding-left:7px}
    .lx-book-card{background:#0f172a;border:1px solid #334155;border-radius:10px;padding:11px;font-size:13px}
    .lx-badge{display:inline-block;font-size:10.5px;padding:2px 7px;border-radius:99px;font-weight:700;margin-left:6px;vertical-align:middle}
    .lx-badge.new{background:rgba(34,197,94,.18);color:#86efac;border:1px solid #22c55e}
    .lx-badge.old{background:rgba(245,158,11,.16);color:#fde68a;border:1px solid #f59e0b}
    .lx-badge.const{background:rgba(56,189,248,.16);color:#bae6fd;border:1px solid #38bdf8}
    .lx-badge.type{background:#1e3a8a;color:#dbeafe;border:1px solid #3b82f6;margin-left:0}
    .lx-note{font-size:11px;color:#94a3b8;margin-top:5px}
    .lx-portals{margin-top:12px;padding-top:10px;border-top:1px solid #334155}
    .lx-portals h3{margin-bottom:6px}
    .lx-portals-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:6px}
    .lx-portal-btn{display:block;text-align:center;text-decoration:none;background:#1e293b;color:#e0f2fe;border:1px solid #334155;border-radius:8px;padding:8px 6px;font-size:12px;font-weight:700}
    .lx-portal-btn:hover{background:#0284c7;color:#fff}
    @media(min-width:768px){
      .lx-group-title{margin-top:14px}
    }
  `;
  document.head.appendChild(st);

  /* ================= BILINGUAL STATIC TEXT SYNC ================= */
  function syncStaticTexts(){
    var lc = curLang();
    var lawSubBtn = document.querySelector('#lawSubtabs .sub-btn[onclick*="bookPanel"]');
    var helpSubBtn = document.querySelector('#lawSubtabs .sub-btn[onclick*="helplinePanel"]');
    if(lawSubBtn) lawSubBtn.innerText = lc === 'en' ? '7 Books PDF' : '7 Books PDF';
    if(helpSubBtn) helpSubBtn.innerText = lc === 'en' ? 'Helplines & Numbers' : 'Helplines & Numbers';

    var subP = document.querySelector('#lawlib .card > p');
    if(subP) subP.innerText = lc === 'en'
      ? 'Core legal Bare Acts (Hindi / English PDF) and essential helpline numbers.'
      : '7 मुख्य कानूनी किताबें (हिंदी / English PDF) और ज़रूरी हेल्पलाइन नंबर।';

    var bookNote = document.querySelector('#bookPanel > p');
    if(bookNote) bookNote.innerText = lc === 'en'
      ? 'Tap Hindi / English PDF below to download directly. PDF files are stored in the pdfs/ folder.'
      : 'नीचे Hindi / English PDF पर टैप करके सीधे डाउनलोड करें। (PDF फाइलें pdfs/ फोल्डर में हों।)';

    var helpLbl = document.querySelector('#helplinePanel > label');
    if(helpLbl) helpLbl.innerText = lc === 'en'
      ? 'Search helpline (e.g. 1930, 181, NALSA, Cyber, Women)'
      : 'हेल्पलाइन खोजें (जैसे: 1930, 181, NALSA, Cyber, Women)';

    var helpH3 = document.querySelector('#helplinePanel > h3');
    if(helpH3) helpH3.innerText = lc === 'en'
      ? '📞 Essential Helpline Numbers (Tap to Call)'
      : '📞 ज़रूरी हेल्पलाइन नंबर (Tap to Call)';
  }

  /* ================= BOOKS TAB ================= */
  function getBookGroup(code){
    if(code === 'bns' || code === 'bnss' || code === 'bsa') return 'new';
    if(code === 'constitution') return 'const';
    return 'old';
  }

  function injectBookUI(){
    var panel = document.getElementById('bookPanel');
    var box = document.getElementById('bookList');
    if(!panel || !box || document.getElementById('lxBookChips')) return;

    var wrap = document.createElement('div');
    wrap.id = 'lxBookChips';
    wrap.innerHTML =
      '<div class="lx-search-wrap">' +
        '<input id="lxBookSearch" placeholder="Search book (BNS, IPC, Constitution...)" oninput="lxSetBookSearch(this.value)" />' +
        '<button type="button" class="lx-clear" id="lxBookClear" onclick="lxSetBookSearch(\'\')">✕</button>' +
      '</div>' +
      '<div class="chips">' +
        '<button type="button" class="chip lx-bchip active" data-f="all" onclick="lxSetBookFilter(\'all\',this)">All</button>' +
        '<button type="button" class="chip lx-bchip" data-f="new" onclick="lxSetBookFilter(\'new\',this)">New 2023</button>' +
        '<button type="button" class="chip lx-bchip" data-f="old" onclick="lxSetBookFilter(\'old\',this)">Old Laws</button>' +
        '<button type="button" class="chip lx-bchip" data-f="const" onclick="lxSetBookFilter(\'const\',this)">Constitution</button>' +
      '</div>';
    panel.insertBefore(wrap, box);

    // Important Govt Portals box
    var portals = document.createElement('div');
    portals.id = 'lxPortals';
    portals.className = 'lx-portals';
    portals.innerHTML =
      '<h3>🌐 Important Government Portals</h3>' +
      '<div class="lx-portals-grid">' +
        '<a class="lx-portal-btn" target="_blank" rel="noopener noreferrer" href="https://www.indiacode.nic.in">India Code</a>' +
        '<a class="lx-portal-btn" target="_blank" rel="noopener noreferrer" href="https://ecourts.gov.in">eCourts</a>' +
        '<a class="lx-portal-btn" target="_blank" rel="noopener noreferrer" href="https://nalsa.gov.in">NALSA (15100)</a>' +
        '<a class="lx-portal-btn" target="_blank" rel="noopener noreferrer" href="https://edaakhil.nic.in">e-Daakhil</a>' +
        '<a class="lx-portal-btn" target="_blank" rel="noopener noreferrer" href="https://cybercrime.gov.in">Cybercrime</a>' +
        '<a class="lx-portal-btn" target="_blank" rel="noopener noreferrer" href="https://lokadalat.nic.in">Lok Adalat</a>' +
      '</div>';
    panel.appendChild(portals);
  }

  window.lxSetBookSearch = function(val){
    bookSearch = (val || '').trim().toLowerCase();
    var clr = document.getElementById('lxBookClear');
    if(clr) clr.classList.toggle('show', bookSearch.length > 0);
    window.renderBooks();
  };

  window.lxSetBookFilter = function(f, btn){
    bookFilter = f;
    document.querySelectorAll('.lx-bchip').forEach(function(b){ b.classList.remove('active'); });
    if(btn) btn.classList.add('active');
    window.renderBooks();
  };

  window.renderBooks = function(){
    injectBookUI();
    var box = document.getElementById('bookList');
    if(!box || typeof LAW_BOOKS === 'undefined') return;

    var lc = curLang();
    var list = LAW_BOOKS.filter(function(b){
      var grp = getBookGroup(b.code);
      if(bookFilter !== 'all' && grp !== bookFilter) return false;
      if(bookSearch){
        var txt = (b.code + ' ' + b.hi + ' ' + b.en).toLowerCase();
        if(txt.indexOf(bookSearch) === -1) return false;
      }
      return true;
    });

    if(!list.length){
      box.innerHTML = '<div class="lx-book-card" style="grid-column:1/-1;">No matching book found.</div>';
      return;
    }

    var groups = [
      { key: 'new', title: lc === 'en' ? 'New Criminal Laws (2023)' : 'नए आपराधिक कानून (2023)' },
      { key: 'old', title: lc === 'en' ? 'Old Laws (Reference)' : 'पुराने कानून (संदर्भ हेतु)' },
      { key: 'const', title: lc === 'en' ? 'Constitution of India' : 'भारत का संविधान' }
    ];

    var h = '';
    groups.forEach(function(g){
      var items = list.filter(function(b){ return getBookGroup(b.code) === g.key; });
      if(!items.length) return;
      h += '<div class="lx-group-title">' + esc(g.title) + '</div>';
      items.forEach(function(b){
        var title = (lc === 'en') ? b.en : b.hi;
        var badgeClass = g.key === 'new' ? 'new' : (g.key === 'old' ? 'old' : 'const');
        var badgeText = g.key === 'new' ? 'New 2023' : (g.key === 'old' ? 'Old' : 'Constitution');
        var hiBtnLabel = lc === 'en' ? '📥 Hindi PDF' : '📥 हिंदी PDF';
        var enBtnLabel = lc === 'en' ? '📥 English PDF' : '📥 English PDF';
        var copyLabel = lc === 'en' ? '📋 Copy Link' : '📋 Link Copy';
        var noteTxt = lc === 'en'
          ? 'PDF not uploaded yet? Use Official Portal.'
          : 'PDF अपलोड न हो तो Official Portal खोलें।';

        h += '<div class="lx-book-card">' +
          '<div><strong>' + esc(title) + '</strong><span class="lx-badge ' + badgeClass + '">' + badgeText + '</span></div>' +
          '<div class="pdf-grid" style="margin-top:8px;">' +
            '<a class="link-btn" href="pdfs/' + esc(b.code) + '_hi.pdf" download target="_blank" rel="noopener noreferrer">' + hiBtnLabel + '</a>' +
            '<a class="link-btn" href="pdfs/' + esc(b.code) + '_en.pdf" download target="_blank" rel="noopener noreferrer">' + enBtnLabel + '</a>' +
          '</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">' +
            '<a class="link-btn" style="background:#475569;" target="_blank" rel="noopener noreferrer" href="' + esc(b.off) + '">🌐 Official Portal ↗</a>' +
            '<button type="button" class="link-btn" style="background:#334155;border:none;cursor:pointer;" onclick="lxCopyBook(\'' + esc(b.code) + '\')">' + copyLabel + '</button>' +
          '</div>' +
          '<div class="lx-note">' + noteTxt + '</div>' +
        '</div>';
      });
    });

    box.innerHTML = h;
  };

  window.lxCopyBook = function(code){
    var base = 'https://freegfpgan.github.io/legaldesk/pdfs/' + code;
    var txt = 'LegalDesk India PDF:\nHindi: ' + base + '_hi.pdf\nEnglish: ' + base + '_en.pdf';
    if(window.copyTextSafe) copyTextSafe(txt, 'Book links copied!');
    else if(navigator.clipboard) navigator.clipboard.writeText(txt).then(function(){ alert('Copied!'); });
  };

  /* ================= HELPLINES TAB ================= */
  function getHelpCatCode(num){
    num = String(num || '').trim();
    if(num === '15100') return 'legal';
    if(['112','100','101','102','108','104','1075','1078','1073','1033'].indexOf(num) !== -1) return 'emergency';
    if(['181','1091','7827170170','1098','18004198588'].indexOf(num) !== -1) return 'women';
    if(['1930','1915'].indexOf(num) !== -1) return 'cyber';
    if(['14567','14416','14555','14566','18001801104','1800110088','14434'].indexOf(num) !== -1) return 'social';
    return 'civic';
  }

  function getNumType(num){
    num = String(num || '').trim();
    if(num.indexOf('1800') === 0) return 'Toll-Free';
    if(/^[6-9]\d{9}$/.test(num)) return 'Mobile';
    if(num.length <= 5) return 'Short Code';
    return 'Helpline';
  }

  function injectHelplineUI(){
    var panel = document.getElementById('helplinePanel');
    var listBox = document.getElementById('helplineList');
    if(!panel || !listBox || document.getElementById('lxHelpChips')) return;

    var wrap = document.createElement('div');
    wrap.id = 'lxHelpChips';
    wrap.innerHTML =
      '<div class="lx-search-wrap">' +
        '<input id="lxHelpSearch" placeholder="Search helpline or number..." oninput="lxSetHelpSearch(this.value)" />' +
        '<button type="button" class="lx-clear" id="lxHelpClear" onclick="lxSetHelpSearch(\'\')">✕</button>' +
      '</div>' +
      '<div class="chips">' +
        '<button type="button" class="chip lx-hchip active" data-c="all" onclick="lxSetHelpFilter(\'all\',this)">All</button>' +
        '<button type="button" class="chip lx-hchip" data-c="emergency" onclick="lxSetHelpFilter(\'emergency\',this)">Emergency</button>' +
        '<button type="button" class="chip lx-hchip" data-c="legal" onclick="lxSetHelpFilter(\'legal\',this)">Legal Aid</button>' +
        '<button type="button" class="chip lx-hchip" data-c="women" onclick="lxSetHelpFilter(\'women\',this)">Women/Child</button>' +
        '<button type="button" class="chip lx-hchip" data-c="cyber" onclick="lxSetHelpFilter(\'cyber\',this)">Cyber/Consumer</button>' +
        '<button type="button" class="chip lx-hchip" data-c="social" onclick="lxSetHelpFilter(\'social\',this)">Social/Health</button>' +
        '<button type="button" class="chip lx-hchip" data-c="civic" onclick="lxSetHelpFilter(\'civic\',this)">Civic/Transport</button>' +
      '</div>';
    listBox.parentNode.insertBefore(wrap, listBox);

    // State note
    if(!document.getElementById('lxHelpNote')){
      var note = document.createElement('div');
      note.id = 'lxHelpNote';
      note.style.cssText = 'font-size:11.5px;color:#94a3b8;margin-top:10px;';
      listBox.parentNode.appendChild(note);
    }
  }

  window.lxSetHelpSearch = function(val){
    helpSearch = (val || '').trim().toLowerCase();
    var clr = document.getElementById('lxHelpClear');
    if(clr) clr.classList.toggle('show', helpSearch.length > 0);
    window.renderHelplines();
  };

  window.lxSetHelpFilter = function(c, btn){
    helpFilter = c;
    document.querySelectorAll('.lx-hchip').forEach(function(b){ b.classList.remove('active'); });
    if(btn) btn.classList.add('active');
    window.renderHelplines();
  };

  window.lxCopyHelpline = function(idx){
    var list = window._lxCurrentHelplines || [];
    var x = list[idx];
    if(!x) return;
    var txt = (curLang() === 'en' ? x.name_en : x.name_hi) + ' — ' + x.disp + (x.url ? '\n' + x.url : '');
    if(window.copyTextSafe) copyTextSafe(txt, 'Helpline copied!');
    else if(navigator.clipboard) navigator.clipboard.writeText(txt).then(function(){ alert('Copied!'); });
  };

  window.renderHelplines = function(){
    injectHelplineUI();
    var listBox = document.getElementById('helplineList');
    if(!listBox || typeof HELPLINES === 'undefined') return;

    var lc = curLang();
    var list = HELPLINES.filter(function(x){
      if(helpFilter !== 'all' && getHelpCatCode(x.num) !== helpFilter) return false;
      if(helpSearch){
        var s = (x.name_hi + ' ' + x.name_en + ' ' + x.cat_hi + ' ' + x.cat_en + ' ' + x.num + ' ' + x.disp + ' ' + x.desc_hi + ' ' + x.desc_en).toLowerCase();
        if(s.indexOf(helpSearch) === -1) return false;
      }
      return true;
    });

    window._lxCurrentHelplines = list;

    if(!list.length){
      listBox.innerHTML = '<div class="lx-book-card" style="grid-column:1/-1;">कोई हेल्पलाइन नहीं मिली।</div>';
      return;
    }

    var h = '';
    list.forEach(function(x, idx){
      var num = String(x.num || '').trim();
      var name = (lc === 'en') ? x.name_en : x.name_hi;
      var cat = (lc === 'en') ? x.cat_en : x.cat_hi;
      var desc = (lc === 'en') ? x.desc_en : x.desc_hi;
      var serial = idx + 1;
      var typeTag = getNumType(num);

      var callBtn = '<a class="link-btn" style="background:#16a34a;" href="tel:' + esc(num) + '">📞 Call ' + esc(x.disp) + '</a>';
      var copyBtn = '<button type="button" class="link-btn" style="background:#334155;border:none;cursor:pointer;" onclick="lxCopyHelpline(' + idx + ')">📋 Copy</button>';
      var siteBtn = x.url ? '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="' + esc(x.url) + '">🌐 Portal ↗</a>' : '';

      h += '<div class="lx-book-card">' +
           '<div><span class="lx-badge type">' + serial + '. ' + esc(cat) + '</span> <strong>' + esc(name) + '</strong><span class="lx-badge old" style="margin-left:5px;">' + esc(typeTag) + '</span></div>' +
           '<div style="color:#cbd5e1;margin:5px 0;font-size:12.5px;">' + esc(desc) + '</div>' +
           '<div style="display:flex;gap:6px;flex-wrap:wrap;">' + callBtn + copyBtn + siteBtn + '</div>' +
           '</div>';
    });
    listBox.innerHTML = h;

    var note = document.getElementById('lxHelpNote');
    if(note) note.innerText = lc === 'en'
      ? 'Note: State-specific numbers (e.g. local DLSA, Mahila Thana) may also be checked on your district portal.'
      : 'नोट: राज्य/ज़िला स्तर के नंबर (जैसे स्थानीय DLSA, महिला थाना) अपने जिला पोर्टल पर भी देख सकते हैं।';
  };

  /* ================= LANG / TAB HOOKS ================= */
  var origSetLang = window.setLang;
  if(typeof origSetLang === 'function'){
    window.setLang = function(l){
      origSetLang(l);
      setTimeout(function(){
        syncStaticTexts();
        window.renderBooks();
        window.renderHelplines();
      }, 20);
    };
  }

  var origShowTab = window.showTab;
  if(typeof origShowTab === 'function'){
    window.showTab = function(id, btn){
      origShowTab(id, btn);
      if(id === 'lawlib'){
        injectBookUI();
        injectHelplineUI();
        syncStaticTexts();
        window.renderBooks();
        window.renderHelplines();
      }
    };
  }

  function init(){
    syncStaticTexts();
    injectBookUI();
    injectHelplineUI();
    window.renderBooks();
    window.renderHelplines();
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();