// LegalDesk India v3.0 Add-on Module (Audio, Rights, Backup, Quick Bar, Triage Actions)
(function(){
  var style = document.createElement('style');
  style.innerHTML = `
    .v3-float{position:fixed;right:12px;bottom:64px;z-index:40;background:#0284c7;color:#fff;border:none;border-radius:99px;padding:10px 14px;font-weight:800;font-size:13px;box-shadow:0 4px 14px rgba(0,0,0,.45);cursor:pointer}
    .v3-float.stop{background:#dc2626}
    .v3-triage-actions{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:10px}
    .v3-quickbar{position:sticky;bottom:0;z-index:30;background:#0b1220;border-top:1px solid #334155;display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:7px 8px;margin-top:12px}
    .v3-quickbar a{display:block;text-align:center;text-decoration:none;background:#1e293b;color:#e2e8f0;border:1px solid #334155;border-radius:8px;padding:7px 2px;font-size:11.5px;font-weight:700}
    .v3-quickbar a:hover{background:#0284c7;color:#fff}
    .v3-modal{position:fixed;inset:0;background:rgba(0,0,0,.72);z-index:80;display:none;padding:14px;overflow-y:auto}
    .v3-modal.open{display:block}
    .v3-modal-box{background:#1e293b;border:1px solid #38bdf8;border-radius:12px;max-width:620px;margin:30px auto;padding:14px;color:#f8fafc}
    .v3-modal-box h3{color:#38bdf8;margin-bottom:8px}
    .v3-modal-box textarea{width:100%;min-height:110px;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:8px;padding:8px;font-family:monospace;font-size:12px;margin-top:6px}
    .v3-right-card{background:#0f172a;border:1px solid #334155;border-radius:9px;padding:10px;margin-bottom:8px}
    .v3-right-card .tag{display:inline-block;font-size:10.5px;padding:2px 7px;border-radius:99px;background:#0369a1;color:#e0f2fe;margin-right:6px;font-weight:700}
  `;
  document.head.appendChild(style);

  var RIGHTS = [
    {t:"Article 21",hi:"जीवन और व्यक्तिगत स्वतंत्रता का अधिकार—बिना उचित प्रक्रिया कोई इसे छीन नहीं सकता।",en:"Right to life and personal liberty—cannot be deprived except by due procedure."},
    {t:"Article 22",hi:"गिरफ्तार व्यक्ति को 24 घंटे में Magistrate के सामने पेश करना और वकील से मिलने का अधिकार।",en:"Arrested person must be produced before Magistrate within 24 hrs and can consult a lawyer."},
    {t:"BNSS 35/47",hi:"गिरफ्तारी के आधार बताना और परिवार/मित्र को सूचित करने का अधिकार।",en:"Right to be informed of arrest grounds and to inform a relative/friend."},
    {t:"BNSS 43(5)",hi:"महिला को सूर्यास्त के बाद और सूर्योदय से पहले विशेष अनुमति के बिना गिरफ्तार नहीं किया जा सकता।",en:"Woman cannot be arrested after sunset and before sunrise without special permission."},
    {t:"BNSS 173",hi:"Zero FIR और निशुल्क FIR कॉपी पाने का अधिकार।",en:"Right to Zero FIR at any police station and free copy of FIR."},
    {t:"BNSS 23",hi:"गिरफ्तार महिला की तलाशी केवल महिला अधिकारी द्वारा ही हो सकती है।",en:"Search of an arrested woman must be conducted by a woman officer."},
    {t:"Article 39A / NALSA",hi:"मुफ्त कानूनी सहायता (15100)—गरीब और वंचितों को मुफ्त वकील का अधिकार।",en:"Free legal aid (15100) for poor/eligible citizens."},
    {t:"RTI Act 2005",hi:"सरकारी विभागों से जानकारी मांगने का अधिकार (30 दिन में जवाब)।",en:"Right to seek information from public authorities (reply in 30 days)."},
    {t:"Consumer Act 2019",hi:"खराब सामान/सेवा पर शिकायत और मुआवजे का अधिकार (e-Daakhil)।",en:"Right to complain/claim compensation for defective goods/services (e-Daakhil)."},
    {t:"Cyber / IT Act + 1930",hi:"ऑनलाइन फ्रॉड पर Golden Hour (24–48 hrs) में बैंक फ्रीज और शिकायत का अधिकार।",en:"Right to report cyber financial fraud within golden hours for bank freeze."},
    {t:"Domestic Violence Act 2005",hi:"महिला को संरक्षण आदेश और घर में रहने (निवास) का अधिकार।",en:"Right of a woman to protection order and residence in shared household."},
    {t:"POSH Act 2013",hi:"कार्यस्थल पर यौन उत्पीड़न से सुरक्षा और Internal Committee (IC) में शिकायत का अधिकार।",en:"Protection against workplace sexual harassment and complaint to IC."},
    {t:"Article 19",hi:"बोलने, सभा करने और घूमने की स्वतंत्रता (उचित प्रतिबंधों के अधीन)।",en:"Freedom of speech, assembly and movement subject to reasonable restrictions."},
    {t:"Article 32 & 226",hi:"मूल अधिकारों के उल्लंघन पर Supreme Court/High Court जाने का अधिकार।",en:"Right to approach Supreme Court/High Court for fundamental rights violation."},
    {t:"Article 20(3)",hi:"आत्म-दोषारोपण से सुरक्षा—किसी आरोपी को खुद के खिलाफ गवाही देने पर मजबूर नहीं किया जा सकता।",en:"Protection against self-incrimination—no compulsion to be witness against oneself."}
  ];

  var DICT = [
    {w:"FIR / Zero FIR",hi:"प्रथम सूचना रिपोर्ट; किसी भी थाने में दर्ज हो सकती है।",en:"First Information Report; can be lodged at any police station."},
    {w:"CNR Number",hi:"16 अक्षरों का केस नंबर जो eCourts पर status दिखाता है।",en:"16-character case number for eCourts status."},
    {w:"Bail / Anticipatory Bail",hi:"जमानत / गिरफ्तारी से पहले अग्रिम जमानत।",en:"Bail / pre-arrest bail."},
    {w:"Vakalatnama",hi:"वकील को केस लड़ने का लिखित अधिकार पत्र।",en:"Written authority given to an advocate to act in a case."},
    {w:"Affidavit",hi:"कोर्ट में दिया गया शपथ पत्र।",en:"Sworn written statement filed in court."},
    {w:"Plaint",hi:"दीवानी मुकदमे में दायर वादपत्र।",en:"Plaint filed in a civil suit."},
    {w:"Written Statement",hi:"प्रतिवादी का लिखित जवाब।",en:"Defendant's written reply."},
    {w:"Summons",hi:"कोर्ट में उपस्थित होने का आधिकारिक नोटिस।",en:"Official court notice to appear."},
    {w:"Warrant",hi:"गिरफ्तारी या तलाशी का आदेश।",en:"Order of arrest or search."},
    {w:"Adjournment",hi:"सुनवाई की अगली तारीख बढ़ाना।",en:"Postponement of hearing."},
    {w:"Cross-Examination",hi:"दूसरे पक्ष के गवाह से जिरह/सवाल-जवाब।",en:"Questioning opposite party's witness."},
    {w:"Chargesheet",hi:"जांच के बाद कोर्ट में दायर आरोप पत्र।",en:"Final police report filed in court after investigation."},
    {w:"Cognizable Offence",hi:"ऐसा अपराध जिसमें पुलिस बिना वारंट गिरफ्तार कर सकती है।",en:"Offence where police can arrest without warrant."},
    {w:"Non-Cognizable",hi:"ऐसा अपराध जिसमें Magistrate की अनुमति चाहिए।",en:"Offence requiring Magistrate permission for investigation."},
    {w:"Bailable / Non-Bailable",hi:"जमानती / गैर-जमानती अपराध।",en:"Bailable / non-bailable offence."},
    {w:"Res Judicata",hi:"जिस मामले का फैसला हो चुका हो, दोबारा नहीं उठाया जा सकता।",en:"Matter already decided cannot be re-litigated."},
    {w:"Sub Judice",hi:"मामला अभी कोर्ट में विचाराधीन है।",en:"Matter currently under court consideration."},
    {w:"Ex-parte",hi:"जब दूसरा पक्ष कोर्ट में उपस्थित न हो।",en:"Proceeding in absence of the other party."},
    {w:"Suo Motu",hi:"कोर्ट द्वारा खुद संज्ञान लेना।",en:"Court taking cognizance on its own."},
    {w:"Prima Facie",hi:"पहली नज़र में मामला सही लगना।",en:"On the face of it; at first sight."},
    {w:"Quash",hi:"FIR/कार्यवाही रद्द करने की याचिका।",en:"Petition to quash FIR/proceedings."},
    {w:"Stay Order",hi:"कार्यवाही पर रोक का आदेश।",en:"Order staying proceedings."},
    {w:"Interim Relief",hi:"मुकदमे के दौरान अस्थायी राहत।",en:"Temporary relief during pendency of case."},
    {w:"Locus Standi",hi:"कोर्ट में मामला उठाने का कानूनी हक।",en:"Legal right/standing to bring a case."},
    {w:"Limitation",hi:"केस या अपील दायर करने की समय-सीमा।",en:"Time limit to file case/appeal."},
    {w:"Habeas Corpus",hi:"अवैध हिरासत से मुक्ति का रिट।",en:"Writ against unlawful detention."},
    {w:"Audi Alteram Partem",hi:"दूसरे पक्ष को सुनने का सिद्धांत।",en:"Hear the other side principle."},
    {w:"Mens Rea",hi:"अपराध करने का दोषपूर्ण इरादा।",en:"Guilty intention behind an offence."},
    {w:"Caveat Emptor",hi:"खरीदार सावधान रहे।",en:"Let the buyer beware."},
    {w:"Decree / Judgment",hi:"डिक्री (अंतिम आदेश) / फैसला।",en:"Decree / final judgment of court."}
  ];

  function ensureRightsPanel(){
    var lawSub = document.querySelector('#lawlib .subtabs');
    var helplinePanel = document.getElementById('helplinePanel');
    if(!lawSub || !helplinePanel) return;

    if(!document.getElementById('v3RightsBtn')){
      var b = document.createElement('button');
      b.className = 'sub-btn';
      b.id = 'v3RightsBtn';
      b.innerText = 'अधिकार व शब्दकोश';
      b.onclick = function(){ v3ShowSub('rightsPanel', b); };
      lawSub.appendChild(b);
    }

    if(!document.getElementById('rightsPanel')){
      var div = document.createElement('div');
      div.id = 'rightsPanel';
      div.className = 'subpanel';
      div.innerHTML = '<label id="v3RightsLbl">अधिकार या शब्द खोजें (जैसे: Article 21, FIR, Bail, CNR, 1930)</label>' +
        '<input id="v3RightSearch" placeholder="Search rights, legal terms..." oninput="v3RenderRights()" />' +
        '<div id="v3RightsList" style="margin-top:10px;"></div>';
      helplinePanel.parentNode.appendChild(div);
    }
  }

  function v3ShowSub(id, btn){
    var ps = document.querySelectorAll('#lawlib .subpanel');
    var bs = document.querySelectorAll('#lawlib .sub-btn');
    ps.forEach(function(p){ p.classList.remove('active'); });
    bs.forEach(function(x){ x.classList.remove('active'); });
    var target = document.getElementById(id);
    if(target) target.classList.add('active');
    if(btn) btn.classList.add('active');
    if(id === 'rightsPanel') v3RenderRights();
  }

  function v3RenderRights(){
    var box = document.getElementById('v3RightsList');
    var inp = document.getElementById('v3RightSearch');
    if(!box) return;
    var q = (inp && inp.value ? inp.value : '').trim().toLowerCase();
    var h = '';

    var rList = RIGHTS.filter(function(x){
      var s = (x.t+' '+x.hi+' '+x.en).toLowerCase();
      return !q || s.indexOf(q) !== -1;
    });
    var dList = DICT.filter(function(x){
      var s = (x.w+' '+x.hi+' '+x.en).toLowerCase();
      return !q || s.indexOf(q) !== -1;
    });

    if(rList.length){
      h += '<h3 style="margin:6px 0;">नागरिक अधिकार ('+rList.length+')</h3>';
      rList.forEach(function(x){
        var m = (typeof lang !== 'undefined' && lang === 'en') ? x.en : x.hi;
        h += '<div class="v3-right-card"><span class="tag">'+x.t+'</span><span>'+m+'</span></div>';
      });
    }
    if(dList.length){
      h += '<h3 style="margin:10px 0 6px;">कानूनी शब्दकोश ('+dList.length+')</h3>';
      dList.forEach(function(x){
        var m = (typeof lang !== 'undefined' && lang === 'en') ? x.en : x.hi;
        h += '<div class="v3-right-card"><strong>'+x.w+'</strong><div style="color:#cbd5e1;margin-top:3px;font-size:12.5px;">'+m+'</div></div>';
      });
    }
    if(!h) h = '<div class="v3-right-card">कोई परिणाम नहीं मिला।</div>';
    box.innerHTML = h;
  }

  var speaking = false;
  function updateSpeakBtn(){
    var b = document.getElementById('v3SpeakBtn');
    if(!b) return;
    b.classList.toggle('stop', speaking);
    b.innerText = speaking ? '⏹ रोको' : '🔊 सुनो';
  }

  function speakActive(){
    if(!('speechSynthesis' in window)){
      alert('इस फोन में audio सपोर्ट नहीं है।');
      return;
    }
    if(speaking){
      window.speechSynthesis.cancel();
      speaking = false;
      updateSpeakBtn();
      return;
    }
    var active = document.querySelector('.panel.active');
    var txt = '';
    if(active){
      var result = active.querySelector('.result-box');
      txt = result ? result.innerText : active.innerText;
    }
    txt = (txt || '').replace(/\s+/g, ' ').trim();
    if(!txt) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(txt.slice(0, 1600));
    u.lang = (typeof lang !== 'undefined' && lang === 'en') ? 'en-IN' : 'hi-IN';
    u.rate = 0.95;
    u.onend = function(){ speaking = false; updateSpeakBtn(); };
    u.onerror = function(){ speaking = false; updateSpeakBtn(); };
    speaking = true;
    updateSpeakBtn();
    window.speechSynthesis.speak(u);
  }

  function v3TriageAction(cmd){
    var box = document.querySelector('#triageResult .result-box');
    if(!box) return;
    var txt = box.innerText;
    if(cmd === 'copy'){
      if(navigator.clipboard) navigator.clipboard.writeText(txt).then(function(){ alert('Copied!'); });
    } else if(cmd === 'wa'){
      window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
    } else if(cmd === 'diary'){
      if(window.saveToDiaryText) window.saveToDiaryText(txt);
    } else if(cmd === 'speak'){
      if(speaking){ speakActive(); return; }
      if('speechSynthesis' in window){
        var u = new SpeechSynthesisUtterance(txt.replace(/\s+/g, ' ').slice(0, 1600));
        u.lang = (typeof lang !== 'undefined' && lang === 'en') ? 'en-IN' : 'hi-IN';
        window.speechSynthesis.cancel();
        speaking = true; updateSpeakBtn();
        u.onend = function(){ speaking = false; updateSpeakBtn(); };
        window.speechSynthesis.speak(u);
      }
    }
  }

  function decorateTriage(){
    var box = document.querySelector('#triageResult .result-box');
    if(!box || box.querySelector('.v3-triage-actions')) return;
    var div = document.createElement('div');
    div.className = 'v3-triage-actions';
    div.innerHTML = '<button class="action green" onclick="v3TriageAction(\'copy\')">📋 Copy</button>' +
      '<button class="action wa" onclick="v3TriageAction(\'wa\')">🟢 WhatsApp</button>' +
      '<button class="action" onclick="v3TriageAction(\'diary\')">💾 Diary</button>' +
      '<button class="action gray" onclick="v3TriageAction(\'speak\')">🔊 Suno</button>';
    box.appendChild(div);
  }

  function injectFloatingAndBar(){
    if(!document.getElementById('v3SpeakBtn')){
      var b = document.createElement('button');
      b.id = 'v3SpeakBtn';
      b.className = 'v3-float';
      b.innerText = '🔊 सुनो';
      b.onclick = speakActive;
      document.body.appendChild(b);
    }

    if(!document.querySelector('.v3-quickbar')){
      var bar = document.createElement('div');
      bar.className = 'v3-quickbar';
      bar.innerHTML =
        '<a href="tel:112">🚨 112</a>' +
        '<a href="tel:15100">⚖️ 15100</a>' +
        '<a href="tel:1930">💳 1930</a>' +
        '<a href="#" onclick="v3OpenModal(\'about\');return false;">ℹ️ About</a>';
      document.body.appendChild(bar);
    }
  }

  function v3OpenModal(type){
    var m = document.getElementById('v3Modal');
    if(!m){
      m = document.createElement('div');
      m.id = 'v3Modal';
      m.className = 'v3-modal';
      m.innerHTML = '<div class="v3-modal-box" id="v3ModalBox"></div>';
      m.onclick = function(e){ if(e.target === m) m.classList.remove('open'); };
      document.body.appendChild(m);
    }
    var box = document.getElementById('v3ModalBox');
    if(type === 'about'){
      box.innerHTML = '<h3>ℹ️ LegalDesk India (v3.0) — About & Privacy</h3>' +
        '<p style="font-size:13px;margin-bottom:8px;">Yeh ek free citizen self-help aur advocate practice utility tool hai. Saara data (Diary, Case details) sirf aapke phone ke <strong>LocalStorage</strong> me save hota hai—koi server tracking nahi.</p>' +
        '<p style="font-size:13px;margin-bottom:8px;"><strong>BCI Rule 36 Compliant:</strong> Yahan koi lawyer ranking, rating, commission ya solicitation nahi hai. Yeh sirf legal awareness aur self-help utility hai.</p>' +
        '<p style="font-size:12px;color:#94a3b8;margin-bottom:10px;">Emergency: 112 | Free Legal Aid: 15100 | Cyber: 1930</p>' +
        '<button class="action" onclick="v3OpenModal(\'backup\')">💾 Backup / Restore</button>' +
        '<button class="action gray" onclick="document.getElementById(\'v3Modal\').classList.remove(\'open\')">Close</button>';
    } else {
      var diary = localStorage.getItem('legaldesk_diary') || '[]';
      var c = localStorage.getItem('legaldesk_case') || 'null';
      var dump = JSON.stringify({ diary: JSON.parse(diary), caseInfo: JSON.parse(c) }, null, 2);
      box.innerHTML = '<h3>💾 Backup / Restore Data</h3>' +
        '<p style="font-size:12px;color:#cbd5e1;">Phone badalne ya cache clear hone se pehle yeh backup copy karke rakh lein.</p>' +
        '<textarea id="v3BackupTxt">' + dump + '</textarea>' +
        '<button class="action green" onclick="v3CopyBackup()">📋 Copy Backup</button>' +
        '<button class="action" onclick="v3DownloadBackup()">📥 Download JSON</button>' +
        '<button class="action" onclick="v3RestoreBackup()">♻️ Paste Se Restore Karein</button>' +
        '<button class="action gray" onclick="document.getElementById(\'v3Modal\').classList.remove(\'open\')">Close</button>';
    }
    m.classList.add('open');
  }

  function v3CopyBackup(){
    var el = document.getElementById('v3BackupTxt');
    if(el && navigator.clipboard) navigator.clipboard.writeText(el.value).then(function(){ alert('Backup copied!'); });
  }
  function v3DownloadBackup(){
    var el = document.getElementById('v3BackupTxt');
    if(!el) return;
    var blob = new Blob([el.value], {type:'application/json'});
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'legaldesk-backup.json';
    a.click();
  }
  function v3RestoreBackup(){
    var el = document.getElementById('v3BackupTxt');
    if(!el) return;
    try {
      var obj = JSON.parse(el.value);
      if(obj.diary) localStorage.setItem('legaldesk_diary', JSON.stringify(obj.diary));
      if(obj.caseInfo) localStorage.setItem('legaldesk_case', JSON.stringify(obj.caseInfo));
      alert('Restore ho gaya! Page refresh karein.');
      if(window.renderDiary) window.renderDiary();
      if(window.loadCaseInfo) window.loadCaseInfo();
    } catch(e) {
      alert('Invalid backup JSON!');
    }
  }

  function v3SyncLang(){
    var btn = document.getElementById('v3RightsBtn');
    if(btn) btn.innerText = (typeof lang !== 'undefined' && lang === 'en') ? 'Rights & Dictionary' : 'अधिकार व शब्दकोश';
    var lbl = document.getElementById('v3RightsLbl');
    if(lbl) lbl.innerText = (typeof lang !== 'undefined' && lang === 'en')
      ? 'Search rights or legal terms (e.g. Article 21, FIR, Bail, CNR)'
      : 'अधिकार या शब्द खोजें (जैसे: Article 21, FIR, Bail, CNR, 1930)';
    v3RenderRights();
  }

  // Wrap existing global functions safely
  var origSetLang = window.setLang;
  if(typeof origSetLang === 'function'){
    window.setLang = function(l){
      origSetLang(l);
      v3SyncLang();
    };
  }

  var origRenderTriage = window.renderTriage;
  if(typeof origRenderTriage === 'function'){
    window.renderTriage = function(){
      origRenderTriage();
      decorateTriage();
    };
  }

  var origShowTab = window.showTab;
  if(typeof origShowTab === 'function'){
    window.showTab = function(id, btn){
      origShowTab(id, btn);
      if(speaking){ window.speechSynthesis.cancel(); speaking=false; updateSpeakBtn(); }
      if(id === 'lawlib') ensureRightsPanel();
    };
  }

  window.v3ShowSub = v3ShowSub;
  window.v3RenderRights = v3RenderRights;
  window.v3TriageAction = v3TriageAction;
  window.v3OpenModal = v3OpenModal;
  window.v3CopyBackup = v3CopyBackup;
  window.v3DownloadBackup = v3DownloadBackup;
  window.v3RestoreBackup = v3RestoreBackup;

  ensureRightsPanel();
  injectFloatingAndBar();
  v3SyncLang();

  if('serviceWorker' in navigator){
    navigator.serviceWorker.register('sw.js').catch(function(){});
  }
})();