import { Building2, Clock, MapPin, Shield } from 'lucide-react';
import { OWNER_PROFILE, REGIONAL_GUIDES } from '../data/seoKeywords';

const INSURER_NAMES = [
  'بیمه ایران',
  'بیمه سامان',
  'بیمه آسیا',
  'بیمه البرز',
  'بیمه دانا',
  'بیمه پارسیان',
  'بیمه پاسارگاد',
  'بیمه ملت',
  'بیمه معلم',
  'بیمه کارآفرین',
  'بیمه نوین',
  'بیمه دی',
  'بیمه کوثر',
  'بیمه رازی',
  'بیمه سینا',
  'بیمه تعاون',
  'بیمه سرمد',
  'بیمه خاورمیانه',
];

const SPECIALIZED_DESKS = [
  {
    title: 'صندوق‌های بازنشستگی، هنر و سربازی',
    body: 'راهنمای تعهدات بیمه دانا و ملت صندوق بازنشستگی کشوری، بیمه تکمیلی صندوق اعتباری هنر (بیمه آسیا)، محاسبه پول خرید بیمه سربازی و صندوق ذخیره بسیجیان.',
  },
  {
    title: 'صندوق بیمه کشاورزی و روستاییان و عشایر',
    body: 'راهنمای کارگزاری صندوق بیمه اجتماعی روستائیان و عشایر (اصفهان، تبریز، شیراز و سامانه سکو)، صندوق بیمه کشاورزی (تهران، مشهد، اصفهان، تبریز، شیراز) و پرداخت خسارت.',
  },
  {
    title: 'بیمه کارکنان نفت، هما و بانک‌ها',
    body: 'تمدید و راهنمای مراکز و آزمایشگاه‌های طرف قرارداد بیمه تکمیلی کارکنان نفت (البرز و پارسیان)، ملی حفاری، فلات قاره، کارکنان هما، شهرداری تهران ۱۴۰۵، وزارت نیرو و بانک‌های ملت، تجارت و سپه.',
  },
  {
    title: 'صندوق امانات بانک‌ها و نیروگاه خورشیدی',
    body: 'صدور بیمه سرقت صندوق امانات بانک ملی، سامان، پارسیان، پاسارگاد، اقتصاد نوین، رفاه و صادرات، بیمه پول در صندوق و گردش، و بیمه انرژی و حوادث نیروگاه خورشیدی.',
  },
];

export function RegionalAndFundsSection() {
  return (
    <section id="khazaneh" className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-sky-900">۰۳. پوشش منطقه‌ای و صندوق‌های تخصصی</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            نمایندگی خزانه بخارایی، مراکز خسارت و راهنمای صندوق‌های بیمه
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            ارائه خدمات حضوری در محدوده خزانه بخارایی تهران و صدور آنلاین بیمه‌نامه برای مشتریان
            در کرج، قم، اصفهان، شیراز، مشهد، تبریز و سراسر کشور.
          </p>
        </div>

        {/* Regional Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {REGIONAL_GUIDES.map((guide, index) => (
            <div
              key={guide.id}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-sky-900">
                {index === 0 ? (
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>{guide.regionTag}</span>
              </div>

              <h3 className="mt-3 text-lg font-bold text-slate-900">{guide.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">{guide.description}</p>

              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs leading-6 text-slate-700">
                {guide.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 text-sky-900" aria-hidden="true">
                      •
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Working Hours & Claims Strip */}
        <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-sky-900" aria-hidden="true" />
            <div>
              <p className="text-sm font-bold text-slate-900">
                ساعت کاری و هماهنگی پرونده‌های خسارت بیمه ایران خزانه بخارایی
              </p>
              <p className="mt-1 text-xs text-slate-600">{OWNER_PROFILE.workingHours}</p>
            </div>
          </div>

          <a
            href={`tel:${OWNER_PROFILE.phoneRaw}`}
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            استعلام شعبه و مدارک خسارت
          </a>
        </div>

        {/* Specialized Funds & Institutional Desks */}
        <div className="mt-10">
          <h3 className="text-lg font-bold text-slate-900">
            راهنمای تخصصی صندوق‌های بیمه، سازمان‌ها و بیمه‌های انرژی
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {SPECIALIZED_DESKS.map((desk) => (
              <div
                key={desk.title}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <h4 className="text-sm font-bold text-slate-900">{desk.title}</h4>
                <p className="mt-2 text-xs leading-6 text-slate-600">{desk.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Clean Unboxed Insurer Roster (Zero-Pill Rule) */}
        <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Shield className="h-4 w-4 text-sky-900" aria-hidden="true" />
            <span>شبکه استعلام و مقایسه شرکت‌های بیمه طرف همکاری</span>
          </div>
          <p className="mt-3 text-sm leading-8 text-slate-700">
            {INSURER_NAMES.join(' · ')}
          </p>
        </div>
      </div>
    </section>
  );
}
