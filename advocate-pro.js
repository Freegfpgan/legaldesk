(function(){
  if(window._apLoaded) return;
  window._apLoaded = true;

  function esc(s){ if(window.ldEsc) return window.ldEsc(s); return String(s==null?'':s).replace(/[&<>"']/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m];});}
  function lc(){ return (typeof lang!=='undefined' && lang==='en')?'en':'hi'; }
  function toast(m){ if(window.showToast) window.showToast(m); else alert(m); }
  function copySafe(t,ok){ if(window.copyTextSafe) return window.copyTextSafe(t,ok); if(navigator.clipboard) navigator.clipboard.writeText(t).then(function(){toast(ok||'Copied!');}); else alert(t); }
  function saveDiary(t){ if(window.saveToDiaryText) window.saveToDiaryText(t); else toast('Diary unavailable'); }
  function val(id){ var e=document.getElementById(id); return e?e.value.trim():''; }
  function store(k){ try{return JSON.parse(localStorage.getItem(k)||'[]');}catch(e){return[];} }
  function setStore(k,a){ try{localStorage.setItem(k,JSON.stringify(a.slice(0,20)));}catch(e){} }

  // ===== Inner sub-tabs =====
  var SUB = [
    ['apCaseLaw','Case Law'],
    ['apLim','Limitation+'],
    ['apFee','Court Fee+'],
    ['apHoliday','Court Holidays'],
    ['apCCopy','Certified Copy'],
    ['apTempl','Templates'],
    ['apSent','Sentencing'],
    ['apReview','Draft Review']
  ];

  function ensureProTab(){
    var advCard = document.getElementById('advCard');
    var subtabs = document.getElementById('advSubtabs');
    if(!advCard || !subtabs) return;

    if(!document.getElementById('apProBtn')){
      var b = document.createElement('button');
      b.className = 'sub-btn';
      b.id = 'apProBtn';
      b.innerText = lc()==='en' ? 'Pro Tools' : 'Pro Tools';
      b.setAttribute('onclick', "apOpenPanel()");
      subtabs.appendChild(b);
    }

    if(!document.getElementById('apProPanel')){
      var p = document.createElement('div');
      p.id = 'apProPanel';
      p.className = 'subpanel';
      p.innerHTML =
        '<h3>Advocate Pro Tools — Part A</h3>' +
        '<div class="subtabs" id="apSubtabs" style="grid-template-columns:repeat(auto-fit,minmax(108px,1fr));"></div>' +
        '<div id="apPanels"></div>';
      advCard.appendChild(p);
    }

    if(!document.getElementById('apSubtabs').children.length){
      SUB.forEach(function(s,i){
        var b=document.createElement('button');
        b.type='button';
        b.className='sub-btn'+(i===0?' active':'');
        b.id='apBtn_'+s[0];
        b.innerText=s[1];
        b.setAttribute('onclick', "apShow('"+s[0]+"', this)");
        document.getElementById('apSubtabs').appendChild(b);
      });
    }

    buildPanels();
  }

  function buildPanels(){
    var wrap=document.getElementById('apPanels');
    if(!wrap || wrap.children.length) return;

    wrap.innerHTML =
      // 1. Case Law Search
      '<div id="apCaseLaw" class="subpanel active">' +
        '<h3>Case Law Search</h3>' +
        '<label>Search Keywords / Citation / Section</label>' +
        '<input id="apClQ" placeholder="e.g. Sec 138 NI Act / bail / BNSS 173" />' +
        '<div class="row" style="margin-top:8px;">' +
          '<button class="action" type="button" onclick="apSearchIK()">Indian Kanoon Search</button>' +
          '<button class="action" type="button" onclick="apSearchSCC()">SCC Online Search</button>' +
          '<button class="action" type="button" onclick="apSearchManu()">Manupatra Search</button>' +
          '<button class="action" type="button" onclick="apSearchCourtListener()">CourtListener (Free)</button>' +
        '</div>' +
        '<button class="action" type="button" onclick="apSaveSearch()">💾 Save Search Query</button>' +
        '<div id="apClOut"></div>' +
        '<p style="font-size:11.5px;color:var(--muted);margin-top:8px;">SCC/Manupatra ke liye subscription/licensed access chahiye hota hai; links aapke account par khulenge.</p>' +
      '</div>' +

      // 2. Limitation+
      '<div id="apLim" class="subpanel">' +
        '<h3>Advanced Limitation Calculator</h3>' +
        '<label>Case Type</label>' +
        '<select id="apLimType">' +
          '<option value="cheque">Cheque Bounce (Sec 138)</option>' +
          '<option value="consumer">Consumer Complaint (2 yrs)</option>' +
          '<option value="fir">FIR Refusal / Sec 175(3) BNSS</option>' +
          '<option value="civil">Civil Suit / Recovery (3 yrs)</option>' +
          '<option value="appeal_hc">Criminal Appeal High Court (60 days)</option>' +
          '<option value="appeal_sessions">Appeal to Sessions (30 days)</option>' +
          '<option value="review">Review Petition (30 days)</option>' +
          '<option value="mact">MACT Claim (6 months)</option>' +
          '<option value="dv">DV Act Application (no fixed limit)</option>' +
        '</select>' +
        '<div class="grid2">' +
          '<div><label>Trigger Date</label><input type="date" id="apLimDate" /></div>' +
          '<div><label>Exclude Sundays?</label><select id="apLimSun"><option value="yes">Yes</option><option value="no">No</option></select></div>' +
        '</div>' +
        '<button class="action" type="button" onclick="apCalcLim()">Calculate Deadlines</button>' +
        '<div id="apLimOut"></div>' +
        '<p style="font-size:11.5px;color:var(--muted);">Court holidays excluded nahi hote yahan; state holiday list verify karein.</p>' +
      '</div>' +

      // 3. Court Fee+
      '<div id="apFee" class="subpanel">' +
        '<h3>Court Fee & Stamp Duty Calculator</h3>' +
        '<label>Instrument / Case</label>' +
        '<select id="apFeeType">' +
          '<option value="civil">Civil Suit / Recovery</option>' +
          '<option value="consumer">Consumer Complaint</option>' +
          '<option value="cheque">Cheque Bounce (138)</option>' +
          '<option value="saledeed">Sale Deed (stamp approx)</option>' +
          '<option value="gift">Gift Deed</option>' +
          '<option value="poa">Power of Attorney</option>' +
          '<option value="rent">Rent Agreement</option>' +
        '</select>' +
        '<div class="grid2">' +
          '<div><label>Amount (₹)</label><input type="number" id="apFeeAmt" placeholder="100000" /></div>' +
          '<div><label>State</label><select id="apFeeState">' +
            '<option value="generic">General / Other</option><option value="delhi">Delhi</option>' +
            '<option value="maharashtra">Maharashtra</option><option value="up">Uttar Pradesh</option>' +
            '<option value="karnataka">Karnataka</option><option value="tn">Tamil Nadu</option>' +
          '</select></div>' +
        '</div>' +
        '<button class="action" type="button" onclick="apCalcFee()">Calculate (Approx)</button>' +
        '<div id="apFeeOut"></div>' +
      '</div>' +

      // 4. Holidays
      '<div id="apHoliday" class="subpanel">' +
        '<h3>Court Holidays / Vacation Note</h3>' +
        '<div class="grid2">' +
          '<div><label>State</label><input id="apHolState" placeholder="Maharashtra / UP / Delhi..." /></div>' +
          '<div><label>Court</label><input id="apHolCourt" placeholder="District / High Court" /></div>' +
        '</div>' +
        '<label>Holiday / Vacation Note</label>' +
        '<textarea id="apHolNote" rows="2" placeholder="e.g. Summer vacation 1 Jun–30 Jun; local holidays..."></textarea>' +
        '<button class="action" type="button" onclick="apSaveHol()">💾 Save Holiday Note</button>' +
        '<div id="apHolOut"></div>' +
        '<div class="row" style="margin-top:8px;">' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://ecourts.gov.in">eCourts Holidays ↗</a>' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://main.sci.gov.in/vacation">SC Vacation ↗</a>' +
        '</div>' +
      '</div>' +

      // 5. Certified Copy
      '<div id="apCCopy" class="subpanel">' +
        '<h3>Certified Copy Application</h3>' +
        '<div class="grid2">' +
          '<div><label>Court</label><input id="apCcCourt" placeholder="Court of ..." /></div>' +
          '<div><label>Case No / CNR</label><input id="apCcCase" placeholder="Case No." /></div>' +
        '</div>' +
        '<label>Applicant Name & Address</label><input id="apCcApp" placeholder="Applicant name, address" />' +
        '<label>Documents Required</label><textarea id="apCcDoc" rows="2" placeholder="e.g. Certified copy of order dated... / chargesheet / FIR / evidence"></textarea>' +
        '<label>Reason (optional)</label><input id="apCcReason" placeholder="For appeal / record / client" />' +
        '<button class="action" type="button" onclick="apGenCC()">Generate Application</button>' +
        '<div id="apCcOut" class="draft-output" style="display:none;"></div>' +
        '<div id="apCcBtns" style="display:none;margin-top:6px;">' +
          '<button class="action green" type="button" onclick="apCopyCC()">📋 Copy</button>' +
          '<button class="action" type="button" onclick="apSaveCC()">💾 Diary</button>' +
          '<button class="action gray" type="button" onclick="window.print()">🖨️ Print</button>' +
        '</div>' +
      '</div>' +

      // 6. Templates
      '<div id="apTempl" class="subpanel">' +
        '<h3>Witness Summons / NBW / Notice Templates</h3>' +
        '<label>Template Type</label>' +
        '<select id="apTplType">' +
          '<option value="summon">Witness Summons Application</option>' +
          '<option value="nbw">NBW Application (Bailable/Non-bailable)</option>' +
          '<option value="notice">Notice u/s BNSS / CrPC / Civil</option>' +
          '<option value="contempt">Contempt / Compliance Application</option>' +
        '</select>' +
        '<div class="grid2">' +
          '<div><label>Court</label><input id="apTplCourt" placeholder="Court name" /></div>' +
          '<div><label>Case No.</label><input id="apTplCase" placeholder="Case No." /></div>' +
        '</div>' +
        '<label>Party Names (Applicant / Opposite)</label><input id="apTplParty" placeholder="A vs B" />' +
        '<label>Facts / Prayer Details</label><textarea id="apTplFacts" rows="2" placeholder="Brief facts/prayer"></textarea>' +
        '<button class="action" type="button" onclick="apGenTpl()">Generate Template</button>' +
        '<div id="apTplOut" class="draft-output" style="display:none;"></div>' +
        '<div id="apTplBtns" style="display:none;margin-top:6px;">' +
          '<button class="action green" type="button" onclick="apCopyTpl()">📋 Copy</button>' +
          '<button class="action" type="button" onclick="apSaveTpl()">💾 Diary</button>' +
        '</div>' +
      '</div>' +

      // 7. Sentencing
      '<div id="apSent" class="subpanel">' +
        '<h3>Sentencing / Punishment Range (Quick Reference)</h3>' +
        '<label>Offence</label>' +
        '<select id="apSentType">' +
          '<option value="murder">Murder — BNS 103</option>' +
          '<option value="attempt_murder">Attempt to Murder — BNS 109</option>' +
          '<option value="cheating">Cheating — BNS 318</option>' +
          '<option value="theft">Theft — BNS 303</option>' +
          '<option value="cheque">Cheque Bounce — Sec 138 NI Act</option>' +
          '<option value="dv">Domestic Violence — DV Act</option>' +
          '<option value="posh">POSH Act — 2013</option>' +
          '<option value="pocso">POCSO Act</option>' +
          '<option value="scst">SC/ST Atrocities Act</option>' +
        '</select>' +
        '<button class="action" type="button" onclick="apCalcSent()">Show Range</button>' +
        '<div id="apSentOut"></div>' +
        '<p style="font-size:11.5px;color:var(--muted);">Yeh sirf general reference hai; latest amendments, mandatory minimum, aggravation/mitigation court ke hisaab se verify karein.</p>' +
      '</div>' +

      // 8. Draft Review
      '<div id="apReview" class="subpanel">' +
        '<h3>Draft Review Checklist</h3>' +
        '<div id="apRevChecks"></div>' +
        '<div id="apRevScore" style="margin-top:8px;font-size:12.5px;color:var(--muted);"></div>' +
      '</div>';
  }

  window.apOpenPanel = function(){
    ensureProTab();
    var subtabs=document.getElementById('advSubtabs');
    var ps=document.querySelectorAll('#advocate .subpanel');
    var bs=document.querySelectorAll('#advocate .sub-btn');
    ps.forEach(function(p){p.classList.remove('active');});
    bs.forEach(function(b){b.classList.remove('active');});
    var p=document.getElementById('apProPanel');
    if(p) p.classList.add('active');
    var btn=document.getElementById('apProBtn');
    if(btn) btn.classList.add('active');
    setTimeout(renderReviewChecks, 50);
  };

  window.apShow = function(id, btn){
    var wrap=document.getElementById('apProPanel');
    if(!wrap) return;
    wrap.querySelectorAll('.subpanel').forEach(function(p){p.classList.remove('active');});
    wrap.querySelectorAll('.sub-btn').forEach(function(b){b.classList.remove('active');});
    var t=document.getElementById(id); if(t) t.classList.add('active');
    if(btn) btn.classList.add('active');
  };

  // ===== Case Law =====
  window.apSearchIK = function(){
    var q=val('apClQ'); if(!q){toast('Search keyword likhein');return;}
    window.open('https://indiankanoon.org/search/?formInput='+encodeURIComponent(q),'_blank');
  };
  window.apSearchSCC = function(){
    var q=val('apClQ'); if(!q){toast('Search keyword likhein');return;}
    window.open('https://www.scconline.com/','_blank');
  };
  window.apSearchManu = function(){
    var q=val('apClQ'); if(!q){toast('Search keyword likhein');return;}
    window.open('https://www.manupatrafast.com/','_blank');
  };
  window.apSearchCourtListener = function(){
    var q=val('apClQ'); if(!q){toast('Search keyword likhein');return;}
    window.open('https://www.courtlistener.com/?q='+encodeURIComponent(q),'_blank');
  };
  window.apSaveSearch = function(){
    var q=val('apClQ'); if(!q){toast('Keyword likhein');return;}
    var arr=store('ld_ap_searches');
    arr.unshift({id:Date.now(),q:q,date:new Date().toLocaleString('en-IN')});
    setStore('ld_ap_searches',arr);
    toast('Search saved');
    document.getElementById('apClOut').innerHTML = '<div class="sub-card"><strong>Saved Searches</strong>' +
      arr.slice(0,6).map(function(x){return '<div style="font-size:12.5px;margin-top:5px;">'+esc(x.q)+' <button class="link-btn" type="button" onclick="apRunSavedIK(\''+encodeURIComponent(x.q)+'\')">IK ↗</button></div>';}).join('') + '</div>';
  };
  window.apRunSavedIK = function(q){
    window.open('https://indiankanoon.org/search/?formInput='+encodeURIComponent(decodeURIComponent(q)),'_blank');
  };

  // ===== Limitation+ =====
  var LIM_DATA = {
    cheque: {hi:'Cheque Bounce (Sec 138)',rules:[['Demand Notice last date',30],['15 days payment window',45],['Complaint last date',75]]},
    consumer: {hi:'Consumer Complaint',rules:[['Limitation (2 years)',730]]},
    fir: {hi:'FIR Refusal',rules:[['SP/DCP representation',7],['Magistrate Sec 175(3)',14]]},
    civil: {hi:'Civil Suit / Recovery',rules:[['General limitation',1095]]},
    appeal_hc: {hi:'Criminal Appeal HC',rules:[['Appeal limitation',60]]},
    appeal_sessions: {hi:'Appeal to Sessions',rules:[['Appeal limitation',30]]},
    review: {hi:'Review Petition',rules:[['Review limitation',30]]},
    mact: {hi:'MACT Claim',rules:[['Claim limitation',180]]},
    dv: {hi:'DV Act Application',rules:[['No fixed limitation (prompt filing)',0]]}
  };
  function addDaysExclSun(base,days,exclSun){
    var cur=new Date(base.getTime()), c=0;
    while(c<days){ cur.setDate(cur.getDate()+1); if(exclSun && cur.getDay()===0) continue; c++; }
    return cur;
  }
  window.apCalcLim = function(){
    var t=val('apLimType'), d=val('apLimDate'), ex=val('apLimSun')==='yes';
    var out=document.getElementById('apLimOut');
    if(!d){ out.innerHTML='<div class="res-item">Date select karein</div>'; return; }
    var base=new Date(d), data=LIM_DATA[t]||LIM_DATA.civil;
    var h='<div class="result-box"><h3>'+esc(data.hi)+'</h3><ul>';
    data.rules.forEach(function(r){
      var dt = r[1] ? addDaysExclSun(base,r[1],ex) : base;
      h += '<li>'+esc(r[0])+': <strong>'+dt.toLocaleDateString('en-IN')+'</strong>'+(r[1]?' (+'+r[1]+' days)':'')+'</li>';
    });
    h += '</ul><small style="color:var(--muted);">Exclude Sundays: '+(ex?'Yes':'No')+' • Court holidays verify karein.</small></div>';
    out.innerHTML=h;
  };

  // ===== Court Fee =====
  window.apCalcFee = function(){
    var type=val('apFeeType'), amt=parseFloat(val('apFeeAmt')||'0'), st=val('apFeeState');
    var out=document.getElementById('apFeeOut');
    if(!amt || amt<=0){ out.innerHTML='<div class="res-item">Amount daalein</div>'; return; }
    var rate=0.075, min=100, max=150000;
    if(st==='delhi'){rate=0.075;min=200;max=200000;}
    else if(st==='maharashtra'){rate=0.06;min=200;max=300000;}
    else if(st==='karnataka'){rate=0.05;min=100;max=200000;}
    else if(st==='tn'){rate=0.075;min=100;max=200000;}
    if(type==='consumer'||type==='cheque'){rate=0;min=0;max=0;}
    var courtFee = (type==='saledeed'||type==='gift'||type==='poa'||type==='rent') ? 0 : Math.min(max,Math.max(min,Math.round(amt*rate)));
    var stamp = 0;
    if(type==='saledeed') stamp = Math.round(amt*0.06);
    else if(type==='gift') stamp = Math.round(amt*0.03);
    else if(type==='poa') stamp = Math.round(amt*0.001)+500;
    else if(type==='rent') stamp = 500;
    out.innerHTML='<div class="result-box"><h3>Approx Calculation</h3>' +
      '<p><strong>Court Fee:</strong> ₹'+courtFee.toLocaleString('en-IN')+'</p>' +
      (stamp?'<p><strong>Estimated Stamp:</strong> ₹'+stamp.toLocaleString('en-IN')+'</p>':'') +
      '<p style="font-size:12px;color:var(--warn);">Approx only—state slabs, exemptions aur deed nature verify karein.</p></div>';
  };

  // ===== Holidays =====
  window.apSaveHol = function(){
    var s=val('apHolState'), c=val('apHolCourt'), n=val('apHolNote');
    if(!s && !n){toast('State ya note daalein');return;}
    var arr=store('ld_ap_holidays');
    arr.unshift({id:Date.now(),s:s,c:c,n:n,date:new Date().toLocaleString('en-IN')});
    setStore('ld_ap_holidays',arr);
    toast('Holiday note saved');
    document.getElementById('apHolOut').innerHTML='<div class="sub-card"><strong>Saved</strong>'+
      arr.slice(0,5).map(function(x){return '<div style="font-size:12.5px;margin-top:4px;">'+esc(x.s)+' — '+esc(x.c)+': '+esc(x.n)+'</div>';}).join('')+'</div>';
  };

  // ===== Certified Copy =====
  window.apGenCC = function(){
    var court=val('apCcCourt')||'[Court]', cs=val('apCcCase')||'[Case No]',
        app=val('apCcApp')||'[Applicant Name]', docs=val('apCcDoc')||'[Documents]',
        reason=val('apCcReason')||'[Reason]';
    var txt='APPLICATION FOR CERTIFIED COPY\nDate: '+new Date().toLocaleDateString('en-IN')+
      '\n\nBefore the Copying Section, '+court+
      '\n\nCase: '+cs+'\nApplicant: '+app+
      '\n\nRespected Sir/Madam,\n1. Applicant is a party/authorized representative in the above matter.\n2. Certified copies of following documents are required:\n'+docs+
      '\n3. Purpose: '+reason+
      '\n\nPrayer: Kindly provide certified copies at the earliest after due fee and formalities.\n\nSincerely,\n'+app;
    window._apCcTxt=txt;
    var out=document.getElementById('apCcOut'); out.innerText=txt; out.style.display='block';
    document.getElementById('apCcBtns').style.display='block';
  };
  window.apCopyCC=function(){ if(window._apCcTxt) copySafe(window._apCcTxt,'Copied!'); };
  window.apSaveCC=function(){ if(window._apCcTxt) saveDiary(window._apCcTxt); };

  // ===== Templates =====
  window.apGenTpl = function(){
    var t=val('apTplType'), court=val('apTplCourt')||'[Court]', cs=val('apTplCase')||'[Case No]',
        party=val('apTplParty')||'[Party A] vs [Party B]', facts=val('apTplFacts')||'[Facts]';
    var today=new Date().toLocaleDateString('en-IN'), txt='';
    if(t==='summon'){
      txt='APPLICATION FOR WITNESS SUMMONS\n\nBefore '+court+'\nCase No: '+cs+'\n'+party+
        '\n\nRespected Sir/Madam,\n1. The following witness(es) are material for just decision of the case.\n2. Details/Facts: '+facts+
        '\n\nPrayer: Kindly issue summons to the witness(es) for attendance on the next date.\n\nDate: '+today+'\nApplicant/Advocate';
    } else if(t==='nbw'){
      txt='APPLICATION FOR NON-BAILABLE WARRANT / BAILABLE WARRANT\n\nBefore '+court+'\nCase No: '+cs+'\n'+party+
        '\n\nRespected Sir/Madam,\n1. Opposite party/witness is avoiding service/appearance despite notice.\n2. Details: '+facts+
        '\n\nPrayer: Kindly issue NBW/BW against the said person to secure attendance.\n\nDate: '+today+'\nApplicant/Advocate';
    } else if(t==='notice'){
      txt='NOTICE\n\nTo,\n[Noticee]\n\nSubject: Notice regarding '+cs+
        '\n\n1. Facts: '+facts+
        '\n2. You are hereby called upon to appear/respond as per law.\n\nDate: '+today+'\nThrough Counsel/Authority';
    } else {
      txt='APPLICATION FOR CONTEMPT / COMPLIANCE\n\nBefore '+court+'\nCase No: '+cs+'\n'+party+
        '\n\nRespected Sir/Madam,\n1. The order dated ____ has not been complied with.\n2. Details: '+facts+
        '\n\nPrayer: Initiate contempt proceedings / direct compliance.\n\nDate: '+today+'\nApplicant/Advocate';
    }
    window._apTplTxt=txt;
    var out=document.getElementById('apTplOut'); out.innerText=txt; out.style.display='block';
    document.getElementById('apTplBtns').style.display='block';
  };
  window.apCopyTpl=function(){ if(window._apTplTxt) copySafe(window._apTplTxt,'Copied!'); };
  window.apSaveTpl=function(){ if(window._apTplTxt) saveDiary(window._apTplTxt); };

  // ===== Sentencing =====
  var SENT = {
    murder:'BNS 103 — Death or imprisonment for life + fine (court discretion; verify latest provisions).',
    attempt_murder:'BNS 109 — Up to life or imprisonment up to 10 years + fine; grievous hurt cases higher.',
    cheating:'BNS 318 — Up to 7 years + fine (simple cheating up to 3 years; dishonest delivery up to 7 years).',
    theft:'BNS 303 — Up to 3 years or fine or both (aggravated forms higher).',
    cheque:'Sec 138 NI Act — Up to 2 years imprisonment or fine up to twice the cheque amount or both.',
    dv:'DV Act — Protection/Residence/Compensation orders; breach punishable up to 1 year (approx; verify).',
    posh:'POSH Act — Departmental/IC action; penalties vary; criminal provisions separate.',
    pocso:'POCSO — Minimum 7 years to life depending on offence (verify latest amendments).',
    scst:'SC/ST Act — Minimum 6 months to life depending on offence; enhanced protections.'
  };
  window.apCalcSent = function(){
    var t=val('apSentType');
    document.getElementById('apSentOut').innerHTML='<div class="result-box"><h3>'+esc(t)+'</h3><p>'+esc(SENT[t]||'')+'</p></div>';
  };

  // ===== Draft Review Checklist =====
  function renderReviewChecks(){
    var box=document.getElementById('apRevChecks');
    if(!box || box.children.length) return;
    var items=[
      'Cause title me Court, Case No., Party names sahi hain',
      'Jurisdiction (pecuniary/territorial) sahi hai',
      'Limitation me case hai (ya condonation application hai)',
      'Maintainability / cause of action clearly pleaded',
      'Relief / prayer specific hai',
      'Facts chronological + annexures referenced hain',
      'Affidavit / verification attached hai',
      'Court fee / stamp duty check kiya hai',
      'Vakalatnama attached hai',
      'Signed by party/advocate properly',
      'Copies for service / e-filing ready hain'
    ];
    var h='';
    items.forEach(function(it,i){
      h += '<label class="check-item"><input type="checkbox" onchange="apRevScore()" /><span>'+esc(it)+'</span></label>';
    });
    box.innerHTML=h;
  }
  window.apRevScore = function(){
    var checked=document.querySelectorAll('#apRevChecks input:checked').length;
    var total=document.querySelectorAll('#apRevChecks input').length;
    var pct=Math.round((checked/total)*100);
    var el=document.getElementById('apRevScore');
    if(el) el.innerHTML='Checked '+checked+'/'+total+' ('+pct+'%) — '+(pct===100?'Ready!':'Pending items!');
  };

  // Wrap setLang for labels
  var origSetLang=window.setLang;
  if(typeof origSetLang==='function'){
    window.setLang=function(l){
      origSetLang(l);
      setTimeout(function(){
        var b=document.getElementById('apProBtn');
        if(b) b.innerText='Pro Tools';
      },30);
    };
  }

  function init(){
    ensureProTab();
    renderReviewChecks();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();