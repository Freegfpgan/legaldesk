(function(){
  // 1. PWA Install
  var deferredInstall = null;
  window.addEventListener('beforeinstallprompt', function(e){
    e.preventDefault();
    deferredInstall = e;
    var b = document.getElementById('installBtn');
    if(b) b.style.display = 'inline-block';
  });

  window.installApp = function(){
    if(deferredInstall){
      deferredInstall.prompt();
      deferredInstall.userChoice.then(function(){ deferredInstall = null; });
    } else {
  showToast('Browser menu (⋮) → Add to Home screen / Install app');
    }
  };

  // 2. Toast Notification
  window.showToast = function(msg){
    var t = document.getElementById('ldToast');
    if(!t){
      t = document.createElement('div');
      t.id = 'ldToast';
      t.className = 'ld-toast';
      document.body.appendChild(t);
    }
    t.innerText = msg;
    t.classList.add('show');
    clearTimeout(window._ldToastTimer);
    window._ldToastTimer = setTimeout(function(){ t.classList.remove('show'); }, 2200);
  };

  // 3. Quick Pick Chip
  window.quickPick = function(val){
    var s = document.getElementById('issueSelect');
    if(!s) return;
    s.value = val;
    if(typeof renderTriage === 'function') renderTriage();
    s.scrollIntoView({behavior:'smooth', block:'center'});
  };

  // 4. Safe Copy (Clipboard + Fallback)
  window.copyTextSafe = function(txt, okMsg){
    if(!txt) return;
    if(navigator.clipboard && window.isSecureContext){
      navigator.clipboard.writeText(txt).then(function(){
        showToast(okMsg || 'Copied!');
      }).catch(function(){
        fallbackCopy(txt, okMsg);
      });
    } else {
      fallbackCopy(txt, okMsg);
    }
  };

  function fallbackCopy(txt, okMsg){
    var ta = document.createElement('textarea');
    ta.value = txt;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(okMsg || 'Copied!');
    } catch(e){
      alert('Copy failed, select manually.');
    }
    document.body.removeChild(ta);
  }

  // Override Copy/Save functions from app.js to use Toast + Safe Copy
  window.copyDraft = function(){
    var out = document.getElementById('draftOutput');
    if(out) copyTextSafe(out.innerText, 'Draft copied!');
  };

  window.copyCrmBrief = function(id){
    var arr = JSON.parse(localStorage.getItem('legaldesk_crm') || '[]');
    var c = arr.filter(function(x){ return x.id === id; })[0];
    if(!c) return;
    var txt = (typeof buildCrmBrief === 'function') ? buildCrmBrief(c) : c.name;
    copyTextSafe(txt, 'Case Brief copied!');
  };

  window.saveToDiaryText = function(txt){
    if(!txt) return;
    var diary = JSON.parse(localStorage.getItem('legaldesk_diary') || '[]');
    diary.unshift({ date: new Date().toLocaleString('en-IN'), text: txt });
    localStorage.setItem('legaldesk_diary', JSON.stringify(diary.slice(0, 25)));
    showToast('Saved to Diary!');
    if(typeof renderDiary === 'function') renderDiary();
  };

  // 5. Draft Form Auto-Save
  var draftFields = ['senderName','senderPhone','senderAddress','oppName','amount','oppAddress','incident'];

  function saveDraftField(el){
    if(!el || !el.id || draftFields.indexOf(el.id) === -1) return;
    var obj = JSON.parse(localStorage.getItem('ld_draft_cache') || '{}');
    obj[el.id] = el.value;
    localStorage.setItem('ld_draft_cache', JSON.stringify(obj));
  }

  function restoreDraftFields(){
    var obj = JSON.parse(localStorage.getItem('ld_draft_cache') || '{}');
    draftFields.forEach(function(id){
      var el = document.getElementById(id);
      if(el && !el.value && obj[id]) el.value = obj[id];
    });
  }

  document.addEventListener('input', function(e){
    if(e.target) saveDraftField(e.target);
  });

  // 6. Value-based Language Mapping (safe even if dropdown order changes)
  window.toggleLang = function(){
    var next = (typeof lang !== 'undefined' && lang === 'hi') ? 'en' : 'hi';
    if(typeof setLang === 'function') setLang(next);

    var mapByVal = next === 'hi'
      ? { salary:'वेतन / नौकरी के पैसे', fir:'पुलिस FIR मना कर रही', rent:'किराया / डिपॉजिट', consumer:'उपभोक्ता शिकायत', cheque:'चेक बाउंस', cyber:'साइबर क्राइम / धोखाधड़ी', property:'प्रॉपर्टी / बिल्डर डिले', women:'महिला सुरक्षा / घरेलू हिंसा', traffic:'ट्रैफिक चालान / RTO', pf:'PF / EPFO पैसे नहीं निकले', maintenance:'परिवार / भरण-पोषण (BNSS 144)', bail:'गिरफ्तारी / जमानत अधिकार', loan_app:'लोन ऐप / रिकवरी धमकी', insurance:'इंश्योरेंस क्लेम रिजेक्ट', rti:'RTI - जानकारी नहीं मिली' }
      : { salary:'Salary / Job Dues', fir:'Police FIR Refusal', rent:'Rent / Deposit', consumer:'Consumer Complaint', cheque:'Cheque Bounce', cyber:'Cyber Crime / Fraud', property:'Property / Builder Delay', women:'Women Safety / DV', traffic:'Traffic Challan / RTO', pf:'PF / EPFO Withdrawal', maintenance:'Family / Maintenance (BNSS 144)', bail:'Arrest / Bail / Custody Rights', loan_app:'Loan App / Recovery Harassment', insurance:'Insurance Claim Reject', rti:'RTI - Info Not Provided' };

    var iss = document.getElementById('issueSelect');
    if(iss){
      for(var i=0; i<iss.options.length; i++){
        var val = iss.options[i].value;
        if(mapByVal[val]) iss.options[i].text = mapByVal[val];
      }
    }
    var st = document.getElementById('jsStatus');
    if(st) st.innerText = '✅ App Ready v2.0 (' + next.toUpperCase() + ')';
  };

  // Restore saved draft fields on load
  document.addEventListener('DOMContentLoaded', function(){ setTimeout(restoreDraftFields, 250); });
  if(document.readyState !== 'loading') setTimeout(restoreDraftFields, 250);
})();