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
        statusEl.innerText = '⏳ Processing ' + (i+1) + '/' + files.length + ': ' + f.name;
        var bytes = await f.arrayBuffer();
        if(f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')){
          var src = await PDFDocument.load(bytes, {ignoreEncryption:true});
          var pages = await merged.copyPages(src, src.getPageIndices());
          pages.forEach(function(p){ merged.addPage(p); });
        } else if(f.type.indexOf('image/') === 0){
          var img;
          if(f.type === 'image/png') img = await merged.embedPng(bytes);
          else img = await merged.embedJpg(bytes);
          var page = merged.addPage([595.28, 841.89]); // A4
          var scale = Math.min(560 / img.width, 790 / img.height);
          var w = img.width * scale, h = img.height * scale;
          page.drawImage(img, {
            x: (595.28 - w)/2,
            y: (841.89 - h)/2,
            width: w, height: h
          });
        }
      }

      // Page numbering
      var font = await merged.embedFont(StandardFonts.Helvetica);
      var pageList = merged.getPages();
      var total = pageList.length;
      pageList.forEach(function(pg, idx){
        pg.drawText('Page ' + (idx+1) + ' of ' + total, {
          x: 260,
          y: 18,
          size: 9,
          font: font,
          color: rgb(0.4, 0.4, 0.4)
        });
      });

      var outBytes = await merged.save();
      var blob = new Blob([outBytes], {type:'application/pdf'});
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'legaldesk-merged.pdf';
      a.click();
      statusEl.innerText = '✅ Merge ho gaya! (' + total + ' pages) Download check karein.';
    } catch(err){
      statusEl.innerText = '❌ Error: ' + err.message;
      showError('PDF Merge: ' + err.message);
    }
  }

  // ---------- Limitation Plus (Adv Point 6) ----------
  function calcCustomLimitation(){
    var dVal = document.getElementById('limDate') ? document.getElementById('limDate').value : '';
    var days = parseInt(document.getElementById('limCustomDays').value || '0', 10);
    var exclSun = document.getElementById('limExclSun') && document.getElementById('limExclSun').checked;
    var out = document.getElementById('limCustomOut');
    if(!dVal || !days || days <= 0){
      out.innerHTML = '<div class="v31-card">Trigger date aur custom days daalein.</div>';
      return;
    }
    var base = new Date(dVal);
    var count = 0, cur = new Date(base.getTime());
    while(count < days){
      cur.setDate(cur.getDate() + 1);
      if(exclSun && cur.getDay() === 0) continue; // exclude Sunday
      count++;
    }
    out.innerHTML = '<div class="v31-card"><strong>Custom Deadline: ' + cur.toLocaleDateString('en-IN') + '</strong>' +
      '<div style="font-size:12px;color:#94a3b8;">(+' + days + ' days' + (exclSun ? ', Sundays excluded' : '') + ')</div>' +
      '<a class="link-btn" style="margin-top:6px;display:inline-block;" href="#" onclick="v31ExportLimIcs(\'' + cur.toISOString().slice(0,10) + '\');return false;">📅 Add to Calendar (.ics)</a>' +
      '<div style="color:#fde68a;font-size:11.5px;margin-top:6px;">Note: Public/court holidays alag se check karein.</div></div>';
  }
  function v31ExportLimIcs(dstr){
    downloadIcs('Custom Limitation Deadline', dstr, 'LegalDesk Limitation Calculator');
  }

  // ---------- Inject Advocate Subtabs & Panels ----------
  function injectAdvocatePro(){
    var lawCard = document.querySelector('#advocate .card');
    var subtabs = document.querySelector('#advocate .subtabs');
    if(!lawCard || !subtabs) return;

    var tabs = [
      {id:'crmPanel', label:'CRM Clients', fn:'renderCrm()'},
      {id:'icsPanel', label:'Reminder .ics', fn:''},
      {id:'feePanel', label:'Court Fee Calc', fn:''},
      {id:'pdfPanel', label:'PDF Merge', fn:''},
      {id:'chamberPanel', label:'Chamber Profile', fn:'renderChamberForm()'}
    ];

    tabs.forEach(function(t){
      if(!document.getElementById('v31tab_' + t.id)){
        var b = document.createElement('button');
        b.className = 'sub-btn';
        b.id = 'v31tab_' + t.id;
        b.innerText = t.label;
        b.onclick = function(){
          document.querySelectorAll('#advocate .subpanel').forEach(function(p){ p.classList.remove('active'); });
          document.querySelectorAll('#advocate .sub-btn').forEach(function(x){ x.classList.remove('active'); });
          document.getElementById(t.id).classList.add('active');
          b.classList.add('active');
          if(t.fn) eval(t.fn);
        };
        subtabs.appendChild(b);
      }
      if(!document.getElementById(t.id)){
        var div = document.createElement('div');
        div.id = t.id;
        div.className = 'subpanel';
        if(t.id === 'crmPanel'){
          div.innerHTML =
            '<h3>Multi-Client CRM (Offline)</h3>' +
            '<div class="v31-grid2">' +
              '<div><label>Client Name</label><input id="crmName" placeholder="Client Name" /></div>' +
              '<div><label>Mobile</label><input id="crmPhone" placeholder="98XXXXXXXX" /></div>' +
            '</div>' +
            '<div class="v31-grid2">' +
              '<div><label>Opposite Party</label><input id="crmOpp" placeholder="Opposite" /></div>' +
              '<div><label>Court / Forum</label><input id="crmCourt" placeholder="Court" /></div>' +
            '</div>' +
            '<div class="v31-grid2">' +
              '<div><label>Status</label><select id="crmStatus"><option>Active</option><option>New</option><option>Closed</option></select></div>' +
              '<div><label>Next Follow-up Date</label><input type="date" id="crmNext" /></div>' +
            '</div>' +
            '<label>Notes / Stage</label><textarea id="crmNote" rows="2" placeholder="Facts, next step..."></textarea>' +
            '<button class="action" onclick="v31AddCrm()">💾 Add Client</button>' +
            '<label style="margin-top:10px;">Search Clients</label><input id="crmSearch" placeholder="Search name/court..." oninput="renderCrm()" />' +
            '<div id="crmList" style="margin-top:8px;"></div>';
        } else if(t.id === 'icsPanel'){
          div.innerHTML =
            '<h3>Hearing Reminder (.ics Calendar Export)</h3>' +
            '<label>Event Title</label><input id="icsTitle" placeholder="Hearing / Notice deadline" />' +
            '<label>Date</label><input type="date" id="icsDate" />' +
            '<label>Details</label><textarea id="icsDesc" rows="2" placeholder="Court, Case No., Notes"></textarea>' +
            '<button class="action" onclick="v31CreateIcs()">📅 Download .ics</button>';
        } else if(t.id === 'feePanel'){
          div.innerHTML =
            '<h3>Court Fee & Stamp Duty Calculator (Approx)</h3>' +
            '<label>Claim Amount (₹)</label><input type="number" id="feeAmt" placeholder="100000" />' +
            '<div class="v31-grid2">' +
              '<div><label>State</label><select id="feeState"><option value="generic">General / Other</option><option value="delhi">Delhi</option><option value="maharashtra">Maharashtra</option><option value="up">Uttar Pradesh</option></select></div>' +
              '<div><label>Case Type</label><select id="feeType"><option value="civil">Civil Suit / Recovery</option><option value="consumer">Consumer Complaint</option><option value="cheque">Cheque Bounce (138)</option></select></div>' +
            '</div>' +
            '<button class="action" onclick="v31CalcCourtFee()">Calculate</button>' +
            '<div id="feeOut" style="margin-top:8px;"></div>';
        } else if(t.id === 'pdfPanel'){
          div.innerHTML =
            '<h3>PDF Merge & Page Numbering (Client-side)</h3>' +
            '<p style="font-size:12px;color:#94a3b8;">Multiple PDFs aur Photos (JPG/PNG) select karein. Sab ek PDF me merge honge aur bottom par "Page X of Y" aa jayega.</p>' +
            '<input type="file" id="pdfFiles" multiple accept="application/pdf,image/*" />' +
            '<button class="action" onclick="v31RunPdfMerge()">📎 Merge & Download PDF</button>' +
            '<div id="pdfStatus" style="margin-top:8px;font-size:12.5px;color:#fde68a;"></div>';
        } else if(t.id === 'chamberPanel'){
          div.innerHTML =
            '<h3>Advocate Chamber Profile (Auto-fill)</h3>' +
            '<label>Advocate Name</label><input id="chName" placeholder="Adv. Name" />' +
            '<label>Bar Reg. No.</label><input id="chBar" placeholder="e.g. D/1234/2024" />' +
            '<label>Chamber Address</label><input id="chAddr" placeholder="Chamber / Office Address" />' +
            '<div class="v31-grid2">' +
              '<div><label>Mobile</label><input id="chPhone" placeholder="98XXXXXXXX" /></div>' +
              '<div><label>Default Court</label><input id="chCourt" placeholder="District Court / HC" /></div>' +
            '</div>' +
            '<button class="action green" onclick="v31SaveChamber()">💾 Save Profile</button>' +
            '<button class="action" onclick="v31ApplyChamberDraft()">⚡ Draft Tab me Auto-fill</button>';
        }
        lawCard.appendChild(div);
      }
    });

    // Enhance existing limPanel & courtPanel & draft
    var limPanel = document.getElementById('limPanel');
    if(limPanel && !document.getElementById('limCustomDays')){
      var extra = document.createElement('div');
      extra.innerHTML = '<hr style="border-color:#334155;margin:12px 0;" />' +
        '<h3>Custom Limitation (+ Holidays/Sunday Awareness)</h3>' +
        '<div class="v31-grid2">' +
          '<div><label>Custom Days</label><input type="number" id="limCustomDays" placeholder="e.g. 30 / 60 / 90" /></div>' +
          '<div style="display:flex;align-items:flex-end;padding-bottom:8px;"><label style="display:flex;gap:6px;align-items:center;"><input type="checkbox" id="limExclSun" style="width:18px;height:18px;" /> Exclude Sundays</label></div>' +
        '</div>' +
        '<button class="action" onclick="v31CalcCustomLim()">Custom Date Calculate</button>' +
        '<div id="limCustomOut" style="margin-top:6px;"></div>';
      limPanel.appendChild(extra);
    }

    var courtPanel = document.getElementById('courtPanel');
    if(courtPanel && !document.getElementById('v31ApplyChBtn')){
      var cb = document.createElement('button');
      cb.id = 'v31ApplyChBtn';
      cb.className = 'action';
      cb.innerText = '🏛️ Chamber Footer Add Karein';
      cb.onclick = applyChamberToCourtDraft;
      courtPanel.appendChild(cb);
    }

    // Case Tracker me .ics button
    var caseCard = document.querySelector('#casetrack .card');
    if(caseCard && !document.getElementById('v31CaseIcsBtn')){
      var b2 = document.createElement('button');
      b2.id = 'v31CaseIcsBtn';
      b2.className = 'action green';
      b2.style.marginTop = '6px';
      b2.innerText = '📅 Agli Sunwayi Calendar (.ics) Export';
      b2.onclick = exportCaseIcs;
      var ref = document.getElementById('ctActions') || document.getElementById('ctBriefOut');
      if(ref && ref.parentNode) ref.parentNode.insertBefore(b2, ref.nextSibling);
    }

    // Triage me Adhikar Card button
    var triageCard = document.querySelector('#triage .card');
    if(triageCard && !document.getElementById('v31AdhikarBtn')){
      var ab = document.createElement('button');
      ab.id = 'v31AdhikarBtn';
      ab.className = 'action green';
      ab.innerText = '🖼️ Adhikar Card (PNG Poster) Banayein';
      ab.onclick = openAdhikarCard;
      triageCard.appendChild(ab);
    }
  }

  // ---------- PWA & Update Checker (Tech Point 2 & 7) ----------
  var deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', function(e){
    e.preventDefault();
    deferredPrompt = e;
    var ib = document.getElementById('v31InstallBtn');
    if(ib) ib.style.display = 'inline-block';
  });

  function installPwa(){
    if(deferredPrompt){
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function(){ deferredPrompt = null; });
    } else {
      alert('Chrome menu (⋮) → "Add to Home screen / Install app" se install karein.');
    }
  }

  function checkUpdate(){
    var url = 'index.html?t=' + Date.now();
    fetch(url, {method:'GET', cache:'no-store'}).then(function(r){ return r.text(); }).then(function(txt){
      var m = txt.match(/v3\.\d+/);
      alert('Current version: ' + APP_VER + '\nServer page load OK. Agar purana dikh raha ho to browser refresh karein (clear cache).');
    }).catch(function(){
      alert('Offline ya server se connect nahi hua. Current version: ' + APP_VER);
    });
  }

  function injectVersionAndInstallUI(){
    var footer = document.querySelector('footer');
    if(footer && !document.getElementById('v31VerTag')){
      var sp = document.createElement('div');
      sp.id = 'v31VerTag';
      sp.style.cssText = 'margin-top:6px;font-size:11px;color:#94a3b8;';
      sp.innerHTML = '<span>Version: ' + APP_VER + '</span> • ' +
        '<a href="#" onclick="v31InstallPwa();return false;" style="color:#38bdf8;">📲 Install App</a> • ' +
        '<a href="#" onclick="v31CheckUpdate();return false;" style="color:#38bdf8;">🔄 Check Update</a>';
      footer.appendChild(sp);
    }
  }

  // ---------- Expose Globals ----------
  window.v31DownloadCard = v31DownloadCard;
  window.v31ShareCardText = v31ShareCardText;
  window.v31SaveChamber = saveChamberProfile;
  window.v31ApplyChamberDraft = applyChamberToDraftFields;
  window.v31AddCrm = addCrmClient;
  window.renderCrm = renderCrm;
  window.v31DeleteCrm = v31DeleteCrm;
  window.v31ExportCrmIcs = v31ExportCrmIcs;
  window.v31CreateIcs = function(){
    downloadIcs(
      document.getElementById('icsTitle').value || 'Hearing',
      document.getElementById('icsDate').value,
      document.getElementById('icsDesc').value || ''
    );
  };
  window.v31CalcCourtFee = calcCourtFee;
  window.v31RunPdfMerge = runPdfMerge;
  window.v31CalcCustomLim = calcCustomLimitation;
  window.v31ExportLimIcs = v31ExportLimIcs;
  window.v31InstallPwa = installPwa;
  window.v31CheckUpdate = checkUpdate;

  // ---------- Init ----------
  function init(){
    injectVoiceButtons();
    injectAdvocatePro();
    injectVersionAndInstallUI();
    renderChamberForm();
    if('serviceWorker' in navigator){
      navigator.serviceWorker.register('sw.js').catch(function(){});
    }
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();