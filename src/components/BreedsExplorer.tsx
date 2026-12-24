import { useState } from 'react';
import { Search, Scale, X } from 'lucide-react';
import { BreedProfile } from '../data/types';
import { BOOK_IMAGES } from '../data/images';
import { BookDiagram } from './BookDiagrams';

interface BreedsExplorerProps {
  breeds: BreedProfile[];
}

const GROUP_FILTERS: Array<'All' | BreedProfile['group']> = [
  'All',
  'Indian Native',
  'Family-Friendly',
  'Small',
  'Medium',
  'Large & Giant',
  'Working & Guarding',
];

export function BreedsExplorer({ breeds }: BreedsExplorerProps) {
  const [groupFilter, setGroupFilter] = useState<'All' | BreedProfile['group']>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [compareIds, setCompareIds] = useState<string[]>(['indian-pariah-dog', 'labrador-retriever', 'mudhol-hound']);

  const q = searchQuery.trim().toLowerCase();
  const filtered = breeds.filter((b) => {
    if (groupFilter !== 'All' && b.group !== groupFilter) return false;
    if (!q) return true;
    return (
      b.name.toLowerCase().includes(q) ||
      b.origin.toLowerCase().includes(q) ||
      b.summary.toLowerCase().includes(q) ||
      b.temperament.some((t) => t.toLowerCase().includes(q))
    );
  });

  const comparedBreeds = breeds.filter((b) => compareIds.includes(b.id));

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      {/* Header + Featured Heritage Photo */}
      <div className="grid items-stretch gap-8 lg:grid-cols-12 border-b border-[#DDD1B8] pb-10">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8F6D2E]">
            Part VII Encyclopedia · {breeds.length} Profiled Breeds
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#0F1F3A]">
            Dog Breeds A–Z Atlas
          </h1>
          <p className="mt-3 max-w-2xl font-serif text-base leading-relaxed text-[#354052]">
            Compare global favorites alongside India’s indigenous heritage hounds and landraces across origin, weight,
            lifespan, temperament, exercise, grooming, hereditary health risks, training ease, and climate fit.
          </p>

          {/* Search & Group Filter */}
          <div className="mt-6 flex flex-wrap gap-3">
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6678]" aria-hidden="true" />
              <label htmlFor="breed-search" className="sr-only">Search dog breeds</label>
              <input
                id="breed-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search breed, origin, trait..."
                className="w-full border border-[#DDD1B8] bg-white py-2 pl-9 pr-3 font-sans text-sm focus:border-[#0F1F3A] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter breeds by group">
            {GROUP_FILTERS.map((grp) => (
              <button
                key={grp}
                type="button"
                onClick={() => setGroupFilter(grp)}
                className={`px-3 py-1.5 font-sans text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  groupFilter === grp
                    ? 'bg-[#0F1F3A] text-white'
                    : 'bg-[#EDE5D4]/70 text-[#354052] hover:bg-[#EDE5D4]'
                }`}
              >
                {grp}
              </button>
            ))}
          </div>
        </div>

        <figure className="lg:col-span-5 flex flex-col">
          <div className="overflow-hidden border border-[#DDD1B8] bg-[#EDE5D4] flex-1 min-h-[240px]">
            <img
              src={BOOK_IMAGES.indianBreeds.src}
              alt={BOOK_IMAGES.indianBreeds.alt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="mt-2 font-serif text-xs italic text-[#5B6678]">
            {BOOK_IMAGES.indianBreeds.figureNumber} — {BOOK_IMAGES.indianBreeds.caption}
          </figcaption>
        </figure>
      </div>

      {/* Live Side-by-Side Comparison Matrix */}
      <section className="a4-paper-sheet p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EDE5D4] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Scale className="h-4 w-4 text-[#8F6D2E]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-[#0F1F3A]">
              Side-by-Side Comparison ({comparedBreeds.length}/3 Selected)
            </h2>
          </div>
          <span className="font-sans text-xs text-[#5B6678]">Click “Compare” on any breed card below</span>
        </div>

        {comparedBreeds.length === 0 ? (
          <p className="py-4 font-serif text-sm italic text-[#5B6678]">
            Select up to three breeds below to inspect their metrics side by side.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-[#DDD1B8] text-left font-sans text-xs">
              <thead>
                <tr className="bg-[#0F1F3A] text-white">
                  <th className="border border-[#182D50] px-3 py-2.5 w-36">Attribute</th>
                  {comparedBreeds.map((b) => (
                    <th key={b.id} className="border border-[#182D50] px-3 py-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span>{b.name}</span>
                        <button
                          type="button"
                          onClick={() => toggleCompare(b.id)}
                          aria-label={`Remove ${b.name} from comparison`}
                          className="text-[#E6D3A8] hover:text-white cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { label: 'Origin', fn: (b: BreedProfile) => b.origin },
                  { label: 'Weight Range', fn: (b: BreedProfile) => b.weightRangeKg },
                  { label: 'Average Lifespan', fn: (b: BreedProfile) => b.lifespanYears },
                  { label: 'Daily Exercise', fn: (b: BreedProfile) => `${b.exerciseMinutesPerDay} min/day` },
                  { label: 'Grooming Need', fn: (b: BreedProfile) => b.groomingNeeds },
                  { label: 'Training Level', fn: (b: BreedProfile) => b.trainingDifficulty },
                  { label: 'Family Fit', fn: (b: BreedProfile) => b.familySuitability },
                  { label: 'Health Watch', fn: (b: BreedProfile) => b.commonHealthRisks.join(', ') },
                ].map((row, idx) => (
                  <tr key={row.label} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FDFBF7]'}>
                    <td className="border border-[#E5DCC9] px-3 py-2 font-semibold text-[#0F1F3A]">{row.label}</td>
                    {comparedBreeds.map((b) => (
                      <td key={b.id} className="border border-[#E5DCC9] px-3 py-2 text-[#354052] tabular-nums">
                        {row.fn(b)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Visual Breed Comparison SVG Chart */}
      <BookDiagram id="breed-comparison-chart" />

      {/* Breed Cards Grid */}
      <section className="grid gap-6 md:grid-cols-2">
        {filtered.length === 0 ? (
          <p className="col-span-full py-12 text-center font-serif italic text-[#5B6678]">
            No breeds matched your current filters.
          </p>
        ) : (
          filtered.map((b) => {
            const isCompared = compareIds.includes(b.id);
            return (
              <article key={b.id} className="border border-[#DDD1B8] bg-white p-6 flex flex-col">
                <div className="flex items-start justify-between gap-3 border-b border-[#EDE5D4] pb-3">
                  <div>
                    <p className="font-sans text-[11px] font-medium text-[#8F6D2E]">
                      {b.group} · {b.origin}
                    </p>
                    <h3 className="mt-0.5 font-display text-2xl font-semibold text-[#0F1F3A]">{b.name}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleCompare(b.id)}
                    className={`border px-2.5 py-1 font-sans text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                      isCompared
                        ? 'border-[#0F1F3A] bg-[#0F1F3A] text-white'
                        : 'border-[#DDD1B8] bg-[#FDFBF7] text-[#354052] hover:border-[#0F1F3A]'
                    }`}
                  >
                    {isCompared ? 'Comparing' : 'Compare'}
                  </button>
                </div>

                <p className="mt-3 font-serif text-sm leading-relaxed text-[#232B3A]">{b.summary}</p>

                <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 border-y border-[#F4EFE4] py-3 font-sans text-xs tabular-nums">
                  <div>
                    <dt className="text-[#5B6678]">Weight</dt>
                    <dd className="font-semibold text-[#0F1F3A]">{b.weightRangeKg}</dd>
                  </div>
                  <div>
                    <dt className="text-[#5B6678]">Lifespan</dt>
                    <dd className="font-semibold text-[#0F1F3A]">{b.lifespanYears}</dd>
                  </div>
                  <div>
                    <dt className="text-[#5B6678]">Grooming</dt>
                    <dd className="font-semibold text-[#0F1F3A]">{b.groomingNeeds}</dd>
                  </div>
                  <div>
                    <dt className="text-[#5B6678]">Training</dt>
                    <dd className="font-semibold text-[#0F1F3A]">{b.trainingDifficulty}</dd>
                  </div>
                </dl>

                <div className="mt-3 space-y-1.5 font-sans text-xs text-[#354052] flex-1">
                  <p>
                    <strong className="text-[#0F1F3A]">Temperament:</strong> {b.temperament.join(', ')}
                  </p>
                  <p>
                    <strong className="text-[#0F1F3A]">Exercise:</strong> {b.exerciseRequirement}
                  </p>
                  <p>
                    <strong className="text-[#0F1F3A]">Grooming Note:</strong> {b.groomingDetails}
                  </p>
                  <p>
                    <strong className="text-[#0F1F3A]">Health Watch:</strong> {b.commonHealthRisks.join(', ')}
                  </p>
                  <p>
                    <strong className="text-[#0F1F3A]">Ideal Home:</strong> {b.idealEnvironment} · Family:{' '}
                    {b.familySuitability}
                  </p>
                </div>

                <p className="mt-4 border-t border-[#EDE5D4] pt-3 font-serif text-xs italic text-[#8F6D2E]">
                  India &amp; Climate Note: {b.indiaNotes}
                </p>
              </article>
            );
          })
        )}
      </section>
    </div>
  );
}
