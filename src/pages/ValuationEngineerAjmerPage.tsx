import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Scale,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  PhoneCall,
  Building2,
  ClipboardCheck,
  ShieldCheck,
  Ruler,
  FileCheck2,
  Landmark
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';

interface ValuationEngineerAjmerPageProps {
  onOpenConsultation?: () => void;
}

const PHONE_DISPLAY = '+91 94614 65610';
const PHONE_TEL = 'tel:+919461465610';
const WHATSAPP_URL =
  'https://wa.me/919461465610?text=Namaste%2C%20mujhe%20Ajmer%20me%20property%20valuation%20karwana%20hai.%20Property%20type%3A%20%2C%20area%3A%20%2C%20kaaran%3A%20';

export function ValuationEngineerAjmerPage({ onOpenConsultation }: ValuationEngineerAjmerPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const toggleFaq = (index: number) => setOpenFaqIndex(openFaqIndex === index ? null : index);

  const canonicalUrl = 'https://www.designplusajmer.co.in/valuation-engineer-ajmer/';

  const services = [
    {
      service: 'Land / Plot Valuation',
      includes: 'Measurement, location and approach-road review, document check and market analysis for vacant plots in Ajmer.',
      whenNeeded: 'Buying or selling a plot, family settlement, or an official purpose where a registered valuer’s report is asked for.'
    },
    {
      service: 'Building / House Valuation',
      includes: 'Built-up measurement, construction type and age assessment, condition review and document-based value analysis.',
      whenNeeded: 'Sale or purchase of a house, partition between family members, or knowing the present value of a constructed property.'
    },
    {
      service: 'Valuation for Loan Documentation',
      includes: 'A signed report by an IBBI Registered Valuer, prepared from documents, site measurement and market evidence.',
      whenNeeded: 'When a lender asks for a property valuation report. Every bank has its own panel and format policy — please confirm with your bank first what it requires.'
    },
    {
      service: 'Family Settlement Valuation',
      includes: 'An impartial, documented value of the property so shares can be discussed on a common, written basis.',
      whenNeeded: 'Partition or settlement between siblings or family members.'
    },
    {
      service: 'Valuation for Legal / Official Purposes',
      includes: 'A registered valuer’s signed report with the valuer’s name, registration number and basis of valuation stated on it.',
      whenNeeded: 'Wherever an official or legal process asks for a report from a registered valuer.'
    }
  ];

  const expertise = [
    {
      icon: ShieldCheck,
      title: 'IBBI Registered Valuer',
      text: 'Er. Shikha Soni, IBBI Registered Valuer, Registration No. IBBI/RV/05/2026/16407. The number appears on the report and can be verified against the IBBI record.'
    },
    {
      icon: Ruler,
      title: 'Measured, Not Guessed',
      text: 'Valuation is not only “is area me rate itna chalta hai”. Measurement, construction type, age of the building, location and documents are all examined before a value is arrived at.'
    },
    {
      icon: FileCheck2,
      title: 'Signed, Accountable Report',
      text: 'A registered valuer is answerable for the report. The signed report carries the valuer’s name, registration number and signature — an unnamed estimate has no official standing.'
    },
    {
      icon: Building2,
      title: 'Design Plus Since 2004',
      text: 'Valuation sits inside Design Plus, Ajmer (founded 2004), alongside architecture, structural consultancy and interiors — property work under one roof.'
    }
  ];

  const faqs = [
    {
      question: 'Who is a valuation engineer in Ajmer?',
      answer: 'For property valuation in Ajmer, contact Er. Shikha Soni — IBBI Registered Valuer, Registration No. IBBI/RV/05/2026/16407 — at Design Plus, Ajmer (founded 2004), A-1-C Rajeev Marg, Panchsheel, Ajmer, Rajasthan 305004. Call or WhatsApp +91 94614 65610 with your property type, area and the reason for valuation. First it is confirmed whether your case falls within a registered valuer’s scope; documents and fees are then agreed in writing.'
    },
    {
      question: 'What is Er. Shikha Soni’s IBBI registration number?',
      answer: 'IBBI/RV/05/2026/16407. This number is stated on the valuation report and can be verified against the IBBI (Insolvency and Bankruptcy Board of India) record.'
    },
    {
      question: 'What documents are needed for a property valuation?',
      answer: 'Usually the property papers (registry / patta), the building plan (naksha) if one exists, and identity-related documents. The exact list depends on your case and is given on call or WhatsApp (+91 94614 65610) before any work begins.'
    },
    {
      question: 'How much does property valuation cost in Ajmer?',
      answer: 'The fee depends on the property type, size and the purpose of the report, so quoting a number without details would not be honest. Share your property details on +91 94614 65610; the fee is agreed in writing first, and only then does the work start.'
    },
    {
      question: 'Will the valuation report be accepted by my bank?',
      answer: 'The report is prepared by an IBBI Registered Valuer (IBBI/RV/05/2026/16407). Even so, every bank has its own panel and format policy, so before getting a report made for a loan, please confirm with your bank what kind of report it requires. We do not claim to be on any bank’s panel without documentary proof.'
    },
    {
      question: 'Can you write the value I want in the report?',
      answer: 'No. The value is arrived at from documents, measurement and the market. A report written to a desired figure does not hold up for official purposes, and for a registered valuer it would be wrong. No valuer can guarantee a particular value — and a report that promises one should not be trusted.'
    },
    {
      question: 'Do you value vacant plots as well as houses?',
      answer: 'Yes. Both vacant land / plots and constructed houses or buildings are valued. Send the property details on WhatsApp (+91 94614 65610) and the process for your case will be explained.'
    },
    {
      question: 'How long does a valuation report take?',
      answer: 'The timeline is confirmed only after the documents are complete and the site visit is done. No date is promised in advance without seeing the case — you will be told a realistic timeline in writing once the documents are in hand.'
    }
  ];

  const professionalServiceSchema = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ProfessionalService'],
    '@id': 'https://www.designplusajmer.co.in/#architect-business',
    name: 'Design Plus',
    url: 'https://www.designplusajmer.co.in',
    telephone: '+91-9461465610',
    foundingDate: '2004',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'A-1-C Rajeev Marg, Panchsheel',
      addressLocality: 'Ajmer',
      addressRegion: 'Rajasthan',
      postalCode: '305004',
      addressCountry: 'IN'
    },
    location: {
      '@type': 'Place',
      name: 'Design Plus, Jaipur',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'B-225, Vaishali Nagar',
        addressLocality: 'Jaipur',
        addressRegion: 'Rajasthan',
        postalCode: '302021',
        addressCountry: 'IN'
      }
    },
    employee: {
      '@type': 'Person',
      name: 'Er. Shikha Soni',
      jobTitle: 'IBBI Registered Valuer',
      identifier: 'IBBI/RV/05/2026/16407'
    },
    areaServed: [
      { '@type': 'City', name: 'Ajmer' },
      { '@type': 'City', name: 'Jaipur' }
    ]
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${canonicalUrl}#service`,
    name: 'Valuation Engineer in Ajmer',
    serviceType: 'Property Valuation by IBBI Registered Valuer — Land, Plot and Building Valuation',
    provider: { '@id': 'https://www.designplusajmer.co.in/#architect-business' },
    areaServed: [
      { '@type': 'City', name: 'Ajmer' },
      { '@type': 'City', name: 'Jaipur' }
    ],
    description:
      'Property valuation in Ajmer by Er. Shikha Soni, IBBI Registered Valuer (IBBI/RV/05/2026/16407), Design Plus Ajmer since 2004 — land, plot and building valuation reports based on documents, site measurement and market analysis.'
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${canonicalUrl}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer }
    }))
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.designplusajmer.co.in/' },
      { '@type': 'ListItem', position: 2, name: 'Valuation Engineer in Ajmer', item: canonicalUrl }
    ]
  };

  return (
    <main id="valuation-engineer-ajmer-page" className="pt-28 pb-20">
      <SEOHead
        title="Valuation Engineer in Ajmer — Er. Shikha Soni, IBBI Registered Valuer | Design Plus"
        description="Valuation engineer in Ajmer: Er. Shikha Soni, IBBI Registered Valuer (IBBI/RV/05/2026/16407), Design Plus Ajmer since 2004. Property valuation ke liye call/WhatsApp +91 94614 65610."
        keywords="valuation engineer ajmer, ibbi registered valuer ajmer, property valuation ajmer, land valuation ajmer, building valuation ajmer, plot valuation ajmer"
        image="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80"
        canonical={canonicalUrl}
        schema={[professionalServiceSchema, serviceSchema, faqSchema, breadcrumbSchema]}
      />

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-stone-500 font-sans">
          <Link to="/" className="hover:text-stone-950 transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          <Link to="/services" className="hover:text-stone-950 transition-colors">Services</Link>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          <span className="text-amber-900 font-medium">Valuation Engineer in Ajmer</span>
        </nav>
        <p className="text-[11px] font-mono uppercase tracking-wider text-stone-500 mt-3">Last updated: December 2026</p>
      </div>

      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="space-y-3 max-w-4xl">
          <div className="flex items-center gap-1.5 text-xs text-amber-800 font-semibold uppercase tracking-wider">
            <Scale className="w-3.5 h-3.5" />
            <span>IBBI Registered Valuer · Ajmer, Rajasthan</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-stone-950 font-normal leading-tight">
            Valuation Engineer in Ajmer — Er. Shikha Soni, IBBI Registered Valuer
          </h1>
          <p className="text-base sm:text-lg text-stone-700 leading-relaxed font-sans pt-1">
            Property valuation in Ajmer by Er. Shikha Soni — IBBI Registered Valuer, Registration No. IBBI/RV/05/2026/16407 — at Design Plus, Ajmer (founded 2004), A-1-C Rajeev Marg, Panchsheel, Ajmer, Rajasthan 305004, with a Jaipur branch at B-225, Vaishali Nagar, Jaipur, Rajasthan 302021. A valuation report is usually needed for a bank loan, a property purchase or sale, a family partition, or an official/legal purpose — and in each case the report should be prepared by a registered valuer so that it carries standing.
          </p>
          <div className="flex flex-wrap gap-3 pt-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-stone-950 hover:bg-stone-800 text-[#FBFBF9] px-6 py-3 text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px]"
            >
              <span>WhatsApp Valuation Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={PHONE_TEL}
              className="inline-flex items-center gap-2 border border-stone-300 hover:border-stone-500 text-stone-800 px-6 py-3 text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px]"
            >
              <PhoneCall className="w-4 h-4 text-stone-600" />
              <span>{PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Short-answer box */}
      <section aria-label="Short answer: valuation engineer in Ajmer" className="bg-[#FBFBF9] border-y border-stone-200 mb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 text-center">
          <p className="text-xs font-mono uppercase tracking-[0.3em] text-[#A65D37] mb-4">Short answer</p>
          <p className="font-editorial text-2xl sm:text-3xl leading-snug text-stone-900">
            Ajmer me property valuation ke liye Er. Shikha Soni se sampark karein — IBBI Registered Valuer, Registration No. IBBI/RV/05/2026/16407, Design Plus, Ajmer (founded 2004) ke saath. Call ya WhatsApp {PHONE_DISPLAY} par apne case ki details batayein: pehle confirm kiya jata hai ki aapka kaam registered valuer ke scope me aata hai ya nahi, phir documents aur fees likhit me tay hoti hain — bina jaankari ke koi fee ya report ki guarantee nahi di jati.
          </p>
        </div>
      </section>

      {/* Hero Visual */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="relative aspect-16/8 bg-stone-200 overflow-hidden border border-stone-200 shadow-xs">
          <img
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80"
            alt="Property documents and valuation report review in Ajmer"
            width={1600}
            height={800}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute bottom-4 left-4 bg-stone-950/85 text-white text-xs px-3 py-1 font-sans">
            IBBI Registered Valuer · IBBI/RV/05/2026/16407
          </div>
        </div>
      </section>

      {/* Expertise cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="space-y-3 mb-10 max-w-3xl">
          <div className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold">
            Registered Valuer Hi Kyun?
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">
            IBBI Registration Ka Matlab
          </h2>
          <p className="text-sm text-stone-700 leading-relaxed font-sans">
            A valuer registered under IBBI (Insolvency and Bankruptcy Board of India) is a professional whose qualification, experience and registration are officially on record. Er. Shikha Soni’s registration number is IBBI/RV/05/2026/16407 — it appears on every report and can be verified against the IBBI record. One thing stays clear: the value in a report follows the market and the documents — no valuer can guarantee the value you wish for, and Design Plus makes no such guarantee.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {expertise.map((e) => (
            <div key={e.title} className="p-6 sm:p-8 bg-white border border-stone-200 space-y-2">
              <e.icon className="w-5 h-5 text-amber-800" />
              <h3 className="font-editorial text-xl text-stone-950 font-medium">{e.title}</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{e.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Main content + sidebar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-3">
              <div className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold">
                Valuation Kab-Kab Chahiye Hoti Hai?
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">
                When do you need a property valuation in Ajmer?
              </h2>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-sans">
                For a bank or housing loan, the bank wants to know the property’s value — note that every bank has its own panel policy, so confirm with your bank first what format or panel it requires; we do not claim to be on any bank panel without proof. For buying or selling, a valuation gives a grounded sense of the right price, so you neither overpay nor undersell. In a family partition, an impartial written value helps shares be settled fairly. And wherever a legal or official process asks for a registered valuer’s report, the registration is what gives the report its standing. If you are unsure whether your case needs a report at all, describe it on a call first — you will get honest advice, not a report sold by force.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">
                Process — valuation kaise hoti hai?
              </h2>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-sans">
                It starts with a call or WhatsApp on {PHONE_DISPLAY}: tell us the property type (plot, house, commercial), the area and the reason for valuation. You then receive the document list for your case — typically the registry/patta, the approved plan (naksha) if one exists, and any earlier valuation or tax receipts. Next comes the site visit and measurement: construction condition, surroundings and approach road are noted on the ground. The value is then worked out from the documents, the measurement and current rates in the area, and the signed report is issued under Er. Shikha Soni’s name and registration number, IBBI/RV/05/2026/16407.
              </p>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-sans">
                How many days the report takes is stated only after the documents are complete and the site visit is done — no date is promised in advance. The fee is likewise fixed in writing beforehand, based on the property type and the scope of work; that is why no estimated fee is printed on this page.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">
                Design Plus, Ajmer — ek hi jagah poori team
              </h2>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-sans">
                Alongside valuation, Design Plus (since 2004) offers house design and ghar ka naksha, interior design, structural design and stability-related work, and guidance on naksha approval (ADA) and building plans in Ajmer — so property-related work can be handled in one place. See our <Link to="/property-valuation" className="text-amber-800 underline">property valuation</Link> overview, <Link to="/structural-consultancy-ajmer" className="text-amber-800 underline">structural consultancy in Ajmer</Link> and <Link to="/ghar-ka-naksha-ajmer" className="text-amber-800 underline">ghar ka naksha in Ajmer</Link> pages, or reach the studio through the <Link to="/contact" className="text-amber-800 underline">contact page</Link>.
              </p>
            </div>

            {/* Services table */}
            <div className="space-y-4 pt-4">
              <div className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold">
                Valuation Scope
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">
                Valuation Services — Ajmer
              </h2>
              <div className="overflow-x-auto border border-stone-200">
                <table className="w-full text-xs sm:text-sm font-sans min-w-[560px]">
                  <thead>
                    <tr className="bg-stone-950 text-white">
                      <th className="text-left p-4 font-semibold">Service</th>
                      <th className="text-left p-4 font-semibold">What It Includes</th>
                      <th className="text-left p-4 font-semibold">When You Need It</th>
                    </tr>
                  </thead>
                  <tbody>
                    {services.map((row) => (
                      <tr key={row.service} className="border-t border-stone-200 odd:bg-white even:bg-stone-50">
                        <td className="p-4 font-semibold text-stone-900">{row.service}</td>
                        <td className="p-4 text-stone-700">{row.includes}</td>
                        <td className="p-4 text-stone-700">{row.whenNeeded}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Honesty note */}
            <div className="p-6 sm:p-8 bg-[#141414] text-stone-100 border border-stone-800 space-y-2">
              <div className="text-[11px] uppercase tracking-widest text-amber-500 font-mono font-semibold flex items-center gap-2">
                <Landmark className="w-4 h-4" />
                <span>Ek Baat Saaf Rahe</span>
              </div>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Valuation report me aane wali value market aur documents ke hisaab se hoti hai — koi valuer aapki manchaahi value ki guarantee nahi de sakta, aur jo de, uski report par bharosa nahi karna chahiye. Design Plus aisi koi guarantee nahi deta, aur bina saboot ke kisi bank panel, court panel ya government panel par hone ka daava bhi nahi karta.
              </p>
            </div>

            {/* Comparison — registered valuer vs unregistered estimate */}
            <div className="space-y-4 pt-4">
              <div className="text-[11px] uppercase tracking-wider text-stone-500 font-semibold">Why a Registered Valuer</div>
              <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">IBBI Registered Valuer vs Unregistered Estimate</h2>
              <div className="overflow-x-auto border border-stone-200">
                <table className="w-full text-xs sm:text-sm font-sans min-w-[560px]">
                  <thead>
                    <tr className="bg-stone-950 text-white">
                      <th className="text-left p-4 font-semibold">What you get</th>
                      <th className="text-left p-4 font-semibold">Er. Shikha Soni, IBBI/RV/05/2026/16407</th>
                      <th className="text-left p-4 font-semibold">Unregistered estimate</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-stone-200"><td className="p-4 font-semibold text-stone-900">Identity on report</td><td className="p-4 text-stone-700">Name, IBBI registration number and signature on the report</td><td className="p-4 text-stone-700">No verifiable identity or registration</td></tr>
                    <tr className="border-t border-stone-200"><td className="p-4 font-semibold text-stone-900">Verifiability</td><td className="p-4 text-stone-700">Registration can be checked against the IBBI record</td><td className="p-4 text-stone-700">Nothing official to verify</td></tr>
                    <tr className="border-t border-stone-200"><td className="p-4 font-semibold text-stone-900">Basis of value</td><td className="p-4 text-stone-700">Documents, site measurement, construction type, age and market evidence</td><td className="p-4 text-stone-700">Area rate quoted from memory</td></tr>
                    <tr className="border-t border-stone-200"><td className="p-4 font-semibold text-stone-900">Accountability</td><td className="p-4 text-stone-700">Registered valuer is answerable for the report</td><td className="p-4 text-stone-700">No one answerable for the figure</td></tr>
                    <tr className="border-t border-stone-200"><td className="p-4 font-semibold text-stone-900">Official standing</td><td className="p-4 text-stone-700">Report carries standing where a registered valuer is required</td><td className="p-4 text-stone-700">No official value</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-stone-700 leading-relaxed font-sans">
                Planning construction alongside valuation? See <Link to="/structural-consultancy-ajmer" className="text-amber-800 underline">structural consultancy in Ajmer</Link> and <Link to="/ghar-ka-naksha-ajmer" className="text-amber-800 underline">ghar ka naksha in Ajmer</Link>, or read the <Link to="/property-valuation" className="text-amber-800 underline">property valuation</Link> overview.
              </p>
            </div>

            {/* FAQ */}
            <div className="space-y-6 pt-6 border-t border-stone-200">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-amber-800 font-semibold">
                <ClipboardCheck className="w-4 h-4" />
                <span>Valuation Questions, Answered Honestly</span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">
                Valuation Engineer FAQs — Ajmer
              </h2>
              <div className="space-y-3">
                {faqs.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div key={faq.question} className="bg-white border border-stone-200">
                      <button
                        type="button"
                        onClick={() => toggleFaq(index)}
                        className="w-full text-left p-5 flex items-center justify-between gap-4 min-h-[44px] hover:bg-stone-50 transition-colors"
                        aria-expanded={isOpen}
                      >
                        <span className="font-editorial text-base sm:text-lg text-stone-950 font-medium leading-snug">
                          {faq.question}
                        </span>
                        <ChevronDown className={`w-4 h-4 text-stone-500 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-amber-800' : ''}`} />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-100">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <div className="lg:col-span-4 space-y-6 sticky top-28">
            <div className="p-8 bg-white border border-stone-300 shadow-sm space-y-6">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-amber-800 font-semibold block mb-1">
                  IBBI Registered Valuer
                </span>
                <h3 className="font-editorial text-2xl text-stone-950 font-medium">
                  Er. Shikha Soni
                </h3>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  Registration No. IBBI/RV/05/2026/16407 · Design Plus, Ajmer (since 2004). Property type, area aur kaaran batayein — documents ki list aur fees likhit me tay hogi.
                </p>
              </div>
              <div className="space-y-3 pt-2">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-stone-950 hover:bg-stone-800 text-[#FBFBF9] py-3 text-xs font-semibold tracking-wider uppercase transition-colors flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <span>WhatsApp Valuation Enquiry</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={PHONE_TEL}
                  className="w-full bg-stone-100 hover:bg-stone-200 text-stone-800 py-3 text-xs font-semibold tracking-wider uppercase transition-colors flex items-center justify-center gap-2 border border-stone-200 min-h-[44px]"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call {PHONE_DISPLAY}</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="w-full bg-stone-100 hover:bg-stone-200 text-stone-800 py-3 text-xs font-semibold tracking-wider uppercase transition-colors flex items-center justify-center border border-stone-200 min-h-[44px]"
                >
                  Book Consultation
                </button>
              </div>
              <div className="pt-4 border-t border-stone-200 text-xs text-stone-600 leading-relaxed">
                <p className="font-semibold text-stone-800">Ajmer:</p>
                <p>A-1-C Rajeev Marg, Panchsheel, Ajmer, Rajasthan 305004</p>
                <p className="font-semibold text-stone-800 mt-3">Jaipur:</p>
                <p>B-225, Vaishali Nagar, Jaipur, Rajasthan 302021</p>
              </div>
              <div className="pt-4 border-t border-stone-200">
                <div className="text-[11px] uppercase tracking-wider text-stone-500 font-semibold mb-3">
                  Related Services
                </div>
                <div className="space-y-2">
                  <Link to="/property-valuation" className="flex items-center justify-between text-sm text-stone-700 hover:text-amber-800 transition-colors">
                    <span>Property Valuation</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link to="/structural-consultancy-ajmer" className="flex items-center justify-between text-sm text-stone-700 hover:text-amber-800 transition-colors">
                    <span>Structural Consultancy in Ajmer</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link to="/ghar-ka-naksha-ajmer" className="flex items-center justify-between text-sm text-stone-700 hover:text-amber-800 transition-colors">
                    <span>Ghar Ka Naksha in Ajmer</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link to="/contact" className="flex items-center justify-between text-sm text-stone-700 hover:text-amber-800 transition-colors">
                    <span>Contact Design Plus</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1A1917] text-white p-8 sm:p-12 lg:p-16 border border-stone-800 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#C86635]">
              Measured. Documented. Signed.
            </span>
            <h2 className="font-editorial text-2xl sm:text-4xl text-white font-normal leading-tight">
              Property Valuation Ke Liye Sampark Karein
            </h2>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              Er. Shikha Soni — IBBI Registered Valuer (IBBI/RV/05/2026/16407), Design Plus, Ajmer (since 2004). A-1-C Rajeev Marg, Panchsheel, Ajmer, Rajasthan 305004 · Jaipur: B-225, Vaishali Nagar, Jaipur, Rajasthan 302021 · {PHONE_DISPLAY}.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#C86635] hover:bg-[#b5582a] text-white px-6 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px] active:scale-95"
            >
              <span>WhatsApp Valuation Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={PHONE_TEL}
              className="inline-flex items-center justify-center gap-2 border border-stone-700 hover:border-stone-400 text-stone-200 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px] active:scale-95"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ValuationEngineerAjmerPage;
