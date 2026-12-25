import { VisualDiagramId } from '../data/types';
import { BREED_PROFILES } from '../data/bookAssembly';

interface BookDiagramProps {
  id: VisualDiagramId;
  compact?: boolean;
}

const DIAGRAM_META: Record<VisualDiagramId, { fig: string; title: string; caption: string }> = {
  'canine-anatomy': {
    fig: 'Diagram 1.1',
    title: 'Canine Structural Landmarks & Safe Handling Map',
    caption: 'Key skeletal and sensory landmarks guiding safe Y-front harness fit, monthly nose-to-tail health checks, and emergency gum/pulse assessment.',
  },
  'body-language': {
    fig: 'Diagram 1.2',
    title: 'Canine Body Language Continuum',
    caption: 'Read full posture clusters—ears, mouth tension, eye whites, spine curve, and tail carriage—from calm neutrality to high arousal or fear.',
  },
  'puppy-timeline': {
    fig: 'Diagram 6.2',
    title: 'Critical Developmental Windows (Birth to 24 Months)',
    caption: 'Overlapping socialization, vaccination, teething, fear-impact, and adolescent milestones shaping lifelong confidence.',
  },
  'training-ladder': {
    fig: 'Diagram 2.2',
    title: 'Positive Reinforcement Skill Progression Ladder',
    caption: 'Build reliable habits step by step—raise only one of Distance, Duration, or Distraction per progression jump.',
  },
  'vaccination-schedule': {
    fig: 'Diagram 3.1',
    title: 'WSAVA-Informed Core & Non-Core Immunization Timeline',
    caption: 'General life-stage immunization schedule. Always verify exact regional intervals and statutory Rabies dates with your veterinarian.',
  },
  'bcs-nutrition-chart': {
    fig: 'Diagram 4.2',
    title: 'Body Condition Score (BCS 1–9) & Daily Calorie Split',
    caption: 'Target ideal BCS 4–5/9 with easily felt ribs and visible waist tuck; keep treats, chews, and toppers strictly within 10% of daily calories.',
  },
  'coat-grooming-matrix': {
    fig: 'Diagram 5.2',
    title: 'Coat Architecture & Weekly Care Cadence',
    caption: 'Pair brushes accurately to coat biology—never shave healthy double coats bald in warm climates.',
  },
  'breed-comparison-chart': {
    fig: 'Diagram 7.2',
    title: 'Exercise Demand vs. Average Lifespan (Selected Breeds)',
    caption: 'Data visualization comparing representative daily exercise minutes and typical average lifespan across global and indigenous Indian breeds.',
  },
  'emergency-triage': {
    fig: 'Diagram 3.2',
    title: 'Canine Emergency Triage Decision Flowchart',
    caption: 'Rapid visual sorting between immediate emergency hospital transport, same-day veterinary visits, and calm routine monitoring.',
  },
  'business-unit-economics': {
    fig: 'Diagram 10.1',
    title: 'Healthy Pet Service Revenue & Margin Allocation',
    caption: 'Illustrative benchmark allocation for sustainable service businesses balancing delivery, overhead, tax reserves, reinvestment, and profit.',
  },
};

export function BookDiagram({ id, compact = false }: BookDiagramProps) {
  const meta = DIAGRAM_META[id];

  return (
    <figure className={`my-7 border border-[#E5DCC9] bg-[#FDFBF7] ${compact ? 'p-4' : 'p-6'} print-avoid-break`}>
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EDE5D4] pb-3">
        <div>
          <p className="font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8F6D2E]">
            {meta.fig}
          </p>
          <h4 className="font-display text-xl font-semibold text-[#0F1F3A]">{meta.title}</h4>
        </div>
        <span className="font-sans text-[11px] text-[#5B6678]">Original Editorial Vector Guide</span>
      </div>

      <div className="w-full overflow-x-auto">
        {id === 'canine-anatomy' && <CanineAnatomySvg />}
        {id === 'body-language' && <BodyLanguageSvg />}
        {id === 'puppy-timeline' && <PuppyTimelineSvg />}
        {id === 'training-ladder' && <TrainingLadderSvg />}
        {id === 'vaccination-schedule' && <VaccinationSvg />}
        {id === 'bcs-nutrition-chart' && <BcsNutritionSvg />}
        {id === 'coat-grooming-matrix' && <CoatMatrixSvg />}
        {id === 'breed-comparison-chart' && <BreedComparisonSvg />}
        {id === 'emergency-triage' && <EmergencyTriageSvg />}
        {id === 'business-unit-economics' && <BusinessEconomicsSvg />}
      </div>

      <figcaption className="mt-3 font-serif text-xs italic leading-relaxed text-[#5B6678]">
        {meta.caption}
      </figcaption>
    </figure>
  );
}

function CanineAnatomySvg() {
  return (
    <svg viewBox="0 0 720 260" className="h-auto w-full max-w-[720px] mx-auto" role="img" aria-label="Simplified canine structural diagram showing safe harness zone, vital points, spine, and paws">
      <rect x="0" y="0" width="720" height="260" fill="#FFFFFF" rx="4" />
      {/* Ground line */}
      <line x1="60" y1="224" x2="660" y2="224" stroke="#DDD1B8" strokeWidth="1.5" />
      {/* Stylized minimalist canine silhouette */}
      <path
        d="M210,120 C210,92 225,70 250,62 C258,52 272,44 282,54 C290,56 300,60 308,68 C295,78 286,88 284,104 C330,104 398,100 458,108 C482,110 500,118 514,104 C528,90 546,84 556,92 C540,106 525,118 506,132 C510,156 502,174 494,192 L500,222 L482,222 L474,174 C458,162 436,164 416,166 L360,164 C332,168 308,164 294,158 L286,222 L268,222 L270,162 C256,154 244,142 238,128 Z"
        fill="#EDE5D4"
        stroke="#0F1F3A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Y-front harness zone highlight */}
      <line x1="274" y1="104" x2="294" y2="156" stroke="#B48A3E" strokeWidth="4" strokeLinecap="round" />
      <line x1="308" y1="104" x2="314" y2="162" stroke="#B48A3E" strokeWidth="4" strokeLinecap="round" />
      {/* Callout markers */}
      <circle cx="246" cy="70" r="5" fill="#0F1F3A" />
      <line x1="246" y1="70" x2="175" y2="45" stroke="#0F1F3A" strokeWidth="1" />
      <text x="20" y="42" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="600" fill="#0F1F3A">1. Gums &amp; CRT (&lt;2s)</text>
      <text x="20" y="57" fontSize="10" fontFamily="DM Sans, sans-serif" fill="#5B6678">Check pink moist mucosa</text>

      <circle cx="280" cy="54" r="5" fill="#B48A3E" />
      <line x1="280" y1="54" x2="330" y2="30" stroke="#B48A3E" strokeWidth="1" />
      <text x="336" y="34" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="600" fill="#0F1F3A">2. L-Shaped Ear Canal</text>

      <circle cx="290" cy="130" r="5" fill="#B48A3E" />
      <line x1="290" y1="130" x2="195" y2="136" stroke="#B48A3E" strokeWidth="1" />
      <text x="20" y="132" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="600" fill="#0F1F3A">3. Safe Y-Harness Zone</text>
      <text x="20" y="147" fontSize="10" fontFamily="DM Sans, sans-serif" fill="#5B6678">Keeps trachea pressure-free</text>

      <circle cx="385" cy="112" r="5" fill="#0F1F3A" />
      <line x1="385" y1="112" x2="430" y2="58" stroke="#0F1F3A" strokeWidth="1" />
      <text x="436" y="60" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="600" fill="#0F1F3A">4. Ribcage &amp; Waist (BCS)</text>
      <text x="436" y="75" fontSize="10" fontFamily="DM Sans, sans-serif" fill="#5B6678">Target easy light rib feel</text>

      <circle cx="484" cy="138" r="5" fill="#0F1F3A" />
      <line x1="484" y1="138" x2="555" y2="152" stroke="#0F1F3A" strokeWidth="1" />
      <text x="560" y="149" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="600" fill="#0F1F3A">5. Hip &amp; Spine Zone</text>
      <text x="560" y="164" fontSize="10" fontFamily="DM Sans, sans-serif" fill="#5B6678">Monitor stiffness early</text>

      <circle cx="277" cy="218" r="5" fill="#B48A3E" />
      <line x1="277" y1="218" x2="180" y2="204" stroke="#B48A3E" strokeWidth="1" />
      <text x="20" y="201" fontSize="12" fontFamily="DM Sans, sans-serif" fontWeight="600" fill="#0F1F3A">6. Pads, Webs &amp; Dewclaws</text>
      <text x="20" y="216" fontSize="10" fontFamily="DM Sans, sans-serif" fill="#5B6678">Tick check &amp; dry post-walk</text>
    </svg>
  );
}

function BodyLanguageSvg() {
  const states = [
    { label: 'Relaxed & Safe', color: '#1F5C44', ears: 'Soft neutral', mouth: 'Slightly parted', tail: 'Loose low sweep', action: 'Invite gentle choice' },
    { label: 'Appeasing / Mild Stress', color: '#8F6D2E', ears: 'Slightly back', mouth: 'Lip lick / yawn', tail: 'Lowered slow wag', action: 'Add polite space' },
    { label: 'High Arousal / Alert', color: '#182D50', ears: 'Forward rigid', mouth: 'Tight closed', tail: 'High stiff flag', action: 'Redirect calmly away' },
    { label: 'Fearful / Defensive', color: '#8E2F2F', ears: 'Pinned flat', mouth: 'Tense / lip lift', tail: 'Tucked under belly', action: 'Back off; zero hugs' },
  ];
  return (
    <svg viewBox="0 0 720 190" className="h-auto w-full max-w-[720px] mx-auto" role="img" aria-label="Four-column canine body language spectrum chart">
      <rect width="720" height="190" fill="#FFFFFF" rx="4" />
      {states.map((s, idx) => {
        const x = 16 + idx * 174;
        return (
          <g key={s.label}>
            <rect x={x} y="16" width="164" height="158" fill="#FDFBF7" stroke="#DDD1B8" strokeWidth="1" rx="3" />
            <rect x={x} y="16" width="164" height="30" fill={s.color} rx="2" />
            <text x={x + 82} y="35" textAnchor="middle" fontSize="11" fontWeight="600" fontFamily="DM Sans, sans-serif" fill="#FFFFFF">
              {s.label}
            </text>
            <text x={x + 12} y="68" fontSize="10" fontFamily="DM Sans, sans-serif" fontWeight="600" fill="#5B6678">EARS</text>
            <text x={x + 12} y="82" fontSize="11" fontFamily="Source Serif 4, serif" fill="#1C2331">{s.ears}</text>
            <text x={x + 12} y="102" fontSize="10" fontFamily="DM Sans, sans-serif" fontWeight="600" fill="#5B6678">MOUTH</text>
            <text x={x + 12} y="116" fontSize="11" fontFamily="Source Serif 4, serif" fill="#1C2331">{s.mouth}</text>
            <text x={x + 12} y="136" fontSize="10" fontFamily="DM Sans, sans-serif" fontWeight="600" fill="#5B6678">TAIL &amp; POSTURE</text>
            <text x={x + 12} y="150" fontSize="11" fontFamily="Source Serif 4, serif" fill="#1C2331">{s.tail}</text>
            <text x={x + 12} y="166" fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif" fill={s.color}>→ {s.action}</text>
          </g>
        );
      })}
    </svg>
  );
}

function PuppyTimelineSvg() {
  const bands = [
    { label: 'Neonatal', x: 60, w: 60, y: 42, fill: '#EDE5D4', text: '0–3 wks' },
    { label: 'Primary Socialization Window', x: 118, w: 156, y: 42, fill: '#0F1F3A', text: '3–14 wks', light: true },
    { label: 'Core Vaccine Series', x: 155, w: 145, y: 84, fill: '#B48A3E', text: '6–16+ wks', light: true },
    { label: 'Fear Period 1', x: 185, w: 72, y: 126, fill: '#DDD1B8', text: '8–11 wks' },
    { label: 'Adult Teething', x: 280, w: 115, y: 84, fill: '#233E68', text: '4–6 mos', light: true },
    { label: 'Adolescence & Fear Period 2', x: 350, w: 230, y: 42, fill: '#182D50', text: '6–18+ mos', light: true },
    { label: 'Skeletal Maturity (Size Dependent)', x: 460, w: 205, y: 126, fill: '#EDE5D4', text: '12–24 mos' },
  ];
  return (
    <svg viewBox="0 0 720 200" className="h-auto w-full max-w-[720px] mx-auto" role="img" aria-label="Puppy development timeline from birth through 24 months">
      <rect width="720" height="200" fill="#FFFFFF" rx="4" />
      <line x1="60" y1="168" x2="670" y2="168" stroke="#0F1F3A" strokeWidth="1.5" />
      {['Birth', '2 mo', '4 mo', '6 mo', '12 mo', '18 mo', '24 mo'].map((tick, i) => (
        <g key={tick}>
          <line x1={60 + i * 100} y1="164" x2={60 + i * 100} y2="173" stroke="#0F1F3A" strokeWidth="1.2" />
          <text x={60 + i * 100} y="187" textAnchor="middle" fontSize="10" fontFamily="DM Sans, sans-serif" fill="#5B6678">{tick}</text>
        </g>
      ))}
      {bands.map((b) => (
        <g key={b.label}>
          <rect x={b.x} y={b.y} width={b.w} height="30" rx="3" fill={b.fill} />
          <text x={b.x + b.w / 2} y={b.y + 13} textAnchor="middle" fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif" fill={b.light ? '#FFFFFF' : '#0F1F3A'}>
            {b.label}
          </text>
          <text x={b.x + b.w / 2} y={b.y + 24} textAnchor="middle" fontSize="8.5" fontFamily="DM Sans, sans-serif" fill={b.light ? '#E6D3A8' : '#5B6678'}>
            {b.text}
          </text>
        </g>
      ))}
    </svg>
  );
}

function TrainingLadderSvg() {
  const rungs = [
    { step: '01', name: 'Quiet Acquisition', desc: 'Lure or capture in boring room · Pay 100%', x: 24, y: 128, w: 126 },
    { step: '02', name: 'Mark & Name', desc: 'Word → Signal → Action → “Yes!” → Treat', x: 162, y: 102, w: 126 },
    { step: '03', name: 'Fade Lures', desc: 'Empty open palm · Pay from belt pouch', x: 300, y: 76, w: 126 },
    { step: '04', name: 'Proof One D', desc: 'Distance OR Duration OR Distraction', x: 438, y: 50, w: 126 },
    { step: '05', name: 'Real-World Habit', desc: 'Variable jackpots + everyday life rewards', x: 576, y: 24, w: 126 },
  ];
  return (
    <svg viewBox="0 0 720 190" className="h-auto w-full max-w-[720px] mx-auto" role="img" aria-label="Five-stage positive reinforcement progression ladder">
      <rect width="720" height="190" fill="#FFFFFF" rx="4" />
      {rungs.map((r, i) => (
        <g key={r.step}>
          <rect x={r.x} y={r.y} width={r.w} height={166 - r.y} fill={i === 4 ? '#0F1F3A' : i >= 2 ? '#182D50' : '#EDE5D4'} rx="3" />
          <text x={r.x + 12} y={r.y + 20} fontSize="11" fontWeight="700" fontFamily="DM Sans, sans-serif" fill={i >= 2 ? '#C9A35B' : '#8F6D2E'}>{r.step}</text>
          <text x={r.x + 12} y={r.y + 37} fontSize="11.5" fontWeight="600" fontFamily="Cormorant Garamond, serif" fill={i >= 2 ? '#FFFFFF' : '#0F1F3A'}>{r.name}</text>
          <text x={r.x + 12} y={r.y + 54} fontSize="8.8" fontFamily="DM Sans, sans-serif" fill={i >= 2 ? '#DDD1B8' : '#354052'}>{r.desc.split('·')[0]}</text>
          {r.desc.includes('·') && (
            <text x={r.x + 12} y={r.y + 66} fontSize="8.8" fontFamily="DM Sans, sans-serif" fill={i >= 2 ? '#DDD1B8' : '#354052'}>{r.desc.split('·')[1].trim()}</text>
          )}
        </g>
      ))}
    </svg>
  );
}

function VaccinationSvg() {
  const milestones = [
    { age: '6–8 wks', core: 'DHPP #1', opt: 'Vet risk review' },
    { age: '10–12 wks', core: 'DHPP #2', opt: 'Lepto / Bordetella' },
    { age: '14–16+ wks', core: 'DHPP #3 + Rabies', opt: 'Regional booster' },
    { age: '6–12 mos', core: 'Adult Booster', opt: 'Annual non-core' },
    { age: 'Adult Life', core: '1–3 yr Core / Law', opt: 'Yearly lifestyle check' },
  ];
  return (
    <svg viewBox="0 0 720 150" className="h-auto w-full max-w-[720px] mx-auto" role="img" aria-label="WSAVA canine vaccination roadmap">
      <rect width="720" height="150" fill="#FFFFFF" rx="4" />
      <line x1="70" y1="66" x2="650" y2="66" stroke="#B48A3E" strokeWidth="2.5" />
      {milestones.map((m, i) => {
        const cx = 80 + i * 140;
        return (
          <g key={m.age}>
            <circle cx={cx} cy="66" r="10" fill="#0F1F3A" stroke="#FFFFFF" strokeWidth="2" />
            <text x={cx} y="44" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="DM Sans, sans-serif" fill="#8F6D2E">{m.age}</text>
            <text x={cx} y="96" textAnchor="middle" fontSize="11" fontWeight="600" fontFamily="DM Sans, sans-serif" fill="#0F1F3A">{m.core}</text>
            <text x={cx} y="114" textAnchor="middle" fontSize="9.5" fontFamily="DM Sans, sans-serif" fill="#5B6678">{m.opt}</text>
          </g>
        );
      })}
    </svg>
  );
}

function BcsNutritionSvg() {
  return (
    <svg viewBox="0 0 720 165" className="h-auto w-full max-w-[720px] mx-auto" role="img" aria-label="Body condition score scale and 90-10 daily calorie split">
      <rect width="720" height="165" fill="#FFFFFF" rx="4" />
      {/* BCS 1-9 Strip */}
      <text x="20" y="28" fontSize="11" fontWeight="600" fontFamily="DM Sans, sans-serif" fill="#0F1F3A">WSAVA Body Condition Score (1–9 Scale)</text>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n, i) => {
        const isIdeal = n === 4 || n === 5;
        const fill = isIdeal ? '#1F5C44' : n <= 3 ? '#DDD1B8' : n <= 7 ? '#C9A35B' : '#8E2F2F';
        return (
          <g key={n}>
            <rect x={20 + i * 76} y="40" width="70" height="32" rx="3" fill={fill} />
            <text x={55 + i * 76} y="60" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="DM Sans, sans-serif" fill={isIdeal || n >= 8 ? '#FFFFFF' : '#0F1F3A'}>
              {n}
            </text>
          </g>
        );
      })}
      <text x="20" y="88" fontSize="9.5" fontFamily="DM Sans, sans-serif" fill="#5B6678">Too Thin (ribs visibly sharp)</text>
      <text x="324" y="88" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="DM Sans, sans-serif" fill="#1F5C44">Ideal Lean (4–5): Easy rib feel + crisp waist</text>
      <text x="700" y="88" textAnchor="end" fontSize="9.5" fontFamily="DM Sans, sans-serif" fill="#8E2F2F">Obese (no waist; fat pads)</text>

      {/* 90/10 Bar */}
      <text x="20" y="118" fontSize="11" fontWeight="600" fontFamily="DM Sans, sans-serif" fill="#0F1F3A">Daily Calorie Budget Split</text>
      <rect x="20" y="128" width="612" height="22" rx="3" fill="#0F1F3A" />
      <rect x="632" y="128" width="68" height="22" rx="3" fill="#B48A3E" />
      <text x="326" y="143" textAnchor="middle" fontSize="10.5" fontWeight="600" fontFamily="DM Sans, sans-serif" fill="#FFFFFF">
        90% Complete &amp; Balanced Base Diet
      </text>
      <text x="666" y="143" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="DM Sans, sans-serif" fill="#FFFFFF">
        ≤10%
      </text>
    </svg>
  );
}

function CoatMatrixSvg() {
  const coats = [
    { name: 'Smooth / Short', tool: 'Rubber curry glove', freq: '1–2× / wk', pct: 25 },
    { name: 'Double Coat', tool: 'Slicker + steel comb', freq: '3× / wk (daily shed)', pct: 65 },
    { name: 'Curly / Wool', tool: 'Long-pin slicker + comb', freq: 'Every 1–2 days', pct: 92 },
    { name: 'Long / Silky', tool: 'Pin brush + detangler', freq: 'Daily gentle comb', pct: 85 },
  ];
  return (
    <svg viewBox="0 0 720 165" className="h-auto w-full max-w-[720px] mx-auto" role="img" aria-label="Coat maintenance intensity across four coat architectures">
      <rect width="720" height="165" fill="#FFFFFF" rx="4" />
      {coats.map((c, i) => {
        const y = 26 + i * 33;
        return (
          <g key={c.name}>
            <text x="18" y={y + 14} fontSize="11" fontWeight="600" fontFamily="DM Sans, sans-serif" fill="#0F1F3A">{c.name}</text>
            <rect x="150" y={y + 2} width="320" height="16" rx="2" fill="#EDE5D4" />
            <rect x="150" y={y + 2} width={3.2 * c.pct} height="16" rx="2" fill={i % 2 === 0 ? '#0F1F3A' : '#B48A3E'} />
            <text x="485" y={y + 14} fontSize="10" fontFamily="DM Sans, sans-serif" fill="#354052">{c.tool}</text>
            <text x="698" y={y + 14} textAnchor="end" fontSize="10" fontWeight="600" fontFamily="DM Sans, sans-serif" fill="#8F6D2E">{c.freq}</text>
          </g>
        );
      })}
    </svg>
  );
}

function BreedComparisonSvg() {
  const sample = [
    BREED_PROFILES.find((b) => b.id === 'indian-pariah-dog')!,
    BREED_PROFILES.find((b) => b.id === 'mudhol-hound')!,
    BREED_PROFILES.find((b) => b.id === 'labrador-retriever')!,
    BREED_PROFILES.find((b) => b.id === 'beagle')!,
    BREED_PROFILES.find((b) => b.id === 'pug')!,
    BREED_PROFILES.find((b) => b.id === 'siberian-husky')!,
    BREED_PROFILES.find((b) => b.id === 'great-dane')!,
    BREED_PROFILES.find((b) => b.id === 'poodle')!,
  ];

  return (
    <svg viewBox="0 0 720 225" className="h-auto w-full max-w-[720px] mx-auto" role="img" aria-label="Comparison bar chart showing daily exercise minutes and average lifespan across eight representative breeds">
      <rect width="720" height="225" fill="#FFFFFF" rx="4" />
      <text x="20" y="22" fontSize="10.5" fontWeight="600" fontFamily="DM Sans, sans-serif" fill="#0F1F3A">Exercise (mins/day)</text>
      <rect x="135" y="13" width="12" height="10" fill="#0F1F3A" rx="2" />
      <text x="165" y="22" fontSize="10.5" fontWeight="600" fontFamily="DM Sans, sans-serif" fill="#8F6D2E">Avg Lifespan (years)</text>
      <rect x="285" y="13" width="12" height="10" fill="#B48A3E" rx="2" />
      {sample.map((b, i) => {
        const y = 38 + i * 23;
        return (
          <g key={b.id}>
            <text x="16" y={y + 12} fontSize="10" fontWeight="500" fontFamily="DM Sans, sans-serif" fill="#1C2331">
              {b.name.split(' (')[0]}
            </text>
            <rect x="175" y={y + 2} width={b.exerciseMinutesPerDay * 2.2} height="9" rx="1.5" fill="#0F1F3A" />
            <text x={180 + b.exerciseMinutesPerDay * 2.2} y={y + 10} fontSize="8.5" fontFamily="DM Sans, sans-serif" fill="#0F1F3A">{b.exerciseMinutesPerDay}m</text>
            <rect x="465" y={y + 2} width={b.avgLifespan * 13} height="9" rx="1.5" fill="#B48A3E" />
            <text x={470 + b.avgLifespan * 13} y={y + 10} fontSize="8.5" fontFamily="DM Sans, sans-serif" fill="#8F6D2E">{b.avgLifespan}y</text>
          </g>
        );
      })}
    </svg>
  );
}

function EmergencyTriageSvg() {
  const tiers = [
    { level: 'RED — GO NOW', bg: '#8E2F2F', items: 'Collapse · Pale/blue gums · Bloated hard belly · Gasping · Toxin eaten · Seizure >2 min' },
    { level: 'AMBER — SAME DAY', bg: '#8F6D2E', items: 'Squinting eye · Repeated vomiting · Bloody stool · Straining to pee · Sudden severe limp' },
    { level: 'NAVY — ROUTINE VET', bg: '#0F1F3A', items: 'Mild ear odor · Slight weight drift · Gradual stiffness · New small calm lump · Vaccine due' },
  ];
  return (
    <svg viewBox="0 0 720 140" className="h-auto w-full max-w-[720px] mx-auto" role="img" aria-label="Three-tier emergency veterinary triage flowchart">
      <rect width="720" height="140" fill="#FFFFFF" rx="4" />
      {tiers.map((t, i) => {
        const y = 14 + i * 40;
        return (
          <g key={t.level}>
            <rect x="16" y={y} width="175" height="32" rx="3" fill={t.bg} />
            <text x="103" y={y + 20} textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="DM Sans, sans-serif" fill="#FFFFFF">{t.level}</text>
            <rect x="199" y={y} width="505" height="32" rx="3" fill="#FDFBF7" stroke="#DDD1B8" />
            <text x="214" y={y + 20} fontSize="10.5" fontFamily="Source Serif 4, serif" fill="#1C2331">{t.items}</text>
          </g>
        );
      })}
    </svg>
  );
}

function BusinessEconomicsSvg() {
  const slices = [
    { label: 'Direct Delivery & Staff', pct: 30, color: '#0F1F3A' },
    { label: 'Fixed Rent / Ops / Ins.', pct: 22, color: '#233E68' },
    { label: 'Marketing & Growth', pct: 10, color: '#8F6D2E' },
    { label: 'Tax & Reserve Buffer', pct: 18, color: '#C9A35B' },
    { label: 'Net Sustainable Profit', pct: 20, color: '#1F5C44' },
  ];
  let xCursor = 20;
  return (
    <svg viewBox="0 0 720 135" className="h-auto w-full max-w-[720px] mx-auto" role="img" aria-label="Target pet business revenue allocation bar">
      <rect width="720" height="135" fill="#FFFFFF" rx="4" />
      <text x="20" y="24" fontSize="11" fontWeight="600" fontFamily="DM Sans, sans-serif" fill="#0F1F3A">Illustrative Healthy Service Allocation (100% Revenue)</text>
      {slices.map((s) => {
        const w = (680 * s.pct) / 100;
        const curX = xCursor;
        xCursor += w;
        return (
          <g key={s.label}>
            <rect x={curX} y="38" width={w} height="34" fill={s.color} stroke="#FFFFFF" strokeWidth="1" />
            <text x={curX + w / 2} y="59" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="DM Sans, sans-serif" fill="#FFFFFF">
              {s.pct}%
            </text>
          </g>
        );
      })}
      {slices.map((s, idx) => (
        <g key={s.label + '-leg'} transform={`translate(${20 + (idx % 3) * 230}, ${94 + Math.floor(idx / 3) * 22})`}>
          <rect x="0" y="-9" width="10" height="10" rx="2" fill={s.color} />
          <text x="16" y="0" fontSize="10" fontFamily="DM Sans, sans-serif" fill="#354052">{s.label}</text>
        </g>
      ))}
    </svg>
  );
}
