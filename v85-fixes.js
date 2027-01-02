(function(){
  if(window._v85Loaded) return;
  window._v85Loaded = true;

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

  /* ============================================================
     CSS: Wider Issue content on mobile + cleaner sections
     ============================================================ */
  var st = document.createElement('style');
  st.innerHTML = `
    @media (max-width: 600px){
      .container{padding:8px !important;}
      .card{padding:11px !important; border-radius:10px !important;}
      #triage .card{padding:10px !important;}
      #triageResult .result-box{padding:7px !important; border-left-width:3px !important; background:transparent !important;}
      .v84-sec{margin-top:9px !important; border-radius:8px !important;}
      .v84-sec-steps{border-left-width:3px !important;}
      .v84-sec-docs{border-left-width:3px !important;}
      .v84-sec-head{padding:6px 8px !important; font-size:12.5px !important;}
      .v84-sec-body{padding:4px 7px !important;}
      .v84-check{padding:5px 2px !important; gap:7px !important; font-size:13px !important;}
      .v84-info-grid{gap:6px !important;}
      .v84-info{padding:7px 8px !important; font-size:12px !important;}
      .v84-relief{padding:8px 10px !important; font-size:13px !important;}
    }
    .v85-help-title{font-weight:850;font-size:14.5px;color:#f8fafc;}
    .v85-help-sub{color:#cbd5e1;font-size:12.5px;margin:3px 0 6px;line-height:1.4;}
    .v85-la-box{background:#0f172a;border:1px solid #334155;border-radius:9px;padding:10px;margin-top:9px;font-size:13px;}
    .v85-la-box strong{color:#7dd3fc;}
    .v85-la-list{margin:6px 0 0 18px;font-size:12.8px;color:#e2e8f0;}
    .v85-la-list li{margin-bottom:3px;}
  `;
  document.head.appendChild(st);

  /* ============================================================
     POINT 3: CHECKLIST -> 10 POINTS PER DOCUMENT
     ============================================================ */
  window.CHECKLIST_DATA = {
    rent: {
      hi: [
        "दोनों पक्षों (Landlord/Tenant) के नाम, पता, ID proof व property address/inventory",
        "किराया राशि, due date, payment mode और Yearly rent escalation (%)",
        "Security Deposit राशि और vacate के बाद refund timeline",
        "Lock-in period और Notice Period (दोनों पक्षों के लिए)",
        "बिजली, पानी, मेंटेनेंस व society charges की जिम्मेदारी",
        "Repairs, whitewash और structural damage की जिम्मेदारी",
        "Sub-letting / guests / family members रहने का clause",
        "Unlawful eviction / proper notice clause",
        "Police verification और agreement registration/stamp duty",
        "Dispute resolution / jurisdiction clause"
      ],
      en: [
        "Names, address, ID proof of Landlord/Tenant & property inventory",
        "Rent amount, due date, payment mode & yearly escalation (%)",
        "Security Deposit amount & refund timeline after vacating",
        "Lock-in period & Notice Period for both parties",
        "Electricity, water, maintenance & society charges responsibility",
        "Repairs, whitewash & structural damage responsibility",
        "Sub-letting / guests / family members clause",
        "Unlawful eviction / proper notice clause",
        "Police verification & agreement registration/stamp duty",
        "Dispute resolution / jurisdiction clause"
      ]
    },
    job: {
      hi: [
        "Designation, reporting manager, duties और work location",
        "CTC breakup (Basic, HRA, allowances, variable pay)",
        "Probation period, working hours, weekly offs & leave policy",
        "Notice period और termination clause (दोनों तरफ से)",
        "PF, ESI, Gratuity और statutory benefits",
        "Variable pay/bonus की शर्तें और payout timeline",
        "Non-compete / Non-solicit / Confidentiality की सीमा",
        "Salary payment date और delay पर interest/penalty",
        "IP ownership + POSH policy / Grievance redressal mechanism",
        "Dispute jurisdiction (City/State)"
      ],
      en: [
        "Designation, reporting manager, duties & work location",
        "CTC breakup (Basic, HRA, allowances, variable pay)",
        "Probation period, working hours, weekly offs & leave policy",
        "Notice period & termination clause (both sides)",
        "PF, ESI, Gratuity & statutory benefits",
        "Variable pay/bonus conditions & payout timeline",
        "Limits of Non-compete / Non-solicit / Confidentiality",
        "Salary payment date & interest/penalty on delay",
        "IP ownership + POSH policy / Grievance mechanism",
        "Dispute jurisdiction (City/State)"
      ]
    },
    loan: {
      hi: [
        "Lender/Borrower नाम, पता, KYC व Principal amount + disbursement proof",
        "Interest rate (flat/reducing), APR व processing/insurance charges",
        "Repayment schedule (EMI/months) और due date",
        "Late payment penalty / default interest",
        "Prepayment / foreclosure charges",
        "Collateral / Guarantor / security details",
        "Events of default और recovery process",
        "Cheque / Promissory Note / security details",
        "No oral modification clause",
        "Jurisdiction / arbitration clause"
      ],
      en: [
        "Lender/Borrower name, address, KYC & principal + disbursement proof",
        "Interest rate (flat/reducing), APR & processing/insurance charges",
        "Repayment schedule (EMI/months) & due date",
        "Late payment penalty / default interest",
        "Prepayment / foreclosure charges",
        "Collateral / Guarantor / security details",
        "Events of default & recovery process",
        "Cheque / Promissory Note / security details",
        "No oral modification clause",
        "Jurisdiction / arbitration clause"
      ]
    },
    freelance: {
      hi: [
        "Scope of Work (SOW) और स्पष्ट exclusions",
        "Deliverables, acceptance criteria व revision limit/extra charge",
        "Total fee, milestone payments और advance %",
        "Payment timeline (invoice के कितने दिन में) और late fee",
        "IP/Copyright transfer full payment के बाद",
        "Confidentiality / NDA clause व Portfolio/credit rights",
        "Delay penalty, cancellation और refund policy",
        "Indemnity और liability cap",
        "Force majeure clause",
        "Dispute resolution / jurisdiction"
      ],
      en: [
        "Scope of Work (SOW) & clear exclusions",
        "Deliverables, acceptance criteria & revision limit/extra charge",
        "Total fee, milestone payments & advance %",
        "Payment timeline after invoice & late fee",
        "IP/Copyright transfer after full payment",
        "Confidentiality / NDA clause & portfolio/credit rights",
        "Delay penalty, cancellation & refund policy",
        "Indemnity & liability cap",
        "Force majeure clause",
        "Dispute resolution / jurisdiction"
      ]
    },
    builder: {
      hi: [
        "RERA registration number और project details",
        "Carpet/built-up/super area व parking/amenities की लिखित specification",
        "Possession date और grace period",
        "Delay penalty / interest clause",
        "Payment plan और construction-linked terms",
        "Refund policy with interest",
        "Maintenance और society charges",
        "Mutation / registry / stamp duty की जिम्मेदारी",
        "Force majeure clause की सीमा व Transfer/assignment clause",
        "RERA jurisdiction / consumer remedy"
      ],
      en: [
        "RERA registration number & project details",
        "Carpet/built-up/super area & written parking/amenities spec",
        "Possession date & grace period",
        "Delay penalty / interest clause",
        "Payment plan & construction-linked terms",
        "Refund policy with interest",
        "Maintenance & society charges",
        "Mutation / registry / stamp duty responsibility",
        "Limits of force majeure & transfer/assignment clause",
        "RERA jurisdiction / consumer remedy"
      ]
    },
    saledeed: {
      hi: [
        "दोनों पक्षों के नाम, पता, ID proof व property का पूरा विवरण",
        "Title chain और 30 साल का record",
        "Encumbrance Certificate (loan/CERSAI check)",
        "Payment mode और bank transfer proof",
        "Possession date और vacant handover",
        "Registry, stamp duty और mutation clause",
        "Pending tax, electricity/water dues",
        "Easements / encroachments / tenancy details",
        "Seller द्वारा indemnity व dispute/jurisdiction clause",
        "Witnesses और proper attestation"
      ],
      en: [
        "Names, address, ID proof & full property details",
        "Title chain & 30-year record",
        "Encumbrance Certificate (loan/CERSAI check)",
        "Payment mode & bank transfer proof",
        "Possession date & vacant handover",
        "Registry, stamp duty & mutation clause",
        "Pending tax, electricity/water dues",
        "Easements / encroachments / tenancy details",
        "Seller indemnity & dispute/jurisdiction clause",
        "Witnesses & proper attestation"
      ]
    },
    will: {
      hi: [
        "Testator नाम, उम्र और sound mind declaration",
        "स्पष्ट property list और beneficiary नाम (Specific vs residue)",
        "Executor नाम/अधिकार व Minors के guardian appointment",
        "दो स्वतंत्र गवाह (Witnesses) और attestation",
        "Registration / Notary की जानकारी",
        "Prior wills का revocation clause",
        "No coercion / undue influence declaration",
        "Debts/liabilities payment direction",
        "Original will की safe custody और probate note",
        "Signature, date और place"
      ],
      en: [
        "Testator name, age & sound mind declaration",
        "Clear property list & beneficiary names (specific vs residue)",
        "Executor name/powers & guardian appointment for minors",
        "Two independent witnesses & attestation",
        "Registration / Notary details",
        "Revocation of prior wills clause",
        "No coercion / undue influence declaration",
        "Direction to pay debts/liabilities",
        "Safe custody of original will & probate note",
        "Signature, date & place"
      ]
    },
    poa: {
      hi: [
        "Principal और Agent का विवरण, ID व POA का उद्देश्य (Recitals)",
        "Specific powers (sale/bank/court/registration) स्पष्ट लिखे हों",
        "Sub-delegation की अनुमति है या नहीं",
        "Validity period और expiry",
        "Revocation clause और notice",
        "Registration / Notary और stamp",
        "Witnesses और attestation",
        "Misuse पर indemnity / accountability",
        "No interest created clause व Governing law/jurisdiction",
        "Original custody और certified copies"
      ],
      en: [
        "Principal & Agent details, ID & purpose of POA (recitals)",
        "Explicit specific powers (sale/bank/court/registration)",
        "Whether sub-delegation is allowed",
        "Validity period & expiry",
        "Revocation clause & notice",
        "Registration / Notary & stamp",
        "Witnesses & attestation",
        "Indemnity / accountability for misuse",
        "No interest created clause & governing law/jurisdiction",
        "Custody of original & certified copies"
      ]
    },
    partnership: {
      hi: [
        "Firm/LLP नाम और व्यवसाय का उद्देश्य",
        "Partners नाम और Capital contribution",
        "Profit/loss ratio, partner salary/interest व Accounts/audit",
        "प्रत्येक partner की भूमिका व Bank account operation (single/joint)",
        "नया partner जुड़ने/निकलने/expel करने के नियम",
        "Retirement, death, insolvency और dissolution clause",
        "Non-compete और confidentiality",
        "Dispute resolution / arbitration clause",
        "Registration (Registrar of Firms/LLP)",
        "Dissolution और asset distribution"
      ],
      en: [
        "Firm/LLP name & business objective",
        "Partners' names & capital contribution",
        "Profit/loss ratio, partner salary/interest & accounts/audit",
        "Each partner's role & bank operation (single/joint)",
        "Admission / retirement / expulsion rules",
        "Retirement, death, insolvency & dissolution clause",
        "Non-compete & confidentiality",
        "Dispute resolution / arbitration clause",
        "Registration (Registrar of Firms/LLP)",
        "Dissolution & asset distribution"
      ]
    },
    promissory: {
      hi: [
        "Lender और Borrower का पूरा नाम व पता",
        "Amount (अंकों और शब्दों में), Date, place व consideration",
        "Repayment timeline / EMI",
        "Interest rate और calculation",
        "Late payment penalty",
        "Proper Revenue Stamp और signatures",
        "Cheque / security / guarantor details",
        "Witness / ID proof attached",
        "Place of payment / Waiver & notices",
        "Governing law / jurisdiction"
      ],
      en: [
        "Full name & address of Lender and Borrower",
        "Amount (figures & words), date, place & consideration",
        "Repayment timeline / EMI",
        "Interest rate & calculation",
        "Late payment penalty",
        "Proper Revenue Stamp & signatures",
        "Cheque / security / guarantor details",
        "Witness / ID proof attached",
        "Place of payment / waiver & notices",
        "Governing law / jurisdiction"
      ]
    },
    insurance: {
      hi: [
        "Policy schedule, sum insured और nominee",
        "Exclusions और waiting period (खासकर health)",
        "Network hospitals / garages list",
        "Claim intimation timeline (24–48 hrs) व required documents list",
        "Premium due date और grace period",
        "Pre-existing disease disclosure",
        "Room rent / sub-limits / co-pay",
        "Cashless vs reimbursement process",
        "Portability / renewal terms",
        "Grievance Officer / Ombudsman details व fraud clause"
      ],
      en: [
        "Policy schedule, sum insured & nominee",
        "Exclusions & waiting period (especially health)",
        "Network hospitals / garages list",
        "Claim intimation timeline (24-48 hrs) & required documents",
        "Premium due date & grace period",
        "Pre-existing disease disclosure",
        "Room rent / sub-limits / co-pay",
        "Cashless vs reimbursement process",
        "Portability / renewal terms",
        "Grievance Officer / Ombudsman details & fraud clause"
      ]
    },
    vehicle: {
      hi: [
        "RC book और ownership transfer (Form 29/30)",
        "Bank NOC (अगर loan चल रहा है) व Hypothecation removal",
        "Pending challan और blacklist check",
        "Insurance transfer / NOC व PUC/Fitness certificate",
        "Engine / Chassis number मिलान",
        "Token tax और dues की जानकारी",
        "Delivery note, keys और duplicate keys",
        "Sale price और payment proof",
        "Warranty / return condition",
        "RTO transfer timeline / penalty"
      ],
      en: [
        "RC book & ownership transfer (Form 29/30)",
        "Bank NOC (if loan active) & hypothecation removal",
        "Pending challan & blacklist check",
        "Insurance transfer/NOC & PUC/Fitness certificate",
        "Engine / chassis number match",
        "Token tax & dues details",
        "Delivery note, keys & duplicate keys",
        "Sale price & payment proof",
        "Warranty / return condition",
        "RTO transfer timeline / penalty"
      ]
    },
    contractor: {
      hi: [
        "Scope of work और approved drawing/design",
        "Material quality और brand specifications",
        "Payment milestones (advance/slab/retention/final)",
        "Timeline और delay penalty clause",
        "Labour safety, site responsibility व sub-contracting permission",
        "Extra work / variations का written approval",
        "Warranty / defect liability period",
        "Advance refund और termination clause",
        "Third-party damage / indemnity व cleanup/handover/snag list",
        "Dispute forum / jurisdiction"
      ],
      en: [
        "Scope of work & approved drawing/design",
        "Material quality & brand specifications",
        "Payment milestones (advance/slab/retention/final)",
        "Timeline & delay penalty clause",
        "Labour safety, site responsibility & sub-contracting permission",
        "Written approval for extra work / variations",
        "Warranty / defect liability period",
        "Advance refund & termination clause",
        "Third-party damage/indemnity & cleanup/handover/snag list",
        "Dispute forum / jurisdiction"
      ]
    },
    nda: {
      hi: [
        "Parties का नाम और effective date",
        "Confidential information की परिभाषा व exclusions",
        "Permitted use (सिर्फ project के लिए) व no license/obligation to disclose",
        "Non-compete / non-solicit की सीमा",
        "IP / Copyright ownership clause",
        "Return / destruction of information",
        "Duration (कितने साल तक valid)",
        "Breach पर penalty / injunction / remedy",
        "Governing law / jurisdiction",
        "Entire agreement / amendment"
      ],
      en: [
        "Parties' names & effective date",
        "Definition of confidential information & exclusions",
        "Permitted use (project only) & no license/obligation to disclose",
        "Limits of non-compete/non-solicit",
        "IP / Copyright ownership clause",
        "Return / destruction of information",
        "Duration (how many years valid)",
        "Penalty / injunction / remedy on breach",
        "Governing law / jurisdiction",
        "Entire agreement / amendment"
      ]
    },
    court_poa: {
      hi: [
        "Court का नाम और Case Number",
        "Party / Applicant का नाम और पता",
        "Advocate / Agent का नाम व Bar Reg No.",
        "Authority (appear/plead/settle) व file/sign/withdraw की शक्ति",
        "Compromise / compromise decree की सीमा",
        "Notary / Court stamp और date",
        "Witnesses / attestation",
        "Withdrawal / change advocate clause",
        "Ratification of acts",
        "Original Vakalatnama की custody व court acknowledgement"
      ],
      en: [
        "Court name & Case Number",
        "Party / Applicant name & address",
        "Advocate / Agent name & Bar Reg No.",
        "Authority (appear/plead/settle) & power to file/sign/withdraw",
        "Limits on compromise / compromise decree",
        "Notary / Court stamp & date",
        "Witnesses / attestation",
        "Withdrawal / change advocate clause",
        "Ratification of acts",
        "Custody of original Vakalatnama & court acknowledgement"
      ]
    }
  };

  /* ============================================================
     POINT 2: MY CASE TAB — REMOVE Copy CNR, Share CNR, Clear
     ============================================================ */
  window.renderCaseTracker = function(){
    var panel = document.getElementById('casetrack');
    if(!panel) return;
    var isEn = lc() === 'en';

    var T = isEn ? {
      title:"🔍 Instant Case Status by CNR Number",
      subtitle:"Enter 16-character CNR number (no spaces/hyphens) — e.g. MHAU010012342023",
      ph:"16-CHARACTER CNR NUMBER",
      lbl:"Case Name / Label (Optional)",
      cnt:"chars",
      save:"💾 Save CNR",
      direct:"⚡ 1-Click Case Status (Free)",
      official:"🌐 Open on Official eCourts (CAPTCHA)",
      fallback:"If 1-Click link doesn't open status, use Official eCourts and enter CAPTCHA (CNR is copied automatically).",
      savedTitle:"📁 My Saved CNRs",
      savedEmpty:"No CNR saved yet.",
      privacy:"Your saved CNRs and labels stay only on this phone (no server tracking).",
      whereTitle:"❓ Where to find CNR Number?",
      whereList:[
        "Top of Court receipt / summons / order copy",
        "Via eCourts Services App or services.ecourts.gov.in",
        "In FIR / Chargesheet / Advocate case papers",
        "Format: 16 characters (State/District code + Case No. + Year)"
      ],
      altTitle:"🌐 Other Official Status Links",
      altLinks:[
        ["eCourts Services App","https://play.google.com/store/apps/details?id=in.gov.ecourts.eCourtsServices"],
        ["NJDG Portal","https://njdg.ecourts.gov.in/njdg_v3/"],
        ["Supreme Court Status","https://main.sci.gov.in/case-status"],
        ["eCourts Main","https://ecourts.gov.in"]
      ]
    } : {
      title:"🔍 CNR Number से Turant Case Status",
      subtitle:"16 अक्षरों का CNR नंबर डालें (बिना स्पेस/हाइफ़न) — जैसे: MHAU010012342023",
      ph:"16-CHARACTER CNR NUMBER",
      lbl:"केस का नाम / Label (Optional)",
      cnt:"अक्षर",
      save:"💾 Save CNR",
      direct:"⚡ 1-Click Case Status (Free)",
      official:"🌐 Official eCourts पर खोलें (CAPTCHA)",
      fallback:"अगर 1-Click link पर status न खुले, तो Official eCourts खोलें और CAPTCHA भरें (CNR अपने आप copy हो जाएगा)।",
      savedTitle:"📁 मेरे Saved CNRs",
      savedEmpty:"अभी कोई CNR save नहीं किया है।",
      privacy:"आपके Saved CNR और labels सिर्फ इसी फोन में save होते हैं (कोई server tracking नहीं)।",
      whereTitle:"❓ CNR Number कहाँ मिलेगा?",
      whereList:[
        "कोर्ट की Receipt / Summons / Order copy के ऊपर",
        "eCourts Services App या services.ecourts.gov.in पर search करके",
        "FIR / Chargesheet / Advocate के केस papers में",
        "Format: 16 characters (State/District code + Case No. + Year)"
      ],
      altTitle:"🌐 अन्य Official Status Links",
      altLinks:[
        ["eCourts Services App","https://play.google.com/store/apps/details?id=in.gov.ecourts.eCourtsServices"],
        ["NJDG Portal","https://njdg.ecourts.gov.in/njdg_v3/"],
        ["Supreme Court Status","https://main.sci.gov.in/case-status"],
        ["eCourts Main","https://ecourts.gov.in"]
      ]
    };

    var whereHtml = T.whereList.map(function(w){ return '<li>'+esc(w)+'</li>'; }).join('');
    var altHtml = T.altLinks.map(function(l){
      return '<a class="cx-alt-link" target="_blank" rel="noopener noreferrer" href="'+esc(l[1])+'">'+esc(l[0])+' ↗</a>';
    }).join('');

    // Note: NO Copy CNR, NO Share CNR, NO Clear buttons
    panel.innerHTML =
      '<div class="card" style="border:1px solid var(--accent);">' +
        '<h2>' + esc(T.title) + '</h2>' +
        '<p style="font-size:12px;color:var(--muted);margin-bottom:8px;">' + esc(T.subtitle) + '</p>' +
        '<div class="cx-input-wrap">' +
          '<input id="quickCnr" maxlength="16" placeholder="' + esc(T.ph) + '" oninput="cxOnInput()" autocomplete="off" autocapitalize="characters" spellcheck="false" />' +
          '<button type="button" class="cx-inner-btn" onclick="cxPaste()">Paste</button>' +
        '</div>' +
        '<div class="cx-counter" id="cxCounter">0 / 16 ' + esc(T.cnt) + '</div>' +
        '<div class="cx-err" id="cxErr"></div>' +
        '<label style="margin-top:6px;">' + esc(T.lbl) + '</label>' +
        '<input id="cxLabel" maxlength="60" placeholder="' + esc(T.lbl) + '" autocomplete="off" />' +
        '<div class="cx-row">' +
          '<button type="button" class="action green" onclick="cxOpenDirect()">' + esc(T.direct) + '</button>' +
          '<button type="button" class="action" onclick="cxOpenOfficial()">' + esc(T.official) + '</button>' +
        '</div>' +
        '<div class="cx-row">' +
          '<button type="button" class="action" style="background:#7c3aed;" onclick="cxSaveCnr()">' + esc(T.save) + '</button>' +
        '</div>' +
        '<p style="font-size:11.5px;color:#94a3b8;margin-top:7px;">' + esc(T.fallback) + '</p>' +
      '</div>' +
      '<div class="card">' +
        '<h3>' + esc(T.savedTitle) + '</h3>' +
        '<div id="cxSavedList" style="margin-top:6px;"></div>' +
        '<p style="font-size:11.5px;color:#94a3b8;margin-top:8px;">' + esc(T.privacy) + '</p>' +
      '</div>' +
      '<div class="card">' +
        '<h3>' + esc(T.whereTitle) + '</h3>' +
        '<ul style="font-size:13px;margin:6px 0 0 18px;">' + whereHtml + '</ul>' +
        '<div style="margin-top:10px;">' +
          '<h3>' + esc(T.altTitle) + '</h3>' +
          '<div class="cx-alt-grid">' + altHtml + '</div>' +
        '</div>' +
      '</div>';

    if(typeof updateCounter === 'function') updateCounter();
    if(typeof renderSavedList === 'function') renderSavedList();
  };

  /* ============================================================
     POINT 1: CITIZEN SEVA TAB — ONLY LOK ADALAT (Improved)
     ============================================================ */
  var LOK_TYPES = [
    ['money', 'Money Recovery / Udhaar', 'धन वसूली / उधार'],
    ['cheque', 'Cheque Bounce (Sec 138)', 'चेक बाउंस'],
    ['rent', 'Rent / Security Deposit', 'किराया / डिपॉजिट'],
    ['consumer', 'Consumer Complaint', 'उपभोक्ता शिकायत'],
    ['mact', 'Motor Accident Claim', 'मोटर दुर्घटना दावा'],
    ['family', 'Family / Maintenance', 'परिवार / भरण-पोषण'],
    ['bank', 'Bank / Loan Recovery', 'बैंक / लोन वसूली'],
    ['labour', 'Labour / Wages Dispute', 'श्रमिक / वेतन विवाद'],
    ['property', 'Property / Builder Dispute', 'प्रॉपर्टी / बिल्डर विवाद'],
    ['other', 'Other Compoundable Civil Matter', 'अन्य सुलह योग्य दीवानी मामला']
  ];

  function buildLokAdalat(){
    var panel = document.getElementById('citizenSeva');
    if(!panel) return;
    var isEn = lc() === 'en';

    var opts = LOK_TYPES.map(function(x){
      return '<option value="'+x[0]+'">'+(isEn?x[1]:x[2])+'</option>';
    }).join('');

    panel.innerHTML =
      '<div class="card">' +
        '<h2>' + (isEn ? 'Lok Adalat / Mediation — Eligibility & Application' : 'लोक अदालत / मध्यस्थता — पात्रता और आवेदन') + '</h2>' +
        '<p style="font-size:12px;color:var(--muted);margin-bottom:9px;">' +
          (isEn ? 'Check whether your dispute can be settled quickly through Lok Adalat with zero court fee.'
                : 'जानें कि आपका विवाद बिना कोर्ट फीस लोक अदालत में जल्दी सुलझ सकता है या नहीं।') +
        '</p>' +

        '<label>' + (isEn?'Dispute Type':'विवाद का प्रकार') + '</label>' +
        '<select id="laType">' + opts + '</select>' +

        '<div class="grid2">' +
          '<div><label>' + (isEn?'Claim Amount (₹)':'दावा राशि (₹)') + '</label><input type="number" id="laAmt" placeholder="e.g. 50000" /></div>' +
          '<div><label>' + (isEn?'Case Stage':'केस का चरण') + '</label>' +
            '<select id="laStage">' +
              '<option value="pre">' + (isEn?'Pre-Litigation (Court se pehle)':'Pre-Litigation (कोर्ट से पहले)') + '</option>' +
              '<option value="pending">' + (isEn?'Pending in Court':'कोर्ट में लंबित') + '</option>' +
              '<option value="appeal">' + (isEn?'Appeal / Execution':'अपील / निष्पादन') + '</option>' +
            '</select>' +
          '</div>' +
        '</div>' +

        '<div class="grid2">' +
          '<div><label>' + (isEn?'Both parties ready to settle?':'दोनों पक्ष सुलह को तैयार हैं?') + '</label>' +
            '<select id="laWill"><option value="yes">' + (isEn?'Yes':'हाँ') + '</option><option value="maybe">' + (isEn?'Maybe / Need counselling':'शायद / समझाना होगा') + '</option><option value="no">' + (isEn?'No':'नहीं') + '</option></select>' +
          '</div>' +
          '<div><label>' + (isEn?'Court / District (optional)':'कोर्ट / जिला (optional)') + '</label><input id="laDist" placeholder="District / Court" /></div>' +
        '</div>' +

        '<button class="action" type="button" onclick="laCheck()">' + (isEn?'Check Eligibility & Generate Application':'पात्रता जांचें व आवेदन बनाएं') + '</button>' +
        '<div id="laOut"></div>' +

        '<div class="row" style="margin-top:10px;">' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://lokadalat.nic.in">Lok Adalat Portal ↗</a>' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://nalsa.gov.in">NALSA / DLSA ↗</a>' +
          '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="https://ecourts.gov.in">eCourts ↗</a>' +
        '</div>' +
      '</div>';
  }

  window.laCheck = function(){
    var isEn = lc() === 'en';
    var type = val('laType') || 'money';
    var amt = parseFloat(val('laAmt') || '0');
    var stage = val('laStage') || 'pre';
    var will = val('laWill') || 'yes';
    var dist = val('laDist') || '';

    var typeObj = LOK_TYPES.filter(function(x){ return x[0] === type; })[0] || LOK_TYPES[0];
    var typeLabel = isEn ? typeObj[1] : typeObj[2];

    var out = document.getElementById('laOut');
    if(!out) return;

    var willing = (will !== 'no');
    var eligible = willing;

    var stageNote = isEn
      ? (stage === 'pre' ? 'Pre-litigation: You can approach Lok Adalat / DLSA directly before filing suit.'
         : stage === 'pending' ? 'Pending case: Court can refer matter u/s 89 CPC to Lok Adalat/mediation.'
         : 'Appeal/Execution: Only compromiseable matters can be referred.')
      : (stage === 'pre' ? 'Pre-litigation: केस फाइल करने से पहले सीधे Lok Adalat/DLSA जा सकते हैं।'
         : stage === 'pending' ? 'लंबित केस: कोर्ट Sec 89 CPC के तहत Lok Adalat/mediation को भेज सकता है।'
         : 'अपील/निष्पादन: केवल सुलह योग्य मामले ही भेजे जा सकते हैं।');

    var feeNote = (stage === 'pre' && eligible)
      ? (isEn ? 'No court fee. If a suit was already filed and settled in Lok Adalat, court fee is refunded.'
              : 'कोई कोर्ट फीस नहीं। यदि सूट फाइल हो चुका है और Lok Adalat में सुलझता है, तो कोर्ट फीस वापस मिलती है।')
      : (isEn ? 'No separate Lok Adalat fee; regular court fee rules apply to pending cases.'
              : 'Lok Adalat की अलग फीस नहीं; लंबित केस में सामान्य कोर्ट फीस नियम लागू।');

    var docsList = isEn
      ? ['ID & Address proof', 'Written brief facts / complaint / plaint', 'Payment proof / invoices / receipts', 'Notice copy (if any)', 'Supporting documents/evidence list', 'Authority letter / Vakalatnama (if represented)']
      : ['ID व Address proof', 'लिखित तथ्य / शिकायत / वादपत्र', 'भुगतान प्रमाण / इनवॉइस / रसीदें', 'नोटिस कॉपी (यदि हो)', 'सहायक दस्तावेज़ / साक्ष्य सूची', 'अधिकार पत्र / वकालतनामा (यदि वकील द्वारा)'];

    var h = '<div class="result-box"><h3>' + (isEn?'Lok Adalat Eligibility Result':'लोक अदालत पात्रता परिणाम') + '</h3>' +
      '<p><strong>' + (isEn?'Dispute':'विवाद') + ':</strong> ' + esc(typeLabel) + (amt ? ' — ₹' + amt.toLocaleString('en-IN') : '') + '</p>' +
      '<p><strong>' + (isEn?'Status':'स्थिति') + ':</strong> ' + (eligible
        ? (isEn ? '✅ Eligible / Suitable for Lok Adalat (mutual settlement required).' : '✅ Lok Adalat के लिए पात्र/उपयुक्त (आपसी सहमति आवश्यक)।')
        : (isEn ? '⚠️ Mutual willingness ke bina Lok Adalat settle nahi kar sakta.' : '⚠️ आपसी इच्छा के बिना Lok Adalat सुलह नहीं कर सकता।')) + '</p>' +
      '<p style="font-size:12.5px;color:#cbd5e1;">' + esc(stageNote) + '</p>' +
      '<p style="font-size:12.5px;color:#cbd5e1;"><strong>' + (isEn?'Fee:':'फीस:') + '</strong> ' + esc(feeNote) + '</p>' +
      '<div class="v85-la-box"><strong>' + (isEn?'Key Benefits:':'मुख्य लाभ:') + '</strong><ul class="v85-la-list">' +
        (isEn
          ? '<li>Fast settlement without lengthy trial</li><li>No appeal against Lok Adalat award (final & binding)</li><li>Same enforceability as civil court decree</li><li>Amicable solution, saves time & cost</li>'
          : '<li>लंबे ट्रायल के बिना जल्दी समझौता</li><li>Lok Adalat के अवार्ड पर अपील नहीं (अंतिम व बाध्यकारी)</li><li>सिविल कोर्ट डिक्री जैसी ही प्रवर्तनीयता</li><li>आपसी समाधान, समय व खर्च की बचत</li>') +
      '</ul></div>' +
      '<div class="v85-la-box"><strong>' + (isEn?'Documents Needed:':'ज़रूरी दस्तावेज़:') + '</strong><ul class="v85-la-list">' +
        docsList.map(function(d){ return '<li>'+esc(d)+'</li>'; }).join('') +
      '</ul></div>';

    if(eligible){
      var draft = 'APPLICATION FOR REFERENCE TO LOK ADALAT / MEDIATION\n' +
        'Date: ' + new Date().toLocaleDateString('en-IN') + '\n\n' +
        'To,\nThe Secretary / Presiding Officer,\nDistrict Legal Services Authority (DLSA)' + (dist ? ', ' + dist : '') + '\n\n' +
        'Subject: Application for settlement through Lok Adalat / Mediation\n\n' +
        'Respected Sir/Madam,\n' +
        '1. Dispute type: ' + typeLabel + (amt ? ' (Amount: Rs. ' + amt + ')' : '') + '.\n' +
        '2. Stage: ' + (stage==='pre'?'Pre-litigation':(stage==='pending'?'Pending in Court':'Appeal/Execution')) + '.\n' +
        '3. Both parties are willing to explore amicable settlement through Lok Adalat / Mediation.\n' +
        '4. Kindly list the matter before the Lok Adalat / Mediation Centre.\n\n' +
        'Applicant Signature: __________\nMobile: __________';
      window._laDraft = draft;
      h += '<div class="draft-output" style="display:block;">' + esc(draft) + '</div>' +
        '<div class="row" style="margin-top:6px;">' +
          '<button class="action green" type="button" onclick="laCopy()">📋 Copy Application</button>' +
          '<button class="action" type="button" onclick="laSave()">💾 Save to Diary</button>' +
          '<button class="action gray" type="button" onclick="window.print()">🖨️ Print</button>' +
        '</div>';
    } else {
      h += '<div class="v85-la-box"><strong>' + (isEn?'Tip:':'सुझाव:') + '</strong> ' +
        (isEn ? 'DLSA mediation counsellor can help communicate with the other side; still if settlement is not possible, regular court remedy remains.'
              : 'DLSA मध्यस्थता सलाहकार दूसरे पक्ष से बात करने में मदद कर सकता है; सुलह न होने पर सामान्य कोर्ट उपाय बना रहता है।') + '</div>';
    }
    h += '</div>';
    out.innerHTML = h;
  };

  window.laCopy = function(){ if(window._laDraft) copySafe(window._laDraft, 'Application copied!'); };
  window.laSave = function(){ if(window._laDraft) saveDiary(window._laDraft); };

  function rebuildCitizenTab(){
    var panel = document.getElementById('citizenSeva');
    if(!panel) return;
    var tabBtn = document.getElementById('citizenTabBtn');
    if(tabBtn) tabBtn.innerText = lc()==='en' ? '6. Lok Adalat' : '6. लोक अदालत';
    buildLokAdalat();
  }

  /* ============================================================
     POINT 5: HELPLINES — remove curved badge, merge category, keep numbering
     ============================================================ */
  var helpFilter = 'all';
  function getHelpCat(num){
    num = String(num||'').trim();
    if(num === '15100') return 'legal';
    if(['112','100','101','102','108','104','1075','1078','1073','1033'].indexOf(num)!==-1) return 'emergency';
    if(['181','1091','7827170170','1098','18004198588'].indexOf(num)!==-1) return 'women';
    if(['1930','1915'].indexOf(num)!==-1) return 'cyber';
    if(['14567','14416','14555','14566','18001801104','1800110088','14434'].indexOf(num)!==-1) return 'social';
    return 'civic';
  }

  window.renderHelplines = function(){
    var listBox = document.getElementById('helplineList');
    if(!listBox || !window.HELPLINES_V84) return;
    var isEn = lc() === 'en';

    // Ensure category chips work with our filter
    var wrap = document.getElementById('lxHelpChips');
    if(wrap){
      wrap.querySelectorAll('.lx-hchip').forEach(function(b){
        var c = b.getAttribute('data-c') || 'all';
        b.onclick = function(){
          helpFilter = c;
          wrap.querySelectorAll('.lx-hchip').forEach(function(x){ x.classList.remove('active'); });
          b.classList.add('active');
          window.renderHelplines();
        };
      });
    }

    var list = window.HELPLINES_V84.filter(function(x){
      if(helpFilter === 'all') return true;
      return getHelpCat(x.num) === helpFilter;
    });

    if(!list.length){
      listBox.innerHTML = '<div class="map-card">' + (isEn?'No helpline found.':'कोई हेल्पलाइन नहीं मिली।') + '</div>';
      return;
    }

    var h = '';
    list.forEach(function(x, idx){
      var num = String(x.num||'').trim();
      var name = isEn ? x.name_en : x.name_hi;
      var cat = isEn ? x.cat_en : x.cat_hi;
      var desc = isEn ? x.desc_en : x.desc_hi;
      var serial = idx + 1;

      var callBtn = '<a class="link-btn" style="background:#16a34a;color:#fff;" href="tel:'+esc(num)+'">📞 Call '+esc(x.disp)+'</a>';
      var siteBtn = x.url ? '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="'+esc(x.url)+'">🌐 Website ↗</a>' : '';

      // No curved badge; number + category merged into text lines
      h += '<div class="map-card">' +
           '<div class="v85-help-title">' + serial + '. ' + esc(name) + '</div>' +
           '<div class="v85-help-sub"><strong>' + esc(cat) + ':</strong> ' + esc(desc) + '</div>' +
           '<div>' + callBtn + siteBtn + '</div>' +
           '</div>';
    });
    listBox.innerHTML = h;
  };

  /* ============================================================
     HOOKS & INIT
     ============================================================ */
  var origShowTab = window.showTab;
  if(typeof origShowTab === 'function'){
    window.showTab = function(id, btn){
      origShowTab(id, btn);
      if(id === 'citizenSeva'){
        setTimeout(function(){
          rebuildCitizenTab();
        }, 30);
      }
      if(id === 'casetrack'){
        setTimeout(function(){
          window.renderCaseTracker();
        }, 30);
      }
      if(id === 'lawlib'){
        setTimeout(function(){
          window.renderHelplines();
          window.renderBooks();
        }, 30);
      }
      if(id === 'checklist'){
        setTimeout(function(){
          if(document.getElementById('docSelect') && document.getElementById('docSelect').value){
            window.renderChecklist();
          }
        }, 30);
      }
      if(id === 'triage'){
        setTimeout(function(){
          if(document.getElementById('issueSelect') && document.getElementById('issueSelect').value){
            window.renderTriage();
          }
        }, 30);
      }
    };
  }

  var origSetLang = window.setLang;
  if(typeof origSetLang === 'function'){
    window.setLang = function(l){
      origSetLang(l);
      setTimeout(function(){
        if(document.getElementById('citizenSeva')){
          var activeCs = document.querySelector('#citizenSeva');
          if(activeCs) rebuildCitizenTab();
        }
        window.renderHelplines();
        window.renderBooks();
      }, 40);
    };
  }

  function enforce(){
    // Citizen tab: if old subtabs/subpanels still present, replace with Lok Adalat only
    var cs = document.getElementById('citizenSeva');
    if(cs){
      var oldSub = document.getElementById('csSubtabs');
      var oldPanels = document.getElementById('csPanels');
      if(oldSub || oldPanels){
        buildLokAdalat();
      }
    }
    // Helplines: remove old badge boxes if somehow present
    var helpCards = document.querySelectorAll('#helplineList .map-card .badge');
    if(helpCards.length){
      window.renderHelplines();
    }
  }

  function init(){
    enforce();
    // Rebuild if tab already open
    if(document.getElementById('citizenSeva') && document.getElementById('citizenSeva').classList.contains('active')){
      rebuildCitizenTab();
    }
    window.renderHelplines();
    window.renderBooks();
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  // Periodic safety cleanup for dynamically injected legacy elements
  setInterval(function(){
    var oldSub = document.getElementById('csSubtabs');
    if(oldSub) buildLokAdalat();
  }, 1200);
})();