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
      direct:"⚡ 1-Cl