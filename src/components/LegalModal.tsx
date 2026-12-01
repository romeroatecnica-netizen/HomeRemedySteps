import React, {useEffect, useState} from 'react';
import {Check, Copy, ExternalLink, Mail, Shield, X} from 'lucide-react';
import {
  CONTACT_EMAIL,
  LEGAL_DICTIONARY,
  LegalSectionId,
  getLegalSectionHash,
} from '../data/legal';
import {LangCode} from '../types/remedy';

interface LegalModalProps {
  activeSection: LegalSectionId | null;
  lang: LangCode;
  dir: 'ltr' | 'rtl';
  onSelectSection: (section: LegalSectionId) => void;
  onClose: () => void;
}

const SECTION_ORDER: LegalSectionId[] = ['privacy', 'cookies', 'legal', 'contact'];

export const LegalModal: React.FC<LegalModalProps> = ({
  activeSection,
  lang,
  dir,
  onSelectSection,
  onClose,
}) => {
  const [emailCopied, setEmailCopied] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const copy = LEGAL_DICTIONARY[lang] ?? LEGAL_DICTIONARY.en;

  useEffect(() => {
    if (!activeSection) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection, onClose]);

  if (!activeSection) {
    return null;
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(false);
    }
  };

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject.trim() || copy.subjectPlaceholder,
  )}&body=${encodeURIComponent(message.trim())}`;

  return (
    <div
      dir={dir}
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header + Section Switcher Tabs */}
        <div className="border-b border-slate-200 bg-[#F8FAFC] px-5 pt-4 pb-3 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-emerald-700">
              <Shield className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-wide text-slate-600">
                HomeRemedySteps · bastelar.com
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.closeLabel}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-600 hover:border-slate-300 hover:text-slate-900"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.closeLabel}</span>
            </button>
          </div>

          <nav
            aria-label="Legal navigation"
            className="mt-3 flex flex-wrap gap-1.5"
          >
            {SECTION_ORDER.map((sectionId) => {
              const isCurrent = activeSection === sectionId;
              return (
                <a
                  key={sectionId}
                  href={getLegalSectionHash(sectionId)}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectSection(sectionId);
                  }}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isCurrent
                      ? 'border-emerald-700 bg-emerald-700 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {copy.labels[sectionId]}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Scrollable Legal Content */}
        <div className="overflow-y-auto px-5 py-5 text-sm leading-relaxed text-slate-700 sm:px-6">
          {activeSection === 'privacy' && (
            <div className="space-y-4">
              <div>
                <h2
                  id="legal-modal-title"
                  className="font-display text-xl font-bold text-slate-900"
                >
                  {copy.sections.privacy.title}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {copy.sections.privacy.updated}
                </p>
              </div>

              {copy.sections.privacy.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/45 p-4">
                <h3 className="font-display text-sm font-semibold text-slate-900">
                  {copy.sections.privacy.adsenseHeading}
                </h3>
                <div className="mt-2 space-y-2.5 text-xs leading-relaxed text-slate-700">
                  {copy.sections.privacy.adsenseParagraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                <ul className="mt-3 space-y-1.5 text-xs font-medium text-emerald-800">
                  <li>
                    <a
                      href="https://adssettings.google.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      <span>{copy.sections.privacy.adsSettingsLabel}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.aboutads.info/choices/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      <span>{copy.sections.privacy.aboutAdsLabel}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://policies.google.com/technologies/ads"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      <span>{copy.sections.privacy.googlePoliciesLabel}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {activeSection === 'cookies' && (
            <div className="space-y-4">
              <h2
                id="legal-modal-title"
                className="font-display text-xl font-bold text-slate-900"
              >
                {copy.sections.cookies.title}
              </h2>
              {copy.sections.cookies.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              <div className="space-y-3">
                {copy.sections.cookies.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                  >
                    <h3 className="text-xs font-semibold text-slate-900">{item.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'legal' && (
            <div className="space-y-4">
              <h2
                id="legal-modal-title"
                className="font-display text-xl font-bold text-slate-900"
              >
                {copy.sections.legal.title}
              </h2>
              {copy.sections.legal.paragraphs.map((p, idx) => (
                <p key={idx} className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}
            </div>
          )}

          {activeSection === 'contact' && (
            <div className="space-y-4">
              <h2
                id="legal-modal-title"
                className="font-display text-xl font-bold text-slate-900"
              >
                {copy.sections.contact.title}
              </h2>
              <p>{copy.sections.contact.intro}</p>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/45 p-4">
                <div>
                  <p className="text-xs font-medium text-slate-600">
                    {copy.contactEmailLabel}
                  </p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:underline"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{CONTACT_EMAIL}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-slate-300 hover:text-slate-900 whitespace-nowrap"
                >
                  {emailCopied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {emailCopied ? copy.emailCopiedLabel : copy.copyEmailLabel}
                  </span>
                </button>
              </div>

              <ul className="space-y-1.5 text-xs text-slate-600">
                {copy.sections.contact.reasons.map((reason, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-3 border-t border-slate-200 pt-4">
                <p className="text-xs text-slate-500">{copy.sections.contact.note}</p>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-slate-700"
                  >
                    {copy.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={copy.subjectPlaceholder}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-700"
                  >
                    {copy.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={copy.messagePlaceholder}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:bg-white focus:outline-none"
                  />
                </div>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0F766E]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.openMailClientLabel}</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
