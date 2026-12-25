import { useEffect, useState } from 'react';
import { Download, Loader2, Lock, Printer, X } from 'lucide-react';
import { PDF_FILENAME } from '../data/bookAssembly';
import { AppLang, HINDI_BOOK_META, UI_LABELS } from '../data/hindiI18n';

interface ExportModalProps {
  open: boolean;
  lang: AppLang;
  totalPages: number;
  accessToken: string | null;
  onRequirePurchase: () => void;
  onClose: () => void;
}

export function ExportModal({
  open,
  lang,
  totalPages,
  accessToken,
  onRequirePurchase,
  onClose,
}: ExportModalProps) {
  const [downloadingLang, setDownloadingLang] = useState<AppLang | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const ui = UI_LABELS[lang].exportModal;
  const isHi = lang === 'hi';

  useEffect(() => {
    if (!open) return;
    setErrorMsg(null);
    setSuccessMsg(null);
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
    if (!accessToken) {
      onClose();
      onRequirePurchase();
      return;
    }
    setDownloadingLang(targetLang);
    setErrorMsg(null);
    setSuccessMsg(null);
    const filename = targetLang === 'hi' ? HINDI_BOOK_META.pdfFilename : PDF_FILENAME;
    try {
      const response = await fetch('/api/export-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ lang: targetLang }),
      });
      if (response.status === 401) {
        throw new Error(
          isHi
            ? 'डाउनलोड के लिए सत्यापित भुगतान आवश्यक है।'
            : 'Verified payment is required to download this PDF.'
        );
      }
      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || !contentType.includes('application/pdf')) {
        throw new Error(`Export server responded with status ${response.status}`);
      }
      const blob = await response.blob();
      triggerDownload(blob, filename);
      setSuccessMsg(`Downloaded ${filename} (${(blob.size / (1024 * 1024)).toFixed(2)} MB)`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not download PDF right now.');
    } finally {
      setDownloadingLang(null);
    }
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
              {accessToken ? ui.title : isHi ? 'खरीदारी के बाद डाउनलोड खुलेंगे' : 'Downloads Locked'}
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
          {!accessToken ? (
            <div className="text-center py-4 space-y-4">
              <div className="mx-auto flex h-11 w-11 items-center justify-center bg-[#0F1F3A] text-[#E6D3A8]">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="font-serif text-sm leading-relaxed text-[#354052] max-w-sm mx-auto">
                {isHi
                  ? 'अंग्रेज़ी (307 पृष्ठ) और हिंदी (45 पृष्ठ) दोनों PDF सुरक्षित हैं। डाउनलोड करने के लिए ₹199 का सत्यापित भुगतान पूरा करें।'
                  : 'Both the English (307-page) and Hindi (45-page) PDFs are protected. Complete verified ₹199 payment to unlock instant downloads.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequirePurchase();
                }}
                className="inline-flex items-center justify-center gap-2 bg-[#0F1F3A] px-6 py-3 font-sans text-sm font-semibold text-white hover:bg-[#182D50] cursor-pointer"
              >
                {isHi ? 'अभी खरीदें — ₹199' : 'Buy Now — ₹199'}
              </button>
            </div>
          ) : (
            <>
              {/* Hindi A4 PDF Export */}
              <div className="border border-[#B48A3E] bg-white p-4">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-[#8F6D2E]">
                  {ui.hindiPdfHeading}
                </p>
                <p className="mt-1 font-sans text-sm sm:text-[15px] font-semibold text-[#0F1F3A] break-all">
                  {HINDI_BOOK_META.pdfFilename}
                </p>
                <p className="mt-1 font-serif text-xs leading-relaxed text-[#5B6678]">
                  {ui.hindiPdfDesc}
                </p>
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
                      Downloading {totalPages}-page A4 PDF…
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" aria-hidden="true" />
                      {ui.btnEnPdf}
                    </>
                  )}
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
            </>
          )}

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
