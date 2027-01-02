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
    var target = (parseInt(val('stMtTime')||'10',10) || 10) * 60;
    if(timerSecs <= 0) timerSecs = target;
    timerInt = setInterval(function(){
      if(timerSecs > 0) timerSecs--;
      var m=Math.floor(timerSecs/60), s=timerSecs%60;
      var el=document.getElementById('stTimer');
      if(el) el.innerText = String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
      if(timerSecs <= 0){ clearInterval(timerInt); timerInt=null; toast('Time up!'); }
    }, 1000);
  };
  window.stTimerStop=function(){ if(timerInt){ clearInterval(timerInt); timerInt=null; } };
  window.stTimerReset=function(){ stTimerStop(); timerSecs=0; var el=document.getElementById('stTimer'); if(el) el.innerText='00:00'; };

  window.stMootSave=function(){
    var t=val('stMtTitle'); if(!t){ toast('Moot title daalein'); return; }
    var arr=store('moot');
    arr.unshift({
      id:Date.now(), title:t, side:val('stMtSide'), forum:val('stMtForum'),
      time:val('stMtTime'), issues:val('stMtIssues'), auth:val('stMtAuth'), notes:val('stMtNotes'), date:todayStr()
    });
    setStore('moot', arr);
    toast('Moot project saved');
    stRenderMootList();
    stMootGen();
  };
  window.stMootDel=function(id){
    setStore('moot', store('moot').filter(function(x){ return x.id!==id; }));
    stRenderMootList();
  };
  window.stRenderMootList=function(){
    var box=document.getElementById('stMtList'); if(!box) return;
    var arr=store('moot');
    if(!arr.length){ box.innerHTML=emptyBox('No moot project saved yet.'); return; }
    box.innerHTML = arr.slice(0,5).map(function(x){
      return '<div class="sub-card"><strong>'+esc(x.title)+'</strong> ('+esc(x.side)+') — '+esc(x.forum||'')+'<div style="margin-top:4px;"><button class="link-btn" type="button" onclick="stMootDel('+x.id+')">Delete</button></div></div>';
    }).join('');
  };
  window.stMootGen=function(){
    var title=val('stMtTitle')||'[Moot Problem]';
    var side=val('stMtSide')||'Petitioner';
    var forum=val('stMtForum')||'[Court]';
    var issues=val('stMtIssues')||'[Issues]';
    var auth=val('stMtAuth')||'[Authorities]';
    var notes=val('stMtNotes')||'[Oral notes]';
    var txt='MOOT COURT BRIEF — '+side.toUpperCase()+'\nTitle: '+title+'\nForum: '+forum+'\nDate: '+todayStr()+
      '\n\n1. Statement of Jurisdiction:\nThe '+side+' has approached this Hon\'ble '+forum+' under applicable provisions.\n'+
      '\n2. Issues Raised:\n'+issues+
      '\n\n3. Summary of Arguments & Authorities:\n'+auth+
      '\n\n4. Oral Advocacy Notes:\n'+notes+
      '\n\n5. Prayer:\nIn light of the facts and law, kindly grant relief in favour of the '+side+' in the interest of justice.\n'+
      '\nMemorial Checklist: Cover, Index, Jurisdiction, Facts, Issues, Summary, Arguments, Prayer, Bibliography.';
    window._stMtTxt=txt;
    var out=document.getElementById('stMtOut');
    if(out){ out.innerText=txt; out.style.display='block'; }
  };

  /* ========== 2. CASE BRIEF ========== */
  window.stBriefGen=function(){
    var name=val('stBrName')||'[Case Name]';
    var cit=val('stBrCit')||'[Citation]';
    var court=val('stBrCourt')||'[Court/Year]';
    var bench=val('stBrBench')||'—';
    var hist=val('stBrHist')||'—';
    var f=val('stBrFacts')||'[Facts]';
    var i=val('stBrIssue')||'[Issue]';
    var r=val('stBrRule')||'[Rule]';
    var a=val('stBrAna')||'[Analysis]';
    var c=val('stBrCon')||'[Conclusion]';
    var txt='CASE BRIEF (FIRAC / IRAC)\n\nCase: '+name+'\nCitation: '+cit+'\nCourt/Year: '+court+'\nBench: '+bench+
      '\nProcedural History: '+hist+
      '\n\nF — Facts:\n'+f+
      '\n\nI — Issue(s):\n'+i+
      '\n\nR — Rule / Provisions:\n'+r+
      '\n\nA — Analysis / Ratio:\n'+a+
      '\n\nC — Conclusion / Holding:\n'+c+
      '\n\nPrepared via LegalDesk India on '+todayStr();
    window._stBrTxt=txt;
    var out=document.getElementById('stBrOut'); out.innerText=txt; out.style.display='block';
    document.getElementById('stBrBtns').style.display='block';
  };
  window.stBriefCopy=function(){ if(window._stBrTxt) copySafe(window._stBrTxt,'Case brief copied!'); };
  window.stBriefSave=function(){ if(window._stBrTxt) saveDiary(window._stBrTxt); };

  /* ========== 3. JUDGMENT SIMPLIFIER ========== */
  window.stSimplify=function(){
    var raw=val('stSimTxt');
    var out=document.getElementById('stSimOut');
    if(!out) return;
    if(raw.length < 40){ out.innerHTML='<div class="st-note">Kam se kam 40 characters ka judgment text paste karein.</div>'; return; }

    var text=raw.replace(/\s+/g,' ').trim();
    var sentences=text.split(/(?<=[.!?])\s+/);
    var outcome='Not clearly detected — verify operative portion.';
    var outcomeRegex=/(appeal is (allowed|dismissed)|petition is (allowed|dismissed)|bail (is )?(granted|refused|rejected)|acquitted|convicted|quashed|set aside|upheld)/i;
    for(var k=0;k<sentences.length;k++){
      if(outcomeRegex.test(sentences[k])){ outcome = sentences[k].slice(0,220); break; }
    }

    var sections=[];
    var secRegex=/\b(Section|Sec\.?|Article|Art\.?)\s*\d+[A-Za-z()0-9\/\-]*/gi;
    var m; while((m=secRegex.exec(text))!==null){ if(sections.indexOf(m[0])===-1) sections.push(m[0]); if(sections.length>=8) break; }

    var keyLines=[];
    var keyRegex=/(held|ratio|in the result|accordingly|directed|liable to pay|award|compensation|costs|sentenced|imprisonment|fine)/i;
    for(var j=0;j<sentences.length && keyLines.length<6;j++){
      if(keyRegex.test(sentences[j])) keyLines.push(sentences[j].slice(0,240));
    }

    var h='<div class="result-box"><h3>Simplified Key Points</h3>' +
      '<p><strong>Approx Length:</strong> '+text.length+' chars • '+sentences.length+' sentences</p>' +
      '<div class="sub-card"><strong>Detected Outcome:</strong><br/>'+esc(outcome)+'</div>' +
      '<div class="sub-card"><strong>Important Sections / Articles:</strong><br/>'+ (sections.length ? sections.map(function(s){return '<span class="st-badge">'+esc(s)+'</span>';}).join('') : 'None detected') +'</div>' +
      '<div class="sub-card"><strong>Key Directions / Reasoning Lines:</strong><ul style="margin:5px 0 0 18px;font-size:12.5px;">' +
        (keyLines.length ? keyLines.map(function(x){return '<li>'+esc(x)+'</li>';}).join('') : '<li>No standard keywords found; read manually.</li>') +
      '</ul></div>' +
      '<button class="action green" type="button" onclick="stSimCopy()">📋 Copy Summary</button>' +
      '<button class="action" type="button" onclick="stSimDiary()">💾 Save to Diary</button>' +
    '</div>';
    window._stSimTxt = 'JUDGMENT SIMPLIFIED SUMMARY\nDate: '+todayStr()+'\nOutcome: '+outcome+'\nSections: '+sections.join(', ')+'\nKey points:\n- '+keyLines.join('\n- ');
    out.innerHTML=h;
  };
  window.stSimCopy=function(){ if(window._stSimTxt) copySafe(window._stSimTxt,'Summary copied!'); };
  window.stSimDiary=function(){ if(window._stSimTxt) saveDiary(window._stSimTxt); };

  /* ========== 4. BARE ACTS + ANNOTATIONS ========== */
  var BARE_ACTS = [
    {act:'Constitution', sec:'Art 14', title:'Equality before law', text:'State shall not deny to any person equality before the law or equal protection of laws.'},
    {act:'Constitution', sec:'Art 19', title:'Freedom of speech etc.', text:'Guarantees six freedoms subject to reasonable restrictions.'},
    {act:'Constitution', sec:'Art 21', title:'Life & personal liberty', text:'No person deprived of life/personal liberty except according to procedure established by law.'},
    {act:'Constitution', sec:'Art 21A', title:'Right to Education', text:'Free and compulsory education for children 6-14 years.'},
    {act:'Constitution', sec:'Art 22', title:'Protection against arrest', text:'Grounds of arrest, right to counsel, production before Magistrate within 24 hrs.'},
    {act:'Constitution', sec:'Art 32', title:'Writ jurisdiction (SC)', text:'Right to move Supreme Court for enforcement of fundamental rights.'},
    {act:'Constitution', sec:'Art 226', title:'Writ jurisdiction (HC)', text:'High Court power to issue writs for fundamental rights and other purposes.'},
    {act:'BNS', sec:'Sec 103', title:'Punishment for murder', text:'Corresponds to IPC 302; death or life imprisonment and fine.'},
    {act:'BNS', sec:'Sec 318', title:'Cheating', text:'Corresponds to IPC 420/415; dishonest inducement and cheating.'},
    {act:'BNS', sec:'Sec 85', title:'Cruelty by husband/relatives', text:'Corresponds to IPC 498A.'},
    {act:'BNSS', sec:'Sec 173', title:'FIR / Zero FIR', text:'Information relating to cognizable offence; Zero FIR possible at any police station.'},
    {act:'BNSS', sec:'Sec 175(3)', title:'Magistrate order for investigation', text:'Application to Magistrate if FIR not registered.'},
    {act:'BNSS', sec:'Sec 144', title:'Maintenance', text:'Maintenance for wife, children and parents.'},
    {act:'BNSS', sec:'Sec 480/482/483', title:'Bail / Anticipatory Bail', text:'Bail provisions corresponding to CrPC bail regime.'},
    {act:'BSA', sec:'Sec 63', title:'Electronic evidence', text:'Admissibility/certification of electronic records (corresponds to IEA 65B).'},
    {act:'NI Act', sec:'Sec 138', title:'Cheque bounce', text:'Dishonour of cheque for insufficiency of funds; 30+15+30 day timeline.'},
    {act:'NI Act', sec:'Sec 139', title:'Presumption in favour of holder', text:'Presumption that cheque was received for discharge of debt/liability.'},
    {act:'Consumer', sec:'Sec 2(7)', title:'Consumer definition', text:'Person who avails services/buys goods for consideration excluding commercial purpose.'},
    {act:'RTI', sec:'Sec 6', title:'Request for information', text:'Application to PIO with fee; 30-day response timeline.'},
    {act:'RTI', sec:'Sec 19', title:'Appeals', text:'First appeal to appellate authority; second appeal to Information Commission.'},
    {act:'Contract', sec:'Sec 10', title:'Valid contract essentials', text:'Agreement + free consent + competent parties + lawful consideration/object.'},
    {act:'Contract', sec:'Sec 56', title:'Agreement to do impossible act', text:'Agreement void if act impossible or becomes impossible after contract.'}
  ];

  window.stRenderBareActs=function(){
    var box=document.getElementById('stBaList'); if(!box) return;
    var q=(val('stBaSearch')||'').toLowerCase();
    var act=val('stBaAct')||'all';
    var notes=store('ba_notes');
    var customs=store('ba_custom');
    var all=BARE_ACTS.concat(customs);
    var list=all.filter(function(x){
      if(act!=='all' && x.act!==act) return false;
      if(!q) return true;
      return (x.act+' '+x.sec+' '+x.title+' '+x.text).toLowerCase().indexOf(q)!==-1;
    });
    if(!list.length){ box.innerHTML=emptyBox('No section found.'); return; }
    var h='';
    list.forEach(function(x,i){
      var key=x.act+'|'+x.sec;
      var note='';
      notes.forEach(function(n){ if(n.key===key) note=n.text; });
      h += '<div class="sub-card">' +
        '<div><span class="st-badge">'+esc(x.act)+'</span> <strong>'+esc(x.sec)+' — '+esc(x.title)+'</strong></div>' +
        '<div style="font-size:12.5px;color:#cbd5e1;margin-top:4px;">'+esc(x.text)+'</div>' +
        '<label style="margin-top:6px;">My Annotation</label>' +
        '<textarea rows="1" data-bakey="'+esc(key)+'" class="st-ba-note" placeholder="Apna note likhein...">'+esc(note)+'</textarea>' +
        '<button class="link-btn" type="button" onclick="stSaveBaNote(this)">💾 Save Note</button>' +
      '</div>';
    });
    box.innerHTML=h;
  };
  window.stSaveBaNote=function(btn){
    var ta=btn.previousElementSibling;
    if(!ta) return;
    var key=ta.getAttribute('data-bakey');
    var notes=store('ba_notes').filter(function(n){ return n.key!==key; });
    if(ta.value.trim()) notes.push({key:key, text:ta.value.trim()});
    setStore('ba_notes', notes);
    toast('Annotation saved');
  };
  window.stAddBareAct=function(){
    var act=val('stBaAddAct'), sec=val('stBaAddSec'), txt=val('stBaAddNote');
    if(!act || !sec || !txt){ toast('Act, Section aur Note daalein'); return; }
    var arr=store('ba_custom');
    arr.unshift({act:act, sec:sec, title:'Custom Note', text:txt});
    setStore('ba_custom', arr);
    ['stBaAddAct','stBaAddSec','stBaAddNote'].forEach(function(id){var e=document.getElementById(id); if(e) e.value='';});
    toast('Added');
    stRenderBareActs();
  };
  
  /* ========== 5. INTERNSHIP BOARD ========== */
  window.stAddIntern=function(){
    var org=val('stInOrg'), type=val('stInType'), loc=val('stInLoc'), dead=val('stInDead'),
        stat=val('stInStat'), link=val('stInLink'), note=val('stInNote');
    if(!org){ toast('Organization likhein'); return; }
    var arr=store('intern');
    arr.unshift({id:Date.now(), org:org, type:type, loc:loc, dead:dead, stat:stat, link:link, note:note});
    setStore('intern', arr);
    ['stInOrg','stInLoc','stInDead','stInLink','stInNote'].forEach(function(id){var e=document.getElementById(id); if(e) e.value='';});
    toast('Added to board');
    stRenderInterns();
  };
  window.stDelIntern=function(id){
    setStore('intern', store('intern').filter(function(x){ return x.id!==id; }));
    stRenderInterns();
  };
  window.stIcsIntern=function(id){
    var x=store('intern').filter(function(a){ return a.id===id; })[0];
    if(x) dlIcs('Deadline: '+x.org, x.dead, x.type+' • '+x.loc);
  };
  window.stRenderInterns=function(){
    var box=document.getElementById('stInList'); if(!box) return;
    var arr=store('intern');
    if(!arr.length){ box.innerHTML=emptyBox('No internship/clerkship entry yet.'); return; }
    var today=new Date(); today.setHours(0,0,0,0);
    var h='';
    arr.forEach(function(x){
      var cd='';
      if(x.dead){ var d=new Date(x.dead); d.setHours(0,0,0,0); var diff=Math.ceil((d-today)/86400000); cd = diff<0?' (Expired)':diff===0?' (Today)':' ('+diff+'d left)'; }
      h += '<div class="sub-card">' +
        '<strong>'+esc(x.org)+'</strong> <span class="badge">'+esc(x.stat)+'</span><br/>' +
        '<span style="font-size:12px;">'+esc(x.type)+' | '+esc(x.loc||'')+' | Deadline: '+esc(x.dead||'—')+cd+'</span>' +
        (x.link?'<br/><span style="font-size:12px;color:#7dd3fc;">'+esc(x.link)+'</span>':'') +
        (x.note?'<br/><span style="font-size:12px;color:var(--muted);">'+esc(x.note)+'</span>':'') +
        '<div style="margin-top:5px;">' +
          (x.dead?'<button class="link-btn" type="button" onclick="stIcsIntern('+x.id+')">📅 .ics</button>':'') +
          '<button class="link-btn" type="button" onclick="stDelIntern('+x.id+')">Delete</button>' +
        '</div></div>';
    });
    box.innerHTML=h;
  };

  /* ========== 6. COMPETITIONS / SCHOLARSHIPS ========== */
  window.stAddAlert=function(){
    var t=val('stAlTitle'), ty=val('stAlType'), org=val('stAlOrg'), dead=val('stAlDead'),
        prize=val('stAlPrize'), stat=val('stAlStat'), note=val('stAlNote');
    if(!t){ toast('Title likhein'); return; }
    var arr=store('alerts');
    arr.unshift({id:Date.now(), title:t, type:ty, org:org, dead:dead, prize:prize, stat:stat, note:note});
    setStore('alerts', arr);
    ['stAlTitle','stAlOrg','stAlDead','stAlPrize','stAlNote'].forEach(function(id){var e=document.getElementById(id); if(e) e.value='';});
    toast('Alert saved');
    stRenderAlerts();
  };
  window.stDelAlert=function(id){
    setStore('alerts', store('alerts').filter(function(x){ return x.id!==id; }));
    stRenderAlerts();
  };
  window.stIcsAlert=function(id){
    var x=store('alerts').filter(function(a){ return a.id===id; })[0];
    if(x) dlIcs('Deadline: '+x.title, x.dead, x.type+' • '+(x.org||''));
  };
  window.stRenderAlerts=function(){
    var box=document.getElementById('stAlList'); if(!box) return;
    var arr=store('alerts');
    if(!arr.length){ box.innerHTML=emptyBox('No competition/scholarship saved yet.'); return; }
    var today=new Date(); today.setHours(0,0,0,0);
    var h='';
    arr.forEach(function(x){
      var cd='';
      if(x.dead){ var d=new Date(x.dead); d.setHours(0,0,0,0); var diff=Math.ceil((d-today)/86400000); cd = diff<0?' (Expired)':diff===0?' (Today)':' ('+diff+'d left)'; }
      h += '<div class="sub-card">' +
        '<strong>'+esc(x.title)+'</strong> <span class="badge">'+esc(x.type)+'</span> <span class="badge">'+esc(x.stat)+'</span><br/>' +
        '<span style="font-size:12px;">'+esc(x.org||'')+' | Deadline: '+esc(x.dead||'—')+cd+' | Prize: '+esc(x.prize||'—')+'</span>' +
        (x.note?'<br/><span style="font-size:12px;color:var(--muted);">'+esc(x.note)+'</span>':'') +
        '<div style="margin-top:5px;">' +
          (x.dead?'<button class="link-btn" type="button" onclick="stIcsAlert('+x.id+')">📅 .ics</button>':'') +
          '<button class="link-btn" type="button" onclick="stDelAlert('+x.id+')">Delete</button>' +
        '</div></div>';
    });
    box.innerHTML=h;
  };

  /* ========== 7. CLIENT SIMULATION BOT ========== */
  var SCENARIOS = {
    rent: {
      name:'Landlord / Security Deposit',
      start:"Hello, main tenant hoon. Landlord ne mera ₹50,000 security deposit wapas nahi kar raha. Main kya karu?",
      facts:{amount:"₹50,000", timeline:"Vacate kiye 2 mahine ho gaye", proof:"Rent agreement, bank transfer proof, WhatsApp chats", notice:"Written notice nahi bheja"},
      asked:{},
      eval:['Did you ask about written rent agreement?','Did you ask how much deposit & when vacated?','Did you ask whether written notice was sent?','Did you advise sending registered notice before suit?','Did you check proof of bank transfer?']
    },
    cheque: {
      name:'Cheque Bounce / Money Recovery',
      start:"Mera ₹75,000 ka cheque bounce ho gaya. Bank ne return memo bhej diya hai. Ab kya karu?",
      facts:{amount:"₹75,000", timeline:"Memo aaye 20 din ho gaye", proof:"Original cheque, return memo", notice:"Abhi tak notice nahi bheja"},
      asked:{},
      eval:['Did you ask amount & date of memo?','Did you mention 30-day notice deadline?','Did you mention 15-day payment window & next 30-day complaint?','Did you ask for original cheque & return memo?','Did you explain Sec 138 NI Act & jurisdiction?']
    },
    job: {
      name:'Unpaid Salary / Termination',
      start:"Sir, meri company ne 2 mahine se salary nahi di aur aaj bina notice terminate kar diya. Kya karu?",
      facts:{amount:"2 mahine ki salary", timeline:"1 saal se job kar raha tha", proof:"Appointment letter, salary slips, WhatsApp", notice:"HR ko email bhej chuka hoon, reply nahi"},
      asked:{},
      eval:['Did you ask for appointment letter & salary slips?','Did you ask how many months dues?','Did you advise written reminder to employer?','Did you mention Labour Commissioner / Shram Suvidha?','Did you ask about PF/ESI and wrongful termination?']
    },
    cyber: {
      name:'Online Fraud',
      start:"Mere bank account se ₹30,000 UPI se kat gaye fraudster ke account me. Main bahut pareshan hoon.",
      facts:{amount:"₹30,000", timeline:"2 ghante pehle hua", proof:"Bank SMS, UTR, screenshots", notice:"1930 par call nahi kiya"},
      asked:{},
      eval:['Did you advise calling 1930 immediately (golden hour)?','Did you ask for UTR/transaction ID?','Did you advise bank freeze/chargeback request?','Did you mention cybercrime.gov.in and Zero FIR?','Did you warn not to share OTP/PIN again?']
    },
    family: {
      name:'Maintenance / Family Dispute',
      start:"Mere pati mujhe aur 2 bachchon ko koi kharcha nahi de rahe. Main ghar par rehti hoon, income ka koi support nahi.",
      facts:{children:"2 children (6 and 9 years)", income:"Husband salaried, approx ₹50k/month", proof:"Marriage certificate, school bills", notice:"Repeated requests, no payment"},
      asked:{},
      eval:['Did you ask about marriage proof & children?','Did you ask about opposite party income?','Did you mention BNSS Sec 144 / Family Court?','Did you advise interim maintenance application?','Did you mention DLSA / free legal aid 15100?']
    }
  };

  var simState = { key:'rent', asked:{}, log:[] };

  window.stSimReset=function(){
    var sel=document.getElementById('stSimScen');
    var key = sel ? sel.value : 'rent';
    var sc = SCENARIOS[key] || SCENARIOS.rent;
    simState = { key:key, asked:{}, log:[] };
    sc.asked = {};
    var chat=document.getElementById('stSimChat');
    if(!chat) return;
    chat.innerHTML='';
    addSimMsg('client', sc.start);
    var out=document.getElementById('stSimOut'); if(out) out.innerHTML='';
    renderSimQuick();
  };

  function addSimMsg(who, text){
    var chat=document.getElementById('stSimChat'); if(!chat) return;
    var d=document.createElement('div');
    d.className='st-msg '+who;
    d.innerText=text;
    chat.appendChild(d);
    chat.scrollTop=chat.scrollHeight;
  }

  function renderSimQuick(){
    var q=document.getElementById('stSimQuick'); if(!q) return;
    var quickByScen = {
      rent:['Agreement kahan hai?','Kab vacate kiya tha?','Kya written notice bheja?','Bank proof hai?','Advocate se consult kar liya?'],
      cheque:['Cheque kitne ka tha?','Return memo kab aaya?','Kya notice bheja?','Original cheque hai?','Debt ka proof kya hai?'],
      job:['Appointment letter hai?','Kitne mahine ki salary pending?','Kya written complaint di?','PF/ESI details hain?','Termination letter mila?'],
      cyber:['Kya 1930 par call kiya?','UTR/Transaction ID hai?','Bank ko bata diya?','Fraudster ka number/screenshot?','Koi OTP share kiya tha?'],
      family:['Marriage certificate hai?','Bachchon ke bills hain?','Pati ki income pata hai?','Koi written demand bheji?','DLSA se baat ki?']
    };
    var list=quickByScen[simState.key]||[];
    q.innerHTML = list.map(function(t){ return '<button type="button" onclick="stSimAsk(\''+esc(t).replace(/'/g,"\\'")+'\')">'+esc(t)+'</button>'; }).join('');
  }

  window.stSimAsk=function(q){
    var inp=document.getElementById('stSimInput');
    if(inp) inp.value = q;
    stSimSend();
  };

  window.stSimSend=function(){
    var inp=document.getElementById('stSimInput');
    var q = inp ? inp.value.trim() : '';
    if(!q){ toast('Question likhein'); return; }
    if(inp) inp.value='';
    addSimMsg('student', q);

    var sc=SCENARIOS[simState.key];
    var ql=q.toLowerCase();
    var answered=false;

    // Simple keyword logic
    if(simState.key==='rent'){
      if(/agreement|contract|rent/i.test(ql)){ addSimMsg('client','Haan, registered rent agreement hai aur WhatsApp par bhi baat hui thi.'); simState.asked.agreement=true; answered=true; }
      if(/kab|date|vacate|month/i.test(ql)){ addSimMsg('client','Maine 2 mahine pehle ghar khaali kiya tha, deposit ka ₹50,000 pending hai.'); simState.asked.timeline=true; answered=true; }
      if(/notice|legal/i.test(ql)){ addSimMsg('client','Nahi, abhi tak koi written legal notice nahi bheja hai.'); simState.asked.notice=true; answered=true; }
      if(/proof|bank|receipt/i.test(ql)){ addSimMsg('client','Bank transfer receipt aur agreement dono mere paas hain.'); simState.asked.proof=true; answered=true; }
    } else if(simState.key==='cheque'){
      if(/amount|kitne/i.test(ql)){ addSimMsg('client','Cheque ₹75,000 ka tha, debt udhaar ka hai.'); simState.asked.amount=true; answered=true; }
      if(/memo|date|kab/i.test(ql)){ addSimMsg('client','Return memo 20 din pehle aaya hai.'); simState.asked.memo=true; answered=true; }
      if(/notice/i.test(ql)){ addSimMsg('client','Abhi tak notice nahi bheja, time nikal raha hai.'); simState.asked.notice=true; answered=true; }
      if(/cheque|original|proof/i.test(ql)){ addSimMsg('client','Original cheque, return memo aur invoice mere paas hain.'); simState.asked.proof=true; answered=true; }
    } else if(simState.key==='job'){
      if(/appointment|letter|document/i.test(ql)){ addSimMsg('client','Appointment letter aur salary slips mere paas hain.'); simState.asked.docs=true; answered=true; }
      if(/salary|kitne|month/i.test(ql)){ addSimMsg('client','2 mahine ki salary pending hai, total around ₹60,000.'); simState.asked.salary=true; answered=true; }
      if(/email|complaint|written/i.test(ql)){ addSimMsg('client','Maine HR ko email bheja tha lekin koi reply nahi aaya.'); simState.asked.written=true; answered=true; }
      if(/labour|commissioner|pf/i.test(ql)){ addSimMsg('client','PF deduction hota tha, lekin Labour Commissioner me shikayat nahi ki.'); simState.asked.labour=true; answered=true; }
    } else if(simState.key==='cyber'){
      if(/1930|call|helpline/i.test(ql)){ addSimMsg('client','Nahi, abhi tak 1930 par call nahi kiya—2 ghante pehle hua hai.'); simState.asked.golden=true; answered=true; }
      if(/utr|transaction|sms/i.test(ql)){ addSimMsg('client','UPI transaction ID/UTR aur SMS mere paas hain.'); simState.asked.utr=true; answered=true; }
      if(/bank|freeze|chargeback/i.test(ql)){ addSimMsg('client','Bank ko abhi tak inform nahi kiya.'); simState.asked.bank=true; answered=true; }
      if(/otp|pin/i.test(ql)){ addSimMsg('client','Nahi, maine OTP share nahi kiya tha, link par click kiya tha.'); simState.asked.otp=true; answered=true; }
    } else if(simState.key==='family'){
      if(/marriage|proof|shadi/i.test(ql)){ addSimMsg('client','Marriage certificate aur ID proof mere paas hai.'); simState.asked.marriage=true; answered=true; }
      if(/income|salary|kitna/i.test(ql)){ addSimMsg('client','Pati ki salary approx ₹50,000/month hai, bank statement nahi hai.'); simState.asked.income=true; answered=true; }
      if(/court|bnss|maintenance|dlse|dlsa/i.test(ql)){ addSimMsg('client','Main Family Court ya DLSA me application ke baare me jaanna chahti hoon.'); simState.asked.forum=true; answered=true; }
      if(/child|bachcha|school/i.test(ql)){ addSimMsg('client','2 bachche hain (6 aur 9 saal), school aur medical bills hain.'); simState.asked.children=true; answered=true; }
    }

    if(!answered){
      addSimMsg('client','Hmm, mujhe is point par aur clarity chahiye. Aap legal side se bataiye main kya document laa sakta/sakti hoon?');
    }
  };

  window.stSimEval=function(){
    var sc=SCENARIOS[simState.key];
    var out=document.getElementById('stSimOut'); if(!out) return;
    var askedKeys=Object.keys(simState.asked);
    var score = Math.min(100, askedKeys.length * 20);
    var h='<div class="result-box"><h3>Client Interview Evaluation — '+esc(sc.name)+'</h3>' +
      '<p><strong>Facts Explored:</strong> '+askedKeys.length+' / 4+</p>' +
      '<p><strong>Approx Score:</strong> '+score+' / 100 (practice indicator only)</p>' +
      '<div class="sub-card"><strong>Checklist:</strong><ul style="margin:5px 0 0 18px;font-size:12.5px;">' +
        sc.eval.map(function(e){ return '<li>'+esc(e)+'</li>'; }).join('') +
      '</ul></div>' +
      '<p style="font-size:11.5px;color:var(--muted);">Yeh simulated practice hai; asli client consultation me confidentiality, conflict check aur advocate supervision zaroori hai.</p>' +
    '</div>';
    out.innerHTML=h;
  };

  /* ========== 8. CASE STUDIES ========== */
  var CASE_STUDIES = [
    {name:'Kesavananda Bharati v. State of Kerala', year:'1973 (SC)', issue:'Parliament\'s amending power vis-a-vis basic structure.', held:'Basic structure doctrine—Parliament cannot destroy basic features of Constitution.'},
    {name:'Maneka Gandhi v. Union of India', year:'1978 (SC)', issue:'Scope of Article 21 and procedure for depriving liberty.', held:'Procedure must be fair, just and reasonable; Article 21 has wide scope.'},
    {name:'D.K. Basu v. State of West Bengal', year:'1997 (SC)', issue:'Custodial violence and arrest safeguards.', held:'Arrest guidelines—identification, memo, informing family, medical exam.'},
    {name:'Vishaka v. State of Rajasthan', year:'1997 (SC)', issue:'Sexual harassment at workplace.', held:'Laid guidelines later codified in POSH Act 2013.'},
    {name:'K.S. Puttaswamy v. Union of India', year:'2017 (SC)', issue:'Right to privacy.', held:'Privacy is a fundamental right under Article 21 (9-judge bench).'},
    {name:'Indra Sawhney v. Union of India', year:'1992 (SC)', issue:'Reservation and creamy layer.', held:'50% cap on reservation; creamy layer excluded.'},
    {name:'Shah Bano v. Union of India', year:'1985 (SC)', issue:'Maintenance for divorced Muslim woman.', held:'Maintenance right upheld; led to legislative debate.'},
    {name:'Olga Tellis v. Bombay Municipal Corporation', year:'1985 (SC)', issue:'Right to livelihood and eviction of pavement dwellers.', held:'Right to livelihood is part of Article 21; fair procedure needed.'},
    {name:'Shreya Singhal v. Union of India', year:'2015 (SC)', issue:'Free speech and Section 66A IT Act.', held:'Struck down Section 66A; online speech protected.'},
    {name:'Navtej Singh Johar v. Union of India', year:'2018 (SC)', issue:'Criminalization of consensual same-sex relations.', held:'Decriminalized Section 377 for consenting adults; dignity & equality.'},
    {name:'Lalita Kumari v. Govt. of U.P.', year:'2013 (SC)', issue:'Mandatory registration of FIR.', held:'FIR mandatory if information discloses cognizable offence.'},
    {name:'Arnesh Kumar v. State of Bihar', year:'2014 (SC)', issue:'Arrest in offences with up to 7 years punishment.', held:'Arrest guidelines; notice under CrPC 41A preferred.'}
  ];

  window.stRenderCases=function(){
    var box=document.getElementById('stCsList'); if(!box) return;
    var q=(val('stCsSearch')||'').toLowerCase();
    var customs=store('case_studies');
    var all=CASE_STUDIES.concat(customs);
    var list=all.filter(function(x){
      if(!q) return true;
      return (x.name+' '+x.year+' '+x.issue+' '+x.held).toLowerCase().indexOf(q)!==-1;
    });
    if(!list.length){ box.innerHTML=emptyBox('No case study found.'); return; }
    box.innerHTML = list.map(function(x){
      return '<div class="sub-card">' +
        '<strong>'+esc(x.name)+'</strong> <span class="st-badge">'+esc(x.year)+'</span>' +
        '<div style="font-size:12.5px;margin-top:4px;"><strong>Issue:</strong> '+esc(x.issue)+'</div>' +
        '<div style="font-size:12.5px;"><strong>Held:</strong> '+esc(x.held)+'</div>' +
      '</div>';
    }).join('');
  };
  window.stAddCaseStudy=function(){
    var n=val('stCsAddName'), y=val('stCsAddYear'), i=val('stCsAddIssue'), h=val('stCsAddHeld');
    if(!n || !h){ toast('Case name aur Held daalein'); return; }
    var arr=store('case_studies');
    arr.unshift({name:n, year:y, issue:i, held:h});
    setStore('case_studies', arr);
    ['stCsAddName','stCsAddYear','stCsAddIssue','stCsAddHeld'].forEach(function(id){var e=document.getElementById(id); if(e) e.value='';});
    toast('Case study added');
    stRenderCases();
  };

  /* ========== SYNC & INIT ========== */
  function syncLabels(){
    var isEn = lc()==='en';
    var btn=document.getElementById('studentTabBtn');
    if(btn) btn.innerText = isEn ? '8. Students' : '8. विधि छात्र';
    var h=document.getElementById('stH');
    if(h) h.innerText = isEn ? 'Law Students & Academia Hub' : 'Law Students & Academia Hub';
    var sub=document.getElementById('stSub');
    if(sub) sub.innerText = isEn
      ? 'Moot toolkit, case briefs, judgment simplifier, bare acts, internships, competitions, client simulation & case studies.'
      : 'Moot toolkit, case briefs, judgment simplifier, bare acts, internships, competitions, client simulation & case studies.';
    SUBS.forEach(function(s){
      var b=document.getElementById('stBtn_'+s[0]);
      if(b) b.innerText = isEn ? s[1] : s[2];
    });
  }

  var origShowTab=window.showTab;
  if(typeof origShowTab==='function'){
    window.showTab=function(id,btn){
      origShowTab(id,btn);
      if(id==='lawStudents'){
        ensureTab();
        setTimeout(function(){
          stRenderBareActs();
          stRenderInterns();
          stRenderAlerts();
          stRenderCases();
          stRenderMootList();
        },30);
      }
    };
  }
  var origSetLang=window.setLang;
  if(typeof origSetLang==='function'){
    window.setLang=function(l){
      origSetLang(l);
      setTimeout(function(){
        if(document.getElementById('lawStudents')){ ensureTab(); syncLabels(); }
      },40);
    };
  }

  function init(){
    ensureTab();
    stRenderBareActs();
    stRenderInterns();
    stRenderAlerts();
    stRenderCases();
    stRenderMootList();
    stSimReset();
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();