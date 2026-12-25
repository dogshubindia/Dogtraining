import { KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { AppLang } from '../data/hindiI18n';
import { BOOK_IMAGES } from '../data/images';
import { SUPERPROFILE_CHECKOUT_URL } from '../data/bookAssembly';

interface PaidContentGateProps {
  lang: AppLang;
  sectionLabel: string;
  totalPages: number;
  onBuyNow: () => void;
  onEnterCode: () => void;
  onBackHome: () => void;
}

export function PaidContentGate({
  lang,
  sectionLabel,
  totalPages,
  onBuyNow,
  onEnterCode,
  onBackHome,
}: PaidContentGateProps) {
  const isHi = lang === 'hi';

  return (
    <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="border border-[#B48A3E] bg-[#FDFBF7] p-8 sm:p-10 text-center shadow-[0_24px_60px_-32px_rgba(15,31,58,0.28)]">
        <div className="relative mx-auto h-16 w-16">
          <span className="h-16 w-16 rounded-full overflow-hidden border border-[#C9A35B]/75 bg-[#0F1F3A] shadow-sm block">
            <img
              src={BOOK_IMAGES.brandLogo.src}
              alt={BOOK_IMAGES.brandLogo.alt}
              className="h-full w-full object-cover scale-[1.42]"
            />
          </span>
          <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#0F1F3A] border border-[#C9A35B] text-[#E6D3A8]">
            <Lock className="h-3 w-3" aria-hidden="true" />
          </span>
        </div>

        <p className="mt-5 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#8F6D2E]">
          {isHi ? 'सुरक्षित पेड कंटेंट' : 'Protected Paid Edition'}
        </p>

        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A]">
          {isHi
            ? `${sectionLabel} खोलने के लिए खरीदारी ज़रूरी है`
            : `Purchase Required to Unlock ${sectionLabel}`}
        </h1>

        <p className="mx-auto mt-3 max-w-lg font-serif text-sm sm:text-base leading-relaxed text-[#5B6678]">
          {isHi
            ? `बिना भुगतान सत्यापन के इस ई-बुक को पढ़ा या डाउनलोड नहीं किया जा सकता। एकमुश्त ₹199 में अंग्रेज़ी (${totalPages} पृष्ठ) और हिंदी (45 पृष्ठ) दोनों PDF, इंटरैक्टिव रीडर, 24 नस्लें, चेकलिस्ट और कैलकुलेटर अनलॉक करें।`
            : `Reading and PDF downloads are strictly locked until payment is verified on the server. Unlock both the English (${totalPages}-page) and Hindi (45-page) PDFs, full interactive reader, 24-breed atlas, checklists, and calculators for a flat one-time ₹199.`}
        </p>

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={SUPERPROFILE_CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0F1F3A] px-7 py-3.5 font-sans text-sm font-semibold text-[#FDFBF7] hover:bg-[#182D50]"
          >
            {isHi ? 'अभी खरीदें — ₹199' : 'Buy Now — ₹199'}
          </a>

          <button
            type="button"
            onClick={onEnterCode}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#0F1F3A] bg-white px-5 py-3.5 font-sans text-xs font-semibold text-[#0F1F3A] hover:bg-[#EDE5D4] cursor-pointer"
          >
            <KeyRound className="h-4 w-4 text-[#8F6D2E]" aria-hidden="true" />
            {isHi ? 'ऑर्डर ID / एक्सेस कोड दर्ज करें' : 'Already Paid? Unlock'}
          </button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 font-sans text-xs text-[#5B6678]">
          <ShieldCheck className="h-4 w-4 text-[#1F5C44]" aria-hidden="true" />
          <span>
            {isHi
              ? 'सर्वर-सत्यापित सुरक्षा · कोई मुफ़्त या अनधिकृत डाउनलोड लिंक नहीं'
              : 'Server-verified access · Direct unverified PDF links disabled'}
          </span>
        </div>

        <button
          type="button"
          onClick={onBackHome}
          className="mt-5 font-sans text-xs font-medium text-[#5B6678] underline underline-offset-4 hover:text-[#0F1F3A] cursor-pointer"
        >
          {isHi ? 'होम पेज पर वापस जाएँ' : 'Back to Home Page'}
        </button>
      </div>
    </section>
  );
}
