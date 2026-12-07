import React from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Info,
  ShieldCheck,
} from 'lucide-react';
import {
  AMAZON_AFFILIATE_LINK_PROPS,
  enforceAmazonEsAffiliateUrl,
} from '../config/affiliate';
import {EDITORIAL_GUIDE_COPY} from '../data/editorial';
import {UiDictionary} from '../data/i18n';
import {LegalSectionId, getLegalPageQueryParam} from '../data/legal';
import {LangCode} from '../types/remedy';
import {ProductThumbnail} from './ProductThumbnail';

interface EditorialSafetySectionProps {
  ui: UiDictionary;
  lang: LangCode;
  onOpenLegalSection: (section: LegalSectionId) => void;
}

export const EditorialSafetySection: React.FC<EditorialSafetySectionProps> = ({
  ui,
  lang,
  onOpenLegalSection,
}) => {
  const editorial = EDITORIAL_GUIDE_COPY[lang] ?? EDITORIAL_GUIDE_COPY.en;
  const aboutHref = `${lang === 'en' ? '?' : `?lang=${lang}&`}page=${getLegalPageQueryParam('about')}`;

  return (
    <div className="no-print mx-auto mt-8 w-full max-w-6xl space-y-10 px-4 pb-12 sm:px-6">
      {/* Structured Original Editorial Guide (300–600 words in initial DOM with h2/h3 hierarchy) */}
      <section
        id="how-it-works"
        aria-labelledby="editorial-guide-heading"
        className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8"
      >
        <div className="border-b border-slate-200 pb-5">
          <div className="flex items-center gap-2 text-emerald-700">
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-wide text-emerald-800">
              HomeRemedySteps · bastelar.com
            </span>
          </div>
          <h2
            id="editorial-guide-heading"
            className="mt-2 font-display text-2xl font-semibold text-slate-900 headline-balance"
          >
            {editorial.guideHeading}
          </h2>
          <p className="mt-2.5 max-w-4xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {editorial.guideIntro}
          </p>
        </div>

        {/* Step-by-step How-To */}
        <div className="mt-6">
          <h3 className="font-display text-base font-semibold text-slate-900">
            {editorial.howToHeading}
          </h3>
          <div className="mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {editorial.howToSteps.map((step, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
              >
                <h4 className="text-sm font-semibold text-slate-900">{step.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Practical Everyday Examples */}
        <div className="mt-7 border-t border-slate-200 pt-6">
          <h3 className="font-display text-base font-semibold text-slate-900">
            {editorial.examplesHeading}
          </h3>
          <div className="mt-3.5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {editorial.examples.map((example, idx) => (
              <article
                key={idx}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
              >
                <div className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <h4 className="text-sm font-semibold leading-snug text-slate-900">
                    {example.title}
                  </h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {example.body}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* E-E-A-T About & Editorial Verification Summary visible in initial DOM */}
        <div
          id="about-summary"
          className="mt-7 rounded-xl border border-emerald-200/80 bg-emerald-50/35 p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-emerald-800">
              <Info className="h-4 w-4 shrink-0" aria-hidden="true" />
              <h3 className="font-display text-base font-semibold text-slate-900">
                {editorial.aboutSummaryHeading}
              </h3>
            </div>
            <a
              href={aboutHref}
              onClick={(e) => {
                e.preventDefault();
                onOpenLegalSection('about');
              }}
              className="text-xs font-semibold text-emerald-700 underline underline-offset-4 hover:text-emerald-900 whitespace-nowrap"
            >
              {editorial.readFullAboutLabel}
            </a>
          </div>
          <div className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700">
            {editorial.aboutSummaryParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial SEO Safety, Compatibility Guide & All-Visible FAQ */}
      <section
        id="safety-guide"
        aria-labelledby="editorial-safety-heading"
        className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8"
      >
        <div className="border-b border-slate-200 pb-5">
          <h2
            id="editorial-safety-heading"
            className="font-display text-2xl font-semibold text-slate-900 headline-balance"
          >
            {ui.editorialTitle}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
            {ui.editorialSubtitle}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Column 1: Everyday Wellness Criteria */}
          <article className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
            <div className="mb-3 flex items-center gap-2 text-emerald-800">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-slate-900">{ui.safetyCriteriaTitle}</h3>
            </div>
            <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700">
              {ui.safetyCriteria.map((rule, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="tabular-nums text-xs font-semibold text-emerald-700 mt-1">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Column 2: Household Compatibility Golden Rules */}
          <article className="rounded-xl border border-amber-200 bg-amber-50/40 p-5">
            <div className="mb-3 flex items-center gap-2 text-amber-800">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-slate-900">{ui.compatibilityTitle}</h3>
            </div>
            <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700">
              {ui.compatibilityRules.map((rule, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="tabular-nums text-xs font-semibold text-amber-700 mt-1">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* Column 3: Red-Flag Signs */}
          <article className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
            <div className="mb-3 flex items-center gap-2 text-[#B45309]">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-slate-900">{ui.redFlagsTitle}</h3>
            </div>
            <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700">
              {ui.redFlags.map((flag, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="tabular-nums text-xs font-semibold text-[#B45309] mt-1">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span>{flag}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Full Indexable FAQ directly visible in initial DOM */}
        <div className="mt-8 border-t border-slate-200 pt-6">
          <h3 className="font-display text-lg font-semibold text-slate-900">{ui.faqTitle}</h3>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {ui.faqs.map((faq, idx) => (
              <article
                key={idx}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
              >
                <h4 className="text-sm font-semibold text-slate-900">{faq.question}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Transparent Informational Disclaimer */}
        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50/60 px-5 py-4 text-xs leading-relaxed text-amber-900">
          {ui.disclaimer}
        </div>
      </section>

      {/* Discrete, Well-Integrated Affiliate Companion Shelf (below editorial content) */}
      <section
        aria-labelledby="gear-heading"
        className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8"
      >
        <div className="mb-5 flex flex-col gap-2 border-b border-slate-200 pb-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="gear-heading"
              className="font-display text-lg font-semibold text-slate-900 headline-balance"
            >
              {ui.gearHeading}
            </h2>
            <p className="mt-1 max-w-2xl text-xs sm:text-sm text-slate-600">{ui.gearSubheading}</p>
          </div>
          <div className="max-w-md space-y-1 text-xs leading-relaxed text-slate-500">
            <p>{ui.gearDisclosure}</p>
            <p className="text-[11px] text-slate-400">{ui.priceNote}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {ui.gearItems.map((item) => {
            const safeHref = enforceAmazonEsAffiliateUrl(item.href);
            return (
              <a
                key={item.id}
                href={safeHref}
                {...AMAZON_AFFILIATE_LINK_PROPS}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 transition-colors duration-150 hover:border-emerald-700/40 hover:bg-emerald-50/25"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-200/80 bg-white">
                    <ProductThumbnail
                      src={item.imageSrc}
                      alt={item.name}
                      className="h-full w-full transition-transform duration-200 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <span className="text-[11px] font-semibold tracking-wide text-[#B45309]">
                      Amazon.es
                    </span>
                    <span className="tabular-nums text-sm font-bold text-slate-900">
                      {item.approxPrice}
                    </span>
                  </div>
                  <h3 className="mt-1 text-sm font-semibold leading-snug text-slate-900 group-hover:text-emerald-800">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.useCase}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 whitespace-nowrap">
                  <span>{item.cta}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
};
