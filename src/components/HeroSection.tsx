import { ArrowLeft, Calculator, PhoneCall, ShieldCheck } from 'lucide-react';
import { OWNER_PROFILE } from '../data/seoKeywords';

const TRUST_STRIP = [
  {
    index: '۰۱',
    metric: '۱۸ شرکت بیمه',
    detail: 'استعلام و صدور در ایران، سامان، آسیا، البرز، دانا، پارسیان، پاسارگاد و ملت',
  },
  {
    index: '۰۲',
    metric: 'دیه ۱۴۰۵',
    detail: 'به‌روزترین نرخ مسئولیت مدنی کارفرما، ساختمانی، پزشکان و مدیر ساختمان',
  },
  {
    index: '۰۳',
    metric: 'خزانه بخارایی',
    detail: 'مشاوره حضوری و راهنمای پرونده‌های خسارت در خزانه و سراسر کشور',
  },
  {
    index: '۰۴',
    metric: 'صدور اقساطی',
    detail: 'تسهیلات خرید اقساطی مسئولیت پزشکان، کارفرما، آتش‌سوزی و بیمه عمر',
  },
];

export function HeroSection() {
  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Primary Editorial Proposition */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-semibold text-sky-900 sm:text-sm">
                {OWNER_PROFILE.roleTitle} · نمایندگی خزانه بخارایی و خدمات آنلاین سراسری
              </p>

              <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem]">
                استعلام، محاسبه و صدور آنلاین بیمه با مشاوره تخصصی علیرضا محمدی جعفری
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
                مقایسه دقیق نرخ و کلوزهای بیمه مسئولیت مدنی کارفرما و ساختمانی، مسئولیت پزشکان ۱۴۰۵،
                بیمه عمر و صندوق طلا، درمان تکمیلی گروهی، آتش‌سوزی با پوشش جنگ و مسافرتی در
                معتبرترین شرکت‌های بیمه کشور با راهنمایی کامل پرونده‌های خسارت در خزانه بخارایی.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#calculator"
                  className="inline-flex items-center gap-2 rounded-lg bg-sky-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-800 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-900"
                >
                  <Calculator className="h-4 w-4" aria-hidden="true" />
                  <span>محاسبه و استعلام آنلاین حق بیمه</span>
                </a>

                <a
                  href={`tel:${OWNER_PROFILE.phoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-900"
                >
                  <PhoneCall className="h-4 w-4 text-sky-900" aria-hidden="true" />
                  <span>تماس مستقیم:</span>
                  <span className="font-mono tabular-nums" dir="ltr">
                    {OWNER_PROFILE.phoneRaw}
                  </span>
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-1.5 border-t border-slate-100 pt-5 text-xs text-slate-500">
              <span>{OWNER_PROFILE.locationLabel}</span>
              <span>ساعت پاسخگویی و خدمات: {OWNER_PROFILE.workingHours}</span>
            </div>
          </div>

          {/* Architectural Coverage Matrix Card */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-slate-900 p-6 text-slate-100">
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <p className="text-xs text-slate-400">میز تخصصی صدور و خسارت</p>
                    <p className="mt-1 text-base font-bold text-white">
                      پورتفوی جامع بیمه‌ای ۱۴۰۵
                    </p>
                  </div>
                  <ShieldCheck className="h-7 w-7 text-amber-400 shrink-0" aria-hidden="true" />
                </div>

                {/* Clean Coverage Proportion Matrix */}
                <div
                  aria-label="نمودار پوشش‌های بیمه‌ای مسئولیت، عمر، درمان و آتش‌سوزی"
                  className="my-5 space-y-3.5 rounded-lg border border-slate-800 bg-slate-950/70 p-4"
                >
                  {[
                    { label: 'مسئولیت مدنی کارفرما، ساختمانی و پزشکان', pct: '92%', barClass: 'bg-sky-500' },
                    { label: 'بیمه عمر و صندوق طلای سامان و پاسارگاد', pct: '84%', barClass: 'bg-amber-500' },
                    { label: 'درمان تکمیلی گروهی، نفت و صندوق‌ها', pct: '78%', barClass: 'bg-sky-400' },
                    { label: 'آتش‌سوزی، صندوق امانات و مسافرتی', pct: '72%', barClass: 'bg-amber-400' },
                  ].map((row) => (
                    <div key={row.label} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-200">{row.label}</span>
                        <span className="font-mono text-[11px] text-slate-400 tabular-nums" dir="ltr">
                          {row.pct}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                        <div className={`h-full rounded-full ${row.barClass}`} style={{ width: row.pct }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 border-t border-slate-800 pt-4 text-xs leading-6 text-slate-300">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">مشاور اختصاصی:</span>
                  <span className="font-semibold text-white">{OWNER_PROFILE.fullName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">پرتال رسمی ارتباط:</span>
                  <a
                    href={OWNER_PROFILE.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-amber-300 hover:underline"
                    dir="ltr"
                  >
                    <span>{OWNER_PROFILE.contactPageText}</span>
                    <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column Capability Strip below Hero Split */}
        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_STRIP.map((item) => (
            <div
              key={item.index}
              className="rounded-lg border border-slate-200 bg-slate-50/70 p-4"
            >
              <div className="flex items-baseline justify-between">
                <span className="text-base font-bold text-slate-900 tabular-nums">{item.metric}</span>
                <span className="text-xs font-medium text-slate-400 tabular-nums">{item.index}</span>
              </div>
              <p className="mt-1.5 text-xs leading-6 text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
