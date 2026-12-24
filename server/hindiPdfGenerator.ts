import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';
import type { AuthorProfile } from '../src/data/types.ts';
import {
  BOOK_PARTS,
  BREED_PROFILES,
  DEFAULT_AUTHOR_PROFILE,
  RESOURCE_TEMPLATES,
} from '../src/data/bookAssembly.ts';
import { BOOK_IMAGES } from '../src/data/images.ts';
import {
  HINDI_BOOK_META,
  HINDI_BREED_LABELS,
  HINDI_CHAPTER_CONTENT,
  HINDI_CHAPTER_TITLES,
  HINDI_CHECKLIST_TRANSLATIONS,
  HINDI_PARTS,
} from '../src/data/hindiI18n.ts';

const NAVY = '#0F1F3A';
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

const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN_X = 48;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

function resolveLocalPath(relPath: string): string | null {
  const cleanRel = relPath.replace(/^\/+/, '');
  const candidate = path.resolve(process.cwd(), cleanRel);
  if (fs.existsSync(candidate)) return candidate;
  const distCandidate = path.resolve(process.cwd(), 'dist', cleanRel);
  if (fs.existsSync(distCandidate)) return distCandidate;
  return null;
}

function drawChrome(
  doc: PDFKit.PDFDocument,
  pageNo: number,
  totalPages: number,
  leftText: string,
  rightText: string
) {
  doc.save();
  doc.strokeColor(RULE).lineWidth(0.5).moveTo(MARGIN_X, 34).lineTo(PAGE_W - MARGIN_X, 34).stroke();
  doc.fillColor(MUTED).font('DevaSans').fontSize(7.5);
  doc.text(leftText, MARGIN_X, 20, { width: CONTENT_W * 0.65, height: 12, lineBreak: false, ellipsis: true });
  doc.text(rightText, PAGE_W - MARGIN_X - 200, 20, { width: 200, height: 12, align: 'right', lineBreak: false, ellipsis: true });

  doc.strokeColor(RULE).lineWidth(0.5).moveTo(MARGIN_X, PAGE_H - 38).lineTo(PAGE_W - MARGIN_X, PAGE_H - 38).stroke();
  doc.fillColor(MUTED).font('DevaSans').fontSize(7.5);
  doc.text(HINDI_BOOK_META.title, MARGIN_X, PAGE_H - 30, { width: 260, height: 12, lineBreak: false, ellipsis: true });
  doc.fillColor(NAVY).font('DevaSansBold').fontSize(8);
  doc.text(`${pageNo} / ${totalPages}`, PAGE_W - MARGIN_X - 80, PAGE_H - 30, {
    width: 80,
    height: 12,
    align: 'right',
    lineBreak: false,
  });
  doc.restore();
}

function drawBox(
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

export async function generateHindiPdfBuffer(authorInput?: Partial<AuthorProfile>): Promise<Buffer> {
  const author: AuthorProfile = { ...DEFAULT_AUTHOR_PROFILE, ...(authorInput ?? {}) };

  const sansReg = resolveLocalPath('server/fonts/NotoSansDevanagari-Regular.ttf');
  const sansBold = resolveLocalPath('server/fonts/NotoSansDevanagari-Bold.ttf');
  const serifReg = resolveLocalPath('server/fonts/NotoSerifDevanagari-Regular.ttf');
  const serifBold = resolveLocalPath('server/fonts/NotoSerifDevanagari-Bold.ttf');

  if (!sansReg || !sansBold || !serifReg || !serifBold) {
    throw new Error('Devanagari fonts are missing from server/fonts/.');
  }

  return new Promise<Buffer>((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4',
      margins: { top: 0, bottom: 0, left: MARGIN_X, right: MARGIN_X },
      bufferPages: true,
      autoFirstPage: true,
      info: {
        Title: HINDI_BOOK_META.title,
        Author: author.name,
        Subject: HINDI_BOOK_META.subtitle,
      },
    });

    doc.registerFont('DevaSans', sansReg);
    doc.registerFont('DevaSansBold', sansBold);
    doc.registerFont('DevaSerif', serifReg);
    doc.registerFont('DevaSerifBold', serifBold);

    const chunks: Buffer[] = [];
    doc.on('data', (chunk: Buffer) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const pageMeta: Array<{ skipChrome?: boolean; left: string; right: string }> = [];
    const addPage = (left: string, right: string, skipChrome = false) => {
      doc.addPage({ size: 'A4', margins: { top: 0, bottom: 0, left: MARGIN_X, right: MARGIN_X } });
      doc.x = MARGIN_X;
      doc.y = 54;
      pageMeta.push({ skipChrome, left, right });
    };

    const outline = doc.outline;

    // PAGE 1: COVER
    pageMeta.push({ skipChrome: true, left: '', right: '' });
    doc.rect(0, 0, PAGE_W, PAGE_H).fill(NAVY);
    const coverImg = resolveLocalPath(BOOK_IMAGES.cover.src);
    if (coverImg) {
      try {
        doc.image(coverImg, 0, 0, { cover: [PAGE_W, PAGE_H], align: 'center', valign: 'center' });
        doc.save().fillOpacity(0.6).fillColor('#0A1529').rect(0, 0, PAGE_W, PAGE_H).fill().restore();
      } catch {
        // Ignore decode issues
      }
    }
    doc.save().strokeColor(GOLD_LIGHT).strokeOpacity(0.65).lineWidth(1).rect(28, 28, PAGE_W - 56, PAGE_H - 56).stroke().restore();
    doc.fillColor(GOLD_LIGHT).font('DevaSansBold').fontSize(10);
    doc.text(HINDI_BOOK_META.editionLabel, 60, 86, { width: PAGE_W - 120, align: 'center' });
    doc.fillColor('#FDFBF7').font('DevaSerifBold').fontSize(38);
    doc.text(HINDI_BOOK_META.titleLine1, 60, PAGE_H - 306, { width: PAGE_W - 120, align: 'center' });
    doc.text(HINDI_BOOK_META.titleLine2, 60, PAGE_H - 252, { width: PAGE_W - 120, align: 'center' });
    doc.fillColor(GOLD_LIGHT).font('DevaSerif').fontSize(12);
    doc.text(HINDI_BOOK_META.subtitle, 72, PAGE_H - 182, { width: PAGE_W - 144, align: 'center', lineGap: 4 });
    doc.save().strokeColor(GOLD).lineWidth(1).moveTo(PAGE_W / 2 - 48, PAGE_H - 124).lineTo(PAGE_W / 2 + 48, PAGE_H - 124).stroke().restore();
    doc.fillColor(CREAM).font('DevaSansBold').fontSize(10);
    doc.text(author.name, 60, PAGE_H - 104, { width: PAGE_W - 120, align: 'center' });
    outline.addItem('मुख्य आवरण (Cover)');

    // PAGE 2: DISCLAIMER & DEDICATION
    addPage('प्रारंभिक पृष्ठ', 'अस्वीकरण और समर्पण');
    drawBox(doc, MARGIN_X, 82, CONTENT_W, 250, CARD_BG, GOLD);
    doc.fillColor(GOLD).font('DevaSansBold').fontSize(9).text('महत्वपूर्ण सूचना', MARGIN_X + 22, 102);
    doc.fillColor(NAVY).font('DevaSerifBold').fontSize(20).text('चिकित्सा, व्यवहार एवं कानूनी अस्वीकरण', MARGIN_X + 22, 122, { width: CONTENT_W - 44 });
    doc.fillColor(INK).font('DevaSerif').fontSize(10.5).lineGap(4.5).text(
      'यह पुस्तक केवल शैक्षिक उद्देश्य के लिए तैयार की गई है। यह पशु चिकित्सकीय निदान, आपातकालीन उपचार, आहार निर्धारण, व्यवहार परामर्श या कानूनी/कर सलाह का विकल्प नहीं है। किसी भी बीमारी, चोट या अचानक व्यवहार परिवर्तन पर तुरंत लाइसेंसशुदा पशु चिकित्सक से संपर्क करें।\n\nयह मार्गदर्शिका प्रोंग, चोक या शॉक कॉलर जैसी सजा-आधारित तकनीकों का स्पष्ट विरोध करती है तथा घर के बने भोजन को बिना पशु पोषण विशेषज्ञ के पूर्ण आहार नहीं मानती। भारत में व्यावसायिक नियमों (AWBI, PCA, FSSAI, GST) की पुष्टि स्थानीय विशेषज्ञ से अवश्य करें।',
      MARGIN_X + 22,
      166,
      { width: CONTENT_W - 44 }
    );

    doc.fillColor(GOLD).font('DevaSansBold').fontSize(9).text('समर्पण', MARGIN_X, 410, { width: CONTENT_W, align: 'center' });
    doc.fillColor(NAVY).font('DevaSerif').fontSize(15).lineGap(7).text(`“${HINDI_BOOK_META.dedication}”`, MARGIN_X + 42, 438, { width: CONTENT_W - 84, align: 'center' });

    // PAGES 3–6: CLICKABLE HINDI TABLE OF CONTENTS (12 Parts, ALL 116 Hindi titles)
    for (let tp = 0; tp < 4; tp++) {
      addPage('विषय-सूची', `पृष्ठ ${tp + 1}/4`);
      if (tp === 0) {
        doc.fillColor(GOLD).font('DevaSansBold').fontSize(8.5).text('संपूर्ण 12 भाग · 116 अध्याय', MARGIN_X, 58);
        doc.fillColor(NAVY).font('DevaSerifBold').fontSize(24).text('विषय-सूची', MARGIN_X, 74);
      } else {
        doc.fillColor(NAVY).font('DevaSerifBold').fontSize(16).text('विषय-सूची (जारी)', MARGIN_X, 60);
      }

      let curY = tp === 0 ? 114 : 96;
      const slice = BOOK_PARTS.slice(tp * 3, tp * 3 + 3);
      for (const part of slice) {
        const hp = HINDI_PARTS[part.id];
        doc.fillColor(NAVY).font('DevaSerifBold').fontSize(11.5).text(`भाग ${part.numeral}: ${hp.title}`, MARGIN_X, curY, { width: CONTENT_W });
        curY = doc.y + 4;
        doc.save().strokeColor(GOLD).lineWidth(0.6).moveTo(MARGIN_X, curY).lineTo(PAGE_W - MARGIN_X, curY).stroke().restore();
        curY += 6;
        for (const ch of part.chapters) {
          if (curY > PAGE_H - 58) break;
          const titleHi = HINDI_CHAPTER_TITLES[ch.chapterNumber] ?? ch.title;
          const hasFullHi = Boolean(HINDI_CHAPTER_CONTENT[ch.chapterNumber]);
          doc.fillColor(hasFullHi ? NAVY : INK).font(hasFullHi ? 'DevaSansBold' : 'DevaSerif').fontSize(9.2);
          doc.text(`${ch.chapterNumber}  ${titleHi}`, MARGIN_X + 10, curY, {
            width: CONTENT_W - 60,
            lineBreak: false,
            ellipsis: true,
          });
          if (hasFullHi) {
            doc.fillColor(GOLD).font('DevaSansBold').fontSize(7.5).text('पूर्ण पाठ', PAGE_W - MARGIN_X - 50, curY + 1, { width: 50, align: 'right', lineBreak: false });
          }
          curY += 14.5;
        }
        curY += 8;
      }
    }

    // 12 FULL HINDI FEATURE CHAPTERS (1 per Part, 2 pages each = 24 pages)
    for (const part of BOOK_PARTS) {
      const hp = HINDI_PARTS[part.id];
      const partOutline = outline.addItem(`भाग ${part.numeral}: ${hp.title}`);

      // Part Opener
      addPage(`भाग ${part.numeral}`, hp.shortTitle, true);
      doc.rect(0, 0, PAGE_W, PAGE_H).fill(NAVY);
      doc.save().strokeColor(GOLD_LIGHT).strokeOpacity(0.35).lineWidth(0.9).rect(32, 32, PAGE_W - 64, PAGE_H - 64).stroke().restore();
      doc.fillColor(GOLD_LIGHT).font('DevaSansBold').fontSize(10).text(`भाग ${part.numeral}`, MARGIN_X, 220, { width: CONTENT_W, align: 'center' });
      doc.fillColor('#FDFBF7').font('DevaSerifBold').fontSize(30).text(hp.title, MARGIN_X + 20, 250, { width: CONTENT_W - 40, align: 'center' });
      doc.fillColor(GOLD_LIGHT).font('DevaSerif').fontSize(12.5).text(hp.subtitle, MARGIN_X + 42, 320, { width: CONTENT_W - 84, align: 'center', lineGap: 4 });
      doc.save().strokeColor(GOLD).lineWidth(1).moveTo(PAGE_W / 2 - 42, 388).lineTo(PAGE_W / 2 + 42, 388).stroke().restore();
      doc.fillColor(CREAM).font('DevaSerif').fontSize(11).lineGap(5).text(hp.overview, MARGIN_X + 36, 412, { width: CONTENT_W - 72, align: 'center' });
      doc.fillColor(GOLD_LIGHT).font('DevaSerif').fontSize(10.5).text(`“${hp.epigraph}” — ${hp.epigraphSource}`, MARGIN_X + 46, PAGE_H - 120, { width: CONTENT_W - 92, align: 'center' });

      const flagshipEntry = Object.entries(HINDI_CHAPTER_CONTENT).find(([chNum]) =>
        part.chapters.some((c) => c.chapterNumber === chNum)
      );
      if (flagshipEntry) {
        const [chNum, chHi] = flagshipEntry;
        partOutline.addItem(`${chNum} ${chHi.title}`);
        addPage(`भाग ${part.numeral} · ${hp.shortTitle}`, `अध्याय ${chNum}`);
        let y = 56;
        doc.fillColor(GOLD).font('DevaSansBold').fontSize(8.5).text(`अध्याय ${chNum}  ·  भाग ${part.numeral}`, MARGIN_X, y);
        y += 16;
        doc.fillColor(NAVY).font('DevaSerifBold').fontSize(22).text(chHi.title, MARGIN_X, y, { width: CONTENT_W });
        y = doc.y + 4;
        doc.fillColor(MUTED).font('DevaSerif').fontSize(10.5).text(chHi.subtitle, MARGIN_X, y, { width: CONTENT_W });
        y = doc.y + 10;
        doc.save().strokeColor(GOLD).lineWidth(0.8).moveTo(MARGIN_X, y).lineTo(PAGE_W - MARGIN_X, y).stroke().restore();
        y += 14;

        // Objectives
        const objH = 26 + chHi.learningObjectives.length * 18;
        drawBox(doc, MARGIN_X, y, CONTENT_W, objH, CARD_BG, RULE);
        doc.fillColor(GOLD).font('DevaSansBold').fontSize(8).text('सीखने के उद्देश्य', MARGIN_X + 12, y + 9);
        let oy = y + 24;
        chHi.learningObjectives.forEach((o) => {
          doc.fillColor(INK).font('DevaSerif').fontSize(9.5).text(`•  ${o}`, MARGIN_X + 12, oy, { width: CONTENT_W - 24 });
          oy = doc.y + 3;
        });
        y += objH + 14;

        // Sections
        for (const sec of chHi.sections) {
          if (y > PAGE_H - 120) break;
          doc.fillColor(NAVY).font('DevaSerifBold').fontSize(13.5).text(sec.heading, MARGIN_X, y, { width: CONTENT_W });
          y = doc.y + 6;
          for (const para of sec.paragraphs) {
            if (y > PAGE_H - 80) break;
            doc.fillColor(INK).font('DevaSerif').fontSize(10.2).lineGap(3.8).text(para, MARGIN_X, y, { width: CONTENT_W });
            y = doc.y + 9;
          }
        }

        // Practice Page
        addPage(`भाग ${part.numeral} · ${hp.shortTitle}`, `${chNum} अभ्यास`);
        y = 56;
        doc.fillColor(NAVY).font('DevaSerifBold').fontSize(14).text(chHi.stepsTitle, MARGIN_X, y, { width: CONTENT_W });
        y = doc.y + 8;
        chHi.steps.forEach((st, idx) => {
          drawBox(doc, MARGIN_X, y, 16, 16, NAVY, NAVY);
          doc.fillColor('#FFFFFF').font('DevaSansBold').fontSize(8).text(`${idx + 1}`, MARGIN_X, y + 3, { width: 16, align: 'center', lineBreak: false });
          doc.fillColor(INK).font('DevaSerif').fontSize(9.8).lineGap(2.8).text(st, MARGIN_X + 24, y, { width: CONTENT_W - 24 });
          y = Math.max(y + 22, doc.y + 7);
        });

        y += 10;
        doc.font('DevaSerif').fontSize(9.5).lineGap(2.8);
        const narrH = doc.heightOfString(chHi.example.narrative, { width: CONTENT_W - 28, lineGap: 2.8 });
        const exH = Math.max(76, narrH + 62);
        drawBox(doc, MARGIN_X, y, CONTENT_W, exH, CARD_BG, GOLD);
        doc.fillColor(GOLD).font('DevaSansBold').fontSize(7.8).text(chHi.example.label, MARGIN_X + 14, y + 9);
        doc.fillColor(NAVY).font('DevaSerifBold').fontSize(11.5).text(chHi.example.title, MARGIN_X + 14, y + 23, { width: CONTENT_W - 28 });
        doc.fillColor(INK).font('DevaSerif').fontSize(9.5).lineGap(2.8).text(chHi.example.narrative, MARGIN_X + 14, y + 42, { width: CONTENT_W - 28 });
        doc.fillColor(GREEN).font('DevaSansBold').fontSize(8.2).text(`परिणाम: ${chHi.example.outcome}`, MARGIN_X + 14, y + exH - 18, { width: CONTENT_W - 28 });
        y += exH + 14;

        // 3 columns Tips / Mistakes / Safety
        const colW = (CONTENT_W - 20) / 3;
        const cols = [
          { title: 'विशेषज्ञ सुझाव', accent: GOLD, items: chHi.expertTips },
          { title: 'आम गलतियाँ', accent: NAVY, items: chHi.commonMistakes },
          { title: 'सुरक्षा सावधानियाँ', accent: RED, items: chHi.safetyPrecautions },
        ];
        let maxEndY = y + 60;
        cols.forEach((col, ci) => {
          const cx = MARGIN_X + ci * (colW + 10);
          doc.save().strokeColor(col.accent).lineWidth(2).moveTo(cx, y).lineTo(cx + colW, y).stroke().restore();
          doc.fillColor(col.accent).font('DevaSansBold').fontSize(7.8).text(col.title, cx, y + 7, { width: colW });
          let cy = y + 21;
          col.items.forEach((it) => {
            doc.fillColor(INK).font('DevaSerif').fontSize(8.5).lineGap(2).text(`• ${it}`, cx, cy, { width: colW });
            cy = doc.y + 4;
          });
          if (cy > maxEndY) maxEndY = cy;
        });
        y = Math.min(maxEndY + 12, PAGE_H - 220);

        // Quick Summary
        doc.font('DevaSerif').fontSize(9.5).lineGap(2.8);
        const sumH = Math.max(54, doc.heightOfString(chHi.quickSummary, { width: CONTENT_W - 28, lineGap: 2.8 }) + 32);
        drawBox(doc, MARGIN_X, y, CONTENT_W, sumH, NAVY, NAVY);
        doc.fillColor(GOLD_LIGHT).font('DevaSansBold').fontSize(7.8).text('संक्षिप्त सारांश', MARGIN_X + 14, y + 9);
        doc.fillColor('#FFFFFF').font('DevaSerif').fontSize(9.5).lineGap(2.8).text(chHi.quickSummary, MARGIN_X + 14, y + 24, { width: CONTENT_W - 28 });
        y += sumH + 12;

        // Worksheet
        const exBoxH = Math.max(92, Math.min(126, PAGE_H - 58 - y));
        drawBox(doc, MARGIN_X, y, CONTENT_W, exBoxH, PAPER, RULE);
        doc.fillColor(GOLD).font('DevaSansBold').fontSize(7.8).text('व्यावहारिक अभ्यास', MARGIN_X + 14, y + 9);
        doc.fillColor(NAVY).font('DevaSerifBold').fontSize(11).text(chHi.exercise.title, MARGIN_X + 14, y + 23, { width: CONTENT_W - 28 });
        let cpY = y + 44;
        chHi.exercise.checkpoints.forEach((cp) => {
          if (cpY + 14 > y + exBoxH - 6) return;
          doc.save().strokeColor(MUTED).lineWidth(0.7).rect(MARGIN_X + 14, cpY + 2, 8.5, 8.5).stroke().restore();
          doc.fillColor(INK).font('DevaSans').fontSize(8.2).text(cp, MARGIN_X + 28, cpY, { width: CONTENT_W - 42, lineBreak: false, ellipsis: true });
          cpY += 17;
        });
      }
    }

    // BREEDS QUICK TABLE (Indian + Global Overview)
    addPage('भाग VII · नस्लें', 'तुलना तालिका');
    doc.fillColor(GOLD).font('DevaSansBold').fontSize(8.5).text('भारतीय एवं विदेशी नस्लों की झलक', MARGIN_X, 58);
    doc.fillColor(NAVY).font('DevaSerifBold').fontSize(20).text('प्रमुख 14 नस्लों की त्वरित तुलना', MARGIN_X, 76);
    let ty = 114;
    const colsW = [148, 88, 72, 68, 123];
    const headers = ['नस्ल', 'समूह', 'वज़न', 'उम्र', 'ग्रूमिंग व ट्रेनिंग'];
    drawBox(doc, MARGIN_X, ty, CONTENT_W, 22, NAVY, NAVY);
    let hx = MARGIN_X;
    headers.forEach((h, hi) => {
      doc.fillColor('#FFFFFF').font('DevaSansBold').fontSize(8).text(h, hx + 5, ty + 6, { width: colsW[hi] - 8, lineBreak: false });
      hx += colsW[hi];
    });
    ty += 22;
    BREED_PROFILES.slice(0, 14).forEach((b, bi) => {
      drawBox(doc, MARGIN_X, ty, CONTENT_W, 42, bi % 2 === 0 ? PAPER : CARD_BG, '#E5DCC9');
      const vals = [
        b.name,
        HINDI_BREED_LABELS[b.group] ?? b.group,
        b.weightRangeKg,
        b.lifespanYears,
        `${HINDI_BREED_LABELS[b.groomingNeeds] ?? b.groomingNeeds} · ${HINDI_BREED_LABELS[b.trainingDifficulty] ?? b.trainingDifficulty}`,
      ];
      let rx = MARGIN_X;
      vals.forEach((v, vi) => {
        doc.fillColor(vi === 0 ? NAVY : INK).font(vi === 0 ? 'DevaSansBold' : 'DevaSans').fontSize(7.6).text(v, rx + 5, ty + 13, { width: colsW[vi] - 8, height: 22, ellipsis: true });
        rx += colsW[vi];
      });
      ty += 42;
    });

    // HINDI DAILY CARE CHECKLIST
    addPage('भाग XII · संसाधन', 'दैनिक चेकलिस्ट');
    const dailyTpl = RESOURCE_TEMPLATES[0];
    doc.fillColor(GOLD).font('DevaSansBold').fontSize(8.5).text('प्रिंट करने योग्य शीट', MARGIN_X, 60);
    doc.fillColor(NAVY).font('DevaSerifBold').fontSize(22).text('डॉग अभिभावक की दैनिक चेकलिस्ट', MARGIN_X, 78);
    let cy = 128;
    (dailyTpl.items ?? []).forEach((item) => {
      const labelHi = HINDI_CHECKLIST_TRANSLATIONS[item.id] ?? item.label;
      drawBox(doc, MARGIN_X, cy, CONTENT_W, 44, CARD_BG, '#EDE5D4');
      doc.save().strokeColor(NAVY).lineWidth(1).rect(MARGIN_X + 14, cy + 16, 12, 12).stroke().restore();
      doc.fillColor(INK).font('DevaSerif').fontSize(10.8).text(labelHi, MARGIN_X + 38, cy + 14, { width: CONTENT_W - 52 });
      cy += 52;
    });

    // AUTHOR PROFILE
    addPage('परिशिष्ट', 'लेखक परिचय');
    doc.fillColor(GOLD).font('DevaSansBold').fontSize(9).text('लेखक के बारे में', MARGIN_X, 110);
    doc.fillColor(NAVY).font('DevaSerifBold').fontSize(28).text(author.name, MARGIN_X, 134, { width: CONTENT_W });
    doc.fillColor(MUTED).font('DevaSansBold').fontSize(10).text(author.credentials, MARGIN_X, 178, { width: CONTENT_W });
    doc.save().strokeColor(GOLD).lineWidth(1).moveTo(MARGIN_X, 206).lineTo(PAGE_W - MARGIN_X, 206).stroke().restore();
    doc.fillColor(INK).font('DevaSerif').fontSize(11).lineGap(6).text(
      'यह हिंदी संस्करण मानवीय, विज्ञान-आधारित डॉग प्रशिक्षण, निवारक पशु चिकित्सा, संतुलित पोषण और भारत की स्वदेशी नस्लों के सम्मान के लिए तैयार किया गया है। आप इसे वेब ऐप में अपनी लेखक जानकारी जोड़कर पुनः निर्यात कर सकते हैं।',
      MARGIN_X,
      230,
      { width: CONTENT_W }
    );

    const range = doc.bufferedPageRange();
    for (let i = 0; i < range.count; i++) {
      doc.switchToPage(range.start + i);
      const meta = pageMeta[i];
      if (!meta || !meta.skipChrome) {
        drawChrome(doc, i + 1, range.count, meta?.left ?? HINDI_BOOK_META.title, meta?.right ?? '');
      }
    }

    doc.end();
  });
}
