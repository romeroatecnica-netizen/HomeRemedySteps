import React from 'react';
import {ShieldCheck, X} from 'lucide-react';
import {EDITORIAL_GUIDE_COPY} from '../data/editorial';
import {LegalSectionId, getLegalPageQueryParam} from '../data/legal';
import {LangCode} from '../types/remedy';

export type ConsentChoice = 'all' | 'essential';

export const CONSENT_STORAGE_KEY = 'homeremedysteps_consent_v1';

interface CookieConsentBannerProps {
  isOpen: boolean;
  lang: LangCode;
  dir: 'ltr' | 'rtl';
  onAcceptAll: () => void;
  onEssentialOnly: () => void;
  onOpenLegalSection: (section: LegalSectionId) => void;
  onClose?: () => void;
  canDismiss: boolean;
}

export function loadSavedConsent(): ConsentChoice | null {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (raw === 'all' || raw === 'essential') {
      return raw;
    }
    return null;
  } catch {
    return null;
  }
}

export function applyConsentPreference(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Ignore storage quota errors
  }

  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
  };
  if (typeof w.gtag === 'function') {
    const granted = choice === 'all' ? 'granted' : 'denied';
    w.gtag('consent', 'update', {
      ad_storage: granted,
      ad_user_data: granted,
      ad_personalization: granted,
      analytics_storage: granted,
    });
  }
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  isOpen,
  lang,
  dir,
  onAcceptAll,
  onEssentialOnly,
  onOpenLegalSection,
  onClose,
  canDismiss,
}) => {
  if (!isOpen) {
    return null;
  }

  const copy = (EDITORIAL_GUIDE_COPY[lang] ?? EDITORIAL_GUIDE_COPY.en).cookieBanner;

  const buildHref = (section: LegalSectionId) => {
    const base = lang === 'en' ? '?' : `?lang=${lang}&`;
    return `${base}page=${getLegalPageQueryParam(section)}`;
  };

  return (
    <aside
      dir={dir}
      role="region"
      aria-label={copy.title}
      className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3.5 shadow-[0_-6px_24px_rgba(15,23,42,0.08)] backdrop-blur-sm sm:px-6"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold text-slate-900">{copy.title}</p>
            <p className="mt-0.5 max-w-3xl">
              {copy.body}{' '}
              <a
                href={buildHref('privacy')}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenLegalSection('privacy');
                }}
                className="font-medium text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
              >
                {copy.privacyLink}
              </a>
              {' · '}
              <a
                href={buildHref('cookies')}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenLegalSection('cookies');
                }}
                className="font-medium text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
              >
                {copy.cookiesLink}
              </a>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onEssentialOnly}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap"
          >
            {copy.essentialOnly}
          </button>
          <button
            type="button"
            onClick={onAcceptAll}
            className="rounded-lg bg-emerald-700 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0F766E] whitespace-nowrap"
          >
            {copy.acceptAll}
          </button>
          {canDismiss && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};
