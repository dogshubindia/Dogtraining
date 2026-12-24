import { useState } from 'react';
import { calculateBusinessUnitEconomics, calculateCanineCalories } from '../utils/bookLogic';
import { BookDiagram } from './BookDiagrams';

const LIFE_STAGE_FACTORS = [
  { label: 'Neutered Adult (Typical Maintenance)', value: 1.6 },
  { label: 'Intact Adult (Moderate Activity)', value: 1.8 },
  { label: 'Weight Loss Plan (Target Ideal Weight)', value: 1.0 },
  { label: 'Inactive / Obesity-Prone Adult', value: 1.3 },
  { label: 'Active Working / Sport Dog', value: 2.2 },
  { label: 'Young Puppy (<4 Months)', value: 3.0 },
  { label: 'Older Puppy (4–12 Months)', value: 2.0 },
];

export function ToolsView() {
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
          Interactive Publication Companion
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-[#0F1F3A]">
          Nutrition &amp; Pet Business Calculators
        </h1>
        <p className="mt-2 max-w-2xl font-serif text-base text-[#354052]">
          Educational tools applying the exact WSAVA calorie formula from Part IV and the unit-economics margin model
          from Part X. Always confirm individualized diet and tax targets with qualified professionals.
        </p>
      </div>

      {/* Calculator 1: Canine Calorie & Hydration */}
      <section className="a4-paper-sheet p-6 sm:p-10">
        <div className="border-b border-[#EDE5D4] pb-4">
          <p className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8F6D2E]">
            Part IV · Educational Estimator
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold text-[#0F1F3A]">
            Daily Canine Calorie, Gram &amp; Hydration Calculator
          </h2>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <div>
              <label htmlFor="calc-weight" className="block font-sans text-xs font-semibold text-[#0F1F3A]">
                Ideal Target Body Weight (kg)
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
                Life Stage &amp; Activity Multiplier
              </label>
              <select
                id="calc-factor"
                value={lifeFactor}
                onChange={(e) => setLifeFactor(Number(e.target.value))}
                className="mt-1.5 w-full border border-[#DDD1B8] bg-[#FDFBF7] px-3 py-2 font-sans text-sm focus:border-[#0F1F3A] focus:outline-none"
              >
                {LIFE_STAGE_FACTORS.map((f) => (
                  <option key={f.label} value={f.value}>
                    {f.label} (×{f.value})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="calc-kcal" className="block font-sans text-xs font-semibold text-[#0F1F3A]">
                Base Food Energy Density (kcal per 100 g)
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
              <p className="mt-1 font-sans text-[11px] text-[#5B6678]">
                Dry kibble ranges ~330–410 kcal/100g; wet cans ~80–120 kcal/100g.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="border border-[#E5DCC9] bg-[#FDFBF7] p-4">
                <p className="font-sans text-[11px] text-[#5B6678]">Daily Target (MER)</p>
                <p className="mt-1 font-display text-3xl font-semibold text-[#0F1F3A] tabular-nums">
                  {cal.mer} <span className="font-sans text-xs font-normal">kcal</span>
                </p>
              </div>
              <div className="border border-[#E5DCC9] bg-[#FDFBF7] p-4">
                <p className="font-sans text-[11px] text-[#5B6678]">90% Complete Base</p>
                <p className="mt-1 font-display text-3xl font-semibold text-[#0F1F3A] tabular-nums">
                  {baseGramsPerDay} <span className="font-sans text-xs font-normal">g/day</span>
                </p>
              </div>
              <div className="border border-[#E5DCC9] bg-[#FDFBF7] p-4 col-span-2 sm:col-span-1">
                <p className="font-sans text-[11px] text-[#8F6D2E]">≤10% Treat Cap</p>
                <p className="mt-1 font-display text-3xl font-semibold text-[#8F6D2E] tabular-nums">
                  {cal.treatCapKcal} <span className="font-sans text-xs font-normal">kcal</span>
                </p>
              </div>
            </div>

            <dl className="divide-y divide-[#EDE5D4] border border-[#E5DCC9] bg-white px-5 py-2 font-sans text-xs tabular-nums">
              <div className="flex justify-between py-2.5">
                <dt className="text-[#5B6678]">Resting Energy Requirement (70 × kg^0.75)</dt>
                <dd className="font-semibold text-[#0F1F3A]">{cal.rer} kcal/day</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[#5B6678]">Estimated Healthy Daily Water Intake</dt>
                <dd className="font-semibold text-[#0F1F3A]">
                  {cal.dailyWaterMlMin}–{cal.dailyWaterMlMax} ml/day
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[#5B6678]">If Losing Weight: Safe Weekly Loss Target (1–2%)</dt>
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
              Part X · Financial Planning Simulator
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-[#0F1F3A]">
              Pet Business Margin &amp; Break-Even Calculator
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
              { id: 'biz-clients', label: 'Active Monthly Clients / Bookings', val: monthlyClients, set: setMonthlyClients, step: 1 },
              { id: 'biz-price', label: `Avg Package / Ticket Price (${currency})`, val: avgPackagePrice, set: setAvgPackagePrice, step: currency === 'INR' ? 250 : 10 },
              { id: 'biz-var', label: `Variable Cost per Client (${currency})`, val: variableCostPerClient, set: setVariableCostPerClient, step: currency === 'INR' ? 50 : 5 },
              { id: 'biz-fixed', label: `Fixed Monthly Overhead (${currency})`, val: fixedMonthlyOverhead, set: setFixedMonthlyOverhead, step: currency === 'INR' ? 1000 : 100 },
              { id: 'biz-tax', label: 'Tax & Reserve Buffer (%)', val: taxReservePct, set: setTaxReservePct, step: 1 },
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
                <p className="font-sans text-[11px] text-[#5B6678]">Monthly Revenue</p>
                <p className="mt-1 font-display text-3xl font-semibold text-[#0F1F3A] tabular-nums">
                  {fmt(econ.monthlyRevenue)}
                </p>
              </div>
              <div className="border border-[#E5DCC9] bg-[#FDFBF7] p-4">
                <p className="font-sans text-[11px] text-[#5B6678]">Net Take-Home (Post-Reserve)</p>
                <p className={`mt-1 font-display text-3xl font-semibold tabular-nums ${econ.netTakeHome >= 0 ? 'text-[#1F5C44]' : 'text-[#8E2F2F]'}`}>
                  {fmt(econ.netTakeHome)}
                </p>
              </div>
            </div>

            <dl className="divide-y divide-[#EDE5D4] border border-[#E5DCC9] bg-white px-5 py-2 font-sans text-xs tabular-nums">
              <div className="flex justify-between py-2.5">
                <dt className="text-[#5B6678]">Total Monthly Costs (Fixed + Variable)</dt>
                <dd className="font-semibold text-[#0F1F3A]">{fmt(econ.monthlyTotalCost)}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[#5B6678]">Operating Profit &amp; Margin</dt>
                <dd className={`font-semibold ${econ.monthlyProfit >= 0 ? 'text-[#1F5C44]' : 'text-[#8E2F2F]'}`}>
                  {fmt(econ.monthlyProfit)} ({econ.profitMarginPct}%)
                </dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[#5B6678]">Break-Even Monthly Client Count</dt>
                <dd className="font-semibold text-[#8F6D2E]">{econ.breakEvenClients} clients</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[#5B6678]">Tax &amp; Reserve Transfer ({taxReservePct}%)</dt>
                <dd className="font-semibold text-[#0F1F3A]">{fmt(econ.taxReserve)}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[#5B6678]">Annualized Revenue / Pre-Tax Profit</dt>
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
