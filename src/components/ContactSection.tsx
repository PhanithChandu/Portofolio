import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  LogOut,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  crosscheckSenderEmail,
  validateInquiryForm,
  type InquiryFormInput,
} from '../utils/portfolioLogic';
import {
  GmailAuthExpiredError,
  initGoogleAuth,
  sendVerifiedGmailMessage,
  signInWithGoogleForEmail,
  signOutGoogle,
  type VerifiedSender,
} from '../utils/googleAuth';
import { Reveal } from './Reveal';

const INITIAL_FORM: InquiryFormInput = {
  name: '',
  email: '',
  topic: 'AI/ML Internship',
  message: '',
};

const TOPIC_OPTIONS = [
  'AI/ML Internship',
  'Project Collaboration',
  'Full-Stack / Algorithm Role',
  'General Inquiry',
];

interface SentReceipt {
  name: string;
  verifiedEmail: string;
  topic: string;
  message: string;
  messageId: string;
}

export function ContactSection() {
  const [formData, setFormData] = useState<InquiryFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormInput, string>>>({});
  const [authError, setAuthError] = useState<string | null>(null);
  const [sendError, setSendError] = useState<string | null>(null);
  const [verifiedSender, setVerifiedSender] = useState<VerifiedSender | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [pendingConfirm, setPendingConfirm] = useState<InquiryFormInput | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [sentReceipt, setSentReceipt] = useState<SentReceipt | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    const unsubscribe = initGoogleAuth(
      (user) => {
        if (user.email) {
          setVerifiedSender({
            email: user.email,
            displayName: user.displayName || '',
            photoURL: user.photoURL || null,
          });
        }
      },
      () => {
        setVerifiedSender(null);
      }
    );
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!pendingConfirm) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isSending) {
        setPendingConfirm(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pendingConfirm, isSending]);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2200);
    } catch {
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2200);
    }
  };

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setSendError(null);
    setIsAuthenticating(true);
    try {
      const { sender } = await signInWithGoogleForEmail();
      setVerifiedSender(sender);
      setFormData((prev) => ({
        ...prev,
        name: prev.name.trim() ? prev.name : sender.displayName,
        email: prev.email.trim() ? prev.email : sender.email,
      }));
      setErrors((prev) => ({ ...prev, email: undefined }));
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Google sign-in was cancelled or failed. Please try again.';
      setAuthError(message);
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleGoogleSignOut = async () => {
    await signOutGoogle();
    setVerifiedSender(null);
    setPendingConfirm(null);
    setAuthError(null);
    setSendError(null);
  };

  const emailCrosscheck = verifiedSender
    ? crosscheckSenderEmail(formData.email, verifiedSender.email)
    : null;

  const handleReviewSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSendError(null);

    const validation = validateInquiryForm(formData);
    const nextErrors: Partial<Record<keyof InquiryFormInput, string>> = {
      ...validation.errors,
    };

    if (!verifiedSender) {
      setAuthError('Please sign in with Google to verify your email address before sending.');
    } else {
      setAuthError(null);
      const check = crosscheckSenderEmail(formData.email, verifiedSender.email);
      if (!check.matches) {
        nextErrors.email = `Entered email must match your verified Google account (${verifiedSender.email}).`;
      }
    }

    if (Object.keys(nextErrors).length > 0 || !verifiedSender) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setPendingConfirm({
      name: formData.name.trim(),
      email: verifiedSender.email,
      topic: formData.topic,
      message: formData.message.trim(),
    });
  };

  const handleConfirmSend = async () => {
    if (!pendingConfirm || !verifiedSender) return;
    setIsSending(true);
    setSendError(null);

    try {
      const response = await sendVerifiedGmailMessage({
        to: PROFILE.email,
        senderName: pendingConfirm.name,
        senderEmail: verifiedSender.email,
        topic: pendingConfirm.topic,
        message: pendingConfirm.message,
      });

      setSentReceipt({
        name: pendingConfirm.name,
        verifiedEmail: verifiedSender.email,
        topic: pendingConfirm.topic,
        message: pendingConfirm.message,
        messageId: response.id,
      });
      setPendingConfirm(null);
      setFormData({
        ...INITIAL_FORM,
        name: verifiedSender.displayName,
        email: verifiedSender.email,
      });
    } catch (err) {
      if (err instanceof GmailAuthExpiredError) {
        setVerifiedSender(null);
        setPendingConfirm(null);
        setAuthError(err.message);
      } else {
        setSendError(
          err instanceof Error
            ? err.message
            : 'Unable to send email through Gmail right now. Please try again.'
        );
      }
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#F8FAFC]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-blue-700 mb-2">Contact &amp; Availability</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Open to AI/ML internships and technical collaborations
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              If your team is hiring an AI/ML intern or exploring machine learning, model explainability, or applied web engineering projects, I would welcome a conversation.
            </p>

            <div className="mt-8 space-y-4 border-t border-slate-200/90 pt-6">
              <div className="flex items-center justify-between gap-4 py-2">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-semibold text-slate-900 hover:text-blue-700 transition-colors break-all"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
                      <span className="text-teal-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 py-2 border-t border-slate-200/70">
                <div>
                  <p className="text-xs font-medium text-slate-500">Phone</p>
                  <p className="text-sm font-semibold text-slate-900 font-mono tabular-nums">
                    {PROFILE.phone}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-teal-700" aria-hidden="true" />
                      <span className="text-teal-700">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      <span>Copy Phone</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-2 border-t border-slate-200/70">
                <p className="text-xs font-medium text-slate-500">Location</p>
                <p className="text-sm font-medium text-slate-800 mt-0.5">{PROFILE.location}</p>
              </div>

              <div className="pt-3 border-t border-slate-200/70 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-700">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-blue-700 transition-colors"
                >
                  LinkedIn
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-blue-700 transition-colors"
                >
                  GitHub
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Verified Email & Direct Gmail Inquiry Form */}
          <Reveal className="lg:col-span-7 bg-white border border-slate-200/90 rounded-2xl p-6 sm:p-8">
            {sentReceipt ? (
              <div data-testid="contact-confirmation" className="py-4 space-y-5">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-teal-50 text-teal-700">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    Message sent to {PROFILE.shortName}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Your verified email from{' '}
                    <span className="font-semibold text-slate-800">{sentReceipt.verifiedEmail}</span>{' '}
                    has been delivered via Gmail to{' '}
                    <span className="font-semibold text-slate-800">{PROFILE.email}</span>.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200/80 text-sm text-slate-700 space-y-1.5">
                  <p className="text-xs text-slate-500">
                    Subject: [Portfolio] {sentReceipt.topic} — {sentReceipt.name}
                  </p>
                  <p className="leading-relaxed">{sentReceipt.message}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSentReceipt(null)}
                    className="px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    Send a message
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Sign in with Google to verify your email address and deliver your message directly to {PROFILE.email}.
                  </p>
                </div>

                {/* Step 1: Google Account Verification Banner */}
                <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/90 p-4">
                  {verifiedSender ? (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <ShieldCheck
                          className="w-5 h-5 text-teal-700 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-teal-800">
                            Email verified with Google
                          </p>
                          <p className="text-sm font-medium text-slate-900 truncate">
                            {verifiedSender.email}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleGoogleSignOut}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:text-slate-900 hover:bg-slate-50 transition-colors self-start sm:self-center shrink-0 cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                        Switch account
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-slate-800">
                          Verify your sender email
                        </p>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Signing in confirms your email address and lets you send directly through Gmail.
                        </p>
                      </div>

                      {/* Official Google Sign-In Material Button Style */}
                      <button
                        type="button"
                        onClick={handleGoogleSignIn}
                        disabled={isAuthenticating}
                        className="inline-flex items-center justify-center gap-3 h-10 px-4 bg-white text-[#1F1F1F] border border-[#747775] rounded-md text-sm font-medium hover:bg-[#F8FAFF] hover:shadow-xs active:bg-[#EEF2F6] transition-[background-color,box-shadow] duration-150 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                      >
                        {isAuthenticating ? (
                          <Loader2 className="w-4 h-4 animate-spin text-slate-600" aria-hidden="true" />
                        ) : (
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 48 48"
                            aria-hidden="true"
                            className="shrink-0 block"
                          >
                            <path
                              fill="#EA4335"
                              d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                            />
                            <path
                              fill="#4285F4"
                              d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                            />
                            <path
                              fill="#FBBC05"
                              d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                            />
                            <path
                              fill="#34A853"
                              d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                            />
                          </svg>
                        )}
                        <span>{isAuthenticating ? 'Verifying...' : 'Sign in with Google'}</span>
                      </button>
                    </div>
                  )}

                  {authError && (
                    <p
                      role="alert"
                      className="mt-3 pt-2.5 border-t border-slate-200/80 text-xs font-medium text-rose-700 flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{authError}</span>
                    </p>
                  )}

                  {verifiedSender && emailCrosscheck && !emailCrosscheck.matches && formData.email.trim().length > 0 && (
                    <div
                      role="alert"
                      className="mt-3 pt-2.5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-800"
                    >
                      <span>
                        Entered email does not match your signed-in account ({verifiedSender.email}).
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({ ...prev, email: verifiedSender.email }));
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        className="font-semibold text-blue-700 hover:underline cursor-pointer"
                      >
                        Use {verifiedSender.email}
                      </button>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="e.g. Ananya Rao"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-[#F8FAFC] border rounded-lg transition-colors focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700 ${
                        errors.name ? 'border-rose-500' : 'border-slate-200'
                      }`}
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="name@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-[#F8FAFC] border rounded-lg transition-colors focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700 ${
                        errors.email ? 'border-rose-500' : 'border-slate-200'
                      }`}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    value={formData.topic}
                    onChange={(e) => setFormData((prev) => ({ ...prev, topic: e.target.value }))}
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-[#F8FAFC] border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700"
                  >
                    {TOPIC_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Tell me about the role, team, or project..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-[#F8FAFC] border rounded-lg transition-colors resize-y focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-700/20 focus:border-blue-700 ${
                      errors.message ? 'border-rose-500' : 'border-slate-200'
                    }`}
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 active:scale-[0.98] transition-[background-color,transform] duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    Review &amp; Send Message
                  </button>

                  <span className="text-xs text-slate-500">
                    Delivers directly to {PROFILE.email}
                  </span>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>

      {/* Explicit Confirmation Dialog before sending via Gmail */}
      {pendingConfirm && verifiedSender && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/35 backdrop-blur-xs"
          onClick={() => {
            if (!isSending) setPendingConfirm(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-send-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden animate-modal-enter"
          >
            <div className="px-6 py-4 border-b border-slate-200 bg-[#F8FAFC] flex items-center justify-between gap-4">
              <h3
                id="confirm-send-title"
                className="font-display text-lg font-bold text-slate-900"
              >
                Confirm sending email via Gmail
              </h3>
              <button
                type="button"
                disabled={isSending}
                onClick={() => setPendingConfirm(null)}
                aria-label="Cancel email confirmation"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 hover:bg-slate-200/70 transition-colors cursor-pointer disabled:opacity-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm text-slate-700">
              <p className="text-slate-600 leading-relaxed">
                This will send an email from your verified Google account to {PROFILE.fullName}.
              </p>

              <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-4 space-y-2 text-xs sm:text-sm">
                <p>
                  <span className="font-semibold text-slate-800">From: </span>
                  {verifiedSender.email}
                </p>
                <p>
                  <span className="font-semibold text-slate-800">To: </span>
                  {PROFILE.email}
                </p>
                <p>
                  <span className="font-semibold text-slate-800">Subject: </span>
                  [Portfolio] {pendingConfirm.topic} — {pendingConfirm.name}
                </p>
                <div className="pt-2 mt-2 border-t border-slate-200/80">
                  <p className="text-slate-700 whitespace-pre-line leading-relaxed">
                    {pendingConfirm.message}
                  </p>
                </div>
              </div>

              {sendError && (
                <p
                  role="alert"
                  className="text-xs font-medium text-rose-700 flex items-center gap-1.5"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{sendError}</span>
                </p>
              )}
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-[#F8FAFC] flex items-center justify-end gap-3">
              <button
                type="button"
                disabled={isSending}
                onClick={() => setPendingConfirm(null)}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isSending}
                onClick={handleConfirmSend}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer disabled:opacity-60"
              >
                {isSending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    Confirm &amp; Send Email
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
