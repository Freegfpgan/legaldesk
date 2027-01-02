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
          "₹50,000+ pending हो या termination wrongful हो तो Labour/Civil Court में recovery case करें।",
          "Conciliation fail होने पर ID Act Sec 33C(2) में recovery application दायर करें।"
        ],
        docs: [
          "Appointment Letter / Offer Letter",
          "Salary Slips / Bank Statement (salary credit proof)",
          "Attendance record / ID Card",
          "Resignation / Termination letter (if any)",
          "WhatsApp/Email reminders",
          "PF passbook / UAN details"
        ],
        relief: [
          "Pending salary + interest/compensation",
          "PF/ESI/Gratuity dues",
          "Notice pay / retrenchment compensation (if applicable)",
          "Reinstatement if wrongful termination",
          "Legal costs"
        ]
      },
      en: {
        title: "Unpaid Salary / PF / Job Dues",
        laws: ["Payment of Wages Act, 1936", "Industrial Disputes Act, 1947 Sec 33C(2)", "Code on Wages, 2019", "EPF & MP Act, 1952", "Payment of Gratuity Act, 1972", "State Shops & Establishments Act"],
        time: "15-day written reminder; then Labour Court",
        helpline: "14434",
        steps: [
          "Send a 15-day written reminder via email/registered post.",
          "Keep appointment letter, salary slips & bank statement proof ready.",
          "File written complaint with District Labour Commissioner office.",
          "Register online complaint on Shram Suvidha / Samadhan portal.",
          "Raise EPFiGMS grievance for PF/ESI dues.",
          "For dues ₹50,000+ or wrongful termination, file recovery case in Labour/Civil Court.",
          "If conciliation fails, file recovery application u/s 33C(2) ID Act."
        ],
        docs: [
          "Appointment Letter / Offer Letter",
          "Salary Slips / Bank Statement",
          "Attendance record / ID Card",
          "Resignation / Termination letter (if any)",
          "WhatsApp/Email reminders",
          "PF passbook / UAN details"
        ],
        relief: [
          "Pending salary + interest/compensation",
          "PF/ESI/Gratuity dues",
          "Notice pay / retrenchment compensation (if applicable)",
          "Reinstatement if wrongful termination",
          "Legal costs"
        ]
      }
    },
    fir: {
      hi: {
        title: "पुलिस FIR दर्ज नहीं कर रही (BNSS 2023)",
        laws: ["BNSS 2023 Sec 173 (FIR / Zero FIR)", "BNSS 2023 Sec 173(4) (SP/DCP complaint)", "BNSS 2023 Sec 175(3) (Magistrate application)", "BNSS Sec 35/47 (Arrest & grounds)", "BNS 2023 (Substantive offence)", "Article 21 & 22 Constitution"],
        time: "Zero FIR तुरंत; FIR न हो तो SP/Magistrate",
        helpline: "112",
        steps: [
          "किसी भी police station में लिखित शिकायत दें और receipt/acknowledgement लें।",
          "Zero FIR किसी भी jurisdiction में दर्ज हो सकती है—लिखित में मांग करें।",
          "SHO मना करे तो SP/DCP को Sec 173(4) BNSS के तहत registered post से शिकायत भेजें।",
          "7 दिन में action न हो तो Magistrate के सामने Sec 175(3) BNSS application दें।",
          "घटना के सभी सबूत (photo/video/medical/chats) सुरक्षित रखें।",
          "महिला/बच्चे/वरिष्ठ नागरिक/दिव्यांग को police station जाने की छूट भी है।",
          "Online complaint / e-FIR option जहाँ उपलब्ध हो, उपयोग करें।"
        ],
        docs: [
          "Written Complaint Copy + receipt",
          "ID & Address Proof",
          "Photos / Videos / CCTV / Call records",
          "Medical Report (if injured)",
          "Witness details",
          "Earlier written communication copy"
        ],
        relief: [
          "FIR / Zero FIR registration",
          "Police investigation shuru hona",
          "Magistrate order u/s 175(3) BNSS",
          "Protection / interim relief if threat",
          "Compensation (victim compensation scheme)"
        ]
      },
      en: {
        title: "Police Refusing FIR (BNSS 2023)",
        laws: ["BNSS 2023 Sec 173 (FIR / Zero FIR)", "BNSS 2023 Sec 173(4) (SP/DCP complaint)", "BNSS 2023 Sec 175(3) (Magistrate application)", "BNSS Sec 35/47", "BNS 2023", "Article 21 & 22"],
        time: "Zero FIR immediately; then SP/Magistrate",
        helpline: "112",
        steps: [
          "Give written complaint at any police station and collect receipt/acknowledgement.",
          "Demand Zero FIR in writing—can be lodged at any jurisdiction.",
          "If SHO refuses, send registered complaint to SP/DCP u/s 173(4) BNSS.",
          "If no action in 7 days, apply to Magistrate u/s 175(3) BNSS.",
          "Preserve all evidence (photo/video/medical/chats).",
          "Women/children/senior citizens/disabled can avoid visiting police station physically.",
          "Use online complaint / e-FIR option where available."
        ],
        docs: [
          "Written Complaint Copy + receipt",
          "ID & Address Proof",
          "Photos / Videos / CCTV / Call records",
          "Medical Report (if injured)",
          "Witness details",
          "Earlier written communication copy"
        ],
        relief: [
          "FIR / Zero FIR registration",
          "Start of police investigation",
          "Magistrate order u/s 175(3) BNSS",
          "Protection / interim relief if threat",
          "Victim compensation"
        ]
      }
    },
    rent: {
      hi: {
        title: "किराया / सिक्योरिटी डिपॉजिट विवाद",
        laws: ["Transfer of Property Act, 1882 (Sec 106/108)", "State Rent Control Act", "Model Tenancy Act (State)", "Indian Contract Act, 1872", "Specific Relief Act, 1963", "Registration Act, 1908"],
        time: "15–30 दिन Refund Notice; Rent Act notice period",
        helpline: "15100",
        steps: [
          "Landlord को registered post/email से 15–30 दिन का Refund Notice भेजें।",
          "Rent agreement, receipts, bank transfer proof और inventory photos attach करें।",
          "Lock-out या force हो तो police में written complaint दें।",
          "Civil Court / Rent Controller में summary suit या mediation apply करें।",
          "DLSA (15100) से मुफ्त legal aid लें अगर eligible हों।",
          "Illegal eviction पर interim injunction (Specific Relief Act) मांगें।",
          "Agreement registered न हो तो भी receipts/proof के आधार पर claim करें।"
        ],
        docs: [
          "Rent Agreement",
          "Deposit Payment Proof / Bank Statement",
          "Rent Receipts",
          "Property Photos & Inventory",
          "Notice copy + Postal receipt",
          "WhatsApp/Email communication"
        ],
        relief: [
          "Security deposit refund + interest",
          "Damages for illegal lock-out/eviction",
          "Possession with proper notice period",
          "Injunction against force eviction",
          "Legal costs"
        ]
      },
      en: {
        title: "Rent / Security Deposit Dispute",
        laws: ["Transfer of Property Act, 1882", "State Rent Control Act", "Model Tenancy Act", "Indian Contract Act, 1872", "Specific Relief Act, 1963", "Registration Act, 1908"],
        time: "15-30 day Refund Notice; Rent Act notice period",
        helpline: "15100",
        steps: [
          "Send 15-30 day Deposit Refund Notice via registered post/email.",
          "Attach rent agreement, receipts, bank transfer proof & inventory photos.",
          "If locked out/forced, file written police complaint.",
          "File summary suit or mediation before Civil Court/Rent Controller.",
          "Seek free legal aid via DLSA (15100) if eligible.",
          "Seek interim injunction against illegal eviction.",
          "Even if unregistered, claim with receipts/proof."
        ],
        docs: [
          "Rent Agreement",
          "Deposit Proof / Bank Statement",
          "Rent Receipts",
          "Property Photos & Inventory",
          "Notice copy + Postal receipt",
          "WhatsApp/Email communication"
        ],
        relief: [
          "Security deposit refund + interest",
          "Damages for illegal lock-out/eviction",
          "Possession with proper notice period",
          "Injunction against force eviction",
          "Legal costs"
        ]
      }
    },
    consumer: {
      hi: {
        title: "उपभोक्ता शिकायत (खराब सामान/सेवा)",
        laws: ["Consumer Protection Act, 2019", "Consumer Protection (E-Commerce) Rules, 2020", "Sale of Goods Act, 1930", "Indian Contract Act, 1872", "Legal Metrology Act, 2009"],
        time: "2 साल (730 दिन) limitation; mediation fast",
        helpline: "1915",
        steps: [
          "Company customer care को written complaint भेजें और ticket number लें।",
          "Invoice, warranty, defect photo/video और chat proof इकट्ठा करें।",
          "e-Daakhil portal पर free online complaint दर्ज करें।",
          "Mediation option चुनें—जल्दी settlement की संभावना।",
          "Opposite party का reply आने पर evidence submit करें।",
          "District Commission me hearing attend करें या advocate नियुक्त करें।",
          "Order के खिलाफ State Commission में appeal (45 दिन)।"
        ],
        docs: [
          "Invoice/Bill",
          "Warranty Card / Guarantee",
          "Defect Photo/Video",
          "Customer Care Chat/Email",
          "Payment proof",
          "Written complaint copy"
        ],
        relief: [
          "Refund / Replacement / Repair",
          "Mental agony compensation",
          "Litigation cost",
          "Unfair trade practice penalty",
          "Product recall / corrective action"
        ]
      },
      en: {
        title: "Consumer Complaint (Defective Product/Service)",
        laws: ["Consumer Protection Act, 2019", "E-Commerce Rules, 2020", "Sale of Goods Act, 1930", "Indian Contract Act, 1872", "Legal Metrology Act, 2009"],
        time: "2 years (730 days) limitation; mediation is faster",
        helpline: "1915",
        steps: [
          "Send written complaint to customer care and collect ticket number.",
          "Collect invoice, warranty, defect photo/video and chat proof.",
          "File free online complaint on e-Daakhil portal.",
          "Opt for mediation for faster settlement.",
          "Submit evidence upon opposite party's reply.",
          "Attend hearing before District Commission or engage advocate.",
          "Appeal to State Commission within 45 days if aggrieved."
        ],
        docs: [
          "Invoice/Bill",
          "Warranty Card / Guarantee",
          "Defect Photo/Video",
          "Customer Care Chat/Email",
          "Payment proof",
          "Written complaint copy"
        ],
        relief: [
          "Refund / Replacement / Repair",
          "Compensation for mental agony",
          "Litigation cost",
          "Penalty for unfair trade practice",
          "Product recall / corrective action"
        ]
      }
    },
    cheque: {
      hi: {
        title: "चेक बाउंस (Sec 138 NI Act)",
        laws: ["Negotiable Instruments Act, 1881 Sec 138", "NI Act Sec 139 (Presumption)", "NI Act Sec 141/142 (Company & Jurisdiction)", "BNSS 2023 Sec 223 (Complaint)", "Order XXXVII CPC (Civil recovery)"],
        time: "Return memo से 30 दिन Notice → 15 दिन payment → 30 दिन complaint",
        helpline: "15100",
        steps: [
          "Return memo आने के 30 दिन के अंदर registered post से Demand Notice भेजें।",
          "Original cheque, return memo और postal receipt सुरक्षित रखें।",
          "Opposite party को 15 दिन payment का समय मिलता है।",
          "Payment न आने पर अगले 30 दिन में Magistrate Court में complaint दायर करें।",
          "Complaint में cheque, memo, notice और receipt annex करें।",
          "Parallel civil recovery suit (Order XXXVII CPC) भी विचार करें।",
          "Company के cheque हो तो directors को Sec 141 के तहत party बनाएं।"
        ],
        docs: [
          "Original Bounced Cheque",
          "Bank Return Memo",
          "Demand Notice Copy",
          "Postal Receipt & Tracking",
          "Invoice/Debt Proof",
          "Bank Statement"
        ],
        relief: [
          "Cheque amount + interest",
          "Sec 138 में 2 साल तक imprisonment या double amount fine",
          "Legal expenses",
          "Civil decree for recovery",
          "Interim compensation u/s 143A"
        ]
      },
      en: {
        title: "Cheque Bounce (Sec 138 NI Act)",
        laws: ["NI Act Sec 138", "NI Act Sec 139", "NI Act Sec 141/142", "BNSS 2023 Sec 223", "Order XXXVII CPC"],
        time: "30 days Notice from memo → 15 days payment → 30 days complaint",
        helpline: "15100",
        steps: [
          "Send Demand Notice via registered post within 30 days of return memo.",
          "Preserve original cheque, return memo and postal receipt.",
          "Opposite party gets 15 days to pay.",
          "If unpaid, file complaint in Magistrate Court within next 30 days.",
          "Annex cheque, memo, notice and receipt with complaint.",
          "Consider parallel civil recovery suit (Order XXXVII CPC).",
          "For company cheque, implead directors u/s 141."
        ],
        docs: [
          "Original Bounced Cheque",
          "Bank Return Memo",
          "Demand Notice Copy",
          "Postal Receipt & Tracking",
          "Invoice/Debt Proof",
          "Bank Statement"
        ],
        relief: [
          "Cheque amount + interest",
          "Up to 2 years jail or double fine u/s 138",
          "Legal expenses",
          "Civil decree for recovery",
          "Interim compensation u/s 143A"
        ]
      }
    },
    cyber: {
      hi: {
        title: "ऑनलाइन धोखाधड़ी / साइबर क्राइम",
        laws: ["IT Act, 2000 (Sec 43, 66C, 66D)", "BNSS 2023 Sec 173/175", "BNS 2023 Sec 318/351", "RBI Unauthorized Transaction Guidelines", "Consumer Protection (E-Commerce) Rules, 2020"],
        time: "Golden Hour: 24–48 hrs (तुरंत 1930)",
        helpline: "1930",
        steps: [
          "तुरंत 1930 पर कॉल करें या cybercrime.gov.in पर complaint दर्ज करें।",
          "Bank को call/email करके transaction freeze/chargeback request करें (24–48 hrs)।",
          "Local police station में written complaint / Zero FIR दें।",
          "Transaction ID, UTR, fraudster UPI/mobile और screenshots save करें।",
          "Bank को written dispute letter भी भेजें (RBI guidelines के तहत)।",
          "Cyber Cell में follow-up करें और complaint number लें।",
          "Social media/loan app fraud हो तो platform पर भी report करें।"
        ],
        docs: [
          "Bank Statement",
          "UPI/UTR Screenshots",
          "Fraudster Mobile/UPI ID",
          "Chat/Call Screenshots",
          "1930 complaint acknowledgement",
          "Written complaint to bank"
        ],
        relief: [
          "Transaction freeze / chargeback",
          "Beneficiary account block",
          "FIR/Zero FIR + cyber investigation",
          "Bank liability if delay reported",
          "Recovery of defrauded amount"
        ]
      },
      en: {
        title: "Online Fraud / Cyber Crime",
        laws: ["IT Act, 2000 (Sec 43, 66C, 66D)", "BNSS 2023 Sec 173/175", "BNS 2023 Sec 318/351", "RBI Unauthorized Transaction Guidelines", "E-Commerce Rules, 2020"],
        time: "Golden Hour: 24-48 hrs (call 1930 immediately)",
        helpline: "1930",
        steps: [
          "Call 1930 immediately or complain on cybercrime.gov.in.",
          "Ask bank via call/email for transaction freeze/chargeback (24-48 hrs).",
          "Give written complaint / Zero FIR at local police station.",
          "Save Transaction ID, UTR, fraudster UPI/mobile and screenshots.",
          "Send written dispute letter to bank as per RBI guidelines.",
          "Follow up with Cyber Cell and keep complaint number.",
          "Report to platform for social media/loan app fraud."
        ],
        docs: [
          "Bank Statement",
          "UPI/UTR Screenshots",
          "Fraudster Mobile/UPI ID",
          "Chat/Call Screenshots",
          "1930 complaint acknowledgement",
          "Written complaint to bank"
        ],
        relief: [
          "Transaction freeze / chargeback",
          "Beneficiary account block",
          "FIR/Zero FIR + cyber investigation",
          "Bank liability if delay reported",
          "Recovery of defrauded amount"
        ]
      }
    },
    property: {
      hi: {
        title: "प्रॉपर्टी / बिल्डर डिले या रजिस्ट्री विवाद",
        laws: ["RERA Act, 2016", "Transfer of Property Act, 1882", "Indian Contract Act, 1872", "Specific Relief Act, 1963", "Registration Act, 1908", "Consumer Protection Act, 2019", "State Stamp Act"],
        time: "15 दिन builder/party notice; RERA complaint",
        helpline: "15100",
        steps: [
          "Builder/party को registered post से 15 दिन का written notice और compensation demand भेजें।",
          "State RERA portal पर project registration/complaint check करें।",
          "Agreement, payment receipts, allotment letter और possession papers इकट्ठा करें।",
          "RERA Authority या Civil Court में specific relief/refund case दायर करें।",
          "Consumer Commission option भी देखें (service deficiency पर)।",
          "Delay पर interest/penalty की demand स्पष्ट लिखें।",
          "Registry/title check के लिए EC/CERSAI verify करें।"
        ],
        docs: [
          "Builder Buyer Agreement",
          "Payment Receipts / Bank Proof",
          "Allotment Letter",
          "Possession / Registry Papers",
          "Notice Copy",
          "Project RERA registration details"
        ],
        relief: [
          "Possession with delay interest",
          "Refund + compensation",
          "RERA penalty on builder",
          "Specific performance / injunction",
          "Litigation costs"
        ]
      },
      en: {
        title: "Property / Builder Delay or Registry Dispute",
        laws: ["RERA Act, 2016", "Transfer of Property Act, 1882", "Indian Contract Act, 1872", "Specific Relief Act, 1963", "Registration Act, 1908", "Consumer Protection Act, 2019", "State Stamp Act"],
        time: "15-day builder/party notice; RERA complaint",
        helpline: "15100",
        steps: [
          "Send 15-day registered notice demanding possession/refund/compensation.",
          "Check project registration/complaint on State RERA portal.",
          "Collect agreement, payment receipts, allotment letter and possession papers.",
          "File specific relief/refund case before RERA Authority or Civil Court.",
          "Consider Consumer Commission for service deficiency.",
          "Clearly claim interest/penalty for delay.",
          "Verify EC/CERSAI for title/encumbrance check."
        ],
        docs: [
          "Builder Buyer Agreement",
          "Payment Receipts / Bank Proof",
          "Allotment Letter",
          "Possession / Registry Papers",
          "Notice Copy",
          "Project RERA registration details"
        ],
        relief: [
          "Possession with delay interest",
          "Refund + compensation",
          "RERA penalty on builder",
          "Specific performance / injunction",
          "Litigation costs"
        ]
      }
    },
    women: {
      hi: {
        title: "महिला सुरक्षा / घरेलू हिंसा / उत्पीड़न",
        laws: ["Protection of Women from Domestic Violence Act, 2005", "BNS 2023 Women Provisions (Sec 74, 75, 78, 79, 85, 86)", "POSH Act, 2013", "Dowry Prohibition Act, 1961", "BNSS 2023 Sec 144 (Maintenance)", "Article 21 & 15 Constitution"],
        time: "Emergency तुरंत 112/181; Protection Order जल्दी",
        helpline: "181",
        steps: [
          "आपात स्थिति में 112 या Women Helpline 181 पर कॉल करें।",
          "नजदीकी One Stop Centre / Mahila Thana या Police में written complaint दें।",
          "Medical examination/चोट के proof और messages सुरक्षित रखें।",
          "Magistrate या DLSA से Protection Order/Residence Order के लिए apply करें।",
          "Maintenance के लिए BNSS 144 application दायर करें।",
          "Workplace harassment हो तो Internal Committee (POSH) में complaint दें।",
          "DLSA (15100) से free legal aid और shelter home सहायता लें।"
        ],
        docs: [
       "Written Complaint",
          "ID & Address Proof",
          "Medical Report / Injury Photos",
          "Chats / Call Records",
          "Marriage / rent / ownership proof (if applicable)",
          "Witness details"
        ],
        relief: [
          "Protection Order + Residence Order",
          "Maintenance / compensation",
          "Custody order (if children involved)",
          "Criminal action against accused",
          "Shelter / medical / legal aid support"
        ]
      },
      en: {
        title: "Women Safety / Domestic Violence / Harassment",
        laws: ["Domestic Violence Act, 2005", "BNS 2023 Women Provisions", "POSH Act, 2013", "Dowry Prohibition Act, 1961", "BNSS 2023 Sec 144", "Article 21 & 15"],
        time: "Emergency call 112/181; seek Protection Order fast",
        helpline: "181",
        steps: [
          "In emergency call 112 or Women Helpline 181.",
          "File written complaint at nearest One Stop Centre / Mahila Thana / Police.",
          "Preserve medical reports/injury photos and messages.",
          "Apply to Magistrate or DLSA for Protection/Residence Order.",
          "File BNSS 144 application for maintenance.",
          "For workplace harassment, complain to Internal Committee (POSH).",
          "Seek free legal aid and shelter support via DLSA (15100)."
        ],
        docs: [
          "Written Complaint",
          "ID & Address Proof",
          "Medical Report / Injury Photos",
          "Chats / Call Records",
          "Marriage / rent / ownership proof (if applicable)",
          "Witness details"
        ],
        relief: [
          "Protection Order + Residence Order",
          "Maintenance / compensation",
          "Custody order (if children involved)",
          "Criminal action against accused",
          "Shelter / medical / legal aid support"
        ]
      }
    },
    traffic: {
      hi: {
        title: "ट्रैफिक चालान / RTO विवाद",
        laws: ["Motor Vehicles Act, 1988 (Amended 2019)", "Central Motor Vehicles Rules, 1989", "State Motor Vehicle Rules", "BNSS 2023 (Court challan)", "IT Act, 2000 (DigiLocker validity)"],
        time: "Challan dispute 30–60 दिन; virtual court option",
        helpline: "1033",
        steps: [
          "e-Challan portal पर vehicle number से challan photo और location verify करें।",
          "गलत/duplicate challan हो तो online grievance या Traffic Police/Court में objection दें।",
          "DL/RC documents DigiLocker/mParivahan में रखें (legally valid है)।",
          "Court challan case में Traffic Court / Virtual Court में appearance/plea file करें।",
          "Sold vehicle का challan हो तो sale proof + Form 29/30 दिखाएं।",
          "Duplicate challan पर cancellation request लिखित में दें।",
          "Fine payment के बाद receipt सुरक्षित रखें।"
        ],
        docs: [
          "Challan Copy / Number",
          "RC & DL Copy",
          "Insurance / PUC",
          "Proof of payment / vehicle sale (if disputed)",
          "e-Challan screenshots",
          "DigiLocker/mParivahan copy"
        ],
        relief: [
          "Wrong challan cancellation",
          "Fine reduction / court plea",
          "License/RC clean status",
          "Virtual court disposal",
          "Refund of duplicate payment"
        ]
      },
      en: {
        title: "Traffic Challan / RTO Dispute",
        laws: ["Motor Vehicles Act, 1988 (Amended 2019)", "CMVR, 1989", "State Motor Vehicle Rules", "BNSS 2023", "IT Act, 2000 (DigiLocker)"],
        time: "Challan dispute within 30-60 days; virtual court option",
        helpline: "1033",
        steps: [
          "Verify challan photo/location on e-Challan portal using vehicle number.",
          "For wrong/duplicate challan, raise online grievance or object before Traffic Police/Court.",
          "Keep DL/RC in DigiLocker/mParivahan (legally valid).",
          "For court challan, file appearance/plea in Traffic Court / Virtual Court.",
          "For sold vehicle, show sale proof + Form 29/30.",
          "Request written cancellation for duplicate challan.",
          "Keep payment receipt safe."
        ],
        docs: [
          "Challan Copy / Number",
          "RC & DL Copy",
          "Insurance / PUC",
          "Proof of payment / vehicle sale (if disputed)",
          "e-Challan screenshots",
          "DigiLocker/mParivahan copy"
        ],
        relief: [
          "Wrong challan cancellation",
          "Fine reduction / court plea",
          "Clean DL/RC status",
          "Virtual court disposal",
          "Refund of duplicate payment"
        ]
      }
    },
    pf: {
      hi: {
        title: "PF / EPFO पैसे नहीं निकल रहे",
        laws: ["EPF & MP Act, 1952", "EPF Scheme, 1952", "Employees' Pension Scheme, 1995", "EPFO Grievance Mechanism", "Industrial Disputes Act, 1947"],
        time: "Claim reject होने पर EPFiGMS grievance",
        helpline: "14434",
        steps: [
          "UAN और KYC (Aadhaar/Bank/PAN) EPFO portal पर verify/seed करें।",
          "Employer से exit date / Form 11 या 19 update करवाएं।",
          "Online claim raise करें; reject होने पर reason check करें।",
          "EPFiGMS पर grievance दर्ज करें।",
          "Regional PF Commissioner को written complaint भेजें।",
          "Bank KYC और cancelled cheque सही से अपलोड करें।",
          "Pension (EPS) claim अलग से फाइल करें यदि eligible हों।"
        ],
        docs: [
          "UAN & Password",
          "Aadhaar / Bank / PAN KYC",
          "Cancelled Cheque / Passbook",
          "Joining / Resignation proof",
          "Claim rejection screenshot/reason",
          "EPFiGMS acknowledgement"
        ],
        relief: [
          "PF / Pension withdrawal",
          "Rejected claim reason fix",
          "Arrears + interest",
          "Employer default action",
          "Grievance escalation"
        ]
      },
      en: {
        title: "PF / EPFO Withdrawal Issue",
        laws: ["EPF & MP Act, 1952", "EPF Scheme, 1952", "EPS, 1995", "EPFO Grievance Mechanism", "Industrial Disputes Act, 1947"],
        time: "EPFiGMS grievance if claim rejected",
        helpline: "14434",
        steps: [
          "Verify/seed UAN and KYC (Aadhaar/Bank/PAN) on EPFO portal.",
          "Ask employer to update exit date / Form 11 or 19.",
          "Raise online claim; if rejected, check reason.",
          "File grievance on EPFiGMS.",
          "Send written complaint to Regional PF Commissioner.",
          "Ensure bank KYC and cancelled cheque are correctly uploaded.",
          "File separate pension (EPS) claim if eligible."
        ],
        docs: [
          "UAN & Password",
          "Aadhaar/Bank/PAN KYC",
          "Cancelled Cheque/Passbook",
          "Joining/Resignation proof",
          "Claim rejection proof",
          "EPFiGMS acknowledgement"
        ],
        relief: [
          "PF/Pension withdrawal",
          "Fix rejected claim reason",
          "Arrears + interest",
          "Employer default action",
          "Grievance escalation"
        ]
      }
    },
    maintenance: {
      hi: {
        title: "परिवार / भरण-पोषण / गुज़ारा भत्ता नहीं मिल रहा",
        laws: ["BNSS 2023 Sec 144 (CrPC 125)", "Hindu Marriage Act, 1955 Sec 24/25", "Hindu Adoption & Maintenance Act, 1956", "Senior Citizens Act, 2007", "Special Marriage Act, 1954"],
        time: "Interim maintenance जल्दी; monthly order",
        helpline: "181",
        steps: [
          "पत्नी/बच्चे/माता-पिता Magistrate या Family Court में application दे सकते हैं।",
          "आय प्रमाण, विवाह प्रमाण, बच्चों के स्कूल/मेडिकल खर्च के बिल लगाएं।",
          "दूसरे पक्ष की आय (salary/ITR/property) की जानकारी दें।",
          "DLSA (15100) से मुफ्त वकील और interim maintenance के लिए apply करें।",
          "Mediation/conciliation की कोशिश करें।",
          "Order के बाद compliance न हो तो execution application दायर करें।",
          "Senior citizens के लिए Tribunal (2007 Act) में भी application दे सकते हैं।"
        ],
        docs: [
          "Marriage Certificate / Proof",
          "Aadhaar & Address Proof",
          "Children School / Medical Bills",
          "Opposite Party Income Proof",
          "Bank Statement",
          "Affidavit of assets/liabilities"
        ],
        relief: [
          "Monthly maintenance + interim relief",
          "Children education/medical expenses",
          "Past arrears",
          "Litigation costs",
          "Attachment/execution on non-compliance"
        ]
      },
      en: {
        title: "Family / Maintenance / Alimony Issue",
        laws: ["BNSS 2023 Sec 144", "HMA Sec 24/25", "HAMA 1956", "Senior Citizens Act, 2007", "Special Marriage Act, 1954"],
        time: "Interim maintenance fast; monthly order",
        helpline: "181",
        steps: [
          "Wife/children/parents can apply before Magistrate or Family Court.",
          "Attach income proof, marriage proof, school/medical bills.",
          "Provide details of opposite party's income/salary/ITR/property.",
          "Apply for free lawyer via DLSA (15100) and interim maintenance.",
          "Attempt mediation/conciliation.",
          "File execution application if order not complied.",
          "Senior citizens can also approach Tribunal under 2007 Act."
        ],
        docs: [
          "Marriage Certificate/Proof",
          "Aadhaar & Address Proof",
          "Children School/Medical Bills",
          "Opposite Party Income Proof",
          "Bank Statement",
          "Affidavit of assets/liabilities"
        ],
        relief: [
          "Monthly maintenance + interim relief",
          "Children education/medical expenses",
          "Past arrears",
          "Litigation costs",
          "Attachment/execution on non-compliance"
        ]
      }
    },
    bail: {
      hi: {
        title: "पुलिस गिरफ्तारी / जमानत / हिरासत के अधिकार",
        laws: ["BNSS 2023 Sec 35/36 (Arrest)", "BNSS Sec 47 (Grounds of arrest)", "BNSS Sec 58 (24 hrs production)", "BNSS Sec 480/482/483 (Bail/Anticipatory Bail)", "BNSS Sec 43(5) (Woman arrest)", "Article 21/22 Constitution"],
        time: "24 hrs Magistrate production; anticipatory bail before arrest",
        helpline: "15100",
        steps: [
          "गिरफ्तारी के आधार बताना और परिवार/वकील को सूचित करना पुलिस का कर्तव्य है (BNSS 47)।",
          "24 घंटे में Magistrate के सामने पेश करना अनिवार्य है (BNSS 58)।",
          "गिरफ्तारी का डर हो तो Sessions/High Court में Anticipatory Bail (BNSS 482) लगाएं।",
          "महिला को सूर्यास्त के बाद विशेष अनुमति के बिना गिरफ्तार नहीं किया जा सकता (BNSS 43(5))।",
          "अरेस्ट मेमो, FIR और मेडिकल रिपोर्ट की कॉपी रखें।",
          "Surety documents और ID proof तैयार रखें।",
          "Bail conditions का पालन करें और next date डायरी में रखें।"
        ],
        docs: [
          "Arrest Memo / Notice",
          "FIR Copy",
          "ID Proof",
          "Medical Papers (if injury)",
          "Surety Documents",
          "Property/ID of surety"
        ],
        relief: [
          "Bail / Anticipatory Bail",
          "Custody से release",
          "Fair investigation",
          "Medical treatment if injured",
          "Compensation for illegal detention"
        ]
      },
      en: {
        title: "Police Arrest / Bail / Custody Rights",
        laws: ["BNSS Sec 35/36", "BNSS Sec 47", "BNSS Sec 58", "BNSS Sec 480/482/483", "BNSS Sec 43(5)", "Article 21/22"],
        time: "24 hrs Magistrate production; anticipatory bail before arrest",
        helpline: "15100",
        steps: [
          "Police must inform grounds of arrest and inform family/lawyer (BNSS 47).",
          "Must produce arrested person before Magistrate within 24 hrs (BNSS 58).",
          "If fearing arrest, apply for Anticipatory Bail in Sessions/High Court (BNSS 482).",
          "Woman cannot be arrested after sunset without special permission (BNSS 43(5)).",
          "Keep arrest memo, FIR and medical report copy.",
          "Keep surety documents and ID proof ready.",
          "Comply with bail conditions and record next date."
        ],