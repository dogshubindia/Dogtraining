import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  ExternalLink,
  List,
  Printer,
} from 'lucide-react';
import { AuthorProfile, BookPart, ChapterContent, ReferenceItem } from '../data/types';
import { BOOK_IMAGES } from '../data/images';
import { BookDiagram } from './BookDiagrams';
import {
  AppLang,
  HINDI_BOOK_META,
  HINDI_CHAPTER_CONTENT,
  HINDI_CHAPTER_TITLES,
  HINDI_PARTS,
  UI_LABELS,
} from '../data/hindiI18n';

interface ChapterReaderProps {
  lang: AppLang;
  part: BookPart;
  chapter: ChapterContent;
  pageNumber: number;
  totalPages: number;
  prevChapter: ChapterContent | null;
  nextChapter: ChapterContent | null;
  references: ReferenceItem[];
  author: AuthorProfile;
  isCompleted: boolean;
  isBookmarked: boolean;
  onToggleComplete: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onNavigateChapter: (id: string) => void;
  onOpenToc: () => void;
}

export function ChapterReader({
  lang,
  part,
  chapter,
  pageNumber,
  totalPages,
  prevChapter,
  nextChapter,
  references,
  author,
  isCompleted,
  isBookmarked,
  onToggleComplete,
  onToggleBookmark,
  onNavigateChapter,
  onOpenToc,
}: ChapterReaderProps) {
  const [fontScale, setFontScale] = useState<'sm' | 'md' | 'lg'>('md');
  const [checkedExercise, setCheckedExercise] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setCheckedExercise({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [chapter.id]);

  const isHi = lang === 'hi';
  const ui = UI_LABELS[lang].reader;
  const hiPart = isHi ? HINDI_PARTS[part.id] : undefined;
  const hiChapter = isHi ? HINDI_CHAPTER_CONTENT[chapter.chapterNumber] : undefined;
  const displayTitle = isHi ? HINDI_CHAPTER_TITLES[chapter.chapterNumber] ?? chapter.title : chapter.title;
  const displaySubtitle = hiChapter?.subtitle ?? chapter.subtitle;
  const displayObjectives = hiChapter?.learningObjectives ?? chapter.learningObjectives;
  const displaySections = hiChapter?.sections ?? chapter.sections;
  const displayStepsTitle = hiChapter?.stepsTitle ?? chapter.stepsTitle ?? ui.stepProtocol;
  const displaySteps = hiChapter?.steps ?? chapter.steps;
  const displayExample = hiChapter
    ? { ...chapter.example, ...hiChapter.example }
    : chapter.example;
  const displayTips = hiChapter?.expertTips ?? chapter.expertTips;
  const displayMistakes = hiChapter?.commonMistakes ?? chapter.commonMistakes;
  const displaySafety = hiChapter?.safetyPrecautions ?? chapter.safetyPrecautions;
  const displaySummary = hiChapter?.quickSummary ?? chapter.quickSummary;
  const displayExercise = hiChapter?.exercise ?? chapter.exercise;

  const matchedRefs = references.filter((r) => chapter.referenceIds.includes(r.id));
  const imageAsset = chapter.imageId ? BOOK_IMAGES[chapter.imageId] : undefined;
  const proseClass =
    fontScale === 'sm' ? 'prose-book-sm' : fontScale === 'lg' ? 'prose-book-lg' : 'prose-book';

  return (
    <div className="mx-auto max-w-[900px] px-4 py-8 sm:px-6">
      {/* Quiet Reader Utility Bar */}
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#DDD1B8] pb-3">
        <div className="flex items-center gap-3 text-xs font-sans text-[#5B6678]">
          <button
            type="button"
            onClick={onOpenToc}
            className="inline-flex items-center gap-1.5 font-medium text-[#0F1F3A] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <List className="h-3.5 w-3.5" aria-hidden="true" />
            {ui.contents}
          </button>
          <span aria-hidden="true">·</span>
          <span className="truncate">
            {isHi ? `भाग ${part.numeral}` : `Part ${part.numeral}`}: {hiPart?.shortTitle ?? part.shortTitle}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center border border-[#DDD1B8] bg-white p-0.5" role="group" aria-label="Text size">
            {(['sm', 'md', 'lg'] as const).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setFontScale(sz)}
                aria-label={`Set reading text size ${sz === 'sm' ? 'small' : sz === 'md' ? 'medium' : 'large'}`}
                className={`px-2 py-1 font-sans text-[11px] font-medium transition-colors cursor-pointer ${
                  fontScale === sz ? 'bg-[#0F1F3A] text-white' : 'text-[#5B6678] hover:text-[#0F1F3A]'
                }`}
              >
                {sz === 'sm' ? 'A-' : sz === 'md' ? 'A' : 'A+'}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onToggleBookmark(chapter.id)}
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark chapter'}
            className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-sans text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
              isBookmarked
                ? 'border-[#B48A3E] bg-[#FDFBF7] text-[#8F6D2E]'
                : 'border-[#DDD1B8] bg-white text-[#354052] hover:border-[#0F1F3A]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" fill={isBookmarked ? 'currentColor' : 'none'} aria-hidden="true" />
            {isBookmarked ? ui.saved : ui.save}
          </button>

          <button
            type="button"
            onClick={() => onToggleComplete(chapter.id)}
            className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-sans text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
              isCompleted
                ? 'border-[#1F5C44] bg-[#1F5C44] text-white'
                : 'border-[#DDD1B8] bg-white text-[#354052] hover:border-[#0F1F3A]'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            {isCompleted ? ui.completed : ui.markRead}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            aria-label="Print chapter as A4 PDF"
            className="inline-flex items-center gap-1.5 border border-[#DDD1B8] bg-white px-2.5 py-1.5 font-sans text-xs font-medium text-[#354052] hover:border-[#0F1F3A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            {ui.print}
          </button>
        </div>
      </div>

      {/* A4 Editorial Publication Sheet */}
      <article className="a4-paper-sheet p-6 sm:p-12 lg:p-16">
        {/* Running Publication Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EDE5D4] pb-4 font-sans text-[11px] tracking-[0.12em] uppercase text-[#5B6678]">
          <span>{isHi ? HINDI_BOOK_META.title : 'The Complete Dog Mastery Guide'}</span>
          <span>
            {isHi ? `भाग ${part.numeral} · अध्याय ${chapter.chapterNumber}` : `Part ${part.numeral} · Chapter ${chapter.chapterNumber}`}
          </span>
        </div>

        {/* Chapter Opener */}
        <header className="mt-8 pb-8 border-b border-[#DDD1B8]">
          <p className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#8F6D2E]">
            {isHi ? `भाग ${part.numeral}: ${hiPart?.title ?? part.title}` : `Part ${part.numeral}: ${part.title}`} ·{' '}
            {isHi ? `पृष्ठ ${pageNumber}–${pageNumber + Math.max(2, chapter.pageCount) - 1}` : `Pages ${pageNumber}–${pageNumber + Math.max(2, chapter.pageCount) - 1}`}
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold leading-[1.12] text-[#0F1F3A]">
            {chapter.chapterNumber}. {displayTitle}
          </h1>
          <p className="mt-3 font-serif text-lg italic leading-relaxed text-[#5B6678]">{displaySubtitle}</p>
        </header>

        {isHi && !hiChapter && (
          <div className="mt-6 border border-[#E6D3A8] bg-[#FDFBF7] px-5 py-3.5 font-sans text-xs leading-relaxed text-[#8F6D2E]">
            {ui.hindiSummaryNotice}
          </div>
        )}

        {/* Learning Objectives */}
        <section className="mt-8 border border-[#E5DCC9] bg-[#FDFBF7] p-6 print-avoid-break">
          <h2 className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8F6D2E]">
            {ui.learningObjectives}
          </h2>
          <ul className="mt-3 space-y-2 font-serif text-[15px] text-[#232B3A]">
            {displayObjectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="font-sans text-xs font-semibold text-[#8F6D2E] mt-1 tabular-nums">
                  0{idx + 1}.
                </span>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Optional High-Res Photograph Plate */}
        {imageAsset && (
          <figure className="my-8 print-avoid-break">
            <div className="overflow-hidden border border-[#E5DCC9] bg-[#EDE5D4] aspect-[4/3]">
              <img
                src={imageAsset.src}
                alt={imageAsset.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 font-serif text-xs italic leading-relaxed text-[#5B6678]">
              <span className="not-italic font-sans font-semibold text-[#0F1F3A]">{imageAsset.figureNumber} — </span>
              {imageAsset.caption} <span className="text-[#7B8494]">({imageAsset.credit})</span>
            </figcaption>
          </figure>
        )}

        {/* Core Prose Sections */}
        <div className="mt-8 space-y-8">
          {displaySections.map((section, sIdx) => {
            const origTable = !hiChapter ? chapter.sections[sIdx]?.table : undefined;
            return (
            <section key={section.heading}>
              <h2 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-[#0F1F3A]">
                {section.heading}
              </h2>
              <div className={`${proseClass} mt-3 space-y-4 ${sIdx === 0 && !isHi ? 'drop-cap' : ''}`}>
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>

              {origTable && (
                <div className="my-6 overflow-x-auto print-avoid-break">
                  <p className="mb-2 font-sans text-xs font-semibold text-[#0F1F3A]">{origTable.caption}</p>
                  <table className="w-full border-collapse border border-[#DDD1B8] text-left font-sans text-xs">
                    <thead>
                      <tr className="bg-[#0F1F3A] text-[#FDFBF7]">
                        {origTable.headers.map((h) => (
                          <th key={h} className="border border-[#182D50] px-3 py-2.5 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {origTable.rows.map((row, rIdx) => (
                        <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-[#FDFBF7]'}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`border border-[#E5DCC9] px-3 py-2.5 leading-relaxed tabular-nums ${
                                cIdx === 0 ? 'font-semibold text-[#0F1F3A]' : 'text-[#354052]'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
            );
          })}
        </div>

        {/* Optional Custom SVG Diagram */}
        {chapter.diagramId && <BookDiagram id={chapter.diagramId} />}

        {/* Step-by-Step Protocol */}
        <section className="mt-10 border-t border-[#EDE5D4] pt-8 print-avoid-break">
          <h2 className="font-display text-2xl font-semibold text-[#0F1F3A]">{displayStepsTitle}</h2>
          <ol className="mt-4 space-y-3">
            {displaySteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-3.5 font-serif text-[15px] leading-relaxed text-[#232B3A]">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-[#0F1F3A] font-sans text-xs font-semibold text-[#FDFBF7] tabular-nums">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Practical Example / Hypothetical Scenario */}
        <section className="mt-8 border border-[#DDD1B8] bg-[#FDFBF7] p-6 print-avoid-break">
          <p className="font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8F6D2E]">
            {displayExample.label}
          </p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-[#0F1F3A]">{displayExample.title}</h3>
          <p className="mt-3 font-serif text-[15px] leading-relaxed text-[#232B3A]">{displayExample.narrative}</p>
          <p className="mt-3 border-t border-[#EDE5D4] pt-3 font-sans text-xs font-medium text-[#1F5C44]">
            {ui.outcomeLabel}: {displayExample.outcome}
          </p>
        </section>

        {/* Editorial Triplet: Tips / Mistakes / Safety */}
        <section className="mt-8 grid gap-6 md:grid-cols-3 print-avoid-break">
          <div className="border-t-2 border-[#B48A3E] pt-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#8F6D2E]">
              {ui.expertTips}
            </h3>
            <ul className="mt-2.5 space-y-2 font-serif text-sm leading-relaxed text-[#354052]">
              {displayTips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>

          <div className="border-t-2 border-[#0F1F3A] pt-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#0F1F3A]">
              {ui.commonMistakes}
            </h3>
            <ul className="mt-2.5 space-y-2 font-serif text-sm leading-relaxed text-[#354052]">
              {displayMistakes.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>

          <div className="border-t-2 border-[#8E2F2F] pt-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#8E2F2F]">
              {ui.safetyPrecautions}
            </h3>
            <ul className="mt-2.5 space-y-2 font-serif text-sm leading-relaxed text-[#354052]">
              {displaySafety.map((sp, i) => (
                <li key={i}>{sp}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Quick Summary */}
        <section className="mt-8 bg-[#0F1F3A] p-6 text-[#FDFBF7] print-avoid-break">
          <p className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E6D3A8]">
            {ui.quickSummary}
          </p>
          <p className="mt-2 font-serif text-base leading-relaxed text-[#FDFBF7]/95">{displaySummary}</p>
        </section>

        {/* Practical Exercise / Worksheet */}
        <section className="mt-8 border border-[#DDD1B8] bg-white p-6 print-avoid-break">
          <p className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8F6D2E]">
            {ui.practicalWorksheet}
          </p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-[#0F1F3A]">{displayExercise.title}</h3>
          <p className="mt-2 font-serif text-sm leading-relaxed text-[#354052]">{displayExercise.prompt}</p>
          <div className="mt-4 space-y-2">
            {displayExercise.checkpoints.map((cp, idx) => {
              const checked = !!checkedExercise[idx];
              return (
                <label
                  key={idx}
                  className="flex items-start gap-3 py-1 font-sans text-sm text-[#1C2331] cursor-pointer"
                >
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => setCheckedExercise((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                    className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center border transition-colors ${
                      checked
                        ? 'border-[#1F5C44] bg-[#1F5C44] text-white'
                        : 'border-[#B5A98F] bg-[#FDFBF7] hover:border-[#0F1F3A]'
                    }`}
                  >
                    {checked && <Check className="h-3 w-3" aria-hidden="true" />}
                  </button>
                  <span className={checked ? 'line-through text-[#5B6678]' : ''}>{cp}</span>
                </label>
              );
            })}
          </div>
        </section>

        {/* Chapter Citations */}
        {matchedRefs.length > 0 && (
          <section className="mt-8 border-t border-[#EDE5D4] pt-6">
            <h3 className="font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5B6678]">
              {ui.sourcesCited}
            </h3>
            <ul className="mt-3 space-y-2 font-sans text-xs text-[#354052]">
              {matchedRefs.map((ref) => (
                <li key={ref.id} className="flex flex-wrap items-baseline gap-1.5">
                  <span className="font-semibold text-[#0F1F3A]">{ref.organization}</span>
                  <span>({ref.year})</span>
                  <span aria-hidden="true">·</span>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#8F6D2E] hover:text-[#0F1F3A] underline underline-offset-2"
                  >
                    {ref.title}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Running Publication Footer */}
        <footer className="mt-12 flex flex-wrap items-center justify-between gap-2 border-t border-[#DDD1B8] pt-4 font-sans text-[11px] text-[#5B6678]">
          <span>{author.name} · {isHi ? HINDI_BOOK_META.editionLabel : author.editionLabel}</span>
          <span className="tabular-nums font-medium text-[#0F1F3A]">
            {isHi ? `पृष्ठ ${pageNumber} / ${totalPages}` : `Page ${pageNumber} of ${totalPages}`}
          </span>
        </footer>
      </article>

      {/* Previous / Next Navigation */}
      <nav className="no-print mt-6 flex flex-wrap items-center justify-between gap-4" aria-label="Chapter pagination">
        {prevChapter ? (
          <button
            type="button"
            onClick={() => onNavigateChapter(prevChapter.id)}
            className="inline-flex items-center gap-2 border border-[#DDD1B8] bg-white px-4 py-2.5 text-left transition-colors hover:border-[#0F1F3A] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 text-[#8F6D2E]" aria-hidden="true" />
            <span>
              <span className="block font-sans text-[10px] uppercase tracking-wider text-[#5B6678]">{ui.previous}</span>
              <span className="font-serif text-sm font-medium text-[#0F1F3A]">
                {prevChapter.chapterNumber}{' '}
                {isHi ? HINDI_CHAPTER_TITLES[prevChapter.chapterNumber] ?? prevChapter.title : prevChapter.title}
              </span>
            </span>
          </button>
        ) : (
          <div />
        )}

        {nextChapter ? (
          <button
            type="button"
            onClick={() => onNavigateChapter(nextChapter.id)}
            className="inline-flex items-center gap-2 border border-[#0F1F3A] bg-[#0F1F3A] px-4 py-2.5 text-right text-white transition-colors hover:bg-[#182D50] cursor-pointer"
          >
            <span>
              <span className="block font-sans text-[10px] uppercase tracking-wider text-[#E6D3A8]">{ui.next}</span>
              <span className="font-serif text-sm font-medium">
                {nextChapter.chapterNumber}{' '}
                {isHi ? HINDI_CHAPTER_TITLES[nextChapter.chapterNumber] ?? nextChapter.title : nextChapter.title}
              </span>
            </span>
            <ArrowRight className="h-4 w-4 text-[#E6D3A8]" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onOpenToc}
            className="inline-flex items-center gap-2 border border-[#0F1F3A] bg-[#0F1F3A] px-4 py-2.5 font-sans text-sm text-white cursor-pointer"
          >
            Return to Table of Contents
          </button>
        )}
      </nav>
    </div>
  );
}
