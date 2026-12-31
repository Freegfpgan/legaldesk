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