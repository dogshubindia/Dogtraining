import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AuthorProfile } from '../data/types';
import { AppLang } from '../data/hindiI18n';

export type LegalDocType = 'contact' | 'privacy' | 'terms' | 'refund';

interface LegalModalProps {
  docType: LegalDocType | null;
  lang: AppLang;
  author: AuthorProfile;
  onClose: () => void;
}

export function LegalModal({ docType, lang, author, onClose }: LegalModalProps) {
  const isHi = lang === 'hi';

  useEffect(() => {
    if (!docType) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [docType, onClose]);

  if (!docType) return null;

  const contentMap: Record<LegalDocType, { eyebrow: string; title: string; paragraphs: string[] }> = isHi
    ? {
        contact: {
          eyebrow: 'संपर्क एवं सहायता',
          title: 'हमसे संपर्क करें',
          paragraphs: [
            `ई-बुक डाउनलोड, भाषा संस्करण, फ़ाइल समस्या या अपने अनुभव साझा करने के लिए आप हमें सीधे ईमेल कर सकते हैं: ${author.email}`,
            `प्रकाशक: ${author.publisherName} · वेबसाइट: ${author.website}`,
            'हम सामान्यतः 1–2 कार्यदिवसों के भीतर सभी ईमेल प्रश्नों का उत्तर देते हैं। किसी आपातकालीन पशु चिकित्सा स्थिति में कृपया सीधे अपने नज़दीकी लाइसेंसशुदा पशु चिकित्सक से संपर्क करें।',
          ],
        },
        privacy: {
          eyebrow: 'गोपनीयता नीति',
          title: 'आपकी जानकारी की सुरक्षा',
          paragraphs: [
            'जब आप ऑर्डर फ़ॉर्म में नाम, ईमेल या वैकल्पिक फ़ोन नंबर दर्ज करते हैं, तो वह विवरण केवल आपके ऑर्डर संदर्भ बनाने और रसीद दिखाने के लिए आपके अपने ब्राउज़र (localStorage) में सुरक्षित होता है।',
            'हम आपका व्यक्तिगत डेटा किसी तीसरे पक्ष, विज्ञापन नेटवर्क या डेटा ब्रोकर को नहीं बेचते या साझा नहीं करते।',
            'ब्राउज़िंग प्राथमिकताएँ (जैसे भाषा चयन और चेकलिस्ट) भी केवल आपके डिवाइस पर रहती हैं, जिन्हें आप कभी भी ब्राउज़र डेटा साफ़ करके हटा सकते हैं।',
          ],
        },
        terms: {
          eyebrow: 'नियम एवं शर्तें',
          title: 'उपयोग की शर्तें',
          paragraphs: [
            'यह ई-बुक (अंग्रेज़ी 307-पृष्ठ PDF व हिंदी 45-पृष्ठ PDF) केवल व्यक्तिगत, पारिवारिक एवं शैक्षिक उपयोग के लिए लाइसेंसशुदा है। बिना लिखित अनुमति इसे पुनः बेचना, साझा वेबसाइट पर अपलोड करना या व्यावसायिक रूप से वितरित करना वर्जित है।',
            'पुस्तक में दी गई सभी जानकारी शैक्षिक उद्देश्य के लिए है। यह पशु चिकित्सकीय निदान, आपातकालीन उपचार या कानूनी/कर सलाह का विकल्प नहीं है।',
            'सकारात्मक प्रशिक्षण तकनीकों, टीकाकरण, आहार और भारत के व्यावसायिक नियमों (AWBI/FSSAI/GST) का उपयोग पाठक अपनी ज़िम्मेदारी और विशेषज्ञ परामर्श के साथ करें।',
          ],
        },
        refund: {
          eyebrow: 'रिफ़ंड नीति',
          title: 'डिजिटल उत्पाद एवं रिफ़ंड नीति',
          paragraphs: [
            'चूँकि यह एक तुरंत डाउनलोड होने वाली डिजिटल PDF ई-बुक है, इसलिए एक बार डाउनलोड हो जाने के बाद सामान्य परिस्थितियों में रिफ़ंड लागू नहीं होता।',
            `हालाँकि, यदि आपको गलत भुगतान, डुप्लिकेट चार्ज, फ़ाइल न खुलने या किसी तकनीकी त्रुटि का सामना करना पड़े, तो कृपया 7 दिनों के भीतर ${author.email} पर अपनी ऑर्डर संदर्भ संख्या लिखकर ईमेल करें — हम तुरंत नया डाउनलोड लिंक देंगे या समस्या का उचित समाधान व रिफ़ंड करेंगे।`,
          ],
        },
      }
    : {
        contact: {
          eyebrow: 'Support & Enquiries',
          title: 'Contact DogsHub India',
          paragraphs: [
            `For PDF download help, file issues, or sharing a verified review with your permission, email us directly at ${author.email}.`,
            `Publisher: ${author.publisherName} · Website: ${author.website}`,
            'We typically reply within 1–2 business days. For urgent pet medical concerns, please contact a licensed veterinarian immediately instead of waiting for email support.',
          ],
        },
        privacy: {
          eyebrow: 'Privacy Policy',
          title: 'How Your Information Is Handled',
          paragraphs: [
            'When you enter your name, email, or optional phone number in the order form, it is stored locally in your browser (localStorage) solely to display your order reference and receipt.',
            'We do not sell, rent, or share personal contact details with third-party advertisers or data brokers.',
            'Reading preferences such as language selection and checklist marks also remain on your own device and can be cleared anytime via your browser settings.',
          ],
        },
        terms: {
          eyebrow: 'Terms & Conditions',
          title: 'Edition License & Terms of Use',
          paragraphs: [
            'The Complete Dog Mastery Guide (English 307-page A4 PDF and Hindi 45-page A4 PDF) is licensed for personal, household, and educational use only. Redistribution, public upload, or resale without written permission is prohibited.',
            'All material is strictly educational and does not constitute veterinary diagnosis, emergency treatment, legal compliance certification, or tax advice.',
            'Always consult a licensed veterinarian for medical decisions and qualified local counsel before launching regulated pet services.',
          ],
        },
        refund: {
          eyebrow: 'Refund Policy',
          title: 'Digital Download & Refund Policy',
          paragraphs: [
            'Because this product is an instantly delivered digital PDF bundle, completed downloads are generally non-refundable once accessed.',
            `If you ever experience a duplicate payment, corrupted file, or download error, email ${author.email} within 7 days with your order reference. We will gladly send a fresh working copy or resolve verified billing issues promptly with a refund.`,
          ],
        },
      };

  const doc = contentMap[docType];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1529]/70 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg border border-[#DDD1B8] bg-[#FDFBF7] shadow-2xl overflow-hidden max-h-[88vh] flex flex-col">
        <div className="flex items-start justify-between gap-4 bg-[#0F1F3A] px-6 py-5 text-white shrink-0">
          <div>
            <p className="font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-[#E6D3A8]">
              {doc.eyebrow}
            </p>
            <h2 id="legal-modal-title" className="mt-1 font-display text-2xl font-semibold">
              {doc.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isHi ? 'बंद करें' : 'Close dialog'}
            className="p-1 text-[#E6D3A8] hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="p-6 space-y-4 overflow-y-auto">
          {doc.paragraphs.map((p) => (
            <p key={p} className="font-serif text-sm sm:text-[15px] leading-relaxed text-[#354052]">
              {p}
            </p>
          ))}
          <div className="border-t border-[#EDE5D4] pt-4 flex items-center justify-between gap-4">
            <a
              href={`mailto:${author.email}`}
              className="font-sans text-xs font-semibold text-[#0F1F3A] underline underline-offset-4 hover:text-[#8F6D2E]"
            >
              {author.email}
            </a>
            <button
              type="button"
              onClick={onClose}
              className="bg-[#0F1F3A] px-5 py-2 font-sans text-xs font-semibold text-[#FDFBF7] hover:bg-[#182D50] cursor-pointer"
            >
              {isHi ? 'ठीक है' : 'Close'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
