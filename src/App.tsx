import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import {
  ALL_CHAPTERS,
  BOOK_PARTS,
  BREED_PROFILES,
  DEFAULT_AUTHOR_PROFILE,
  FAQ_ITEMS,
  GLOSSARY_TERMS,
  REFERENCES,
  RESOURCE_TEMPLATES,
  SUPERPROFILE_CHECKOUT_URL,
} from './data/bookAssembly';
import { AuthorProfile } from './data/types';
import { BOOK_IMAGES } from './data/images';
import { AppLang, HINDI_BOOK_META, UI_LABELS } from './data/hindiI18n';
import { buildBookPageMap } from './utils/bookLogic';
import { SalesLandingView } from './components/SalesLandingView';
import { LegalDocType, LegalModal } from './components/LegalModal';

const ReaderApp = lazy(() => import('./reader/ReaderApp'));

const LANG_STORAGE_KEY = 'dog-mastery-guide-lang-v1';

function getLangFromUrl(): AppLang | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const paramLang = (params.get('lang') || '').toLowerCase();
  if (paramLang === 'hi' || paramLang === 'en') return paramLang;

  const hash = window.location.hash.toLowerCase();
  if (hash === '#hi' || hash === '#/hi') return 'hi';
  if (hash === '#en' || hash === '#/en') return 'en';
  return null;
}

function syncLangToUrl(nextLang: AppLang): void {
  if (typeof window === 'undefined') return;
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', nextLang);
    if (url.hash === '#hi' || url.hash === '#/hi' || url.hash === '#en' || url.hash === '#/en') {
      url.hash = '';
    }
    window.history.replaceState(null, '', url.toString());
  } catch {
    // Ignore history API issues in restricted sandboxes
  }
}

function loadInitialLang(): AppLang {
  const fromUrl = getLangFromUrl();
  if (fromUrl) return fromUrl;
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'hi' || saved === 'en') return saved;
    const legacy = localStorage.getItem('dog-mastery-guide-state-v1');
    if (legacy) {
      const parsed = JSON.parse(legacy) as { lang?: string };
      if (parsed.lang === 'hi') return 'hi';
    }
  } catch {
    // Ignore storage read issues in private sandboxes
  }
  return 'en';
}

function isReaderHash(): boolean {
  return typeof window !== 'undefined' && window.location.hash.startsWith('#/reader');
}

export default function App() {
  const [lang, setLang] = useState<AppLang>(loadInitialLang);
  const [showReader, setShowReader] = useState<boolean>(isReaderHash);
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);
  const author: AuthorProfile = DEFAULT_AUTHOR_PROFILE;

  useEffect(() => {
    document.documentElement.lang = lang;
    syncLangToUrl(lang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore quota errors gracefully
    }
  }, [lang]);

  useEffect(() => {
    const onUrlChange = () => {
      setShowReader(isReaderHash());
      const urlLang = getLangFromUrl();
      if (urlLang) setLang(urlLang);
    };
    window.addEventListener('hashchange', onUrlChange);
    window.addEventListener('popstate', onUrlChange);
    return () => {
      window.removeEventListener('hashchange', onUrlChange);
      window.removeEventListener('popstate', onUrlChange);
    };
  }, []);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'hi' : 'en'));
  const ui = UI_LABELS[lang];

  const manifest = useMemo(
    () => ({
      parts: BOOK_PARTS,
      breeds: BREED_PROFILES,
      resources: RESOURCE_TEMPLATES,
      glossary: GLOSSARY_TERMS,
      faqs: FAQ_ITEMS,
      references: REFERENCES,
    }),
    []
  );

  const pageMap = useMemo(() => buildBookPageMap(manifest), [manifest]);

  const goHome = () => {
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setShowReader(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (showReader) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-[#F7F3EA] font-sans text-sm text-[#5B6678]">
            {lang === 'hi' ? 'लोड हो रहा है…' : 'Loading…'}
          </div>
        }
      >
        <ReaderApp lang={lang} onToggleLang={toggleLang} onBackHome={goHome} />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EA] text-[#1C2331]">
      {/* Pure Sales Homepage Top Bar — Only Home Link */}
      <header className="no-print sticky top-0 z-40 border-b border-[#DDD1B8] bg-[#FDFBF7]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 lg:gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Brand Emblem + Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              goHome();
            }}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 group"
          >
            <span className="h-9 w-9 sm:h-10 sm:w-10 rounded-full overflow-hidden border border-[#C9A35B]/75 bg-[#0F1F3A] shrink-0 block">
              <img
                src={BOOK_IMAGES.brandLogo.src}
                alt={BOOK_IMAGES.brandLogo.alt}
                className="h-full w-full object-cover scale-[1.42]"
              />
            </span>
            <span className="font-display text-lg sm:text-2xl font-bold tracking-tight text-[#0F1F3A] group-hover:text-[#182D50] transition-colors">
              {lang === 'hi' ? HINDI_BOOK_META.brandShort : 'Dog Mastery Guide'}
            </span>
          </a>

          {/* Language Toggle + Direct SuperProfile Buy Now */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={lang === 'en' ? 'Switch language to Hindi' : 'भाषा अंग्रेज़ी में बदलें'}
              className="border border-[#DDD1B8] bg-white px-2.5 py-2 font-sans text-xs font-semibold text-[#0F1F3A] transition-colors hover:border-[#B48A3E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {lang === 'en' ? 'हिंदी' : 'EN'}
            </button>
            <a
              href={SUPERPROFILE_CHECKOUT_URL}
              className="bg-[#0F1F3A] px-3 sm:px-4 py-2 font-sans text-xs font-medium text-[#FDFBF7] transition-colors hover:bg-[#182D50] whitespace-nowrap shrink-0"
            >
              {lang === 'hi' ? 'खरीदें — ₹199' : 'Buy Now — ₹199'}
            </a>
          </div>
        </div>
      </header>

      {/* Main Public Sales Homepage */}
      <main id="home" className="flex-1">
        <SalesLandingView
          lang={lang}
          author={author}
          totalPages={pageMap.totalPages}
          totalChapters={ALL_CHAPTERS.length}
          totalBreeds={BREED_PROFILES.length}
          completedCount={0}
          onStartReading={() => {}}
          onOpenToc={() => {}}
          onOpenBreeds={() => {}}
          onOpenResources={() => {}}
          onOpenFrontMatter={() => {}}
          onSelectEdition={() => {}}
        />
      </main>

      {/* Clean Homepage Footer — Only Public & Legal Links */}
      <footer className="no-print mt-12 border-t border-[#DDD1B8] bg-[#FDFBF7] pb-20 md:pb-0">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3">
                <span className="h-11 w-11 rounded-full overflow-hidden border border-[#C9A35B]/75 bg-[#0F1F3A] shrink-0 block">
                  <img
                    src={BOOK_IMAGES.brandLogo.src}
                    alt={BOOK_IMAGES.brandLogo.alt}
                    className="h-full w-full object-cover scale-[1.42]"
                  />
                </span>
                <p className="font-display text-xl font-bold text-[#0F1F3A] leading-tight">
                  {lang === 'hi' ? HINDI_BOOK_META.brandShort : 'Dog Mastery Guide'}
                </p>
              </div>
              <p className="mt-2 font-serif text-xs leading-relaxed text-[#5B6678]">
                {lang === 'hi'
                  ? 'DogsHub India द्वारा प्रकाशित मानवीय, विज्ञान-आधारित डॉग प्रशिक्षण, स्वास्थ्य एवं देखभाल मार्गदर्शिका।'
                  : 'Humane, reward-based dog training, preventive health, nutrition, and care guide published by DogsHub India.'}
              </p>
              <a
                href={`mailto:${author.email}`}
                className="mt-3 inline-block font-sans text-xs font-medium text-[#0F1F3A] underline underline-offset-4 hover:text-[#8F6D2E]"
              >
                {author.email}
              </a>
            </div>

            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-wide text-[#0F1F3A]">
                {lang === 'hi' ? 'पेज' : 'Navigation'}
              </p>
              <ul className="mt-3 space-y-2 font-sans text-xs text-[#5B6678]">
                <li>
                  <button type="button" onClick={goHome} className="hover:text-[#0F1F3A] cursor-pointer">
                    {lang === 'hi' ? 'होम' : 'Home'}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => document.getElementById('about-publisher')?.scrollIntoView({ behavior: 'smooth' })}
                    className="hover:text-[#0F1F3A] cursor-pointer"
                  >
                    {lang === 'hi' ? 'हमारे बारे में (About)' : 'About'}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-wide text-[#0F1F3A]">
                {lang === 'hi' ? 'सहायता' : 'Support'}
              </p>
              <ul className="mt-3 space-y-2 font-sans text-xs text-[#5B6678]">
                <li>
                  <button type="button" onClick={() => setLegalDoc('contact')} className="hover:text-[#0F1F3A] cursor-pointer">
                    {lang === 'hi' ? 'संपर्क (Contact)' : 'Contact'}
                  </button>
                </li>
                <li>
                  <a href={SUPERPROFILE_CHECKOUT_URL} className="hover:text-[#0F1F3A]">
                    {lang === 'hi' ? 'अभी खरीदें — ₹199' : 'Buy Now — ₹199'}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-wide text-[#0F1F3A]">
                {lang === 'hi' ? 'नीतियाँ' : 'Legal'}
              </p>
              <ul className="mt-3 space-y-2 font-sans text-xs text-[#5B6678]">
                <li>
                  <button type="button" onClick={() => setLegalDoc('privacy')} className="hover:text-[#0F1F3A] cursor-pointer">
                    {lang === 'hi' ? 'गोपनीयता नीति (Privacy Policy)' : 'Privacy Policy'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setLegalDoc('terms')} className="hover:text-[#0F1F3A] cursor-pointer">
                    {lang === 'hi' ? 'नियम व शर्तें (Terms)' : 'Terms & Conditions'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setLegalDoc('refund')} className="hover:text-[#0F1F3A] cursor-pointer">
                    {lang === 'hi' ? 'रिफ़ंड नीति (Refund Policy)' : 'Refund Policy'}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-[#EDE5D4] pt-5 flex flex-wrap items-center justify-between gap-3 font-sans text-xs text-[#5B6678]">
            <p>© {author.copyrightYear} {author.name}. {lang === 'hi' ? 'सर्वाधिकार सुरक्षित।' : 'All rights reserved.'}</p>
            <p>{ui.footer.disclaimerText}</p>
          </div>
        </div>
      </footer>

      <LegalModal
        docType={legalDoc}
        lang={lang}
        author={author}
        onClose={() => setLegalDoc(null)}
      />
    </div>
  );
}
