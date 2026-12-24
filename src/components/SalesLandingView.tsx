import { useState } from 'react';
import { ArrowRight, BookOpen, Check, ChevronDown, Download, FileText, Printer, Smartphone } from 'lucide-react';
import { AuthorProfile } from '../data/types';
import { BOOK_IMAGES } from '../data/images';
import { AppLang, HINDI_BOOK_META, UI_LABELS } from '../data/hindiI18n';

export type EditionId = 'hindi' | 'bundle' | 'english';

export interface EditionPlan {
  id: EditionId;
  name: string;
  tagline: string;
  priceInr: number;
  compareAtInr?: number;
  featured?: boolean;
  label?: string;
  formatLine: string;
  features: string[];
  cta: string;
}

export function getEditionPlans(lang: AppLang, totalPages: number): EditionPlan[] {
  if (lang === 'hi') {
    return [
      {
        id: 'hindi',
        name: 'हिंदी डिजिटल संस्करण',
        tagline: 'आसान देवनागरी हिंदी में तुरंत पढ़ने के लिए',
        priceInr: 299,
        compareAtInr: 599,
        formatLine: '45 पृष्ठ · A4 प्रिंट-रेडी PDF',
        features: [
          'सभी 12 भागों और 116 अध्यायों की हिंदी विषय-सूची',
          'हर भाग से 1 संपूर्ण हिंदी मुख्य अध्याय (कुल 12 विस्तृत अध्याय)',
          '14 भारतीय व विदेशी नस्लों की त्वरित तुलना तालिका',
          'दैनिक देखभाल चेकलिस्ट और मोबाइल/लैपटॉप पर तुरंत डाउनलोड',
        ],
        cta: 'हिंदी संस्करण चुनें',
      },
      {
        id: 'bundle',
        name: 'संपूर्ण द्विभाषी बंडल',
        tagline: 'हिंदी + अंग्रेज़ी दोनों PDF और पूरा इंटरैक्टिव रीडर',
        priceInr: 499,
        compareAtInr: 999,
        featured: true,
        label: 'सबसे लोकप्रिय',
        formatLine: `अंग्रेज़ी ${totalPages} पृष्ठ + हिंदी 45 पृष्ठ`,
        features: [
          `पूरा अंग्रेज़ी A4 PDF (${totalPages} पृष्ठ, 116 क्लिक करने योग्य बुकमार्क)`,
          'संपूर्ण हिंदी देवनागरी A4 PDF (45 पृष्ठ)',
          '24 विदेशी व भारतीय नस्लों का एटलस और तुलना टूल',
          '11 प्रिंट करने योग्य चेकलिस्ट + कैलोरी व पेट बिज़नेस कैलकुलेटर',
          'जीवन भर मुफ्त संस्करण अपडेट्स',
        ],
        cta: 'बंडल प्राप्त करें — ₹499',
      },
      {
        id: 'english',
        name: 'अंग्रेज़ी संपूर्ण संस्करण',
        tagline: 'अंतर्राष्ट्रीय स्तर की पूरी सचित्र पुस्तक',
        priceInr: 399,
        compareAtInr: 799,
        formatLine: `${totalPages} पृष्ठ · A4 सचित्र PDF`,
        features: [
          'सभी 12 भाग और 116 संपूर्ण अध्याय सरल अंग्रेज़ी में',
          'क्लिक करने योग्य विषय-सूची, PDF बुकमार्क व संदर्भ सूची',
          '24 नस्लों की विस्तृत प्रोफ़ाइल और 11 केयर टेम्पलेट्स',
          'घर पर A4 प्रिंट या टैबलेट/फ़ोन पर पढ़ने हेतु तैयार',
        ],
        cta: 'अंग्रेज़ी संस्करण चुनें',
      },
    ];
  }

  return [
    {
      id: 'hindi',
      name: 'Hindi Digital Edition',
      tagline: 'Crisp Devanagari guide ready on any phone or laptop',
      priceInr: 299,
      compareAtInr: 599,
      formatLine: '45 Pages · A4 Print-Ready PDF',
      features: [
        'All 12 Parts & 116 chapter titles in clean Hindi',
        '12 complete flagship Hindi chapters (one per Part)',
        '14-breed quick comparison table (Indian & global breeds)',
        'Printable Hindi daily care checklist & instant download',
      ],
      cta: 'Select Hindi Edition',
    },
    {
      id: 'bundle',
      name: 'Complete Bilingual Bundle',
      tagline: 'Both English 307-page & Hindi 45-page PDFs plus full web tools',
      priceInr: 499,
      compareAtInr: 999,
      featured: true,
      label: 'Best Value',
      formatLine: `English ${totalPages} Pages + Hindi 45 Pages`,
      features: [
        `Complete English A4 PDF (${totalPages} pages, 116 clickable links & bookmarks)`,
        'Complete Hindi Devanagari A4 PDF (45 pages)',
        '24 global & Indian breed profiles with side-by-side comparison',
        '11 printable care templates + WSAVA calorie & business calculators',
        'Lifetime access to edition updates',
      ],
      cta: 'Get Complete Bundle — ₹499',
    },
    {
      id: 'english',
      name: 'English Complete Edition',
      tagline: 'The full illustrated international monograph',
      priceInr: 399,
      compareAtInr: 799,
      formatLine: `${totalPages} Pages · A4 Illustrated PDF`,
      features: [
        'All 12 Parts & 116 complete chapters in clear English',
        'Clickable table of contents, PDF bookmarks & full bibliography',
        '24 breed profiles, glossary, index & 11 printable templates',
        'High-resolution A4 formatting for tablet reading or printing',
      ],
      cta: 'Select English Edition',
    },
  ];
}

interface SalesLandingViewProps {
  lang: AppLang;
  author: AuthorProfile;
  totalPages: number;
  totalChapters: number;
  totalBreeds: number;
  completedCount: number;
  onStartReading: () => void;
  onOpenToc: () => void;
  onOpenBreeds: () => void;
  onOpenResources: () => void;
  onOpenFrontMatter: () => void;
  onSelectEdition: (plan: EditionPlan) => void;
}

export function SalesLandingView({
  lang,
  author,
  totalPages,
  totalChapters,
  totalBreeds,
  completedCount,
  onStartReading,
  onOpenToc,
  onOpenBreeds,
  onOpenResources,
  onOpenFrontMatter,
  onSelectEdition,
}: SalesLandingViewProps) {
  const ui = UI_LABELS[lang].cover;
  const isHi = lang === 'hi';
  const plans = getEditionPlans(lang, totalPages);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const scrollToBuy = () => {
    const el = document.getElementById('buy');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const copy = isHi
    ? {
        eyebrow: 'तुरंत डाउनलोड · अंग्रेज़ी + हिंदी A4 ई-बुक',
        headline: 'एक शांत, स्वस्थ और आज्ञाकारी कुत्ता पालने की संपूर्ण गाइड',
        subhead:
          'पपी ट्रेनिंग, व्यवहार सुधार, टीकाकरण, सही आहार, 24 भारतीय व विदेशी नस्लें और सफल पेट बिज़नेस — बिना डराए या सजा दिए, विज्ञान-आधारित आसान भाषा में।',
        primaryCta: 'ई-बुक खरीदें — ₹499',
        secondaryCta: 'मुफ्त प्रीव्यू पढ़ें',
        trustLine: 'एक बार भुगतान · आजीवन उपयोग · तुरंत PDF डाउनलोड',
        mockupEyebrow: 'कहीं भी पढ़ें · कभी भी प्रिंट करें',
        mockupTitle: 'एक संपूर्ण पुस्तक जो आपके फ़ोन, टैबलेट और घर के प्रिंटर — तीनों पर शानदार दिखती है',
        mockupBody:
          'अब अलग-अलग वीडियो और अधूरे ब्लॉग खोजने की ज़रूरत नहीं। इस सचित्र संस्करण में 116 क्लिक करने योग्य अध्याय, उच्च-रिज़ॉल्यूशन फ़ोटो, आरेख, चेकलिस्ट और वैज्ञानिक कैलकुलेटर एक ही जगह व्यवस्थित हैं।',
        mockupFeatures: [
          {
            icon: 'phone',
            title: 'ऑफ़लाइन फ़ोन व टैबलेट PDF',
            desc: 'इंटरनेट के बिना कभी भी पढ़ें — सभी बुकमार्क सीधे खुलते हैं।',
          },
          {
            icon: 'print',
            title: 'घर पर A4 प्रिंट-रेडी',
            desc: 'पॉटी, टीकाकरण और दैनिक देखभाल की 11 चेकलिस्ट फ्रिज पर लगाएँ।',
          },
          {
            icon: 'check',
            title: 'अंग्रेज़ी + हिंदी दोनों संस्करण',
            desc: 'अपने परिवार की भाषा में पढ़ें — सरल, स्पष्ट और व्यावहारिक।',
          },
        ],
        mockupCta: 'अपना संस्करण चुनें',
        insideEyebrow: 'पुस्तक की सचित्र झलक',
        insideTitle: 'पपी से लेकर सीनियर डॉग और पेट बिज़नेस तक — सब कुछ एक जगह',
        insideSub: 'किसी भी अध्याय फ़ोटो पर क्लिक करके तुरंत प्रीव्यू खोलें।',
        galleryCards: [
          { img: BOOK_IMAGES.puppy, part: 'भाग VI · पहले 30 दिन', title: 'पपी विकास व घर की तैयारी', action: onStartReading },
          { img: BOOK_IMAGES.training, part: 'भाग II · 18 अध्याय', title: 'मानवीय रिवॉर्ड ट्रेनिंग', action: onStartReading },
          { img: BOOK_IMAGES.vetCare, part: 'भाग III · 16 अध्याय', title: 'टीकाकरण व पशु चिकित्सा देखभाल', action: onOpenToc },
          { img: BOOK_IMAGES.nutrition, part: 'भाग IV · 14 अध्याय', title: 'वैज्ञानिक आहार व पोषण', action: onOpenToc },
          { img: BOOK_IMAGES.grooming, part: 'भाग V · 10 अध्याय', title: 'तनाव-मुक्त ग्रूमिंग रूटीन', action: onOpenResources },
          { img: BOOK_IMAGES.indianBreeds, part: 'भाग VII · 24 नस्लें', title: 'भारतीय व विदेशी नस्ल एटलस', action: onOpenBreeds },
          { img: BOOK_IMAGES.seniorBond, part: 'भाग VI · सीनियर केयर', title: 'वरिष्ठ कुत्तों की आरामदायक देखभाल', action: onOpenToc },
          { img: BOOK_IMAGES.dogBusiness, part: 'भाग X · उद्यमिता', title: 'सफल डॉग बिज़नेस गाइड', action: onOpenToc },
        ],
        audienceTitle: 'यह ई-बुक किसके लिए बनी है?',
        audiences: [
          {
            num: '01',
            title: 'पहली बार डॉग पेरेंट बनने वाले परिवार',
            body: 'घर की तैयारी, पहले 30 दिन, पॉटी ट्रेनिंग, टीकाकरण और सही नस्ल चुनने की पूरी चेकलिस्ट।',
          },
          {
            num: '02',
            title: 'व्यवहार व स्वास्थ्य समस्याओं से जूझ रहे मालिक',
            body: 'भौंकना, काटना, लीश खींचना, अकेले रहने का डर, एलर्जी और मोटापे का व्यावहारिक व सुरक्षित समाधान।',
          },
          {
            num: '03',
            title: 'ट्रेनर, ब्रीडर व पेट बिज़नेस उद्यमी',
            body: 'प्रशिक्षण सेवाएँ, डॉग बोर्डिंग, ग्रूमिंग स्टूडियो, भारत के नियम (AWBI/FSSAI) और मुनाफा कैलकुलेटर।',
          },
        ],
        pricingEyebrow: 'अपना संस्करण चुनें',
        pricingTitle: 'एक पुस्तक, जीवन भर की सही देखभाल',
        pricingSub: 'सीमित समय की लॉन्च कीमतें — अपने परिवार की भाषा के अनुसार सही संस्करण चुनें।',
        faqEyebrow: 'अक्सर पूछे जाने वाले सवाल',
        faqTitle: 'खरीदने से पहले ज़रूरी जानकारी',
        faqs: [
          {
            q: 'खरीदने के बाद ई-बुक मुझे कैसे मिलेगी?',
            a: 'ऑर्डर सबमिट करते ही आपको तुरंत स्क्रीन पर डाउनलोड लिंक और ऑर्डर रसीद मिलती है। आप PDF को फ़ोन, लैपटॉप, टैबलेट या Google Drive में सुरक्षित सेव कर सकते हैं।',
          },
          {
            q: 'क्या हिंदी और अंग्रेज़ी दोनों संस्करण अलग-अलग हैं?',
            a: `हाँ। अंग्रेज़ी संस्करण में सभी 116 पूरे अध्याय (${totalPages} A4 पृष्ठ) हैं। हिंदी संस्करण में सभी 116 अध्यायों के हिंदी शीर्षक, हर भाग से 1 संपूर्ण हिंदी मुख्य अध्याय (कुल 12 विस्तृत अध्याय), भारतीय नस्ल तुलना तालिका और हिंदी दैनिक चेकलिस्ट (45 पृष्ठ) है। सबसे अच्छा विकल्प दोनों का बंडल है।`,
          },
          {
            q: 'क्या मैं चेकलिस्ट और अध्यायों का प्रिंट निकाल सकता हूँ?',
            a: 'बिलकुल। दोनों PDF मानक A4 पोर्ट्रेट साइज़ में डिज़ाइन किए गए हैं, इसलिए आप भाग XII की चेकलिस्ट और ज़रूरी अध्याय आसानी से घर या ऑफिस प्रिंटर पर प्रिंट कर सकते हैं।',
          },
          {
            q: 'क्या यह किसी पशु चिकित्सक की सलाह का विकल्प है?',
            a: 'नहीं। यह एक विश्वसनीय शैक्षिक मार्गदर्शिका है। किसी भी गंभीर बीमारी, चोट या दवा के निर्णय के लिए हमेशा लाइसेंसशुदा पशु चिकित्सक से परामर्श लें।',
          },
        ],
        finalEyebrow: 'आज ही शुरुआत करें',
        finalHeadline: 'अपने कुत्ते के साथ बेहतर समझ और भरोसा आज से शुरू करें',
        finalSub: 'तुरंत PDF डाउनलोड करें या ब्राउज़र में मुफ्त प्रीव्यू पढ़कर देखें।',
        finalCta: 'संस्करण चुनें — ₹299 से शुरू',
        finalNote: '100% डिजिटल डिलीवरी · बिना सब्सक्रिप्शन शुल्क',
      }
    : {
        eyebrow: 'Instant Digital Download · English + Hindi A4 Ebook',
        headline: 'Raise a Calm, Healthy, Well-Trained Dog Without Guesswork',
        subhead:
          'Reward-based training, preventive vet care, WSAVA-guided nutrition, 24 Indian and global breed profiles, and a complete pet business playbook—in one illustrated manual.',
        primaryCta: 'Get the Ebook — ₹499',
        secondaryCta: 'Read Free Preview',
        trustLine: 'One-time purchase · Lifetime access · Instant PDF download',
        mockupEyebrow: 'Read Anywhere · Print Anytime',
        mockupTitle: 'Designed to Look Extraordinary on Your Phone, Tablet, and Home Printer',
        mockupBody:
          'Stop piecing together conflicting advice from short clips and forums. Everything is organized inside one calm, richly illustrated publication with clickable bookmarks, diagrams, printable checklists, and live calculators.',
        mockupFeatures: [
          {
            icon: 'phone',
            title: 'Offline Phone & Tablet PDFs',
            desc: 'Instant navigation with 116 clickable TOC links and bookmarks.',
          },
          {
            icon: 'print',
            title: 'Print-Ready A4 Format',
            desc: 'Print potty, vaccination, and daily care sheets straight for your fridge.',
          },
          {
            icon: 'check',
            title: 'English + Hindi Included',
            desc: 'Clear, accessible guidance tailored for both global and Indian homes.',
          },
        ],
        mockupCta: 'Choose Your Edition',
        insideEyebrow: 'Visual Preview Inside the Book',
        insideTitle: 'From Puppyhood to Senior Care & Ethical Pet Business',
        insideSub: 'Click any photography plate below to jump straight into the preview.',
        galleryCards: [
          { img: BOOK_IMAGES.puppy, part: 'Part VI · First 30 Days', title: 'Puppy Development & Setup', action: onStartReading },
          { img: BOOK_IMAGES.training, part: 'Part II · 18 Chapters', title: 'Positive Reinforcement Training', action: onStartReading },
          { img: BOOK_IMAGES.vetCare, part: 'Part III · 16 Chapters', title: 'Vet Care & Vaccination', action: onOpenToc },
          { img: BOOK_IMAGES.nutrition, part: 'Part IV · 14 Chapters', title: 'Clinical Nutrition & Diet', action: onOpenToc },
          { img: BOOK_IMAGES.grooming, part: 'Part V · 10 Chapters', title: 'Cooperative Grooming', action: onOpenResources },
          { img: BOOK_IMAGES.indianBreeds, part: 'Part VII · 24 Profiles', title: 'Global & Indian Breeds', action: onOpenBreeds },
          { img: BOOK_IMAGES.seniorBond, part: 'Part VI · Senior Years', title: 'Comfort & Mobility Care', action: onOpenToc },
          { img: BOOK_IMAGES.dogBusiness, part: 'Part X · Entrepreneurship', title: 'Building a Dog Business', action: onOpenToc },
        ],
        audienceTitle: 'Who This Guide Is Written For',
        audiences: [
          {
            num: '01',
            title: 'First-Time Dog Families',
            body: 'Home setup, your first 30 days, potty training, vaccination timelines, and choosing the right breed for your space.',
          },
          {
            num: '02',
            title: 'Owners Solving Behavior or Health Issues',
            body: 'Clear, safe protocols for pulling, barking, chewing, separation anxiety, food allergies, and weight management.',
          },
          {
            num: '03',
            title: 'Trainers, Breeders & Pet Entrepreneurs',
            body: 'Service pricing, boarding/grooming workflows, unit-economics calculators, and Indian compliance orientation.',
          },
        ],
        pricingEyebrow: 'Choose Your Edition',
        pricingTitle: 'One Trusted Manual for a Lifetime of Care',
        pricingSub: 'Launch pricing for individual readers and pet professionals—pick the edition that fits your home.',
        faqEyebrow: 'Frequently Asked Questions',
        faqTitle: 'Everything to Know Before You Buy',
        faqs: [
          {
            q: 'How do I receive the ebook after ordering?',
            a: 'You receive instant on-screen download access right after confirming your order, plus a saved order reference. Both PDFs work offline on phones, tablets, laptops, and desktops.',
          },
          {
            q: 'What is the difference between the English and Hindi editions?',
            a: `The English edition contains all 116 full chapters (${totalPages} A4 pages) with clickable TOC links, bookmarks, 24 breed profiles, and 11 templates. The Hindi edition (45 A4 pages) includes all 116 Hindi chapter titles, 12 complete flagship Hindi chapters (one per Part), a 14-breed quick comparison table, and Hindi checklists. The Bundle gives you both.`,
          },
          {
            q: 'Can I print the checklists and chapters at home?',
            a: 'Yes. Every page is typeset in standard A4 portrait format with clean cream/white margins and readable serif/sans type—ready to print checklists straight for your fridge or binder.',
          },
          {
            q: 'Does this replace my veterinarian?',
            a: 'No. This guide is strictly educational and does not replace veterinary diagnosis, prescriptions, or legal/tax advice. Always consult a licensed veterinarian for illness or injury.',
          },
        ],
        finalEyebrow: 'Start Today',
        finalHeadline: 'Give Your Dog Clear Training, Better Nutrition & Safer Care',
        finalSub: 'Pick your digital edition now or explore the interactive preview first.',
        finalCta: 'Choose Edition — From ₹299',
        finalNote: 'One-time digital purchase · Zero recurring fees',
      };

  return (
    <div>
      {/* Band 1: Cinematic Full-Bleed Lifestyle Hero with Floating Book Cover */}
      <section className="relative overflow-hidden bg-[#0A1529] text-[#FDFBF7]">
        <img
          src={BOOK_IMAGES.salesHero.src}
          alt={BOOK_IMAGES.salesHero.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A1529]/95 via-[#0A1529]/80 to-[#0A1529]/45"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Hero Copy */}
            <div className="lg:col-span-7">
              <p className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#E6D3A8]">
                {copy.eyebrow}
              </p>

              <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-semibold leading-[1.08] text-white">
                {copy.headline}
              </h1>

              <p className="mt-5 max-w-xl font-serif text-base sm:text-lg leading-[1.68] text-[#F7F3EA]/90">
                {copy.subhead}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={scrollToBuy}
                  className="inline-flex items-center gap-2 bg-[#C9A35B] px-7 py-3.5 font-sans text-sm font-semibold text-[#0A1529] transition-colors hover:bg-[#E6D3A8] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {copy.primaryCta}
                </button>
                <button
                  type="button"
                  onClick={onStartReading}
                  className="inline-flex items-center gap-2 border border-[#E6D3A8]/60 bg-[#0A1529]/55 px-6 py-3.5 font-sans text-sm font-medium text-[#FDFBF7] transition-colors hover:bg-[#FDFBF7]/15 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  {copy.secondaryCta}
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-sans text-[#E6D3A8]">
                <span>{copy.trustLine}</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <button
                  type="button"
                  onClick={onOpenFrontMatter}
                  className="inline-flex items-center gap-1 text-[#E6D3A8] hover:text-white underline-offset-4 hover:underline cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  {ui.frontMatter}
                </button>
                {completedCount > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums text-[#E6D3A8]">
                      {ui.progress(completedCount, totalChapters)}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Right: Hardcover Book Plate */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[330px] overflow-hidden bg-[#0F1F3A] border border-[#C9A35B]/55 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.75)]">
                <div className="pointer-events-none absolute inset-3 border border-[#C9A35B]/45 z-10" />
                <div className="relative aspect-[3/4]">
                  <img
                    src={BOOK_IMAGES.cover.src}
                    alt={BOOK_IMAGES.cover.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1529] via-[#0A1529]/30 to-[#0A1529]/55" />
                  <div className="absolute inset-0 z-20 flex flex-col justify-between p-7 text-center">
                    <div>
                      <p className="font-sans text-[9px] font-semibold tracking-[0.14em] uppercase text-[#E6D3A8]">
                        {isHi ? HINDI_BOOK_META.editionLabel : author.editionLabel}
                      </p>
                      <div className="mx-auto mt-2.5 h-px w-10 bg-[#C9A35B]/70" />
                    </div>
                    <div>
                      <p className="font-display text-3xl font-semibold leading-[1.08] text-[#FDFBF7]">
                        {isHi ? HINDI_BOOK_META.titleLine1 : 'The Complete'}
                        <br />
                        {isHi ? HINDI_BOOK_META.titleLine2 : 'Dog Mastery Guide'}
                      </p>
                      <p className="mx-auto mt-2.5 font-serif text-[11px] italic leading-relaxed text-[#E6D3A8]">
                        {isHi ? HINDI_BOOK_META.jacketTagline1 : 'Training · Health · Nutrition · Grooming'}
                        <br />
                        {isHi ? HINDI_BOOK_META.jacketTagline2 : 'Behavior · Breeds · Business'}
                      </p>
                      <div className="mx-auto mt-4 h-px w-12 bg-[#C9A35B]/70" />
                      <p className="mt-2.5 font-sans text-[10px] tracking-[0.14em] uppercase text-[#F7F3EA]/90">
                        {author.name}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Edition Proof Strip */}
      <section className="border-b border-[#DDD1B8] bg-[#FDFBF7]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4">
          <div className="px-4 py-6 lg:border-r lg:border-[#EDE5D4]">
            <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A] tabular-nums">
              {totalPages}
            </p>
            <p className="mt-1 font-sans text-xs tracking-wide text-[#5B6678]">{ui.stats.pages}</p>
          </div>
          <div className="px-4 py-6 lg:border-r lg:border-[#EDE5D4]">
            <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A] tabular-nums">
              {totalChapters}
            </p>
            <p className="mt-1 font-sans text-xs tracking-wide text-[#5B6678]">{ui.stats.chapters}</p>
          </div>
          <div className="px-4 py-6 lg:border-r lg:border-[#EDE5D4]">
            <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A] tabular-nums">
              {totalBreeds}
            </p>
            <p className="mt-1 font-sans text-xs tracking-wide text-[#5B6678]">{ui.stats.breeds}</p>
          </div>
          <div className="px-4 py-6">
            <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A] tabular-nums">11</p>
            <p className="mt-1 font-sans text-xs tracking-wide text-[#5B6678]">{ui.stats.templates}</p>
          </div>
        </div>
      </section>

      {/* Band 2: Editorial Product Mockup Showcase */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-[#DDD1B8] bg-[#EDE5D4] shadow-[0_24px_60px_-30px_rgba(15,31,58,0.28)] aspect-[4/3]">
              <img
                src={BOOK_IMAGES.ebookMockup.src}
                alt={BOOK_IMAGES.ebookMockup.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-4">
            <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#8F6D2E]">
              {copy.mockupEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#0F1F3A]">
              {copy.mockupTitle}
            </h2>
            <p className="mt-4 font-serif text-base leading-[1.72] text-[#354052]">{copy.mockupBody}</p>

            <div className="mt-7 space-y-4 border-t border-[#EDE5D4] pt-6">
              {copy.mockupFeatures.map((f) => (
                <div key={f.title} className="flex items-start gap-3.5">
                  {f.icon === 'phone' ? (
                    <Smartphone className="h-4 w-4 shrink-0 text-[#8F6D2E] mt-1" aria-hidden="true" />
                  ) : f.icon === 'print' ? (
                    <Printer className="h-4 w-4 shrink-0 text-[#8F6D2E] mt-1" aria-hidden="true" />
                  ) : (
                    <Check className="h-4 w-4 shrink-0 text-[#8F6D2E] mt-1" aria-hidden="true" />
                  )}
                  <div>
                    <p className="font-sans text-sm font-semibold text-[#0F1F3A]">{f.title}</p>
                    <p className="mt-0.5 font-serif text-sm text-[#5B6678]">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToBuy}
                className="inline-flex items-center gap-2 bg-[#0F1F3A] px-6 py-3 font-sans text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[#182D50] whitespace-nowrap cursor-pointer"
              >
                {copy.mockupCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenToc}
                className="font-sans text-sm font-medium text-[#354052] underline-offset-4 hover:text-[#0F1F3A] hover:underline whitespace-nowrap cursor-pointer"
              >
                {ui.toc}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Band 3: Rich 8-Photo Editorial Grid Inside the Book */}
      <section className="border-y border-[#EDE5D4] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-9">
            <div className="max-w-2xl">
              <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#8F6D2E]">
                {copy.insideEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A]">
                {copy.insideTitle}
              </h2>
            </div>
            <span className="font-sans text-xs text-[#5B6678]">{copy.insideSub}</span>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {copy.galleryCards.map((card) => (
              <button
                key={card.title}
                type="button"
                onClick={card.action}
                className="group border border-[#E5DCC9] bg-[#FDFBF7] text-left transition-colors hover:border-[#B48A3E] cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EDE5D4]">
                  <img
                    src={card.img.src}
                    alt={card.img.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-4 flex-1">
                  <p className="font-sans text-[11px] font-medium text-[#8F6D2E]">{card.part}</p>
                  <p className="mt-1 font-display text-xl font-semibold leading-snug text-[#0F1F3A]">
                    {card.title}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Who This Book Is For */}
          <div className="mt-16 pt-12 border-t border-[#EDE5D4]">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1F3A]">
              {copy.audienceTitle}
            </h3>
            <div className="mt-7 grid gap-8 md:grid-cols-3">
              {copy.audiences.map((item) => (
                <div key={item.num} className="border-t border-[#B48A3E]/55 pt-4">
                  <p className="font-sans text-xs font-semibold text-[#8F6D2E] tabular-nums">{item.num}.</p>
                  <h4 className="mt-2 font-display text-xl font-semibold text-[#0F1F3A] leading-snug">
                    {item.title}
                  </h4>
                  <p className="mt-2 font-serif text-sm leading-relaxed text-[#5B6678]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Band 4: Pricing / Choose Your Edition */}
      <section id="buy" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#8F6D2E]">
            {copy.pricingEyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#0F1F3A]">
            {copy.pricingTitle}
          </h2>
          <p className="mt-3 font-serif text-base text-[#5B6678]">{copy.pricingSub}</p>
        </div>

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`flex flex-col border p-7 ${
                plan.featured
                  ? 'border-[#B48A3E] bg-white shadow-[0_24px_60px_-32px_rgba(15,31,58,0.28)]'
                  : 'border-[#DDD1B8] bg-[#FDFBF7]'
              }`}
            >
              <div className="min-h-[20px]">
                {plan.label ? (
                  <p className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8F6D2E] whitespace-nowrap">
                    {plan.label}
                  </p>
                ) : (
                  <p className="font-sans text-[11px] text-[#5B6678] whitespace-nowrap">{plan.formatLine}</p>
                )}
              </div>

              <h3 className="mt-2 font-display text-2xl sm:text-[1.7rem] font-semibold text-[#0F1F3A]">
                {plan.name}
              </h3>
              <p className="mt-1 font-serif text-sm text-[#5B6678] leading-relaxed">{plan.tagline}</p>

              <div className="mt-6 flex items-baseline gap-2.5 border-y border-[#EDE5D4] py-4">
                <span className="font-display text-4xl font-semibold text-[#0F1F3A] tabular-nums">
                  ₹{plan.priceInr}
                </span>
                {plan.compareAtInr && (
                  <span className="font-sans text-sm text-[#7B8494] line-through tabular-nums">
                    ₹{plan.compareAtInr}
                  </span>
                )}
              </div>

              <ul className="mt-6 flex-1 space-y-3 font-sans text-sm text-[#232B3A]">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 leading-snug">
                    <Check className="h-4 w-4 shrink-0 text-[#8F6D2E] mt-0.5" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onSelectEdition(plan)}
                className={`mt-8 w-full px-5 py-3 font-sans text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  plan.featured
                    ? 'bg-[#0F1F3A] text-[#FDFBF7] hover:bg-[#182D50]'
                    : 'border border-[#0F1F3A] bg-transparent text-[#0F1F3A] hover:bg-[#0F1F3A] hover:text-[#FDFBF7]'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Band 5: Buyer FAQ Accordion */}
      <section className="mx-auto max-w-3xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#8F6D2E]">
            {copy.faqEyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#0F1F3A]">{copy.faqTitle}</h2>
        </div>

        <div className="border-t border-[#DDD1B8]">
          {copy.faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="border-b border-[#DDD1B8]">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left font-sans text-sm sm:text-[15px] font-semibold text-[#0F1F3A] hover:text-[#8F6D2E] cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#8F6D2E] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 pr-8 font-serif text-sm sm:text-[15px] leading-relaxed text-[#354052]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Band 6: Photographic Closing Conversion Banner */}
      <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden bg-[#0F1F3A] border border-[#233E68] px-6 py-12 sm:px-12 sm:py-14 text-[#FDFBF7]">
          <img
            src={BOOK_IMAGES.seniorBond.src}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A1529]/95 via-[#0F1F3A]/90 to-[#0A1529]/75"
          />

          <div className="relative flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="max-w-xl text-center md:text-left">
              <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#E6D3A8]">
                {copy.finalEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold leading-tight text-white">
                {copy.finalHeadline}
              </h2>
              <p className="mt-3 font-serif text-sm sm:text-base text-[#E6D3A8]">{copy.finalSub}</p>
              <div className="mt-7 flex flex-wrap items-center justify-center md:justify-start gap-4">
                <button
                  type="button"
                  onClick={scrollToBuy}
                  className="bg-[#C9A35B] px-7 py-3.5 font-sans text-sm font-semibold text-[#0A1529] transition-colors hover:bg-[#E6D3A8] whitespace-nowrap cursor-pointer"
                >
                  {copy.finalCta}
                </button>
                <button
                  type="button"
                  onClick={onStartReading}
                  className="px-3 py-3 font-sans text-sm font-medium text-[#FDFBF7] underline underline-offset-4 hover:text-[#E6D3A8] whitespace-nowrap cursor-pointer"
                >
                  {copy.secondaryCta}
                </button>
              </div>
              <p className="mt-4 font-sans text-xs text-[#F7F3EA]/75">{copy.finalNote}</p>
            </div>

            <div className="hidden md:block shrink-0 w-44 overflow-hidden border border-[#C9A35B]/55 shadow-2xl">
              <img
                src={BOOK_IMAGES.cover.src}
                alt={BOOK_IMAGES.cover.alt}
                referrerPolicy="no-referrer"
                className="aspect-[3/4] w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
