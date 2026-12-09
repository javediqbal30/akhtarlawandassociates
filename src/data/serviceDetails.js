// Extended content shown on each individual service detail page (/services/:id).
// Keyed by the same `id` used in src/data/services.js

export const serviceDetails = {
  'income-tax': {
    intro:
      "Your annual income tax return is more than a form you file once a year. It's your financial identity in Pakistan. Whether you're filing as a salaried individual, a business owner, a sole proprietor, a partnership/AOP, a company, or an NGO/trust, we cover every subtype: salaried returns, proprietorship filings, partnership/AOP filings, trust/NPO returns, and company income tax. We prepare and file the return personally, so nothing is missed and nothing is late.",
    benefits: [
      { title: 'Active Taxpayer Status', text: 'Filing on time places you on the ATL, which sharply lowers withholding tax on banking, vehicle and property transactions.' },
      { title: 'Wealth Reconciliation Handled', text: 'Your wealth statement is reconciled against last year’s figures so there are no red flags for FBR to question.' },
      { title: 'One Filer for Every Income Type', text: 'Salaried, sole proprietor, freelancer or NGO: the same discipline is applied to each return, regardless of income source.' },
      { title: 'Deadline Protection', text: 'You get reminders well ahead of the 30 September (individuals/AOP) or 31 December (companies) deadline, not a scramble on the last day.' },
    ],
    process: [
      { title: 'Document Collection', text: 'Salary slips, bank statements, property and investment details are collected and reviewed against last year’s filed return.' },
      { title: 'Return Preparation & Filing', text: 'Your income tax return and wealth statement are prepared and filed directly on the FBR IRIS portal.' },
      { title: 'Acknowledgement & Advice', text: 'You receive your filed acknowledgement and a short note on anything relevant for next year’s planning.' },
    ],
    documents: [
      'CNIC (front & back, scanned)',
      'Salary certificate or last 12 months’ salary slips',
      'Bank statement(s) for the tax year',
      'Details of property, vehicles or investments held',
      'Last year’s filed tax return (if any)',
    ],
    faqs: [
      { q: 'Who is legally required to file an income tax return?', a: 'Anyone earning above the taxable threshold, owning a vehicle above 1000cc, owning property beyond a certain size, or holding a National Tax Number is required to file. This covers most salaried professionals, freelancers and business owners.' },
      { q: 'What happens if I miss the 30 September deadline?', a: 'You face a daily penalty and default surcharge on any unpaid tax, plus removal from the Active Taxpayer List, meaning higher withholding on your bank transactions until you file and pay the surcharge for restoration.' },
      { q: 'Can you file returns for previous, unfiled years?', a: 'Yes, in most cases prior-year returns can still be filed, though penalties may apply. We review your specific situation before filing so there are no surprises.' },
      { q: 'Do I need to file if my income is below the taxable limit?', a: 'You may not owe tax, but filing (even a nil return) keeps you on the Active Taxpayer List, which still reduces withholding tax on banking, property and vehicle transactions.' },
    ],
  },

  'sales-tax': {
    intro:
      'Once your business crosses the taxable turnover threshold, sales tax registration stops being optional. We handle GST/STRN registration, monthly sales tax return filing, input/output reconciliation, digital invoicing compliance and withholding statement coordination, so your business is covered from registration through recurring submissions.',
    benefits: [
      { title: 'STRN Registered Correctly', text: 'Your Sales Tax Registration Number is set up against the right business category from day one, avoiding rework later.' },
      { title: 'Monthly Filing, Never Missed', text: 'Returns are filed every month on schedule, with input/output tax reconciled before submission.' },
      { title: 'POS & Invoicing Guidance', text: 'You get clear direction on FBR’s digital invoicing and POS integration requirements as they apply to your business.' },
      { title: 'Fewer Compliance Flags', text: 'Consistent, reconciled filing keeps your business off FBR’s risk radar for mismatched sales tax data.' },
    ],
    process: [
      { title: 'Eligibility & Category Check', text: 'Your business activity and turnover are reviewed to confirm the correct sales tax category before registration.' },
      { title: 'STRN Registration', text: 'Registration is completed on the FBR portal along with any required bank and utility verification.' },
      { title: 'Ongoing Monthly Filing', text: 'Sales and purchase data is reconciled and the return is filed before the monthly deadline, every month.' },
    ],
    documents: [
      'Business NTN and CNIC of owner(s)',
      'Bank account maintenance certificate',
      'Latest paid utility bill of business premises',
      'Sales and purchase invoices for the filing period',
      'Business letterhead (for registration correspondence)',
    ],
    faqs: [
      { q: 'At what turnover does sales tax registration become mandatory?', a: 'This depends on your business category. Manufacturers, importers, wholesalers/distributors and certain retailers each have different thresholds under the Sales Tax Act. We confirm this against your specific business before registering.' },
      { q: 'What is input/output tax reconciliation?', a: 'It’s matching the sales tax you’ve charged customers (output) against the sales tax you’ve paid on business purchases (input), so the net amount payable or refundable to FBR is accurate before filing.' },
      { q: 'What happens if a monthly return is filed late?', a: 'A default surcharge and penalty apply, and repeated late filing can affect your business’s Active Taxpayer status for sales tax.' },
      { q: 'Do I need POS integration for my business?', a: 'It depends on your sector. FBR has been extending mandatory point-of-sale integration to more retail categories. We’ll confirm whether it applies to you and guide the setup if it does.' },
    ],
  },

  'provincial-revenue': {
    intro:
      'If your business operates in the services sector, provincial sales tax obligations run alongside your federal FBR filings. Each province regulates this through its own authority: Punjab Revenue Authority (PRA), Balochistan Revenue Authority (BRA) and Khyber Pakhtunkhwa Revenue Authority (KPRA). We register your business with the applicable authority and keep the two return cycles reconciled so figures never mismatch.',
    benefits: [
      { title: 'Correct Provincial Registration', text: 'Your business is registered with the applicable provincial authority under the right service category from the outset.' },
      { title: 'Periodic Returns Filed on Time', text: 'Returns are filed to each authority’s specific schedule, avoiding penalties for late or missed submissions.' },
      { title: 'Federal-Provincial Coordination', text: 'Provincial filings are coordinated with your FBR sales tax filings so figures reconcile rather than raising flags on either side.' },
      { title: 'Multi-Province Support', text: 'If your business operates across more than one province, each registration is handled without duplicated or conflicting filings.' },
    ],
    process: [
      { title: 'Applicability Check', text: 'We confirm which provincial authority applies to your service and the taxable rate for your specific activity.' },
      { title: 'Registration', text: 'Registration is completed on the relevant province’s portal with the required business documentation.' },
      { title: 'Periodic Filing', text: 'Returns are prepared and filed on the required cycle, reconciled against your federal sales tax data.' },
    ],
    documents: [
      'Business NTN and CNIC of owner(s)',
      'Nature of services provided and province(s) of operation',
      'Bank account maintenance certificate',
      'Latest paid utility bill of business premises',
      'FBR sales tax registration details (if applicable)',
    ],
    faqs: [
      { q: 'What’s the difference between FBR sales tax and provincial revenue authorities?', a: 'FBR (federal) sales tax generally applies to goods, while PRA, SRB, BRA and KPRA apply sales tax specifically to services rendered within their respective province. A business dealing in both goods and services may need to register with more than one.' },
      { q: 'If my business operates in more than one province, do I register with each authority?', a: 'Yes, typically you register with the revenue authority of every province where the service is actually rendered or the client is based, depending on that authority’s place-of-supply rules.' },
      { q: 'How often are provincial returns filed?', a: 'Most provincial returns follow a monthly cycle, similar to the federal sales tax cycle, though this can vary by service category, and we confirm the correct cycle at registration.' },
      { q: 'What happens if federal and provincial filings don’t match?', a: 'Mismatched figures between FBR and a provincial authority can trigger queries from either side, which is why we reconcile both before each submission.' },
    ],
  },

  'business-registration': {
    intro:
      'Most businesses in Pakistan start as a sole proprietorship, partnership or Association of Persons (AOP) before they scale. We handle the registration end to end, including sole proprietorship, partnership/AOP registration, NTN issuance linked to your CNIC, and the documentation needed for business bank accounts, invoices and future compliance.',
    benefits: [
      { title: 'Correct Structure From the Start', text: 'We help you choose between sole proprietorship, partnership or AOP based on how the business will actually operate, not guesswork.' },
      { title: 'Partnership Deed Drafted Properly', text: 'For partnerships and AOPs, the deed is drafted to reflect real profit-sharing and responsibilities, reducing future disputes.' },
      { title: 'NTN Linked & Ready to Trade', text: 'Your business NTN is issued and linked to your CNIC, so you can invoice, open accounts and register for tax immediately.' },
      { title: 'Bank Account Support', text: 'You get the specific documentation banks require for business account opening, prepared in the format they expect.' },
    ],
    process: [
      { title: 'Structure Consultation', text: 'We discuss your business activity, partners (if any) and growth plans to recommend the right structure.' },
      { title: 'Registration & Deed Drafting', text: 'NTN registration and, where applicable, the partnership/AOP deed are prepared and filed.' },
      { title: 'Handover & Next Steps', text: 'You receive your registration certificate and NTN, with guidance on any sales tax or provincial registration that follows.' },
    ],
    documents: [
      'CNIC of owner(s) or all partners',
      'Business name and nature of activity',
      'Partnership deed (if already drafted, or we draft one)',
      'Business address proof (utility bill or rent agreement)',
      'Passport-size photographs of owner(s)/partners',
    ],
    faqs: [
      { q: 'What’s the difference between a sole proprietorship and an AOP?', a: 'A sole proprietorship has a single owner and the business income is treated as personal income. An AOP (Association of Persons) has two or more partners sharing profit under a deed, and is taxed as a separate entity type under FBR rules.' },
      { q: 'How long does business registration usually take?', a: 'NTN issuance for a sole proprietorship is typically quick once documents are verified. Partnership/AOP registration can take a little longer where a deed needs to be drafted and reviewed.' },
      { q: 'Can I convert my business into a private limited company later?', a: 'Yes. Many businesses start as a sole proprietorship or partnership and convert to an SECP-registered company once they scale. We handle that transition when you’re ready.' },
      { q: 'Do I need a separate sales tax registration as well?', a: 'Only if your business activity or turnover requires it. We’ll flag this during registration so you’re not caught off guard later.' },
    ],
  },

  'company-incorporation': {
    intro:
      'Incorporating through SECP gives your business a separate legal identity, limited liability, and credibility, whether you are setting up a private limited company, a Single Member Company (SMC), or a Limited Liability Partnership (LLP). We handle company incorporation, name reservation, M&A drafting, and the annual SECP compliance needed to stay in good standing.',
    benefits: [
      { title: 'Limited Liability Protection', text: 'Your personal assets are legally separated from the company’s liabilities once incorporation is complete.' },
      { title: 'Investor & Client Credibility', text: 'An SECP-registered company is generally viewed as more credible for funding rounds, tenders and larger client contracts.' },
      { title: 'Name Reserved, Documents Drafted', text: 'Name reservation, Memorandum and Articles of Association are handled correctly on the eServices portal the first time.' },
      { title: 'Never Miss an Annual Filing', text: 'You get reminders ahead of every SECP annual return and statutory filing, avoiding late penalties.' },
    ],
    process: [
      { title: 'Name Reservation', text: 'Your proposed company name is checked for availability and reserved on the SECP eServices portal.' },
      { title: 'Incorporation Filing', text: 'The Memorandum and Articles of Association are drafted and the company is incorporated with SECP.' },
      { title: 'Post-Incorporation Compliance', text: 'NTN issuance, bank account documentation and a calendar of annual SECP filings are set up for you.' },
    ],
    documents: [
      'CNIC of all directors/shareholders',
      'Proposed company name (2 to 3 options)',
      'Registered office address proof',
      'Nature of business activity',
      'Shareholding ratio between directors',
    ],
    faqs: [
      { q: 'How is a private limited company different from a sole proprietorship?', a: 'A private limited company is a separate legal entity from its owners, offering limited liability protection. A sole proprietorship has no such separation, and the owner is personally liable for business debts.' },
      { q: 'What ongoing filings does an SECP company need to make?', a: 'At minimum, an annual return (Form A/34) and financial statements each year, along with any change in directors, shareholding or registered address as it happens.' },
      { q: 'Can a single person set up a private limited company?', a: 'Yes, through a Single Member Company (SMC), which gives the same limited liability protection with just one director/shareholder.' },
      { q: 'What happens if annual SECP filings are missed?', a: 'SECP can impose penalties and, over time, mark the company as inactive or move toward striking it off the register, which creates complications if you want to reactivate it later.' },
    ],
  },

  trademark: {
    intro:
      'Your brand name, logo and taglines are business assets, and without registration, they are far easier for a competitor to copy or register first. We handle the trademark search, IPO-Pakistan filing and class selection so your brand identity is legally yours.',
    benefits: [
      { title: 'Exclusive Right to Your Brand', text: 'Registration gives you the legal right to stop others from using an identical or confusingly similar name, logo or slogan.' },
      { title: 'Search Before You File', text: 'A thorough search is run first, so you know whether your proposed mark is genuinely available before you commit to filing.' },
      { title: 'Correct Class Selection', text: 'Your application is filed under the right IPO-Pakistan class(es) for your actual goods or services, a common point of rejection when done incorrectly.' },
      { title: 'Renewal Tracking', text: 'Once registered, your renewal date is tracked so protection never lapses without your knowledge.' },
    ],
    process: [
      { title: 'Trademark Search', text: 'We search existing IPO-Pakistan records to check for conflicting or similar marks before filing.' },
      { title: 'Application Filing', text: 'The application is drafted with the correct class(es) and filed with IPO-Pakistan on your behalf.' },
      { title: 'Follow-up & Registration', text: 'We track the application through examination and any objections until the certificate is issued, then track renewal.' },
    ],
    documents: [
      'Logo/wordmark file (if applicable)',
      'CNIC or business registration/NTN certificate',
      'List of goods/services the mark will cover',
      'Proof of first use (if already in use), such as invoices or packaging',
      'Business address',
    ],
    faqs: [
      { q: 'How long does trademark registration take in Pakistan?', a: 'It varies depending on IPO-Pakistan’s processing time and whether any objections are raised, but applicants typically should plan for it to take several months from filing to certificate.' },
      { q: 'Can I use the ™ symbol before registration is complete?', a: 'Yes, ™ can be used once an application is filed to signal your claim, while ® is reserved for marks that are already registered.' },
      { q: 'What if someone is already using a similar name?', a: 'This is exactly what the search stage is for. If a conflicting mark exists, we’ll advise you before filing rather than after rejection.' },
      { q: 'Does a trademark protect my business name and my logo together?', a: 'They are typically filed as separate marks (wordmark vs. logo/device mark) for the strongest protection, though this depends on your specific brand.' },
    ],
  },

  ngo: {
    intro:
      'Non-profits, trusts and welfare organisations operate under a different registration and tax regime than commercial businesses. We handle trust registration, NPO registration with SECP or registrar, and the annual compliance needed to keep your organisation active and tax-exempt.',
    benefits: [
      { title: 'Correct Registration Route', text: 'We help you register under the right structure (Trust, Society or Section 42 Company) based on how your organisation actually operates.' },
      { title: 'Active Status Maintained', text: 'Annual returns are filed on schedule so your organisation stays in good standing rather than lapsing into inactive status.' },
      { title: '12(2) Exemption Guidance', text: 'We guide you through the documentation FBR requires for tax-exemption certification under Section 100C / 12(2), where applicable.' },
      { title: 'Donor-Ready Documentation', text: 'Properly maintained registration and filings make it far easier to satisfy donor due-diligence requirements.' },
    ],
    process: [
      { title: 'Structure & Documentation Review', text: 'We confirm the right registration route and prepare the founding documents (trust deed, memorandum, etc.).' },
      { title: 'Registration Filing', text: 'The organisation is registered with the relevant authority: Registrar of Trusts, Societies, or SECP for Section 42 companies.' },
      { title: 'Annual Compliance', text: 'Annual returns and, where applicable, exemption certificate renewals are filed to keep the organisation active.' },
    ],
    documents: [
      'CNIC of founders/trustees',
      'Draft or existing trust deed / memorandum',
      'Organisation’s objectives and activities',
      'Registered address proof',
      'Bank account details (once opened)',
    ],
    faqs: [
      { q: 'What’s the difference between a Trust, a Society and a Section 42 company?', a: 'A Trust is formed by a deed for a specific charitable purpose; a Society is registered under the Societies Registration Act for member-based organisations; a Section 42 company is an SECP-registered non-profit with a corporate structure. Each suits different types of organisations.' },
      { q: 'How does an NPO get tax-exempt status?', a: 'Tax exemption under Section 100C generally requires the organisation to be approved by FBR as a non-profit organisation and, in most cases, hold valid 12(2) or equivalent certification. This needs to be applied for and renewed, it is not automatic.' },
      { q: 'Do NGOs need to file annual tax returns even if they don’t earn profit?', a: 'Yes. Non-profits are still required to file annual returns with FBR (and their registering authority) to remain compliant and retain any exemption they hold.' },
      { q: 'Can foreign donations be received directly into the organisation’s account?', a: 'This depends on the organisation’s registration type and whether it has the required approvals (such as from the Economic Affairs Division for foreign funding). We’ll advise based on your specific structure.' },
    ],
  },

  chamber: {
    intro:
      'Chamber of Commerce membership is often the quiet requirement behind trade documentation, tender eligibility and export paperwork. We prepare and submit your application and supporting documents, and track renewal so membership never lapses at an inconvenient time.',
    benefits: [
      { title: 'Access to Trade Documentation', text: 'Membership is often required for Certificates of Origin and other trade documents needed for import/export.' },
      { title: 'Tender Eligibility', text: 'Many government and corporate tenders require proof of active Chamber membership as part of the bidding criteria.' },
      { title: 'Networking & Credibility', text: 'Membership signals an established, registered business to trade partners, banks and larger clients.' },
      { title: 'Renewal Reminders', text: 'We track your renewal date so membership stays continuous without a last-minute scramble.' },
    ],
    process: [
      { title: 'Eligibility Check', text: 'We confirm your business registration and category meet the specific Chamber’s membership requirements.' },
      { title: 'Application Preparation', text: 'The application form and supporting documents are prepared and submitted on your behalf.' },
      { title: 'Verification & Confirmation', text: 'We coordinate any verification requested by the Chamber and confirm your membership certificate.' },
    ],
    documents: [
      'Business registration certificate / NTN',
      'CNIC of owner(s) or directors',
      'Business address proof',
      'Bank account maintenance certificate',
      'Passport-size photograph',
    ],
    faqs: [
      { q: 'Which businesses actually need Chamber of Commerce membership?', a: 'It’s most commonly needed by import/export businesses, manufacturers, and any business that will bid on government or corporate tenders requiring proof of Chamber registration.' },
      { q: 'How long does membership approval usually take?', a: 'This varies by Chamber and completeness of your documents, so we prepare the application to minimise back-and-forth and delays.' },
      { q: 'Does membership need to be renewed every year?', a: 'Yes, Chamber membership is typically renewed annually, and we track this date so it doesn’t lapse unnoticed.' },
      { q: 'Can a sole proprietorship apply for Chamber membership?', a: 'Yes. Sole proprietorships, partnerships and companies can all apply, provided the underlying business registration is in place.' },
    ],
  },

  'tax-litigation': {
    intro:
      'Not every FBR matter is resolved with a notice reply. When an assessment is contested, an audit finding is disputed, or a case moves to appeal, you need direct representation, not paperwork handed off to whoever is available. We represent clients personally before the Commissioner (Appeals), the Appellate Tribunal Inland Revenue (ATIR) and, where required, in tax references before the High Court.',
    benefits: [
      { title: 'Representation, Not Just Filing', text: 'Your case is argued in person at hearings, built on the same documentation and filing history we already know.' },
      { title: 'Appeals Filed Within Limitation', text: 'Appeals before the Commissioner (Appeals) and ATIR are filed strictly within the statutory limitation period.' },
      { title: 'Strategy Built on Your Record', text: 'Case strategy is built around your actual filing and assessment history, not a generic template argument.' },
      { title: 'Continuity From Notice to Appeal', text: 'If your matter started as a notice we handled, the same context carries through to litigation, so nothing is re-explained from scratch.' },
    ],
    process: [
      { title: 'Case Review', text: 'The assessment order, audit finding or notice outcome is reviewed against your filing record to identify the grounds for appeal.' },
      { title: 'Appeal Drafting & Filing', text: 'Grounds of appeal are drafted and filed before the appropriate forum within the statutory deadline.' },
      { title: 'Hearing & Follow-through', text: 'You are represented at hearings, with the matter tracked through to a final order or further appeal if needed.' },
    ],
    documents: [
      'Copy of the assessment order or appealable decision',
      'CNIC and NTN details',
      'Complete filing history relevant to the case',
      'Any prior notices and replies on the matter',
      'Bank/asset documents referenced in the order',
    ],
    faqs: [
      { q: 'When does a matter move from a notice reply to litigation?', a: 'If FBR issues a formal assessment or order you disagree with after a notice reply, or after an audit, that order becomes appealable. That’s when representation before the Commissioner (Appeals) or ATIR becomes relevant.' },
      { q: 'How long do I have to file an appeal?', a: 'Appeals to the Commissioner (Appeals) generally must be filed within 30 days of the order, and further appeal to ATIR within a further statutory window. Missing these deadlines can forfeit your right to appeal, so timing matters.' },
      { q: 'Do I need to be present at every hearing?', a: 'Not always. In most proceedings you can be represented without attending every hearing personally, though we’ll flag any stage where your presence is genuinely required.' },
      { q: 'What happens if the case goes against me at the Tribunal?', a: 'A further reference can, in appropriate cases, be filed before the High Court on a question of law, and we’ll advise honestly on whether that’s worth pursuing for your specific matter.' },
    ],
  },

  'corporate-consultancy': {
    intro:
      'Some businesses need more than a once-a-year filing relationship. They need someone thinking about structure, compliance timing and tax exposure as decisions are being made, not after. Corporate consultancy is an ongoing advisory relationship: before you sign a new contract, bring in a partner, or restructure, you have someone to check with first.',
    benefits: [
      { title: 'A Compliance Calendar for Your Business', text: 'Every filing deadline relevant to your business, whether tax, SECP or provincial, is tracked in one place, so nothing is missed.' },
      { title: 'Advice Before, Not After', text: 'Structuring, hiring and contract decisions are reviewed for tax and compliance impact before they’re finalised.' },
      { title: 'Direct Access', text: 'You deal with Advocate Jawad directly, not a rotating team of juniors who don’t know your business history.' },
      { title: 'One View Across Every Filing', text: 'Federal tax, provincial tax and SECP obligations are managed together, so nothing falls through the cracks between them.' },
    ],
    process: [
      { title: 'Business Review', text: 'Your current structure, registrations and filing history are reviewed to map out what’s in place and what’s missing.' },
      { title: 'Compliance Calendar Setup', text: 'A calendar of every recurring filing and deadline relevant to your business is built and shared with you.' },
      { title: 'Ongoing Advisory', text: 'You reach out as decisions come up, such as new contracts, hiring or expansion, and get advice before you commit.' },
    ],
    documents: [
      'Business/company registration documents',
      'Existing NTN, STRN and SECP filing history',
      'CNIC of owner(s)/directors',
      'Brief overview of business activities and plans',
    ],
    faqs: [
      { q: 'How is this different from just filing my taxes each year?', a: 'Annual filing is reactive; it records what already happened. Corporate consultancy is ongoing, so decisions are reviewed for their tax and compliance impact before they happen, not after.' },
      { q: 'Is this only for companies, or can a sole proprietorship use it too?', a: 'Any registered business, whether a sole proprietorship, partnership or company, can benefit, though the scope of advice differs depending on your structure.' },
      { q: 'What does a typical month look like on this arrangement?', a: 'This varies by business, but generally includes staying on top of filing deadlines and being available for questions as they come up, rather than a fixed monthly checklist.' },
      { q: 'Can I start with a single service and move to consultancy later?', a: 'Yes. Many clients start with a specific filing or registration and move into an ongoing consultancy relationship once we understand their business better.' },
    ],
  },

  'dts-license': {
    intro:
      'Travel agencies, tour operators and Umrah organisers cannot legally operate in Pakistan without a license from the Department of Tourist Services (DTS). We prepare your application, organise the required capital and premises documentation, and coordinate with the relevant DTS office so your travel business is fully licensed.',
    benefits: [
      { title: 'Legal Authorisation to Operate', text: 'Operating as a travel agent or tour operator without a DTS license is treated as illegal, so licensing protects your business and your clients.' },
      { title: 'Documentation Prepared Correctly', text: 'Bank certificates, capital proof and premises documentation are prepared in the exact format DTS expects.' },
      { title: 'Entity Structure Guidance', text: 'We advise whether your travel business should register as an SMC or private limited company before applying.' },
      { title: 'Renewal Tracking', text: 'The license is valid for a limited period and is renewable, and we track the renewal date so it doesn’t lapse.' },
    ],
    process: [
      { title: 'Eligibility & Structure Check', text: 'We confirm your business structure and that your capital and premises meet DTS requirements.' },
      { title: 'Application & Document Filing', text: 'The application, bank certificate, statement of assets and premises documents are compiled and submitted.' },
      { title: 'Fee, Guarantee & Issuance', text: 'The registration fee and bank guarantee are processed, and the license is collected once approved.' },
    ],
    documents: [
      'Bank certificate showing minimum required capital',
      'Statement of assets and liabilities (certified)',
      'National tax registration (NTN) certificate',
      'Proof of office premises (lease agreement or ownership)',
      'CNIC of proprietor/partners/directors',
    ],
    faqs: [
      { q: 'What is a DTS license and who needs one?', a: 'It’s a license issued by the Department of Tourist Services required for anyone operating a travel agency, tour operation or Umrah/Hajj organising business in Pakistan.' },
      { q: 'What happens if I operate a travel agency without this license?', a: 'Unlicensed operation is treated as illegal activity, and can expose the business (and its owners) to enforcement action, besides making it harder to build client trust.' },
      { q: 'How much capital do I need to show for a DTS license?', a: 'DTS sets a minimum capital requirement, evidenced through a bank certificate, along with a proportional bank guarantee depending on the services offered. We’ll confirm the exact figures for your case.' },
      { q: 'Is the DTS license a one-time registration?', a: 'No. It is typically valid for a year and needs to be renewed with an annual performance report and renewal fee to stay valid.' },
    ],
  },

  'construction-license': {
    intro:
      'Construction and engineering firms need Pakistan Engineering Council (PEC) registration before they can legally bid on projects. C6, C5 and C4 are the entry-to-mid contractor categories, each with its own project value limit, engineer/PCP point requirements and financial threshold. We assess which category fits your firm and handle the registration or upgrade.',
    benefits: [
      { title: 'Right Category, First Time', text: 'We assess your firm’s financial standing and engineering staff to recommend the category you actually qualify for.' },
      { title: 'PCP Points Reviewed', text: 'Professional Credit Points requirements for your engineer(s) are checked before filing, avoiding rejection.' },
      { title: 'Path to Upgrade', text: 'Once you’re registered, we can guide the upgrade path as your firm’s project history and financial capacity grow.' },
      { title: 'Tender Eligibility', text: 'A valid PEC category is what allows your firm to legally bid on public and private construction projects at that scale.' },
    ],
    process: [
      { title: 'Category Assessment', text: 'Your firm’s bank balance, engineering staff and PCP points are reviewed to identify the right category (C6, C5 or C4).' },
      { title: 'Application Filing', text: 'The registration application, along with financial and staff documentation, is filed with PEC.' },
      { title: 'Verification & Issuance', text: 'We coordinate any queries from PEC through to issuance of your registration, then track annual renewal.' },
    ],
    documents: [
      'NTN certificate of the firm/company',
      'Bank statement showing the required closing balance',
      'CNIC of proprietor/partners/directors',
      'PEC registration card of the nominated engineer',
      'Business registration documents (SECP, if applicable at C4)',
    ],
    faqs: [
      { q: 'What’s the difference between C6, C5 and C4?', a: 'They are increasing PEC contractor categories. C6 is the entry-level category for new/small contractors, C5 allows larger project values with a higher financial requirement, and C4 allows still larger projects with more engineering staff and PCP points required.' },
      { q: 'Do I need to be an engineer to register a C6 firm?', a: 'No. C6 is designed to allow individuals, including non-engineers, to register and legally take on construction work at that category’s project limit.' },
      { q: 'Is SECP registration required for these categories?', a: 'Generally not required for C6, C5 or C4; it becomes mandatory from C3 upward. We’ll confirm based on your target category.' },
      { q: 'Can I upgrade my category later as my firm grows?', a: 'Yes. PEC allows upgrading to a higher category once your firm meets the financial and project-history requirements for it.' },
    ],
  },

  pesb: {
    intro:
      'If your company earns income from IT or IT-enabled services exported abroad, PSEB (Pakistan Software Export Board) registration is what unlocks the significantly reduced tax rate available to the sector. We register your business, link it to your NTN, and organise the foreign remittance documentation FBR and your bank will ask for.',
    benefits: [
      { title: 'Reduced IT Export Tax Rate', text: 'Registered IT/IT-enabled export income becomes eligible for a substantially lower effective tax rate than standard business income.' },
      { title: 'Registration Linked to Your NTN', text: 'Your company or business NTN is properly linked to the registration, avoiding mismatches during filing.' },
      { title: 'Remittance Documentation Organised', text: 'Proceeds Realisation Certificates and other remittance paperwork are organised so your export claim is well-supported.' },
      { title: 'Ready for Bank & FBR Queries', text: 'A properly documented registration means fewer questions from your bank or FBR about the nature of incoming foreign payments.' },
    ],
    process: [
      { title: 'Eligibility Check', text: 'We confirm your business activity qualifies as IT or IT-enabled export income under the applicable criteria.' },
      { title: 'Registration Filing', text: 'The registration is completed and linked to your business/company NTN.' },
      { title: 'Ongoing Filing Support', text: 'Annual tax filing reflects the registered export income at the applicable reduced rate, with remittance documents kept organised.' },
    ],
    documents: [
      'Company/business NTN certificate',
      'CNIC of owner(s)/directors',
      'Proof of IT/IT-enabled export income (client contracts or platform statements)',
      'Bank account details receiving foreign remittances',
      'Company incorporation or business registration certificate',
    ],
    faqs: [
      { q: 'Who should register with PSEB?', a: 'Companies and businesses earning income from IT or IT-enabled services exported to clients outside Pakistan. Software development, digital services, BPO and similar export income typically qualifies.' },
      { q: 'How much tax benefit does this registration actually provide?', a: 'The registered export income becomes eligible for a reduced effective tax rate compared to standard business income tax rates. The exact benefit depends on your income structure, which we review before registering.' },
      { q: 'Is this the same as freelancer PSEB registration?', a: 'It follows a similar principle of registering export-oriented IT income for a reduced rate, but this is structured for a registered business/company rather than an individual freelancer.' },
      { q: 'What documents does the bank ask for on foreign remittances?', a: 'Banks typically want invoices or contracts supporting the payment along with your registration details. We help keep this documentation ready so remittances aren’t delayed or queried.' },
    ],
  },
};

export default serviceDetails;
