(function(){
  if(window._v84Loaded) return;
  window._v84Loaded = true;

  function esc(s){
    if(window.ldEsc) return window.ldEsc(s);
    return String(s==null?'':s).replace(/[&<>"']/g,function(m){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m];
    });
  }
  function lc(){ return (typeof lang!=='undefined' && lang==='en')?'en':'hi'; }
  function val(id){ var e=document.getElementById(id); return e?e.value.trim():''; }

  /* ============================================================
     1. EXPANDED CHECKLIST DATA (15 Docs, 10-12 clauses each)
     ============================================================ */
  window.CHECKLIST_DATA = {
    rent: {
      hi: [
        "दोनों पक्षों (Landlord/Tenant) के नाम, पता और ID proof",
        "प्रॉपर्टी का पूरा पता, फ्लैट/मकान नंबर और inventory list",
        "किराया राशि, due date और payment mode (Bank transfer preferred)",
        "Security Deposit राशि और vacate के बाद refund timeline",
        "Lock-in period और Notice Period (दोनों पक्षों के लिए)",
        "बिजली, पानी, मेंटेनेंस और society charges की जिम्मेदारी",
        "Yearly rent escalation clause (% में वृद्धि)",
        "Repairs, whitewash और structural damage की जिम्मेदारी",
        "Sub-letting / guest / family members रहने का clause",
        "Unlawful eviction / proper notice clause",
        "Police verification और agreement registration/stamp duty",
        "Dispute resolution / jurisdiction clause"
      ],
      en: [
        "Names, address & ID proof of Landlord and Tenant",
        "Full property address, flat/house no. & inventory list",
        "Rent amount, due date & payment mode (bank transfer preferred)",
        "Security Deposit amount & refund timeline after vacating",
        "Lock-in period & Notice Period for both parties",
        "Responsibility for electricity, water, maintenance & society charges",
        "Yearly rent escalation clause (% increase)",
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
        "Probation period और confirmation criteria",
        "Working hours, weekly offs और leave policy",
        "Notice period और termination clause (दोनों तरफ से)",
        "PF, ESI, Gratuity और statutory benefits",
        "Variable pay/bonus की शर्तें और payout timeline",
        "Non-compete / Non-solicit / Confidentiality की सीमा",
        "Salary payment date और delay पर interest/penalty",
        "IP / Invention ownership clause",
        "POSH policy / Grievance redressal mechanism",
        "Dispute jurisdiction (City/State)"
      ],
      en: [
        "Designation, reporting manager, duties & work location",
        "CTC breakup (Basic, HRA, allowances, variable pay)",
        "Probation period & confirmation criteria",
        "Working hours, weekly offs & leave policy",
        "Notice period & termination clause (both sides)",
        "PF, ESI, Gratuity & statutory benefits",
        "Variable pay/bonus conditions & payout timeline",
        "Limits of Non-compete / Non-solicit / Confidentiality",
        "Salary payment date & interest/penalty on delay",
        "IP / Invention ownership clause",
        "POSH policy / Grievance redressal mechanism",
        "Dispute jurisdiction (City/State)"
      ]
    },
    loan: {
      hi: [
        "Lender और Borrower का पूरा नाम, पता और KYC",
        "Principal amount और disbursement date + Bank transfer proof",
        "Interest rate (flat/reducing) और APR की स्पष्टता",
        "Processing fee, insurance और अन्य charges",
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
        "Lender & Borrower full name, address & KYC",
        "Principal amount, disbursement date & bank transfer proof",
        "Clear interest rate (flat/reducing) & APR",
        "Processing fee, insurance & other charges",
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
        "Deliverables और acceptance criteria",
        "Total fee, milestone payments और advance %",
        "Revision limit और extra revisions का charge",
        "Payment timeline (invoice के कितने दिन में) और late fee",
        "IP/Copyright transfer full payment के बाद",
        "Confidentiality / NDA clause",
        "Portfolio / credit rights",
        "Delay penalty, cancellation और refund policy",
        "Indemnity और liability cap",
        "Force majeure clause",
        "Dispute resolution / jurisdiction"
      ],
      en: [
        "Scope of Work (SOW) & clear exclusions",
        "Deliverables & acceptance criteria",
        "Total fee, milestone payments & advance %",
        "Revision limit & charge for extra revisions",
        "Payment timeline after invoice & late fee",
        "IP/Copyright transfer after full payment",
        "Confidentiality / NDA clause",
        "Portfolio / credit rights",
        "Delay penalty, cancellation & refund policy",
        "Indemnity & liability cap",
        "Force majeure clause",
        "Dispute resolution / jurisdiction"
      ]
    },
    builder: {
      hi: [
        "RERA registration number और project details",
        "Carpet area / built-up area / super area की स्पष्टता",
        "Possession date और grace period",
        "Delay penalty / interest clause",
        "Payment plan और construction-linked terms",
        "Refund policy with interest",
        "Parking / amenities की लिखित specification",
        "Maintenance और society charges",
        "Mutation / registry / stamp duty की जिम्मेदारी",
        "Force majeure clause की सीमा",
        "Transfer / assignment clause",
        "RERA jurisdiction / consumer remedy"
      ],
      en: [
        "RERA registration number & project details",
        "Clarity on carpet / built-up / super area",
        "Possession date & grace period",
        "Delay penalty / interest clause",
        "Payment plan & construction-linked terms",
        "Refund policy with interest",
        "Written specification of parking / amenities",
        "Maintenance & society charges",
        "Mutation / registry / stamp duty responsibility",
        "Limits of force majeure clause",
        "Transfer / assignment clause",
        "RERA jurisdiction / consumer remedy"
      ]
    },
    saledeed: {
      hi: [
        "दोनों पक्षों के नाम, पता और ID proof",
        "Property का पूरा विवरण (khasra/plot/flat/boundaries)",
        "Title chain और 30 साल का record",
        "Encumbrance Certificate (loan/girvi/CERSAI check)",
        "Payment mode और bank transfer proof",
        "Possession date और vacant handover",
        "Registry, stamp duty और mutation clause",
        "Pending tax, electricity/water dues",
        "Easements / encroachments / tenancy details",
        "Seller द्वारा indemnity",
        "Dispute / jurisdiction clause",
        "Witnesses और proper attestation"
      ],
      en: [
        "Names, address & ID proof of both parties",
        "Full property details (khasra/plot/flat/boundaries)",
        "Title chain & 30-year record",
        "Encumbrance Certificate (loan/CERSAI check)",
        "Payment mode & bank transfer proof",
        "Possession date & vacant handover",
        "Registry, stamp duty & mutation clause",
        "Pending tax, electricity/water dues",
        "Easements / encroachments / tenancy details",
        "Indemnity by Seller",
        "Dispute / jurisdiction clause",
        "Witnesses & proper attestation"
      ]
    },
    will: {
      hi: [
        "Testator (वसीयतकर्ता) का नाम, उम्र और sound mind declaration",
        "स्पष्ट property list और beneficiary नाम",
        "Specific bequests vs residue",
        "Executor (निष्पादक) का नाम और अधिकार",
        "Minors के लिए guardian appointment (if any)",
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
        "Clear property list & beneficiary names",
        "Specific bequests vs residue",
        "Executor name & powers",
        "Guardian appointment for minors (if any)",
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
        "Principal (देने वाला) और Agent (पाने वाला) का विवरण व ID",
        "Recitals और POA का उद्देश्य",
        "Specific powers (sale/bank/court/registration) स्पष्ट लिखे हों",
        "Sub-delegation की अनुमति है या नहीं",
        "Validity period और expiry",
        "Revocation (वापस लेने) clause और notice",
        "Registration / Notary और stamp",
        "Witnesses और attestation",
        "Misuse पर indemnity / accountability",
        "No interest created clause (if applicable)",
        "Governing law / jurisdiction",
        "Original custody और certified copies"
      ],
      en: [
        "Principal & Agent details with ID",
        "Recitals & purpose of POA",
        "Explicit specific powers (sale/bank/court/registration)",
        "Whether sub-delegation is allowed",
        "Validity period & expiry",
        "Revocation clause & notice",
        "Registration / Notary & stamp",
        "Witnesses & attestation",
        "Indemnity / accountability for misuse",
        "No interest created clause (if applicable)",
        "Governing law / jurisdiction",
        "Custody of original & certified copies"
      ]
    },
    partnership: {
      hi: [
        "Firm/LLP का नाम और व्यवसाय का उद्देश्य",
        "Partners के नाम और Capital contribution",
        "Profit/loss ratio और partner salary/interest",
        "प्रत्येक partner की भूमिका और decision making",
        "Bank account operation (single/joint)",
        "नया partner जुड़ने/निकलने/expel करने के नियम",
        "Retirement, death, insolvency और dissolution clause",
        "Non-compete और confidentiality",
        "Dispute resolution / arbitration clause",
        "Accounts, audit और fiscal year",
        "Registration (Registrar of Firms/LLP)",
        "Dissolution और asset distribution"
      ],
      en: [
        "Firm/LLP name & business objective",
        "Partners' names & capital contribution",
        "Profit/loss ratio & partner salary/interest",
        "Each partner's role & decision making",
        "Bank operation (single/joint)",
        "Admission / retirement / expulsion rules",
        "Retirement, death, insolvency & dissolution clause",
        "Non-compete & confidentiality",
        "Dispute resolution / arbitration clause",
        "Accounts, audit & fiscal year",
        "Registration (Registrar of Firms/LLP)",
        "Dissolution & asset distribution"
      ]
    },
    promissory: {
      hi: [
        "Lender और Borrower का पूरा नाम व पता",
        "Amount (अंकों और शब्दों में) स्पष्ट",
        "Date, place और consideration",
        "Repayment timeline / EMI",
        "Interest rate और calculation",
        "Late payment penalty",
        "Proper Revenue Stamp और signatures",
        "Cheque / security / guarantor details",
        "Witness / ID proof attached",
        "Place of payment",
        "Waiver / notices",
        "Governing law / jurisdiction"
      ],
      en: [
        "Full name & address of Lender and Borrower",
        "Amount clearly in figures & words",
        "Date, place & consideration",
        "Repayment timeline / EMI",
        "Interest rate & calculation",
        "Late payment penalty",
        "Proper Revenue Stamp & signatures",
        "Cheque/security/guarantor details",
        "Witness / ID proof attached",
        "Place of payment",
        "Waiver / notices",
        "Governing law / jurisdiction"
      ]
    },
    insurance: {
      hi: [
        "Policy schedule, sum insured और nominee",
        "Exclusions और waiting period (खासकर health)",
        "Network hospitals / garages की list",
        "Claim intimation timeline (24–48 hrs)",
        "जरूरी claim documents की सूची",
        "Premium due date और grace period",
        "Pre-existing disease disclosure",
        "Room rent / sub-limits / co-pay",
        "Cashless vs reimbursement process",
        "Portability / renewal terms",
        "Grievance Officer / Ombudsman details",
        "Misrepresentation / fraud clause"
      ],
      en: [
        "Policy schedule, sum insured & nominee",
        "Exclusions & waiting period (especially health)",
        "Network hospitals / garages list",
        "Claim intimation timeline (24-48 hrs)",
        "List of required claim documents",
        "Premium due date & grace period",
        "Pre-existing disease disclosure",
        "Room rent / sub-limits / co-pay",
        "Cashless vs reimbursement process",
        "Portability / renewal terms",
        "Grievance Officer / Ombudsman details",
        "Misrepresentation / fraud clause"
      ]
    },
    vehicle: {
      hi: [
        "RC book और ownership transfer (Form 29/30)",
        "Bank NOC (अगर loan चल रहा है)",
        "Pending challan और blacklist check",
        "Insurance transfer / NOC की स्थिति",
        "PUC और Fitness certificate",
        "Engine / Chassis number मिलान",
        "Token tax और dues की जानकारी",
        "Hypothecation removal (if any)",
        "Delivery note, keys और duplicate keys",
        "Sale price और payment proof",
        "Warranty / return condition",
        "RTO transfer timeline / penalty"
      ],
      en: [
        "RC book & ownership transfer (Form 29/30)",
        "Bank NOC (if loan active)",
        "Pending challan & blacklist check",
        "Insurance transfer / NOC status",
        "PUC & Fitness certificate",
        "Engine / Chassis number match",
        "Token tax & dues details",
        "Hypothecation removal (if any)",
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
        "Payment milestones (advance / slab / retention / final)",
        "Timeline और delay penalty clause",
        "Labour safety और site responsibility",
        "Sub-contracting permission",
        "Extra work / variations का written approval",
        "Warranty / defect liability period",
        "Advance refund और termination clause",
        "Third-party damage / indemnity",
        "Cleanup, handover और snag list",
        "Dispute forum / jurisdiction"
      ],
      en: [
        "Scope of work & approved drawing/design",
        "Material quality & brand specifications",
        "Payment milestones (advance/slab/retention/final)",
        "Timeline & delay penalty clause",
        "Labour safety & site responsibility",
        "Sub-contracting permission",
        "Written approval for extra work / variations",
        "Warranty / defect liability period",
        "Advance refund & termination clause",
        "Third-party damage / indemnity",
        "Cleanup, handover & snag list",
        "Dispute forum / jurisdiction"
      ]
    },
    nda: {
      hi: [
        "Parties का नाम और effective date",
        "Confidential information की स्पष्ट परिभाषा",
        "Exclusions from confidentiality",
        "Permitted use (सिर्फ project के लिए)",
        "Non-compete / non-solicit की सीमा",
        "IP / Copyright ownership clause",
        "Return / destruction of information",
        "Duration (कितने साल तक valid)",
        "Breach पर penalty / injunction / remedy",
        "No license / obligation to disclose",
        "Governing law / jurisdiction",
        "Entire agreement / amendment"
      ],
      en: [
        "Parties' names & effective date",
        "Clear definition of confidential information",
        "Exclusions from confidentiality",
        "Permitted use (project only)",
        "Limits of non-compete/non-solicit",
        "IP / Copyright ownership clause",
        "Return / destruction of information",
        "Duration (how many years valid)",
        "Penalty / injunction / remedy on breach",
        "No license / obligation to disclose",
        "Governing law / jurisdiction",
        "Entire agreement / amendment"
      ]
    },
    court_poa: {
      hi: [
        "Court का नाम और Case Number",
        "Party / Applicant का नाम और पता",
        "Advocate / Agent का नाम व Bar Reg No.",
        "Authority (appear / plead / settle) स्पष्ट",
        "File / sign / withdraw की शक्ति",
        "Compromise / compromise decree की सीमा",
        "Notary / Court stamp और date",
        "Witnesses / attestation",
        "Withdrawal / change advocate clause",
        "Ratification of acts",
        "Original Vakalatnama की custody",
        "Court acknowledgement"
      ],
      en: [
        "Court name & Case Number",
        "Party / Applicant name & address",
        "Advocate / Agent name & Bar Reg No.",
        "Explicit authority (appear/plead/settle)",
        "Power to file / sign / withdraw",
        "Limits on compromise / compromise decree",
        "Notary / Court stamp & date",
        "Witnesses / attestation",
        "Withdrawal / change advocate clause",
        "Ratification of acts",
        "Custody of original Vakalatnama",
        "Court acknowledgement"
      ]
    }
  };

  /* ============================================================
     2. EXPANDED TRIAGE DATA (15 Issues, complete laws/steps/docs/relief)
     ============================================================ */
  window.TRIAGE_V84 = {
    salary: {
      hi: {
        title: "वेतन / PF / नौकरी के पैसे नहीं मिले",
        laws: ["Payment of Wages Act, 1936", "Industrial Disputes Act, 1947 Sec 33C(2)", "Code on Wages, 2019", "EPF & MP Act, 1952", "Payment of Gratuity Act, 1972", "State Shops & Establishments Act"],
        time: "15 दिन का written reminder; फिर Labour Court",
        helpline: "14434",
        steps: [
          "Employer को email/registered post से 15 दिन का written reminder भेजें।",
          "अपने पास appointment letter, salary slips और bank statement का proof रखें।",
          "ज़िले के Labour Commissioner कार्यालय में written complaint दें।",
          "Online complaint Shram Suvidha / Samadhan portal पर दर्ज करें।",
          "PF/ESI dues के लिए EPFiGMS grievance दर्ज करें।",
          "₹50,000+ pending हो या termination wrongful हो तो Labour/Civil Court में recovery 