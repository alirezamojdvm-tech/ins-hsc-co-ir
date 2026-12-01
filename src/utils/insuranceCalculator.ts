export type InsuranceCategoryId =
  | 'employer-liability'
  | 'medical-professional'
  | 'building-manager'
  | 'life-investment'
  | 'fire-property'
  | 'travel';

export type InsurerKey =
  | 'iran'
  | 'saman'
  | 'asia'
  | 'alborz'
  | 'dana'
  | 'pasargad'
  | 'parsian';

export interface InsurerRateMeta {
  id: InsurerKey;
  name: string;
  multiplier: number;
  installmentAvailable: boolean;
  highlight: string;
}

export const INSURER_META: Record<InsurerKey, InsurerRateMeta> = {
  iran: {
    id: 'iran',
    name: 'بیمه ایران',
    multiplier: 1.0,
    installmentAvailable: true,
    highlight: 'شبکه گسترده خسارت و کلوزهای کامل کارفرما و پزشکان',
  },
  saman: {
    id: 'saman',
    name: 'بیمه سامان',
    multiplier: 0.97,
    installmentAvailable: true,
    highlight: 'صدور سریع آنلاین، صندوق طلا و طرح‌های درمان و مسافرتی',
  },
  asia: {
    id: 'asia',
    name: 'بیمه آسیا',
    multiplier: 0.96,
    installmentAvailable: true,
    highlight: 'نرخ رقابتی در مسئولیت مدنی کارفرما، پزشکان و آتش‌سوزی',
  },
  alborz: {
    id: 'alborz',
    name: 'بیمه البرز',
    multiplier: 0.98,
    installmentAvailable: true,
    highlight: 'پوشش قوی مسئولیت حرفه‌ای، پرستاری و درمان تکمیلی',
  },
  dana: {
    id: 'dana',
    name: 'بیمه دانا',
    multiplier: 0.95,
    installmentAvailable: true,
    highlight: 'پوشش‌های گروهی، صندوق بازنشستگی و مسئولیت مدنی',
  },
  pasargad: {
    id: 'pasargad',
    name: 'بیمه پاسارگاد',
    multiplier: 1.01,
    installmentAvailable: true,
    highlight: 'طرح‌های پیشرو بیمه عمر، صندوق طلا و مسئولیت پزشکان',
  },
  parsian: {
    id: 'parsian',
    name: 'بیمه پارسیان',
    multiplier: 0.96,
    installmentAvailable: true,
    highlight: 'صدور آنلاین آتش‌سوزی، صندوق امانات و درمان گروهی',
  },
};

export interface CalculatorInput {
  category: InsuranceCategoryId;
  insurer: InsurerKey;
  workerCount: number;
  projectType: 'construction' | 'non-construction' | 'contractor';
  medicalSpecialty: 'general' | 'specialist' | 'surgeon' | 'nurse' | 'vet';
  buildingUnits: number;
  monthlyDepositMillion: number;
  lifeYears: number;
  propertyValueBillion: number;
  includeWarCover: boolean;
  travelDays: number;
  travelZone: 'domestic' | 'schengen-canada' | 'regional';
  noClaimYears: number;
  installmentPlan: boolean;
}

export interface CalculatorResult {
  estimatedAnnualToman: number;
  estimatedMonthlyToman: number;
  installmentCount: number;
  discountPercent: number;
  projectedFundToman?: number;
  coverageSummary: string;
  insurerName: string;
  summaryText: string;
}

export const DEFAULT_CALCULATOR_INPUT: CalculatorInput = {
  category: 'employer-liability',
  insurer: 'iran',
  workerCount: 8,
  projectType: 'construction',
  medicalSpecialty: 'specialist',
  buildingUnits: 12,
  monthlyDepositMillion: 2,
  lifeYears: 15,
  propertyValueBillion: 10,
  includeWarCover: false,
  travelDays: 14,
  travelZone: 'schengen-canada',
  noClaimYears: 1,
  installmentPlan: true,
};

export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function calculateInsuranceEstimate(input: CalculatorInput): CalculatorResult {
  const insurerMeta = INSURER_META[input.insurer];
  const noClaimYears = clampNumber(input.noClaimYears, 0, 5);
  const discountPercent = Math.min(noClaimYears * 5, 25);
  const discountFactor = 1 - discountPercent / 100;

  let baseAnnualToman = 0;
  let coverageSummary = '';
  let projectedFundToman: number | undefined;

  if (input.category === 'employer-liability') {
    const workers = clampNumber(input.workerCount, 1, 200);
    const perWorkerRate =
      input.projectType === 'construction'
        ? 3_200_000
        : input.projectType === 'contractor'
        ? 2_850_000
        : 1_450_000;
    baseAnnualToman = workers * perWorkerRate * insurerMeta.multiplier * discountFactor;
    const typeLabel =
      input.projectType === 'construction'
        ? 'کارگاه ساختمانی'
        : input.projectType === 'contractor'
        ? 'پیمانکاری و عمرانی'
        : 'غیرساختمانی و خدماتی';
    coverageSummary = `پوشش دیه کامل ۱۴۰۵ برای ${workers} نفر در پروژه ${typeLabel} به همراه کلوزهای کارفرما`;
  } else if (input.category === 'medical-professional') {
    const specialtyBase: Record<CalculatorInput['medicalSpecialty'], number> = {
      general: 8_900_000,
      specialist: 14_800_000,
      surgeon: 24_500_000,
      nurse: 3_600_000,
      vet: 7_200_000,
    };
    const labelMap: Record<CalculatorInput['medicalSpecialty'], string> = {
      general: 'پزشک عمومی',
      specialist: 'پزشک متخصص',
      surgeon: 'جراح و رشته‌های پرخطر',
      nurse: 'پرستار و پیراپزشک',
      vet: 'دامپزشک',
    };
    baseAnnualToman =
      specialtyBase[input.medicalSpecialty] * insurerMeta.multiplier * discountFactor;
    coverageSummary = `پوشش مسئولیت حرفه‌ای ${labelMap[input.medicalSpecialty]} مطابق نرخ دیه ۱۴۰۵ با امکان خرید اقساطی`;
  } else if (input.category === 'building-manager') {
    const units = clampNumber(input.buildingUnits, 2, 150);
    baseAnnualToman = (2_400_000 + units * 210_000) * insurerMeta.multiplier * discountFactor;
    coverageSummary = `پوشش مسئولیت مدنی مدیر ساختمان برای ${units} واحد (آسانسور، مشاعات، پارکینگ و سرایدار)`;
  } else if (input.category === 'life-investment') {
    const monthly = clampNumber(input.monthlyDepositMillion, 0.5, 50) * 1_000_000;
    const years = clampNumber(input.lifeYears, 5, 30);
    baseAnnualToman = monthly * 12;
    const annualYield = input.insurer === 'saman' || input.insurer === 'pasargad' ? 0.24 : 0.21;
    let total = 0;
    for (let y = 0; y < years; y += 1) {
      total = (total + baseAnnualToman * 0.88) * (1 + annualYield);
    }
    projectedFundToman = Math.round(total / 100_000) * 100_000;
    coverageSummary = `طرح ${years} ساله عمر و سرمایه‌گذاری (یا صندوق طلا) با حق بیمه ماهانه ${formatPersianNumber(monthly)} تومان`;
  } else if (input.category === 'fire-property') {
    const billion = clampNumber(input.propertyValueBillion, 1, 500);
    const baseRatePerBillion = 420_000;
    const warMultiplier = input.includeWarCover ? 1.45 : 1.0;
    baseAnnualToman =
      billion * baseRatePerBillion * warMultiplier * insurerMeta.multiplier * discountFactor;
    coverageSummary = `پوشش حریق، صاعقه، انفجار و زلزله برای سرمایه ${billion} میلیارد تومان${
      input.includeWarCover ? ' + پوشش خطرات جنگ' : ''
    }`;
  } else {
    const days = clampNumber(input.travelDays, 1, 365);
    const zoneDaily =
      input.travelZone === 'schengen-canada'
        ? 110_000
        : input.travelZone === 'regional'
        ? 45_000
        : 18_000;
    baseAnnualToman = Math.max(450_000, days * zoneDaily * insurerMeta.multiplier);
    const zoneLabel =
      input.travelZone === 'schengen-canada'
        ? 'خارجی (شنگن / کانادا)'
        : input.travelZone === 'regional'
        ? 'خارجی منطقه‌ای (ترکیه / گرجستان / امارات)'
        : 'داخلی و گروهی';
    coverageSummary = `بیمه‌نامه مسافرتی ${zoneLabel} به مدت ${days} روز با پوشش درمان و فوریت‌های پزشکی`;
  }

  const roundedAnnual = Math.round(baseAnnualToman / 10_000) * 10_000;
  const installmentCount =
    input.category === 'travel'
      ? 1
      : input.category === 'life-investment'
      ? 12
      : input.installmentPlan
      ? 4
      : 1;
  const estimatedMonthlyToman = Math.round(roundedAnnual / installmentCount / 10_000) * 10_000;

  const summaryText = `استعلام ${getCategoryTitle(input.category)} در ${insurerMeta.name} | برآورد سالانه: ${formatPersianNumber(roundedAnnual)} تومان (${coverageSummary})`;

  return {
    estimatedAnnualToman: roundedAnnual,
    estimatedMonthlyToman,
    installmentCount,
    discountPercent: input.category === 'life-investment' || input.category === 'travel' ? 0 : discountPercent,
    projectedFundToman,
    coverageSummary,
    insurerName: insurerMeta.name,
    summaryText,
  };
}

export function getCategoryTitle(category: InsuranceCategoryId): string {
  const titles: Record<InsuranceCategoryId, string> = {
    'employer-liability': 'بیمه مسئولیت مدنی کارفرما',
    'medical-professional': 'بیمه مسئولیت پزشکان و پیراپزشکان',
    'building-manager': 'بیمه مسئولیت مدیر ساختمان',
    'life-investment': 'بیمه عمر و صندوق طلا',
    'fire-property': 'بیمه آتش‌سوزی و پوشش جنگ',
    travel: 'بیمه مسافرتی آنلاین',
  };
  return titles[category];
}

export function formatPersianNumber(num: number): string {
  return new Intl.NumberFormat('fa-IR').format(Math.round(num));
}

export interface ContactValidationInput {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactValidationInput, string>>;
}

export function validateContactForm(data: ContactValidationInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactValidationInput, string>> = {};
  const trimmedName = data.name.trim();
  const trimmedEmail = data.email.trim();
  const trimmedPhone = data.phone.trim();
  const trimmedMessage = data.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'لطفاً نام و نام خانوادگی خود را وارد کنید.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    errors.email = 'لطفاً یک نشانی ایمیل معتبر وارد کنید.';
  }

  if (trimmedPhone.length > 0 && !/^[0-9۰-۹+\-\s]{8,16}$/.test(trimmedPhone)) {
    errors.phone = 'شماره تماس وارد شده معتبر نیست.';
  }

  if (trimmedMessage.length < 8) {
    errors.message = 'لطفاً شرح درخواست یا نوع بیمه‌نامه مورد نظر را بنویسید (حداقل ۸ کاراکتر).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function normalizeSearchText(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/\s+/g, ' ');
}
