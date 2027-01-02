(function(){
  if(window._csLoaded) return;
  window._csLoaded = true;

  function esc(s){
    if(window.ldEsc) return window.ldEsc(s);
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(m){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m];
    });
  }
  function lc(){ return (typeof lang !== 'undefined' && lang === 'en') ? 'en' : 'hi'; }
  function toast(m){ if(window.showToast) window.showToast(m); else alert(m); }
  function copySafe(t, ok){
    if(window.copyTextSafe) return window.copyTextSafe(t, ok);
    if(navigator.clipboard) navigator.clipboard.writeText(t).then(function(){ toast(ok || 'Copied!'); });
    else alert(t);
  }
  function saveDiary(t){
    if(window.saveToDiaryText) window.saveToDiaryText(t);
    else toast('Diary unavailable');
  }
  function val(id){ var e = document.getElementById(id); return e ? e.value.trim() : ''; }

  var TABS = [
    ['csCase', 'Mera Case', 'मेरा केस'],
    ['csGps', 'Court GPS', 'कोर्ट GPS'],
    ['csProp', 'Property Check', 'प्रॉपर्टी जांच'],
    ['csLok', 'Lok Adalat', 'लोक अदालत'],
    ['csAid', 'Legal Aid', 'मुफ्त कानूनी सहायता'],
    ['csRti', 'RTI Draft', 'RTI ड्राफ्ट'],
    ['csChallan', 'Challan Help', 'चालान सहायता']
  ];

  function ensureTab(){
    var tabs = document.querySelector('.tabs');
    var container = document.querySelector('.container');
    if(!tabs || !container) return;

    if(!document.getElementById('citizenTabBtn')){
      var b = document.createElement('button');
      b.className = 'tab-btn';
      b.id = 'citizenTabBtn';
      b.setAttribute('onclick', "showTab('citizenSeva', this)");
      b.innerText = lc() === 'en' ? '6. Citizen Seva' : '6. नागरिक सेवा';
      tabs.appendChild(b);
    }

    if(!document.getElementById('citizenSeva')){
      var panel = document.createElement('div');
      panel.id = 'citizenSeva';
      panel.className = 'panel';
      panel.innerHTML =
        '<div class="card">' +
          '<h2 id="csTitle">नागरिक सेवा — 7 Quick Tools</h2>' +
          '<p id="csSub" style="font-size:12px;color:var(--muted);margin-bottom:10px;">Case tracker, Court GPS, Property check, Lok Adalat, Free Legal Aid, RTI & Challan help — sab ek jagah.</p>' +
          '<div class="subtabs" id="csSubtabs" style="grid-template-columns:repeat(auto-fit,minmax(108px,1fr));"></div>' +
          '<div id="csPanels"></div>' +
        '</div>';
      var footer = container.querySelector('footer');
      if(footer) container.insertBefore(panel, footer);
      else container.appendChild(panel);
    }

    buildSubTabs();
    buildPanels();
    syncLabels();
  }

  function buildSubTabs(){
    var box = document.getElementById('csSubtabs');
    if(!box || box.children.length) return;
    TABS.forEach(function(t, i){
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'sub-btn' + (i === 0 ? ' active' : '');
      b.id = 'csBtn_' + t[0];
      b.setAttribute('onclick', "csShow('" + t[0] + "', this)");
      b.innerText = lc() === 'en' ? t[1] : t[2];
      box.appendChild(b);
    });
  }

  function buildPanels(){
    var wrap = document.getElementById('csPanels');
    if(!wrap || wrap.children.length) return;

    wrap.innerHTML =
      // 1. My Case
      '<div id="csCase" class="subpanel active">' +
        '<h3>Mera Case Kahan Hai?</h3>' +
        '<div class="grid2">' +
          '<div><label>CNR / Case No.</label><input id="csCnr" placeholder="CNR / Case No." /></div>' +
          '<div><label>Party Name (optional)</label><input id="csParty" placeholder="Petitioner / Respondent" /></div>' +
        '</div>' +
        '<label>State / Court</label><input id="csState" placeholder="e.g. Maharashtra / Delhi / UP" />' +
        '<div class="grid2">' +
          '<div><label>Next Date</label><input type="date" id="csNext" /></div>' +
          '<div><label>Stage / Note</label><input id="csStage" placeholder="Evidence / Order / Next date" /></div>' +
        '</div>' +
        '<div class="row">' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://services.ecourts.gov.in/ecourtindia_v6/">eCourts Search ↗</a>' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://njdg.ecourts.gov.in/njdg_v3/">NJDG ↗</a>' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://main.sci.gov.in/case-status">Supreme Court ↗</a>' +
        '</div>' +
        '<button class="action" type="button" onclick="csSaveCase()">💾 Save Case Snapshot</button>' +
        '<div id="csCaseOut"></div>' +
      '</div>' +

      // 2. Court GPS
      '<div id="csGps" class="subpanel">' +
        '<h3>Court GPS & Navigation</h3>' +
        '<label>State / City</label><input id="csGpsCity" placeholder="e.g. Lucknow, Patna, Mumbai" />' +
        '<div class="chips">' +
          '<button type="button" class="chip" onclick="csGpsQuick(\'District Court\')">District Court</button>' +
          '<button type="button" class="chip" onclick="csGpsQuick(\'High Court\')">High Court</button>' +
          '<button type="button" class="chip" onclick="csGpsQuick(\'Tehsil / Kacheri\')">Tehsil / Kacheri</button>' +
          '<button type="button" class="chip" onclick="csGpsQuick(\'DLSA Office\')">DLSA Office</button>' +
        '</div>' +
        '<button class="action green" type="button" onclick="csOpenGps()">📍 Open in Google Maps</button>' +
        '<div class="grid2" style="margin-top:8px;">' +
          '<div><label>Floor / Room No.</label><input id="csGpsRoom" placeholder="e.g. 2nd Floor, Room 14" /></div>' +
          '<div><label>Counter / Bench / Notes</label><input id="csGpsNote" placeholder="Bench / Clerk / Counter" /></div>' +
        '</div>' +
        '<button class="action" type="button" onclick="csSaveGps()">💾 Save Court Note</button>' +
        '<div id="csGpsOut"></div>' +
      '</div>' +

      // 3. Property Check
      '<div id="csProp" class="subpanel">' +
        '<h3>Property Litigation & Due Diligence</h3>' +
        '<label>Property Address / District</label><input id="csPropAddr" placeholder="Property city/district/address" />' +
        '<label>Owner / Party Name (optional)</label><input id="csPropOwner" placeholder="Owner name" />' +
        '<div class="row">' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://services.ecourts.gov.in/ecourtindia_v6/">eCourts Litigation ↗</a>' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://njdg.ecourts.gov.in/njdg_v3/">NJDG ↗</a>' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://www.cersai.org.in/">CERSAI ↗</a>' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://rera.mohua.gov.in/">RERA ↗</a>' +
        '</div>' +
        '<ul>' +
          '<li>Search owner/address in eCourts + NJDG for pending civil/criminal suits.</li>' +
          '<li>Check Encumbrance Certificate (EC), CERSAI, and bank loan/lien.</li>' +
          '<li>Check RERA registration (if builder/project).</li>' +
          '<li>Verify Title chain (30 yrs), mutation, tax & dues with advocate.</li>' +
        '</ul>' +
        '<button class="action" type="button" onclick="csSaveProp()">💾 Save Property Check Note</button>' +
        '<div id="csPropOut"></div>' +
      '</div>' +

      // 4. Lok Adalat
      '<div id="csLok" class="subpanel">' +
        '<h3>Lok Adalat / Mediation Eligibility</h3>' +
        '<label>Dispute Type</label>' +
        '<select id="csLokType">' +
          '<option value="money">Money Recovery / Udhaar</option>' +
          '<option value="cheque">Cheque Bounce (Sec 138)</option>' +
          '<option value="rent">Rent / Deposit</option>' +
          '<option value="consumer">Consumer Complaint</option>' +
          '<option value="mact">Motor Accident Claim</option>' +
          '<option value="family">Family / Maintenance</option>' +
          '<option value="civil">Other Civil Dispute</option>' +
        '</select>' +
        '<div class="grid2">' +
          '<div><label>Claim Amount (₹)</label><input type="number" id="csLokAmt" placeholder="e.g. 50000" /></div>' +
          '<div><label>Both parties ready to settle?</label><select id="csLokWill"><option value="yes">Yes / Maybe</option><option value="no">No</option></select></div>' +
        '</div>' +
        '<button class="action" type="button" onclick="csCheckLok()">Check Eligibility</button>' +
        '<div id="csLokOut"></div>' +
        '<div class="row" style="margin-top:8px;">' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://lokadalat.nic.in">Lok Adalat ↗</a>' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://nalsa.gov.in">NALSA / DLSA ↗</a>' +
        '</div>' +
      '</div>' +

      // 5. Legal Aid
      '<div id="csAid" class="subpanel">' +
        '<h3>Free Legal Aid Eligibility (NALSA/DLSA)</h3>' +
        '<div class="grid2">' +
          '<div><label>State / District</label><input id="csAidDist" placeholder="District / City" /></div>' +
          '<div><label>Pincode (optional)</label><input id="csAidPin" placeholder="6-digit PIN" maxlength="6" /></div>' +
        '</div>' +
        '<label>Category (tap all that apply)</label>' +
        '<div class="grid2">' +
          '<label class="check-item"><input type="checkbox" class="csAidChk" value="Women / Child" /> <span>Women / Child</span></label>' +
          '<label class="check-item"><input type="checkbox" class="csAidChk" value="SC / ST" /> <span>SC / ST</span></label>' +
          '<label class="check-item"><input type="checkbox" class="csAidChk" value="Disabled" /> <span>Disabled</span></label>' +
          '<label class="check-item"><input type="checkbox" class="csAidChk" value="Labour / Workman" /> <span>Labour / Workman</span></label>' +
          '<label class="check-item"><input type="checkbox" class="csAidChk" value="Low Income" /> <span>Low Income</span></label>' +
          '<label class="check-item"><input type="checkbox" class="csAidChk" value="Custody / Victim" /> <span>Custody / Victim</span></label>' +
        '</div>' +
        '<button class="action" type="button" onclick="csCheckAid()">Check Eligibility</button>' +
        '<div id="csAidOut"></div>' +
        '<div class="row" style="margin-top:8px;">' +
          '<a class="link-btn" href="tel:15100">📞 Call NALSA 15100</a>' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://nalsa.gov.in">NALSA Portal ↗</a>' +
        '</div>' +
      '</div>' +

      // 6. RTI
      '<div id="csRti" class="subpanel">' +
        '<h3>RTI Application & Appeals</h3>' +
        '<label>Draft Type</label>' +
        '<select id="csRtiType" onchange="csRtiRender()">' +
          '<option value="app">RTI Application (Sec 6)</option>' +
          '<option value="appeal1">First Appeal (Sec 19)</option>' +
          '<option value="appeal2">Second Appeal</option>' +
        '</select>' +
        '<div class="grid2">' +
          '<div><label>Your Name</label><input id="csRtiName" placeholder="Applicant Name" /></div>' +
          '<div><label>Mobile</label><input id="csRtiPhone" placeholder="98XXXXXXXX" /></div>' +
        '</div>' +
        '<label>Your Address</label><input id="csRtiAddr" placeholder="House, City, State, PIN" />' +
        '<label>Department / Public Authority</label><input id="csRtiDept" placeholder="e.g. PWD / Municipal / Police" />' +
        '<label>PIO Office Address</label><input id="csRtiPio" placeholder="Office address" />' +
        '<label>Information Sought / Appeal Reason</label><textarea id="csRtiInfo" rows="3" placeholder="Specific questions/period..." ></textarea>' +
        '<label>Period / Reference No. (optional)</label><input id="csRtiRef" placeholder="e.g. 2023-24 / Ref No." />' +
        '<button class="action" type="button" onclick="csRtiGen()">Generate RTI Draft</button>' +
        '<div id="csRtiOut" class="draft-output" style="display:none;"></div>' +
        '<div id="csRtiBtns" style="display:none;margin-top:6px;">' +
          '<button class="action green" type="button" onclick="csRtiCopy()">📋 Copy</button>' +
          '<button class="action" type="button" onclick="csRtiSave()">💾 Diary</button>' +
          '<button class="action gray" type="button" onclick="window.print()">🖨️ Print</button>' +
        '</div>' +
        '<div class="row" style="margin-top:8px;">' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://rtionline.gov.in">RTI Online ↗</a>' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://cic.gov.in">CIC ↗</a>' +
        '</div>' +
      '</div>' +

      // 7. Challan
      '<div id="csChallan" class="subpanel">' +
        '<h3>Traffic Challan Verification & Dispute</h3>' +
        '<div class="grid2">' +
          '<div><label>Vehicle Number</label><input id="csChNo" placeholder="DL01AB1234" style="text-transform:uppercase" /></div>' +
          '<div><label>Challan Number (optional)</label><input id="csChId" placeholder="Challan No." /></div>' +
        '</div>' +
        '<div class="row">' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://echallan.parivahan.gov.in/">eChallan Check ↗</a>' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://parivahan.gov.in/">Parivahan ↗</a>' +
        '</div>' +
        '<label>Dispute Reason / Facts</label>' +
        '<textarea id="csChNote" rows="2" placeholder="e.g. Wrong vehicle / duplicate challan / sold vehicle..." ></textarea>' +
        '<button class="action" type="button" onclick="csGenChallan()">Generate Dispute Representation</button>' +
        '<div id="csChOut" class="draft-output" style="display:none;"></div>' +
        '<div id="csChBtns" style="display:none;margin-top:6px;">' +
          '<button class="action green" type="button" onclick="csChCopy()">📋 Copy</button>' +
          '<button class="action" type="button" onclick="csChSave()">💾 Diary</button>' +
        '</div>' +
      '</div>';
  }

  function getStore(key){ try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch(e){ return []; } }
  function setStore(key, arr){ try { localStorage.setItem(key, JSON.stringify(arr.slice(0, 15))); } catch(e){} }

  window.csShow = function(id, btn){
    var wrap = btn ? (btn.closest('.card') || document) : document;
    wrap.querySelectorAll('.subpanel').forEach(function(p){ p.classList.remove('active'); });
    wrap.querySelectorAll('.sub-btn').forEach(function(b){ b.classList.remove('active'); });
    var t = document.getElementById(id);
    if(t) t.classList.add('active');
    if(btn) btn.classList.add('active');
  };

  window.csSaveCase = function(){
    var cnr = val('csCnr').toUpperCase().replace(/[^A-Z0-9]/g,'');
    var party = val('csParty'), st = val('csState'), next = val('csNext'), stage = val('csStage');
    if(!cnr && !party){ toast('CNR ya Party Name daalein'); return; }
    var arr = getStore('ld_cs_cases');
    arr.unshift({ id: Date.now(), cnr: cnr, party: party, state: st, next: next, stage: stage, date: new Date().toLocaleString('en-IN') });
    setStore('ld_cs_cases', arr);
    toast('Case snapshot saved');
    var out = document.getElementById('csCaseOut');
    var h = '<div class="sub-card"><strong>Saved Cases</strong>';
    arr.slice(0,5).forEach(function(c){
      h += '<div style="margin-top:6px;font-size:12.5px;"><b>' + esc(c.cnr || c.party) + '</b> — ' + esc(c.state || '') + '<br/>Next: ' + esc(c.next || '—') + ' | ' + esc(c.stage || '') +
        (c.cnr && c.cnr.length === 16 ? ' <a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://ecourtsindia.com/cnr/' + esc(c.cnr) + '">Status ↗</a>' : '') + '</div>';
    });
    h += '</div>';
    out.innerHTML = h;
  };

  window.csGpsQuick = function(type){
    var city = val('csGpsCity');
    if(!city){ toast('Pehle city/state likhein'); return; }
    var q = type + ' ' + city;
    window.open('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q), '_blank');
  };

  window.csOpenGps = function(){
    var city = val('csGpsCity');
    if(!city){ toast('City/State daalein'); return; }
    window.open('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Court ' + city), '_blank');
  };

  window.csSaveGps = function(){
    var city = val('csGpsCity'), room = val('csGpsRoom'), note = val('csGpsNote');
    if(!city){ toast('City likhein'); return; }
    var arr = getStore('ld_cs_gps');
    arr.unshift({ id: Date.now(), city: city, room: room, note: note, date: new Date().toLocaleString('en-IN') });
    setStore('ld_cs_gps', arr);
    toast('Court note saved');
    var out = document.getElementById('csGpsOut');
    out.innerHTML = '<div class="sub-card"><strong>Saved Court Notes</strong>' +
      arr.slice(0,5).map(function(x){ return '<div style="margin-top:5px;font-size:12.5px;">' + esc(x.city) + ' — ' + esc(x.room || '') + ' (' + esc(x.note || '') + ')</div>'; }).join('') + '</div>';
  };

  window.csSaveProp = function(){
    var addr = val('csPropAddr'), owner = val('csPropOwner');
    if(!addr && !owner){ toast('Property address/owner daalein'); return; }
    var arr = getStore('ld_cs_prop');
    arr.unshift({ id: Date.now(), addr: addr, owner: owner, date: new Date().toLocaleString('en-IN') });
    setStore('ld_cs_prop', arr);
    toast('Property check saved');
    document.getElementById('csPropOut').innerHTML =
      '<div class="sub-card"><strong>Saved Property Checks</strong>' +
      arr.slice(0,5).map(function(x){ return '<div style="margin-top:5px;font-size:12.5px;">' + esc(x.addr || x.owner) + '</div>'; }).join('') + '</div>';
  };

  window.csCheckLok = function(){
    var type = val('csLokType'), amt = parseFloat(val('csLokAmt') || '0'), will = val('csLokWill');
    var ok = (will !== 'no');
    var label = {
      money: 'Money Recovery', cheque: 'Cheque Bounce', rent: 'Rent/Deposit',
      consumer: 'Consumer', mact: 'Motor Accident', family: 'Family/Maintenance', civil: 'Civil Dispute'
    }[type] || type;
    var h = '<div class="result-box"><h3>Lok Adalat / Mediation Check</h3>' +
      '<p><strong>Dispute:</strong> ' + esc(label) + (amt ? ' (₹' + amt.toLocaleString('en-IN') + ')' : '') + '</p>' +
      '<p><strong>Eligibility:</strong> ' + (ok ? '✅ Generally suitable for Lok Adalat / Mediation (mutual settlement needed).' : '⚠️ Without mutual willingness, regular court route lagega.') + '</p>' +
      '<p><strong>Benefits:</strong> No court fee, faster settlement, decree enforceable.</p>';
    if(ok){
      var txt = 'APPLICATION FOR LOK ADALAT / MEDIATION\n\nDispute: ' + label + (amt ? '\nAmount: Rs. ' + amt : '') +
        '\n\nBoth parties are willing to explore amicable settlement through Lok Adalat / Mediation. Kindly list the matter.\n\nDate: ' + new Date().toLocaleDateString('en-IN');
      h += '<div class="draft-output" style="display:block;">' + esc(txt) + '</div>' +
        '<button class="action green" type="button" onclick="csCopyLok()">📋 Copy Application</button>' +
        '<button class="action" type="button" onclick="csDiaryLok()">💾 Save Diary</button>';
      window._csLokTxt = txt;
    }
    h += '</div>';
    document.getElementById('csLokOut').innerHTML = h;
  };
  window.csCopyLok = function(){ if(window._csLokTxt) copySafe(window._csLokTxt, 'Copied!'); };
  window.csDiaryLok = function(){ if(window._csLokTxt) saveDiary(window._csLokTxt); };

  window.csCheckAid = function(){
    var dist = val('csAidDist'), pin = val('csAidPin').replace(/\D/g,'');
    var checks = document.querySelectorAll('.csAidChk:checked');
    var cats = [];
    checks.forEach(function(c){ cats.push(c.value); });
    var eligible = cats.length > 0;
    var h = '<div class="result-box"><h3>Free Legal Aid Check</h3>' +
      '<p><strong>Selected Categories:</strong> ' + (cats.length ? esc(cats.join(', ')) : 'None') + '</p>' +
      '<p><strong>Status:</strong> ' + (eligible ? '✅ Likely eligible for free legal aid via NALSA/DLSA (subject to verification).' : '⚠️ Income/category certificate verify karke DLSA se confirm karein.') + '</p>' +
      '<p><strong>Next Steps:</strong> Call 15100 or visit District Court DLSA office ' + (dist ? '(' + esc(dist) + (pin ? ' - ' + esc(pin) : '') + ')' : '') + ' with ID, income/category proof and case papers.</p>' +
      '<div class="row"><a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://nalsa.gov.in">NALSA ↗</a></div></div>';
    document.getElementById('csAidOut').innerHTML = h;
  };

  window.csRtiRender = function(){ /* type change; draft stays until generate */ };

  window.csRtiGen = function(){
    var type = val('csRtiType');
    var name = val('csRtiName') || '[Applicant Name]';
    var phone = val('csRtiPhone') || '[Mobile]';
    var addr = val('csRtiAddr') || '[Address]';
    var dept = val('csRtiDept') || '[Department/Public Authority]';
    var pio = val('csRtiPio') || '[PIO Address]';
    var info = val('csRtiInfo') || '[Information Sought]';
    var ref = val('csRtiRef') || '';
    var today = new Date().toLocaleDateString('en-IN');
    var txt = '';
    if(type === 'app'){
      txt = 'APPLICATION UNDER RTI ACT, 2005 (SEC 6)\nDate: ' + today +
        '\n\nTo,\nThe Public Information Officer (PIO)\n' + dept + '\n' + pio +
        '\n\n1. Name & Address of Applicant: ' + name + ', ' + addr + ', Mob: ' + phone +
        '\n2. Information sought:\n' + info +
        (ref ? '\n3. Period/Reference: ' + ref : '') +
        '\n\nKindly provide the above information within 30 days as per RTI Act 2005. Requisite fee is enclosed.\n\nSincerely,\n' + name;
    } else if(type === 'appeal1'){
      txt = 'FIRST APPEAL UNDER SECTION 19(1) RTI ACT, 2005\nDate: ' + today +
        '\n\nTo,\nThe First Appellate Authority (FAA)\n' + dept + '\n' + pio +
        '\n\n1. Appellant: ' + name + ', ' + addr + ', Mob: ' + phone +
        '\n2. RTI Application dated/Ref: ' + (ref || '____') +
        '\n3. Information sought: ' + info +
        '\n4. PIO failed/unsatisfactory reply within 30 days.\n\nPrayer: Direct PIO to provide complete information within stipulated time.\n\nSincerely,\n' + name;
    } else {
      txt = 'SECOND APPEAL BEFORE INFORMATION COMMISSION\nDate: ' + today +
        '\n\nAppellant: ' + name + ', ' + addr + ', Mob: ' + phone +
        '\nPublic Authority: ' + dept +
        '\nReference: ' + (ref || 'First Appeal / RTI dated ____') +
        '\nGrounds/Information: ' + info +
        '\n\nPrayer: Penalty against PIO for delay and direction to supply information.\n\nSincerely,\n' + name;
    }
    window._csRtiTxt = txt;
    var out = document.getElementById('csRtiOut');
    out.innerText = txt;
    out.style.display = 'block';
    document.getElementById('csRtiBtns').style.display = 'block';
  };
  window.csRtiCopy = function(){ if(window._csRtiTxt) copySafe(window._csRtiTxt, 'RTI draft copied!'); };
  window.csRtiSave = function(){ if(window._csRtiTxt) saveDiary(window._csRtiTxt); };

  window.csGenChallan = function(){
    var vno = val('csChNo').toUpperCase();
    var cid = val('csChId');
    var note = val('csChNote') || '[Facts / Reason]';
    var txt = 'REPRESENTATION / OBJECTION FOR TRAFFIC CHALLAN DISPUTE\nDate: ' + new Date().toLocaleDateString('en-IN') +
      '\n\nTo,\nThe Traffic Police / Virtual Court / Competent Authority\n' +
      '\nSubject: Dispute / Objection regarding Challan ' + (cid || '____') + '\n\n' +
      '1. Vehicle Number: ' + (vno || '____') + '\n' +
      '2. Challan Number: ' + (cid || '____') + '\n' +
      '3. Reason/Details: ' + note + '\n\n' +
      'Request: Kindly verify the challan details, cancel the erroneous/duplicate challan, and allow me to contest in accordance with law. Copies of RC/insurance/proof are enclosed.\n\nSincerely,\n[Name]\n[Address & Mobile]';
    window._csChTxt = txt;
    var out = document.getElementById('csChOut');
    out.innerText = txt;
    out.style.display = 'block';
    document.getElementById('csChBtns').style.display = 'block';
  };
  window.csChCopy = function(){ if(window._csChTxt) copySafe(window._csChTxt, 'Dispute draft copied!'); };
  window.csChSave = function(){ if(window._csChTxt) saveDiary(window._csChTxt); };

  function syncLabels(){
    var isEn = lc() === 'en';
    var tabBtn = document.getElementById('citizenTabBtn');
    if(tabBtn) tabBtn.innerText = isEn ? '6. Citizen Seva' : '6. नागरिक सेवा';
    var title = document.getElementById('csTitle');
    if(title) title.innerText = isEn ? 'Citizen Seva — 7 Quick Tools' : 'नागरिक सेवा — 7 Quick Tools';
    var sub = document.getElementById('csSub');
    if(sub) sub.innerText = isEn
      ? 'Case tracker, Court GPS, Property check, Lok Adalat, Free Legal Aid, RTI & Challan help — all in one place.'
      : 'Case tracker, Court GPS, Property check, Lok Adalat, Free Legal Aid, RTI & Challan help — sab ek jagah.';
    TABS.forEach(function(t){
      var b = document.getElementById('csBtn_' + t[0]);
      if(b) b.innerText = isEn ? t[1] : t[2];
    });
  }

  // Wrap showTab & setLang safely
  var origShowTab = window.showTab;
  if(typeof origShowTab === 'function'){
    window.showTab = function(id, btn){
      origShowTab(id, btn);
      if(id === 'citizenSeva'){ ensureTab(); }
    };
  }
  var origSetLang = window.setLang;
  if(typeof origSetLang === 'function'){
    window.setLang = function(l){
      origSetLang(l);
      setTimeout(syncLabels, 30);
    };
  }

  function init(){
    ensureTab();
    setTimeout(syncLabels, 200);
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();