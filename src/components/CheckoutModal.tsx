import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Download, Loader2, X } from 'lucide-react';
import { AuthorProfile } from '../data/types';
import { PDF_FILENAME } from '../data/bookAssembly';
import { AppLang, HINDI_BOOK_META } from '../data/hindiI18n';
import { EditionPlan } from './SalesLandingView';

interface CheckoutModalProps {
  plan: EditionPlan | null;
  lang: AppLang;
  author: AuthorProfile;
  onClose: () => void;
  onStartReading: () => void;
}

interface OrderReceipt {
  orderId: string;
  name: string;
  email: string;
  phone: string;
  planId: EditionPlan['id'];
  planName: string;
  priceInr: number;
}

export function CheckoutModal({ plan, lang, author, onClose, onStartReading }: CheckoutModalProps) {
  const isHi = lang === 'hi';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);
  const [downloadingLang, setDownloadingLang] = useState<AppLang | null>(null);
  const [downloadNote, setDownloadNote] = useState<string | null>(null);

  useEffect(() => {
    if (!plan) return;
    setFormError(null);
    setDownloadNote(null);
    setReceipt(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [plan, onClose]);

  if (!plan) return null;

  const triggerFileDownload = async (targetLang: AppLang) => {
    setDownloadingLang(targetLang);
    setDownloadNote(null);
    const filename = targetLang === 'hi' ? HINDI_BOOK_META.pdfFilename : PDF_FILENAME;
    try {
      let blob: Blob | null = null;
      try {
        const res = await fetch('/api/export-pdf', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ author, lang: targetLang }),
        });
        const contentType = res.headers.get('content-type') || '';
        if (res.ok && contentType.includes('application/pdf')) {
          blob = await res.blob();
        }
      } catch {
        // Static hosting fallback below
      }

      if (!blob) {
        const staticRes = await fetch(`./downloads/${filename}`);
        const staticType = staticRes.headers.get('content-type') || '';
        if (!staticRes.ok || staticType.includes('text/html')) {
          throw new Error('Could not locate PDF file.');
        }
        blob = await staticRes.blob();
      }

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      setDownloadNote(
        isHi ? `डाउनलोड शुरू हुआ: ${filename}` : `Download started: ${filename}`
      );
    } catch {
      setDownloadNote(
        isHi
          ? 'PDF डाउनलोड अभी उपलब्ध नहीं हो पाया — कृपया ऊपर दिए गए PDF निर्यात बटन से प्रयास करें।'
          : 'PDF download is unavailable right now — please try again via Export PDF.'
      );
    } finally {
      setDownloadingLang(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (trimmedName.length < 2) {
      setFormError(isHi ? 'कृपया अपना पूरा नाम लिखें।' : 'Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError(isHi ? 'कृपया सही ईमेल पता दर्ज करें।' : 'Please enter a valid email address.');
      return;
    }
    setFormError(null);
    const orderId = `DMG-${Math.floor(100000 + Math.random() * 900000)}`;
    const newReceipt: OrderReceipt = {
      orderId,
      name: trimmedName,
      email: trimmedEmail,
      phone: phone.trim(),
      planId: plan.id,
      planName: plan.name,
      priceInr: plan.priceInr,
    };
    setReceipt(newReceipt);
    try {
      const existing = JSON.parse(localStorage.getItem('dog-mastery-orders-v1') || '[]');
      localStorage.setItem('dog-mastery-orders-v1', JSON.stringify([newReceipt, ...existing].slice(0, 10)));
    } catch {
      // Ignore storage failures
    }
  };

  const includesHindi = plan.id === 'hindi' || plan.id === 'bundle';
  const includesEnglish = plan.id === 'english' || plan.id === 'bundle';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1529]/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg border border-[#DDD1B8] bg-[#FDFBF7] shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 border-b border-[#EDE5D4] bg-[#0F1F3A] px-6 py-5 text-white">
          <div>
            <p className="font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-[#E6D3A8]">
              {receipt
                ? isHi
                  ? 'ऑर्डर पुष्टि'
                  : 'Order Confirmed'
                : isHi
                  ? 'डिजिटल ऑर्डर'
                  : 'Digital Order'}
            </p>
            <h2 id="checkout-dialog-title" className="mt-1 font-display text-2xl font-semibold">
              {receipt ? (isHi ? 'आपकी ई-बुक तैयार है' : 'Your Ebook Is Ready') : plan.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isHi ? 'बंद करें' : 'Close checkout'}
            className="p-1 text-[#E6D3A8] hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          {!receipt ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-baseline justify-between border-b border-[#EDE5D4] pb-4">
                <div>
                  <p className="font-sans text-xs text-[#5B6678]">{plan.formatLine}</p>
                  <p className="mt-0.5 font-serif text-sm text-[#354052]">{plan.tagline}</p>
                </div>
                <p className="font-display text-3xl font-semibold text-[#0F1F3A] tabular-nums shrink-0 pl-4">
                  ₹{plan.priceInr}
                </p>
              </div>

              <div>
                <label htmlFor="buyer-name" className="block font-sans text-xs font-semibold text-[#0F1F3A]">
                  {isHi ? 'पूरा नाम' : 'Full Name'}
                </label>
                <input
                  id="buyer-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isHi ? 'जैसे: राहुल शर्मा' : 'e.g. Rahul Sharma'}
                  className="mt-1.5 w-full border border-[#DDD1B8] bg-white px-3.5 py-2.5 font-sans text-sm text-[#1C2331] focus:border-[#0F1F3A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="buyer-email" className="block font-sans text-xs font-semibold text-[#0F1F3A]">
                  {isHi ? 'ईमेल पता (रसीद व एक्सेस के लिए)' : 'Email Address (for receipt & access)'}
                </label>
                <input
                  id="buyer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full border border-[#DDD1B8] bg-white px-3.5 py-2.5 font-sans text-sm text-[#1C2331] focus:border-[#0F1F3A] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="buyer-phone" className="block font-sans text-xs font-semibold text-[#0F1F3A]">
                  {isHi ? 'मोबाइल / WhatsApp (वैकल्पिक)' : 'Phone / WhatsApp (optional)'}
                </label>
                <input
                  id="buyer-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="mt-1.5 w-full border border-[#DDD1B8] bg-white px-3.5 py-2.5 font-sans text-sm text-[#1C2331] focus:border-[#0F1F3A] focus:outline-none"
                />
              </div>

              {formError && (
                <p className="border border-[#8E2F2F]/40 bg-[#8E2F2F]/5 px-3 py-2 font-sans text-xs text-[#8E2F2F]">
                  {formError}
                </p>
              )}

              <p className="border border-[#E6D3A8] bg-white px-3.5 py-2.5 font-sans text-xs leading-relaxed text-[#5B6678]">
                {isHi
                  ? 'ऑनलाइन पेमेंट गेटवे (UPI / Razorpay) अभी कनेक्ट नहीं है। अभी आगे बढ़ने पर आपका डेमो ऑर्डर सुरक्षित होकर तुरंत प्रीव्यू डाउनलोड खुल जाएगा — कोई कार्ड या पैसे नहीं लिए जा रहे।'
                  : 'Live UPI / Razorpay payment gateway is not connected yet. Continuing creates a preview order reservation and opens instant PDF access—no card details are requested or charged.'}
              </p>

              <button
                type="submit"
                className="w-full bg-[#0F1F3A] px-5 py-3 font-sans text-sm font-semibold text-[#FDFBF7] hover:bg-[#182D50] cursor-pointer"
              >
                {isHi ? `आगे बढ़ें — ₹${plan.priceInr} संस्करण` : `Continue to ${plan.name} — ₹${plan.priceInr}`}
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="flex items-start gap-3 border border-[#1F5C44]/30 bg-white p-4">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1F5C44] mt-0.5" aria-hidden="true" />
                <div className="font-sans text-xs leading-relaxed text-[#354052]">
                  <p className="font-semibold text-[#0F1F3A]">
                    {isHi ? 'ऑर्डर संदर्भ संख्या' : 'Order Reference'}:{' '}
                    <span className="tabular-nums">{receipt.orderId}</span>
                  </p>
                  <p className="mt-1">
                    {receipt.name} · {receipt.email}
                  </p>
                  <p className="mt-0.5 text-[#5B6678]">
                    {receipt.planName} · ₹{receipt.priceInr}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {includesHindi && (
                  <button
                    type="button"
                    disabled={downloadingLang !== null}
                    onClick={() => triggerFileDownload('hi')}
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#0F1F3A] px-5 py-3 font-sans text-sm font-semibold text-white hover:bg-[#182D50] disabled:opacity-60 cursor-pointer"
                  >
                    {downloadingLang === 'hi' ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Download className="h-4 w-4" aria-hidden="true" />
                    )}
                    {isHi ? 'हिंदी A4 PDF डाउनलोड करें (45 पृष्ठ)' : 'Download Hindi A4 PDF (45 Pages)'}
                  </button>
                )}

                {includesEnglish && (
                  <button
                    type="button"
                    disabled={downloadingLang !== null}
                    onClick={() => triggerFileDownload('en')}
                    className={`inline-flex w-full items-center justify-center gap-2 px-5 py-3 font-sans text-sm font-semibold disabled:opacity-60 cursor-pointer ${
                      includesHindi
                        ? 'border border-[#0F1F3A] bg-white text-[#0F1F3A] hover:bg-[#EDE5D4]'
                        : 'bg-[#0F1F3A] text-white hover:bg-[#182D50]'
                    }`}
                  >
                    {downloadingLang === 'en' ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Download className="h-4 w-4" aria-hidden="true" />
                    )}
                    {isHi ? 'अंग्रेज़ी A4 PDF डाउनलोड करें (307 पृष्ठ)' : 'Download English A4 PDF (307 Pages)'}
                  </button>
                )}
              </div>

              {downloadNote && (
                <p className="font-sans text-xs text-[#1F5C44] text-center">{downloadNote}</p>
              )}

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartReading();
                }}
                className="w-full border border-[#DDD1B8] bg-transparent px-4 py-2.5 font-sans text-xs font-medium text-[#354052] hover:border-[#0F1F3A] cursor-pointer"
              >
                {isHi ? 'ब्राउज़र में ई-बुक पढ़ना शुरू करें' : 'Open Interactive Web Reader'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
