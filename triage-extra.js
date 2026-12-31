(function(){
  var EXTRA = {
    salary: {
      time:{hi:"15 din reminder; phir Labour Court",en:"15-day reminder; then Labour Court"},
      forum:{hi:"Labour Commissioner / Labour Court / Shram Suvidha",en:"Labour Commissioner / Labour Court / Shram Suvidha"},
      cost:{hi:"Free portal; court fee nominal",en:"Free portal; nominal court fee"},
      draft:"salary_notice", helpline:"14434",
      dont:{hi:["Bina likhit proof ke kaam band mat karo","WhatsApp/Email proof delete mat karo","Galti se resignation letter par sign mat karo (dues clear hone se pehle)"],en:["Don't stop work without written proof","Don't delete WhatsApp/Email proofs","Don't sign resignation before dues are cleared"]},
      relief:{hi:["Pending salary + interest/compensation","PF/ESI/Gratuity dues","Wrongful termination reinstatement (case ke hisaab se)"],en:["Pending salary + interest/compensation","PF/ESI/Gratuity dues","Reinstatement if wrongful termination"]}
    },
    fir: {
      time:{hi:"Zero FIR turant; FIR na ho to SP/Magistrate",en:"Zero FIR immediately; then SP/Magistrate"},
      forum:{hi:"Kisi bhi Police Station → SP/DCP → Magistrate",en:"Any Police Station → SP/DCP → Magistrate"},
      cost:{hi:"Free (FIR copy bhi free)",en:"Free (FIR copy is free)"},
      draft:"fir_app", helpline:"112",
      dont:{hi:["Bina receipt likhit shikayat mat chhodo","Ghatna ki tareekh/ghante galat mat likho","Dhamki/medical proof ke bina jaldi statement mat do"],en:["Don't leave without written complaint receipt","Don't write wrong date/time of incident","Don't give hasty statement without proof/medical"]},
      relief:{hi:["FIR/Zero FIR registration","Police investigation shuru hona","Sec 175(3) BNSS ke tahat Magistrate order"],en:["FIR/Zero FIR registration","Start of police investigation","Magistrate order u/s 175(3) BNSS"]}
    },
    rent: {
      time:{hi:"15–30 din Refund Notice; Rent Act notice period",en:"15-30 day Refund Notice; Rent Act notice period"},
      forum:{hi:"Civil Court / Rent Controller / Mediation / DLSA",en:"Civil Court / Rent Controller / Mediation / DLSA"},
      cost:{hi:"Nominal court fee; DLSA se free legal aid",en:"Nominal court fee; free legal aid via DLSA"},
      draft:"deposit_notice", helpline:"15100",
      dont:{hi:["Bina inventory/photo ke ghar khaali mat karo","Cash me deposit dekar receipt na lena galat hai","Landlord ke kehne par bina notice lock/eviction accept mat karo"],en:["Don't vacate without inventory/photos","Don't pay deposit in cash without receipt","Don't accept lock-out/eviction without legal notice"]},
      relief:{hi:["Security deposit refund + interest","Lock-out/illegal eviction par damages","Proper notice period ke saath possession"],en:["Security deposit refund + interest","Damages for illegal lock-out/eviction","Possession with proper notice period"]}
    },
    consumer: {
      time:{hi:"2 saal (730 din) limitation; mediation fast",en:"2 years (730 days) limitation; mediation is faster"},
      forum:{hi:"District/State Consumer Commission (e-Daakhil)",en:"District/State Consumer Commission (e-Daakhil)"},
      cost:{hi:"Online e-Daakhil filing free",en:"Free online e-Daakhil filing"},
      draft:"consumer_draft", helpline:"1915",
      dont:{hi:["Bina bill/invoice complaint mat karo","Product ki warranty/defect photo/video zaroor rakho","Company ke written reply se pehle jhagda badhao mat"],en:["Don't complain without bill/invoice","Keep warranty and defect photo/video","Don't escalate before written company reply"]},
      relief:{hi:["Refund / Replacement / Repair","Mental agony compensation","Litigation cost"],en:["Refund / Replacement / Repair","Compensation for mental agony","Litigation cost"]}
    },
    cheque: {
      time:{hi:"Return memo se 30 din Notice → 15 din payment → 30 din complaint",en:"30 days Notice from memo → 15 days payment → 30 days complaint"},
      forum:{hi:"Judicial Magistrate Court (Sec 138 NI Act)",en:"Judicial Magistrate Court (Sec 138 NI Act)"},
      cost:{hi:"Nominal court fee + advocate",en:"Nominal court fee + advocate"},
      draft:"cheque_notice", helpline:"15100",
      dont:{hi:["30 din ke baad notice bhejna case khatam kar sakta hai","Original cheque aur return memo kabhi kisi ko wapas mat do","Bank se 'stop payment' wale cheque me alag savdhani rakho"],en:["Sending notice after 30 days can kill the case","Never hand over original cheque/return memo","Be careful with 'stop payment' cheques"]},
      relief:{hi:["Cheque amount + interest","Sec 138 me 2 saal tak jail ya double amount fine","Legal expenses"],en:["Cheque amount + interest","Up to 2 years jail or double fine u/s 138","Legal expenses"]}
    },
    cyber: {
      time:{hi:"Golden Hour: 24–48 hrs (turant 1930)",en:"Golden Hour: 24-48 hrs (call 1930 immediately)"},
      forum:{hi:"cybercrime.gov.in / Cyber Cell / Bank / Police",en:"cybercrime.gov.in / Cyber Cell / Bank / Police"},
      cost:{hi:"Free",en:"Free"},
      draft:"cyber_draft", helpline:"1930",
      dont:{hi:["OTP, PIN, CVV ya screen share kisi ko mat do","Fraudster se baat/contact dobara mat karo","Screenshots/UTR delete mat karo; bank ko turant batao"],en:["Never share OTP, PIN, CVV or screen","Don't contact fraudster again","Don't delete screenshots/UTR; inform bank fast"]},
      relief:{hi:["Transaction freeze / chargeback","Beneficiary account block","FIR/Zero FIR + cyber investigation"],en:["Transaction freeze / chargeback","Beneficiary account block","FIR/Zero FIR + cyber investigation"]}
    },
    property: {
      time:{hi:"15 din builder/party notice; RERA complaint",en:"15-day builder/party notice; RERA complaint"},
      forum:{hi:"State RERA Authority / Civil Court / Consumer",en:"State RERA Authority / Civil Court / Consumer"},
      cost:{hi:"RERA fee nominal; advocate fee alag",en:"Nominal RERA fee; advocate fee extra"},
      draft:"reply_notice", helpline:"15100",
      dont:{hi:["Original agreement/receipts kisi ko mat do","Bina bank proof cash payment claim mushkil hota hai","Possession letter/registry bina verify sign mat karo"],en:["Don't hand over original agreement/receipts","Cash payments without bank proof are hard to prove","Don't sign possession/registry without verification"]},
      relief:{hi:["Possession with delay interest","Refund + compensation","RERA penalty on builder"],en:["Possession with delay interest","Refund + compensation","RERA penalty on builder"]}
    },
    women: {
      time:{hi:"Emergency turant 112/181; Protection Order jaldi",en:"Emergency call 112/181; seek Protection Order fast"},
      forum:{hi:"Mahila Thana / One Stop Centre / Magistrate / DLSA",en:"Mahila Thana / One Stop Centre / Magistrate / DLSA"},
      cost:{hi:"Free (DLSA free legal aid)",en:"Free (DLSA free legal aid)"},
      draft:"posh_complaint", helpline:"181",
      dont:{hi:["Medical checkup/chot ke photo delay mat karo","Dhamki ke messages/chats delete mat karo","Akele accused se milne mat jao"],en:["Don't delay medical exam/injury photos","Don't delete threat messages/chats","Don't meet accused alone"]},
      relief:{hi:["Protection Order + Residence Order","Maintenance/compensation","Criminal action against accused"],en:["Protection Order + Residence Order","Maintenance/compensation","Criminal action against accused"]}
    },
    traffic: {
      time:{hi:"Challan dispute 30–60 din; virtual court option",en:"Challan dispute within 30-60 days; virtual court option"},
      forum:{hi:"Traffic Court / Virtual Court / Parivahan portal",en:"Traffic Court / Virtual Court / Parivahan portal"},
      cost:{hi:"Challan amount / nominal court fee",en:"Challan amount / nominal court fee"},
      draft:"", helpline:"1033",
      dont:{hi:["Duplicate/wrong challan bina proof pay mat karo","DigiLocker/mParivahan me DL/RC hamesha rakho","Court challan ignore mat karo, warrant nikalti hai"],en:["Don't pay duplicate/wrong challan without proof","Keep DL/RC in DigiLocker/mParivahan","Don't ignore court challan; warrant can issue"]},
      relief:{hi:["Wrong challan cancellation","Fine reduction / court plea","License/RC clean status"],en:["Wrong challan cancellation","Fine reduction / court plea","Clean DL/RC status"]}
    },
    pf: {
      time:{hi:"Claim reject hone par EPFiGMS grievance",en:"EPFiGMS grievance if claim rejected"},
      forum:{hi:"EPFO Member Portal / EPFiGMS / Regional PF Office",en:"EPFO Member Portal / EPFiGMS / Regional PF Office"},
      cost:{hi:"Free",en:"Free"},
      draft:"", helpline:"14434",
      dont:{hi:["UAN KYC (Aadhaar/Bank/PAN) bina verify claim mat karo","Employer exit date update na ho to claim reject hota hai","Fraud PF withdrawal agents se bachо"],en:["Don't claim without verified UAN KYC","Claim rejects if employer exit date not updated","Beware of fake PF withdrawal agents"]},
      relief:{hi:["PF/ Pension withdrawal","Rejected claim reason fix","Arrears + interest"],en:["PF/Pension withdrawal","Fix rejected claim reason","Arrears + interest"]}
    },
    maintenance: {
      time:{hi:"Interim maintenance jaldi; monthly order",en:"Interim maintenance fast; monthly order"},
      forum:{hi:"Magistrate / Family Court / DLSA",en:"Magistrate / Family Court / DLSA"},
      cost:{hi:"Free via DLSA",en:"Free via DLSA"},
      draft:"maintenance_app", helpline:"181",
      dont:{hi:["Wedding proof/income proof miss mat karo","Bachchon ke school/medical bills zaroor lagao","Opposite party ki income chhupao mat, court notice bhejti hai"],en:["Don't miss marriage/income proofs","Attach children school/medical bills","Don't hide opposite party income; court can summon"]},
      relief:{hi:["Monthly maintenance + interim relief","Children education/medical expenses","Past arrears"],en:["Monthly maintenance + interim relief","Children education/medical expenses","Past arrears"]}
    },
    bail: {
      time:{hi:"24 hrs Magistrate production; anticipatory bail before arrest",en:"24 hrs Magistrate production; anticipatory bail before arrest"},
      forum:{hi:"Sessions Court / High Court",en:"Sessions Court / High Court"},
      cost:{hi:"Advocate fee + surety",en:"Advocate fee + surety"},
      draft:"bail_app", helpline:"15100",
      dont:{hi:["Bina advocate ke police statement sign mat karo","Surety documents fake mat lagao","Bail conditions ka violation mat karo"],en:["Don't sign police statement without advocate","Don't submit fake surety documents","Don't violate bail conditions"]},
      relief:{hi:["Bail / Anticipatory Bail","Custody se release","Fair investigation"],en:["Bail / Anticipatory Bail","Release from custody","Fair investigation"]}
    },
    loan_app: {
      time:{hi:"Turant bank/RBI complaint; harassment proof save karo",en:"Immediate bank/RBI complaint; save harassment proof"},
      forum:{hi:"RBI Ombudsman (CMS) / Cyber 1930 / Police",en:"RBI Ombudsman (CMS) / Cyber 1930 / Police"},
      cost:{hi:"Free",en:"Free"},
      draft:"bank_complaint", helpline:"14448",
      dont:{hi:["Recovery agent ko OTP/contact list access mat do","Contacts ko morph photos share hone par turant evidence lo","Unofficial loan app bina RBI check mat use karo"],en:["Don't give OTP/contact access to recovery agent","Save proof if contacts receive morphed photos","Don't use unregistered loan apps"]},
      relief:{hi:["Harassment stop + account freeze","Wrong charges reversal","RBI action against NBFC/app"],en:["Stop harassment + account freeze","Reversal of wrong charges","RBI action against NBFC/app"]}
    },
    insurance: {
      time:{hi:"GRO 15 din → IRDAI Ombudsman / Bima Bharosa",en:"GRO 15 days → IRDAI Ombudsman / Bima Bharosa"},
      forum:{hi:"Insurer GRO / IRDAI Bima Bharosa / Ombudsman",en:"Insurer GRO / IRDAI Bima Bharosa / Ombudsman"},
      cost:{hi:"Free",en:"Free"},
      draft:"consumer_draft", helpline:"1915",
      dont:{hi:["Claim form me galat date/disease mat likho","Policy exclusion clause pehle padho","Rejection letter bina reason maange accept mat karo"],en:["Don't write wrong dates/disease in claim form","Read policy exclusion clause first","Don't accept rejection without written reason"]},
      relief:{hi:["Claim amount + interest","Wrong rejection reversal","Compensation for delay"],en:["Claim amount + interest","Reversal of wrong rejection","Compensation for delay"]}
    },
    rti: {
      time:{hi:"PIO 30 din → First Appeal 30 din → Second Appeal",en:"PIO 30 days → First Appeal 30 days → Second Appeal"},
      forum:{hi:"PIO / First Appellate Authority / Information Commission",en:"PIO / First Appellate Authority / Information Commission"},
      cost:{hi:"₹10 application fee (Central online)",en:"₹10 application fee (Central online)"},
      draft:"rti_app", helpline:"15100",
      dont:{hi:["Bina specific question/saal likhe RTI mat bhejo","Personal opinion/answer nahi maang sakte, sirf record","30 din wait kiye bina appeal mat karo"],en:["Don't send vague RTI without specific question/year","Can't ask opinion; only records","Don't appeal before 30 days wait"]},
      relief:{hi:["Sarkari record/information copy","Delay penalty on PIO","First/Second Appeal order"],en:["Government record/information copy","Delay penalty on PIO","First/Second Appeal order"]}
    }
  };

  function esc(s){ return (window.ldEsc ? window.ldEsc(s) : String(s||'')); }
  function curLang(){ return (typeof lang !== 'undefined' && lang === 'en') ? 'en' : 'hi'; }

  // Inject Search Box + styles
  var st = document.createElement('style');
  st.innerHTML = `
    .tp-topbar{display:flex;gap:6px;align-items:center;margin-bottom:8px}
    .tp-search{flex:1;padding:9px;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#fff;font-size:14px}
    .tp-box{background:#0f172a;border:1px solid #334155;border-radius:9px;padding:10px;margin-top:8px}
    .tp-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}
    .tp-info{background:#172554;border:1px solid #1d4ed8;border-radius:8px;padding:7px 9px;font-size:12px;color:#dbeafe}
    .tp-warn{background:rgba(239,68,68,.1);border:1px solid #ef4444;border-radius:9px;padding:9px;margin-top:8px;font-size:13px}
    .tp-relief{background:rgba(34,197,94,.1);border:1px solid #22c55e;border-radius:9px;padding:9px;margin-top:8px;font-size:13px}
    .tp-check{display:flex;align-items:flex-start;gap:8px;padding:6px 0;font-size:13px;color:#e2e8f0}
    .tp-check input{width:18px;height:18px;margin-top:2px;accent-color:#22c55e}
    .tp-actions{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:10px}
    .tp-draft-btn{background:#7c3aed;color:#fff;border:none;border-radius:9px;padding:10px;font-weight:700;font-size:13.5px;width:100%;margin-top:10px;cursor:pointer}
    @media(max-width:420px){.tp-grid{grid-template-columns:1fr}}
    @media print{body *{visibility:hidden!important}#triageResult,#triageResult *{visibility:visible!important;position:static!important;color:#000!important;background:#fff!important;border-color:#999!important}}
  `;
  document.head.appendChild(st);

  function injectSearch(){
    var card = document.querySelector('#triage .card');
    var sel = document.getElementById('issueSelect');
    if(!card || !sel || document.getElementById('tpSearch')) return;
    var wrap = document.createElement('div');
    wrap.className = 'tp-topbar';
    var inp = document.createElement('input');
    inp.id = 'tpSearch';
    inp.className = 'tp-search';
    inp.placeholder = curLang()==='en' ? '🔍 Search issue (salary, FIR, cyber, rent...)' : '🔍 समस्या खोजें (salary, FIR, cyber, rent...)';
    inp.oninput = filterProblems;
    wrap.appendChild(inp);
    sel.parentNode.insertBefore(wrap, sel);

    // Save original options metadata
    window._tpAllOpts = Array.from(sel.options).map(function(o){ return {v:o.value, t:o.text}; });
  }

  function filterProblems(){
    var sel = document.getElementById('issueSelect');
    var inp = document.getElementById('tpSearch');
    if(!sel || !inp || !window._tpAllOpts) return;
    var q = (inp.value || '').trim().toLowerCase();
    var cur = sel.value;
    var langCode = curLang();
    var mapByVal = window._tpLangMap || {};
    sel.innerHTML = '<option value="">-- ' + (langCode==='en'?'Select':'Select') + ' --</option>';
    window._tpAllOpts.forEach(function(o){
      if(!o.v) return;
      var label = (mapByVal[langCode] && mapByVal[langCode][o.v]) ? mapByVal[langCode][o.v] : o.t;
      var extra = EXTRA[o.v] ? (EXTRA[o.v].forum[langCode]||'') : '';
      if(!q || (o.v+' '+label+' '+extra).toLowerCase().indexOf(q) !== -1){
        var op = document.createElement('option');
        op.value = o.v; op.text = label;
        sel.appendChild(op);
      }
    });
    if(cur && Array.from(sel.options).some(function(x){ return x.value === cur; })) sel.value = cur;
  }

  function getProgress(key){ try { return JSON.parse(localStorage.getItem('ld_tp_prog')||'{}')[key]||{}; } catch(e){ return {}; } }
  function setProgress(key, id, val){
    try {
      var all = JSON.parse(localStorage.getItem('ld_tp_prog')||'{}');
      if(!all[key]) all[key] = {};
      all[key][id] = !!val;
      localStorage.setItem('ld_tp_prog', JSON.stringify(all));
    } catch(e){}
  }

  function enhanceTriage(){
    var sel = document.getElementById('issueSelect');
    var box = document.getElementById('triageResult');
    if(!sel || !box || !sel.value || typeof TRIAGE_DATA === 'undefined' || !TRIAGE_DATA[sel.value]) return;

    var key = sel.value;
    var d = TRIAGE_DATA[key][curLang()] || TRIAGE_DATA[key].en;
    var ex = EXTRA[key];
    var lc = curLang();
    var t = UI_TEXT[lc];
    if(!ex) return;

    var progKey = key + '_' + lc;
    var prog = getProgress(progKey);

    var h = '<div class="result-box"><h3>' + esc(d.title) + '</h3><div>';
    (d.laws||[]).forEach(function(l){ h += '<span class="badge">' + esc(l) + '</span>'; });
    h += '</div>';

    // Info grid: Time, Forum, Cost
    h += '<div class="tp-grid">' +
      '<div class="tp-info"><strong>⏱️ ' + (lc==='en'?'Time Limit':'समय सीमा') + ':</strong><br/>' + esc(ex.time[lc]) + '</div>' +
      '<div class="tp-info"><strong>🏛️ ' + (lc==='en'?'Forum':'कहां जाएं') + ':</strong><br/>' + esc(ex.forum[lc]) + '</div>' +
      '<div class="tp-info"><strong>💰 ' + (lc==='en'?'Cost':'खर्च') + ':</strong><br/>' + esc(ex.cost[lc]) + '</div>' +
      '<div class="tp-info"><strong>📞 ' + (lc==='en'?'Helpline':'हेल्पलाइन') + ':</strong><br/>' +
        (ex.helpline ? '<a href="tel:'+esc(ex.helpline)+'" style="color:#fff;text-decoration:underline;font-weight:700;">Call '+esc(ex.helpline)+'</a>' : '15100') +
      '</div></div>';

    // Official links
    h += '<div style="margin-top:8px;">';
    (d.links||[]).forEach(function(l){ h += '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="'+esc(l[1])+'">'+esc(l[0])+' ↗</a>'; });
    h += '</div>';

    // Steps checklist
    h += '<h3>' + esc(t.stepsH) + '</h3>';
    (d.steps||[]).forEach(function(s, i){
      var cid = 'st'+i;
      h += '<label class="tp-check"><input type="checkbox" '+(prog[cid]?'checked':'')+' onchange="tpTick(\''+esc(progKey)+'\',\''+cid+'\',this.checked)" /><span>'+esc(s)+'</span></label>';
    });

    // Documents checklist + progress
    h += '<h3>' + esc(t.docsH) + '</h3>';
    (d.docs||[]).forEach(function(x, i){
      var cid = 'dc'+i;
      h += '<label class="tp-check"><input type="checkbox" '+(prog[cid]?'checked':'')+' onchange="tpTick(\''+esc(progKey)+'\',\''+cid+'\',this.checked)" /><span>'+esc(x)+'</span></label>';
    });
    h += '<div id="tpDocStat" style="font-size:12px;color:#94a3b8;"></div>';

    // Warnings (Do NOT do)
    h += '<div class="tp-warn"><strong>⚠️ ' + (lc==='en'?'Do NOT Do':'ये गलतियां न करें') + ':</strong><ul>';
    (ex.dont[lc]||[]).forEach(function(x){ h += '<li>'+esc(x)+'</li>'; });
    h += '</ul></div>';

    // Relief
    h += '<div class="tp-relief"><strong>🎯 ' + (lc==='en'?'Possible Relief':'क्या राहत मिल सकती है') + ':</strong><ul>';
    (ex.relief[lc]||[]).forEach(function(x){ h += '<li>'+esc(x)+'</li>'; });
    h += '</ul></div>';

    // Draft shortcut
    if(ex.draft){
      h += '<button class="tp-draft-btn" type="button" onclick="tpGoDraft(\''+esc(ex.draft)+'\')">✍️ ' +
        (lc==='en' ? 'Create Draft in Advocate Desk' : 'इसके लिए Draft बनाएं (Advocate Desk)') + '</button>';
    }

    // Actions
    h += '<div class="tp-actions">' +
      '<button class="action green" type="button" onclick="tpCopy()">📋 ' + (lc==='en'?'Copy Guide':'Copy गाइड') + '</button>' +
      '<button class="action" type="button" onclick="tpDiary()">💾 ' + (lc==='en'?'Save Diary':'Diary में Save') + '</button>' +
      '<button class="action gray" type="button" onclick="window.print()">🖨️ ' + (lc==='en'?'Print Guide':'Print गाइड') + '</button>' +
      '<button class="action gray" type="button" onclick="tpReset(\''+esc(progKey)+'\')">🔄 ' + (lc==='en'?'Reset Ticks':'Checklist Reset') + '</button>' +
      '</div>';

    h += '</div>';
    box.innerHTML = h;
    updateDocStat();
  }

  function updateDocStat(){
    var boxes = document.querySelectorAll('#triageResult .tp-check input');
    var total = boxes.length;
    var done = document.querySelectorAll('#triageResult .tp-check input:checked').length;
    var el = document.getElementById('tpDocStat');
    if(el && total) el.innerText = (curLang()==='en' ? 'Progress: ' : 'प्रगति: ') + done + ' / ' + total + ' completed';
  }

  window.tpTick = function(progKey, cid, val){
    setProgress(progKey, cid, val);
    updateDocStat();
  };
  window.tpReset = function(progKey){
    try {
      var all = JSON.parse(localStorage.getItem('ld_tp_prog')||'{}');
      delete all[progKey];
      localStorage.setItem('ld_tp_prog', JSON.stringify(all));
    } catch(e){}
    renderTriage();
  };
  window.tpCopy = function(){
    var box = document.getElementById('triageResult');
    if(!box) return;
    var txt = box.innerText;
    if(window.copyTextSafe) copyTextSafe(txt, 'Guide copied!');
    else if(navigator.clipboard) navigator.clipboard.writeText(txt).then(function(){ alert('Copied!'); });
  };
  window.tpDiary = function(){
    var box = document.getElementById('triageResult');
    if(!box) return;
    var txt = box.innerText;
    if(window.saveToDiaryText) saveToDiaryText(txt);
    else alert(txt);
  };
  window.tpGoDraft = function(draftKey){
    var advBtn = document.querySelector('.tab-btn[onclick*="advocate"]');
    if(advBtn && typeof showTab === 'function') showTab('advocate', advBtn);
    var draftSubBtn = document.querySelector('#advSubtabs .sub-btn[onclick*="draftsPanel"]');
    if(draftSubBtn && typeof showSub === 'function') showSub('draftsPanel', draftSubBtn);
    var sel = document.getElementById('draftType');
    if(sel) sel.value = draftKey;
    var advCard = document.getElementById('advCard');
    if(advCard) advCard.scrollIntoView({behavior:'smooth', block:'start'});
    if(window.showToast) showToast(curLang()==='en' ? 'Fill details for draft' : 'Draft details bharein');
  };

  // Wrap renderTriage
  var origRenderTriage = window.renderTriage;
  if(typeof origRenderTriage === 'function'){
    window.renderTriage = function(){
      origRenderTriage();
      enhanceTriage();
    };
  }

  // Language maps for search/options
  window._tpLangMap = {
    hi: { salary:'वेतन / नौकरी के पैसे', fir:'पुलिस FIR मना कर रही', rent:'किराया / डिपॉजिट', consumer:'उपभोक्ता शिकायत', cheque:'चेक बाउंस', cyber:'साइबर क्राइम / धोखाधड़ी', property:'प्रॉपर्टी / बिल्डर डिले', women:'महिला सुरक्षा / घरेलू हिंसा', traffic:'ट्रैफिक चालान / RTO', pf:'PF / EPFO पैसे नहीं निकले', maintenance:'परिवार / भरण-पोषण (BNSS 144)', bail:'गिरफ्तारी / जमानत अधिकार', loan_app:'लोन ऐप / रिकवरी धमकी', insurance:'इंश्योरेंस क्लेम रिजेक्ट', rti:'RTI - जानकारी नहीं मिली' },
    en: { salary:'Salary / Job Dues', fir:'Police FIR Refusal', rent:'Rent / Deposit', consumer:'Consumer Complaint', cheque:'Cheque Bounce', cyber:'Cyber Crime / Fraud', property:'Property / Builder Delay', women:'Women Safety / DV', traffic:'Traffic Challan / RTO', pf:'PF / EPFO Withdrawal', maintenance:'Family / Maintenance (BNSS 144)', bail:'Arrest / Bail / Custody Rights', loan_app:'Loan App / Recovery Harassment', insurance:'Insurance Claim Reject', rti:'RTI - Info Not Provided' }
  };

  // Sync on language change
  var origSetLang = window.setLang;
  if(typeof origSetLang === 'function'){
    window.setLang = function(l){
      origSetLang(l);
      var inp = document.getElementById('tpSearch');
      if(inp) inp.placeholder = curLang()==='en' ? '🔍 Search issue (salary, FIR, cyber...)' : '🔍 समस्या खोजें (salary, FIR, cyber...)';
      if(window._tpAllOpts && document.getElementById('issueSelect')){
        var sel = document.getElementById('issueSelect');
        var cur = sel.value;
        var map = window._tpLangMap[curLang()] || {};
        sel.innerHTML = '<option value="">-- Select --</option>';
        window._tpAllOpts.forEach(function(o){
          if(!o.v) return;
          var op = document.createElement('option');
          op.value = o.v; op.text = map[o.v] || o.t;
          sel.appendChild(op);
        });
        if(cur) sel.value = cur;
      }
      setTimeout(enhanceTriage, 20);
    };
  }

  // Init
  function init(){
    injectSearch();
    if(window.renderTriage && document.getElementById('issueSelect') && document.getElementById('issueSelect').value){
      enhanceTriage();
    }
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();