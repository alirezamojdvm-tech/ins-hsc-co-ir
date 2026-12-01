import { OWNER_PROFILE } from '../data/seoKeywords';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-100 pb-6 md:flex-row md:items-center">
          <div>
            <p className="text-base font-bold text-slate-900">{OWNER_PROFILE.fullName}</p>
            <p className="mt-1 text-xs text-slate-600">{OWNER_PROFILE.locationLabel}</p>
          </div>

          <nav aria-label="لینک‌های فوتر" className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
            <a href="#calculator" className="hover:text-sky-900">
              محاسبه آنلاین حق بیمه
            </a>
            <a href="#services" className="hover:text-sky-900">
              خدمات بیمه‌ای
            </a>
            <a href="#khazaneh" className="hover:text-sky-900">
              نمایندگی خزانه بخارایی
            </a>
            <a href="#faq" className="hover:text-sky-900">
              سوالات متداول
            </a>
            <a href="#contact" className="hover:text-sky-900">
              تماس با مشاور
            </a>
          </nav>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-3 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            تمامی خدمات استعلام، مشاوره و پیگیری صدور بیمه‌نامه‌ها با هماهنگی مستقیم{' '}
            {OWNER_PROFILE.fullName} انجام می‌شود.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${OWNER_PROFILE.phoneRaw}`}
              className="font-mono text-slate-700 hover:text-sky-900 tabular-nums"
              dir="ltr"
            >
              {OWNER_PROFILE.phoneRaw}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={OWNER_PROFILE.websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-slate-700 hover:text-sky-900"
              dir="ltr"
            >
              {OWNER_PROFILE.contactPageText}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
