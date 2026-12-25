import { useEffect, useMemo, useState } from 'react';
import { Menu, X } from 'lucide-react';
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
import { AuthorProfile, BookView, ResourceTemplate } from './data/types';
import { BOOK_IMAGES } from './data/images';
import { AppLang, HINDI_BOOK_META, UI_LABELS } from './data/hindiI18n';
import { buildBookPageMap, buildIndexEntries } from './utils/bookLogic';
import { FrontMatterView } from './components/CoverAndFrontMatter';
import { EditionPlan, getCompletePlan, SalesLandingView } from './components/SalesLandingView';
import { CheckoutModal, VerifiedBuyerSession } from './components/CheckoutModal';
import { PaidContentGate } from './components/PaidContentGate';
import { LegalDocType, LegalModal } from './components/LegalModal';
import { TableOfContents } from './components/TableOfContents';
import { ChapterReader } from './components/ChapterReader';
import { BreedsExplorer } from './components/BreedsExplorer';
import { ResourcesView } from './components/ResourcesView';
import { ToolsView } from './components/ToolsView';
import {
  AuthorEditorView,
  GlossaryView,
  IndexView,
  ReferencesView,
} from './components/BackMatterViews';
import { ExportModal } from './components/ExportModal';

const STORAGE_KEY = 'dog-mastery-guide-state-v1';

interface PersistedState {
  completedIds: string[];
  bookmarkedIds: string[];
  checkedItems: Record<string, boolean>;
  tableNotes: Record<string, string>;
  author: AuthorProfile;
  lastChapterId: string;
  lang: AppLang;
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      const loadedAuthor = { ...DEFAULT_AUTHOR_PROFILE, ...(parsed.author ?? {}) };
      if (loadedAuthor.name === '[Your Author Name / Studio]') {
        loadedAuthor.name = DEFAULT_AUTHOR_PROFILE.name;
      }
      if (loadedAuthor.publisherName === '[Your Imprint / Press Name]') {
        loadedAuthor.publisherName = DEFAULT_AUTHOR_PROFILE.publisherName;
      }
      if (loadedAuthor.email === 'hello@example-dog-guide.com') {
        loadedAuthor.email = DEFAULT_AUTHOR_PROFILE.email;
      }
      if (loadedAuthor.website === 'https://example-dog-guide.com') {
        loadedAuthor.website = DEFAULT_AUTHOR_PROFILE.website;
      }
      return {
        completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
        bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
        checkedItems: parsed.checkedItems ?? {},
        tableNotes: parsed.tableNotes ?? {},
        author: loadedAuthor,
        lastChapterId: parsed.lastChapterId || ALL_CHAPTERS[0].id,
        lang: parsed.lang === 'hi' ? 'hi' : 'en',
      };
    }
  } catch {
    // Ignore storage read issues in private sandboxes
  }
  return {
    completedIds: [],
    bookmarkedIds: [],
    checkedItems: {},
    tableNotes: {},
    author: DEFAULT_AUTHOR_PROFILE,
    lastChapterId: ALL_CHAPTERS[0].id,
    lang: 'en',
  };
}

export default function App() {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [view, setView] = useState<BookView>('cover');
  const [activeChapterId, setActiveChapterId] = useState<string>(() => state.lastChapterId);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<EditionPlan | null>(null);
  const [checkoutTab, setCheckoutTab] = useState<'pay' | 'unlock'>('pay');
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);
  // Server-verified access token kept strictly in JS/React memory (never localStorage)
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [verifiedBuyer, setVerifiedBuyer] = useState<VerifiedBuyerSession | null>(null);

  useEffect(() => {
    document.documentElement.lang = state.lang;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, lastChapterId: activeChapterId }));
    } catch {
      // Ignore quota errors gracefully
    }
  }, [state, activeChapterId]);

  const lang = state.lang;
  const ui = UI_LABELS[lang];
  const toggleLang = () =>
    setState((prev) => ({ ...prev, lang: prev.lang === 'en' ? 'hi' : 'en' }));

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
  const indexEntries = useMemo(
    () => buildIndexEntries(ALL_CHAPTERS, pageMap.chapterPageLookup),
    [pageMap.chapterPageLookup]
  );

  const activeChapterIdx = Math.max(
    0,
    ALL_CHAPTERS.findIndex((c) => c.id === activeChapterId)
  );
  const activeChapter = ALL_CHAPTERS[activeChapterIdx] || ALL_CHAPTERS[0];
  const activePart = BOOK_PARTS.find((p) => p.id === activeChapter.partId) || BOOK_PARTS[0];
  const prevChapter = activeChapterIdx > 0 ? ALL_CHAPTERS[activeChapterIdx - 1] : null;
  const nextChapter = activeChapterIdx < ALL_CHAPTERS.length - 1 ? ALL_CHAPTERS[activeChapterIdx + 1] : null;

  const navigate = (nextView: BookView) => {
    setView(nextView);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    navigate('chapter');
  };

  const toggleComplete = (id: string) => {
    setState((prev) => ({
      ...prev,
      completedIds: prev.completedIds.includes(id)
        ? prev.completedIds.filter((x) => x !== id)
        : [...prev.completedIds, id],
    }));
  };

  const toggleBookmark = (id: string) => {
    setState((prev) => ({
      ...prev,
      bookmarkedIds: prev.bookmarkedIds.includes(id)
        ? prev.bookmarkedIds.filter((x) => x !== id)
        : [...prev.bookmarkedIds, id],
    }));
  };

  const toggleChecklistItem = (itemId: string) => {
    setState((prev) => ({
      ...prev,
      checkedItems: { ...prev.checkedItems, [itemId]: !prev.checkedItems[itemId] },
    }));
  };

  const resetTemplate = (template: ResourceTemplate) => {
    if (!template.items) return;
    setState((prev) => {
      const next = { ...prev.checkedItems };
      for (const item of template.items!) delete next[item.id];
      return { ...prev, checkedItems: next };
    });
  };

  const updateTableNote = (cellKey: string, value: string) => {
    setState((prev) => ({
      ...prev,
      tableNotes: { ...prev.tableNotes, [cellKey]: value },
    }));
  };

  const navLinks: Array<{ label: string; target: BookView }> = [
    { label: ui.nav.contents, target: 'toc' },
    { label: ui.nav.read, target: 'chapter' },
    { label: ui.nav.breeds, target: 'breeds' },
    { label: ui.nav.resources, target: 'resources' },
    { label: ui.nav.tools, target: 'tools' },
  ];

  const isUnlocked = Boolean(accessToken && verifiedBuyer);
  const completePlan = getCompletePlan(lang, pageMap.totalPages);

  const openCheckout = (tab: 'pay' | 'unlock' = 'pay', planOverride?: EditionPlan) => {
    setCheckoutTab(tab);
    setSelectedPlan(planOverride ?? completePlan);
  };

  const viewSectionLabels: Record<BookView, string> = {
    cover: '',
    'front-matter': lang === 'hi' ? 'भूमिका एवं अस्वीकरण' : 'Front Matter & Disclaimer',
    toc: ui.nav.contents,
    chapter: ui.nav.read,
    breeds: ui.nav.breeds,
    resources: ui.nav.resources,
    tools: ui.nav.tools,
    references: ui.footer.references,
    glossary: ui.footer.glossary,
    index: ui.footer.index,
    author: lang === 'hi' ? 'संपादन पैनल' : 'Publisher Panel',
  };

  const progressPct = Math.round((state.completedIds.length / ALL_CHAPTERS.length) * 100);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EA] text-[#1C2331]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="no-print sticky top-0 z-40 border-b border-[#DDD1B8] bg-[#FDFBF7]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 lg:gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Zone 1: Brand emblem + crisp single-line wordmark */}
          <button
            type="button"
            onClick={() => navigate('cover')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer group"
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
          </button>

          {/* Zone 2: 5 clean single-line text nav links */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-6 font-sans text-sm font-medium text-[#5B6678]" aria-label="Primary">
            {navLinks.map((link) => {
              const isActive = view === link.target;
              return (
                <button
                  key={link.target}
                  type="button"
                  onClick={() => navigate(link.target)}
                  className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#0F1F3A] cursor-pointer ${
                    isActive
                      ? 'text-[#0F1F3A] underline decoration-[#B48A3E] decoration-2 underline-offset-8'
                      : ''
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language switch + primary action (+ mobile menu toggle) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={lang === 'en' ? 'Switch language to Hindi' : 'भाषा अंग्रेज़ी में बदलें'}
              className="border border-[#DDD1B8] bg-white px-2.5 py-2 font-sans text-xs font-semibold text-[#0F1F3A] transition-colors hover:border-[#B48A3E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {lang === 'en' ? 'हिंदी' : 'EN'}
            </button>
            {isUnlocked ? (
              <button
                type="button"
                onClick={() => setExportOpen(true)}
                className="bg-[#0F1F3A] px-3 sm:px-4 py-2 font-sans text-xs font-medium text-[#FDFBF7] transition-colors hover:bg-[#182D50] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {ui.nav.exportPdf}
              </button>
            ) : (
              <a
                href={SUPERPROFILE_CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#0F1F3A] px-3 sm:px-4 py-2 font-sans text-xs font-medium text-[#FDFBF7] transition-colors hover:bg-[#182D50] whitespace-nowrap shrink-0"
              >
                {lang === 'hi' ? 'खरीदें — ₹199' : 'Buy Now — ₹199'}
              </a>
            )}
            <button
              type="button"
              aria-label={mobileMenuOpen ? ui.nav.closeMenu : ui.nav.openMenu}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex md:hidden items-center justify-center border border-[#DDD1B8] p-2 text-[#0F1F3A] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Thin reading progress hairline */}
        <div className="h-[2px] w-full bg-[#EDE5D4]" aria-hidden="true">
          <div
            className="h-full bg-[#B48A3E] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <nav className="border-t border-[#EDE5D4] bg-[#FDFBF7] px-4 py-3 md:hidden" aria-label="Mobile">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.target}
                  type="button"
                  onClick={() => navigate(link.target)}
                  className={`py-2.5 px-2 text-left font-sans text-sm font-medium cursor-pointer ${
                    view === link.target ? 'bg-[#EDE5D4] text-[#0F1F3A]' : 'text-[#354052]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {view === 'cover' && (
          <SalesLandingView
            lang={lang}
            author={state.author}
            totalPages={pageMap.totalPages}
            totalChapters={ALL_CHAPTERS.length}
            totalBreeds={BREED_PROFILES.length}
            completedCount={state.completedIds.length}
            onStartReading={() => openChapter(activeChapter.id)}
            onOpenToc={() => navigate('toc')}
            onOpenBreeds={() => navigate('breeds')}
            onOpenResources={() => navigate('resources')}
            onOpenFrontMatter={() => navigate('front-matter')}
            onSelectEdition={(plan) => openCheckout('pay', plan)}
          />
        )}

        {view !== 'cover' && !isUnlocked && (
          <PaidContentGate
            lang={lang}
            sectionLabel={viewSectionLabels[view]}
            totalPages={pageMap.totalPages}
            onBuyNow={() => openCheckout('pay')}
            onEnterCode={() => openCheckout('unlock')}
            onBackHome={() => navigate('cover')}
          />
        )}

        {isUnlocked && view === 'front-matter' && (
          <FrontMatterView
            lang={lang}
            author={state.author}
            totalPages={pageMap.totalPages}
            onEditAuthor={() => navigate('author')}
            onOpenToc={() => navigate('toc')}
          />
        )}

        {isUnlocked && view === 'toc' && (
          <TableOfContents
            lang={lang}
            parts={BOOK_PARTS}
            partPageLookup={pageMap.partPageLookup}
            chapterPageLookup={pageMap.chapterPageLookup}
            totalPages={pageMap.totalPages}
            completedIds={state.completedIds}
            bookmarkedIds={state.bookmarkedIds}
            onSelectChapter={openChapter}
            onSelectSection={(sec) => navigate(sec)}
          />
        )}

        {isUnlocked && view === 'chapter' && (
          <div className="select-none">
            {verifiedBuyer && (
              <div className="border-b border-[#DDD1B8] bg-[#0F1F3A] px-4 py-2 text-center font-sans text-[11px] text-[#E6D3A8]">
                {lang === 'hi' ? 'लाइसेंस प्राप्त पाठक:' : 'Licensed to:'}{' '}
                <span className="font-semibold text-white">{verifiedBuyer.buyerEmail}</span> ·{' '}
                {verifiedBuyer.orderId}
              </div>
            )}
            <ChapterReader
              lang={lang}
              part={activePart}
              chapter={activeChapter}
              pageNumber={pageMap.chapterPageLookup[activeChapter.id] ?? 1}
              totalPages={pageMap.totalPages}
              prevChapter={prevChapter}
              nextChapter={nextChapter}
              references={REFERENCES}
              author={state.author}
              isCompleted={state.completedIds.includes(activeChapter.id)}
              isBookmarked={state.bookmarkedIds.includes(activeChapter.id)}
              onToggleComplete={toggleComplete}
              onToggleBookmark={toggleBookmark}
              onNavigateChapter={openChapter}
              onOpenToc={() => navigate('toc')}
            />
          </div>
        )}

        {isUnlocked && view === 'breeds' && <BreedsExplorer lang={lang} breeds={BREED_PROFILES} />}

        {isUnlocked && view === 'resources' && (
          <ResourcesView
            lang={lang}
            templates={RESOURCE_TEMPLATES}
            faqs={FAQ_ITEMS}
            checkedItems={state.checkedItems}
            tableNotes={state.tableNotes}
            onToggleCheck={toggleChecklistItem}
            onResetTemplate={resetTemplate}
            onUpdateTableNote={updateTableNote}
          />
        )}

        {isUnlocked && view === 'tools' && <ToolsView lang={lang} />}

        {isUnlocked && view === 'references' && <ReferencesView references={REFERENCES} />}

        {isUnlocked && view === 'glossary' && <GlossaryView terms={GLOSSARY_TERMS} />}

        {isUnlocked && view === 'index' && (
          <IndexView entries={indexEntries} onSelectChapter={openChapter} />
        )}

        {isUnlocked && view === 'author' && (
          <AuthorEditorView
            author={state.author}
            onSave={(nextAuthor) => setState((prev) => ({ ...prev, author: nextAuthor }))}
          />
        )}
      </main>

      {/* 10. Professional Multi-Column Editorial Footer */}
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
                href={`mailto:${state.author.email}`}
                className="mt-3 inline-block font-sans text-xs font-medium text-[#0F1F3A] underline underline-offset-4 hover:text-[#8F6D2E]"
              >
                {state.author.email}
              </a>
            </div>

            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-wide text-[#0F1F3A]">
                {lang === 'hi' ? 'पुस्तक' : 'The Guide'}
              </p>
              <ul className="mt-3 space-y-2 font-sans text-xs text-[#5B6678]">
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      navigate('cover');
                      setTimeout(() => {
                        document.getElementById('about-publisher')?.scrollIntoView({ behavior: 'smooth' });
                      }, 80);
                    }}
                    className="hover:text-[#0F1F3A] cursor-pointer"
                  >
                    {lang === 'hi' ? 'हमारे बारे में (About)' : 'About'}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('toc')} className="hover:text-[#0F1F3A] cursor-pointer">
                    {ui.nav.contents}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('breeds')} className="hover:text-[#0F1F3A] cursor-pointer">
                    {ui.nav.breeds}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('references')} className="hover:text-[#0F1F3A] cursor-pointer">
                    {ui.footer.references}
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
                  <button type="button" onClick={() => navigate('front-matter')} className="hover:text-[#0F1F3A] cursor-pointer">
                    {ui.footer.disclaimer}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('glossary')} className="hover:text-[#0F1F3A] cursor-pointer">
                    {ui.footer.glossary}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('index')} className="hover:text-[#0F1F3A] cursor-pointer">
                    {ui.footer.index}
                  </button>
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
            <p>© {state.author.copyrightYear} {state.author.name}. {lang === 'hi' ? 'सर्वाधिकार सुरक्षित।' : 'All rights reserved.'}</p>
            <p>{ui.footer.disclaimerText}</p>
          </div>
        </div>
      </footer>

      <ExportModal
        open={exportOpen}
        lang={lang}
        totalPages={pageMap.totalPages}
        accessToken={accessToken}
        onRequirePurchase={() => openCheckout('pay')}
        onClose={() => setExportOpen(false)}
      />

      <CheckoutModal
        plan={selectedPlan}
        initialTab={checkoutTab}
        lang={lang}
        author={state.author}
        accessToken={accessToken}
        verifiedBuyer={verifiedBuyer}
        onUnlocked={(token, buyer) => {
          setAccessToken(token);
          setVerifiedBuyer(buyer);
        }}
        onClose={() => setSelectedPlan(null)}
        onStartReading={() => openChapter(activeChapter.id)}
      />

      <LegalModal
        docType={legalDoc}
        lang={lang}
        author={state.author}
        onClose={() => setLegalDoc(null)}
      />
    </div>
  );
}
