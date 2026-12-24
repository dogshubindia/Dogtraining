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

interface ExportModalProps {
  open: boolean;
  author: AuthorProfile;
  totalPages: number;
  onClose: () => void;
}

export function ExportModal({ open, author, totalPages, onClose }: ExportModalProps) {
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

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

  const handleDownloadPdf = async () => {
    setDownloadingPdf(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      const response = await fetch('/api/export-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ author }),
      });

      if (!response.ok) {
        throw new Error(`Export server responded with status ${response.status}`);
      }

      const blob = await response.blob();
      triggerDownload(blob, PDF_FILENAME);
      setSuccessMsg(`Downloaded ${PDF_FILENAME} (${(blob.size / (1024 * 1024)).toFixed(2)} MB)`);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? `${err.message}. You can also use Print A4 below.`
          : 'Could not generate PDF right now. Try Print A4 below.'
      );
    } finally {
      setDownloadingPdf(false);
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
              Publication Export Studio
            </p>
            <h2 id="export-dialog-title" className="mt-1 font-display text-2xl font-semibold">
              Export Complete Edition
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
          {/* Primary Real PDF Export */}
          <div className="border border-[#B48A3E] bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-[#8F6D2E]">
                  High-Resolution Vector A4 PDF · {totalPages} Pages
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-[#0F1F3A]">{PDF_FILENAME}</p>
                <p className="mt-1 font-serif text-xs leading-relaxed text-[#5B6678]">
                  Includes navy/cream/gold front cover, copyright, disclaimer, clickable Table of Contents, PDF sidebar
                  bookmarks, all 12 Parts (116 chapters), 24 Breed Profiles, 11 printable templates, embedded photos,
                  running headers/footers, clickable bibliography URLs, glossary, index, and your author profile.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloadingPdf}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 bg-[#0F1F3A] px-5 py-3 font-sans text-sm font-medium text-white hover:bg-[#182D50] disabled:opacity-60 cursor-pointer"
            >
              {downloadingPdf ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Typesetting {totalPages}-page A4 PDF…
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Generate &amp; Download PDF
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
                <span className="block font-sans text-xs font-semibold text-[#0F1F3A]">Editable Markdown</span>
                <span className="mt-0.5 block font-sans text-[11px] text-[#5B6678]">Full manuscript (.md)</span>
              </span>
            </button>

            <button
              type="button"
              onClick={handleDownloadJson}
              className="flex items-start gap-3 border border-[#DDD1B8] bg-white p-4 text-left hover:border-[#0F1F3A] cursor-pointer"
            >
              <FileCode className="h-4 w-4 text-[#8F6D2E] mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                <span className="block font-sans text-xs font-semibold text-[#0F1F3A]">Structured Source</span>
                <span className="mt-0.5 block font-sans text-[11px] text-[#5B6678]">Editable book data (.json)</span>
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
            Print Current Active View (Browser A4)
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
