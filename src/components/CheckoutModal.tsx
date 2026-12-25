import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Download, ExternalLink, KeyRound, Loader2, ShieldCheck, X } from 'lucide-react';
import { AuthorProfile } from '../data/types';
import { BOOK_IMAGES } from '../data/images';
import { PDF_FILENAME, SUPERPROFILE_CHECKOUT_URL } from '../data/bookAssembly';
import { AppLang, HINDI_BOOK_META } from '../data/hindiI18n';
import { EditionPlan } from './SalesLandingView';

export interface VerifiedBuyerSession {
  orderId: string;
  buyerName: string;
  buyerEmail: string;
  priceInr: number;
  expiresAt: number;
}

interface PaymentConfig {
  priceInr: number;
  pricePaise: number;
  currency: string;
  superprofileUrl: string | null;
  razorpayEnabled: boolean;
  razorpayKeyId: string | null;
  accessCodeEnabled: boolean;
}

function sanitizeHttpsUrl(raw?: string | null): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

const FALLBACK_SUPERPROFILE_URL =
  sanitizeHttpsUrl(import.meta.env.VITE_SUPERPROFILE_CHECKOUT_URL as string | undefined) ??
  SUPERPROFILE_CHECKOUT_URL;

interface RazorpayResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

interface CheckoutModalProps {
  plan: EditionPlan | null;
  initialTab?: 'pay' | 'unlock';
  lang: AppLang;
  author: AuthorProfile;
  accessToken: string | null;
  verifiedBuyer: VerifiedBuyerSession | null;
  onUnlocked: (token: string, buyer: VerifiedBuyerSession) => void;
  onClose: () => void;
  onStartReading: () => void;
}

function loadRazorpayScript(): Promise<boolean> {
  if (typeof window !== 'undefined' && window.Razorpay) {
    return Promise.resolve(true);
  }
  return new Promise((resolve) => {
    const existing = document.querySelector('script[data-razorpay="true"]');
    if (existing) {
      existing.addEventListener('load', () => resolve(Boolean(window.Razorpay)));
      existing.addEventListener('error', () => resolve(false));
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.dataset.razorpay = 'true';
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function CheckoutModal({
  plan,
  initialTab = 'pay',
  lang,
  author,
  accessToken,
  verifiedBuyer,
  onUnlocked,
  onClose,
  onStartReading,
}: CheckoutModalProps) {
  const isHi = lang === 'hi';
  const [tab, setTab] = useState<'pay' | 'unlock'>(initialTab);
  const [config, setConfig] = useState<PaymentConfig | null>(null);
  const [loadingConfig, setLoadingConfig] = useState(false);

  // Payment form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  // Restore / access code state
  const [restoreOrderId, setRestoreOrderId] = useState('');
  const [restoreEmail, setRestoreEmail] = useState('');
  const [accessCode, setAccessCode] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [downloadingLang, setDownloadingLang] = useState<AppLang | null>(null);
  const [downloadNote, setDownloadNote] = useState<string | null>(null);

  useEffect(() => {
    if (!plan) return;
    setTab(initialTab);
    setErrorMsg(null);
    setDownloadNote(null);
    setLoadingConfig(true);
    fetch('/api/payment/config')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('no-backend'))))
      .then((data: PaymentConfig) =>
        setConfig({
          ...data,
          superprofileUrl: sanitizeHttpsUrl(data.superprofileUrl) ?? FALLBACK_SUPERPROFILE_URL,
        })
      )
      .catch(() =>
        setConfig({
          priceInr: 199,
          pricePaise: 19900,
          currency: 'INR',
          superprofileUrl: FALLBACK_SUPERPROFILE_URL,
          razorpayEnabled: false,
          razorpayKeyId: null,
          accessCodeEnabled: false,
        })
      )
      .finally(() => setLoadingConfig(false));

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [plan, initialTab, onClose]);

  if (!plan) return null;

  const triggerProtectedDownload = async (targetLang: AppLang) => {
    if (!accessToken) {
      setErrorMsg(
        isHi
          ? 'डाउनलोड के लिए सत्यापित भुगतान आवश्यक है।'
          : 'Verified payment is required before downloading.'
      );
      return;
    }
    setDownloadingLang(targetLang);
    setDownloadNote(null);
    setErrorMsg(null);
    const filename = targetLang === 'hi' ? HINDI_BOOK_META.pdfFilename : PDF_FILENAME;

    try {
      const res = await fetch('/api/export-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ lang: targetLang }),
      });

      if (res.status === 401) {
        throw new Error(
          isHi
            ? 'आपका सत्यापित सत्र समाप्त हो गया है — कृपया ऑर्डर ID से फिर अनलॉक करें।'
            : 'Your verified session expired—please unlock again using your Order ID.'
        );
      }
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/pdf')) {
        throw new Error(isHi ? 'PDF डाउनलोड उपलब्ध नहीं हो पाया।' : 'Unable to download PDF right now.');
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      setDownloadNote(isHi ? `डाउनलोड शुरू हुआ: ${filename}` : `Download started: ${filename}`);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : isHi
            ? 'डाउनलोड शुरू नहीं हो सका।'
            : 'Could not start protected download.'
      );
    } finally {
      setDownloadingLang(null);
    }
  };

  const handlePaySubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    if (trimmedName.length < 2) {
      setErrorMsg(isHi ? 'कृपया अपना पूरा नाम लिखें।' : 'Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg(isHi ? 'कृपया सही ईमेल पता दर्ज करें।' : 'Please enter a valid email address.');
      return;
    }
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const orderRes = await fetch('/api/payment/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: trimmedName, email: trimmedEmail, phone: phone.trim() }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        throw new Error(
          orderData.error ||
            (isHi ? 'भुगतान शुरू नहीं हो पाया।' : 'Could not initiate verified payment.')
        );
      }

      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        throw new Error(
          isHi
            ? 'Razorpay पेमेंट विंडो लोड नहीं हो सकी। इंटरनेट जांचकर दोबारा प्रयास करें।'
            : 'Could not load Razorpay Checkout. Check your connection and try again.'
        );
      }

      const rzp = new window.Razorpay({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        order_id: orderData.razorpayOrderId,
        name: author.name || 'DogsHub India',
        description: 'Complete Dog Mastery Guide (EN + HI A4 PDF)',
        prefill: {
          name: trimmedName,
          email: trimmedEmail,
          contact: phone.trim(),
        },
        theme: { color: '#0F1F3A' },
        handler: async (rzResp: RazorpayResponse) => {
          setSubmitting(true);
          setErrorMsg(null);
          try {
            const verifyRes = await fetch('/api/payment/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                ...rzResp,
                name: trimmedName,
                email: trimmedEmail,
                phone: phone.trim(),
              }),
            });
            const verifyData = await verifyRes.json();
            if (!verifyRes.ok || !verifyData.verified || !verifyData.accessToken) {
              throw new Error(
                verifyData.error ||
                  (isHi ? 'भुगतान सत्यापन विफल रहा।' : 'Payment verification failed.')
              );
            }
            onUnlocked(verifyData.accessToken, verifyData.order);
          } catch (verifyErr) {
            setErrorMsg(
              verifyErr instanceof Error
                ? verifyErr.message
                : isHi
                  ? 'भुगतान सत्यापित नहीं हो पाया।'
                  : 'Payment could not be verified.'
            );
          } finally {
            setSubmitting(false);
          }
        },
        modal: {
          ondismiss: () => setSubmitting(false),
        },
      });
      rzp.open();
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : isHi
            ? 'पेमेंट प्रक्रिया अभी उपलब्ध नहीं है।'
            : 'Payment checkout is currently unavailable.'
      );
      setSubmitting(false);
    }
  };

  const handleRestoreOrder = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/payment/restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: restoreOrderId.trim(), email: restoreEmail.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.verified || !data.accessToken) {
        throw new Error(
          data.error ||
            (isHi ? 'यह ऑर्डर ID या ईमेल सत्यापित नहीं मिला।' : 'No verified paid order matched.')
        );
      }
      onUnlocked(data.accessToken, data.order);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : isHi
            ? 'सत्यापन विफल रहा।'
            : 'Order verification failed.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyAccessCode = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/access/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: accessCode.trim(), email: restoreEmail.trim() || author.email }),
      });
      const data = await res.json();
      if (!res.ok || !data.verified || !data.accessToken) {
        throw new Error(data.error || (isHi ? 'अमान्य एक्सेस कोड।' : 'Invalid access code.'));
      }
      onUnlocked(data.accessToken, data.order);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : isHi ? 'कोड अमान्य है।' : 'Invalid code.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1529]/70 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg border border-[#DDD1B8] bg-[#FDFBF7] shadow-2xl max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 border-b border-[#EDE5D4] bg-[#0F1F3A] px-6 py-5 text-white">
          <div className="flex items-center gap-3.5 min-w-0">
            <span className="h-11 w-11 shrink-0 rounded-full overflow-hidden border border-[#C9A35B]/65 bg-[#0F1F3A] block">
              <img
                src={BOOK_IMAGES.brandLogo.src}
                alt={BOOK_IMAGES.brandLogo.alt}
                className="h-full w-full object-cover scale-[1.42]"
              />
            </span>
            <div className="min-w-0">
              <p className="font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-[#E6D3A8]">
                {verifiedBuyer
                  ? isHi
                    ? 'सत्यापित एक्सेस सक्रिय'
                    : 'Verified Access Active'
                  : isHi
                    ? 'DogsHub India · ₹199 चेकआउट'
                    : 'DogsHub India · ₹199 Checkout'}
              </p>
              <h2 id="checkout-dialog-title" className="mt-0.5 font-display text-2xl font-semibold leading-tight">
                {verifiedBuyer
                  ? isHi
                    ? 'आपकी दोनों PDF तैयार हैं'
                    : 'Both PDFs Are Unlocked'
                  : plan.name}
              </h2>
            </div>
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
          {verifiedBuyer && accessToken ? (
            <div className="space-y-4">
              <div className="flex items-start gap-3 border border-[#1F5C44]/30 bg-white p-4">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1F5C44] mt-0.5" aria-hidden="true" />
                <div className="font-sans text-xs leading-relaxed text-[#354052]">
                  <p className="font-semibold text-[#0F1F3A]">
                    {isHi ? 'सत्यापित ऑर्डर संदर्भ' : 'Verified Order Reference'}:{' '}
                    <span className="tabular-nums">{verifiedBuyer.orderId}</span>
                  </p>
                  <p className="mt-1">
                    {verifiedBuyer.buyerName} · {verifiedBuyer.buyerEmail}
                  </p>
                  <p className="mt-0.5 text-[#5B6678]">
                    {isHi ? 'एकमुश्त ₹199 · दोनों PDF अनलॉक' : 'Flat ₹199 · Both PDFs Unlocked'}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  disabled={downloadingLang !== null}
                  onClick={() => triggerProtectedDownload('hi')}
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#0F1F3A] px-5 py-3 font-sans text-sm font-semibold text-white hover:bg-[#182D50] disabled:opacity-60 cursor-pointer"
                >
                  {downloadingLang === 'hi' ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Download className="h-4 w-4" aria-hidden="true" />
                  )}
                  {isHi ? 'हिंदी A4 PDF डाउनलोड करें (45 पृष्ठ)' : 'Download Hindi A4 PDF (45 Pages)'}
                </button>

                <button
                  type="button"
                  disabled={downloadingLang !== null}
                  onClick={() => triggerProtectedDownload('en')}
                  className="inline-flex w-full items-center justify-center gap-2 border border-[#0F1F3A] bg-white px-5 py-3 font-sans text-sm font-semibold text-[#0F1F3A] hover:bg-[#EDE5D4] disabled:opacity-60 cursor-pointer"
                >
                  {downloadingLang === 'en' ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Download className="h-4 w-4" aria-hidden="true" />
                  )}
                  {isHi ? 'अंग्रेज़ी A4 PDF डाउनलोड करें (307 पृष्ठ)' : 'Download English A4 PDF (307 Pages)'}
                </button>
              </div>

              {errorMsg && (
                <p className="border border-[#8E2F2F]/40 bg-[#8E2F2F]/5 px-3 py-2 font-sans text-xs text-[#8E2F2F]">
                  {errorMsg}
                </p>
              )}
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
          ) : (
            <div>
              {/* Mode Switch Tabs */}
              <div className="mb-5 grid grid-cols-2 border border-[#DDD1B8] bg-white">
                <button
                  type="button"
                  onClick={() => {
                    setTab('pay');
                    setErrorMsg(null);
                  }}
                  className={`py-2.5 font-sans text-xs font-semibold cursor-pointer ${
                    tab === 'pay' ? 'bg-[#0F1F3A] text-white' : 'text-[#5B6678] hover:text-[#0F1F3A]'
                  }`}
                >
                  {isHi ? 'नया भुगतान — ₹199' : 'Pay ₹199 Now'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTab('unlock');
                    setErrorMsg(null);
                  }}
                  className={`py-2.5 font-sans text-xs font-semibold cursor-pointer ${
                    tab === 'unlock' ? 'bg-[#0F1F3A] text-white' : 'text-[#5B6678] hover:text-[#0F1F3A]'
                  }`}
                >
                  {isHi ? 'ऑर्डर ID / कोड' : 'Restore / Access Code'}
                </button>
              </div>

              {loadingConfig ? (
                <div className="py-10 flex items-center justify-center gap-2 font-sans text-xs text-[#5B6678]">
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  {isHi ? 'सुरक्षित पेमेंट स्थिति जाँची जा रही है…' : 'Checking payment status…'}
                </div>
              ) : tab === 'pay' ? (
                config?.superprofileUrl ? (
                  <div className="space-y-4">
                    <div className="flex items-baseline justify-between border-b border-[#EDE5D4] pb-4">
                      <div>
                        <p className="font-sans text-xs text-[#5B6678]">{plan.formatLine}</p>
                        <p className="mt-0.5 font-serif text-sm text-[#354052]">{plan.tagline}</p>
                      </div>
                      <p className="font-display text-3xl font-semibold text-[#0F1F3A] tabular-nums shrink-0 pl-4">
                        ₹{plan.priceInr}
                      </p>
                    </div>

                    <div className="border border-[#DDD1B8] bg-white p-4 space-y-2.5 font-sans text-xs text-[#354052]">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1F5C44] mt-0.5" aria-hidden="true" />
                        <span>
                          {isHi
                            ? 'SuperProfile के सुरक्षित चेकआउट पर UPI, कार्ड या नेटबैंकिंग से ₹199 भुगतान करें।'
                            : 'Complete your flat ₹199 payment safely via UPI, Card, or Netbanking on SuperProfile.'}
                        </span>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1F5C44] mt-0.5" aria-hidden="true" />
                        <span>
                          {isHi
                            ? 'भुगतान के तुरंत बाद अंग्रेज़ी (307 पृष्ठ) और हिंदी (45 पृष्ठ) दोनों PDF डाउनलोड के लिए मिलेंगी।'
                            : 'Get instant access to both English (307p) and Hindi (45p) illustrated A4 PDFs right after payment.'}
                        </span>
                      </div>
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1F5C44] mt-0.5" aria-hidden="true" />
                        <span>
                          {isHi
                            ? 'कोई सब्सक्रिप्शन नहीं — एकमुश्त ₹199, आजीवन ऑफ़लाइन उपयोग।'
                            : 'No subscription or hidden fees — one-time ₹199, offline access forever.'}
                        </span>
                      </div>
                    </div>

                    <a
                      href={config.superprofileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 bg-[#0F1F3A] px-5 py-3.5 font-sans text-sm font-semibold text-[#FDFBF7] transition-colors hover:bg-[#182D50]"
                    >
                      {isHi
                        ? `SuperProfile पर ₹${plan.priceInr} भुगतान करें`
                        : `Pay ₹${plan.priceInr} on SuperProfile`}
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <div className="flex items-center justify-center gap-1.5 font-sans text-[11px] text-[#5B6678]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#1F5C44]" aria-hidden="true" />
                      <span>
                        {isHi
                          ? 'सुरक्षित बाहरी SuperProfile चेकआउट · PDF सीधे अनधिकृत डाउनलोड से लॉक हैं'
                          : 'Verified SuperProfile checkout · Unpaid PDF downloads stay locked'}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setTab('unlock')}
                      className="inline-flex w-full items-center justify-center gap-2 border border-[#DDD1B8] bg-white px-4 py-2.5 font-sans text-xs font-medium text-[#354052] hover:border-[#0F1F3A] cursor-pointer"
                    >
                      <KeyRound className="h-3.5 w-3.5 text-[#8F6D2E]" aria-hidden="true" />
                      {isHi ? 'पहले ही खरीद चुके हैं? ऑर्डर ID / कोड से खोलें' : 'Already purchased? Unlock with Order ID / Code'}
                    </button>
                  </div>
                ) : config?.razorpayEnabled ? (
                  <form onSubmit={handlePaySubmit} className="space-y-4">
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
                        {isHi ? 'ईमेल पता (ऑर्डर रसीद व री-डाउनलोड के लिए)' : 'Email Address (for receipt & re-download)'}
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

                    {errorMsg && (
                      <p className="border border-[#8E2F2F]/40 bg-[#8E2F2F]/5 px-3 py-2 font-sans text-xs text-[#8E2F2F]">
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 bg-[#0F1F3A] px-5 py-3.5 font-sans text-sm font-semibold text-[#FDFBF7] hover:bg-[#182D50] disabled:opacity-60 cursor-pointer"
                    >
                      {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                      {isHi ? `Razorpay से ₹${plan.priceInr} भुगतान करें` : `Pay ₹${plan.priceInr} Securely with Razorpay`}
                    </button>

                    <div className="flex items-center justify-center gap-1.5 font-sans text-[11px] text-[#5B6678]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#1F5C44]" aria-hidden="true" />
                      <span>{isHi ? 'सर्वर-सत्यापित UPI / कार्ड / नेटबैंकिंग भुगतान' : 'Server-verified UPI / Card / Netbanking payment'}</span>
                    </div>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-baseline justify-between border-b border-[#EDE5D4] pb-4">
                      <div>
                        <p className="font-sans text-xs text-[#5B6678]">{plan.formatLine}</p>
                        <p className="mt-0.5 font-serif text-sm text-[#354052]">{plan.tagline}</p>
                      </div>
                      <p className="font-display text-3xl font-semibold text-[#0F1F3A] tabular-nums shrink-0 pl-4">
                        ₹{plan.priceInr}
                      </p>
                    </div>

                    <div className="border border-[#B48A3E]/60 bg-white p-5">
                      <div className="flex items-center gap-2 text-[#0F1F3A]">
                        <ExternalLink className="h-4 w-4 text-[#8F6D2E] shrink-0" aria-hidden="true" />
                        <p className="font-sans text-sm font-semibold">
                          {isHi ? 'SuperProfile चेकआउट लिंक जुड़ना बाकी है' : 'SuperProfile Checkout Link Pending'}
                        </p>
                      </div>
                      <p className="mt-2 font-serif text-sm leading-relaxed text-[#354052]">
                        {isHi
                          ? 'आपका SuperProfile पेमेंट लिंक जुड़ते ही यहाँ सीधा “₹199 भुगतान करें” बटन चालू हो जाएगा। तब तक दोनों PDF पूरी तरह सुरक्षित लॉक रहेंगी।'
                          : 'Once your SuperProfile checkout URL is added, the direct Pay ₹199 button will open right here. Until then, both PDFs stay strictly protected.'}
                      </p>
                      <p className="mt-3 font-sans text-xs text-[#5B6678]">
                        {isHi ? 'तुरंत ऑर्डर सहायता / खरीद के लिए: ' : 'Direct order help: '}
                        <a
                          href={`mailto:${author.email}?subject=Order%20Dog%20Mastery%20Guide%20(%E2%82%B9199)`}
                          className="text-[#0F1F3A] underline underline-offset-2 font-medium"
                        >
                          {author.email}
                        </a>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setTab('unlock')}
                      className="inline-flex w-full items-center justify-center gap-2 border border-[#0F1F3A] bg-white px-5 py-3 font-sans text-xs font-semibold text-[#0F1F3A] hover:bg-[#EDE5D4] cursor-pointer"
                    >
                      <KeyRound className="h-4 w-4 text-[#8F6D2E]" aria-hidden="true" />
                      {isHi ? 'ऑर्डर ID या एक्सेस कोड से अनलॉक करें' : 'Unlock with Verified Order ID or Access Code'}
                    </button>
                  </div>
                )
              ) : (
                <div className="space-y-6">
                  {/* Restore verified order */}
                  <form onSubmit={handleRestoreOrder} className="space-y-3">
                    <p className="font-sans text-xs font-semibold uppercase tracking-wide text-[#8F6D2E]">
                      {isHi ? 'सत्यापित ऑर्डर पुनः खोलें' : 'Restore Verified Purchase'}
                    </p>
                    <input
                      type="text"
                      required
                      value={restoreOrderId}
                      onChange={(e) => setRestoreOrderId(e.target.value)}
                      placeholder={isHi ? 'ऑर्डर ID / Razorpay Payment ID' : 'Order ID / Razorpay Payment ID'}
                      className="w-full border border-[#DDD1B8] bg-white px-3.5 py-2.5 font-sans text-sm text-[#1C2331] focus:border-[#0F1F3A] focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      value={restoreEmail}
                      onChange={(e) => setRestoreEmail(e.target.value)}
                      placeholder={isHi ? 'खरीदारी वाला ईमेल पता' : 'Purchase email address'}
                      className="w-full border border-[#DDD1B8] bg-white px-3.5 py-2.5 font-sans text-sm text-[#1C2331] focus:border-[#0F1F3A] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-[#0F1F3A] px-5 py-2.5 font-sans text-xs font-semibold text-white hover:bg-[#182D50] disabled:opacity-60 cursor-pointer"
                    >
                      {isHi ? 'ऑर्डर सत्यापित करें' : 'Verify & Unlock Order'}
                    </button>
                  </form>

                  {/* Optional owner / manual-UPI access code */}
                  {config?.accessCodeEnabled && (
                    <form onSubmit={handleVerifyAccessCode} className="space-y-3 border-t border-[#EDE5D4] pt-5">
                      <p className="font-sans text-xs font-semibold uppercase tracking-wide text-[#8F6D2E]">
                        {isHi ? 'ओनर / मैनुअल एक्सेस कोड' : 'Owner / Manual Access Code'}
                      </p>
                      <input
                        type="password"
                        required
                        value={accessCode}
                        onChange={(e) => setAccessCode(e.target.value)}
                        placeholder={isHi ? 'निजी एक्सेस कोड दर्ज करें' : 'Enter private access code'}
                        className="w-full border border-[#DDD1B8] bg-white px-3.5 py-2.5 font-sans text-sm text-[#1C2331] focus:border-[#0F1F3A] focus:outline-none"
                      />
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full border border-[#0F1F3A] bg-white px-5 py-2.5 font-sans text-xs font-semibold text-[#0F1F3A] hover:bg-[#EDE5D4] disabled:opacity-60 cursor-pointer"
                      >
                        {isHi ? 'कोड से अनलॉक करें' : 'Unlock with Access Code'}
                      </button>
                    </form>
                  )}

                  {errorMsg && (
                    <p className="border border-[#8E2F2F]/40 bg-[#8E2F2F]/5 px-3 py-2 font-sans text-xs text-[#8E2F2F]">
                      {errorMsg}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
