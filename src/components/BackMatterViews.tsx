import { useState } from 'react';
import { ExternalLink, RotateCcw, Save, Search } from 'lucide-react';
import { AuthorProfile, GlossaryTerm, ReferenceItem } from '../data/types';
import { DEFAULT_AUTHOR_PROFILE } from '../data/bookAssembly';
import { IndexEntry } from '../utils/bookLogic';

export function ReferencesView({ references }: { references: ReferenceItem[] }) {
  const [cat, setCat] = useState<'All' | ReferenceItem['category']>('All');
  const categories: Array<'All' | ReferenceItem['category']> = [
    'All',
    'Veterinary',
    'Behavior & Training',
    'Nutrition',
    'Animal Welfare',
    'Breeds',
    'India & Policy',
  ];

  const list = cat === 'All' ? references : references.filter((r) => r.category === cat);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="a4-paper-sheet p-6 sm:p-12">
        <p className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8F6D2E]">
          Verified Bibliography · Outbound Authoritative Links
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-[#0F1F3A]">References &amp; Sources</h1>
        <p className="mt-2 font-serif text-sm text-[#5B6678]">
          All factual veterinary, nutritional, behavioral, and Indian animal-welfare references cite credible real-world
          institutions without fabricated studies or statistics.
        </p>

        <div className="mt-6 flex flex-wrap gap-1.5 border-b border-[#EDE5D4] pb-4" role="group" aria-label="Filter references by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`px-2.5 py-1 font-sans text-xs font-medium cursor-pointer ${
                cat === c ? 'bg-[#0F1F3A] text-white' : 'bg-[#F4EFE4] text-[#354052] hover:bg-[#EDE5D4]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <ol className="mt-6 divide-y divide-[#EDE5D4]">
          {list.map((ref, idx) => (
            <li key={ref.id} className="py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-sans text-xs font-semibold text-[#8F6D2E]">
                  [{idx + 1}] {ref.organization} · {ref.year} · {ref.category}
                </p>
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-sans text-xs font-medium text-[#0F1F3A] underline underline-offset-4 hover:text-[#8F6D2E]"
                >
                  Open Source
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-1 font-serif text-base font-semibold text-[#0F1F3A]">{ref.title}</p>
              <p className="mt-1 font-serif text-sm text-[#354052]">{ref.note}</p>
              <p className="mt-1 font-sans text-[11px] text-[#7B8494] break-all">{ref.url}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function GlossaryView({ terms }: { terms: GlossaryTerm[] }) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const visible = terms.filter(
    (t) => !q || t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q)
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="a4-paper-sheet p-6 sm:p-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DDD1B8] pb-6">
          <div>
            <p className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8F6D2E]">
              Canine Terminology Reference · {terms.length} Terms
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold text-[#0F1F3A]">Glossary</h1>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6678]" aria-hidden="true" />
            <label htmlFor="glossary-search" className="sr-only">Filter glossary terms</label>
            <input
              id="glossary-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search terminology..."
              className="w-full border border-[#DDD1B8] bg-[#FDFBF7] py-2 pl-9 pr-3 font-sans text-sm focus:border-[#0F1F3A] focus:outline-none"
            />
          </div>
        </div>

        <dl className="mt-6 grid gap-x-10 gap-y-5 md:grid-cols-2">
          {visible.map((g) => (
            <div key={g.term} className="border-b border-[#EDE5D4] pb-4">
              <dt className="flex items-baseline justify-between gap-2">
                <span className="font-display text-xl font-semibold text-[#0F1F3A]">{g.term}</span>
                <span className="font-sans text-[11px] text-[#8F6D2E]">Part {g.partRef}</span>
              </dt>
              <dd className="mt-1 font-serif text-sm leading-relaxed text-[#354052]">{g.definition}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

export function IndexView({
  entries,
  onSelectChapter,
}: {
  entries: IndexEntry[];
  onSelectChapter: (chapterId: string) => void;
}) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const filtered = q ? entries.filter((e) => e.term.toLowerCase().includes(q)) : entries;
  const letters = Array.from(new Set(filtered.map((e) => e.letter))).sort();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="a4-paper-sheet p-6 sm:p-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DDD1B8] pb-6">
          <div>
            <p className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8F6D2E]">
              Cross-Chapter Navigation · {entries.length} Indexed Concepts
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold text-[#0F1F3A]">Subject Index</h1>
          </div>
          <input
            type="search"
            aria-label="Filter subject index"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter index terms..."
            className="w-full sm:w-64 border border-[#DDD1B8] bg-[#FDFBF7] px-3 py-2 font-sans text-sm focus:border-[#0F1F3A] focus:outline-none"
          />
        </div>

        <div className="mt-6 space-y-6">
          {letters.map((letter) => {
            const bucket = filtered.filter((e) => e.letter === letter);
            return (
              <section key={letter} className="border-b border-[#EDE5D4] pb-5 last:border-b-0">
                <h2 className="font-display text-2xl font-semibold text-[#8F6D2E]">{letter}</h2>
                <div className="mt-2 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
                  {bucket.map((item) => (
                    <div key={item.term} className="flex items-baseline justify-between gap-2 text-sm">
                      <span className="font-serif text-[#1C2331] truncate">{item.term}</span>
                      <span className="font-sans text-xs tabular-nums shrink-0 space-x-1.5">
                        {item.chapterIds.map((cid, idx) => (
                          <button
                            key={cid}
                            type="button"
                            onClick={() => onSelectChapter(cid)}
                            className="text-[#0F1F3A] underline underline-offset-2 hover:text-[#8F6D2E] cursor-pointer"
                          >
                            p.{item.pages[idx]}
                          </button>
                        ))}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function AuthorEditorView({
  author,
  onSave,
}: {
  author: AuthorProfile;
  onSave: (next: AuthorProfile) => void;
}) {
  const [draft, setDraft] = useState<AuthorProfile>(author);
  const [savedFlag, setSavedFlag] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draft);
    setSavedFlag(true);
    setTimeout(() => setSavedFlag(false), 2500);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <form onSubmit={handleSave} className="a4-paper-sheet p-6 sm:p-12 space-y-6">
        <div className="border-b border-[#DDD1B8] pb-5">
          <p className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8F6D2E]">
            Editable Publication Imprint
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#0F1F3A]">About the Author</h1>
          <p className="mt-2 font-serif text-sm text-[#5B6678]">
            Customize these placeholders once—changes persist locally and immediately update your Cover, Copyright Page,
            Dedication, exported Markdown source, and downloadable A4 PDF.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {([
            ['name', 'Author / Studio Name'],
            ['credentials', 'Credentials Line'],
            ['publisherName', 'Imprint / Publisher Name'],
            ['editionLabel', 'Edition Label'],
            ['copyrightYear', 'Copyright Year'],
            ['city', 'City / Region'],
            ['website', 'Website URL'],
            ['email', 'Contact Email'],
          ] as Array<[keyof AuthorProfile, string]>).map(([key, label]) => (
            <div key={key}>
              <label htmlFor={`author-${key}`} className="block font-sans text-xs font-semibold text-[#0F1F3A]">
                {label}
              </label>
              <input
                id={`author-${key}`}
                type="text"
                value={draft[key]}
                onChange={(e) => setDraft((prev) => ({ ...prev, [key]: e.target.value }))}
                className="mt-1.5 w-full border border-[#DDD1B8] bg-[#FDFBF7] px-3 py-2 font-sans text-sm text-[#1C2331] focus:border-[#0F1F3A] focus:outline-none"
              />
            </div>
          ))}
        </div>

        <div>
          <label htmlFor="author-bio" className="block font-sans text-xs font-semibold text-[#0F1F3A]">
            Author Biography
          </label>
          <textarea
            id="author-bio"
            rows={4}
            value={draft.bio}
            onChange={(e) => setDraft((prev) => ({ ...prev, bio: e.target.value }))}
            className="mt-1.5 w-full border border-[#DDD1B8] bg-[#FDFBF7] px-3 py-2 font-serif text-sm text-[#1C2331] focus:border-[#0F1F3A] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="author-dedication" className="block font-sans text-xs font-semibold text-[#0F1F3A]">
            Dedication Text
          </label>
          <textarea
            id="author-dedication"
            rows={3}
            value={draft.dedication}
            onChange={(e) => setDraft((prev) => ({ ...prev, dedication: e.target.value }))}
            className="mt-1.5 w-full border border-[#DDD1B8] bg-[#FDFBF7] px-3 py-2 font-serif text-sm italic text-[#1C2331] focus:border-[#0F1F3A] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EDE5D4] pt-5">
          <button
            type="button"
            onClick={() => setDraft(DEFAULT_AUTHOR_PROFILE)}
            className="inline-flex items-center gap-1.5 border border-[#DDD1B8] px-4 py-2 font-sans text-xs font-medium text-[#354052] hover:border-[#0F1F3A] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Restore Placeholders
          </button>

          <div className="flex items-center gap-3">
            {savedFlag && (
              <span className="font-sans text-xs font-medium text-[#1F5C44]">Saved to edition</span>
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-[#0F1F3A] px-5 py-2.5 font-sans text-sm font-medium text-white hover:bg-[#182D50] cursor-pointer"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              Save Author Details
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
