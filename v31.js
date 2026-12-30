// LegalDesk India v3.1 Module
// Includes: Adhikar Card Generator, Voice Input, Advocate CRM, .ics Reminder,
// Court Fee Calc, PDF Merge+Page Numbers, Chamber Profile, Limitation Plus,
// PWA Install, Error Toast & Update Checker.
(function(){
  var APP_VER = 'v3.1-pro';

  // ---------- Styles ----------
  var st = document.createElement('style');
  st.innerHTML = `
    .v31-btn-mic{background:#334155;color:#38bdf8;border:1px solid #38bdf8;border-radius:8px;padding:5px 9px;font-size:12px;font-weight:700;cursor:pointer;margin-top:4px}
    .v31-btn-mic.rec{background:#dc2626;color:#fff;border-color:#fca5a5;animation:pulse 1s infinite}
    @keyframes pulse{0%{opacity:1}50%{opacity:.55}100%{opacity:1}}
    .v31-card{background:#0f172a;border:1px solid #334155;border-radius:9px;padding:10px;margin-bottom:8px;font-size:13px}
    .v31-grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
    .v31-badge{display:inline-block;font-size:10.5px;padding:2px 7px;border-radius:99px;background:#0369a1;color:#e0f2fe;font-weight:700}
    .v31-badge.closed{background:#475569;color:#cbd5e1}
    .v31-toast{position:fixed;left:8px;right:8px;top:8px;z-index:120;background:#7f1d1d;color:#fecaca;border:1px solid #ef4444;border-radius:9px;padding:9px 11px;font-size:12px;box-shadow:0 4px 14px rgba(0,0,0,.5);display:none}
    .v31-toast.show{display:block}
    .v31-float{position:fixed;left:12px;bottom:64px;z-index:40;background:#16a34a;color:#fff;border:none;border-radius:99px;padding:10px 13px;font-weight:800;font-size:13px;box-shadow:0 4px 14px rgba(0,0,0,.45);cursor:pointer}
    .v31-float.rec{background:#dc2626}
    .v31-modal{position:fixed;inset:0;background:rgba(0,0,0,.78);z-index:100;display:none;padding:12px;overflow-y:auto}
    .v31-modal.open{display:block}
    .v31-modal-box{background:#1e293b;border:1px solid #38bdf8;border-radius:12px;max-width:640px;margin:20px auto;padding:14px;color:#f8fafc}
    .v31-adv-panel{display:none}
    .v31-adv-panel.active{display:block}
    .v31-mic-inline{display:flex;justify-content:flex-end;margin-top:3px}
  `;
  document.head.appendChild(st);

  // ---------- Error Logging Toast (Tech Point 7) ----------
  var toast = document.createElement('div');
  toast.id = 'v31ErrorToast';
  toast.className = 'v31-toast';
  document.body.appendChild(toast);
  var toastTimer = null;
  function showError(msg){
    toast.innerText = '⚠️ App Error: ' + msg + ' (Copy karke report karein)';
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 8000);
  }
  window.addEventListener('error', function(e){ showError(e.message || 'Script error'); });
  window.addEventListener('unhandledrejection', function(e){ showError(String(e.reason || 'Promise error')); });

  // ---------- Voice Input (Citizen Point 4) ----------
  var lastField = null;
  document.addEventListener('focusin', function(e){
    var t = e.target;
    if(t && (t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && t.type !== 'date' && t.type !== 'checkbox'))) {
      lastField = t;
    }
  });

  var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  var recognition = null, isRec = false, recField = null;

  function stopVoice(){
    if(recognition){
      try { recognition.stop(); } catch(e){}
    }
    isRec = false;
    var fb = document.getElementById('v31FloatMic');
    if(fb){ fb.classList.remove('rec'); fb.innerText = '🎤 बोलें'; }
  }

  function startVoice(targetField){
    if(!SpeechRec){
      alert('Is browser me Voice Input support nahi hai. Chrome use karein.');
      return;
    }
    if(isRec){ stopVoice(); return; }
    recField = targetField || lastField;
    if(!recField){
      alert('Pehle kisi Text/Textarea box par tap karke cursor rakhein, phir mic dabayein.');
      return;
    }
    try {
      recognition = new SpeechRec();
      var curLang = (typeof lang !== 'undefined') ? lang : 'hi';
      recognition.lang = (curLang === 'en') ? 'en-IN' : 'hi-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onstart = function(){
        isRec = true;
        var fb = document.getElementById('v31FloatMic');
        if(fb){ fb.classList.add('rec'); fb.innerText = '⏹ रोकें'; }
      };
      recognition.onresult = function(ev){
        var text = ev.results[0][0].transcript;
        if(recField){
          var existing = recField.value ? recField.value + ' ' : '';
          recField.value = existing + text;
        }
      };
      recognition.onerror = function(ev){
        showError('Voice: ' + ev.error);
        stopVoice();
      };
      recognition.onend = function(){ stopVoice(); };
      recognition.start();
    } catch(err){
      showError('Mic start nahi hua: ' + err.message);
      stopVoice();
    }
  }

  function injectVoiceButtons(){
    // Inline mic for main textareas
    var ids = ['incident','inFacts','ctNote'];
    ids.forEach(function(id){
      var el = document.getElementById(id);
      if(!el || el.dataset.v31Mic) return;
      el.dataset.v31Mic = '1';
      var wrap = document.createElement('div');
      wrap.className = 'v31-mic-inline';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'v31-btn-mic';
      b.innerText = '🎤 बोलकर भरें';
      b.onclick = function(){ startVoice(el); };
      wrap.appendChild(b);
      el.parentNode.insertBefore(wrap, el.nextSibling);
    });

    // Floating mic button
    if(!document.getElementById('v31FloatMic')){
      var fb = document.createElement('button');
      fb.id = 'v31FloatMic';
      fb.className = 'v31-float';
      fb.innerText = '🎤 बोलें';
      fb.onclick = function(){ startVoice(null); };
      document.body.appendChild(fb);
    }
  }

  // ---------- Adhikar Card Generator (Citizen Point 3) ----------
  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight){
    var words = String(text || '').split(/\s+/);
    var line = '';
    for(var n=0; n<words.length; n++){
      var testLine = line ? line + ' ' + words[n] : words[n];
      if(ctx.measureText(testLine).width > maxWidth && line){
        ctx.fillText(line, x, y);
        line = words[n];
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    if(line) { ctx.fillText(line, x, y); y += lineHeight; }
    return y;
  }

  function openAdhikarCard(){
    var box = document.querySelector('#triageResult .result-box');
    if(!box){
      alert('Pehle 1. समस्या tab me koi problem select karein.');
      return;
    }
    var issueSel = document.getElementById('issueSelect');
    var key = issueSel ? issueSel.value : '';
    var d = (typeof TRIAGE_DATA !== 'undefined' && TRIAGE_DATA[key]) ? (TRIAGE_DATA[key][lang] || TRIAGE_DATA[key].en) : null;
    var title = d ? d.title : 'कानूनी जानकारी';
    var laws = d ? (d.laws || []).join(' • ') : '';
    var steps = d ? (d.steps || []) : [];
    var docs = d ? (d.docs || []) : [];

    // Draw on Canvas 900 x 1200 (High Res)
    var cv = document.createElement('canvas');
    cv.width = 900; cv.height = 1200;
    var ctx = cv.getContext('2d');

    // Background
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 900, 1200);
    // Header banner
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(0, 0, 900, 150);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 42px sans-serif';
    ctx.fillText('⚖️ LegalDesk India — Adhikar Card', 40, 68);
    ctx.font = '26px sans-serif';
    ctx.fillStyle = '#dbeafe';
    ctx.fillText('Free Citizen Legal Self-Help Card', 40, 112);

    // Title
    var y = 210;
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 36px sans-serif';
    y = wrapCanvasText(ctx, title, 40, y, 820, 46);

    // Laws badge text
    if(laws){
      ctx.fillStyle = '#e0f2fe';
      ctx.font = 'bold 24px sans-serif';
      y = wrapCanvasText(ctx, 'कानून/धारा: ' + laws, 40, y + 12, 820, 34) + 12;
    }

    // Steps
    ctx.fillStyle = '#fde68a';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('क्या करें (Step-by-Step):', 40, y + 15);
    y += 58;
    ctx.fillStyle = '#f8fafc';
    ctx.font = '25px sans-serif';
    for(var i=0; i<steps.length && i<6; i++){
      y = wrapCanvasText(ctx, (i+1) + '. ' + steps[i], 40, y, 820, 34);
      y += 8;
    }

    // Docs
    if(docs.length && y < 960){
      ctx.fillStyle = '#86efac';
      ctx.font = 'bold 26px sans-serif';
      ctx.fillText('ज़रूरी दस्तावेज़:', 40, y + 15);
      y += 48;
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '23px sans-serif';
      y = wrapCanvasText(ctx, docs.join(' | '), 40, y, 820, 32);
    }

    // Footer
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 1080, 900, 120);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('Helplines: 112 (Emergency) • 15100 (Free Legal Aid) • 1930 (Cyber)', 40, 1128);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '20px sans-serif';
    ctx.fillText('Self-help only (BCI Rule 36 Compliant) • freegfpgan.github.io/legaldesk', 40, 1168);

    var dataUrl = cv.toDataURL('image/png');

    // Modal preview
    var m = document.getElementById('v31Modal');
    if(!m){
      m = document.createElement('div');
      m.id = 'v31Modal';
      m.className = 'v31-modal';
      m.innerHTML = '<div class="v31-modal-box" id="v31ModalBox"></div>';
      m.onclick = function(e){ if(e.target === m) m.classList.remove('open'); };
      document.body.appendChild(m);
    }
    var mb = document.getElementById('v31ModalBox');
    mb.innerHTML = '<h3>📄 Adhikar Card Ready</h3>' +
      '<img src="' + dataUrl + '" style="width:100%;border-radius:8px;border:1px solid #334155;margin:8px 0;" />' +
      '<button class="action green" onclick="v31DownloadCard()">📥 Download PNG</button>' +
      '<button class="action wa" onclick="v31ShareCardText()">🟢 WhatsApp Par Bhejein</button>' +
      '<button class="action gray" onclick="document.getElementById(\'v31Modal\').classList.remove(\'open\')">Close</button>';
    window._v31CardUrl = dataUrl;
    window._v31CardText = title + '\n' + box.innerText + '\nHelpline: 15100 / 1930 / 112\nLegalDesk: https://freegfpgan.github.io/legaldesk/';
    m.classList.add('open');
  }

  function v31DownloadCard(){
    if(!window._v31CardUrl) return;
    var a = document.createElement('a');
    a.href = window._v31CardUrl;
    a.download = 'adhikar-card.png';
    a.click();
  }
  function v31ShareCardText(){
    window.open('https://wa.me/?text=' + encodeURIComponent(window._v31CardText || ''), '_blank');
  }

  // ---------- Chamber Profile Auto-fill (Adv Point 5) ----------
  function getChamber(){
    return JSON.parse(localStorage.getItem('legaldesk_chamber') || '{}');
  }
  function saveChamberProfile(){
    var p = {
      name: (document.getElementById('chName').value || '').trim(),
      bar: (document.getElementById('chBar').value || '').trim(),
      addr: (document.getElementById('chAddr').value || '').trim(),
      phone: (document.getElementById('chPhone').value || '').trim(),
      court: (document.getElementById('chCourt').value || '').trim()
    };
    localStorage.setItem('legaldesk_chamber', JSON.stringify(p));
    alert('Chamber profile save ho gaya!');
    renderChamberForm();
  }
  function renderChamberForm(){
    var p = getChamber();
    if(document.getElementById('chName')) document.getElementById('chName').value = p.name || '';
    if(document.getElementById('chBar')) document.getElementById('chBar').value = p.bar || '';
    if(document.getElementById('chAddr')) document.getElementById('chAddr').value = p.addr || '';
    if(document.getElementById('chPhone')) document.getElementById('chPhone').value = p.phone || '';
    if(document.getElementById('chCourt')) document.getElementById('chCourt').value = p.court || '';
  }
  function applyChamberToDraftFields(){
    var p = getChamber();
    if(!p.name){ alert('Pehle Chamber Profile save karein.'); return; }
    if(document.getElementById('senderName')) document.getElementById('senderName').value = p.name + (p.bar ? ' (Reg: ' + p.bar + ')' : '');
    if(document.getElementById('senderPhone')) document.getElementById('senderPhone').value = p.phone || '';
    if(document.getElementById('senderAddress')) document.getElementById('senderAddress').value = p.addr || '';
    if(document.getElementById('cvClient')) document.getElementById('cvClient').value = p.name || '';
    if(document.getElementById('cvCourt')) document.getElementById('cvCourt').value = p.court || '';
    alert('Advocate profile fields me auto-fill ho gaya!');
  }
  function applyChamberToCourtDraft(){
    var p = getChamber();
    if(!p.name) return;
    var out = document.getElementById('advDraftOutput');
    if(out && out.innerText){
      out.innerText = out.innerText + '\n\n---\nAdvocate: ' + p.name + (p.bar ? ' | Bar Reg: ' + p.bar : '') + '\n' + (p.addr || '') + ' | Mob: ' + (p.phone || '');
    }
  }

  // ---------- .ics Calendar Export (Adv Point 1) ----------
  function downloadIcs(title, dateStr, details){
    if(!dateStr){ alert('Date select karein.'); return; }
    var d = dateStr.replace(/-/g, '');
    var ics = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//LegalDesk India//EN\r\nBEGIN:VEVENT\r\n' +
      'UID:' + Date.now() + '@legaldesk\r\n' +
      'DTSTAMP:' + d + 'T090000Z\r\n' +
      'DTSTART;VALUE=DATE:' + d + '\r\n' +
      'DTEND;VALUE=DATE:' + d + '\r\n' +
      'SUMMARY:' + (title || 'Court Hearing / Deadline') + '\r\n' +
      'DESCRIPTION:' + (details || 'LegalDesk India Reminder').replace(/\n/g, '\\n') + '\r\n' +
      'END:VEVENT\r\nEND:VCALENDAR';
    var blob = new Blob([ics], {type:'text/calendar'});
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'legaldesk-reminder.ics';
    a.click();
  }

  function exportCaseIcs(){
    var t = document.getElementById('ctNo') ? document.getElementById('ctNo').value : '';
    var c = document.getElementById('ctCourt') ? document.getElementById('ctCourt').value : '';
    var n = document.getElementById('ctNext') ? document.getElementById('ctNext').value : '';
    var adv = document.getElementById('ctAdv') ? document.getElementById('ctAdv').value : '';
    downloadIcs('Hearing: ' + (t || 'Case'), n, 'Court: ' + c + '\nCase: ' + t + '\nAdvocate: ' + adv);
  }

  // ---------- Multi-Client CRM (Adv Point 2) ----------
  function getCrm(){
    return JSON.parse(localStorage.getItem('legaldesk_crm') || '[]');
  }
  function saveCrm(arr){
    localStorage.setItem('legaldesk_crm', JSON.stringify(arr.slice(0, 200)));
  }
  function addCrmClient(){
    var name = (document.getElementById('crmName').value || '').trim();
    if(!name){ alert('Client Name likhein.'); return; }
    var arr = getCrm();
    arr.unshift({
      id: Date.now(),
      name: name,
      phone: (document.getElementById('crmPhone').value || '').trim(),
      opp: (document.getElementById('crmOpp').value || '').trim(),
      court: (document.getElementById('crmCourt').value || '').trim(),
      status: document.getElementById('crmStatus').value,
      next: document.getElementById('crmNext').value,
      note: (document.getElementById('crmNote').value || '').trim()
    });
    saveCrm(arr);
    document.getElementById('crmName').value = '';
    document.getElementById('crmPhone').value = '';
    document.getElementById('crmOpp').value = '';
    document.getElementById('crmCourt').value = '';
    document.getElementById('crmNote').value = '';
    renderCrm();
  }
  function renderCrm(){
    var box = document.getElementById('crmList');
    if(!box) return;
    var q = (document.getElementById('crmSearch') ? document.getElementById('crmSearch').value : '').trim().toLowerCase();
    var arr = getCrm().filter(function(c){
      if(!q) return true;
      return (c.name+' '+c.phone+' '+c.opp+' '+c.court+' '+c.note).toLowerCase().indexOf(q) !== -1;
    });
    if(!arr.length){
      box.innerHTML = '<div class="v31-card">Koi client save nahi hai.</div>';
      return;
    }
    var h = '';
    arr.forEach(function(c){
      var cls = c.status === 'Closed' ? 'v31-badge closed' : 'v31-badge';
      h += '<div class="v31-card"><div><span class="'+cls+'">'+c.status+'</span> <strong>'+c.name+'</strong></div>' +
        '<div style="color:#cbd5e1;font-size:12.5px;margin-top:4px;">Opp: '+(c.opp||'—')+' | Court: '+(c.court||'—')+'</div>' +
        '<div style="color:#cbd5e1;font-size:12.5px;">Mob: '+(c.phone||'—')+' | Next: '+(c.next||'—')+'</div>' +
        '<div style="color:#94a3b8;font-size:12px;margin-top:4px;">'+(c.note||'')+'</div>' +
        '<div style="margin-top:6px;">' +
        (c.next ? '<a class="link-btn" href="#" onclick="v31ExportCrmIcs('+c.id+');return false;">📅 .ics</a>' : '') +
        '<a class="link-btn" style="background:#475569;" href="#" onclick="v31DeleteCrm('+c.id+');return false;">Delete</a>' +
        '</div></div>';
    });
    box.innerHTML = h;
  }
  function v31DeleteCrm(id){
    var arr = getCrm().filter(function(c){ return c.id !== id; });
    saveCrm(arr);
    renderCrm();
  }
  function v31ExportCrmIcs(id){
    var c = getCrm().filter(function(x){ return x.id === id; })[0];
    if(c) downloadIcs('Hearing: ' + c.name, c.next, 'Client: '+c.name+'\nOpp: '+c.opp+'\nCourt: '+c.court);
  }

  // ---------- Court Fee & Stamp Duty Calculator (Adv Point 3) ----------
  function calcCourtFee(){
    var amt = parseFloat(document.getElementById('feeAmt').value || '0');
    var state = document.getElementById('feeState').value;
    var type = document.getElementById('feeType').value;
    var out = document.getElementById('feeOut');
    if(!amt || amt <= 0){ out.innerHTML = '<div class="v31-card">Sahi claim amount daalein.</div>'; return; }

    // Approximate rule-of-thumb slabs (with clear disclaimer)
    var rate = 0.075; // 7.5%
    var minFee = 100, maxFee = 150000;
    if(state === 'delhi'){ rate = 0.075; minFee = 200; maxFee = 200000; }
    else if(state === 'maharashtra'){ rate = 0.06; minFee = 200; maxFee = 300000; }
    else if(state === 'up'){ rate = 0.075; minFee = 100; maxFee = 150000; }

    if(type === 'consumer' || type === 'cheque'){ rate = 0; minFee = 0; maxFee = 0; }

    var fee = Math.min(maxFee, Math.max(minFee, Math.round(amt * rate)));
    var stamp = Math.round(amt * 0.001); // nominal 0.1% approx (state dependent)
    out.innerHTML = '<div class="v31-card"><strong>Approx Court Fee: ₹' + fee.toLocaleString('en-IN') + '</strong>' +
      '<div>Nominal Stamp/Paper est.: ₹' + stamp.toLocaleString('en-IN') + '</div>' +
      '<div style="color:#fde68a;font-size:12px;margin-top:6px;">Note: Yeh sirf approximate calculation hai; actual state slab, court type aur exemptions local rules se verify karein.</div></div>';
  }

  // ---------- PDF Merge & Page Numbering (Adv Point 4) ----------
  function loadPdfLib(cb){
    if(window.PDFLib){ cb(); return; }
    var s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js';
    s.onload = function(){ cb(); };
    s.onerror = function(){ showError('PDF library load nahi hui (internet check karein).'); };
    document.head.appendChild(s);
  }

  function runPdfMerge(){
    var inp = document.getElementById('pdfFiles');
    var status = document.getElementById('pdfStatus');
    if(!inp || !inp.files || !inp.files.length){
      alert('Kam se kam 2 PDF/Photo files select karein.');
      return;
    }
    status.innerText = '⏳ PDF library load ho rahi hai...';
    loadPdfLib(function(){
      mergeFiles(inp.files, status);
    });
  }

  async function mergeFiles(files, statusEl){
    try {
      var PDFDocument = window.PDFLib.PDFDocument;
      var rgb = window.PDFLib.rgb;
      var StandardFonts = window.PDFLib.StandardFonts;
      var merged = await PDFDocument.create();

      for(var i=0; i<files.length; i++){
        var f = files[i];
        statusEl.innerText = '⏳ Processing ' + (i+1) + '/' + files.length + ': ' + 