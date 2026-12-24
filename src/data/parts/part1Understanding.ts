import { BookPart } from '../types';

export const PART_1_UNDERSTANDING: BookPart = {
  id: 1,
  numeral: 'I',
  title: 'Understanding Dogs',
  shortTitle: 'Understanding Dogs',
  subtitle: 'Evolution, cognition, sensory perception, body language, and choosing the right canine companion',
  epigraph: 'To live well with another species begins not with demanding obedience, but with learning how that species perceives the world.',
  epigraphSource: 'Editorial Foreword Principle',
  overview:
    'Before a single cue is taught or a meal bowl is filled, every thoughtful guardian must understand the biological and social animal beside them. Part I traces how wolves diverged into companion dogs alongside human settlements, unpacks canine learning theory and emotional life, decodes subtle communication signals, and provides an honest framework for choosing a dog whose needs match your real daily life.',
  diagramId: 'body-language',
  chapters: [
    {
      id: 'ch-1-1',
      partId: 1,
      chapterNumber: '1.1',
      globalIndex: 1,
      title: 'Introduction to Dogs and Their Evolution',
      subtitle: 'From Pleistocene canids to the modern household companion',
      pageCount: 2,
      diagramId: 'canine-anatomy',
      learningObjectives: [
        'Explain the current genomic consensus on how domestic dogs diverged from ancestral gray wolves.',
        'Distinguish between artificial selection for work and natural adaptation around human settlements.',
        'Apply evolutionary awareness to everyday expectations of sniffing, scavenging, and social rest.',
      ],
      sections: [
        {
          heading: 'An Ancient Partnership Shaped by Ecology',
          paragraphs: [
            'The domestic dog (Canis lupus familiaris) holds a unique biological position as the first animal species domesticated by humans. Genomic sequencing studies indicate that modern dogs and modern gray wolves share a common extinct wolf ancestor, with divergence occurring tens of thousands of years ago before the rise of settled agriculture.',
            'Crucially, early domestication did not begin with people capturing fierce adult wolves and forcing them into obedience. Instead, the self-domestication or commensal pathway hypothesis suggests that less fearful, lower-stress canids gained reliable calories by scavenging near hunter-gatherer camps. Over generations, calmer temperaments, flexible digestion, and sharper attention to human gestures conferred real survival advantages.',
          ],
        },
        {
          heading: 'Why Evolution Still Shows Up on Your Evening Walk',
          paragraphs: [
            'Dogs carry millions of olfactory receptors and dedicate a remarkably large share of brain tissue to decoding scent molecules. What looks like stubbornness on a sidewalk is often a dog reading chemical mail left by neighbors, rain, wildlife, and stress hormones. Likewise, behaviors people label as nuisance—digging to rest in cool soil, patrolling a doorway, or chewing fibrous objects—reflect deep ancestral motor patterns.',
            'Recognizing these instincts replaces frustration with intelligent management. When we offer structured sniffing, safe chewing outlets, and predictable social routines, we honor the animal biology that makes dogs such extraordinary companions in the first place.',
          ],
          table: {
            caption: 'Table 1.1 — Evolutionary Traits and Modern Home Equivalents',
            headers: ['Ancestral Trait', 'Ecological Purpose', 'Constructive Modern Outlet'],
            rows: [
              ['Olfactory exploration', 'Locating food, tracking mates, mapping territory', 'Decompression walks & scent scatter games'],
              ['Crepuscular activity peaks', 'Conserving energy during midday heat', 'Morning and evening structured exercise'],
              ['Scavenging & dissecting', 'Opportunistic calorie acquisition', 'Stuffed puzzle feeders & safe chew toys'],
              ['Social proximity', 'Cooperation, warmth, and alarm signaling', 'Calm indoor settle mats near family rooms'],
            ],
          },
        },
      ],
      stepsTitle: 'Translating Evolutionary Insight into Daily Care',
      steps: [
        'Observe your dog during one unstructured day and note peak alert hours versus natural nap windows.',
        'Replace at least ten minutes of hurried sidewalk marching with a slow, loose-leash scent walk.',
        'Provide species-appropriate outlets for natural chewing, digging, or foraging before problem habits form.',
        'Audit home expectations: ask whether a frustrating habit is defiance or an unmet biological need.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'The Midday Digging Mystery in Pune',
        narrative:
          'A two-year-old Indie mix kept excavating cool soil beneath veranda planters every afternoon. Her family initially assumed boredom or spite. When they shifted her outdoor play to 6:30 a.m., added a shaded breathable cot indoors, and placed a designated sandbox filled with buried rubber toys, destructive digging stopped within ten days.',
        outcome: 'Addressing thermoregulation and natural foraging eliminated the conflict without punishment.',
      },
      expertTips: [
        'Think of sniffing as reading the morning newspaper: ten minutes of rich scent work often relaxes a dog more than thirty minutes of frantic fetch.',
        'Honor a dog’s circadian need for 12–14 hours of quality rest daily (and 18–20 hours for young puppies).',
      ],
      commonMistakes: [
        'Treating dogs as miniature wolves competing for household rank — modern behavioral science rejects strict dominance hierarchies between humans and companion dogs.',
        'Expecting a dog to stay stimulated solely inside four walls with zero sensory variety.',
      ],
      safetyPrecautions: [
        'Never leave edible garbage, compost piles, or garden chemicals accessible to a naturally scavenging animal.',
        'Consult a veterinarian if sudden soil-eating (pica) appears, as it can signal nutritional or gastrointestinal issues.',
      ],
      quickSummary:
        'Dogs evolved alongside humans through mutual benefit, calmer stress responses, and acute social reading. Understanding inherited sensory and foraging drives lets us design humane homes where dogs genuinely thrive.',
      exercise: {
        title: 'Daily Instinct Audit',
        prompt: 'Record three moments today when your dog displayed an ancestral instinct (sniffing, alert barking, resting in a corner, chewing). Write one constructive outlet you can offer for each.',
        checkpoints: [
          'Identified peak morning/evening energy window',
          'Added one dedicated slow sniff session',
          'Verified safe resting spot away from direct heat or foot traffic',
        ],
      },
      referenceIds: ['freedman-domestication', 'horowitz-olfaction', 'rspca-welfare'],
      indexTerms: ['Evolution', 'Domestication', 'Olfaction', 'Instincts', 'Commensal pathway'],
    },
    {
      id: 'ch-1-2',
      partId: 1,
      chapterNumber: '1.2',
      globalIndex: 2,
      title: 'History of Dogs and Their Relationship with Humans',
      subtitle: 'Working allies, cultural guardians, and the modern family member',
      pageCount: 2,
      learningObjectives: [
        'Trace major historical roles dogs filled across herding, guarding, hunting, transport, and companionship.',
        'Recognize how regional climates and cultures shaped diverse working types, including South Asian landraces.',
        'Understand how rapid urbanization changed daily physical and social demands on dogs.',
      ],
      sections: [
        {
          heading: 'From Camp Sentinels to Specialized Working Breeds',
          paragraphs: [
            'Across archaeological sites in Eurasia, Africa, and the Americas, dog burials alongside humans demonstrate emotional bonds extending back well over 12,000 years. As agriculture reshaped human settlements, people began selectively encouraging distinct working traits: keen scent trailing for recovery, steadiness and stamina for livestock herding, thick weatherproof coats for arctic transport, and agile sight-hunting speed across open plains.',
            'In the Indian subcontinent, ancient epics and regional farming traditions document resilient indigenous hounds and village companions adapted to monsoon humidity, intense summer heat, and close coexistence with bustling towns. Unlike modern pedigree clubs that crystallized formal closed studbooks only in the nineteenth century, historical working populations prioritized sound health, adaptability, and practical intelligence.',
          ],
        },
        {
          heading: 'The Shift to Apartment Companionship',
          paragraphs: [
            'In a remarkably short evolutionary blink—less than a century—many dogs transitioned from roaming farms and patrolling courtyards to spending long weekdays inside high-rise apartments. The mismatch between a working breed’s historical job and a quiet urban living room drives a large percentage of modern behavioral complaints.',
            'Yet the human-canine bond has never been deeper. Therapy dogs visit hospitals, assistance dogs transform daily independence for people with disabilities, and companion dogs buffer loneliness worldwide. Meeting this modern partnership responsibly means compensating intentionally for the movement, mental novelty, and social contact urban living removes.',
          ],
        },
      ],
      stepsTitle: 'Honoring Your Dog’s Heritage Job',
      steps: [
        'Identify the historical job category closest to your dog (retriever, herder, terrier, sighthound, scent hound, guardian, or versatile landrace).',
        'Design one weekly activity that mimics the safe, fun portion of that job (e.g., hidden ball search for retrievers or puzzle box demolition for terriers).',
        'Balance active outings with calm indoor decompression so high-drive breeds learn an off-switch.',
        'Appreciate cultural context when living with free-roaming neighborhood dogs, practicing respectful distance and vaccination advocacy.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Channeling Herding Energy in Bengaluru',
        narrative:
          'A young Border Collie mix living in a third-floor apartment nipped at joggers’ heels and circled family members indoors. Once her guardian recognized herding stalk-chase-herd sequences, she introduced structured treibball rolling games and short scent-obedience drills twice daily, dramatically lowering heel-nipping within three weeks.',
        outcome: 'Giving a working brain structured puzzles preserved peace indoors.',
      },
      expertTips: [
        'The job does not have to be exhausting: ten minutes of precise retrieval or scent-sorting builds more satisfaction than an hour of chaotic ball tossing.',
        'Never judge mixed-breed or Indie dogs as less capable than purebreds; natural landraces frequently show exceptional problem-solving flexibility.',
      ],
      commonMistakes: [
        'Selecting a high-drive working breed purely for visual appearance or cinema popularity.',
        'Assuming large fenced yards automatically replace interactive time with the human family.',
      ],
      safetyPrecautions: [
        'Supervise all interactions between dogs and livestock, wildlife, or street vehicles—urban environments differ sharply from rural working fields.',
        'Respect local municipal guidelines on leash use and public safety.',
      ],
      quickSummary:
        'Thousands of years of working collaboration explain why dogs tune so intently to human expressions and routines. Urban guardians succeed when they creatively substitute safe modern jobs for ancestral tasks.',
      exercise: {
        title: 'Heritage Job Mapping',
        prompt: 'Write down your dog’s breed or closest physical type, note its historical work, and plan two ten-minute games this week that satisfy those natural motor patterns.',
        checkpoints: [
          'Researched historical purpose of dog type',
          'Created one indoor brain game',
          'Created one outdoor structured outlet',
        ],
      },
      referenceIds: ['freedman-domestication', 'akc-breeds', 'kci-india'],
      indexTerms: ['History', 'Working breeds', 'Landraces', 'Urban companionship', 'Herding'],
    },
    {
      id: 'ch-1-3',
      partId: 1,
      chapterNumber: '1.3',
      globalIndex: 3,
      title: 'Understanding Canine Psychology',
      subtitle: 'How dogs form habits, learn associations, and make decisions',
      pageCount: 2,
      learningObjectives: [
        'Distinguish classical conditioning (emotions) from operant conditioning (choices).',
        'Explain the four quadrants of learning and why veterinary behaviorists prioritize positive reinforcement.',
        'Recognize how chronic stress disrupts memory consolidation and calm learning.',
      ],
      sections: [
        {
          heading: 'Two Pillars of Learning: Associations and Consequences',
          paragraphs: [
            'Dogs are pragmatic, continuous learners—they are learning every waking minute, whether or not a formal training session is underway. Two well-documented behavioral principles govern most everyday learning. Classical conditioning builds emotional associations: the sound of a leash clip predicts a joyful park outing, while the rattle of nail clippers may predict discomfort if introduced abruptly.',
            'Operant conditioning governs voluntary choices based on immediate consequences. Behaviors that pay off in food, access, play, relief, or attention happen more often; behaviors that reliably fail to pay off gradually weaken. Timing matters profoundly: a reward delivered within one to two seconds links clearly to the action, while scolding a dog minutes after finding a chewed shoe teaches only that humans become unpredictable when a shoe appears on the floor.',
          ],
          table: {
            caption: 'Table 1.2 — Humane Application of Learning Principles',
            headers: ['Learning Concept', 'Simple Example', 'Effect on Future Behavior'],
            rows: [
              ['Positive Reinforcement (R+)', 'Offering a pea-sized treat immediately after a sit', 'Increases joyful, voluntary sitting'],
              ['Negative Punishment (P-)', 'Pausing play momentarily when teeth touch skin', 'Gently decreases mouthy play without fear'],
              ['Classical Counterconditioning', 'Pairing distant sound of thunder with calm high-value treats', 'Shifts emotion from panic toward calm expectation'],
              ['Aversive Punishment (P+)', 'Yelling, leash jerks, or shock collars', 'Suppresses behavior temporarily; elevates stress & aggression risk'],
            ],
          },
        },
        {
          heading: 'What Science Says About Stress and Aversive Tools',
          paragraphs: [
            'Peer-reviewed comparative research, including the landmark 2020 study by Vieira de Castro and colleagues, documented higher stress-related behaviors and elevated cortisol in dogs trained with aversive-based methods compared with reward-based training. Consequently, major veterinary organizations—including the American Veterinary Society of Animal Behavior (AVSAB)—explicitly endorse humane, reward-based methods as the standard of care.',
            'Learning requires psychological safety. When an animal is frightened, overheated, in pain, or flooded by overwhelming stimuli, the brain prioritizes survival reactions over polite recall or calm sitting.',
          ],
        },
      ],
      stepsTitle: 'Applying Clear Canine Psychology Every Day',
      steps: [
        'Track the exact antecedent (what triggered a behavior) and consequence (what kept it happening).',
        'Ask what you want the dog to DO instead of only listing what you want stopped.',
        'Deliver markers and rewards within two seconds so the brain connects cause and effect cleanly.',
        'Pause training immediately when signs of stress, frustration, or fatigue appear.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Why Jumping Kept Getting Stronger',
        narrative:
          'A golden Labrador bounced enthusiastically against every guest entering the hallway. Visitors pushed him away while laughing and repeating “No!”—inadvertently delivering touch, eye contact, and excitement right when his paws lifted. Shifting visitors to toss treats onto a flat mat behind them rewarded four paws on the floor and calmly ended jumping in two weeks.',
        outcome: 'Removing accidental reinforcement while paying an incompatible behavior solved the habit humanely.',
      },
      expertTips: [
        'Think in terms of reinforcement history: a dog repeats whatever has paid off most reliably in the past.',
        'Keep training sessions brief—three to five minutes—so dogs finish eager to play again tomorrow.',
      ],
      commonMistakes: [
        'Repeating a verbal cue five times (“Sit, sit, sit!”) until the cue loses meaning.',
        'Punishing a dog after returning home to a mess; the dog cannot connect the correction to an event from hours earlier.',
      ],
      safetyPrecautions: [
        'Avoid prong, choke, or shock collars, which carry well-documented risks of neck injury, fear escalation, and defensive biting.',
        'Rule out medical pain with a veterinarian before attributing sudden behavioral changes to stubbornness.',
      ],
      quickSummary:
        'Dogs learn continuously through emotional associations and immediate consequences. Reward-based training delivers reliable cooperation while protecting long-term trust and emotional welfare.',
      exercise: {
        title: 'ABC Behavior Journal',
        prompt: 'Choose one minor household habit you want to change. Write down the Antecedent (trigger), exact Behavior, and Consequence (what happened right after). Identify one safer reward-based alternative.',
        checkpoints: [
          'Identified trigger accurately',
          'Spotted accidental reinforcement',
          'Defined one calm replacement behavior',
        ],
      },
      referenceIds: ['avsab-training', 'vieira-de-castro', 'rspca-welfare'],
      indexTerms: ['Psychology', 'Operant conditioning', 'Classical conditioning', 'Positive reinforcement', 'Cortisol'],
    },
    {
      id: 'ch-1-4',
      partId: 1,
      chapterNumber: '1.4',
      globalIndex: 4,
      title: 'Dog Body Language and Communication',
      subtitle: 'Reading subtle whispers long before a growl or snap occurs',
      pageCount: 2,
      diagramId: 'body-language',
      learningObjectives: [
        'Interpret whole-body posture clusters rather than isolating a single tail wag.',
        'Recognize subtle appeasement and stress signals such as lip-licking, yawning, and whale eye.',
        'Respond respectfully to communication so dogs never feel pushed to escalate to biting.',
      ],
      sections: [
        {
          heading: 'Context and Clusters Matter More Than One Signal',
          paragraphs: [
            'Dogs communicate continuously with micro-adjustments of their ears, forehead muscles, eye whites, lip commissures, breathing pace, weight distribution, and tail carriage. One of the most persistent myths in pet care is that a wagging tail always means a friendly dog. A loose, sweeping, hip-swinging wag signals comfort; a high, stiff, rapid flag-like wag signals intense arousal and potential conflict.',
            'Always read from nose to tail within context. Does the spine look curved and soft, or rigid and leaning forward? Is the mouth slightly parted with relaxed cheeks, or clamped shut with tiny vertical wrinkles near the muzzle?',
          ],
          table: {
            caption: 'Table 1.3 — Everyday Canine Communication Clusters',
            headers: ['Emotional State', 'Key Body Signals', 'Appropriate Human Response'],
            rows: [
              ['Relaxed & Safe', 'Soft eyes, neutral ears, loose curving spine, natural tail sweep', 'Invite gentle interaction or allow restful calm'],
              ['Mild Stress / Appeasement', 'Lip-licking, sudden yawn, turning head away, sniff-ground displacement', 'Create extra space; pause petting or training pressure'],
              ['Fearful / Defensive', 'Tucked tail, pinned ears, lowered body, whale eye (visible white crescent)', 'Back away gently; never corner, hug, or loom over'],
              ['High Arousal / Alert', 'Forward lean, closed tight mouth, hard unblinking stare, stiff high tail', 'Increase distance calmly; redirect focus behind a visual barrier'],
            ],
          },
        },
        {
          heading: 'Never Punish a Growl',
          paragraphs: [
            'A growl is valuable information—it is a dog’s polite warning alarm asking for distance before feeling forced to defend itself. Punishing or silencing a growl does not remove the fear or discomfort underneath; it merely removes the warning system, greatly increasing the risk of an unexpected bite.',
            'Respecting early stress whispers teaches dogs that subtle communication works, building calm confidence around children, veterinary clinics, and unfamiliar streets.',
          ],
        },
      ],
      stepsTitle: 'The Three-Second Consent Test for Petting',
      steps: [
        'Invite softly with your side turned slightly rather than towering directly overhead.',
        'If the dog chooses to approach, pet gently along the chest or shoulder for three seconds.',
        'Pause completely and observe: leaning back in asks for more; stepping away, licking lips, or looking aside politely says enough.',
        'Respect every “no” immediately—this builds deep trust with both shy rescues and friendly puppies.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'The Quiet Sofa Warning',
        narrative:
          'Whenever relatives sat down and hugged a small Cavalier Spaniel, he froze, showed the whites of his eyes, and slowly licked his nose. Teaching visitors to offer calm hand-free presence while letting the dog sit beside them on his own terms eliminated the freezing and turned visits into relaxed naps.',
        outcome: 'Reading early appeasement signals prevented escalation before a snap ever occurred.',
      },
      expertTips: [
        'Film thirty seconds of your dog interacting with a friend and watch it muted: without voices, canine body language becomes strikingly clear.',
        'Teach children to notice “frozen statues” and “half-moon eyes” as immediate stop signs.',
      ],
      commonMistakes: [
        'Assuming dogs enjoy tight hugs around the neck; most dogs tolerate rather than enjoy restraint.',
        'Ignoring displacement sniffing or rapid panting when the room is actually cool.',
      ],
      safetyPrecautions: [
        'Never approach a tethered, eating, sleeping, or visibly cornered unfamiliar dog.',
        'Seek a qualified veterinary behaviorist immediately if hard staring, freezing, or snapping increases in frequency.',
      ],
      quickSummary:
        'Canine body language operates in quiet clusters long before barking or biting. Reading eyes, mouth tension, posture, and weight shift allows us to give space proactively and maintain safe households.',
      exercise: {
        title: 'Silent Observation Drill',
        prompt: 'Watch your dog for three five-minute periods today (resting, before a walk, near a noise) and log ear position, mouth softness, tail carriage, and weight shift.',
        checkpoints: [
          'Identified relaxed baseline posture',
          'Spotted at least one subtle calming signal',
          'Practiced the 3-second petting consent pause',
        ],
      },
      referenceIds: ['avsab-training', 'rspca-welfare', 'merck-vet'],
      indexTerms: ['Body language', 'Calming signals', 'Whale eye', 'Growling', 'Consent test'],
    },
    {
      id: 'ch-1-5',
      partId: 1,
      chapterNumber: '1.5',
      globalIndex: 5,
      title: 'Dog Emotions, Intelligence and Instincts',
      subtitle: 'Understanding affective states, problem solving, and sensory richness',
      pageCount: 2,
      learningObjectives: [
        'Describe primary canine emotions supported by comparative neuroscience and behavioral observation.',
        'Differentiate between adaptive, working/obedience, and instinctive intelligence.',
        'Avoid harmful anthropomorphism while honoring dogs as sentient emotional beings.',
      ],
      sections: [
        {
          heading: 'Sentient Emotional Worlds Without Human Complexity',
          paragraphs: [
            'Contemporary animal cognition confirms that dogs experience core affective states closely linked to survival and social bonding: joy, fear, frustration, attachment, curiosity, grief-like withdrawal after losing a companion, and relief. However, canine emotions are grounded in the present moment rather than complex human plots such as revenge, spite, or deliberate embarrassment.',
            'When a dog avoids eye contact after shredding a pillow, it is not confessing moral guilt—behavioral experiments show dogs display identical appeasement postures whenever a human looks angry, even when another person caused the mess. Understanding this truth softens daily frustration and keeps responses fair.',
          ],
        },
        {
          heading: 'Three Practical Dimensions of Canine Intelligence',
          paragraphs: [
            'Too many lists rank breeds solely by how fast they repeat obedience cues, unfairly labeling independent hounds or village landraces as stubborn. Real canine intelligence spans at least three dimensions: instinctive intelligence (built-in drives such as scent tracking or guarding), adaptive intelligence (creative independent problem solving), and working/obedience intelligence (eager responsiveness to human direction).',
            'A Mudhol Hound or Beagle may pause before obeying a sterile indoor cue yet navigate a complex outdoor scent puzzle effortlessly. Celebrating how each individual thinks turns training into collaboration.',
          ],
        },
      ],
      stepsTitle: 'Measuring Progress Through Emotional Safety',
      steps: [
        'Replace moral labels (“spiteful,” “stubborn,” “dominant”) with observable physical descriptions (“chewed shoe while alone,” “paused when wind blew”).',
        'Assess your dog’s emotional baseline before increasing task difficulty.',
        'Rotate three styles of enrichment weekly: sensory (scent), cognitive (puzzle), and social (calm play).',
        'Celebrate independent calm choices—such as lying down quietly during dinner—just as warmly as active tricks.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'The Misunderstood Beagle',
        narrative:
          'An adopter felt discouraged because his Beagle struggled to hold prolonged eye contact in formal heel drills compared to a neighbor’s Poodle. Introducing ten-minute backyard scent trails revealed astonishing focus, lowering evening restlessness and strengthening recall whenever tracking cues became part of the reward.',
        outcome: 'Matching activities to instinctive intelligence uncovered hidden brilliance.',
      },
      expertTips: [
        'A “guilty look” is an appeasement request asking for calm, not proof a dog understands moral wrongdoing.',
        'Notice what genuinely motivates your specific dog: praise, sniff access, food, tug, or simply space.',
      ],
      commonMistakes: [
        'Comparing a sensitive independent breed against a hyper-biddable retriever on identical timelines.',
        'Assuming older dogs stop being curious or emotionally responsive—enrichment supports aging brains.',
      ],
      safetyPrecautions: [
        'Never ignore sudden personality withdrawal, irritability, or confusion—these are classic medical flags requiring veterinary review.',
        'Monitor intense toy-obsession or shadow-chasing, which can cross into stressful compulsive patterns.',
      ],
      quickSummary:
        'Dogs feel rich present-moment emotions and express intelligence across instinct, problem-solving, and cooperation. Dropping guilt myths opens the door to compassionate, effective communication.',
      exercise: {
        title: 'Preference & Motivation Profile',
        prompt: 'Rank five safe rewards (sniffing a bush, soft cheese, rubber tug, gentle chest rub, verbal praise) by watching how eagerly your dog chooses each in a calm room.',
        checkpoints: [
          'Tested at least three non-food rewards',
          'Reframed one “stubborn” label into an observation',
          'Planned one nose-driven enrichment puzzle',
        ],
      },
      referenceIds: ['horowitz-olfaction', 'avsab-training', 'rspca-welfare'],
      indexTerms: ['Emotions', 'Intelligence', 'Anthropomorphism', 'Guilty look', 'Motivation'],
    },
    {
      id: 'ch-1-6',
      partId: 1,
      chapterNumber: '1.6',
      globalIndex: 6,
      title: 'Understanding Different Dog Breeds',
      subtitle: 'Genetic groups, physical conformation, and realistic lifestyle fit',
      pageCount: 2,
      learningObjectives: [
        'Summarize the functional origins of major global breed groups and regional native landraces.',
        'Recognize how body structure (flat faces, long backs, giant frames) shapes health and climate needs.',
        'Separate marketing labels from genuine breed tendencies.',
      ],
      sections: [
        {
          heading: 'Breed Tells You Probabilities, Never Guarantees',
          paragraphs: [
            'Kennel clubs worldwide organize purebred dogs into functional groups—Sporting/Gundogs, Hounds, Working, Herding, Terriers, Toys, and Non-Sporting/Utility—reflecting generations of selective breeding for particular motor patterns and sensitivities. Knowing a dog’s breed heritage helps forecast shedding volume, heat sensitivity, vocalization, bark volume, and typical exercise appetite.',
            'Yet individual variation inside every breed remains wide. Two littermates from the exact same pedigree may show markedly different noise sensitivity or sociability depending on early puppy development, maternal stress, nutrition, and daily household learning.',
          ],
        },
        {
          heading: 'Health-First Conformation Awareness',
          paragraphs: [
            'Extreme physical traits carry real medical consequences. Brachycephalic (flat-faced) breeds such as Pugs and French Bulldogs face higher risks of airway obstruction and heatstroke, especially in humid tropical summers. Giant breeds experience shorter lifespans and heightened orthopedic stress, while long-backed chondrodystrophic breeds require strict ramp support and weight control to protect intervertebral discs.',
            'Ethical stewardship means celebrating healthy athletic structure, transparent genetic screening, and climate-compatible companions—including resilient indigenous breeds like the Indian Pariah (Indie) and Mudhol Hound.',
          ],
        },
      ],
      stepsTitle: 'Evaluating Any Breed Objectively',
      steps: [
        'Research the breed’s two most common hereditary health conditions before falling in love with puppy photos.',
        'Speak with at least two experienced owners living in your actual climate and housing style.',
        'Calculate monthly grooming, food volume, and veterinary insurance/reserve expenses at full adult size.',
        'Compare pedigree needs against equally wonderful rescued mixed-breed and native Indian dogs.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Arctic Coat Meets Tropical Summer',
        narrative:
          'A family enchanted by Siberian Husky puppies considered bringing one to a humid coastal city with frequent power cuts. After calculating air-conditioning expenses, daily running needs, and heat-stress risks, they chose a sleek short-coated adult Indie rescue—saving thousands in cooling bills while gaining a dog naturally built for morning coastal walks.',
        outcome: 'Honoring climate biology prevented chronic discomfort for both dog and family.',
      },
      expertTips: [
        'Double-coated dogs regulate heat through air pockets; never shave a healthy double coat purely for summer cooling—consult a groomer on undercoat de-shedding instead.',
        'Look closely at health clearances (hips, elbows, eyes, cardiac) when considering any purebred puppy.',
      ],
      commonMistakes: [
        'Trusting “hypoallergenic” claims as absolute; no dog is 100% allergen-free, as allergens live in dander and saliva too.',
        'Believing small dogs never need training or daily walks—many small terriers have remarkable stamina.',
      ],
      safetyPrecautions: [
        'Monitor flat-faced dogs closely in warm or humid weather; panting difficulty, blue gums, or collapse are life-threatening emergencies.',
        'Avoid backyard breeders who refuse to show parents, vaccination logs, or clean living spaces.',
      ],
      quickSummary:
        'Breed heritage offers a helpful map of likely energy, coat, and health traits, though every dog remains a unique individual. Prioritize structural health and climate fit over trends.',
      exercise: {
        title: 'Climate & Coat Reality Check',
        prompt: 'List average summer highs and monsoon humidity in your city. Evaluate three breeds you admire against heat tolerance, indoor space, and weekly coat brushing hours.',
        checkpoints: [
          'Checked two hereditary health risks per breed',
          'Verified realistic grooming hours & costs',
          'Included at least one local/rescue option',
        ],
      },
      referenceIds: ['akc-breeds', 'kci-india', 'awbi-india'],
      indexTerms: ['Breed groups', 'Brachycephalic', 'Conformation', 'Hereditary health', 'Climate suitability'],
    },
    {
      id: 'ch-1-7',
      partId: 1,
      chapterNumber: '1.7',
      globalIndex: 7,
      title: 'How to Choose the Right Dog',
      subtitle: 'An honest readiness framework covering time, budget, space, and temperament',
      pageCount: 2,
      learningObjectives: [
        'Complete a realistic household readiness audit across schedule, finances, and allergies.',
        'Compare responsible breeders, shelters, and foster-to-adopt pathways ethically.',
        'Recognize red flags in commercial puppy mills and rushed online listings.',
      ],
      sections: [
        {
          heading: 'Matching Energy, Not Fantasy',
          paragraphs: [
            'The happiest adoptions begin by describing your ordinary Tuesday—not your dream vacation weekend. How many reliable hours can your household commit daily to walking, enrichment, feeding, brushing, and companionship? A dog who fits comfortably into your actual weekday rhythm brings deep joy; one demanding twice your available bandwidth strains everyone.',
            'Account honestly for lifetime costs as well. Beyond quality food and routine vaccinations, responsible planning sets aside an emergency veterinary buffer for unexpected injuries, dental cleanings, or senior joint medications across a 10–15 year commitment.',
          ],
          table: {
            caption: 'Table 1.4 — Household Lifestyle & Match Matrix',
            headers: ['Household Profile', 'Often Thrives With', 'Plan Extra Support For'],
            rows: [
              ['Quiet apartment, remote worker', 'Calm adult companion, Pug/Cavalier mix, laid-back Indie', 'Stairs, elevator etiquette, midday outdoor breaks'],
              ['Active runners & weekend hikers', 'Labrador, Vizsla, Mudhol Hound, athletic rescue', 'Heat safety, paw checks, post-growth joint protection'],
              ['First-time family with young kids', 'Steady adult dog tested around children, Golden/Beagle mix', 'Strict child supervision & dog-free safe zones'],
              ['Experienced handler seeking sport', 'Poodle, Border Collie, German Shepherd, working mix', 'High daily mental work & structured impulse control'],
            ],
          },
        },
        {
          heading: 'Adoption, Rescue, and Ethical Breeding',
          paragraphs: [
            'Adopting from a reputable shelter or foster-based rescue provides extraordinary insight: fosters can tell you how the dog sleeps through the night, handles traffic noise, and responds to strangers. If choosing a breeder, insist on visiting in person, meeting the mother in a clean low-stress space, reviewing veterinary health screening records, and signing a welfare-backed contract stating the breeder accepts the dog back if circumstances ever change.',
            'Walk away immediately from sellers offering shipping-crate puppies without meeting parents, separating pups younger than eight weeks, or pressuring you with urgency.',
          ],
        },
      ],
      stepsTitle: 'The Five-Step Responsible Selection Protocol',
      steps: [
        'Write down non-negotiable household limits: adult size, noise tolerance, shedding tolerance, and monthly budget.',
        'Check tenancy rules, building elevator policies, and allergy tests for every household member.',
        'Decide between puppy (intensive supervision) and calm adult dog (predictable temperament).',
        'Ask shelters or breeders structured questions about early socialization, health clearances, and daily routine.',
        'Prepare your home with bowls, leash, crate/bed, and veterinary contact BEFORE bringing the dog home.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Choosing Peace Over Cute Puppy Impulse',
        narrative:
          'Two busy doctors wanted their first dog but worked alternating ten-hour hospital shifts. Instead of purchasing an eight-week-old high-energy puppy requiring potty breaks every two hours, they fostered and adopted a calm four-year-old Golden Retriever mix comfortable sleeping securely between dog-walker visits.',
        outcome: 'Matching age and energy to real work hours created an effortless transition.',
      },
      expertTips: [
        'Whenever possible, arrange a short foster-to-adopt trial to watch true relaxed personality emerge once initial shelter stress settles.',
        'Budget for at least three foundational positive-reinforcement coaching sessions as part of your adoption cost.',
      ],
      commonMistakes: [
        'Acquiring a dog as a surprise gift for someone who did not consent to daily care.',
        'Focusing strictly on initial purchase price rather than ten-plus years of veterinary and nutrition costs.',
      ],
      safetyPrecautions: [
        'Never buy puppies younger than 8 weeks old; early maternal and litter separation impairs bite inhibition and emotional stability.',
        'Always verify local municipal registration laws and AWBI compliance if sourcing in India.',
      ],
      quickSummary:
        'A successful match hinges on honest weekday schedules, emergency budgets, health awareness, and ethical sourcing—not impulse photos. The right dog feels woven naturally into your family life.',
      exercise: {
        title: 'Ordinary Tuesday Readiness Sheet',
        prompt: 'Block out your realistic weekday from 6 a.m. to 11 p.m. Mark exact windows for walks, feeding, training, and solo hours, then estimate a monthly care + emergency fund budget.',
        checkpoints: [
          'Mapped weekday schedule with zero guesswork',
          'Confirmed landlord/family agreement in writing',
          'Estimated emergency vet reserve target',
        ],
      },
      referenceIds: ['awbi-india', 'rspca-welfare', 'avma-general'],
      indexTerms: ['Choosing a dog', 'Adoption', 'Ethical breeding', 'Readiness audit', 'Puppy mills'],
    },
    {
      id: 'ch-1-8',
      partId: 1,
      chapterNumber: '1.8',
      globalIndex: 8,
      title: 'Puppy vs Adult Dog vs Senior Dog',
      subtitle: 'Comparing joy, workload, predictability, and care across life stages',
      pageCount: 2,
      learningObjectives: [
        'Compare daily time demands, training goals, and predictability across puppies, adults, and seniors.',
        'Dispel the myth that adult or senior dogs cannot bond deeply or learn new cues.',
        'Match household experience level to the most supportive canine life stage.',
      ],
      sections: [
        {
          heading: 'Every Life Stage Brings Distinct Gifts',
          paragraphs: [
            'Puppies captivate everyone with soft paws and curiosity, yet they also represent the most labor-intensive chapter: interrupted sleep, potty trips every one to two hours, sharp teething nips, critical socialization deadlines, and constant supervision to prevent dangerous chewing. Raising a puppy well resembles caring for a fast-moving toddler for the first nine to twelve months.',
            'Adult dogs (typically 2 to 7 years depending on size) offer refreshing clarity. Their adult coat, frame, energy profile, and core temperament are largely visible, allowing accurate lifestyle pairing. Senior dogs (often 7+ years for large breeds, 9+ for small) bring serene companionship, gentle pacing, and profound gratitude—requiring thoughtful comfort adjustments and more frequent preventive bloodwork.',
          ],
          table: {
            caption: 'Table 1.5 — Honest Life Stage Comparison',
            headers: ['Factor', 'Puppy (8 wks–1 yr)', 'Adult (2–7 yrs)', 'Senior (7+ / 9+ yrs)'],
            rows: [
              ['Supervision load', 'Very high (constant eyes-on)', 'Moderate & predictable', 'Gentle; focus on mobility safety'],
              ['Potty reliability', 'Still developing', 'Usually established quickly', 'May need extra comfort breaks'],
              ['Energy bursts', 'High, erratic, frequent naps', 'Steady & structured', 'Shorter, calmer strolls'],
              ['Medical priority', 'Vaccines, deworming, spay/neuter plan', 'Annual wellness & dental care', 'Bi-annual checks, pain & organ screening'],
            ],
          },
        },
        {
          heading: 'Can You Really Teach an Old Dog New Tricks?',
          paragraphs: [
            'Yes—emphatically! Neuroplasticity continues throughout life. Senior dogs often learn polite cues faster than distractible teenagers because they possess superior impulse control and calmly value food rewards. Just keep sessions short, perform cues on non-slip rugs to protect aging joints, and adjust difficulty if hearing or vision softens.',
          ],
        },
      ],
      stepsTitle: 'Deciding Which Stage Fits Today',
      steps: [
        'Evaluate whether someone can supervise daytime potty breaks every 2–3 hours for the first four months.',
        'Assess household noise and physical mobility if stairs or bustling children are involved.',
        'Check your emotional readiness for higher senior veterinary monitoring if adopting an older companion.',
        'Choose honestly based on capacity today—not guilt or social media trends.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'The Quiet Writer and the Nine-Year-Old Pug',
        narrative:
          'A retired architect wanted calm morning coffee company without frantic puppy mouthing. Adopting a nine-year-old house-trained companion gave her gentle twice-daily 20-minute strolls, effortless evening naps, and instant emotional bonding—while she budgeted carefully for semiannual kidney and dental screenings.',
        outcome: 'Senior adoption delivered serene companionship matched precisely to daily pace.',
      },
      expertTips: [
        'Adult dogs often decompress across the 3-3-3 guideline: 3 days to catch their breath, 3 weeks to learn household rhythm, and 3 months to feel fully at home.',
        'If adopting a senior, schedule an immediate baseline veterinary exam with bloodwork so you can track gentle changes over time.',
      ],
      commonMistakes: [
        'Expecting an 8-week-old puppy to hold its bladder through an entire eight-hour workday.',
        'Overlooking adult shelter dogs under the false assumption they are only surrendered for severe behavior flaws.',
      ],
      safetyPrecautions: [
        'Protect developing puppy growth plates by avoiding forced jogging or high jumps until adult skeletal maturity.',
        'Keep senior resting areas insulated from cold tile drafts and add non-slip runners across slippery hallways.',
      ],
      quickSummary:
        'Puppies demand high time and supervision, adults provide clear predictable partnerships, and seniors bring gentle calm and devotion. Every life stage can learn happily when expectations match biology.',
      exercise: {
        title: 'Life Stage Readiness Scoring',
        prompt: 'Rate your available time (1–5), energy for outdoor training (1–5), tolerance for chewing/messes (1–5), and comfort with senior medical checks (1–5) to see which life stage suits your home best.',
        checkpoints: [
          'Discussed daytime care plan honestly',
          'Reviewed AAHA life stage healthcare timeline',
          'Identified ideal age window for your next dog',
        ],
      },
      referenceIds: ['aaha-lifestyle', 'rspca-welfare', 'avma-general'],
      indexTerms: ['Puppy', 'Adult dog', 'Senior dog', '3-3-3 rule', 'Life stages'],
    },
  ],
};
