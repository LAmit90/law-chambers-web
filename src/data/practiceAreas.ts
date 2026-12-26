export type PracticeIconKey =
  | "scale"
  | "shield"
  | "briefcase"
  | "building"
  | "users"
  | "fileCheck"
  | "scrollText"
  | "landmark";

export interface PracticeArea {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  icon: PracticeIconKey;
  image: string;
  imageAlt: string;
  summary: string;
  overview: string[];
  mattersHandled: string[];
  services: string[];
  applicableForums: string[];
  faqs: { question: string; answer: string }[];
  seoTitle: string;
  seoDescription: string;
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    slug: "civil-litigation",
    index: "01",
    title: "Civil Litigation",
    shortTitle: "Civil Litigation",
    icon: "scale",
    image: "/images/scales-justice.webp",
    imageAlt: "Classical scales of justice statue representing civil litigation",
    summary:
      "Representation in civil suits, injunctions, recovery proceedings, declarations, and appellate remedies before civil courts.",
    overview: [
      "Civil disputes often involve substantial personal or business interests, long-standing rights, and detailed documentary evidence. Sound civil litigation begins with verifying facts, limitation periods, jurisdiction, and appropriate statutory reliefs before approaching court.",
      "The chambers represents plaintiffs and defendants across original civil suits, interim injunction applications, execution petitions, and appeals — focusing on structured pleadings and timely procedural compliance.",
    ],
    mattersHandled: [
      "Suits for permanent, temporary, and mandatory injunctions",
      "Declaratory suits and partition actions",
      "Money recovery suits and summary suits (Order XXXVII CPC)",
      "Specific performance of agreements",
      "Damages, compensation, and tortious claims",
      "Civil appeals, revisions, and execution proceedings",
    ],
    services: [
      "Pre-litigation document review and legal opinion",
      "Drafting and replying to statutory and legal notices",
      "Preparation of plaints, written statements, and interim applications",
      "Evidence affidavit drafting and cross-examination preparation",
      "Court representation and settlement negotiations",
    ],
    applicableForums: [
      "Civil Judge (Junior & Senior Division) Courts",
      "District & Appellate Civil Courts",
      "Arbitral Tribunals (where contractual arbitration applies)",
    ],
    faqs: [
      {
        question: "What should I bring for an initial civil dispute consultation?",
        answer:
          "Please bring a brief chronological note along with copies of relevant agreements, correspondence, legal notices received or sent, and any prior court orders. Do not send sensitive originals over a public contact form.",
      },
      {
        question: "Can a civil dispute be resolved without a prolonged trial?",
        answer:
          "Depending on the nature of the dispute and the stance of the parties, pre-suit notices, structured negotiation, mediation, or court-referred settlement may be explored alongside formal legal remedies.",
      },
    ],
    seoTitle: "Civil Litigation Advocate in Pune | Bhosale Law Chambers",
    seoDescription:
      "Civil litigation legal services in Shivajinagar, Pune — injunctions, recovery suits, specific performance, declaratory suits, and civil appeals.",
  },
  {
    slug: "criminal-law",
    index: "02",
    title: "Criminal Law",
    shortTitle: "Criminal Law",
    icon: "shield",
    image: "/images/courtroom-gavel.webp",
    imageAlt: "Wooden courtroom gavel representing criminal defence and procedure",
    summary:
      "Criminal defence, bail and anticipatory bail applications, trial representation, private complaints, and statutory appeals.",
    overview: [
      "Criminal proceedings carry immediate consequences for personal liberty, reputation, and livelihood. Prompt, measured legal guidance grounded in procedural law helps safeguard statutory rights from the earliest stage.",
      "The chambers advises complainants and accused persons in criminal matters under applicable Indian criminal statutes, including the Bharatiya Nyaya Sanhita (BNS), Bharatiya Nagarik Suraksha Sanhita (BNSS), and legacy IPC/CrPC proceedings where applicable.",
    ],
    mattersHandled: [
      "Regular bail and anticipatory bail applications",
      "Criminal trial defence and magistrate court proceedings",
      "Criminal complaints and cheque dishonour prosecutions",
      "Applications for discharge, exemption, and return of property",
      "Criminal revision petitions and appeals",
      "Advisory during police inquiries and summons stages",
    ],
    services: [
      "Review of FIR, chargesheet, and evidentiary records",
      "Preparation and arguing of bail applications",
      "Drafting private complaints and reply notices",
      "Trial strategy, witness examination, and written arguments",
      "Coordination for higher-court remedies where required",
    ],
    applicableForums: [
      "Judicial Magistrate First Class (JMFC) Courts",
      "Sessions & Special Courts",
      "Appellate Criminal Forums (in coordination as required)",
    ],
    faqs: [
      {
        question: "When should legal counsel be consulted in a criminal matter?",
        answer:
          "Early consultation is advisable upon receiving a police notice, summons, complaint, or threat of FIR, so procedural steps and documentation can be handled lawfully and without delay.",
      },
      {
        question: "Are discussions about criminal matters kept confidential?",
        answer:
          "Yes. Communications with an advocate are governed by professional confidentiality obligations under Indian law. Avoid sharing confidential documents through public web forms.",
      },
    ],
    seoTitle: "Criminal Law Advocate in Pune | Bhosale Law Chambers",
    seoDescription:
      "Criminal law advisory and representation in Pune — bail, anticipatory bail, trial defence, complaints, revisions, and appeals.",
  },
  {
    slug: "corporate-commercial-law",
    index: "03",
    title: "Corporate & Commercial Law",
    shortTitle: "Corporate & Commercial",
    icon: "briefcase",
    image: "/images/corporate-office.webp",
    imageAlt: "Minimal walnut legal conference table with linen dossier and fountain pen",
    summary:
      "Legal advisory for businesses, partnerships, shareholder arrangements, commercial disputes, and arbitration matters.",
    overview: [
      "Businesses operate amidst overlapping contractual, regulatory, and commercial obligations. Clear legal structuring and disciplined dispute management help organisations prevent costly escalations and protect operational continuity.",
      "The chambers works with entrepreneurs, family-owned businesses, LLPs, and companies on commercial dispute resolution, partnership matters, vendor disagreements, and day-to-day legal documentation.",
    ],
    mattersHandled: [
      "Shareholder, director, and partnership disputes",
      "Breach of commercial contracts and supply agreements",
      "Commercial recovery and invoice disputes",
      "Domestic arbitration and conciliation proceedings",
      "Business structuring documentation and LLP/partnership deeds",
      "Employment, NDA, and vendor dispute advisory",
    ],
    services: [
      "Commercial legal risk assessment and written opinions",
      "Contract negotiation, redlining, and compliance review",
      "Issuance and response to commercial breach notices",
      "Representation in commercial courts and arbitration",
      "Settlement deed drafting and dispute closure",
    ],
    applicableForums: [
      "Commercial Courts",
      "Domestic Arbitral Tribunals & Mediation Centres",
      "Civil & Appellate Forums",
    ],
    faqs: [
      {
        question: "Do you advise small businesses and LLPs as well as companies?",
        answer:
          "Yes. Legal advisory and dispute representation are structured according to the size, industry, and practical needs of sole proprietorships, partnerships, LLPs, and corporate entities.",
      },
    ],
    seoTitle: "Corporate & Commercial Lawyer in Pune | Bhosale Law Chambers",
    seoDescription:
      "Corporate and commercial law counsel in Pune — contract breaches, partnership disputes, commercial litigation, arbitration, and business advisory.",
  },
  {
    slug: "property-real-estate-disputes",
    index: "04",
    title: "Property & Real Estate Disputes",
    shortTitle: "Property & Real Estate",
    icon: "building",
    image: "/images/legal-library.webp",
    imageAlt: "Classic law chambers bookshelves representing property and land law research",
    summary:
      "Title verification, land and flat disputes, redevelopment concerns, tenancy issues, partition suits, and real estate documentation.",
    overview: [
      "Property transactions and disputes in India often involve decades-old title chains, revenue records, municipal sanctions, and statutory registrations. Thorough due diligence and careful title analysis are essential before transacting or litigating.",
      "The chambers handles disputes and documentation relating to residential, commercial, and ancestral properties — advising homebuyers, landowners, housing societies, and developers with methodical documentation review.",
    ],
    mattersHandled: [
      "Title disputes, ownership declarations, and boundary conflicts",
      "Partition and ancestral property claims",
      "Landlord–tenant, leave & licence, and eviction disputes",
      "Builder–buyer delays and real estate agreement breaches",
      "Co-operative housing society and redevelopment disputes",
      "Specific performance and cancellation of sale deeds",
    ],
    services: [
      "Title due diligence and chain-of-title examination",
      "Drafting of sale deeds, gift deeds, release deeds, and leases",
      "Public notices, objections, and caveat filings",
      "Injunctions against unauthorized construction or dispossession",
      "Representation in property litigation and consumer/RERA matters",
    ],
    applicableForums: [
      "Civil & District Courts",
      "Small Causes & Rent Courts",
      "RERA & Consumer Dispute Commissions (as applicable)",
    ],
    faqs: [
      {
        question: "Which property documents are helpful for a title review?",
        answer:
          "Typically, prior sale deeds, 7/12 extracts or property cards, index II copies, sanctioned building plans, share certificates, occupancy certificates, and any encumbrance notices assist in preliminary assessment.",
      },
    ],
    seoTitle: "Property Dispute Lawyer in Pune | Bhosale Law Chambers",
    seoDescription:
      "Property and real estate dispute legal services in Pune — title verification, partition suits, tenancy disputes, redevelopment, and property documentation.",
  },
  {
    slug: "family-matrimonial-law",
    index: "05",
    title: "Family & Matrimonial Law",
    shortTitle: "Family & Matrimonial",
    icon: "users",
    image: "/images/chamber-study.webp",
    imageAlt: "Quiet legal study room representing confidential family law counsel",
    summary:
      "Sensitive, confidential representation in matrimonial disputes, divorce proceedings, child custody, maintenance, and succession.",
    overview: [
      "Family and matrimonial matters demand legal clarity paired with restraint, dignity, and discretion. Legal decisions made during personal transitions have lasting implications for children, finances, and family relationships.",
      "The chambers assists clients across contested and mutual-consent matrimonial proceedings, custody arrangements, maintenance claims, domestic law remedies, and estate succession planning.",
    ],
    mattersHandled: [
      "Mutual consent and contested divorce proceedings",
      "Child custody, visitation rights, and guardianship petitions",
      "Maintenance and alimony applications",
      "Proceedings under domestic protection legislation",
      "Restitution of conjugal rights and judicial separation",
      "Wills, probate, succession certificates, and family settlements",
    ],
    services: [
      "Confidential legal consultation and procedural mapping",
      "Mediation support and consent terms drafting",
      "Drafting petitions, replies, and interim applications",
      "Representation before Family Courts and appellate forums",
      "Estate planning, wills, and settlement deed drafting",
    ],
    applicableForums: [
      "Family Courts",
      "Judicial Magistrate & Sessions Courts (where applicable)",
      "Civil Courts for Succession & Probate",
    ],
    faqs: [
      {
        question: "Is mediation considered before contested family proceedings?",
        answer:
          "Yes. Where safe and appropriate, constructive mediation and consent terms are encouraged to reduce emotional and procedural strain, while keeping formal legal safeguards intact.",
      },
    ],
    seoTitle: "Family & Matrimonial Lawyer in Pune | Bhosale Law Chambers",
    seoDescription:
      "Confidential family and matrimonial law counsel in Pune — mutual and contested divorce, child custody, maintenance, wills, and succession.",
  },
  {
    slug: "consumer-protection",
    index: "06",
    title: "Consumer Protection",
    shortTitle: "Consumer Protection",
    icon: "fileCheck",
    image: "/images/legal-drafting.webp",
    imageAlt: "Signing a formal legal document representing consumer complaints and notices",
    summary:
      "Assistance with consumer complaints, deficiency in service, unfair trade practices, insurance claims, and e-commerce disputes.",
    overview: [
      "The Consumer Protection Act, 2019 provides structured statutory remedies for buyers and service users aggrieved by defective goods, deficient services, or unfair trade practices. Clear documentation of invoices, warranties, and correspondence strengthens any complaint.",
      "The chambers advises both individual consumers and businesses responding to consumer complaints, ensuring accurate calculation of claims, limitation compliance, and disciplined representation before commissions.",
    ],
    mattersHandled: [
      "Deficiency in banking, insurance, healthcare, and telecom services",
      "Defective product and warranty denial complaints",
      "Real estate delay and builder service deficiency claims",
      "E-commerce, travel, and misleading advertisement disputes",
      "Defence of businesses against consumer complaints",
      "Consumer appeals and execution of commission orders",
    ],
    services: [
      "Evaluation of invoices, terms, and grievance history",
      "Drafting pre-complaint legal notices to service providers",
      "Filing and defending complaints before consumer commissions",
      "Preparation of evidence affidavits and written submissions",
      "Representation during hearings and execution proceedings",
    ],
    applicableForums: [
      "District Consumer Disputes Redressal Commission",
      "State Consumer Disputes Redressal Commission",
      "Mediation Cells attached to Consumer Commissions",
    ],
    faqs: [
      {
        question: "Should a legal notice be sent before filing a consumer complaint?",
        answer:
          "While not always mandatory, a clear written notice documenting the grievance and giving a reasonable opportunity to resolve the issue often clarifies the record and sometimes achieves an early settlement.",
      },
    ],
    seoTitle: "Consumer Protection Lawyer in Pune | Bhosale Law Chambers",
    seoDescription:
      "Consumer protection legal assistance in Pune — service deficiency, defective goods, insurance claims, notices, and District/State Commission representation.",
  },
  {
    slug: "contract-legal-documentation",
    index: "07",
    title: "Contract & Legal Documentation",
    shortTitle: "Contracts & Drafting",
    icon: "scrollText",
    image: "/images/legal-drafting.webp",
    imageAlt: "Fountain pen poised over a crisp legal contract document",
    summary:
      "Precision drafting, vetting, and negotiation of commercial agreements, property deeds, legal notices, wills, and affidavits.",
    overview: [
      "Most avoidable disputes begin with ambiguous, copied, or incomplete documents. Carefully drafted agreements clarify rights, payment milestones, termination conditions, and dispute resolution clauses before obligations commence.",
      "The chambers prepares bespoke legal documents tailored to Indian statutory requirements — including stamp duty, notarization, and registration considerations relevant to Maharashtra.",
    ],
    mattersHandled: [
      "Service, vendor, supply, and consultancy agreements",
      "Partnership deeds, LLP agreements, and MOUs",
      "NDAs, employment contracts, and confidentiality agreements",
      "Sale deeds, lease deeds, leave & licence, and gift deeds",
      "Power of attorney, affidavits, indemnities, and undertakings",
      "Wills, family settlement deeds, and legal notices",
    ],
    services: [
      "Custom contract drafting from scratch",
      "Risk-focused review and redlining of counterparty drafts",
      "Guidance on execution, stamp duty, and registration steps",
      "Drafting formal legal notices, replies, and demand letters",
      "Standard contract templates for recurring business operations",
    ],
    applicableForums: [
      "Advisory & transactional documentation across India",
      "Registration & stamping coordination guidance (Maharashtra)",
    ],
    faqs: [
      {
        question: "Can an existing draft contract be reviewed before signing?",
        answer:
          "Yes. Reviewing payment terms, liability caps, termination rights, indemnity clauses, and governing law before execution helps identify risks and clarify obligations upfront.",
      },
    ],
    seoTitle: "Contract Drafting & Legal Documentation in Pune | Bhosale Law Chambers",
    seoDescription:
      "Legal drafting and contract vetting in Pune — commercial agreements, MOUs, property deeds, legal notices, affidavits, and wills.",
  },
  {
    slug: "banking-financial-disputes",
    index: "08",
    title: "Banking & Financial Disputes",
    shortTitle: "Banking & Finance",
    icon: "landmark",
    image: "/images/hero-chambers.webp",
    imageAlt: "Prestigious law chambers interior representing banking and financial advisory",
    summary:
      "SARFAESI and DRT proceedings, cheque dishonour (Sec. 138 NI Act), loan recovery, guarantor defences, and lender–borrower disputes.",
    overview: [
      "Banking and financial disputes are governed by strict statutory timelines — from Section 138 NI Act notice periods to SARFAESI Section 13(2) objections and DRT filing limitations. Timely legal response is often decisive in preserving procedural rights.",
      "The chambers assists borrowers, guarantors, MSMEs, and financial stakeholders in understanding notices, negotiating structured settlements, and defending or prosecuting recovery proceedings.",
    ],
    mattersHandled: [
      "Section 138 NI Act (cheque dishonour) complaints and defence",
      "SARFAESI Act notices, objections, and auction challenges",
      "Debt Recovery Tribunal (DRT) applications and replies",
      "Loan recovery suits and one-time settlement (OTS) negotiations",
      "Personal and corporate guarantor liability disputes",
      "Unauthorized banking transactions and financial grievances",
    ],
    services: [
      "Urgent review of statutory demand and possession notices",
      "Drafting replies under Sec. 138 NI Act and Sec. 13(3A) SARFAESI",
      "Preparation of DRT filings, written statements, and stay applications",
      "Representation in magistrate, civil, and tribunal proceedings",
      "Advisory on restructuring and settlement documentation",
    ],
    applicableForums: [
      "Debt Recovery Tribunal (DRT) & DRAT (as applicable)",
      "JMFC & Special NI Act Courts",
      "Commercial & Civil Courts",
    ],
    faqs: [
      {
        question: "Why are timelines critical in cheque bounce or SARFAESI matters?",
        answer:
          "Both the Negotiable Instruments Act and the SARFAESI Act prescribe strict statutory periods for replies, complaints, objections, and appeals. Early review helps avoid inadvertent waiver of rights.",
      },
    ],
    seoTitle: "Banking & Financial Dispute Lawyer in Pune | Bhosale Law Chambers",
    seoDescription:
      "Banking and financial dispute representation in Pune — SARFAESI, DRT proceedings, Section 138 NI Act cheque bounce, loan recovery, and settlements.",
  },
];

export function getPracticeAreaBySlug(slug: string): PracticeArea | undefined {
  return PRACTICE_AREAS.find((area) => area.slug === slug);
}

export const WHY_CHOOSE_US = [
  {
    number: "01",
    title: "Client-Focused Legal Approach",
    description:
      "Each matter is assessed on its own facts, documents, and practical objectives rather than treated with a one-size-fits-all template.",
  },
  {
    number: "02",
    title: "Thorough Legal Research",
    description:
      "Arguments, notices, and opinions are grounded in careful reading of applicable Indian statutes, procedural rules, and judicial precedent.",
  },
  {
    number: "03",
    title: "Transparent Communication",
    description:
      "Clear updates on procedural stages, realistic timelines, documentation requirements, and fee structures before work begins.",
  },
  {
    number: "04",
    title: "Professional Integrity",
    description:
      "Candid assessment of strengths and risks — strictly adhering to ethical duties under the Advocates Act, 1961 and Bar Council rules.",
  },
  {
    number: "05",
    title: "Strategic Legal Solutions",
    description:
      "Balanced evaluation of negotiation, mediation, statutory notices, and litigation remedies to choose an appropriate course of action.",
  },
  {
    number: "06",
    title: "Confidential Handling",
    description:
      "Client identities, commercial records, and personal disclosures are treated with discretion and strict professional confidentiality.",
  },
] as const;

export const EXPERTISE_PILLARS = [
  {
    phase: "Phase 01",
    title: "Matter Assessment & Fact Audit",
    description:
      "Reviewing chronological facts, agreements, notices, court orders, limitation timelines, and jurisdiction before recommending next steps.",
    deliverables: [
      "Preliminary document review",
      "Limitation & jurisdiction check",
      "Written risk and options summary",
    ],
  },
  {
    phase: "Phase 02",
    title: "Research & Legal Strategy",
    description:
      "Examining governing statutes, amendments, and relevant court rulings to map viable non-litigious and litigation pathways.",
    deliverables: [
      "Statutory & precedent research",
      "Evaluation of mediation or notice routes",
      "Structured procedural roadmap",
    ],
  },
  {
    phase: "Phase 03",
    title: "Drafting & Representation",
    description:
      "Preparing precise notices, pleadings, contracts, affidavits, and submissions tailored to the specific court, tribunal, or commercial forum.",
    deliverables: [
      "Legal notices, plaints & replies",
      "Evidence & written arguments",
      "Regular hearing status updates",
    ],
  },
  {
    phase: "Phase 04",
    title: "Resolution & Follow-Through",
    description:
      "Supporting decree execution, compliance steps, settlement deed closure, appeals assessment, and future preventive documentation.",
    deliverables: [
      "Settlement / consent terms drafting",
      "Execution & compliance guidance",
      "Post-order advisory review",
    ],
  },
] as const;
