import { BookPart } from '../types';

export const PART_4_NUTRITION: BookPart = {
  id: 4,
  numeral: 'IV',
  title: 'Dog Nutrition and Diet',
  shortTitle: 'Nutrition & Diet',
  subtitle: 'Evidence-based feeding, macronutrients, life-stage formulas, honest raw/homemade science, weight control, and sample weekly plans',
  epigraph: 'Nutrition is not a trend or ideology—it is applied biochemistry measured in lean muscle, bright coats, and healthy years.',
  epigraphSource: 'WSAVA-Informed Nutrition Principle',
  overview:
    'Part IV cuts cleanly through pet-food marketing hype using international veterinary nutrition guidelines (WSAVA, AAHA, Tufts Petfoodology, AVMA). You will learn exact macronutrient roles, how to calculate calorie targets, life-stage needs from growth through senior care, clear scientific cautions around unformulated homemade and raw diets, healthy treats, obesity reversal, allergies, toxic foods, and illustrative weekly feeding plans.',
  coverImageId: 'nutrition',
  diagramId: 'bcs-nutrition-chart',
  chapters: [
    {
      id: 'ch-4-1',
      partId: 4,
      chapterNumber: '4.1',
      globalIndex: 43,
      title: 'Understanding Dog Nutrition',
      subtitle: 'Complete and balanced standards, nutrient requirements, and avoiding fad traps',
      pageCount: 2,
      imageId: 'nutrition',
      diagramId: 'bcs-nutrition-chart',
      learningObjectives: [
        'Explain the critical difference between ingredients and bioavailable nutrients.',
        'Interpret WSAVA selection questions when comparing food manufacturers.',
        'Match meal calories accurately to ideal target body weight—not bag marketing charts.',
      ],
      sections: [
        {
          heading: 'Dogs Require Nutrients, Not Buzzword Ingredients',
          paragraphs: [
            'Marketing labels love selling romance (“wild-caught,” “ancestral,” “grain-free”), yet canine physiology cares strictly about bioavailable nutrients: essential amino acids, fatty acids, vitamins, minerals, water, and appropriate digestible energy. Grains like oats, rice, and barley are actually highly digestible energy and fiber sources tolerated easily by most healthy dogs; true grain allergies remain rare compared to common animal protein sensitivities.',
            'Evaluate diets strictly on objective World Small Animal Veterinary Association (WSAVA) benchmarks: does the brand employ a qualified veterinary nutritionist, perform real feeding trials or peer-reviewed nutrient analysis, maintain strict quality control, and disclose calorie density (kcal per cup/kg)?',
          ],
        },
      ],
      stepsTitle: 'Four-Step Nutrition Reality Check',
      steps: [
        'Look for a clear nutritional adequacy statement (e.g., AAFCO / FEDIAF complete & balanced for the correct life stage).',
        'Calculate Resting Energy Requirement using RER = 70 × (ideal weight in kg)^0.75 (use the interactive calculator in Tools!).',
        'Weigh kibble portions using a digital kitchen gram scale—scoops frequently over-pour by 20–30%.',
        'Evaluate body condition every 30 days rather than rigidly trusting package back-panel guesses.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'The Over-Generous Coffee Mug',
        narrative:
          'A loving family fed “just two mugs” of kibble daily and wondered why their Beagle steadily gained 4 kg. Weighing one mug on a kitchen scale revealed 190 g instead of the intended 120 g—delivering 450 invisible extra calories every day!',
        outcome: 'Switching to a $10 gram scale restored healthy waist lines cleanly.',
      },
      expertTips: [
        'Always verify whether a food states “for all life stages” (essentially puppy-level density) versus “adult maintenance.”',
      ],
      commonMistakes: [
        'Choosing diets purely from the first three ingredient names while ignoring manufacturer quality testing.',
      ],
      safetyPrecautions: [
        'Discuss boutique exotic-ingredient/legume-heavy grain-free formulas openly with your veterinarian due to ongoing research into diet-associated dilated cardiomyopathy (DCM).',
      ],
      quickSummary:
        'Great feeding measures real bioavailable nutrients, relies on veterinary-tested complete diets, uses kitchen gram scales, and adjusts portions to lean body condition.',
      exercise: {
        title: 'Kitchen Scale Calibration',
        prompt: 'Scoop your dog’s normal meal into a bowl, then weigh it in grams and compare against the manufacturer’s kcal-per-kg figure.',
        checkpoints: ['Read adequacy statement', 'Weighed meal in grams', 'Tested interactive RER calculator'],
      },
      referenceIds: ['wsava-nutrition', 'tufts-nutrition'],
      indexTerms: ['Nutrition', 'WSAVA', 'RER', 'Gram scale', 'AAFCO', 'FEDIAF'],
    },
    {
      id: 'ch-4-2',
      partId: 4,
      chapterNumber: '4.2',
      globalIndex: 44,
      title: 'Protein, Fat, Carbohydrates, Vitamins and Minerals',
      subtitle: 'Six essential nutrient classes powering immunity, joints, coats, and energy',
      pageCount: 2,
      learningObjectives: [
        'Summarize core roles of protein, essential fatty acids, digestible carbs/fiber, vitamins, minerals, and water.',
        'Explain why calcium-to-phosphorus ratios matter critically during skeletal growth.',
        'Avoid unprescribed mega-dose vitamin supplements that trigger toxicity.',
      ],
      sections: [
        {
          heading: 'Synergy Across All Six Nutrient Classes',
          paragraphs: [
            'Dogs are adaptable omnivores (unlike obligate carnivore cats), capable of thriving on properly balanced diets blending animal and digestible plant nutrients. Each nutrient class performs an irreplaceable physiological job—and excess of one mineral (such as calcium in growing giant puppies) can actively harm skeletal development.',
          ],
          table: {
            caption: 'Table 4.1 — The Six Essential Canine Nutrient Classes',
            headers: ['Nutrient Class', 'Core Biological Role', 'Quality Dietary Sources'],
            rows: [
              ['Protein (Amino Acids)', 'Muscle repair, enzymes, immune antibodies, coat keratin', 'Chicken, turkey, fish, eggs, beef, soy/pulses (balanced)'],
              ['Fats (Essential Fatty Acids)', 'Concentrated energy, brain health, anti-inflammatory skin barrier', 'Salmon/fish oil (EPA/DHA), poultry fat, flax'],
              ['Carbohydrates & Fiber', 'Clean glucose energy, steady microbiome fermentation, firm stool', 'Rice, oats, barley, sweet potato, pumpkin, beet pulp'],
              ['Vitamins (A, D, E, K, B-complex)', 'Vision, bone mineralization, antioxidants, metabolism', 'Balanced premixes, leafy veggies, organ meats (measured)'],
              ['Minerals (Ca, P, Zn, Fe, etc.)', 'Skeleton strength, oxygen transport, nerve signaling', 'Scientifically balanced mineral blends (Ca:P ~1.1–1.4:1)'],
              ['Water', 'Temperature regulation, circulation, kidney flushing', 'Unlimited fresh clean water refreshed daily'],
            ],
          },
        },
      ],
      stepsTitle: 'Keeping Micronutrients Safe and Balanced',
      steps: [
        'Treat complete formulated commercial diets as self-sufficient—no random extra calcium or multivitamin scoops needed.',
        'Ask your veterinarian before adding fish oil EPA/DHA so total fat calories stay controlled.',
        'Monitor coat sheen, steady energy, and firm stools over 6–8 weeks as practical nutrition markers.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Why Extra Calcium Hurt a Growing Dane',
        narrative:
          'Well-meaning owners sprinkled calcium powder over commercial large-breed puppy kibble expecting stronger bones. Bloodwork and radiographs revealed abnormal uneven growth plates; stopping the extra calcium restored healthy balanced skeletal remodeling.',
        outcome: 'Balanced complete food already supplies exact safe mineral ratios.',
      },
      expertTips: [
        'Omega-3 fatty acids (EPA and DHA from marine fish oil) are among the best-studied targeted supplements for skin and joint comfort—ask your vet for exact mg/kg dosing.',
      ],
      commonMistakes: [
        'Believing “higher protein % automatically means healthier” for every senior or sedentary companion.',
      ],
      safetyPrecautions: [
        'Excess fat-soluble vitamins (A and D) accumulate in liver tissues and can reach toxic concentrations.',
      ],
      quickSummary:
        'Balanced nutrition honors all six essential nutrient classes in safe ratios—particularly protecting calcium-phosphorus balance during rapid growth.',
      exercise: {
        title: 'Ingredient-to-Nutrient Match',
        prompt: 'Check the guaranteed analysis panel on your dog’s food bag today and record crude protein %, crude fat %, fiber %, and moisture %.',
        checkpoints: ['Recorded guaranteed analysis', 'Confirmed no random calcium powders added', 'Water bowl freshness checked'],
      },
      referenceIds: ['wsava-nutrition', 'merck-vet'],
      indexTerms: ['Protein', 'Fat', 'Carbohydrates', 'Omega-3', 'Calcium-phosphorus ratio', 'Vitamins'],
    },
    {
      id: 'ch-4-3',
      partId: 4,
      chapterNumber: '4.3',
      globalIndex: 45,
      title: 'Puppy Nutrition',
      subtitle: 'Fueling rapid brain, muscle, and safe large-breed skeletal development',
      pageCount: 2,
      learningObjectives: [
        'Feed age-appropriate complete puppy growth formulas with proper meal frequency.',
        'Distinguish giant/large-breed growth formulas engineered to prevent rapid skeletal overgrowth.',
        'Time transition smoothly to adult maintenance formulas near skeletal maturity.',
      ],
      sections: [
        {
          heading: 'Steady Growth Beats Chubby Rapid Growth',
          paragraphs: [
            'Growing puppies require roughly double to triple the calories per kilogram of resting adults—plus elevated DHA for retina and brain development and tightly balanced calcium. For large and giant breed puppies (expected adult weight >25 kg), ALWAYS select a specifically labeled Large-Breed Puppy growth formula. Excess calories and excess calcium push bones to elongate faster than cartilage can strengthen, increasing hip and elbow dysplasia risks dramatically.',
            'Split daily totals across 3–4 calm measured meals under 4–6 months of age (stabilizing fragile blood sugar in toy breeds!) before shifting smoothly to 2 balanced meals daily.',
          ],
        },
      ],
      stepsTitle: 'Smart Puppy Meal Progression',
      steps: [
        '8–12 weeks: 3–4 measured meals/day; soak kibble briefly in warm water if tiny teeth struggle.',
        '4–6 months: 3 meals/day; adjust grams strictly every 2 weeks as healthy ribs stay easily felt.',
        '6–12+ months: 2 meals/day; transition to adult formula near ~9–12 mo (small/med) or 14–18 mo (large/giant).',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Protecting a Labrador’s Future Hips',
        narrative:
          'Using a dedicated large-breed puppy formula and holding a crisp lean BCS of 4.5–5/9 allowed steady muscular growth without puffy belly fat—setting the pup up for effortless adult joint agility.',
        outcome: 'Slow steady puppyhood builds lifelong orthopedic resilience.',
      },
      expertTips: [
        'You should feel individual ribs effortlessly under a thin cushion like the back of your own closed hand—never plump roll layers.',
      ],
      commonMistakes: [
        'Free-feeding an endless bowl all day—leads quickly to overeating, obesity, and messy potty scheduling.',
      ],
      safetyPrecautions: [
        'Very tiny toy-breed puppies risk life-threatening hypoglycemia if they skip meals for long hours; contact your vet promptly if appetite drops.',
      ],
      quickSummary:
        'Targeted growth formulas—especially large-breed recipes—fed on measured multi-meal schedules build strong brains, balanced skeletons, and predictable potty rhythms.',
      exercise: {
        title: 'Two-Week Growth Curve Check',
        prompt: 'Record puppy weight in kg and rib-feel BCS check every 14 days inside Part 12’s Feeding Tracker.',
        checkpoints: ['Confirmed correct growth formula', 'Measured 3–4 daily meals', 'Planned transition age with vet'],
      },
      referenceIds: ['wsava-nutrition', 'aaha-lifestyle'],
      indexTerms: ['Puppy nutrition', 'Large-breed growth', 'DHA', 'Hypoglycemia'],
    },
    {
      id: 'ch-4-4',
      partId: 4,
      chapterNumber: '4.4',
      globalIndex: 46,
      title: 'Adult Dog Nutrition',
      subtitle: 'Maintaining lean muscle, stable energy, and realistic calorie budgets',
      pageCount: 2,
      learningObjectives: [
        'Adjust daily calories thoughtfully after spay/neuter surgery or lifestyle changes.',
        'Evaluate Body Condition Score (BCS 1–9) and Muscle Condition Score cleanly.',
        'Divide meals safely into two balanced daily feedings.',
      ],
      sections: [
        {
          heading: 'Matching Fuel to Real Output',
          paragraphs: [
            'Spaying or neutering typically reduces resting metabolic energy demand by roughly 20–30%, making gradual portion adjustment essential during the months following surgery. Similarly, an active working sled dog running 15 km daily demands dramatically higher energy density than an apartment companion enjoying two calm 30-minute strolls.',
            'Splitting adult intake across two equal meals (morning and evening) moderates hunger, steadies blood sugar, lowers bile-vomiting skips overnight, and reduces rapid gastric stretching in large breeds.',
          ],
        },
      ],
      stepsTitle: 'Monthly Adult Portion Fine-Tuning',
      steps: [
        'Run your fingertips lightly across ribs: easy feel without heavy pressing = ideal (BCS 4–5/9).',
        'View straight from above: crisp gentle hourglass waist behind ribs.',
        'If waist softens, cut total daily treats first, then trim base meal grams by ~10% and re-check in 30 days.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Post-Neuter Balance',
        narrative:
          'Three months after neutering, a young Golden Retriever crept up from 28 kg to 31 kg on identical pre-surgery scoops. Shifting to a slightly lower-kcal adult formula and trimming 15% of daily grams restored his athletic 28 kg contour effortlessly.',
        outcome: 'Proactive post-surgery adjustment stopped weight creep before it hardened.',
      },
      expertTips: [
        'Account for EVERYTHING entering the mouth: dental chews, peanut butter Kongs, cheese pills, and table crusts add up astonishingly fast.',
      ],
      commonMistakes: [
        'Forgetting to reduce kibble on days heavy training treats or rich stuffed chews are used.',
      ],
      safetyPrecautions: [
        'Seek veterinary review for unexplained sudden adult weight loss despite a strong appetite (rule out parasites, diabetes, or malabsorption).',
      ],
      quickSummary:
        'Adult feeding thrives on two measured meals, awareness of post-neuter metabolic shifts, honest treat accounting, and monthly hands-on BCS checks.',
      exercise: {
        title: 'Hands-On BCS Audit',
        prompt: 'Score your dog 1–9 using the Body Condition diagram in this Part, verifying ribs, overhead waist, and side abdominal tuck.',
        checkpoints: ['Assessed ribs & waist', 'Counted daily treat calories', 'Set 30-day scale check'],
      },
      referenceIds: ['wsava-nutrition', 'kealy-obesity'],
      indexTerms: ['Adult nutrition', 'Spay/neuter metabolism', 'BCS', 'Portion control'],
    },
    {
      id: 'ch-4-5',
      partId: 4,
      chapterNumber: '4.5',
      globalIndex: 47,
      title: 'Senior Dog Nutrition',
      subtitle: 'Protecting lean muscle mass, renal comfort, and palatability in older dogs',
      pageCount: 2,
      learningObjectives: [
        'Explain why healthy seniors often need strong digestible protein rather than automatic restriction.',
        'Know when targeted veterinary therapeutic diets truly help kidney, heart, or cognitive conditions.',
        'Boost appetite safely when smell or dental sensitivity fades.',
      ],
      sections: [
        {
          heading: 'Myth-Busting Low-Protein Senior Advice',
          paragraphs: [
            'Older dogs gradually lose skeletal muscle mass (sarcopenia). Healthy seniors without diagnosed kidney disease generally benefit from generous, highly digestible quality protein—NOT blanket protein cuts—paired with modestly lower calories if activity drops, plus anti-inflammatory omega-3 fatty acids and antioxidants for cognitive sharpness.',
            'Only restrict phosphorus, sodium, or protein when actual diagnostic bloodwork/urinalysis justifies a veterinarian-prescribed therapeutic renal or cardiac formula.',
          ],
        },
      ],
      stepsTitle: 'Palatability Tricks for Picky Seniors',
      steps: [
        'Warm wet food or soaked kibble briefly with warm unsalted, onion-free bone broth or plain water to lift aroma.',
        'Offer smaller, calmer 2–3 daily meals in quiet non-slip spaces.',
        'Check teeth/gums promptly whenever an older dog approaches bowls eagerly then backs away.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Warming the Bowl Restored Joy',
        narrative:
          'A fourteen-year-old Beagle sniffed dry pellets and turned aside daily. Soaking kibble for ten minutes in warm water plus topping with one teaspoon of pure plain pumpkin made dinner aromatic and easy on tender gums, stabilizing healthy muscle weight.',
        outcome: 'Soft texture and warmth revived appetite effortlessly.',
      },
      expertTips: [
        'Track BOTH Body Condition Score (fat) and Muscle Condition Score (spine/hips) at every semiannual vet visit.',
      ],
      commonMistakes: [
        'Switching to restricted “kidney-friendly” diets prematurely without clinical diagnosis.',
      ],
      safetyPrecautions: [
        'Sudden picky eating paired with excess thirst or vomiting always requires a prompt veterinary blood chemistry check.',
      ],
      quickSummary:
        'Healthy seniors thrive on digestible muscle-preserving protein, moderated calories, marine omega-3 support, gentle textures, and diagnostic-guided adjustments only when organs demand it.',
      exercise: {
        title: 'Senior Hydration & Aroma Check',
        prompt: 'Place a second wide ceramic water bowl near your senior’s favorite nap corner today to support effortless hydration.',
        checkpoints: ['Second water station added', 'Muscle feel noted gently', 'Dental check date confirmed'],
      },
      referenceIds: ['wsava-nutrition', 'aaha-lifestyle'],
      indexTerms: ['Senior nutrition', 'Sarcopenia', 'Renal diet', 'Palatability'],
    },
    {
      id: 'ch-4-6',
      partId: 4,
      chapterNumber: '4.6',
      globalIndex: 48,
      title: 'Homemade Dog Food',
      subtitle: 'Responsible veterinary-nutritionist guidance, common micronutrient gaps, and safe toppers',
      pageCount: 2,
      learningObjectives: [
        'Understand why the vast majority of online homemade dog recipes fail nutritional completeness.',
        'Work safely with a board-certified veterinary nutritionist for long-term home-cooked diets.',
        'Use whole cooked foods responsibly as <10% toppers without unbalancing complete base diets.',
      ],
      sections: [
        {
          heading: 'Love in a Pot Still Requires Clinical Precision',
          paragraphs: [
            'IMPORTANT SCIENTIFIC NOTICE: Cooking plain boiled chicken, rice, carrots, and turmeric feels wonderfully wholesome—yet peer-reviewed evaluations cited by Tufts University Cummings School of Veterinary Medicine show that over 90% of generic blog and cookbook homemade recipes are critically deficient in one or more essential nutrients, especially calcium, vitamin D, vitamin E, zinc, iodine, iron, and essential fatty acids.',
            'Long-term home-cooked meals MUST NEVER be treated as nutritionally complete without an individualized recipe formulated by a board-certified veterinary nutritionist (e.g., DACVIM-Nutrition / ECVCN) including precise measured vitamin-mineral premix supplements—and never swap ingredients freely. If you enjoy cooking for your dog, keep plain cooked dog-safe whole foods strictly under 10% of daily calories as joyful toppers atop a complete balanced base diet.',
          ],
        },
      ],
      stepsTitle: 'Two Safe Ways to Include Fresh Whole Foods',
      steps: [
        'Option A (Topper Method): Feed 90% complete WSAVA-aligned base food + up to 10% plain cooked lean meat, steamed green beans, carrots, or blueberries (no salt, oil, onion, or garlic).',
        'Option B (Full Home-Cooked Plan): Commission a balanced recipe from a qualified veterinary nutritionist using exact gram scales and specified premix.',
        'Store cooked batches chilled ≤3 days or frozen tightly in labeled single-meal containers.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Fixing Hidden Calcium Deficiency',
        narrative:
          'A devoted Indian family cooked daily boneless chicken, rice, and pumpkin for eight months. Routine screening caught low calcium-to-phosphorus ratios and dull coat flaking. Consulting a veterinary nutritionist added exact measured supplement premixes and marine omega-3s, transforming coat luster and lab markers.',
        outcome: 'Science turned home cooking from risky love into truly complete nourishment.',
      },
      expertTips: [
        'Never replace salt, organ meats, or oil brands inside a formulated vet-nutritionist recipe without checking first.',
      ],
      commonMistakes: [
        'Assuming “variety across the week” automatically balances chronic calcium or vitamin D deficits.',
        'Adding Indian curry tadka containing onions, garlic, excess salt, or spicy chillies.',
      ],
      safetyPrecautions: [
        'Do NOT feed homemade unformulated diets to growing puppies, pregnant dogs, or medically fragile patients—deficiencies harm bones irreversibly.',
      ],
      quickSummary:
        'Homemade food is only nutritionally complete when formulated precisely by a qualified veterinary nutritionist with exact premix supplements. Otherwise, keep plain fresh ingredients strictly as ≤10% toppers.',
      exercise: {
        title: '10% Topper Rule Calculation',
        prompt: 'Using your dog’s daily kcal target from our Nutrition Calculator, write down exactly how many calories equal 10% so fresh toppers never unbalance dinner.',
        checkpoints: ['Read veterinary nutritionist caution', 'Kept spices/alliums strictly zero', 'Measured 10% topper cap'],
      },
      referenceIds: ['tufts-nutrition', 'wsava-nutrition'],
      indexTerms: ['Homemade food', 'Veterinary nutritionist', 'Micronutrient gaps', 'Toppers'],
    },
    {
      id: 'ch-4-7',
      partId: 4,
      chapterNumber: '4.7',
      globalIndex: 49,
      title: 'Commercial Dog Food',
      subtitle: 'Comparing kibble, wet cans, gently cooked, and therapeutic formulas objectively',
      pageCount: 2,
      learningObjectives: [
        'Compare practical strengths and trade-offs across dry kibble, canned wet, and fresh commercial lines.',
        'Store opened kibble safely to prevent fat rancidity and storage mites.',
        'Read caloric density (kcal/100 g) and batch traceability clearly.',
      ],
      sections: [
        {
          heading: 'Choosing Quality Over Clever Bag Design',
          paragraphs: [
            'High-quality dry kibble offers convenience, affordability, shelf stability, and reliable complete nutrition. Wet canned or pouch diets offer wonderful moisture support for urinary health, high aroma for picky seniors, and easier chewing with softer teeth. Fresh gently cooked commercial brands can excel IF backed by full veterinary nutritionist formulation and rigorous pathogen testing.',
            'Storage hygiene matters hugely—especially in humid monsoon regions. Keep opened dry kibble inside its original lined barrier bag placed INSIDE a sealed airtight steel or BPA-free bin in a cool dry pantry; washing the bin completely between bags prevents rancid oils from irritating sensitive stomachs.',
          ],
          table: {
            caption: 'Table 4.2 — Practical Comparison of Commercial Formats',
            headers: ['Format', 'Primary Strengths', 'Practical Watch-Outs'],
            rows: [
              ['Dry Kibble', 'Complete, affordable, easy travel/training portioning', 'Low moisture; store cool & airtight ≤6 wks opened'],
              ['Wet Cans / Pouches', 'High hydration (70–80%), great aroma & easy texture', 'Higher daily cost; refrigerate opened cans ≤3 days'],
              ['Gently Cooked Commercial', 'High digestibility, fresh texture', 'Check WSAVA formulation credentials; freeze/refrigerate strictly'],
              ['Veterinary Therapeutic', 'Clinically trialed for kidneys, allergies, stones, obesity', 'Use strictly under veterinarian supervision'],
            ],
          },
        },
      ],
      stepsTitle: 'Bag Inspection Routine',
      steps: [
        'Check unbroken seal, clean expiry date, and printed lot/batch number.',
        'Store opened bag inside airtight container away from sunlit balconies or damp utility floors.',
        'Aim to finish an opened dry bag within 4–6 weeks for peak freshness and omega-3 stability.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Right-Sizing Bag Purchases',
        narrative:
          'A small Shih Tzu guardian bought giant 15 kg discount sacks that lasted five months, noticing loose stools near the bottom of each bag due to oxidized fats and humidity. Switching to airtight 3 kg bags restored glossy freshness right down to the final scoop.',
        outcome: 'Freshness beats bulk discount for small appetites.',
      },
      expertTips: [
        'Buy the bag size your dog finishes completely within 30–45 days.',
      ],
      commonMistakes: [
        'Pouring kibble loose into plastic bins without wiping old greasy dust—this breeds rancidity and storage mites.',
      ],
      safetyPrecautions: [
        'Monitor official recall alerts from trusted regulators and retain lot codes on your phone.',
      ],
      quickSummary:
        'Great commercial foods combine verified veterinary formulation, airtight fresh storage, clear lot traceability, and realistic bag sizes finished quickly.',
      exercise: {
        title: 'Pantry Freshness Check',
        prompt: 'Check the opened date and expiry date on your current pet food bag, then verify storage is cool, dry, and sealed airtight.',
        checkpoints: ['Batch & expiry logged', 'Bag stays inside airtight bin', 'Finishes within ~6 weeks'],
      },
      referenceIds: ['wsava-nutrition', 'tufts-nutrition'],
      indexTerms: ['Commercial food', 'Kibble', 'Wet food', 'Storage mites', 'WSAVA'],
    },
    {
      id: 'ch-4-8',
      partId: 4,
      chapterNumber: '4.8',
      globalIndex: 50,
      title: 'Raw Diet: Benefits, Risks and Scientific Evidence',
      subtitle: 'Balanced review of RMBD claims versus documented veterinary pathogen and nutrient evidence',
      pageCount: 2,
      learningObjectives: [
        'Distinguish anecdotal owner enthusiasm from peer-reviewed veterinary nutrition evidence.',
        'Explain documented zoonotic bacterial risks (Salmonella, E. coli, Listeria, Campylobacter).',
        'Assess bone fracture and nutritional imbalance risks responsibly.',
      ],
      sections: [
        {
          heading: 'What Major Veterinary Bodies Actually State',
          paragraphs: [
            'Advocates of Raw Meat-Based Diets (RMBDs) frequently point to smaller firm stools, high palatability, and shiny coats. While palatability and low carbohydrate dry matter genuinely produce smaller stools, no peer-reviewed evidence proves raw meat universally boosts lifespan, immunity, or cancer prevention compared with well-formulated cooked diets.',
            'Conversely, documented health risks are substantial. The American Veterinary Medical Association (AVMA), WSAVA, and CDC advise against feeding raw or undercooked animal protein because raw meats regularly harbor Salmonella, E. coli, Campylobacter, and Listeria—shed in dog saliva and feces even when the dog looks healthy, endangering young children, pregnant adults, seniors, and immunocompromised family members. Additional documented risks include unformulated nutrient imbalances, intestinal perforations, and broken premolar teeth from hard raw weight-bearing bones.',
          ],
        },
      ],
      stepsTitle: 'Evidence-Based Alternative & Harm-Reduction Notes',
      steps: [
        'If seeking whole-ingredient fresh benefits safely, prefer properly COOKED veterinary-formulated complete diets (retaining nutrients without pathogen loads).',
        'If any household member is pregnant, elderly, very young (<5 yrs), or immunocompromised, avoid raw feeding strictly.',
        'If an informed adult still discusses raw with a vet, demand High-Pressure Pasteurized (HPP) veterinary-formulated products plus strict kitchen sanitation.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Fresh Without Pathogen Risk',
        narrative:
          'Expectant parents wanted fresh meals for their Labrador without risking Salmonella exposure around a newborn crawling on living-room rugs. Transitioning from raw chicken wings to a vet-formulated gently cooked turkey formula preserved coat gleam while eliminating kitchen cross-contamination.',
        outcome: 'Cooking safeguarded both dog nutrition and newborn safety.',
      },
      expertTips: [
        'Check independently whether “complete raw” brands actually employ a veterinary nutritionist—many do not.',
      ],
      commonMistakes: [
        'Assuming freezing raw meat kills bacteria—freezing preserves pathogens safely until thawed!',
      ],
      safetyPrecautions: [
        'Never feed ANY cooked bones (which splinter sharply) and watch closely for hard raw marrow bones fracturing molars.',
      ],
      quickSummary:
        'Scientific evidence favors safely cooked, balanced diets. Raw feeding carries documented bacterial shedding, tooth-fracture, and nutrient-imbalance risks without proven longevity superiority.',
      exercise: {
        title: 'Household Risk Review',
        prompt: 'Compare your household risk profile (young kids, elders, kitchen cross-contamination) against safe cooked vs raw alternatives honestly.',
        checkpoints: ['Reviewed AVMA raw-diet policy', 'Understood freezing ≠ sterilizing', 'No cooked bones policy set'],
      },
      referenceIds: ['avma-raw', 'wsava-nutrition', 'tufts-nutrition'],
      indexTerms: ['Raw diet', 'RMBD', 'Salmonella', 'Zoonotic risk', 'HPP'],
    },
    {
      id: 'ch-4-9',
      partId: 4,
      chapterNumber: '4.9',
      globalIndex: 51,
      title: 'Healthy Dog Treats',
      subtitle: 'Smart 10% budgets, low-calorie whole snacks, and training rewards that protect health',
      pageCount: 2,
      learningObjectives: [
        'Enforce the golden 10% daily calorie cap for all treats and chews.',
        'Prepare safe single-ingredient fruit/vegetable crunchers in minutes.',
        'Spot hidden sugars, salt, glycerin, and unsafe preservatives on commercial treat pouches.',
      ],
      sections: [
        {
          heading: 'Tiny Treats, Huge Joy',
          paragraphs: [
            'Dogs judge reward generosity by FREQUENCY, not biscuit diameter. One tiny blueberry or pea-sized cube of boiled chicken delivers the exact same joyful dopamine click as a giant bone biscuit—at 1/15th the calories! Keeping total treats, dental chews, and toppers under 10% of daily kcal prevents unbalancing vitamins and keeps waistlines sleek.',
          ],
          table: {
            caption: 'Table 4.3 — Safe Low-Calorie Fresh Snack Options (Plain, Unseasoned)',
            headers: ['Snack', 'Serving Idea', 'Caution'],
            rows: [
              ['Carrot / Cucumber sticks', 'Crisp chilled crunchers', 'Cut bite-sized for small dogs'],
              ['Steamed green beans', 'Volume filler for weight loss', 'Zero butter, salt, or garlic'],
              ['Apple slices (no seeds/core)', 'Sweet crisp chew', 'Discard core & seeds completely'],
              ['Blueberries / Watermelon', 'Antioxidant training pops', 'Seedless watermelon flesh only, no rind'],
              ['Plain boiled chicken / turkey', 'High-value recall jackpot', 'No skin, bone, or masala spices'],
            ],
          },
        },
      ],
      stepsTitle: 'Smart Daily Treat Budgeting',
      steps: [
        'Measure your morning 10% treat jar ONCE—when the jar empties, switch gently to kibble from dinner.',
        'Chop soft rewards to split-pea size before training drills.',
        'Read treat ingredient backs ensuring zero xylitol, added onion/garlic powder, or excess sodium.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Replacing Biscuit Bricks',
        narrative:
          'Swapping three bulky commercial biscuits daily (~240 kcal) for crisp steamed green beans and tiny chicken cubes (~45 kcal) gave a Pug happier training rewards while dropping 1.2 healthy kg in two months.',
        outcome: 'Smaller frequent rewards multiply joy while cutting hidden weight.',
      },
      expertTips: [
        'Freeze mashed plain pumpkin inside silicone molds for soothing summer cooling pops.',
      ],
      commonMistakes: [
        'Forgetting high-calorie dental sticks (often 70–130 kcal EACH!) count squarely inside the 10% treat cap.',
      ],
      safetyPrecautions: [
        'Never feed grapes, raisins, macadamia nuts, chocolate chips, or sugar-free candy as treats.',
      ],
      quickSummary:
        'Keep every treat, chew, and topper under 10% of daily calories, slice rewards tiny, and lean on crisp plain produce for healthy low-calorie crunch.',
      exercise: {
        title: 'Build Today’s Treat Jar',
        prompt: 'Measure out exactly 10% of your dog’s daily kcal allowance into one glass jar on the counter so every family member shares one honest daily budget.',
        checkpoints: ['One jar per day established', 'Chopped pea-sized pieces', 'Zero xylitol/allium ingredients'],
      },
      referenceIds: ['wsava-nutrition', 'aspca-toxic'],
      indexTerms: ['Dog treats', '10 percent rule', 'Low-calorie snacks', 'Green beans'],
    },
    {
      id: 'ch-4-10',
      partId: 4,
      chapterNumber: '4.10',
      globalIndex: 52,
      title: 'Weight Management and Obesity Prevention',
      subtitle: 'Reversing excess weight safely to add comfort, mobility, and precious lifespan',
      pageCount: 2,
      diagramId: 'bcs-nutrition-chart',
      learningObjectives: [
        'Explain why canine obesity is an inflammatory medical condition shortening lifespan.',
        'Target a safe, veterinarian-supervised loss pace of ~1–2% body weight per week.',
        'Keep hungry dieters satisfied using volume, slow feeders, and scent play.',
      ],
      sections: [
        {
          heading: 'Extra Kilograms Are Active Inflammatory Tissue',
          paragraphs: [
            'Fat tissue is far from passive padding—it secretes inflammatory hormones that worsen osteoarthritis, respiratory distress, diabetes risk, urinary stones, and anesthetic danger. The landmark 14-year Kealy et al. (2002) study on Labrador Retrievers showed lean dogs lived a median nearly two years longer and showed markedly delayed chronic arthritis than heavier littermates.',
            'Safe weight loss requires patience and veterinary guidance—aim strictly for roughly 1% to 2% of starting weight lost per week, weighing accurately every 14 days so lean muscle stays preserved.',
          ],
        },
      ],
      stepsTitle: 'Gentle Sustainable Weight-Loss Roadmap',
      steps: [
        'Visit your veterinarian to rule out hypothyroidism or Cushing’s disease and agree an honest target weight.',
        'Calculate calories against TARGET ideal weight (not current overweight scale number!).',
        'Ask about dedicated high-fiber, high-protein weight-loss formulas if trimming regular kibble by >15–20% leaves vitamin gaps.',
        'Trade table scraps for cheerful walks, scatter feeding across grass, and green-bean crunchers.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'From 38 kg Back to Athletic 30 kg',
        narrative:
          'A cheerful Labrador struggled breathing up one flight of stairs at 38 kg. Through a vet-supervised 10-month plan using weighed therapeutic satiety kibble, zero sneaky biscuits, and gentle twice-daily swims, he reached 30.2 kg and dashed joyfully uphill again.',
        outcome: 'Steady patience gave back youthful vitality and joint comfort.',
      },
      expertTips: [
        'Put up a polite family refrigerator pledge so everyone logs snacks openly—secret grandma biscuits derail most plans.',
      ],
      commonMistakes: [
        'Starving a dog dramatically with crash diets, causing dangerous muscle wasting and nutrient deficits.',
      ],
      safetyPrecautions: [
        'Avoid sudden intense running sprints on very overweight joints—stick to steady gentle walking and swimming first.',
      ],
      quickSummary:
        'Reversing obesity steadily at 1–2% per week under veterinary oversight—using weighed grams, lean target math, and family teamwork—measurably lengthens joyful years.',
      exercise: {
        title: 'Honest Family Snack Pledge',
        prompt: 'Write your dog’s target weight and daily gram target inside Part 12’s Feeding Tracker and post it beside the food scoop.',
        checkpoints: ['Assessed BCS honestly', 'Shared 10% snack jar rule', 'Scheduled 30-day weigh-in'],
      },
      referenceIds: ['kealy-obesity', 'wsava-nutrition'],
      indexTerms: ['Obesity', 'Weight loss', 'BCS', 'Kealy study', 'Satiety diet'],
    },
    {
      id: 'ch-4-11',
      partId: 4,
      chapterNumber: '4.11',
      globalIndex: 53,
      title: 'Food Allergies and Sensitivities',
      subtitle: 'Separating true protein allergies from environmental itching using proper elimination trials',
      pageCount: 2,
      learningObjectives: [
        'Distinguish true immune-mediated food allergies from intolerances and environmental atopy.',
        'Recognize why blood/hair/saliva allergy kits marketed online lack clinical reliability.',
        'Execute a gold-standard 8–12 week veterinary elimination trial cleanly.',
      ],
      sections: [
        {
          heading: 'Environmental Allergies Outnumber Food Allergies',
          paragraphs: [
            'Most chronically itchy paws, licking bellies, and recurring ear yeast actually trace to environmental allergens (dust mites, pollens, grasses, molds) or flea-bite hypersensitivity—NOT grains! When true food allergies do appear, the culprit is overwhelmingly a common animal protein eaten previously (chicken, beef, dairy, egg) rather than corn or wheat.',
            'Commercial hair, saliva, or blood “food sensitivity” mail-in tests produce high false-positive rates and cannot replace an 8–12 week strict veterinary elimination diet using hydrolyzed protein or a genuinely novel single protein.',
          ],
        },
      ],
      stepsTitle: 'Gold-Standard Elimination Trial Rules',
      steps: [
        'Partner with your veterinarian to pick a hydrolyzed or novel-protein prescription formula.',
        'Feed STRICTLY that single food and plain water for 8–12 continuous weeks—ZERO flavored chewables, scraps, or rawhides!',
        'Watch for soothing itch reduction and clearer ears by weeks 6–10.',
        'Confirm accurately with a controlled re-challenge guided by your veterinarian.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Catching the Sneaky Flavored Pill',
        narrative:
          'An elimination trial seemed to stall until the vet asked how monthly flea prevention was given—a beef-flavored chewable tablet! Switching to a plain topical spot-on cleared stubborn face scratching within three weeks.',
        outcome: 'Strict 100% discipline matters during diagnostic food trials.',
      },
      expertTips: [
        'Keep a simple 1–10 daily itch-score diary alongside ear checks so improvements show objectively.',
      ],
      commonMistakes: [
        'Switching randomly between five supermarket “chicken-free” bags contaminated via shared production lines.',
      ],
      safetyPrecautions: [
        'Always pair severe skin licking with prompt veterinary treatment to control secondary bacterial/yeast infection.',
      ],
      quickSummary:
        'Diagnosing true food allergies relies on strict 8–12 week vet-guided hydrolyzed or novel-protein trials—never unreliable mail-in hair or saliva tests.',
      exercise: {
        title: 'Hidden Flavor Scan',
        prompt: 'Check every flavored chewable medicine, toothpaste, and chew toy in your home so you know all protein exposures before consulting a vet.',
        checkpoints: ['Checked pill pockets & pastes', 'Stopped random bag hopping', '7-day itch score started'],
      },
      referenceIds: ['merck-vet', 'wsava-nutrition'],
      indexTerms: ['Food allergy', 'Elimination trial', 'Hydrolyzed protein', 'Environmental atopy'],
    },
    {
      id: 'ch-4-12',
      partId: 4,
      chapterNumber: '4.12',
      globalIndex: 54,
      title: 'Hydration and Water Requirements',
      subtitle: 'Daily fluid targets, bowl hygiene, and spotting abnormal thirst early',
      pageCount: 2,
      learningObjectives: [
        'Estimate normal daily fluid intake (~50–60 ml per kg body weight).',
        'Scrub water bowls daily to defeat slick bacterial biofilm.',
        'Recognize sudden excessive thirst (polydipsia) as a high-priority veterinary clue.',
      ],
      sections: [
        {
          heading: 'Water Drives Every Metabolic Reaction',
          paragraphs: [
            'Water constitutes ~60–70% of adult canine body mass, driving temperature regulation, digestion, joint lubrication, and kidney clearance. As a practical baseline, healthy dogs drink roughly 50–60 ml of water per kilogram of body weight daily (increasing naturally in hot weather, active exercise, lactation, or pure dry-kibble diets; decreasing slightly on high-moisture wet food).',
            'Refresh stainless steel or glazed ceramic bowls completely at least once daily and wash with warm dish soap to prevent slippery pink bacterial biofilm.',
          ],
        },
      ],
      stepsTitle: 'Daily Hydration Checklist',
      steps: [
        'Provide wide shallow bowls placed away from direct midday sun in multiple convenient rooms.',
        'Wash steel/ceramic bowls daily with warm soapy water and rinse thoroughly.',
        'Pack a collapsible travel bowl plus cool plain water bottle for every outing over 20 minutes.',
        'Measure intake with a pitcher over 24 hours if thirst suddenly jumps markedly.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Refilling Twice Caught Early Diabetes',
        narrative:
          'When a ten-year-old Dachshund suddenly drained his water bowl twice before noon, his guardian measured total intake at 110 ml/kg/day and visited the vet the same week—diagnosing early diabetes mellitus smoothly before emergency ketoacidosis developed.',
        outcome: 'Watching water bowl velocity offers vital early medical insight.',
      },
      expertTips: [
        'Stainless steel and food-grade ceramic resist bacterial scratching vastly better than chewed plastic bowls.',
      ],
      commonMistakes: [
        'Leaving standing garden water bowls outdoors uncovered in mosquito-prone seasons.',
      ],
      safetyPrecautions: [
        'Consistently drinking >100 ml/kg/day without intense heat or heavy panting warrants a prompt veterinary blood/urine panel.',
      ],
      quickSummary:
        'Clean stainless or ceramic bowls scrubbed daily, roughly 50–60 ml/kg intake benchmarks, and quick attention to excessive thirst keep hydration effortless and safe.',
      exercise: {
        title: '24-Hour Water Baseline',
        prompt: 'Measure your dog’s normal water intake once using a marked jug to record a healthy reference point inside Part 12.',
        checkpoints: ['Bowls scrubbed cleanly', 'Stainless/ceramic material verified', 'Baseline ml/kg recorded'],
      },
      referenceIds: ['merck-vet', 'wsava-nutrition'],
      indexTerms: ['Hydration', 'Water intake', 'Biofilm', 'Polydipsia'],
    },
    {
      id: 'ch-4-13',
      partId: 4,
      chapterNumber: '4.13',
      globalIndex: 55,
      title: 'Foods Dogs Should Never Eat',
      subtitle: 'Quick-reference kitchen safety guide keeping everyday plates harmless',
      pageCount: 2,
      learningObjectives: [
        'Spot toxic kitchen staples instantly (onions, garlic, grapes, xylitol, alcohol, caffeine, macadamia nuts).',
        'Understand acute risks of fatty trimmings (pancreatitis) and cooked bones.',
        'Educate children and guests politely with a fridge-side Safe/Unsafe list.',
      ],
      sections: [
        {
          heading: 'Simple Golden Kitchen Rules',
          paragraphs: [
            'Most human dining plates contain seasonings, hidden butter, garlic powders, or sweetners unsafe for canine physiology. Even non-toxic greasy leftovers—such as buttery meat trimmings or fried festive snacks—frequently trigger agonizing acute pancreatitis requiring hospitalization. Keep a crisp printed Safe vs. Never sheet visible inside your kitchen door.',
          ],
          table: {
            caption: 'Table 4.4 — Never-Feed Kitchen Foods Summary',
            headers: ['Category', 'Examples to Strictly Block', 'Core Hazard'],
            rows: [
              ['Sweeteners & Cocoa', 'Xylitol, dark/milk chocolate, coffee, tea', 'Hypoglycemia, liver failure, cardiac arrhythmias'],
              ['Alliums & Spices', 'Onion, garlic, chives, leeks, nutmeg', 'Red blood cell destruction, neurotoxicity'],
              ['Fruits & Nuts', 'Grapes, raisins, sultanas, macadamia nuts, stone pits', 'Kidney injury, tremors, choking/cyanide pits'],
              ['Cooked Bones & Fats', 'Chicken/mutton cooked bones, bacon grease, raw yeast dough', 'Intestinal puncture, severe pancreatitis, gas bloat'],
              ['Alcohol & Salt', 'Beer, rum cakes, overly salted brines/chips', 'CNS depression, sodium poisoning'],
            ],
          },
        },
      ],
      stepsTitle: 'Kitchen-Proofing in Five Minutes',
      steps: [
        'Mount a locking lid trash bin or stash bins beneath latched sink cabinets.',
        'Keep counters clear of thawing dough, chocolate cakes, and fruit bowls near jumping height.',
        'Remind visitors clearly: “Please ask before sharing—we keep a special safe dog treat jar right here.”',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Redirecting Festive Generosity',
        narrative:
          'During Diwali gatherings, setting out one small labeled bowl of dog-safe roasted sweet-potato cubes next to the sofa kept eager uncles happily treating the family Pug safely instead of slipping sweet raisin gulab jamuns.',
        outcome: 'Making safe generosity effortless protects dogs during crowded celebrations.',
      },
      expertTips: [
        'Double-check bakery peanut butter, sugar-free yogurts, and chewable breath mints for “xylitol” or “birch sugar.”',
      ],
      commonMistakes: [
        'Thinking small onion pieces cooked down inside masala gravy become harmless—heat does NOT deactivate allium toxins!',
      ],
      safetyPrecautions: [
        'Raw bread yeast dough expands warmly inside the stomach while fermenting alcohol—treat ingestion as an immediate emergency.',
      ],
      quickSummary:
        'Blocking toxic foods, fatty scraps, cooked bones, and raw dough—while giving guests an obvious safe snack jar—eliminates avoidable kitchen tragedies.',
      exercise: {
        title: 'Fridge Door Safety Card',
        prompt: 'Write the Top 6 Never-Feed items clearly onto a sticky note beside your microwave or refrigerator door today.',
        checkpoints: ['Locking trash verified', 'Guest treat alternative set', 'Zero cooked bones rule active'],
      },
      referenceIds: ['aspca-toxic', 'merck-vet'],
      indexTerms: ['Toxic foods', 'Pancreatitis', 'Cooked bones', 'Yeast dough', 'Kitchen safety'],
    },
    {
      id: 'ch-4-14',
      partId: 4,
      chapterNumber: '4.14',
      globalIndex: 56,
      title: 'Sample Weekly Feeding Plans',
      subtitle: 'Illustrative frameworks pairing complete balanced diets with safe ≤10% enrichment',
      pageCount: 2,
      learningObjectives: [
        'Structure balanced weekly feeding schedules across Puppy, Adult, and Senior examples.',
        'Integrate puzzle feeders, hydration boosters, and ≤10% whole-food toppers cleanly.',
        'Customize portions strictly via weight scales and veterinary calorie guidance.',
      ],
      sections: [
        {
          heading: 'Illustrative Educational Templates (Confirm Grams With Your Vet)',
          paragraphs: [
            'The sample rhythm below illustrates how complete, balanced commercial base diets (dry, wet, or vet-nutritionist-formulated cooked meals) pair joyfully with variety in enrichment toppers keeping treats within the safe 10% cap. Never treat illustrative templates as universal medical prescriptions—always adjust exact gram weights for your dog’s target body condition and specific product kcal density.',
          ],
          table: {
            caption: 'Table 4.5 — Illustrative 7-Day Healthy Adult Enrichment Schedule (~90% Complete Base + ≤10% Topper)',
            headers: ['Day', 'AM Base Meal + Vessel', 'PM Base Meal + Safe Topper (≤10%)', 'Hydration / Enrichment'],
            rows: [
              ['Monday', 'Complete balanced base in slow-feeder bowl', 'Base + 1 tbsp steamed plain carrot mash', 'Fresh water + crisp cucumber training bits'],
              ['Tuesday', 'Base portion split: half bowl, half scatter', 'Base + 1 tbsp plain unsweetened pumpkin', 'Frozen plain water/blueberry pop'],
              ['Wednesday', 'Base moistened warmly in standard bowl', 'Base + 2 tsp plain low-fat unsweetened curd*', 'Snuffle-mat dry kibble drill'],
              ['Thursday', 'Base inside stuffed wobble puzzle', 'Base + 1 tbsp finely diced boiled green beans', 'Fresh water + apple slice (no seeds)'],
              ['Friday', 'Base moistened in lick-mat spread', 'Base + 1 tbsp plain cooked lean turkey bits', 'Weekend weigh-in reminder'],
              ['Saturday', 'Base measured before morning adventure', 'Base + approved fish-oil EPA/DHA dose**', 'Travel collapsible water bottle'],
              ['Sunday', 'Calm standard bowl breakfast', 'Base + 3–4 plain blueberries mashed', 'Deep-clean stainless bowls'],
            ],
          },
        },
      ],
      stepsTitle: 'Personalizing Your Weekly Meal Plan',
      steps: [
        'Note your base food’s exact kcal/kg from the back panel and confirm ideal target weight with your vet.',
        'Use the Nutrition Calculator inside this app’s Interactive Tools to calculate estimated daily kcal.',
        'Reserve 10% of that kcal budget for fresh plain toppers and training rewards.',
        'Track weekly stool consistency and monthly BCS adjustments (*skip dairy if lactose-sensitive; **dose oils per vet).',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Joyful Variety Without Tummy Upset',
        narrative:
          'A guardian worried her Poodle grew bored eating identical brown kibble daily. Keeping the veterinary-formulated kibble steady as 90% of nutrition while rotating safe steamed veg, sniff puzzles, and lick mats across the week boosted mealtime delight with zero digestive upsets.',
        outcome: 'Stable nutrition plus playful delivery beats constant abrupt brand swapping.',
      },
      expertTips: [
        'Prepare a tiny Sunday prep jar of steamed plain green beans and carrots so weekday toppers take five seconds.',
      ],
      commonMistakes: [
        'Treating illustrative toppers as complete standalone meals without veterinary nutritionist formulation.',
      ],
      safetyPrecautions: [
        'Never add salt, oils, butter, onions, garlic, or xylitol sweeteners to enrichment toppers.',
      ],
      quickSummary:
        'A reliable 90% complete balanced diet paired with playful rotating delivery vessels and ≤10% plain fresh toppers delivers both peak biochemistry and joyful variety.',
      exercise: {
        title: 'Draft Your Dog’s 7-Day Card',
        prompt: 'Copy the table layout into Part 12’s Feeding Tracker with your dog’s real base food brand, daily gram total, and favorite safe topper.',
        checkpoints: ['Base kcal/kg noted', 'Enrichment vessels rotated', '10% cap maintained'],
      },
      referenceIds: ['wsava-nutrition', 'tufts-nutrition', 'aaha-lifestyle'],
      indexTerms: ['Weekly feeding plan', 'Enrichment feeding', 'Toppers', 'Slow feeder'],
    },
  ],
};
