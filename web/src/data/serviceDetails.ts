// Service detail page content (/services/<slug>) — text from "StartupHealer_Detailed_Service_Page_Content-20.docx"
// (startuphealer/content_page/), used word for word. One entry per service, keyed by its existing slug (= the document's
// "Suggested URL"). Rendered by app/(site)/services/[slug]/page.tsx into the existing ServiceDetail blocks:
//   heroHeading/heroText → page banner · help/bestFor → "How StartupHealer helps" card · benefits → Benefits block
//   topics → "Everything You Need to Know" accordion · seo → page title, meta description and keywords.
// `eyebrow` and `docTitle` are kept for reference; the banner has no eyebrow slot in the approved design.
// Left out on purpose: three notes the document addresses to the site publisher, not to visitors — "Confirm current charges
// before publishing." (Startup India), the MSME-classification sentence starting "The website should either display…", and the
// Website FAQ "Do you provide domain and hosting?" (its answer is "Confirm … before publishing the package details.").
import type { SchemeTopic } from "./schemes";

export type ServiceDetailContent = {
  /** Service name as written in the document heading. */
  docTitle: string;
  eyebrow: string;
  heroHeading: string;
  heroText: string;
  bestFor: string;
  benefitsTitle: string;
  benefits: string[];
  help: string[];
  topics: SchemeTopic[];
  seo: { title: string; description: string; keywords: string[] };
};

export const serviceDetails: Record<string, ServiceDetailContent> = {
  "startup-india-certificate": {
    docTitle: "Startup India / DPIIT Recognition",
    eyebrow: "STARTUP RECOGNITION",
    heroHeading: "Get Your Startup Recognised. Build with Greater Confidence.",
    heroText:
      "Startup India recognition can help eligible businesses access a range of government-led startup support initiatives. StartupHealer helps founders understand the eligibility conditions, organise the required information and navigate the application process.",
    seo: {
      title: "Startup India Certificate & DPIIT Recognition Assistance",
      description: "Understand Startup India DPIIT recognition, eligibility, benefits and documents. Get guided application support from StartupHealer.",
      keywords: ["Startup India certificate", "DPIIT recognition", "Startup India registration", "startup recognition eligibility", "DPIIT application assistance"],
    },
    benefits: [
      "Recognition as an eligible startup under the Government of India's Startup India framework, subject to approval.",
      "Potential access to selected government schemes, programmes, incubator networks and startup support initiatives, depending on each programme's rules.",
      "Access to certain intellectual-property support and facilitation measures for eligible recognised startups.",
      "Possible eligibility to apply for specific tax-related benefits, subject to separate conditions, approvals and statutory requirements.",
      "Improved credibility when presenting the business to incubators, ecosystem partners and potential investors; recognition does not guarantee investment.",
    ],
    bestFor: "Early-stage businesses and founders building an innovative, scalable or improvement-led product, service or business model.",
    benefitsTitle: "Key benefits and opportunities",
    help: [
      "Understand the business and assess its apparent fit against the published recognition criteria.",
      "Share a document and information checklist.",
      "Help organise the business description and supporting information.",
      "Guide the founder through the application submission process.",
      "Explain the difference between DPIIT recognition and separate scheme or tax-benefit applications.",
    ],
    topics: [
      {
        title: "What is this service?",
        intro:
          "Startup India / DPIIT Recognition is a service that helps businesses understand and complete the relevant registration, certification, setup or growth activity. The exact requirements depend on the business structure, activity, eligibility and applicable rules.",
      },
      {
        title: "Who may be eligible?",
        intro:
          "Broadly, an applicant is expected to meet the definition of an eligible startup under the applicable DPIIT notification and current Startup India rules. Conditions can include the legal form of the entity, age of the entity, turnover limits, and whether it is working towards innovation, development or improvement of products, processes or services, or has a scalable business model with potential for employment or wealth creation. The exact tests and exclusions must be checked against the current official criteria before applying.",
        items: [
          "Eligible entity forms generally include a Private Limited Company, registered Partnership Firm or Limited Liability Partnership.",
          "The entity must meet the current age and turnover conditions under the applicable rules.",
          "The business should demonstrate innovation, improvement or scalability as required by the applicable definition.",
          "An entity formed by splitting up or reconstructing an existing business may be excluded under the applicable rules.",
        ],
      },
      {
        title: "Documents and information commonly required",
        note: "The portal may request additional information or supporting documents depending on the entity and application. The final checklist should be confirmed before filing.",
        items: [
          "Certificate of Incorporation or registration proof.",
          "Entity PAN and basic business details.",
          "Details of directors, partners or authorised signatory, as applicable.",
          "Business description explaining the problem, solution, innovation or improvement and scalability.",
          "Website, product, prototype, pitch deck or supporting material, where available or relevant.",
          "Authorisation or declaration details requested in the current application workflow.",
        ],
      },
      {
        title: "How the process works",
        items: [
          "Initial discussion: understand the entity, business model, stage and objective.",
          "Eligibility review: compare the business against the current DPIIT recognition criteria.",
          "Information preparation: organise entity details and a clear explanation of the product, service or innovation.",
          "Application support: guide the applicant through the official Startup India application workflow.",
          "Review and response: help the applicant understand and respond to any clarification request, where included in the agreed scope.",
          "After recognition: explain how to locate relevant programmes and assess separate eligibility requirements.",
        ],
      },
      {
        title: "Important things to know",
        items: [
          "DPIIT recognition is not the same as approval for every Startup India benefit.",
          "Recognition does not automatically provide funding, grants, loans, tax exemption or investor introductions.",
          "Any tax exemption, including a benefit under Section 80-IAC, has its own eligibility and approval process.",
          "Government application fees and StartupHealer's professional service charges are separate.",
        ],
      },
      {
        title: "Frequently asked questions",
        faqs: [
          {
            q: "What is a Startup India Certificate?",
            a: "It is commonly used to refer to the recognition issued to an eligible startup by DPIIT under the Startup India initiative.",
          },
          {
            q: "Is DPIIT recognition free?",
            a: "The government recognition application is made through the official portal without a government application fee. Any professional assistance fee charged by a service provider is separate.",
          },
          {
            q: "Can a sole proprietorship apply?",
            a: "The recognised entity forms are subject to the current DPIIT criteria. A sole proprietorship generally does not qualify as an eligible entity form for DPIIT startup recognition.",
          },
          {
            q: "Does the certificate guarantee a government grant?",
            a: "No. Recognition may make a startup eligible to explore certain programmes, but each scheme has its own application, selection and funding conditions.",
          },
          {
            q: "Does DPIIT recognition automatically give an income-tax exemption?",
            a: "No. Tax benefits have separate statutory conditions and approval requirements.",
          },
          {
            q: "How long does the process take?",
            a: "Processing time can vary depending on the application, portal workflow and any clarification requests. StartupHealer should provide an estimate only after reviewing the case and current processing conditions.",
          },
          {
            q: "Can an existing business apply?",
            a: "Possibly, if it meets the current definition and conditions. The entity's age, turnover, structure and business activity must be reviewed.",
          },
        ],
      },
    ],
  },
  "msme-certificate": {
    docTitle: "MSME / Udyam Registration",
    eyebrow: "MSME REGISTRATION",
    heroHeading: "Register Your Business as an MSME with Udyam.",
    heroText:
      "Udyam Registration is the Government of India's online process for recognising eligible Micro, Small and Medium Enterprises. StartupHealer helps business owners understand the classification, prepare the required details and complete the registration workflow.",
    seo: {
      title: "MSME Udyam Registration Assistance in India",
      description: "Learn about MSME Udyam Registration, eligibility, benefits and required documents. Get step-by-step registration assistance from StartupHealer.",
      keywords: ["MSME registration", "Udyam registration", "MSME certificate", "MSME benefits", "Udyam certificate"],
    },
    benefits: [
      "Formal recognition of the enterprise as a Micro, Small or Medium Enterprise, as applicable.",
      "Potential access to eligible central and state government schemes and support programmes.",
      "Access to certain credit-related and priority-sector lending benefits, subject to lender and scheme rules.",
      "Potential benefits under applicable delayed-payment protections for qualifying micro and small enterprises.",
      "Eligibility to participate in certain public procurement or tender-related benefits where the relevant rules permit.",
      "Access to selected support for technology, quality, market development and entrepreneurship, subject to scheme conditions.",
    ],
    bestFor: "Micro, small and medium businesses, manufacturers, traders and service providers who want to check their eligibility for Udyam Registration.",
    benefitsTitle: "Key benefits",
    help: [
      "Explain the Udyam process and current classification framework.",
      "Help identify the appropriate business activity and information required.",
      "Provide a checklist and assist with the online application workflow.",
      "Help the business understand the certificate and where it may be relevant.",
      "Explain that each loan, tender or government scheme has separate eligibility and application conditions.",
    ],
    topics: [
      {
        title: "What is this service?",
        intro:
          "MSME / Udyam Registration is a service that helps businesses understand and complete the relevant registration, certification, setup or growth activity. The exact requirements depend on the business structure, activity, eligibility and applicable rules.",
      },
      {
        title: "What is MSME / Udyam Registration?",
        intro:
          "Udyam Registration is the official registration system for eligible Micro, Small and Medium Enterprises in India. Classification is based on prescribed investment and turnover criteria. A Udyam Registration Number and certificate are generated through the official government portal after successful registration.",
      },
      {
        title: "MSME classification",
        intro:
          "The Government of India periodically notifies the investment and turnover limits used to classify micro, small and medium enterprises. These limits can change.",
      },
      {
        title: "Who can apply?",
        items: [
          "Eligible businesses operating in manufacturing, services and other activities recognised under the current Udyam framework.",
          "Proprietorships, partnership firms, Hindu Undivided Families, companies, LLPs, societies, trusts and other eligible organisation types, subject to portal requirements.",
          "Applicants must provide the required Aadhaar, PAN and GST-related details as applicable to the entity and current rules.",
        ],
      },
      {
        title: "Documents and information commonly required",
        items: [
          "Aadhaar details of the proprietor, managing partner or authorised signatory, as applicable.",
          "PAN of the enterprise or relevant person, as required by the portal.",
          "GSTIN, where applicable under GST law and Udyam requirements.",
          "Business name, address, bank details and commencement information.",
          "NIC/activity details describing the business activity.",
          "Investment and turnover information, generally linked with government databases where applicable.",
        ],
      },
      {
        title: "Registration process",
        items: [
          "Check the enterprise type and whether it falls within the current MSME classification framework.",
          "Confirm the Aadhaar and PAN details required for the applicant.",
          "Collect business, bank, activity and contact information.",
          "Complete the Udyam registration process on the official government portal.",
          "Review the submitted details and download the certificate after successful registration.",
        ],
      },
      {
        title: "Important things to know",
        items: [
          "Udyam Registration on the official government portal is free. Do not present a private service fee as a government fee.",
          "Registration does not automatically guarantee a loan, subsidy, tender award or grant.",
          "One enterprise should follow the official rules for registration and inclusion of its activities.",
          "Business information should be accurate and consistent with statutory records.",
        ],
      },
      {
        title: "Frequently asked questions",
        faqs: [
          {
            q: "Is MSME registration compulsory?",
            a: "It is not compulsory for every business. It may be useful for eligible enterprises that want to access applicable MSME recognition and support.",
          },
          {
            q: "Is Udyam Registration free?",
            a: "Yes. The official government Udyam portal provides registration free of cost. Professional assistance, if chosen, may have a separate service fee.",
          },
          {
            q: "Can a service business register?",
            a: "Eligible service enterprises can register, subject to the current Udyam framework and activity requirements.",
          },
          {
            q: "Can a trader apply?",
            a: "Certain trading activities are included for specified benefits under applicable government directions. The exact benefit scope should be checked before making a claim.",
          },
          {
            q: "Will MSME registration help me get a business loan?",
            a: "It may support access to certain lending programmes, but loan approval depends on the lender's assessment, credit profile, documents and scheme conditions.",
          },
          {
            q: "What is the difference between MSME and Udyam?",
            a: "MSME describes the enterprise category. Udyam is the official registration system used to register eligible enterprises.",
          },
          {
            q: "Can I update my Udyam details?",
            a: "The official portal provides mechanisms for updating information, subject to current portal rules.",
          },
        ],
      },
    ],
  },
  "gst-registration": {
    docTitle: "GST Registration",
    eyebrow: "GST REGISTRATION",
    heroHeading: "Get Your Business Ready for GST Compliance.",
    heroText:
      "GST registration gives an eligible business a GST identification number and enables it to meet applicable GST requirements, issue tax invoices and undertake eligible input tax credit claims. StartupHealer helps you understand whether registration applies and guides you through the application.",
    seo: {
      title: "GST Registration Services & Application Assistance",
      description: "Check GST registration requirements, documents, benefits and process for your business. Get guided GST registration assistance from StartupHealer.",
      keywords: ["GST registration", "GST number", "GSTIN registration", "GST registration documents", "GST registration for business"],
    },
    benefits: [
      "Enables a registered business to issue GST-compliant tax invoices where required.",
      "Allows eligible businesses to claim input tax credit, subject to statutory conditions and documentation.",
      "Supports compliant selling to other registered businesses and customers.",
      "May be necessary for certain interstate, e-commerce or other specified business activities, depending on applicable provisions and exemptions.",
      "Helps establish a formal tax registration footprint for business operations.",
    ],
    bestFor:
      "Businesses supplying goods or services in India, including businesses that are approaching applicable turnover thresholds or fall under compulsory-registration provisions.",
    benefitsTitle: "Why GST registration may matter",
    help: [
      "Conduct an initial discussion about the business and its GST position.",
      "Share a document checklist based on the applicant's structure and premises.",
      "Assist with application preparation and online filing.",
      "Guide the applicant on responding to routine clarification requests, within the agreed scope.",
      "Explain immediate post-registration steps and the need for ongoing GST return and record-keeping compliance.",
    ],
    topics: [
      {
        title: "What is this service?",
        intro:
          "GST Registration is a service that helps businesses understand and complete the relevant registration, certification, setup or growth activity. The exact requirements depend on the business structure, activity, eligibility and applicable rules.",
      },
      {
        title: "What is GST Registration?",
        intro:
          "Goods and Services Tax (GST) is India's indirect tax system on the supply of goods and services. GST registration is the process through which a liable person or eligible applicant obtains a GST Identification Number (GSTIN). Whether registration is required depends on turnover, type of supply, state, business model and specific provisions of GST law.",
      },
      {
        title: "Who needs GST registration?",
        intro:
          "Registration requirements depend on the applicable turnover threshold and compulsory-registration provisions. Thresholds can differ by state and by whether the business supplies goods or services. Certain categories of suppliers may be required to register regardless of turnover, while exemptions and special provisions may apply. A case-specific review is essential.",
      },
      {
        title: "Documents and information commonly required",
        items: [
          "PAN of the applicant or entity.",
          "Aadhaar and identity details of proprietor, partners or directors, as applicable.",
          "Proof of principal place of business, such as ownership, rent or consent documents and supporting utility proof as applicable.",
          "Business constitution proof, such as incorporation certificate, partnership deed or other relevant document.",
          "Bank account details and supporting proof, where required in the application process.",
          "Photographs and authorised signatory details, as applicable.",
          "Digital Signature Certificate or other authentication method where required for the entity and application.",
        ],
      },
      {
        title: "GST registration process",
        items: [
          "Review business activity, turnover, location and supply model to determine whether registration is required or appropriate.",
          "Identify the correct applicant type and collect the relevant documents.",
          "Prepare and submit the application through the GST portal.",
          "Complete the required authentication or verification steps.",
          "Respond to any clarification or additional-document request from the department.",
          "After approval, download the registration certificate and understand the post-registration compliance responsibilities.",
        ],
      },
      {
        title: "Important things to know",
        items: [
          "GST registration is not automatically required for every business; legal thresholds and exceptions must be checked.",
          "Input tax credit is subject to eligibility, invoice, supplier-reporting, payment and return conditions under GST law.",
          "Registration is only one part of GST compliance. Returns, payments, records and amendments may also be required.",
          "Do not promise a fixed approval time; department processing and verification can vary.",
        ],
      },
      {
        title: "Frequently asked questions",
        faqs: [
          {
            q: "Is GST registration mandatory for every business?",
            a: "No. It depends on turnover, business activity, state, nature of supply and compulsory-registration provisions.",
          },
          {
            q: "What is a GSTIN?",
            a: "GSTIN is the unique Goods and Services Tax Identification Number allotted to a registered taxpayer.",
          },
          {
            q: "Can I claim input tax credit after registration?",
            a: "Eligible registered taxpayers may claim input tax credit when the statutory conditions are met. Registration alone does not make every purchase credit-eligible.",
          },
          {
            q: "Can a small business voluntarily register?",
            a: "Voluntary registration may be possible. The business should understand the compliance responsibilities that follow.",
          },
          {
            q: "How long does GST registration take?",
            a: "The time can vary depending on application accuracy, verification and whether the department asks for additional information.",
          },
          {
            q: "What happens after I receive GST registration?",
            a: "You may need to issue compliant invoices, maintain records, file applicable returns and pay tax on time.",
          },
          {
            q: "Can StartupHealer help after registration?",
            a: "StartupHealer can explain the support available. Confirm separately whether ongoing return filing and tax advisory are included in your selected service.",
          },
        ],
      },
    ],
  },
  "company-registration": {
    docTitle: "Company Registration",
    eyebrow: "COMPANY & LLP REGISTRATION",
    heroHeading: "Choose the Right Business Structure. Start on a Strong Foundation.",
    heroText:
      "Choosing a legal structure is one of the first important decisions for a founder. StartupHealer helps you understand common entity options, compare their practical implications and navigate the incorporation process with the appropriate professional support.",
    seo: {
      title: "Company Registration in India – Pvt Ltd, LLP & OPC",
      description: "Start your business with the right legal structure. Explore Private Limited, LLP and OPC registration with StartupHealer's guided support.",
      keywords: ["company registration", "private limited company registration", "LLP registration", "OPC registration", "start a company in India"],
    },
    benefits: [
      "Creates a recognised legal structure for operating the business.",
      "Clarifies ownership, roles and responsibilities through applicable constitutional documents.",
      "May support opening business bank accounts, entering contracts and building vendor relationships, subject to institution requirements.",
      "Can provide limited liability protection in structures where the law provides it, subject to exceptions.",
      "May make it easier to structure equity ownership and investment for suitable company forms.",
      "Helps establish a foundation for applicable statutory registrations and compliance.",
    ],
    bestFor: "Founders starting a new venture, co-founders formalising their business, and existing businesses considering a change in legal structure.",
    benefitsTitle: "Potential benefits of formal registration",
    help: [
      "Explain the differences between common business structures in simple language.",
      "Help founders identify questions to discuss with a qualified company-law or tax professional.",
      "Coordinate the document checklist and incorporation workflow.",
      "Assist with application preparation and filing through the appropriate professionals.",
      "Provide a post-registration checklist for relevant registrations and compliance.",
    ],
    topics: [
      {
        title: "What is this service?",
        intro:
          "Company Registration is a service that helps businesses understand and complete the relevant registration, certification, setup or growth activity. The exact requirements depend on the business structure, activity, eligibility and applicable rules.",
      },
      {
        title: "What is company registration?",
        intro:
          "Company registration is the legal process of incorporating a business entity under the applicable law. In India, common structures include a Private Limited Company, One Person Company and Limited Liability Partnership. Partnership firms and proprietorships follow different legal frameworks and have different compliance implications.",
      },
      {
        title: "Common business structures",
        entries: [
          {
            title: "Private Limited Company",
            text: "A Private Limited Company is a separate legal entity with share capital and shareholders. It is commonly considered by founders planning to build a scalable business, bring in equity investors or establish a formal corporate structure. It involves ongoing statutory and corporate compliance.",
          },
          {
            title: "Limited Liability Partnership (LLP)",
            text: "An LLP combines features of a partnership with a separate legal identity and limited liability for partners, subject to law. It may suit professional firms and businesses that prefer a flexible partner-based structure.",
          },
          {
            title: "One Person Company (OPC)",
            text: "An OPC allows a single member to incorporate a company, subject to statutory conditions. It can suit an individual founder who wants a company structure while operating as a single member.",
          },
          {
            title: "Partnership firm and proprietorship",
            text: "A traditional partnership is governed by partnership law and is not the same as an LLP. A proprietorship is owned by one individual and is not incorporated as a separate company. These structures may be simpler in some circumstances but have different liability, continuity and compliance characteristics.",
          },
        ],
      },
      {
        title: "How to choose the right structure",
        items: [
          "Number of founders, owners or partners.",
          "Whether external equity investment is expected.",
          "Risk profile and liability considerations.",
          "Expected turnover, operations and expansion plans.",
          "Compliance capacity and ongoing professional costs.",
          "Tax and regulatory considerations that should be reviewed with a qualified professional.",
        ],
      },
      {
        title: "Documents commonly required",
        items: [
          "PAN and identity/address proof of proposed directors, members or partners.",
          "Photographs and contact details, where required.",
          "Registered office address proof and supporting ownership, rent or consent documents.",
          "Proposed company or LLP names and business activity details.",
          "Digital Signature Certificate and other incorporation forms or declarations as applicable.",
          "Details of shareholding, capital contribution, directors or designated partners.",
        ],
      },
      {
        title: "Registration process",
        items: [
          "Understand the business model, ownership and long-term goals.",
          "Compare suitable entity structures and confirm the selected form.",
          "Check proposed names and prepare incorporation information.",
          "Arrange identity, address, office and other supporting documents.",
          "Prepare and submit the applicable forms through the Ministry of Corporate Affairs process.",
          "Complete verification and respond to any resubmission or clarification request.",
          "Receive incorporation or registration documents and review immediate post-incorporation requirements.",
        ],
      },
      {
        title: "Frequently asked questions",
        faqs: [
          {
            q: "Which is better: Private Limited or LLP?",
            a: "There is no single best option. The choice depends on ownership, investment plans, liability, compliance and business goals.",
          },
          {
            q: "Can one person register a company?",
            a: "An eligible individual may consider an OPC, subject to current statutory conditions. Other structures have their own member or partner requirements.",
          },
          {
            q: "Is company registration the same as GST registration?",
            a: "No. Incorporation creates or registers the legal entity. GST is a separate indirect-tax registration where applicable.",
          },
          {
            q: "Do I need a registered office address?",
            a: "An entity must provide a registered office address and supporting proof as required under the applicable incorporation rules.",
          },
          {
            q: "Will I have compliance after registration?",
            a: "Yes. Companies and LLPs have ongoing statutory and tax-related obligations. The requirements depend on the entity type and activity.",
          },
          {
            q: "Can I change from a proprietorship to a company later?",
            a: "A business may restructure, but the process can involve asset, contract, tax, licence and operational considerations. Obtain professional advice before proceeding.",
          },
        ],
      },
    ],
  },
  "trademark-registration": {
    docTitle: "Trademark Registration",
    eyebrow: "TRADEMARK & BRAND PROTECTION",
    heroHeading: "Protect the Name Your Business Is Building.",
    heroText:
      "Your brand name, logo and distinctive identity help customers recognise your business. Trademark registration can provide legal protection for a mark in relation to specified goods or services. StartupHealer helps you understand the process and coordinate the application journey.",
    seo: {
      title: "Trademark Registration in India – Brand & Logo Protection",
      description: "Protect your business name, logo or tagline. Understand trademark classes, documents, objections and registration with StartupHealer.",
      keywords: ["trademark registration", "brand name registration", "logo trademark", "trademark application India", "trademark class search"],
    },
    benefits: [
      "Provides statutory rights in the registered mark for the covered goods or services, subject to the Trade Marks Act and applicable rules.",
      "Helps the owner take action against unauthorised use of an identical or deceptively similar mark in relevant circumstances.",
      "Can support brand consistency and commercial identity as the business grows.",
      "May help with licensing, assignment or other commercial arrangements.",
      "Allows use of the ® symbol only after registration is granted; the ™ symbol may be used to indicate a claimed mark, subject to appropriate legal guidance.",
    ],
    bestFor: "Businesses, founders and creators who use a distinctive brand name, logo, tagline or other registrable mark.",
    benefitsTitle: "Why consider registering a trademark?",
    help: [
      "Understand the brand and intended commercial use.",
      "Coordinate a preliminary availability search and explain its limitations.",
      "Help organise applicant information and supporting documents.",
      "Coordinate filing and track important application updates within the agreed scope.",
      "Help the applicant understand examination, objection and opposition stages and when specialist legal advice may be needed.",
    ],
    topics: [
      {
        title: "What is this service?",
        intro:
          "Trademark Registration is a service that helps businesses understand and complete the relevant registration, certification, setup or growth activity. The exact requirements depend on the business structure, activity, eligibility and applicable rules.",
      },
      {
        title: "What is trademark registration?",
        intro:
          "A trademark is a sign capable of distinguishing the goods or services of one business from those of others. It may include a word, logo, device, label or other permitted mark. Registration is sought in one or more classes based on the goods or services for which protection is requested.",
      },
      {
        title: "What can be protected?",
        items: [
          "Brand or business names in word form.",
          "Logos and device marks.",
          "Taglines or slogans, if they meet registrability requirements.",
          "Other distinctive signs recognised under trademark law.",
        ],
      },
      {
        title: "Trademark classes explained",
        intro:
          "Goods and services are grouped into classes under the Nice Classification. The correct class or classes depend on what the business actually sells or provides. Filing in the wrong class or an incomplete set of classes can leave important commercial activities uncovered.",
      },
      {
        title: "Documents and information commonly required",
        items: [
          "Applicant's name, address and legal status.",
          "Clear representation of the word mark or logo.",
          "Description of the goods or services and proposed class or classes.",
          "Date of first use and supporting evidence, if claiming prior use.",
          "Power of Attorney or authorisation, where applicable.",
          "Entity details and supporting documents for the applicant category, where relevant.",
        ],
      },
      {
        title: "Trademark application process",
        items: [
          "Brand review: identify the exact name, logo or mark to be protected.",
          "Preliminary search: review similar marks and potential conflicts. A search reduces uncertainty but cannot guarantee registration.",
          "Class selection: identify relevant goods and services.",
          "Application preparation: confirm applicant details, mark representation and use information.",
          "Filing: submit the application to the Trade Marks Registry.",
          "Examination: the Registry may issue an examination report or objections.",
          "Response and publication: prepare a response or attend a hearing where required; accepted applications may proceed to publication for opposition.",
          "Registration: if the application clears the applicable stages without unresolved issues, registration may be granted.",
        ],
      },
      {
        title: "Important things to know",
        items: [
          "A search cannot guarantee that a mark will be accepted or that no third party will oppose it.",
          "Registration is not automatic; the Registry may raise objections and third parties may oppose an application.",
          "Trademark protection is territorial and class-specific.",
          "Do not use the ® symbol before registration is granted.",
          "Renewal is generally required at prescribed intervals to maintain a registration.",
        ],
      },
      {
        title: "Frequently asked questions",
        faqs: [
          {
            q: "Is trademark registration compulsory?",
            a: "No, but it can be an important way to protect a brand and establish statutory rights.",
          },
          {
            q: "Can I register only a logo?",
            a: "A logo may be filed as a device mark. A word mark and logo may require separate strategic consideration.",
          },
          {
            q: "How many trademark classes do I need?",
            a: "It depends on the goods and services offered. The appropriate classes should be identified from the actual business activities.",
          },
          {
            q: "Can I use ™ before registration?",
            a: "The ™ symbol is commonly used to indicate a claimed trademark. It does not mean the mark is registered.",
          },
          {
            q: "When can I use ®?",
            a: "Use ® only after the trademark has been registered, and only in relation to the registered mark and covered goods or services.",
          },
          {
            q: "Can my application be rejected?",
            a: "Yes. The Registry may raise objections or refuse an application on statutory grounds. Third parties may also oppose it.",
          },
          {
            q: "How long does trademark registration take?",
            a: "The timeline varies based on examination, objections, hearings, opposition and Registry processing. Avoid relying on a guaranteed timeline.",
          },
        ],
      },
    ],
  },
  "iso-9001-certification": {
    docTitle: "ISO 9001:2015 Certification Support",
    eyebrow: "QUALITY MANAGEMENT SYSTEM",
    heroHeading: "Build Customer Confidence with a Strong Quality Management System.",
    heroText:
      "ISO 9001:2015 is an international standard for quality management systems. It helps organisations build consistent processes, understand customer requirements and improve performance. StartupHealer supports businesses in understanding the preparation and certification journey.",
    seo: {
      title: "ISO 9001:2015 Certification Support for Businesses",
      description: "Understand ISO 9001:2015, QMS benefits, preparation, documentation and audit stages. Get certification-readiness support from StartupHealer.",
      keywords: ["ISO 9001 certification", "ISO 9001:2015", "quality management system", "ISO certification assistance", "QMS documentation"],
    },
    benefits: [
      "More consistent and documented business processes.",
      "Clearer responsibilities, process ownership and performance monitoring.",
      "Structured handling of customer feedback, nonconformities and corrective action.",
      "Improved ability to demonstrate a quality-management approach to customers and business partners.",
      "May help meet supplier or tender requirements where ISO 9001 certification is specifically requested.",
      "Supports a culture of continual improvement.",
    ],
    bestFor: "Businesses that want to strengthen quality processes, demonstrate management-system discipline and meet relevant customer or tender requirements.",
    benefitsTitle: "Potential benefits",
    help: [
      "Explain the ISO 9001:2015 framework in practical business language.",
      "Coordinate a readiness discussion and document checklist.",
      "Support preparation of relevant QMS documentation and process information, within the agreed scope.",
      "Help the organisation plan for internal readiness activities.",
      "Coordinate with an independent certification body where applicable.",
    ],
    topics: [
      {
        title: "What is this service?",
        intro:
          "ISO 9001:2015 Certification Support is a service that helps businesses understand and complete the relevant registration, certification, setup or growth activity. The exact requirements depend on the business structure, activity, eligibility and applicable rules.",
      },
      {
        title: "What is ISO 9001:2015?",
        intro:
          "ISO 9001:2015 specifies requirements for a quality management system (QMS). It focuses on how an organisation manages processes, customer focus, leadership, risk-based thinking, performance evaluation and continual improvement. Certification is an independent assessment of the organisation's QMS against the standard.",
      },
      {
        title: "Who can pursue certification?",
        intro:
          "Organisations of different sizes and sectors may implement a QMS. The scope, complexity and documentation should be appropriate to the organisation's activities, products, services, risks and operating context. A certification body will determine whether the system meets the standard within the proposed scope.",
      },
      {
        title: "Information and records commonly needed",
        items: [
          "Organisation profile, locations, products and services.",
          "Proposed QMS scope and process map.",
          "Quality policy and measurable quality objectives.",
          "Process responsibilities, operating controls and relevant records.",
          "Risk and opportunity assessment, where applicable.",
          "Internal audit and management review records.",
          "Evidence of corrective actions and performance monitoring, as applicable.",
        ],
      },
      {
        title: "Typical preparation and certification journey",
        items: [
          "Initial discussion: understand the organisation, activities, locations and reason for certification.",
          "Scope definition: identify the activities and locations to be covered by the QMS.",
          "Gap assessment: compare current practices with the requirements of ISO 9001:2015.",
          "System preparation: develop or improve processes, responsibilities and documented information.",
          "Implementation: put the QMS into practice and maintain records.",
          "Internal audit and management review: assess readiness and address gaps.",
          "Independent certification audit: a competent certification body conducts the audit and makes its certification decision.",
          "Surveillance and renewal: maintain the system and complete required ongoing audits.",
        ],
      },
      {
        title: "Important things to know",
        items: [
          "ISO develops standards; it does not itself issue ISO 9001 certificates to companies.",
          "Certification should be issued by an independent certification body. Check its competence and accreditation status where accreditation is required or important to the customer.",
          "Do not imply that a certificate is guaranteed or can be issued without a proper assessment.",
          "Certification scope, audit duration, costs and ongoing surveillance requirements depend on the organisation and certification body.",
        ],
      },
      {
        title: "Frequently asked questions",
        faqs: [
          {
            q: "What does ISO 9001:2015 mean?",
            a: "It is an international standard that sets requirements for a quality management system.",
          },
          {
            q: "Is ISO 9001 only for manufacturers?",
            a: "No. Organisations in many sectors, including service businesses, can implement a QMS.",
          },
          {
            q: "Does ISO issue the certificate?",
            a: "No. ISO develops the standard. Independent certification bodies conduct audits and issue certificates.",
          },
          {
            q: "Is certification compulsory?",
            a: "It is not universally compulsory. Some customers, contracts or tenders may require it.",
          },
          {
            q: "How long does certification take?",
            a: "It depends on the organisation's readiness, scope, complexity, implementation and audit availability.",
          },
          {
            q: "Will StartupHealer issue the certificate?",
            a: "The certification decision and certificate must come from the independent certification body. StartupHealer's role should be described accurately as preparation and coordination support.",
          },
        ],
      },
    ],
  },
  "funding-investment-support": {
    docTitle: "Funding & Investment Support",
    eyebrow: "FUNDING & INVESTMENT READINESS",
    heroHeading: "Get Funding-Ready with the Right Preparation and Guidance.",
    heroText:
      "Finding funding starts with understanding what your business needs and which funding route may fit. StartupHealer helps founders explore relevant options, strengthen their business presentation and prepare for discussions with banks, schemes, incubators or investors.",
    seo: {
      title: "Startup Funding, Grants & Investment Support",
      description: "Explore startup grants, government schemes, loans and investment readiness. Get guidance on eligibility, business plans and pitch preparation.",
      keywords: ["startup funding in India", "government grants for startups", "startup investment support", "pitch deck preparation", "business plan for funding"],
    },
    benefits: [
      "Clarifies how much funding is required and what it will be used for.",
      "Helps founders explain the problem, solution, market and business model.",
      "Creates a more structured view of revenue, costs, cash flow and milestones.",
      "Improves the quality and consistency of documents shared with funders.",
      "Helps founders identify eligibility requirements and application deadlines before applying.",
    ],
    bestFor: "Startups and growing businesses exploring grants, government schemes, loans, incubator programmes or private investment.",
    benefitsTitle: "How funding readiness helps",
    help: [
      "Discuss the funding requirement and business stage.",
      "Help identify relevant funding routes and published eligibility criteria.",
      "Support business-plan and pitch-deck preparation, if included in the agreed package.",
      "Help organise financial projections and use-of-funds explanations, with assumptions clearly stated.",
      "Provide pitch practice and application-readiness support, where offered.",
      "Explain that final selection, sanction, investment and disbursement are controlled by the funder.",
    ],
    topics: [
      {
        title: "What is this service?",
        intro:
          "Funding & Investment Support is a service that helps businesses understand and complete the relevant registration, certification, setup or growth activity. The exact requirements depend on the business structure, activity, eligibility and applicable rules.",
      },
      {
        title: "Funding options to understand",
        items: [
          "Government grants and challenge-based programmes: competitive support for eligible projects under specific scheme guidelines.",
          "Incubator and accelerator programmes: mentorship, ecosystem access and, in some programmes, funding support.",
          "Seed funding: early-stage capital provided through eligible programmes or investment arrangements.",
          "Bank and financial-institution loans: debt funding assessed on repayment capacity, credit profile, security and lender criteria.",
          "Angel and venture investment: equity or equity-linked capital for businesses that fit an investor's thesis and growth expectations.",
          "Working-capital and equipment finance: funding for eligible operational or asset needs.",
        ],
      },
      {
        title: "Who may benefit?",
        items: [
          "Idea-stage founders assessing incubator or prototype-support programmes.",
          "Early-stage startups preparing for grants, seed programmes or angel conversations.",
          "Operating businesses exploring loans, expansion finance or equipment funding.",
          "Founders who need a business plan, pitch deck, financial projections or application support.",
        ],
      },
      {
        title: "Information and documents commonly needed",
        items: [
          "Founder and entity profile, incorporation details and ownership information.",
          "Business model, product or service description and target customer.",
          "Problem statement, market opportunity and competitor overview.",
          "Revenue model, current traction, customer evidence and key metrics, where available.",
          "Funding amount sought, proposed use of funds and milestone plan.",
          "Financial statements, bank statements, projections and cash-flow assumptions, as applicable.",
          "Pitch deck, business plan, registrations, licences and scheme-specific documents.",
        ],
      },
      {
        title: "Our funding support process",
        items: [
          "Discovery: understand the business stage, funding requirement and intended use of funds.",
          "Route mapping: identify possible grants, incubators, loans or investment routes to investigate.",
          "Eligibility review: compare the business against published scheme or funder criteria; eligibility is not a guarantee of selection.",
          "Readiness preparation: help organise the business plan, pitch deck, projections and supporting documents, where included.",
          "Application or outreach preparation: support the founder in preparing a complete and consistent submission.",
          "Follow-up preparation: help the founder prepare for pitch discussions, due diligence questions or additional information requests.",
        ],
      },
      {
        title: "Important things to know",
        items: [
          "StartupHealer cannot guarantee a grant, loan, investment, incubator selection or funding amount.",
          "Each programme has its own eligibility, application window, evaluation process and disbursement terms.",
          "Some government programmes require application through an approved incubator or implementing agency.",
          "Investor introductions, if offered, should be described only to the extent actually available and should never imply a guaranteed meeting or investment.",
          "Funding support fees and any third-party charges should be disclosed clearly before engagement.",
        ],
      },
      {
        title: "Frequently asked questions",
        faqs: [
          {
            q: "Can StartupHealer get me a government grant?",
            a: "StartupHealer can help you understand and prepare for relevant programmes where support is offered. Grants are competitive and are awarded by the relevant authority or implementing organisation.",
          },
          {
            q: "Do I need to be registered to apply for funding?",
            a: "Many programmes require an incorporated or registered entity, while some idea-stage programmes may have different conditions. Check the specific scheme.",
          },
          {
            q: "Can you prepare my pitch deck?",
            a: "Pitch-deck support can be provided if it is included in the selected service package. Confirm the scope, number of revisions and inputs required.",
          },
          {
            q: "Can you arrange investor meetings?",
            a: "Any investor introductions or pitch opportunities depend on the actual network and programme availability. A meeting or investment cannot be guaranteed.",
          },
          {
            q: "Do you help with bank loans?",
            a: "Support may include understanding loan options and preparing documents. Loan approval is always subject to the lender's assessment.",
          },
          {
            q: "What should I prepare before a funding consultation?",
            a: "Have a short business description, current stage, funding requirement, intended use of funds and any existing registrations or traction details ready.",
          },
        ],
      },
    ],
  },
  "website-design-development": {
    docTitle: "Website Design & Development",
    eyebrow: "WEBSITE DESIGN & DEVELOPMENT",
    heroHeading: "Turn Your Website into a Strong First Impression.",
    heroText:
      "Your website is often the first place a potential customer learns about your business. StartupHealer helps businesses build professional, mobile-friendly websites that explain their offering clearly and guide visitors towards an enquiry or action.",
    seo: {
      title: "Website Design & Development Services for Businesses",
      description: "Build a professional, mobile-friendly business website with StartupHealer. Explore website design, development, landing pages and enquiry features.",
      keywords: ["website design company", "website development services", "business website design", "responsive website development", "startup website"],
    },
    benefits: [
      "Explain your products, services and value proposition clearly.",
      "Build credibility through consistent branding, useful information and contact details.",
      "Help customers find important information on mobile, tablet and desktop.",
      "Generate enquiries through consultation forms, calls or messaging links.",
      "Provide a foundation for search visibility and digital marketing.",
      "Make it easier to update content as the business grows, depending on the chosen platform.",
    ],
    bestFor: "New businesses that need a first website and established businesses that want to improve their design, content, performance or conversion journey.",
    benefitsTitle: "What a professional business website can do",
    help: [
      "Understand the business and website objective.",
      "Plan the pages and visitor journey.",
      "Create a design and content direction aligned with the brand.",
      "Develop the agreed pages and functionality.",
      "Test the website and coordinate launch.",
      "Explain available maintenance or future improvement options.",
    ],
    topics: [
      {
        title: "What is this service?",
        intro:
          "Website Design & Development is a service that helps businesses understand and complete the relevant registration, certification, setup or growth activity. The exact requirements depend on the business structure, activity, eligibility and applicable rules.",
      },
      {
        title: "What does website design and development include?",
        intro:
          "Website design focuses on the structure, layout, visual identity and user experience. Development turns that design into a working website with responsive pages, navigation, forms and other agreed functionality. The final scope depends on the project brief.",
      },
      {
        title: "Website options",
        items: [
          "Business or corporate website.",
          "Service-based website with individual service landing pages.",
          "Startup or product website.",
          "Portfolio or professional website.",
          "Landing pages for campaigns and lead generation.",
          "E-commerce website, where included in the agreed scope.",
        ],
      },
      {
        title: "Features that may be included",
        items: [
          "Responsive layouts for mobile, tablet and desktop.",
          "Home, About, Services, Contact and other agreed pages.",
          "Contact or lead forms and call-to-action buttons.",
          "WhatsApp and click-to-call links using verified business contact details.",
          "Basic on-page SEO setup, page titles and meta descriptions.",
          "Analytics or tracking setup when access and requirements are provided.",
          "CMS or admin functionality where included in the selected platform and package.",
          "Basic performance, security and backup considerations appropriate to the platform.",
        ],
      },
      {
        title: "Information required to begin",
        items: [
          "Business name, logo, brand colours and contact details.",
          "Business overview, target customers and key differentiators.",
          "Service or product descriptions, pricing information if intended for publication.",
          "Images, videos, testimonials and other approved brand assets.",
          "Reference websites or design preferences.",
          "Domain and hosting access, if already purchased.",
          "Required pages, forms, integrations and functionality.",
        ],
      },
      {
        title: "Website development process",
        items: [
          "Discovery: understand business goals, audience and website requirements.",
          "Sitemap and content plan: agree pages, navigation and information hierarchy.",
          "Design direction: establish layout, typography, colours and visual style.",
          "Content and asset collection: finalise text, images, brand materials and approvals.",
          "Development: build responsive pages and agreed features.",
          "Review and testing: check content, links, forms, responsiveness and basic performance.",
          "Launch: connect the domain and publish after client approval and access checks.",
          "Post-launch: provide handover and any maintenance support included in the agreement.",
        ],
      },
      {
        title: "Frequently asked questions",
        faqs: [
          {
            q: "How much does a website cost?",
            a: "The cost depends on page count, design complexity, content, integrations, e-commerce features and maintenance needs. Share your requirements for a scoped quotation.",
          },
          {
            q: "How long does website development take?",
            a: "Timelines depend on scope, content readiness, feedback and integrations. A project schedule should be agreed after discovery.",
          },
          {
            q: "Will my website work on mobile?",
            a: "Responsive design should be part of the agreed build so pages adapt to common screen sizes and devices.",
          },
          {
            q: "Will my website rank on Google automatically?",
            a: "No website can be guaranteed a particular ranking. Basic SEO setup can help search engines understand the pages, but rankings depend on many factors and ongoing work.",
          },
          {
            q: "Can I update the website myself?",
            a: "That depends on the platform and whether a content-management system or editing access is included.",
          },
          {
            q: "Can you redesign my existing website?",
            a: "Yes, a redesign may be possible after reviewing the current website, platform, content and required improvements.",
          },
        ],
      },
    ],
  },
  "digital-marketing": {
    docTitle: "Digital Marketing",
    eyebrow: "DIGITAL MARKETING & GROWTH",
    heroHeading: "Reach the Right Audience. Turn Attention into Enquiries.",
    heroText:
      "Digital marketing helps businesses reach potential customers through search, social media, paid advertising and useful content. StartupHealer plans digital activity around your business goals, audience and budget, with tracking to understand what is working.",
    seo: {
      title: "Digital Marketing Services – SEO, Ads & Lead Generation",
      description: "Grow your business with digital marketing, SEO, paid advertising, social media, lead generation and analytics support from StartupHealer.",
      keywords: ["digital marketing services", "performance marketing", "SEO services", "social media marketing", "lead generation services"],
    },
    benefits: [
      "Reach audiences based on relevant interests, intent, location or other permitted targeting options.",
      "Build awareness and trust through consistent brand communication.",
      "Generate enquiries through search, social media and paid campaigns.",
      "Measure activity and identify opportunities to improve.",
      "Connect marketing activity with website, CRM and follow-up processes where integrations are available.",
    ],
    bestFor: "Businesses that want to improve online visibility, generate enquiries, build brand awareness or make their marketing more measurable.",
    benefitsTitle: "Potential benefits",
    help: [
      "Understand the business objective and target customer.",
      "Recommend a practical channel mix and campaign plan.",
      "Support campaign, SEO, content or social media execution according to the agreed scope.",
      "Review landing pages and lead-generation journeys.",
      "Help set up tracking and reporting where technically and legally appropriate.",
      "Use performance insights to guide ongoing improvements.",
    ],
    topics: [
      {
        title: "What is this service?",
        intro:
          "Digital Marketing is a service that helps businesses understand and complete the relevant registration, certification, setup or growth activity. The exact requirements depend on the business structure, activity, eligibility and applicable rules.",
      },
      {
        title: "What is digital marketing?",
        intro:
          "Digital marketing uses online channels and tools to promote a business, attract relevant audiences and encourage actions such as enquiries, purchases, bookings or sign-ups. The right mix depends on the target audience, product, sales cycle, location and budget.",
      },
      {
        title: "Our digital marketing services",
        entries: [
          {
            title: "Paid advertising & performance marketing",
            text: "Plan and manage paid campaigns on suitable platforms, such as search and social advertising channels. Work may include campaign strategy, audience planning, creative direction, landing-page recommendations, budget monitoring and performance reporting.",
          },
          {
            title: "SEO & search engine optimisation",
            text: "Improve the technical and content foundations that help search engines discover and understand your website. Work may include keyword research, page structure, on-page improvements, content recommendations, local SEO and performance monitoring.",
          },
          {
            title: "Social media & content marketing",
            text: "Build a consistent social presence with platform-appropriate content. Work may include content planning, post and creative direction, captions, short-form video concepts, publishing support and community engagement planning.",
          },
          {
            title: "Website & conversion optimisation",
            text: "Review the visitor journey and improve the pages, forms and calls to action that help turn relevant traffic into enquiries or customers. This may include landing-page reviews, form improvements and conversion tracking recommendations.",
          },
          {
            title: "Marketing automation & customer engagement",
            text: "Use suitable tools and workflows to organise leads, follow up with prospects and maintain customer communication. Scope may include lead routing, automated notifications, CRM workflows and messaging integrations.",
          },
          {
            title: "Analytics, tracking & growth strategy",
            text: "Set measurable goals and review performance using suitable analytics and advertising data. Reporting may cover traffic, campaign spend, enquiries, conversion rates and other agreed metrics.",
          },
        ],
      },
      {
        title: "How we plan a digital marketing engagement",
        items: [
          "Business discovery: understand the offer, audience, geography, competition and sales process.",
          "Goal setting: define the main outcome, such as qualified enquiries, online sales, visibility or engagement.",
          "Channel selection: choose suitable channels based on customer behaviour and budget.",
          "Strategy and content plan: agree messaging, campaign structure, content and landing-page needs.",
          "Launch and tracking: configure campaigns and measurement where access and permissions are available.",
          "Optimisation: review results and make changes based on evidence.",
          "Reporting and next steps: share performance insights and recommendations.",
        ],
      },
      {
        title: "Important things to know",
        items: [
          "Marketing results depend on the offer, competition, audience, budget, creative, website and follow-up process.",
          "Paid advertising spend is separate from agency or service fees unless a written package says otherwise.",
          "Do not guarantee a fixed number of leads, sales, ranking positions or return on ad spend.",
          "Access to advertising accounts, websites, analytics and CRM systems must be authorised by the client.",
          "Customer data must be handled in line with applicable privacy and platform requirements.",
        ],
      },
      {
        title: "Frequently asked questions",
        faqs: [
          {
            q: "Which digital marketing service should I choose?",
            a: "It depends on your goal. Search visibility, paid leads, brand awareness and customer retention may need different channels. A consultation can help prioritise.",
          },
          {
            q: "How soon will I see results?",
            a: "Paid campaigns can begin generating data soon after launch, while SEO and content usually require sustained effort. Outcomes vary and cannot be guaranteed.",
          },
          {
            q: "Do you manage Meta and Google Ads?",
            a: "Confirm the platforms included in the service scope. Campaign management, creative production and advertising spend should be listed separately in the proposal.",
          },
          {
            q: "Is the advertising budget included in your fee?",
            a: "Unless specifically stated in the proposal, media spend should be treated separately from service fees.",
          },
          {
            q: "Can you guarantee leads or sales?",
            a: "No responsible provider can guarantee a specific outcome. Performance depends on multiple factors outside the marketer's control.",
          },
          {
            q: "Do you provide monthly reports?",
            a: "Reporting frequency and metrics should be agreed in the service scope. Reports should reflect the channels and tracking available.",
          },
          {
            q: "Can you improve my existing campaigns?",
            a: "Yes, an audit may identify opportunities in targeting, creative, landing pages, tracking and lead follow-up.",
          },
        ],
      },
    ],
  },
};

/** Document's "Common CTA copy" supporting line and "Suggested form success message". */
export const SERVICE_FORM_COPY = {
  text: "Tell us about your business. Our team will understand your requirements and explain the next steps.",
  success: "Thank you for reaching out to StartupHealer. Your consultation request has been submitted. Our team will contact you using the details provided.",
};

export const getServiceDetail = (slug: string): ServiceDetailContent | undefined => serviceDetails[slug];
