import {
  AuthorProfile,
  BookPart,
  BreedProfile,
  ChapterContent,
  FaqItem,
  GlossaryTerm,
  PageEntry,
  ReferenceItem,
  ResourceTemplate,
} from '../data/types';

export interface BookManifestInput {
  parts: BookPart[];
  breeds: BreedProfile[];
  resources: ResourceTemplate[];
  glossary: GlossaryTerm[];
  faqs: FaqItem[];
  references: ReferenceItem[];
}

export interface SearchHit {
  type: 'chapter' | 'breed' | 'glossary' | 'faq' | 'reference';
  id: string;
  title: string;
  subtitle: string;
  snippet: string;
  partId?: number;
  pageNumber?: number;
}

export interface IndexEntry {
  letter: string;
  term: string;
  chapterIds: string[];
  pages: number[];
}

export interface CalorieResult {
  rer: number;
  mer: number;
  baseMealKcal: number;
  treatCapKcal: number;
  dailyWaterMlMin: number;
  dailyWaterMlMax: number;
  safeWeeklyLossKgMin: number;
  safeWeeklyLossKgMax: number;
}

export interface BusinessEconomicsResult {
  monthlyRevenue: number;
  monthlyVariableCost: number;
  monthlyTotalCost: number;
  monthlyProfit: number;
  profitMarginPct: number;
  taxReserve: number;
  netTakeHome: number;
  breakEvenClients: number;
  annualRevenue: number;
  annualProfit: number;
}

/**
 * Deterministic A4 pagination map ensuring clickable web TOC, page indicators,
 * and server-generated PDF bookmarks share consistent structure.
 */
export function buildBookPageMap(data: BookManifestInput): {
  entries: PageEntry[];
  totalPages: number;
  chapterPageLookup: Record<string, number>;
  partPageLookup: Record<number, number>;
} {
  const entries: PageEntry[] = [];
  const chapterPageLookup: Record<string, number> = {};
  const partPageLookup: Record<number, number> = {};
  let cursor = 1;

  const pushEntry = (entry: Omit<PageEntry, 'startPage' | 'endPage'>, span: number) => {
    const startPage = cursor;
    const endPage = cursor + span - 1;
    entries.push({ ...entry, startPage, endPage });
    cursor = endPage + 1;
    return startPage;
  };

  // Front matter (11 pages)
  pushEntry({ kind: 'front', id: 'cover', title: 'Front Cover' }, 1);
  pushEntry({ kind: 'front', id: 'title-page', title: 'Title Page & Edition Credits' }, 1);
  pushEntry({ kind: 'front', id: 'copyright', title: 'Copyright & Publishing Information' }, 1);
  pushEntry({ kind: 'front', id: 'disclaimer', title: 'Medical & Animal Welfare Disclaimer' }, 1);
  pushEntry({ kind: 'front', id: 'dedication', title: 'Dedication' }, 1);
  pushEntry({ kind: 'front', id: 'foreword', title: 'Foreword & How to Use This Guide' }, 2);
  pushEntry({ kind: 'front', id: 'toc', title: 'Table of Contents' }, 4);

  // Parts 1–12
  for (const part of data.parts) {
    const pStart = pushEntry(
      {
        kind: 'part-opener',
        id: `part-${part.id}`,
        title: `Part ${part.numeral}: ${part.title}`,
        subtitle: part.subtitle,
        partId: part.id,
      },
      1
    );
    partPageLookup[part.id] = pStart;

    for (const ch of part.chapters) {
      const chStart = pushEntry(
        {
          kind: 'chapter',
          id: ch.id,
          title: `${ch.chapterNumber} ${ch.title}`,
          subtitle: ch.subtitle,
          partId: part.id,
        },
        Math.max(2, ch.pageCount)
      );
      chapterPageLookup[ch.id] = chStart;
    }

    // Part 7 embeds full breed profile atlas (1 full A4 sheet per breed + 2 comparison spread pages)
    if (part.id === 7) {
      pushEntry(
        {
          kind: 'breed-catalog',
          id: 'breed-comparison-spread',
          title: 'Global & Indian Breed Comparison Matrix',
          partId: 7,
        },
        2
      );
      for (const breed of data.breeds) {
        pushEntry(
          {
            kind: 'breed-catalog',
            id: `breed-${breed.id}`,
            title: `Breed Profile: ${breed.name}`,
            subtitle: `${breed.origin} · ${breed.sizeCategory}`,
            partId: 7,
          },
          1
        );
      }
    }

    // Part 12 embeds printable templates & FAQ
    if (part.id === 12) {
      for (const tpl of data.resources) {
        pushEntry(
          {
            kind: 'resource',
            id: `tpl-${tpl.id}`,
            title: tpl.title,
            subtitle: tpl.category,
            partId: 12,
          },
          1
        );
      }
      pushEntry(
        {
          kind: 'resource',
          id: 'faq-section',
          title: 'Frequently Asked Questions',
          partId: 12,
        },
        2
      );
    }
  }

  // Back matter
  pushEntry({ kind: 'back', id: 'references', title: 'References & Bibliography' }, 3);
  pushEntry({ kind: 'back', id: 'glossary', title: 'Glossary of Canine Terminology' }, 4);
  pushEntry({ kind: 'back', id: 'index', title: 'Subject Index' }, 4);
  pushEntry({ kind: 'back', id: 'about-author', title: 'About the Author' }, 1);

  return {
    entries,
    totalPages: cursor - 1,
    chapterPageLookup,
    partPageLookup,
  };
}

export function buildIndexEntries(
  chapters: ChapterContent[],
  chapterPageLookup: Record<string, number>
): IndexEntry[] {
  const map = new Map<string, { term: string; chapterIds: Set<string>; pages: Set<number> }>();

  for (const ch of chapters) {
    const page = chapterPageLookup[ch.id] ?? 1;
    for (const rawTerm of ch.indexTerms) {
      const normalized = rawTerm.trim();
      const key = normalized.toLowerCase();
      if (!map.has(key)) {
        map.set(key, { term: normalized, chapterIds: new Set(), pages: new Set() });
      }
      const bucket = map.get(key)!;
      bucket.chapterIds.add(ch.id);
      bucket.pages.add(page);
    }
  }

  return Array.from(map.values())
    .map((item) => ({
      letter: item.term.charAt(0).toUpperCase(),
      term: item.term,
      chapterIds: Array.from(item.chapterIds),
      pages: Array.from(item.pages).sort((a, b) => a - b),
    }))
    .sort((a, b) => a.term.localeCompare(b.term));
}

export function searchBookContent(
  query: string,
  data: BookManifestInput,
  chapterPageLookup: Record<string, number>
): SearchHit[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return [];

  const hits: SearchHit[] = [];

  for (const part of data.parts) {
    for (const ch of part.chapters) {
      const bodyText = [
        ch.title,
        ch.subtitle,
        ch.quickSummary,
        ...ch.indexTerms,
        ...ch.sections.flatMap((s) => [s.heading, ...s.paragraphs]),
      ]
        .join(' ')
        .toLowerCase();

      if (bodyText.includes(trimmed)) {
        hits.push({
          type: 'chapter',
          id: ch.id,
          title: `${ch.chapterNumber} ${ch.title}`,
          subtitle: `Part ${part.numeral} · ${part.shortTitle}`,
          snippet: ch.quickSummary,
          partId: part.id,
          pageNumber: chapterPageLookup[ch.id],
        });
      }
    }
  }

  for (const b of data.breeds) {
    const text = [b.name, b.origin, b.group, b.summary, b.indiaNotes, ...b.temperament, ...b.commonHealthRisks]
      .join(' ')
      .toLowerCase();
    if (text.includes(trimmed)) {
      hits.push({
        type: 'breed',
        id: b.id,
        title: b.name,
        subtitle: `${b.group} · ${b.origin}`,
        snippet: b.summary,
        partId: 7,
      });
    }
  }

  for (const g of data.glossary) {
    if (g.term.toLowerCase().includes(trimmed) || g.definition.toLowerCase().includes(trimmed)) {
      hits.push({
        type: 'glossary',
        id: g.term,
        title: g.term,
        subtitle: `Glossary · Part ${g.partRef}`,
        snippet: g.definition,
        partId: g.partRef,
      });
    }
  }

  for (const f of data.faqs) {
    if (f.question.toLowerCase().includes(trimmed) || f.answer.toLowerCase().includes(trimmed)) {
      hits.push({
        type: 'faq',
        id: f.question,
        title: f.question,
        subtitle: `FAQ · ${f.category}`,
        snippet: f.answer,
      });
    }
  }

  return hits.slice(0, 40);
}

/**
 * Standard WSAVA / Merck RER formula: RER = 70 * (idealWeightKg ^ 0.75)
 */
export function calculateCanineCalories(
  idealWeightKg: number,
  lifeFactor: number
): CalorieResult {
  const safeWeight = Math.max(0.5, Math.min(120, Number.isFinite(idealWeightKg) ? idealWeightKg : 10));
  const safeFactor = Math.max(0.8, Math.min(4.0, Number.isFinite(lifeFactor) ? lifeFactor : 1.6));
  const rer = Math.round(70 * Math.pow(safeWeight, 0.75));
  const mer = Math.round(rer * safeFactor);
  const treatCapKcal = Math.round(mer * 0.1);
  const baseMealKcal = mer - treatCapKcal;

  return {
    rer,
    mer,
    baseMealKcal,
    treatCapKcal,
    dailyWaterMlMin: Math.round(safeWeight * 50),
    dailyWaterMlMax: Math.round(safeWeight * 60),
    safeWeeklyLossKgMin: Number((safeWeight * 0.01).toFixed(2)),
    safeWeeklyLossKgMax: Number((safeWeight * 0.02).toFixed(2)),
  };
}

/**
 * Pet business unit economics estimator for Part X financial planning.
 */
export function calculateBusinessUnitEconomics(params: {
  monthlyClients: number;
  avgPackagePrice: number;
  variableCostPerClient: number;
  fixedMonthlyOverhead: number;
  taxReservePct: number;
}): BusinessEconomicsResult {
  const clients = Math.max(0, params.monthlyClients);
  const price = Math.max(0, params.avgPackagePrice);
  const varUnit = Math.max(0, params.variableCostPerClient);
  const fixed = Math.max(0, params.fixedMonthlyOverhead);
  const taxPct = Math.max(0, Math.min(50, params.taxReservePct));

  const monthlyRevenue = clients * price;
  const monthlyVariableCost = clients * varUnit;
  const monthlyTotalCost = fixed + monthlyVariableCost;
  const monthlyProfit = monthlyRevenue - monthlyTotalCost;
  const profitMarginPct = monthlyRevenue > 0 ? Number(((monthlyProfit / monthlyRevenue) * 100).toFixed(1)) : 0;
  const taxReserve = monthlyProfit > 0 ? Math.round(monthlyProfit * (taxPct / 100)) : 0;
  const netTakeHome = monthlyProfit - taxReserve;
  const contributionMargin = price - varUnit;
  const breakEvenClients = contributionMargin > 0 ? Math.ceil(fixed / contributionMargin) : 0;

  return {
    monthlyRevenue: Math.round(monthlyRevenue),
    monthlyVariableCost: Math.round(monthlyVariableCost),
    monthlyTotalCost: Math.round(monthlyTotalCost),
    monthlyProfit: Math.round(monthlyProfit),
    profitMarginPct,
    taxReserve,
    netTakeHome: Math.round(netTakeHome),
    breakEvenClients,
    annualRevenue: Math.round(monthlyRevenue * 12),
    annualProfit: Math.round(monthlyProfit * 12),
  };
}

/**
 * Export complete editable Markdown manuscript source document.
 */
export function generateMarkdownManuscript(
  title: string,
  subtitle: string,
  author: AuthorProfile,
  data: BookManifestInput
): string {
  const { totalPages, chapterPageLookup } = buildBookPageMap(data);
  const lines: string[] = [];

  lines.push(`# ${title}`);
  lines.push(`### ${subtitle}`);
  lines.push('');
  lines.push(`**Author:** ${author.name}`);
  lines.push(`**Credentials:** ${author.credentials}`);
  lines.push(`**Publisher:** ${author.publisherName} · ${author.editionLabel} (${author.copyrightYear})`);
  lines.push(`**Estimated A4 Print Length:** ${totalPages} pages`);
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('## Medical & Animal Welfare Disclaimer');
  lines.push(
    'This publication is strictly educational and does not replace veterinary diagnosis, clinical treatment, licensed behavioral assessment, or local legal/tax counsel. Never attempt dangerous home treatments, unverified supplements, aversive punishment tools, or delayed emergency care.'
  );
  lines.push('');
  lines.push('## Dedication');
  lines.push(author.dedication);
  lines.push('');
  lines.push('## Table of Contents');
  for (const part of data.parts) {
    lines.push(`\n### Part ${part.numeral}: ${part.title}`);
    for (const ch of part.chapters) {
      lines.push(`- ${ch.chapterNumber} ${ch.title} (p. ${chapterPageLookup[ch.id] ?? 1})`);
    }
  }
  lines.push('');

  for (const part of data.parts) {
    lines.push('---');
    lines.push(`\n# PART ${part.numeral}: ${part.title.toUpperCase()}`);
    lines.push(`*${part.subtitle}*`);
    lines.push(`\n> "${part.epigraph}" — ${part.epigraphSource}`);
    lines.push(`\n${part.overview}\n`);

    for (const ch of part.chapters) {
      lines.push(`## ${ch.chapterNumber} ${ch.title}`);
      lines.push(`*${ch.subtitle}*\n`);
      lines.push('**Learning Objectives**');
      ch.learningObjectives.forEach((o) => lines.push(`- ${o}`));
      lines.push('');
      for (const sec of ch.sections) {
        lines.push(`### ${sec.heading}`);
        sec.paragraphs.forEach((p) => {
          lines.push(p);
          lines.push('');
        });
        if (sec.table) {
          lines.push(`*${sec.table.caption}*`);
          lines.push(`| ${sec.table.headers.join(' | ')} |`);
          lines.push(`| ${sec.table.headers.map(() => '---').join(' | ')} |`);
          sec.table.rows.forEach((row) => lines.push(`| ${row.join(' | ')} |`));
          lines.push('');
        }
      }
      lines.push(`**${ch.stepsTitle || 'Step-by-Step Protocol'}**`);
      ch.steps.forEach((s, idx) => lines.push(`${idx + 1}. ${s}`));
      lines.push('');
      lines.push(`**${ch.example.label}: ${ch.example.title}**`);
      lines.push(ch.example.narrative);
      lines.push(`*Outcome:* ${ch.example.outcome}\n`);
      lines.push('**Expert Tips:** ' + ch.expertTips.join(' · '));
      lines.push('**Common Mistakes:** ' + ch.commonMistakes.join(' · '));
      lines.push('**Safety Precautions:** ' + ch.safetyPrecautions.join(' · '));
      lines.push(`\n**Quick Summary:** ${ch.quickSummary}`);
      lines.push(`\n**Practical Exercise — ${ch.exercise.title}:** ${ch.exercise.prompt}\n`);
    }

    if (part.id === 7) {
      lines.push('## Complete Breed Profiles A–Z');
      for (const b of data.breeds) {
        lines.push(`### ${b.name} (${b.group})`);
        lines.push(`- **Origin:** ${b.origin} | **Size:** ${b.weightRangeKg} | **Lifespan:** ${b.lifespanYears}`);
        lines.push(`- **Temperament:** ${b.temperament.join(', ')}`);
        lines.push(`- **Exercise:** ${b.exerciseRequirement}`);
        lines.push(`- **Grooming:** ${b.groomingNeeds} — ${b.groomingDetails}`);
        lines.push(`- **Common Health Risks:** ${b.commonHealthRisks.join(', ')}`);
        lines.push(`- **Training Difficulty:** ${b.trainingDifficulty} | **Families:** ${b.familySuitability}`);
        lines.push(`- **Ideal Environment:** ${b.idealEnvironment}`);
        lines.push(`- **Summary:** ${b.summary}`);
        lines.push(`- **India Context:** ${b.indiaNotes}\n`);
      }
    }
  }

  lines.push('---');
  lines.push('\n# References & Bibliography');
  for (const r of data.references) {
    lines.push(`- **${r.organization}** (${r.year}). *${r.title}*. ${r.url} — ${r.note}`);
  }

  lines.push('\n# Glossary');
  for (const g of data.glossary) {
    lines.push(`- **${g.term}:** ${g.definition}`);
  }

  lines.push('\n# About the Author');
  lines.push(`**${author.name}** — ${author.credentials}\n\n${author.bio}\n\nWebsite: ${author.website} | Email: ${author.email}`);

  return lines.join('\n');
}
