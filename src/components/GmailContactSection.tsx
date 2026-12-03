import {type FormEvent, useEffect, useState} from 'react';
import {AlertCircle, ArrowUpRight, Check, Copy, Mail, Send} from 'lucide-react';
import {BUSINESS_INFO} from '../data/studioData';

interface GmailContactSectionProps {
  preselectedReference: string;
}

const INQUIRY_TYPES = [
  'Custom Android App Development',
  'UI/UX & Material Design 3 Redesign',
  'Google Play Launch & Policy Support',
  'App Modernization / Bug Fixing',
  'Partnership or General Query',
];

export function GmailContactSection({preselectedReference}: GmailContactSectionProps) {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [subjectNote, setSubjectNote] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  useEffect(() => {
    if (preselectedReference) {
      setSubjectNote(`Similar to ${preselectedReference}`);
      setInquiryType('Custom Android App Development');
      setSubmitted(false);
    }
  }, [preselectedReference]);

  const buildSubject = () => {
    const base = `[${inquiryType}]`;
    const suffix = subjectNote.trim() ? ` — ${subjectNote.trim()}` : '';
    return `${base}${suffix} (from ${name.trim() || 'Website Visitor'})`;
  };

  const buildBody = () => {
    return [
      `Hello Bharatsoft Labs,`,
      '',
      message.trim(),
      '',
      '--- Inquiry Details ---',
      `Name: ${name.trim()}`,
      `Reply Email: ${senderEmail.trim()}`,
      `Topic: ${inquiryType}`,
      subjectNote.trim() ? `Reference: ${subjectNote.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    BUSINESS_INFO.email,
  )}&su=${encodeURIComponent(buildSubject())}&body=${encodeURIComponent(buildBody())}`;

  const mailtoHref = `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
    buildSubject(),
  )}&body=${encodeURIComponent(buildBody())}`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setErrorMsg('Please enter your name so we know how to address you.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMsg('Please provide a valid email address for our reply.');
      return;
    }

    if (trimmedMessage.length < 10) {
      setErrorMsg('Please include a brief summary of your app idea or question (at least 10 characters).');
      return;
    }

    setErrorMsg('');
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyDraft = async () => {
    try {
      const fullDraft = `To: ${BUSINESS_INFO.email}\nSubject: ${buildSubject()}\n\n${buildBody()}`;
      await navigator.clipboard.writeText(fullDraft);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setCopiedDraft(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#1E40AF]">Direct Contact</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
                Send your project brief or question directly via Gmail.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Whether you need a brand-new Android product built from scratch, help upgrading an
                existing Play Store app, or a question about one of our 20+ published titles, reach
                our engineering inbox directly.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-6 bg-slate-50 space-y-5">
              <div>
                <div className="text-xs font-medium text-slate-500 mb-1">Business Gmail Inbox</div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                      BUSINESS_INFO.email,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base sm:text-lg font-semibold text-slate-900 hover:text-[#1E40AF] transition-colors font-mono break-all"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:text-slate-900 hover:border-slate-400 transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-4">
                <div className="text-xs font-medium text-slate-500 mb-1">Google Play Store Profile</div>
                <a
                  href={BUSINESS_INFO.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E40AF] hover:underline"
                >
                  <span>Bharatsoft Labs Developer Page</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
                <div className="text-xs font-mono text-slate-500 mt-1 tabular-nums">
                  Developer ID: {BUSINESS_INFO.developerId}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-slate-200 rounded-2xl p-6 sm:p-8 bg-[#F8FAFC]">
              {!submitted ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800 mb-1.5">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Aarav Sharma"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/15"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-slate-800 mb-1.5">
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/15"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-topic" className="block text-sm font-medium text-slate-800 mb-1.5">
                        Service or Query Type
                      </label>
                      <select
                        id="contact-topic"
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/15"
                      >
                        {INQUIRY_TYPES.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="contact-reference" className="block text-sm font-medium text-slate-800 mb-1.5">
                        App Reference or Timeline (Optional)
                      </label>
                      <input
                        id="contact-reference"
                        type="text"
                        value={subjectNote}
                        onChange={(e) => setSubjectNote(e.target.value)}
                        placeholder="e.g. Utility app, 6-week timeline"
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-slate-800 mb-1.5">
                      Project Details or Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe the Android app features, target audience, or support query you want to discuss..."
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/15 resize-y"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                    >
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-slate-500">
                      Prepares a formatted message addressed to {BUSINESS_INFO.email}
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E40AF] px-6 py-3 text-sm font-medium text-white hover:bg-[#1E3A8A] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF] whitespace-nowrap shrink-0"
                    >
                      <Send className="w-4 h-4" />
                      <span>Prepare Gmail Inquiry</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-emerald-100 text-emerald-800 shrink-0">
                      <Check className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">
                        Inquiry Ready for Gmail
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">
                        Your message to <span className="font-mono text-slate-800">{BUSINESS_INFO.email}</span> is
                        formatted below. Choose how you would like to send it:
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2 text-sm">
                    <div className="text-xs text-slate-500">
                      <span className="font-medium text-slate-700">To:</span> {BUSINESS_INFO.email}
                    </div>
                    <div className="text-xs text-slate-500">
                      <span className="font-medium text-slate-700">Subject:</span> {buildSubject()}
                    </div>
                    <pre className="pt-2 border-t border-slate-100 whitespace-pre-wrap font-sans text-sm text-slate-700 leading-relaxed">
                      {buildBody()}
                    </pre>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={gmailComposeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#1E40AF] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via Gmail Web</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Open Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-700" />
                          <span>Draft Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-sm font-medium text-slate-600 hover:text-slate-900 underline ml-auto whitespace-nowrap shrink-0"
                    >
                      Edit Inquiry
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
