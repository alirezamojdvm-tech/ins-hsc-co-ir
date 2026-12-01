import { useMemo } from 'react';
import { ArrowLeft, Search, X } from 'lucide-react';
import {
  ALL_KEYWORD_CLUSTERS,
  INSURANCE_SERVICES,
  SERVICE_TABS,
  type InsuranceServiceItem,
  type ServiceTab,
} from '../data/seoKeywords';
import { formatPersianNumber, normalizeSearchText } from '../utils/insuranceCalculator';

interface ServicesCatalogProps {
  activeTab: ServiceTab['id'];
  onTabChange: (tab: ServiceTab['id']) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedService: InsuranceServiceItem | null;
  onSelectService: (service: InsuranceServiceItem | null) => void;
  onRequestServiceQuote: (service: InsuranceServiceItem) => void;
}

export function ServicesCatalog({
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  selectedService,
  onSelectService,
  onRequestServiceQuote,
}: ServicesCatalogProps) {
  const normalizedQuery = normalizeSearchText(searchQuery);

  const filteredServices = useMemo(() => {
    return INSURANCE_SERVICES.filter((service) => {
      const matchesTab = activeTab === 'all' || service.tab === activeTab;
      if (!matchesTab) return false;
      if (!normalizedQuery) return true;

      const haystack = normalizeSearchText(
        [
          service.title,
          service.shortDescription,
          service.metaLine,
          ...service.insurers,
          ...service.clauses,
          ...service.keywords,
        ].join(' ')
      );
      return haystack.includes(normalizedQuery);
    });
  }, [activeTab, normalizedQuery]);

  // Also surface direct matching keywords from the full 697-keyword index when searching
  const matchingKeywords = useMemo(() => {
    if (!normalizedQuery || normalizedQuery.length < 2) return [];
    const results: string[] = [];
    for (const cluster of ALL_KEYWORD_CLUSTERS) {
      for (const kw of cluster.keywords) {
        if (normalizeSearchText(kw).includes(normalizedQuery)) {
          results.push(kw);
          if (results.length >= 12) return results;
        }
      }
    }
    return results;
  }, [normalizedQuery]);

  return (
    <section id="services" className="border-b border-slate-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-sky-900">۰۲. فهرست جامع خدمات بیمه‌ای</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              پوشش‌های تخصصی مسئولیت مدنی، عمر، درمان، آتش‌سوزی و صندوق‌های بیمه
            </h2>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <label htmlFor="service-search" className="sr-only">
              جستجو در خدمات و شرکت‌های بیمه
            </label>
            <Search
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="service-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="جستجو (مثلاً: خزانه، صندوق طلا، پزشکان...)"
              className="w-full rounded-lg border border-slate-300 bg-slate-50 py-2.5 pr-10 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-900 focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="پاک کردن جستجو"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="دسته‌بندی خدمات بیمه‌ای"
          className="mt-7 flex flex-wrap gap-1.5 border-b border-slate-200 pb-4"
        >
          {SERVICE_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onTabChange(tab.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-sky-900 ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Matching SEO keyword suggestions during search */}
        {matchingKeywords.length > 0 && (
          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
            <span className="font-semibold text-slate-900">عناوین مرتبط یافت‌شده: </span>
            <span>{matchingKeywords.join(' · ')}</span>
          </div>
        )}

        {/* Services Bento Grid */}
        {filteredServices.length > 0 ? (
          <div
            data-testid="services-grid"
            className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredServices.map((service, index) => {
              const isFeatured = index === 0 && filteredServices.length > 2;
              return (
                <article
                  key={service.id}
                  className={`flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300 ${
                    isFeatured ? 'lg:col-span-2 bg-slate-50/50' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>{service.metaLine}</span>
                      <span className="font-mono font-semibold text-slate-400 tabular-nums">
                        {service.code}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-7 text-slate-600">
                      {service.shortDescription}
                    </p>

                    <div className="mt-4 border-t border-slate-100 pt-3 text-xs leading-6 text-slate-500">
                      <span className="font-semibold text-slate-700">شرکت‌های تحت پوشش: </span>
                      <span>{service.insurers.join(' · ')}</span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      className="text-xs font-semibold text-sky-900 hover:underline focus-visible:outline-2 focus-visible:outline-sky-900 rounded whitespace-nowrap shrink-0"
                    >
                      مشاهده کلوزها و مدارک ({formatPersianNumber(service.clauses.length)} بند)
                    </button>

                    <button
                      type="button"
                      onClick={() => onRequestServiceQuote(service)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-sky-900 hover:text-sky-900 whitespace-nowrap shrink-0"
                    >
                      <span>استعلام سریع</span>
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-10 text-center">
            <p className="text-base font-bold text-slate-900">
              بیمه‌نامه‌ای با عبارت «{searchQuery}» یافت نشد
            </p>
            <p className="mt-2 text-sm text-slate-600">
              می‌توانید فیلترها را بازنشانی کنید یا درخواست خود را مستقیماً در فرم مشاوره ثبت نمایید.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onTabChange('all');
              }}
              className="mt-5 rounded-lg bg-sky-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-sky-800"
            >
              نمایش همه خدمات بیمه‌ای
            </button>
          </div>
        )}
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          onClick={() => onSelectService(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs text-slate-500">{selectedService.metaLine}</p>
                <h3 id="service-modal-title" className="mt-1 text-xl font-bold text-slate-900">
                  {selectedService.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectService(null)}
                aria-label="بستن جزئیات بیمه‌نامه"
                className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-700">
              {selectedService.shortDescription}
            </p>

            <div className="mt-5">
              <h4 className="text-sm font-bold text-slate-900">پوشش‌ها و کلوزهای اصلی</h4>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
                {selectedService.clauses.map((clause) => (
                  <li key={clause} className="flex items-start gap-2">
                    <span className="mt-1 text-sky-900" aria-hidden="true">
                      •
                    </span>
                    <span>{clause}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5">
              <h4 className="text-sm font-bold text-slate-900">مدارک و اطلاعات مورد نیاز صدور</h4>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
                {selectedService.documents.map((doc) => (
                  <li key={doc} className="flex items-start gap-2">
                    <span className="mt-1 text-slate-400" aria-hidden="true">
                      –
                    </span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4 text-xs leading-6 text-slate-500">
              <span className="font-semibold text-slate-700">موضوعات مرتبط: </span>
              <span>{selectedService.keywords.join(' · ')}</span>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => onSelectService(null)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                بستن
              </button>
              <button
                type="button"
                onClick={() => {
                  const current = selectedService;
                  onSelectService(null);
                  onRequestServiceQuote(current);
                }}
                className="rounded-lg bg-sky-900 px-5 py-2 text-xs font-semibold text-white hover:bg-sky-800"
              >
                درخواست استعلام و صدور این بیمه‌نامه
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
