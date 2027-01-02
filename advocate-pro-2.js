(function(){
  if(window._ap2Loaded) return;
  window._ap2Loaded = true;

  var NS = 'ld_ap2_';

  function esc(s){
    if(window.ldEsc) return window.ldEsc(s);
    return String(s==null?'':s).replace(/[&<>"']/g,function(m){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m];
    });
  }
  function lc(){ return (typeof lang!=='undefined' && lang==='en')?'en':'hi'; }
  function toast(m){ if(window.showToast) window.showToast(m); else alert(m); }
  function copySafe(t,ok){
    if(window.copyTextSafe) return window.copyTextSafe(t,ok);
    if(navigator.clipboard) navigator.clipboard.writeText(t).then(function(){toast(ok||'Copied!');});
    else alert(t);
  }
  function saveDiary(t){ if(window.saveToDiaryText) window.saveToDiaryText(t); else toast('Diary unavailable'); }
  function val(id){ var e=document.getElementById(id); return e?e.value.trim():''; }
  function store(k){ try{ return JSON.parse(localStorage.getItem(NS+k)||'[]'); }catch(e){ return []; } }
  function setStore(k,a){ try{ localStorage.setItem(NS+k,JSON.stringify(a.slice(0,60))); }catch(e){} }
  function todayStr(){ return new Date().toLocaleDateString('en-IN'); }
  function emptyBox(t){ return '<div class="sub-card" style="font-size:12.5px;color:var(--muted);">'+t+'</div>'; }
  function dlIcs(title,dateStr,desc){
    if(!dateStr){ toast('Date select karein'); return; }
    var d=dateStr.replace(/-/g,'');
    var ics='BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nUID:'+Date.now()+'@legaldesk\r\nDTSTAMP:'+d+'T090000Z\r\nDTSTART;VALUE=DATE:'+d+'\r\nDTEND;VALUE=DATE:'+d+'\r\nSUMMARY:'+(title||'Hearing')+'\r\nDESCRIPTION:'+(desc||'').replace(/\n/g,'\\n')+'\r\nEND:VEVENT\r\nEND:VCALENDAR';
    var a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));
    a.download='legaldesk-reminder.ics';
    a.click();
  }

  var SUB2 = [
    ['apDraftFactory','Draft Factory'],
    ['apCalendar','Cause List'],
    ['apBilling','Fee & GST'],
    ['apClauseBank','Clause Bank'],
    ['apBarVerify','Bar Reg'],
    ['apTimeTrack','Time/Bill'],
    ['apEFiling','e-Filing'],
    ['apWitness','Witness'],
    ['apJunior','Junior Mode'],
    ['apSpecModules','Specialized']
  ];

  function ensurePart2(){
    var subtabs=document.getElementById('apSubtabs');
    var panels=document.getElementById('apPanels');
    if(!subtabs || !panels) return false;
    if(document.getElementById('apDraftFactory')) return true;

    SUB2.forEach(function(s){
      if(!document.getElementById('apBtn2_'+s[0])){
        var b=document.createElement('button');
        b.type='button';
        b.className='sub-btn';
        b.id='apBtn2_'+s[0];
        b.innerText=s[1];
        b.setAttribute('onclick',"apShow('"+s[0]+"', this)");
        subtabs.appendChild(b);
      }
    });
    buildPanels2(panels);
    return true;
  }

  function buildPanels2(wrap){
    wrap.insertAdjacentHTML('beforeend',
      // 1. Draft Factory
      '<div id="apDraftFactory" class="subpanel">'+
        '<h3>Full Draft Factory</h3>'+
        '<div class="grid2">'+
          '<div><label>Court / Tribunal</label><select id="ap2DfCourt">'+
            '<option value="district">District Court</option>'+
            '<option value="sessions">Sessions Court</option>'+
            '<option value="hc">High Court</option>'+
            '<option value="sc">Supreme Court</option>'+
            '<option value="nclt">NCLT</option>'+
            '<option value="drt">DRT</option>'+
            '<option value="mact">MACT</option>'+
            '<option value="consumer">Consumer Commission</option>'+
            '<option value="labour">Labour Court</option>'+
            '<option value="family">Family Court</option>'+
            '<option value="revenue">Revenue Court</option>'+
            '<option value="rent">Rent Controller</option>'+
            '<option value="pocso">POCSO Court</option>'+
          '</select></div>'+
          '<div><label>Draft Type</label><select id="ap2DfType">'+
            '<option value="vakalatnama">Vakalatnama</option>'+
            '<option value="ia">Interlocutory Application (IA)</option>'+
            '<option value="affidavit">Affidavit</option>'+
            '<option value="ws">Written Statement</option>'+
            '<option value="reply">Reply to Notice</option>'+
            '<option value="appeal">Appeal</option>'+
            '<option value="condonation">Condonation of Delay</option>'+
            '<option value="stay">Stay / Interim Relief</option>'+
            '<option value="injunction">Temporary Injunction</option>'+
          '</select></div>'+
        '</div>'+
        '<div class="grid2">'+
          '<div><label>Party A / Applicant</label><input id="ap2DfPA" placeholder="Party A" /></div>'+
          '<div><label>Party B / Respondent</label><input id="ap2DfPB" placeholder="Party B" /></div>'+
        '</div>'+
        '<div class="grid2">'+
          '<div><label>Case / FIR No.</label><input id="ap2DfCase" placeholder="Case No." /></div>'+
          '<div><label>Advocate Name</label><input id="ap2DfAdv" placeholder="Adv. Name" /></div>'+
        '</div>'+
        '<label>Bar Council Reg No.</label><input id="ap2DfBar" placeholder="D/1234/2020" />'+
        '<label>Facts / Relief Details</label><textarea id="ap2DfFacts" rows="3" placeholder="Tareekh, ghatna, relief..."></textarea>'+
        '<button class="action" type="button" onclick="ap2GenDf()">Generate Draft</button>'+
        '<div id="ap2DfOut" class="draft-output" style="display:none;"></div>'+
        '<div id="ap2DfBtns" style="display:none;margin-top:6px;">'+
          '<button class="action green" type="button" onclick="ap2CopyDf()">📋 Copy</button>'+
          '<button class="action" type="button" onclick="ap2SaveDf()">💾 Diary</button>'+
          '<button class="action gray" type="button" onclick="window.print()">🖨️ Print</button>'+
        '</div>'+
      '</div>'+

      // 2. Cause List
      '<div id="apCalendar" class="subpanel">'+
        '<h3>Cause List & Hearing Calendar</h3>'+
        '<div class="grid2">'+
          '<div><label>Case</label><input id="ap2CalCase" placeholder="Case / Client" /></div>'+
          '<div><label>Court</label><input id="ap2CalCourt" placeholder="Court / Bench" /></div>'+
        '</div>'+
        '<div class="grid2">'+
          '<div><label>Date</label><input type="date" id="ap2CalDate" /></div>'+
          '<div><label>Time</label><input type="time" id="ap2CalTime" /></div>'+
        '</div>'+
        '<label>Purpose / Note</label><input id="ap2CalNote" placeholder="Evidence / Argument / Compliance" />'+
        '<button class="action" type="button" onclick="ap2AddHearing()">➕ Add Hearing</button>'+
        '<div id="ap2CalList" style="margin-top:8px;"></div>'+
      '</div>'+

      // 3. Fee & GST
      '<div id="apBilling" class="subpanel">'+
        '<h3>Fee Tracker & GST Invoice</h3>'+
        '<div class="grid2">'+
          '<div><label>Client</label><input id="ap2BillClient" placeholder="Client Name" /></div>'+
          '<div><label>Case / Matter</label><input id="ap2BillCase" placeholder="Case / Matter" /></div>'+
        '</div>'+
        '<label>Service Description</label><input id="ap2BillDesc" placeholder="Drafting / Appearance / Consultation" />'+
        '<div class="grid2">'+
          '<div><label>Amount (₹)</label><input type="number" id="ap2BillAmt" placeholder="10000" /></div>'+
          '<div><label>GST %</label><select id="ap2BillGst"><option value="0">0%</option><option value="5">5%</option><option value="12">12%</option><option value="18">18%</option></select></div>'+
        '</div>'+
        '<button class="action" type="button" onclick="ap2AddInvoice()">➕ Add Invoice</button>'+
        '<div id="ap2BillList" style="margin-top:8px;"></div>'+
        '<div id="ap2BillOut" class="draft-output" style="display:none;"></div>'+
        '<div id="ap2BillBtns" style="display:none;margin-top:6px;">'+
          '<button class="action green" type="button" onclick="ap2CopyBill()">📋 Copy Invoice</button>'+
          '<button class="action" type="button" onclick="ap2SaveBill()">💾 Diary</button>'+
        '</div>'+
      '</div>'+

      // 4. Clause Bank
      '<div id="apClauseBank" class="subpanel">'+
        '<h3>Clause Bank / Precedent Bank</h3>'+
        '<label>Search</label><input id="ap2CbSearch" placeholder="Search clause / precedent..." oninput="ap2RenderClauses()" />'+
        '<div id="ap2CbList" style="margin-top:8px;"></div>'+
        '<label style="margin-top:10px;">Add New</label>'+
        '<div class="grid2">'+
          '<div><label>Type</label><select id="ap2CbType"><option value="clause">Clause</option><option value="precedent">Precedent</option></select></div>'+
          '<div><label>Title</label><input id="ap2CbTitle" placeholder="e.g. Arbitration Clause" /></div>'+
        '</div>'+
        '<label>Category</label><input id="ap2CbCat" placeholder="e.g. Contract" />'+
        '<label>Text / Citation</label><textarea id="ap2CbText" rows="2" placeholder="Clause text or case citation..."></textarea>'+
        '<button class="action" type="button" onclick="ap2AddClause()">➕ Add</button>'+
      '</div>'+

      // 5. Bar Reg
      '<div id="apBarVerify" class="subpanel">'+
        '<h3>Bar Council Registration Profile</h3>'+
        '<div class="grid2">'+
          '<div><label>Advocate Name</label><input id="ap2BarName" placeholder="Adv. Name" /></div>'+
          '<div><label>Bar Council</label><input id="ap2BarCouncil" placeholder="State Bar Council" /></div>'+
        '</div>'+
        '<div class="grid2">'+
          '<div><label>Reg No.</label><input id="ap2BarReg" placeholder="D/1234/2020" /></div>'+
          '<div><label>Enrollment Year</label><input id="ap2BarYear" placeholder="2020" /></div>'+
        '</div>'+
        '<label>Chamber Address</label><input id="ap2BarAddr" placeholder="Chamber / Office" />'+
        '<button class="action" type="button" onclick="ap2SaveBar()">💾 Save Profile</button>'+
        '<div id="ap2BarOut" style="margin-top:8px;"></div>'+
        '<div class="row" style="margin-top:8px;">'+
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://www.barcouncilofindia.org/">BCI ↗</a>'+
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://www.barcouncilofindia.org/state-bar-councils/">State Bar Councils ↗</a>'+
        '</div>'+
        '<p style="font-size:11.5px;color:var(--muted);">BCI public verification API nahi deta; yeh profile sirf aapke records ke liye hai.</p>'+
      '</div>'+

      // 6. Time Tracking
      '<div id="apTimeTrack" class="subpanel">'+
        '<h3>Time Tracking & Billing</h3>'+
        '<div class="grid2">'+
          '<div><label>Case / Client</label><input id="ap2TtCase" placeholder="Case / Client" /></div>'+
          '<div><label>Task</label><input id="ap2TtTask" placeholder="Drafting / Research / Appearance" /></div>'+
        '</div>'+
        '<div class="grid2">'+
          '<div><label>Hours</label><input type="number" id="ap2TtHours" placeholder="1.5" step="0.25" /></div>'+
          '<div><label>Rate (₹/hr)</label><input type="number" id="ap2TtRate" placeholder="2000" /></div>'+
        '</div>'+
        '<label>Date</label><input type="date" id="ap2TtDate" />'+
        '<button class="action" type="button" onclick="ap2AddTime()">➕ Add Entry</button>'+
        '<div id="ap2TtList" style="margin-top:8px;"></div>'+
      '</div>'+

      // 7. e-Filing
      '<div id="apEFiling" class="subpanel">'+
        '<h3>e-Filing & Digital Signature</h3>'+
        '<div id="ap2EfChecks"></div>'+
        '<div class="row" style="margin-top:8px;">'+
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://efiling.ecourts.gov.in/">eCourts e-Filing ↗</a>'+
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://www.ecourts.gov.in/ecourts_home/">eCourts ↗</a>'+
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://www.emudhra.com/">eMudhra DSC ↗</a>'+
        '</div>'+
        '<p style="font-size:11.5px;color:var(--muted);">State High Court ke apne e-filing portals bhi hote hain; apna state portal check karein.</p>'+
      '</div>'+

      // 8. Witness
      '<div id="apWitness" class="subpanel">'+
        '<h3>Witness Tracker</h3>'+
        '<div class="grid2">'+
          '<div><label>Witness Name</label><input id="ap2WName" placeholder="Witness name" /></div>'+
          '<div><label>Case</label><input id="ap2WCase" placeholder="Case No." /></div>'+
        '</div>'+
        '<div class="grid2">'+
          '<div><label>Role</label><select id="ap2WRole"><option value="PW">PW — Prosecution/Plaintiff</option><option value="DW">DW — Defence</option><option value="Other">Other</option></select></div>'+
          '<div><label>Status</label><select id="ap2WStat"><option value="Summoned">Summoned</option><option value="Appeared">Appeared</option><option value="Cross">Cross-examined</option><option value="Done">Done</option></select></div>'+
        '</div>'+
        '<div class="grid2">'+
          '<div><label>Contact</label><input id="ap2WPhone" placeholder="Mobile" /></div>'+
          '<div><label>Next Date</label><input type="date" id="ap2WNext" /></div>'+
        '</div>'+
        '<label>Address / Note</label><input id="ap2WAddr" placeholder="Address / Note" />'+
        '<button class="action" type="button" onclick="ap2AddWitness()">➕ Add Witness</button>'+
        '<div id="ap2WList" style="margin-top:8px;"></div>'+
      '</div>'+

      // 9. Junior Mode
      '<div id="apJunior" class="subpanel">'+
        '<h3>Junior Advocate Mode — Case Diary</h3>'+
        '<div class="grid2">'+
          '<div><label>Case / Court</label><input id="ap2JrCase" placeholder="Case / Court" /></div>'+
          '<div><label>Date</label><input type="date" id="ap2JrDate" /></div>'+
        '</div>'+
        '<label>What happened / Next step</label><textarea id="ap2JrNote" rows="2" placeholder="Order, next date, documents..."></textarea>'+
        '<button class="action" type="button" onclick="ap2AddJunior()">💾 Save Diary Entry</button>'+
        '<div id="ap2JrList" style="margin-top:8px;"></div>'+
      '</div>'+

      // 10. Specialized Modules
      '<div id="apSpecModules" class="subpanel">'+
        '<h3>Specialized Modules</h3>'+
        '<label>Select Module</label>'+
        '<select id="ap2SpecSel" onchange="ap2RenderSpec()">'+
          '<option value="mact">MACT (Motor Accident)</option>'+
          '<option value="posh">POSH (Workplace Harassment)</option>'+
          '<option value="pocso">POCSO (Child Offence)</option>'+
          '<option value="nclt">NCLT (Company Law)</option>'+
          '<option value="drt">DRT (Debt Recovery)</option>'+
          '<option value="family">Family Court</option>'+
          '<option value="labour">Labour Court</option>'+
          '<option value="revenue">Revenue / Tehsil</option>'+
          '<option value="rent">Rent Controller</option>'+
          '<option value="consumer">Consumer Commission</option>'+
        '</select>'+
        '<div id="ap2SpecOut" style="margin-top:10px;"></div>'+
      '</div>'
    );

    // Initial renders
    ap2RenderClauses();
    ap2RenderEfiling();
    ap2RenderHearings();
    ap2RenderInvoices();
    ap2RenderTime();
    ap2RenderWitnesses();
    ap2RenderJunior();
    ap2RenderSpec();
  }

  // ===== 1. Draft Factory =====
  var COURT_MAP = {
    district:'District Court', sessions:'Sessions Court', hc:'High Court', sc:'Supreme Court',
    nclt:'National Company Law Tribunal (NCLT)', drt:'Debt Recovery Tribunal (DRT)',
    mact:'Motor Accident Claims Tribunal (MACT)', consumer:'Consumer Disputes Redressal Commission',
    labour:'Labour Court', family:'Family Court', revenue:'Revenue Court',
    rent:'Rent Controller', pocso:'Special POCSO Court'
  };

  window.ap2GenDf = function(){
    var court=val('ap2DfCourt'), type=val('ap2DfType');
    var pA=val('ap2DfPA')||'[Party A]', pB=val('ap2DfPB')||'[Party B]';
    var cs=val('ap2DfCase')||'[Case No.]', adv=val('ap2DfAdv')||'[Advocate]', bar=val('ap2DfBar')||'[Bar Reg No]';
    var facts=val('ap2DfFacts')||'[Facts/Relief]';
    var cn=COURT_MAP[court]||'[Court]';
    var title='', body='';

    if(type==='vakalatnama'){
      title='VAKALATNAMA';
      body='In the '+cn+'\nCase No: '+cs+'\n\n'+pA+' ... Petitioner/Complainant\nVersus\n'+pB+' ... Respondent/Accused\n\nI/We, the above named party, do hereby appoint and retain '+adv+' (Bar Reg No: '+bar+') to act, appear and plead on my/our behalf in the above matter and all proceedings connected thereto.\n\nDate: '+todayStr()+'\n\nSignature of Party: __________\nAccepted by Advocate: __________';
    } else if(type==='affidavit'){
      title='AFFIDAVIT';
      body='In the '+cn+'\nCase No: '+cs+'\n'+pA+' vs '+pB+'\n\nI, '+pA+', do hereby solemnly affirm and state on oath as under:\n\n1. That I am the deponent/party in the above case and competent to swear this affidavit.\n2. That the facts stated herein are true and correct to my knowledge and belief.\n3. '+facts+'\n4. That no part of this affidavit is false and nothing material has been concealed.\n\nDeponent: '+pA+'\nDate: '+todayStr()+'\nPlace: __________\n\nVERIFICATION: Verified at ______ on this ____ day of ______.';
    } else if(type==='ia'){
      title='INTERLOCUTORY APPLICATION (IA)';
      body='In the '+cn+'\nCase No: '+cs+'\n'+pA+' ... Applicant\nVersus\n'+pB+' ... Respondent\n\nAPPLICATION UNDER [relevant provision]\n\nMost Respectfully Showeth:\n1. That the applicant is the plaintiff/petitioner/defendant in the above matter.\n2. That the present application is filed seeking [relief].\n3. Facts: '+facts+'\n\nPRAYER: It is therefore respectfully prayed that this Hon\'ble Court may kindly allow the present application and grant [relief] in the interest of justice.\n\nDate: '+todayStr()+'\nPlace: __________\n\nApplicant through Counsel\n'+adv+' ('+bar+')';
    } else if(type==='ws'){
      title='WRITTEN STATEMENT';
      body='In the '+cn+'\nCase No: '+cs+'\n'+pA+' ... Plaintiff\nVersus\n'+pB+' ... Defendant\n\nWRITTEN STATEMENT ON BEHALF OF DEFENDANT\n\nPreliminary Objections:\n1. That the suit is not maintainable.\n2. That the plaint is liable to be rejected.\n\nParawise Reply:\n1. Para 1 of the plaint is admitted/denied.\n2. Facts: '+facts+'\n\nPRAYER: The Hon\'ble Court may kindly dismiss the suit with costs.\n\nDate: '+todayStr()+'\n\nDefendant through Counsel\n'+adv+' ('+bar+')';
    } else if(type==='reply'){
      title='REPLY TO LEGAL NOTICE';
      body='To,\n'+pB+'\n\nSubject: Reply to your Legal Notice\n\n1. That this reply is being given to your legal notice.\n2. The allegations made therein are denied in toto.\n3. Facts: '+facts+'\n4. No liability is admitted.\n\nSincerely,\n'+pA+'\nDate: '+todayStr();
    } else if(type==='appeal'){
      title='MEMORANDUM OF APPEAL';
      body='In the '+cn+'\nCase No: '+cs+'\n'+pA+' ... Appellant\nVersus\n'+pB+' ... Respondent\n\nMEMORANDUM OF APPEAL UNDER [relevant provision]\n\nMost Respectfully Showeth:\n1. That the appellant is aggrieved by the impugned judgment/order dated ____.\n2. That the impugned order is erroneous and against settled law.\n3. Facts/Grounds: '+facts+'\n\nPRAYER: Kindly allow the appeal, set aside the impugned order, and grant [relief].\n\nDate: '+todayStr()+'\n\nAppellant through Counsel\n'+adv+' ('+bar+')';
    } else if(type==='condonation'){
      title='APPLICATION FOR CONDONATION OF DELAY';
      body='In the '+cn+'\nCase No: '+cs+'\n'+pA+' ... Applicant\nVersus\n'+pB+' ... Respondent\n\nAPPLICATION FOR CONDONATION OF DELAY\n\nMost Respectfully Showeth:\n1. That the applicant is filing the appeal/application beyond prescribed limitation.\n2. Reasons for delay: '+facts+'\n3. The delay is unintentional and not due to negligence.\n\nPRAYER: Kindly condo