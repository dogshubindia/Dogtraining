import { useState } from 'react';
import { BookMarked, Check, Search } from 'lucide-react';
import { BookPart } from '../data/types';

interface TableOfContentsProps {
  parts: BookPart[];
  partPageLookup: Record<number, number>;
  chapterPageLookup: Record<string, number>;
  totalPages: number;
  completedIds: string[];
  bookmarkedIds: string[];
  onSelectChapter: (chapterId: string) => void;
  onSelectSection: (section: 'front-matter' | 'breeds' | 'resources' | 'references' | 'glossary' | 'index' | 'author') => void;
}

export function TableOfContents({
  parts,
  partPageLookup,
  chapterPageLookup,
  totalPages,
  completedIds,
  bookmarkedIds,
  onSelectChapter,
  onSelectSection,
}: TableOfContentsProps) {
  const [filterText, setFilterText] = useState('');
  const [activePartFilter, setActivePartFilter] = useState<number | 'all'>('all');
  const query = filterText.trim().toLowerCase();

  const visibleParts = parts.filter((part) => {
    if (activePartFilter !== 'all' && part.id !== activePartFilter) return false;
    if (!query) return true;
    return (
      part.title.toLowerCase().includes(query) ||
      part.chapters.some(
        (c) =>
          c.title.toLowerCase().includes(query) ||
          c.subtitle.toLowerCase().includes(query) ||
          c.chapterNumber.includes(query)
      )
    );
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="a4-paper-sheet p-6 sm:p-12">
        <div className="border-b border-[#DDD1B8] pb-6">
          <p className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8F6D2E]">
            Clickable Publication Index · {totalPages} Total A4 Pages
          </p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <h1 className="font-display text-4xl font-semibold text-[#0F1F3A]">Table of Contents</h1>
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6678]" aria-hidden="true" />
              <label htmlFor="toc-search" className="sr-only">Filter chapters</label>
              <input
                id="toc-search"
                type="search"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder="Filter chapters or topics..."
                className="w-full border border-[#DDD1B8] bg-[#FDFBF7] py-2 pl-9 pr-3 font-sans text-sm text-[#1C2331] placeholder:text-[#7B8494] focus:border-[#0F1F3A] focus:outline-none"
              />
            </div>
          </div>

          {/* Part quick-jump filter strip */}
          <div className="mt-5 flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter table of contents by part">
            <button
              type="button"
              onClick={() => setActivePartFilter('all')}
              className={`px-2.5 py-1 font-sans text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePartFilter === 'all'
                  ? 'bg-[#0F1F3A] text-white'
                  : 'bg-[#F4EFE4] text-[#354052] hover:bg-[#EDE5D4]'
              }`}
            >
              All 12 Parts
            </button>
            {parts.map((part) => (
              <button
                key={part.id}
                type="button"
                onClick={() => setActivePartFilter(part.id)}
                className={`px-2.5 py-1 font-sans text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activePartFilter === part.id
                    ? 'bg-[#0F1F3A] text-white'
                    : 'bg-[#F4EFE4] text-[#354052] hover:bg-[#EDE5D4]'
                }`}
              >
                {part.numeral}
              </button>
            ))}
          </div>
        </div>

        {/* Front matter links */}
        {activePartFilter === 'all' && !query && (
          <div className="mt-6 grid gap-x-10 gap-y-2 border-b border-[#EDE5D4] pb-6 sm:grid-cols-2">
            {[
              { label: 'Title Page, Copyright & Legal Disclaimer', page: 'ii–iv', action: () => onSelectSection('front-matter') },
              { label: 'Dedication & Editorial Foreword', page: 'v–vii', action: () => onSelectSection('front-matter') },
            ].map((item, idx) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className={`flex items-baseline justify-between gap-4 py-1.5 text-left font-serif text-sm text-[#354052] hover:text-[#0F1F3A] cursor-pointer ${
                  idx === 1 ? 'sm:border-l sm:border-[#EDE5D4] sm:pl-6' : ''
                }`}
              >
                <span className="hover:underline underline-offset-4">{item.label}</span>
                <span className="font-sans text-xs tabular-nums text-[#8F6D2E] shrink-0">{item.page}</span>
              </button>
            ))}
          </div>
        )}

        {/* Parts & Chapters */}
        <div className="mt-8 space-y-10">
          {visibleParts.length === 0 ? (
            <p className="py-12 text-center font-serif text-base italic text-[#5B6678]">
              No chapters match “{filterText}”. Try searching broader keywords like training, puppy, India, or business.
            </p>
          ) : (
            visibleParts.map((part) => {
              const filteredChapters = query
                ? part.chapters.filter(
                    (c) =>
                      c.title.toLowerCase().includes(query) ||
                      c.subtitle.toLowerCase().includes(query) ||
                      c.chapterNumber.includes(query) ||
                      part.title.toLowerCase().includes(query)
                  )
                : part.chapters;

              return (
                <section key={part.id} className="border-b border-[#EDE5D4] pb-8 last:border-b-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <p className="font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8F6D2E]">
                        Part {part.numeral}
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1F3A]">
                        {part.title}
                      </h2>
                    </div>
                    <span className="font-sans text-xs tabular-nums text-[#5B6678]">
                      Starts p. {partPageLookup[part.id]}
                    </span>
                  </div>

                  <p className="mt-1 font-serif text-sm italic text-[#5B6678]">{part.subtitle}</p>

                  <ul className="mt-4 divide-y divide-[#F4EFE4]">
                    {filteredChapters.map((ch) => {
                      const done = completedIds.includes(ch.id);
                      const saved = bookmarkedIds.includes(ch.id);
                      return (
                        <li key={ch.id}>
                          <button
                            type="button"
                            onClick={() => onSelectChapter(ch.id)}
                            className="group flex w-full items-baseline justify-between gap-4 py-2.5 text-left transition-colors hover:bg-[#FDFBF7] px-2 -mx-2 cursor-pointer"
                          >
                            <span className="flex items-baseline gap-3 min-w-0">
                              <span className="font-sans text-xs font-semibold tabular-nums text-[#8F6D2E] shrink-0 w-9">
                                {ch.chapterNumber}
                              </span>
                              <span className="font-serif text-[15px] text-[#1C2331] group-hover:text-[#0F1F3A] group-hover:underline underline-offset-4 truncate">
                                {ch.title}
                              </span>
                              {done && (
                                <Check className="h-3.5 w-3.5 text-[#1F5C44] shrink-0 self-center" aria-label="Completed" />
                              )}
                              {saved && (
                                <BookMarked className="h-3.5 w-3.5 text-[#B48A3E] shrink-0 self-center" aria-label="Bookmarked" />
                              )}
                            </span>
                            <span className="font-sans text-xs tabular-nums text-[#5B6678] shrink-0">
                              p. {chapterPageLookup[ch.id]}
                            </span>
                          </button>
                        </li>
                      );
                    })}

                    {part.id === 7 && (
                      <li>
                        <button
                          type="button"
                          onClick={() => onSelectSection('breeds')}
                          className="flex w-full items-baseline justify-between gap-4 py-2.5 text-left hover:bg-[#FDFBF7] px-2 -mx-2 cursor-pointer"
                        >
                          <span className="font-sans text-xs font-semibold tracking-wide text-[#0F1F3A] underline-offset-4 hover:underline">
                            Open Interactive Breeds A–Z Encyclopedia (24 Global &amp; Indian Profiles + Comparison Matrix)
                          </span>
                          <span className="font-sans text-xs tabular-nums text-[#8F6D2E] shrink-0">26 pp</span>
                        </button>
                      </li>
                    )}

                    {part.id === 12 && (
                      <li>
                        <button
                          type="button"
                          onClick={() => onSelectSection('resources')}
                          className="flex w-full items-baseline justify-between gap-4 py-2.5 text-left hover:bg-[#FDFBF7] px-2 -mx-2 cursor-pointer"
                        >
                          <span className="font-sans text-xs font-semibold tracking-wide text-[#0F1F3A] underline-offset-4 hover:underline">
                            Open 11 Printable Interactive Checklists, Trackers &amp; FAQ Hub
                          </span>
                          <span className="font-sans text-xs tabular-nums text-[#8F6D2E] shrink-0">13 pp</span>
                        </button>
                      </li>
                    )}
                  </ul>
                </section>
              );
            })
          )}
        </div>

        {/* Back Matter */}
        {activePartFilter === 'all' && !query && (
          <div className="mt-10 border-t border-[#DDD1B8] pt-8">
            <p className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8F6D2E] mb-3">
              Back Matter &amp; Scholarly Apparatus
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'References & Bibliography', note: '20 verified sources', key: 'references' as const },
                { label: 'Canine Glossary', note: '37 key terms', key: 'glossary' as const },
                { label: 'Subject Index', note: 'Alphabetical cross-ref', key: 'index' as const },
                { label: 'About the Author', note: 'Editable profile', key: 'author' as const },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onSelectSection(item.key)}
                  className="border border-[#E5DCC9] bg-[#FDFBF7] p-4 text-left transition-colors hover:border-[#0F1F3A] cursor-pointer"
                >
                  <p className="font-display text-lg font-semibold text-[#0F1F3A]">{item.label}</p>
                  <p className="mt-1 font-sans text-xs text-[#5B6678]">{item.note}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
