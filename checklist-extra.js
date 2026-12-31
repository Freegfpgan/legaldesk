(function(){
  var DOC_TIPS = {
    rent: {hi:"Stamp duty, police verification aur deposit refund timeline zaroor likhein.",en:"Include stamp duty, police verification & deposit refund timeline."},
    job: {hi:"CTC breakup, notice period aur variable pay ki condition clear honi chahiye.",en:"CTC breakup, notice period & variable pay terms must be clear."},
    loan: {hi:"Bank transfer proof, interest rate aur prepayment clause zaroor check karein.",en:"Check bank transfer proof, interest rate & prepayment clause."},
    freelance: {hi:"Advance %, revision limit aur IP transfer full payment ke baad rakhein.",en:"Keep advance %, revision limit & IP transfer after full payment."},
    builder: {hi:"RERA number, carpet area aur delay penalty clause verify karein.",en:"Verify RERA number, carpet area & delay penalty clause."},
    saledeed: {hi:"Title chain, encumbrance certificate aur mutation clause check karein.",en:"Check title chain, encumbrance certificate & mutation clause."},
    will: {hi:"2 independent witnesses aur sound mind mention zaroori hai.",en:"2 independent witnesses & sound mind mention required."},
    poa: {hi:"Powers specific rakhein aur revocation clause zaroor likhein.",en:"Keep powers specific and include revocation clause."},
    partnership: {hi:"Profit ratio, exit clause aur dispute resolution clear ho.",en:"Profit ratio, exit clause & dispute resolution must be clear."},
    promissory: {hi:"Revenue stamp, signatures aur repayment date zaroori hai.",en:"Revenue stamp, signatures & repayment date are essential."},
    insurance: {hi:"Exclusions, waiting period aur network hospital list check karein.",en:"Check exclusions, waiting period & network hospital list."},
    vehicle: {hi:"RC transfer, bank NOC aur pending challan verify karein.",en:"Verify RC transfer, bank NOC & pending challans."},
    contractor: {hi:"Payment milestones aur delay penalty clause clear rakhein.",en:"Keep payment milestones & delay penalty clause clear."},
    nda: {hi:"Confidentiality scope, duration aur IP ownership likha ho.",en:"Include confidentiality scope, duration & IP ownership."},
    court_poa: {hi:"Court name, case no. aur advocate Bar Reg. No. zaroor likhein.",en:"Include court name, case no. & advocate Bar Reg. No."}
  };

  function esc(s){ return (window.ldEsc ? window.ldEsc(s) : String(s||'')); }
  function curLang(){ return (typeof lang !== 'undefined' && lang === 'en') ? 'en' : 'hi'; }

  // Inject styles & quick chips
  var st = document.createElement('style');
  st.innerHTML = `
    .cl-card{background:#0f172a;border:1px solid #334155;border-radius:9px;padding:10px;margin-top:8px;font-size:13px}
    .cl-safe{color:#22c55e;font-weight:700}
    .cl-med{color:#f59e0b;font-weight:700}
    .cl-risk{color:#ef4444;font-weight:700}
    .cl-warn{background:rgba(239,68,68,.12);border:1px solid #ef4444;border-radius:9px;padding:9px;margin-top:8px;font-size:13px;color:#fecaca}
    .cl-tip{background:rgba(56,189,248,.1);border:1px solid #38bdf8;border-radius:9px;padding:8px 10px;margin-top:8px;font-size:12.5px;color:#e0f2fe}
    .cl-check{display:flex;align-items:flex-start;gap:9px;padding:9px;background:#0f172a;border-radius:8px;margin-bottom:6px;border:1px solid #334155;font-size:13.5px;transition:border-color .15s}
    .cl-check.done{border-color:#22c55e}
    .cl-check.miss{border-color:#ef4444}
    .cl-actions{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:10px}
    .chips{display:flex;gap:6px;overflow-x:auto;padding:4px 0 8px;scrollbar-width:none}
    .chips::-webkit-scrollbar{display:none}
    .chip{background:#0f172a;color:#e2e8f0;border:1px solid #334155;border-radius:99px;padding:6px 11px;font-size:12px;font-weight:600;white-space:nowrap;cursor:pointer}
    .chip:active{background:#0284c7;color:#fff}
  `;
  document.head.appendChild(st);

  function injectUI(){
    var card = document.querySelector('#checklist .card');
    var sel = document.getElementById('docSelect');
    if(!card || !sel || document.getElementById('clChips')) return;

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

    var actions = document.createElement('div');
    actions.id = 'clActions';
    actions.className = 'cl-actions';
    actions.style.display = 'none';
    actions.innerHTML =
      '<button class="action green" type="button" onclick="clCopy()">📋 Copy Checklist</button>' +
      '<button class="action" type="button" onclick="clDiary()">💾 Save Diary</button>' +
      '<button class="action gray" type="button" onclick="window.print()">🖨️ Print / PDF</button>' +
      '<button class="action gray" type="button" onclick="clReset()">🔄 Reset</button>';
    card.appendChild(actions);

    // Enhance dropdown with optgroups if not already
    if(!sel.dataset.grouped){
      var groups = [
        {label:'Daily Agreements', vals:['rent','job','loan','freelance','nda']},
        {label:'Property & Family', vals:['builder','saledeed','will','poa','court_poa']},
        {label:'Finance & Business', vals:['partnership','promissory','insurance','vehicle','contractor']}
      ];
      var cur = sel.value;
      sel.innerHTML = '<option value="">-- Select --</option>';
      groups.forEach(function(g){
        var og = document.createElement('optgroup');
        og.label = g.label;
        g.vals.forEach(function(v){
          var op = document.createElement('option');
          op.value = v;
          op.text = v;
          og.appendChild(op);
        });
        sel.appendChild(og);
      });
      sel.dataset.grouped = '1';
      if(cur) sel.value = cur;
    }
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
  function resetProgress(key){
    try {
      var all = JSON.parse(localStorage.getItem('ld_cl_prog')||'{}');
      delete all[key];
      localStorage.setItem('ld_cl_prog', JSON.stringify(all));
    } catch(e){}
  }

  window.clReset = function(){
    var sel = document.getElementById('docSelect');
    if(!sel || !sel.value) return;
    resetProgress(sel.value);
    renderChecklist();
  };

  window.updateScore = function(total){
    var sel = document.getElementById('docSelect');
    var key = sel ? sel.value : 'default';
    var boxes = document.querySelectorAll('#checklistArea input[type="checkbox"]');
    var checkedIds = [];
    boxes.forEach(function(b, idx){
      var label = b.closest('.cl-check');
      if(b.checked){
        checkedIds.push(idx);
        if(label){ label.classList.add('done'); label.classList.remove('miss'); }
      } else {
        if(label){ label.classList.remove('done'); label.classList.add('miss'); }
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
      var cls = pct < 50 ? 'cl-risk' : (pct < 80 ? 'cl-med' : 'cl-safe');
      var label = pct < 50 ? 'High Risk' : (pct < 80 ? 'Medium Risk' : 'Safe');
      txt.innerHTML = c + ' / ' + total + ' — <span class="' + cls + '">' + pct + '% (' + label + ')</span>';
    }

    // Missing warning
    var warn = document.getElementById('clWarnBox');
    if(warn){
      var missing = total - c;
      if(missing > 0){
        var missList = '';
        boxes.forEach(function(b, idx){
          if(!b.checked){
            var sp = b.parentNode ? b.parentNode.querySelector('span') : null;
            if(sp) missList += '<li>' + esc(sp.innerText) + '</li>';
          }
        });
        warn.style.display = 'block';
        warn.innerHTML = '<strong>⚠️ ' + missing + ' clause(s) missing hain—sign karne se pehle advocate se verify karein:</strong><ul>' + missList + '</ul>';
      } else {
        warn.style.display = 'none';
      }
    }
  };

  window.renderChecklist = function(){
    injectUI();
    var sel = document.getElementById('docSelect');
    var area = document.getElementById('checklistArea');
    var actions = document.getElementById('clActions');
    if(!sel || !area) return;
    var val = sel.value;
    if(!val || typeof CHECKLIST_DATA === 'undefined' || !CHECKLIST_DATA[val]){
      area.innerHTML = '';
      if(actions) actions.style.display = 'none';
      return;
    }

    var lc = curLang();
    var items = CHECKLIST_DATA[val][lc] || CHECKLIST_DATA[val].en;
    var saved = getProgress(val);

    var h = '<div class="score-bar"><div id="scoreFill" class="score-fill" style="width:0%;background:#ef4444;"></div></div>' +
      '<div id="scoreText" style="font-size:12.5px;color:#94a3b8;margin-bottom:8px;">0 / ' + items.length + ' — <span class="cl-risk">0% (High Risk)</span></div>';

    items.forEach(function(it, idx){
      var checked = saved.indexOf(idx) !== -1;
      var cls = 'cl-check ' + (checked ? 'done' : 'miss');
      h += '<label class="' + cls + '"><input type="checkbox" ' + (checked ? 'checked' : '') + ' onchange="updateScore(' + items.length + ')" /><span>' + esc(it) + '</span></label>';
    });

    h += '<div id="clWarnBox" class="cl-warn" style="display:none;"></div>';

    var tip = DOC_TIPS[val] ? DOC_TIPS[val][lc] : '';
    if(tip) h += '<div class="cl-tip"><strong>💡 Tip:</strong> ' + esc(tip) + '</div>';

    area.innerHTML = h;
    if(actions) actions.style.display = 'grid';

    // Trigger score calc for saved state
    if(saved.length){
      var boxes = area.querySelectorAll('input[type="checkbox"]');
      boxes.forEach(function(b, idx){
        if(saved.indexOf(idx) !== -1){
          b.checked = true;
          var lbl = b.closest('.cl-check');
          if(lbl){ lbl.classList.add('done'); lbl.classList.remove('miss'); }
        }
      });
    }
    window.updateScore(items.length);
  };

  window.clCopy = function(){
    var sel = document.getElementById('docSelect');
    var area = document.getElementById('checklistArea');
    if(!sel || !area) return;
    var title = sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : '';
    var txt = 'Document Checklist: ' + title + '\n\n' + area.innerText;
    if(window.copyTextSafe) copyTextSafe(txt, 'Checklist copied!');
    else if(navigator.clipboard) navigator.clipboard.writeText(txt).then(function(){ alert('Copied!'); });
  };

  window.clDiary = function(){
    var sel = document.getElementById('docSelect');
    var area = document.getElementById('checklistArea');
    if(!sel || !area) return;
    var title = sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : '';
    var txt = 'Document Checklist: ' + title + '\n\n' + area.innerText;
    if(window.saveToDiaryText) saveToDiaryText(txt);
    else alert(txt);
  };

  function fixOptionLabels(){
    var sel = document.getElementById('docSelect');
    if(!sel || typeof CHECKLIST_DATA === 'undefined') return;
    var lc = curLang();
    for(var i=0; i<sel.options.length; i++){
      var v = sel.options[i].value;
      if(!v) continue;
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
      if(map[v]) sel.options[i].text = map[v][lc];
    }
  }

  // Wrap renderChecklist & updateScore & showTab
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
      setTimeout(function(){ fixOptionLabels(); if(document.getElementById('checklist').classList.contains('active')) renderChecklist(); }, 20);
    };
  }

  // Init
  function init(){
    injectUI();
    fixOptionLabels();
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();