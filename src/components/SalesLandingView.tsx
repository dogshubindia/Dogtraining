import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckSquare,
  ChevronDown,
  ClipboardList,
  Download,
  HeartHandshake,
  Mail,
  MessageSquareQuote,
  Printer,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { AuthorProfile } from '../data/types';
import { BOOK_IMAGES } from '../data/images';
import { BOOK_PARTS, SUPERPROFILE_CHECKOUT_URL } from '../data/bookAssembly';
import { AppLang, HINDI_BOOK_META, HINDI_CHAPTER_TITLES, HINDI_PARTS, UI_LABELS } from '../data/hindiI18n';

export type EditionId = 'bundle';

export interface EditionPlan {
  id: EditionId;
  name: string;
  tagline: string;
  priceInr: number;
  formatLine: string;
  features: string[];
  cta: string;
}

export function getCompletePlan(lang: AppLang, totalPages: number): EditionPlan {
  if (lang === 'hi') {
    return {
      id: 'bundle',
      name: 'संपूर्ण द्विभाषी ई-बुक (अंग्रेज़ी + हिंदी)',
      tagline: 'दोनों A4 सचित्र PDF, 116 अध्याय, 24 नस्लें, अभ्यास, चेकलिस्ट और कैलकुलेटर — सब एक ही बार में',
      priceInr: 199,
      formatLine: `अंग्रेज़ी ${totalPages} पृष्ठ + हिंदी 45 पृष्ठ · A4 PDF`,
      features: [
        `पूरा अंग्रेज़ी A4 सचित्र PDF (${totalPages} पृष्ठ, 116 क्लिक करने योग्य अध्याय व बुकमार्क)`,
        'संपूर्ण हिंदी देवनागरी A4 सचित्र PDF (45 पृष्ठ, 12 विस्तृत मुख्य अध्याय व तुलना तालिका)',
        'पाँचों आम समस्याओं (भौंकना, पॉटी, लीश, कमांड, काटना/चबाना) का चरणबद्ध समाधान',
        '17 मौलिक संपादकीय फ़ोटोग्राफ़ (हर भाग के लिए अलग चित्र)',
        '24 भारतीय और विदेशी नस्लें (इंडी, राजपलायम, मुधोल हाउंड सहित)',
        '11 प्रिंट करने योग्य A4 चेकलिस्ट + कैलोरी व पेट बिज़नेस कैलकुलेटर',
      ],
      cta: 'अभी खरीदें — ₹199',
    };
  }

  return {
    id: 'bundle',
    name: 'Complete Bilingual Edition (English + Hindi)',
    tagline: 'Both illustrated A4 PDFs, all 116 chapters, guided exercises, 24 breeds, checklists, and calculators in one order.',
    priceInr: 199,
    formatLine: `English ${totalPages} Pages + Hindi 45 Pages · A4 PDF`,
    features: [
      `Complete English A4 Illustrated PDF (${totalPages} pages, 116 clickable chapters & bookmarks)`,
      'Complete Hindi Devanagari A4 Illustrated PDF (45 pages, 12 full flagship chapters & tables)',
      'Step-by-step solutions for barking, indoor potty, leash pulling, commands & chewing',
      '17 unique original editorial photographs (dedicated imagery for every single Part)',
      '24 global & Indian breed profiles (Indian Pariah, Rajapalayam, Mudhol Hound & more)',
      '11 print-ready A4 checklists + WSAVA calorie & pet business calculators',
    ],
    cta: 'Buy Now — ₹199',
  };
}

interface PreviewPage {
  src: string;
  label: string;
  title: string;
  caption: string;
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
  onOpenFrontMatter,
  onSelectEdition,
}: SalesLandingViewProps) {
  const ui = UI_LABELS[lang].cover;
  const isHi = lang === 'hi';
  const plan = getCompletePlan(lang, totalPages);
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [openPartId, setOpenPartId] = useState<number>(2);
  const [zoomedPage, setZoomedPage] = useState<PreviewPage | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const problems = isHi
    ? [
        {
          img: BOOK_IMAGES.problemBarking,
          tag: 'समस्या 01',
          question: 'क्या आपका कुत्ता बार-बार भौंकता है?',
          solutionTitle: 'अध्याय 2.15 · अत्यधिक भौंकने का समाधान',
          solution: 'भौंकने का असली कारण (अलर्ट, बोरियत या डर) पहचानें और “24-घंटे ट्रिगर मैप” व शांत रीडायरेक्शन अभ्यास से घर में शांति लाएँ।',
        },
        {
          img: BOOK_IMAGES.problemPotty,
          tag: 'समस्या 02',
          question: 'क्या पपी घर के अंदर पॉटी कर देता है?',
          solutionTitle: 'अध्याय 2.7 · टॉयलेट व पॉटी ट्रेनिंग',
          solution: 'नींद, खाने और खेलने के बाद का सटीक समय, सही सफ़ाई नियम और “7-डे एलिमिनेशन लॉग” से बिना डाँटे तेज़ी से आदत डालें।',
        },
        {
          img: BOOK_IMAGES.problemLeashPulling,
          tag: 'समस्या 03',
          question: 'क्या वॉक के समय लीश खींचता है?',
          solutionTitle: 'अध्याय 2.5 · लूज़-लीश वॉकिंग',
          solution: 'गले पर झटका या चोक कॉलर नहीं — “100-पेस इनडोर वॉक” और सही रिवॉर्ड टाइमिंग से आरामदायक, ढीली लीश पर सैर सिखाएँ।',
        },
        {
          img: BOOK_IMAGES.problemCommands,
          tag: 'समस्या 04',
          question: 'क्या कमांड्स (Sit, Stay, Come) नहीं मानता?',
          solutionTitle: 'अध्याय 2.2–2.4 · बेसिक कमांड व रिकॉल',
          solution: 'क्लीकर मार्कर, सही ट्रीट टाइमिंग और धीरे-धीरे विचलन बढ़ाने की तकनीक से घर और पार्क दोनों जगह तुरंत जवाब पाना सीखें।',
        },
        {
          img: BOOK_IMAGES.problemChewing,
          tag: 'समस्या 05',
          question: 'क्या काटने और चीज़ें चबाने की आदत है?',
          solutionTitle: 'अध्याय 2.16 · चबाना, खोदना व कूदना',
          solution: 'पपी टीथिंग और बोरियत के लिए सुरक्षित च्यू-विकल्प, “फ़्लोर-लेवल ऑडिट” और शांत हाथों की आदत से फ़र्नीचर और चप्पल बचाएँ।',
        },
      ]
    : [
        {
          img: BOOK_IMAGES.problemBarking,
          tag: 'Problem 01',
          question: 'Does your dog bark constantly?',
          solutionTitle: 'Ch 2.15 · Excessive Barking',
          solution: 'Identify whether it is alert, boredom, or fear barking, then calm hallway triggers step by step with our 24-Hour Bark Trigger Map.',
        },
        {
          img: BOOK_IMAGES.problemPotty,
          tag: 'Problem 02',
          question: 'Puppy having potty accidents indoors?',
          solutionTitle: 'Ch 2.7 · Toilet & Potty Training',
          solution: 'Use predictable timing cues, proper enzymatic cleanup, and the printable 7-Day Elimination Rhythm Log without punishment.',
        },
        {
          img: BOOK_IMAGES.problemLeashPulling,
          tag: 'Problem 03',
          question: 'Pulling hard on the leash during walks?',
          solutionTitle: 'Ch 2.5 · Leash Training',
          solution: 'Skip painful choke or prong collars. Build calm slack-leash habits starting with the 100-Pace Indoor Walk drill.',
        },
        {
          img: BOOK_IMAGES.problemCommands,
          tag: 'Problem 04',
          question: 'Ignoring Sit, Stay, or Come outside?',
          solutionTitle: 'Ch 2.2–2.4 · Rewards, Clicker & Basic Cues',
          solution: 'Learn clean marker timing and distraction layering so your dog listens reliably around park smells and real-life excitement.',
        },
        {
          img: BOOK_IMAGES.problemChewing,
          tag: 'Problem 05',
          question: 'Nipping hands and chewing shoes or furniture?',
          solutionTitle: 'Ch 2.16 · Chewing, Digging & Jumping',
          solution: 'Protect chairs and slippers using humane redirection, safe teething swaps, and our practical Floor-Level Audit checklist.',
        },
      ];

  const actualPages: PreviewPage[] = isHi
    ? [
        { src: './previews/hi-cover.png', label: 'पृष्ठ 1', title: 'मुख्य आवरण पृष्ठ', caption: 'गोल्ड फ़ॉइल बॉर्डर और वास्तविक ब्रांडिंग के साथ तैयार A4 कवर।' },
        { src: './previews/hi-ch11-page.png', label: 'पृष्ठ 8', title: 'अध्याय 1.1 · कुत्तों को समझना', caption: 'साफ़ शीर्षक, संरचित बिंदु और पढ़ने में आसान देवनागरी लेआउट।' },
        { src: './previews/hi-part2-training.png', label: 'पृष्ठ 10', title: 'भाग 2 · संपूर्ण डॉग ट्रेनिंग', caption: 'हर भाग के लिए अलग संपादकीय फ़ोटो और स्पष्ट विषय परिचय।' },
        { src: './previews/hi-ch21-training.png', label: 'पृष्ठ 11', title: 'अध्याय 2.1 · ट्रेनिंग के मूल सिद्धांत', caption: 'सीखने के उद्देश्य, सचित्र प्लेट और आसान देवनागरी पाठ।' },
        { src: './previews/hi-breeds-table.png', label: 'पृष्ठ 43', title: '14 नस्लों की त्वरित तुलना', caption: 'भारतीय व विदेशी नस्लों के वज़न, उम्र और ट्रेनिंग स्तर की तालिका।' },
        { src: './previews/hi-daily-checklist.png', label: 'पृष्ठ 44', title: 'प्रिंट करने योग्य दैनिक चेकलिस्ट', caption: 'घर के फ्रिज या बाइंडर के लिए तैयार साफ़ A4 चेकबॉक्स शीट।' },
      ]
    : [
        { src: './previews/hi-cover.png', label: 'Page 1', title: 'Actual Cover Page (Hindi Ed.)', caption: 'A4 print-ready cover framed with DogsHub India edition styling.' },
        { src: './previews/hi-ch11-page.png', label: 'Page 8', title: 'Chapter 1.1 · Understanding Dogs', caption: 'Structured bullet points, crisp hierarchy, and spacious margins.' },
        { src: './previews/hi-part2-training.png', label: 'Page 10', title: 'Part 2 Opener · Training', caption: 'Dedicated editorial photograph opening every single Part of the book.' },
        { src: './previews/hi-ch21-training.png', label: 'Page 11', title: 'Chapter 2.1 Layout', caption: 'Learning objectives box, framed photograph, and clear readable type.' },
        { src: './previews/hi-breeds-table.png', label: 'Page 43', title: '14-Breed Comparison Table', caption: 'Quick weight, lifespan, grooming, and trainability reference sheet.' },
        { src: './previews/hi-daily-checklist.png', label: 'Page 44', title: 'Printable Daily Checklist', caption: 'Clean A4 checkbox sheet ready to print straight for home routines.' },
      ];

  const topicCards = isHi
    ? [
        { img: BOOK_IMAGES.canineBodyLanguage, title: 'व्यवहार और बॉडी लैंग्वेज', desc: 'कान, आँख और पूँछ के संकेतों को पहले ही पहचानें।' },
        { img: BOOK_IMAGES.vetCare, title: 'स्वास्थ्य व टीकाकरण', desc: 'नियमित जांच, वैक्सीन कैलेंडर और दर्द के शुरुआती लक्षण।' },
        { img: BOOK_IMAGES.nutrition, title: 'संतुलित पोषण और डाइट', desc: 'सही कैलोरी, सुरक्षित भोजन और पानी के नियम।' },
        { img: BOOK_IMAGES.grooming, title: 'ग्रूमिंग और कोट देखभाल', desc: 'ब्रशिंग, नाखून, कान सफ़ाई व बिना तनाव स्नान।' },
        { img: BOOK_IMAGES.firstAidKit, title: 'फ़र्स्ट-एड व आपात तैयारी', desc: 'घर पर फ़र्स्ट-एड बॉक्स और कब तुरंत डॉक्टर को दिखाएँ।' },
        { img: BOOK_IMAGES.rescueDog, title: 'रेस्क्यू व गोद लिए कुत्ते', desc: 'धैर्य, शांत माहौल और भरोसे की नई शुरुआत।' },
        { img: BOOK_IMAGES.seniorBond, title: 'बुज़ुर्ग कुत्तों की देखभाल', desc: 'जोड़ों का आराम, नरम व्यायाम व सम्मानजनक दिनचर्या।' },
        { img: BOOK_IMAGES.careJournal, title: 'प्रिंट करने योग्य लॉग शीट', desc: 'पूरे परिवार के लिए एक जैसा रूटीन और रिकॉर्ड।' },
      ]
    : [
        { img: BOOK_IMAGES.canineBodyLanguage, title: 'Body Language & Signals', desc: 'Read subtle ear, eye, and posture cues before stress escalates.' },
        { img: BOOK_IMAGES.vetCare, title: 'Health & Vaccinations', desc: 'Preventive checkups, shot schedules, and early pain signs.' },
        { img: BOOK_IMAGES.nutrition, title: 'Nutrition & Feeding', desc: 'Portion sizing, safe whole foods, and clean hydration habits.' },
        { img: BOOK_IMAGES.grooming, title: 'Grooming & Coat Care', desc: 'Calm brushing, nails, ears, and stress-free bath routines.' },
        { img: BOOK_IMAGES.firstAidKit, title: 'First-Aid Preparedness', desc: 'Home kit essentials and red-flag signs for urgent vet visits.' },
        { img: BOOK_IMAGES.rescueDog, title: 'Rescue & Adopted Dogs', desc: 'Patient decompression and trust-building for new rescues.' },
        { img: BOOK_IMAGES.seniorBond, title: 'Senior Dog Comfort', desc: 'Joint-friendly mobility, mental games, and dignified care.' },
        { img: BOOK_IMAGES.careJournal, title: 'Printable Care Logs', desc: 'Keep feeding, meds, and potty timing consistent across family.' },
      ];

  const audienceCards = isHi
    ? [
        { img: BOOK_IMAGES.puppy, title: 'पहली बार पपी लाने वाले', desc: 'पॉटी लॉग, टीथिंग में काटना रोकना, नींद और पहले 8 हफ़्तों की पूरी तैयारी।' },
        { img: BOOK_IMAGES.behaviorCalm, title: 'घर के व्यस्त डॉग ओनर्स', desc: 'भौंकना, लीश खींचना और मेहमानों पर कूदना शांत करने की रोज़ाना आदतें।' },
        { img: BOOK_IMAGES.indianBreeds, title: 'भारतीय व रेस्क्यू नस्लें', desc: 'इंडी, राजपलायम, मुधोल हाउंड और भारतीय मौसम के अनुसार देखभाल।' },
        { img: BOOK_IMAGES.dogBusiness, title: 'ट्रेनर व पेट उद्यमी', desc: 'भाग 10 में सेवा मूल्य निर्धारण, ग्राहक विश्वास और नैतिक बिज़नेस मॉडल।' },
      ]
    : [
        { img: BOOK_IMAGES.puppy, title: 'First-Time Puppy Parents', desc: 'Day-one setup, potty schedules, biting swaps, and safe socialization.' },
        { img: BOOK_IMAGES.behaviorCalm, title: 'Everyday Family Owners', desc: 'Calm routines for alert barking, leash pulling, and guest greetings.' },
        { img: BOOK_IMAGES.indianBreeds, title: 'Indian & Rescue Homes', desc: 'Dedicated guidance for Indies, Rajapalayam, Mudhol Hounds & heat care.' },
        { img: BOOK_IMAGES.dogBusiness, title: 'Trainers & Pet Founders', desc: 'Part 10 covers pricing, ethical client trust, and unit economics.' },
      ];

  const roadmapSteps = isHi
    ? [
        { step: 'दिन 1–3', title: 'घर की तैयारी व समय लॉग', desc: 'फ़्लोर-लेवल ऑडिट, सुरक्षित कोना और पॉटी व भौंकने के समय को शांत ढंग से नोट करना।' },
        { step: 'दिन 4–7', title: 'आधारभूत संकेत व ध्यान', desc: 'नाम पर प्रतिक्रिया, सही ट्रीट टाइमिंग और घर के भीतर शांत लीश का अभ्यास।' },
        { step: 'दिन 8–14', title: 'नियमित आदतों में मजबूती', desc: 'हल्के विचलन के बीच Sit, Stay, Come और बाहर आरामदायक वॉक की शुरुआत।' },
        { step: 'निरंतर देखभाल', title: 'स्वास्थ्य, पोषण व भरोसा', desc: 'सप्ताहिक ग्रूमिंग, टीकाकरण रिकॉर्ड, संतुलित डाइट और हर उम्र के अनुसार देखभाल।' },
      ]
    : [
        { step: 'Days 1–3', title: 'Setup & Calm Observation', desc: 'Run the floor-level audit, set up rest zones, and map potty or barking triggers.' },
        { step: 'Days 4–7', title: 'Markers & Focus Drills', desc: 'Build clean reward timing, name response, and the 100-Pace Indoor Walk.' },
        { step: 'Days 8–14', title: 'Real-World Habits', desc: 'Layer mild distractions onto Sit, Stay, Come, and relaxed neighborhood walks.' },
        { step: 'Ongoing', title: 'Lifelong Health & Bond', desc: 'Stay consistent with weekly grooming, balanced diet, vet checks, and senior comfort.' },
      ];

  const howItWorks = isHi
    ? [
        { num: '01', title: '“अभी खरीदें — ₹199” दबाएँ', desc: 'अपना नाम और ईमेल दर्ज करें — कोई अकाउंट बनाने या सब्सक्रिप्शन की झंझट नहीं।' },
        { num: '02', title: 'दोनों PDF तुरंत सामने खुलेंगी', desc: `अंग्रेज़ी (${totalPages} पृष्ठ) और हिंदी (45 पृष्ठ) दोनों PDF के डाउनलोड बटन तुरंत मिल जाएँगे।` },
        { num: '03', title: 'ऑफ़लाइन पढ़ें व प्रिंट करें', desc: 'मोबाइल, टैबलेट या लैपटॉप पर आजीवन रखें और चेकलिस्ट को घर पर कभी भी प्रिंट करें।' },
      ]
    : [
        { num: '01', title: 'Click Buy Now — ₹199', desc: 'Enter your name and email once—no account signup or recurring subscription.' },
        { num: '02', title: 'Instant Download Access', desc: `Both English (${totalPages}p) and Hindi (45p) PDF download buttons unlock right on screen.` },
        { num: '03', title: 'Keep Offline & Print Anytime', desc: 'Read across phone, tablet, or laptop forever and print crisp A4 checklists at home.' },
      ];

  const includedCards = isHi
    ? [
        {
          icon: 'book',
          count: '116',
          title: 'संपूर्ण अध्याय (12 भाग)',
          desc: `अंग्रेज़ी (${totalPages} पृष्ठ) और हिंदी (45 पृष्ठ) — पपी ट्रेनिंग से लेकर स्वास्थ्य, पोषण और पेट बिज़नेस तक।`,
        },
        {
          icon: 'check',
          count: '5+',
          title: 'समस्या-समाधान अभ्यास व रूटीन',
          desc: 'दैनिक स्निफ़-वॉक, 100-पेस लीश ड्रिल, 24-घंटे बार्क मैप, क्रिएट व पॉटी शेड्यूल सीधे अध्याय में।',
        },
        {
          icon: 'list',
          count: '11',
          title: 'प्रिंट करने योग्य A4 चेकलिस्ट',
          desc: 'टीकाकरण लॉग, दैनिक देखभाल शीट, पपी होम-सेटअप और आपातकालीन फ़र्स्ट-एड सूची।',
        },
        {
          icon: 'spark',
          count: 'बोनस',
          title: '24 नस्लें व इंटरैक्टिव कैलकुलेटर',
          desc: 'भारतीय पैरिया, राजपलायम व मुधोल सहित 24 नस्लों की तुलना + कैलोरी व पेट बिज़नेस कैलकुलेटर।',
        },
      ]
    : [
        {
          icon: 'book',
          count: '116',
          title: 'Structured Chapters (12 Parts)',
          desc: `Full English (${totalPages} pages) and Hindi (45 pages) editions from puppy setup to senior care and business.`,
        },
        {
          icon: 'check',
          count: 'Drills',
          title: 'Exercises & Training Routines',
          desc: 'Hands-on session plans including the 100-Pace Indoor Walk, Kitchen Rug Circuit, and 24-Hour Bark Map.',
        },
        {
          icon: 'list',
          count: '11',
          title: 'Printable A4 Checklists',
          desc: 'Ready-to-print potty logs, vaccination records, daily family routines, and emergency prep sheets.',
        },
        {
          icon: 'spark',
          count: 'Bonus',
          title: '24-Breed Atlas & Calculators',
          desc: 'Compare Indian & global breeds side by side plus WSAVA calorie and pet business unit-economics tools.',
        },
      ];

  const copy = isHi
    ? {
        eyebrow: 'अंग्रेज़ी + हिंदी PDF · DogsHub India',
        headline: 'घर पर ही अपने कुत्ते को ट्रेन करें — बेहतर आदतें, आज्ञाकारिता और भरोसा बनाएँ',
        subhead:
          'भौंकना, घर में पॉटी, लीश खींचना, कमांड न मानना और काटना-चबाना — इन सभी आम समस्याओं का शांत, मानवीय और चरणबद्ध समाधान एक ही सचित्र ई-बुक में।',
        primaryCta: 'अभी खरीदें — ₹199',
        secondaryLink: 'अंदर के असली पृष्ठ देखें',
        trustLine: `एकमुश्त ₹199 · कोई सब्सक्रिप्शन नहीं · अंग्रेज़ी (${totalPages}p) + हिंदी (45p) दोनों PDF`,
        problemsEyebrow: 'क्या आप भी इन परेशानियों से जूझ रहे हैं?',
        problemsTitle: 'डॉग ओनर्स की 5 सबसे आम समस्याएँ — और उनके आसान समाधान',
        problemsSub: 'हर समस्या का व्यावहारिक, बिना सजा वाला समाधान सीधे हमारी ई-बुक के अध्यायों में शामिल है।',
        solutionLabel: 'ई-बुक में समाधान',
        mockupEyebrow: 'लैपटॉप, टैबलेट और मोबाइल पर',
        mockupTitle: 'एक ही ई-बुक — आपके हर डिवाइस और प्रिंटर पर बिल्कुल साफ़',
        mockupBody:
          'कहीं भी ऑफ़लाइन पढ़ें या घर के प्रिंटर से सीधे चेकलिस्ट प्रिंट करें। नीचे वास्तविक पुस्तक के पृष्ठ लैपटॉप, टैबलेट और फ़ोन पर दिखाए गए हैं।',
        insideEyebrow: 'असली PDF पृष्ठों के स्क्रीनशॉट',
        insideTitle: 'खरीदने से पहले देखें — अंदर से पुस्तक कैसी दिखती है',
        insideSub: 'किसी भी पृष्ठ पर क्लिक करके बड़ा करके देखें। नीचे पूरी 12-भाग विषय-सूची भी दी गई है।',
        tocHeading: 'सभी 12 भागों की असली विषय-सूची जाँचें',
        includedEyebrow: 'एक ऑर्डर में सब कुछ',
        includedTitle: '₹199 में आपको क्या-क्या मिलता है?',
        pricingEyebrow: 'सीधी और ईमानदार कीमत',
        pricingTitle: 'कोई नकली छूट नहीं — एक साफ़ कीमत ₹199',
        pricingSub: 'अलग-अलग महँगे पैकेज और नकली “₹2,999 → ₹199” दावों के बजाय एक ही पारदर्शी कीमत।',
        priceNote: 'अंतिम एकमुश्त कीमत · कोई मासिक शुल्क नहीं',
        reviewsEyebrow: 'पाठकों की प्रतिक्रिया',
        reviewsTitle: 'ईमानदार समीक्षाएँ — कोई नकली रिव्यू नहीं',
        reviewsBody:
          'हम नकली या पैसे देकर लिखवाए गए 5-स्टार रिव्यू नहीं लगाते। यह हमारा नया प्रकाशित संस्करण है — जैसे ही वास्तविक पाठक अपनी अनुमति के साथ अनुभव और फ़ोटो साझा करेंगे, उन्हें यहाँ नाम सहित दिखाया जाएगा।',
        reviewsCta: 'अपना वास्तविक रिव्यू भेजें',
        faqEyebrow: 'अक्सर पूछे जाने वाले सवाल',
        faqTitle: 'भुगतान, डाउनलोड, भाषा, डिवाइस और रिफ़ंड से जुड़े सवाल',
        faqs: [
          {
            q: 'पेमेंट कैसे होगा और क्या यह सुरक्षित है?',
            a: 'अंतिम कीमत एकमुश्त ₹199 है — कोई सब्सक्रिप्शन या छिपा शुल्क नहीं। भुगतान SuperProfile के सुरक्षित चेकआउट (UPI / कार्ड / नेटबैंकिंग) से होता है और दोनों PDF अनधिकृत डाउनलोड से पूरी तरह सुरक्षित लॉक रहती हैं।',
          },
          {
            q: 'PDF डाउनलोड कैसे और कब मिलेगा?',
            a: `ऑर्डर पुष्टि करते ही दोनों PDF डाउनलोड बटन तुरंत स्क्रीन पर दिखते हैं — अंग्रेज़ी (${totalPages} पृष्ठ, ~15 MB) और हिंदी (45 पृष्ठ, ~14.4 MB)। किसी भी मदद के लिए ${author.email} पर लिखें।`,
          },
          {
            q: 'क्या हिंदी और अंग्रेज़ी दोनों भाषाएँ एक ही ₹199 में मिलती हैं?',
            a: `हाँ। अंग्रेज़ी PDF में सभी 116 पूरे अध्याय (${totalPages} A4 पृष्ठ) हैं और हिंदी PDF में सभी 116 हिंदी शीर्षक, हर भाग का 1 पूरा हिंदी मुख्य अध्याय (12 विस्तृत अध्याय), 14-नस्ल तुलना तालिका और हिंदी दैनिक चेकलिस्ट (45 पृष्ठ) शामिल है।`,
          },
          {
            q: 'क्या यह फ़ोन, टैबलेट और लैपटॉप पर चलेगी?',
            a: 'बिलकुल। दोनों मानक A4 PDF Android, iPhone, iPad, Windows और Mac लैपटॉप पर बिना इंटरनेट के खुलती हैं और घर के प्रिंटर पर साफ़ प्रिंट होती हैं।',
          },
          {
            q: 'रिफ़ंड पॉलिसी क्या है?',
            a: `डिजिटल PDF तुरंत डाउनलोड होने के कारण सामान्य रूप से डाउनलोड के बाद रिफ़ंड नहीं होता। लेकिन यदि कभी डुप्लिकेट पेमेंट, टूटी फ़ाइल या डाउनलोड में दिक्कत आए, तो 7 दिनों में ${author.email} पर ऑर्डर नंबर भेजें — हम तुरंत नई फ़ाइल या उचित रिफ़ंड देंगे।`,
          },
        ],
        finalEyebrow: 'आज से शांत शुरुआत करें',
        finalHeadline: 'भौंकने, पॉटी और खींचने की परेशानी छोड़ें — सही ट्रेनिंग आज शुरू करें',
        finalSub: `अंग्रेज़ी ${totalPages}-पृष्ठ PDF + हिंदी 45-पृष्ठ PDF + 11 चेकलिस्ट — एकमुश्त ₹199।`,
        finalNote: '100% डिजिटल डिलीवरी · ऑफ़लाइन आजीवन उपयोग',
        chaptersWord: 'अध्याय',
        closeLabel: 'बंद करें',
        stickyLabel: 'अंग्रेज़ी + हिंदी PDF',
      }
    : {
        eyebrow: 'English + Hindi PDF · DogsHub India',
        headline: 'Train Your Dog at Home – Build Better Habits, Obedience & Confidence',
        subhead:
          'Stop constant barking, indoor potty accidents, leash pulling, ignored commands, and chewing—using calm, step-by-step force-free routines in one illustrated guide.',
        primaryCta: 'Buy Now — ₹199',
        secondaryLink: 'See Actual Inside Pages',
        trustLine: `One-time ₹199 · No subscriptions · English (${totalPages}p) + Hindi (45p) included`,
        problemsEyebrow: 'Sound Familiar at Home?',
        problemsTitle: '5 Everyday Dog Problems—and How This eBook Solves Them',
        problemsSub: 'Every common frustration below has a dedicated, humane, step-by-step chapter inside the guide.',
        solutionLabel: 'Inside the eBook',
        mockupEyebrow: '3D Multi-Device Preview',
        mockupTitle: 'Read Smoothly on Laptop, Tablet, Mobile—or Print at Home',
        mockupBody:
          'No tiny unreadable scans or hidden apps. Below are actual pages from the real guide displayed across laptop, tablet, and phone.',
        insideEyebrow: 'Actual PDF Page Screenshots',
        insideTitle: 'See Exactly What You Are Buying Before You Order',
        insideSub: 'Click any real page screenshot to zoom in, or browse all 12 real Parts below.',
        tocHeading: 'Explore All 12 Actual Parts Inside',
        includedEyebrow: 'Everything Included',
        includedTitle: 'What You Receive for One Flat ₹199',
        pricingEyebrow: 'Transparent Pricing',
        pricingTitle: 'No Fake Discounts — Just One Honest Price of ₹199',
        pricingSub: 'Instead of inflated strikethrough tags or confusing tiers, both complete editions are priced honestly at ₹199.',
        priceNote: 'One-time price · Zero hidden fees',
        reviewsEyebrow: 'Reader Reviews',
        reviewsTitle: 'Honest Feedback Only — Zero Fake Reviews',
        reviewsBody:
          'We refuse to publish fabricated five-star ratings or stock testimonials. As a newly released edition, verified reader stories and photos will be featured here only with real owners’ permission.',
        reviewsCta: 'Submit Your Review',
        faqEyebrow: 'Frequently Asked Questions',
        faqTitle: 'Payment, PDF Download, Language, Devices & Refunds',
        faqs: [
          {
            q: 'How does payment work, and is it safe?',
            a: 'The final price is a flat one-time ₹199 with zero auto-renewals or hidden fees. Payments go securely through SuperProfile checkout (UPI, Card, or Netbanking), and both PDFs remain strictly protected against unauthorized downloads.',
          },
          {
            q: 'How do I receive the PDF download?',
            a: `Right after confirming, both instant download buttons appear on screen—English (${totalPages} pages, ~15 MB) and Hindi (45 pages, ~14.4 MB). If you ever need help re-downloading, email ${author.email}.`,
          },
          {
            q: 'Do I get both English and Hindi in the same ₹199?',
            a: `Yes. The English PDF includes all 116 complete chapters (${totalPages} A4 pages). The Hindi PDF includes all 116 Hindi chapter titles, 12 full flagship Hindi chapters (one per Part), a 14-breed quick table, and printable Hindi daily checklists (45 pages).`,
          },
          {
            q: 'Which devices are supported?',
            a: 'Standard A4 PDFs work offline on Android phones, iPhones, iPads, Android tablets, Windows PCs, and Macs—and print crisply on any home A4 printer.',
          },
          {
            q: 'What is your refund policy?',
            a: `Because digital PDFs are delivered instantly, completed downloads are generally non-refundable once accessed. However, if you encounter a duplicate payment, corrupted file, or technical issue, email ${author.email} within 7 days with your order reference for a replacement file or refund resolution.`,
          },
        ],
        finalEyebrow: 'Start Building Better Habits Today',
        finalHeadline: 'Turn Daily Frustrations Into Calm, Confident Routines',
        finalSub: `English ${totalPages}-page PDF + Hindi 45-page PDF + 11 checklists — one flat ₹199.`,
        finalNote: '100% digital delivery · Offline access forever',
        chaptersWord: 'chapters',
        closeLabel: 'Close',
        stickyLabel: 'EN + HI A4 PDFs',
      };

  const renderIncludedIcon = (key: string) => {
    switch (key) {
      case 'book':
        return <BookOpen className="h-5 w-5 text-[#8F6D2E]" aria-hidden="true" />;
      case 'check':
        return <CheckSquare className="h-5 w-5 text-[#8F6D2E]" aria-hidden="true" />;
      case 'list':
        return <ClipboardList className="h-5 w-5 text-[#8F6D2E]" aria-hidden="true" />;
      default:
        return <Sparkles className="h-5 w-5 text-[#8F6D2E]" aria-hidden="true" />;
    }
  };

  return (
    <div>
      {/* 1. POWERFUL RESULT-DRIVEN HERO WITH 3D BOOK COVER */}
      <section className="relative overflow-hidden bg-[#0A1529] text-[#FDFBF7]">
        <img
          src={BOOK_IMAGES.salesHero.src}
          alt={BOOK_IMAGES.salesHero.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A1529]/95 via-[#0A1529]/85 to-[#0A1529]/55"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#E6D3A8]">
                {copy.eyebrow}
              </p>

              <h1 className="mt-4 font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-semibold leading-[1.1] text-white [text-wrap:balance]">
                {copy.headline}
              </h1>

              <p className="mt-5 max-w-xl font-serif text-base sm:text-lg leading-[1.68] text-[#F7F3EA]/90">
                {copy.subhead}
              </p>

              {/* Price + Buy Now Action Row */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={SUPERPROFILE_CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#C9A35B] px-7 py-3.5 font-sans text-sm font-semibold text-[#0A1529] transition-colors hover:bg-[#E6D3A8] whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {copy.primaryCta}
                </a>
                <button
                  type="button"
                  onClick={() => scrollToSection('inside-pages')}
                  className="inline-flex items-center gap-1.5 py-3 font-sans text-sm font-medium text-[#E6D3A8] underline underline-offset-4 transition-colors hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copy.secondaryLink}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 space-y-1.5 text-xs font-sans text-[#E6D3A8]/90">
                <p>{copy.trustLine}</p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <button
                    type="button"
                    onClick={onOpenFrontMatter}
                    className="text-[#E6D3A8] hover:text-white underline underline-offset-4 cursor-pointer"
                  >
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
            </div>

            {/* Right: Tactile Seamless 3D Hardcover Book Mockup */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="[perspective:1500px] py-6 px-4">
                <div
                  className="relative w-[248px] sm:w-[288px] aspect-[3/4] transition-transform duration-300 ease-out [transform:rotateY(-20deg)_rotateX(3deg)] hover:[transform:rotateY(-9deg)_rotateX(1deg)] [transform-style:preserve-3d]"
                >
                  {/* Back Hardcover Board */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#07101F] border border-[#050C17]"
                    style={{ transform: 'translateZ(-13px)' }}
                  />
                  {/* Left Hardcover Spine Hinge (watertight along x=0, z=[-13..+13]) */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-[-13px] w-[26px] bg-gradient-to-r from-[#060E1B] via-[#132645] to-[#0A1529] border-y border-[#C9A35B]/35 flex items-center justify-center"
                    style={{ transform: 'rotateY(-90deg)' }}
                  >
                    <div className="h-[82%] w-px bg-[#C9A35B]/35" />
                  </div>
                  {/* Right Cream Paper Page Block (flush between front & back boards) */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-[4px] right-[-11px] w-[22px] border-y border-[#C8BB9F]"
                    style={{
                      transform: 'rotateY(90deg)',
                      backgroundImage:
                        'repeating-linear-gradient(to right, #F7F3EA 0px, #F7F3EA 2px, #DFD5BF 2px, #DFD5BF 3px)',
                    }}
                  />
                  {/* Ground Contact Shadow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-7 left-2 right-2 h-8 rounded-full bg-black/55 blur-xl"
                    style={{ transform: 'translateZ(-20px)' }}
                  />
                  {/* Front Cover Face */}
                  <div
                    className="relative h-full w-full overflow-hidden bg-[#0F1F3A] border border-[#C9A35B]/65 shadow-[0_28px_60px_-14px_rgba(0,0,0,0.75)]"
                    style={{ transform: 'translateZ(13px)' }}
                  >
                    {/* Subtle Physical Cover Binding Crease */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-4 z-30 bg-gradient-to-r from-black/45 via-black/15 to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-3.5 w-px z-30 bg-white/15"
                    />
                    <div className="pointer-events-none absolute inset-2.5 border border-[#C9A35B]/45 z-10" />
                    <img
                      src={BOOK_IMAGES.cover.src}
                      alt={BOOK_IMAGES.cover.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1529] via-[#0A1529]/25 to-[#0A1529]/55" />
                    <div className="absolute inset-0 z-20 flex flex-col justify-between p-6 text-center">
                      <div>
                        <p className="font-sans text-[8.5px] font-semibold tracking-[0.14em] uppercase text-[#E6D3A8]">
                          {isHi ? HINDI_BOOK_META.editionLabel : author.editionLabel}
                        </p>
                        <div className="mx-auto mt-2 h-px w-9 bg-[#C9A35B]/75" />
                      </div>
                      <div>
                        <p className="font-display text-2xl sm:text-[1.75rem] font-semibold leading-[1.08] text-[#FDFBF7]">
                          {isHi ? HINDI_BOOK_META.titleLine1 : 'The Complete'}
                          <br />
                          {isHi ? HINDI_BOOK_META.titleLine2 : 'Dog Mastery Guide'}
                        </p>
                        <p className="mx-auto mt-2 font-serif text-[10.5px] italic leading-relaxed text-[#E6D3A8]">
                          {isHi ? HINDI_BOOK_META.jacketTagline1 : 'Training · Health · Nutrition · Grooming'}
                          <br />
                          {isHi ? HINDI_BOOK_META.jacketTagline2 : 'Behavior · Breeds · Business'}
                        </p>
                        <div className="mx-auto mt-3 h-px w-10 bg-[#C9A35B]/75" />
                        <p className="mt-2 font-sans text-[9.5px] tracking-[0.14em] uppercase text-[#F7F3EA]/90">
                          {author.name}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Factual 4-Column Edition Proof Strip */}
      <section className="border-b border-[#DDD1B8] bg-[#FDFBF7]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4">
          <div className="px-4 py-6 lg:border-r lg:border-[#EDE5D4]">
            <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A] tabular-nums">
              {totalPages}
            </p>
            <p className="mt-1 font-sans text-xs tracking-wide text-[#5B6678]">
              {isHi ? 'अंग्रेज़ी A4 पृष्ठ' : 'English A4 Pages'}
            </p>
          </div>
          <div className="px-4 py-6 lg:border-r lg:border-[#EDE5D4]">
            <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A] tabular-nums">
              45
            </p>
            <p className="mt-1 font-sans text-xs tracking-wide text-[#5B6678]">
              {isHi ? 'हिंदी A4 पृष्ठ साथ में' : 'Hindi A4 Pages Included'}
            </p>
          </div>
          <div className="px-4 py-6 lg:border-r lg:border-[#EDE5D4]">
            <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A] tabular-nums">
              {totalChapters}
            </p>
            <p className="mt-1 font-sans text-xs tracking-wide text-[#5B6678]">{ui.stats.chapters}</p>
          </div>
          <div className="px-4 py-6">
            <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A] tabular-nums">
              ₹199
            </p>
            <p className="mt-1 font-sans text-xs tracking-wide text-[#5B6678]">
              {isHi ? 'एकमुश्त कीमत · दोनों PDF' : 'Flat One-Time · Both PDFs'}
            </p>
          </div>
        </div>
      </section>

      {/* 4. 5 COMMON DOG OWNER PROBLEMS & SOLUTIONS WITH REAL PHOTOGRAPHS */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#8F6D2E]">
            {copy.problemsEyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#0F1F3A] [text-wrap:balance]">
            {copy.problemsTitle}
          </h2>
          <p className="mt-3 font-serif text-base text-[#5B6678]">{copy.problemsSub}</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((item) => (
            <article
              key={item.tag}
              className="flex flex-col border border-[#DDD1B8] bg-[#FDFBF7] overflow-hidden"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EDE5D4]">
                <img
                  src={item.img.src}
                  alt={item.img.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="font-sans text-[11px] font-semibold tracking-wide text-[#8E2F2F] uppercase">
                  {item.tag}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold leading-snug text-[#0F1F3A]">
                  {item.question}
                </h3>
                <div className="mt-4 border-t border-[#EDE5D4] pt-3 flex-1">
                  <p className="font-sans text-[11px] font-semibold text-[#1F5C44] flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{copy.solutionLabel} · {item.solutionTitle}</span>
                  </p>
                  <p className="mt-1.5 font-serif text-sm leading-relaxed text-[#354052]">
                    {item.solution}
                  </p>
                </div>
              </div>
            </article>
          ))}

          {/* 6th Summary Action Tile balancing the 3×2 grid */}
          <div className="flex flex-col justify-between bg-[#0F1F3A] p-7 text-[#FDFBF7] border border-[#0F1F3A]">
            <div>
              <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#E6D3A8]">
                {isHi ? 'बिना डर या सजा के' : 'Force-Free Approach'}
              </p>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold leading-tight text-white">
                {isHi
                  ? 'सभी 5 समस्याओं का एक सुरक्षित, आसान रोडमैप'
                  : 'Every One of These 5 Habits Has a Calm Fix Inside'}
              </h3>
              <p className="mt-3 font-serif text-sm leading-relaxed text-[#E6D3A8]/90">
                {isHi
                  ? 'अंग्रेज़ी 307 पृष्ठ + हिंदी 45 पृष्ठ + प्रिंट करने योग्य अभ्यास लॉग — सब सिर्फ ₹199 में।'
                  : 'English 307-page PDF + Hindi 45-page PDF + printable tracking logs for a flat ₹199.'}
              </p>
            </div>
            <a
              href={SUPERPROFILE_CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-[#C9A35B] px-5 py-3 font-sans text-sm font-semibold text-[#0A1529] transition-colors hover:bg-[#E6D3A8]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {copy.primaryCta}
            </a>
          </div>
        </div>
      </section>

      {/* 2. 3D MULTI-DEVICE MOCKUP (LAPTOP + TABLET + MOBILE WITH REAL PDF PAGES) */}
      <section className="border-y border-[#EDE5D4] bg-white py-16 sm:py-20 overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#8F6D2E]">
              {copy.mockupEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A] [text-wrap:balance]">
              {copy.mockupTitle}
            </h2>
            <p className="mt-3 font-serif text-base text-[#5B6678]">{copy.mockupBody}</p>
          </div>

          {/* Crisp CSS Multi-Device Composition displaying REAL actual PDF screenshots without clipping */}
          <div className="mt-12 relative flex flex-col items-center lg:flex-row lg:items-end lg:justify-center gap-8 lg:gap-4">
            {/* Laptop Mockup (Center) */}
            <div className="w-full max-w-[560px] lg:w-[560px] shrink-0 z-10">
              <div className="rounded-t-xl border-[6px] border-[#1A2234] bg-[#0F1F3A] p-1.5 shadow-[0_32px_70px_-24px_rgba(15,31,58,0.45)]">
                <div className="mx-auto mb-1.5 h-1.5 w-1.5 rounded-full bg-[#3A465C]" aria-hidden="true" />
                <div className="grid grid-cols-2 gap-1.5 bg-[#EAE3D3] p-1.5 aspect-[16/10] overflow-hidden">
                  <img
                    src="./previews/hi-part2-training.png"
                    alt="Actual Part 2 training page inside laptop screen"
                    className="h-full w-full object-contain bg-[#0F1F3A] border border-[#DDD1B8]"
                  />
                  <img
                    src="./previews/hi-ch21-training.png"
                    alt="Actual Chapter 2.1 page inside laptop screen"
                    className="h-full w-full object-contain bg-white border border-[#DDD1B8]"
                  />
                </div>
              </div>
              {/* Laptop Base */}
              <div className="mx-[-12px] sm:mx-[-20px] h-3.5 rounded-b-xl bg-gradient-to-b from-[#CBD2DC] to-[#8E98A8] border-t border-white/60 shadow-lg flex items-center justify-center">
                <div className="h-1 w-16 rounded-full bg-[#7A8596]/60" />
              </div>
            </div>

            {/* Tablet Mockup (Right — clear of laptop text) */}
            <div className="w-[230px] sm:w-[216px] lg:mb-1 z-20 shrink-0 rounded-xl border-[6px] border-[#1C2331] bg-[#1C2331] p-1 shadow-[0_28px_55px_-20px_rgba(15,31,58,0.5)]">
              <div className="overflow-hidden rounded-md bg-[#0F1F3A] aspect-[210/297]">
                <img
                  src="./previews/hi-cover.png"
                  alt="Actual cover page displayed on tablet"
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            {/* Mobile Mockup (Left — uncropped full A4 checklist) */}
            <div className="w-[172px] lg:order-first lg:mb-1 z-20 shrink-0 rounded-[22px] border-[6px] border-[#111827] bg-[#111827] p-1 shadow-[0_24px_45px_-16px_rgba(15,31,58,0.55)]">
              <div className="mx-auto my-1 h-1 w-9 rounded-full bg-[#374151]" aria-hidden="true" />
              <div className="overflow-hidden rounded-[12px] bg-white aspect-[210/310] flex items-center justify-center">
                <img
                  src="./previews/hi-daily-checklist.png"
                  alt="Actual daily checklist displayed on mobile phone"
                  className="h-full w-full object-contain object-center"
                />
              </div>
              <div className="mx-auto my-1 h-1 w-10 rounded-full bg-[#374151]" aria-hidden="true" />
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 font-sans text-xs text-[#354052]">
            <span className="inline-flex items-center gap-1.5">
              <Smartphone className="h-4 w-4 text-[#8F6D2E]" aria-hidden="true" />
              {isHi ? 'Android व iPhone पर ऑफ़लाइन' : 'Android & iPhone Offline'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Printer className="h-4 w-4 text-[#8F6D2E]" aria-hidden="true" />
              {isHi ? 'मानक A4 प्रिंट-रेडी' : 'Standard A4 Print-Ready'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#1F5C44]" aria-hidden="true" />
              {isHi ? 'ऊपर दिख रहे पृष्ठ 100% वास्तविक हैं' : '100% Real PDF Pages Shown Above'}
            </span>
          </div>
        </div>
      </section>

      {/* 3. INSIDE THE eBOOK — ACTUAL REAL PDF PAGE SCREENSHOTS + REAL 12-PART TOC */}
      <section id="inside-pages" className="scroll-mt-20 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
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

        <div className="grid gap-5 grid-cols-2 md:grid-cols-3">
          {actualPages.map((pg) => (
            <button
              key={pg.src}
              type="button"
              onClick={() => setZoomedPage(pg)}
              className="group flex flex-col border border-[#DDD1B8] bg-white p-2 text-left transition-colors hover:border-[#B48A3E] cursor-pointer shadow-sm"
            >
              <div className="aspect-[210/297] w-full overflow-hidden bg-[#F7F3EA] border border-[#EDE5D4]">
                <img
                  src={pg.src}
                  alt={pg.title}
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="pt-2.5 px-1 pb-1">
                <p className="font-sans text-[10px] font-semibold tracking-wide text-[#8F6D2E] uppercase">
                  {pg.label}
                </p>
                <p className="mt-0.5 font-sans text-xs font-semibold text-[#0F1F3A] leading-snug">
                  {pg.title}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Desk Showcase Photo + Real Expandable 12-Part Contents Inspector */}
        <div id="contents-preview" className="mt-16 grid items-start gap-10 lg:grid-cols-12 border-t border-[#DDD1B8] pt-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-[#DDD1B8] bg-[#EDE5D4] aspect-[4/3]">
              <img
                src={BOOK_IMAGES.ebookMockup.src}
                alt={BOOK_IMAGES.ebookMockup.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-3 font-serif text-sm text-[#5B6678]">
              {isHi
                ? 'अंग्रेज़ी संस्करण में सभी 116 पूरे अध्याय (307 पृष्ठ) और हिंदी संस्करण में सभी 116 हिंदी शीर्षक, 12 विस्तृत मुख्य अध्याय व तुलना तालिका (45 पृष्ठ) शामिल हैं।'
                : `The English edition contains all 116 complete chapters (${totalPages} pages), paired with the Hindi edition (45 pages, 12 full flagship chapters, breed table & daily checklist).`}
            </p>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1F3A] mb-4">
              {copy.tocHeading}
            </h3>
            <div className="border-t border-[#DDD1B8]">
              {BOOK_PARTS.map((part) => {
                const isOpen = openPartId === part.id;
                const hiPart = HINDI_PARTS[part.id];
                const partTitle = isHi ? hiPart.title : part.title;
                return (
                  <div key={part.id} className="border-b border-[#DDD1B8]">
                    <button
                      type="button"
                      onClick={() => setOpenPartId(isOpen ? -1 : part.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-3.5 text-left hover:bg-white px-2 transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <span className="font-sans text-[11px] font-semibold tracking-wide text-[#8F6D2E] tabular-nums">
                          {isHi ? `भाग ${part.id}` : `Part ${part.id}`} · {part.chapters.length} {copy.chaptersWord}
                        </span>
                        <p className="font-display text-lg font-semibold text-[#0F1F3A] leading-snug">
                          {partTitle}
                        </p>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#8F6D2E] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <ul className="pb-4 px-2 grid gap-1.5 sm:grid-cols-2 font-sans text-xs text-[#354052]">
                        {part.chapters.map((ch) => (
                          <li key={ch.id} className="flex items-start gap-2 leading-snug">
                            <span className="text-[#8F6D2E] font-medium tabular-nums shrink-0">
                              {ch.chapterNumber}
                            </span>
                            <span>{isHi ? (HINDI_CHAPTER_TITLES[ch.chapterNumber] ?? ch.title) : ch.title}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* NEW: COMPLETE TOPIC GALLERY (BEYOND TRAINING) */}
      <section className="border-t border-[#EDE5D4] bg-[#FDFBF7] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#8F6D2E]">
              {isHi ? 'सिर्फ ट्रेनिंग से कहीं ज़्यादा' : 'Beyond Basic Commands'}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A] [text-wrap:balance]">
              {isHi
                ? 'आपके कुत्ते के पूरे जीवन की देखभाल — एक ही किताब में'
                : 'A Complete Lifelong Manual, Not Just a Short Training Pamphlet'}
            </h2>
            <p className="mt-2.5 font-serif text-base text-[#5B6678]">
              {isHi
                ? 'हर मुख्य विषय के लिए अलग संपादकीय फ़ोटोग्राफ़, नियम और व्यावहारिक सूचियाँ।'
                : 'Every core aspect of dog ownership is illustrated and clearly structured inside the 12 Parts.'}
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {topicCards.map((item) => (
              <article
                key={item.title}
                className="flex flex-col border border-[#DDD1B8] bg-white overflow-hidden"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EDE5D4]">
                  <img
                    src={item.img.src}
                    alt={item.img.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4 flex-1">
                  <h3 className="font-display text-lg font-semibold text-[#0F1F3A] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-serif text-xs sm:text-sm leading-relaxed text-[#5B6678]">
                    {item.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: WHO IS THIS GUIDE FOR? (4 AUDIENCE CARDS) */}
      <section className="border-t border-[#EDE5D4] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#8F6D2E]">
              {isHi ? 'यह ई-बुक किसके लिए है?' : 'Who Is This Guide For?'}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A]">
              {isHi
                ? 'नए पपी पेरेंट्स से लेकर अनुभवी डॉग लवर्स तक'
                : 'Built for Real Homes Across Every Stage of Dog Ownership'}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {audienceCards.map((item) => (
              <div
                key={item.title}
                className="flex flex-col border border-[#DDD1B8] bg-[#FDFBF7] overflow-hidden"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EDE5D4]">
                  <img
                    src={item.img.src}
                    alt={item.img.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1">
                  <h3 className="font-display text-xl font-semibold text-[#0F1F3A] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-serif text-sm leading-relaxed text-[#5B6678]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: REALISTIC 14-DAY ROUTINE ROADMAP */}
      <section className="bg-[#0F1F3A] text-[#FDFBF7] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#E6D3A8]">
              {isHi ? 'ईमानदार उम्मीदें, वास्तविक प्रगति' : 'Realistic Home Progress'}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white">
              {isHi
                ? 'आपके पहले 14 दिनों का आसान रूटीन'
                : 'What Your First 14 Days Look Like at Home'}
            </h2>
            <p className="mt-2.5 font-serif text-sm sm:text-base text-[#E6D3A8]/90">
              {isHi
                ? 'कोई जादुई एक-रात के दावे नहीं — शांत, दोहराए जाने वाले छोटे कदम जो सच में काम करते हैं।'
                : 'No overnight miracle promises—just calm, repeatable daily steps that steadily build lasting habits.'}
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {roadmapSteps.map((item) => (
              <div
                key={item.step}
                className="border border-[#C9A35B]/35 bg-[#15284A]/80 p-6 flex flex-col"
              >
                <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#E6D3A8]">
                  {item.step}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 font-serif text-sm leading-relaxed text-[#F7F3EA]/80 flex-1">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHAT'S INCLUDED CARDS */}
      <section className="border-y border-[#EDE5D4] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#8F6D2E]">
              {copy.includedEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A]">
              {copy.includedTitle}
            </h2>
          </div>

          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {includedCards.map((card) => (
              <div
                key={card.title}
                className="border border-[#DDD1B8] bg-[#FDFBF7] p-6 flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  {renderIncludedIcon(card.icon)}
                  <span className="font-display text-2xl font-semibold text-[#0F1F3A] tabular-nums">
                    {card.count}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#0F1F3A] leading-snug">
                  {card.title}
                </h3>
                <p className="mt-2 font-serif text-sm leading-relaxed text-[#5B6678] flex-1">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW: HOW PURCHASE & DOWNLOAD WORKS (3 SIMPLE STEPS) */}
      <section className="mx-auto max-w-5xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-8">
          <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#8F6D2E]">
            {isHi ? 'सरल प्रक्रिया' : 'Simple 3-Step Order'}
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#0F1F3A]">
            {isHi ? 'ऑर्डर और डाउनलोड कैसे काम करता है?' : 'How You Get Both PDFs in Under a Minute'}
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {howItWorks.map((step) => (
            <div key={step.num} className="border border-[#DDD1B8] bg-white p-6">
              <p className="font-display text-2xl font-semibold text-[#C9A35B] tabular-nums">
                {step.num}
              </p>
              <h3 className="mt-2 font-sans text-sm font-semibold text-[#0F1F3A]">
                {step.title}
              </h3>
              <p className="mt-1.5 font-serif text-sm leading-relaxed text-[#5B6678]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. HONEST SINGLE ₹199 PRICING SECTION (NO FAKE DISCOUNTS) */}
      <section id="buy" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#8F6D2E]">
            {copy.pricingEyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A]">
            {copy.pricingTitle}
          </h2>
          <p className="mt-2.5 font-serif text-sm sm:text-base text-[#5B6678]">{copy.pricingSub}</p>
        </div>

        <div className="grid border border-[#B48A3E] bg-[#FDFBF7] shadow-[0_24px_60px_-32px_rgba(15,31,58,0.28)] lg:grid-cols-12">
          <div className="p-7 sm:p-9 lg:col-span-7 lg:border-r lg:border-[#DDD1B8]">
            <p className="font-sans text-xs font-semibold tracking-[0.12em] uppercase text-[#8F6D2E]">
              {plan.formatLine}
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#0F1F3A]">
              {plan.name}
            </h3>
            <p className="mt-2 font-serif text-sm sm:text-base text-[#5B6678] leading-relaxed">
              {plan.tagline}
            </p>

            <ul className="mt-6 space-y-3 font-sans text-sm text-[#232B3A]">
              {plan.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 leading-snug">
                  <Check className="h-4 w-4 shrink-0 text-[#8F6D2E] mt-0.5" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-center bg-white p-7 sm:p-9 lg:col-span-5 text-center border-t lg:border-t-0 border-[#DDD1B8]">
            <p className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8F6D2E]">
              {copy.priceNote}
            </p>
            <p className="mt-3 font-display text-6xl font-semibold text-[#0F1F3A] tabular-nums leading-none">
              ₹{plan.priceInr}
            </p>
            <p className="mt-3 font-serif text-sm text-[#5B6678]">
              {isHi
                ? 'अंग्रेज़ी (307 पृष्ठ) + हिंदी (45 पृष्ठ) दोनों PDF एक साथ'
                : `English (${totalPages}p) + Hindi (45p) both included`}
            </p>

            <a
              href={SUPERPROFILE_CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 bg-[#0F1F3A] px-6 py-4 font-sans text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[#182D50]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {plan.cta}
            </a>

            <div className="mt-5 flex items-center justify-center gap-2 font-sans text-xs text-[#5B6678]">
              <ShieldCheck className="h-4 w-4 text-[#1F5C44] shrink-0" aria-hidden="true" />
              <span>{isHi ? 'तुरंत डाउनलोड · सुरक्षित रसीद' : 'Instant download · Saved receipt'}</span>
            </div>
            <p className="mt-2 font-sans text-[11px] text-[#5B6678]">
              {isHi ? 'सहायता: ' : 'Support: '}
              <a
                href={`mailto:${author.email}`}
                className="text-[#0F1F3A] underline underline-offset-2 hover:text-[#8F6D2E]"
              >
                {author.email}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* NEW: ABOUT THE PUBLISHER / EDITORIAL PROMISE */}
      <section id="about-publisher" className="mx-auto max-w-5xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid border border-[#DDD1B8] bg-[#FDFBF7] overflow-hidden md:grid-cols-12">
          <div className="md:col-span-5 bg-[#EDE5D4]">
            <img
              src={BOOK_IMAGES.authorStudio.src}
              alt={BOOK_IMAGES.authorStudio.alt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover aspect-[4/3] md:aspect-auto"
            />
          </div>
          <div className="p-7 sm:p-9 md:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-3">
              <span className="h-11 w-11 rounded-full overflow-hidden border border-[#C9A35B]/75 bg-[#0F1F3A] shrink-0 block">
                <img
                  src={BOOK_IMAGES.brandLogo.src}
                  alt={BOOK_IMAGES.brandLogo.alt}
                  className="h-full w-full object-cover scale-[1.42]"
                />
              </span>
              <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#8F6D2E]">
                {isHi ? 'प्रकाशक और दृष्टिकोण' : 'Published by DogsHub India'}
              </p>
            </div>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-[#0F1F3A]">
              {isHi
                ? 'मानवीय, विज्ञान-आधारित और भारतीय घरों के लिए तैयार'
                : 'Humane, Force-Free Guidance Written for Everyday Families'}
            </h2>
            <p className="mt-3 font-serif text-sm sm:text-base leading-relaxed text-[#354052]">
              {isHi
                ? 'DogsHub India का यह संस्करण डराने-धमकाने वाली ट्रेनिंग के बजाय सकारात्मक प्रोत्साहन, नियमित दिनचर्या और भारतीय मौसम व नस्लों को ध्यान में रखकर बनाया गया है। यह एक शैक्षिक मार्गदर्शिका है और किसी भी चिकित्सीय आपात स्थिति में पशु चिकित्सक की सलाह का विकल्प नहीं है।'
                : 'Created by DogsHub India, this guide focuses on reward-based training, realistic daily schedules, and care suited to both global and indigenous Indian breeds. It is an educational handbook and never replaces licensed veterinary advice for medical emergencies.'}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${author.email}`}
                className="inline-flex items-center gap-2 font-sans text-xs font-semibold text-[#0F1F3A] underline underline-offset-4 hover:text-[#8F6D2E]"
              >
                <Mail className="h-4 w-4 text-[#8F6D2E]" aria-hidden="true" />
                {author.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. HONEST TESTIMONIALS SECTION (ZERO FAKE REVIEWS) */}
      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="border border-[#DDD1B8] bg-white p-8 sm:p-10 text-center">
          <MessageSquareQuote className="mx-auto h-7 w-7 text-[#8F6D2E]" aria-hidden="true" />
          <p className="mt-3 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#8F6D2E]">
            {copy.reviewsEyebrow}
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#0F1F3A]">
            {copy.reviewsTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-serif text-sm sm:text-base leading-relaxed text-[#5B6678]">
            {copy.reviewsBody}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${author.email}?subject=Dog%20Mastery%20Guide%20Review`}
              className="inline-flex items-center gap-2 border border-[#0F1F3A] px-5 py-2.5 font-sans text-xs font-semibold text-[#0F1F3A] hover:bg-[#0F1F3A] hover:text-white transition-colors"
            >
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              {copy.reviewsCta}
            </a>
          </div>
        </div>
      </section>

      {/* 8. FAQ ACCORDION (PAYMENT, DOWNLOAD, LANGUAGE, DEVICES, REFUNDS) */}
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

      {/* Closing Photographic Banner */}
      <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden bg-[#0F1F3A] border border-[#233E68] px-6 py-12 sm:px-12 sm:py-14 text-[#FDFBF7]">
          <img
            src={BOOK_IMAGES.seniorBond.src}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-22"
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
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold leading-tight text-white [text-wrap:balance]">
                {copy.finalHeadline}
              </h2>
              <p className="mt-3 font-serif text-sm sm:text-base text-[#E6D3A8]">{copy.finalSub}</p>
              <div className="mt-7 flex flex-wrap items-center justify-center md:justify-start gap-4">
                <a
                  href={SUPERPROFILE_CHECKOUT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#C9A35B] px-7 py-3.5 font-sans text-sm font-semibold text-[#0A1529] transition-colors hover:bg-[#E6D3A8] whitespace-nowrap"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {copy.primaryCta}
                </a>
              </div>
              <p className="mt-4 font-sans text-xs text-[#F7F3EA]/75">{copy.finalNote}</p>
            </div>
            <div className="hidden md:block shrink-0 w-40 overflow-hidden border border-[#C9A35B]/55 shadow-2xl">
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

      {/* 9. STICKY MOBILE BUY NOW BAR (Compact 56px, well within 15% cap) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 border-t border-[#C9A35B]/40 bg-[#0A1529]/95 px-4 backdrop-blur-sm flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-display text-lg font-semibold leading-none text-white tabular-nums">
            ₹199
          </p>
          <p className="mt-0.5 font-sans text-[10px] text-[#E6D3A8] truncate">{copy.stickyLabel}</p>
        </div>
        <a
          href={SUPERPROFILE_CHECKOUT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 bg-[#C9A35B] px-5 py-2 font-sans text-xs font-semibold text-[#0A1529] whitespace-nowrap shrink-0"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          {isHi ? 'अभी खरीदें' : 'Buy Now'}
        </a>
      </div>

      {/* Actual Page Screenshot Lightbox */}
      {zoomedPage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1529]/80 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="page-zoom-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setZoomedPage(null);
          }}
        >
          <div className="w-full max-w-2xl max-h-[92vh] flex flex-col border border-[#DDD1B8] bg-[#FDFBF7] shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between gap-4 bg-[#0F1F3A] px-5 py-3 text-white shrink-0">
              <div>
                <p className="font-sans text-[10px] font-semibold tracking-wide uppercase text-[#E6D3A8]">
                  {zoomedPage.label}
                </p>
                <h3 id="page-zoom-title" className="font-display text-lg font-semibold">
                  {zoomedPage.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setZoomedPage(null)}
                aria-label={copy.closeLabel}
                className="p-1 text-[#E6D3A8] hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-y-auto p-4 bg-[#EDE5D4] flex justify-center">
              <img
                src={zoomedPage.src}
                alt={zoomedPage.title}
                className="max-h-[70vh] w-auto border border-[#DDD1B8] bg-white shadow-lg"
              />
            </div>
            <div className="flex items-center justify-between gap-4 px-5 py-3 bg-white border-t border-[#EDE5D4] shrink-0">
              <p className="font-serif text-xs text-[#5B6678]">{zoomedPage.caption}</p>
              <a
                href={SUPERPROFILE_CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setZoomedPage(null)}
                className="bg-[#0F1F3A] px-4 py-2 font-sans text-xs font-semibold text-white whitespace-nowrap shrink-0"
              >
                {copy.primaryCta}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
