import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateInsuranceEstimate,
  DEFAULT_CALCULATOR_INPUT,
  normalizeSearchText,
  validateContactForm,
} from './insuranceCalculator';

test('employer liability calculation scales with worker count and no-claim discount', () => {
  const base = calculateInsuranceEstimate({
    ...DEFAULT_CALCULATOR_INPUT,
    category: 'employer-liability',
    insurer: 'iran',
    workerCount: 10,
    projectType: 'construction',
    noClaimYears: 0,
    installmentPlan: true,
  });

  const discounted = calculateInsuranceEstimate({
    ...DEFAULT_CALCULATOR_INPUT,
    category: 'employer-liability',
    insurer: 'iran',
    workerCount: 10,
    projectType: 'construction',
    noClaimYears: 2,
    installmentPlan: true,
  });

  assert.equal(base.estimatedAnnualToman, 32_000_000);
  assert.equal(discounted.discountPercent, 10);
  assert.equal(discounted.estimatedAnnualToman, 28_800_000);
  assert.equal(discounted.installmentCount, 4);
});

test('life insurance gold-fund projection produces higher compound fund than raw deposits', () => {
  const life = calculateInsuranceEstimate({
    ...DEFAULT_CALCULATOR_INPUT,
    category: 'life-investment',
    insurer: 'saman',
    monthlyDepositMillion: 2,
    lifeYears: 10,
  });

  const rawPrincipal = 2_000_000 * 12 * 10;
  assert.ok((life.projectedFundToman ?? 0) > rawPrincipal);
  assert.equal(life.installmentCount, 12);
});

test('fire insurance with war coverage increases annual premium over standard cover', () => {
  const standard = calculateInsuranceEstimate({
    ...DEFAULT_CALCULATOR_INPUT,
    category: 'fire-property',
    propertyValueBillion: 20,
    includeWarCover: false,
    noClaimYears: 0,
  });

  const withWar = calculateInsuranceEstimate({
    ...DEFAULT_CALCULATOR_INPUT,
    category: 'fire-property',
    propertyValueBillion: 20,
    includeWarCover: true,
    noClaimYears: 0,
  });

  assert.ok(withWar.estimatedAnnualToman > standard.estimatedAnnualToman);
});

test('contact form validation rejects empty fields and accepts valid Persian input', () => {
  const invalid = validateContactForm({
    name: 'ا',
    email: 'not-an-email',
    phone: '12',
    message: 'کوتاه',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'علی رضایی',
    email: 'ali@example.com',
    phone: '09124917822',
    message: 'درخواست استعلام بیمه مسئولیت کارفرما ساختمانی در خزانه بخارایی',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('normalizeSearchText unifies Arabic/Persian characters and Persian digits', () => {
  assert.equal(normalizeSearchText('بيمه مسئوليت پزشكان ۱۴۰۵'), 'بیمه مسئولیت پزشکان 1405');
});
