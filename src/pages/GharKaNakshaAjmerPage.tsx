import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  PhoneCall,
  MessageCircle,
  Building2,
  ClipboardCheck,
  ShieldCheck,
  Ruler,
  Compass
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';

interface GharKaNakshaAjmerPageProps {
  onOpenConsultation?: () => void;
}

const WHATSAPP_LINK =
  'https://wa.me/919461465610?text=Hello%20Design%20Plus%2C%20mujhe%20Ajmer%20mein%20ghar%20ka%20naksha%20banwana%20hai.%20Mera%20plot%20size%20____%20x%20____%20feet%20hai%2C%20road%20____%20side%20hai%2C%20aur%20mujhe%20____%20BHK%20chahiye.%20Concept%20naksha%20ka%20next%20step%20aur%20scope%20ke%20hisaab%20se%20price%20bataiye.';

export function GharKaNakshaAjmerPage({ onOpenConsultation }: GharKaNakshaAjmerPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const toggleFaq = (index: number) => setOpenFaqIndex(openFaqIndex === index ? null : index);

  const canonicalUrl = 'https://www.designplusajmer.co.in/ghar-ka-naksha-ajmer/';

  const plotDetails = [
    {
      title: 'Plot Size',
      text: 'Jaise 25x50 feet, 30x45 feet ya 40x60 feet — lambai aur chaudai dono likho.'
    },
    {
      title: 'Location aur Road Side',
      text: 'Ajmer mein area ya colony ka naam, road purab, paschim, uttar ya dakshin kis side hai, aur road kitni chaudi hai agar pata ho.'
    },
    {
      title: 'Requirement aur Floors',
      text: '2BHK, 3BHK, 4BHK, duplex, ya ground floor par shop aur upar ghar. Abhi ek manzil, do manzil, ya future mein upar banane ka plan — ye bhi batao.'
    },
    {
      title: 'Parking aur Special Needs',
      text: 'Car parking chahiye ya sirf bike/scooter ki jagah. Pooja room, store, guest room, parents ke liye ground floor bedroom, bada kitchen, balcony, terrace use, ya vastu preference.'
    }
  ];

  const comparisonRows = [
    {
      stage: 'Concept Naksha',
      includes: 'Rooms, stairs, kitchen, bathroom, parking, open area aur future expansion ki basic planning.',
      whenNeeded: 'Sabse pehle — jab samajhna ho ki aapki requirement plot mein practical tareeke se fit hoti hai ya nahi.'
    },
    {
      stage: 'Detailed Architectural Drawings',
      includes: 'Concept clear hone ke baad construction ke liye zyada detail wali drawings, scope ke hisaab se.',
      whenNeeded: 'Concept par parivar ki sehmati ke baad, kaam shuru karne se pehle.'
    },
    {
      stage: 'Structural Design',
      includes: 'Columns, beams, slab aur foundation jaise hisso ka engineering design. Indicative fees ₹12–25 per sq. ft., final scope quotation mein confirm hoga.',
      whenNeeded: 'Construction se pehle, khaaskar jab upar floor bhi banana ho.'
    },
    {
      stage: 'Interior Planning',
      includes: 'Wardrobe, kitchen storage, bathroom fittings, TV wall aur electrical points ki planning. Indicative fees ₹50–120 per sq. ft.',
      whenNeeded: 'Naksha ke saath basic furniture layout sochne se rooms ka size zyada practical banta hai.'
    }
  ];

  const faqs = [
    {
      question: 'Ghar ka naksha banwane ke liye sabse pehle kya bhejna hai?',
      answer:
        'Sabse pehle plot size bhejo. Saath mein road kis side hai, kitne BHK chahiye, kitni manzil banani hai, parking chahiye ya nahi, aur koi special requirement hai to woh bhi WhatsApp par 94614 65610 par likh do.'
    },
    {
      question: 'Concept naksha aur final naksha mein kya farak hai?',
      answer:
        'Concept naksha pehli planning hoti hai jismein rooms, stairs, parking, kitchen, bathroom aur open area ka basic layout samjha jata hai. Final ya detailed drawings uske baad banti hain, jismein construction ke liye zyada detail hoti hai. Concept ko seedha construction drawing samajhkar kaam shuru nahi karna chahiye.'
    },
    {
      question: 'Concept naksha ki price kitni hai?',
      answer:
        'Is page par koi fixed concept price nahi di gayi hai, kyunki plot size, floors, rooms, drawing detail aur revisions ke hisaab se kaam badal sakta hai. House design ke indicative fees ₹35–85 per sq. ft. ke range mein hain, lekin aapke project ka final quotation scope dekhkar hi confirm hoga.'
    },
    {
      question: 'Kya main plot lene se pehle bhi naksha par discussion kar sakta hoon?',
      answer:
        'Haan, plot lene se pehle discussion karna faydemand ho sakta hai. Plot size aur road side bhejkar aap samajh sakte ho ki aapki BHK requirement, parking aur future floor ki soch us plot mein practical hai ya nahi. Final decision apne documents aur local rules verify karke hi lo.'
    },
    {
      question: 'Kya vastu ke hisaab se naksha ban sakta hai?',
      answer:
        'Apni vastu preference pehle message mein bata do, taaki planning ke time use dhyaan mein rakha ja sake. Plot shape, road, ventilation aur practical zaroorat ke saath kabhi-kabhi trade-off discuss karna pad sakta hai. Is page par kisi vastu result ki guarantee nahi hai.'
    },
    {
      question: 'Kya naksha ke saath structural design bhi milega?',
      answer:
        'Structural design alag scope hai aur uske indicative fees ₹12–25 per sq. ft. bataye gaye hain. Aapko concept naksha ke baad structural design chahiye to quotation mein scope saaf likhwao. Er. Sudhir Soni chartered structural engineer ke roop mein team mein diye gaye hain.'
    },
    {
      question: 'Design Plus ka Ajmer address kya hai?',
      answer:
        'Ajmer address hai A-1-C, Rajeev Marg, Panchsheel, Ajmer, Rajasthan 305004. Jaipur address hai B-225, Vaishali Nagar, Jaipur, Rajasthan 302021. Aane se pehle 94614 65610 par call ya WhatsApp karke time confirm kar lo.'
    }
  ];

  const professionalServiceSchema = {
    '@context': 'https://schema.org',
    '@type': ['Architect', 'LocalBusiness', 'ProfessionalService'],
    '@id': 'https://www.designplusajmer.co.in/#architect-business',
    name: 'Design Plus',
    url: 'https://www.designplusajmer.co.in',
    telephone: '+91-9461465610',
    foundingDate: '2004',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'A-1-C, Rajeev Marg, Panchsheel',
      addressLocality: 'Ajmer',
      addressRegion: 'Rajasthan',
      postalCode: '305004',
      addressCountry: 'IN'
    },
    areaServed: [{ '@type': 'City', name: 'Ajmer' }]
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${canonicalUrl}#service`,
    name: 'Ghar Ka Naksha in Ajmer',
    serviceType: 'House Plan Design — Concept Naksha, Architectural House Planning',
    provider: { '@id': 'https://www.designplusajmer.co.in/#architect-business' },
    areaServed: [{ '@type': 'City', name: 'Ajmer' }],
    description:
      'Ajmer mein ghar ka naksha: plot size WhatsApp par bhejo aur concept naksha discussion shuru karo. House design ke indicative fees ₹35–85 per sq. ft. hain; final quotation plot size, floors, rooms aur scope dekhkar confirm hota hai. Design Plus, founded 2004, A-1-C, Rajeev Marg, Panchsheel, Ajmer 305004.'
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
      { '@type': 'ListItem', position: 2, name: 'Ghar Ka Naksha Ajmer', item: canonicalUrl }
    ]
  };

  return (
    <main id="ghar-ka-naksha-ajmer-page" className="pt-28 pb-20">
      <SEOHead
        title="Ghar Ka Naksha Ajmer Mein | Plot Size Bhejo, Concept Plan Samjho — Design Plus"
        description="Ajmer mein ghar ka naksha banwana hai? Apna plot size WhatsApp par 94614 65610 par bhejo. Design Plus, founded 2004, concept naksha, rooms, vastu preference aur next step samjhata hai. House design indicative ₹35–85/sq. ft., final quote scope se confirm hoga."
        keywords="ghar ka naksha ajmer, house plan ajmer, naksha banwana ajmer, concept naksha, plot size naksha, ghar ka design ajmer, vastu naksha ajmer"
        image="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80"
        canonical={canonicalUrl}
        schema={[professionalServiceSchema, serviceSchema, faqSchema, breadcrumbSchema]}
      />

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-stone-500 font-sans">
          <Link to="/" className="hover:text-stone-950 transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          <span className="text-amber-900 font-medium">Ghar Ka Naksha Ajmer</span>
        </nav>
        <p className="text-[11px] font-mono uppercase tracking-wider text-stone-500 mt-3">Last updated: December 2026</p>
      </div>

      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="space-y-3 max-w-4xl">
          <div className="flex items-center gap-1.5 text-xs text-amber-800 font-semibold uppercase tracking-wider">
            <Home className="w-3.5 h-3.5" />
            <span>Ghar Ka Naksha · Ajmer, Rajasthan</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-stone-950 font-normal leading-tight">
            Ajmer Mein Ghar Ka Naksha — Pehle Plot Size Bhejo, Phir Sahi Plan Samjho
          </h1>
          <p className="text-base sm:text-lg text-stone-700 leading-relaxed font-sans pt-1">
            Agar aap Ajmer mein ghar banane ki soch rahe ho aur samajh nahi aa raha ki naksha kahan se shuru karein, to pehle sirf apna plot size WhatsApp par bhej do. Design Plus 2004 se kaam kar raha hai — Ajmer address A-1-C, Rajeev Marg, Panchsheel, Ajmer 305004, aur Jaipur address B-225, Vaishali Nagar, Jaipur 302021.
          </p>
          <div className="flex flex-wrap gap-3 pt-3">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-stone-950 hover:bg-stone-800 text-[#FBFBF9] px-6 py-3 text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Par Plot Size Bhejo — 94614 65610</span>
            </a>
            <a
              href="tel:+919461465610"
              className="inline-flex items-center gap-2 border border-stone-300 hover:border-stone-500 text-stone-800 px-6 py-3 text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px]"
            >
              <PhoneCall className="w-4 h-4 text-stone-600" />
              <span>Call Karo — 94614 65610</span>
            </a>
          </div>
        </div>
      </section>

      {/* Short answer */}
      <section aria-label="Short answer: naksha shuru karne ke liye kya bhejna hai" className="bg-[#FBFBF9] border-y border-stone-200 mb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 text-center">
          <p className="text-xs font-mono uppercase tracking-[0.3em] text-[#A65D37] mb-4">Short answer</p>
          <p className="font-editorial text-2xl sm:text-3xl leading-snug text-stone-900">
            Naksha shuru karne ke liye plot size WhatsApp par 94614 65610 par bhejo — saath mein road kis side hai, kitne BHK chahiye aur kitni manzil banani hai. Concept naksha mein rooms, stairs, kitchen, bathroom, parking, open area aur future expansion ki basic planning samjhi jati hai; yeh final construction drawing nahi hota. Price ki seedhi baat: house design ke indicative fees ₹35–85 per sq. ft. hain, aur final quotation scope dekhkar hi confirm hoga — is page par koi fixed concept price nahi hai.
          </p>
        </div>
      </section>

      {/* Hero Visual */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="relative aspect-16/8 bg-stone-200 overflow-hidden border border-stone-200 shadow-xs">
          <img
            src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=80"
            alt="Ajmer mein ghar ka naksha — naye ghar ki planning"
            width={1600}
            height={800}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute bottom-4 left-4 bg-stone-950/85 text-white text-xs px-3 py-1 font-sans">
            Ghar Ka Naksha · Ajmer
          </div>
        </div>
      </section>

      {/* Plot details cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="space-y-3 mb-10 max-w-3xl">
          <div className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold">
            WhatsApp Message Mein Kya Likhein
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">
            Plot Size Bhejte Time Yeh Details Zaroor Likho
          </h2>
          <p className="text-sm text-stone-700 leading-relaxed font-sans">
            Bahut se log sirf “naksha banwana hai, price batao” likh dete hain. Usse sahi jawab dena mushkil ho jata hai, kyunki 20x40 plot ka plan aur 40x60 plot ka plan ek jaisa nahi hota. Example message: “Hello Design Plus, mera plot Ajmer mein 30x50 feet hai. Road paschim side hai. Mujhe ground floor par 2BHK aur parking chahiye, future mein first floor bhi banana hai. Parents ke liye ek bedroom neeche chahiye. Concept naksha ka next step aur scope ke hisaab se price bataiye.”
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {plotDetails.map((d) => (
            <div key={d.title} className="p-6 sm:p-8 bg-white border border-stone-200 space-y-2">
              <Ruler className="w-5 h-5 text-amber-800" />
              <h3 className="font-editorial text-xl text-stone-950 font-medium">{d.title}</h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{d.text}</p>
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
                Concept Naksha
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">
                Concept Naksha Mein Kya Samajh Aata Hai?
              </h2>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-sans">
                Concept naksha ghar ki planning ka pehla practical step hai. Is stage par bade decisions clear hote hain. Kaun sa room kahan hoga? Kitchen aur dining ka relation kya hoga? Bathroom common hoga ya attached bhi chahiye? Stairs andar se jayegi ya bahar se? Parking ke baad living area kitna bachega? Aangan, shaft ya open-to-sky jagah ki zaroorat padegi kya? Future mein upar floor banana hai to stairs aur structure ki soch abhi se kaisi rakhni hai?
              </p>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-sans">
                Yeh sawal chhote lagte hain, lekin ghar banne ke baad inhi ka asar roz ki zindagi par padta hai. Agar kitchen bahut band jagah par chala gaya to roshni aur hawa ki dikkat hogi. Agar stairs galat jagah par aa gayi to living room kat sakta hai. Agar parents ke liye bedroom upar chala gaya to baad mein seedhi chadhna mushkil ho sakta hai. Concept stage par in baaton ko drawing par dekh lena zyada asaan hota hai, kyunki kagaz par line badalna deewar todne se sasta aur asaan hai. Concept clear hone ke baad hi detailed architectural drawings, structural design aur baaki working drawings ki baat aage badhti hai — isse pehle hi pata chal jata hai ki aapki requirement plot mein practical tareeke se fit ho rahi hai ya kuch changes karne padenge.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">
                Chhota Plot Ho Ya Bada Plot, Planning Ka Tareeka Badal Jata Hai
              </h2>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-sans">
                Ajmer mein har plot ki kahani alag hoti hai. Kuch plots purane areas mein hote hain jahan road tang hoti hai aur aas-paas ki buildings ki wajah se roshni limited hoti hai. Kuch nayi colonies mein plot bada hota hai, lekin budget step-by-step hota hai. Kuch parivar pehle ground floor banana chahte hain aur baad mein bacchon ke liye upar floor jodna chahte hain. Kuch log ground floor par dukaan ya office aur upar rehne ki jagah chahte hain.
              </p>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-sans">
                Chhote plot mein har feet important hota hai — storage, stairs ke neeche ki jagah, bathroom size, kitchen counter aur wardrobe depth tak sochna padta hai. Bade plot mein bhi bina planning ke ghar fail sakta hai: rooms bade ho jayenge lekin movement lamba ho jayega, ya open area itna zyada ho jayega ki covered area ka budget aur maintenance dono badh jayenge. Sahi naksha sirf zyada rooms dikhane ka naam nahi hai. Sahi naksha woh hai jismein parivar aram se rahe, safai aur maintenance manageable ho, aur future ki zaroorat ke liye bhi raasta bacha rahe. Isiliye baat karte time sirf BHK mat batao, apni zindagi ki zaroorat bhi batao — ghar mein kitne log rahenge, buzurg saath rahenge kya, ghar se kaam ke liye study corner chahiye kya, car hai ya future mein lene ka plan hai.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-amber-800 font-semibold">
                <Compass className="w-4 h-4" />
                <span>Vastu Preference</span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">
                Vastu Preference Hai To Pehle Batao, Lekin Practical Planning Bhi Samjho
              </h2>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-sans">
                Bahut se parivaron ke liye vastu important hota hai. Agar aapke liye kitchen, pooja, master bedroom ya entrance ki direction important hai, to WhatsApp message mein pehle hi likh do, taaki concept planning ke time us preference ko dhyaan mein rakha ja sake. Saath mein yeh bhi samajhna zaroori hai ki plot ki shape, road side, aas-paas ki buildings, ventilation aur local rules bhi planning ko affect karte hain. Kabhi-kabhi har preference ek saath perfect tareeke se fit nahi hoti — aisi situation mein options aur trade-off saaf taur par discuss karna hi sahi tareeka hai. Is page par koi vastu result, sukh-samriddhi ya approval ki guarantee nahi di ja rahi hai. Jo baat aapke liye non-negotiable hai, use alag se likho; jo flexible hai, use bhi batao.
              </p>
            </div>

            {/* Comparison table */}
            <div className="space-y-4 pt-4">
              <div className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold">
                Naksha Ke Baad Ke Steps
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">
                Concept Se Construction Tak — Kaunsa Step Kab?
              </h2>
              <div className="overflow-x-auto border border-stone-200">
                <table className="w-full text-xs sm:text-sm font-sans min-w-[560px]">
                  <thead>
                    <tr className="bg-stone-950 text-white">
                      <th className="text-left p-4 font-semibold">Step</th>
                      <th className="text-left p-4 font-semibold">Ismein Kya Hota Hai</th>
                      <th className="text-left p-4 font-semibold">Kab Chahiye</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map((row) => (
                      <tr key={row.stage} className="border-t border-stone-200 odd:bg-white even:bg-stone-50">
                        <td className="p-4 font-semibold text-stone-900">{row.stage}</td>
                        <td className="p-4 text-stone-700">{row.includes}</td>
                        <td className="p-4 text-stone-700">{row.whenNeeded}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-stone-700 leading-relaxed font-sans">
                Design Plus ki team mein Er. Sudhir Soni, chartered structural engineer, aur Ar. Vipul Verma ke naam diye gaye hain. Ghar ke andar ki planning ke liye <Link to="/interior-designer-ajmer" className="text-amber-800 underline">interior designer in Ajmer</Link> page dekho, poori house planning ke liye <Link to="/house-design-ajmer" className="text-amber-800 underline">house design in Ajmer</Link>, aur structure ke liye <Link to="/structural-consultancy-ajmer" className="text-amber-800 underline">structural consultancy in Ajmer</Link>.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">
                Price Kaise Confirm Hoga?
              </h2>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-sans">
                Price ko lekar confusion tab hota hai jab scope clear nahi hota. Sirf concept naksha chahiye ya detailed drawings bhi? Ek floor hai ya do floor? Sirf ghar hai ya shop plus ghar? Revisions kitne included hain? Site visit chahiye ya online discussion se kaam chalega? Structural design alag se chahiye ya package mein? In sawalon ke jawab ke bina fixed price bolna sahi nahi hoga.
              </p>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-sans">
                Isiliye tareeka simple hai: plot size WhatsApp par bhejo, concept naksha ka scope samjho, phir price confirm karo. House design ke indicative fees <strong>₹35–85 per sq. ft.</strong> ke range mein hain, lekin aapka exact quotation scope par depend karega — final price aapki requirement dekhkar batayi jayegi. Quotation lete time yeh zaroor poochho: kya-kya drawings milengi, kitne revision included hain, delivery kis format mein hogi, aur agla step kya hoga.
              </p>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed font-sans">
                Ek aur important baat: naksha banana aur authority approval ek hi baat nahi hai. Local rules, plot documents, colony ya nagar nikay ki requirements aur site ki asal sthiti ke hisaab se process alag ho sakta hai. Is page par approval ki koi guarantee nahi hai — koi bhi bada kharcha karne se pehle apne documents aur local requirement ko sahi jagah se verify karo. Google par Design Plus ke public reviews 5.0/13 bataye gaye hain; review dekhna achhi baat hai, lekin apne plot ke liye scope aur price khud confirm karna usse bhi zyada zaroori hai.
              </p>
            </div>

            {/* FAQ */}
            <div className="space-y-6 pt-6 border-t border-stone-200">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-amber-800 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Aksar Poochhe Jaane Wale Sawal</span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl text-stone-950 font-medium">
                Ghar Ka Naksha — Sawal Jawab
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
                  Design Plus · Founded 2004
                </span>
                <h3 className="font-editorial text-2xl text-stone-950 font-medium">
                  Plot Size Bhejo, Concept Samjho
                </h3>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  Message pehle se likha milega — aapko sirf plot size, road side aur BHK bharna hai. House design indicative ₹35–85 per sq. ft.; final quote scope se confirm hoga.
                </p>
              </div>
              <div className="space-y-3 pt-2">
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-stone-950 hover:bg-stone-800 text-[#FBFBF9] py-3 text-xs font-semibold tracking-wider uppercase transition-colors flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp — 94614 65610</span>
                </a>
                <a
                  href="tel:+919461465610"
                  className="w-full bg-stone-100 hover:bg-stone-200 text-stone-800 py-3 text-xs font-semibold tracking-wider uppercase transition-colors flex items-center justify-center gap-2 border border-stone-200 min-h-[44px]"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call — 94614 65610</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="w-full border border-stone-300 hover:border-stone-500 text-stone-800 py-3 text-xs font-semibold tracking-wider uppercase transition-colors flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <span>Consultation Book Karo</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
              <div className="pt-4 border-t border-stone-200 text-xs text-stone-600 leading-relaxed space-y-1">
                <p className="flex items-start gap-2">
                  <Building2 className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
                  <span>Ajmer: A-1-C, Rajeev Marg, Panchsheel, Ajmer 305004</span>
                </p>
                <p className="flex items-start gap-2">
                  <Building2 className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
                  <span>Jaipur: B-225, Vaishali Nagar, Jaipur 302021</span>
                </p>
                <p className="flex items-start gap-2">
                  <ClipboardCheck className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
                  <span>Aane se pehle call ya WhatsApp karke time confirm kar lo.</span>
                </p>
              </div>
              <div className="pt-4 border-t border-stone-200">
                <div className="text-[11px] uppercase tracking-wider text-stone-500 font-semibold mb-3">
                  Related Services
                </div>
                <div className="space-y-2">
                  <Link to="/house-design-ajmer" className="flex items-center justify-between text-sm text-stone-700 hover:text-amber-800 transition-colors">
                    <span>House Design in Ajmer</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link to="/interior-designer-ajmer" className="flex items-center justify-between text-sm text-stone-700 hover:text-amber-800 transition-colors">
                    <span>Interior Designer in Ajmer</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link to="/structural-consultancy-ajmer" className="flex items-center justify-between text-sm text-stone-700 hover:text-amber-800 transition-colors">
                    <span>Structural Consultancy in Ajmer</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link to="/modular-kitchen-ajmer" className="flex items-center justify-between text-sm text-stone-700 hover:text-amber-800 transition-colors">
                    <span>Modular Kitchen in Ajmer</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link to="/valuation-engineer-ajmer" className="flex items-center justify-between text-sm text-stone-700 hover:text-amber-800 transition-colors">
                    <span>Valuation Engineer in Ajmer</span>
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
              Pehle Concept, Phir Construction
            </span>
            <h2 className="font-editorial text-2xl sm:text-4xl text-white font-normal leading-tight">
              Plot Size Ready Hai? Concept Naksha Se Shuruaat Karo
            </h2>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed">
              Apna plot size, road side aur BHK requirement WhatsApp par bhej do. Pehle concept samjho, scope clear karo, phir price confirm karke aage badho. Ajmer: A-1-C, Rajeev Marg, Panchsheel, Ajmer 305004 · Jaipur: B-225, Vaishali Nagar, Jaipur 302021 · Call 94614 65610.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#C86635] hover:bg-[#b5582a] text-white px-6 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px] active:scale-95"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Par Plot Size Bhejo</span>
            </a>
            <a
              href="tel:+919461465610"
              className="inline-flex items-center justify-center gap-2 border border-stone-700 hover:border-stone-400 text-stone-200 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors min-h-[44px] active:scale-95"
            >
              <span>Call 94614 65610</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default GharKaNakshaAjmerPage;
