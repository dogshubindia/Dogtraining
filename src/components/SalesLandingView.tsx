import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Download,
  HeartHandshake,
  Printer,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { AuthorProfile } from '../data/types';
import { BOOK_IMAGES } from '../data/images';
import { BOOK_PARTS } from '../data/bookAssembly';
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
      tagline: 'दोनों A4 सचित्र PDF, 116 अध्याय, 24 नस्लें, चेकलिस्ट और कैलकुलेटर — सब कुछ एक ही बार में',
      priceInr: 199,
      formatLine: `अंग्रेज़ी ${totalPages} पृष्ठ + हिंदी 45 पृष्ठ · A4 PDF`,
      features: [
        `पूरा अंग्रेज़ी A4 सचित्र PDF (${totalPages} पृष्ठ, 116 क्लिक करने योग्य अध्याय व बुकमार्क)`,
        'संपूर्ण हिंदी देवनागरी A4 सचित्र PDF (45 पृष्ठ, हर भाग का मुख्य अध्याय व तुलना तालिका)',
        '17 मौलिक संपादकीय फ़ोटोग्राफ़ (हर भाग के लिए अलग उच्च-गुणवत्ता चित्र)',
        '24 भारतीय और विदेशी नस्लों की विस्तृत प्रोफ़ाइल (इंडी, राजपलायम, मुधोल हाउंड सहित)',
        '11 प्रिंट करने योग्य चेकलिस्ट (पॉटी, टीकाकरण, दैनिक देखभाल व फ़र्स्ट-एड)',
        'WSAVA-आधारित कैलोरी व पेट बिज़नेस मुनाफा कैलकुलेटर + आजीवन ऑफ़लाइन उपयोग',
      ],
      cta: 'अभी डाउनलोड करें — ₹199',
    };
  }

  return {
    id: 'bundle',
    name: 'Complete Bilingual Edition (English + Hindi)',
    tagline: 'Both illustrated A4 PDFs, all 116 chapters, 24 breed profiles, checklists, and calculators in one purchase.',
    priceInr: 199,
    formatLine: `English ${totalPages} Pages + Hindi 45 Pages · A4 PDF`,
    features: [
      `Complete English A4 Illustrated PDF (${totalPages} pages, 116 clickable chapters & bookmarks)`,
      'Complete Hindi Devanagari A4 Illustrated PDF (45 pages, 12 full flagship chapters & tables)',
      '17 unique original editorial photographs (dedicated imagery for every single Part)',
      '24 global & Indian breed profiles (Indian Pariah, Rajapalayam, Mudhol Hound & more)',
      '11 print-ready A4 care checklists (potty, vaccines, daily care & emergency kit)',
      'WSAVA-guided calorie & pet business unit-economics calculators with lifetime offline access',
    ],
    cta: 'Get Both PDFs — ₹199',
  };
}

interface GalleryItem {
  img: (typeof BOOK_IMAGES)[string];
  partLabel: string;
  title: string;
  summary: string;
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
  const [openPartId, setOpenPartId] = useState<number>(1);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const galleryItems: GalleryItem[] = isHi
    ? [
        { img: BOOK_IMAGES.canineBodyLanguage, partLabel: 'भाग 1', title: 'कुत्तों की भाषा व मनोविज्ञान', summary: 'कान, आँखों और शरीर के संकेतों से समझें कि आपका कुत्ता कब शांत, उत्सुक या तनाव में है।' },
        { img: BOOK_IMAGES.training, partLabel: 'भाग 2', title: 'सकारात्मक रिवॉर्ड ट्रेनिंग', summary: 'बिना डाँटे या डराए सिट, स्टे, कम, लीश वॉकिंग और विश्वसनीय रिकॉल सिखाने की चरणबद्ध विधि।' },
        { img: BOOK_IMAGES.vetCare, partLabel: 'भाग 3', title: 'टीकाकरण व निवारक स्वास्थ्य', summary: 'टीकाकरण कैलेंडर, परजीवी बचाव, दाँत-कान की देखभाल और दर्द पहचानने के शुरुआती संकेत।' },
        { img: BOOK_IMAGES.nutrition, partLabel: 'भाग 4', title: 'संतुलित आहार व पोषण', summary: 'WSAVA दिशानिर्देशों के अनुसार पपी, वयस्क और सीनियर भोजन, जहरीले खाद्य पदार्थ व पानी की मात्रा।' },
        { img: BOOK_IMAGES.grooming, partLabel: 'भाग 5', title: 'तनाव-मुक्त ग्रूमिंग रूटीन', summary: 'कोट के अनुसार ब्रशिंग, नहलाना, नाखून काटना, पंजों की सुरक्षा और मौसमी देखभाल।' },
        { img: BOOK_IMAGES.puppy, partLabel: 'भाग 6', title: 'पपी के पहले 30 दिन', summary: 'घर की सुरक्षा, सामाजिकरण समयरेखा, नींद की दिनचर्या और किशोर उम्र की चुनौतियाँ।' },
        { img: BOOK_IMAGES.indianBreeds, partLabel: 'भाग 7', title: 'भारतीय व विदेशी नस्लें', summary: 'इंडियन पैरिया (इंडी), राजपलायम, मुधोल हाउंड और 21 अन्य लोकप्रिय नस्लों की ईमानदार तुलना।' },
        { img: BOOK_IMAGES.behaviorCalm, partLabel: 'भाग 8', title: 'शांत व्यवहार व समस्या समाधान', summary: 'अधिक भौंकना, चबाना, कूदना, अकेले रहने का डर और घर में शांत आराम करने का अभ्यास।' },
        { img: BOOK_IMAGES.rescueDog, partLabel: 'भाग 9', title: 'डॉग स्पोर्ट्स व गतिविधियाँ', summary: 'एजिलिटी, नोज़ वर्क, मानसिक खेल और इनडोर-आउटडोर अभ्यास से शांत और संतुष्ट डॉग।' },
        { img: BOOK_IMAGES.dogBusiness, partLabel: 'भाग 10', title: 'सफल व नैतिक डॉग बिज़नेस', summary: 'ट्रेनिंग, बोर्डिंग व ग्रूमिंग सेवा शुरू करने, कीमत तय करने और AWBI/FSSAI नियमों की दिशा।' },
        { img: BOOK_IMAGES.firstAidKit, partLabel: 'भाग 11', title: 'व्यावहारिक केस स्टडी व उदाहरण', summary: 'पपी ट्रेनिंग, व्यवहार सुधार, स्वास्थ्य, वज़न और बिज़नेस से जुड़े स्पष्ट शैक्षिक परिदृश्य।' },
        { img: BOOK_IMAGES.careJournal, partLabel: 'भाग 12', title: 'प्रिंट करने योग्य चेकलिस्ट', summary: 'पॉटी लॉग, वैक्सीन रिकॉर्ड और दैनिक देखभाल शीट जिन्हें प्रिंट करके पूरे परिवार के साथ साझा करें।' },
      ]
    : [
        { img: BOOK_IMAGES.canineBodyLanguage, partLabel: 'Part 1', title: 'Body Language & Psychology', summary: 'Read subtle ear posture, eye softness, and calming signals before stress escalates.' },
        { img: BOOK_IMAGES.training, partLabel: 'Part 2', title: 'Reward-Based Training', summary: 'Clear force-free protocols for Sit, Stay, Recall, loose-leash walking, and house training.' },
        { img: BOOK_IMAGES.vetCare, partLabel: 'Part 3', title: 'Preventive Veterinary Care', summary: 'Vaccination timelines, parasite prevention, dental/ear care, and early signs of pain.' },
        { img: BOOK_IMAGES.nutrition, partLabel: 'Part 4', title: 'Clinical Nutrition & Diet', summary: 'WSAVA-informed feeding, hydration math, toxic food lists, and safe treat limits.' },
        { img: BOOK_IMAGES.grooming, partLabel: 'Part 5', title: 'Cooperative Grooming', summary: 'Coat-matched brushing, nail trims, paw protection, and stress-free bathing routines.' },
        { img: BOOK_IMAGES.puppy, partLabel: 'Part 6', title: 'Puppyhood: First 30 Days', summary: 'Home setup, socialization windows, sleep schedules, and smooth adolescent transitions.' },
        { img: BOOK_IMAGES.indianBreeds, partLabel: 'Part 7', title: 'Global & Indian Breed Atlas', summary: 'Honest profiles for Indian Pariah, Rajapalayam, Mudhol Hound, and 21 global breeds.' },
        { img: BOOK_IMAGES.behaviorCalm, partLabel: 'Part 8', title: 'Calm Behavior & Solutions', summary: 'Practical fixes for barking, chewing, jumping, separation anxiety, and indoor settling.' },
        { img: BOOK_IMAGES.rescueDog, partLabel: 'Part 9', title: 'Dog Sports & Activities', summary: 'Agility, nose work, tracking, and calm enrichment games for mental fulfillment.' },
        { img: BOOK_IMAGES.dogBusiness, partLabel: 'Part 10', title: 'Ethical Dog Business Guide', summary: 'Training, boarding, and grooming operations, pricing logic, and Indian compliance notes.' },
        { img: BOOK_IMAGES.firstAidKit, partLabel: 'Part 11', title: 'Practical Case Studies', summary: 'Realistic educational scenarios spanning puppy care, behavior, weight plans, and business.' },
        { img: BOOK_IMAGES.careJournal, partLabel: 'Part 12', title: 'Printable Checklists & Logs', summary: 'Clean A4 logs for potty training, vaccinations, meals, and daily family routines.' },
      ];

  const copy = isHi
    ? {
        eyebrow: 'अंग्रेज़ी + हिंदी · एकमुश्त ₹199 · तुरंत PDF डाउनलोड',
        headline: 'एक शांत, स्वस्थ और समझदार कुत्ता पालने की संपूर्ण गाइड',
        subhead:
          'पपी ट्रेनिंग, व्यवहार सुधार, टीकाकरण, संतुलित आहार, 24 भारतीय व विदेशी नस्लें और पेट बिज़नेस — बिना सजा या भ्रम के, सरल व विज्ञान-आधारित भाषा में।',
        primaryCta: 'पूरी ई-बुक लें — ₹199',
        secondaryLink: 'अंदर की विषय-सूची देखें',
        trustNote: 'एक बार भुगतान ₹199 · कोई सब्सक्रिप्शन नहीं · दोनों A4 PDF तुरंत उपलब्ध',
        standardsTitle: 'पाठक इस गाइड पर भरोसा क्यों करते हैं?',
        standardsSub: 'कोई नकली रिव्यू या बढ़ा-चढ़ाकर किए दावे नहीं — सीधे पुस्तक के अंदर का ठोस और ईमानदार मानक।',
        standards: [
          {
            icon: 'shield',
            title: 'पूर्णतः मानवीय व सुरक्षित तरीके',
            desc: 'प्रोंग, चोक या शॉक कॉलर का स्पष्ट विरोध। हर अभ्यास सकारात्मक सुदृढ़ीकरण और विश्वास पर आधारित है।',
          },
          {
            icon: 'book',
            title: 'WSAVA व AAHA संदर्भों से प्रेरित',
            desc: 'टीकाकरण, कैलोरी गणना और निवारक स्वास्थ्य संबंधी जानकारी ज़िम्मेदार पशु चिकित्सा मानकों के अनुरूप।',
          },
          {
            icon: 'heart',
            title: 'भारतीय घरों व नस्लों के लिए उपयुक्त',
            desc: 'गर्मी से बचाव, अपार्टमेंट रूटीन, इंडी/राजपलायम/मुधोल नस्लें और AWBI/FSSAI नियमों का स्पष्ट परिचय।',
          },
          {
            icon: 'spark',
            title: 'स्पष्ट व पारदर्शी अस्वीकरण',
            desc: 'हम झूठे दावे नहीं करते — पुस्तक में साफ़ बताया गया है कि कब तुरंत पशु चिकित्सक से संपर्क करना है।',
          },
        ],
        contentsEyebrow: 'खरीदने से पहले पूरा ढाँचा देखें',
        contentsTitle: 'अंदर क्या-क्या मिलेगा? (सभी 12 वास्तविक भाग)',
        contentsSub: 'नीचे किसी भी भाग पर क्लिक करके उसके असली अध्यायों की सूची जाँचें।',
        galleryEyebrow: '12 अलग-अलग विषय · मौलिक सचित्र प्लेटें',
        galleryTitle: 'हर भाग की अपनी अलग और वास्तविक फ़ोटोग्राफ़ी',
        gallerySub: 'पपी से लेकर फ़र्स्ट-एड और सीनियर केयर तक — किसी भी फ़ोटो पर क्लिक करके विवरण पढ़ें।',
        studioEyebrow: 'पारदर्शिता व कीमत',
        studioTitle: 'अंग्रेज़ी और हिंदी दोनों PDF सिर्फ ₹199 में क्यों?',
        studioBody:
          'हर नए डॉग पेरेंट के पास सटीक, सुरक्षित और बिना डराने वाली जानकारी पहुँचनी चाहिए — इसीलिए हमने अलग-अलग महँगे पैकेज हटाकर एक ही सीधी, पारदर्शी कीमत ₹199 रखी है। न कोई सब्सक्रिप्शन, न बाद में कोई छुपा शुल्क।',
        studioFacts: [
          { label: 'अंग्रेज़ी PDF', value: `${totalPages} पृष्ठ · ~14.9 MB A4` },
          { label: 'हिंदी PDF', value: '45 पृष्ठ · ~14.4 MB A4' },
          { label: 'प्रमुख फ़ोटो', value: '17 मौलिक संपादकीय चित्र' },
          { label: 'उपयोग', value: 'फ़ोन, टैबलेट, लैपटॉप व प्रिंट' },
        ],
        offerEyebrow: 'एक ही सीधी कीमत',
        offerTitle: 'अंग्रेज़ी + हिंदी दोनों संस्करण एक साथ',
        offerBadge: 'एकमुश्त भुगतान · कोई छुपा शुल्क नहीं',
        offerGuarantee: 'मानक A4 पोर्ट्रेट फ़ॉर्मेट · इंटरनेट के बिना आजीवन ऑफ़लाइन पढ़ें',
        faqEyebrow: 'ईमानदार जवाब',
        faqTitle: 'खरीदने से पहले आम सवाल',
        faqs: [
          {
            q: 'कीमत सिर्फ ₹199 क्यों रखी गई है? क्या इसमें पूरा कंटेंट मिलेगा?',
            a: `हाँ। डिजिटल PDF होने से प्रिंटिंग और कूरियर का खर्च नहीं लगता। इसी वजह से हम दोनों संपूर्ण संस्करण — अंग्रेज़ी (${totalPages} पृष्ठ, 116 पूरे अध्याय) और हिंदी (45 पृष्ठ, 12 विस्तृत मुख्य अध्याय + तुलना तालिका + चेकलिस्ट) — एक ही किफ़ायती कीमत ₹199 में दे रहे हैं।`,
          },
          {
            q: 'क्या मुझे अंग्रेज़ी और हिंदी दोनों फाइलें मिलेंगी?',
            a: 'जी हाँ। इस एक ₹199 के ऑर्डर में दोनों PDF डाउनलोड लिंक एक साथ अनलॉक होते हैं, ताकि आप और आपका परिवार अपनी पसंद की भाषा में पढ़ सकें।',
          },
          {
            q: 'क्या ये PDF फ़ोन पर खुलती हैं और प्रिंट की जा सकती हैं?',
            a: 'बिलकुल। दोनों फ़ाइलें मानक A4 साइज़ में बनी हैं — मोबाइल व टैबलेट में ज़ूम करने पर भी अक्षर साफ़ दिखते हैं और चेकलिस्ट सीधे घर के प्रिंटर से प्रिंट की जा सकती हैं।',
          },
          {
            q: 'क्या यह किसी पशु चिकित्सक की सलाह का विकल्प है?',
            a: 'नहीं। यह एक शैक्षिक संदर्भ पुस्तक है। किसी भी बीमारी, चोट, दवा या अचानक व्यवहार बदलाव के लिए हमेशा लाइसेंसशुदा पशु चिकित्सक से तुरंत परामर्श लें।',
          },
          {
            q: 'अध्याय की भाषा और फ़ोटो कैसी हैं?',
            a: 'ऊपर दिए गए 12 वास्तविक भागों के फ़ोटो और अध्याय सूची सीधे हमारी PDF से लिए गए हैं। हिंदी में सरल देवनागरी और स्पष्ट अंग्रेज़ी तकनीकी शब्द साथ में दिए गए हैं।',
          },
        ],
        finalEyebrow: 'सीधी और पारदर्शी शुरुआत',
        finalHeadline: 'सही जानकारी से अपने डॉग का जीवन सुरक्षित और खुशहाल बनाएँ',
        finalSub: 'अंग्रेज़ी 307-पृष्ठ PDF + हिंदी 45-पृष्ठ PDF + 11 प्रिंट चेकलिस्ट — सब सिर्फ ₹199 में।',
        finalCta: 'दोनों PDF पाएं — ₹199',
        finalNote: 'एक बार भुगतान · आजीवन ऑफ़लाइन उपयोग · कोई मासिक शुल्क नहीं',
        lightboxCta: '₹199 में पूरी गाइड लें',
        chaptersWord: 'अध्याय',
        closeLabel: 'बंद करें',
      }
    : {
        eyebrow: 'English + Hindi · One Flat Price ₹199 · Instant PDF',
        headline: 'Raise a Calm, Healthy, Well-Trained Dog With Real Guidance',
        subhead:
          'Puppy training, behavior solutions, vaccination schedules, WSAVA-guided nutrition, 24 global & Indian breeds, and pet business essentials—organized in one honest, illustrated manual.',
        primaryCta: 'Get Complete Ebook — ₹199',
        secondaryLink: 'Inspect Full Contents',
        trustNote: 'One-time ₹199 · No subscriptions · Both A4 PDFs included instantly',
        standardsTitle: 'Why Dog Owners Trust This Guide',
        standardsSub: 'No inflated reviews, countdown timers, or mystery claims—just transparent editorial standards you can inspect before ordering.',
        standards: [
          {
            icon: 'shield',
            title: '100% Humane, Force-Free Training',
            desc: 'Clear opposition to prong, choke, and shock collars. Every protocol relies on clear timing and reward-based learning.',
          },
          {
            icon: 'book',
            title: 'WSAVA & AAHA-Informed Care',
            desc: 'Calorie math, feeding safety, and vaccination schedules align with respected preventive veterinary guidance.',
          },
          {
            icon: 'heart',
            title: 'Built for Indian & Global Homes',
            desc: 'Dedicated profiles for Indian Pariah, Rajapalayam, and Mudhol Hound alongside heat safety and AWBI/FSSAI orientation.',
          },
          {
            icon: 'spark',
            title: 'Honest Medical Boundaries',
            desc: 'Plain-language educational disclaimers make clear when home observation stops and a licensed vet visit begins.',
          },
        ],
        contentsEyebrow: 'Inspect Before You Buy',
        contentsTitle: 'Exactly What Is Inside All 12 Parts',
        contentsSub: 'Expand any Part below to read the actual chapter titles included in the PDF.',
        galleryEyebrow: '12 Distinct Topics · Original Editorial Plates',
        galleryTitle: 'Dedicated Photography for Every Single Part',
        gallerySub: 'From puppy socialization to home first-aid kits—click any plate to read its topic summary.',
        studioEyebrow: 'Honest Pricing & Transparency',
        studioTitle: 'Why Both Complete PDFs Are Just ₹199',
        studioBody:
          'Practical, safe dog care shouldn’t be locked behind confusing tiers or expensive courses. Because digital PDFs carry zero printing or shipping overhead, we replaced multiple plans with one flat ₹199 price covering both English and Hindi editions.',
        studioFacts: [
          { label: 'English PDF', value: `${totalPages} Pages · ~14.9 MB A4` },
          { label: 'Hindi PDF', value: '45 Pages · ~14.4 MB A4' },
          { label: 'Photography', value: '17 Original Editorial Plates' },
          { label: 'Format', value: 'Offline Phone, Tablet & Print' },
        ],
        offerEyebrow: 'One Simple Price',
        offerTitle: 'Both Complete Editions Together',
        offerBadge: 'One-time purchase · Zero hidden fees',
        offerGuarantee: 'Standard A4 portrait layout · Keep offline forever on your own devices',
        faqEyebrow: 'Straight Answers',
        faqTitle: 'Questions Before You Order',
        faqs: [
          {
            q: 'Why is the price only ₹199? Is anything left out?',
            a: `Nothing is stripped down. Digital publishing removes printing and courier costs, so one ₹199 order gives you both the complete English edition (${totalPages} A4 pages, 116 chapters) and the Hindi edition (45 A4 pages, 12 full flagship chapters, breed table, and daily checklist).`,
          },
          {
            q: 'Do I really get both English and Hindi PDFs?',
            a: 'Yes. Both files unlock together in a single checkout so every member of your household can read in the language they prefer.',
          },
          {
            q: 'Can I open these offline on my phone or print them at home?',
            a: 'Yes. Both PDFs are typeset in clean A4 portrait pages with embedded fonts and crisp margins—easy to read offline on mobile/tablet and ready to print checklists for your fridge or binder.',
          },
          {
            q: 'Does this replace a veterinarian?',
            a: 'No. This guide is strictly educational. Always consult a licensed veterinarian immediately for illness, injury, prescriptions, or sudden behavior changes.',
          },
          {
            q: 'Are the chapter titles and images above real?',
            a: 'Yes—every Part title, chapter listing, and editorial photograph shown on this page comes straight from the actual PDF files you receive.',
          },
        ],
        finalEyebrow: 'Simple & Straightforward',
        finalHeadline: 'Give Your Dog Calmer Training, Better Food & Safer Daily Care',
        finalSub: `English ${totalPages}-page PDF + Hindi 45-page PDF + 11 printable checklists — one flat price of ₹199.`,
        finalCta: 'Get Both PDFs — ₹199',
        finalNote: 'One-time digital purchase · Offline forever · No recurring charges',
        lightboxCta: 'Get Full Guide — ₹199',
        chaptersWord: 'chapters',
        closeLabel: 'Close',
      };

  const renderStandardIcon = (key: string) => {
    switch (key) {
      case 'shield':
        return <ShieldCheck className="h-5 w-5 text-[#8F6D2E]" aria-hidden="true" />;
      case 'book':
        return <BookOpen className="h-5 w-5 text-[#8F6D2E]" aria-hidden="true" />;
      case 'heart':
        return <HeartHandshake className="h-5 w-5 text-[#8F6D2E]" aria-hidden="true" />;
      default:
        return <Sparkles className="h-5 w-5 text-[#8F6D2E]" aria-hidden="true" />;
    }
  };

  return (
    <div>
      {/* Band 1: Full-Bleed Lifestyle Hero with Hardcover Jacket */}
      <section className="relative overflow-hidden bg-[#0A1529] text-[#FDFBF7]">
        <img
          src={BOOK_IMAGES.salesHero.src}
          alt={BOOK_IMAGES.salesHero.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A1529]/95 via-[#0A1529]/82 to-[#0A1529]/45"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#E6D3A8]">
                {copy.eyebrow}
              </p>

              <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.09] text-white [text-wrap:balance]">
                {copy.headline}
              </h1>

              <p className="mt-5 max-w-xl font-serif text-base sm:text-lg leading-[1.68] text-[#F7F3EA]/90">
                {copy.subhead}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection('buy')}
                  className="inline-flex items-center gap-2 bg-[#C9A35B] px-7 py-3.5 font-sans text-sm font-semibold text-[#0A1529] transition-colors hover:bg-[#E6D3A8] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {copy.primaryCta}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('contents-preview')}
                  className="inline-flex items-center gap-1.5 py-3 font-sans text-sm font-medium text-[#E6D3A8] underline underline-offset-4 transition-colors hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copy.secondaryLink}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-sans text-[#E6D3A8]/90">
                <span>{copy.trustNote}</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <button
                  type="button"
                  onClick={onOpenFrontMatter}
                  className="text-[#E6D3A8] hover:text-white underline-offset-4 hover:underline cursor-pointer"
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

      {/* Band 2: Real Verifiable Book Facts Strip */}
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
              {isHi ? 'हिंदी A4 पृष्ठ (साथ में)' : 'Hindi A4 Pages Included'}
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
              {totalBreeds}
            </p>
            <p className="mt-1 font-sans text-xs tracking-wide text-[#5B6678]">{ui.stats.breeds}</p>
          </div>
        </div>
      </section>

      {/* Band 3: Editorial Trust & Publishing Standards */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A] [text-wrap:balance]">
            {copy.standardsTitle}
          </h2>
          <p className="mt-2.5 font-serif text-base leading-relaxed text-[#5B6678]">{copy.standardsSub}</p>
        </div>

        <div className="mt-9 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#DDD1B8] pt-8">
          {copy.standards.map((item) => (
            <div key={item.title} className="flex flex-col">
              <div className="mb-3">{renderStandardIcon(item.icon)}</div>
              <h3 className="font-display text-xl font-semibold leading-snug text-[#0F1F3A]">
                {item.title}
              </h3>
              <p className="mt-2 font-serif text-sm leading-relaxed text-[#5B6678]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Band 4: Device Mockup + Real Interactive 12-Part Contents Inspector */}
      <section id="contents-preview" className="scroll-mt-20 border-y border-[#EDE5D4] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            {/* Left: Sticky Mockup + File Specs */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#8F6D2E]">
                {copy.contentsEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#0F1F3A]">
                {copy.contentsTitle}
              </h2>
              <p className="mt-3 font-serif text-sm sm:text-base leading-relaxed text-[#5B6678]">
                {copy.contentsSub}
              </p>

              <div className="mt-6 overflow-hidden border border-[#DDD1B8] bg-[#EDE5D4] aspect-[4/3]">
                <img
                  src={BOOK_IMAGES.ebookMockup.src}
                  alt={BOOK_IMAGES.ebookMockup.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-sans text-[#354052]">
                <span className="inline-flex items-center gap-1.5">
                  <Smartphone className="h-3.5 w-3.5 text-[#8F6D2E]" aria-hidden="true" />
                  {isHi ? 'ऑफ़लाइन मोबाइल व टैबलेट' : 'Offline Phone & Tablet'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Printer className="h-3.5 w-3.5 text-[#8F6D2E]" aria-hidden="true" />
                  {isHi ? 'मानक A4 प्रिंट-रेडी' : 'A4 Print-Ready'}
                </span>
              </div>
            </div>

            {/* Right: Real Expandable 12-Part Table of Contents */}
            <div className="lg:col-span-7 border-t border-[#DDD1B8]">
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
                      className="flex w-full items-center justify-between gap-4 py-4 text-left hover:bg-[#FDFBF7] px-2 transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <span className="font-sans text-[11px] font-semibold tracking-wide text-[#8F6D2E] tabular-nums">
                          {isHi ? `भाग ${part.id}` : `Part ${part.id}`} · {part.chapters.length} {copy.chaptersWord}
                        </span>
                        <p className="mt-0.5 font-display text-lg sm:text-xl font-semibold text-[#0F1F3A] leading-snug">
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
                      <ul className="pb-4 px-2 grid gap-1.5 sm:grid-cols-2 font-sans text-xs sm:text-[13px] text-[#354052]">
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

      {/* Band 5: 12-Photo Unique Editorial Visual Tour */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-9">
          <div className="max-w-2xl">
            <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#8F6D2E]">
              {copy.galleryEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A]">
              {copy.galleryTitle}
            </h2>
          </div>
          <span className="font-sans text-xs text-[#5B6678]">{copy.gallerySub}</span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {galleryItems.map((item) => (
            <button
              key={item.partLabel}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group border border-[#E5DCC9] bg-[#FDFBF7] text-left transition-colors hover:border-[#B48A3E] cursor-pointer flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EDE5D4]">
                <img
                  src={item.img.src}
                  alt={item.img.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4 flex-1">
                <p className="font-sans text-[11px] font-medium text-[#8F6D2E]">{item.partLabel}</p>
                <p className="mt-1 font-display text-lg font-semibold leading-snug text-[#0F1F3A]">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Band 6: Editorial Studio Transparency ("Why Only ₹199?") */}
      <section className="border-y border-[#EDE5D4] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-[#DDD1B8] bg-[#EDE5D4] aspect-[4/3]">
                <img
                  src={BOOK_IMAGES.authorStudio.src}
                  alt={BOOK_IMAGES.authorStudio.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 lg:pl-4">
              <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#8F6D2E]">
                {copy.studioEyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold leading-[1.15] text-[#0F1F3A]">
                {copy.studioTitle}
              </h2>
              <p className="mt-4 font-serif text-base leading-[1.72] text-[#354052]">{copy.studioBody}</p>

              <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#EDE5D4] pt-6">
                {copy.studioFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-sans text-[11px] font-medium uppercase tracking-wide text-[#5B6678]">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 font-sans text-sm font-semibold text-[#0F1F3A] tabular-nums">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Band 7: Single Flat ₹199 Complete Offer Module */}
      <section id="buy" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#8F6D2E]">
            {copy.offerEyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#0F1F3A]">
            {copy.offerTitle}
          </h2>
        </div>

        <div className="grid border border-[#B48A3E] bg-[#FDFBF7] shadow-[0_24px_60px_-32px_rgba(15,31,58,0.28)] lg:grid-cols-12">
          {/* Left: Included Deliverables */}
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

          {/* Right: Single Price & Checkout CTA */}
          <div className="flex flex-col justify-center bg-white p-7 sm:p-9 lg:col-span-5 text-center border-t lg:border-t-0 border-[#DDD1B8]">
            <p className="font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8F6D2E]">
              {copy.offerBadge}
            </p>
            <p className="mt-3 font-display text-6xl font-semibold text-[#0F1F3A] tabular-nums leading-none">
              ₹{plan.priceInr}
            </p>
            <p className="mt-3 font-serif text-sm text-[#5B6678]">
              {copy.offerGuarantee}
            </p>

            <button
              type="button"
              onClick={() => onSelectEdition(plan)}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 bg-[#0F1F3A] px-6 py-4 font-sans text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[#182D50] cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {plan.cta}
            </button>

            <div className="mt-5 flex items-center justify-center gap-2 font-sans text-xs text-[#5B6678]">
              <ShieldCheck className="h-4 w-4 text-[#1F5C44] shrink-0" aria-hidden="true" />
              <span>{isHi ? 'तुरंत डिजिटल डिलीवरी · सुरक्षित रसीद' : 'Instant digital delivery · Saved receipt'}</span>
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

      {/* Band 8: Honest FAQ Accordion */}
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

      {/* Band 9: Closing Photographic Conversion Banner (No Free Preview Button) */}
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
                <button
                  type="button"
                  onClick={() => onSelectEdition(plan)}
                  className="inline-flex items-center gap-2 bg-[#C9A35B] px-7 py-3.5 font-sans text-sm font-semibold text-[#0A1529] transition-colors hover:bg-[#E6D3A8] whitespace-nowrap cursor-pointer"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {copy.finalCta}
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

      {/* Clean Editorial Photo Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1529]/75 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxItem(null);
          }}
        >
          <div className="w-full max-w-xl border border-[#DDD1B8] bg-[#FDFBF7] shadow-2xl overflow-hidden">
            <div className="relative aspect-[4/3] bg-[#EDE5D4]">
              <img
                src={lightboxItem.img.src}
                alt={lightboxItem.img.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label={copy.closeLabel}
                className="absolute top-3 right-3 bg-[#0A1529]/80 p-2 text-white hover:bg-[#0A1529] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="p-6">
              <p className="font-sans text-xs font-semibold tracking-wide text-[#8F6D2E]">
                {lightboxItem.partLabel}
              </p>
              <h3 id="gallery-lightbox-title" className="mt-1 font-display text-2xl font-semibold text-[#0F1F3A]">
                {lightboxItem.title}
              </h3>
              <p className="mt-2 font-serif text-sm leading-relaxed text-[#354052]">
                {lightboxItem.summary}
              </p>
              <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#EDE5D4] pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setLightboxItem(null);
                    scrollToSection('buy');
                  }}
                  className="bg-[#0F1F3A] px-5 py-2.5 font-sans text-xs font-semibold text-[#FDFBF7] hover:bg-[#182D50] cursor-pointer"
                >
                  {copy.lightboxCta}
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  className="font-sans text-xs font-medium text-[#5B6678] hover:text-[#0F1F3A] cursor-pointer"
                >
                  {copy.closeLabel}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
