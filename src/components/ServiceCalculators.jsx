import { useMemo, useState } from 'react';
import { FiAward, FiBriefcase, FiFileText, FiHome, FiPercent } from 'react-icons/fi';

const calculators = [
  {
    id: 'income-tax',
    label: 'Income Tax',
    title: 'Income Tax Estimate',
    description: 'Get a practical estimate of your annual tax based on taxable income and deductions.',
    icon: FiFileText,
  },
  {
    id: 'sales-tax',
    label: 'Sales Tax',
    title: 'Sales Tax Estimate',
    description: 'Estimate monthly and annual sales tax liability for your business.',
    icon: FiPercent,
  },
  {
    id: 'business-registration',
    label: 'Business Reg.',
    title: 'Business Registration Cost',
    description: 'Estimate the setup cost for a sole proprietorship, partnership, or AOP.',
    icon: FiBriefcase,
  },
  {
    id: 'company-incorporation',
    label: 'Company Setup',
    title: 'Company Incorporation Cost',
    description: 'Estimate the SECP incorporation setup cost and professional charges.',
    icon: FiHome,
  },
  {
    id: 'trademark',
    label: 'Trademark',
    title: 'Trademark Registration Cost',
    description: 'Estimate filing cost based on the number of classes and urgency.',
    icon: FiAward,
  },
];

const currency = new Intl.NumberFormat('en-PK', {
  style: 'currency',
  currency: 'PKR',
  maximumFractionDigits: 0,
});

function formatCurrency(value) {
  return currency.format(value);
}

function InputField({ label, value, onChange, type = 'number', min, step, placeholder }) {
  return (
    <label className="block text-sm">
      <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.22em] text-stone">
        {label}
      </span>
      <input
        type={type}
        min={min}
        step={step}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-xl border border-forest/15 bg-paper px-4 py-3 text-ink focus:border-lime focus:outline-none focus:ring-2 focus:ring-lime/20"
      />
    </label>
  );
}

export default function ServiceCalculators() {
  const [active, setActive] = useState('income-tax');
  const [incomeData, setIncomeData] = useState({ income: 1200000, deductions: 300000, credits: 0 });
  const [salesData, setSalesData] = useState({ monthlySales: 500000, rate: 15 });
  const [businessData, setBusinessData] = useState({ type: 'sole', partners: 1 });
  const [companyData, setCompanyData] = useState({ capital: 1000000, rush: false });
  const [trademarkData, setTrademarkData] = useState({ classes: 1, rush: false });

  const incomeEstimate = useMemo(() => {
    const taxable = Math.max(0, incomeData.income - incomeData.deductions);
    let tax = 0;
    const first = Math.min(taxable, 600000);
    const second = Math.max(Math.min(taxable - 600000, 400000), 0);
    const third = Math.max(Math.min(taxable - 1000000, 400000), 0);
    const fourth = Math.max(taxable - 1400000, 0);

    tax = second * 0.05 + third * 0.1 + fourth * 0.15;
    const estimate = Math.max(0, tax - incomeData.credits);

    return {
      taxableIncome: taxable,
      taxEstimate: estimate,
      note: taxable > 0 ? 'Indicative estimate based on a simplified slab approach.' : 'Enter your income to see an estimate.',
    };
  }, [incomeData]);

  const salesEstimate = useMemo(() => {
    const monthlyTax = salesData.monthlySales * (salesData.rate / 100);
    const annualTax = monthlyTax * 12;
    return { monthlyTax, annualTax };
  }, [salesData]);

  const businessEstimate = useMemo(() => {
    let base = 12000;
    if (businessData.type === 'partnership') base = 18000;
    if (businessData.type === 'aop') base = 22000;
    const partnerFee = businessData.partners > 2 ? 4000 : 0;
    return { total: base + 7500 + partnerFee };
  }, [businessData]);

  const companyEstimate = useMemo(() => {
    const base = 15000 + 5000 + 15000;
    const capitalFee = companyData.capital >= 1000000 ? 5000 : 0;
    const rushFee = companyData.rush ? 3000 : 0;
    return { total: base + capitalFee + rushFee };
  }, [companyData]);

  const trademarkEstimate = useMemo(() => {
    const classFee = trademarkData.classes * 5000;
    const filingFee = 12000;
    const rushFee = trademarkData.rush ? 5000 : 0;
    return { total: classFee + filingFee + rushFee };
  }, [trademarkData]);

  const renderActiveCalculator = () => {
    switch (active) {
      case 'sales-tax':
        return (
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-4">
              <InputField
                label="Monthly taxable sales"
                value={salesData.monthlySales}
                onChange={(e) => setSalesData({ ...salesData, monthlySales: Number(e.target.value) })}
                min="0"
                step="1000"
              />
              <InputField
                label="Applicable sales tax rate (%)"
                value={salesData.rate}
                onChange={(e) => setSalesData({ ...salesData, rate: Number(e.target.value) })}
                min="0"
                step="1"
              />
            </div>
            <div className="rounded-2xl border border-forest/10 bg-forest/5 p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-stone">Estimated liability</p>
              <p className="mt-4 text-3xl font-semibold text-ink">{formatCurrency(salesEstimate.monthlyTax)}</p>
              <p className="mt-2 text-sm text-stone">Monthly</p>
              <div className="mt-5 border-t border-forest/10 pt-4">
                <p className="text-2xl font-semibold text-ink">{formatCurrency(salesEstimate.annualTax)}</p>
                <p className="mt-2 text-sm text-stone">Annual estimate</p>
              </div>
            </div>
          </div>
        );
      case 'business-registration':
        return (
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-4">
              <label className="block text-sm">
                <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.22em] text-stone">Business structure</span>
                <select
                  value={businessData.type}
                  onChange={(e) => setBusinessData({ ...businessData, type: e.target.value })}
                  className="w-full rounded-xl border border-forest/15 bg-paper px-4 py-3 text-ink focus:border-lime focus:outline-none focus:ring-2 focus:ring-lime/20"
                >
                  <option value="sole">Sole Proprietorship</option>
                  <option value="partnership">Partnership</option>
                  <option value="aop">AOP</option>
                </select>
              </label>
              <InputField
                label="Number of partners"
                value={businessData.partners}
                onChange={(e) => setBusinessData({ ...businessData, partners: Number(e.target.value) })}
                min="1"
                step="1"
              />
            </div>
            <div className="rounded-2xl border border-forest/10 bg-forest/5 p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-stone">Estimated setup cost</p>
              <p className="mt-4 text-3xl font-semibold text-ink">{formatCurrency(businessEstimate.total)}</p>
              <p className="mt-2 text-sm text-stone">Indicative registration support cost</p>
            </div>
          </div>
        );
      case 'company-incorporation':
        return (
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-4">
              <InputField
                label="Authorized capital (PKR)"
                value={companyData.capital}
                onChange={(e) => setCompanyData({ ...companyData, capital: Number(e.target.value) })}
                min="0"
                step="100000"
              />
              <label className="flex items-center gap-3 rounded-xl border border-forest/15 bg-paper px-4 py-3 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={companyData.rush}
                  onChange={(e) => setCompanyData({ ...companyData, rush: e.target.checked })}
                  className="h-4 w-4 rounded border-forest/20 text-lime focus:ring-lime"
                />
                Need priority / fast-track support
              </label>
            </div>
            <div className="rounded-2xl border border-forest/10 bg-forest/5 p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-stone">Estimated setup range</p>
              <p className="mt-4 text-3xl font-semibold text-ink">{formatCurrency(companyEstimate.total)}</p>
              <p className="mt-2 text-sm text-stone">Covers filing, documentation and professional support</p>
            </div>
          </div>
        );
      case 'trademark':
        return (
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-4">
              <InputField
                label="Number of classes"
                value={trademarkData.classes}
                onChange={(e) => setTrademarkData({ ...trademarkData, classes: Number(e.target.value) })}
                min="1"
                step="1"
              />
              <label className="flex items-center gap-3 rounded-xl border border-forest/15 bg-paper px-4 py-3 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={trademarkData.rush}
                  onChange={(e) => setTrademarkData({ ...trademarkData, rush: e.target.checked })}
                  className="h-4 w-4 rounded border-forest/20 text-lime focus:ring-lime"
                />
                Need urgent filing support
              </label>
            </div>
            <div className="rounded-2xl border border-forest/10 bg-forest/5 p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-stone">Estimated filing cost</p>
              <p className="mt-4 text-3xl font-semibold text-ink">{formatCurrency(trademarkEstimate.total)}</p>
              <p className="mt-2 text-sm text-stone">Based on class count and urgency</p>
            </div>
          </div>
        );
      case 'income-tax':
      default:
        return (
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-4">
              <InputField
                label="Annual income (PKR)"
                value={incomeData.income}
                onChange={(e) => setIncomeData({ ...incomeData, income: Number(e.target.value) })}
                min="0"
                step="100000"
              />
              <InputField
                label="Deductions / relief (PKR)"
                value={incomeData.deductions}
                onChange={(e) => setIncomeData({ ...incomeData, deductions: Number(e.target.value) })}
                min="0"
                step="10000"
              />
              <InputField
                label="Tax credits (PKR)"
                value={incomeData.credits}
                onChange={(e) => setIncomeData({ ...incomeData, credits: Number(e.target.value) })}
                min="0"
                step="10000"
              />
            </div>
            <div className="rounded-2xl border border-forest/10 bg-forest/5 p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-stone">Estimated tax</p>
              <p className="mt-4 text-3xl font-semibold text-ink">{formatCurrency(incomeEstimate.taxEstimate)}</p>
              <p className="mt-2 text-sm text-stone">Approximate annual liability</p>
              <div className="mt-5 border-t border-forest/10 pt-4">
                <p className="text-sm text-stone">Taxable income</p>
                <p className="mt-1 text-xl font-semibold text-ink">{formatCurrency(incomeEstimate.taxableIncome)}</p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="rounded-[1.75rem] border border-forest/10 bg-white p-6 md:p-8 shadow-[0_14px_40px_rgba(0,0,0,0.06)]">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-stone">Quick calculators</p>
          <h3 className="mt-2 font-display text-2xl md:text-3xl font-semibold text-ink">Practical estimates for common matters</h3>
          <p className="mt-3 text-sm md:text-base leading-relaxed text-stone">
            These are indicative estimates for common tax and registration matters, designed to help clients understand likely costs before speaking with us.
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {calculators.map((item) => {
          const Icon = item.icon;
          const activeClass = item.id === active ? 'bg-forest text-lime' : 'bg-paper text-stone hover:bg-forest/10';
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${activeClass}`}
            >
              <Icon size={15} />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 rounded-[1.25rem] border border-forest/10 bg-paper/70 p-5 md:p-6">
        <div className="mb-5">
          <h4 className="font-display text-xl font-semibold text-ink">{calculators.find((item) => item.id === active)?.title}</h4>
          <p className="mt-2 text-sm leading-relaxed text-stone">{calculators.find((item) => item.id === active)?.description}</p>
        </div>
        {renderActiveCalculator()}
      </div>
    </div>
  );
}
