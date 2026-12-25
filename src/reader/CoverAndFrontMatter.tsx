import { BookOpen, Download, FileText, ArrowRight, ShieldAlert } from 'lucide-react';
import { AuthorProfile } from '../data/types';
import { BOOK_IMAGES } from '../data/images';
import { BOOK_SUBTITLE, BOOK_TITLE } from '../data/bookAssembly';
import { AppLang, HINDI_BOOK_META, UI_LABELS } from '../data/hindiI18n';

interface CoverViewProps {
  lang: AppLang;
  author: AuthorProfile;
  totalPages: number;
  totalChapters: number;
  totalBreeds: number;
  completedCount: number;
  onStartReading: () => void;
  onOpenToc: () => void;
  onOpenFrontMatter: () => void;
  onOpenExport: () => void;
}

export function CoverView({
  lang,
  author,
  totalPages,
  totalChapters,
  totalBreeds,
  completedCount,
  onStartReading,
  onOpenToc,
  onOpenFrontMatter,
  onOpenExport,
}: CoverViewProps) {
  const cover = BOOK_IMAGES.cover;
  const ui = UI_LABELS[lang].cover;
  const isHi = lang === 'hi';

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Hardcover Editorial Hero */}
      <div className="grid items-stretch gap-10 lg:grid-cols-12">
        {/* Left: Luxury Book Cover Plate */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="relative overflow-hidden bg-[#0F1F3A] border border-[#233E68] shadow-[0_32px_70px_-28px_rgba(15,31,58,0.5)] flex-1 flex flex-col">
            {/* Subtle interior gold hairline frame */}
            <div className="pointer-events-none absolute inset-4 border border-[#C9A35B]/45 z-10" />

            <div className="relative flex-1 min-h-[420px]">
              <img
                src={cover.src}
                alt={cover.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1529] via-[#0A1529]/35 to-[#0A1529]/55" />

              {/* Cover Typographic Lockup */}
              <div className="absolute inset-0 z-20 flex flex-col justify-between p-9 text-center">
                <div>
                  <p className="font-sans text-[10px] font-semibold tracking-[0.12em] sm:tracking-[0.2em] uppercase text-[#E6D3A8]">
                    {isHi ? HINDI_BOOK_META.editionLabel : author.editionLabel}
                  </p>
                  <div className="mx-auto mt-3 h-px w-12 bg-[#C9A35B]/70" />
                </div>

                <div>
                  <h1 className="font-display text-4xl sm:text-[2.75rem] font-semibold leading-[1.08] tracking-tight text-[#FDFBF7]">
                    {isHi ? HINDI_BOOK_META.titleLine1 : 'The Complete'}
                    <br />
                    {isHi ? HINDI_BOOK_META.titleLine2 : 'Dog Mastery Guide'}
                  </h1>
                  <p className="mx-auto mt-3 max-w-xs font-serif text-xs italic leading-relaxed text-[#E6D3A8]">
                    {isHi ? HINDI_BOOK_META.jacketTagline1 : 'Training · Health · Nutrition · Grooming'}
                    <br />
                    {isHi ? HINDI_BOOK_META.jacketTagline2 : 'Behavior · Breeds · Business'}
                  </p>
                  <div className="mx-auto mt-5 h-px w-16 bg-[#C9A35B]/70" />
                  <p className="mt-3 font-sans text-xs tracking-[0.14em] uppercase text-[#F7F3EA]/90">
                    {author.name}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Editorial Publishing Manifesto & Primary Actions */}
        <div className="lg:col-span-7 flex flex-col justify-center py-2 lg:pl-4">
          <p className="font-sans text-xs font-medium tracking-[0.16em] uppercase text-[#8F6D2E]">
            {isHi ? HINDI_BOOK_META.manifestoEyebrow : 'Twelve-Part Illustrated Monograph · A4 Print-Ready Edition'}
          </p>

          <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.12] text-[#0F1F3A]">
            {isHi ? HINDI_BOOK_META.title : BOOK_TITLE}
          </h2>

          <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed text-[#354052]">
            {isHi ? HINDI_BOOK_META.subtitle : `${BOOK_SUBTITLE}.`}
          </p>

          <p className="mt-5 max-w-2xl font-serif text-[15px] leading-[1.78] text-[#5B6678]">
            {isHi
              ? HINDI_BOOK_META.manifestoBody
              : 'Written for first-time families, seasoned handlers, breeders, and aspiring pet entrepreneurs alike—grounded in humane reward-based training, WSAVA and AAHA preventive medicine, peer-reviewed nutrition science, and indigenous Indian alongside global breed heritage.'}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStartReading}
              className="inline-flex items-center gap-2 bg-[#0F1F3A] px-6 py-3 font-sans text-sm font-medium text-[#FDFBF7] transition-colors hover:bg-[#182D50] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A3E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              {ui.beginReading}
            </button>
            <button
              type="button"
              onClick={onOpenExport}
              className="inline-flex items-center gap-2 border border-[#B48A3E] bg-[#FDFBF7] px-5 py-3 font-sans text-sm font-medium text-[#0F1F3A] transition-colors hover:bg-[#EDE5D4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A3E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {ui.downloadPdf}
            </button>
            <button
              type="button"
              onClick={onOpenToc}
              className="inline-flex items-center gap-1.5 px-3 py-3 font-sans text-sm font-medium text-[#354052] underline-offset-4 hover:text-[#0F1F3A] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              {ui.toc}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-sans text-[#5B6678]">
            <button
              type="button"
              onClick={onOpenFrontMatter}
              className="inline-flex items-center gap-1.5 hover:text-[#0F1F3A] underline-offset-4 hover:underline cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              {ui.frontMatter}
            </button>
            {completedCount > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-[#8F6D2E] font-medium">
                  {ui.progress(completedCount, totalChapters)}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Clean Full-Width 4-Column Edition Strip */}
      <div className="mt-12 grid grid-cols-2 border-y border-[#DDD1B8] py-7 lg:grid-cols-4">
        <div className="px-4 py-2 lg:border-r lg:border-[#EDE5D4]">
          <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A] tabular-nums">{totalPages}</p>
          <p className="mt-1 font-sans text-xs tracking-wide text-[#5B6678]">{ui.stats.pages}</p>
        </div>
        <div className="px-4 py-2 lg:border-r lg:border-[#EDE5D4]">
          <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A] tabular-nums">
            {totalChapters}
          </p>
          <p className="mt-1 font-sans text-xs tracking-wide text-[#5B6678]">{ui.stats.chapters}</p>
        </div>
        <div className="px-4 py-2 lg:border-r lg:border-[#EDE5D4]">
          <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A] tabular-nums">
            {totalBreeds}
          </p>
          <p className="mt-1 font-sans text-xs tracking-wide text-[#5B6678]">{ui.stats.breeds}</p>
        </div>
        <div className="px-4 py-2">
          <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A] tabular-nums">11</p>
          <p className="mt-1 font-sans text-xs tracking-wide text-[#5B6678]">{ui.stats.templates}</p>
        </div>
      </div>

      {/* Editorial Feature Band: Visual Plates Preview */}
      <div className="mt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1F3A]">
            {ui.galleryTitle}
          </h3>
          <span className="font-sans text-xs text-[#5B6678]">{ui.galleryNote}</span>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { img: BOOK_IMAGES.training, ...ui.plates[0] },
            { img: BOOK_IMAGES.nutrition, ...ui.plates[1] },
            { img: BOOK_IMAGES.grooming, ...ui.plates[2] },
            { img: BOOK_IMAGES.indianBreeds, ...ui.plates[3] },
          ].map((card) => (
            <div key={card.title} className="group border border-[#E5DCC9] bg-white">
              <div className="aspect-[4/3] overflow-hidden bg-[#EDE5D4]">
                <img
                  src={card.img.src}
                  alt={card.img.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4">
                <p className="font-sans text-[11px] text-[#8F6D2E]">{card.sub}</p>
                <p className="mt-1 font-display text-xl font-semibold text-[#0F1F3A]">{card.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface FrontMatterViewProps {
  lang: AppLang;
  author: AuthorProfile;
  totalPages: number;
  onEditAuthor: () => void;
  onOpenToc: () => void;
}

export function FrontMatterView({ lang, author, totalPages, onEditAuthor, onOpenToc }: FrontMatterViewProps) {
  const isHi = lang === 'hi';
  return (
    <div className="mx-auto max-w-[820px] px-4 py-10 sm:px-6">
      <div className="a4-paper-sheet p-8 sm:p-14 space-y-14">
        {/* Title Page */}
        <section className="text-center border-b border-[#EDE5D4] pb-12">
          <p className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8F6D2E]">
            {isHi ? HINDI_BOOK_META.editionLabel : author.editionLabel}
          </p>
          <h1 className="mt-6 font-display text-4xl sm:text-5xl font-semibold text-[#0F1F3A] leading-tight">
            {isHi ? HINDI_BOOK_META.title : BOOK_TITLE}
          </h1>
          <p className="mx-auto mt-4 max-w-xl font-serif text-base italic text-[#5B6678]">
            {isHi ? HINDI_BOOK_META.subtitle : BOOK_SUBTITLE}
          </p>
          <div className="mx-auto my-8 h-px w-20 bg-[#B48A3E]" />
          <p className="font-display text-2xl font-medium text-[#0F1F3A]">{author.name}</p>
          <p className="mt-1 font-sans text-xs text-[#5B6678]">{author.credentials}</p>
          <p className="mt-8 font-sans text-xs tracking-widest uppercase text-[#5B6678]">
            {author.publisherName} · {author.city}
          </p>
        </section>

        {/* Copyright */}
        <section className="border-b border-[#EDE5D4] pb-12">
          <p className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8F6D2E]">
            {isHi ? (
              <>
                पृष्ठ <span className="normal-case">iii</span> · कॉपीराइट और संस्करण सूचना
              </>
            ) : (
              <>
                Page <span className="normal-case">iii</span> · Copyright &amp; Edition Notice
              </>
            )}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#0F1F3A]">
            {isHi ? 'कॉपीराइट सूचना' : 'Copyright Information'}
          </h2>
          <div className="prose-book mt-4 space-y-3 text-sm text-[#354052]">
            <p>
              © {author.copyrightYear} {author.name} / {author.publisherName}.{' '}
              {isHi ? 'सर्वाधिकार सुरक्षित।' : 'All rights reserved.'}
            </p>
            <p>
              {isHi
                ? 'कॉपीराइट धारक की पूर्व लिखित अनुमति के बिना इस प्रकाशन का कोई भी भाग व्यावसायिक रूप से पुनरुत्पादित या वितरित नहीं किया जा सकता। व्यक्तिगत घरेलू उपयोग हेतु भाग XII की चेकलिस्ट प्रिंट करने की अनुमति है।'
                : 'No part of this publication may be reproduced, distributed, or transmitted in any form or by any means without prior written permission from the copyright holder, except brief quotations in reviews and personal household printing of the Part XII templates for non-commercial companion care.'}
            </p>
            <p>
              {isHi
                ? `प्रारूप: A4 पोर्ट्रेट (${totalPages} संरचित पृष्ठ) · नेवी, क्रीम, सफ़ेद व गोल्ड डिज़ाइन · हिंदी और अंग्रेज़ी द्विभाषी संस्करण।`
                : `Format: A4 Portrait (${totalPages} structured pages) · Primary palette: Deep Navy, Warm Cream, White & Antique Gold · Typography: Cormorant Garamond, Source Serif 4 & DM Sans.`}
            </p>
            <p className="font-sans text-xs text-[#5B6678]">
              {isHi ? 'संपर्क' : 'Contact'}: {author.email} · {author.website}{' '}
              <button
                type="button"
                onClick={onEditAuthor}
                className="ml-2 underline text-[#8F6D2E] hover:text-[#0F1F3A] cursor-pointer"
              >
                {isHi ? 'लेखक व कॉपीराइट विवरण संपादित करें' : 'Edit author & copyright details'}
              </button>
            </p>
          </div>
        </section>

        {/* Medical & Animal Welfare Disclaimer */}
        <section className="border border-[#E5DCC9] bg-[#FDFBF7] p-7">
          <div className="flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 text-[#8F6D2E] shrink-0 mt-1" aria-hidden="true" />
            <div>
              <p className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8F6D2E]">
                {isHi ? (
                  <>
                    पृष्ठ <span className="normal-case">iv</span> · महत्वपूर्ण सूचना
                  </>
                ) : (
                  <>
                    Page <span className="normal-case">iv</span> · Important Notice
                  </>
                )}
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#0F1F3A]">
                {isHi ? 'चिकित्सा, व्यवहार एवं कानूनी अस्वीकरण' : 'Medical, Behavioral & Legal Disclaimer'}
              </h2>
              <div className="prose-book mt-3 space-y-3 text-sm">
                <p>
                  {isHi
                    ? 'यह ई-बुक केवल शैक्षिक उद्देश्य के लिए है। यह पशु चिकित्सकीय निदान, आपातकालीन इलाज, आहार निर्धारण, व्यवहार मूल्यांकन या कानूनी/कर सलाह का विकल्प नहीं है। किसी भी बीमारी, चोट या अचानक व्यवहार परिवर्तन पर तुरंत लाइसेंसशुदा पशु चिकित्सक से संपर्क करें।'
                    : 'This ebook is strictly educational and informational. It does not constitute veterinary diagnosis, medical prescription, emergency treatment, clinical behavioral assessment, legal advice, or tax guidance. Always consult a licensed veterinarian for any illness, injury, dietary formulation, or sudden behavioral change, and seek credentialed force-free behavior professionals for aggression or bite-risk cases.'}
                </p>
                <p>
                  {isHi
                    ? 'यह संस्करण प्रोंग, चोक या शॉक कॉलर जैसी सजा-आधारित तकनीकों, घरेलू असत्यापित नुस्खों और बिना पशु पोषण विशेषज्ञ के घर के भोजन को पूर्ण आहार मानने का सख्त विरोध करता है।'
                    : 'This edition explicitly opposes punishment-based abuse (prong, choke, or shock collars), delaying emergency veterinary care, unverified home remedies, and presenting unformulated homemade diets as nutritionally complete without veterinary nutritionist oversight.'}
                </p>
                <p>
                  {isHi
                    ? 'भाग XI के उदाहरण स्पष्ट रूप से काल्पनिक शैक्षिक परिदृश्य हैं। भारत में व्यावसायिक नियमों (AWBI, PCA, FSSAI, GST) की अंतिम पुष्टि हमेशा स्थानीय वकील व चार्टर्ड अकाउंटेंट से करें।'
                    : 'Case studies in Part XI and in-chapter illustrations are clearly marked as composite hypothetical educational scenarios where noted. Business and Indian regulatory references (including AWBI, KCI, and FSSAI portals) provide general orientation only—verify current statutes with qualified local attorneys and chartered accountants before launching commercial operations.'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Dedication */}
        <section className="text-center border-b border-[#EDE5D4] pb-12">
          <p className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8F6D2E]">
            {isHi ? (
              <>
                पृष्ठ <span className="normal-case">v</span> · समर्पण
              </>
            ) : (
              <>
                Page <span className="normal-case">v</span> · Dedication
              </>
            )}
          </p>
          <blockquote className="mx-auto mt-6 max-w-lg font-display text-2xl italic leading-relaxed text-[#0F1F3A]">
            “{isHi ? HINDI_BOOK_META.dedication : author.dedication}”
          </blockquote>
        </section>

        {/* Foreword */}
        <section>
          <p className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8F6D2E]">
            {isHi ? (
              <>
                पृष्ठ <span className="normal-case">vi</span> · प्राक्कथन
              </>
            ) : (
              <>
                Page <span className="normal-case">vi</span> · Foreword
              </>
            )}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#0F1F3A]">
            {isHi
              ? 'आज के समय में एक संपूर्ण और संवेदनशील मार्गदर्शिका क्यों ज़रूरी है'
              : 'Why a Complete, Humane Manual Matters Today'}
          </h2>
          <div className={`prose-book ${isHi ? '' : 'drop-cap'} mt-5 space-y-4`}>
            {isHi ? (
              <>
                <p>
                  किसी कुत्ते को अपने परिवार का हिस्सा बनाना मानव जीवन की सबसे पुरानी और सच्ची खुशियों में से एक है—लेकिन
                  आज के डॉग पेरेंट्स के सामने पहले से कहीं ज़्यादा भ्रम, अधूरे मिथक और आक्रामक मार्केटिंग है। कहीं कठोर
                  “अल्फ़ा” सज़ा की सलाह दी जाती है, तो कहीं बिना वैज्ञानिक जाँच के चमत्कारी डाइट का दावा किया जाता है।
                </p>
                <p>
                  यह मार्गदर्शिका भरोसेमंद, विज्ञान-आधारित और करुणामय जानकारी को एक शांत, व्यवस्थित पुस्तक में एकत्र करती
                  है। सूक्ष्म बॉडी लैंग्वेज और रिकॉल ट्रेनिंग से लेकर संतुलित पोषण, भारतीय स्वदेशी नस्लों के सम्मान और
                  नैतिक पेट बिज़नेस तक, हर भाग व्यावहारिक सुझाव और दैनिक कार्य-योजना के साथ प्रस्तुत किया गया है।
                </p>
                <p>
                  अपनी गति से आगे बढ़ें। अपने कुत्ते की उम्र के अनुसार ज़रूरी अध्यायों को बुकमार्क करें, भाग XII की
                  दैनिक चेकलिस्ट को प्रिंट करके फ्रिज पर लगाएँ, और हर स्वास्थ्य निर्णय में अपने पशु चिकित्सक को साझेदार
                  बनाए रखें।
                </p>
              </>
            ) : (
              <>
                <p>
                  Bringing a dog into your life is one of humanity’s oldest joys—yet modern guardians navigate more noise,
                  conflicting myths, and aggressive pet-marketing than any generation before. One feed urges harsh alpha
                  corrections; another promises miracle raw bowls; a third markets high-drive arctic puppies inside sunlit
                  tropical apartments.
                </p>
                <p>
                  This guide gathers trusted, evidence-based stewardship inside one calm, structured volume. From decoding
                  subtle lip-licks and teaching joyful recalls to balancing WSAVA nutrition ratios, honoring India’s
                  extraordinary indigenous breeds, and building ethical pet businesses grounded in lasting trust, every
                  chapter pairs clear science with practical daily worksheets.
                </p>
                <p>
                  Move at your own pace. Bookmark chapters relevant to your dog’s life stage today, print the Part XII
                  checklists straight onto your refrigerator door, and keep your veterinarian close as your lifelong partner.
                </p>
              </>
            )}
          </div>

          <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-[#EDE5D4] pt-6">
            <button
              type="button"
              onClick={onOpenToc}
              className="inline-flex items-center gap-2 bg-[#0F1F3A] px-5 py-2.5 font-sans text-sm font-medium text-white hover:bg-[#182D50] cursor-pointer"
            >
              {isHi ? 'विषय सूची देखें' : 'Proceed to Table of Contents'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
