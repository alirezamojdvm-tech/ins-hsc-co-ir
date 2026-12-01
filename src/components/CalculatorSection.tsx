import { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import {
  calculateInsuranceEstimate,
  DEFAULT_CALCULATOR_INPUT,
  formatPersianNumber,
  getCategoryTitle,
  INSURER_META,
  type CalculatorInput,
  type InsuranceCategoryId,
  type InsurerKey,
} from '../utils/insuranceCalculator';

const CATEGORY_OPTIONS: { id: InsuranceCategoryId; label: string }[] = [
  { id: 'employer-liability', label: 'مسئولیت کارفرما' },
  { id: 'medical-professional', label: 'مسئولیت پزشکان ۱۴۰۵' },
  { id: 'building-manager', label: 'مدیر ساختمان' },
  { id: 'life-investment', label: 'عمر و صندوق طلا' },
  { id: 'fire-property', label: 'آتش‌سوزی و جنگ' },
  { id: 'travel', label: 'بیمه مسافرتی' },
];

interface CalculatorSectionProps {
  selectedCategory: InsuranceCategoryId;
  onCategoryChange: (category: InsuranceCategoryId) => void;
  onApplyQuoteToForm: (quoteSummary: string) => void;
}

export function CalculatorSection({
  selectedCategory,
  onCategoryChange,
  onApplyQuoteToForm,
}: CalculatorSectionProps) {
  const [formState, setFormState] = useState<Omit<CalculatorInput, 'category'>>({
    insurer: DEFAULT_CALCULATOR_INPUT.insurer,
    workerCount: DEFAULT_CALCULATOR_INPUT.workerCount,
    projectType: DEFAULT_CALCULATOR_INPUT.projectType,
    medicalSpecialty: DEFAULT_CALCULATOR_INPUT.medicalSpecialty,
    buildingUnits: DEFAULT_CALCULATOR_INPUT.buildingUnits,
    monthlyDepositMillion: DEFAULT_CALCULATOR_INPUT.monthlyDepositMillion,
    lifeYears: DEFAULT_CALCULATOR_INPUT.lifeYears,
    propertyValueBillion: DEFAULT_CALCULATOR_INPUT.propertyValueBillion,
    includeWarCover: DEFAULT_CALCULATOR_INPUT.includeWarCover,
    travelDays: DEFAULT_CALCULATOR_INPUT.travelDays,
    travelZone: DEFAULT_CALCULATOR_INPUT.travelZone,
    noClaimYears: DEFAULT_CALCULATOR_INPUT.noClaimYears,
    installmentPlan: DEFAULT_CALCULATOR_INPUT.installmentPlan,
  });

  const calculationInput: CalculatorInput = useMemo(
    () => ({ ...formState, category: selectedCategory }),
    [formState, selectedCategory]
  );

  const result = useMemo(
    () => calculateInsuranceEstimate(calculationInput),
    [calculationInput]
  );

  const insurerList = Object.values(INSURER_META);

  return (
    <section id="calculator" className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-sky-900">۰۱. محاسبه و استعلام آنلاین</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            محاسبه آنلاین حق بیمه مسئولیت مدنی، پزشکان، عمر، آتش‌سوزی و مسافرتی
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600">
            پیش از ثبت درخواست صدور، برآورد اولیه حق بیمه را بر اساس نرخ دیه ۱۴۰۵، شرکت بیمه‌گر
            منتخب و تخفیف عدم خسارت محاسبه کرده و مستقیماً به فرم صدور ارسال کنید.
          </p>
        </div>

        {/* Category Segmented Tabs */}
        <div
          role="tablist"
          aria-label="انتخاب رشته بیمه‌ای برای محاسبه"
          className="mt-8 flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-2"
        >
          {CATEGORY_OPTIONS.map((option) => {
            const active = selectedCategory === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(option.id)}
                className={`rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm focus-visible:outline-2 focus-visible:outline-sky-900 ${
                  active
                    ? 'bg-sky-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Input Controls Panel */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
            <h3 className="text-base font-bold text-slate-900">
              تنظیمات {getCategoryTitle(selectedCategory)}
            </h3>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Insurer Select */}
              <div className="sm:col-span-2">
                <label htmlFor="calc-insurer" className="block text-xs font-semibold text-slate-700">
                  شرکت بیمه مورد نظر
                </label>
                <select
                  id="calc-insurer"
                  value={formState.insurer}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      insurer: e.target.value as InsurerKey,
                    }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-900 focus:outline-none"
                >
                  {insurerList.map((ins) => (
                    <option key={ins.id} value={ins.id}>
                      {ins.name} — {ins.highlight}
                    </option>
                  ))}
                </select>
              </div>

              {/* Dynamic Category Inputs */}
              {selectedCategory === 'employer-liability' && (
                <>
                  <div>
                    <label
                      htmlFor="calc-project-type"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      نوع فعالیت کارفرما
                    </label>
                    <select
                      id="calc-project-type"
                      value={formState.projectType}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          projectType: e.target.value as CalculatorInput['projectType'],
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-900 focus:outline-none"
                    >
                      <option value="construction">کارگاه و پروژه ساختمانی</option>
                      <option value="contractor">پیمانکاران و پروژه‌های عمرانی</option>
                      <option value="non-construction">کارکنان غیرساختمانی و خدماتی</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="calc-workers"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      تعداد کارکنان (نفر)
                    </label>
                    <input
                      id="calc-workers"
                      type="number"
                      min={1}
                      max={200}
                      value={formState.workerCount}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          workerCount: Number(e.target.value) || 1,
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-sky-900 focus:outline-none"
                    />
                  </div>
                </>
              )}

              {selectedCategory === 'medical-professional' && (
                <div className="sm:col-span-2">
                  <label
                    htmlFor="calc-specialty"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    گروه تخصص پزشکی یا پیراپزشکی
                  </label>
                  <select
                    id="calc-specialty"
                    value={formState.medicalSpecialty}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        medicalSpecialty: e.target.value as CalculatorInput['medicalSpecialty'],
                      }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-900 focus:outline-none"
                  >
                    <option value="general">پزشک عمومی</option>
                    <option value="specialist">پزشک متخصص</option>
                    <option value="surgeon">جراح و رشته‌های تخصصی پرخطر</option>
                    <option value="nurse">پرستار، ماما و پیراپزشکان</option>
                    <option value="vet">دامپزشکان</option>
                  </select>
                </div>
              )}

              {selectedCategory === 'building-manager' && (
                <div className="sm:col-span-2">
                  <label
                    htmlFor="calc-units"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    تعداد کل واحدهای ساختمان (مسکونی / تجاری / اداری)
                  </label>
                  <input
                    id="calc-units"
                    type="number"
                    min={2}
                    max={150}
                    value={formState.buildingUnits}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        buildingUnits: Number(e.target.value) || 2,
                      }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-sky-900 focus:outline-none"
                  />
                </div>
              )}

              {selectedCategory === 'life-investment' && (
                <>
                  <div>
                    <label
                      htmlFor="calc-deposit"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      حق بیمه ماهانه (میلیون تومان)
                    </label>
                    <input
                      id="calc-deposit"
                      type="number"
                      min={0.5}
                      max={50}
                      step={0.5}
                      value={formState.monthlyDepositMillion}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          monthlyDepositMillion: Number(e.target.value) || 1,
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-sky-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="calc-life-years"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      مدت قرارداد (سال)
                    </label>
                    <input
                      id="calc-life-years"
                      type="number"
                      min={5}
                      max={30}
                      value={formState.lifeYears}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          lifeYears: Number(e.target.value) || 10,
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-sky-900 focus:outline-none"
                    />
                  </div>
                </>
              )}

              {selectedCategory === 'fire-property' && (
                <>
                  <div>
                    <label
                      htmlFor="calc-property-value"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      ارزش سرمایه ساختمان یا مغازه (میلیارد تومان)
                    </label>
                    <input
                      id="calc-property-value"
                      type="number"
                      min={1}
                      max={500}
                      value={formState.propertyValueBillion}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          propertyValueBillion: Number(e.target.value) || 1,
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-sky-900 focus:outline-none"
                    />
                  </div>

                  <div className="flex items-end">
                    <label className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 w-full">
                      <input
                        type="checkbox"
                        checked={formState.includeWarCover}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            includeWarCover: e.target.checked,
                          }))
                        }
                        className="h-4 w-4 accent-sky-900"
                      />
                      <span>افزودن پوشش خطرات جنگ و زلزله</span>
                    </label>
                  </div>
                </>
              )}

              {selectedCategory === 'travel' && (
                <>
                  <div>
                    <label
                      htmlFor="calc-travel-zone"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      مقصد سفر
                    </label>
                    <select
                      id="calc-travel-zone"
                      value={formState.travelZone}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          travelZone: e.target.value as CalculatorInput['travelZone'],
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-900 focus:outline-none"
                    >
                      <option value="schengen-canada">خارجی (شنگن، کانادا و اروپا)</option>
                      <option value="regional">خارجی منطقه‌ای (گرجستان، ترکیه، امارات)</option>
                      <option value="domestic">داخلی و تورهای گروهی</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="calc-travel-days"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      مدت اقامت (روز)
                    </label>
                    <input
                      id="calc-travel-days"
                      type="number"
                      min={1}
                      max={365}
                      value={formState.travelDays}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          travelDays: Number(e.target.value) || 7,
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-sky-900 focus:outline-none"
                    />
                  </div>
                </>
              )}

              {/* No-Claim Discount & Installment Options */}
              {selectedCategory !== 'life-investment' && selectedCategory !== 'travel' && (
                <>
                  <div>
                    <label
                      htmlFor="calc-noclaim"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      سابقه تخفیف عدم خسارت (سال)
                    </label>
                    <select
                      id="calc-noclaim"
                      value={formState.noClaimYears}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          noClaimYears: Number(e.target.value),
                        }))
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-sky-900 focus:outline-none"
                    >
                      <option value={0}>سال اول (بدون تخفیف)</option>
                      <option value={1}>۱ سال عدم خسارت (۵٪ تخفیف)</option>
                      <option value={2}>۲ سال عدم خسارت (۱۰٪ تخفیف)</option>
                      <option value={3}>۳ سال عدم خسارت (۱۵٪ تخفیف)</option>
                      <option value={4}>۴ سال عدم خسارت (۲۰٪ تخفیف)</option>
                      <option value={5}>۵ سال و بیشتر (۲۵٪ تخفیف)</option>
                    </select>
                  </div>

                  <div className="flex items-end">
                    <label className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 w-full">
                      <input
                        type="checkbox"
                        checked={formState.installmentPlan}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            installmentPlan: e.target.checked,
                          }))
                        }
                        className="h-4 w-4 accent-sky-900"
                      />
                      <span>محاسبه با شرایط خرید اقساطی</span>
                    </label>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Live Quote Output Card */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="text-xs font-semibold text-slate-500">نتیجه استعلام تقریبی</span>
                <span className="text-xs font-bold text-sky-900">{result.insurerName}</span>
              </div>

              <div className="mt-5">
                <p className="text-xs text-slate-500">حق بیمه سالانه برآوردی</p>
                <p className="mt-1 text-3xl font-extrabold text-slate-900 tabular-nums">
                  {formatPersianNumber(result.estimatedAnnualToman)}{' '}
                  <span className="text-sm font-medium text-slate-500">تومان</span>
                </p>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-y border-slate-100 py-4 text-xs">
                <div>
                  <span className="text-slate-500">
                    {result.installmentCount > 1
                      ? `مبلغ هر قسط (${formatPersianNumber(result.installmentCount)} قسط)`
                      : 'پرداخت نقدی'}
                  </span>
                  <p className="mt-1 font-bold text-slate-900 tabular-nums">
                    {formatPersianNumber(result.estimatedMonthlyToman)} تومان
                  </p>
                </div>

                <div>
                  <span className="text-slate-500">تخفیف اعمال‌شده</span>
                  <p className="mt-1 font-bold text-slate-900 tabular-nums">
                    {result.discountPercent > 0
                      ? `${formatPersianNumber(result.discountPercent)}٪ عدم خسارت`
                      : 'نرخ پایه مصوب'}
                  </p>
                </div>
              </div>

              {result.projectedFundToman !== undefined && (
                <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50/70 p-3.5">
                  <p className="text-xs font-semibold text-amber-900">
                    پیش‌بینی اندوخته پایان قرارداد (با احتساب رشد صندوق طلا / سرمایه‌گذاری)
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-amber-950 tabular-nums">
                    {formatPersianNumber(result.projectedFundToman)} تومان
                  </p>
                </div>
              )}

              <div className="mt-4 flex items-start gap-2 text-xs leading-6 text-slate-600">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-900" aria-hidden="true" />
                <p>{result.coverageSummary}</p>
              </div>
            </div>

            <div className="mt-6 pt-2">
              <button
                type="button"
                onClick={() => onApplyQuoteToForm(result.summaryText)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-900"
              >
                <span>ارسال این استعلام برای صدور</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <p className="mt-2.5 text-center text-[11px] text-slate-500">
                نرخ نهایی پس از بررسی کلوزها و کد ملی بیمه‌گذار در سامانه شرکت بیمه تایید می‌شود.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
