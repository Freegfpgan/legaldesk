var lang = 'en';
var deferredInstall = null;
window.addEventListener('beforeinstallprompt', function(e){
  e.preventDefault();
  deferredInstall = e;
  var b = document.getElementById('installBtn');
  if(b) b.style.display = 'inline-block';
});
function installApp(){
  if(deferredInstall){
    deferredInstall.prompt();
    deferredInstall.userChoice.then(function(){ deferredInstall = null; });
  } else {
    showToast('Chrome menu ⋮ → Add to Home screen');
  }
}
function showToast(msg){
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
}
function quickPick(val){
  var s = document.getElementById('issueSelect');
  if(!s) return;
  s.value = val;
  renderTriage();
  s.scrollIntoView({behavior:'smooth', block:'center'});
}
function copyTextSafe(txt, okMsg){
  if(navigator.clipboard && window.isSecureContext){
    navigator.clipboard.writeText(txt).then(function(){ showToast(okMsg || 'Copied!'); }).catch(function(){ fallbackCopy(txt, okMsg); });
  } else {
    fallbackCopy(txt, okMsg);
  }
}
function fallbackCopy(txt, okMsg){
  var ta = document.createElement('textarea');
  ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); showToast(okMsg || 'Copied!'); }
  catch(e){ alert('Copy failed, select manually.'); }
  document.body.removeChild(ta);
}
window.onerror = function(m){
  var s = document.getElementById('jsStatus');
  if(s) s.innerText = '❌ Error: ' + m;
};

function setLang(l){
  lang = l;
  try { localStorage.setItem('ld_lang', l); } catch(e){}
  var t = UI_TEXT[lang];
  var el;

  el = document.getElementById('langBtn'); if(el) el.innerText = lang === 'hi' ? 'English' : 'हिंदी';
  el = document.getElementById('subTitle'); if(el) el.innerText = t.sub;
  el = document.getElementById('discText'); if(el) el.innerText = t.disc;

  var tabNames = lang === 'hi'
  ? ["1. समस्या", "2. जांच", "3. Advocate", "4. कानून", "5. मेरा केस"]
  : ["1. Issue", "2. Check", "3. Advocate", "4. Laws", "5. My Case"];
  var btns = document.querySelectorAll('.tab-btn');
  for(var i=0; i<tabNames.length && i<btns.length; i++) btns[i].innerText = tabNames[i];

  el = document.getElementById('triageH'); if(el) el.innerText = t.triageH;
  el = document.getElementById('triageL'); if(el) el.innerText = t.triageL;
  el = document.getElementById('checkH'); if(el) el.innerText = t.checkH;
  el = document.getElementById('docL'); if(el) el.innerText = t.docL;
  el = document.getElementById('draftH'); if(el) el.innerText = lang === 'hi' ? 'लीगल नोटिस / शिकायत / कोर्ट ड्राफ्ट (Advocate)' : 'Legal Notice / Complaint / Court Drafts (Advocate)';
  el = document.getElementById('genDraftBtn'); if(el) el.innerText = t.genBtn;
  el = document.getElementById('copyBtn'); if(el) el.innerText = t.copyBtn;
  el = document.getElementById('saveBtn'); if(el) el.innerText = t.saveBtn;
  el = document.getElementById('printBtn'); if(el) el.innerText = t.printBtn;
  el = document.getElementById('diaryH'); if(el) el.innerText = t.diaryH;
  el = document.getElementById('diarySub'); if(el) el.innerText = t.diarySub;
  el = document.getElementById('advH'); if(el) el.innerText = t.advH;
  el = document.getElementById('advNote'); if(el) el.innerText = t.advNote;

  var subNames = ["Limitation Calc", "Drafts", "CRM Clients", "Reminder .ics", "Court Fee", "Diary"];
  var sb = document.querySelectorAll('#advSubtabs .sub-btn');
  for(var j=0; j<subNames.length && j<sb.length; j++) sb[j].innerText = subNames[j];

  el = document.getElementById('limH'); if(el) el.innerText = t.limH;
  el = document.getElementById('limCaseL'); if(el) el.innerText = t.limCaseL;
  el = document.getElementById('limDateL'); if(el) el.innerText = t.limDateL;
  el = document.getElementById('limBtn'); if(el) el.innerText = t.limBtn;
  el = document.getElementById('lawH'); if(el) el.innerText = lang === 'hi' ? 'कानून: Books PDF & Helplines' : 'Laws: Books PDF & Helplines';

  renderTriage();
  renderChecklist();
  renderDiary();
  if(typeof renderBooks === 'function') renderBooks();
  if(typeof renderHelplines === 'function') renderHelplines();
}

function showTab(id, btn){
  try { localStorage.setItem('ld_active_tab', id); } catch(e){}
  document.querySelectorAll('.panel').forEach(function(p){ p.classList.remove('active'); });
  document.querySelectorAll('.tab-btn').forEach(function(b){ b.classList.remove('active'); });
  var target = document.getElementById(id);
  if(target) target.classList.add('active');
  if(btn) btn.classList.add('active');
  if(id === 'advocate'){ renderCrm(); renderDiary(); }
}

function showSub(id, btn){
  var wrap = btn ? (btn.closest('.card') || document) : document;
  wrap.querySelectorAll('.subpanel').forEach(function(p){ p.classList.remove('active'); });
  wrap.querySelectorAll('.sub-btn').forEach(function(b){ b.classList.remove('active'); });
  var target = document.getElementById(id);
  if(target) target.classList.add('active');
  if(btn) btn.classList.add('active');
  if(id === 'diaryPanel') renderDiary();
}

/* ================= TRIAGE ================= */
function renderTriage(){
  var val = document.getElementById('issueSelect').value;
  var box = document.getElementById('triageResult');
  if(!box) return;
  if(!val || typeof TRIAGE_DATA === 'undefined' || !TRIAGE_DATA[val]){ box.innerHTML = ''; return; }
  var d = TRIAGE_DATA[val][lang] || TRIAGE_DATA[val].en;
  var t = UI_TEXT[lang];
  var h = '<div class="result-box"><h3>' + d.title + '</h3><div>';
  (d.laws || []).forEach(function(l){ h += '<span class="badge">' + l + '</span>'; });
  h += '</div><div>';
  (d.links || []).forEach(function(l){ h += '<a class="link-btn" target="_blank" href="' + l[1] + '">' + l[0] + ' ↗</a>'; });
  h += '</div><h3>' + t.stepsH + '</h3><ul>';
  (d.steps || []).forEach(function(s){ h += '<li>' + s + '</li>'; });
  h += '</ul><h3>' + t.docsH + '</h3><ul>';
  (d.docs || []).forEach(function(x){ h += '<li>' + x + '</li>'; });
  box.innerHTML = h + '</ul></div>';
}

/* ================= CHECKLIST ================= */
function renderChecklist(){
  var val = document.getElementById('docSelect').value;
  var area = document.getElementById('checklistArea');
  if(!area) return;
  if(!val || typeof CHECKLIST_DATA === 'undefined' || !CHECKLIST_DATA[val]){ area.innerHTML = ''; return; }
  var items = CHECKLIST_DATA[val][lang] || CHECKLIST_DATA[val].en;
  var h = '<div class="score-bar"><div id="scoreFill" class="score-fill"></div></div><div id="scoreText" style="font-size:12px;color:#94a3b8;margin-bottom:7px;">0 / ' + items.length + '</div>';
  items.forEach(function(it){
    h += '<label class="check-item"><input type="checkbox" onchange="updateScore(' + items.length + ')" /><span>' + it + '</span></label>';
  });
  area.innerHTML = h;
}

function updateScore(total){
  var c = document.querySelectorAll('#checklistArea input[type="checkbox"]:checked').length;
  var pct = Math.round((c / total) * 100);
  var fill = document.getElementById('scoreFill');
  var txt = document.getElementById('scoreText');
  if(fill) fill.style.width = pct + '%';
  if(txt) txt.innerText = c + ' / ' + total + ' (' + pct + '% Safe)';
}

/* ================= ADVOCATE DRAFTS (18 types) ================= */
function generateDraft(){
  var type = document.getElementById('draftType').value;
  var sName = (document.getElementById('senderName').value || '').trim() || "[Client/Sender Name]";
  var sPhone = (document.getElementById('senderPhone').value || '').trim() || "[Mobile]";
  var sAddr = (document.getElementById('senderAddress').value || '').trim() || "[Address]";
  var oName = (document.getElementById('oppName').value || '').trim() || "[Opposite Party]";
  var oAddr = (document.getElementById('oppAddress').value || '').trim() || "[Opposite Address/Court]";
  var amt = (document.getElementById('amount').value || '').trim() || "[Amount/Case No.]";
  var inc = (document.getElementById('incident').value || '').trim() || "[Facts/Details]";
  var today = new Date().toLocaleDateString('en-IN');
  var sub = "", body = "";

  if(type === 'salary_notice'){
    sub = "LEGAL NOTICE FOR RECOVERY OF UNPAID SALARY / DUES";
    body = "Under instructions from " + sName + " (" + sAddr + ", Mob: " + sPhone + "), I serve upon you " + oName + " (" + oAddr + "):\n1. My client was employed with you and discharged duties diligently.\n2. Rs. " + amt + " is due towards unpaid salary/dues.\n3. Despite repeated requests, payment was not made.\n4. Details: " + inc + "\n\nPay Rs. " + amt + " within 15 days, failing which proceedings before Labour Commissioner / Labour Court shall follow.";
  } else if(type === 'deposit_notice'){
    sub = "LEGAL NOTICE FOR REFUND OF SECURITY DEPOSIT";
    body = "To, " + oName + ", " + oAddr + "\n\n1. " + sName + " (" + sAddr + ", Mob: " + sPhone + ") was tenant for: " + amt + ".\n2. Premises was vacated and dues cleared.\n3. Despite requests, security deposit is not refunded.\n4. Details: " + inc + "\n\nRefund deposit within 15 days, failing which civil/rent proceedings shall follow.";
  } else if(type === 'fir_app'){
    sub = "WRITTEN COMPLAINT FOR REGISTRATION OF FIR / ZERO FIR";
    body = "To,\nThe Station House Officer / Superintendent of Police\n" + oAddr + "\n\nI, " + sName + " (" + sAddr + ", Mob: " + sPhone + "), report a cognizable offence against " + oName + " (" + oAddr + "):\nDetails: " + inc + "\n\nPlease register FIR/Zero FIR and provide free copy under BNSS 2023 Sec 173/175. Failing action within 7 days, I shall approach Magistrate u/s 175(3) BNSS.";
  } else if(type === 'cheque_notice'){
    sub = "STATUTORY DEMAND NOTICE UNDER SECTION 138 NI ACT";
    body = "To, " + oName + ", " + oAddr + "\n\n1. You issued cheque amounting to Rs. " + amt + " towards legally enforceable debt.\n2. Cheque was dishonoured with return memo.\n3. Details: " + inc + "\n\nUnder Sec 138 NI Act, pay Rs. " + amt + " within 15 days of receipt, failing which criminal complaint shall be filed before Magistrate.";
  } else if(type === 'consumer_draft'){
    sub = "CONSUMER COMPLAINT DRAFT (CONSUMER PROTECTION ACT 2019)";
    body = "Before District Consumer Disputes Redressal Commission\nComplainant: " + sName + ", " + sAddr + ", Mob: " + sPhone + "\nOpposite Party: " + oName + ", " + oAddr + "\n\nSubject: Defective product/deficiency in service regarding " + amt + "\n\nFacts: " + inc + "\n\nPrayer: Refund/Replacement of Rs. " + amt + ", compensation for mental agony and litigation costs.";
  } else if(type === 'cyber_draft'){
    sub = "COMPLAINT FOR CYBER FRAUD / ONLINE OFFENCE";
    body = "To,\nCyber Crime Cell / SHO\n" + oAddr + "\n\nI, " + sName + " (" + sAddr + ", Mob: " + sPhone + "), report online fraud against " + oName + " involving " + amt + ".\nDetails: " + inc + "\n\nRequest: Freeze beneficiary account, register FIR/Zero FIR under IT Act 2000 & BNSS 2023.";
  } else if(type === 'reply_notice'){
    sub = "REPLY TO LEGAL NOTICE";
    body = "To,\n" + oName + "\n" + oAddr + "\n\n1. I, " + sName + " (" + sAddr + ", Mob: " + sPhone + "), have received your legal notice regarding: " + amt + ".\n2. The allegations made therein are denied in toto.\n3. Details of my reply: " + inc + "\n\nPlease note that no liability is admitted, and any further action will be contested as per law.\n\nSincerely,\n" + sName;
  } else if(type === 'eviction_reply'){
    sub = "REPLY TO RENT EVICTION / LANDLORD NOTICE";
    body = "To,\n" + oName + "\n" + oAddr + "\n\n1. I, " + sName + ", tenant of property: " + amt + ", reply to your notice.\n2. All rent dues have been paid / disputed as follows: " + inc + "\n3. You cannot evict without due legal process under applicable Rent Act.\n\nPlease resolve the matter mutually, failing which appropriate legal remedies shall be availed.";
  } else if(type === 'rti_app'){
    sub = "APPLICATION UNDER RIGHT TO INFORMATION ACT, 2005 (SEC 6)";
    body = "To,\nThe Public Information Officer (PIO)\n" + oName + "\n" + oAddr + "\n\n1. Name & Address of Applicant: " + sName + ", " + sAddr + ", Mob: " + sPhone + ".\n2. Details of information sought: " + inc + "\n3. Period of information: " + amt + "\n\nPlease provide the requested information within 30 days as per RTI Act 2005, failing which First Appeal under Sec 19 shall be preferred.";
  } else if(type === 'maintenance_app'){
    sub = "APPLICATION FOR MAINTENANCE UNDER BNSS 2023 SEC 144";
    body = "Before the Hon'ble Magistrate / Family Court\n\nApplicant: " + sName + ", " + sAddr + ", Mob: " + sPhone + "\nOpposite Party: " + oName + ", " + oAddr + "\n\n1. Applicant is legally entitled to maintenance from Opposite Party.\n2. Opposite Party has failed to provide maintenance despite sufficient means.\n3. Monthly requirement / dues: Rs. " + amt + "\n4. Details: " + inc + "\n\nPrayer: Direct Opposite Party to pay monthly maintenance and interim relief.";
  } else if(type === 'money_recovery'){
    sub = "LEGAL NOTICE FOR RECOVERY OF MONEY / UDHAAR";
    body = "To,\n" + oName + "\n" + oAddr + "\n\n1. That you borrowed Rs. " + amt + " from me on/for: " + inc + ".\n2. Despite repeated requests, you have failed to repay the amount.\n3. Please treat this as final notice.\n\nYou are called upon to repay Rs. " + amt + " within 15 days, failing which civil recovery suit shall be filed before competent Court.";
  } else if(type === 'bank_complaint'){
    sub = "COMPLAINT TO BANK / RBI OMBUDSMAN";
    body = "To,\nThe Grievance Redressal Officer / Banking Ombudsman\n" + oName + "\n" + oAddr + "\n\nComplainant: " + sName + ", " + sAddr + ", Mob: " + sPhone + "\n\nSubject: Complaint regarding bank/loan app issue of Rs. " + amt + "\n\nDetails: " + inc + "\n\nRequest: Resolve the issue, reverse wrongful charges/freeze account, and take action against recovery harassment under RBI Fair Practices Code.";
  } else if(type === 'bail_app'){
    sub = "BAIL / ANTICIPATORY BAIL APPLICATION (BNSS 2023)";
    body = "Before the Hon'ble Sessions / High Court\n\nApplicant/Accused: " + sName + ", " + sAddr + ", Mob: " + sPhone + "\nCase/FIR Details: " + oName + " / " + amt + "\n\n1. Applicant is innocent and falsely implicated.\n2. Facts: " + inc + "\n3. Applicant is ready to abide by all conditions.\n\nPrayer: Grant bail / anticipatory bail in the interest of justice under BNSS Sec 480/482/483.";
  } else if(type === 'mact_claim'){
    sub = "NOTICE / CLAIM FOR MOTOR ACCIDENT COMPENSATION (MACT)";
    body = "To,\n" + oName + "\n" + oAddr + "\n\n1. That on the date of incident, a motor accident occurred due to rash/negligent driving involving your vehicle: " + amt + ".\n2. Details of injury/loss: " + inc + "\n3. Claimant: " + sName + ", " + sAddr + ", Mob: " + sPhone + ".\n\nYou are called upon to settle the claim / provide insurance details, failing which MACT petition under MV Act Sec 166 shall be filed.";
  } else if(type === 'posh_complaint'){
    sub = "COMPLAINT OF SEXUAL HARASSMENT AT WORKPLACE (POSH ACT 2013)";
    body = "To,\nThe Presiding Officer, Internal Committee (IC) / Local Committee\n" + oName + "\n" + oAddr + "\n\nComplainant: " + sName + ", " + sAddr + ", Mob: " + sPhone + "\nRespondent: " + amt + "\n\n1. A workplace sexual harassment incident occurred as detailed: " + inc + "\n2. Request: Conduct inquiry under POSH Act 2013, provide interim relief/safety, and recommend action.";
  } else if(type === 'vakalatnama'){
    sub = "VAKALATNAMA";
    body = "In the Court of " + oAddr + "\nCase No: " + amt + "\n" + sName + " (" + sAddr + ", Mob: " + sPhone + ") ... Plaintiff/Complainant/Petitioner\nVersus\n" + oName + " ... Defendant/Respondent\n\nI/We, the above named party, do hereby appoint and retain the Advocate to act, appear and plead on my/our behalf in the above matter and all proceedings connected thereto.\n\nDate: " + today + "\nSignature of Party: __________\nAccepted by Advocate: __________";
  } else if(type === 'affidavit'){
    sub = "AFFIDAVIT";
    body = "In the matter of: " + oName + " / " + amt + "\n\nI, " + sName + ", resident of " + sAddr + ", Mob: " + sPhone + ", do hereby solemnly affirm and state as under:\n1. That I am the deponent/party in the above case and competent to swear this affidavit.\n2. That the facts stated in the accompanying application/petition are true and correct to my knowledge.\n3. Details: " + inc + "\n4. That no part of it is false and nothing material has been concealed.\n\nDeponent: " + sName + "\nDate: " + today + "\nPlace: __________";
  } else { // sec175
    sub = "APPLICATION UNDER SECTION 175(3) BNSS 2023 (FOR FIR NOT REGISTERED)";
    body = "Before " + oAddr + "\n\nApplicant: " + sName + ", " + sAddr + ", Mob: " + sPhone + "\nOpposite: " + oName + " / " + amt + "\n\nRespected Sir/Madam,\n1. That the Applicant lodged written complaint dated _____ before Police Station _____ regarding cognizable offence.\n2. That despite request, FIR was not registered.\n3. That this application is moved under Sec 175(3) BNSS 2023 directing registration/investigation.\n4. Details: " + inc + "\n\nPrayer: Direct concerned police to register FIR and investigate.\n\nDate: " + today + "\nApplicant: " + sName;
  }

  var fullText = sub + "\nDate: " + today + "\n\nFrom/Applicant:\n" + sName + "\n" + sAddr + "\nMobile: " + sPhone + "\n\nTo/Opposite/Court:\n" + oName + "\n" + oAddr + "\n\n" + body + "\n\nSincerely,\n" + sName;
  var out = document.getElementById('draftOutput');
  if(out){ out.innerText = fullText; out.style.display = 'block'; }
  var btns = document.getElementById('draftButtons');
  if(btns) btns.style.display = 'block';
}

function copyDraft(){
  var out = document.getElementById('draftOutput');
  if(!out) return;
  var txt = out.innerText;
  if(navigator.clipboard){ navigator.clipboard.writeText(txt).then(function(){ alert('Copied!'); }); }
  else alert('Select and copy manually.');
}

function saveToDiaryText(txt){
  if(!txt) return;
  var diary = JSON.parse(localStorage.getItem('legaldesk_diary') || '[]');
  diary.unshift({ date: new Date().toLocaleString('en-IN'), text: txt });
  localStorage.setItem('legaldesk_diary', JSON.stringify(diary.slice(0, 25)));
  alert('Saved to Diary!');
}

function saveToDiary(){
  var out = document.getElementById('draftOutput');
  if(out) saveToDiaryText(out.innerText);
}

/* ================= DIARY ================= */
function renderDiary(){
  var list = document.getElementById('diaryList');
  if(!list) return;
  var diary = JSON.parse(localStorage.getItem('legaldesk_diary') || '[]');
  if(!diary.length){
    list.innerHTML = '<p style="font-size:13px;color:var(--muted);">' + UI_TEXT[lang].emptyDiary + '</p>';
    return;
  }
  var h = '';
  diary.forEach(function(it, idx){
    h += '<div class="diary-item"><strong>' + it.date + '</strong><pre>' + it.text + '</pre><button class="action red" onclick="deleteDiary(' + idx + ')">Delete</button></div>';
  });
  list.innerHTML = h;
}

function deleteDiary(idx){
  var diary = JSON.parse(localStorage.getItem('legaldesk_diary') || '[]');
  diary.splice(idx, 1);
  localStorage.setItem('legaldesk_diary', JSON.stringify(diary));
  renderDiary();
}

/* ================= LIMITATION ================= */
function calcLimitation(){
  var key = document.getElementById('limCase').value;
  var dVal = document.getElementById('limDate').value;
  var out = document.getElementById('limResult');
  if(!out) return;
  if(!dVal){ out.innerHTML = '<div class="res-item">Please select a date.</div>'; return; }
  if(typeof LIMITATION_CASES === 'undefined' || !LIMITATION_CASES[key]) return;
  var base = new Date(dVal);
  var obj = LIMITATION_CASES[key][lang] || LIMITATION_CASES[key].en;
  var h = '<div class="res-item"><strong>' + obj.name + '</strong><ul>';
  obj.rules.forEach(function(r){
    var dt = new Date(base.getTime() + (r[1] * 86400000));
    h += '<li>' + r[0] + ': <strong>' + dt.toLocaleDateString('en-IN') + '</strong> (+' + r[1] + ' days)</li>';
  });
  out.innerHTML = h + '</ul><small style="color:#94a3b8;">Note: Dates excluding court holidays; verify court calendar.</small></div>';
}

function calcCustomLimitation(){
  var dVal = document.getElementById('limDate').value;
  var days = parseInt(document.getElementById('limCustomDays').value || '0', 10);
  var exclSun = document.getElementById('limExclSun').checked;
  var out = document.getElementById('limCustomOut');
  if(!out) return;
  if(!dVal || !days || days <= 0){ out.innerHTML = '<div class="sub-card">Trigger date aur custom days daalein.</div>'; return; }
  var base = new Date(dVal), count = 0, cur = new Date(base.getTime());
  while(count < days){ cur.setDate(cur.getDate() + 1); if(exclSun && cur.getDay() === 0) continue; count++; }
  var ds = cur.toISOString().slice(0, 10);
  out.innerHTML = '<div class="sub-card"><strong>Custom Deadline: ' + cur.toLocaleDateString('en-IN') + '</strong>' +
    '<div style="font-size:12px;color:#94a3b8;">(+' + days + ' days' + (exclSun ? ', Sundays excluded' : '') + ')</div>' +
    '<a class="link-btn" style="margin-top:6px;display:inline-block;" href="#" onclick="exportLimIcs(\'' + ds + '\');return false;">📅 Add to Calendar (.ics)</a></div>';
}

function exportLimIcs(dstr){ downloadIcs('Custom Limitation Deadline', dstr, 'LegalDesk Calculator'); }

/* ================= ICS / CRM / FEE ================= */
function downloadIcs(title, dateStr, details){
  if(!dateStr){ alert('Date select karein.'); return; }
  var d = dateStr.replace(/-/g, '');
  var ics = 'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//LegalDesk India//EN\r\nBEGIN:VEVENT\r\n' +
    'UID:' + Date.now() + '@legaldesk\r\nDTSTAMP:' + d + 'T090000Z\r\nDTSTART;VALUE=DATE:' + d +
    '\r\nDTEND;VALUE=DATE:' + d + '\r\nSUMMARY:' + (title || 'Court Hearing') + '\r\nDESCRIPTION:' +
    (details || 'LegalDesk Reminder').replace(/\n/g, '\\n') + '\r\nEND:VEVENT\r\nEND:VCALENDAR';
  var a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  a.download = 'legaldesk-reminder.ics';
  a.click();
}

function createIcs(){
  downloadIcs(
    document.getElementById('icsTitle').value || 'Hearing',
    document.getElementById('icsDate').value,
    document.getElementById('icsDesc').value || ''
  );
}

function getCrm(){ return JSON.parse(localStorage.getItem('legaldesk_crm') || '[]'); }
function saveCrm(arr){ localStorage.setItem('legaldesk_crm', JSON.stringify(arr.slice(0, 200))); }

function addCrmClient(){
  var name = (document.getElementById('crmName').value || '').trim();
  if(!name){ alert('Client Name likhein.'); return; }
  var arr = getCrm();
  arr.unshift({
    id: Date.now(), name: name,
    phone: (document.getElementById('crmPhone').value || '').trim(),
    opp: (document.getElementById('crmOpp').value || '').trim(),
    court: (document.getElementById('crmCourt').value || '').trim(),
    caseNo: (document.getElementById('crmCase').value || '').trim(),
    status: document.getElementById('crmStatus').value,
    next: document.getElementById('crmNext').value,
    nextNote: (document.getElementById('crmNextNote').value || '').trim(),
    note: (document.getElementById('crmNote').value || '').trim()
  });
  saveCrm(arr);
  ['crmName','crmPhone','crmOpp','crmCourt','crmCase','crmNextNote','crmNote'].forEach(function(id){
    var el = document.getElementById(id); if(el) el.value = '';
  });
  renderCrm();
  alert('Client save ho gaya!');
}

function renderCrm(){
  var box = document.getElementById('crmList');
  if(!box) return;
  var q = (document.getElementById('crmSearch') ? document.getElementById('crmSearch').value : '').trim().toLowerCase();
  var arr = getCrm().filter(function(c){
    if(!q) return true;
    return (c.name+' '+c.phone+' '+c.opp+' '+c.court+' '+(c.caseNo||'')+' '+(c.note||'')).toLowerCase().indexOf(q) !== -1;
  });
  if(!arr.length){ box.innerHTML = '<div class="sub-card">Koi client save nahi hai.</div>'; return; }
  var h = '';
  arr.forEach(function(c){
    var cls = c.status === 'Closed' ? 'badge-crm closed' : 'badge-crm';
    h += '<div class="sub-card">' +
      '<div><span class="' + cls + '">' + (c.status || 'Active') + '</span> <strong>' + c.name + '</strong></div>' +
      '<div style="color:#cbd5e1;font-size:12.5px;margin-top:4px;">Opp: ' + (c.opp || '—') + ' | Court: ' + (c.court || '—') + '</div>' +
      '<div style="color:#cbd5e1;font-size:12.5px;">Mob: ' + (c.phone || '—') + (c.caseNo ? ' | Case: ' + c.caseNo : '') + '</div>' +
      '<div style="color:#cbd5e1;font-size:12.5px;">Next: ' + (c.next || '—') + (c.nextNote ? ' (' + c.nextNote + ')' : '') + '</div>' +
      '<div style="color:#94a3b8;font-size:12px;margin-top:4px;white-space:pre-wrap;">' + (c.note || '') + '</div>' +
      '<div style="margin-top:6px;">' +
      '<a class="link-btn" href="#" onclick="copyCrmBrief(' + c.id + ');return false;">📋 Copy Brief</a>' +
      '<a class="link-btn" style="background:#25D366;color:#000;" href="#" onclick="shareCrmBrief(' + c.id + ');return false;">🟢 WhatsApp</a>' +
      (c.next ? '<a class="link-btn" href="#" onclick="exportCrmIcs(' + c.id + ');return false;">📅 .ics</a>' : '') +
      '<a class="link-btn" style="background:#475569;" href="#" onclick="deleteCrm(' + c.id + ');return false;">Delete</a>' +
      '</div></div>';
  });
  box.innerHTML = h;
}

function buildCrmBrief(c){
  return 'CLIENT CASE BRIEF\nDate: ' + new Date().toLocaleDateString('en-IN') +
    '\n\nClient: ' + (c.name || '—') + '\nMobile: ' + (c.phone || '—') +
    '\nOpposite Party: ' + (c.opp || '—') + '\nCourt / Forum: ' + (c.court || '—') +
    '\nCase / FIR No: ' + (c.caseNo || '—') + '\nStatus: ' + (c.status || 'Active') +
    '\nNext Date: ' + (c.next || '—') + (c.nextNote ? ' (' + c.nextNote + ')' : '') +
    '\n\nFacts / Notes:\n' + (c.note || '—') +
    '\n\nChecklist: ID Proof | Cause documents | Notices | Affidavit | Vakalatnama';
}

function copyCrmBrief(id){
  var c = getCrm().filter(function(x){ return x.id === id; })[0];
  if(!c) return;
  var txt = buildCrmBrief(c);
  if(navigator.clipboard){ navigator.clipboard.writeText(txt).then(function(){ alert('Case Brief copied!'); }); }
  else alert(txt);
}

function shareCrmBrief(id){
  var c = getCrm().filter(function(x){ return x.id === id; })[0];
  if(!c) return;
  window.open('https://wa.me/?text=' + encodeURIComponent(buildCrmBrief(c)), '_blank');
}

function deleteCrm(id){ saveCrm(getCrm().filter(function(c){ return c.id !== id; })); renderCrm(); }

function exportCrmIcs(id){
  var c = getCrm().filter(function(x){ return x.id === id; })[0];
  if(c) downloadIcs('Hearing: ' + c.name, c.next, 'Client: ' + c.name + '\nOpp: ' + c.opp + '\nCourt: ' + c.court);
}

function calcCourtFee(){
  var amt = parseFloat(document.getElementById('feeAmt').value || '0');
  var state = document.getElementById('feeState').value;
  var type = document.getElementById('feeType').value;
  var out = document.getElementById('feeOut');
  if(!out) return;
  if(!amt || amt <= 0){ out.innerHTML = '<div class="sub-card">Sahi claim amount daalein.</div>'; return; }
  var rate = 0.075, minFee = 100, maxFee = 150000;
  if(state === 'delhi'){ rate = 0.075; minFee = 200; maxFee = 200000; }
  else if(state === 'maharashtra'){ rate = 0.06; minFee = 200; maxFee = 300000; }
  if(type === 'consumer' || type === 'cheque'){ rate = 0; minFee = 0; maxFee = 0; }
  var fee = Math.min(maxFee, Math.max(minFee, Math.round(amt * rate)));
  var stamp = Math.round(amt * 0.001);
  out.innerHTML = '<div class="sub-card"><strong>Approx Court Fee: ₹' + fee.toLocaleString('en-IN') + '</strong>' +
    '<div>Nominal Stamp/Paper est.: ₹' + stamp.toLocaleString('en-IN') + '</div>' +
    '<div style="color:#fde68a;font-size:12px;margin-top:6px;">Note: Approx calculation; state slab/court type se verify karein.</div></div>';
}

function initAdvocateExtras(){
  var subtabs = document.getElementById('advSubtabs');
  var advCard = document.getElementById('advCard');
  if(!subtabs || !advCard) return;

  var tabs = [
    { id: 'crmPanel', label: 'CRM Clients' },
    { id: 'icsPanel', label: 'Reminder .ics' },
    { id: 'feePanel', label: 'Court Fee' }
  ];

  tabs.forEach(function(t){
    if(!document.getElementById('v31tab_' + t.id)){
      var b = document.createElement('button');
      b.className = 'sub-btn';
      b.id = 'v31tab_' + t.id;
      b.innerText = t.label;
      b.onclick = function(){ showSub(t.id, b); if(t.id === 'crmPanel') renderCrm(); };
      subtabs.appendChild(b);
    }
    if(!document.getElementById(t.id)){
      var div = document.createElement('div');
      div.id = t.id;
      div.className = 'subpanel';
      if(t.id === 'crmPanel'){
        div.innerHTML =
          '<h3>CRM & Case Brief (Offline)</h3>' +
          '<div class="grid2"><div><label>Client Name</label><input id="crmName" placeholder="Client Name" /></div>' +
          '<div><label>Mobile</label><input id="crmPhone" placeholder="98XXXXXXXX" /></div></div>' +
          '<div class="grid2"><div><label>Opposite Party</label><input id="crmOpp" placeholder="Opposite" /></div>' +
          '<div><label>Court / Forum</label><input id="crmCourt" placeholder="District Court / Labour Court" /></div></div>' +
          '<div class="grid2"><div><label>Case / FIR No. (optional)</label><input id="crmCase" placeholder="Case/FIR/CNR No." /></div>' +
          '<div><label>Status</label><select id="crmStatus"><option>Active</option><option>New</option><option>Closed</option></select></div></div>' +
          '<div class="grid2"><div><label>Next Follow-up / Hearing Date</label><input type="date" id="crmNext" /></div>' +
          '<div><label>Next Date Priority (optional)</label><input id="crmNextNote" placeholder="e.g. Evidence / Argument" /></div></div>' +
          '<label>Facts / Case Notes</label><textarea id="crmNote" rows="3" placeholder="Brief facts, relief, documents checklist..."></textarea>' +
          '<button class="action" onclick="addCrmClient()">💾 Add Client & Brief</button>' +
          '<label style="margin-top:10px;">Search Clients</label><input id="crmSearch" placeholder="Search name/opp/court/case..." oninput="renderCrm()" />' +
          '<div id="crmList" style="margin-top:8px;"></div>';
      } else if(t.id === 'icsPanel'){
        div.innerHTML =
          '<h3>Hearing Reminder (.ics Calendar Export)</h3>' +
          '<label>Event Title</label><input id="icsTitle" placeholder="Hearing / Notice deadline" />' +
          '<label>Date</label><input type="date" id="icsDate" />' +
          '<label>Details</label><textarea id="icsDesc" rows="2" placeholder="Court, Case No., Notes"></textarea>' +
          '<button class="action" onclick="createIcs()">📅 Download .ics</button>';
      } else if(t.id === 'feePanel'){
        div.innerHTML =
          '<h3>Court Fee & Stamp Duty Calculator (Approx)</h3>' +
          '<label>Claim Amount (₹)</label><input type="number" id="feeAmt" placeholder="100000" />' +
          '<div class="grid2"><div><label>State</label><select id="feeState"><option value="generic">General / Other</option><option value="delhi">Delhi</option><option value="maharashtra">Maharashtra</option><option value="up">Uttar Pradesh</option></select></div>' +
          '<div><label>Case Type</label><select id="feeType"><option value="civil">Civil Suit / Recovery</option><option value="consumer">Consumer Complaint</option><option value="cheque">Cheque Bounce (138)</option></select></div></div>' +
          '<button class="action" onclick="calcCourtFee()">Calculate</button><div id="feeOut" style="margin-top:8px;"></div>';
      }
      advCard.appendChild(div);
    }
  });

  // 👇 Yeh naya block Diary ka sub-tab button banata hai
  if(!document.getElementById('v31tab_diaryPanel')){
    var db = document.createElement('button');
    db.className = 'sub-btn';
    db.id = 'v31tab_diaryPanel';
    db.innerText = 'Diary';
    db.onclick = function(){ showSub('diaryPanel', db); renderDiary(); };
    subtabs.appendChild(db);
  }
}

/* ================= LAWS / BOOKS / HELPLINES ================= */
function toggleLang(){
  var next = (lang === 'hi') ? 'en' : 'hi';
  setLang(next);

  var mapIssue = next === 'hi'
    ? ['-- चुनें --','वेतन / नौकरी के पैसे','पुलिस FIR मना कर रही','किराया / डिपॉजिट','उपभोक्ता शिकायत','चेक बाउंस','साइबर क्राइम / धोखाधड़ी','प्रॉपर्टी / बिल्डर डिले','महिला सुरक्षा / घरेलू हिंसा','ट्रैफिक चालान / RTO','PF / EPFO पैसे नहीं निकले','परिवार / भरण-पोषण (BNSS 144)','गिरफ्तारी / जमानत अधिकार','लोन ऐप / रिकवरी धमकी','इंश्योरेंस क्लेम रिजेक्ट','RTI - जानकारी नहीं मिली']
    : ['-- Select --','Salary / Job Dues','Police FIR Refusal','Rent / Deposit','Consumer Complaint','Cheque Bounce','Cyber Crime / Fraud','Property / Builder Delay','Women Safety / DV','Traffic Challan / RTO','PF / EPFO Withdrawal','Family / Maintenance (BNSS 144)','Arrest / Bail / Custody Rights','Loan App / Recovery Harassment','Insurance Claim Reject','RTI - Info Not Provided'];

  var iss = document.getElementById('issueSelect');
  if(iss){
    for(var i=0; i<iss.options.length && i<mapIssue.length; i++) iss.options[i].text = mapIssue[i];
  }
  var st = document.getElementById('jsStatus');
  if(st) st.innerText = '✅ App Ready v2.0 (' + next.toUpperCase() + ')';
}

function renderBooks(){
  var box = document.getElementById('bookList');
  if(!box || typeof LAW_BOOKS === 'undefined') return;
  var h = '';
  LAW_BOOKS.forEach(function(b){
    var title = (lang === 'hi') ? b.hi : b.en;
    h += '<div class="diary-item"><strong>' + title + '</strong><div class="pdf-grid">' +
      '<a class="link-btn" href="pdfs/' + b.code + '_hi.pdf" target="_blank">📥 हिंदी PDF</a>' +
      '<a class="link-btn" href="pdfs/' + b.code + '_en.pdf" target="_blank">📥 English PDF</a>' +
      '</div><a class="link-btn" style="background:#475569;margin-top:6px;display:inline-block;" href="' + b.off + '" target="_blank">🌐 Official Portal ↗</a></div>';
  });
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
  list.forEach(function(x, idx){
    var num = String(x.num || '').trim();
    var name = (lang === 'hi') ? x.name_hi : x.name_en;
    var cat = (lang === 'hi') ? x.cat_hi : x.cat_en;
    var desc = (lang === 'hi') ? x.desc_hi : x.desc_en;
    var serial = idx + 1;

    var callBtn = '<a class="link-btn" style="background:#16a34a;" href="tel:'+num+'">📞 Call '+x.disp+'</a>';
    var siteBtn = x.url
      ? '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="'+x.url+'">🌐 Portal ↗</a>'
      : '';

    h += '<div class="map-card">' +
         '<div><span class="badge">'+serial+'. '+cat+'</span> <strong>'+name+'</strong></div>' +
         '<div style="color:#cbd5e1;margin:4px 0;font-size:12.5px;">'+desc+'</div>' +
         '<div>'+callBtn+siteBtn+'</div>' +
         '</div>';
  });
  listBox.innerHTML = h;
}

/* ================= CNR CASE STATUS ================= */
function getCnrValue(){
  var el = document.getElementById('quickCnr');
  if(!el) return '';
  var v = (el.value || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  if(v.length !== 16){ alert('CNR 16 अक्षरों का होना चाहिए (जैसे MHAU010012342023)।'); return ''; }
  return v;
}

function openCnrDirect(){
  var cnr = getCnrValue();
  if(cnr) window.open('https://ecourtsindia.com/cnr/' + cnr, '_blank');
}

function openOfficialEcourts(){
  var cnr = getCnrValue();
  if(!cnr) return;
  if(navigator.clipboard) navigator.clipboard.writeText(cnr);
  alert('CNR copy हो गया: ' + cnr);
  window.open('https://services.ecourts.gov.in/ecourtindia_v6/', '_blank');
}

/* ================= INIT ================= */
initAdvocateExtras();
renderBooks();
renderHelplines();
var statusEl = document.getElementById('jsStatus');
if(statusEl) statusEl.innerText = '✅ App Ready v2.0';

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

(function(){
  'use strict';

  // 0. Clickjacking / frame busting
  try {
    if(window.top !== window.self){
      window.top.location = window.self.location;
    }
  } catch(e) {
    document.documentElement.innerHTML = '';
  }

  // 1. HTML Escape (XSS protection)
  function esc(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(m){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m];
    });
  }
  window.ldEsc = esc;

  // 2. Safe localStorage helpers
  function safeGet(key, fallback){
    try {
      var raw = localStorage.getItem(key);
      if(!raw) return fallback;
      var val = JSON.parse(raw);
      return (val === null || val === undefined) ? fallback : val;
    } catch(e){ return fallback; }
  }
  function safeSet(key, val){
    try { localStorage.setItem(key, JSON.stringify(val)); return true; }
    catch(e){ if(window.showToast) showToast('Storage full ya blocked'); return false; }
  }
  window.ldSafeGet = safeGet;
  window.ldSafeSet = safeSet;

  // 3. Link hardening
  function fixLinks(){
    document.querySelectorAll('a').forEach(function(a){
      var href = (a.getAttribute('href') || '').trim();
      if(/^(javascript|data|vbscript):/i.test(href)){
        a.removeAttribute('href');
        a.style.opacity = '0.5';
        return;
      }
      if(a.target === '_blank') a.rel = 'noopener noreferrer';
    });
  }

  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if(!a) return;
    var href = (a.getAttribute('href') || '').trim();
    if(/^(javascript|data|vbscript):/i.test(href)){
      e.preventDefault();
      if(window.showToast) showToast('Unsafe link blocked');
    }
    if(a.target === '_blank'){ a.rel = 'noopener noreferrer'; }
  }, true);

  // 4. Safe renderDiary (escaped)
  window.renderDiary = function(){
    var list = document.getElementById('diaryList');
    if(!list) return;
    var diary = safeGet('legaldesk_diary', []);
    if(!Array.isArray(diary) || !diary.length){
      var curLang = (typeof lang !== 'undefined') ? lang : 'hi';
      var empty = (typeof UI_TEXT !== 'undefined' && UI_TEXT[curLang] && UI_TEXT[curLang].emptyDiary) || 'No saved drafts yet.';
      list.innerHTML = '<p style="font-size:13px;color:var(--muted);">' + esc(empty) + '</p>';
      return;
    }
    var h = '';
    diary.forEach(function(it, idx){
      h += '<div class="diary-item"><strong>' + esc(it && it.date) + '</strong><pre>' + esc(it && it.text) + '</pre>' +
           '<button class="action red" onclick="deleteDiary(' + Number(idx) + ')">Delete</button></div>';
    });
    list.innerHTML = h;
    fixLinks();
  };

  // 5. Safe renderCrm (escaped)
  window.renderCrm = function(){
    var box = document.getElementById('crmList');
    if(!box) return;
    var qEl = document.getElementById('crmSearch');
    var q = (qEl && qEl.value ? qEl.value : '').trim().toLowerCase();
    var arr = safeGet('legaldesk_crm', []);
    if(!Array.isArray(arr)) arr = [];
    var filtered = arr.filter(function(c){
      if(!c) return false;
      if(!q) return true;
      var s = [c.name, c.phone, c.opp, c.court, c.caseNo, c.note].map(function(x){ return String(x || ''); }).join(' ').toLowerCase();
      return s.indexOf(q) !== -1;
    });
    if(!filtered.length){
      box.innerHTML = '<div class="sub-card">Koi client save nahi hai.</div>';
      return;
    }
    var h = '';
    filtered.forEach(function(c){
      var cls = c.status === 'Closed' ? 'badge-crm closed' : 'badge-crm';
      h += '<div class="sub-card">' +
        '<div><span class="' + cls + '">' + esc(c.status || 'Active') + '</span> <strong>' + esc(c.name) + '</strong></div>' +
        '<div style="color:#cbd5e1;font-size:12.5px;margin-top:4px;">Opp: ' + esc(c.opp || '—') + ' | Court: ' + esc(c.court || '—') + '</div>' +
        '<div style="color:#cbd5e1;font-size:12.5px;">Mob: ' + esc(c.phone || '—') + (c.caseNo ? ' | Case: ' + esc(c.caseNo) : '') + '</div>' +
        '<div style="color:#cbd5e1;font-size:12.5px;">Next: ' + esc(c.next || '—') + (c.nextNote ? ' (' + esc(c.nextNote) + ')' : '') + '</div>' +
        '<div style="color:#94a3b8;font-size:12px;margin-top:4px;white-space:pre-wrap;">' + esc(c.note || '') + '</div>' +
        '<div style="margin-top:6px;">' +
        '<a class="link-btn" href="#" onclick="copyCrmBrief(' + Number(c.id) + ');return false;">📋 Copy Brief</a>' +
        '<a class="link-btn" style="background:#25D366;color:#000;" href="#" onclick="shareCrmBrief(' + Number(c.id) + ');return false;">🟢 WhatsApp</a>' +
        (c.next ? '<a class="link-btn" href="#" onclick="exportCrmIcs(' + Number(c.id) + ');return false;">📅 .ics</a>' : '') +
        '<a class="link-btn" style="background:#475569;" href="#" onclick="deleteCrm(' + Number(c.id) + ');return false;">Delete</a>' +
        '</div></div>';
    });
    box.innerHTML = h;
    fixLinks();
  };

  // 6. Safe addCrmClient (validation + escaping + safe storage)
  window.addCrmClient = function(){
    var nameEl = document.getElementById('crmName');
    if(!nameEl) return;
    var name = (nameEl.value || '').replace(/[<>]/g, '').trim().slice(0, 80);
    if(!name){ if(window.showToast) showToast('Client Name likhein.'); return; }
    var arr = safeGet('legaldesk_crm', []);
    if(!Array.isArray(arr)) arr = [];
    arr.unshift({
      id: Date.now(),
      name: name,
      phone: (document.getElementById('crmPhone').value || '').replace(/[^0-9+ -]/g, '').trim().slice(0, 18),
      opp: (document.getElementById('crmOpp').value || '').replace(/[<>]/g, '').trim().slice(0, 100),
      court: (document.getElementById('crmCourt').value || '').replace(/[<>]/g, '').trim().slice(0, 100),
      caseNo: (document.getElementById('crmCase').value || '').replace(/[^A-Za-z0-9\/\- ]/g, '').trim().slice(0, 40),
      status: (document.getElementById('crmStatus').value || 'Active').slice(0, 12),
      next: (document.getElementById('crmNext').value || '').slice(0, 10),
      nextNote: (document.getElementById('crmNextNote').value || '').replace(/[<>]/g, '').trim().slice(0, 60),
      note: (document.getElementById('crmNote').value || '').trim().slice(0, 3000)
    });
    if(safeSet('legaldesk_crm', arr.slice(0, 200))){
      ['crmName','crmPhone','crmOpp','crmCourt','crmCase','crmNextNote','crmNote'].forEach(function(id){
        var el = document.getElementById(id);
        if(el) el.value = '';
      });
      window.renderCrm();
      if(window.showToast) showToast('Client save ho gaya!');
    }
  };

  window.deleteCrm = function(id){
    var arr = safeGet('legaldesk_crm', []);
    if(!Array.isArray(arr)) arr = [];
    safeSet('legaldesk_crm', arr.filter(function(c){ return c && Number(c.id) !== Number(id); }));
    window.renderCrm();
  };

  window.deleteDiary = function(idx){
    var diary = safeGet('legaldesk_diary', []);
    if(!Array.isArray(diary)) diary = [];
    diary.splice(Number(idx), 1);
    safeSet('legaldesk_diary', diary);
    window.renderDiary();
  };

  window.saveToDiaryText = function(txt){
    if(!txt) return;
    var diary = safeGet('legaldesk_diary', []);
    if(!Array.isArray(diary)) diary = [];
    diary.unshift({ date: new Date().toLocaleString('en-IN'), text: String(txt).slice(0, 8000) });
    if(safeSet('legaldesk_diary', diary.slice(0, 25))){
      if(window.showToast) showToast('Saved to Diary!');
      window.renderDiary();
    }
  };

  // 7. Input hardening (autocomplete off / inputmode)
  function hardenInputs(){
    var map = {
      crmPhone: { inputmode: 'tel', autocomplete: 'off' },
      crmName: { autocomplete: 'off' },
      crmOpp: { autocomplete: 'off' },
      crmCourt: { autocomplete: 'off' },
      crmNote: { autocomplete: 'off', spellcheck: 'false' },
      senderName: { autocomplete: 'off' },
      senderPhone: { inputmode: 'tel', autocomplete: 'off' },
      senderAddress: { autocomplete: 'off' },
      oppName: { autocomplete: 'off' },
      amount: { inputmode: 'decimal', autocomplete: 'off' },
      oppAddress: { autocomplete: 'off' },
      incident: { autocomplete: 'off', spellcheck: 'false' }
    };
    Object.keys(map).forEach(function(id){
      var el = document.getElementById(id);
      if(!el) return;
      Object.keys(map[id]).forEach(function(attr){
        el.setAttribute(attr, map[id][attr]);
      });
    });
  }

  // 8. Optional PIN Lock
  var pinHashKey = 'ld_pin_hash';
  var unlockSessionKey = 'ld_unlocked';
  var lastActive = Date.now();

  function getPinHash(){ try { return localStorage.getItem(pinHashKey) || ''; } catch(e){ return ''; } }
  function isUnlocked(){ try { return sessionStorage.getItem(unlockSessionKey) === '1'; } catch(e){ return false; } }
  function setUnlocked(v){
    try {
      if(v) sessionStorage.setItem(unlockSessionKey, '1');
      else sessionStorage.removeItem(unlockSessionKey);
    } catch(e){}
  }

  async function sha256(str){
    if(!(window.crypto && crypto.subtle)) throw new Error('Crypto unavailable');
    var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('legaldesk:' + str));
    return Array.from(new Uint8Array(buf)).map(function(b){ return b.toString(16).padStart(2,'0'); }).join('');
  }

  function createLockUI(){
    if(document.getElementById('ldLockOverlay')) return;
    var ov = document.createElement('div');
    ov.id = 'ldLockOverlay';
    ov.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#0f172a;display:none;align-items:center;justify-content:center;padding:18px;';
    ov.innerHTML = '<div style="background:#1e293b;border:1px solid #38bdf8;border-radius:14px;max-width:380px;width:100%;padding:18px;color:#f8fafc;text-align:center;">' +
      '<h2 id="ldLockTitle" style="color:#38bdf8;margin-bottom:10px;">🔒 App Lock</h2>' +
      '<p id="ldLockMsg" style="font-size:13px;color:#cbd5e1;margin-bottom:12px;">Enter PIN to unlock</p>' +
      '<input id="ldPinInput" type="password" inputmode="numeric" maxlength="6" placeholder="••••" style="text-align:center;letter-spacing:6px;font-size:20px;" autocomplete="off" />' +
      '<input id="ldPinConfirm" type="password" inputmode="numeric" maxlength="6" placeholder="Confirm PIN" style="text-align:center;letter-spacing:6px;font-size:20px;margin-top:8px;display:none;" autocomplete="off" />' +
      '<div id="ldLockErr" style="color:#fca5a5;font-size:12px;margin-top:6px;min-height:16px;"></div>' +
      '<button class="action green" id="ldLockPrimary" type="button" style="margin-top:10px;">Unlock</button>' +
      '<button class="action gray" id="ldLockSecondary" type="button" style="margin-top:8px;">Cancel</button>' +
      '<button class="action red" id="ldLockClear" type="button" style="margin-top:8px;display:none;">Forgot PIN? Clear local data</button>' +
      '</div>';
    document.body.appendChild(ov);
  }

  function lockNow(){
    if(!getPinHash()) return;
    setUnlocked(false);
    var ov = document.getElementById('ldLockOverlay');
    if(!ov) return;
    ov.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    document.getElementById('ldPinInput').value = '';
    document.getElementById('ldPinConfirm').style.display = 'none';
    document.getElementById('ldLockTitle').innerText = '🔒 App Locked';
    document.getElementById('ldLockMsg').innerText = 'Enter PIN to unlock';
    document.getElementById('ldLockPrimary').innerText = 'Unlock';
    document.getElementById('ldLockPrimary').onclick = unlockAction;
    document.getElementById('ldLockSecondary').style.display = 'none';
    var clr = document.getElementById('ldLockClear');
    clr.style.display = 'inline-block';
    clr.innerText = 'Forgot PIN? Clear local data';
    clr.onclick = function(){
      if(confirm('Clear all local data (Diary, CRM, PIN)? This cannot be undone.')) clearAllData();
    };
    setTimeout(function(){ document.getElementById('ldPinInput').focus(); }, 100);
  }

  async function unlockAction(){
    var pin = (document.getElementById('ldPinInput').value || '').trim();
    var err = document.getElementById('ldLockErr');
    err.innerText = '';
    if(!/^\d{4,6}$/.test(pin)){ err.innerText = '4-6 digit PIN daalein'; return; }
    try {
      var hash = await sha256(pin);
      if(hash === getPinHash()){
        setUnlocked(true);
        document.getElementById('ldLockOverlay').style.display = 'none';
        document.body.style.overflow = '';
        lastActive = Date.now();
      } else {
        err.innerText = 'Galat PIN! Dobara try karein.';
        document.getElementById('ldPinInput').value = '';
      }
    } catch(e){
      err.innerText = 'Crypto error: ' + e.message;
    }
  }

  function openSetupPin(){
    var ov = document.getElementById('ldLockOverlay');
    ov.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    document.getElementById('ldPinInput').value = '';
    document.getElementById('ldPinConfirm').value = '';
    document.getElementById('ldPinConfirm').style.display = 'block';
    document.getElementById('ldLockTitle').innerText = '🔒 Set App PIN';
    document.getElementById('ldLockMsg').innerText = 'Choose 4-6 digit PIN';
    document.getElementById('ldLockPrimary').innerText = 'Save PIN';
    document.getElementById('ldLockPrimary').onclick = async function(){
      var p1 = (document.getElementById('ldPinInput').value || '').trim();
      var p2 = (document.getElementById('ldPinConfirm').value || '').trim();
      var err = document.getElementById('ldLockErr');
      err.innerText = '';
      if(!/^\d{4,6}$/.test(p1)){ err.innerText = '4-6 digit PIN daalein'; return; }
      if(p1 !== p2){ err.innerText = 'Dono PIN match nahi kar rahe'; return; }
      try {
        localStorage.setItem(pinHashKey, await sha256(p1));
        setUnlocked(true);
        ov.style.display = 'none';
        document.body.style.overflow = '';
        if(window.showToast) showToast('PIN set ho gaya!');
        lastActive = Date.now();
      } catch(e){
        err.innerText = 'Crypto unavailable; PIN set nahi ho sakta.';
      }
    };
    var sec = document.getElementById('ldLockSecondary');
    sec.style.display = 'inline-block';
    sec.innerText = 'Cancel';
    sec.onclick = function(){
      ov.style.display = 'none';
      document.body.style.overflow = '';
    };
    document.getElementById('ldLockClear').style.display = 'none';
    setTimeout(function(){ document.getElementById('ldPinInput').focus(); }, 100);
  }

  function openPinMenu(){
    if(!getPinHash()){ openSetupPin(); return; }
    if(!isUnlocked()){ lockNow(); return; }
    var ov = document.getElementById('ldLockOverlay');
    ov.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    document.getElementById('ldPinInput').value = '';
    document.getElementById('ldPinConfirm').style.display = 'none';
    document.getElementById('ldLockTitle').innerText = '🔒 App PIN';
    document.getElementById('ldLockMsg').innerText = 'App lock active';
    document.getElementById('ldLockPrimary').innerText = 'Lock Now';
    document.getElementById('ldLockPrimary').onclick = function(){
      ov.style.display = 'none';
      document.body.style.overflow = '';
      lockNow();
    };
    var sec = document.getElementById('ldLockSecondary');
    sec.style.display = 'inline-block';
    sec.innerText = 'Remove PIN';
    sec.onclick = async function(){
      var pin = prompt('Current PIN daalein:');
      if(!pin) return;
      try {
        if((await sha256(pin.trim())) === getPinHash()){
          localStorage.removeItem(pinHashKey);
          setUnlocked(false);
          ov.style.display = 'none';
          document.body.style.overflow = '';
          if(window.showToast) showToast('PIN removed');
        } else {
          alert('Galat PIN');
        }
      } catch(e){ alert('Crypto unavailable'); }
    };
    var clr = document.getElementById('ldLockClear');
    clr.style.display = 'inline-block';
    clr.innerText = 'Close';
    clr.onclick = function(){
      ov.style.display = 'none';
      document.body.style.overflow = '';
    };
  }

  function clearAllData(){
    ['legaldesk_diary','legaldesk_crm','legaldesk_case','ld_draft_cache','ld_pin_hash','legaldesk_chamber','ld_v32_fields','ld_zoom_v2','ld_v32_font'].forEach(function(k){
      try { localStorage.removeItem(k); } catch(e){}
    });
    try { sessionStorage.clear(); } catch(e){}
    location.reload();
  }

  function initPinLock(){
    var lb = document.getElementById('ldLockBtn'); if(lb) lb.remove();
var ov = document.getElementById('ldLockOverlay'); if(ov) ov.remove();
try { localStorage.removeItem('ld_pin_hash'); sessionStorage.removeItem('ld_unlocked'); } catch(e){}
return;
    createLockUI();
    var header = document.querySelector('header');
    if(header && !document.getElementById('ldLockBtn')){
      var b = document.createElement('button');
      b.id = 'ldLockBtn';
      b.className = 'lang-btn';
      b.type = 'button';
      b.title = 'App Lock';
      b.style.cssText = 'margin-left:6px;';
      b.innerText = '🔒';
      b.onclick = openPinMenu;
      header.appendChild(b);
    }
    if(getPinHash() && !isUnlocked()) lockNow();

    function activity(){ lastActive = Date.now(); }
    ['click','touchstart','keydown','scroll'].forEach(function(ev){
      window.addEventListener(ev, activity, { passive: true });
    });
    setInterval(function(){
      if(getPinHash() && isUnlocked() && Date.now() - lastActive > 5 * 60 * 1000){
        lockNow();
      }
    }, 30000);
  }

  function initObservers(){
    fixLinks();
    hardenInputs();
    setInterval(function(){ fixLinks(); hardenInputs(); }, 1500);
    if(window.MutationObserver){
      var t = null;
      var obs = new MutationObserver(function(){
        clearTimeout(t);
        t = setTimeout(function(){ fixLinks(); hardenInputs(); }, 150);
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
  }

  var origShowTab = window.showTab;
  if(typeof origShowTab === 'function'){
    window.showTab = function(id, btn){
      origShowTab(id, btn);
      setTimeout(fixLinks, 50);
    };
  }

  function init(){
    initPinLock();
    initObservers();
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.ldClearAllData = clearAllData;
  window.ldLockNow = lockNow;
})();

(function(){
  var EXTRA = {
    salary: {
      time:{hi:"15 din reminder; phir Labour Court",en:"15-day reminder; then Labour Court"},
      helpline:"14434",
      relief:{hi:["Pending salary + interest/compensation","PF/ESI/Gratuity dues","Wrongful termination reinstatement (case ke hisaab se)"],en:["Pending salary + interest/compensation","PF/ESI/Gratuity dues","Reinstatement if wrongful termination"]}
    },
    fir: {
      time:{hi:"Zero FIR turant; FIR na ho to SP/Magistrate",en:"Zero FIR immediately; then SP/Magistrate"},
      helpline:"112",
      relief:{hi:["FIR/Zero FIR registration","Police investigation shuru hona","Sec 175(3) BNSS ke tahat Magistrate order"],en:["FIR/Zero FIR registration","Start of police investigation","Magistrate order u/s 175(3) BNSS"]}
    },
    rent: {
      time:{hi:"15–30 din Refund Notice; Rent Act notice period",en:"15-30 day Refund Notice; Rent Act notice period"},
      helpline:"15100",
      relief:{hi:["Security deposit refund + interest","Lock-out/illegal eviction par damages","Proper notice period ke saath possession"],en:["Security deposit refund + interest","Damages for illegal lock-out/eviction","Possession with proper notice period"]}
    },
    consumer: {
      time:{hi:"2 saal (730 din) limitation; mediation fast",en:"2 years (730 days) limitation; mediation is faster"},
      helpline:"1915",
      relief:{hi:["Refund / Replacement / Repair","Mental agony compensation","Litigation cost"],en:["Refund / Replacement / Repair","Compensation for mental agony","Litigation cost"]}
    },
    cheque: {
      time:{hi:"Return memo se 30 din Notice → 15 din payment → 30 din complaint",en:"30 days Notice from memo → 15 days payment → 30 days complaint"},
      helpline:"15100",
      relief:{hi:["Cheque amount + interest","Sec 138 me 2 saal tak jail ya double amount fine","Legal expenses"],en:["Cheque amount + interest","Up to 2 years jail or double fine u/s 138","Legal expenses"]}
    },
    cyber: {
      time:{hi:"Golden Hour: 24–48 hrs (turant 1930)",en:"Golden Hour: 24-48 hrs (call 1930 immediately)"},
      helpline:"1930",
      relief:{hi:["Transaction freeze / chargeback","Beneficiary account block","FIR/Zero FIR + cyber investigation"],en:["Transaction freeze / chargeback","Beneficiary account block","FIR/Zero FIR + cyber investigation"]}
    },
    property: {
      time:{hi:"15 din builder/party notice; RERA complaint",en:"15-day builder/party notice; RERA complaint"},
      helpline:"15100",
      relief:{hi:["Possession with delay interest","Refund + compensation","RERA penalty on builder"],en:["Possession with delay interest","Refund + compensation","RERA penalty on builder"]}
    },
    women: {
      time:{hi:"Emergency turant 112/181; Protection Order jaldi",en:"Emergency call 112/181; seek Protection Order fast"},
      helpline:"181",
      relief:{hi:["Protection Order + Residence Order","Maintenance/compensation","Criminal action against accused"],en:["Protection Order + Residence Order","Maintenance/compensation","Criminal action against accused"]}
    },
    traffic: {
      time:{hi:"Challan dispute 30–60 din; virtual court option",en:"Challan dispute within 30-60 days; virtual court option"},
      helpline:"1033",
      relief:{hi:["Wrong challan cancellation","Fine reduction / court plea","License/RC clean status"],en:["Wrong challan cancellation","Fine reduction / court plea","Clean DL/RC status"]}
    },
    pf: {
      time:{hi:"Claim reject hone par EPFiGMS grievance",en:"EPFiGMS grievance if claim rejected"},
      helpline:"14434",
      relief:{hi:["PF/ Pension withdrawal","Rejected claim reason fix","Arrears + interest"],en:["PF/Pension withdrawal","Fix rejected claim reason","Arrears + interest"]}
    },
    maintenance: {
      time:{hi:"Interim maintenance jaldi; monthly order",en:"Interim maintenance fast; monthly order"},
      helpline:"181",
      relief:{hi:["Monthly maintenance + interim relief","Children education/medical expenses","Past arrears"],en:["Monthly maintenance + interim relief","Children education/medical expenses","Past arrears"]}
    },
    bail: {
      time:{hi:"24 hrs Magistrate production; anticipatory bail before arrest",en:"24 hrs Magistrate production; anticipatory bail before arrest"},
      helpline:"15100",
      relief:{hi:["Bail / Anticipatory Bail","Custody se release","Fair investigation"],en:["Bail / Anticipatory Bail","Release from custody","Fair investigation"]}
    },
    loan_app: {
      time:{hi:"Turant bank/RBI complaint; harassment proof save karo",en:"Immediate bank/RBI complaint; save harassment proof"},
      helpline:"14448",
      relief:{hi:["Harassment stop + account freeze","Wrong charges reversal","RBI action against NBFC/app"],en:["Stop harassment + account freeze","Reversal of wrong charges","RBI action against NBFC/app"]}
    },
    insurance: {
      time:{hi:"GRO 15 din → IRDAI Ombudsman / Bima Bharosa",en:"GRO 15 days → IRDAI Ombudsman / Bima Bharosa"},
      helpline:"1915",
      relief:{hi:["Claim amount + interest","Wrong rejection reversal","Compensation for delay"],en:["Claim amount + interest","Reversal of wrong rejection","Compensation for delay"]}
    },
    rti: {
      time:{hi:"PIO 30 din → First Appeal 30 din → Second Appeal",en:"PIO 30 days → First Appeal 30 days → Second Appeal"},
      helpline:"15100",
      relief:{hi:["Sarkari record/information copy","Delay penalty on PIO","First/Second Appeal order"],en:["Government record/information copy","Delay penalty on PIO","First/Second Appeal order"]}
    }
  };

  function esc(s){ return (window.ldEsc ? window.ldEsc(s) : String(s||'')); }
  function curLang(){ return (typeof lang !== 'undefined' && lang === 'en') ? 'en' : 'hi'; }

  var st = document.createElement('style');
  st.innerHTML = `
    .tp-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px}
    .tp-info{background:#172554;border:1px solid #1d4ed8;border-radius:8px;padding:7px 9px;font-size:12px;color:#dbeafe}
    .tp-relief{background:rgba(34,197,94,.1);border:1px solid #22c55e;border-radius:9px;padding:9px;margin-top:8px;font-size:13px}
    .tp-check{display:flex;align-items:flex-start;gap:8px;padding:6px 0;font-size:13px;color:#e2e8f0}
    .tp-check input{width:18px;height:18px;margin-top:2px;accent-color:#22c55e}
    @media(max-width:420px){.tp-grid{grid-template-columns:1fr}}
  `;
  document.head.appendChild(st);

  function getProgress(key){ try { return JSON.parse(localStorage.getItem('ld_tp_prog')||'{}')[key]||{}; } catch(e){ return {}; } }
  function setProgress(key, id, val){
    try {
      var all = JSON.parse(localStorage.getItem('ld_tp_prog')||'{}');
      if(!all[key]) all[key] = {};
      all[key][id] = !!val;
      localStorage.setItem('ld_tp_prog', JSON.stringify(all));
    } catch(e){}
  }

  function updateDocStat(){
    var boxes = document.querySelectorAll('#triageResult .tp-check input');
    var total = boxes.length;
    var done = document.querySelectorAll('#triageResult .tp-check input:checked').length;
    var el = document.getElementById('tpDocStat');
    if(el && total) el.innerText = (curLang()==='en' ? 'Progress: ' : 'प्रगति: ') + done + ' / ' + total + ' completed';
  }

  function enhanceTriage(){
    var sel = document.getElementById('issueSelect');
    var box = document.getElementById('triageResult');
    if(!sel || !box || !sel.value || typeof TRIAGE_DATA === 'undefined' || !TRIAGE_DATA[sel.value]) return;

    var key = sel.value;
    var lc = curLang();
    var d = TRIAGE_DATA[key][lc] || TRIAGE_DATA[key].en;
    var ex = EXTRA[key];
    var t = UI_TEXT[lc];
    if(!ex) return;

    var progKey = key + '_' + lc;
    var prog = getProgress(progKey);

    var h = '<div class="result-box"><h3>' + esc(d.title) + '</h3><div>';
    (d.laws||[]).forEach(function(l){ h += '<span class="badge">' + esc(l) + '</span>'; });
    h += '</div>';

    // Only Time Limit + Helpline
    h += '<div class="tp-grid">' +
      '<div class="tp-info"><strong>⏱️ ' + (lc==='en'?'Time Limit':'समय सीमा') + ':</strong><br/>' + esc(ex.time[lc]) + '</div>' +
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
    h += '<div id="tpDocStat" style="font-size:12px;color:#94a3b8;margin-top:4px;"></div>';

    // Possible Relief only
    h += '<div class="tp-relief"><strong>🎯 ' + (lc==='en'?'Possible Relief':'क्या राहत मिल सकती है') + ':</strong><ul>';
    (ex.relief[lc]||[]).forEach(function(x){ h += '<li>'+esc(x)+'</li>'; });
    h += '</ul></div>';

    h += '</div>';
    box.innerHTML = h;
    updateDocStat();
  }

  window.tpTick = function(progKey, cid, val){
    setProgress(progKey, cid, val);
    updateDocStat();
  };

  // Wrap renderTriage
  var origRenderTriage = window.renderTriage;
  if(typeof origRenderTriage === 'function'){
    window.renderTriage = function(){
      origRenderTriage();
      enhanceTriage();
    };
  }

  // Sync on language change
  var origSetLang = window.setLang;
  if(typeof origSetLang === 'function'){
    window.setLang = function(l){
      origSetLang(l);
      setTimeout(enhanceTriage, 20);
    };
  }

  // Init
  function init(){
    if(window.renderTriage && document.getElementById('issueSelect') && document.getElementById('issueSelect').value){
      enhanceTriage();
    }
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

(function(){
  function esc(s){ return (window.ldEsc ? window.ldEsc(s) : String(s||'')); }
  function curLang(){ return (typeof lang !== 'undefined' && lang === 'en') ? 'en' : 'hi'; }

  var st = document.createElement('style');
  st.innerHTML = `
    .cl-check{display:flex;align-items:flex-start;justify-content:flex-start;gap:10px;padding:10px 11px;background:#0f172a;border-radius:8px;margin-bottom:6px;border:1px solid #334155;font-size:13.5px;text-align:left;transition:border-color .15s}
    .cl-check.done{border-color:#22c55e}
    .cl-check input[type="checkbox"]{width:18px !important;height:18px !important;min-width:18px !important;flex:0 0 18px !important;margin:2px 0 0 0 !important;padding:0 !important;accent-color:#22c55e;display:inline-block}
    .cl-check span{flex:1;min-width:0;text-align:left;word-break:break-word;line-height:1.4;color:#e2e8f0}
    .chips{display:flex;gap:6px;overflow-x:auto;padding:4px 0 8px;scrollbar-width:none}
    .chips::-webkit-scrollbar{display:none}
    .chip{background:#0f172a;color:#e2e8f0;border:1px solid #334155;border-radius:99px;padding:6px 11px;font-size:12px;font-weight:600;white-space:nowrap;cursor:pointer}
    .chip:active{background:#0284c7;color:#fff}
  `;
  document.head.appendChild(st);

  function injectUI(){
    var card = document.querySelector('#checklist .card');
    var sel = document.getElementById('docSelect');
    if(!card || !sel) return;

    if(!document.getElementById('clChips')){
      var chips = document.createElement('div');
      chips.id = 'clChips';
      chips.className = 'chips';
      chips.innerHTML =
        '<button type="button" class="chip" onclick="clQuick(\'rent\')">Rent</button>' +
        '<button type="button" class="chip" onclick="clQuick(\'job\')">Job</button>' +
        '<button type="button" class="chip" onclick="clQuick(\'loan\')">Loan</button>' +
        '<button type="button" class="chip" onclick="clQuick(\'saledeed\')">Sale Deed</button>' +
        '<button type="button" class="chip" onclick="clQuick(\'insurance\')">Insurance</button>';
      sel.parentNode.insertBefore(chips, sel);
    }

    // Purane 4 buttons wala block agar DOM me hai to hata do
    var oldActions = document.getElementById('clActions');
    if(oldActions) oldActions.remove();
  }

  window.clQuick = function(v){
    var sel = document.getElementById('docSelect');
    if(!sel) return;
    sel.value = v;
    renderChecklist();
    sel.scrollIntoView({behavior:'smooth', block:'center'});
  };

  function saveProgress(key, checkedIds){
    try {
      var all = JSON.parse(localStorage.getItem('ld_cl_prog')||'{}');
      all[key] = checkedIds;
      localStorage.setItem('ld_cl_prog', JSON.stringify(all));
    } catch(e){}
  }
  function getProgress(key){
    try {
      var all = JSON.parse(localStorage.getItem('ld_cl_prog')||'{}');
      return Array.isArray(all[key]) ? all[key] : [];
    } catch(e){ return []; }
  }

  window.updateScore = function(total){
    var sel = document.getElementById('docSelect');
    var key = sel ? sel.value : 'default';
    var boxes = document.querySelectorAll('#checklistArea input[type="checkbox"]');
    var checkedIds = [];

    boxes.forEach(function(b, idx){
      var label = b.closest('.cl-check');
      if(b.checked){
        checkedIds.push(idx);
        if(label) label.classList.add('done');
      } else {
        if(label) label.classList.remove('done');
      }
    });

    saveProgress(key, checkedIds);

    var c = checkedIds.length;
    var pct = total ? Math.round((c / total) * 100) : 0;
    var fill = document.getElementById('scoreFill');
    var txt = document.getElementById('scoreText');

    if(fill){
      fill.style.width = pct + '%';
      fill.style.background = pct < 50 ? '#ef4444' : (pct < 80 ? '#f59e0b' : '#22c55e');
    }
    if(txt){
      var color = pct < 50 ? '#ef4444' : (pct < 80 ? '#f59e0b' : '#22c55e');
      var label = pct < 50 ? 'High Risk' : (pct < 80 ? 'Medium Risk' : 'Safe');
      txt.innerHTML = c + ' / ' + total + ' — <span style="color:' + color + ';font-weight:700;">' + pct + '% (' + label + ')</span>';
    }
  };

  window.renderChecklist = function(){
    injectUI();
    var sel = document.getElementById('docSelect');
    var area = document.getElementById('checklistArea');
    if(!sel || !area) return;

    var val = sel.value;
    if(!val || typeof CHECKLIST_DATA === 'undefined' || !CHECKLIST_DATA[val]){
      area.innerHTML = '';
      return;
    }

    var lc = curLang();
    var items = CHECKLIST_DATA[val][lc] || CHECKLIST_DATA[val].en;
    var saved = getProgress(val);

    var h = '<div class="score-bar"><div id="scoreFill" class="score-fill" style="width:0%;background:#ef4444;"></div></div>' +
      '<div id="scoreText" style="font-size:12.5px;color:#94a3b8;margin-bottom:8px;">0 / ' + items.length + ' — <span style="color:#ef4444;font-weight:700;">0% (High Risk)</span></div>';

    items.forEach(function(it, idx){
      var checked = saved.indexOf(idx) !== -1;
      var cls = checked ? 'cl-check done' : 'cl-check';
      h += '<label class="' + cls + '"><input type="checkbox" ' + (checked ? 'checked' : '') + ' onchange="updateScore(' + items.length + ')" /><span>' + esc(it) + '</span></label>';
    });

    area.innerHTML = h;
    window.updateScore(items.length);
  };

  function fixOptionLabels(){
    var sel = document.getElementById('docSelect');
    if(!sel) return;
    var lc = curLang();
    var map = {
      rent:{hi:'किराया समझौता',en:'Rent Agreement'},
      job:{hi:'नौकरी का अनुबंध',en:'Job Offer / Contract'},
      loan:{hi:'लोन / उधार अनुबंध',en:'Loan / Udhaar Agreement'},
      freelance:{hi:'फ्रीलांस / सेवा अनुबंध',en:'Freelance / Service Contract'},
      builder:{hi:'बिल्डर / प्रॉपर्टी अनुबंध',en:'Builder / Property Agreement'},
      saledeed:{hi:'सेल डीड / प्रॉपर्टी खरीद',en:'Sale Deed / Property Purchase'},
      will:{hi:'वसीयत / गिफ्ट डीड',en:'Will / Gift Deed'},
      poa:{hi:'पावर ऑफ अटॉर्नी',en:'Power of Attorney'},
      partnership:{hi:'पार्टनरशिप / LLP डीड',en:'Partnership / LLP Deed'},
      promissory:{hi:'प्रॉमिसरी नोट / रसीद',en:'Promissory Note / Receipt'},
      insurance:{hi:'इंश्योरेंस पॉलिसी',en:'Insurance Policy'},
      vehicle:{hi:'सेकंड-हैंड वाहन बिक्री',en:'Second-hand Vehicle Sale'},
      contractor:{hi:'ठेकेदार / निर्माण अनुबंध',en:'Contractor / Construction'},
      nda:{hi:'NDA / कंसल्टेंसी अनुबंध',en:'NDA / Consultancy Agreement'},
      court_poa:{hi:'शपथ पत्र / वकालतनामा',en:'Affidavit / Vakalatnama'}
    };
    for(var i=0; i<sel.options.length; i++){
      var v = sel.options[i].value;
      if(v && map[v]) sel.options[i].text = map[v][lc];
    }
  }

  var origShowTab = window.showTab;
  if(typeof origShowTab === 'function'){
    window.showTab = function(id, btn){
      origShowTab(id, btn);
      if(id === 'checklist'){
        injectUI();
        fixOptionLabels();
      }
    };
  }

  var origSetLang = window.setLang;
  if(typeof origSetLang === 'function'){
    window.setLang = function(l){
      origSetLang(l);
      setTimeout(function(){
        fixOptionLabels();
        if(document.getElementById('checklist').classList.contains('active')) renderChecklist();
      }, 20);
    };
  }

  function init(){
    injectUI();
    fixOptionLabels();
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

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