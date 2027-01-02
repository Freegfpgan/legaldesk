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
      body='In the '+cn+'\nCase No: '+cs+'\n'+pA+' ... Applicant\nVersus\n'+pB+' ... Respondent\n\nAPPLICATION FOR CONDONATION OF DELAY\n\nMost Respectfully Showeth:\n1. That the applicant is filing the appeal/application beyond prescribed limitation.\n2. Reasons for delay: '+facts+'\n3. The delay is unintentional and not due to negligence.\n\nPRAYER: Kindly condone the delay and allow the matter on merits.\n\nDate: '+todayStr()+'\n\nApplicant through Counsel\n'+adv+' ('+bar+')';
    } else if(type==='stay'){
      title='APPLICATION FOR STAY / INTERIM RELIEF';
      body='In the '+cn+'\nCase No: '+cs+'\n'+pA+' ... Applicant\nVersus\n'+pB+' ... Respondent\n\nAPPLICATION FOR STAY / INTERIM RELIEF\n\nMost Respectfully Showeth:\n1. That the applicant has a strong prima facie case.\n2. Facts: '+facts+'\n3. If no interim stay is granted, the applicant will suffer irreparable loss.\n\nPRAYER: Kindly grant interim stay/relief during pendency of the matter.\n\nDate: '+todayStr()+'\n\nApplicant through Counsel\n'+adv+' ('+bar+')';
    } else if(type==='injunction'){
      title='APPLICATION FOR TEMPORARY INJUNCTION';
      body='In the '+cn+'\nCase No: '+cs+'\n'+pA+' ... Plaintiff/Applicant\nVersus\n'+pB+' ... Defendant/Respondent\n\nAPPLICATION UNDER ORDER XXXIX RULES 1 & 2 CPC\n\nMost Respectfully Showeth:\n1. That the plaintiff has a strong prima facie case.\n2. Facts: '+facts+'\n3. Balance of convenience lies in favor of the applicant.\n4. If injunction is not granted, the applicant will suffer irreparable injury.\n\nPRAYER: Kindly restrain the defendant from [act] during pendency of suit.\n\nDate: '+todayStr()+'\n\nApplicant through Counsel\n'+adv+' ('+bar+')';
    }

    var txt=title+'\n\n'+body;
    window._ap2DfTxt=txt;
    var out=document.getElementById('ap2DfOut');
    out.innerText=txt; out.style.display='block';
    document.getElementById('ap2DfBtns').style.display='block';
  };
  window.ap2CopyDf=function(){ if(window._ap2DfTxt) copySafe(window._ap2DfTxt,'Draft copied!'); };
  window.ap2SaveDf=function(){ if(window._ap2DfTxt) saveDiary(window._ap2DfTxt); };

  // ===== 2. Cause List =====
  window.ap2AddHearing=function(){
    var c=val('ap2CalCase'), ct=val('ap2CalCourt'), d=val('ap2CalDate'), tm=val('ap2CalTime'), n=val('ap2CalNote');
    if(!c && !d){ toast('Case aur Date daalein'); return; }
    var arr=store('hearings');
    arr.push({id:Date.now(),case:c,court:ct,date:d,time:tm,note:n});
    arr.sort(function(a,b){ return (a.date||'') < (b.date||'') ? -1 : 1; });
    setStore('hearings',arr);
    ['ap2CalCase','ap2CalCourt','ap2CalDate','ap2CalTime','ap2CalNote'].forEach(function(id){var e=document.getElementById(id); if(e) e.value='';});
    toast('Hearing added');
    ap2RenderHearings();
  };
  window.ap2DelHearing=function(id){
    var arr=store('hearings').filter(function(x){ return x.id!==id; });
    setStore('hearings',arr);
    ap2RenderHearings();
  };
  window.ap2RenderHearings=function(){
    var box=document.getElementById('ap2CalList');
    if(!box) return;
    var arr=store('hearings');
    if(!arr.length){ box.innerHTML=emptyBox('Koi hearing save nahi hai.'); return; }
    var today=new Date(); today.setHours(0,0,0,0);
    var h='';
    arr.forEach(function(x){
      var diff=null;
      if(x.date){
        var dt=new Date(x.date); dt.setHours(0,0,0,0);
        diff=Math.ceil((dt-today)/86400000);
      }
      var cd = diff===null ? '' : (diff<0 ? ' (Overdue)' : diff===0 ? ' (Today)' : ' ('+diff+' days)');
      h+='<div class="sub-card">'+
        '<strong>'+esc(x.case||'Hearing')+'</strong> <span style="color:var(--muted);font-size:11.5px;">'+esc(x.court||'')+'</span><br/>'+
        '<span style="font-size:12px;">📅 '+esc(x.date||'')+' '+esc(x.time||'')+cd+'</span>'+
        (x.note?'<br/><span style="font-size:12px;color:var(--muted);">'+esc(x.note)+'</span>':'')+
        '<div style="margin-top:4px;">'+
          (x.date?'<button class="link-btn" type="button" onclick="ap2IcsHearing('+x.id+')">📅 .ics</button>':'')+
          '<button class="link-btn" type="button" onclick="ap2DelHearing('+x.id+')">Delete</button>'+
        '</div>'+
      '</div>';
    });
    box.innerHTML=h;
  };
  window.ap2IcsHearing=function(id){
    var x=store('hearings').filter(function(a){ return a.id===id; })[0];
    if(!x) return;
    dlIcs('Hearing: '+(x.case||'Case'), x.date, (x.court||'')+'\n'+(x.note||''));
  };

  // ===== 3. Fee & GST =====
  window.ap2AddInvoice=function(){
    var cl=val('ap2BillClient'), cs=val('ap2BillCase'), ds=val('ap2BillDesc');
    var amt=parseFloat(val('ap2BillAmt')||'0'), gst=parseFloat(val('ap2BillGst')||'0');
    if(!amt){ toast('Amount daalein'); return; }
    var gstAmt=Math.round(amt*gst/100);
    var total=amt+gstAmt;
    var arr=store('invoices');
    arr.unshift({id:Date.now(),client:cl,caseName:cs,desc:ds,amt:amt,gst:gst,gstAmt:gstAmt,total:total,date:todayStr()});
    setStore('invoices',arr);
    ['ap2BillClient','ap2BillCase','ap2BillDesc','ap2BillAmt'].forEach(function(id){var e=document.getElementById(id); if(e) e.value='';});
    toast('Invoice saved');
    ap2RenderInvoices();
  };
  window.ap2DelInvoice=function(id){
    setStore('invoices', store('invoices').filter(function(x){ return x.id!==id; }));
    ap2RenderInvoices();
  };
  window.ap2RenderInvoices=function(){
    var box=document.getElementById('ap2BillList');
    if(!box) return;
    var arr=store('invoices');
    if(!arr.length){ box.innerHTML=emptyBox('Koi invoice save nahi hai.'); return; }
    var totalAll=0;
    arr.forEach(function(x){ totalAll+=x.total||0; });
    var h='<div class="sub-card"><strong>Total Billed: ₹'+totalAll.toLocaleString('en-IN')+'</strong></div>';
    arr.forEach(function(x){
      h+='<div class="sub-card">'+
        '<strong>'+esc(x.client||'Client')+'</strong> — ₹'+Number(x.amt).toLocaleString('en-IN')+
        ' + GST '+x.gst+'% = <b>₹'+Number(x.total).toLocaleString('en-IN')+'</b><br/>'+
        '<span style="font-size:12px;color:var(--muted);">'+esc(x.caseName||'')+' | '+esc(x.desc||'')+' | '+esc(x.date)+'</span>'+
        '<div style="margin-top:4px;">'+
          '<button class="link-btn" type="button" onclick="ap2GenInv('+x.id+')">📄 Invoice</button>'+
          '<button class="link-btn" type="button" onclick="ap2DelInvoice('+x.id+')">Delete</button>'+
        '</div>'+
      '</div>';
    });
    box.innerHTML=h;
  };
  window.ap2GenInv=function(id){
    var x=store('invoices').filter(function(a){ return a.id===id; })[0];
    if(!x) return;
    var txt='GST INVOICE / FEE BILL\nDate: '+x.date+
      '\n\nClient: '+(x.client||'')+
      '\nCase/Matter: '+(x.caseName||'')+
      '\nService: '+(x.desc||'')+
      '\n\nBase Amount: ₹'+Number(x.amt).toLocaleString('en-IN')+
      '\nGST ('+x.gst+'%): ₹'+Number(x.gstAmt).toLocaleString('en-IN')+
      '\nTotal: ₹'+Number(x.total).toLocaleString('en-IN')+
      '\n\nNote: Please pay within 15 days. GST subject to applicable laws.';
    window._ap2BillTxt=txt;
    var out=document.getElementById('ap2BillOut');
    out.innerText=txt; out.style.display='block';
    document.getElementById('ap2BillBtns').style.display='block';
  };
  window.ap2CopyBill=function(){ if(window._ap2BillTxt) copySafe(window._ap2BillTxt,'Invoice copied!'); };
  window.ap2SaveBill=function(){ if(window._ap2BillTxt) saveDiary(window._ap2BillTxt); };

  // ===== 4. Clause Bank =====
  var BUILTIN_CLAUSES = [
    {id:'c1',type:'clause',title:'Arbitration Clause',cat:'Dispute',text:'Any dispute arising out of or in connection with this agreement shall be referred to arbitration by a sole arbitrator appointed mutually, under the Arbitration and Conciliation Act, 1996. Seat of arbitration shall be [City].'},
    {id:'c2',type:'clause',title:'Jurisdiction Clause',cat:'Dispute',text:'Courts at [City] shall have exclusive jurisdiction over any dispute arising from this agreement.'},
    {id:'c3',type:'clause',title:'Confidentiality',cat:'General',text:'Each party shall keep confidential all information received from the other party and shall not disclose it to third parties except as required by law.'},
    {id:'c4',type:'clause',title:'Indemnity',cat:'General',text:'The [Party] shall indemnify and hold harmless the [Other Party] against all losses, claims, damages arising out of breach of this agreement.'},
    {id:'c5',type:'clause',title:'Force Majeure',cat:'General',text:'Neither party shall be liable for failure to perform due to events beyond reasonable control including acts of God, war, pandemic, or government orders.'},
    {id:'c6',type:'clause',title:'Termination',cat:'General',text:'Either party may terminate this agreement by giving 30 days written notice. Immediate termination is allowed for material breach.'},
    {id:'c7',type:'clause',title:'GST Clause',cat:'Commercial',text:'All amounts are exclusive of GST. GST shall be charged as applicable under law.'},
    {id:'c8',type:'clause',title:'Notice Clause',cat:'General',text:'All notices shall be in writing and sent to the addresses mentioned herein via registered post/email. Notice shall be deemed served 3 days after dispatch.'},
    {id:'c9',type:'precedent',title:'Kesavananda Bharati (1973)',cat:'Constitutional',text:'Basic structure doctrine — Parliament cannot alter the basic structure of the Constitution.'},
    {id:'c10',type:'precedent',title:'Maneka Gandhi (1978)',cat:'Constitutional',text:'Article 21 — procedure must be fair, just and reasonable.'},
    {id:'c11',type:'precedent',title:'D.K. Basu (1997)',cat:'Criminal',text:'Arrest guidelines — arrestee rights, memo, medical exam, informing family.'},
    {id:'c12',type:'precedent',title:'Vishaka (1997)',cat:'POSH',text:'Sexual harassment at workplace — guidelines later codified in POSH Act 2013.'}
  ];
  function allClauses(){
    var user=store('clauses');
    return BUILTIN_CLAUSES.concat(user);
  }
  window.ap2RenderClauses=function(){
    var box=document.getElementById('ap2CbList');
    if(!box) return;
    var q=(document.getElementById('ap2CbSearch')?val('ap2CbSearch'):'').toLowerCase();
    var list=allClauses().filter(function(c){
      if(!q) return true;
      return (c.title+' '+c.cat+' '+c.text).toLowerCase().indexOf(q)!==-1;
    });
    if(!list.length){ box.innerHTML=emptyBox('Koi clause nahi mila.'); return; }
    var h='';
    list.forEach(function(c){
      h+='<div class="sub-card">'+
        '<div><span class="badge">'+(c.type==='precedent'?'Precedent':'Clause')+'</span> <strong>'+esc(c.title)+'</strong> <span style="color:var(--muted);font-size:11px;">'+esc(c.cat||'')+'</span></div>'+
        '<div style="font-size:12.5px;margin-top:4px;white-space:pre-wrap;">'+esc(c.text)+'</div>'+
        '<div style="margin-top:4px;">'+
          '<button class="link-btn" type="button" onclick="ap2CopyClause(\''+esc(c.id)+'\')">📋 Copy</button>'+
          (c.type!=='precedent' && c.id.indexOf('c1')!==0 && !BUILTIN_CLAUSES.some(function(b){return b.id===c.id;})?'<button class="link-btn" type="button" onclick="ap2DelClause(\''+esc(c.id)+'\')">Delete</button>':'')+
        '</div>'+
      '</div>';
    });
    box.innerHTML=h;
  };
  window.ap2AddClause=function(){
    var t=val('ap2CbType'), ti=val('ap2CbTitle'), ca=val('ap2CbCat'), tx=val('ap2CbText');
    if(!ti || !tx){ toast('Title aur Text daalein'); return; }
    var arr=store('clauses');
    arr.unshift({id:'u'+Date.now(),type:t,title:ti,cat:ca,text:tx});
    setStore('clauses',arr);
    ['ap2CbTitle','ap2CbCat','ap2CbText'].forEach(function(id){var e=document.getElementById(id); if(e) e.value='';});
    toast('Saved');
    ap2RenderClauses();
  };
  window.ap2CopyClause=function(id){
    var c=allClauses().filter(function(x){ return x.id===id; })[0];
    if(c) copySafe(c.text,'Copied!');
  };
  window.ap2DelClause=function(id){
    setStore('clauses', store('clauses').filter(function(x){ return x.id!==id; }));
    ap2RenderClauses();
  };

  // ===== 5. Bar Reg =====
  window.ap2SaveBar=function(){
    var p={name:val('ap2BarName'),council:val('ap2BarCouncil'),reg:val('ap2BarReg'),year:val('ap2BarYear'),addr:val('ap2BarAddr')};
    if(!p.name || !p.reg){ toast('Name aur Reg No daalein'); return; }
    try{ localStorage.setItem(NS+'bar', JSON.stringify(p)); }catch(e){}
    toast('Profile saved');
    ap2RenderBar();
  };
  function ap2RenderBar(){
    var out=document.getElementById('ap2BarOut');
    if(!out) return;
    try{
      var p=JSON.parse(localStorage.getItem(NS+'bar')||'null');
      if(p){
        ['ap2BarName','ap2BarCouncil','ap2BarReg','ap2BarYear','ap2BarAddr'].forEach(function(id){
          var e=document.getElementById(id); if(e && !e.value) e.value=p[id.replace('ap2Bar','').toLowerCase()]||'';
        });
        out.innerHTML='<div class="sub-card"><strong>'+esc(p.name)+'</strong><br/>'+esc(p.council||'')+' • Reg No: '+esc(p.reg)+' • '+(esc(p.year)||'')+'<br/>'+esc(p.addr||'')+'</div>';
      }
    }catch(e){}
  }

  // ===== 6. Time Tracking =====
  window.ap2AddTime=function(){
    var cs=val('ap2TtCase'), tk=val('ap2TtTask'), hrs=parseFloat(val('ap2TtHours')||'0'), rt=parseFloat(val('ap2TtRate')||'0'), dt=val('ap2TtDate')||todayStr();
    if(!hrs || !rt){ toast('Hours aur Rate daalein'); return; }
    var total=Math.round(hrs*rt);
    var arr=store('time');
    arr.unshift({id:Date.now(),caseName:cs,task:tk,hours:hrs,rate:rt,total:total,date:dt});
    setStore('time',arr);
    ['ap2TtCase','ap2TtTask','ap2TtHours','ap2TtRate'].forEach(function(id){var e=document.getElementById(id); if(e) e.value='';});
    toast('Entry saved');
    ap2RenderTime();
  };
  window.ap2DelTime=function(id){
    setStore('time', store('time').filter(function(x){ return x.id!==id; }));
    ap2RenderTime();
  };
  window.ap2RenderTime=function(){
    var box=document.getElementById('ap2TtList');
    if(!box) return;
    var arr=store('time');
    if(!arr.length){ box.innerHTML=emptyBox('Koi time entry nahi hai.'); return; }
    var totalH=0, totalAmt=0;
    arr.forEach(function(x){ totalH+=x.hours||0; totalAmt+=x.total||0; });
    var h='<div class="sub-card"><strong>Total: '+totalH.toFixed(2)+' hrs • ₹'+totalAmt.toLocaleString('en-IN')+'</strong></div>';
    arr.forEach(function(x){
      h+='<div class="sub-card">'+
        '<strong>'+esc(x.caseName||'Case')+'</strong> — '+esc(x.task||'')+'<br/>'+
        '<span style="font-size:12px;">'+x.hours+' hrs × ₹'+Number(x.rate).toLocaleString('en-IN')+' = ₹'+Number(x.total).toLocaleString('en-IN')+'</span><br/>'+
        '<span style="font-size:11.5px;color:var(--muted);">'+esc(x.date)+'</span>'+
        '<div style="margin-top:4px;">'+
          '<button class="link-btn" type="button" onclick="ap2CopyTime('+x.id+')">📋 Copy Note</button>'+
          '<button class="link-btn" type="button" onclick="ap2DelTime('+x.id+')">Delete</button>'+
        '</div>'+
      '</div>';
    });
    box.innerHTML=h;
  };
  window.ap2CopyTime=function(id){
    var x=store('time').filter(function(a){ return a.id===id; })[0];
    if(!x) return;
    copySafe('TIME ENTRY\nDate: '+x.date+'\nCase: '+x.caseName+'\nTask: '+x.task+'\nHours: '+x.hours+'\nRate: ₹'+x.rate+'\nTotal: ₹'+x.total,'Copied!');
  };

  // ===== 7. e-Filing checklist =====
  var EF_ITEMS = [
    'Court & case details ready',
    'Vakalatnama signed',
    'Main petition/plaint/application + affidavit',
    'Supporting documents with index',
    'Court fee paid / stamp receipt',
    'Digital Signature (DSC) token ready',
    'Scanned copy < 5MB each; clear legibility',
    'Email & mobile for OTP/e-service',
    'Login to eCourts / HC e-filing portal',
    'Upload, verify & pay filing fee online',
    'Save acknowledgment / diary number'
  ];
  function ap2RenderEfiling(){
    var box=document.getElementById('ap2EfChecks');
    if(!box) return;
    var h='';
    EF_ITEMS.forEach(function(it,i){
      h+='<label class="check-item"><input type="checkbox" /><span>'+esc(it)+'</span></label>';
    });
    box.innerHTML=h;
  }

  // ===== 8. Witness =====
  window.ap2AddWitness=function(){
    var nm=val('ap2WName'), cs=val('ap2WCase'), rl=val('ap2WRole'), st=val('ap2WStat'),
        ph=val('ap2WPhone'), nx=val('ap2WNext'), ad=val('ap2WAddr');
    if(!nm || !cs){ toast('Name aur Case daalein'); return; }
    var arr=store('witness');
    arr.unshift({id:Date.now(),name:nm,caseName:cs,role:rl,status:st,phone:ph,next:nx,addr:ad});
    setStore('witness',arr);
    ['ap2WName','ap2WCase','ap2WPhone','ap2WNext','ap2WAddr'].forEach(function(id){var e=document.getElementById(id); if(e) e.value='';});
    toast('Witness added');
    ap2RenderWitnesses();
  };
  window.ap2DelWitness=function(id){
    setStore('witness', store('witness').filter(function(x){ return x.id!==id; }));
    ap2RenderWitnesses();
  };
  window.ap2RenderWitnesses=function(){
    var box=document.getElementById('ap2WList');
    if(!box) return;
    var arr=store('witness');
    if(!arr.length){ box.innerHTML=emptyBox('Koi witness save nahi hai.'); return; }
    var h='';
    arr.forEach(function(x){
      h+='<div class="sub-card">'+
        '<div><span class="badge">'+esc(x.role)+'</span> <strong>'+esc(x.name)+'</strong> <span style="color:var(--muted);font-size:11.5px;">• '+esc(x.status)+'</span></div>'+
        '<div style="font-size:12.5px;">Case: '+esc(x.caseName)+' | Mob: '+esc(x.phone||'—')+' | Next: '+esc(x.next||'—')+'</div>'+
        '<div style="font-size:12px;color:var(--muted);">'+esc(x.addr||'')+'</div>'+
        '<div style="margin-top:4px;">'+
          (x.next?'<button class="link-btn" type="button" onclick="ap2IcsWitness('+x.id+')">📅 .ics</button>':'')+
          '<button class="link-btn" type="button" onclick="ap2DelWitness('+x.id+')">Delete</button>'+
        '</div>'+
      '</div>';
    });
    box.innerHTML=h;
  };
  window.ap2IcsWitness=function(id){
    var x=store('witness').filter(function(a){ return a.id===id; })[0];
    if(!x) return;
    dlIcs('Witness: '+x.name, x.next, 'Case: '+x.caseName+'\nRole: '+x.role+'\nStatus: '+x.status);
  };

  // ===== 9. Junior Mode =====
  window.ap2AddJunior=function(){
    var cs=val('ap2JrCase'), dt=val('ap2JrDate')||todayStr(), nt=val('ap2JrNote');
    if(!cs && !nt){ toast('Case aur note daalein'); return; }
    var arr=store('junior');
    arr.unshift({id:Date.now(),caseName:cs,date:dt,note:nt});
    setStore('junior',arr);
    ['ap2JrCase','ap2JrNote'].forEach(function(id){var e=document.getElementById(id); if(e) e.value='';});
    toast('Saved to diary');
    ap2RenderJunior();
  };
  window.ap2DelJunior=function(id){
    setStore('junior', store('junior').filter(function(x){ return x.id!==id; }));
    ap2RenderJunior();
  };
  window.ap2RenderJunior=function(){
    var box=document.getElementById('ap2JrList');
    if(!box) return;
    var arr=store('junior');
    if(!arr.length){ box.innerHTML=emptyBox('Koi diary entry nahi hai.'); return; }
    var h='';
    arr.forEach(function(x){
      h+='<div class="sub-card">'+
        '<strong>'+esc(x.date)+'</strong> — '+esc(x.caseName||'')+
        '<div style="font-size:12.5px;margin-top:4px;white-space:pre-wrap;">'+esc(x.note||'')+'</div>'+
        '<div style="margin-top:4px;">'+
          '<button class="link-btn" type="button" onclick="ap2CopyJunior('+x.id+')">📋 Copy</button>'+
          '<button class="link-btn" type="button" onclick="ap2DelJunior('+x.id+')">Delete</button>'+
        '</div>'+
      '</div>';
    });
    box.innerHTML=h;
  };
  window.ap2CopyJunior=function(id){
    var x=store('junior').filter(function(a){ return a.id===id; })[0];
    if(x) copySafe('CASE DIARY '+x.date+'\nCase: '+x.caseName+'\n'+x.note,'Copied!');
  };

  // ===== 10. Specialized Modules =====
  var SPEC = {
    mact:{t:'MACT (Motor Accident)',steps:['FIR & site details','Medical records & disability certificate','Income proof & age proof','Insurance policy & vehicle RC','Compute compensation','File Sec 166 MV Act petition','Notice to owner/driver/insurer','Evidence & arguments','Award & appeal if needed'],links:[['eCourts','https://ecourts.gov.in'],['IRDAI','https://irdai.gov.in']]},
    posh:{t:'POSH (Workplace Harassment)',steps:['File complaint to Internal Committee (IC) within 3 months','Attach evidence/messages','Interim relief request (if any)','IC inquiry (90 days)','Witness statements','Final report & recommendation','Employer action within 60 days','Appeal/review if needed'],links:[['NCW','https://ncw.nic.in'],['SHe-Box','https://shebox.wcd.gov.in']]},
    pocso:{t:'POCSO (Child Sexual Offence)',steps:['Report to police (FIR/Zero FIR)','Child welfare committee intimation','Medical exam (specialized)','Statement u/s 164 BNSS by Magistrate','Special court filing','Victim compensation (DLSA)','In-camera trial & protection','Appeal if needed'],links:[['NCPCR','https://ncpcr.gov.in'],['Childline 1098','tel:1098']]},
    nclt:{t:'NCLT (Company Law)',steps:['Identify forum (NCLT bench)','Company petition u/s applicable','Documents: MoA, AoA, board resolutions','Notice to respondents','Pleadings & evidence','Arguments','Order compliance','NCLAT appeal if needed'],links:[['NCLT','https://nclt.gov.in'],['MCA','https://mca.gov.in']]},
    drt:{t:'DRT (Debt Recovery)',steps:['Bank demand notice u/s 13(2) SARFAESI','Reply u/s 13(3A) if applicable','Approach DRT via OA/SA','Pre-deposit & interim relief','Pleadings & evidence','Arguments','Order & recovery proceedings','DRAT appeal'],links:[['DRT','https://drt.gov.in'],['CERSAI','https://www.cersai.org.in']]},
    family:{t:'Family Court',steps:['Marriage proof & ID','Petition (divorce/maintenance/custody)','Interim relief application','Notice & mediation','Counselling/conciliation','Evidence & witnesses','Final arguments','Judgment & decree'],links:[['NALSA','https://nalsa.gov.in'],['eCourts','https://ecourts.gov.in']]},
    labour:{t:'Labour Court',steps:['Complaint to Labour Commissioner','Conciliation (failure report)','File dispute/claim','Statement of claim','Evidence & documents','Arguments','Award','Appeal if needed'],links:[['Shram Suvidha','https://shramsuvidha.gov.in'],['Labour Ministry','https://labour.gov.in']]},
    revenue:{t:'Revenue / Tehsil',steps:['Application to Tehsildar/SDM','Documents: khasra, mutation, tax receipts','Notice to opposite party','Hearing & field visit','Order','Appeal to Collector','Revision to Commissioner'],links:[['e-Gram','https://egramswaraj.gov.in'],['eCourts','https://ecourts.gov.in']]},
    rent:{t:'Rent Controller',steps:['Rent agreement & receipts','Notice to landlord/tenant','File petition','Interim relief','Evidence','Arguments','Order','Appeal to Rent Tribunal (state)'],links:[['eCourts','https://ecourts.gov.in'],['NALSA','https://nalsa.gov.in']]},
    consumer:{t:'Consumer Commission',steps:['Complaint to seller (written)','e-Daakhil filing (free)','Documents: invoice, warranty, defect proof','Notice to opposite party','Evidence','Arguments','Order/award','Appeal to State Commission'],links:[['e-Daakhil','https://edaakhil.nic.in'],['Consumer Helpline','https://consumerhelpline.gov.in']]}
  };
  window.ap2RenderSpec=function(){
    var sel=document.getElementById('ap2SpecSel');
    var out=document.getElementById('ap2SpecOut');
    if(!sel || !out) return;
    var k=sel.value, d=SPEC[k];
    if(!d){ out.innerHTML=''; return; }
    var h='<div class="result-box"><h3>'+esc(d.t)+'</h3><ul>';
    d.steps.forEach(function(s){ h+='<li>'+esc(s)+'</li>'; });
    h+='</ul><div class="row">';
    (d.links||[]).forEach(function(l){
      h+='<a class="link-btn" target="_blank" rel="noopener noreferrer" href="'+esc(l[1])+'">'+esc(l[0])+' ↗</a>';
    });
    h+='</div></div>';
    out.innerHTML=h;
  };

  // ===== Wait & init =====
  function init(){
    var tries=0;
    var iv=setInterval(function(){
      tries++;
      if(ensurePart2() || tries > 60){ clearInterval(iv); }
    }, 120);
    setTimeout(ap2RenderBar, 800);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();