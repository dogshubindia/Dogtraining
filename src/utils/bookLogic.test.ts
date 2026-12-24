import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BOOK_PARTS,
  BREED_PROFILES,
  DEFAULT_AUTHOR_PROFILE,
  FAQ_ITEMS,
  GLOSSARY_TERMS,
  REFERENCES,
  RESOURCE_TEMPLATES,
} from '../data/bookAssembly';
import {
  buildBookPageMap,
  buildIndexEntries,
  calculateBusinessUnitEconomics,
  calculateCanineCalories,
  generateMarkdownManuscript,
  searchBookContent,
} from './bookLogic';

const manifest = {
  parts: BOOK_PARTS,
  breeds: BREED_PROFILES,
  resources: RESOURCE_TEMPLATES,
  glossary: GLOSSARY_TERMS,
  faqs: FAQ_ITEMS,
  references: REFERENCES,
};

test('complete manuscript contains all 12 parts and meets 250+ A4 page requirement', () => {
  assert.equal(BOOK_PARTS.length, 12);
  const pageMap = buildBookPageMap(manifest);
  assert.ok(pageMap.totalPages >= 250, `Expected >=250 pages, got ${pageMap.totalPages}`);
  assert.ok(pageMap.chapterPageLookup['ch-1-1'] > 10);
  assert.ok(pageMap.partPageLookup[12] > pageMap.partPageLookup[1]);
});

test('breed encyclopedia includes required global and Indian native breeds', () => {
  const names = BREED_PROFILES.map((b) => b.name.toLowerCase());
  const required = ['labrador', 'golden retriever', 'german shepherd', 'beagle', 'poodle', 'pug', 'rottweiler', 'doberman', 'husky', 'indian pariah', 'rajapalayam', 'mudhol'];
  for (const r of required) {
    assert.ok(names.some((n) => n.includes(r)), `Missing required breed: ${r}`);
  }
});

test('searchBookContent finds chapters, breeds, glossary, and FAQs accurately', () => {
  const { chapterPageLookup } = buildBookPageMap(manifest);
  const xylitolHits = searchBookContent('xylitol', manifest, chapterPageLookup);
  assert.ok(xylitolHits.length >= 2);
  const mudholHits = searchBookContent('mudhol', manifest, chapterPageLookup);
  assert.ok(mudholHits.some((h) => h.type === 'breed'));
});

test('buildIndexEntries groups alphabetical index terms with sorted page numbers', () => {
  const chapters = BOOK_PARTS.flatMap((p) => p.chapters);
  const { chapterPageLookup } = buildBookPageMap(manifest);
  const idx = buildIndexEntries(chapters, chapterPageLookup);
  assert.ok(idx.length >= 100);
  assert.equal(idx[0].term.localeCompare(idx[1].term) <= 0, true);
});

test('calculateCanineCalories computes accurate WSAVA RER/MER and 10% treat cap', () => {
  const res = calculateCanineCalories(10, 1.6);
  // 70 * 10^0.75 = 393.64 -> 394
  assert.equal(res.rer, 394);
  assert.equal(res.mer, 630);
  assert.equal(res.treatCapKcal, 63);
  assert.equal(res.baseMealKcal, 567);
  assert.equal(res.dailyWaterMlMin, 500);
  assert.equal(res.dailyWaterMlMax, 600);
});

test('calculateBusinessUnitEconomics computes profit, margin, tax reserve, and break-even', () => {
  const econ = calculateBusinessUnitEconomics({
    monthlyClients: 20,
    avgPackagePrice: 5000,
    variableCostPerClient: 500,
    fixedMonthlyOverhead: 30000,
    taxReservePct: 20,
  });
  assert.equal(econ.monthlyRevenue, 100000);
  assert.equal(econ.monthlyVariableCost, 10000);
  assert.equal(econ.monthlyTotalCost, 40000);
  assert.equal(econ.monthlyProfit, 60000);
  assert.equal(econ.profitMarginPct, 60);
  assert.equal(econ.taxReserve, 12000);
  assert.equal(econ.netTakeHome, 48000);
  assert.equal(econ.breakEvenClients, 7);
});

test('generateMarkdownManuscript produces structured editable source containing disclaimer and bibliography', () => {
  const md = generateMarkdownManuscript(
    'The Complete Dog Mastery Guide',
    'Premium Edition',
    DEFAULT_AUTHOR_PROFILE,
    manifest
  );
  assert.ok(md.includes('Medical & Animal Welfare Disclaimer'));
  assert.ok(md.includes('PART XII: PROFESSIONAL RESOURCES'));
  assert.ok(md.includes('References & Bibliography'));
  assert.ok(md.includes('https://wsava.org/'));
});
