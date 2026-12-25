import { useEffect, useMemo, useState } from 'react';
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
} from '../data/bookAssembly';
import { AuthorProfile, BookView, ResourceTemplate } from '../data/types';
import { BOOK_IMAGES } from '../data/images';
import { AppLang, HINDI_BOOK_META, UI_LABELS } from '../data/hindiI18n';
import { buildBookPageMap, buildIndexEntries } from '../utils/bookLogic';
import { getCompletePlan, EditionPlan } from '../components/SalesLandingView';
import { FrontMatterView } from './CoverAndFrontMatter';
import { CheckoutModal, VerifiedBuyerSession } from './CheckoutModal';
import { PaidContentGate } from './PaidContentGate';
import { TableOfContents } from './TableOfContents';
import { ChapterReader } from './ChapterReader';
import { BreedsExplorer } from './BreedsExplorer';
import { ResourcesView } from './ResourcesView';
import { ToolsView } from './ToolsView';
import {
  AuthorEditorView,
  GlossaryView,
  IndexView,
  ReferencesView,
} from './BackMatterViews';
import { ExportModal } from './ExportModal';

const STORAGE_KEY = 'dog-mastery-guide-reader-v1';

interface ReaderState {
  completedIds: string[];
  bookmarkedIds: string[];
  checkedItems: Record<string, boolean>;
  tableNotes: Record<string, string>;
  author: AuthorProfile;
  lastChapterId: string;
}

function loadReaderState(): ReaderState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ReaderState>;
      return {
        completedIds: Array.isArray(parsed.completedIds) ? parsed.completedIds : [],
        bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
        checkedItems: parsed.checkedItems ?? {},
        tableNotes: parsed.tableNotes ?? {},
        author: { ...DEFAULT_AUTHOR_PROFILE, ...(parsed.author ?? {}) },
        lastChapterId: parsed.lastChapterId || ALL_CHAPTERS[0].id,
      };
    }
  } catch {
    // Ignore storage read errors gracefully
  }
  return {
    completedIds: [],
    bookmarkedIds: [],
    checkedItems: {},
    tableNotes: {},
    author: DEFAULT_AUTHOR_PROFILE,
    lastChapterId: ALL_CHAPTERS[0].id,
  };
}

interface ReaderAppProps {
  lang: AppLang;
  onToggleLang: () => void;
  onBackHome: () => void;
}

export default function ReaderApp({ lang, onToggleLang, onBackHome }: ReaderAppProps) {
  const [state, setState] = useState<ReaderState>(loadReaderState);
  const [view, setView] = useState<Exclude<BookView, 'cover'>>('toc');
  const [activeChapterId, setActiveChapterId] = useState<string>(() => state.lastChapterId);
  const [exportOpen, setExportOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<EditionPlan | null>(null);
  const [checkoutTab, setCheckoutTab] = useState<'pay' | 'unlock'>('unlock');
  // Server-verified access token kept strictly in JS/React memory (never localStorage)
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [verifiedBuyer, setVerifiedBuyer] = useState<VerifiedBuyerSession | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, lastChapterId: activeChapterId }));
    } catch {
      // Ignore quota errors gracefully
    }
  }, [state, activeChapterId]);

  const ui = UI_LABELS[lang];
  const isUnlocked = Boolean(accessToken && verifiedBuyer);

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
    if (nextView === 'cover') {
      onBackHome();
      return;
    }
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    setView('chapter');
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const completePlan = getCompletePlan(lang, pageMap.totalPages);
  const openCheckout = (tab: 'pay' | 'unlock' = 'unlock') => {
    setCheckoutTab(tab);
    setSelectedPlan(completePlan);
  };

  const readerLinks: Array<{ label: string; target: Exclude<BookView, 'cover'> }> = [
    { label: ui.nav.contents, target: 'toc' },
    { label: ui.nav.read, target: 'chapter' },
    { label: ui.nav.breeds, target: 'breeds' },
    { label: ui.nav.resources, target: 'resources' },
    { label: ui.nav.tools, target: 'tools' },
  ];

  const sectionLabels: Record<Exclude<BookView, 'cover'>, string> = {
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
      <header className="no-print sticky top-0 z-40 border-b border-[#DDD1B8] bg-[#FDFBF7]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 lg:gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="h-9 w-9 sm:h-10 sm:w-10 rounded-full overflow-hidden border border-[#C9A35B]/75 bg-[#0F1F3A] shrink-0 block">
              <img
                src={BOOK_IMAGES.brandLogo.src}
                alt={BOOK_IMAGES.brandLogo.alt}
                className="h-full w-full object-cover scale-[1.42]"
              />
            </span>
            <span className="font-display text-lg sm:text-2xl font-bold tracking-tight text-[#0F1F3A]">
              {lang === 'hi' ? HINDI_BOOK_META.brandShort : 'Dog Mastery Guide'}
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-5 font-sans text-sm font-medium text-[#5B6678]" aria-label="Reader">
            {readerLinks.map((link) => (
              <button
                key={link.target}
                type="button"
                onClick={() => navigate(link.target)}
                className={`whitespace-nowrap shrink-0 py-1 hover:text-[#0F1F3A] cursor-pointer ${
                  view === link.target ? 'text-[#0F1F3A] underline decoration-[#B48A3E] decoration-2 underline-offset-8' : ''
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              className="border border-[#DDD1B8] bg-white px-2.5 py-2 font-sans text-xs font-semibold text-[#0F1F3A] hover:border-[#B48A3E] cursor-pointer"
            >
              {lang === 'en' ? 'हिंदी' : 'EN'}
            </button>
            {isUnlocked ? (
              <button
                type="button"
                onClick={() => setExportOpen(true)}
                className="bg-[#0F1F3A] px-3 sm:px-4 py-2 font-sans text-xs font-medium text-[#FDFBF7] hover:bg-[#182D50] whitespace-nowrap cursor-pointer"
              >
                {ui.nav.exportPdf}
              </button>
            ) : (
              <a
                href={SUPERPROFILE_CHECKOUT_URL}
                className="bg-[#0F1F3A] px-3 sm:px-4 py-2 font-sans text-xs font-medium text-[#FDFBF7] hover:bg-[#182D50] whitespace-nowrap"
              >
                {lang === 'hi' ? 'खरीदें — ₹199' : 'Buy Now — ₹199'}
              </a>
            )}
          </div>
        </div>

        <div className="h-[2px] w-full bg-[#EDE5D4]" aria-hidden="true">
          <div className="h-full bg-[#B48A3E] transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
      </header>

      <main className="flex-1">
        {!isUnlocked && (
          <PaidContentGate
            lang={lang}
            sectionLabel={sectionLabels[view]}
            totalPages={pageMap.totalPages}
            onBuyNow={() => openCheckout('pay')}
            onEnterCode={() => openCheckout('unlock')}
            onBackHome={onBackHome}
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
                <span className="font-semibold text-white">{verifiedBuyer.buyerEmail}</span> · {verifiedBuyer.orderId}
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
    </div>
  );
}
