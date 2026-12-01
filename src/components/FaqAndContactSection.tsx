import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import {
  ALL_KEYWORD_CLUSTERS,
  OWNER_PROFILE,
  SEO_FAQ_ITEMS,
} from '../data/seoKeywords';
import { formatPersianNumber, validateContactForm } from '../utils/insuranceCalculator';

interface FaqAndContactSectionProps {
  prefilledMessage: string;
  onKeywordSelect: (keyword: string) => void;
}

export function FaqAndContactSection({
  prefilledMessage,
  onKeywordSelect,
}: FaqAndContactSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(SEO_FAQ_ITEMS[0].id);
  const [showKeywordDirectory, setShowKeywordDirectory] = useState<boolean>(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitFeedback, setSubmitFeedback] = useState('');

  useEffect(() => {
    if (prefilledMessage) {
      setMessage(prefilledMessage);
      setSubmitStatus('idle');
    }
  }, [prefilledMessage]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateContactForm({ name, email, phone, message });
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      setSubmitStatus('idle');
      return;
    }

    setFieldErrors({});
    setSubmitStatus('submitting');
    setSubmitFeedback('');

    const composedMessage = phone.trim()
      ? `${message.trim()}\n\nشماره تماس متقاضی: ${phone.trim()}`
      : message.trim();

    try {
      const response = await fetch(OWNER_PROFILE.web3formsEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: OWNER_PROFILE.web3formsAccessKey,
          name: name.trim(),
          email: email.trim(),
          message: composedMessage,
          subject: `درخواست مشاوره بیمه از ${name.trim()}`,
        }),
      });

      const payload = (await response.json()) as { success?: boolean; message?: string };
      if (response.ok && payload.success) {
        setSubmitStatus('success');
        setSubmitFeedback(
          'درخواست مشاوره و استعلام شما با موفقیت ثبت شد. علیرضا محمدی جعفری در کوتاه‌ترین زمان با شما تماس می‌گیرد.'
        );
        setName('');
        setEmail('');
        setPhone('');
        setMessage('');
      } else {
        setSubmitStatus('error');
        setSubmitFeedback(
          payload.message ||
            'در ارسال فرم اختلال موقت رخ داد. لطفاً برای پیگیری فوری با شماره ۰۹۱۲۴۹۱۷۸۲۲ تماس بگیرید.'
        );
      }
    } catch {
      setSubmitStatus('error');
      setSubmitFeedback(
        'امکان برقراری ارتباط با سرور پیام در حال حاضر وجود ندارد. لطفاً با شماره ۰۹۱۲۴۹۱۷۸۲۲ تماس بگیرید یا از طریق شبکه‌های اجتماعی پیام ارسال کنید.'
      );
    }
  }

  const totalKeywordsCount = ALL_KEYWORD_CLUSTERS.reduce(
    (sum, cluster) => sum + cluster.keywords.length,
    0
  );

  return (
    <>
      {/* FAQ + Structured SEO Keyword Directory */}
      <section id="faq" className="border-b border-slate-200 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-sky-900">۰۴. پاسخ به پرسش‌های پرتکرار</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              سوالات متداول استعلام، کلوزها، خرید اقساطی و خسارت بیمه
            </h2>
          </div>

          <div className="mt-8 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
            {SEO_FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-right text-sm font-bold text-slate-900 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-sky-900"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 bg-slate-50/50 px-5 py-4 text-sm leading-7 text-slate-700">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Semantic Keyword Topic Directory */}
          <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  فهرست موضوعی خدمات و استعلام‌های تخصصی ({formatPersianNumber(totalKeywordsCount)} عنوان بیمه‌ای)
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  با کلیک بر روی هر عنوان بیمه‌ای، می‌توانید خدمات مرتبط را جستجو کرده یا درخواست استعلام ثبت کنید.
                </p>
              </div>
              <button
                type="button"
                aria-expanded={showKeywordDirectory}
                onClick={() => setShowKeywordDirectory((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 whitespace-nowrap shrink-0"
              >
                <span>
                  {showKeywordDirectory ? 'بستن فهرست موضوعات' : 'مشاهده کامل فهرست موضوعات'}
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    showKeywordDirectory ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {showKeywordDirectory && (
              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 md:grid-cols-2">
                {ALL_KEYWORD_CLUSTERS.map((cluster) => (
                  <div
                    key={cluster.id}
                    className="rounded-lg border border-slate-200 bg-white p-5"
                  >
                    <h4 className="text-sm font-bold text-slate-900">{cluster.title}</h4>
                    <p className="mt-1 text-xs text-slate-500">{cluster.description}</p>
                    <div className="mt-3 flex flex-wrap gap-x-2 gap-y-1.5 text-xs leading-6 text-slate-700">
                      {cluster.keywords.map((kw, idx) => (
                        <span key={`${cluster.id}-${idx}`} className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onKeywordSelect(kw)}
                            className="text-right text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-sky-900 hover:decoration-sky-900"
                          >
                            {kw}
                          </button>
                          {idx < cluster.keywords.length - 1 && (
                            <span className="text-slate-300" aria-hidden="true">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact, Social Channels & Web3Forms Inquiry Form */}
      <section id="contact" className="bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Personal Profile & Social Channels */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-sky-900">۰۵. ارتباط مستقیم و مشاوره</p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                {OWNER_PROFILE.fullName}
              </h2>
              <p className="mt-2 text-sm font-medium text-slate-600">{OWNER_PROFILE.roleTitle}</p>

              <div className="mt-6 space-y-3 rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-xs text-slate-500">تلفن تماس مستقیم</span>
                  <a
                    href={`tel:${OWNER_PROFILE.phoneRaw}`}
                    className="inline-flex items-center gap-2 font-mono text-base font-bold text-sky-900 hover:underline tabular-nums"
                    dir="ltr"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{OWNER_PROFILE.phoneRaw}</span>
                  </a>
                </div>

                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="text-xs text-slate-500">پرتال رسمی</span>
                  <a
                    href={OWNER_PROFILE.websiteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-slate-800 hover:text-sky-900 hover:underline"
                    dir="ltr"
                  >
                    <span>{OWNER_PROFILE.contactPageText}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="pt-1">
                  <p className="text-xs font-semibold text-slate-700">شبکه‌های اجتماعی رسمی</p>
                  <ul className="mt-3 space-y-2">
                    {OWNER_PROFILE.socials.map((social) => (
                      <li key={social.id}>
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-between rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm transition-colors hover:border-sky-900 hover:bg-slate-50"
                        >
                          <span className="font-semibold text-slate-900">{social.label}</span>
                          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-mono" dir="ltr">
                            <span>{social.handle}</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Lead Capture Form (Web3Forms) */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                <div className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-sky-900" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-slate-900">
                    فرم ثبت درخواست استعلام، تمدید یا مشاوره بیمه‌ای
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-6 text-slate-600">
                  مشخصات و نوع بیمه‌نامه مورد نظر خود را ارسال کنید تا نرخ دقیق شرکت‌های بیمه و
                  شرایط صدور نقدی یا اقساطی برایتان ارسال شود.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
                        نام و نام خانوادگی
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="مثال: محمد رضایی"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-900 focus:outline-none"
                      />
                      {fieldErrors.name && (
                        <p className="mt-1 text-xs text-red-700" role="alert">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700">
                        شماره تماس (اختیاری)
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        dir="ltr"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0912xxxxxxx"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-right text-sm text-slate-900 tabular-nums focus:border-sky-900 focus:outline-none"
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1 text-xs text-red-700" role="alert">
                          {fieldErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700">
                      ایمیل
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      dir="ltr"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-right text-sm text-slate-900 focus:border-sky-900 focus:outline-none"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1 text-xs text-red-700" role="alert">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700">
                      شرح درخواست یا جزئیات بیمه‌نامه
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="نوع بیمه (مثلاً مسئولیت کارفرما، پزشکان ۱۴۰۵، عمر صندوق طلا یا آتش‌سوزی)، نام شرکت بیمه و اطلاعات اولیه را بنویسید..."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-6 text-slate-900 focus:border-sky-900 focus:outline-none"
                    />
                    {fieldErrors.message && (
                      <p className="mt-1 text-xs text-red-700" role="alert">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  {submitStatus === 'success' && (
                    <div
                      role="status"
                      className="flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 text-xs leading-6 text-emerald-900"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{submitFeedback}</span>
                    </div>
                  )}

                  {submitStatus === 'error' && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50 p-3.5 text-xs leading-6 text-red-900"
                    >
                      {submitFeedback}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitStatus === 'submitting'}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-800 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-900 sm:w-auto"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{submitStatus === 'submitting' ? 'در حال ارسال...' : 'ارسال درخواست مشاوره'}</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
