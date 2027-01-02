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
          "Release from custody",
          "Fair investigation",
          "Medical treatment if injured",
          "Compensation for illegal detention"
        ]
      }
    },
    loan_app: {
      hi: {
        title: "लोन ऐप / रिकवरी एजेंट धमकी / बैंक फ्रॉड",
        laws: ["RBI Fair Practices Code for NBFCs", "RBI Digital Lending Guidelines, 2022", "IT Act, 2000 (Sec 66C/66D)", "BNS 2023 Sec 351 (Intimidation) / 356 (Defamation)", "BNSS 2023", "Consumer Protection Act, 2019"],
        time: "तुरंत bank/RBI complaint; harassment proof save करो",
        helpline: "14448",
        steps: [
          "रिकवरी एजेंट की कॉल/धमकी/फोटो मॉर्फिंग के screenshots और call recording रखें।",
          "ऐप के RBI registered NBFC होने की जांच करें।",
          "RBI CMS Portal पर online complaint दर्ज करें।",
          "धमकी/बदनामी हो तो local police में written complaint / Cyber 1930 पर शिकायत दें।",
          "Bank/NBFC को written grievance भेजें।",
          "Contact list harassment proof दोस्तों से collect करें।",
          "Unauthorized app को Play Store/App Store से report करें।"
        ],
        docs: [
          "Loan App Name & Loan Agreement",
          "Call Recording / Screenshots",
          "Contact List Harassment Proof",
          "Bank Statement",
          "Complaint Copy",
          "App/RBI registration details"
        ],
        relief: [
          "Harassment stop + account freeze",
          "Wrong charges reversal",
          "RBI action against NBFC/app",
          "Criminal action for threats/defamation",
          "Compensation for mental agony"
        ]
      },
      en: {
        title: "Loan App / Recovery Agent Harassment / Bank Fraud",
        laws: ["RBI Fair Practices Code", "RBI Digital Lending Guidelines 2022", "IT Act Sec 66C/66D", "BNS Sec 351/356", "BNSS 2023", "Consumer Protection Act, 2019"],
        time: "Immediate bank/RBI complaint; save harassment proof",
        helpline: "14448",
        steps: [
          "Save screenshots/call recordings of recovery threats or photo morphing.",
          "Check if the app/NBFC is RBI registered.",
          "File complaint on RBI CMS portal.",
          "For threats/defamation, file written police complaint or report on Cyber 1930.",
          "Send written grievance to Bank/NBFC.",
          "Collect contact list harassment proof from friends.",
          "Report unauthorized app on Play Store/App Store."
        ],
        docs: [
          "Loan App Name & Agreement",
          "Call Recording / Screenshots",
          "Harassment Proof",
          "Bank Statement",
          "Complaint Copy",
          "App/RBI registration details"
        ],
        relief: [
          "Stop harassment + account freeze",
          "Reversal of wrong charges",
          "RBI action against NBFC/app",
          "Criminal action for threats/defamation",
          "Compensation for mental agony"
        ]
      }
    },
    insurance: {
      hi: {
        title: "इंश्योरेंस क्लेम रिजेक्ट या देरी",
        laws: ["Insurance Act, 1938", "IRDAI (Protection of Policyholders' Interests) Regulations, 2017", "Insurance Ombudsman Rules, 2017", "Consumer Protection Act, 2019", "Indian Contract Act, 1872"],
        time: "GRO 15 दिन → IRDAI Ombudsman / Bima Bharosa",
        helpline: "1915",
        steps: [
          "Insurer के Grievance Redressal Officer (GRO) को written complaint दें (15 दिन)।",
          "जवाब न मिले या संतुष्ट न हों तो IRDAI Bima Bharosa portal पर complaint दर्ज करें।",
          "Policy copy, premium receipts, claim form और rejection letter संभाल कर रखें।",
          "Insurance Ombudsman में complaint करें (₹30 lakh तक के dispute)।",
          "Ombudsman का फैसला न आए तो Consumer Court में शिकायत करें।",
          "Hospital/repair bills और doctor prescription attach करें।",
          "Rejection reason को written में मांगें।"
        ],
        docs: [
          "Policy Document",
          "Premium Receipts",
          "Claim Form & Rejection Letter",
          "Hospital/Repair Bills",
          "GRO Complaint Copy",
          "Discharge summary / FIR (if applicable)"
        ],
        relief: [
          "Claim amount + interest",
          "Wrong rejection reversal",
          "Compensation for delay",
          "Ombudsman award",
          "Litigation costs"
        ]
      },
      en: {
        title: "Insurance Claim Rejected or Delayed",
        laws: ["Insurance Act 1938", "IRDAI Regulations 2017", "Insurance Ombudsman Rules 2017", "Consumer Protection Act 2019", "Indian Contract Act 1872"],
        time: "GRO 15 days → IRDAI Ombudsman / Bima Bharosa",
        helpline: "1915",
        steps: [
          "Send written complaint to insurer's Grievance Redressal Officer (15 days).",
          "If unresolved, file complaint on IRDAI Bima Bharosa portal.",
          "Keep policy copy, premium receipts, claim form and rejection letter.",
          "File complaint with Insurance Ombudsman (up to ₹30 lakh dispute).",
          "If still unresolved, approach Consumer Court.",
          "Attach hospital/repair bills and doctor prescription.",
          "Ask for written rejection reason."
        ],
        docs: [
          "Policy Document",
          "Premium Receipts",
          "Claim Form & Rejection Letter",
          "Hospital/Repair Bills",
          "GRO Complaint Copy",
          "Discharge summary / FIR"
        ],
        relief: [
          "Claim amount + interest",
          "Reversal of wrong rejection",
          "Compensation for delay",
          "Ombudsman award",
          "Litigation costs"
        ]
      }
    },
    rti: {
      hi: {
        title: "RTI - सरकारी जानकारी नहीं मिल रही",
        laws: ["Right to Information Act, 2005 (Sec 6, 7, 19)", "RTI Rules, 2012", "Article 19(1)(a) Constitution"],
        time: "PIO 30 दिन → First Appeal 30 दिन → Second Appeal",
        helpline: "15100",
        steps: [
          "संबंधित विभाग के Public Information Officer (PIO) को ₹10 फीस के साथ RTI application दें।",
          "Central Govt के लिए rtionline.gov.in पर online apply करें।",
          "30 दिन में जवाब न मिले या असंतुष्ट हों तो 30 दिन के अंदर First Appeal (Sec 19) दें।",
          "First Appeal में भी जवाब न मिले तो State/Central Information Commission में Second Appeal करें।",
          "Specific questions और period स्पष्ट लिखें।",
          "Postal receipt / online acknowledgement सुरक्षित रखें।",
          "PIO की delay पर penalty की मांग करें।"
        ],
        docs: [
          "RTI Application Copy",
          "IPO/Postal Order/Fee Receipt",
          "Speed Post Receipt / Online Ack",
          "Reply / No Reply Proof",
          "First Appeal copy (if applicable)",
          "ID proof"
        ],
        relief: [
          "Sarkari record/information copy",
          "Delay penalty on PIO",
          "First/Second Appeal order",
          "Direction to provide info",
          "Disciplinary action recommendation"
        ]
      },
      en: {
        title: "RTI - Government Information Not Provided",
        laws: ["RTI Act, 2005 (Sec 6, 7, 19)", "RTI Rules, 2012", "Article 19(1)(a)"],
        time: "PIO 30 days → First Appeal 30 days → Second Appeal",
        helpline: "15100",
        steps: [
          "File RTI application with ₹10 fee to Public Information Officer (PIO).",
          "For Central Govt, apply online at rtionline.gov.in.",
          "If no reply in 30 days or unsatisfied, file First Appeal under Sec 19 within 30 days.",
          "If still no relief, file Second Appeal before Information Commission.",
          "State specific questions and period clearly.",
          "Keep postal receipt / online acknowledgement.",
          "Seek penalty on PIO for delay."
        ],
        docs: [
          "RTI Application Copy",
          "Fee Receipt",
          "Speed Post Receipt / Online Ack",
          "Reply/No Reply Proof",
          "First Appeal copy",
          "ID proof"
        ],
        relief: [
          "Government record/information copy",
          "Delay penalty on PIO",
          "First/Second Appeal order",
          "Direction to provide info",
          "Disciplinary action recommendation"
        ]
      }
    }
  };

  /* ============================================================
     3. HELPLINES (with website URLs, no short-code logic needed)
     ============================================================ */
  window.HELPLINES_V84 = [
    {cat_hi:"मुफ्त कानूनी सहायता", cat_en:"Free Legal Aid", name_hi:"NALSA Legal Aid Helpline", name_en:"NALSA Legal Aid Helpline", num:"15100", disp:"15100", url:"https://nalsa.gov.in", desc_hi:"गरीब/जरूरतमंद नागरिकों को मुफ्त वकील और कानूनी सहायता।", desc_en:"Free lawyer and legal aid for eligible citizens."},
    {cat_hi:"आपातकालीन", cat_en:"Emergency", name_hi:"National Emergency (All-in-One)", name_en:"National Emergency", num:"112", disp:"112", url:"", desc_hi:"पुलिस/फायर/एंबुलेंस के लिए एक ही नंबर।", desc_en:"All-in-one emergency number for Police/Fire/Ambulance."},
    {cat_hi:"पुलिस", cat_en:"Police", name_hi:"Police Helpline", name_en:"Police Helpline", num:"100", disp:"100", url:"", desc_hi:"तुरंत पुलिस सहायता।", desc_en:"Immediate police assistance."},
    {cat_hi:"फायर", cat_en:"Fire", name_hi:"Fire Brigade", name_en:"Fire Brigade", num:"101", disp:"101", url:"", desc_hi:"आग लगने पर तुरंत मदद।", desc_en:"Fire emergency service."},
    {cat_hi:"एंबुलेंस", cat_en:"Ambulance", name_hi:"Ambulance (Maternity/Child)", name_en:"Ambulance (Maternity/Child)", num:"102", disp:"102", url:"", desc_hi:"गर्भवती महिलाओं और बच्चों के लिए एंबुलेंस।", desc_en:"Ambulance for pregnant women and children."},
    {cat_hi:"एंबुलेंस", cat_en:"Ambulance", name_hi:"Emergency Ambulance", name_en:"Emergency Ambulance", num:"108", disp:"108", url:"", desc_hi:"मेडिकल आपातकालीन एंबुलेंस सेवा।", desc_en:"Medical emergency ambulance."},
    {cat_hi:"स्वास्थ्य", cat_en:"Health", name_hi:"Health Advice Helpline", name_en:"Health Helpline", num:"104", disp:"104", url:"https://mohfw.gov.in", desc_hi:"सरकारी स्वास्थ्य सलाह और शिकायत।", desc_en:"Government health advice helpline."},
    {cat_hi:"आपदा", cat_en:"Disaster", name_hi:"NDMA Disaster Helpline", name_en:"NDMA Disaster Helpline", num:"1075", disp:"1075", url:"https://ndma.gov.in", desc_hi:"राष्ट्रीय आपदा प्रबंधन प्राधिकरण हेल्पलाइन।", desc_en:"National Disaster Management Authority helpline."},
    {cat_hi:"आपदा", cat_en:"Disaster", name_hi:"NDRF Helpline", name_en:"NDRF Helpline", num:"1078", disp:"1078", url:"https://ndrf.gov.in", desc_hi:"राष्ट्रीय आपदा मोचन बल सहायता।", desc_en:"National Disaster Response Force helpline."},
    {cat_hi:"महिला सुरक्षा", cat_en:"Women Safety", name_hi:"Women Helpline (Domestic Abuse)", name_en:"Women Helpline", num:"181", disp:"181", url:"https://wcd.gov.in", desc_hi:"घरेलू हिंसा/उत्पीड़न में 24x7 मदद।", desc_en:"24x7 support for women in distress/domestic violence."},
    {cat_hi:"महिला सुरक्षा", cat_en:"Women Safety", name_hi:"Women in Distress Helpline", name_en:"Women in Distress", num:"1091", disp:"1091", url:"https://wcd.gov.in", desc_hi:"महिलाओं के लिए आपातकालीन हेल्पलाइन।", desc_en:"Emergency helpline for women in distress."},
    {cat_hi:"महिला सुरक्षा", cat_en:"Women Safety", name_hi:"NCW Helpline", name_en:"NCW Helpline", num:"7827170170", disp:"7827170170", url:"https://ncw.nic.in", desc_hi:"राष्ट्रीय महिला आयोग का हेल्पलाइन नंबर।", desc_en:"National Commission for Women helpline."},
    {cat_hi:"बाल सुरक्षा", cat_en:"Child Safety", name_hi:"Childline India", name_en:"Childline India", num:"1098", disp:"1098", url:"https://childlineindia.org.in", desc_hi:"बच्चों की सुरक्षा व मदद के लिए 24x7।", desc_en:"24x7 helpline for children in need."},
    {cat_hi:"वरिष्ठ नागरिक", cat_en:"Senior Citizens", name_hi:"Elder Line", name_en:"Elder Line", num:"14567", disp:"14567", url:"https://socialjustice.gov.in", desc_hi:"बुजुर्गों के लिए मुफ्त कानूनी व सामाजिक मदद।", desc_en:"Free legal and social support for senior citizens."},
    {cat_hi:"मानसिक स्वास्थ्य", cat_en:"Mental Health", name_hi:"Tele-MANAS", name_en:"Tele-MANAS", num:"14416", disp:"14416", url:"https://telemanas.mohfw.gov.in", desc_hi:"तनाव/मानसिक परेशानी में मुफ्त सलाह।", desc_en:"Free mental health counselling."},
    {cat_hi:"साइबर फ्रॉड", cat_en:"Cyber Fraud", name_hi:"Cyber Crime Financial Helpline", name_en:"Cyber Crime Helpline", num:"1930", disp:"1930", url:"https://cybercrime.gov.in", desc_hi:"ऑनलाइन ठगी/UPI फ्रॉड पर तुरंत बैंक फ्रीज के लिए।", desc_en:"Report online financial fraud immediately."},
    {cat_hi:"उपभोक्ता", cat_en:"Consumer", name_hi:"National Consumer Helpline", name_en:"National Consumer Helpline", num:"1915", disp:"1915", url:"https://consumerhelpline.gov.in", desc_hi:"खराब सामान या सेवा की शिकायत।", desc_en:"For defective products or services."},
    {cat_hi:"भ्रष्टाचार", cat_en:"Anti-Corruption", name_hi:"CVC / Vigilance Helpline", name_en:"CVC Helpline", num:"1064", disp:"1064", url:"https://cvc.gov.in", desc_hi:"सरकारी विभागों में भ्रष्टाचार की शिकायत।", desc_en:"Report corruption in government departments."},
    {cat_hi:"SC/ST अत्याचार", cat_en:"SC/ST Atrocities", name_hi:"SC/ST Helpline", name_en:"SC/ST Helpline", num:"14566", disp:"14566", url:"https://socialjustice.gov.in", desc_hi:"SC/ST अत्याचार व अधिकारों के लिए।", desc_en:"Helpline for SC/ST atrocity complaints."},
    {cat_hi:"श्रमिक/मजदूर", cat_en:"Labour", name_hi:"e-Shram / Labour Helpline", name_en:"Labour Helpline", num:"14434", disp:"14434", url:"https://eshram.gov.in", desc_hi:"असंगठित श्रमिकों और मजदूरों के लिए।", desc_en:"Support for unorganised workers."},
    {cat_hi:"दिव्यांग", cat_en:"Disability", name_hi:"Divyangjan Helpline", name_en:"Divyangjan Helpline", num:"18001801104", disp:"1800-180-1104", url:"https://depwd.gov.in", desc_hi:"दिव्यांगजनों के लिए मुफ्त हेल्पलाइन।", desc_en:"Helpline for persons with disabilities."},
    {cat_hi:"अल्पसंख्यक", cat_en:"Minority", name_hi:"Minority Helpline", name_en:"Minority Helpline", num:"1800110088", disp:"1800-11-0088", url:"https://minorityaffairs.gov.in", desc_hi:"अल्पसंख्यक कल्याण हेल्पलाइन।", desc_en:"Minority welfare helpline."},
    {cat_hi:"चुनाव", cat_en:"Election", name_hi:"Voter Helpline (ECI)", name_en:"Voter Helpline", num:"1950", disp:"1950", url:"https://voters.eci.gov.in", desc_hi:"वोटर ID, मतदाता सूची और चुनाव शिकायत।", desc_en:"Voter ID, electoral roll & election complaints."},
    {cat_hi:"आधार", cat_en:"Aadhaar", name_hi:"Aadhaar Helpline (UIDAI)", name_en:"Aadhaar Helpline", num:"1947", disp:"1947", url:"https://uidai.gov.in", desc_hi:"आधार अपडेट, KYC और शिकायत।", desc_en:"Aadhaar update, KYC & complaints."},
    {cat_hi:"रेलवे", cat_en:"Railway", name_hi:"Railway Helpline", name_en:"Railway Helpline", num:"139", disp:"139", url:"https://indianrail.gov.in", desc_hi:"ट्रेन स्टेटस, PNR और रेलवे शिकायत।", desc_en:"Train status, PNR & railway complaints."},
    {cat_hi:"रेलवे", cat_en:"Railway", name_hi:"RPF Security Helpline", name_en:"RPF Security", num:"138", disp:"138", url:"https://rpf.indianrailways.gov.in", desc_hi:"ट्रेन में सुरक्षा/चोरी शिकायत।", desc_en:"Railway security/theft complaint."},
    {cat_hi:"हाईवे/सड़क", cat_en:"Highway", name_hi:"Highway Accident Emergency", name_en:"Highway Emergency", num:"1033", disp:"1033", url:"https://nhai.gov.in", desc_hi:"हाईवे दुर्घटना या गाड़ी खराब होने पर मदद।", desc_en:"Highway accident / breakdown assistance."},
    {cat_hi:"पर्यटन", cat_en:"Tourism", name_hi:"National Tourist Helpline", name_en:"Tourist Helpline", num:"1363", disp:"1363", url:"https://incredibleindia.gov.in", desc_hi:"पर्यटकों के लिए 24x7 मदद।", desc_en:"24x7 tourist assistance helpline."},
    {cat_hi:"बैंकिंग", cat_en:"Banking", name_hi:"RBI Banking Ombudsman / CMS", name_en:"RBI Ombudsman", num:"14448", disp:"14448", url:"https://cms.rbi.org.in", desc_hi:"बैंक/लोन ऐप/UPI शिकायत।", desc_en:"Bank/loan app/UPI complaints."},
    {cat_hi:"जन शिकायत", cat_en:"Public Grievance", name_hi:"CPGRAMS Helpline", name_en:"CPGRAMS Helpline", num:"1800110001", disp:"1800-11-0001", url:"https://pgportal.gov.in", desc_hi:"केंद्र सरकार की सेवाओं की शिकायत।", desc_en:"Central govt service grievances."},
    {cat_hi:"इनकम टैक्स", cat_en:"Income Tax", name_hi:"Income Tax Helpline", name_en:"Income Tax Helpline", num:"18001801961", disp:"1800-180-1961", url:"https://incometax.gov.in", desc_hi:"ITR, PAN और टैक्स शिकायत।", desc_en:"ITR, PAN & tax complaints."},
    {cat_hi:"पासपोर्ट", cat_en:"Passport", name_hi:"Passport Seva Helpline", name_en:"Passport Seva", num:"18002673000", disp:"1800-267-3000", url:"https://passportindia.gov.in", desc_hi:"पासपोर्ट अपॉइंटमेंट व शिकायत।", desc_en:"Passport appointment & complaints."},
    {cat_hi:"स्वास्थ्य योजना", cat_en:"Health Scheme", name_hi:"Ayushman Bharat (PM-JAY)", name_en:"Ayushman Bharat PM-JAY", num:"14555", disp:"14555", url:"https://pmjay.gov.in", desc_hi:"आयुष्मान कार्ड और इलाज योजना।", desc_en:"Ayushman card & health scheme support."},
    {cat_hi:"मानव तस्करी", cat_en:"Trafficking", name_hi:"Anti-Human Trafficking Helpline", name_en:"Anti-Trafficking Helpline", num:"18004198588", disp:"1800-419-8588", url:"https://shebox.wcd.gov.in", desc_hi:"मानव तस्करी/बाल श्रम शिकायत।", desc_en:"Anti-human trafficking helpline."},
    {cat_hi:"सड़क दुर्घटना", cat_en:"Road Accident", name_hi:"Road Accident Emergency", name_en:"Road Accident Emergency", num:"1073", disp:"1073", url:"https://morth.nic.in", desc_hi:"सड़क दुर्घटना में तुरंत मदद।", desc_en:"Road accident emergency helpline."}
  ];

  /* ============================================================
     4. CSS FOR CLEAR TRIAGE SECTIONS
     ============================================================ */
  var st = document.createElement('style');
  st.innerHTML = `
    .v84-info-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
    .v84-info{background:#0f172a;border:1px solid #334155;border-left:4px solid #38bdf8;border-radius:8px;padding:9px 10px;font-size:12.5px;color:#e0f2fe}
    .v84-info strong{color:#7dd3fc}
    .v84-sec{margin-top:12px;border-radius:10px;overflow:hidden;border:1px solid #334155;background:#0b1324}
    .v84-sec-steps{border-left:5px solid #22d3ee}
    .v84-sec-docs{border-left:5px solid #f59e0b}
    .v84-sec-head{padding:9px 12px;font-weight:850;font-size:13.5px;display:flex;justify-content:space-between;align-items:center}
    .v84-sec-steps .v84-sec-head{background:rgba(34,211,238,.14);color:#a5f3fc;border-bottom:1px solid rgba(34,211,238,.25)}
    .v84-sec-docs .v84-sec-head{background:rgba(245,158,11,.14);color:#fde68a;border-bottom:1px solid rgba(245,158,11,.25)}
    .v84-sec-body{padding:8px 10px}
    .v84-check{display:flex;align-items:flex-start;gap:9px;padding:7px 4px;font-size:13.5px;color:#f1f5f9;border-bottom:1px dashed rgba(148,163,184,.14)}
    .v84-check:last-child{border-bottom:none}
    .v84-check input{width:19px;height:19px;min-width:19px;margin-top:2px;accent-color:#22d3ee}
    .v84-sec-docs .v84-check input{accent-color:#f59e0b}
    .v84-relief{margin-top:12px;background:rgba(34,197,94,.1);border:1px solid #22c55e;border-left:5px solid #22c55e;border-radius:9px;padding:10px 12px;font-size:13.5px;color:#dcfce7}
    .v84-relief strong{color:#86efac}
    .v84-prog{font-size:11.5px;color:#94a3b8;font-weight:600}
    .v84-law-badge{display:inline-block;font-size:11px;padding:3px 9px;border-radius:99px;background:rgba(56,189,248,.14);color:#bae6fd;border:1px solid rgba(56,189,248,.4);margin:0 5px 5px 0;font-weight:700}
    @media(max-width:420px){.v84-info-grid{grid-template-columns:1fr}}
  `;
  document.head.appendChild(st);

  /* ============================================================
     5. OVERRIDE renderTriage (NO LINKS, SEPARATE STEPS/DOCS)
     ============================================================ */
  function getTriageProg(key){
    try { return JSON.parse(localStorage.getItem('ld_tp_v84')||'{}')[key]||{}; } catch(e){ return {}; }
  }
  function setTriageProg(key, id, v){
    try {
      var all = JSON.parse(localStorage.getItem('ld_tp_v84')||'{}');
      if(!all[key]) all[key] = {};
      all[key][id] = !!v;
      localStorage.setItem('ld_tp_v84', JSON.stringify(all));
    } catch(e){}
  }
  window.v84Tick = function(progKey, cid, checked){
    setTriageProg(progKey, cid, checked);
    var boxes = document.querySelectorAll('#triageResult .v84-check input');
    var done = document.querySelectorAll('#triageResult .v84-check input:checked').length;
    var el = document.getElementById('v84Prog');
    if(el) el.innerText = done + ' / ' + boxes.length + ' ' + (lc()==='en'?'completed':'पूरे');
  };

  window.renderTriage = function(){
    var sel = document.getElementById('issueSelect');
    var box = document.getElementById('triageResult');
    if(!sel || !box) return;
    var key = sel.value;
    if(!key){ box.innerHTML = ''; return; }
    var data = window.TRIAGE_V84[key];
    if(!data){
      var dOld = (window.TRIAGE_DATA && window.TRIAGE_DATA[key]) ? (window.TRIAGE_DATA[key][lc()]||window.TRIAGE_DATA[key].en) : null;
      if(!dOld){ box.innerHTML=''; return; }
      data = { hi: dOld, en: dOld };
    }
    var d = data[lc()] || data.en;
    var isEn = lc() === 'en';
    var progKey = key + '_' + lc();
    var prog = getTriageProg(progKey);

    var h = '<div class="result-box"><h3>' + esc(d.title) + '</h3><div>';
    (d.laws||[]).forEach(function(l){ h += '<span class="v84-law-badge">' + esc(l) + '</span>'; });
    h += '</div>';

    // Time + Helpline only (NO links)
    h += '<div class="v84-info-grid">' +
      '<div class="v84-info"><strong>⏱️ ' + (isEn?'Time Limit':'समय सीमा') + ':</strong><br/>' + esc(d.time||'') + '</div>' +
      '<div class="v84-info"><strong>📞 ' + (isEn?'Helpline':'हेल्पलाइन') + ':</strong><br/>' +
        (d.helpline ? '<a href="tel:'+esc(d.helpline)+'" style="color:#fff;text-decoration:underline;font-weight:800;">Call '+esc(d.helpline)+'</a>' : '15100') +
      '</div></div>';

    // Steps Section (Distinct)
    h += '<div class="v84-sec v84-sec-steps">' +
      '<div class="v84-sec-head"><span>📋 ' + (isEn?'What To Do (Step-by-Step)':'क्या करें (Step-by-Step)') + '</span><span class="v84-prog" id="v84Prog"></span></div>' +
      '<div class="v84-sec-body">';
    (d.steps||[]).forEach(function(s,i){
      var cid = 'st'+i;
      h += '<label class="v84-check"><input type="checkbox" '+(prog[cid]?'checked':'')+' onchange="v84Tick(\''+esc(progKey)+'\',\''+cid+'\',this.checked)" /><span>'+esc(s)+'</span></label>';
    });
    h += '</div></div>';

    // Docs Section (Distinct)
    h += '<div class="v84-sec v84-sec-docs">' +
      '<div class="v84-sec-head"><span>📄 ' + (isEn?'Required Documents':'ज़रूरी दस्तावेज़') + '</span></div>' +
      '<div class="v84-sec-body">';
    (d.docs||[]).forEach(function(x,i){
      var cid = 'dc'+i;
      h += '<label class="v84-check"><input type="checkbox" '+(prog[cid]?'checked':'')+' onchange="v84Tick(\''+esc(progKey)+'\',\''+cid+'\',this.checked)" /><span>'+esc(x)+'</span></label>';
    });
    h += '</div></div>';

    // Possible Relief
    if(d.relief && d.relief.length){
      h += '<div class="v84-relief"><strong>🎯 ' + (isEn?'Possible Relief':'क्या राहत मिल सकती है') + ':</strong><ul style="margin:5px 0 0 18px;">';
      d.relief.forEach(function(r){ h += '<li>'+esc(r)+'</li>'; });
      h += '</ul></div>';
    }

    h += '</div>';
    box.innerHTML = h;

    // Update progress text
    var boxes = box.querySelectorAll('.v84-check input');
    var done = box.querySelectorAll('.v84-check input:checked').length;
    var el = document.getElementById('v84Prog');
    if(el) el.innerText = done + ' / ' + boxes.length + ' ' + (isEn?'completed':'पूरे');
  };

  /* ============================================================
     6. CLEAN HELPLINES (no search, no copy, no short code, with website)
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

  function rebuildHelpUI(){
    var panel = document.getElementById('helplinePanel');
    if(!panel) return;

    // Remove HTML search label+input
    var oldLabel = panel.querySelector('label');
    var oldInput = document.getElementById('helplineSearch');
    if(oldLabel) oldLabel.style.display = 'none';
    if(oldInput) oldInput.style.display = 'none';

    // Remove laws-extra injected search wrap
    var extraWrap = document.getElementById('lxHelpChips');
    if(extraWrap){
      var sw = extraWrap.querySelector('.lx-search-wrap');
      if(sw) sw.remove();
      // Make sure chips use our filter
      extraWrap.querySelectorAll('.lx-hchip').forEach(function(b){
        var c = b.getAttribute('data-c') || 'all';
        b.onclick = function(){
          helpFilter = c;
          extraWrap.querySelectorAll('.lx-hchip').forEach(function(x){ x.classList.remove('active'); });
          b.classList.add('active');
          window.renderHelplines();
        };
      });
    } else {
      // Create category chips if missing
      var wrap = document.createElement('div');
      wrap.id = 'lxHelpChips';
      wrap.innerHTML = '<div class="chips" style="margin-top:6px;">' +
        '<button type="button" class="chip lx-hchip active" data-c="all">All</button>' +
        '<button type="button" class="chip lx-hchip" data-c="emergency">Emergency</button>' +
        '<button type="button" class="chip lx-hchip" data-c="legal">Legal Aid</button>' +
        '<button type="button" class="chip lx-hchip" data-c="women">Women/Child</button>' +
        '<button type="button" class="chip lx-hchip" data-c="cyber">Cyber/Consumer</button>' +
        '<button type="button" class="chip lx-hchip" data-c="social">Social/Health</button>' +
        '<button type="button" class="chip lx-hchip" data-c="civic">Civic/Transport</button>' +
      '</div>';
      var list = document.getElementById('helplineList');
      if(list && list.parentNode) list.parentNode.insertBefore(wrap, list);
      wrap.querySelectorAll('.lx-hchip').forEach(function(b){
        b.onclick = function(){
          helpFilter = b.getAttribute('data-c') || 'all';
          wrap.querySelectorAll('.lx-hchip').forEach(function(x){ x.classList.remove('active'); });
          b.classList.add('active');
          window.renderHelplines();
        };
      });
    }
  }

  window.renderHelplines = function(){
    rebuildHelpUI();
    var listBox = document.getElementById('helplineList');
    if(!listBox || !window.HELPLINES_V84) return;
    var isEn = lc() === 'en';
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
      var callBtn = '<a class="link-btn" style="background:#16a34a;color:#fff;" href="tel:'+esc(num)+'">📞 Call '+esc(x.disp)+'</a>';
      var siteBtn = x.url ? '<a class="link-btn" target="_blank" rel="noopener noreferrer" href="'+esc(x.url)+'">🌐 Website ↗</a>' : '';
      h += '<div class="map-card">' +
           '<div><span class="badge">' + (idx+1) + '. ' + esc(cat) + '</span> <strong>' + esc(name) + '</strong></div>' +
           '<div style="color:#cbd5e1;margin:4px 0;font-size:12.5px;">' + esc(desc) + '</div>' +
           '<div>' + callBtn + siteBtn + '</div>' +
           '</div>';
    });
    listBox.innerHTML = h;
  };

  /* ============================================================
     7. CLEAN BOOKS (no portal, no copy, no note, no govt portals)
     ============================================================ */
  var bookFilter = 'all';
  var bookSearch = '';

  function ensureBookClean(){
    var panel = document.getElementById('bookPanel');
    if(!panel) return;

    // Remove Important Govt Portals
    var portals = document.getElementById('lxPortals');
    if(portals) portals.remove();

    // Hide/remove old note paragraph
    var ps = panel.querySelectorAll('p');
    ps.forEach(function(p){
      if((p.innerText||'').toLowerCase().indexOf('pdf not uploaded') !== -1 ||
         (p.innerText||'').toLowerCase().indexOf('official portal') !== -1 ||
         (p.innerText||'').toLowerCase().indexOf('pdfs/') !== -1){
        p.style.display = 'none';
      }
    });

    // Ensure our own search/chips exist
    if(!document.getElementById('v84BookBar')){
      var bar = document.createElement('div');
      bar.id = 'v84BookBar';
      bar.innerHTML =
        '<div style="margin:8px 0;">' +
          '<input id="v84BookSearch" placeholder="' + (lc()==='en'?'Search book (BNS, IPC, Constitution...)':'पुस्तक खोजें (BNS, IPC, संविधान...)') + '" style="padding:10px 12px;border-radius:9px;border:1.5px solid #334155;background:#0f172a;color:#fff;width:100%;font-size:14px;" />' +
        '</div>' +
        '<div class="chips">' +
          '<button type="button" class="chip v84-bchip active" data-f="all">All</button>' +
          '<button type="button" class="chip v84-bchip" data-f="new">New 2023</button>' +
          '<button type="button" class="chip v84-bchip" data-f="old">Old Laws</button>' +
          '<button type="button" class="chip v84-bchip" data-f="const">Constitution</button>' +
        '</div>';
      var list = document.getElementById('bookList');
      if(list && list.parentNode) list.parentNode.insertBefore(bar, list);

      var inp = document.getElementById('v84BookSearch');
      if(inp){
        inp.value = bookSearch;
        inp.oninput = function(){
          bookSearch = (this.value||'').trim().toLowerCase();
          window.renderBooks();
        };
      }
      bar.querySelectorAll('.v84-bchip').forEach(function(b){
        b.onclick = function(){
          bookFilter = b.getAttribute('data-f') || 'all';
          bar.querySelectorAll('.v84-bchip').forEach(function(x){ x.classList.remove('active'); });
          b.classList.add('active');
          window.renderBooks();
        };
      });
    }

    // Hide old laws-extra book chips/search to avoid duplicate
    var oldBar = document.getElementById('lxBookChips');
    if(oldBar) oldBar.style.display = 'none';
  }

  function bookGroup(code){
    if(code==='bns'||code==='bnss'||code==='bsa') return 'new';
    if(code==='constitution') return 'const';
    return 'old';
  }

  window.renderBooks = function(){
    ensureBookClean();
    var box = document.getElementById('bookList');
    if(!box || typeof LAW_BOOKS === 'undefined') return;
    var isEn = lc() === 'en';
    var list = LAW_BOOKS.filter(function(b){
      var g = bookGroup(b.code);
      if(bookFilter !== 'all' && g !== bookFilter) return false;
      if(bookSearch){
        var s = (b.code+' '+b.hi+' '+b.en).toLowerCase();
        if(s.indexOf(bookSearch)===-1) return false;
      }
      return true;
    });

    if(!list.length){
      box.innerHTML = '<div class="sub-card">No book found.</div>';
      return;
    }

    var groups = [
      {key:'new', title: isEn?'New Criminal Laws (2023)':'नए आपराधिक कानून (2023)'},
      {key:'old', title: isEn?'Old Laws (Reference)':'पुराने कानून (संदर्भ हेतु)'},
      {key:'const', title: isEn?'Constitution of India':'भारत का संविधान'}
    ];

    var h = '';
    groups.forEach(function(g){
      var items = list.filter(function(b){ return bookGroup(b.code)===g.key; });
      if(!items.length) return;
      h += '<div class="lx-group-title" style="grid-column:1/-1;">'+esc(g.title)+'</div>';
      items.forEach(function(b){
        var title = isEn ? b.en : b.hi;
        var badge = g.key==='new'?'New 2023':(g.key==='old'?'Old':'Constitution');
        var bcls = g.key==='new'?'new':(g.key==='old'?'old':'const');
        h += '<div class="lx-book-card">' +
          '<div><strong>' + esc(title) + '</strong> <span class="lx-badge ' + bcls + '">' + badge + '</span></div>' +
          '<div class="pdf-grid" style="margin-top:8px;">' +
            '<a class="link-btn" href="pdfs/' + esc(b.code) + '_hi.pdf" download target="_blank" rel="noopener noreferrer">📥 हिंदी PDF</a>' +
            '<a class="link-btn" href="pdfs/' + esc(b.code) + '_en.pdf" download target="_blank" rel="noopener noreferrer">📥 English PDF</a>' +
          '</div>' +
        '</div>';
      });
    });
    box.innerHTML = h;
  };

  /* ============================================================
     8. CLEANUP & INIT
     ============================================================ */
  function cleanAll(){
    // Remove old HTML search in helplines
    var hs = document.getElementById('helplineSearch');
    if(hs){
      hs.style.display = 'none';
      var lbl = hs.previousElementSibling;
      if(lbl && lbl.tagName === 'LABEL') lbl.style.display = 'none';
    }
    // Remove extra injected search wrap
    var lxHelp = document.getElementById('lxHelpChips');
    if(lxHelp){
      var sw = lxHelp.querySelector('.lx-search-wrap');
      if(sw) sw.remove();
    }
    // Remove government portals
    var lp = document.getElementById('lxPortals');
    if(lp) lp.remove();
  }

  var origShowTab = window.showTab;
  if(typeof origShowTab === 'function'){
    window.showTab = function(id, btn){
      origShowTab(id, btn);
      if(id === 'lawlib'){
        setTimeout(function(){
          cleanAll();
          rebuildHelpUI();
          ensureBookClean();
          window.renderHelplines();
          window.renderBooks();
        }, 50);
      }
      if(id === 'triage'){
        setTimeout(function(){
          if(document.getElementById('issueSelect') && document.getElementById('issueSelect').value){
            window.renderTriage();
          }
        }, 50);
      }
      if(id === 'checklist'){
        setTimeout(function(){
          if(document.getElementById('docSelect') && document.getElementById('docSelect').value){
            window.renderChecklist();
          }
        }, 50);
      }
    };
  }

  var origSetLang = window.setLang;
  if(typeof origSetLang === 'function'){
    window.setLang = function(l){
      origSetLang(l);
      setTimeout(function(){
        cleanAll();
        rebuildHelpUI();
        ensureBookClean();
        if(document.getElementById('issueSelect') && document.getElementById('issueSelect').value){
          window.renderTriage();
        }
        window.renderHelplines();
        window.renderBooks();
      }, 50);
    };
  }

  function init(){
    cleanAll();
    rebuildHelpUI();
    ensureBookClean();
    window.renderHelplines();
    window.renderBooks();
    // Re-render if issue selected
    var sel = document.getElementById('issueSelect');
    if(sel && sel.value) window.renderTriage();
  }

  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  // Periodic cleanup to be extra safe against old closures
  setInterval(cleanAll, 1500);
})();