import { BookPart } from '../types';

export const PART_3_HEALTH: BookPart = {
  id: 3,
  numeral: 'III',
  title: 'Dog Health and Veterinary Care',
  shortTitle: 'Health & Vet Care',
  subtitle: 'Anatomy, preventive medicine, vaccines, parasites, emergency readiness, toxins, and compassionate senior health management',
  epigraph: 'Prevention is always gentler, calmer, and vastly more affordable than late-stage rescue.',
  epigraphSource: 'Preventive Veterinary Principle',
  overview:
    'Part III translates veterinary medicine into practical guardian literacy. Always remember that this guide is strictly educational and never replaces licensed veterinary examination or treatment. Here you will explore canine anatomy, core vaccination timelines, parasites, dental and ear care, digestion, mobility, subtle pain signs, first aid readiness, household poisons, heatstroke safety, and structured preventive checklists.',
  diagramId: 'vaccination-schedule',
  chapters: [
    {
      id: 'ch-3-1',
      partId: 3,
      chapterNumber: '3.1',
      globalIndex: 27,
      title: 'Understanding Canine Anatomy',
      subtitle: 'Normal vital signs, organ systems, and recognizing what healthy looks like',
      pageCount: 2,
      diagramId: 'canine-anatomy',
      learningObjectives: [
        'Record baseline healthy vital signs (temperature, heart rate, respiration, gum color).',
        'Identify major anatomical landmarks relevant to safe harness fit and emergency checks.',
        'Recognize sensory specializations in canine vision, hearing, and smell.',
      ],
      sections: [
        {
          heading: 'Know Normal Before Emergency Strikes',
          paragraphs: [
            'Every guardian benefits tremendously from practicing a calm, gentle monthly nose-to-tail check when their dog is completely healthy. Recognizing your dog’s normal gum color (bubblegum pink, moist, returning to pink within 2 seconds after a gentle press), clean ears, resting breathing rhythm, and soft belly allows you to report precise changes to a veterinarian immediately.',
          ],
          table: {
            caption: 'Table 3.1 — Normal Healthy Adult Canine Vital Ranges',
            headers: ['Vital Sign', 'Typical Healthy Range', 'Immediate Vet Alert'],
            rows: [
              ['Rectal Temperature', '38.3–39.2 °C (101.0–102.5 °F)', 'Below 37.5 °C or above 40.0 °C (104 °F)'],
              ['Resting Heart Rate', '60–140 bpm (slower in giant breeds, faster in toys)', 'Irregular, racing at rest, or faint pulse'],
              ['Resting Breathing Rate', '15–30 breaths/min (while calm/asleep)', 'Over 35–40 resting breaths/min or labored effort'],
              ['Gum Color / CRT', 'Moist pink; Capillary Refill Time < 2 sec', 'Pale white, gray, blue, yellow, or tacky dry gums'],
            ],
          },
        },
      ],
      stepsTitle: 'Monthly Two-Minute Wellness Scan',
      steps: [
        'Check eyes for clear bright surfaces without squinting or thick yellow/green discharge.',
        'Lift ear flaps gently to confirm soft pale pink skin with zero foul yeasty odor.',
        'Slide a clean lip aside to inspect teeth, gums, and capillary refill time safely.',
        'Run calm open palms along ribs, spine, belly, and paws feeling for lumps, ticks, or tender spots.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Catching an Early Warning Sign',
        narrative:
          'Because a guardian regularly checked resting asleep breathing rates (20 breaths/min baseline), she spotted a gradual rise to 38 breaths/min in her nine-year-old Cavalier and scheduled a cardiac check—catching early mitral valve disease months before crisis.',
        outcome: 'Baseline familiarity turned quiet numbers into life-extending early care.',
      },
      expertTips: [
        'Use the back of your thumb gently—never press harshly into a tender abdomen.',
        'Always verify vital sign norms directly with your veterinarian for very young puppies or giant breeds.',
      ],
      commonMistakes: [
        'Relying on a “wet or cold nose” to judge fever; healthy dogs often have warm dry noses after naps.',
      ],
      safetyPrecautions: [
        'Use a digital rectal thermometer lubricated gently ONLY if comfortable and instructed by your vet; never force glass mercury thermometers.',
      ],
      quickSummary:
        'Familiarity with healthy anatomy, gum color, temperature, and asleep breathing rate gives guardians an early-warning superpower during health changes.',
      exercise: {
        title: 'Baseline Vital Card',
        prompt: 'Measure and log your healthy dog’s resting asleep breathing rate (count rising chests for 30 seconds × 2) and store it inside the Part 12 Health Record.',
        checkpoints: ['Recorded resting breaths/min', 'Checked moist gum color', 'Completed gentle rib & paw scan'],
      },
      referenceIds: ['merck-vet', 'avma-general'],
      indexTerms: ['Anatomy', 'Vital signs', 'Capillary refill time', 'Resting breathing rate'],
    },
    {
      id: 'ch-3-2',
      partId: 3,
      chapterNumber: '3.2',
      globalIndex: 28,
      title: 'Common Dog Diseases',
      subtitle: 'Viral, bacterial, and metabolic conditions every guardian should recognize early',
      pageCount: 2,
      learningObjectives: [
        'Identify high-risk infectious diseases including Parvovirus, Distemper, Rabies, and Leptospirosis.',
        'Recognize emergency red-flag symptoms requiring immediate clinical isolation and care.',
        'Understand why vaccination and clean hygiene drastically cut mortality.',
      ],
      sections: [
        {
          heading: 'Preventable Infectious Threats',
          paragraphs: [
            'High-mortality canine viruses persist easily in shared parks, kennels, and contaminated soil. Canine Parvovirus (CPV-2) attacks rapidly dividing intestinal lining cells, causing severe foul bloody diarrhea, vomiting, and rapid dehydration—especially lethal in unvaccinated puppies. Canine Distemper damages respiratory, gastrointestinal, and neurological systems. Rabies remains universally fatal once clinical symptoms appear, making annual/booster vaccination vital for both canine and human public health (One Health).',
            'Bacterial threats such as Leptospirosis thrive in stagnant monsoon puddles contaminated by wildlife or rodent urine and can transmit directly to humans (zoonotic risk). Tick-borne illnesses—including Ehrlichia, Babesia, and Anaplasma—pose severe anemia and fever dangers across tropical regions including India.',
          ],
          table: {
            caption: 'Table 3.2 — Major Canine Diseases & Key Warning Clues',
            headers: ['Disease', 'Primary Route', 'Early Clues / Prevention'],
            rows: [
              ['Parvovirus (CPV-2)', 'Fecal-oral / soil / shoes', 'Lethargy, vomiting, bloody diarrhea; core vaccine'],
              ['Canine Distemper', 'Airborne respiratory droplets', 'Fever, eye/nose discharge, coughing, tremors; core vaccine'],
              ['Rabies', 'Saliva / bite wound', 'Behavior change, aggression/paralysis; mandatory core vaccine'],
              ['Leptospirosis', 'Stagnant urine-contaminated water', 'Fever, jaundice, lethargy; regional vaccine & puddle avoidance'],
              ['Tick Fever (Ehrlichia/Babesia)', 'Infected tick bite', 'Sudden fever, pale gums, nosebleed; year-round tick control'],
            ],
          },
        },
      ],
      stepsTitle: 'Smart Infectious Disease Protection',
      steps: [
        'Complete full puppy core vaccine series before visiting crowded public parks or boarding centers.',
        'Wash shoes and hands after visiting shelters, pet stores, or street areas with sick animals.',
        'Prevent drinking from stagnant street puddles, especially during wet monsoon seasons.',
        'Isolate any vomiting or coughing dog immediately and call your vet BEFORE carrying them into waiting rooms.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Calling Ahead Protects the Clinic',
        narrative:
          'When an unvaccinated 11-week-old pup developed sudden vomiting and refusal to eat, his guardian called the clinic from the car instead of strolling through the reception lounge. Vet staff suited up outdoors, ran a rapid parvo test, and started IV fluids immediately—saving the puppy while keeping clinic patients safe.',
        outcome: 'Rapid hydration plus thoughtful isolation doubled survival odds.',
      },
      expertTips: [
        'Ask your veterinarian about local endemic diseases (like heartworm, Leishmania, or tick fever) specific to your region.',
      ],
      commonMistakes: [
        'Trying home remedies or antibiotics without diagnosis during bloody diarrhea or high fever.',
      ],
      safetyPrecautions: [
        'Wear disposable gloves when cleaning suspected parvo or leptospirosis messes; consult your doctor immediately after any unvaccinated animal bite.',
      ],
      quickSummary:
        'Core vaccines, puddle avoidance, tick prevention, and immediate veterinary triage protect dogs and families against deadly preventable diseases.',
      exercise: {
        title: 'Disease Readiness Check',
        prompt: 'Confirm your dog’s latest Rabies and core DHPP booster expiration dates and save your nearest 24-hour emergency hospital phone number.',
        checkpoints: ['Checked vaccine certificates', 'Saved 24/7 vet contact', 'Verified zoonotic hygiene habits'],
      },
      referenceIds: ['merck-vet', 'wsava-vaccines', 'woah-rabies'],
      indexTerms: ['Parvovirus', 'Distemper', 'Rabies', 'Leptospirosis', 'Tick fever'],
    },
    {
      id: 'ch-3-3',
      partId: 3,
      chapterNumber: '3.3',
      globalIndex: 29,
      title: 'Vaccination Schedules and Preventive Care',
      subtitle: 'WSAVA-informed core and non-core immunization from puppyhood through senior years',
      pageCount: 2,
      diagramId: 'vaccination-schedule',
      learningObjectives: [
        'Distinguish essential core vaccines from lifestyle-based non-core vaccines.',
        'Understand why maternal antibodies require multiple spaced puppy boosters.',
        'Keep lifelong physical and digital vaccination logs aligned with travel and boarding laws.',
      ],
      sections: [
        {
          heading: 'Why Puppies Need a Series, Not Just One Shot',
          paragraphs: [
            'Mother’s milk provides wonderful temporary immunity (maternally derived antibodies) that shields newborns—but those very antibodies can also neutralize an early vaccine shot. Because exact antibody fade timing varies per pup, the World Small Animal Veterinary Association (WSAVA) recommends a multi-dose puppy series every 2–4 weeks until at least 16 weeks of age, followed by a vital booster at 6–12 months.',
            'Core vaccines recommended globally for every dog include Canine Distemper Virus (CDV), Canine Adenovirus-2 (CAV-2), Canine Parvovirus-2 (CPV-2), and Rabies (where endemic/legally mandated). Non-core vaccines—such as Leptospirosis, Bordetella (kennel cough), and Canine Influenza—depend on regional climate, boarding, grooming salon exposure, and travel.',
          ],
          table: {
            caption: 'Table 3.3 — General WSAVA-Informed Immunization Roadmap (Confirm Exact Dates With Your Vet)',
            headers: ['Age / Stage', 'Typical Core Vaccines', 'Common Non-Core Options'],
            rows: [
              ['6–8 weeks', 'First DHPP (CDV, CAV-2, CPV-2)', 'Optional per vet risk review'],
              ['10–12 weeks', 'Second DHPP booster', 'Leptospirosis / Bordetella (if risk)'],
              ['14–16+ weeks', 'Final puppy DHPP + First Rabies*', 'Lepto booster (per regional vet)'],
              ['6–12 months', 'Key adult transition booster (DHPP + Rabies)', 'Annual lifestyle boosters'],
              ['Adult Years', 'Rabies (per law) & DHPP every 1–3 yrs (or titers)', 'Annual Lepto / Bordetella if exposed'],
            ],
          },
        },
      ],
      stepsTitle: 'Smart Vaccine Day Care',
      steps: [
        'Book morning appointments so you can calmly monitor your dog for mild drowsiness or facial swelling afterward.',
        'Offer fresh water, gentle rest, and normal light meals—skip intense sprints for 24 hours.',
        'Photograph signed clinic stamps/batch stickers immediately into cloud storage alongside your paper booklet.',
        'Review annual titers or booster schedules with your veterinarian rather than guessing.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Preventing a Boarding Hiccup',
        narrative:
          'A family booked Diwali boarding two days before traveling and discovered Bordetella and Leptospirosis boosters had lapsed. Keeping digital calendar alerts 30 days ahead of expiration dates prevents last-minute travel rejections and ensures strong immune readiness.',
        outcome: 'Proactive reminders protect both health and holiday schedules.',
      },
      expertTips: [
        'Ask your vet clearly for BOTH local statutory Rabies validity and recommended core interval updates.',
      ],
      commonMistakes: [
        'Taking a puppy to a busy dog park 24 hours after its first 8-week shot—strong protection takes ~1–2 weeks after the final 16-week booster.',
      ],
      safetyPrecautions: [
        'Seek urgent vet care for sudden facial swelling, hives, repeated vomiting, pale gums, or collapse within hours of any vaccine.',
      ],
      quickSummary:
        'Following a veterinarian-tailored WSAVA vaccination schedule shields dogs against fatal diseases while honoring regional risks and public health.',
      exercise: {
        title: 'Digital Vault Backup',
        prompt: 'Set calendar alerts 30 days before your dog’s next Rabies, core booster, and wellness exam dates, and upload clear booklet photos.',
        checkpoints: ['Core vs non-core reviewed', 'Calendar reminder added', 'Part 12 Vaccination Template filled'],
      },
      referenceIds: ['wsava-vaccines', 'woah-rabies', 'avma-general'],
      indexTerms: ['Vaccinations', 'Core vaccines', 'WSAVA', 'Maternal antibodies', 'Titers'],
    },
    {
      id: 'ch-3-4',
      partId: 3,
      chapterNumber: '3.4',
      globalIndex: 30,
      title: 'Internal and External Parasites',
      subtitle: 'Deworming rhythms, heartworm safety, and protecting family hygiene',
      pageCount: 2,
      learningObjectives: [
        'Name major internal intestinal worms (roundworms, hookworms, tapeworms, whipworms) and heartworm.',
        'Explain routine puppy deworming vs adult fecal testing schedules.',
        'Protect children and households against zoonotic parasite transmission.',
      ],
      sections: [
        {
          heading: 'Unseen Guests Inside the Body',
          paragraphs: [
            'Internal parasites steal nutrients, inflame intestinal walls, cause anemia, and—in the case of mosquito-borne heartworms (Dirofilaria immitis)—lodge fatally inside cardiac arteries if unprevented. Puppies frequently inherit roundworms or hookworms from their mothers before birth or through milk, making early veterinarian-dosed deworming vital.',
            'Roundworms and hookworms also pose real zoonotic risks to humans—especially children playing in contaminated yards or sandboxes—reinforcing why scooping stool promptly and washing hands thoroughly protects everyone.',
          ],
        },
      ],
      stepsTitle: 'Year-Round Parasite Hygiene Protocol',
      steps: [
        'Deworm puppies strictly by exact body weight on your veterinarian’s timeline (commonly every 2 weeks until 12 weeks, then monthly through 6 months).',
        'Bring fresh pea-sized fecal samples to annual/semiannual wellness checks to catch microscopic ova accurately.',
        'Maintain continuous veterinary-approved heartworm prevention in mosquito-endemic regions.',
        'Scoop garden stools daily and cover children’s sandboxes when not in use.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Solving Chronic Soft Stools',
        narrative:
          'A rescued pup ate heartily yet stayed skinny with recurring soft stools despite expensive kibble switches. One simple fecal flotation revealed heavy Giardia and hookworm burden; targeted vet treatment restored firm stools and shiny weight gain within two weeks.',
        outcome: 'Testing outperformed endless diet guesswork.',
      },
      expertTips: [
        'Weigh puppies accurately before every dewormer—under-dosing fails; over-dosing risks side effects.',
      ],
      commonMistakes: [
        'Assuming you will always see worms in stool—many microscopic eggs and early burdens remain invisible to the naked eye.',
        'Relying on garlic, pumpkin seeds, or herbal drops to prevent lethal heartworm.',
      ],
      safetyPrecautions: [
        'Always test adult dogs for heartworm BEFORE starting certain preventives if coverage lapsed, per veterinarian guidance.',
      ],
      quickSummary:
        'Targeted weight-based deworming, fecal checks, heartworm prevention, and daily stool cleanup shield both canine organs and human family health.',
      exercise: {
        title: 'Weight-Accurate Schedule Check',
        prompt: 'Log your dog’s last deworming date, exact weight in kg, and next scheduled fecal check.',
        checkpoints: ['Weight confirmed recently', 'Next deworming date scheduled', 'Outdoor scoop routine active'],
      },
      referenceIds: ['merck-vet', 'avma-general'],
      indexTerms: ['Parasites', 'Deworming', 'Roundworms', 'Hookworms', 'Heartworm', 'Giardia'],
    },
    {
      id: 'ch-3-5',
      partId: 3,
      chapterNumber: '3.5',
      globalIndex: 31,
      title: 'Fleas, Ticks and Mites',
      subtitle: 'Year-round ectoparasite defense, safe tick removal, and skin comfort',
      pageCount: 2,
      learningObjectives: [
        'Interrupt flea life cycles both on the dog and inside carpets/bedding.',
        'Remove attached ticks cleanly without squeezing infectious fluids back into skin.',
        'Recognize classic mite presentations (ear mites, sarcoptic mange, demodex).',
      ],
      sections: [
        {
          heading: 'Beyond the Itch: Vectors of Serious Disease',
          paragraphs: [
            'Adult fleas visible on fur represent merely ~5% of the household population; the remaining 95% hide as microscopic eggs, larvae, and dormant pupae inside carpets, sofa seams, and floor cracks. Likewise, brown dog ticks transmit debilitating ehrlichiosis and babesiosis—often thriving silently between toes, inside ears, and around collar seams.',
            'Modern veterinarian-prescribed topical spot-ons, oral isoxazolines, or long-acting collars deliver dramatically safer and more reliable protection than harsh unregulated supermarket dips.',
          ],
        },
      ],
      stepsTitle: 'Safe Tick Removal Protocol',
      steps: [
        'Put on thin gloves and part fur gently to expose where mouthparts enter skin.',
        'Slide fine-tipped tweezers or a plastic tick hook snugly against the skin—never grab the swollen belly.',
        'Pull upward with slow, steady, even pressure—no twisting or jerking.',
        'Drop tick into rubbing alcohol inside a sealed jar, dab skin softly with antiseptic, and monitor for fever/lethargy.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Ending Monsoon Tick Flare-Ups',
        narrative:
          'Every July, ticks multiplied relentlessly across a family’s lush garden lawn. Combining year-round veterinary oral prevention for both dogs with short lawn trimming and daily toe-web inspections kept them completely tick-free throughout monsoon season.',
        outcome: 'Consistent defense beat reactive emergency dips.',
      },
      expertTips: [
        'Check between toe pads, behind elbows, under collars, and around eyelids after every tall-grass hike.',
      ],
      commonMistakes: [
        'Applying burning matches, petroleum jelly, or nail polish to attached ticks—these cause ticks to regurgitate infected fluids.',
        'Putting dog permethrin spot-on treatments near cats—permethrin is DEADLY toxic to cats!',
      ],
      safetyPrecautions: [
        'Never dose a small dog with half of a large dog’s flea pipette; consult your vet for exact weight bands and neurological safety histories.',
      ],
      quickSummary:
        'Year-round vet-recommended flea/tick protection, home washing, careful toe-web checks, and clean mechanical tick removal protect dogs against painful skin flares and tick fever.',
      exercise: {
        title: 'Post-Walk Five-Point Tick Check',
        prompt: 'Practice inspecting ears, collar crease, armpits, groin, and between front toes gently right after today’s walk.',
        checkpoints: ['Tick hook/tweezers kept in kit', 'Cat-safety separation verified', 'Current preventive expiry checked'],
      },
      referenceIds: ['merck-vet', 'avma-general'],
      indexTerms: ['Fleas', 'Ticks', 'Mites', 'Tick removal', 'Ehrlichia', 'Permethrin warning'],
    },
    {
      id: 'ch-3-6',
      partId: 3,
      chapterNumber: '3.6',
      globalIndex: 32,
      title: 'Dental Health',
      subtitle: 'Protecting heart, kidneys, and comfort through daily oral hygiene',
      pageCount: 2,
      learningObjectives: [
        'Explain how untreated periodontal disease damages gums, jawbone, heart, and kidneys.',
        'Spot hidden signs of oral pain (chewing one side, dropping kibble, pawing muzzle).',
        'Combine home brushing with safe VOHC-accepted chews and professional cleanings.',
      ],
      sections: [
        {
          heading: 'Dental Disease Is Often Silent',
          paragraphs: [
            'By age three, a striking majority of dogs show measurable periodontal inflammation. Bacteria forming sticky plaque harden into tartar along the gumline, eroding supporting ligaments and seeding bloodstream infections toward heart valves, kidneys, and liver. Because dogs hide mouth pain stoically, many keep eating happily despite painful loose teeth or abscesses.',
            'Per AAHA Dental Care Guidelines, daily brushing using enzymatic canine toothpaste remains the gold standard, paired periodically with anesthetized professional scaling and full-mouth dental X-rays (which reveal root problems completely invisible above the gumline).',
          ],
        },
      ],
      stepsTitle: 'Gentle Home Tooth-Brushing Habits',
      steps: [
        'Let your dog lick poultry-flavored canine toothpaste straight off your fingertip for 3 days.',
        'Touch a soft finger brush lightly along outer upper premolars for 3 seconds, then reward.',
        'Focus smoothly on outer cheek-facing surfaces where plaque collects fastest.',
        'Avoid “anesthesia-free” cosmetic scraping—it polishes visible crowns while leaving deep painful infection untouched beneath gums.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Fresh Breath, Renewed Playfulness',
        narrative:
          'An eight-year-old Beagle gradually stopped playing tug and seemed cranky near his chin. A professional vet dental exam found two fractured hidden molars under tartar. Post-extraction healing restored exuberant puppy-like wrestling and eliminated foul breath completely.',
        outcome: 'Addressing silent oral pain gave back years of comfort.',
      },
      expertTips: [
        'Apply the thumbnail test to any chew toy: if you cannot gently indent it with a fingernail—or if striking your kneecap hurts—it is too hard for teeth!',
      ],
      commonMistakes: [
        'Using human toothpaste containing fluoride or toxic xylitol.',
        'Offering hard cow hooves, marrow bones, or antlers that crack carnassial teeth.',
      ],
      safetyPrecautions: [
        'Schedule prompt vet care for facial swelling beneath an eye (classic tooth-root abscess sign), bleeding gums, or foul halitosis.',
      ],
      quickSummary:
        'Daily canine brushing, safe nail-test chews, and periodic professional vet dental X-rays protect lifelong comfort and vital organ health.',
      exercise: {
        title: 'Five-Second Lip Lift',
        prompt: 'Lift your dog’s lip calmly today and note gum redness, brown tartar bands, or chipped edges. Log findings inside your Health Record.',
        checkpoints: ['Canine enzymatic paste stocked', 'Chew toys passed thumbnail test', 'Gumline checked calmly'],
      },
      referenceIds: ['aaha-dental', 'merck-vet'],
      indexTerms: ['Dental health', 'Periodontal disease', 'Tooth brushing', 'VOHC', 'Xylitol warning'],
    },
    {
      id: 'ch-3-7',
      partId: 3,
      chapterNumber: '3.7',
      globalIndex: 33,
      title: 'Ear, Eye and Skin Care',
      subtitle: 'Routine checks that stop infections, allergies, and hotspots before they spread',
      pageCount: 2,
      learningObjectives: [
        'Spot early signs of otitis (head shaking, dark waxy odor, ear scratching).',
        'Recognize eye emergencies requiring same-day veterinary review.',
        'Distinguish dry flaking, seasonal pollen itching, and moist bacterial hotspots.',
      ],
      sections: [
        {
          heading: 'L-Shaped Canals and Delicate Corneas',
          paragraphs: [
            'Dogs possess deep L-shaped ear canals that easily trap warm moisture after swimming or bathing—especially inside floppy-eared breeds like Cocker Spaniels, Beagles, and Retrievers. Only clean ears gently using a veterinarian-approved pH-balanced drying wash when dirty or wet; over-cleaning healthy ears irritates protective wax.',
            'Treat every sudden eye symptom—squinting, pawing, cloudiness, redness, or thick colored discharge—as urgent. Corneal scratches deteriorate within hours and should never receive leftover human eye drops containing steroids, which drastically worsen ulcers.',
          ],
        },
      ],
      stepsTitle: 'Gentle Ear Cleaning Protocol',
      steps: [
        'Warm the vet ear cleanser gently in your hands so cold fluid does not startle your dog.',
        'Squeeze recommended cleanser gently into the canal without touching the bottle tip to inflamed skin.',
        'Massage the soft cartilage base below the ear flap for 20 seconds until hearing a quiet squish.',
        'Step back smoothly to let your dog shake out loosened debris, then wipe outer folds gently with soft gauze.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Preventing Monsoon Ear Yeast',
        narrative:
          'A Golden Retriever developed itchy dark-brown ear yeast every humid August. Adding gentle towel-patting plus vet drying cleanser immediately after every bath or rainy walk eliminated repeat infections completely.',
        outcome: 'Dry, airy maintenance broke the infection cycle.',
      },
      expertTips: [
        'Part thick fur around neck folds and tail bases during humid seasons to spot reddened damp hotspots early.',
      ],
      commonMistakes: [
        'Inserting cotton swabs (Q-tips) deep down the ear canal, compacting debris against the eardrum.',
        'Applying leftover steroid creams or harsh hydrogen peroxide directly to open sores.',
      ],
      safetyPrecautions: [
        'Never pour alcohol, vinegar, or home oils into a red painful ear—if the eardrum is ruptured, cleaners cause severe pain and deafness.',
      ],
      quickSummary:
        'Routine dry visual checks protect delicate ears, fragile corneas, and allergy-prone skin—with prompt clinical triage for squinting eyes or foul-smelling ears.',
      exercise: {
        title: 'Look-and-Smell Weekly Audit',
        prompt: 'Check eye clarity, outer ear color/odor, and parting fur around elbows and paws calmly during brushing today.',
        checkpoints: ['Zero cotton swabs used', 'Vet-approved wash only', 'No leftover human drops stocked'],
      },
      referenceIds: ['merck-vet', 'avma-general'],
      indexTerms: ['Ear infection', 'Corneal ulcer', 'Hotspots', 'Allergies', 'Skin care'],
    },
    {
      id: 'ch-3-8',
      partId: 3,
      chapterNumber: '3.8',
      globalIndex: 34,
      title: 'Digestive System and Common Problems',
      subtitle: 'Understanding stool quality, sudden vomiting, bloat emergencies, and gentle transitions',
      pageCount: 2,
      learningObjectives: [
        'Evaluate canine stool consistency and color as helpful digestive clues.',
        'Transition diets smoothly over 7 days to protect gut flora.',
        'Recognize GDV (bloat) as an immediate life-threatening surgical emergency.',
      ],
      sections: [
        {
          heading: 'Decoding Stools and Urgent GI Signals',
          paragraphs: [
            'Healthy canine stool is moist, firm, segmented, and leaves minimal residue on grass. Occasional mild soft stool after scavenging may resolve quickly with veterinary guidance, yet persistent diarrhea, black tarry stool (upper GI bleeding), bright blood, lethargy, or repeated vomiting warrant immediate veterinary care—especially in puppies and seniors who dehydrate dangerously fast.',
            'Deep-chested giant and large breeds (Great Danes, German Shepherds, Dobermans, Standard Poodles) carry risk of Gastric Dilatation-Volvulus (GDV / bloat), where the stomach fills rapidly with gas and twists shut. Restless pacing, unproductive retching, frantic drooling, and a tight drum-like abdomen demand an immediate sprint to an emergency surgical hospital.',
          ],
        },
      ],
      stepsTitle: 'Seven-Day Safe Diet Transition',
      steps: [
        'Days 1–2: 75% current food + 25% new food.',
        'Days 3–4: 50% current food + 50% new food.',
        'Days 5–6: 25% current food + 75% new food.',
        'Day 7+: 100% new food (extend to 10–14 days for sensitive stomachs).',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Spotting Unproductive Retching',
        narrative:
          'When a seven-year-old Doberman paced wildly after dinner trying repeatedly to vomit with only foamy saliva emerging, his guardian recognized classic bloat signs immediately and rushed to the 24-hour hospital within 25 minutes—saving his life.',
        outcome: 'Speed and symptom recognition defeat GDV emergencies.',
      },
      expertTips: [
        'Slow rapid gulpers down using silicone maze bowls or scattered kibble rather than rushing massive single daily meals.',
      ],
      commonMistakes: [
        'Withholding water during vomiting/diarrhea without vet instruction—this worsens dehydration.',
        'Giving human ibuprofen, aspirin, or Pepto-Bismol without veterinary dosing.',
      ],
      safetyPrecautions: [
        'Unproductive retching + swollen hard belly + pacing = GO TO EMERGENCY VET NOW.',
      ],
      quickSummary:
        'Gradual diet transitions, fresh hydration, honest stool tracking, and instant emergency awareness for bloat and dehydration keep canine digestion resilient.',
      exercise: {
        title: 'Meal Speed & Stool Check',
        prompt: 'Check how fast your dog finishes dinner (under 60 seconds? add a slow feeder) and note normal healthy stool color/firmness baseline.',
        checkpoints: ['7-day transition rule noted', 'GDV signs shared with family', 'Emergency clinic route known'],
      },
      referenceIds: ['merck-vet', 'avma-general'],
      indexTerms: ['Digestion', 'Bloat', 'GDV', 'Stool score', 'Diet transition'],
    },
    {
      id: 'ch-3-9',
      partId: 3,
      chapterNumber: '3.9',
      globalIndex: 35,
      title: 'Joint Health and Mobility',
      subtitle: 'Supporting hips, elbows, spines, and graceful aging through smart weight and movement',
      pageCount: 2,
      learningObjectives: [
        'Identify lean body weight as the single strongest protector against osteoarthritis.',
        'Modify slick home floors, stairs, and jumps to protect joints across life stages.',
        'Understand evidence-based veterinary pain plans beyond over-the-counter supplements.',
      ],
      sections: [
        {
          heading: 'Lean Bodies Move Further, Longer',
          paragraphs: [
            'Orthopedic issues—including hip dysplasia, elbow dysplasia, patellar luxation, cruciate ligament tears, and intervertebral disc disease (IVDD)—rank among the most common sources of chronic pain. Landmark research (Kealy et al., 2002) demonstrated that keeping dogs lean dramatically delays arthritis onset and lengthens healthy median lifespan.',
            'Protect cartilage early with daily controlled low-impact movement (steady brisk walks, gentle swimming), non-slip rugs on polished tile or hardwood, ramps beside sofas and car trunks, and early veterinary diagnosis if subtle stiffness, bunny-hopping, or hesitation on stairs emerges.',
          ],
        },
      ],
      stepsTitle: 'Joint-Smart Home Modifications',
      steps: [
        'Lay non-slip washable runners along main marble, tile, or laminate walking paths.',
        'Introduce low-angle carpeted ramps for beds, sofas, and SUV tailgates—especially for Dachshunds and large/senior dogs.',
        'Trim excess paw-pad fur regularly so rubber toe pads grip smoothly.',
        'Ask your veterinarian about evidence-backed pain control, omega-3 EPA/DHA dosing, and physiotherapy.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Four Yoga Mats Changed Everything',
        narrative:
          'An eleven-year-old Golden Retriever struggled nervously rising from polished granite living-room floors. Placing four inexpensive non-slip cotton runners along her path to water and garden doors restored confident strides overnight.',
        outcome: 'Traction immediately eliminated daily fear of slipping.',
      },
      expertTips: [
        'Regular short daily walks nourish joint cartilage far better than resting all week and sprinting furiously on Sundays.',
      ],
      commonMistakes: [
        'Assuming supplements alone replace proper weight loss or proven veterinary pain medicine.',
        'Giving human ibuprofen, naproxen, or paracetamol (acetaminophen)—all are dangerously toxic to dogs.',
      ],
      safetyPrecautions: [
        'Seek immediate veterinary neurology assessment if hind-limb dragging, sudden knuckling, or acute back-arching pain appears (IVDD emergency).',
      ],
      quickSummary:
        'Lean body condition, steady low-impact movement, non-slip home traction, ramps, and veterinarian-guided pain plans keep joints comfortable across decades.',
      exercise: {
        title: 'Slip-Zone Audit',
        prompt: 'Watch your dog walk briskly through the house today; note every spot where paws splay or slip and add one traction mat.',
        checkpoints: ['Assessed slick floors', 'Trimmed toe-tuft hair', 'Reviewed healthy jump height'],
      },
      referenceIds: ['kealy-obesity', 'merck-vet', 'aaha-lifestyle'],
      indexTerms: ['Joint health', 'Arthritis', 'Hip dysplasia', 'IVDD', 'Ramps'],
    },
    {
      id: 'ch-3-10',
      partId: 3,
      chapterNumber: '3.10',
      globalIndex: 36,
      title: 'Recognizing Pain and Illness',
      subtitle: 'Catching quiet whispers of discomfort long before dogs cry out',
      pageCount: 2,
      learningObjectives: [
        'Recognize subtle behavioral pain signals beyond limping or whining.',
        'Use short phone videos to help veterinarians diagnose intermittent stiffness accurately.',
        'Act swiftly on universal emergency triage red flags.',
      ],
      sections: [
        {
          heading: 'Stoic Animals Speak Softly',
          paragraphs: [
            'Most dogs rarely whimper or scream during chronic arthritis, toothaches, or mild abdominal discomfort. Instead, pain whispers through behavior shifts: unexpected irritability during petting, lagging behind on walks, licking one joint incessantly, hunched posture, altered sleeping positions, night restlessness, or refusing stairs.',
            'Because adrenaline frequently masks limping inside busy veterinary exam rooms, record a calm 20-second smartphone video of the weird gait, tremor, or cough at home to share straight with your vet.',
          ],
        },
      ],
      stepsTitle: 'Immediate Red-Flag Triage Checklist',
      steps: [
        'Go straight to an emergency vet for: collapsed state, pale/blue gums, extreme panting/gasping, seizures >2 min, bloated hard belly, severe bleeding, or known toxin ingestion.',
        'Call same-day for: squinting eyes, persistent vomiting (>2–3×), bloody stool, inability to urinate, or sudden severe lameness.',
        'Book routine consult within days for: subtle stiffness, mild ear odor, gradual weight shifts, or new lumps.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'The Grumpy Rescue Wasn’t Mean',
        narrative:
          'A calm six-year-old Spaniel suddenly snapped when lifted into the car. Instead of punishing the snap, his guardian filmed his hesitant back jump and visited the clinic—discovering early spinal inflammation. Pain treatment restored his gentle affectionate self within days.',
        outcome: 'Treating sudden behavior shifts as medical clues protected both trust and health.',
      },
      expertTips: [
        'Keep a tiny quarterly body map noting size and location of benign lumps so growth changes stand out clearly.',
      ],
      commonMistakes: [
        'Waiting “one more week” during painful ear scratching, squinting eyes, or urinary straining.',
      ],
      safetyPrecautions: [
        'Never administer leftover human painkillers while waiting for a vet appointment.',
      ],
      quickSummary:
        'Subtle behavior changes—hiding, licking joints, lagging, or snapping—are frequently cries for medical relief. Home videos sharpen clinical diagnosis dramatically.',
      exercise: {
        title: '30-Second Gait & Behavior Check',
        prompt: 'Record one quick baseline video of your healthy dog walking smoothly toward and away from you today so you always have a visual comparison.',
        checkpoints: ['Red-flag card posted on fridge', 'Baseline gait video saved', 'Body-map lump tracker started'],
      },
      referenceIds: ['merck-vet', 'aaha-lifestyle', 'rspca-welfare'],
      indexTerms: ['Pain signs', 'Emergency triage', 'Stoicism', 'Lameness video'],
    },
    {
      id: 'ch-3-11',
      partId: 3,
      chapterNumber: '3.11',
      globalIndex: 37,
      title: 'Veterinary Checkups',
      subtitle: 'Building a collaborative relationship with your clinic across every life stage',
      pageCount: 2,
      learningObjectives: [
        'Prepare organized questions, weight logs, and stool samples for productive exams.',
        'Create calm cooperative clinic visits using Fear-Free principles.',
        'Plan appropriate screening frequencies for puppies, adults, and seniors.',
      ],
      sections: [
        {
          heading: 'Partnering With Your Veterinarian',
          paragraphs: [
            'Routine wellness checkups are far more than quick vaccine appointments—they give clinicians hands-on heart/lung auscultation, lymph node palpation, dental inspection, weight/BCS tracking, and baseline blood chemistry panels that catch silent kidney, liver, or thyroid trends years before outward collapse.',
            'Prepare ahead to make every consultation calmer and sharper: carry a snug harness, high-value treats, written notes listing food brand/exact grams, preventive dates, and any quirky videos or behavior changes.',
          ],
        },
      ],
      stepsTitle: 'Stress-Low Clinic Visit Routine',
      steps: [
        'Stop by for brief “happy visits” between appointments—just step on the scale, eat cheese, and leave!',
        'Carry a non-slip bath towel to place atop slippery stainless exam tables.',
        'Bring three concise written questions covering diet, parasites, and any subtle habits.',
        'Confirm clear written discharge instructions and emergency after-hours callbacks before departing.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Two Happy Visits Ended Lobby Trembling',
        narrative:
          'A rescue Beagle shivered fiercely every time clinic doors opened. Visiting twice purely for five-minute weigh-ins filled with soft cheese—zero needles—transformed subsequent annual exams into wagging visits.',
        outcome: 'Positive clinic rehearsal lowers heart rates and sharpens physical exam accuracy.',
      },
      expertTips: [
        'Ask honestly about projected estimates and diagnostic priorities—good clinics appreciate open transparent budgeting.',
      ],
      commonMistakes: [
        'Skipping annual checkups simply because your dog “looks fine” inside the living room.',
      ],
      safetyPrecautions: [
        'Keep dogs leashed tightly and cats safely enclosed inside carriers inside every clinic reception room.',
      ],
      quickSummary:
        'Annual adult and semiannual senior exams catch silent diseases early. Happy visits, non-slip towels, and written notes build lasting collaborative care.',
      exercise: {
        title: 'Next Vet Visit Folder',
        prompt: 'Gather diet name, daily gram amount, parasite prevention brands, and two questions into one clear note for your next scheduled check.',
        checkpoints: ['Weight trend checked', 'Questions listed concisely', 'Happy-visit plan noted'],
      },
      referenceIds: ['aaha-lifestyle', 'avma-general'],
      indexTerms: ['Veterinary checkup', 'Fear-Free', 'Happy visits', 'Senior bloodwork'],
    },
    {
      id: 'ch-3-12',
      partId: 3,
      chapterNumber: '3.12',
      globalIndex: 38,
      title: 'First Aid and Emergency Preparedness',
      subtitle: 'Practical stabilization skills to protect life on the way to professional care',
      pageCount: 2,
      diagramId: 'emergency-triage',
      learningObjectives: [
        'Assemble a practical home and travel canine first aid kit.',
        'Stabilize minor cuts, bleeding, choking, and shock safely while traveling to a clinic.',
        'Know what NEVER to attempt at home.',
      ],
      sections: [
        {
          heading: 'First Aid Buys Time — Not Replacement Medicine',
          paragraphs: [
            'The sole goal of veterinary first aid is safe stabilization and rapid transport to a qualified hospital—never DIY home surgery. Even injured loving dogs may reflexively bite out of sharp shock, so always assess personal safety first and slip on a soft fabric muzzle loop ONLY if breathing is unobstructed and vomiting is absent.',
            'Keep one compact kit permanently inside your home cabinet and one mini pouch inside your travel bag: sterile gauze pads, non-stick dressings, self-adhering vet wrap (never too tight!), saline eyewash, digital thermometer, blunt bandage scissors, tick hook, clean blanket stretcher, and printed 24-hour emergency directions.',
          ],
        },
      ],
      stepsTitle: 'Core Emergency Stabilization Actions',
      steps: [
        'Bleeding wound: Apply firm direct clean gauze pressure for 3–5 continuous minutes; layer extra pads without peeking prematurely.',
        'Eye irritant: Flush gently with plain sterile saline solution; prevent paw rubbing with a recovery cone.',
        'Shock/Injury transport: Slide calmly onto a flat sturdy blanket or board keeping spine aligned; keep warm (not hot).',
        'Call the emergency clinic while en route so staff clear a triage table instantly.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Quick Glass-Cut Control',
        narrative:
          'When a Golden Retriever stepped onto broken glass in a park, his guardian grabbed her backpack vet wrap and sterile gauze, pressed firmly for four minutes without tearing off soaked cloth, wrapped lightly snug, and drove straight to the vet—limiting blood loss safely.',
        outcome: 'Prepared gear and calm steady pressure prevented shock before sutures.',
      },
      expertTips: [
        'Test bandage tightness with the two-finger rule: check toes frequently for swelling or coldness.',
      ],
      commonMistakes: [
        'Inducing vomiting at home with salt water or peroxide WITHOUT direct veterinary poison-control instruction (dangerous with caustics or sharp items!).',
        'Using tourniquets improperly on minor limb cuts.',
      ],
      safetyPrecautions: [
        'Never leave a soft muzzle tie on a panting, unconscious, or vomiting animal.',
      ],
      quickSummary:
        'A stocked first aid kit, calm direct bleeding pressure, safe flat transport, and advance emergency calls save precious minutes during crises.',
      exercise: {
        title: 'Home Kit Audit',
        prompt: 'Gather gauze, saline, vet wrap, tick tool, blunt scissors, and printed emergency contact numbers into one labeled waterproof pouch today.',
        checkpoints: ['Gauze & vet wrap stocked', '24-hour vet address printed', 'No salt-water induction noted'],
      },
      referenceIds: ['merck-vet', 'avma-general'],
      indexTerms: ['First aid', 'Emergency kit', 'Bleeding control', 'Shock transport'],
    },
    {
      id: 'ch-3-13',
      partId: 3,
      chapterNumber: '3.13',
      globalIndex: 39,
      title: 'Poisonous Foods and Household Substances',
      subtitle: 'High-risk kitchen foods, medicines, plants, and rapid toxicity action',
      pageCount: 2,
      learningObjectives: [
        'Identify severe canine toxins including xylitol, grapes/raisins, chocolate, alliums, and NSAIDs.',
        'Keep household chemical storage and festive sweets securely out of nose reach.',
        'Act immediately with exact weight, substance, and timing data.',
      ],
      sections: [
        {
          heading: 'Everyday Human Items That Can Kill Quickly',
          paragraphs: [
            'Dogs process several everyday human ingredients completely differently than people. Tiny traces of xylitol (birch sugar found in sugar-free gums, mints, and some peanut butters) trigger catastrophic insulin crashes and acute liver failure. Grapes and raisins can cause unpredictable kidney failure. Chocolate (especially dark baking cocoa) delivers toxic theobromine. Onions, garlic, and chives injure red blood cells.',
            'Beyond kitchens, rat baits, slug pellets, antifreeze, lily pollen (even more deadly to cats), sago palms, essential oil diffusers, and dropped human painkillers (ibuprofen, paracetamol) account for thousands of emergency admissions annually.',
          ],
          table: {
            caption: 'Table 3.4 — High-Risk Household & Food Toxins (ASPCA Reference)',
            headers: ['Toxin', 'Common Source', 'Primary Risk'],
            rows: [
              ['Xylitol (Birch sugar)', 'Sugar-free gum, mints, low-cal peanut butter', 'Severe low blood sugar, seizures, liver failure'],
              ['Grapes, Raisins, Currants', 'Fruit bowls, trail mix, plum cakes', 'Acute unpredictable kidney injury'],
              ['Chocolate / Cocoa', 'Dark bars, baking cocoa, brownies', 'Racing heart, tremors, seizures'],
              ['Onions, Garlic, Leeks', 'Curries, gravies, powdered spices', 'Oxidative red blood cell destruction (anemia)'],
              ['NSAIDs / Paracetamol', 'Human pain/fever tablets', 'Stomach ulcers, kidney/liver collapse'],
            ],
          },
        },
      ],
      stepsTitle: 'Immediate Suspected Poison Protocol',
      steps: [
        'Remove remaining toxin safely out of reach and photograph the exact ingredient label and packaging.',
        'Estimate approximate amount eaten, exact time elapsed, and dog’s weight in kilograms.',
        'Call your veterinarian or emergency poison hotline IMMEDIATELY—do not wait for vomiting or wobble signs.',
        'Bring original packaging straight inside the clinic car.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Checking the Peanut Butter Jar First',
        narrative:
          'Before spooning peanut butter onto a puppy’s lick mat, a sharp guardian read the back panel and spotted “xylitol / birch sugar” in fine print. Switching to plain 100%-roasted-peanuts butter prevented a potentially fatal clinic emergency.',
        outcome: 'Reading labels takes three seconds and protects lives.',
      },
      expertTips: [
        'Remind festive guests kindly not to slip spicy curries, onion gravies, or raisin sweets under dining tables.',
      ],
      commonMistakes: [
        'Waiting “to see if he looks sick” after grape or xylitol ingestion—early treatment before symptoms saves organs.',
      ],
      safetyPrecautions: [
        'Store rat poison, phenyl floor cleaners, and human medicines behind child-locked elevated cabinets.',
      ],
      quickSummary:
        'Preventing access to xylitol, grapes, chocolate, alliums, human painkillers, and rodenticides—and calling immediately with exact labels—avoids devastating poisonings.',
      exercise: {
        title: 'Pantry & Medicine Sweep',
        prompt: 'Inspect your peanut butter jar, chewing gum storage, and low bathroom drawers tonight. Move all toxic items to high latched shelves.',
        checkpoints: ['Peanut butter confirmed xylitol-free', 'Low medicines secured', 'Festive guest warning noted'],
      },
      referenceIds: ['aspca-toxic', 'merck-vet'],
      indexTerms: ['Toxins', 'Xylitol', 'Grapes', 'Chocolate', 'Onions', 'Poison control'],
    },
    {
      id: 'ch-3-14',
      partId: 3,
      chapterNumber: '3.14',
      globalIndex: 40,
      title: 'Heatstroke and Seasonal Health Risks',
      subtitle: 'Surviving intense summers, humid monsoons, and chilly winters safely',
      pageCount: 2,
      learningObjectives: [
        'Prevent fatal heatstroke using pavement tests, shade, and cooling routines.',
        'Cool an overheated dog safely without triggering dangerous ice-water shock.',
        'Protect paws and skin across monsoon humidity and winter cold.',
      ],
      sections: [
        {
          heading: 'Dogs Cannot Sweat Away Heavy Heat',
          paragraphs: [
            'Dogs cool primarily through panting and minor sweat glands inside paw pads. Humid tropical summers (common across South Asia and warm coastal belts) trap heat fast—and parked cars turn deadly even on mild 22 °C (72 °F) days with windows cracked. Flat-faced, overweight, double-coated, senior, and very young dogs face drastically higher collapse risk.',
            'During wet monsoons, damp fur promotes fungal skin yeast, leptospirosis puddle exposure, and booming tick loads. In cold winters, short-coated breeds, puppies, and arthritic seniors benefit from cozy dry indoor bedding and gentle weather-protective coats outdoors.',
          ],
        },
      ],
      stepsTitle: 'Immediate Safe Cooling for Heat Stress',
      steps: [
        'Recognize flags: frantic heavy panting, thick ropey drool, bright brick-red gums, staggering, vomiting, or collapse.',
        'Move immediately into shade or air-conditioning; soak coat continuously in COOL (never freezing ice!) tap water.',
        'Aim an electric fan straight across wet fur to speed evaporation while driving immediately to a vet.',
        'Offer small cool water sips only if fully alert—never force water down a groggy throat.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'The Seven-Second Pavement Test',
        narrative:
          'At 11 a.m. in May, air felt tolerable, yet pressing the back of a hand flat on black asphalt stung painfully after four seconds. Shifting walks to 6:15 a.m. and 7:30 p.m. protected every paw pad from severe blisters.',
        outcome: 'Back-of-hand testing removes guesswork about street heat.',
      },
      expertTips: [
        'Remember: wet first, transport second—early active cooling dramatically elevates heatstroke survival.',
      ],
      commonMistakes: [
        'Leaving a dog inside a parked car “just for five minutes to buy milk.”',
        'Drape-covering an overheated dog with thick soaked towels—wet towels trap body heat unless constantly refreshed and fanned!',
      ],
      safetyPrecautions: [
        'Shave hygiene mats carefully, never strip healthy protective double coats bald against UV sunburn.',
      ],
      quickSummary:
        'Respect pavement heat, skip midday exertion in humidity, dry monsoon paws thoroughly, never leave dogs in parked cars, and cool immediately with cool tap water + airflow.',
      exercise: {
        title: 'Summer Safe-Walk Clock',
        prompt: 'Write down your morning/evening safe walk hours and practice the 7-second back-of-hand asphalt check before every warm walk.',
        checkpoints: ['7-second pavement test adopted', 'Cooling fan/water bottle packed', 'Monsoon paw towel placed by door'],
      },
      referenceIds: ['avma-general', 'rspca-welfare', 'merck-vet'],
      indexTerms: ['Heatstroke', 'Pavement test', 'Monsoon care', 'Winter comfort', 'Cooling'],
    },
    {
      id: 'ch-3-15',
      partId: 3,
      chapterNumber: '3.15',
      globalIndex: 41,
      title: 'Senior Dog Health Management',
      subtitle: 'Semiannual screening, cognitive care, and joyful comfort in the golden years',
      pageCount: 2,
      learningObjectives: [
        'Plan twice-yearly veterinary visits covering organ chemistry, blood pressure, and thyroid checks.',
        'Spot Canine Cognitive Dysfunction (CCD) clues early (night pacing, staring at walls).',
        'Balance gentle mobility preservation with dignity and comfort.',
      ],
      sections: [
        {
          heading: 'Proactive Care Extends Good Days',
          paragraphs: [
            'Large and giant breeds often enter senior wellness around ages 6–7, while smaller companions transition near 9–10. Because physiology changes faster during later years, shifting from annual to semiannual exams catches silent chronic kidney disease, cardiac murmurs, diabetes, and subtle osteoarthritis while interventions work best.',
            'Watch warmly for subtle Canine Cognitive Dysfunction (DISHAA): Disorientation, altered Interactions, Sleep-wake reversal, House-soiling, Activity shifts, and rising Anxiety. Environmental predictability, soft nightlights, orthopedic foam beds, and vet-approved dietary antioxidants brighten golden years remarkably.',
          ],
        },
      ],
      stepsTitle: 'Golden-Years Comfort Upgrade',
      steps: [
        'Book semiannual senior wellness bloodwork (CBC, kidney/liver panel, urinalysis) as standard routine.',
        'Elevate food/water bowls slightly only if comfortable for neck arthritis (verify with vet for deep-chested breeds).',
        'Place subtle amber nightlights near stairs and garden doors to aid aging vision.',
        'Maintain daily gentle calm sniff walks and cozy orthopedic floor beds.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Calmer Nights at Thirteen',
        narrative:
          'A senior Labrador paced anxiously at 2 a.m. whining beside doorways. Semiannual vet evaluation identified mild arthritis plus early CCD; pairing gentle evening pain relief, a cozy nightlight, and a warm morning sunlight routine restored peaceful full-night sleep.',
        outcome: 'Treating physical comfort and gentle sensory cues calmed night anxiety.',
      },
      expertTips: [
        'Measure quality of life objectively using a simple weekly score of appetite, comfort, curiosity, hygiene, and joy.',
      ],
      commonMistakes: [
        'Dismissing dramatic weight loss, excessive drinking, or stiffness purely as “just getting old.”',
      ],
      safetyPrecautions: [
        'Review every over-the-counter supplement directly with your veterinarian to prevent clashes with heart or kidney prescriptions.',
      ],
      quickSummary:
        'Twice-yearly screenings, gentle nightlights, orthopedic beds, lean weight, and attentive pain plans give aging dogs deeply comfortable golden years.',
      exercise: {
        title: 'Senior Comfort Walkaround',
        prompt: 'Inspect your senior dog’s sleeping corner, water access, and bathroom path for slippery gaps, steep steps, or harsh cold drafts.',
        checkpoints: ['Semiannual exam calendar set', 'Orthopedic cushion checked', 'Nightlight placed by stairs'],
      },
      referenceIds: ['aaha-lifestyle', 'merck-vet'],
      indexTerms: ['Senior health', 'CCD', 'DISHAA', 'Orthopedic bed', 'Semiannual exam'],
    },
    {
      id: 'ch-3-16',
      partId: 3,
      chapterNumber: '3.16',
      globalIndex: 42,
      title: 'Preventive Healthcare Checklist',
      subtitle: 'A clear yearly cadence unifying vaccines, dental care, parasites, and nutrition audits',
      pageCount: 2,
      learningObjectives: [
        'Run a realistic daily, monthly, quarterly, and annual preventive health rhythm.',
        'Keep unified records ready for boarding, insurance claims, and emergency handoffs.',
        'Spot slight trend drifts (weight, water intake, lumps) early.',
      ],
      sections: [
        {
          heading: 'Simple Cadence Beats Complicated Worry',
          paragraphs: [
            'Rather than juggling scattered advice, anchor preventive care inside four effortless buckets: Daily (fresh water, tooth brushing, stool check), Monthly (flea/tick/heartworm preventive, nose-to-tail scan, accurate weight trend), Quarterly (fecal/dental check-in, gear safety inspection), and Annual/Semiannual (comprehensive veterinary physical, core/non-core boosters, bloodwork panel).',
          ],
        },
      ],
      stepsTitle: 'Putting Your Annual Health Rhythm on Autopilot',
      steps: [
        'Sync parasite prevention and body-check notes to the 1st of every calendar month.',
        'Keep a single printed emergency summary taped inside the kitchen cabinet for pet sitters.',
        'Pair weight recording with Body Condition Score (BCS) every 30 days.',
        'Complete the interactive Preventive Health Tracker inside Part 12 of this book.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'One-Page Binder Saves Time',
        narrative:
          'When traveling urgently across town, a dog sitter handed the emergency vet a single laminated sheet listing exact weight, vaccine stamps, allergies, and usual vet phone number—shaving critical admission minutes.',
        outcome: 'Organized records empower fast safe medical decisions.',
      },
      expertTips: [
        'A quick monthly bathroom-scale check (you holding dog minus your own weight) catches silent 1–2 kg gains early.',
      ],
      commonMistakes: [
        'Forgetting preventative doses intermittently during winter—ticks and parasites survive indoor heating and mild climates year-round.',
      ],
      safetyPrecautions: [
        'Always verify medication storage temperatures and discard expired flea/dewormer packages safely.',
      ],
      quickSummary:
        'Unifying vaccines, dental care, weight tracking, and parasite coverage inside one crisp monthly/annual calendar turns proactive care into second nature.',
      exercise: {
        title: 'Build Your One-Page Health Summary',
        prompt: 'Complete the Dog Health Record Template inside Part 12 today including exact weight, microchip ID, current food grams, and vet contacts.',
        checkpoints: ['1st-of-month reminder active', 'Emergency sheet printed', 'Microchip contact verified online'],
      },
      referenceIds: ['aaha-lifestyle', 'wsava-vaccines', 'wsava-nutrition'],
      indexTerms: ['Preventive healthcare', 'Health record', 'Monthly check', 'Annual wellness'],
    },
  ],
};
