(function(){
  var VER='v3.1';
  var st=document.createElement('style');
  st.innerHTML='.v31-card{background:#0f172a;border:1px solid #334155;border-radius:9px;padding:9px;margin-bottom:7px;font-size:13px}.v31-grid2{display:grid;grid-template-columns:1fr 1fr;gap:7px}.v31-toast{position:fixed;left:8px;right:8px;top:8px;z-index:120;background:#7f1d1d;color:#fecaca;border:1px solid #ef4444;border-radius:9px;padding:8px;font-size:12px;display:none}.v31-toast.show{display:block}.v31-fab{position:fixed;left:10px;bottom:62px;z-index:40;background:#16a34a;color:#fff;border:none;border-radius:99px;padding:9px 12px;font-weight:800;font-size:12px;box-shadow:0 4px 12px rgba(0,0,0,.5)}.v31-fab.rec{background:#dc2626}.v31-modal{position:fixed;inset:0;background:rgba(0,0,0,.78);z-index:100;display:none;padding:12px;overflow-y:auto}.v31-modal.open{display:block}.v31-mbox{background:#1e293b;border:1px solid #38bdf8;border-radius:12px;max-width:620px;margin:20px auto;padding:12px;color:#f8fafc}.v31-mic{background:#334155;color:#38bdf8;border:1px solid #38bdf8;border-radius:8px;padding:4px 8px;font-size:12px;font-weight:700;margin-top:4px}';
  document.head.appendChild(st);

  var toast=document.createElement('div'); toast.className='v31-toast'; document.body.appendChild(toast);
  function err(m){ toast.innerText='⚠️ '+m; toast.classList.add('show'); setTimeout(function(){toast.classList.remove('show');},6000); }
  window.addEventListener('error',function(e){ err(e.message||'Error'); });
  window.addEventListener('unhandledrejection',function(e){ err(String(e.reason||'Promise error')); });

  var SR=window.SpeechRecognition||window.webkitSpeechRecognition, rec=null, isRec=false, lastIn=null;
  document.addEventListener('focusin',function(e){ var t=e.target; if(t&&(t.tagName==='TEXTAREA'||(t.tagName==='INPUT'&&t.type!=='date'&&t.type!=='checkbox'))) lastIn=t; });
  function stopV(){ if(rec){try{rec.stop();}catch(e){}} isRec=false; var b=document.getElementById('v31Fab'); if(b){b.classList.remove('rec'); b.innerText='🎤 बोलें';} }
  function startV(field){
    if(!SR){ alert('Voice support nahi hai, Chrome use karein.'); return; }
    if(isRec){ stopV(); return; }
    var f=field||lastIn; if(!f){ alert('Pehle text box par tap karein, phir mic dabayein.'); return; }
    rec=new SR(); rec.lang=(typeof lang!=='undefined'&&lang==='en')?'en-IN':'hi-IN';
    rec.onstart=function(){ isRec=true; var b=document.getElementById('v31Fab'); if(b){b.classList.add('rec'); b.innerText='⏹ रोकें';} };
    rec.onresult=function(ev){ f.value=(f.value?f.value+' ':'')+ev.results[0][0].transcript; };
    rec.onerror=function(ev){ err('Voice: '+ev.error); stopV(); };
    rec.onend=function(){ stopV(); };
    rec.start();
  }
  ['incident','inFacts','ctNote'].forEach(function(id){
    var el=document.getElementById(id); if(!el||el.dataset.v31m) return; el.dataset.v31m='1';
    var b=document.createElement('button'); b.className='v31-mic'; b.innerText='🎤 बोलकर भरें'; b.onclick=function(){startV(el);};
    el.parentNode.insertBefore(b,el.nextSibling);
  });
  var fab=document.createElement('button'); fab.id='v31Fab'; fab.className='v31-fab'; fab.innerText='🎤 बोलें'; fab.onclick=function(){startV(null);}; document.body.appendChild(fab);

  function wrapTxt(c,t,x,y,mw,lh){ var w=String(t||'').split(/\s+/), l=''; for(var i=0;i<w.length;i++){ var tl=l?l+' '+w[i]:w[i]; if(c.measureText(tl).width>mw&&l){ c.fillText(l,x,y); l=w[i]; y+=lh; } else l=tl; } if(l){ c.fillText(l,x,y); y+=lh; } return y; }
  function makeCard(){
    var sel=document.getElementById('issueSelect'), key=sel?sel.value:'';
    if(!key){ alert('Pehle 1. समस्या me problem select karein.'); return; }
    var d=(typeof TRIAGE_DATA!=='undefined'&&TRIAGE_DATA[key])?(TRIAGE_DATA[key][lang]||TRIAGE_DATA[key].en):null;
    var cv=document.createElement('canvas'); cv.width=900; cv.height=1200; var c=cv.getContext('2d');
    c.fillStyle='#0f172a'; c.fillRect(0,0,900,1200); c.fillStyle='#1d4ed8'; c.fillRect(0,0,900,140);
    c.fillStyle='#fff'; c.font='bold 38px sans-serif'; c.fillText('⚖️ LegalDesk India — Adhikar Card',36,65);
    c.font='24px sans-serif'; c.fillStyle='#dbeafe'; c.fillText('Free Citizen Legal Self-Help Card',36,108);
    var y=200; c.fillStyle='#38bdf8'; c.font='bold 34px sans-serif'; y=wrapTxt(c,(d&&d.title)||'कानूनी जानकारी',36,y,820,44)+14;
    if(d&&d.laws){ c.fillStyle='#e0f2fe'; c.font='bold 23px sans-serif'; y=wrapTxt(c,'धारा/कानून: '+d.laws.join(' • '),36,y,820,32)+12; }
    c.fillStyle='#fde68a'; c.font='bold 26px sans-serif'; c.fillText('क्या करें:',36,y+10); y+=52;
    c.fillStyle='#f8fafc'; c.font='23px sans-serif';
    var steps=(d&&d.steps)||[]; for(var i=0;i<steps.length&&i<6;i++){ y=wrapTxt(c,(i+1)+'. '+steps[i],36,y,820,32)+8; }
    if(d&&d.docs&&y<960){ c.fillStyle='#86efac'; c.font='bold 24px sans-serif'; c.fillText('ज़रूरी दस्तावेज़:',36,y+10); y+=44; c.fillStyle='#e2e8f0'; c.font='21px sans-serif'; y=wrapTxt(c,d.docs.join(' | '),36,y,820,30); }
    c.fillStyle='#0b1220'; c.fillRect(0,1080,900,120); c.fillStyle='#fbbf24'; c.font='bold 23px sans-serif'; c.fillText('Helplines: 112 • 15100 (Legal Aid) • 1930 (Cyber)',36,1128);
    c.fillStyle='#94a3b8'; c.font='19px sans-serif'; c.fillText('Self-help only (BCI Rule 36 Compliant)',36,1168);
    var url=cv.toDataURL('image/png'); window._v31Card=url;
    openModal('<h3>🖼️ Adhikar Card Ready</h3><img src="'+url+'" style="width:100%;border-radius:8px;margin:8px 0;"/><a class="action green" style="display:block;text-align:center;text-decoration:none;" download="adhikar-card.png" href="'+url+'">📥 Download PNG</a><a class="action wa" style="display:block;text-align:center;text-decoration:none;margin-top:6px;" target="_blank" href="https://wa.me/?text='+encodeURIComponent('LegalDesk Adhikar Card: https://freegfpgan.github.io/legaldesk/')+'">🟢 WhatsApp</a><button class="action gray" onclick="document.getElementById(\'v31Modal\').classList.remove(\'open\')">Close</button>');
  }

  function openModal(html){
    var m=document.getElementById('v31Modal');
    if(!m){ m=document.createElement('div'); m.id='v31Modal'; m.className='v31-modal'; m.innerHTML='<div class="v31-mbox" id="v31MBox"></div>'; m.onclick=function(e){if(e.target===m)m.classList.remove('open');}; document.body.appendChild(m); }
    document.getElementById('v31MBox').innerHTML=html; m.classList.add('open');
  }

  function dlIcs(title,date,desc){
    if(!date){ alert('Date select karein.'); return; }
    var d=date.replace(/-/g,'');
    var ics='BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nUID:'+Date.now()+'@ld\r\nDTSTAMP:'+d+'T090000Z\r\nDTSTART;VALUE=DATE:'+d+'\r\nDTEND;VALUE=DATE:'+d+'\r\nSUMMARY:'+(title||'Hearing')+'\r\nDESCRIPTION:'+(desc||'').replace(/\n/g,'\\n')+'\r\nEND:VEVENT\r\nEND:VCALENDAR';
    var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'})); a.download='legaldesk-reminder.ics'; a.click();
  }

  function injectAdv(){
    var card=document.querySelector('#advocate .card'), subs=document.querySelector('#advocate .subtabs');
    if(!card||!subs) return;
    var tabs=[['crmP','CRM Clients'],['icsP','Reminder .ics'],['feeP','Court Fee'],['pdfP','PDF Merge'],['chP','Chamber Profile']];
    tabs.forEach(function(t){
      if(!document.getElementById('v31tab_'+t[0])){
        var b=document.createElement('button'); b.className='sub-btn'; b.innerText=t[1]; b.id='v31tab_'+t[0];
        b.onclick=function(){ document.querySelectorAll('#advocate .subpanel').forEach(function(p){p.classList.remove('active');}); document.querySelectorAll('#advocate .sub-btn').forEach(function(x){x.classList.remove('active');}); document.getElementById(t[0]).classList.add('active'); b.classList.add('active'); if(t[0]==='crmP') v31RenderCrm(); if(t[0]==='chP') loadChamber(); };
        subs.appendChild(b);
      }
      if(!document.getElementById(t[0])){
        var d=document.createElement('div'); d.id=t[0]; d.className='subpanel';
        if(t[0]==='crmP') d.innerHTML='<h3>Client CRM</h3><div class="v31-grid2"><div><label>Client</label><input id="crmName"/></div><div><label>Mobile</label><input id="crmPhone"/></div></div><div class="v31-grid2"><div><label>Opposite</label><input id="crmOpp"/></div><div><label>Court</label><input id="crmCourt"/></div></div><div class="v31-grid2"><div><label>Status</label><select id="crmStatus"><option>Active</option><option>New</option><option>Closed</option></select></div><div><label>Next Date</label><input type="date" id="crmNext"/></div></div><label>Note</label><textarea id="crmNote" rows="2"></textarea><button class="action" onclick="v31AddCrm()">💾 Add Client</button><input id="crmSearch" placeholder="Search..." oninput="v31RenderCrm()" style="margin-top:8px;"/><div id="crmList" style="margin-top:8px;"></div>';
        else if(t[0]==='icsP') d.innerHTML='<h3>Hearing .ics</h3><label>Title</label><input id="icsTitle" placeholder="Hearing / Deadline"/><label>Date</label><input type="date" id="icsDate"/><label>Details</label><textarea id="icsDesc" rows="2"></textarea><button class="action" onclick="v31DlIcs()">📅 Download .ics</button>';
        else if(t[0]==='feeP') d.innerHTML='<h3>Court Fee Calc (Approx)</h3><label>Claim Amount ₹</label><input type="number" id="feeAmt" placeholder="100000"/><div class="v31-grid2"><div><label>State</label><select id="feeState"><option value="gen">General</option><option value="delhi">Delhi</option><option value="mh">Maharashtra</option><option value="up">UP</option></select></div><div><label>Type</label><select id="feeType"><option value="civil">Civil Suit</option><option value="consumer">Consumer</option><option value="cheque">Cheque 138</option></select></div></div><button class="action" onclick="v31CalcFee()">Calculate</button><div id="feeOut" style="margin-top:8px;"></div>';
        else if(t[0]==='pdfP') d.innerHTML='<h3>PDF Merge + Page Numbers</h3><p style="font-size:12px;color:#94a3b8;">PDF ya Photos chunein—sab 1 PDF me merge honge aur "Page X of Y" lagega.</p><input type="file" id="pdfFiles" multiple accept="application/pdf,image/*"/><button class="action" onclick="v31MergePdf()">📎 Merge & Download PDF</button><div id="pdfStatus" style="margin-top:6px;font-size:12px;color:#fde68a;"></div>';
        else if(t[0]==='chP') d.innerHTML='<h3>Advocate Chamber Profile</h3><label>Advocate Name</label><input id="chName"/><label>Bar Reg No</label><input id="chBar"/><label>Chamber Address</label><input id="chAddr"/><div class="v31-grid2"><div><label>Mobile</label><input id="chPhone"/></div><div><label>Default Court</label><input id="chCourt"/></div></div><button class="action green" onclick="v31SaveChamber()">💾 Save</button><button class="action" onclick="v31FillChamber()">⚡ Draft Me Auto-fill</button>';
        card.appendChild(d);
      }
    });
    var tc=document.querySelector('#triage .card');
    if(tc&&!document.getElementById('v31AdBtn')){ var ab=document.createElement('button'); ab.id='v31AdBtn'; ab.className='action green'; ab.innerText='🖼️ Adhikar Card (PNG) Banayein'; ab.onclick=makeCard; tc.appendChild(ab); }
    var cc=document.querySelector('#casetrack .card');
    if(cc&&!document.getElementById('v31CaseIcs')){ var cb=document.createElement('button'); cb.id='v31CaseIcs'; cb.className='action green'; cb.innerText='📅 Agli Sunwayi .ics Export'; cb.onclick=function(){ var n=document.getElementById('ctNext'), t=document.getElementById('ctNo'); dlIcs('Hearing: '+(t?t.value:'Case'), n?n.value:'', 'LegalDesk Reminder'); }; var ref=document.getElementById('ctActions')||document.getElementById('ctBriefOut'); if(ref&&ref.parentNode) ref.parentNode.insertBefore(cb,ref.nextSibling); }
    var lp=document.getElementById('limPanel');
    if(lp&&!document.getElementById('limCustomDays')){
      var ex=document.createElement('div');
      ex.innerHTML='<hr style="border-color:#334155;margin:10px 0;"/><h3>Custom Deadline (+ Sundays)</h3><div class="v31-grid2"><div><label>Custom Days</label><input type="number" id="limCustomDays" placeholder="30"/></div><div style="padding-top:22px;"><label><input type="checkbox" id="limExclSun" style="width:16px;height:16px;"/> Exclude Sundays</label></div></div><button class="action" onclick="v31CustomLim()">Calculate Custom</button><div id="limCustomOut"></div>';
      lp.appendChild(ex);
    }
  }

  function getCrm(){ return JSON.parse(localStorage.getItem('ld_crm')||'[]'); }
  window.v31AddCrm=function(){
    var n=(document.getElementById('crmName').value||'').trim(); if(!n){ alert('Client name likhein.'); return; }
    var a=getCrm(); a.unshift({id:Date.now(),name:n,phone:document.getElementById('crmPhone').value,opp:document.getElementById('crmOpp').value,court:document.getElementById('crmCourt').value,status:document.getElementById('crmStatus').value,next:document.getElementById('crmNext').value,note:document.getElementById('crmNote').value});
    localStorage.setItem('ld_crm',JSON.stringify(a.slice(0,200))); document.getElementById('crmName').value=''; window.v31RenderCrm();
  };
  window.v31RenderCrm=function(){
    var box=document.getElementById('crmList'); if(!box) return;
    var q=(document.getElementById('crmSearch').value||'').toLowerCase();
    var a=getCrm().filter(function(c){ return !q||(c.name+' '+c.opp+' '+c.court+' '+c.phone).toLowerCase().indexOf(q)!==-1; });
    box.innerHTML=a.length?a.map(function(c){ return '<div class="v31-card"><strong>'+c.name+'</strong> ('+c.status+')<div>Opp: '+c.opp+' | Court: '+c.court+'</div><div>Next: '+c.next+' | Mob: '+c.phone+'</div><div style="font-size:12px;color:#94a3b8;">'+c.note+'</div><a class="link-btn" style="margin-top:4px;display:inline-block;" href="#" onclick="v31DelCrm('+c.id+');return false;">Delete</a></div>'; }).join(''):'<div class="v31-card">Koi client nahi.</div>';
  };
  window.v31DelCrm=function(id){ localStorage.setItem('ld_crm',JSON.stringify(getCrm().filter(function(c){return c.id!==id;}))); window.v31RenderCrm(); };

  window.v31DlIcs=function(){ dlIcs(document.getElementById('icsTitle').value||'Hearing',document.getElementById('icsDate').value,document.getElementById('icsDesc').value); };

  window.v31CalcFee=function(){
    var amt=parseFloat(document.getElementById('feeAmt').value||'0'), st=document.getElementById('feeState').value, tp=document.getElementById('feeType').value, out=document.getElementById('feeOut');
    if(!amt||amt<=0){ out.innerHTML='<div class="v31-card">Amount daalein.</div>'; return; }
    var rate=st==='mh'?0.06:0.075, min=st==='delhi'?200:100, max=st==='mh'?300000:200000;
    if(tp==='consumer'||tp==='cheque'){ rate=0; min=0; max=0; }
    var fee=Math.min(max,Math.max(min,Math.round(amt*rate)));
    out.innerHTML='<div class="v31-card"><strong>Approx Court Fee: ₹'+fee.toLocaleString('en-IN')+'</strong><div style="font-size:12px;color:#fde68a;margin-top:4px;">Approx only—state slab/court rules se verify karein.</div></div>';
  };

  window.v31MergePdf=function(){
    var inp=document.getElementById('pdfFiles'), st=document.getElementById('pdfStatus');
    if(!inp||!inp.files||inp.files.length<1){ alert('PDF/Photo select karein.'); return; }
    function run(){
      (async function(){
        try{
          var L=window.PDFLib, doc=await L.PDFDocument.create();
          for(var i=0;i<inp.files.length;i++){
            var f=inp.files[i]; st.innerText='⏳ '+(i+1)+'/'+inp.files.length+' '+f.name;
            var b=await f.arrayBuffer();
            if(f.type==='application/pdf'||f.name.toLowerCase().endsWith('.pdf')){
              var src=await L.PDFDocument.load(b,{ignoreEncryption:true});
              var pgs=await doc.copyPages(src,src.getPageIndices()); pgs.forEach(function(p){doc.addPage(p);});
            } else if(f.type.indexOf('image/')===0){
              var img=f.type==='image/png'?await doc.embedPng(b):await doc.embedJpg(b);
              var pg=doc.addPage([595.28,841.89]); var sc=Math.min(560/img.width,790/img.height);
              pg.drawImage(img,{x:(595.28-img.width*sc)/2,y:(841.89-img.height*sc)/2,width:img.width*sc,height:img.height*sc});
            }
          }
          var font=await doc.embedFont(L.StandardFonts.Helvetica), list=doc.getPages(), tot=list.length;
          list.forEach(function(pg,idx){ pg.drawText('Page '+(idx+1)+' of '+tot,{x:260,y:18,size:9,font:font,color:L.rgb(.4,.4,.4)}); });
          var out=await doc.save(), a=document.createElement('a');
          a.href=URL.createObjectURL(new Blob([out],{type:'application/pdf'})); a.download='legaldesk-merged.pdf'; a.click();
          st.innerText='✅ Merge ho gaya ('+tot+' pages)';
        }catch(e){ st.innerText='❌ '+e.message; err('PDF: '+e.message); }
      })();
    }
    if(window.PDFLib) run(); else { var s=document.createElement('script'); s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js'; s.onload=run; s.onerror=function(){err('pdf-lib load fail');}; document.head.appendChild(s); }
  };

  window.v31SaveChamber=function(){
    var p={name:document.getElementById('chName').value,bar:document.getElementById('chBar').value,addr:document.getElementById('chAddr').value,phone:document.getElementById('chPhone').value,court:document.getElementById('chCourt').value};
    localStorage.setItem('ld_chamber',JSON.stringify(p)); alert('Saved!');
  };
  function loadChamber(){ var p=JSON.parse(localStorage.getItem('ld_chamber')||'{}'); ['name','bar','addr','phone','court'].forEach(function(k){ var el=document.getElementById('ch'+k.charAt(0).toUpperCase()+k.slice(1)); if(el) el.value=p[k]||''; }); }
  window.v31FillChamber=function(){
    var p=JSON.parse(localStorage.getItem('ld_chamber')||'{}'); if(!p.name){ alert('Pehle save karein.'); return; }
    if(document.getElementById('senderName')) document.getElementById('senderName').value=p.name+(p.bar?' ('+p.bar+')':'');
    if(document.getElementById('senderPhone')) document.getElementById('senderPhone').value=p.phone||'';
    if(document.getElementById('senderAddress')) document.getElementById('senderAddress').value=p.addr||'';
    if(document.getElementById('cvClient')) document.getElementById('cvClient').value=p.name||'';
    if(document.getElementById('cvCourt')) document.getElementById('cvCourt').value=p.court||'';
    alert('Auto-fill ho gaya!');
  };

  window.v31CustomLim=function(){
    var d=document.getElementById('limDate').value, days=parseInt(document.getElementById('limCustomDays').value||'0',10), ex=document.getElementById('limExclSun').checked, out=document.getElementById('limCustomOut');
    if(!d||!days){ out.innerHTML='<div class="v31-card">Date aur days daalein.</div>'; return; }
    var cur=new Date(d), c=0; while(c<days){ cur.setDate(cur.getDate()+1); if(ex&&cur.getDay()===0) continue; c++; }
    var ds=cur.toISOString().slice(0,10);
    out.innerHTML='<div class="v31-card"><strong>Deadline: '+cur.toLocaleDateString('en-IN')+'</strong><div><a class="link-btn" style="display:inline-block;margin-top:5px;" href="#" onclick="v31DlIcs(\'Deadline\',\''+ds+'\',\'\');return false;">📅 .ics</a></div></div>';
  };

  var f=document.querySelector('footer');
  if(f&&!document.getElementById('v31Ver')){ var vd=document.createElement('div'); vd.id='v31Ver'; vd.style.cssText='margin-top:6px;font-size:11px;color:#94a3b8;'; vd.innerHTML='Version: '+VER+' • <a href="#" onclick="alert(\'Chrome menu se Add to Home Screen karein\');return false;" style="color:#38bdf8;">📲 Install</a> • <a href="#" onclick="location.reload(true);return false;" style="color:#38bdf8;">🔄 Update</a>'; f.appendChild(vd); }

  injectAdv();
  if('serviceWorker' in navigator){ navigator.serviceWorker.register('sw.js').catch(function(){}); }
})();