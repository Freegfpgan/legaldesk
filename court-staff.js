(function(){
  if(window._cs7Loaded) return;
  window._cs7Loaded = true;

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
  function val(id){ var e=document.getElementById(id); return e?e.value.trim():''; }
  function todayStr(){ return new Date().toLocaleDateString('en-IN'); }
  function dstr(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }

  var NS = 'ld_cs7_';
  function store(k){ try{ return JSON.parse(localStorage.getItem(NS+k)||'[]'); }catch(e){ return []; } }
  function setStore(k,a){ try{ localStorage.setItem(NS+k, JSON.stringify(a.slice(0,300))); }catch(e){} }

  function dlIcs(title,dateStr,desc){
    if(!dateStr){ toast('Date select karein'); return; }
    var d=dateStr.replace(/-/g,'');
    var ics='BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nUID:'+Date.now()+'@ld\r\nDTSTAMP:'+d+'T090000Z\r\nDTSTART;VALUE=DATE:'+d+'\r\nDTEND;VALUE=DATE:'+d+'\r\nSUMMARY:'+(title||'Hearing')+'\r\nDESCRIPTION:'+(desc||'').replace(/\n/g,'\\n')+'\r\nEND:VEVENT\r\nEND:VCALENDAR';
    var a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));
    a.download='legaldesk-court-reminder.ics';
    a.click();
  }

  var SUBS = [
    ['cs7Bench','Bench Handbook','बेंच हैंडबुक'],
    ['cs7Cause','Cause List','कॉज़ लिस्ट'],
    ['cs7Copy','Certified Copy','सर्टिफाइड कॉपी'],
    ['cs7Aging','Case Aging','केस एजिंग'],
    ['cs7Mitra','Kacheri Mitra','कचहरी मित्र']
  ];

  function ensureTab(){
    var tabs = document.querySelector('.tabs');
    var container = document.querySelector('.container');
    if(!tabs || !container) return;

    if(!document.getElementById('cs7TabBtn')){
      var b = document.createElement('button');
      b.className = 'tab-btn';
      b.id = 'cs7TabBtn';
      b.setAttribute('onclick', "showTab('courtStaff', this)");
      b.innerText = lc()==='en' ? '7. Court Staff' : '7. Court Staff';
      tabs.appendChild(b);
    }

    if(!document.getElementById('courtStaff')){
      var p = document.createElement('div');
      p.id = 'courtStaff';
      p.className = 'panel';
      p.innerHTML =
        '<div class="card">' +
          '<h2 id="cs7H">Court Staff / Bench Desk</h2>' +
          '<p id="cs7Sub" style="font-size:12px;color:var(--muted);margin-bottom:10px;">Bench handbook, cause list, certified copy workflow, case aging & Kacheri Mitra — no judge profiling, utility only.</p>' +
          '<div class="subtabs" id="cs7Subtabs" style="grid-template-columns:repeat(auto-fit,minmax(108px,1fr));"></div>' +
          '<div id="cs7Panels"></div>' +
        '</div>';
      var footer = container.querySelector('footer');
      if(footer) container.insertBefore(p, footer);
      else container.appendChild(p);
    }

    if(!document.getElementById('cs7Subtabs').children.length){
      SUBS.forEach(function(s,i){
        var b=document.createElement('button');
        b.type='button';
        b.className='sub-btn'+(i===0?' active':'');
        b.id='cs7Btn_'+s[0];
        b.innerText=lc()==='en'?s[1]:s[2];
        b.setAttribute('onclick',"cs7Show('"+s[0]+"', this)");
        document.getElementById('cs7Subtabs').appendChild(b);
      });
    }

    if(!document.getElementById('cs7Panels').children.length) buildPanels();
    syncLabels();
  }

  function buildPanels(){
    var wrap = document.getElementById('cs7Panels');
    if(!wrap || wrap.children.length) return;

    wrap.innerHTML =
      // 1. Bench Handbook
      '<div id="cs7Bench" class="subpanel active">' +
        '<h3>Bench Handbook — Common Case Types</h3>' +
        '<label>Case Type</label>' +
        '<select id="cs7BhType" onchange="cs7BenchRender()">' +
          '<option value="cheque">Cheque Bounce (Sec 138 NI Act)</option>' +
          '<option value="bail">Bail / Anticipatory Bail</option>' +
          '<option value="fir">FIR Refusal / Sec 175(3) BNSS</option>' +
          '<option value="dv">Domestic Violence Act</option>' +
          '<option value="maintenance">Maintenance (BNSS 144)</option>' +
          '<option value="rent">Rent / Eviction</option>' +
          '<option value="consumer">Consumer Complaint</option>' +
          '<option value="mact">MACT Claim</option>' +
          '<option value="civil">Civil Suit / Recovery</option>' +
          '<option value="appeal">Appeal / Revision</option>' +
        '</select>' +
        '<div id="cs7BenchOut" style="margin-top:10px;"></div>' +
      '</div>' +

      // 2. Cause List Organizer
      '<div id="cs7Cause" class="subpanel">' +
        '<h3>Cause List Organizer</h3>' +
        '<div class="grid2">' +
          '<div><label>Case / Party</label><input id="cs7CzCase" placeholder="Case / Party" /></div>' +
          '<div><label>Court / Bench</label><input id="cs7CzCourt" placeholder="Court / Bench" /></div>' +
        '</div>' +
        '<div class="grid2">' +
          '<div><label>Date</label><input type="date" id="cs7CzDate" /></div>' +
          '<div><label>Purpose</label><input id="cs7CzPurpose" placeholder="Evidence / Arguments / Compliance" /></div>' +
        '</div>' +
        '<label>Note (optional)</label><input id="cs7CzNote" placeholder="Item no., urgency, etc." />' +
        '<button class="action" type="button" onclick="cs7AddCause()">➕ Add to Cause List</button>' +
        '<div id="cs7CauseList" style="margin-top:8px;"></div>' +
      '</div>' +

      // 3. Certified Copy Workflow
      '<div id="cs7Copy" class="subpanel">' +
        '<h3>Certified Copy Workflow</h3>' +
        '<div class="grid2">' +
          '<div><label>Court</label><input id="cs7CpCourt" placeholder="Court name" /></div>' +
          '<div><label>Case No.</label><input id="cs7CpCase" placeholder="Case No." /></div>' +
        '</div>' +
        '<label>Applicant Name</label><input id="cs7CpApp" placeholder="Applicant / Advocate" />' +
        '<label>Document(s) Requested</label><textarea id="cs7CpDoc" rows="2" placeholder="e.g. Order dated... / FIR / Chargesheet"></textarea>' +
        '<div class="grid2">' +
          '<div><label>Status</label><select id="cs7CpStatus">' +
            '<option value="Applied">Applied</option>' +
            '<option value="In Process">In Process</option>' +
            '<option value="Ready">Ready</option>' +
            '<option value="Delivered">Delivered</option>' +
          '</select></div>' +
          '<div><label>Fee (₹)</label><input type="number" id="cs7CpFee" placeholder="Fee paid" /></div>' +
        '</div>' +
        '<button class="action" type="button" onclick="cs7AddCopy()">➕ Add Copy Request</button>' +
        '<div id="cs7CopyList" style="margin-top:8px;"></div>' +
      '</div>' +

      // 4. Case Aging Dashboard
      '<div id="cs7Aging" class="subpanel">' +
        '<h3>Case Aging Dashboard</h3>' +
        '<div class="grid2">' +
          '<div><label>Case No.</label><input id="cs7AgCase" placeholder="Case No." /></div>' +
          '<div><label>Court / Bench</label><input id="cs7AgCourt" placeholder="Court / Bench" /></div>' +
        '</div>' +
        '<div class="grid2">' +
          '<div><label>Filing Date</label><input type="date" id="cs7AgFile" /></div>' +
          '<div><label>Last Hearing / Next Date</label><input type="date" id="cs7AgNext" /></div>' +
        '</div>' +
        '<label>Reason for Delay / Stage</label><input id="cs7AgReason" placeholder="e.g. Notice service pending / Evidence stage" />' +
        '<button class="action" type="button" onclick="cs7AddAging()">➕ Add Case</button>' +
        '<div id="cs7AgingOut" style="margin-top:8px;"></div>' +
      '</div>' +

      // 5. Kacheri Mitra
      '<div id="cs7Mitra" class="subpanel">' +
        '<h3>Kacheri Mitra — Batch Notices / Copies / Stamp Duty</h3>' +
        '<div class="grid2">' +
          '<div><label>Work Type</label><select id="cs7MtType">' +
            '<option value="notice">Notice / Summons</option>' +
            '<option value="copy">Certified Copy</option>' +
            '<option value="stamp">Stamp Duty / Fee</option>' +
          '</select></div>' +
          '<div><label>Case / Party</label><input id="cs7MtCase" placeholder="Case / Party" /></div>' +
        '</div>' +
        '<div class="grid2">' +
          '<div><label>Amount / Fee (₹)</label><input type="number" id="cs7MtAmt" placeholder="Amount" /></div>' +
          '<div><label>Status</label><select id="cs7MtStat">' +
            '<option value="Pending">Pending</option>' +
            '<option value="Submitted">Submitted</option>' +
            '<option value="Done">Done</option>' +
          '</select></div>' +
        '</div>' +
        '<label>Note</label><input id="cs7MtNote" placeholder="Counter / clerk / remarks" />' +
        '<button class="action" type="button" onclick="cs7AddMitra()">➕ Add Work Item</button>' +
        '<div id="cs7MitraList" style="margin-top:8px;"></div>' +
        '<button class="action" type="button" onclick="cs7CopyBatch()">📋 Copy Batch Summary</button>' +
      '</div>';
  }

  window.cs7Show = function(id, btn){
    var wrap = document.getElementById('courtStaff');
    if(!wrap) return;
    wrap.querySelectorAll('.subpanel').forEach(function(p){ p.classList.remove('active'); });
    wrap.querySelectorAll('.sub-btn').forEach(function(b){ b.classList.remove('active'); });
    var t = document.getElementById(id);
    if(t) t.classList.add('active');
    if(btn) btn.classList.add('active');
    if(id === 'cs7Bench') cs7BenchRender();
    if(id === 'cs7Cause') cs7RenderCause();
    if(id === 'cs7Copy') cs7RenderCopy();
    if(id === 'cs7Aging') cs7RenderAging();
    if(id === 'cs7Mitra') cs7RenderMitra();
  };

  /* ========== 1. BENCH HANDBOOK ========== */
  var BENCH = {
    cheque: {
      hi:'Cheque Bounce (Sec 138 NI Act)',
      steps:['Complaint maintainability (within 30 days after 15-day notice)','Check cheque/memo/notice/receipt annexures','Issue summons u/s 204 CrPC / BNSS 227','Appearance & plea','Evidence: complainant affidavits & documents','Accused statement & defence','Arguments','Judgment & sentence/compensation'],
      orders:['Register complaint','Issue process','Direct complainant affidavit','List for evidence','Compensation u/s 143A if applicable'],
      docs:['Original cheque','Return memo','Demand notice & receipt','Complaint & affidavit','Board resolution (company)']
    },
    bail: {
      hi:'Bail / Anticipatory Bail',
      steps:['Nature of offence & custody duration','Bail jurisprudence: triple test (flight risk, tampering, repeat)','Conditions & surety verification','Order with conditions','Compliance & release'],
      orders:['Notice to Public Prosecutor','Consider case diary','Grant/refuse with reasons','Impose conditions','Accept surety & release'],
      docs:['FIR/case diary','Arrest memo','Medical/age proof','Surety ID & property proof','Victim representation if any']
    },
    fir: {
      hi:'FIR Refusal / Sec 175(3) BNSS',
      steps:['Check complaint & police refusal','Consider cognizable offence','Delay explanation','Direct investigation u/s 175(3) BNSS','Monitor compliance'],
      orders:['Notice to police/PP','Call for complaint record','Order for investigation','Time-bound compliance'],
      docs:['Written complaint','Police receipt/refusal proof','Evidence','Affidavit']
    },
    dv: {
      hi:'Domestic Violence Act',
      steps:['Maintainability & domestic relationship','Interim protection/residence order','Notice to respondent','Mediation/settlement as per rules','Final order & compliance'],
      orders:['Protection order','Residence order','Interim maintenance/custody','Notice to Protection Officer'],
      docs:['Application & affidavit','Medical/injury proof','Chats/call records','ID proof','Witness details']
    },
    maintenance: {
      hi:'Maintenance (BNSS 144)',
      steps:['Relationship & marriage proof','Income & means enquiry','Interim maintenance','Final order & payment mechanism','Execution on default'],
      orders:['Interim maintenance','Notice to opposite party','Affidavit of income/assets','Payment by DD/RTGS','Default consequences'],
      docs:['Marriage proof','Income/ITR/salary slips','Children bills','Bank statement']
    },
    rent: {
      hi:'Rent / Eviction',
      steps:['Landlord-tenant relationship','Rent amount & arrears','Notice validity','Eviction/possession petition','Mediation & settlement'],
      orders:['Issue notice','Interim stay/possession','Evidence & rent receipts','Decree/order'],
      docs:['Rent agreement','Receipts','Notice copy','Property papers']
    },
    consumer: {
      hi:'Consumer Complaint',
      steps:['Consumer & service deficiency','Written complaint & evidence','e-Daakhil filing','Notice to opposite party','Mediation','Final order/award'],
      orders:['Admit complaint','Notice to opposite party','Mediation referral','Award compensation'],
      docs:['Invoice','Warranty','Defect proof','Chat/email','Payment proof']
    },
    mact: {
      hi:'MACT Claim',
      steps:['Accident & negligence','Age, income & dependency','Medical/disability certificate','Compensation computation','Award & disbursement'],
      orders:['Issue notice to insurer','Admit evidence','Compute compensation','Direct deposit in bank account'],
      docs:['FIR/site map','Medical records','Income proof','Insurance policy','Dependency proof']
    },
    civil: {
      hi:'Civil Suit / Recovery',
      steps:['Cause of action & jurisdiction','Limitation','Pleadings & issues','Evidence','Judgment & decree'],
      orders:['Admit plaint','Issues framing','Evidence directions','Decree'],
      docs:['Plaint','Written statement','Documents/annexures','Affidavits']
    },
    appeal: {
      hi:'Appeal / Revision',
      steps:['Maintainability & limitation','Condonation if delayed','Grounds of appeal','Stay application','Final order'],
      orders:['Admit appeal','Notice to respondent','Stay/interim relief','Hearing & judgment'],
      docs:['Judgment/order copy','Appeal memo','Delay affidavit','Stay application']
    }
  };

  window.cs7BenchRender = function(){
    var sel = document.getElementById('cs7BhType');
    var out = document.getElementById('cs7BenchOut');
    if(!sel || !out) return;
    var d = BENCH[sel.value];
    if(!d) return;
    var isEn = lc() === 'en';
    var h = '<div class="result-box"><h3>' + esc(isEn?sel.options[sel.selectedIndex].text:d.hi) + '</h3>' +
      '<div class="sub-card"><strong>' + (isEn?'Typical Steps:':'सामान्य चरण:') + '</strong><ol style="margin:5px 0 0 18px;font-size:12.8px;">' +
        d.steps.map(function(s){return '<li>'+esc(s)+'</li>';}).join('') + '</ol></div>' +
      '<div class="sub-card"><strong>' + (isEn?'Usual Orders:':'सामान्य आदेश:') + '</strong><ul style="margin:5px 0 0 18px;font-size:12.8px;">' +
        d.orders.map(function(s){return '<li>'+esc(s)+'</li>';}).join('') + '</ul></div>' +
      '<div class="sub-card"><strong>' + (isEn?'Documents to Check:':'जांचने वाले दस्तावेज़:') + '</strong><ul style="margin:5px 0 0 18px;font-size:12.8px;">' +
        d.docs.map(function(s){return '<li>'+esc(s)+'</li>';}).join('') + '</ul></div>' +
      '<p style="font-size:11.5px;color:var(--muted);">' + (isEn?'Only general procedural utility; verify with court rules.':'सिर्फ सामान्य प्रक्रिया सहायता; कोर्ट नियमों से पुष्टि करें।') + '</p>' +
    '</div>';
    out.innerHTML = h;
  };

  /* ========== 2. CAUSE LIST ========== */
  window.cs7AddCause = function(){
    var c=val('cs7CzCase'), ct=val('cs7CzCourt'), d=val('cs7CzDate'), p=val('cs7CzPurpose'), n=val('cs7CzNote');
    if(!c || !d){ toast('Case aur Date daalein'); return; }
    var arr = store('cause');
    arr.push({ id:Date.now(), caseName:c, court:ct, date:d, purpose:p, note:n });
    arr.sort(function(a,b){ return (a.date||'') < (b.date||'') ? -1 : 1; });
    setStore('cause', arr);
    ['cs7CzCase','cs7CzCourt','cs7CzDate','cs7CzPurpose','cs7CzNote'].forEach(function(id){ var e=document.getElementById(id); if(e) e.value=''; });
    toast('Added to cause list');
    cs7RenderCause();
  };
  window.cs7DelCause = function(id){
    setStore('cause', store('cause').filter(function(x){ return x.id!==id; }));
    cs7RenderCause();
  };
  window.cs7IcsCause = function(id){
    var x = store('cause').filter(function(a){ return a.id===id; })[0];
    if(x) dlIcs(x.caseName||'Hearing', x.date, (x.court||'')+'\n'+(x.purpose||'')+'\n'+(x.note||''));
  };
  function cs7RenderCause(){
    var box = document.getElementById('cs7CauseList');
    if(!box) return;
    var arr = store('cause');
    if(!arr.length){ box.innerHTML = '<div class="sub-card" style="font-size:12.5px;color:var(--muted);">No cause list item yet.</div>'; return; }
    var today = new Date(); today.setHours(0,0,0,0);
    var h = '';
    arr.forEach(function(x){
      var diff=null;
      if(x.date){ var dt=new Date(x.date); dt.setHours(0,0,0,0); diff=Math.ceil((dt-today)/86400000); }
      var cd = diff===null?'':(diff<0?' (Overdue)':diff===0?' (Today)':' ('+diff+' days)');
      h += '<div class="sub-card">' +
        '<strong>'+esc(x.caseName||'Case')+'</strong> <span style="color:var(--muted);font-size:11.5px;">'+esc(x.court||'')+'</span><br/>' +
        '<span style="font-size:12px;">📅 '+esc(x.date||'')+cd+' — '+esc(x.purpose||'')+'</span>' +
        (x.note?'<br/><span style="font-size:12px;color:var(--muted);">'+esc(x.note)+'</span>':'') +
        '<div style="margin-top:5px;">' +
          '<button class="link-btn" type="button" onclick="cs7IcsCause('+x.id+')">📅 .ics</button>' +
          '<button class="link-btn" type="button" onclick="cs7DelCause('+x.id+')">Delete</button>' +
        '</div></div>';
    });
    box.innerHTML = h;
  }

  /* ========== 3. CERTIFIED COPY ========== */
  window.cs7AddCopy = function(){
    var court=val('cs7CpCourt'), cs=val('cs7CpCase'), app=val('cs7CpApp'),
        doc=val('cs7CpDoc'), st=val('cs7CpStatus'), fee=val('cs7CpFee');
    if(!cs || !doc){ toast('Case No aur Document daalein'); return; }
    var arr = store('copywork');
    arr.unshift({ id:Date.now(), court:court, caseName:cs, applicant:app, doc:doc, status:st, fee:fee, date:todayStr() });
    setStore('copywork', arr);
    ['cs7CpCourt','cs7CpCase','cs7CpApp','cs7CpDoc','cs7CpFee'].forEach(function(id){ var e=document.getElementById(id); if(e) e.value=''; });
    toast('Copy request added');
    cs7RenderCopy();
  };
  window.cs7StatusCopy = function(id, st){
    var arr = store('copywork');
    arr.forEach(function(x){ if(x.id===id) x.status = st; });
    setStore('copywork', arr);
    cs7RenderCopy();
  };
  window.cs7DelCopy = function(id){
    setStore('copywork', store('copywork').filter(function(x){ return x.id!==id; }));
    cs7RenderCopy();
  };
  function cs7RenderCopy(){
    var box = document.getElementById('cs7CopyList');
    if(!box) return;
    var arr = store('copywork');
    if(!arr.length){ box.innerHTML = '<div class="sub-card" style="font-size:12.5px;color:var(--muted);">No copy request yet.</div>'; return; }
    var h = '';
    arr.forEach(function(x){
      h += '<div class="sub-card">' +
        '<strong>'+esc(x.caseName)+'</strong> — <span class="badge">'+esc(x.status)+'</span><br/>' +
        '<span style="font-size:12px;">'+esc(x.court||'')+' | '+esc(x.doc)+'</span>' +
        (x.fee?'<br/><span style="font-size:12px;">Fee: ₹'+esc(x.fee)+'</span>':'') +
        '<div style="margin-top:5px;">' +
          '<select onchange="c