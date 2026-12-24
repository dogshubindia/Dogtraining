import { BookPart } from '../types';

export const PART_2_TRAINING: BookPart = {
  id: 2,
  numeral: 'II',
  title: 'Complete Dog Training',
  shortTitle: 'Dog Training',
  subtitle: 'Humane, evidence-based skill building from first puppy cues to safe off-leash reliability and behavior recovery',
  epigraph: 'Clear communication builds calm cooperation; fear builds only hesitation.',
  epigraphSource: 'Modern Canine Coaching Principle',
  overview:
    'Part II translates learning science into crystal-clear step-by-step protocols. Covering positive reinforcement, marker mechanics, foundation cues, loose-leash walking, crate and toilet habits, recall, socialization, adolescent challenges, barking, chewing, separation anxiety, rescue decompression, and senior training, every chapter equips you to teach with patience, safety, and measurable progress.',
  coverImageId: 'training',
  diagramId: 'training-ladder',
  chapters: [
    {
      id: 'ch-2-1',
      partId: 2,
      chapterNumber: '2.1',
      globalIndex: 9,
      title: 'Fundamentals of Dog Training',
      subtitle: 'The three D’s, clean criteria, and setting every session up for success',
      pageCount: 2,
      imageId: 'training',
      diagramId: 'training-ladder',
      learningObjectives: [
        'Structure training sessions around Distance, Duration, and Distraction (the 3 D’s).',
        'Use environmental management to prevent unwanted rehearsals while teaching alternatives.',
        'Keep tracking logs that reveal genuine week-by-week progress.',
      ],
      sections: [
        {
          heading: 'Raise Only One Variable at a Time',
          paragraphs: [
            'Most training stalls happen not because a dog fails to understand a cue, but because humans unintentionally ask for too much change at once. Imagine asking a puppy to hold a sit for thirty seconds (duration) while standing across the park (distance) as a skateboard rolls past (distraction).',
            'Professional coaches adjust only ONE of the three D’s—Distance, Duration, or Distraction—at a time. Whenever you step into a noisier park, temporarily shrink duration to one second and move right beside your dog again. That clarity keeps success rates around 80% or higher, preserving enthusiasm and confidence.',
          ],
        },
        {
          heading: 'Management Prevents Practice',
          paragraphs: [
            'Every repetition strengthens a neural pathway. Baby gates, closed laundry hampers, long lines, and frosted window film are not shortcuts—they are intelligent training tools that prevent unwanted habits from rehearsing while you calmly teach desired skills.',
          ],
        },
      ],
      stepsTitle: 'The Clean 5-Minute Training Loop',
      steps: [
        'Pick one clear skill and write a single measurable goal (e.g., “four paws stay down for 3 seconds”).',
        'Pre-cut ten to fifteen tiny, soft pea-sized rewards your dog swallows cleanly in two seconds.',
        'Run five quick repetitions in a quiet room, ending immediately if your dog succeeds easily.',
        'Wait 30 seconds, toss a scatter reset, and record your win rate before stepping up difficulty.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'From Park Chaos to Calm Focus',
        narrative:
          'A guardian tried teaching “Down” on a crowded Saturday promenade. Her puppy kept breaking position to watch joggers. Stepping back 20 meters behind a quiet hedge dropped distraction instantly, letting the puppy earn five calm successes in two minutes before moving slightly closer.',
        outcome: 'Balancing one D at a time restored joy and focus within one afternoon.',
      },
      expertTips: [
        'End every session while your dog still wants one more repetition—enthusiasm is gold.',
        'Use the 10% treat rule: keep daily training treats within ~10% of total calorie intake by deducting from regular kibble when possible.',
      ],
      commonMistakes: [
        'Practicing twenty-minute marathon drills until mental fatigue causes sloppy errors.',
        'Increasing distance, duration, and distraction simultaneously on the first outdoor outing.',
      ],
      safetyPrecautions: [
        'Practice new foundation skills away from roadways, steep balconies, or loose traffic.',
        'Verify collars and harnesses fit snugly with two fingers of breathing comfort underneath.',
      ],
      quickSummary:
        'Consistent progress rests on tiny clear goals, high success rates, thoughtful management, and adjusting only one difficulty variable—distance, duration, or distraction—at a time.',
      exercise: {
        title: 'Session Planning Card',
        prompt: 'Write out one 5-minute session targeting one single D today. Tally how many of 10 repetitions succeeded cleanly.',
        checkpoints: ['One clear criterion chosen', 'Tiny soft rewards ready', 'Session kept under 5 minutes'],
      },
      referenceIds: ['avsab-training', 'vieira-de-castro'],
      indexTerms: ['Training fundamentals', 'Three Ds', 'Management', 'Criteria', 'Generalization'],
    },
    {
      id: 'ch-2-2',
      partId: 2,
      chapterNumber: '2.2',
      globalIndex: 10,
      title: 'Positive Reinforcement Training',
      subtitle: 'Building eager reliability using science-backed rewards and timing',
      pageCount: 2,
      learningObjectives: [
        'Select primary and life-based rewards matched to your dog’s real preferences.',
        'Fade continuous treats gradually to variable real-world reinforcement without frustrating the learner.',
        'Understand why reward-based training strengthens trust under stress.',
      ],
      sections: [
        {
          heading: 'What Positive Reinforcement Actually Means',
          paragraphs: [
            'Positive reinforcement simply means adding something your dog genuinely values immediately after a desired behavior so that behavior grows stronger over time. Crucially, the dog—not the human—decides what counts as rewarding. A warm “Good dog!” delights some retrievers, while a sniff break beside a lamppost or a quick game of tug pays far higher to an athletic hound.',
            'Reward-based training is neither permissive nor bribe-based. Bribery waves food in front of a dog’s nose before asking; reinforcement hides the treat out of sight until the choice occurs, then pays cleanly after a crisp marker cue.',
          ],
        },
        {
          heading: 'From Every Time to Real-Life Paychecks',
          paragraphs: [
            'During initial acquisition, reinforce 100% of clean responses so the picture becomes unmistakable. Once a dog answers reliably in calm rooms, shift smoothly to intermittent rewards—jackpotting exceptionally sharp sits, fast recalls, or calm glances near distractions—while folding in everyday “life rewards” like opening doors, clipping leashes, and releasing to sniff.',
          ],
        },
      ],
      stepsTitle: 'Structuring a Clear Reward Ladder',
      steps: [
        'Categorize rewards into Low (dry kibble), Medium (soft commercial treats), and High (boiled chicken, cheese, salmon).',
        'Use Low rewards in quiet living rooms and reserve High rewards for outdoor distractions or recall.',
        'Keep rewards tucked in a waist pouch rather than clutched inside your hand.',
        'Deliver praise genuinely after the marker word so your voice grows into a meaningful secondary cue.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Ending the “Only If You Hold a Cookie” Habit',
        narrative:
          'A teenage Cocker Spaniel sat eagerly when treats hovered above his head yet ignored cues when hands stayed empty. Moving rewards into a belt pouch, asking first with an empty open palm, and paying after the cue built snappy empty-handed responsiveness in six days.',
        outcome: 'Clear cue-then-reward timing transformed bribery into true trained reliability.',
      },
      expertTips: [
        'If a dog refuses even high-value chicken, the environment is too scary or distracting—create distance immediately.',
        'Mix life rewards into walks: a calm glance at you buys permission to sniff that fascinating tree.',
      ],
      commonMistakes: [
        'Holding treats continuously in front of the dog’s muzzle after the first few lure reps.',
        'Fading all reinforcement abruptly overnight and wondering why responses slow down.',
      ],
      safetyPrecautions: [
        'Always verify treats are xylitol-free, onion/garlic-free, and sized appropriately to prevent choking.',
        'Adjust main meal portions slightly during heavy training weeks to protect healthy body weight.',
      ],
      quickSummary:
        'Positive reinforcement builds fast, joyous, low-stress habits by paying desired choices promptly. Smart value tiers and fading lures produce lasting reliability without empty bribery.',
      exercise: {
        title: 'Three-Tier Treat Menu',
        prompt: 'Build your dog’s personal Low, Medium, and High value reward menu and test one cue using a hidden belt pouch rather than a visible hand lure.',
        checkpoints: ['Defined 3 reward tiers', 'Practiced cue with treats hidden', 'Used one non-food life reward'],
      },
      referenceIds: ['avsab-training', 'vieira-de-castro', 'rspca-welfare'],
      indexTerms: ['Positive reinforcement', 'Reward tiers', 'Bribery vs reinforcement', 'Life rewards'],
    },
    {
      id: 'ch-2-3',
      partId: 2,
      chapterNumber: '2.3',
      globalIndex: 11,
      title: 'Understanding Clicker Training',
      subtitle: 'Precision event marking for crisp communication and complex skills',
      pageCount: 2,
      learningObjectives: [
        'Condition (“charge”) a clicker or verbal marker word in under two minutes.',
        'Time the mark to the exact micro-second a target behavior occurs.',
        'Know when to substitute a crisp verbal marker (“Yes!”) during outdoor walks.',
      ],
      sections: [
        {
          heading: 'Why Event Markers Accelerate Learning',
          paragraphs: [
            'A clicker works like a camera shutter: it takes a crisp acoustic snapshot of the exact instant a dog earns a reward, bridging the short delay while your hand reaches into the treat pouch. Because the mechanical click sounds identical every single time and carries zero emotional frustration, learners often figure out subtle skills—like touching a sticky note or resting their chin calmly—in half the usual repetitions.',
            'Remember the golden contract: every click promises a reward. Even if you click by accident during a clumsy moment, deliver the treat anyway so the marker remains 100% trustworthy, then sharpen your thumb timing on the next rep.',
          ],
        },
        {
          heading: 'Clicker vs. Verbal Marker',
          paragraphs: [
            'Use a physical clicker inside quiet rooms when teaching brand-new tricks, capturing calm moments, or working on intricate shaping puzzles. For busy sidewalks, jogging, or hands-full leash walks, a bright single-syllable verbal marker such as “Yes!” keeps communication fluid while a relaxed release cue (“Free!” or “Okay!”) tells your dog when a stay officially ends.',
          ],
        },
      ],
      stepsTitle: 'Charging the Marker in Three Minutes',
      steps: [
        'Stand calmly in a quiet room holding ten tiny treats tucked behind your back.',
        'Press the clicker ONCE (do not point it toward the dog’s ears), pause half a second, then offer one treat.',
        'Repeat eight to ten times until the dog’s head snaps brightly toward you at the sound of the click.',
        'Keep clicks quiet around sound-sensitive dogs (muffle inside your pocket or use a soft tongue click).',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Capturing a Calm Down',
        narrative:
          'A bouncy young Boxer struggled to settle during Zoom calls. Instead of repeating commands, her owner kept a muffled clicker beside the desk and clicked softly every single time the dog dropped her chin onto a rug. Within four days, the dog volunteered calm chin-rests unprompted whenever meetings started.',
        outcome: 'Precision marking turned fleeting calm choices into a dependable workday habit.',
      },
      expertTips: [
        'Click first, move your treat hand second—moving your hand too early distracts the dog from hearing the click.',
        'Use a separate word like “All done” or “Okay” when a session finishes so your dog relaxes effortlessly.',
      ],
      commonMistakes: [
        'Clicking rapidly like a remote control or waving the clicker to grab attention.',
        'Clicking to call the dog from another room—the click marks a finished action, not a recall cue.',
      ],
      safetyPrecautions: [
        'Avoid loud box clickers right beside puppies or noise-phobic rescues; test softly inside a pocket first.',
      ],
      quickSummary:
        'A clicker or crisp “Yes!” captures exact winning moments cleanly, eliminating timing guesswork and speeding up calm problem solving.',
      exercise: {
        title: 'Timing Drill Without the Dog',
        prompt: 'Bounce a tennis ball lightly on a rug and click at the exact peak of its bounce ten times in a row. Then charge your dog’s marker across one calm 2-minute round.',
        checkpoints: ['Practiced mechanical hand timing', 'Charged marker 10 times cleanly', 'Kept hand still until after click'],
      },
      referenceIds: ['avsab-training', 'vieira-de-castro'],
      indexTerms: ['Clicker training', 'Event marker', 'Shaping', 'Capturing', 'Release cue'],
    },
    {
      id: 'ch-2-4',
      partId: 2,
      chapterNumber: '2.4',
      globalIndex: 12,
      title: 'Teaching Basic Commands: Sit, Stay, Come, Down',
      subtitle: 'Clear foundation mechanics that anchor everyday safety and manners',
      pageCount: 2,
      learningObjectives: [
        'Lure, mark, name, and fade food prompts cleanly for Sit, Down, Stay, and Come.',
        'Build a rock-solid release cue so stays never collapse by habit.',
        'Practice core cues cleanly across three different rooms before stepping outside.',
      ],
      sections: [
        {
          heading: 'Sequence Matters: Behavior First, Word Second',
          paragraphs: [
            'Dogs do not arrive speaking English, Hindi, or any human tongue. Always show the body movement smoothly first until the dog performs it reliably, then say the single verbal cue one second BEFORE the hand signal. That clean layering—word, then familiar hand signal, then action, then marker, then reward—gives your dog crystal clarity without nagging.',
            'Sit serves as an everyday pause button at curbs and doorways. Down encourages true relaxation and longer calm rests. Stay teaches patience until released (always pay BEFORE releasing, never solely when breaking!). Come is the single most important life-saving cue in your entire toolkit.',
          ],
          table: {
            caption: 'Table 2.1 — Core Cue Mechanics & Release Rules',
            headers: ['Cue', 'Starting Guide', 'Key Progression Rule'],
            rows: [
              ['Sit', 'Guide nose slowly up & back between ears', 'Fade tall lure to quiet flat open palm'],
              ['Down', 'Lower nose vertically to floor from Sit, draw forward slightly', 'Slide hand flat on carpet to fade lure'],
              ['Stay', 'Hold calm palm, count 2 seconds, step back, mark & feed in place', 'Add duration first, distance second, distractions last'],
              ['Come', 'Say cue brightly ONCE, step backward happily, pay huge feast at collar', 'Never punish or end fun immediately after recall'],
            ],
          },
        },
      ],
      stepsTitle: 'Step-by-Step Four-Cue Starter Plan',
      steps: [
        'Day 1–2: Lure Sit and Down on a non-slip rug; fade visible treat after 5 smooth repetitions.',
        'Day 3–4: Introduce “Wait/Stay” for 3 seconds while shifting one foot, returning to feed right on the mat.',
        'Day 5–6: Practice joyful hallway Recalls between two family members using high-value rewards.',
        'Day 7: Practice releasing cleanly with “Okay!” after every Sit, Down, or Stay.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Fixing the Self-Releasing Stay',
        narrative:
          'A bright Beagle always popped off his mat the second his owner reached for a reward. By calmly resetting him without scolding, delivering the treat right between his front paws while still lying down, and saying “Okay!” before releasing, his relaxed Stay grew from 4 seconds to 2 full minutes.',
        outcome: 'Paying directly in position eliminated anticipatory hopping.',
      },
      expertTips: [
        'Attach a light indoor house line during recall practice so nobody accidentally plays chase.',
        'Use different release words for everyday breaks (“Okay!”) versus ending an exercise completely (“All done!”).',
      ],
      commonMistakes: [
        'Calling “Come!” to trim nails, give bitter pills, or leave the park early—this poisons recall value.',
        'Pushing physically down on a puppy’s hips to force a sit, which triggers reflexive resistance and discomfort.',
      ],
      safetyPrecautions: [
        'Practice Down and Stay on padded rugs or grass for thin-coated sighthounds and senior joints.',
      ],
      quickSummary:
        'Clean cues follow a predictable ladder: show cleanly, name once reliable, fade lures fast, pay in position, and always release intentionally.',
      exercise: {
        title: 'Kitchen Rug Circuit',
        prompt: 'Complete 3 Sits, 3 Downs, one 5-second Stay, and 3 happy indoor Recalls on a non-slip rug today, finishing with a cheerful release.',
        checkpoints: ['One verbal cue per rep', 'Paid Stay directly in position', 'High-value recall jackpot used'],
      },
      referenceIds: ['avsab-training', 'rspca-welfare'],
      indexTerms: ['Sit', 'Stay', 'Down', 'Come', 'Basic cues', 'Luring'],
    },
    {
      id: 'ch-2-5',
      partId: 2,
      chapterNumber: '2.5',
      globalIndex: 13,
      title: 'Leash Training',
      subtitle: 'Teaching calm loose-leash walking without jerks, choke collars, or frustration',
      pageCount: 2,
      learningObjectives: [
        'Choose properly fitted Y-front harnesses and comfortable 1.8 m (6 ft) flat leashes.',
        'Reward voluntary eye contact and slack-leash position using the “red light / green light” principle.',
        'Manage sudden lunges safely around bikes, stray dogs, and street food.',
      ],
      sections: [
        {
          heading: 'Why Dogs Pull — And Why Jerking Fails',
          paragraphs: [
            'Healthy dogs simply walk faster than strolling humans and experience the street through noses hungry for news. When pulling reliably moves them forward toward the next lamppost, pulling pays off powerfully every single step. Conversely, harsh leash pops or prong collars associate passersby, dogs, and bicycles with sudden neck pain—often turning eager pulling into reactive lunging.',
            'Switch to an ergonomic Y-front harness (keeping the trachea completely free and shoulders unrestricted) paired with a sturdy 1.8 m flat webbing or leather leash. Retractable cords teach continuous tension and pose serious tangle and laceration hazards.',
          ],
        },
        {
          heading: 'Building the Reinforcement Zone',
          paragraphs: [
            'Pick a consistent side and reward generously whenever your dog stands or walks calmly beside your trouser seam—even inside your living room first! Outside, every time the leash snaps taut, stop quietly like a calm tree. The moment your dog checks back or eases tension, mark “Yes!”, step smoothly forward, and pay beside your hip.',
          ],
        },
      ],
      stepsTitle: 'Loose-Leash Progression Ladder',
      steps: [
        'Stage 1 (Indoors): Walk 10 paces along a quiet hallway, marking and feeding beside your hip every 3 steps.',
        'Stage 2 (Driveway/Courtyard): Add gentle left-and-right turns, rewarding spontaneous check-ins.',
        'Stage 3 (Quiet Street): Alternate 2 minutes of calm heel focus with 1 minute of “Go sniff!” decompression.',
        'Stage 4 (Distractions): Reward early glances at passing cyclists BEFORE tension ever builds.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Taming the Morning Pull',
        narrative:
          'A 28 kg Labrador dragged his guardian across the gate every morning because excitement peaked before stepping outside. Adding three minutes of calm indoors sniffing, fitting a front-clip Y-harness, and pausing smoothly whenever the leash tightened transformed morning walks into relaxed loose-J strolls within three weeks.',
        outcome: 'Stopping tension reward while paying calm check-ins replaced tug-of-war permanently.',
      },
      expertTips: [
        'Mix structured “with me” stretches with scheduled “go sniff” releases—dogs walk far better when sniff needs are respected.',
        'Hold the leash handle comfortably across your body in your opposite hand so your treat hand stays steady at your hip.',
      ],
      commonMistakes: [
        'Using retractable flexi-leads for heavy pullers or busy sidewalks.',
        'Only speaking up when the dog pulls, ignoring quiet polite steps beside you.',
      ],
      safetyPrecautions: [
        'Avoid harsh choke, prong, or slip-cord collars, which risk tracheal collapse, thyroid bruising, and elevated intraocular pressure.',
        'Always verify double-clipped backup safety connections for newly adopted fearful dogs.',
      ],
      quickSummary:
        'Loose-leash walking rewards proximity beside your hip while calmly refusing to move forward on tight tension. Good harnesses, patience, and structured sniff breaks make walks joyful for both ends of the leash.',
      exercise: {
        title: 'The 100-Pace Indoor Walk',
        prompt: 'Walk smoothly inside your quietest hallway with treats in your pocket. Mark and pay every five steps where the leash forms a soft J-shape curve.',
        checkpoints: ['Properly fitted Y-front harness checked', 'Zero pulling rewarded', 'Included one released sniff break'],
      },
      referenceIds: ['avsab-training', 'vieira-de-castro', 'rspca-welfare'],
      indexTerms: ['Leash training', 'Loose leash', 'Y-front harness', 'Opposition reflex', 'Decompression walk'],
    },
    {
      id: 'ch-2-6',
      partId: 2,
      chapterNumber: '2.6',
      globalIndex: 14,
      title: 'Crate Training',
      subtitle: 'Creating a voluntary cozy den for safe rest, travel, and smooth recovery',
      pageCount: 2,
      learningObjectives: [
        'Introduce a properly sized crate as a safe voluntary den rather than a penalty box.',
        'Follow maximum humane confinement timelines by age.',
        'Build calm duration for car travel, grooming waits, and post-surgical rest.',
      ],
      sections: [
        {
          heading: 'Den Benefits Beyond Housebreaking',
          paragraphs: [
            'When thoughtfully introduced, a spacious crate becomes a dog’s private bedroom—a quiet refuge away from toddler noise, vacuum cleaners, or dinner guests. It also saves lives during emergency evacuations, road travel, veterinary clinic stays, and orthopedic recovery following surgery.',
            'Size matters: your dog must easily stand up at full height without crouching, turn smoothly around, and stretch out on one side. Place the crate in a calm corner of an active family room (never isolated in a dark garage or hot balcony) with fresh airflow and a soft chew-safe mat.',
          ],
          table: {
            caption: 'Table 2.2 — General Maximum Daytime Crate Duration Guidelines',
            headers: ['Age Group', 'Typical Max Consecutive Hours', 'Essential Note'],
            rows: [
              ['8–10 weeks', '0.5–1 hour (except supervised overnight)', 'Bladder control is physically tiny'],
              ['11–14 weeks', '1–2 hours', 'Pair with immediate potty break & water'],
              ['4–6 months', '2–3 hours', 'Follow with active enrichment play'],
              ['Healthy Adult', '4 hours (occasional max 5–6 hrs)', 'Never a full-time lifestyle substitute for companionship'],
            ],
          },
        },
      ],
      stepsTitle: 'Four-Step Positive Crate Introduction',
      steps: [
        'Prop the door wide open; casually toss tasty treats onto the back blanket several times daily.',
        'Serve calm stuffed Kongs or regular meals inside while the door stays softly ajar.',
        'Gently close the latch ONLY while your dog licks calmly, reopening BEFORE licking stops.',
        'Build quiet 1-minute, 5-minute, and 15-minute rests with calm household presence nearby.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Safe Recovery After ACL Surgery',
        narrative:
          'Because a six-year-old Golden Retriever had enjoyed peaceful crate naps since puppyhood, strict six-week veterinary rest after knee surgery unfolded calmly with chew puzzles and soft music rather than frantic panting or pacing.',
        outcome: 'Early joyful conditioning paid extraordinary dividends during medical recovery.',
      },
      expertTips: [
        'Drape a light breathable cotton sheet loosely over three sides to create cozy den privacy while keeping the front gate ventilated.',
        'Clip off collars with dangling ID tags inside crates to eliminate snagging hazards.',
      ],
      commonMistakes: [
        'Using the crate as timeout punishment after barking or accidents.',
        'Leaving dogs crated 8–10 hours daily without enrichment, potty breaks, or movement.',
      ],
      safetyPrecautions: [
        'Never lock an overtly panicked, paw-bleeding, or salivating dog inside a closed crate—consult a professional for separation distress.',
        'Keep crates out of direct harsh midday sun and monitor room temperatures carefully in summer.',
      ],
      quickSummary:
        'A crate is a humane bedroom and travel safety tool when paired with gradual positive meals, safe sizing, and strict respect for age-appropriate rest intervals.',
      exercise: {
        title: 'Dinner in the Den',
        prompt: 'Feed three consecutive meals near or inside your open crate this week with a comfortable non-slip pad and collar removed.',
        checkpoints: ['Checked standing/turning clearance', 'Zero forced door pushing', 'Collar snag check completed'],
      },
      referenceIds: ['rspca-welfare', 'avma-general'],
      indexTerms: ['Crate training', 'Den', 'Safe confinement', 'Travel safety'],
    },
    {
      id: 'ch-2-7',
      partId: 2,
      chapterNumber: '2.7',
      globalIndex: 15,
      title: 'Toilet and Potty Training',
      subtitle: 'Predictable routines, enzymatic cleanup, and frustration-free reliability',
      pageCount: 2,
      learningObjectives: [
        'Predict exact puppy potty triggers (waking, eating, drinking, playing).',
        'Clean indoor accidents cleanly with enzymatic solutions that erase odor traces.',
        'Build reliability safely even during high-rise apartment or monsoon schedules.',
      ],
      sections: [
        {
          heading: 'Prevent Accidents With Biology, Not Blame',
          paragraphs: [
            'Young puppies lack full sphincter muscle control until roughly 16–20 weeks of age. Successful potty training is simply smart logistics: take your dog to the target spot BEFORE urgency hits, praise warmly and pay one delicious treat within two seconds of finishing outdoors (not after walking back inside!), and supervise calmly indoors.',
            'Predictable triggers almost always precede elimination: immediately upon waking from any nap, 10–20 minutes after eating or drinking, right after active tug or zoomies, and before bedtime.',
          ],
        },
        {
          heading: 'Why Ordinary Floor Soap Leaves Invisible Flags',
          paragraphs: [
            'Dogs possess noses far sharper than household bleach or lemon disinfectants. Ammonia-based cleaners actually resemble urine odors to a canine nose, inviting repeat visits to the exact same rug corner. Always blot moisture thoroughly and apply an enzyme-based pet cleaner that breaks down uric acid crystals cleanly.',
          ],
        },
      ],
      stepsTitle: 'The Foolproof Potty Routine',
      steps: [
        'Carry young puppies straight to the designated grass/drain spot on a calm leash after every wake-up or meal.',
        'Stand boring and still until your dog finishes sniffing and eliminates—play starts AFTER potty, never before.',
        'Quietly mark “Yes!” and deliver a soft treat right on the spot within 2 seconds.',
        'If nothing happens within 5 minutes, return indoors under close leash/crate supervision and retry in 15 minutes.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Monsoon Balcony Solution on Floor Nine',
        narrative:
          'During heavy Mumbai rains, a ten-week-old Shih Tzu hesitated to cross wet basement puddles. Setting up a shallow washable tray lined with real turf patch in a sheltered balcony corner gave her a consistent scent texture until she matured safely outdoors post-vaccination.',
        outcome: 'Texture consistency preserved clean indoor habits through heavy monsoon weeks.',
      },
      expertTips: [
        'Keep a quiet potty log for seven days—most guardians immediately spot the exact hour accidents recur.',
        'Cue words like “Go potty” work magically once murmured softly right AS elimination begins.',
      ],
      commonMistakes: [
        'Scolding or pushing a puppy’s nose near an accident—this only teaches dogs to hide behind sofas to eliminate.',
        'Using ammonia bleach products on indoor tile spots.',
      ],
      safetyPrecautions: [
        'For unvaccinated puppies, avoid high-traffic public parks frequented by unknown dogs; consult your vet on safe parvo-free balcony or garden spots.',
        'Consult a veterinarian promptly if sudden indoor urination appears in a previously house-trained adult (rule out UTIs or kidney disease).',
      ],
      quickSummary:
        'Potty mastery relies on predictable outings after sleep, food, and play, instant outdoor celebration, calm supervision indoors, and true enzymatic cleanup.',
      exercise: {
        title: '7-Day Elimination Rhythm Log',
        prompt: 'Record time of meal, water, outdoor success, and any indoor slip for 48 hours. Adjust scheduled outings ten minutes earlier than any repeating pattern.',
        checkpoints: ['Enzymatic cleaner stocked', 'Instant outdoor treats packed by door', 'Zero scolding policy agreed by family'],
      },
      referenceIds: ['merck-vet', 'avsab-training', 'rspca-welfare'],
      indexTerms: ['Potty training', 'Housebreaking', 'Enzymatic cleaner', 'Sphincter control'],
    },
    {
      id: 'ch-2-8',
      partId: 2,
      chapterNumber: '2.8',
      globalIndex: 16,
      title: 'Recall Training',
      subtitle: 'Turning your call into the highest-paying invitation in your dog’s world',
      pageCount: 2,
      learningObjectives: [
        'Protect recall cues by never pairing them with unpleasant endings.',
        'Progress cleanly from hallway name games to 10-meter long-line proofing.',
        'Use an emergency recall whistle or unique word reserved exclusively for huge jackpots.',
      ],
      sections: [
        {
          heading: 'Make Coming to You Feel Like Winning the Lottery',
          paragraphs: [
            'Coming away from fascinating smells, playful peers, or darting squirrels is arguably the hardest decision a dog ever faces. Your recall cue (“Come!” or a double whistle) must build an unbroken history of extraordinary joy—never dragging your dog straight to the car, nail clippers, or bitter ear drops.',
            'Practice the “Catch & Release” habit during safe enclosed outings: call your dog in, gently touch the collar, feed three fabulous treats, and cheerfully say “Go play!” nine times out of ten. Your dog learns that running to you never spoils fun—it unlocks extra fun.',
          ],
        },
        {
          heading: 'The Safety Bridge: Long Lines',
          paragraphs: [
            'Never gamble unproofed recall near traffic or cliffs. Clip a lightweight 10-meter (30 ft) biothane or webbing long line to the back ring of a Y-front harness during field practice. Your dog tastes freedom safely while you prevent ignored cues from turning into self-rewarding chase games.',
          ],
        },
      ],
      stepsTitle: 'Five-Stage Recall Blueprint',
      steps: [
        'Play indoor Ping-Pong Recall: two family members take turns calling ONCE and cheering backwards.',
        'Add gentle collar grabs right as rewards land so reaching for your dog predicts delicious snacks.',
        'Move outdoors onto a 10 m long line clipped to a harness in quiet open grass.',
        'Practice calling away from mild distractions (a tossed kibble pile) before bigger challenges.',
        'Build one separate emergency whistle paired strictly with real canned meat or cheese jackpots.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Rebuilding a Poisoned Word',
        narrative:
          'A Golden Retriever bolted whenever he heard “Come!” because it always ended his evening park romp. His family retired the word completely, started fresh with “Here!” paired exclusively with roasted liver jackpots and catch-and-release play, and restored brisk enthusiastic returns in four weeks.',
        outcome: 'Fresh cue plus honest reward ratio erased previous hesitation.',
      },
      expertTips: [
        'Crouch slightly sideways and run a few playful steps away—movement triggers joyful pursuit instantly.',
        'Never repeat the recall word angrily; walk calmly up the long line instead.',
      ],
      commonMistakes: [
        'Calling a dog while they are already mid-sprint toward a deer or traffic and losing the cue’s credibility.',
        'Scolding a slow return—scolding punishes the act of arriving beside you.',
      ],
      safetyPrecautions: [
        'NEVER attach a long line to a flat neck collar—high-speed stops can cause severe cervical spine injury. Use a padded harness and leather gloves to avoid rope burns.',
      ],
      quickSummary:
        'Great recall blends joyful jackpots, frequent catch-and-release play, collar-touch comfort, and safe long-line proofing long before trusting open spaces.',
      exercise: {
        title: 'Hallway Collar-Touch Jackpot',
        prompt: 'Call your dog brightly five times indoors today. Each time they arrive, slip two fingers smoothly onto the harness ring while feeding three soft treats one by one.',
        checkpoints: ['Collar/harness touch practiced happily', 'Zero nagging repeats', 'Biothane long line ready for outdoor stage'],
      },
      referenceIds: ['avsab-training', 'akc-breeds'],
      indexTerms: ['Recall', 'Long line', 'Catch and release', 'Emergency whistle'],
    },
    {
      id: 'ch-2-9',
      partId: 2,
      chapterNumber: '2.9',
      globalIndex: 17,
      title: 'Socialization Training',
      subtitle: 'Building confident, neutral resilience to sights, sounds, surfaces, and life',
      pageCount: 2,
      learningObjectives: [
        'Define true socialization as calm neutrality rather than chaotic dog-park greetings.',
        'Prioritize safe early exposures before 16 weeks in balance with veterinary disease protection.',
        'Pair unfamiliar stimuli with relaxed space and high-value treats.',
      ],
      sections: [
        {
          heading: 'Socialization Means Neutrality, Not Overwhelm',
          paragraphs: [
            'True socialization does NOT mean dragging a shy puppy up to greet twenty strangers or dumping them into a chaotic off-leash dog park. It means thoughtfully introducing new sights, sounds, floor textures, hats, umbrellas, gentle handling, and calm dogs at a comfortable distance—teaching your puppy that the big wide world feels safe and boringly pleasant.',
            'Because the peak developmental socialization window begins closing around 14–16 weeks—often right before final puppy vaccines finish—the American Veterinary Society of Animal Behavior notes that behavioral risk from under-socialization is just as real as infectious risk. Balance both wisely by carrying puppies safely in arms, strollers, or clean blankets in low-risk spots, and hosting vetted healthy playdates at home.',
          ],
        },
      ],
      stepsTitle: 'The Quality-Over-Quantity Socialization Rule',
      steps: [
        'Observe at a relaxed distance first (e.g., sitting on a clean park blanket 15 m away from joggers).',
        'Whenever your puppy calmly glances at a new stimulus (umbrella, broom, scooter), mark “Yes!” and feed.',
        'Practice gentle mock vet handling: touch one paw, lift one ear, open mouth softly—always paired with lick treats.',
        'Check body language continuously: loose and curious means proceed; tucked tail or hiding means add space.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Safe City Sounds Before Final Shots',
        narrative:
          'A nine-week-old Indie pup stayed safely off dirty pavement until vaccines completed, yet sat calmly in a canvas sling outside a quiet bakery watching scooters, elders using canes, and sweeping brooms while licking peanut-butter spoons. By week 16 she walked effortlessly past busy traffic.',
        outcome: 'Balanced exposure built confident neutrality without compromising parvovirus safety.',
      },
      expertTips: [
        'Prioritize variety over intensity: two cheerful calm interactions beat twenty rushed exhausting ones.',
        'Play low-volume recorded thunder, fireworks, and traffic audio during cozy meals during weeks 8–14.',
      ],
      commonMistakes: [
        'Forcing timid puppies to “face their fears” while strangers lean over and grab their heads.',
        'Keeping a puppy completely locked indoors until four months old, missing the prime openness window.',
      ],
      safetyPrecautions: [
        'Consult your veterinarian on local parvovirus and distemper risk before placing unvaccinated paws on shared public soil.',
        'Avoid unmonitored crowded dog parks with fragile young puppies or overwhelmed rescues.',
      ],
      quickSummary:
        'Great socialization pairs distance, choice, and positive food memories to grow poised neutrality across life’s sounds, surfaces, people, and handling—safely balanced with vaccine guidance.',
      exercise: {
        title: 'Weekly Five-Surface & Sound Checklist',
        prompt: 'Safely introduce one gentle surface texture (cardboard, yoga mat, metal tray) and one recorded sound at low volume paired with high-value rewards.',
        checkpoints: ['Distance respected throughout', 'Body language remained soft', 'Paired handling with rewards'],
      },
      referenceIds: ['avsab-training', 'wsava-vaccines', 'rspca-welfare'],
      indexTerms: ['Socialization', 'Critical window', 'Handling desensitization', 'Neutrality'],
    },
    {
      id: 'ch-2-10',
      partId: 2,
      chapterNumber: '2.10',
      globalIndex: 18,
      title: 'Training Puppies from 8 Weeks',
      subtitle: 'Week-by-week foundation priorities covering bite inhibition, sleep, and calm focus',
      pageCount: 2,
      imageId: 'puppy',
      learningObjectives: [
        'Sequence puppy skills realistically across weeks 8–24 without cognitive overload.',
        'Teach gentle mouthing and soft bite inhibition safely before adult teeth emerge.',
        'Protect vital 18–20 hour daily puppy sleep quotas to prevent overtired nipping.',
      ],
      sections: [
        {
          heading: 'Weeks 8 to 24: Foundations Over Flashy Tricks',
          paragraphs: [
            'During the earliest weeks home, emotional trust, safe sleep, potty rhythm, gentle handling, and soft bite inhibition outrank fancy tricks by a wide margin. Overtired puppies behave remarkably like overtired toddlers—zooming wildly, grabbing trouser legs, and snapping sharply at fingers. Scheduling enforced calm naps (1 hour awake, 2 hours cozy rest) transforms frantic evening shark-mouths into gentle learners.',
          ],
          table: {
            caption: 'Table 2.3 — Puppy Training Milestones (Weeks 8–24)',
            headers: ['Age Band', 'Primary Focus', 'Daily Training Load'],
            rows: [
              ['8–11 weeks', 'Name recognition, potty routine, crate love, soft handling', '3 × 2-minute joyful play bites'],
              ['12–15 weeks', 'Sit, Down, indoor loose leash, calm greetings, socialization', '3 × 4-minute calm drills'],
              ['16–20 weeks', 'Drop It, Leave It, Stay basics, safe teething chew swaps', '3 × 5-minute drills + sniff walks'],
              ['20–24 weeks', 'Recall on long line, outdoor proofing, calm cafe settle', 'Structured daily routine'],
            ],
          },
        },
      ],
      stepsTitle: 'Humane Bite Inhibition Redirect Protocol',
      steps: [
        'Keep soft rope and rubber chew toys within arm’s reach in every room.',
        'When puppy teeth press hard on skin, freeze your hands calmly and say a neutral “Oops!” or stand quietly behind a gate for 15 seconds.',
        'Immediately offer an appropriate chew toy and praise generously when teeth shift onto rubber or rope.',
        'Track sleep windows—sudden relentless ankle-biting almost always signals nap time.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Ending the 7 p.m. “Witching Hour”',
        narrative:
          'A ten-week-old Golden Retriever sprinted violently every evening at 7 p.m. nipping slippers and hands. Implementing a calm 6 p.m. sniff stroll, dinner inside a lick mat, and lights-dimmed crate nap cut frantic evening biting by 90% in five days.',
        outcome: 'Respecting 18-hour puppy sleep needs calmed biting far faster than scolding.',
      },
      expertTips: [
        'Teach “Trade / Drop It” with boring toys swapped for delicious treats before your puppy ever steals a dangerous sock.',
        'Avoid loud theatrical yelps around high-arousal terriers or retrievers—some interpret squeals as exciting play sounds.',
      ],
      commonMistakes: [
        'Playing rough hand-wrestling games with a cute puppy and punishing the same habit six months later.',
        'Over-exercising joints with long jogs or repetitive stair sprinting.',
      ],
      safetyPrecautions: [
        'Follow the gentle movement guideline: free self-paced exploration on soft grass rather than forced repetitive impact exercise.',
      ],
      quickSummary:
        'Great puppyhood training favors sleep, potty predictability, gentle handling, soft bite redirection, and joyful short drills over rigid obedience pressure.',
      exercise: {
        title: 'Enforced Nap Rhythm Check',
        prompt: 'Map one full puppy day alternating ~60 minutes of calm play/potty/training with ~90–120 minutes of quiet rest.',
        checkpoints: ['Chew toys planted in every room', 'Hands kept out of wrestling play', 'Sleep hours totaled ~18 hours'],
      },
      referenceIds: ['avsab-training', 'aaha-lifestyle', 'rspca-welfare'],
      indexTerms: ['Puppy training', 'Bite inhibition', 'Witching hour', 'Puppy sleep'],
    },
    {
      id: 'ch-2-11',
      partId: 2,
      chapterNumber: '2.11',
      globalIndex: 19,
      title: 'Advanced Obedience Training',
      subtitle: 'Heel precision, Leave It, Drop It, Go to Mat, and reliable distance cues',
      pageCount: 2,
      learningObjectives: [
        'Build rock-solid safety cues (“Leave It” and “Drop It”) around dropped foods and street debris.',
        'Train calm extended “Place / Go to Mat” settling around guests and dining tables.',
        'Layer crisp duration and distraction proofing for reliable real-world manners.',
      ],
      sections: [
        {
          heading: 'Everyday Safety Cues That Save Lives',
          paragraphs: [
            'Two advanced cues outperform every parlor trick combined: “Leave It” (ignore that object entirely and look back at me) and “Drop It” (open your mouth and release whatever you already hold). Never steal the “Leave It” item off the ground for your dog afterward—always pay from your separate pocket so the rule stays crystal clear: forbidden items NEVER turn into snacks.',
            'Combine these with “Go to Mat” (relax calmly on a defined bed until released). This single cue transforms dinner guests, delivery knocks, and busy family evenings effortlessly.',
          ],
        },
      ],
      stepsTitle: 'Teaching Bulletproof “Leave It”',
      steps: [
        'Enclose one boring kibble inside your closed fist beside your dog’s nose; wait quietly as they sniff or lick.',
        'The exact millisecond they pull back 1 cm, mark “Yes!” and feed a BETTER treat from your OTHER hand.',
        'Open your palm flat slowly; close fingers softly if nose dives forward, rewarding every glance away.',
        'Progress to floor items covered lightly, then uncovered, then dropped casually near your boots.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Dropped Medication on the Kitchen Floor',
        narrative:
          'When a pharmacy blister packet popped loose across ceramic tiles, the guardian instantly cued “Leave It!” Her Poodle froze mid-step, swung sharp eye contact back upward, and collected a cheese jackpot—giving her calm seconds to scoop up the tablet safely.',
        outcome: 'Rehearsed safety cues prevent costly emergency clinic visits.',
      },
      expertTips: [
        'Add subtle novelty to “Place” by moving the exact same mat into friends’ kitchens, cafes, and hotel rooms.',
        'Practice fading hand cues subtly so verbal cues work reliably when your hands carry groceries.',
      ],
      commonMistakes: [
        'Letting the dog eventually eat the item they were asked to “Leave It”—always reward from a separate source.',
        'Chasing a dog yelling “Drop It!”—chasing turns forbidden socks into exhilarating prize games.',
      ],
      safetyPrecautions: [
        'Do not wrestle hazardous sharp objects out of a resource-guarding dog’s mouth barehanded; trade calmly with overwhelmingly high-value wet food whenever safe.',
      ],
      quickSummary:
        'Advanced obedience focuses on real-life self-control: ignoring hazards, trading calmly, relaxing on cue, and listening seamlessly around real distractions.',
      exercise: {
        title: 'Two-Hand Leave It Challenge',
        prompt: 'Complete 10 calm reps today with low-value kibble in your closed hand and high-value chicken in your opposite pouch.',
        checkpoints: ['Dog glanced away voluntarily', 'Rewarded strictly from separate hand', 'Zero chasing initiated'],
      },
      referenceIds: ['avsab-training', 'akc-breeds'],
      indexTerms: ['Advanced obedience', 'Leave It', 'Drop It', 'Place cue', 'Impulse control'],
    },
    {
      id: 'ch-2-12',
      partId: 2,
      chapterNumber: '2.12',
      globalIndex: 20,
      title: 'Off-Leash Training and Safety',
      subtitle: 'Risk assessment, legal compliance, and deciding honestly when leashes keep dogs safest',
      pageCount: 2,
      learningObjectives: [
        'Assess wildlife, roadway, leash-law, and prey-drive risks objectively before removing a leash.',
        'Establish a realistic checklist proving recall readiness around real distractions.',
        'Use fenced Sniffspot-style fields or long lines responsibly for breeds with strong chase drives.',
      ],
      sections: [
        {
          heading: 'Leashes Are Love, Not Failure',
          paragraphs: [
            'Social media romanticizes unclipped dogs trotting gracefully through bustling cities, yet responsible professionals know many environments—busy roadways, open balconies, livestock tracks, crowded festivals, and areas with free-roaming territorial dogs—remain inherently unsafe off-leash regardless of training brilliance.',
            'Moreover, some athletic sighthounds (like Mudhol Hounds and Greyhounds) and tenacious scent hounds carry deeply hardwired chase or trail sequences capable of overpowering recall in milliseconds. Offering joyful freedom inside secure fenced fields or on a 10-meter biothane long line delivers full aerobic joy with zero traffic gamble.',
          ],
        },
      ],
      stepsTitle: 'The Off-Leash Readiness Gate',
      steps: [
        'Verify local municipal leash laws and written landowner permission.',
        'Confirm 95%+ recall response on a dragging long line past joggers, tossed balls, and wildlife scents.',
        'Ensure an automatic “check-in” habit where your dog glances back voluntarily every 15–30 seconds.',
        'Verify bright collar ID tags, current microchip registration, and solid “Leave It” & “Stay” cues.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Smart Sighthound Freedom',
        narrative:
          'A devoted Mudhol Hound guardian realized her dog’s extraordinary sprint speed meant one fleeing hare could carry him onto a highway half a kilometer away. Renting a secure fenced paddock twice weekly paired with daily long-line morning walks gave him breathless joy with total peace of mind.',
        outcome: 'Respecting breed biology preserved both exhilarating speed and physical safety.',
      },
      expertTips: [
        'Clip an unclipped leash cleanly around your shoulders only after proofing 30 consecutive outdoor days dragging a long line.',
        'Carry a compact slip spare leash and high-value squeezy meat tube on every off-leash outing.',
      ],
      commonMistakes: [
        'Allowing an overly exuberant dog to rush straight up to leashed strangers yelling “Don’t worry, he’s friendly!”—the leashed dog may be recovering from surgery or fearful.',
      ],
      safetyPrecautions: [
        'Never unclip near cliffs, active highways, dark dusk trails, or aggressive street-pack territories.',
      ],
      quickSummary:
        'True off-leash reliability requires verified proof, legal permission, and honest respect for prey drive. In public mixed spaces, calm leashes and long lines keep every dog safest.',
      exercise: {
        title: 'Environment Risk Check',
        prompt: 'Grade your usual walking route across 5 risks: traffic, livestock/wildlife, stray dogs, trash/poisons, and sightlines.',
        checkpoints: ['Checked ID tag legibility & microchip', 'Verified local leash laws', 'Tested long-line dragging recall'],
      },
      referenceIds: ['avma-general', 'rspca-welfare'],
      indexTerms: ['Off-leash', 'Safety', 'Prey drive', 'Long line', 'Microchip'],
    },
    {
      id: 'ch-2-13',
      partId: 2,
      chapterNumber: '2.13',
      globalIndex: 21,
      title: 'Training Aggressive or Fearful Dogs Safely',
      subtitle: 'Threshold management, muzzle positivity, and when to bring in veterinary professionals',
      pageCount: 2,
      learningObjectives: [
        'Recognize trigger distance thresholds and prevent rehearsal of defensive lunging.',
        'Introduce a well-fitted basket muzzle happily as a calm safety aid.',
        'Know clear red flags requiring a certified force-free behaviorist or veterinary behaviorist.',
      ],
      sections: [
        {
          heading: 'Aggression Almost Always Roots in Fear, Pain, or Stress',
          paragraphs: [
            'Most leash reactivity and defensive snapping stem from fear, frustration, past trauma, or undiagnosed medical pain (such as silent ear infections or hip arthritis)—not dominance plots. Because punishing a fearful dog validates their belief that approaching strangers equal pain, aversive corrections reliably worsen aggression long term.',
            'Safe rehabilitation rests on three foundations: a complete veterinary pain/medical check, strict distance management below the emotional “threshold” where your dog can still take soft treats calmly, and gradual counterconditioning that changes “Oh no, a dog!” into “A dog means chicken falls from the sky!”',
          ],
        },
        {
          heading: 'Removing Stigma From Basket Muzzles',
          paragraphs: [
            'A properly sized cage basket muzzle—where a dog can pant widely, drink water, and receive soft treats—is a mark of responsible guardianship, not shame. Trained gradually with peanut butter smears, it empowers safe veterinary visits, public walks, and professional behavior assessments without bite risk.',
          ],
        },
      ],
      stepsTitle: 'Working Safely Below Threshold',
      steps: [
        'Schedule a comprehensive veterinary pain check before writing any behavior plan.',
        'Map the exact distance (e.g., 12 meters) at which your dog notices a trigger calmly without freezing or barking.',
        'At or beyond that distance, use Look At That (LAT): mark calm glances at the trigger, pivot sideways, and feed.',
        'Walk at quiet off-peak hours and use visual barriers (parked cars, wide arcs) to prevent surprise encounters.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Crossing the Street Into Confidence',
        narrative:
          'A rescue German Shepherd lunged fiercely whenever cyclists zipped within three meters. Shifting to wide morning arcs, marking calm distance sightings with soft cheese, and partnering with a certified behavior consultant reduced threshold distance from 20 meters to 3 meters over five steady months.',
        outcome: 'Distance management plus counterconditioning rewired threat response safely.',
      },
      expertTips: [
        'If your dog drops a favorite piece of cheese when looking at a trigger, you are officially too close—add space immediately.',
        'Respect “Give Space” yellow bandannas or bright vest alerts during public walks.',
      ],
      commonMistakes: [
        'Tightening the leash sharply when spotting another dog—sudden tension telegraphs danger straight to your dog.',
        'Attempting DIY exposure flooding without professional support after a serious bite.',
      ],
      safetyPrecautions: [
        'Seek immediate guidance from a veterinary behaviorist (DACVB/equivalent) or qualified force-free consultant for any bite breaking skin or directed toward household children.',
        'Keep gates locked and physical barriers solid—never rely solely on verbal cues for bite-risk management.',
      ],
      quickSummary:
        'Safe fear and aggression recovery starts with medical pain clearance, zero punishment, comfortable distance below threshold, joyful basket-muzzle conditioning, and expert coaching.',
      exercise: {
        title: 'Threshold Distance Audit',
        prompt: 'Record the closest calm distance at which your dog spots a trigger, takes food easily, and keeps a soft jaw—use that number as your protective margin all week.',
        checkpoints: ['Medical check confirmed/scheduled', 'Safe margin distance recorded', 'Basket muzzle pant clearance checked if used'],
      },
      referenceIds: ['avsab-training', 'vieira-de-castro', 'merck-vet'],
      indexTerms: ['Aggression', 'Fear', 'Reactivity', 'Threshold', 'Basket muzzle', 'Counterconditioning'],
    },
    {
      id: 'ch-2-14',
      partId: 2,
      chapterNumber: '2.14',
      globalIndex: 22,
      title: 'Separation Anxiety',
      subtitle: 'Distinguishing panic from boredom and rebuilding calm solo confidence',
      pageCount: 2,
      learningObjectives: [
        'Differentiate true separation panic (drooling, frantic exit scratching, howling) from mild boredom.',
        'Run micro-duration systematic desensitization starting from seconds rather than hours.',
        'Combine home setup, enrichment, and veterinary support when anxiety runs severe.',
      ],
      sections: [
        {
          heading: 'Panic Cannot Be Cured by “Crying It Out”',
          paragraphs: [
            'True separation anxiety is a genuine panic disorder triggered when a dog perceives isolation from attachment figures. Letting a panicking dog “cry it out” inside a crate can elevate heart rate dramatically, crack teeth against steel bars, and intensify fear across weeks. Using an inexpensive indoor phone camera reveals quickly whether a dog sleeps peacefully after five minutes (normal adjustment) or paces, drools, and pants continuously (clinical distress).',
            'Recovery progresses in tiny, boring, calm micro-steps—touching the door handle, stepping outside for 3 seconds, returning calmly BEFORE whining begins—while suspending unassisted long departures through friends, pet sitters, or daycare.',
          ],
        },
      ],
      stepsTitle: 'Gentle Solo-Confidence Steps',
      steps: [
        'Film a quiet 10-minute solo window to gather honest baseline evidence without guessing.',
        'Desensitize pre-departure triggers (picking up keys, putting on shoes, grabbing bags) randomly with zero actual departure.',
        'Practice micro-absences staying strictly under your dog’s calm threshold (e.g., 5s → 15s → 45s → 2 min).',
        'Ask your veterinarian about situational calming support or behavioral medications for moderate-to-severe panic.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'From Torn Door Frames to Calm Naps',
        narrative:
          'A newly adopted Beagle howled non-stop the moment keys rattled. His family hired a neighbor sitter for full workdays temporarily, scrambled key-rattle cues ten times daily without leaving, and graduated micro-absences slowly over twelve weeks—reaching calm three-hour naps comfortably.',
        outcome: 'Suspending panic departures allowed genuine nervous-system healing.',
      },
      expertTips: [
        'Avoid exaggerated tearful goodbyes or theatrical arrivals; keep comings and goings calm and warm.',
        'White noise fans or quiet acoustic music help dampen echoing hallway footsteps.',
      ],
      commonMistakes: [
        'Assuming adopting a second dog automatically cures separation anxiety (many anxious dogs bond to humans, not peers).',
        'Punishing shredded blinds upon returning home—this deepens departure dread.',
      ],
      safetyPrecautions: [
        'Remove hazards near doorways and windows; panicking dogs occasionally injure paws or teeth attempting to escape.',
        'Consult a veterinarian promptly if panting, anorexia, or self-injury occurs.',
      ],
      quickSummary:
        'Separation anxiety reflects genuine panic, not naughtiness. Camera baselines, suspending long panics, scrambled departure cues, micro-steps, and veterinary partnership drive lasting recovery.',
      exercise: {
        title: 'Key-Rattle Neutrality Game',
        prompt: 'Pick up your car keys, sit right back on the sofa, and read for two minutes five times today so keys lose their automatic panic signal.',
        checkpoints: ['Camera check planned/reviewed', 'Zero crying-it-out rule set', 'Short absence sitter option identified'],
      },
      referenceIds: ['avsab-training', 'merck-vet', 'rspca-welfare'],
      indexTerms: ['Separation anxiety', 'Desensitization', 'Departure cues', 'Camera assessment'],
    },
    {
      id: 'ch-2-15',
      partId: 2,
      chapterNumber: '2.15',
      globalIndex: 23,
      title: 'Excessive Barking',
      subtitle: 'Identifying why your dog speaks and channeling alert habits calmly',
      pageCount: 2,
      learningObjectives: [
        'Classify barking into its primary driver: alert, demand, boredom, fear, or medical discomfort.',
        'Manage hallway/window sightlines cleanly to reduce false alarms.',
        'Teach a calm “Thank You / Quiet” acknowledgment ritual without shouting.',
      ],
      sections: [
        {
          heading: 'Shouting Matches Sound Like Joining the Chorus',
          paragraphs: [
            'Barking is normal canine communication; only chronic, distressing, or unmanageable barking requires intervention. Yelling “Quiet!” from the sofa rarely teaches silence—to an excited dog, loud human voices sound like cheering backup! Instead, diagnose the root function first: alert barking at corridor footsteps, demand barking for dinner, boredom barking in empty yards, or anxiety barking alone.',
          ],
          table: {
            caption: 'Table 2.4 — Barking Drivers & Targeted Solutions',
            headers: ['Barking Function', 'Typical Clues', 'Humane Intervention'],
            rows: [
              ['Alert / Territorial', 'Runs to window/door on sounds or silhouettes', 'Window film, white noise, cheerful “Thank you, enough!”'],
              ['Attention / Demand', 'Stares straight at you, brief pauses watching face', 'Withdraw eye contact quietly; pay calm silence immediately'],
              ['Boredom / Under-stimulation', 'Rhythmic nonstop outdoor barking at nothing', 'Decompression walks, scent puzzles, rotating enrichment'],
              ['Fear / Pain', 'High-pitched yelp/bark with tucked ears or sudden onset', 'Vet exam & distance counterconditioning'],
            ],
          },
        },
      ],
      stepsTitle: 'The Calm “Thank You” Alert Routine',
      steps: [
        'Walk calmly near the door/window when your dog gives one to two alert barks.',
        'Glance out cheerfully and say “Thank you, I see it!”—then gently invite your dog into the kitchen.',
        'Toss three quiet floor treats away from the doorway to shift arousal into sniffing.',
        'Block repetitive balcony/window triggers with removable frosted privacy film.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Quieting Corridor Delivery Alarms',
        narrative:
          'A lively Pomeranian barked fiercely whenever apartment elevators chimed. Adding a soft white-noise speaker beside the entryway plus scattering tiny treats across a kitchen snuffle mat after a quick “Thank you!” trimmed barking from three minutes to two brief woofs.',
        outcome: 'Addressing auditory triggers plus reinforcing disengagement restored quiet.',
      },
      expertTips: [
        'Never wait out demand barking and then crack angrily on bark #25—that accidentally trains marathon barking.',
      ],
      commonMistakes: [
        'Using shock or citronella bark collars, which cause pain or surprise without solving the underlying stress trigger.',
      ],
      safetyPrecautions: [
        'Rule out cognitive dysfunction (dementia) or hearing loss if an older dog suddenly starts vocalizing repetitively at night.',
      ],
      quickSummary:
        'Effective bark reduction solves the underlying message—blocking visual triggers, adding sound buffers, reinforcing calm silence, and meeting daily mental needs without harsh collars.',
      exercise: {
        title: '24-Hour Bark Trigger Map',
        prompt: 'Log every loud barking burst today with time, trigger, and duration. Identify one environmental barrier you can put in place tonight.',
        checkpoints: ['Identified primary bark driver', 'Stopped yelling back', 'Tested calm kitchen scatter redirect'],
      },
      referenceIds: ['avsab-training', 'rspca-welfare'],
      indexTerms: ['Barking', 'Alert barking', 'Demand barking', 'Window film', 'Bark collar risks'],
    },
    {
      id: 'ch-2-16',
      partId: 2,
      chapterNumber: '2.16',
      globalIndex: 24,
      title: 'Chewing, Digging and Jumping Problems',
      subtitle: 'Humane redirection for the top three everyday household nuisances',
      pageCount: 2,
      learningObjectives: [
        'Prevent costly household chewing via smart storage and texture-matched safe toys.',
        'Redirect yard digging into a cool resting spot or sanctioned dig zone.',
        'Replace exuberant guest jumping with a dependable four-paws-on-the-floor greeting.',
      ],
      sections: [
        {
          heading: 'Three Normal Behaviors Placed in Inconvenient Spots',
          paragraphs: [
            'Chewing massages sore teething gums and releases calming endorphins. Digging cools bellies in hot weather and satisfies terrier/hound foraging instincts. Jumping attempts simply to reach closer to human faces for warm greetings. Fixing all three rests on identical logic: block accidental rehearsal, offer a superior legal target, and reward the calm alternative generously.',
          ],
        },
      ],
      stepsTitle: 'Quick Fix Trio',
      steps: [
        'Chewing: Keep shoes/chargers behind closed doors; offer varied textures (frozen rubber, braided cotton, safe nylon).',
        'Digging: Shade cool dirt with raised breathable cots; bury squeaky toys in one sandbox corner labeled for digging.',
        'Jumping: Ask guests to step sideways with zero eye contact and drop five flat treats straight onto the entryway mat.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'Saving Dining Chair Legs',
        narrative:
          'A teething Labrador pup chewed wooden chair rungs while humans cooked dinner. Matching the wooden texture with a safe veterinarian-checked coffee-wood stick smeared lightly with mashed pumpkin—plus setting up a penned play space—saved every remaining chair.',
        outcome: 'Texture-matching safe chews satisfies oral instincts accurately.',
      },
      expertTips: [
        'Rotate five toys in and out of a closet weekly so old toys feel freshly exciting again.',
      ],
      commonMistakes: [
        'Kneeing a jumping dog in the chest or stepping on hind toes—these cause injury and increase frantic excitement.',
        'Giving dogs old household slippers to chew—dogs cannot distinguish an old leather sneaker from a new one.',
      ],
      safetyPrecautions: [
        'Avoid overly hard weight-bearing antlers, cooked bones, or rock-hard stones that commonly fracture premolar teeth.',
        'Secure electrical cords inside chew-proof conduit sleeves.',
      ],
      quickSummary:
        'Chewing, digging, and jumping vanish fastest when management removes temptation and safe texture-matched or floor-level alternatives pay far better.',
      exercise: {
        title: 'Floor-Level Audit',
        prompt: 'Drop down to dog eye height in your living room for two minutes. Move every tempting wire, sock, or remote safely above nose reach.',
        checkpoints: ['Cords protected', 'Three legal chew textures available', 'Entryway scatter jar filled for guests'],
      },
      referenceIds: ['rspca-welfare', 'avsab-training'],
      indexTerms: ['Chewing', 'Digging', 'Jumping', 'Texture matching', 'Management'],
    },
    {
      id: 'ch-2-17',
      partId: 2,
      chapterNumber: '2.17',
      globalIndex: 25,
      title: 'Training Rescue and Adopted Dogs',
      subtitle: 'Decompression timelines, confidence building, and patience after transition',
      pageCount: 2,
      learningObjectives: [
        'Guide newly adopted dogs gently through the 3-3-3 decompression progression.',
        'Set calm predictability without overwhelming shy rescues with visitors or pet stores.',
        'Spot hidden strengths and gently address unknown trauma histories.',
      ],
      sections: [
        {
          heading: 'Respect the 3-3-3 Decompression Framework',
          paragraphs: [
            'Shelter kennels, street survival, or rehoming shifts flood a dog’s nervous system with cortisol. Even a seemingly cheerful rescue may behave very differently on Day 1 versus Week 4 once exhaustion lifts. Give generous quiet decompression during the first three days (minimal guests, predictable potty walks, soft hiding bed).',
            'Across the first three weeks, gentle routines settle confidence and true personality emerges. By month three, genuine deep attachment blossoms—the ideal moment to expand social adventures gradually.',
          ],
        },
      ],
      stepsTitle: 'First-Month Rescue Checklist',
      steps: [
        'Use a double-leash security system (collar + snug Y-front harness) for the first 30 days—startled rescues bolt surprisingly fast.',
        'Schedule a calm veterinary checkup during week one to clear parasites, dental pain, or skin infections.',
        'Hand-feed part of daily meals calmly indoors without forcing eye contact or crowding corners.',
        'Keep visitors staggered and quiet; allow the dog full choice to retreat behind a safe gate.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'The Quiet Corner Rescue',
        narrative:
          'A timid adopted Indian Pariah stayed curled behind the armchair for four full days. Instead of pulling her out gently, her guardians sat reading quietly across the room tossing soft bits of boiled egg occasionally. On day five she padded quietly over to sniff a shoelace; by week six she joyfully requested evening walks.',
        outcome: 'Choice and patient predictability unlocked deep voluntary trust.',
      },
      expertTips: [
        'Use calming scent enrichment (lick mats, cardboard tear boxes) to lower adrenaline safely without demanding scary eye contact.',
      ],
      commonMistakes: [
        'Throwing a huge “Welcome Home” party or rushing straight to a busy pet mall on Day 2.',
      ],
      safetyPrecautions: [
        'Never leave newly adopted dogs alone outdoors behind low walls or gaps—flight instincts peak in unfamiliar homes.',
      ],
      quickSummary:
        'Adopted dogs flourish through calm predictability, double-leash safety, patience during the 3-3-3 window, and letting voluntary curiosity guide affection.',
      exercise: {
        title: 'Safe-Zone Blueprint',
        prompt: 'Design one cozy quiet corner with fresh water, a plush bed, and zero foot traffic where your adopted dog is never disturbed.',
        checkpoints: ['Double-clip backup leash ready', 'Vet check scheduled', 'Calm visitor delay agreed'],
      },
      referenceIds: ['rspca-welfare', 'avsab-training', 'merck-vet'],
      indexTerms: ['Rescue dogs', 'Decompression', '3-3-3 guideline', 'Double-leash safety'],
    },
    {
      id: 'ch-2-18',
      partId: 2,
      chapterNumber: '2.18',
      globalIndex: 26,
      title: 'Training Senior Dogs',
      subtitle: 'Adapting cues for joint comfort, soft hearing, and cognitive vitality',
      pageCount: 2,
      learningObjectives: [
        'Modify physical positions and floor traction to keep training painless for aging joints.',
        'Transition smoothly to clear hand gestures or gentle floor vibrations if hearing fades.',
        'Keep aging minds engaged through low-impact scent enrichment.',
      ],
      sections: [
        {
          heading: 'Dignity, Comfort, and Lifelong Learning',
          paragraphs: [
            'Training never expires. Mental novelty keeps neural circuits vibrant and helps buffer age-related canine cognitive dysfunction. For older companions, adapt cues thoughtfully: replace crisp repeated “Sits” on slick marble with relaxed standing chin-rests, soft palm nose-targets, and slow indoor scent searches.',
            'If hearing softens, pair every cue with clear, high-contrast hand signals visible from the front. If eyesight dims, rely on cheerful vocal phrasing, consistent furniture layouts, and distinctive lavender or citrus scent anchors near steps and water bowls.',
          ],
        },
      ],
      stepsTitle: 'Senior-Friendly Enrichment Adjustments',
      steps: [
        'Perform all training on padded yoga mats or thick carpet runners—zero slick tiles.',
        'Keep active drills brief (2–3 minutes) with warm soft low-calorie treats.',
        'Replace rapid jumping or fetch twists with ground-level scent cup puzzles.',
        'Ask your veterinarian about joint comfort support if reluctance or stiffness surfaces.',
      ],
      example: {
        label: 'Educational Scenario (Hypothetical)',
        isHypothetical: true,
        title: 'New Hand Signals at Age Twelve',
        narrative:
          'When a beloved twelve-year-old Cocker Spaniel stopped answering his name from across the yard, hearing tests revealed mild age-related deafness. Introducing gentle porch-light flashes and clear open-hand gestures restored effortless joyful communication indoors and outdoors.',
        outcome: 'Sensory adaptations maintained independence and joy well into senior years.',
      },
      expertTips: [
        'Wake deaf senior dogs gently with the soft scent of a treat near their nose or a gentle floor tap rather than startling their shoulder.',
      ],
      commonMistakes: [
        'Calling a senior dog “stubborn” when arthritis pain or fading hearing actually blocks response.',
      ],
      safetyPrecautions: [
        'Avoid steep jumping, slippery stairs, or intense midday heat during outdoor scent walks.',
      ],
      quickSummary:
        'Older dogs love learning when sessions prioritize soft rugs, low-impact brain puzzles, visual hand cues, and veterinary comfort support.',
      exercise: {
        title: 'One-Cup Scent Search',
        prompt: 'Hide one soft low-calorie treat beneath an overturned plastic cup on a non-slip rug; cheer gently as your senior nudges it free.',
        checkpoints: ['Non-slip footing verified', 'Low-calorie soft rewards chosen', 'Short cheerful 3-minute session'],
      },
      referenceIds: ['aaha-lifestyle', 'merck-vet', 'avsab-training'],
      indexTerms: ['Senior training', 'Deaf dogs', 'Hand signals', 'Cognitive enrichment'],
    },
  ],
};
