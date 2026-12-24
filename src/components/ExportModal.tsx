import { useEffect, useState } from 'react';
import { Download, FileCode, FileText, Loader2, Printer, X } from 'lucide-react';
import { AuthorProfile } from '../data/types';
import {
  BOOK_PARTS,
  BOOK_SUBTITLE,
  BOOK_TITLE,
  BREED_PROFILES,
  FAQ_ITEMS,
  GLOSSARY_TERMS,
  PDF_FILENAME,
  REFERENCES,
  RESOURCE_TEMPLATES,
} from '../data/bookAssembly';
import { generateMarkdownManuscript } from '../utils/bookLogic';
import { AppLang, HINDI_BOOK_META, UI_LABELS } from '../data/hindiI18n';

interface ExportModalProps {
  open: boolean;
  lang: AppLang;
  author: AuthorProfile;
  totalPages: number;
  onClose: () => void;
}

export function ExportModal({ open, lang, author, totalPages, onClose }: ExportModalProps) {
  const [downloadingLang, setDownloadingLang] = useState<AppLang | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const ui = UI_LABELS[lang].exportModal;

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const triggerDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const handleDownloadPdf = async (targetLang: AppLang) => {
    setDownloadingLang(targetLang);
    setErrorMsg(null);
    setSuccessMsg(null);
    const filename = targetLang === 'hi' ? HINDI_BOOK_META.pdfFilename : PDF_FILENAME;
    try {
      let blob: Blob | null = null;
      try {
        const response = await fetch('/api/export-pdf', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ author, lang: targetLang }),
        });
        const contentType = response.headers.get('content-type') || '';
        if (response.ok && contentType.includes('application/pdf')) {
          blob = await response.blob();
        }
      } catch {
        // Static hosting (e.g. GitHub Pages) has no Express API; fall back below.
      }

      if (!blob) {
        const staticResponse = await fetch(`./downloads/${filename}`);
        const staticType = staticResponse.headers.get('content-type') || '';
        if (!staticResponse.ok || staticType.includes('text/html')) {
          throw new Error(`Export server responded with status ${staticResponse.status}`);
        }
        blob = await staticResponse.blob();
      }

      triggerDownload(blob, filename);
      setSuccessMsg(`Downloaded ${filename} (${(blob.size / (1024 * 1024)).toFixed(2)} MB)`);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? `${err.message}. You can also use Print A4 below.`
          : 'Could not generate PDF right now. Try Print A4 below.'
      );
    } finally {
      setDownloadingLang(null);
    }
  };

  const handleDownloadMarkdown = () => {
    const md = generateMarkdownManuscript(BOOK_TITLE, BOOK_SUBTITLE, author, {
      parts: BOOK_PARTS,
      breeds: BREED_PROFILES,
      resources: RESOURCE_TEMPLATES,
      glossary: GLOSSARY_TERMS,
      faqs: FAQ_ITEMS,
      references: REFERENCES,
    });
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    triggerDownload(blob, 'The_Complete_Dog_Mastery_Guide_Manuscript.md');
    setSuccessMsg('Downloaded editable Markdown manuscript source.');
  };

  const handleDownloadJson = () => {
    const payload = JSON.stringify(
      {
        title: BOOK_TITLE,
        subtitle: BOOK_SUBTITLE,
        author,
        totalPages,
        parts: BOOK_PARTS,
        breeds: BREED_PROFILES,
        resources: RESOURCE_TEMPLATES,
        glossary: GLOSSARY_TERMS,
        faqs: FAQ_ITEMS,
        references: REFERENCES,
      },
      null,
      2
    );
    const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
    triggerDownload(blob, 'The_Complete_Dog_Mastery_Guide_Source.json');
    setSuccessMsg('Downloaded structured editable JSON source.');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1529]/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl border border-[#DDD1B8] bg-[#FDFBF7] shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#EDE5D4] px-6 py-5 bg-[#0F1F3A] text-white">
          <div>
            <p className="font-sans text-[10px] font-semibold tracking-[0.18em] uppercase text-[#E6D3A8]">
              {ui.eyebrow}
            </p>
            <h2 id="export-dialog-title" className="mt-1 font-display text-2xl font-semibold">
              {ui.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export dialog"
            className="p-1 text-[#E6D3A8] hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* Hindi A4 PDF Export */}
          <div className="border border-[#B48A3E] bg-white p-4">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-[#8F6D2E]">
              {ui.hindiPdfHeading}
            </p>
            <p className="mt-1 font-sans text-sm sm:text-[15px] font-semibold text-[#0F1F3A] break-all">
              {HINDI_BOOK_META.pdfFilename}
            </p>
            <p className="mt-1 font-serif text-xs leading-relaxed text-[#5B6678]">{ui.hindiPdfDesc}</p>
            <button
              type="button"
              onClick={() => handleDownloadPdf('hi')}
              disabled={downloadingLang !== null}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 bg-[#0F1F3A] px-5 py-2.5 font-sans text-sm font-medium text-white hover:bg-[#182D50] disabled:opacity-60 cursor-pointer"
            >
              {downloadingLang === 'hi' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  हिंदी PDF तैयार हो रही है…
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {ui.btnHiPdf}
                </>
              )}
            </button>
          </div>

          {/* English 307-Page PDF Export */}
          <div className="border border-[#DDD1B8] bg-white p-4">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-[#5B6678]">
              {ui.pdfHeading(totalPages)}
            </p>
            <p className="mt-1 font-sans text-sm sm:text-[15px] font-semibold text-[#0F1F3A] break-all">
              {PDF_FILENAME}
            </p>
            <p className="mt-1 font-serif text-xs leading-relaxed text-[#5B6678]">{ui.pdfDesc}</p>
            <button
              type="button"
              onClick={() => handleDownloadPdf('en')}
              disabled={downloadingLang !== null}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 border border-[#0F1F3A] bg-[#FDFBF7] px-5 py-2.5 font-sans text-sm font-medium text-[#0F1F3A] hover:bg-[#EDE5D4] disabled:opacity-60 cursor-pointer"
            >
              {downloadingLang === 'en' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Typesetting {totalPages}-page A4 PDF…
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {ui.btnEnPdf}
                </>
              )}
            </button>
          </div>

          {/* Secondary Editable Source Exports */}
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="flex items-start gap-3 border border-[#DDD1B8] bg-white p-4 text-left hover:border-[#0F1F3A] cursor-pointer"
            >
              <FileText className="h-4 w-4 text-[#8F6D2E] mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                <span className="block font-sans text-xs font-semibold text-[#0F1F3A]">{ui.mdTitle}</span>
                <span className="mt-0.5 block font-sans text-[11px] text-[#5B6678]">{ui.mdSub}</span>
              </span>
            </button>

            <button
              type="button"
              onClick={handleDownloadJson}
              className="flex items-start gap-3 border border-[#DDD1B8] bg-white p-4 text-left hover:border-[#0F1F3A] cursor-pointer"
            >
              <FileCode className="h-4 w-4 text-[#8F6D2E] mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                <span className="block font-sans text-xs font-semibold text-[#0F1F3A]">{ui.jsonTitle}</span>
                <span className="mt-0.5 block font-sans text-[11px] text-[#5B6678]">{ui.jsonSub}</span>
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              setTimeout(() => window.print(), 150);
            }}
            className="inline-flex w-full items-center justify-center gap-2 border border-[#DDD1B8] bg-transparent px-4 py-2 font-sans text-xs font-medium text-[#354052] hover:border-[#0F1F3A] cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            {ui.printBtn}
          </button>

          {errorMsg && (
            <p className="border border-[#8E2F2F]/40 bg-[#8E2F2F]/5 px-3 py-2 font-sans text-xs text-[#8E2F2F]">
              {errorMsg}
            </p>
          )}
          {successMsg && (
            <p className="border border-[#1F5C44]/40 bg-[#1F5C44]/5 px-3 py-2 font-sans text-xs text-[#1F5C44]">
              {successMsg}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
