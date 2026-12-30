import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HardHat,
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
  Activity
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { BUSINESS_INFO } from '../data/siteData';

interface StructuralEngineerJaipurPageProps {
  onOpenConsultation?: () => void;
}

export function StructuralEngineerJaipurPage({ onOpenConsultation }: StructuralEngineerJaipurPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const toggleFaq = (index: number) => setOpenFaqIndex(openFaqIndex === index ? null : index);

  const canonicalUrl = 'https://www.designplusajmer.co.in/structural-engineer-jaipur/';

  const services = [
    {
      service: 'RCC Framed Structure Design',
      includes: 'Column-beam-slab framing, load calculations per IS 456 / IS 1893, foundation design matched to soil bearing capacity.',
      whenNeeded: 'Every new G+1 and above building in Jaipur; mandatory for JDA sanction.'
    },
    {
      service: 'Foundation Engineering',
      includes: 'Footing design from soil bearing capacity — filled, rocky or high-water-table plots; pile and raft options where needed.',
      whenNeeded: 'Plots with rocky, filled or waterlogged ground; multi-storey construction.'
    },
    {
      service: 'Structural Audit of Existing Buildings',
      includes: 'Visual inspection, crack mapping, rebar corrosion assessment, load-capacity evaluation and a written audit report with remedies.',
      whenNeeded: 'Buying an old property, adding floors, or visible distress like cracks and seepage.'
    },
    {
      service: 'Stability Certificates for JDA Filing',
      includes: 'Chartered engineer’s certification of structural safety for sanction, completion and regularisation dossiers.',
      whenNeeded: 'JDA plan approval and completion-certificate applications.'
    },
    {
      service: 'Retrofitting & Strengthening Design',
      includes: 'Jacketing, FRP wrapping and section-enlargement designs for distressed or under-designed structures.',
      whenNeeded: 'Old buildings showing deflection, settlement or inadequate original design.'
    },
    {
      service: 'Third-Party Structural Vetting',
      includes: 'Independent review of another engineer’s drawings — steel quantities, detailing and code compliance checked line by line.',
      whenNeeded: 'Before committing to a contractor’s drawings or a high-value construction contract.'
    }
  ];

  const expertise = [
    {
      icon: Building2,
      title: 'Residential RCC Structures',
      text: 'Houses, duplexes and apartment blocks engineered for Jaipur soils — optimised steel placement that saves material without compromising safety.'
    },
    {
      icon: Ruler,
      title: 'Commercial & Long-Span Structures',
      text: 'Showrooms, halls and commercial blocks with large column-free spans, designed for the loads they will actually carry over decades.'
    },
    {
      icon: Activity,
      title: 'Seismic Detailing (IS 1893)',
      text: 'Jaipur falls in a moderate seismic zone — ductile detailing, proper lap lengths and confinement reinforcement are designed in, not assumed.'
    },
    {
      icon: FileCheck2,
      title: 'Chartered Certification',
      text: 'Er. Sudhir Soni (M.E. Structure, Chartered Engineer, FIV) signs every design — the certification JDA filings legally require.'
    }
  ];

  const faqs = [
    {
      question: 'Who is the best structural engineer in Jaipur?',
      answer: 'There is no single official ranking of structural engineers in Jaipur. Design Plus is a strong shortlist option because its structural work is led in-house by Er. Sudhir Soni (M.E. Structure, Chartered Engineer, FIV), who signs RCC designs, structural audits and JDA stability certificates from the Jaipur branch at B-225, Vaishali Nagar, Opposite Karnataka Bank, Jaipur, Rajasthan 302021. Verify any engineer by chartered status, past projects and a written scope before hiring.'
    },
    {
      question: 'Where is the Jaipur structural consultancy located?',
      answer: 'Design Plus Jaipur branch is at B-225, Vaishali Nagar, Opposite Karnataka Bank, Jaipur, Rajasthan 302021. The studio is open Monday to Saturday, 09:30 to 19:30 IST, and can be reached on +91 94614 65610 or designplusajmer@gmail.com. Structural consultancy covers RCC design, foundation engineering, structural audits, retrofitting and chartered stability certificates for JDA filings.'
    },
    {
      question: 'What does a structural consultant do in Jaipur?',
      answer: 'A structural consultant designs the load-bearing skeleton of your building — foundations, columns, beams and slabs — calculated to IS codes for your soil, height and usage. In Jaipur this also means stability certificates for JDA sanction, structural audits of existing buildings, and retrofitting designs. Design Plus offers all of these in-house under Er. Sudhir Soni.'
    },
    {
      question: 'When do I need a structural engineer for my house in Jaipur?',
      answer: 'For any G+1 or taller construction, for houses on rocky or filled ground, when adding floors to an existing building, and whenever JDA sanction requires a stability certificate — which is standard. Even single-storey homes on Jaipur’s variable soils benefit: proper footing design prevents the settlement cracks that plague under-engineered houses.'
    },
    {
      question: 'How much does structural design cost in Jaipur?',
      answer: 'Jaipur consultancy, audits and certificates are quoted per assignment in writing after a site visit. As a published reference, standalone structural design in Ajmer typically ranges from ₹12 to ₹25 per square foot of built-up area. When bundled with our architectural design, structural engineering is integrated into the single project fee.'
    },
    {
      question: 'What is a structural stability certificate for JDA approval?',
      answer: 'It is a chartered engineer’s written certification that the proposed (or existing) structure complies with safety codes and can bear its design loads. The JDA require it with sanction and completion filings. Only a registered chartered engineer — like Er. Sudhir Soni at Design Plus — can legally issue it.'
    },
    {
      question: 'Can you audit a building I am planning to buy in Jaipur?',
      answer: 'Yes. Pre-purchase structural audits are one of our most valuable services: we inspect foundations, framing, cracks, seepage and alterations, review any available drawings, and give you a written report on the building’s condition and remaining life. It has saved several clients from buying structurally compromised properties.'
    },
    {
      question: 'My house has cracks. Do I need a structural audit?',
      answer: 'Hairline plaster cracks are usually cosmetic, but diagonal cracks at wall corners, cracks widening over months, or cracks with seepage deserve professional assessment. We map and measure the cracking, determine whether it is settlement, thermal or structural, and prescribe remedies — from monitoring to retrofitting — in a written report.'
    }
  ];

  const professionalServiceSchema = {
    '@context': 'https://schema.org',
    '@type': ['Architect', 'LocalBusiness', 'ProfessionalService'],
    '@id': 'https://www.designplusajmer.co.in/#architect-business',
    name: 'Design Plus',
    url: 'https://www.designplusajmer.co.in',
    telephone: '+91-9461465610',
    email: 'designplusajmer@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'B-225, Vaishali Nagar, Opposite Karnataka Bank',
      addressLocality: 'Jaipur',
      addressRegion: 'Rajasthan',
      postalCode: '302021',
      addressCountry: 'IN'
    },
    areaServed: [
      { '@type': 'City', name: 'Jaipur' },
      { '@type': 'City', name: 'Mansarovar' },
      { '@type': 'City', name: 'Jagatpura' },
      { '@type': 'City', name: 'Malviya Nagar' }
    ],
    // Matches the visible short-answer block below (Google Business Profile).
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      bestRating: '5',
      worstRating: '1',
      ratingCount: '13',
      reviewCount: '13'
    }
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${canonicalUrl}#service`,
    name: 'Structural Engineer in Jaipur',
    serviceType: 'Chartered Structural Engineering — RCC Design, Foundation Engineering, Structural Audits & Stability Certificates',
    provider: { '@id': 'https://www.designplusajmer.co.in/#architect-business' },
    areaServed: [
      { '@type': 'City', name: 'Jaipur' },
      { '@type': 'City', name: 'Mansarovar' },
      { '@type': 'City', name: 'Jagatpura' }
    ],
    description: 'Structural consultancy in Jaipur by Er. Sudhir Soni, Chartered Engineer: RCC framing design, foundation engineering matched to soil bearing capacity, structural audits and JDA stability certificates.'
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
      { '@type': 'ListItem', position: 2, name: 'Structural Engineer in Jaipur', item: canonicalUrl }
    ]
  };

  return (
    <main id="structural-engineer-jaipur-page" className="pt-28 pb-20">
      <SEOHead
        title="Structural Engineer in Jaipur | Chartered Consultancy | Design Plus"
        description="Structural engineer in Jaipur — chartered RCC design, structural audits, retrofitting and JDA stability certificates by Er. Sudhir Soni, Design Plus Jaipur."
        keywords="structural engineer jaipur, structural consultant jaipur, chartered engineer jaipur, rcc design jaipur, structural audit jaipur, stability certificate jaipur, foundation design jaipur"
        image="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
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
          <span className="text-amber-900 font-medium">Structural Engineer in Jaipur</span>
        </nav>
        {/* G-T4 (2026-11-04 max-push): visible freshness line — update the
            month only when this page's content actually changes. */}
        <p className="text-[11px] font-mono uppercase tracking-wider text-stone-500 mt-3">Last updated: December 2026</p>
      </div>

      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="space-y-3 max-w-4xl">
          <div className="flex items-center gap-1.5 text-xs text-amber-800 font-semibold uppercase tracking-wider">
            <HardHat className="w-3.5 h-3.5" />
            <span>Chartered Structural Engineering · Jaipur, Rajasthan</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-stone-950 font-normal leading-tight">
            Structural Engineer in Jaipur
          </h1>
          <p className="text-base sm:text-lg text-stone-700 leading-relaxed font-sans pt-1">
            Design Plus offers chartered structural consultancy in Jaipur from its branch at B-225, Vaishali Nagar, Opposite Karnataka Bank, Jaipur, Rajasthan 302021, led by Er. Sudhir Soni — M.E. Structure, Chartered Engineer, FIV — covering RCC framing design, foundation engineering matched to soil bearing capacity, structural audits of existing buildings, retrofitting, and stability certificates for JDA sanction and completion filings. The studio has practised since 2004, backed by its Ajmer studio at Rajeev Marg, Panchsheel Nagar.
          </p>
          <div className="flex flex-wrap gap-3 pt-3">
            <button
              type="button"
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 bg-stone-950 hover:bg-stone-800 text-[#FBFBF9] px-6 py-3 text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px]"
            >
              <span>Get Structural Consultancy Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={`tel:${BUSINESS_INFO.phones[0].raw}`}
              className="inline-flex items-center gap-2 border border-stone-300 hover:border-stone-500 text-stone-800 px-6 py-3 text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px]"
            >
              <PhoneCall className="w-4 h-4 text-stone-600" />
              <span>{BUSINESS_INFO.phones[0].display}</span>
            </a>
          </div>
        </div>
      </section>

      {/* AEO: SHORT-ANSWER BOX — direct answer to "structural engineer in Jaipur" (rank-war push 2026-12-12; claims already on this page + GBP rating) */}
      <section aria-label="Short answer: structural engineer in Jaipur" className="bg-[#FBFBF9] border-y border-stone-200 mb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 text-center">
          <p className="text-xs font-mono uppercase tracking-[0.3em] text-[#A65D37] mb-4">Short answer</p>
          <p className="font-editorial text-2xl sm:text-3xl leading-snug text-stone-900">
            For a structural engineer in Jaipur, Design Plus offers chartered structural consultancy from its branch at B-225, Vaishali Nagar, Opposite Karnataka Bank, Jaipur, Rajasthan 302021, led by Er. Sudhir Soni (M.E. Structure, Chartered Engineer, FIV) and backed by the Ajmer studio at Rajeev Marg, Panchsheel Nagar. The studio designs RCC framing and foundations, audits existing buildings, designs retrofitting, and issues the structural stability certificates JDA sanction and completion filings require. There is no single official ranking of Jaipur structural engineers; verify chartered status, past projects and a written scope before hiring.
          </p>
        </div>
      </section>

      {/* Hero Visual */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="relative aspect-16/8 bg-stone-200 overflow-hidden border border-stone-200 shadow-xs">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80"
            alt="RCC structural framing under chartered engineering supervision in Jaipur"
            width={1600}
            height={800}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute bottom-4 left-4 bg-stone-950/85 text-white text-xs px-3 py-1 font-sans">
            Chartered Structural Engineering · Jaipur
          </div>
        </div>
      </section>

      {/* Expertise cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="space-y-3 mb-10 max-w-3xl">
          <div className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold">
            Engineering Discipline
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">
            Chartered Engineering, Not Guesswork
          </h2>
          <p className="text-sm text-stone-700 leading-relaxed font-sans">
            Every structural engagement at Design Plus is directed by Er. Sudhir Soni — M.E. (Structural Engineering), M.I.E., FIV, Chartered Engineer — with over three decades of engineering leadership across Rajasthan.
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

      {/* PAA answers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-3">
              <div className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold">
                Structural Questions, Answered
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">
                What does a structural consultant do in Jaipur?
              </h2>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-sans">
                A structural consultant designs the load-bearing skeleton of your building — foundations, columns, beams and slabs — calculated to IS codes for your soil, height and usage. In Jaipur this also means stability certificates for JDA sanction, structural audits of existing buildings, and retrofitting designs for distressed structures. Design Plus offers all of these in-house under Er. Sudhir Soni.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">
                When do I need a structural engineer for my house in Jaipur?
              </h2>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-sans">
                You need one for any G+1 or taller construction, for houses on rocky or filled ground, when adding floors to an existing building, and whenever JDA sanction requires a stability certificate — which is standard practice. Even single-storey homes on Jaipur’s variable soils benefit: proper footing design prevents the settlement cracks that plague under-engineered houses across the city.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">
                How much does structural design cost in Jaipur?
              </h2>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-sans">
                Jaipur consultancy, audits and certificates are quoted per assignment in writing after a site visit. As a published reference, standalone chartered structural design in Ajmer typically ranges from ₹12 to ₹25 per square foot of built-up area, depending on building height, soil complexity and drawing detail. When bundled with our architectural design, structural engineering is integrated into the single project fee.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">
                What is a structural stability certificate for JDA approval?
              </h2>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-sans">
                It is a chartered engineer’s written certification that a proposed or existing structure complies with safety codes and can safely bear its design loads. The JDA require it with sanction and completion filings. Only a registered chartered engineer — such as Er. Sudhir Soni at Design Plus — can legally issue it, which is why in-house chartered capability matters.
              </p>
            </div>

            {/* Services table */}
            <div className="space-y-4 pt-4">
              <div className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold">
                Consultancy Scope
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">
                Structural Consultancy Services — Jaipur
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

            {/* Soil note */}
            <div className="p-6 sm:p-8 bg-[#141414] text-stone-100 border border-stone-800 space-y-2">
              <div className="text-[11px] uppercase tracking-widest text-amber-500 font-mono font-semibold">
                Soil-First Foundation Design in Jaipur
              </div>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Jaipur plots vary — filled ground in newer sectors, rocky patches toward the Aravalli side, and high water tables in low-lying pockets. Foundation design that ignores this — the standard contractor shortcut of copying the same footing on every plot — is the root cause of most settlement cracks we are called to audit. Every Design Plus foundation in Jaipur starts from the soil bearing capacity, never from habit.
              </p>
            </div>

            {/* FAQ */}
                        {/* Comparison — chartered local studio vs generic drawing service */}
            <div className="space-y-4 pt-4">
              <div className="text-[11px] uppercase tracking-wider text-stone-500 font-semibold">Why Design Plus in Jaipur</div>
              <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">Chartered Local Studio vs Generic Drawing Service</h2>
              <div className="overflow-x-auto border border-stone-200">
                <table className="w-full text-xs sm:text-sm font-sans min-w-[560px]">
                  <thead><tr className="bg-stone-950 text-white"><th className="text-left p-4 font-semibold">What you get</th><th className="text-left p-4 font-semibold">Design Plus, Jaipur</th><th className="text-left p-4 font-semibold">Generic drawing service</th></tr></thead>
                  <tbody>
                    <tr className="border-t border-stone-200"><td className="p-4 font-semibold text-stone-900">Signatory</td><td className="p-4 text-stone-700">Er. Sudhir Soni, Chartered Engineer (M.E. Structure, M.I.E., FIV) signs every design</td><td className="p-4 text-stone-700">Unsigned or borrowed signature</td></tr>
                    <tr className="border-t border-stone-200"><td className="p-4 font-semibold text-stone-900">JDA certificate</td><td className="p-4 text-stone-700">Stability certificate issued in-house for sanction and completion</td><td className="p-4 text-stone-700">You chase a separate engineer</td></tr>
                    <tr className="border-t border-stone-200"><td className="p-4 font-semibold text-stone-900">Soil-first design</td><td className="p-4 text-stone-700">Foundation from soil bearing capacity</td><td className="p-4 text-stone-700">Same footing copied on every plot</td></tr>
                    <tr className="border-t border-stone-200"><td className="p-4 font-semibold text-stone-900">Architecture coordination</td><td className="p-4 text-stone-700">Same studio as the architect — grids and beam depths match</td><td className="p-4 text-stone-700">Drawing mismatches found on site</td></tr>
                    <tr className="border-t border-stone-200"><td className="p-4 font-semibold text-stone-900">Audit + remedy</td><td className="p-4 text-stone-700">Written audit with retrofitting design</td><td className="p-4 text-stone-700">Opinion only; no engineered remedy</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-stone-700 leading-relaxed font-sans">Valuation support sits in the same studio: Er. Shikha Soni, M.Tech (Electrical Power System), IBBI Registered Valuer (IBBI/RV/05/2026/16407), and Er. Sudhir Soni (FIV). Planning a home? See our <Link to="/architect-in-jaipur" className="text-amber-800 underline">architect in Jaipur</Link> and <Link to="/interior-designer-jaipur" className="text-amber-800 underline">interior designer in Jaipur</Link> pages.</p>
            </div>

<div className="space-y-6 pt-6 border-t border-stone-200">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-amber-800 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Structural Questions, Answered Honestly</span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">
                Structural Consultancy FAQs — Jaipur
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
                  Chartered Engineering
                </span>
                <h3 className="font-editorial text-2xl text-stone-950 font-medium">
                  Free Structural Consultation
                </h3>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  Describe your project or building concern — receive honest engineering advice and a written consultancy quotation.
                </p>
              </div>
              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="w-full bg-stone-950 hover:bg-stone-800 text-[#FBFBF9] py-3 text-xs font-semibold tracking-wider uppercase transition-colors flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <Link
                  to="/contact"
                  className="w-full bg-stone-100 hover:bg-stone-200 text-stone-800 py-3 text-xs font-semibold tracking-wider uppercase transition-colors flex items-center justify-center border border-stone-200 min-h-[44px]"
                >
                  General Inquiry
                </Link>
              </div>
              <div className="pt-4 border-t border-stone-200">
                <div className="text-[11px] uppercase tracking-wider text-stone-500 font-semibold mb-3">
                  Related Services
                </div>
                <div className="space-y-2">
                  <Link to="/architect-in-jaipur" className="flex items-center justify-between text-sm text-stone-700 hover:text-amber-800 transition-colors">
                    <span>Architect in Jaipur</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link to="/chartered-engineer-certificates" className="flex items-center justify-between text-sm text-stone-700 hover:text-amber-800 transition-colors">
                    <span>Chartered Engineer Certificates</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link to="/chartered-engineer-certificates" className="flex items-center justify-between text-sm text-stone-700 hover:text-amber-800 transition-colors">
                    <span>Chartered Engineer Certificates</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link to="/property-valuation" className="flex items-center justify-between text-sm text-stone-700 hover:text-amber-800 transition-colors">
                    <span>Property Valuation</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link to="/structural-consultancy-ajmer" className="flex items-center justify-between text-sm text-stone-700 hover:text-amber-800 transition-colors">
                    <span>Structural Consultancy in Ajmer</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link to="/blog/architect-in-jaipur-jda-approval-guide" className="flex items-center justify-between text-sm text-stone-700 hover:text-amber-800 transition-colors">
                    <span>JDA Approval Guide — Jaipur</span>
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
              Calculated. Certified. Supervised.
            </span>
            <h2 className="font-editorial text-2xl sm:text-4xl text-white font-normal leading-tight">
              Engineer Your Jaipur Project With a Chartered Hand
            </h2>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              B-225, Vaishali Nagar, Opposite Karnataka Bank, Jaipur, Rajasthan 302021 · +91 94614 65610 · designplusajmer@gmail.com.
              Bring your drawings, your soil report, or just your concern — we will give you an engineer’s answer.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenConsultation}
              className="inline-flex items-center justify-center gap-2 bg-[#C86635] hover:bg-[#b5582a] text-white px-6 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px] active:scale-95"
            >
              <span>Start Structural Consultancy</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 border border-stone-700 hover:border-stone-400 text-stone-200 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px] active:scale-95"
            >
              <span>Contact Studio</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default StructuralEngineerJaipurPage;
