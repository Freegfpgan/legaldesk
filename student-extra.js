(function(){
  if(window._stLoaded) return;
  window._stLoaded = true;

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
  function todayStr(){ return new Date().toLocaleDateString('en-IN'); }
  function dateISO(d){ return d.toISOString().slice(0,10); }
  var NS='ld_st_';
  function store(k){ try{ return JSON.parse(localStorage.getItem(NS+k)||'[]'); }catch(e){ return []; } }
  function setStore(k,a){ try{ localStorage.setItem(NS+k, JSON.stringify(a.slice(0,200))); }catch(e){} }
  function emptyBox(t){ return '<div class="sub-card" style="font-size:12.5px;color:var(--muted);">'+t+'</div>'; }
  function dlIcs(title,dateStr,desc){
    if(!dateStr){ toast('Date select karein'); return; }
    var d=dateStr.replace(/-/g,'');
    var ics='BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nUID:'+Date.now()+'@ld\r\nDTSTAMP:'+d+'T090000Z\r\nDTSTART;VALUE=DATE:'+d+'\r\nDTEND;VALUE=DATE:'+d+'\r\nSUMMARY:'+(title||'Event')+'\r\nDESCRIPTION:'+(desc||'').replace(/\n/g,'\\n')+'\r\nEND:VEVENT\r\nEND:VCALENDAR';
    var a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));
    a.download='legaldesk-student-reminder.ics';
    a.click();
  }

  var SUBS = [
    ['stMoot','Moot Toolkit','मूट टूलकिट'],
    ['stBrief','Case Brief','केस ब्रीफ'],
    ['stSimplifier','Judgment Simplifier','जजमेंट सिंप्लीफायर'],
    ['stBareAct','Bare Acts + Notes','बेयर एक्ट + नोट्स'],
    ['stIntern','Internship Board','इंटर्नशिप बोर्ड'],
    ['stAlerts','Competitions','प्रतियोगिताएं'],
    ['stSim','Client Bot','क्लाइंट बॉट'],
    ['stCases','Case Studies','केस स्टडीज']
  ];

  var st=document.createElement('style');
  st.innerHTML=`
    .st-timer{font-size:24px;font-weight:900;color:#38bdf8;text-align:center;padding:6px;background:#0f172a;border:1px solid #334155;border-radius:8px;margin-top:6px}
    .st-chat{max-height:300px;overflow-y:auto;background:#0f172a;border:1px solid #334155;border-radius:9px;padding:9px;margin-top:8px;display:flex;flex-direction:column;gap:6px}
    .st-msg{padding:7px 10px;border-radius:10px;font-size:13px;max-width:88%;white-space:pre-wrap;line-height:1.4}
    .st-msg.client{background:#1e293b;color:#e2e8f0;align-self:flex-start;border-left:3px solid #f59e0b}
    .st-msg.student{background:#0c4a6e;color:#e0f2fe;align-self:flex-end;border-right:3px solid #38bdf8}
    .st-msg.sys{background:rgba(34,197,94,.14);color:#bbf7d0;align-self:center;font-size:11.5px;border:1px solid #22c55e}
    .st-qa{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}
    .st-qa button{background:#1e293b;color:#bae6fd;border:1px solid #38bdf8;border-radius:99px;padding:5px 9px;font-size:11.5px;font-weight:700;cursor:pointer}
    .st-note{background:rgba(250,204,21,.1);border:1px solid #f59e0b;border-radius:8px;padding:8px 10px;font-size:12px;color:#fde68a;margin-top:8px}
    .st-badge{display:inline-block;font-size:10.5px;padding:2px 7px;border-radius:99px;background:#0369a1;color:#e0f2fe;font-weight:700;margin-right:5px}
  `;
  document.head.appendChild(st);

  function ensureTab(){
    var tabs=document.querySelector('.tabs');
    var container=document.querySelector('.container');
    if(!tabs || !container) return;

    if(!document.getElementById('studentTabBtn')){
      var b=document.createElement('button');
      b.className='tab-btn';
      b.id='studentTabBtn';
      b.setAttribute('onclick',"showTab('lawStudents', this)");
      b.innerText = lc()==='en' ? '8. Students' : '8. विधि छात्र';
      tabs.appendChild(b);
    }

    if(!document.getElementById('lawStudents')){
      var p=document.createElement('div');
      p.id='lawStudents';
      p.className='panel';
      p.innerHTML =
        '<div class="card">' +
          '<h2 id="stH">Law Students & Academia Hub</h2>' +
          '<p id="stSub" style="font-size:12px;color:var(--muted);margin-bottom:10px;">Moot toolkit, case briefs, judgment simplifier, bare acts, internships, competitions, client simulation & landmark case studies.</p>' +
          '<div class="subtabs" id="stSubtabs" style="grid-template-columns:repeat(auto-fit,minmax(108px,1fr));"></div>' +
          '<div id="stPanels"></div>' +
        '</div>';
      var footer=container.querySelector('footer');
      if(footer) container.insertBefore(p, footer);
      else container.appendChild(p);
    }

    if(!document.getElementById('stSubtabs').children.length){
      SUBS.forEach(function(s,i){
        var b=document.createElement('button');
        b.type='button';
        b.className='sub-btn'+(i===0?' active':'');
        b.id='stBtn_'+s[0];
        b.innerText = lc()==='en' ? s[1] : s[2];
        b.setAttribute('onclick',"stShow('"+s[0]+"', this)");
        document.getElementById('stSubtabs').appendChild(b);
      });
    }
    if(!document.getElementById('stPanels').children.length) buildPanels();
    syncLabels();
  }

  function buildPanels(){
    var wrap=document.getElementById('stPanels');
    if(!wrap || wrap.children.length) return;

    wrap.innerHTML =
      // 1. Moot Court Toolkit
      '<div id="stMoot" class="subpanel active">' +
        '<h3>Moot Court Toolkit</h3>' +
        '<div class="grid2">' +
          '<div><label>Moot Problem / Title</label><input id="stMtTitle" placeholder="Problem title" /></div>' +
          '<div><label>Side</label><select id="stMtSide"><option value="Petitioner">Petitioner / Appellant</option><option value="Respondent">Respondent</option></select></div>' +
        '</div>' +
        '<div class="grid2">' +
          '<div><label>Forum / Court</label><input id="stMtForum" placeholder="e.g. Supreme Court / HC" /></div>' +
          '<div><label>Speaking Time (mins)</label><input type="number" id="stMtTime" value="10" /></div>' +
        '</div>' +
        '<label>Key Issues / Grounds</label><textarea id="stMtIssues" rows="2" placeholder="Issue 1... Issue 2..."></textarea>' +
        '<label>Authorities / Citations</label><textarea id="stMtAuth" rows="2" placeholder="Case citations, statutes, articles..."></textarea>' +
        '<label>Oral Notes / Prayer</label><textarea id="stMtNotes" rows="2" placeholder="Opening, roadmap, prayer..."></textarea>' +
        '<button class="action" type="button" onclick="stMootSave()">💾 Save Moot Project</button>' +
        '<button class="action green" type="button" onclick="stMootGen()">📄 Generate Memorial Outline & Brief</button>' +
        '<div id="stMtOut" class="draft-output" style="display:none;"></div>' +
        '<div class="st-qa">' +
          '<button type="button" onclick="stTimerStart()">▶ Start Timer</button>' +
          '<button type="button" onclick="stTimerStop()">⏸ Stop</button>' +
          '<button type="button" onclick="stTimerReset()">↺ Reset</button>' +
        '</div>' +
        '<div class="st-timer" id="stTimer">00:00</div>' +
        '<div id="stMtList" style="margin-top:8px;"></div>' +
        '<div class="sub-card"><strong>Memorial Structure (Reference):</strong>' +
          '<ol style="font-size:12.5px;margin:5px 0 0 18px;">' +
            '<li>Cover Page & Court Details</li><li>Index</li><li>Statement of Jurisdiction</li>' +
            '<li>Statement of Facts</li><li>Issues Raised</li><li>Summary of Arguments</li>' +
            '<li>Arguments Advanced</li><li>Prayer</li><li>Authorities / Bibliography</li>' +
          '</ol>' +
        '</div>' +
      '</div>' +

      // 2. Case Brief Generator
      '<div id="stBrief" class="subpanel">' +
        '<h3>Case Brief Generator (IRAC / FIRAC)</h3>' +
        '<div class="grid2">' +
          '<div><label>Case Name</label><input id="stBrName" placeholder="X v. Y" /></div>' +
          '<div><label>Citation</label><input id="stBrCit" placeholder="(2024) 1 SCC 1" /></div>' +
        '</div>' +
        '<div class="grid2">' +
          '<div><label>Court & Year</label><input id="stBrCourt" placeholder="Supreme Court, 2024" /></div>' +
          '<div><label>Bench / Judge(s)</label><input id="stBrBench" placeholder="Optional" /></div>' +
        '</div>' +
        '<label>Procedural History</label><input id="stBrHist" placeholder="Lower court / appeal history" />' +
        '<label>Facts</label><textarea id="stBrFacts" rows="2" placeholder="Material facts..."></textarea>' +
        '<label>Issue(s)</label><textarea id="stBrIssue" rows="2" placeholder="Legal questions..."></textarea>' +
        '<label>Rule / Provisions</label><textarea id="stBrRule" rows="2" placeholder="Sections, precedents, tests..."></textarea>' +
        '<label>Analysis / Ratio</label><textarea id="stBrAna" rows="2" placeholder="Court reasoning, application..."></textarea>' +
        '<label>Conclusion / Holding</label><textarea id="stBrCon" rows="2" placeholder="Final decision / principle..."></textarea>' +
        '<button class="action" type="button" onclick="stBriefGen()">Generate Case Brief</button>' +
        '<div id="stBrOut" class="draft-output" style="display:none;"></div>' +
        '<div id="stBrBtns" style="display:none;margin-top:6px;">' +
          '<button class="action green" type="button" onclick="stBriefCopy()">📋 Copy</button>' +
          '<button class="action" type="button" onclick="stBriefSave()">💾 Diary</button>' +
          '<button class="action gray" type="button" onclick="window.print()">🖨️ Print</button>' +
        '</div>' +
      '</div>' +

      // 3. Judgment Simplifier
      '<div id="stSimplifier" class="subpanel">' +
        '<h3>Judgment / Order Simplifier</h3>' +
        '<p style="font-size:12px;color:var(--muted);">Judgment/order text paste karein — tool heuristic se outcome, directions, sections aur key lines extract karega.</p>' +
        '<label>Paste Judgment / Order Text</label>' +
        '<textarea id="stSimTxt" rows="5" placeholder="Paste full/partial judgment text here..."></textarea>' +
        '<button class="action" type="button" onclick="stSimplify()">⚡ Simplify / Extract Key Points</button>' +
        '<div id="stSimOut" style="margin-top:8px;"></div>' +
        '<div class="st-note">Auto-extraction approximate hai; final reading ke liye original judgment/citation verify karein.</div>' +
      '</div>' +

      // 4. Bare Acts + Annotations
      '<div id="stBareAct" class="subpanel">' +
        '<h3>Bare Acts Searchable + Personal Annotations</h3>' +
        '<div class="grid2">' +
          '<div><label>Search Act / Section / Keyword</label><input id="stBaSearch" placeholder="e.g. 21, 138, BNSS, bail" oninput="stRenderBareActs()" /></div>' +
          '<div><label>Filter Act</label><select id="stBaAct" onchange="stRenderBareActs()">' +
            '<option value="all">All Acts</option>' +
            '<option value="Constitution">Constitution</option>' +
            '<option value="BNS">BNS 2023</option>' +
            '<option value="BNSS">BNSS 2023</option>' +
            '<option value="BSA">BSA 2023</option>' +
            '<option value="NI Act">NI Act</option>' +
            '<option value="Consumer">Consumer Act</option>' +
            '<option value="RTI">RTI Act</option>' +
            '<option value="Contract">Contract Act</option>' +
          '</select></div>' +
        '</div>' +
        '<div id="stBaList" style="margin-top:8px;"></div>' +
        '<hr style="border-color:var(--border);margin:12px 0;" />' +
        '<h3>Add Custom Section / Note</h3>' +
        '<div class="grid2">' +
          '<div><label>Act</label><input id="stBaAddAct" placeholder="e.g. IPC / MV Act" /></div>' +
          '<div><label>Section</label><input id="stBaAddSec" placeholder="e.g. Sec 166" /></div>' +
        '</div>' +
        '<label>Summary / Note</label><textarea id="stBaAddNote" rows="2" placeholder="Key rule / explanation..."></textarea>' +
        '<button class="action" type="button" onclick="stAddBareAct()">➕ Add Custom Entry</button>' +
      '</div>' +

      // 5. Internship Board
      '<div id="stIntern" class="subpanel">' +
        '<h3>Internship / Clerkship Board</h3>' +
        '<div class="sub-card"><strong>Official / Reliable Portals:</strong><div class="row" style="margin-top:5px;">' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://main.sci.gov.in/">Supreme Court ↗</a>' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://nalsa.gov.in">NALSA ↗</a>' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://www.barcouncilofindia.org/">BCI ↗</a>' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://www.lawctopus.com/">Lawctopus ↗</a>' +
        '</div><div style="font-size:11.5px;color:var(--muted);margin-top:5px;">Apne HC/District Court/DLSA website par Law Clerk/Research Assistant notifications check karein.</div></div>' +
        '<div class="grid2">' +
          '<div><label>Organization / Judge / Firm</label><input id="stInOrg" placeholder="e.g. HC Law Clerk / DLSA" /></div>' +
          '<div><label>Role / Type</label><select id="stInType"><option value="Judge/Court">Judge / Court Clerkship</option><option value="Advocate">Advocate Chamber</option><option value="Firm">Law Firm</option><option value="NGO/DLSA">NGO / DLSA</option><option value="Research">Research / Policy</option></select></div>' +
        '</div>' +
        '<div class="grid2">' +
          '<div><label>Location / Mode</label><input id="stInLoc" placeholder="City / Online / Hybrid" /></div>' +
          '<div><label>Deadline</label><input type="date" id="stInDead" /></div>' +
        '</div>' +
        '<div class="grid2">' +
          '<div><label>Status</label><select id="stInStat"><option>Interested</option><option>Applied</option><option>Interview</option><option>Offer</option><option>Rejected</option></select></div>' +
          '<div><label>Link / Contact</label><input id="stInLink" placeholder="URL / Email" /></div>' +
        '</div>' +
        '<label>Notes</label><input id="stInNote" placeholder="Requirements, stipend, referral..." />' +
        '<button class="action" type="button" onclick="stAddIntern()">➕ Add to Board</button>' +
        '<div id="stInList" style="margin-top:8px;"></div>' +
      '</div>' +

      // 6. Competitions & Scholarships
      '<div id="stAlerts" class="subpanel">' +
        '<h3>Competition / Scholarship Alerts</h3>' +
        '<div class="sub-card"><strong>Official / Useful Portals:</strong><div class="row" style="margin-top:5px;">' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://scholarships.gov.in/">NSP Scholarships ↗</a>' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://www.barcouncilofindia.org/">BCI Events ↗</a>' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://www.mootcourt.in/">MootCourt.in ↗</a>' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://www.lawctopus.com/">Lawctopus ↗</a>' +
        '</div></div>' +
        '<div class="grid2">' +
          '<div><label>Title</label><input id="stAlTitle" placeholder="Moot / Essay / Scholarship" /></div>' +
          '<div><label>Type</label><select id="stAlType"><option>Moot Court</option><option>Memorial</option><option>Essay / Debate</option><option>Scholarship</option><option>Fellowship</option><option>Other</option></select></div>' +
        '</div>' +
        '<div class="grid2">' +
          '<div><label>Organizer</label><input id="stAlOrg" placeholder="College / University / Body" /></div>' +
          '<div><label>Deadline</label><input type="date" id="stAlDead" /></div>' +
        '</div>' +
        '<div class="grid2">' +
          '<div><label>Prize / Amount</label><input id="stAlPrize" placeholder="e.g. ₹50,000 / Certificate" /></div>' +
          '<div><label>Status</label><select id="stAlStat"><option>Saved</option><option>Registered</option><option>Submitted</option><option>Result</option></select></div>' +
        '</div>' +
        '<label>Link / Notes</label><input id="stAlNote" placeholder="URL / Eligibility / Notes" />' +
        '<button class="action" type="button" onclick="stAddAlert()">➕ Add Alert</button>' +
        '<div id="stAlList" style="margin-top:8px;"></div>' +
      '</div>' +

      // 7. Client Simulation Bot
      '<div id="stSim" class="subpanel">' +
        '<h3>Client Simulation Bot (Practice Interview)</h3>' +
        '<label>Select Scenario</label>' +
        '<select id="stSimScen" onchange="stSimReset()">' +
          '<option value="rent">Landlord / Security Deposit</option>' +
          '<option value="cheque">Cheque Bounce / Money Recovery</option>' +
          '<option value="job">Unpaid Salary / Termination</option>' +
          '<option value="cyber">Online Fraud</option>' +
          '<option value="family">Maintenance / Family Dispute</option>' +
        '</select>' +
        '<div class="st-chat" id="stSimChat"></div>' +
        '<div class="st-qa" id="stSimQuick"></div>' +
        '<div class="row" style="margin-top:6px;">' +
          '<input id="stSimInput" placeholder="Type your question / advice..." />' +
          '<button class="action" type="button" onclick="stSimSend()">Send</button>' +
        '</div>' +
        '<div class="row" style="margin-top:6px;">' +
          '<button class="action green" type="button" onclick="stSimEval()">📊 End & Evaluate</button>' +
          '<button class="action gray" type="button" onclick="stSimReset()">🔄 Reset Scenario</button>' +
        '</div>' +
        '<div id="stSimOut" style="margin-top:8px;"></div>' +
      '</div>' +

      // 8. Real Judgment Case Studies
      '<div id="stCases" class="subpanel">' +
        '<h3>Real Judgment Case Studies (Landmark)</h3>' +
        '<input id="stCsSearch" placeholder="Search case / topic / court..." oninput="stRenderCases()" style="margin-bottom:8px;" />' +
        '<div id="stCsList"></div>' +
        '<hr style="border-color:var(--border);margin:12px 0;" />' +
        '<h3>Add Your Own Case Study</h3>' +
        '<div class="grid2">' +
          '<div><label>Case Name</label><input id="stCsAddName" placeholder="X v. Y" /></div>' +
          '<div><label>Year / Court</label><input id="stCsAddYear" placeholder="e.g. SC 2020" /></div>' +
        '</div>' +
        '<label>Issue / Facts</label><textarea id="stCsAddIssue" rows="2"></textarea>' +
        '<label>Held / Significance</label><textarea id="stCsAddHeld" rows="2"></textarea>' +
        '<button class="action" type="button" onclick="stAddCaseStudy()">➕ Add Case Study</button>' +
      '</div>';

    stRenderBareActs();
    stRenderInterns();
    stRenderAlerts();
    stRenderCases();
    stRenderMootList();
    stSimReset();
  }

  window.stShow=function(id,btn){
    var wrap=document.getElementById('lawStudents');
    if(!wrap) return;
    wrap.querySelectorAll('.subpanel').forEach(function(p){ p.classList.remove('active'); });
    wrap.querySelectorAll('.sub-btn').forEach(function(b){ b.classList.remove('active'); });
    var t=document.getElementById(id); if(t) t.classList.add('active');
    if(btn) btn.classList.add('active');
  };

  /* ========== 1. MOOT ========== */
  var timerInt=null, timerSecs=0;
  window.stTimerStart=function(){
    if(timerInt) return;
    var target = (pars