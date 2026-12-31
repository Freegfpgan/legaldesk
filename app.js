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
