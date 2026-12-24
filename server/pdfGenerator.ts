import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';
import type { AuthorProfile } from '../src/data/types.ts';
import {
  ALL_CHAPTERS,
  BOOK_PARTS,
  BOOK_SUBTITLE,
  BOOK_TITLE,
  BREED_PROFILES,
  DEFAULT_AUTHOR_PROFILE,
  FAQ_ITEMS,
  GLOSSARY_TERMS,
  REFERENCES,
  RESOURCE_TEMPLATES,
} from '../src/data/bookAssembly.ts';
import { BOOK_IMAGES } from '../src/data/images.ts';
import { buildBookPageMap, buildIndexEntries } from '../src/utils/bookLogic.ts';

const NAVY = '#0F1F3A';
const NAVY_MID = '#182D50';
const CREAM = '#F7F3EA';
const PAPER = '#FFFFFF';
const CARD_BG = '#FDFBF7';
const GOLD = '#B48A3E';
const GOLD_LIGHT = '#E6D3A8';
const INK = '#1C2331';
const MUTED = '#5B6678';
const RULE = '#DDD1B8';
const GREEN = '#1F5C44';
const RED = '#8E2F2F';

const PAGE_W = 595.28; // A4 width in pt
const PAGE_H = 841.89; // A4 height in pt
const MARGIN_X = 48;
const MARGIN_TOP = 54;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

function resolveLocalImagePath(src: string): string | null {
  const cleanRel = src.replace(/^\/+/, '');
  const candidate = path.resolve(process.cwd(), cleanRel);
  if (fs.existsSync(candidate)) return candidate;
  const distCandidate = path.resolve(process.cwd(), 'dist', cleanRel);
  if (fs.existsSync(distCandidate)) return distCandidate;
  return null;
}

const PART_IMAGE_MAP: Record<number, string> = {
  1: 'salesHero',
  2: 'training',
  3: 'vetCare',
  4: 'nutrition',
  5: 'grooming',
  6: 'puppy',
  7: 'indianBreeds',
  8: 'behaviorCalm',
  9: 'rescueDog',
  10: 'dogBusiness',
  11: 'firstAidKit',
  12: 'careJournal',
};

const CHAPTER_IMAGE_MAP: Record<number, string> = {
  1: 'canineBodyLanguage',
  2: 'behaviorCalm',
  3: 'firstAidKit',
  4: 'careJournal',
  5: 'canineBodyLanguage',
  6: 'seniorBond',
  7: 'rescueDog',
  8: 'training',
  9: 'seniorBond',
  10: 'careJournal',
  11: 'vetCare',
  12: 'ebookMockup',
};

function drawFramedPdfImage(
  doc: PDFKit.PDFDocument,
  imgPath: string | null,
  x: number,
  y: number,
  w: number,
  h: number,
  borderColor = GOLD
) {
  if (!imgPath) return false;
  try {
    doc.save();
    doc.rect(x, y, w, h).clip();
    doc.image(imgPath, x, y, { cover: [w, h], align: 'center', valign: 'center' });
    doc.restore();
    doc.save().strokeColor(borderColor).lineWidth(0.8).rect(x, y, w, h).stroke().restore();
    return true;
  } catch {
    return false;
  }
}

function drawRunningHeaderFooter(
  doc: PDFKit.PDFDocument,
  pageNumber: number,
  totalPages: number,
  leftLabel: string,
  rightLabel: string
) {
  const prevTop = doc.page.margins.top;
  const prevBottom = doc.page.margins.bottom;
  doc.page.margins.top = 0;
  doc.page.margins.bottom = 0;

  doc.save();
  doc.strokeColor(RULE).lineWidth(0.5).moveTo(MARGIN_X, 34).lineTo(PAGE_W - MARGIN_X, 34).stroke();
  doc.fillColor(MUTED).font('Helvetica').fontSize(7.5);
  doc.text(leftLabel.toUpperCase(), MARGIN_X, 22, { width: CONTENT_W * 0.65, height: 12, lineBreak: false, ellipsis: true });
  doc.text(rightLabel.toUpperCase(), PAGE_W - MARGIN_X - 200, 22, { width: 200, height: 12, align: 'right', lineBreak: false, ellipsis: true });

  // Bottom rule + footer
  doc.strokeColor(RULE).lineWidth(0.5).moveTo(MARGIN_X, PAGE_H - 38).lineTo(PAGE_W - MARGIN_X, PAGE_H - 38).stroke();
  doc.fillColor(MUTED).font('Helvetica').fontSize(7.5);
  doc.text(BOOK_TITLE, MARGIN_X, PAGE_H - 30, { width: 260, height: 12, lineBreak: false, ellipsis: true });
  doc.fillColor(NAVY).font('Helvetica-Bold').fontSize(8);
  doc.text(`${pageNumber} / ${totalPages}`, PAGE_W - MARGIN_X - 80, PAGE_H - 30, {
    width: 80,
    height: 12,
    align: 'right',
    lineBreak: false,
  });
  doc.restore();

  doc.page.margins.top = prevTop;
  doc.page.margins.bottom = prevBottom;
}

function drawSmallBorderedBox(
  doc: PDFKit.PDFDocument,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  stroke = RULE
) {
  doc.save().fillColor(fill).strokeColor(stroke).lineWidth(0.6).rect(x, y, w, h).fillAndStroke().restore();
}

/**
 * Generates a real, high-resolution, searchable, clickable-TOC, bookmarked A4 PDF
 * matching The Complete Dog Mastery Guide premium design system.
 */
export async function generateBookPdfBuffer(authorInput?: Partial<AuthorProfile>): Promise<Buffer> {
  const author: AuthorProfile = { ...DEFAULT_AUTHOR_PROFILE, ...(authorInput ?? {}) };

  const manifest = {
    parts: BOOK_PARTS,
    breeds: BREED_PROFILES,
    resources: RESOURCE_TEMPLATES,
    glossary: GLOSSARY_TERMS,
    faqs: FAQ_ITEMS,
    references: REFERENCES,
  };
  const pageMap = buildBookPageMap(manifest);
  const indexEntries = buildIndexEntries(ALL_CHAPTERS, pageMap.chapterPageLookup);

  return new Promise<Buffer>((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4',
      // Use zero top/bottom margins so PDFKit never spawns phantom blank overflow pages;
      // every page block positions content explicitly within [MARGIN_TOP .. PAGE_H - 48].
      margins: { top: 0, bottom: 0, left: MARGIN_X, right: MARGIN_X },
      bufferPages: true,
      autoFirstPage: true,
      info: {
        Title: BOOK_TITLE,
        Author: author.name,
        Subject: BOOK_SUBTITLE,
        Keywords: 'dogs, dog training, veterinary care, dog nutrition, grooming, breeds, pet business',
        Creator: 'The Complete Dog Mastery Guide Publishing Engine',
      },
    });

    const chunks: Buffer[] = [];
    doc.on('data', (chunk: Buffer) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    // Track header/footer labels per physical page index (0-based)
    const pageMeta: Array<{ skipChrome?: boolean; left: string; right: string }> = [];
    const registerMeta = (left: string, right: string, skipChrome = false) => {
      pageMeta.push({ skipChrome, left, right });
    };

    const addStyledPage = (left: string, right: string, skipChrome = false) => {
      doc.addPage({ size: 'A4', margins: { top: 0, bottom: 0, left: MARGIN_X, right: MARGIN_X } });
      doc.x = MARGIN_X;
      doc.y = MARGIN_TOP;
      registerMeta(left, right, skipChrome);
    };

    const rootOutline = doc.outline;
    const namedDestinations: Record<string, string> = {};

    // -------------------------------------------------------------------------
    // PAGE 1: PREMIUM HARDCOVER FRONT COVER
    // -------------------------------------------------------------------------
    registerMeta('', '', true);
    doc.rect(0, 0, PAGE_W, PAGE_H).fill(NAVY);

    const coverPath = resolveLocalImagePath(BOOK_IMAGES.cover.src);
    if (coverPath) {
      try {
        doc.image(coverPath, 0, 0, { cover: [PAGE_W, PAGE_H], align: 'center', valign: 'center' });
        // Rich editorial dark scrim for effortless text contrast
        doc.save().fillOpacity(0.58).fillColor('#0A1529').rect(0, 0, PAGE_W, PAGE_H).fill().restore();
      } catch {
        // Retain solid deep navy cover gracefully if image cannot decode
      }
    }

    // Gold hairline frame
    doc.save().strokeColor(GOLD_LIGHT).lineWidth(1).strokeOpacity(0.65).rect(28, 28, PAGE_W - 56, PAGE_H - 56).stroke().restore();
    doc.save().strokeColor(GOLD).lineWidth(0.5).strokeOpacity(0.45).rect(34, 34, PAGE_W - 68, PAGE_H - 68).stroke().restore();

    doc.fillColor(GOLD_LIGHT).font('Helvetica-Bold').fontSize(9.5);
    doc.text(author.editionLabel.toUpperCase(), 60, 88, { width: PAGE_W - 120, align: 'center', characterSpacing: 2 });

    doc.save().strokeColor(GOLD).lineWidth(1).moveTo(PAGE_W / 2 - 42, 114).lineTo(PAGE_W / 2 + 42, 114).stroke().restore();

    doc.fillColor('#FDFBF7').font('Times-Bold').fontSize(44);
    doc.text('The Complete', 60, PAGE_H - 300, { width: PAGE_W - 120, align: 'center' });
    doc.text('Dog Mastery Guide', 60, PAGE_H - 250, { width: PAGE_W - 120, align: 'center' });

    doc.fillColor(GOLD_LIGHT).font('Times-Italic').fontSize(13);
    doc.text(BOOK_SUBTITLE, 84, PAGE_H - 182, { width: PAGE_W - 168, align: 'center', lineGap: 4 });

    doc.save().strokeColor(GOLD).lineWidth(1).moveTo(PAGE_W / 2 - 50, PAGE_H - 126).lineTo(PAGE_W / 2 + 50, PAGE_H - 126).stroke().restore();

    doc.fillColor(CREAM).font('Helvetica-Bold').fontSize(10.5);
    doc.text(author.name.toUpperCase(), 60, PAGE_H - 108, { width: PAGE_W - 120, align: 'center', characterSpacing: 1.5 });
    doc.fillColor(GOLD_LIGHT).font('Helvetica').fontSize(8);
    doc.text(`${author.publisherName} · ${author.copyrightYear}`, 60, PAGE_H - 90, { width: PAGE_W - 120, align: 'center' });

    rootOutline.addItem('Front Cover');

    // -------------------------------------------------------------------------
    // PAGE 2: TITLE PAGE
    // -------------------------------------------------------------------------
    addStyledPage('Front Matter', 'Title Page', true);
    doc.rect(0, 0, PAGE_W, PAGE_H).fill(CARD_BG);
    doc.fillColor(GOLD).font('Helvetica-Bold').fontSize(9);
    doc.text(author.editionLabel.toUpperCase(), MARGIN_X, 170, { width: CONTENT_W, align: 'center', characterSpacing: 2 });
    doc.fillColor(NAVY).font('Times-Bold').fontSize(36);
    doc.text(BOOK_TITLE, MARGIN_X, 220, { width: CONTENT_W, align: 'center' });
    doc.fillColor(MUTED).font('Times-Italic').fontSize(13);
    doc.text(BOOK_SUBTITLE, MARGIN_X + 36, 305, { width: CONTENT_W - 72, align: 'center', lineGap: 5 });
    doc.save().strokeColor(GOLD).lineWidth(1.2).moveTo(PAGE_W / 2 - 48, 390).lineTo(PAGE_W / 2 + 48, 390).stroke().restore();
    doc.fillColor(NAVY).font('Times-Roman').fontSize(18);
    doc.text(author.name, MARGIN_X, 430, { width: CONTENT_W, align: 'center' });
    doc.fillColor(MUTED).font('Helvetica').fontSize(9.5);
    doc.text(author.credentials, MARGIN_X + 40, 456, { width: CONTENT_W - 80, align: 'center' });
    drawFramedPdfImage(doc, resolveLocalImagePath(BOOK_IMAGES.ebookMockup.src), MARGIN_X + 95, 492, CONTENT_W - 190, 152, GOLD);
    doc.fillColor(INK).font('Helvetica-Bold').fontSize(9);
    doc.text(`${author.publisherName} · ${author.city}`, MARGIN_X, 680, { width: CONTENT_W, align: 'center' });
    doc.fillColor(MUTED).font('Helvetica').fontSize(8.5);
    doc.text(`${author.website}  ·  ${author.email}`, MARGIN_X, 698, { width: CONTENT_W, align: 'center' });

    // -------------------------------------------------------------------------
    // PAGE 3: COPYRIGHT PAGE
    // -------------------------------------------------------------------------
    addStyledPage('Front Matter', 'Copyright');
    doc.fillColor(GOLD).font('Helvetica-Bold').fontSize(8.5).text('EDITION & COPYRIGHT NOTICE', MARGIN_X, 90, { characterSpacing: 1.4 });
    doc.fillColor(NAVY).font('Times-Bold').fontSize(26).text('Copyright Information', MARGIN_X, 112);
    doc.fillColor(INK).font('Times-Roman').fontSize(11).lineGap(5);
    doc.text(`© ${author.copyrightYear} ${author.name} / ${author.publisherName}. All rights reserved.`, MARGIN_X, 168, { width: CONTENT_W });
    doc.moveDown(0.8);
    doc.text(
      'No portion of this publication may be reproduced, resold, transmitted, or stored in a retrieval system without prior written permission from the copyright holder, except brief review citations and personal household printing of Part XII care checklists and trackers.',
      { width: CONTENT_W }
    );
    doc.moveDown(0.8);
    doc.text(
      `Edition Specification: A4 Portrait (${PAGE_W.toFixed(0)} × ${PAGE_H.toFixed(0)} pt) · Twelve Parts · 116 Chapters · 24 Breed Profiles · 11 Practical Templates · Embedded Photography & Vector Layout · Clickable Table of Contents & Bookmarks.`,
      { width: CONTENT_W }
    );
    doc.moveDown(0.8);
    doc.text(`Publisher Contact: ${author.email}  ·  ${author.website}`, { width: CONTENT_W });
    drawFramedPdfImage(doc, resolveLocalImagePath(BOOK_IMAGES.salesHero.src), MARGIN_X, 385, CONTENT_W, 255, GOLD);
    doc.fillColor(MUTED).font('Times-Italic').fontSize(9).text('Illustrated International Edition — Humane Training, Preventive Health & Lifelong Care.', MARGIN_X, 650, { width: CONTENT_W, align: 'center' });

    // -------------------------------------------------------------------------
    // PAGE 4: MEDICAL & ANIMAL WELFARE DISCLAIMER
    // -------------------------------------------------------------------------
    addStyledPage('Front Matter', 'Disclaimer');
    drawSmallBorderedBox(doc, MARGIN_X, 92, CONTENT_W, 410, CARD_BG, GOLD);
    doc.fillColor(GOLD).font('Helvetica-Bold').fontSize(9).text('IMPORTANT NOTICE', MARGIN_X + 24, 118, { characterSpacing: 1.6 });
    doc.fillColor(NAVY).font('Times-Bold').fontSize(24).text('Medical, Behavioral & Legal Disclaimer', MARGIN_X + 24, 138, { width: CONTENT_W - 48 });
    doc.fillColor(INK).font('Times-Roman').fontSize(11).lineGap(5);
    doc.text(
      'This publication is strictly educational. Nothing within these pages replaces professional veterinary diagnosis, emergency treatment, individualized nutritionist formulation, licensed behavioral assessment, or local legal and tax advice.',
      MARGIN_X + 24,
      188,
      { width: CONTENT_W - 48 }
    );
    doc.moveDown(0.9);
    doc.text(
      'Animal Welfare Standard: This guide exclusively promotes humane, reward-based training grounded in modern behavioral science (AVSAB, RSPCA, AVMA). It firmly opposes punishment-based abuse, prong/choke/shock collars, dangerous home remedies, unverified supplements, and delaying emergency veterinary care.',
      { width: CONTENT_W - 48 }
    );
    doc.moveDown(0.9);
    doc.text(
      'Nutrition Accuracy: Do not treat generic homemade recipes as nutritionally complete without formulation by a qualified veterinary nutritionist. Raw feeding carries documented zoonotic pathogen risks.',
      { width: CONTENT_W - 48 }
    );
    doc.moveDown(0.9);
    doc.text(
      'Educational Scenarios & Business Law: Hypothetical scenarios in Part XI and in-chapter boxes are explicitly labeled. Business and India regulatory mentions (AWBI, PCA Rules, FSSAI, municipal licenses) provide general orientation only—verify current laws locally.',
      { width: CONTENT_W - 48 }
    );

    // -------------------------------------------------------------------------
    // PAGE 5: DEDICATION
    // -------------------------------------------------------------------------
    addStyledPage('Front Matter', 'Dedication');
    doc.fillColor(GOLD).font('Helvetica-Bold').fontSize(9).text('DEDICATION', MARGIN_X, 270, { width: CONTENT_W, align: 'center', characterSpacing: 2 });
    doc.save().strokeColor(GOLD).lineWidth(0.8).moveTo(PAGE_W / 2 - 36, 294).lineTo(PAGE_W / 2 + 36, 294).stroke().restore();
    doc.fillColor(NAVY).font('Times-Italic').fontSize(18).lineGap(8);
    doc.text(`“${author.dedication}”`, MARGIN_X + 46, 326, { width: CONTENT_W - 92, align: 'center' });

    // -------------------------------------------------------------------------
    // PAGE 6–7: FOREWORD & HOW TO USE THIS GUIDE
    // -------------------------------------------------------------------------
    addStyledPage('Front Matter', 'Foreword');
    doc.fillColor(GOLD).font('Helvetica-Bold').fontSize(8.5).text('FOREWORD', MARGIN_X, 74, { characterSpacing: 1.5 });
    doc.fillColor(NAVY).font('Times-Bold').fontSize(28).text('A Calm, Humane Standard for Lifelong Stewardship', MARGIN_X, 94, { width: CONTENT_W });
    doc.fillColor(INK).font('Times-Roman').fontSize(11).lineGap(5.5);
    doc.text(
      'Across millennia, dogs have walked beside human families as sentinels, working allies, guides, healers, and cherished companions. Yet modern guardians often encounter contradictory noise: harsh dominance advice, fad unformulated diets, impulsive breed choices mismatched to climate, and unregulated pet-business promises.',
      MARGIN_X,
      172,
      { width: CONTENT_W }
    );
    doc.moveDown(0.9);
    doc.text(
      'The Complete Dog Mastery Guide brings trusted, evidence-based knowledge together under one roof in simple, clear English. Whether you are welcoming an eight-week-old puppy into a high-rise apartment, adopting a gentle senior rescue, mastering India’s remarkable indigenous breeds, or launching an ethical pet venture, every chapter translates scientific consensus into daily action.',
      { width: CONTENT_W }
    );
    doc.moveDown(0.9);
    doc.text(
      'Move thoughtfully through these pages. Keep your veterinarian close as your medical partner, prioritize kindness over force in every training repetition, measure meals accurately, and print Part XII’s checklists wherever everyday habits happen.',
      { width: CONTENT_W }
    );

    addStyledPage('Front Matter', 'How to Use This Guide');
    doc.fillColor(NAVY).font('Times-Bold').fontSize(22).text('Architecture of This Twelve-Part Edition', MARGIN_X, 76);
    let yRow = 122;
    for (const part of BOOK_PARTS) {
      drawSmallBorderedBox(doc, MARGIN_X, yRow, CONTENT_W, 44, yRow % 88 === 0 ? CARD_BG : PAPER, '#EDE5D4');
      doc.fillColor(GOLD).font('Helvetica-Bold').fontSize(9).text(`PART ${part.numeral}`, MARGIN_X + 12, yRow + 10);
      doc.fillColor(NAVY).font('Times-Bold').fontSize(12).text(part.title, MARGIN_X + 76, yRow + 8, { width: 320 });
      doc.fillColor(MUTED).font('Helvetica').fontSize(8.2).text(`${part.chapters.length} chapters  ·  p. ${pageMap.partPageLookup[part.id]}`, PAGE_W - MARGIN_X - 110, yRow + 11, { width: 98, align: 'right' });
      doc.fillColor(MUTED).font('Times-Italic').fontSize(8.8).text(part.subtitle, MARGIN_X + 76, yRow + 25, { width: CONTENT_W - 92, lineBreak: false });
      yRow += 52;
    }

    // -------------------------------------------------------------------------
    // PAGES 8–11: CLICKABLE TABLE OF CONTENTS (4 spacious pages)
    // -------------------------------------------------------------------------
    const tocOutline = rootOutline.addItem('Table of Contents');
    const tocChunkSizes = [3, 3, 3, 3]; // 12 parts spread cleanly across 4 pages
    let pIdx = 0;
    for (let tPage = 0; tPage < 4; tPage++) {
      addStyledPage('Front Matter', `Table of Contents (${tPage + 1}/4)`);
      if (tPage === 0) {
        doc.fillColor(GOLD).font('Helvetica-Bold').fontSize(8.5).text('CLICKABLE PUBLICATION INDEX', MARGIN_X, 62, { characterSpacing: 1.5 });
        doc.fillColor(NAVY).font('Times-Bold').fontSize(26).text('Table of Contents', MARGIN_X, 78);
      } else {
        doc.fillColor(NAVY).font('Times-Bold').fontSize(16).text('Table of Contents (Continued)', MARGIN_X, 64);
      }

      let curY = tPage === 0 ? 118 : 98;
      const count = tocChunkSizes[tPage];
      const slice = BOOK_PARTS.slice(pIdx, pIdx + count);
      pIdx += count;

      for (const part of slice) {
        if (curY > PAGE_H - 90) break;
        doc.fillColor(NAVY).font('Times-Bold').fontSize(11.5);
        doc.text(`PART ${part.numeral}: ${part.title}`, MARGIN_X, curY, { width: CONTENT_W - 50 });
        doc.fillColor(GOLD).font('Helvetica-Bold').fontSize(9);
        doc.text(`${pageMap.partPageLookup[part.id]}`, PAGE_W - MARGIN_X - 45, curY + 1, { width: 45, align: 'right' });
        curY += 16;
        doc.save().strokeColor(GOLD).lineWidth(0.6).moveTo(MARGIN_X, curY).lineTo(PAGE_W - MARGIN_X, curY).stroke().restore();
        curY += 5;

        for (const ch of part.chapters) {
          if (curY > PAGE_H - 58) break;
          const destPage = pageMap.chapterPageLookup[ch.id];
          namedDestinations[ch.id] = `dest_${ch.id}`;
          doc.fillColor(INK).font('Times-Roman').fontSize(9.2);
          doc.text(`${ch.chapterNumber}  ${ch.title}`, MARGIN_X + 10, curY, {
            width: CONTENT_W - 60,
            goTo: `dest_${ch.id}`,
            lineBreak: false,
          } as PDFKit.Mixins.TextOptions);
          doc.fillColor(MUTED).font('Helvetica').fontSize(8.5);
          doc.text(`${destPage}`, PAGE_W - MARGIN_X - 45, curY + 0.5, { width: 45, align: 'right', lineBreak: false });
          curY += 13.5;
        }
        curY += 8;
      }
    }
    void tocOutline;

    // -------------------------------------------------------------------------
    // PARTS 1–12: FULL OPENER + ALL 116 CHAPTERS + BREED ATLAS + TEMPLATES
    // -------------------------------------------------------------------------
    for (const part of BOOK_PARTS) {
      const partOutline = rootOutline.addItem(`Part ${part.numeral}: ${part.title}`);

      // Part Opener Page (Luxury Deep Navy Editorial Spread)
      addStyledPage(`Part ${part.numeral}`, part.title, true);
      doc.rect(0, 0, PAGE_W, PAGE_H).fill(NAVY);
      doc.save().strokeColor(GOLD_LIGHT).strokeOpacity(0.35).lineWidth(0.9).rect(32, 32, PAGE_W - 64, PAGE_H - 64).stroke().restore();

      const partImgKey = part.coverImageId ?? PART_IMAGE_MAP[part.id] ?? 'salesHero';
      const partImgAsset = BOOK_IMAGES[partImgKey] ?? BOOK_IMAGES.salesHero;
      const partImgPath = resolveLocalImagePath(partImgAsset.src);
      const drewOpener = drawFramedPdfImage(doc, partImgPath, MARGIN_X + 10, 74, CONTENT_W - 20, 260, GOLD_LIGHT);

      const textStartY = drewOpener ? 368 : 220;
      doc.fillColor(GOLD_LIGHT).font('Helvetica-Bold').fontSize(10);
      doc.text(`PART ${part.numeral}`, MARGIN_X, textStartY, { width: CONTENT_W, align: 'center', characterSpacing: 3 });

      doc.fillColor('#FDFBF7').font('Times-Bold').fontSize(34);
      doc.text(part.title, MARGIN_X + 20, textStartY + 26, { width: CONTENT_W - 40, align: 'center' });

      doc.fillColor(GOLD_LIGHT).font('Times-Italic').fontSize(12.5);
      doc.text(part.subtitle, MARGIN_X + 46, textStartY + 86, { width: CONTENT_W - 92, align: 'center', lineGap: 4 });

      doc.save().strokeColor(GOLD).lineWidth(1).moveTo(PAGE_W / 2 - 44, textStartY + 148).lineTo(PAGE_W / 2 + 44, textStartY + 148).stroke().restore();

      doc.fillColor(CREAM).font('Times-Roman').fontSize(11).lineGap(5);
      doc.text(part.overview, MARGIN_X + 38, textStartY + 174, { width: CONTENT_W - 76, align: 'center' });

      doc.fillColor(GOLD_LIGHT).font('Times-Italic').fontSize(10.5);
      doc.text(`“${part.epigraph}” — ${part.epigraphSource}`, MARGIN_X + 54, PAGE_H - 118, { width: CONTENT_W - 108, align: 'center', lineGap: 3 });

      // Chapters
      for (const ch of part.chapters) {
        partOutline.addItem(`${ch.chapterNumber} ${ch.title}`);
        addStyledPage(`Part ${part.numeral} · ${part.shortTitle}`, `Chapter ${ch.chapterNumber}`);
        doc.addNamedDestination(`dest_${ch.id}`);

        // Chapter Page A: Objectives, Narrative, Photo/Table
        doc.fillColor(GOLD).font('Helvetica-Bold').fontSize(8.2);
        doc.text(`CHAPTER ${ch.chapterNumber}  ·  PART ${part.numeral}`, MARGIN_X, 54, { characterSpacing: 1.4 });
        doc.fillColor(NAVY).font('Times-Bold').fontSize(22);
        doc.text(ch.title, MARGIN_X, 68, { width: CONTENT_W });
        let y = doc.y + 4;
        doc.fillColor(MUTED).font('Times-Italic').fontSize(10.5);
        doc.text(ch.subtitle, MARGIN_X, y, { width: CONTENT_W });
        y = doc.y + 10;
        doc.save().strokeColor(GOLD).lineWidth(0.8).moveTo(MARGIN_X, y).lineTo(PAGE_W - MARGIN_X, y).stroke().restore();
        y += 12;

        // Learning objectives box
        const objHeight = 28 + ch.learningObjectives.length * 14.5;
        drawSmallBorderedBox(doc, MARGIN_X, y, CONTENT_W, objHeight, CARD_BG, RULE);
        doc.fillColor(GOLD).font('Helvetica-Bold').fontSize(7.8).text('LEARNING OBJECTIVES', MARGIN_X + 12, y + 9, { characterSpacing: 1.2 });
        let objY = y + 22;
        for (let i = 0; i < ch.learningObjectives.length; i++) {
          doc.fillColor(INK).font('Times-Roman').fontSize(9.2).text(`•  ${ch.learningObjectives[i]}`, MARGIN_X + 12, objY, { width: CONTENT_W - 24 });
          objY = doc.y + 2;
        }
        y += objHeight + 14;

        // Inline chapter photograph (uses explicit ch.imageId or Part lead chapter image)
        const inlineImgKey = ch.imageId ?? (ch === part.chapters[0] ? CHAPTER_IMAGE_MAP[part.id] : undefined);
        if (inlineImgKey && BOOK_IMAGES[inlineImgKey]) {
          const chAsset = BOOK_IMAGES[inlineImgKey];
          const chPath = resolveLocalImagePath(chAsset.src);
          if (chPath && y < 480) {
            if (drawFramedPdfImage(doc, chPath, MARGIN_X, y, CONTENT_W * 0.68, 162, GOLD)) {
              doc.fillColor(MUTED).font('Times-Italic').fontSize(7.8).text(`${chAsset.figureNumber} — ${chAsset.caption}`, MARGIN_X + CONTENT_W * 0.71, y + 14, { width: CONTENT_W * 0.29, lineGap: 2 });
              y += 174;
            }
          }
        }

        // Sections prose
        for (const sec of ch.sections) {
          if (y > PAGE_H - 120) break;
          doc.fillColor(NAVY).font('Times-Bold').fontSize(13).text(sec.heading, MARGIN_X, y, { width: CONTENT_W });
          y = doc.y + 4;
          for (const para of sec.paragraphs) {
            if (y > PAGE_H - 72) break;
            doc.fillColor(INK).font('Times-Roman').fontSize(9.8).lineGap(3.2).text(para, MARGIN_X, y, { width: CONTENT_W, align: 'left' });
            y = doc.y + 7;
          }

          if (sec.table && y < PAGE_H - 135) {
            doc.fillColor(NAVY).font('Helvetica-Bold').fontSize(8).text(sec.table.caption, MARGIN_X, y + 2, { width: CONTENT_W });
            y = doc.y + 5;
            const colW = CONTENT_W / sec.table.headers.length;
            drawSmallBorderedBox(doc, MARGIN_X, y, CONTENT_W, 18, NAVY, NAVY);
            sec.table.headers.forEach((h, hi) => {
              doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(7.5).text(h, MARGIN_X + hi * colW + 5, y + 5, { width: colW - 10, lineBreak: false });
            });
            y += 18;
            for (let ri = 0; ri < sec.table.rows.length; ri++) {
              if (y > PAGE_H - 64) break;
              const row = sec.table.rows[ri];
              drawSmallBorderedBox(doc, MARGIN_X, y, CONTENT_W, 22, ri % 2 === 0 ? PAPER : CARD_BG, '#E5DCC9');
              row.forEach((cell, ci) => {
                doc.fillColor(ci === 0 ? NAVY : INK).font(ci === 0 ? 'Helvetica-Bold' : 'Helvetica').fontSize(7.1).text(cell, MARGIN_X + ci * colW + 5, y + 5, { width: colW - 10, height: 15 });
              });
              y += 22;
            }
            y += 8;
          }
        }

        // Chapter Page B: Action Protocol, Practical Example, Tips/Mistakes/Safety, Summary, Exercise
        addStyledPage(`Part ${part.numeral} · ${part.shortTitle}`, `${ch.chapterNumber} Practice`);
        y = 54;
        doc.fillColor(NAVY).font('Times-Bold').fontSize(13.5).text(ch.stepsTitle || 'Step-by-Step Protocol', MARGIN_X, y, { width: CONTENT_W });
        y = doc.y + 6;
        ch.steps.forEach((step, si) => {
          if (y > 290) return;
          doc.save().fillColor(NAVY).rect(MARGIN_X, y, 15, 15).fill().restore();
          doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(8).text(`${si + 1}`, MARGIN_X, y + 3.5, { width: 15, align: 'center', lineBreak: false });
          doc.fillColor(INK).font('Times-Roman').fontSize(9.2).lineGap(2.2).text(step, MARGIN_X + 23, y + 1, { width: CONTENT_W - 23 });
          y = Math.max(y + 19, doc.y + 5);
        });

        y += 8;
        // Practical example box (measured height so outcome never collides with prose)
        doc.font('Times-Roman').fontSize(9).lineGap(2.2);
        const narrH = doc.heightOfString(ch.example.narrative, { width: CONTENT_W - 28, lineGap: 2.2 });
        doc.font('Helvetica-Bold').fontSize(7.8);
        const outH = doc.heightOfString(`Outcome: ${ch.example.outcome}`, { width: CONTENT_W - 28 });
        const exTextH = Math.max(70, narrH + outH + 52);
        drawSmallBorderedBox(doc, MARGIN_X, y, CONTENT_W, exTextH, CARD_BG, GOLD);
        doc.fillColor(GOLD).font('Helvetica-Bold').fontSize(7.3).text(ch.example.label.toUpperCase(), MARGIN_X + 14, y + 9, { characterSpacing: 1.1 });
        doc.fillColor(NAVY).font('Times-Bold').fontSize(11.5).text(ch.example.title, MARGIN_X + 14, y + 21, { width: CONTENT_W - 28 });
        doc.fillColor(INK).font('Times-Roman').fontSize(9).lineGap(2.2).text(ch.example.narrative, MARGIN_X + 14, y + 37, { width: CONTENT_W - 28 });
        doc.fillColor(GREEN).font('Helvetica-Bold').fontSize(7.8).text(`Outcome: ${ch.example.outcome}`, MARGIN_X + 14, y + exTextH - outH - 8, { width: CONTENT_W - 28 });
        y += exTextH + 12;

        // 3-column Tips / Mistakes / Safety (measured max column height)
        const col3W = (CONTENT_W - 20) / 3;
        const cols = [
          { title: 'EXPERT TIPS', accent: GOLD, items: ch.expertTips },
          { title: 'COMMON MISTAKES', accent: NAVY, items: ch.commonMistakes },
          { title: 'SAFETY PRECAUTIONS', accent: RED, items: ch.safetyPrecautions },
        ];
        let maxColEndY = y + 60;
        cols.forEach((col, ci) => {
          const cx = MARGIN_X + ci * (col3W + 10);
          doc.save().strokeColor(col.accent).lineWidth(2).moveTo(cx, y).lineTo(cx + col3W, y).stroke().restore();
          doc.fillColor(col.accent).font('Helvetica-Bold').fontSize(7.2).text(col.title, cx, y + 6, { width: col3W });
          let cy = y + 18;
          col.items.forEach((it) => {
            doc.fillColor(INK).font('Times-Roman').fontSize(8.1).lineGap(1.6).text(`• ${it}`, cx, cy, { width: col3W });
            cy = doc.y + 3.5;
          });
          if (cy > maxColEndY) maxColEndY = cy;
        });
        y = Math.min(maxColEndY + 10, PAGE_H - 255);

        // Navy Summary Box (measured height)
        doc.font('Times-Roman').fontSize(9).lineGap(2.2);
        const sumH = Math.max(54, doc.heightOfString(ch.quickSummary, { width: CONTENT_W - 28, lineGap: 2.2 }) + 32);
        drawSmallBorderedBox(doc, MARGIN_X, y, CONTENT_W, sumH, NAVY, NAVY);
        doc.fillColor(GOLD_LIGHT).font('Helvetica-Bold').fontSize(7.3).text('QUICK SUMMARY', MARGIN_X + 14, y + 9, { characterSpacing: 1.3 });
        doc.fillColor('#FFFFFF').font('Times-Roman').fontSize(9).lineGap(2.2).text(ch.quickSummary, MARGIN_X + 14, y + 22, { width: CONTENT_W - 28 });
        y += sumH + 12;

        // Practical Exercise Box (clamped safely above sources/footer)
        const availExH = Math.max(92, Math.min(126, PAGE_H - 68 - y));
        if (y + 84 < PAGE_H - 48) {
          drawSmallBorderedBox(doc, MARGIN_X, y, CONTENT_W, availExH, PAPER, RULE);
          doc.fillColor(GOLD).font('Helvetica-Bold').fontSize(7.3).text('PRACTICAL WORKSHEET', MARGIN_X + 14, y + 9, { characterSpacing: 1.3 });
          doc.fillColor(NAVY).font('Times-Bold').fontSize(11.5).text(ch.exercise.title, MARGIN_X + 14, y + 21, { width: CONTENT_W - 28 });
          doc.fillColor(INK).font('Times-Roman').fontSize(8.6).lineGap(1.8).text(ch.exercise.prompt, MARGIN_X + 14, y + 36, { width: CONTENT_W - 28 });
          let cpY = doc.y + 6;
          ch.exercise.checkpoints.forEach((cp) => {
            if (cpY + 13 > y + availExH - 4) return;
            doc.save().strokeColor(MUTED).lineWidth(0.7).rect(MARGIN_X + 14, cpY + 1, 8.5, 8.5).stroke().restore();
            doc.fillColor(INK).font('Helvetica').fontSize(7.9).text(cp, MARGIN_X + 28, cpY + 1, { width: CONTENT_W - 42, lineBreak: false, ellipsis: true });
            cpY += 13.5;
          });
        }

        // Chapter Citations strip
        const refs = REFERENCES.filter((r) => ch.referenceIds.includes(r.id));
        if (refs.length > 0) {
          doc.fillColor(MUTED).font('Helvetica-Bold').fontSize(7).text(
            'SOURCES: ' + refs.map((r) => `${r.organization} (${r.year})`).join(' · '),
            MARGIN_X,
            PAGE_H - 58,
            { width: CONTENT_W, height: 14, ellipsis: true, lineBreak: false }
          );
        }

        // Extra page if pageCount > 2 (e.g. Ch 12.1 A–Z Handbook)
        if (ch.pageCount >= 3) {
          addStyledPage(`Part ${part.numeral} · ${part.shortTitle}`, 'Reference Spread');
          doc.fillColor(NAVY).font('Times-Bold').fontSize(20).text(`${ch.title} — Field Notes & Reflections`, MARGIN_X, 68);
          doc.fillColor(MUTED).font('Times-Italic').fontSize(10).text('Use this spacious A4 page to capture household habits, veterinary milestones, and personal training notes.', MARGIN_X, 98);
          for (let lineY = 140; lineY < PAGE_H - 80; lineY += 28) {
            doc.save().strokeColor('#E5DCC9').lineWidth(0.5).moveTo(MARGIN_X, lineY).lineTo(PAGE_W - MARGIN_X, lineY).stroke().restore();
          }
        }
      }

      // PART 7: 2-PAGE BREED COMPARISON MATRIX + 24 FULL BREED PROFILE PAGES
      if (part.id === 7) {
        for (let pageHalf = 0; pageHalf < 2; pageHalf++) {
          addStyledPage('Part VII · Breeds A–Z', `Comparison Matrix (${pageHalf + 1}/2)`);
          doc.fillColor(GOLD).font('Helvetica-Bold').fontSize(8.2).text('BREED COMPARISON CHART', MARGIN_X, 56, { characterSpacing: 1.5 });
          doc.fillColor(NAVY).font('Times-Bold').fontSize(20).text(pageHalf === 0 ? 'Global & Indian Breeds (A–M)' : 'Global & Indian Breeds (Continued)', MARGIN_X, 72);
          const subset = BREED_PROFILES.slice(pageHalf * 12, pageHalf * 12 + 12);
          const cols = [122, 82, 62, 62, 60, 62, 49];
          const headers = ['Breed', 'Origin', 'Weight', 'Lifespan', 'Exercise', 'Grooming', 'Train'];
          let ty = 110;
          let tx = MARGIN_X;
          drawSmallBorderedBox(doc, MARGIN_X, ty, CONTENT_W, 20, NAVY, NAVY);
          headers.forEach((h, hi) => {
            doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(7.5).text(h, tx + 4, ty + 6, { width: cols[hi] - 6, lineBreak: false });
            tx += cols[hi];
          });
          ty += 20;
          subset.forEach((b, bi) => {
            drawSmallBorderedBox(doc, MARGIN_X, ty, CONTENT_W, 44, bi % 2 === 0 ? PAPER : CARD_BG, '#E5DCC9');
            const vals = [b.name, b.origin, b.weightRangeKg, b.lifespanYears, `${b.exerciseMinutesPerDay}m/d`, b.groomingNeeds, `${b.trainingScore}/5`];
            let rx = MARGIN_X;
            vals.forEach((v, vi) => {
              doc.fillColor(vi === 0 ? NAVY : INK).font(vi === 0 ? 'Helvetica-Bold' : 'Helvetica').fontSize(7.3).text(v, rx + 4, ty + 14, { width: cols[vi] - 6 });
              rx += cols[vi];
            });
            ty += 44;
          });
        }

        const breedOutline = partOutline.addItem('Breed Profiles A–Z (24 Breeds)');
        for (const b of BREED_PROFILES) {
          breedOutline.addItem(b.name);
          addStyledPage('Part VII · Breed Atlas', b.name);
          doc.fillColor(GOLD).font('Helvetica-Bold').fontSize(8.5).text(`${b.group.toUpperCase()}  ·  ${b.origin.toUpperCase()}`, MARGIN_X, 66, { characterSpacing: 1.4 });
          doc.fillColor(NAVY).font('Times-Bold').fontSize(30).text(b.name, MARGIN_X, 86, { width: CONTENT_W });
          doc.save().strokeColor(GOLD).lineWidth(1).moveTo(MARGIN_X, 128).lineTo(PAGE_W - MARGIN_X, 128).stroke().restore();

          doc.fillColor(INK).font('Times-Italic').fontSize(12).lineGap(4).text(b.summary, MARGIN_X, 146, { width: CONTENT_W });

          const specs: Array<[string, string]> = [
            ['Origin', b.origin],
            ['Size Category', `${b.sizeCategory} (${b.weightRangeKg})`],
            ['Average Lifespan', b.lifespanYears],
            ['Temperament', b.temperament.join(', ')],
            ['Exercise Requirements', b.exerciseRequirement],
            ['Grooming Needs', `${b.groomingNeeds} — ${b.groomingDetails}`],
            ['Common Health Risks', b.commonHealthRisks.join(', ')],
            ['Training Difficulty', `${b.trainingDifficulty} (${b.trainingScore} / 5)`],
            ['Ideal Living Environment', b.idealEnvironment],
            ['Suitability for Families', b.familySuitability],
            ['India & Climate Considerations', b.indiaNotes],
          ];

          let sy = Math.max(204, doc.y + 16);
          const availSpecs = PAGE_H - 52 - sy;
          const cardGap = 4;
          const specH = Math.min(46, Math.floor((availSpecs - cardGap * (specs.length - 1)) / specs.length));
          specs.forEach(([k, v], si) => {
            drawSmallBorderedBox(doc, MARGIN_X, sy, CONTENT_W, specH, si % 2 === 0 ? CARD_BG : PAPER, '#EDE5D4');
            doc.fillColor(GOLD).font('Helvetica-Bold').fontSize(7.6).text(k.toUpperCase(), MARGIN_X + 14, sy + 7, { width: CONTENT_W - 28, lineBreak: false });
            doc.fillColor(INK).font('Times-Roman').fontSize(9.4).text(v, MARGIN_X + 14, sy + 18, { width: CONTENT_W - 28, height: specH - 22, ellipsis: true });
            sy += specH + cardGap;
          });
        }
      }

      // PART 12: 11 PRINTABLE TEMPLATE PAGES + 2 FAQ PAGES
      if (part.id === 12) {
        for (const tpl of RESOURCE_TEMPLATES) {
          addStyledPage('Part XII · Resources', tpl.category);
          doc.fillColor(GOLD).font('Helvetica-Bold').fontSize(8.2).text(`PRINTABLE TEMPLATE  ·  ${tpl.category.toUpperCase()}`, MARGIN_X, 58, { characterSpacing: 1.4 });
          doc.fillColor(NAVY).font('Times-Bold').fontSize(22).text(tpl.title, MARGIN_X, 74, { width: CONTENT_W });
          doc.fillColor(MUTED).font('Times-Italic').fontSize(10).text(tpl.description, MARGIN_X, doc.y + 6, { width: CONTENT_W });

          let ry = Math.max(146, doc.y + 18);
          const maxBottom = PAGE_H - 92;
          if (tpl.type === 'checklist' && tpl.items) {
            const step = Math.min(42, Math.floor((maxBottom - ry) / Math.max(1, tpl.items.length)));
            const boxH = Math.max(26, step - 5);
            tpl.items.forEach((item) => {
              if (ry + boxH > maxBottom) return;
              drawSmallBorderedBox(doc, MARGIN_X, ry, CONTENT_W, boxH, CARD_BG, '#EDE5D4');
              doc.save().strokeColor(NAVY).lineWidth(1).rect(MARGIN_X + 14, ry + Math.floor((boxH - 12) / 2), 12, 12).stroke().restore();
              doc.fillColor(INK).font('Times-Roman').fontSize(9.8).text(item.label, MARGIN_X + 36, ry + Math.floor((boxH - 12) / 2), { width: CONTENT_W - 50, height: boxH - 8, ellipsis: true });
              ry += step;
            });
          } else if (tpl.type === 'table' && tpl.columns && tpl.sampleRows) {
            const cw = CONTENT_W / tpl.columns.length;
            drawSmallBorderedBox(doc, MARGIN_X, ry, CONTENT_W, 24, NAVY, NAVY);
            tpl.columns.forEach((col, ci) => {
              doc.fillColor('#FFFFFF').font('Helvetica-Bold').fontSize(7.8).text(col, MARGIN_X + ci * cw + 6, ry + 8, { width: cw - 12, lineBreak: false, ellipsis: true });
            });
            ry += 24;
            const rowH = Math.min(44, Math.floor((maxBottom - ry) / Math.max(1, tpl.sampleRows.length)));
            tpl.sampleRows.forEach((row, ri) => {
              if (ry + rowH > maxBottom) return;
              drawSmallBorderedBox(doc, MARGIN_X, ry, CONTENT_W, rowH, ri % 2 === 0 ? PAPER : CARD_BG, '#E5DCC9');
              row.forEach((cell, ci) => {
                doc.fillColor(ci === 0 ? NAVY : INK).font(ci === 0 ? 'Helvetica-Bold' : 'Helvetica').fontSize(7.8).text(cell, MARGIN_X + ci * cw + 6, ry + 8, { width: cw - 12, height: rowH - 12, ellipsis: true });
              });
              ry += rowH;
            });
          }
          doc.fillColor(MUTED).font('Times-Italic').fontSize(8.2).text('Notes / Dog Name: _______________________________________________________   Date: ____ / ____ / ________', MARGIN_X, PAGE_H - 72, { width: CONTENT_W, lineBreak: false });
        }

        // FAQ (2 pages)
        for (let fp = 0; fp < 2; fp++) {
          addStyledPage('Part XII · Resources', `FAQ (${fp + 1}/2)`);
          doc.fillColor(NAVY).font('Times-Bold').fontSize(22).text(fp === 0 ? 'Frequently Asked Questions' : 'Frequently Asked Questions (Continued)', MARGIN_X, 62);
          let fy = 108;
          const faqSlice = FAQ_ITEMS.slice(fp * 4, fp * 4 + 4);
          faqSlice.forEach((f) => {
            drawSmallBorderedBox(doc, MARGIN_X, fy, CONTENT_W, 130, CARD_BG, RULE);
            doc.fillColor(GOLD).font('Helvetica-Bold').fontSize(7.5).text(f.category.toUpperCase(), MARGIN_X + 16, fy + 12);
            doc.fillColor(NAVY).font('Times-Bold').fontSize(12.5).text(f.question, MARGIN_X + 16, fy + 26, { width: CONTENT_W - 32 });
            doc.fillColor(INK).font('Times-Roman').fontSize(10).lineGap(3.2).text(f.answer, MARGIN_X + 16, fy + 56, { width: CONTENT_W - 32 });
            fy += 148;
          });
        }
      }
    }

    // -------------------------------------------------------------------------
    // BACK MATTER: REFERENCES (3p), GLOSSARY (4p), INDEX (4p), AUTHOR (1p)
    // -------------------------------------------------------------------------
    const backOutline = rootOutline.addItem('Back Matter');

    backOutline.addItem('References & Bibliography');
    for (let rp = 0; rp < 3; rp++) {
      addStyledPage('Back Matter', `References (${rp + 1}/3)`);
      doc.fillColor(NAVY).font('Times-Bold').fontSize(22).text(rp === 0 ? 'References & Bibliography' : 'References & Bibliography (Continued)', MARGIN_X, 62);
      let ry = 104;
      const chunk = REFERENCES.slice(rp * 7, rp * 7 + 7);
      chunk.forEach((ref, idx) => {
        if (ry > PAGE_H - 96) return;
        const globalNo = rp * 7 + idx + 1;
        doc.fillColor(GOLD).font('Helvetica-Bold').fontSize(8.2).text(`[${globalNo}] ${ref.organization} (${ref.year}) · ${ref.category}`, MARGIN_X, ry, { width: CONTENT_W });
        doc.fillColor(NAVY).font('Times-Bold').fontSize(10.5).text(ref.title, MARGIN_X, doc.y + 2, { width: CONTENT_W });
        doc.fillColor(INK).font('Times-Roman').fontSize(9).text(ref.note, MARGIN_X, doc.y + 2, { width: CONTENT_W });
        doc.fillColor('#182D50').font('Helvetica').fontSize(8).text(ref.url, MARGIN_X, doc.y + 2, { width: CONTENT_W, link: ref.url, underline: true });
        ry = doc.y + 16;
      });
    }

    backOutline.addItem('Glossary of Canine Terminology');
    for (let gp = 0; gp < 4; gp++) {
      addStyledPage('Back Matter', `Glossary (${gp + 1}/4)`);
      doc.fillColor(NAVY).font('Times-Bold').fontSize(22).text(gp === 0 ? 'Glossary of Canine Terminology' : 'Glossary (Continued)', MARGIN_X, 62);
      const chunk = GLOSSARY_TERMS.slice(gp * 10, gp * 10 + 10);
      let gy = 104;
      chunk.forEach((g) => {
        if (gy > PAGE_H - 80) return;
        doc.fillColor(NAVY).font('Times-Bold').fontSize(10.5).text(`${g.term}  `, MARGIN_X, gy, { continued: true });
        doc.fillColor(GOLD).font('Helvetica').fontSize(8).text(`(Part ${g.partRef})`);
        doc.fillColor(INK).font('Times-Roman').fontSize(9.2).lineGap(2).text(g.definition, MARGIN_X, doc.y + 2, { width: CONTENT_W });
        gy = doc.y + 10;
      });
    }

    backOutline.addItem('Subject Index');
    const idxPerPage = Math.ceil(indexEntries.length / 4);
    for (let ip = 0; ip < 4; ip++) {
      addStyledPage('Back Matter', `Subject Index (${ip + 1}/4)`);
      doc.fillColor(NAVY).font('Times-Bold').fontSize(22).text(ip === 0 ? 'Subject Index' : 'Subject Index (Continued)', MARGIN_X, 62);
      const chunk = indexEntries.slice(ip * idxPerPage, (ip + 1) * idxPerPage);
      const colW = (CONTENT_W - 24) / 2;
      let leftY = 104;
      let rightY = 104;
      chunk.forEach((entry, ei) => {
        const useRight = ei >= Math.ceil(chunk.length / 2);
        const ex = useRight ? MARGIN_X + colW + 24 : MARGIN_X;
        const ey = useRight ? rightY : leftY;
        if (ey > PAGE_H - 54) return;
        const pageStr = entry.pages.join(', ');
        doc.fillColor(INK).font('Times-Roman').fontSize(8.8).text(entry.term, ex, ey, { width: colW - 44, lineBreak: false });
        doc.fillColor(GOLD).font('Helvetica-Bold').fontSize(8).text(pageStr, ex + colW - 44, ey, { width: 44, align: 'right', lineBreak: false });
        if (useRight) rightY += 13.5;
        else leftY += 13.5;
      });
    }

    backOutline.addItem('About the Author');
    addStyledPage('Back Matter', 'About the Author');
    doc.fillColor(GOLD).font('Helvetica-Bold').fontSize(9).text('ABOUT THE AUTHOR', MARGIN_X, 110, { characterSpacing: 1.8 });
    doc.fillColor(NAVY).font('Times-Bold').fontSize(30).text(author.name, MARGIN_X, 134, { width: CONTENT_W });
    doc.fillColor(MUTED).font('Helvetica-Bold').fontSize(10).text(author.credentials, MARGIN_X, 174, { width: CONTENT_W });
    doc.save().strokeColor(GOLD).lineWidth(1).moveTo(MARGIN_X, 198).lineTo(PAGE_W - MARGIN_X, 198).stroke().restore();
    doc.fillColor(INK).font('Times-Roman').fontSize(11.5).lineGap(6).text(author.bio, MARGIN_X, 224, { width: CONTENT_W });
    doc.moveDown(1.6);
    doc.fillColor(NAVY).font('Helvetica-Bold').fontSize(9.5).text(`Publisher: ${author.publisherName}`);
    doc.fillColor(MUTED).font('Helvetica').fontSize(9.5).text(`Website: ${author.website}  ·  Email: ${author.email}`);
    drawFramedPdfImage(doc, resolveLocalImagePath(BOOK_IMAGES.authorStudio.src), MARGIN_X, 396, CONTENT_W, 255, GOLD);
    doc.fillColor(MUTED).font('Times-Italic').fontSize(9.5).text('Thank you for choosing humane, evidence-based care for every stage of your dog’s life.', MARGIN_X, 666, { width: CONTENT_W, align: 'center' });

    // Stamp consistent headers, footers, and exact total page numbers across every buffered page
    const range = doc.bufferedPageRange();
    const actualTotal = range.count;
    for (let i = 0; i < actualTotal; i++) {
      doc.switchToPage(range.start + i);
      const meta = pageMeta[i];
      if (!meta || !meta.skipChrome) {
        drawRunningHeaderFooter(doc, i + 1, actualTotal, meta?.left ?? BOOK_TITLE, meta?.right ?? '');
      }
    }

    doc.end();
  });
}
