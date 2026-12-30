var lang = 'hi';
window.onerror = function(m){ var s=document.getElementById('jsStatus'); if(s) s.innerText='❌ Error: '+m; };

function setLang(l){
  lang = l;
  var t = UI_TEXT[lang];
  document.getElementById('langBtn').innerText = lang === 'hi' ? 'English' : 'हिंदी';
  document.getElementById('subTitle').innerText = t.sub;
  document.getElementById('discText').innerText = t.disc;
  var btns = document.querySelectorAll('.tab-btn');
  for(var i=0;i<t.tabs.length;i++) btns[i].innerText = t.tabs[i];
  document.getElementById('triageH').innerText = t.triageH;
  document.getElementById('triageL').innerText = t.triageL;
  document.getElementById('checkH').innerText = t.checkH;
  document.getElementById('docL').innerText = t.docL;
  document.getElementById('draftH').innerText = t.draftH;
  document.getElementById('genDraftBtn').innerText = t.genBtn;
  document.getElementById('copyBtn').innerText = t.copyBtn;
  document.getElementById('waBtn').innerText = t.waBtn;
  document.getElementById('saveBtn').innerText = t.saveBtn;
  document.getElementById('printBtn').innerText = t.printBtn;
  document.getElementById('diaryH').innerText = t.diaryH;
  document.getElementById('diarySub').innerText = t.diarySub;
  document.getElementById('advH').innerText = t.advH;
  document.getElementById('advNote').innerText = t.advNote;
  var sb = document.querySelectorAll('.sub-btn');
  for(var j=0;j<t.subTabs.length;j++) sb[j].innerText = t.subTabs[j];
  document.getElementById('limH').innerText = t.limH;
  document.getElementById('limCaseL').innerText = t.limCaseL;
  document.getElementById('limDateL').innerText = t.limDateL;
  document.getElementById('limBtn').innerText = t.limBtn;
  document.getElementById('intakeH').innerText = t.intakeH;
  document.getElementById('courtH').innerText = t.courtH;
  document.getElementById('courtTypeL').innerText = t.courtTypeL;
  renderTriage(); renderChecklist(); renderDiary();
}

function showTab(id, btn){
  var ps=document.querySelectorAll('.panel'), bs=document.querySelectorAll('.tab-btn');
  ps.forEach(function(p){p.classList.remove('active')});
  bs.forEach(function(b){b.classList.remove('active')});
  document.getElementById(id).classList.add('active');
  btn.classList.add('active');
  if(id==='diary') renderDiary();
}

function showSub(id, btn){
  document.querySelectorAll('.subpanel').forEach(function(p){p.classList.remove('active')});
  document.querySelectorAll('.sub-btn').forEach(function(b){b.classList.remove('active')});
  document.getElementById(id).classList.add('active');
  btn.classList.add('active');
}

function renderTriage(){
  var val=document.getElementById('issueSelect').value, box=document.getElementById('triageResult');
  if(!val){box.innerHTML='';return;}
  var d=TRIAGE_DATA[val][lang] || TRIAGE_DATA[val].en;
  var t=UI_TEXT[lang];
  var h='<div class="result-box"><h3>'+d.title+'</h3><div>';
  d.laws.forEach(function(l){h+='<span class="badge">'+l+'</span>'});
  h+='</div><div>';
  d.links.forEach(function(l){h+='<a class="link-btn" target="_blank" href="'+l[1]+'">'+l[0]+' ↗</a>'});
  h+='</div><h3>'+t.stepsH+'</h3><ul>';
  d.steps.forEach(function(s){h+='<li>'+s+'</li>'});
  h+='</ul><h3>'+t.docsH+'</h3><ul>';
  d.docs.forEach(function(x){h+='<li>'+x+'</li>'});
  box.innerHTML=h+'</ul></div>';
}

function renderChecklist(){
  var val=document.getElementById('docSelect').value, area=document.getElementById('checklistArea');
  if(!val){area.innerHTML='';return;}
  var items=CHECKLIST_DATA[val][lang] || CHECKLIST_DATA[val].en;
  var h='<div class="score-bar"><div id="scoreFill" class="score-fill"></div></div><div id="scoreText" style="font-size:12px;color:#94a3b8;margin-bottom:7px;">0 / '+items.length+'</div>';
  items.forEach(function(it){
    h+='<label class="check-item"><input type="checkbox" onchange="updateScore('+items.length+')" /><span>'+it+'</span></label>';
  });
  area.innerHTML=h;
}

function updateScore(total){
  var c=document.querySelectorAll('#checklistArea input[type="checkbox"]:checked').length;
  var pct=Math.round((c/total)*100);
  document.getElementById('scoreFill').style.width=pct+'%';
  document.getElementById('scoreText').innerText=c+' / '+total+' ('+pct+'% Safe)';
}

function generateDraft(){
  var type=document.getElementById('draftType').value;
  var sName=document.getElementById('senderName').value || "[Name]";
  var sPhone=document.getElementById('senderPhone').value || "[Mobile]";
  var sAddr=document.getElementById('senderAddress').value || "[Address]";
  var oName=document.getElementById('oppName').value || "[Opposite Party]";
  var oAddr=document.getElementById('oppAddress').value || "[Opposite Address]";
  var amt=document.getElementById('amount').value || "[Amount/Detail]";
  var inc=document.getElementById('incident').value || "[Details]";
  var today=new Date().toLocaleDateString('en-IN');
  var sub="", body="";
  if(type==='salary_notice'){
    sub="LEGAL NOTICE FOR RECOVERY OF UNPAID SALARY / DUES";
    body="Under instructions from "+sName+" ("+sAddr+", Mob: "+sPhone+"), I serve upon you "+oName+" ("+oAddr+"):\n1. My client was employed with you and discharged duties diligently.\n2. Rs. "+amt+" is due towards unpaid salary/dues.\n3. Despite repeated requests, payment was not made.\n4. Details: "+inc+"\n\nPay Rs. "+amt+" within 15 days, failing which proceedings before Labour Commissioner / Labour Court shall follow.";
  } else if(type==='deposit_notice'){
    sub="LEGAL NOTICE FOR REFUND OF SECURITY DEPOSIT";
    body="To, "+oName+", "+oAddr+"\n\n1. "+sName+" ("+sAddr+", Mob: "+sPhone+") was tenant for: "+amt+".\n2. Premises was vacated and dues cleared.\n3. Despite requests, security deposit is not refunded.\n4. Details: "+inc+"\n\nRefund deposit within 15 days, failing which civil/rent proceedings shall follow.";
  } else if(type==='fir_app'){
    sub="WRITTEN COMPLAINT FOR REGISTRATION OF FIR / ZERO FIR";
    body="To,\nThe Station House Officer / Superintendent of Police\n"+oAddr+"\n\nI, "+sName+" ("+sAddr+", Mob: "+sPhone+"), report a cognizable offence against "+oName+" ("+oAddr+"):\nDetails: "+inc+"\n\nPlease register FIR/Zero FIR and provide free copy under BNSS 2023 Sec 173/175. Failing action within 7 days, I shall approach Magistrate u/s 175(3) BNSS.";
  } else if(type==='cheque_notice'){
    sub="STATUTORY DEMAND NOTICE UNDER SECTION 138 NI ACT";
    body="To, "+oName+", "+oAddr+"\n\n1. You issued cheque amounting to Rs. "+amt+" towards legally enforceable debt.\n2. Cheque was dishonoured with return memo.\n3. Details: "+inc+"\n\nUnder Sec 138 NI Act, pay Rs. "+amt+" within 15 days of receipt, failing which criminal complaint shall be filed before Magistrate.";
  } else if(type==='consumer_draft'){
    sub="CONSUMER COMPLAINT DRAFT (CONSUMER PROTECTION ACT 2019)";
    body="Before District Consumer Disputes Redressal Commission\nComplainant: "+sName+", "+sAddr+", Mob: "+sPhone+"\nOpposite Party: "+oName+", "+oAddr+"\n\nSubject: Defective product/deficiency in service regarding "+amt+"\n\nFacts: "+inc+"\n\nPrayer: Refund/Replacement of Rs. "+amt+", compensation for mental agony and litigation costs.";
  } else {
    sub="COMPLAINT FOR CYBER FRAUD / ONLINE OFFENCE";
    body="To,\nCyber Crime Cell / SHO\n"+oAddr+"\n\nI, "+sName+" ("+sAddr+", Mob: "+sPhone+"), report online fraud against "+oName+" involving "+amt+".\nDetails: "+inc+"\n\nRequest: Freeze beneficiary account, register FIR/Zero FIR under IT Act 2000 & BNSS 2023.";
  }
  var fullText=sub+"\nDate: "+today+"\n\nFrom:\n"+sName+"\n"+sAddr+"\nMobile: "+sPhone+"\n\nTo:\n"+oName+"\n"+oAddr+"\n\n"+body+"\n\nSincerely,\n"+sName;
  var out=document.getElementById('draftOutput');
  out.innerText=fullText; out.style.display='block';
  document.getElementById('draftButtons').style.display='block';
}

function copyDraft(){
  var txt=document.getElementById('draftOutput').innerText;
  if(navigator.clipboard){navigator.clipboard.writeText(txt).then(function(){alert('Copied!');});}
  else alert('Select and copy manually.');
}

function shareWhatsApp(){
  window.open('https://wa.me/?text='+encodeURIComponent(document.getElementById('draftOutput').innerText),'_blank');
}

function saveToDiaryText(txt){
  if(!txt) return;
  var diary=JSON.parse(localStorage.getItem('legaldesk_diary')||'[]');
  diary.unshift({date:new Date().toLocaleString('en-IN'),text:txt});
  localStorage.setItem('legaldesk_diary',JSON.stringify(diary.slice(0,25)));
  alert('Saved to Diary!');
}

function saveToDiary(){ saveToDiaryText(document.getElementById('draftOutput').innerText); }

function renderDiary(){
  var list=document.getElementById('diaryList');
  if(!list) return;
  var diary=JSON.parse(localStorage.getItem('legaldesk_diary')||'[]');
  if(!diary.length){ list.innerHTML='<p style="font-size:13px;color:var(--muted);">'+UI_TEXT[lang].emptyDiary+'</p>'; return; }
  var h='';
  diary.forEach(function(it,idx){
    h+='<div class="diary-item"><strong>'+it.date+'</strong><pre>'+it.text+'</pre><button class="action red" onclick="deleteDiary('+idx+')">Delete</button></div>';
  });
  list.innerHTML=h;
}

function deleteDiary(idx){
  var diary=JSON.parse(localStorage.getItem('legaldesk_diary')||'[]');
  diary.splice(idx,1);
  localStorage.setItem('legaldesk_diary',JSON.stringify(diary));
  renderDiary();
}

function calcLimitation(){
  var key=document.getElementById('limCase').value;
  var dVal=document.getElementById('limDate').value;
  var out=document.getElementById('limResult');
  if(!dVal){ out.innerHTML='<div class="res-item">Please select a date.</div>'; return; }
  var base=new Date(dVal);
  var obj=LIMITATION_CASES[key][lang] || LIMITATION_CASES[key].en;
  var h='<div class="res-item"><strong>'+obj.name+'</strong><ul>';
  obj.rules.forEach(function(r){
    var dt=new Date(base.getTime()+(r[1]*86400000));
    h+='<li>'+r[0]+': <strong>'+dt.toLocaleDateString('en-IN')+'</strong> (+'+r[1]+' days)</li>';
  });
  out.innerHTML=h+'</ul><small style="color:#94a3b8;">Note: Dates excluding court holidays; verify court calendar.</small></div>';
}

function genIntake(){
  var c=document.getElementById('inClient').value||"[Client]";
  var o=document.getElementById('inOpp').value||"[Opposite]";
  var f=document.getElementById('inForum').value||"[Court/Forum]";
  var x=document.getElementById('inFacts').value||"[Facts]";
  var n=document.getElementById('inNext').value||"[Next Date]";
  var txt="CLIENT INTAKE / CASE BRIEF\nDate: "+new Date().toLocaleDateString('en-IN')+
    "\n\nClient: "+c+"\nOpposite Party: "+o+"\nCourt / Forum: "+f+"\nNext Date / Priority: "+n+
    "\n\nFacts & Relief:\n"+x+"\n\nChecklist: ID Proof | Cause documents | Notices | Affidavit | Vakalatnama";
  var out=document.getElementById('intakeOutput');
  out.innerText=txt; out.style.display='block';
  document.getElementById('advSaveBtn').style.display='block';
}

function saveIntake(){ saveToDiaryText(document.getElementById('intakeOutput').innerText); }

function genCourtDraft(){
  var t=document.getElementById('courtType').value;
  var cName=document.getElementById('cvClient').value||"[Client/Appellant]";
  var oName=document.getElementById('cvOpp').value||"[Opposite Party]";
  var court=document.getElementById('cvCourt').value||"[Court Name]";
  var dt=new Date().toLocaleDateString('en-IN');
  var txt="";
  if(t==='vakalatnama'){
    txt="VAKALATNAMA\n\nIn the Court of "+court+"\nCase No: _____\n"+cName+" ... Plaintiff/Complainant/Petitioner\nVersus\n"+oName+" ... Defendant/Respondent\n\nI/We, the above named party, do hereby appoint and retain the Advocate to act, appear and plead on my/our behalf in the above matter and all proceedings connected thereto.\n\nDate: "+dt+"\nSignature of Party: __________\nAccepted by Advocate: __________";
  } else if(t==='affidavit'){
    txt="AFFIDAVIT\n\nI, "+cName+", do hereby solemnly affirm and state as under:\n1. That I am the deponent/party in the above case and competent to swear this affidavit.\n2. That the facts stated in the accompanying application/petition are true and correct to my knowledge.\n3. That no part of it is false and nothing material has been concealed.\n\nDeponent: "+cName+"\nDate: "+dt+"\nPlace: __________";
  } else {
    txt="APPLICATION UNDER SECTION 175(3) BNSS 2023 (FOR FIR NOT REGISTERED)\n\nBefore "+court+"\nApplicant: "+cName+"\nOpposite: "+oName+"\n\nRespected Sir/Madam,\n1. That the Applicant lodged written complaint dated _____ before Police Station _____ regarding cognizable offence.\n2. That despite request, FIR was not registered.\n3. That this application is moved under Sec 175(3) BNSS 2023 directing registration/investigation.\n\nPrayer: Direct concerned police to register FIR and investigate.\n\nDate: "+dt+"\nApplicant: "+cName;
  }
  var out=document.getElementById('advDraftOutput');
  out.innerText=txt; out.style.display='block';
}

function copyAdvDraft(){ if(navigator.clipboard) navigator.clipboard.writeText(document.getElementById('advDraftOutput').innerText); alert('Copied!'); }
function saveAdvDraft(){ saveToDiaryText(document.getElementById('advDraftOutput').innerText); }

document.getElementById('jsStatus').innerText='✅ App Ready v2.0';
function toggleLang(){
  var next = (lang === 'hi') ? 'en' : 'hi';
  setLang(next);

  var mapIssue = next === 'hi'
  ? ['-- चुनें --','वेतन / नौकरी के पैसे','पुलिस FIR मना कर रही','किराया / डिपॉजिट','उपभोक्ता शिकायत','चेक बाउंस','साइबर क्राइम / धोखाधड़ी','प्रॉपर्टी / बिल्डर डिले','महिला सुरक्षा / घरेलू हिंसा','ट्रैफिक चालान / RTO','PF / EPFO पैसे नहीं निकले']
  : ['-- Select --','Salary / Job Dues','Police FIR Refusal','Rent / Deposit','Consumer Complaint','Cheque Bounce','Cyber Crime / Fraud','Property / Builder Delay','Women Safety / DV','Traffic Challan / RTO','PF / EPFO Withdrawal'];

  var iss = document.getElementById('issueSelect');
  for(var i=0; i<iss.options.length; i++){
    iss.options[i].text = mapIssue[i];
  }

  document.getElementById('jsStatus').innerText = '✅ App Ready v2.0 (' + next.toUpperCase() + ')';
  if(document.getElementById('lawlib')){ renderMapper(); renderBooks(); }
}
function shareApp(){
  var url = 'https://freegfpgan.github.io/legaldesk/';
  var msg = 'Free Legal Self-Help & Advocate Desk (No login, No tracking): ' + url;
  if(navigator.share){
    navigator.share({title:'LegalDesk India', text:msg, url:url});
  } else {
    window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
  }
}
function renderMapper(){
  var el = document.getElementById('mapSearch');
  var box = document.getElementById('mapResult');
  if(!el || !box || typeof SECTION_MAPPER === 'undefined') return;
  var q = (el.value || '').trim().toLowerCase();
  var list = SECTION_MAPPER.filter(function(x){
    var text = (x.old+' '+x.new+' '+x.hi+' '+x.en+' '+x.k).toLowerCase();
    return !q || text.indexOf(q) !== -1;
  });
  if(!list.length){
    box.innerHTML = '<div class="map-card">कोई मैच नहीं मिला।</div>';
    return;
  }
  var h = '';
  list.slice(0, 40).forEach(function(x){
    var meaning = (lang === 'hi') ? x.hi : x.en;
    h += '<div class="map-card"><strong>'+x.old+'</strong><span class="map-arrow">→</span><strong>'+x.new+'</strong><div style="margin-top:4px;color:#cbd5e1;">'+meaning+'</div></div>';
  });
  box.innerHTML = h;
}

function renderBooks(){
  var box = document.getElementById('bookList');
  if(!box || typeof LAW_BOOKS === 'undefined') return;
  var h = '';
  LAW_BOOKS.forEach(function(b){
    var title = (lang === 'hi') ? b.hi : b.en;
    h += '<div class="diary-item"><strong>'+title+'</strong><div class="pdf-grid">'+
      '<a class="link-btn" href="pdfs/'+b.code+'_hi.pdf" target="_blank">📥 हिंदी PDF</a>'+
      '<a class="link-btn" href="pdfs/'+b.code+'_en.pdf" target="_blank">📥 English PDF</a>'+
      '</div><a class="link-btn" style="background:#475569;margin-top:6px;" href="'+b.off+'" target="_blank">🌐 Official Portal ↗</a></div>';
  });
  box.innerHTML = h;
}

renderMapper();
renderBooks();
function loadCaseInfo(){
  var c = JSON.parse(localStorage.getItem('legaldesk_case') || 'null');
  if(!c) return;
  document.getElementById('ctNo').value = c.no || '';
  document.getElementById('ctType').value = c.type || '';
  document.getElementById('ctCourt').value = c.court || '';
  document.getElementById('ctVaadi').value = c.vaadi || '';
  document.getElementById('ctPrativadi').value = c.prativadi || '';
  document.getElementById('ctAdv').value = c.adv || '';
  document.getElementById('ctNext').value = c.next || '';
  document.getElementById('ctLast').value = c.last || '';
  document.getElementById('ctStage').value = c.stage || 'admission';
  document.getElementById('ctNote').value = c.note || '';
  showCaseGuide(c);
}

function saveCaseInfo(){
  var c = {
    no: document.getElementById('ctNo').value.trim(),
    type: document.getElementById('ctType').value.trim(),
    court: document.getElementById('ctCourt').value.trim(),
    vaadi: document.getElementById('ctVaadi').value.trim(),
    prativadi: document.getElementById('ctPrativadi').value.trim(),
    adv: document.getElementById('ctAdv').value.trim(),
    next: document.getElementById('ctNext').value,
    last: document.getElementById('ctLast').value,
    stage: document.getElementById('ctStage').value,
    note: document.getElementById('ctNote').value.trim()
  };
  localStorage.setItem('legaldesk_case', JSON.stringify(c));
  showCaseGuide(c);
  alert('Case details save ho gaye!');
}

function showCaseGuide(c){
  var cd = document.getElementById('ctCountdown');
  if(c.next){
    var today = new Date(); today.setHours(0,0,0,0);
    var nxt = new Date(c.next); nxt.setHours(0,0,0,0);
    var diff = Math.ceil((nxt - today) / 86400000);
    cd.style.display = 'block';
    if(diff > 0) cd.innerText = '⏳ Agli sunwayi ' + diff + ' din baad (' + nxt.toLocaleDateString('en-IN') + ')';
    else if(diff === 0) cd.innerText = '🔔 Aaj sunwayi hai (' + nxt.toLocaleDateString('en-IN') + ')';
    else cd.innerText = '⚠️ Sunwayi date ' + Math.abs(diff) + ' din pehle thi — advocate se turant check karein!';
  } else {
    cd.style.display = 'none';
  }

  var st = CASE_STAGES[c.stage] || CASE_STAGES.admission;
  var s = st[lang] || st.en;
  var g = document.getElementById('ctStageGuide');
  g.innerHTML = '<div class="result-box"><h3>Current Stage: '+s.name+'</h3>'+
    '<p><strong>Matlab:</strong> '+s.meaning+'</p>'+
    '<p><strong>Agla Step:</strong> '+s.next+'</p>'+
    '<p><strong>Aapko Kya Karna Hai:</strong> '+s.todo+'</p>'+
    '<p><strong>Advocate se Poochein:</strong> '+s.ask+'</p></div>';

  var brief = 'CASE SUMMARY CARD\nDate: '+new Date().toLocaleDateString('en-IN')+
    '\n\nCase No / CNR: '+(c.no||'[Not entered]')+
    '\nCase Type: '+(c.type||'[Not entered]')+
    '\nCourt: '+(c.court||'[Not entered]')+
    '\nVaadi (Petitioner): '+(c.vaadi||'[Not entered]')+
    '\nPrativadi (Respondent): '+(c.prativadi||'[Not entered]')+
    '\nAdvocate: '+(c.adv||'[Not entered]')+
    '\nLast Hearing: '+(c.last||'—')+
    '\nLast Hearing Note: '+(c.note||'—')+
    '\nNext Hearing: '+(c.next||'—')+
    '\nCurrent Stage: '+s.name+
    '\nAgla Step: '+s.next+
    '\nDocuments to carry: '+s.todo+
    '\nAsk advocate: '+s.ask;
  var out = document.getElementById('ctBriefOut');
  out.innerText = brief;
  out.style.display = 'block';
  document.getElementById('ctActions').style.display = 'block';
}

function copyCaseBrief(){
  var txt = document.getElementById('ctBriefOut').innerText;
  if(navigator.clipboard){ navigator.clipboard.writeText(txt).then(function(){ alert('Copied!'); }); }
}
function shareCaseBrief(){
  var txt = document.getElementById('ctBriefOut').innerText;
  window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
}
function saveCaseBriefDiary(){
  saveToDiaryText(document.getElementById('ctBriefOut').innerText);
}

function renderCourtTerms(){
  var box = document.getElementById('ctTermsList');
  if(!box || typeof COURT_TERMS === 'undefined') return;
  var h = '';
  COURT_TERMS.forEach(function(x){
    var m = (lang === 'hi') ? x.hi : x.en;
    h += '<div class="map-card"><strong>'+x.t+'</strong><div style="color:#cbd5e1;margin-top:3px;">'+m+'</div></div>';
  });
  box.innerHTML = h;
}

loadCaseInfo();
renderCourtTerms();
function getCnrValue(){
  var el = document.getElementById('quickCnr');
  if(!el) return '';
  var v = (el.value || '').trim().toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(v.length !== 16){
    alert('CNR 16 अक्षरों का होना चाहिए (जैसे MHAU010012342023)।');
    return '';
  }
  return v;
}

function openCnrDirect(){
  var cnr = getCnrValue();
  if(!cnr) return;
  window.open('https://ecourtsindia.com/cnr/' + cnr, '_blank');
}

function openOfficialEcourts(){
  var cnr = getCnrValue();
  if(!cnr) return;
  if(navigator.clipboard){
    navigator.clipboard.writeText(cnr);
  }
  alert('CNR copy हो गया: ' + cnr + '\nअब eCourts पेज पर CNR paste करें और CAPTCHA भरें।');
  window.open('https://services.ecourts.gov.in/ecourtindia_v6/', '_blank');
}

function smsCnr(){
  var cnr = getCnrValue();
  if(!cnr) return;
  window.location.href = 'sms:9766899899?body=' + encodeURIComponent('ECOURTS ' + cnr);
}
function renderFreeAid(){
  var box = document.getElementById('freeAidBox');
  if(!box || typeof FREE_AID_INFO === 'undefined') return;
  var d = FREE_AID_INFO[lang] || FREE_AID_INFO.en;
  var h = '<div class="result-box"><h3>'+d.title+'</h3><div style="font-size:12px;color:#fde68a;margin:4px 0;">कौन पात्र है (Eligibility):</div><ul>';
  d.who.forEach(function(w){ h += '<li>'+w+'</li>'; });
  h += '</ul><div style="font-size:12px;color:#fde68a;margin:4px 0;">कैसे अप्लाई करें (Steps):</div><ul>';
  d.steps.forEach(function(s){ h += '<li>'+s+'</li>'; });
  h += '</ul><a class="link-btn" target="_blank" href="https://nalsa.gov.in">🌐 NALSA Portal ↗</a>';
  h += '<a class="link-btn" target="_blank" href="https://lokadalat.nic.in">⚖️ Lok Adalat ↗</a>';
  h += '<a class="link-btn" target="_blank" href="https://edaakhil.nic.in">🛒 e-Daakhil ↗</a></div>';
  box.innerHTML = h;
}

function renderHelplines(){
  var listBox = document.getElementById('helplineList');
  var searchEl = document.getElementById('helplineSearch');
  if(!listBox || typeof HELPLINES === 'undefined') return;
  var q = (searchEl && searchEl.value ? searchEl.value : '').trim().toLowerCase();
  var list = HELPLINES.filter(function(item){
    var text = (item.name_hi+' '+item.name_en+' '+item.cat_hi+' '+item.cat_en+' '+item.num+' '+item.desc_hi+' '+item.desc_en).toLowerCase();
    return !q || text.indexOf(q) !== -1;
  });
  if(!list.length){
    listBox.innerHTML = '<div class="map-card">कोई हेल्पलाइन नहीं मिली।</div>';
    return;
  }
  var h = '';
  list.forEach(function(x){
    var name = (lang === 'hi') ? x.name_hi : x.name_en;
    var cat = (lang === 'hi') ? x.cat_hi : x.cat_en;
    var desc = (lang === 'hi') ? x.desc_hi : x.desc_en;
    var callBtn = '<a class="link-btn" style="background:#16a34a;" href="tel:'+x.num+'">📞 Call '+x.disp+'</a>';
    var waBtn = '<a class="link-btn" style="background:#25D366;color:#000;" target="_blank" href="https://wa.me/91'+x.num+'?text='+encodeURIComponent('Hello, I need legal help regarding: ')+'">🟢 WhatsApp</a>';
    var siteBtn = x.url ? '<a class="link-btn" target="_blank" href="'+x.url+'">🌐 Portal ↗</a>' : '';
    h += '<div class="map-card"><div><span class="badge">'+cat+'</span><strong>'+name+'</strong></div>'+
         '<div style="color:#cbd5e1;margin:4px 0;font-size:12.5px;">'+desc+'</div>'+
         '<div>'+callBtn+waBtn+siteBtn+'</div></div>';
  });
  listBox.innerHTML = h;
}

renderFreeAid();
renderHelplines();