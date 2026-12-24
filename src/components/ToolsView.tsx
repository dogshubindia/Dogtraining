import { useState } from 'react';
import { calculateBusinessUnitEconomics, calculateCanineCalories } from '../utils/bookLogic';
import { BookDiagram } from './BookDiagrams';
import { AppLang, UI_LABELS } from '../data/hindiI18n';

const LIFE_STAGE_FACTORS = [
  { label: 'Neutered Adult (Typical Maintenance)', hi: 'नसबंदीकृत वयस्क (सामान्य रखरखाव)', value: 1.6 },
  { label: 'Intact Adult (Moderate Activity)', hi: 'सामान्य वयस्क (मध्यम गतिविधि)', value: 1.8 },
  { label: 'Weight Loss Plan (Target Ideal Weight)', hi: 'वज़न घटाने की योजना (आदर्श लक्ष्य वज़न)', value: 1.0 },
  { label: 'Inactive / Obesity-Prone Adult', hi: 'कम सक्रिय / मोटापे की संभावना वाला वयस्क', value: 1.3 },
  { label: 'Active Working / Sport Dog', hi: 'सक्रिय वर्किंग / स्पोर्ट डॉग', value: 2.2 },
  { label: 'Young Puppy (<4 Months)', hi: 'छोटा पपी (<4 महीने)', value: 3.0 },
  { label: 'Older Puppy (4–12 Months)', hi: 'बड़ा पपी (4–12 महीने)', value: 2.0 },
];

export function ToolsView({ lang }: { lang: AppLang }) {
  const ui = UI_LABELS[lang].tools;
  const isHi = lang === 'hi';
  // Nutrition calculator state
  const [idealWeightKg, setIdealWeightKg] = useState(18);
  const [lifeFactor, setLifeFactor] = useState(1.6);
  const [kcalPer100g, setKcalPer100g] = useState(360);

  // Business calculator state
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [monthlyClients, setMonthlyClients] = useState(22);
  const [avgPackagePrice, setAvgPackagePrice] = useState(6500);
  const [variableCostPerClient, setVariableCostPerClient] = useState(650);
  const [fixedMonthlyOverhead, setFixedMonthlyOverhead] = useState(35000);
  const [taxReservePct, setTaxReservePct] = useState(20);

  const cal = calculateCanineCalories(idealWeightKg, lifeFactor);
  const baseGramsPerDay = kcalPer100g > 0 ? Math.round((cal.baseMealKcal / kcalPer100g) * 100) : 0;

  const econ = calculateBusinessUnitEconomics({
    monthlyClients,
    avgPackagePrice,
    variableCostPerClient,
    fixedMonthlyOverhead,
    taxReservePct,
  });

  const fmt = (n: number) =>
    currency === 'INR'
      ? `₹${n.toLocaleString('en-IN')}`
      : `$${n.toLocaleString('en-US')}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <div className="border-b border-[#DDD1B8] pb-6">
        <p className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8F6D2E]">
          {ui.eyebrow}
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#0F1F3A]">
          {ui.title}
        </h1>
        <p className="mt-2 max-w-2xl font-serif text-base text-[#354052]">
          {ui.subtitle}
        </p>
      </div>

      {/* Calculator 1: Canine Calorie & Hydration */}
      <section className="a4-paper-sheet p-6 sm:p-10">
        <div className="border-b border-[#EDE5D4] pb-4">
          <p className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8F6D2E]">
            {ui.calc1Eyebrow}
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold text-[#0F1F3A]">
            {ui.calc1Title}
          </h2>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <div>
              <label htmlFor="calc-weight" className="block font-sans text-xs font-semibold text-[#0F1F3A]">
                {ui.weightLabel}
              </label>
              <input
                id="calc-weight"
                type="number"
                min={1}
                max={100}
                step={0.5}
                value={idealWeightKg}
                onChange={(e) => setIdealWeightKg(Number(e.target.value) || 1)}
                className="mt-1.5 w-full border border-[#DDD1B8] bg-[#FDFBF7] px-3 py-2 font-sans text-sm tabular-nums focus:border-[#0F1F3A] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="calc-factor" className="block font-sans text-xs font-semibold text-[#0F1F3A]">
                {ui.factorLabel}
              </label>
              <select
                id="calc-factor"
                value={lifeFactor}
                onChange={(e) => setLifeFactor(Number(e.target.value))}
                className="mt-1.5 w-full border border-[#DDD1B8] bg-[#FDFBF7] px-3 py-2 font-sans text-sm focus:border-[#0F1F3A] focus:outline-none"
              >
                {LIFE_STAGE_FACTORS.map((f) => (
                  <option key={f.label} value={f.value}>
                    {isHi ? f.hi : f.label} (×{f.value})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="calc-kcal" className="block font-sans text-xs font-semibold text-[#0F1F3A]">
                {ui.kcalLabel}
              </label>
              <input
                id="calc-kcal"
                type="number"
                min={50}
                max={600}
                step={10}
                value={kcalPer100g}
                onChange={(e) => setKcalPer100g(Number(e.target.value) || 100)}
                className="mt-1.5 w-full border border-[#DDD1B8] bg-[#FDFBF7] px-3 py-2 font-sans text-sm tabular-nums focus:border-[#0F1F3A] focus:outline-none"
              />
              <p className="mt-1 font-sans text-[11px] text-[#5B6678]">{ui.kcalHelper}</p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="border border-[#E5DCC9] bg-[#FDFBF7] p-4">
                <p className="font-sans text-[11px] text-[#5B6678]">{ui.merLabel}</p>
                <p className="mt-1 font-display text-3xl font-semibold text-[#0F1F3A] tabular-nums">
                  {cal.mer} <span className="font-sans text-xs font-normal">kcal</span>
                </p>
              </div>
              <div className="border border-[#E5DCC9] bg-[#FDFBF7] p-4">
                <p className="font-sans text-[11px] text-[#5B6678]">{ui.baseLabel}</p>
                <p className="mt-1 font-display text-3xl font-semibold text-[#0F1F3A] tabular-nums">
                  {baseGramsPerDay} <span className="font-sans text-xs font-normal">g/day</span>
                </p>
              </div>
              <div className="border border-[#E5DCC9] bg-[#FDFBF7] p-4 col-span-2 sm:col-span-1">
                <p className="font-sans text-[11px] text-[#8F6D2E]">{ui.treatLabel}</p>
                <p className="mt-1 font-display text-3xl font-semibold text-[#8F6D2E] tabular-nums">
                  {cal.treatCapKcal} <span className="font-sans text-xs font-normal">kcal</span>
                </p>
              </div>
            </div>

            <dl className="divide-y divide-[#EDE5D4] border border-[#E5DCC9] bg-white px-5 py-2 font-sans text-xs tabular-nums">
              <div className="flex justify-between py-2.5">
                <dt className="text-[#5B6678]">{ui.rerRow}</dt>
                <dd className="font-semibold text-[#0F1F3A]">{cal.rer} kcal/day</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[#5B6678]">{ui.waterRow}</dt>
                <dd className="font-semibold text-[#0F1F3A]">
                  {cal.dailyWaterMlMin}–{cal.dailyWaterMlMax} ml/day
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[#5B6678]">{ui.lossRow}</dt>
                <dd className="font-semibold text-[#1F5C44]">
                  {cal.safeWeeklyLossKgMin}–{cal.safeWeeklyLossKgMax} kg/week
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <BookDiagram id="bcs-nutrition-chart" compact />
      </section>

      {/* Calculator 2: Pet Business Unit Economics */}
      <section className="a4-paper-sheet p-6 sm:p-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#EDE5D4] pb-4">
          <div>
            <p className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8F6D2E]">
              {ui.calc2Eyebrow}
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-[#0F1F3A]">
              {ui.calc2Title}
            </h2>
          </div>

          <div className="flex items-center border border-[#DDD1B8] bg-[#FDFBF7] p-0.5" role="group" aria-label="Select currency">
            {(['INR', 'USD'] as const).map((cur) => (
              <button
                key={cur}
                type="button"
                onClick={() => {
                  setCurrency(cur);
                  if (cur === 'USD' && avgPackagePrice > 2000) {
                    setAvgPackagePrice(240);
                    setVariableCostPerClient(25);
                    setFixedMonthlyOverhead(1200);
                  } else if (cur === 'INR' && avgPackagePrice < 1000) {
                    setAvgPackagePrice(6500);
                    setVariableCostPerClient(650);
                    setFixedMonthlyOverhead(35000);
                  }
                }}
                className={`px-3 py-1 font-sans text-xs font-medium cursor-pointer ${
                  currency === cur ? 'bg-[#0F1F3A] text-white' : 'text-[#5B6678]'
                }`}
              >
                {cur}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {[
              { id: 'biz-clients', label: ui.clientsLabel, val: monthlyClients, set: setMonthlyClients, step: 1 },
              { id: 'biz-price', label: isHi ? `औसत पैकेज मूल्य (${currency})` : `Avg Package / Ticket Price (${currency})`, val: avgPackagePrice, set: setAvgPackagePrice, step: currency === 'INR' ? 250 : 10 },
              { id: 'biz-var', label: isHi ? `प्रति ग्राहक परिवर्ती खर्च (${currency})` : `Variable Cost per Client (${currency})`, val: variableCostPerClient, set: setVariableCostPerClient, step: currency === 'INR' ? 50 : 5 },
              { id: 'biz-fixed', label: isHi ? `स्थिर मासिक खर्च (${currency})` : `Fixed Monthly Overhead (${currency})`, val: fixedMonthlyOverhead, set: setFixedMonthlyOverhead, step: currency === 'INR' ? 1000 : 100 },
              { id: 'biz-tax', label: isHi ? 'कर एवं रिज़र्व बफ़र (%)' : 'Tax & Reserve Buffer (%)', val: taxReservePct, set: setTaxReservePct, step: 1 },
            ].map((field) => (
              <div key={field.id}>
                <label htmlFor={field.id} className="block font-sans text-xs font-semibold text-[#0F1F3A]">
                  {field.label}
                </label>
                <input
                  id={field.id}
                  type="number"
                  min={0}
                  step={field.step}
                  value={field.val}
                  onChange={(e) => field.set(Math.max(0, Number(e.target.value) || 0))}
                  className="mt-1 w-full border border-[#DDD1B8] bg-[#FDFBF7] px-3 py-2 font-sans text-sm tabular-nums focus:border-[#0F1F3A] focus:outline-none"
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="border border-[#E5DCC9] bg-[#FDFBF7] p-4">
                <p className="font-sans text-[11px] text-[#5B6678]">{ui.revenueLabel}</p>
                <p className="mt-1 font-display text-3xl font-semibold text-[#0F1F3A] tabular-nums">
                  {fmt(econ.monthlyRevenue)}
                </p>
              </div>
              <div className="border border-[#E5DCC9] bg-[#FDFBF7] p-4">
                <p className="font-sans text-[11px] text-[#5B6678]">{ui.netLabel}</p>
                <p className={`mt-1 font-display text-3xl font-semibold tabular-nums ${econ.netTakeHome >= 0 ? 'text-[#1F5C44]' : 'text-[#8E2F2F]'}`}>
                  {fmt(econ.netTakeHome)}
                </p>
              </div>
            </div>

            <dl className="divide-y divide-[#EDE5D4] border border-[#E5DCC9] bg-white px-5 py-2 font-sans text-xs tabular-nums">
              <div className="flex justify-between py-2.5">
                <dt className="text-[#5B6678]">{ui.costsRow}</dt>
                <dd className="font-semibold text-[#0F1F3A]">{fmt(econ.monthlyTotalCost)}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[#5B6678]">{ui.profitRow}</dt>
                <dd className={`font-semibold ${econ.monthlyProfit >= 0 ? 'text-[#1F5C44]' : 'text-[#8E2F2F]'}`}>
                  {fmt(econ.monthlyProfit)} ({econ.profitMarginPct}%)
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[#5B6678]">{ui.breakEvenRow}</dt>
                <dd className="font-semibold text-[#8F6D2E]">{econ.breakEvenClients} {ui.clientsWord}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[#5B6678]">{ui.taxRow(taxReservePct)}</dt>
                <dd className="font-semibold text-[#0F1F3A]">{fmt(econ.taxReserve)}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[#5B6678]">{ui.annualRow}</dt>
                <dd className="font-semibold text-[#0F1F3A]">
                  {fmt(econ.annualRevenue)} / {fmt(econ.annualProfit)}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
