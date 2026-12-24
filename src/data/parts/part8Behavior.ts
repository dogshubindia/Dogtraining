import { BookPart } from '../types';

export const PART_8_BEHAVIOR: BookPart = {
  id: 8,
  numeral: 'VIII',
  title: 'Dog Behavior and Problem Solving',
  shortTitle: 'Behavior & Solutions',
  subtitle: 'Fear, aggression, resource guarding, multi-dog harmony, kids, cats, noise phobias, and specialist support',
  epigraph: 'Behind every difficult behavior lies a stressed nervous system asking clearly for safety, space, or understanding.',
  epigraphSource: 'Veterinary Behavior Principle',
  overview:
    'Part VIII dives deeper into sensitive household challenges where smart management and clinical empathy matter most. You will explore fear recovery, aggression safety, preventing and resolving resource guarding, defusing dog-to-dog friction, orchestrating safe child and cat introductions, calming storm phobias, and selecting qualified credentialed professionals.',
  chapters: [
    {
      id: 'ch-8-1',
      partId: 8,
      chapterNumber: '8.1',
      globalIndex: 76,
      title: 'Understanding Fear and Anxiety',
      subtitle: 'Recognizing trigger stacking, lowering cortisol, and rebuilding safe confidence',
      pageCount: 2,
      learningObjectives: [
        'Explain “trigger stacking” (cumulative stressors pushing calm dogs over threshold).',
        'Use environmental predictability, choice, and decompression days effectively.',
        'Coordinate behavioral therapy with veterinary anti-anxiety support when distress blocks learning.',
      ],
      sections: [
        {
          heading: 'Why Small Things Suddenly Spark Big Reactions',
          paragraphs: [
            'Stress hormones linger in the bloodstream for hours—even days! A dog startled by thunder at 6 a.m., bumped by a scooter at 9 a.m., and stared at by a courier at noon may snap calmly at a harmless household shadow by 2 p.m. That cumulative overflow is called trigger stacking.',
            'Giving frightened dogs predictable daily schedules, quiet retreat corners, snuffle decompression, and genuine choice restores prefrontal balance far faster than pushing them to “tough it out.”',
          ],
        },
      ],
      stepsTitle: 'The Decompression Recovery Reset',
      steps: [
        'After any scary outing or vet event, give 24–48 quiet cortisol-clearing hours at home (indoor puzzles, calm garden sniff).',
        'Track stressful events briefly so repeating stacks become obvious.',
        'Discuss situational calming protocols openly with your veterinarian if panic prevents eating or resting.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Spacing Out Busy Weekends',
        narrative:
          'A sensitive Spaniel always growled Sunday evenings after back-to-back grooming, brunch cafe, and dog-park visits. Spreading big outings across separate days with calm home decompression between restored her sunny easy temper.',
        outcome: 'Managing cumulative stress stopped eruptions before they began.',
      },
      expertTips: ['Chewing, licking, and gentle ground sniffing biologically slow heart rate and clear stress hormones.'],
      commonMistakes: ['Dragging a trembling dog repeatedly past the exact thing terrorizing them.'],
      safetyPrecautions: ['Never corner a panicked dog—always leave a clear escape arc open.'],
      quickSummary: 'Anxiety eases through respecting trigger stacks, offering cortisol-clearing quiet days, giving voluntary choice, and partnering with veterinarians when distress runs heavy.',
      exercise: {
        title: 'Trigger-Stack Review',
        prompt: 'Recall one stressful evening this past month and list the three smaller stressors that stacked beforehand.',
        checkpoints: ['Spotted lingering stressors', 'Planned quiet recovery day', 'Identified cozy retreat bed'],
      },
      referenceIds: ['avsab-training', 'merck-vet'],
      indexTerms: ['Fear', 'Anxiety', 'Trigger stacking', 'Decompression'],
    },
    {
      id: 'ch-8-2',
      partId: 8,
      chapterNumber: '8.2',
      globalIndex: 77,
      title: 'Understanding Aggression',
      subtitle: 'Function-based assessment, bite prevention, and humane risk management',
      pageCount: 2,
      learningObjectives: [
        'Classify aggression accurately (fear-defensive, territorial, pain-linked, redirected, predatory).',
        'Interpret Dunbar-style bite severity awareness objectively without panic.',
        'Enforce layered physical management alongside professional behavior support.',
      ],
      sections: [
        {
          heading: 'Aggression Is a Symptom, Never a Personality Flaw',
          paragraphs: [
            'Aggressive displays—freezing, hard staring, lip curling, growling, snapping, or biting—are survival tools dogs deploy when gentler distance requests fail or sudden pain strikes. Identifying the exact function (fear of strangers, redirected excitement behind a fence, pain near arthritic hips, or territorial alarm) shapes safe targeted solutions.',
            'Remember: punishment increases aggression risk dramatically because it validates danger and suppresses early safe warnings like growling.',
          ],
        },
      ],
      stepsTitle: 'First 72 Hours After Any Growl or Snap',
      steps: [
        'Write down objective facts immediately: who stood where, exact trigger, preceding subtle signs, and any injury.',
        'Prevent immediate repeat exposure using closed doors, baby gates, or basket muzzles.',
        'Book a thorough veterinary pain and sensory screening before launching training exercises.',
        'Contact a credentialed veterinary behaviorist or force-free behavior consultant for a custom safety plan.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Redirected Barrier Frustration',
        narrative:
          'When a lively dog barked furiously through a ground-floor iron gate at street dogs and snapped sideways when pulled back, switching to frosted privacy acrylic panels plus calm interior recall ended barrier explosions safely.',
        outcome: 'Blocking frustrating sightlines dissolved redirected tension.',
      },
      expertTips: ['Layered safety beats single promises: combine gate + leash + muzzle + distance margin whenever bite risk exists.'],
      commonMistakes: ['Testing whether a dog is “fixed” by placing children or strangers right back inside the trigger zone.'],
      safetyPrecautions: ['Any skin-breaking bite requires prompt human medical washing/evaluation and professional behavioral oversight.'],
      quickSummary: 'Treat aggression immediately as a safety and wellness signal: document facts, rule out pain, install layered physical barriers, avoid punishment, and engage specialists.',
      exercise: {
        title: 'Safety Barrier Check',
        prompt: 'Inspect doorways and garden gates for accidental surprise-entry spots where guests or couriers might unexpectedly startle your dog.',
        checkpoints: ['Zero punishment rule clear', 'Veterinary pain screen prioritized', 'Physical barriers mapped'],
      },
      referenceIds: ['avsab-training', 'vieira-de-castro', 'merck-vet'],
      indexTerms: ['Aggression', 'Redirected aggression', 'Bite prevention', 'Barrier frustration'],
    },
    {
      id: 'ch-8-3',
      partId: 8,
      chapterNumber: '8.3',
      globalIndex: 78,
      title: 'Resource Guarding',
      subtitle: 'Replacing bowl theft panic with joyful trust around food, chews, and resting spots',
      pageCount: 2,
      learningObjectives: [
        'Recognize subtle guarding freezes over bowls, tissues, shoes, and sofas.',
        'Prevent guarding cleanly in puppies via calm walk-by bonus drops.',
        'Trade stolen items safely without triggering frantic swallowing or bites.',
      ],
      sections: [
        {
          heading: 'Hands Taking Bowls Create Defenders',
          paragraphs: [
            'An outdated myth urges owners to repeatedly yank food bowls away from puppies to “show who’s boss.” In reality, repeatedly stealing meals teaches dogs that human hands mean loss—actively CREATING resource guarding! True trust flips the equation completely: human hands approaching a bowl drop bonus chicken inside, proving humans bring abundance, never theft.',
          ],
        },
      ],
      stepsTitle: 'Gentle Trust-Building Bowl Protocol',
      steps: [
        'Feed meals peacefully in a quiet low-traffic corner separated from grabbing toddler hands.',
        'Once daily (at safe relaxed distance), stroll past tossing ONE delicious piece of meat straight near the bowl—walk cheerfully away!',
        'Only practice “Trade Up!” on low-value toys swapped happily for higher-value wet food, returning the toy afterward.',
        'For serious growling/snapping around bowls or chews, halt approaches completely and engage a force-free specialist.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Walk-By Cheese Miracle',
        narrative:
          'A rescue Indie stiffened hovering tightly over her dinner dish. Two weeks of quiet respectful distance plus casual drive-by tosses of warm boiled egg softened her body completely until she looked up happily wagging whenever family walked past.',
        outcome: 'Abundance replaced scarcity anxiety without conflict.',
      },
      expertTips: ['Separate multi-dog homes behind solid closed doors or baby gates whenever high-value bones or chews appear.'],
      commonMistakes: ['Repeatedly sticking hands into a growling dog’s kibble dish to “prove dominance.”'],
      safetyPrecautions: ['Never wrestle prized edible items barehanded from a serious guarder—use calm safety barriers and professional coaching.'],
      quickSummary: 'Prevent and soften resource guarding by proving human approaches ALWAYS add value rather than taking prized items away.',
      exercise: {
        title: 'One Drive-By Bonus',
        prompt: 'While your calm dog enjoys dinner from a safe distance today, toss one tiny delicious treat smoothly near the mat and stroll calmly onward.',
        checkpoints: ['Zero bowl grabbing rule shared', 'Kids kept away from eating dogs', 'High-value chews separated'],
      },
      referenceIds: ['avsab-training', 'rspca-welfare'],
      indexTerms: ['Resource guarding', 'Trade up', 'Bowl trust', 'Multi-dog chews'],
    },
    {
      id: 'ch-8-4',
      partId: 8,
      chapterNumber: '8.4',
      globalIndex: 79,
      title: 'Dog-to-Dog Conflicts',
      subtitle: 'Reading play equity, avoiding tense bottleneck triggers, and separating fights safely',
      pageCount: 2,
      learningObjectives: [
        'Distinguish healthy reciprocal bouncy play from tense one-sided bullying.',
        'Manage doorways, car trunks, and food drops where household skirmishes spark.',
        'Know safe non-face-grabbing emergency separation techniques.',
      ],
      sections: [
        {
          heading: 'Healthy Play Takes Turns',
          paragraphs: [
            'Joyful dog play features bouncy bows, soft open grins, wiggly curved bodies, and natural role-reversal breaks—one dog chases, then pauses and gets chased. Red flags include relentless pinning, stiff upright hackles, clamped jaws, frantic retreating with tucked tails, or ignoring yelped pauses. Interrupt gently with a happy three-second “consent break”: hold the eager player calmly—if the quieter dog eagerly darts back in, play is mutual; if they wander away, play ends warmly.',
          ],
        },
      ],
      stepsTitle: 'Reducing Conflict in Shared Homes',
      steps: [
        'Eliminate resource bottlenecks: keep multiple water stations, wide doorways, and separate gated meal rooms.',
        'Use “parallel calm walks” outdoors side by side at comfortable arcs before close face-to-face indoor greetings.',
        'Emergency fight separation: NEVER reach bare hands near snapping jaws! Loud startling barrier/board placement or calm two-person “wheelbarrow” hip lift ONLY with experienced calm timing separates dogs safest.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Ending Kitchen Doorway Scuffles',
        narrative:
          'Two resident female dogs snapped sharply every evening jostling past the narrow fridge gap. Moving feeding bowls into separate gated corners and dropping zero floor scraps ended every skirmish permanently.',
        outcome: 'Spatial clarity preserved lifelong household peace.',
      },
      expertTips: ['Some mature adult dogs prefer peaceful human company over unfamiliar dog greetings—and that is completely normal!'],
      commonMistakes: ['Forcing two stiff staring adult dogs to “work it out” off-leash inside a tiny room.'],
      safetyPrecautions: ['Treat even tiny puncture bites promptly at a vet—canine teeth crush deep pockets that abscess silently beneath unbroken skin.'],
      quickSummary: 'Monitor reciprocal play, run calm consent breaks, erase tight doorway food bottlenecks, and never dive barehanded between snapping jaws.',
      exercise: {
        title: 'Three-Second Play Pause',
        prompt: 'Next time two dogs play energetically, calmly pause the bolder player for three seconds to watch whether the partner gladly re-invites.',
        checkpoints: ['Checked reciprocal play bows', 'Separate feeding areas confirmed', 'Safety interruption plan noted'],
      },
      referenceIds: ['avsab-training', 'rspca-welfare'],
      indexTerms: ['Dog-to-dog conflict', 'Play bows', 'Consent break', 'Parallel walking'],
    },
    {
      id: 'ch-8-5',
      partId: 8,
      chapterNumber: '8.5',
      globalIndex: 80,
      title: 'Introducing Dogs to Children',
      subtitle: 'Active adult supervision, safe separation zones, and bite-free childhood bonds',
      pageCount: 2,
      learningObjectives: [
        'Enforce universal “eyes-on active adult supervision” rules for young children and dogs.',
        'Teach kids respectful canine etiquette (no hugging, riding, tail-pulling, or waking sleepers).',
        'Design rock-solid dog-free and kid-free sanctuaries using stylish baby gates.',
      ],
      sections: [
        {
          heading: 'Supervision Means Ready to Intervene Immediately',
          paragraphs: [
            'Even the sweetest saintly Golden Retriever carries teeth and finite patience. Most family dog bites occur during quiet everyday moments when exhausted dogs are disturbed while sleeping, cornered beside toys, hugged tightly around the neck, or bumped repeatedly by toddlers learning balance. Physical barriers (tall sturdy baby gates) allow warm smiles across spaces with zero grabbing hazards whenever adults glance away to cook or answer phones.',
          ],
        },
      ],
      stepsTitle: 'Five Kid-Friendly Golden Rules',
      steps: [
        'Let sleeping, eating, and chewing dogs enjoy total privacy—never wake or climb near them.',
        'Use calm “Two-Finger Side Pets” along the chest or shoulder for 3 seconds, then pause politely.',
        'Keep paws on floors and hands off collars, ears, tails, and hugging necks.',
        'Teach “Be a Tree” (stand still, fold hands calmly, look quietly away) if ever feeling overwhelmed by bouncy excitement.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Gates Grow Calm Friendship',
        narrative:
          'Welcoming a new baby into a home with an alert Beagle went seamlessly because parents installed baby gates three months BEFORE birth, played gentle recorded baby coos paired with calm treats, and kept dog mats warmly separate from crawling play rugs.',
        outcome: 'Proactive boundaries built affectionate safe lifelong siblinghood.',
      },
      expertTips: ['Praise children warmly for calm gentle kindness around dogs just as eagerly as rewarding the dog!'],
      commonMistakes: [
        'Staging viral photos of toddlers draped or sitting atop large dogs’ spines.',
      ],
      safetyPrecautions: [
        'Never leave toddlers or infants unsupervised in the same closed room with ANY dog—not even for 60 seconds.',
      ],
      quickSummary: 'Active adult supervision, sturdy gates, zero hugging/disturbing rules, and pre-baby preparation nurture safe joyous lifelong childhood friendships.',
      exercise: {
        title: 'Safe-Zone Check',
        prompt: 'Verify both your dog and any visiting child have clear independent retreat rooms separated by reliable gates or doors.',
        checkpoints: ['Baby gate barrier installed', 'No-hug rule explained warmly', 'Be-a-Tree practiced playfully'],
      },
      referenceIds: ['avma-general', 'rspca-welfare'],
      indexTerms: ['Children and dogs', 'Supervision', 'Be a Tree', 'Bite prevention'],
    },
    {
      id: 'ch-8-6',
      partId: 8,
      chapterNumber: '8.6',
      globalIndex: 81,
      title: 'Introducing Cats to Dogs',
      subtitle: 'Scent swaps, vertical cat highways, and slow patient multi-species safety',
      pageCount: 2,
      learningObjectives: [
        'Set up essential elevated cat escapes and litter-box dog barriers before Day 1.',
        'Run calm scent-swapping and gated visual steps over weeks rather than rushing.',
        'Distinguish calm relaxed neutrality from intense predatory fixation.',
      ],
      sections: [
        {
          heading: 'Never Rush Prey Instincts',
          paragraphs: [
            'Small darting cats instinctively trigger canine chase sequences even in gentle companion dogs. Success depends on unwavering patience, vertical escape shelves allowing the cat high confident control, keeping litter boxes strictly off-limits (dog-gated with a tiny cat flap!), and weeks of calm behind-gate snack pairings.',
          ],
        },
      ],
      stepsTitle: 'Four-Phase Cat-Dog Introduction',
      steps: [
        'Phase 1 (Days 1–5): Complete room separation; swap sleeping blankets daily pairing opposite scents with tasty snacks.',
        'Phase 2 (Days 6–12): Calm brief glimpses across a tall sturdy baby gate while dog sits on leash earning chicken for looking back at you.',
        'Phase 3 (Weeks 2–4): Supervised quiet indoor co-presence with dog dragging a light harness leash and cat holding high shelf routes.',
        'Phase 4 (Long-Term): Keep unmonitored solo rooms separated until weeks of completely sleepy ignoring occur.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Six Weeks Built Sunny Afternoon Naps',
        narrative:
          'Introducing an energetic Terrier mix to a senior tabby required tall shelving, cat-door gates, and rewarding every calm glance away from the cat with chicken. Six calm weeks later, both curled peacefully at opposite corners of the sofa.',
        outcome: 'Slow scent-first pacing outsmarted frantic chasing.',
      },
      expertTips: ['Watch your dog’s eyes: soft blinking glances away mean green light; rigid unblinking staring means pause and add distance.'],
      commonMistakes: [
        'Holding a terrified cat forcefully up beside a panting dog’s nose “so they smell each other.”',
      ],
      safetyPrecautions: [
        'Never leave high prey-drive dogs unsupervised alone with cats or small pocket pets.',
      ],
      quickSummary: 'Vertical cat routes, dog-free litter rooms, scent swaps, leashed visual pacing, and zero forced nose-to-nose holds protect every species calmly.',
      exercise: {
        title: 'Vertical Escape Audit',
        prompt: 'Verify the cat possesses high safe shelves and an accessible retreat doorway in every shared room before advancing introductions.',
        checkpoints: ['Cat tree/high escape placed', 'Litter box dog-gated', 'Premature rushing avoided'],
      },
      referenceIds: ['rspca-welfare', 'avsab-training'],
      indexTerms: ['Cats and dogs', 'Prey drive', 'Vertical space', 'Scent swap'],
    },
    {
      id: 'ch-8-7',
      partId: 8,
      chapterNumber: '8.7',
      globalIndex: 82,
      title: 'Multi-Dog Household Management',
      subtitle: 'Balancing resources, individual solo dates, and calm household equity',
      pageCount: 2,
      learningObjectives: [
        'Evaluate realistic budgets, sleep corners, and caregiver bandwidth before adding a second dog.',
        'Prevent co-dependency and resource tension via solo walks and separate meal stations.',
        'Match compatible ages, energy levels, and play styles thoughtfully.',
      ],
      sections: [
        {
          heading: 'Raise Individuals, Not Just a Pack',
          paragraphs: [
            'Adding a second dog doubles veterinary emergencies, travel logistics, and training needs—so wait until your FIRST dog already displays dependable adult calm manners! Give each dog private one-on-one walks and short training play dates weekly so confidence never collapses into panicked separation dependence, and avoid dramatic age clashes (e.g., hyper teen beside frail arthritic senior).',
          ],
        },
      ],
      stepsTitle: 'Multi-Dog Harmony Rules',
      steps: [
        'Maintain N+1 core resources: more water bowls, beds, and quiet resting spots than dogs.',
        'Feed strictly behind separate gates or spacious visual distance until calmly finished.',
        'Carve out at least one 15-minute solo sniff walk or training date per dog weekly.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Solo Saturdays Strengthened Two Brothers',
        narrative:
          'When two adopted littermates began barking anxiously whenever separated at the vet, short individual morning coffee walks and solo mat drills rebuilt calm joyful independence within six weeks.',
        outcome: 'Individual confidence safeguards two-dog friendships.',
      },
      expertTips: ['Read carefully on “littermate syndrome” before adopting two same-age puppies simultaneously—staggering ages by 18+ months is far calmer.'],
      commonMistakes: ['Buying a second dog purely to fix an unresolved behavioral struggle in the first dog.'],
      safetyPrecautions: ['Monitor senior-puppy fatigue carefully so seniors always claim protected naps away from puppy nipping.'],
      quickSummary: 'Wait for a steady first dog, supply N+1 resting resources, separate feeding, avoid same-age puppy overwhelm, and cherish solo one-on-one dates.',
      exercise: {
        title: 'Solo Date Plan',
        prompt: 'Schedule one 15-minute private walk or trick game separately for each dog in your home this week.',
        checkpoints: ['N+1 beds & bowls verified', 'Separate feeding confirmed', 'One-on-one slot booked'],
      },
      referenceIds: ['avsab-training', 'rspca-welfare'],
      indexTerms: ['Multi-dog home', 'Littermate syndrome', 'N+1 resources', 'Solo dates'],
    },
    {
      id: 'ch-8-8',
      partId: 8,
      chapterNumber: '8.8',
      globalIndex: 83,
      title: 'Noise Phobias',
      subtitle: 'Supporting dogs gracefully through thunderstorms, Diwali firecrackers, and sirens',
      pageCount: 2,
      learningObjectives: [
        'Create sound-buffered interior “safe bunkers” ahead of noisy festivals or storm fronts.',
        'Pair comforting presence freely (debunking the myth that soothing reinforces fear!).',
        'Ask veterinarians proactively for fast-acting situational anti-panic support.',
      ],
      sections: [
        {
          heading: 'Comforting a Terrified Dog Does NOT Reinforce Fear',
          paragraphs: [
            'One of the kindest truths of modern veterinary behavior science is that you CANNOT “spoil” or strengthen pure panic by holding a trembling dog calmly near you during thunderstorms or fireworks! Fear is an involuntary emotional reflex, not an operant trick. Comfort, soft calm reassurance, drawn heavy curtains, white-noise fans, cozy closet dens, and veterinarian-prescribed event-day calming medication save lives every storm and Diwali season.',
          ],
        },
      ],
      stepsTitle: 'Pre-Festival / Storm Prep Kit',
      steps: [
        'Exercise gently during quiet morning daylight hours BEFORE dusk blasts or thunder begin.',
        'Close windows, pull heavy drapes tight, set up a steady box fan + calm acoustic soundtrack in an interior room.',
        'Double-check collar ID tags, microchips, and backyard latch locks—more dogs bolt during fireworks than any other night!',
        'Ask your veterinarian 2–3 weeks early for safe non-sedative anti-anxiety medication if pacing, drooling, or panting overwhelms comfort.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'First Calm Diwali in Four Years',
        narrative:
          'Combining an interior wardrobe pillow fort, steady brown-noise audio, morning sniff walks, and vet-prescribed situational calming medication helped a formerly terrified Beagle sleep peacefully through peak evening crackers.',
        outcome: 'Proactive planning transforms annual dread into gentle rest.',
      },
      expertTips: ['Off-season low-volume desensitization audio played gently beside cozy dinners works wonders when started months before storm season.'],
      commonMistakes: ['Dragging dogs onto rooftops or patios to “watch fireworks so they see it’s safe.”'],
      safetyPrecautions: ['NEVER administer leftover human sedatives or tranquilizers without veterinary dosing; keep all doors double-latched against bolt escapes.'],
      quickSummary: 'Comfort freely, build draped white-noise safe dens, lock escape paths tightly, and partner proactively with veterinarians ahead of major storms or festival nights.',
      exercise: {
        title: 'Build Your Noise Safe Den',
        prompt: 'Pick the quietest interior spot in your home today and stash one comfy blanket, water dish, and white-noise playlist ready before the next storm.',
        checkpoints: ['ID tags & gates verified', 'Interior fan/audio ready', 'Vet event medication discussed early'],
      },
      referenceIds: ['avsab-training', 'merck-vet', 'avma-general'],
      indexTerms: ['Noise phobia', 'Fireworks', 'Diwali safety', 'Thunderstorms', 'Safe den'],
    },
    {
      id: 'ch-8-9',
      partId: 8,
      chapterNumber: '8.9',
      globalIndex: 84,
      title: 'Behavior Modification and Professional Support',
      subtitle: 'Choosing credentialed force-free trainers and veterinary behaviorists with confidence',
      pageCount: 2,
      learningObjectives: [
        'Distinguish unregulated marketing titles from genuine science-based credentials.',
        'Ask four revealing screening questions before hiring any trainer or consultant.',
        'Recognize when medical veterinary behaviorist partnership beats pure obedience classes.',
      ],
      sections: [
        {
          heading: 'Because Dog Training Is Largely Unregulated',
          paragraphs: [
            'In most countries—including India, the US, and the UK—virtually anyone can print business cards calling themselves a “master dog behaviorist” after watching online videos. Protect your dog’s emotional welfare by seeking transparent continuing-education credentials prioritizing humane reward-based science (e.g., Certified Professional Dog Trainer CPTD/CPDT-KA, IAABC, Karen Pryor Academy, Force Free / Fear Free networks, and board-certified Veterinary Behaviorists such as DACVB or MRCVS behavior diplomates).',
          ],
        },
      ],
      stepsTitle: 'Four Must-Ask Screening Questions',
      steps: [
        '“What happens in your program when my dog gets something right—and what happens when my dog makes a mistake or feels scared?”',
        '“Do you use prong, choke, shock/e-collars, intimidation, or leash pops?” (Walk away if yes.)',
        '“Do you guarantee instant 100% fixes?” (Ethical scientists never guarantee living animal behavior overnight.)',
        '“Will you collaborate happily with my veterinarian to rule out hidden medical pain?”',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Asking Before Paying Saved Trust',
        narrative:
          'When a flashy board-and-train ad promised a “completely obedient dog in 10 days using gentle taps,” asking exact equipment questions revealed hidden shock-collar conditioning. Hiring a transparent force-free coach instead taught the entire family enduring joyful skills together.',
        outcome: 'Informed questions safeguard both wallet and emotional bond.',
      },
      expertTips: ['Observe one group class silently without your dog first—do dogs look loose, curious, and happy or tense and ducking?'],
      commonMistakes: ['Sending fearful or aggressive dogs to quick-fix secrecy “board and train” facilities that bar owner observation.'],
      safetyPrecautions: ['Always prioritize open transparent sessions where guardians see and learn every single technique firsthand.'],
      quickSummary: 'Because training titles lack universal regulation, vet credentials, confirm zero aversive tools, avoid overnight miracle guarantees, and welcome vet collaboration.',
      exercise: {
        title: 'Shortlist Questions Card',
        prompt: 'Save the four screening questions inside your phone notes before calling any local trainer, walker, or groomer.',
        checkpoints: ['Checked credentials transparency', 'Verified zero-aversive policy', 'Open owner attendance confirmed'],
      },
      referenceIds: ['avsab-training', 'vieira-de-castro', 'avma-general'],
      indexTerms: ['Hiring a trainer', 'Behaviorist credentials', 'Force-free', 'AVSAB'],
    },
  ],
};
