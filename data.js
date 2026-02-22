// BehaviorBridge — Intervention Data Bank
// Each behavior maps to interventions organized by function (why) and tier (intensity)

const BEHAVIORS = [
  {
    id: "elopement",
    label: "Elopement / Running Away",
    description: "Student leaves assigned area, runs from adults, or exits the classroom without permission.",
    icon: "🚪"
  },
  {
    id: "aggression",
    label: "Physical Aggression",
    description: "Hitting, kicking, biting, throwing objects at others, or other physical acts directed at people.",
    icon: "⚡"
  },
  {
    id: "noncompliance",
    label: "Noncompliance / Task Refusal",
    description: "Refusing to follow directions, ignoring adult requests, or passively not completing tasks.",
    icon: "🚫"
  },
  {
    id: "disruption",
    label: "Classroom Disruption",
    description: "Calling out, making noises, leaving seat, talking to peers during instruction, or other behaviors that interrupt learning.",
    icon: "📢"
  },
  {
    id: "selfInjury",
    label: "Self-Injurious Behavior",
    description: "Head banging, skin picking, biting self, hitting self, or other behaviors causing harm to one's own body.",
    icon: "🩹"
  },
  {
    id: "tantrums",
    label: "Tantrums / Emotional Outbursts",
    description: "Crying, screaming, falling to the floor, property destruction, or prolonged emotional episodes.",
    icon: "🌪️"
  }
];

const FUNCTIONS = [
  {
    id: "attention",
    label: "Attention-Seeking",
    description: "The behavior is maintained by gaining social attention from adults or peers.",
    guideQuestions: [
      "Does the behavior increase when the student is not receiving attention?",
      "Does the student look at adults or peers during or after the behavior?",
      "Does the behavior stop when attention is provided?"
    ]
  },
  {
    id: "escape",
    label: "Escape / Avoidance",
    description: "The behavior is maintained by getting away from or avoiding a non-preferred task, person, or setting.",
    guideQuestions: [
      "Does the behavior occur when a demand or task is presented?",
      "Does the behavior stop when the demand is removed?",
      "Is the behavior more likely with difficult or non-preferred tasks?"
    ]
  },
  {
    id: "tangible",
    label: "Access to Tangibles",
    description: "The behavior is maintained by gaining access to a preferred item, activity, or privilege.",
    guideQuestions: [
      "Does the behavior occur when a preferred item is removed or denied?",
      "Does the behavior stop when the item or activity is provided?",
      "Does the student reach for or look at a specific item during the behavior?"
    ]
  },
  {
    id: "sensory",
    label: "Sensory / Automatic",
    description: "The behavior is maintained by internal sensory stimulation — it feels good or reduces discomfort regardless of social consequences.",
    guideQuestions: [
      "Does the behavior occur even when the student is alone?",
      "Does the behavior seem rhythmic or repetitive?",
      "Does the behavior appear unrelated to what's happening around the student?"
    ]
  }
];

const TIERS = [
  { id: "tier1", label: "Tier 1 — Universal / Preventive", description: "Classroom-wide strategies for all students." },
  { id: "tier2", label: "Tier 2 — Targeted / Small Group", description: "Additional support for at-risk students, often in small groups." },
  { id: "tier3", label: "Tier 3 — Intensive / Individualized", description: "Highly individualized, wraparound strategies for students with persistent needs." }
];

// ─────────────────────────────────────────────
// INTERVENTION BANK
// Key: `${behaviorId}_${functionId}`
// Each entry has tier1, tier2, tier3 arrays
// ─────────────────────────────────────────────

const INTERVENTIONS = {

  // ═══════════════════════════════════════════
  // ELOPEMENT
  // ═══════════════════════════════════════════
  elopement_attention: {
    tier1: [
      "Provide frequent positive attention and check-ins throughout the day",
      "Assign the student a classroom job near the door (greeter, door holder)",
      "Use proximity praise — praise students who remain in the area",
      "Implement structured transition routines with verbal narration"
    ],
    tier2: [
      "Create a check-in/check-out (CICO) system with a preferred adult",
      "Use a visual schedule showing when adult attention is available",
      "Provide a 'help' or 'talk' card the student can use instead of leaving",
      "Schedule brief 1:1 time with the student at predictable intervals"
    ],
    tier3: [
      "Develop a Functional Behavior Assessment (FBA) and Behavior Intervention Plan (BIP)",
      "Assign a dedicated 1:1 aide for transition times",
      "Create a structured re-entry routine (no lecture, clear steps to rejoin)",
      "Implement a safety plan with crisis team coordination",
      "Teach replacement behavior: raising hand or using a break card to request attention"
    ]
  },
  elopement_escape: {
    tier1: [
      "Offer choices within tasks to increase engagement",
      "Break tasks into smaller, manageable chunks with built-in breaks",
      "Use visual timers so students know how long a task will last",
      "Pre-teach expectations before transitions and difficult activities"
    ],
    tier2: [
      "Teach and reinforce the use of a break card or escape pass (limited uses per day)",
      "Modify task difficulty — provide scaffolding or adjusted assignments",
      "Use a 'first/then' board (first work, then preferred activity)",
      "Implement a structured cool-down area in the classroom"
    ],
    tier3: [
      "Conduct an FBA to identify specific escape triggers",
      "Develop individualized task modifications based on assessment",
      "Create a graduated exposure plan for non-preferred tasks",
      "Implement a token economy for task completion with immediate reinforcement",
      "Develop a crisis/elopement safety protocol with building staff"
    ]
  },
  elopement_tangible: {
    tier1: [
      "Clearly communicate when preferred items/activities will be available",
      "Use visual schedules showing when free time or preferred activities occur",
      "Provide structured access to preferred items throughout the day",
      "Implement classroom-wide token or point system for earning privileges"
    ],
    tier2: [
      "Create an individualized reinforcement menu with the student",
      "Use contingency maps showing appropriate ways to earn items",
      "Provide a visual countdown to preferred activity times",
      "Teach the student to request items/activities using appropriate language"
    ],
    tier3: [
      "Develop a personalized schedule with frequent access to preferred items woven in",
      "Create a behavioral contract specifying earning criteria",
      "Implement a high-frequency reinforcement schedule, gradually thinning over time",
      "Teach and practice waiting skills with visual supports and immediate reinforcement"
    ]
  },
  elopement_sensory: {
    tier1: [
      "Provide movement breaks for the whole class (brain breaks, stretching)",
      "Allow flexible seating options (standing desk, wobble chair, floor cushion)",
      "Incorporate movement into lessons (gallery walks, rotating stations)",
      "Maintain a sensory-friendly classroom (lighting, noise level, visual clutter)"
    ],
    tier2: [
      "Create a sensory diet plan with the occupational therapist",
      "Provide a designated movement path or area within the classroom",
      "Offer a fidget toolkit and teach appropriate use",
      "Schedule regular sensory breaks using a visual timer"
    ],
    tier3: [
      "Conduct a sensory profile assessment with OT",
      "Develop an individualized sensory diet with specific activities and schedule",
      "Create a safe, supervised movement space the student can access with a pass",
      "Implement proprioceptive activities before high-demand tasks (heavy work, wall pushups)",
      "Consult with related services for comprehensive sensory programming"
    ]
  },

  // ═══════════════════════════════════════════
  // AGGRESSION
  // ═══════════════════════════════════════════
  aggression_attention: {
    tier1: [
      "Provide high rates of positive attention for appropriate social interactions",
      "Teach and model appropriate ways to get peer and adult attention",
      "Use class meetings to practice conflict resolution skills",
      "Implement planned ignoring of minor attention-seeking behaviors (when safe)"
    ],
    tier2: [
      "Set up structured social skills group focused on communication",
      "Create a signal system for the student to request adult attention appropriately",
      "Implement a CICO system with emphasis on positive interactions",
      "Provide role-play practice for getting attention without aggression"
    ],
    tier3: [
      "Develop an FBA and BIP specifically targeting aggressive responses to low attention",
      "Provide 1:1 social skills instruction with generalization practice",
      "Implement non-contingent attention on a fixed schedule",
      "Create a crisis response plan for aggressive episodes",
      "Coordinate with mental health provider for anger management support"
    ]
  },
  aggression_escape: {
    tier1: [
      "Offer choices and autonomy within assignments",
      "Pre-correct before difficult tasks ('This might be hard — here's your plan')",
      "Chunk tasks and provide frequent check-ins",
      "Establish clear, predictable routines to reduce anxiety"
    ],
    tier2: [
      "Teach and practice a calm-down routine (deep breathing, counting, safe space)",
      "Provide modified assignments that match the student's skill level",
      "Use a 'help' card system so the student can request support without escalating",
      "Implement a structured escape procedure (break pass to a calm area)"
    ],
    tier3: [
      "Conduct an FBA identifying specific demand triggers",
      "Develop a de-escalation plan with warning signs and staff responses",
      "Create a graduated task exposure hierarchy",
      "Implement intensive teaching of replacement communication ('I need a break')",
      "Develop a safety/crisis plan reviewed by the behavior team"
    ]
  },
  aggression_tangible: {
    tier1: [
      "Establish clear classroom expectations for sharing and turn-taking",
      "Teach and reinforce appropriate requesting language",
      "Use visual supports showing available vs. unavailable items",
      "Implement consistent routines for distributing materials and managing turns"
    ],
    tier2: [
      "Create an individualized token system for earning preferred items appropriately",
      "Practice waiting and turn-taking in structured small group settings",
      "Use social stories about sharing, waiting, and handling 'no'",
      "Implement a visual timer for turn-taking situations"
    ],
    tier3: [
      "Develop a BIP with specific strategies for tangible-related aggression",
      "Teach functional communication training (FCT) for requesting and accepting denial",
      "Create a structured schedule with guaranteed access times",
      "Implement intensive social skills training focused on negotiation and compromise",
      "Coordinate with family for consistent strategies across settings"
    ]
  },
  aggression_sensory: {
    tier1: [
      "Provide regular whole-class movement and sensory breaks",
      "Reduce environmental overstimulation (noise, lighting, crowding)",
      "Teach body awareness and self-regulation vocabulary to the whole class",
      "Incorporate heavy work activities into daily routines"
    ],
    tier2: [
      "Develop a sensory diet with OT that includes safe physical outlets",
      "Provide access to sensory tools (stress balls, resistance bands on chair legs)",
      "Create a calm-down corner with sensory options (weighted blanket, noise-canceling headphones)",
      "Implement scheduled physical activities before high-stimulation times"
    ],
    tier3: [
      "Conduct comprehensive sensory and behavioral assessment",
      "Develop an individualized sensory regulation plan",
      "Provide safe physical outlets on a scheduled basis (punching bag, trampoline with supervision)",
      "Implement a crisis prevention plan addressing sensory overload triggers",
      "Coordinate OT, behavior specialist, and mental health services"
    ]
  },

  // ═══════════════════════════════════════════
  // NONCOMPLIANCE
  // ═══════════════════════════════════════════
  noncompliance_attention: {
    tier1: [
      "Provide attention for compliance — catch them following directions",
      "Use the 'praise around' technique — praise peers who are complying",
      "Deliver instructions briefly and walk away (avoid hovering and repeated requests)",
      "Implement class-wide positive reinforcement for following directions"
    ],
    tier2: [
      "Create a CICO system that specifically targets following directions",
      "Provide a signal or private cue before giving the student a direction",
      "Use precision requests (wait 5–10 seconds after a direction before repeating)",
      "Schedule brief positive 1:1 interactions not contingent on compliance"
    ],
    tier3: [
      "Develop an FBA/BIP targeting noncompliance maintained by attention",
      "Implement non-contingent attention to reduce the establishing operation",
      "Use high-probability request sequences (easy–easy–easy–hard) to build momentum",
      "Provide intensive individual counseling addressing the need for connection",
      "Create a self-monitoring system for following directions with adult feedback"
    ]
  },
  noncompliance_escape: {
    tier1: [
      "Give clear, concise, one-step directions",
      "Offer embedded choices ('Would you like to start with #1 or #5?')",
      "Use visual task lists students can check off",
      "Build in frequent breaks and transitions during long tasks"
    ],
    tier2: [
      "Modify assignments to the student's instructional level",
      "Implement a 'first/then' system with strong reinforcers",
      "Teach the student to appropriately request a break or help",
      "Use task analysis to break large assignments into checkpoints"
    ],
    tier3: [
      "Conduct an FBA focusing on escape-maintained noncompliance",
      "Develop individualized academic accommodations based on current skill levels",
      "Implement errorless learning strategies to build task confidence",
      "Create a graduated task introduction plan to build tolerance",
      "Use high-probability request sequences followed by immediate reinforcement"
    ]
  },
  noncompliance_tangible: {
    tier1: [
      "Use class-wide token or point systems where compliance earns preferred activities",
      "Clearly post daily schedule so students know when preferred activities occur",
      "Provide consistent follow-through — compliance leads to what was promised",
      "Use Grandma's Rule: 'When you finish ___, then you can ___'"
    ],
    tier2: [
      "Create an individualized reinforcement menu the student selects from",
      "Implement a behavioral contract with specific expectations and rewards",
      "Provide visual contingency maps ('If I follow the direction → I earn ___')",
      "Offer immediate, small reinforcers for compliance rather than delayed, large ones"
    ],
    tier3: [
      "Develop a BIP with dense reinforcement schedule for compliance",
      "Implement a personalized token economy with high-value reinforcers",
      "Use functional communication training to request items appropriately",
      "Create an individualized daily schedule embedding preferred activities as reinforcement",
      "Coordinate with family for consistent contingency management"
    ]
  },
  noncompliance_sensory: {
    tier1: [
      "Allow movement during instruction (standing, pacing in a designated area)",
      "Provide sensory-friendly options for completing tasks (whisper phone, fidget tools)",
      "Reduce unnecessary sensory demands in the environment",
      "Offer alternative response methods (verbal, written, typed, drawn)"
    ],
    tier2: [
      "Consult with OT to develop a sensory-informed approach to directions",
      "Provide a sensory checklist — does the student need a sensory break before complying?",
      "Use an alert program (Zones of Regulation, Interoception curriculum) to teach self-awareness",
      "Allow the student to complete tasks in a preferred sensory environment"
    ],
    tier3: [
      "Conduct a comprehensive sensory and behavioral assessment",
      "Develop an individualized plan that addresses sensory needs before demanding compliance",
      "Implement a proactive sensory schedule aligned with task demands",
      "Use assistive technology or environmental modifications to reduce sensory barriers",
      "Coordinate OT, teacher, and behavior support for integrated planning"
    ]
  },

  // ═══════════════════════════════════════════
  // DISRUPTION
  // ═══════════════════════════════════════════
  disruption_attention: {
    tier1: [
      "Provide frequent specific praise for on-task and quiet behavior",
      "Use a class-wide group contingency (e.g., whole-class reward for respectful listening)",
      "Seat the student near the teacher for easy access to positive interactions",
      "Ignore minor disruptions while immediately reinforcing appropriate behavior"
    ],
    tier2: [
      "Implement a CICO system targeting appropriate participation",
      "Provide a private signal to redirect the student (hand on desk, visual cue card)",
      "Create structured opportunities for the student to have positive attention (classroom helper, peer tutor)",
      "Use self-monitoring checklists for respectful participation"
    ],
    tier3: [
      "Develop an FBA/BIP for attention-maintained disruption",
      "Provide scheduled 1:1 attention on a fixed time schedule (noncontingent reinforcement)",
      "Implement a differential reinforcement plan (DRA — reinforce appropriate bids for attention)",
      "Create an individualized social skills plan targeting appropriate attention-seeking",
      "Coordinate with school counselor for group or individual social skills instruction"
    ]
  },
  disruption_escape: {
    tier1: [
      "Increase engagement through active participation strategies (response cards, pair-share)",
      "Provide clear learning objectives and connect tasks to student interests",
      "Use varied instructional methods to maintain attention",
      "Build in brain breaks between instructional segments"
    ],
    tier2: [
      "Modify task difficulty or length based on student ability",
      "Provide a break card the student can use before disrupting",
      "Implement a structured work system (clear beginning, steps, and end)",
      "Use a timer to show how much work time remains"
    ],
    tier3: [
      "Conduct an FBA focusing on escape-maintained disruption",
      "Develop individualized academic modifications and accommodations",
      "Create a personalized schedule alternating preferred and non-preferred tasks",
      "Implement intensive teaching of self-advocacy skills ('I need help,' 'I need a break')",
      "Use functional communication training as a replacement for disruptive escape behavior"
    ]
  },
  disruption_tangible: {
    tier1: [
      "Establish and review classroom expectations for earning free time and privileges",
      "Use a visible class-wide reinforcement system (marble jar, clip chart, point board)",
      "Redirect students to the schedule showing when preferred activities are available",
      "Provide consistent follow-through on classroom contingencies"
    ],
    tier2: [
      "Implement an individualized point or token system for earned privileges",
      "Create a visual contingency map for the student",
      "Provide choices of reinforcers to maintain motivation",
      "Use Premack principle — preferred activity follows non-preferred completion"
    ],
    tier3: [
      "Develop a BIP with intensive reinforcement schedule for appropriate behavior",
      "Implement a personalized token economy with daily and weekly rewards",
      "Teach functional communication for requesting items and activities",
      "Create a structured daily schedule with embedded preferred activities",
      "Use behavioral contracting with regular review and adjustment"
    ]
  },
  disruption_sensory: {
    tier1: [
      "Provide whole-class movement breaks every 15–20 minutes",
      "Allow use of fidget tools that don't distract others",
      "Offer flexible seating options",
      "Reduce sensory overload — minimize visual clutter and noise"
    ],
    tier2: [
      "Create an individual sensory toolkit for the student's desk",
      "Implement a sensory break schedule (e.g., every 20 minutes, 2-minute break)",
      "Use noise-canceling headphones during independent work",
      "Consult OT for specific sensory strategies"
    ],
    tier3: [
      "Conduct a sensory profile and comprehensive behavioral assessment",
      "Develop an individualized sensory diet aligned with the classroom schedule",
      "Implement proactive sensory regulation activities before high-demand times",
      "Create a calm-down space with multiple sensory options",
      "Coordinate OT, behavior team, and teacher for a unified plan"
    ]
  },

  // ═══════════════════════════════════════════
  // SELF-INJURY
  // ═══════════════════════════════════════════
  selfInjury_attention: {
    tier1: [
      "Provide frequent noncontingent attention throughout the day",
      "Teach the class about checking in on friends and expressing care appropriately",
      "Create a warm, supportive classroom climate with consistent adult presence",
      "Respond to SIB calmly — provide brief attention, then redirect"
    ],
    tier2: [
      "Schedule predictable 1:1 check-ins with a preferred adult",
      "Teach the student alternative ways to request attention or express needs",
      "Implement a CICO system with a strong relational component",
      "Use a visual cue system to signal 'I need you' without SIB"
    ],
    tier3: [
      "Conduct an FBA and develop a BIP with crisis component",
      "Implement noncontingent reinforcement on a dense fixed-time schedule",
      "Develop a comprehensive safety plan with medical consultation",
      "Provide intensive FCT for communicating needs",
      "Coordinate with mental health provider, family, and medical team"
    ]
  },
  selfInjury_escape: {
    tier1: [
      "Reduce task demands proactively when signs of frustration appear",
      "Provide clear expectations and visual supports for all tasks",
      "Build in frequent, predictable breaks",
      "Use calming strategies instruction for the whole class (deep breathing, mindfulness)"
    ],
    tier2: [
      "Teach and reinforce use of a break card before SIB occurs",
      "Modify tasks to reduce frustration — adjust difficulty, length, or format",
      "Implement a structured calm-down procedure with visual supports",
      "Provide a safe space the student can access when overwhelmed"
    ],
    tier3: [
      "Conduct an FBA identifying specific demand-related triggers",
      "Develop a BIP with antecedent modifications and crisis protocols",
      "Implement intensive FCT ('I need a break,' 'This is too hard')",
      "Create a graduated exposure plan to build task tolerance",
      "Develop a safety/crisis plan with medical consultation and staff training"
    ]
  },
  selfInjury_tangible: {
    tier1: [
      "Provide clear, predictable schedules so students know when preferred items are available",
      "Teach appropriate requesting and waiting to the whole class",
      "Use visual supports for transitioning away from preferred activities",
      "Offer consistent access to a variety of reinforcing items/activities"
    ],
    tier2: [
      "Create visual countdown timers for transitions from preferred activities",
      "Teach FCT for requesting items ('I want ___,' 'Can I have ___?')",
      "Implement a visual schedule showing when preferred items will be available",
      "Use social stories about waiting and handling disappointment"
    ],
    tier3: [
      "Conduct an FBA and develop a BIP addressing tangible-related SIB",
      "Implement intensive FCT with immediate reinforcement for appropriate requests",
      "Create a highly structured schedule with frequent, guaranteed access to preferred items",
      "Develop a safety plan with environmental modifications to prevent injury",
      "Coordinate medical, behavioral, and therapeutic services"
    ]
  },
  selfInjury_sensory: {
    tier1: [
      "Provide regular sensory breaks and movement opportunities for all students",
      "Create a sensory-friendly classroom environment",
      "Teach body awareness and self-regulation strategies to the whole class",
      "Offer access to a variety of sensory tools (fidgets, weighted items, textured objects)"
    ],
    tier2: [
      "Develop a sensory diet with OT providing safe sensory input matching the function of SIB",
      "Provide matched sensory alternatives (e.g., vibrating toy instead of head-hitting)",
      "Implement a proactive sensory schedule with visual supports",
      "Create a safe sensory space with appropriate materials"
    ],
    tier3: [
      "Conduct a comprehensive sensory and behavioral assessment",
      "Develop an intensive sensory diet providing matched stimulation on a dense schedule",
      "Implement environmental modifications to reduce sensory triggers",
      "Provide protective equipment if needed, with medical team guidance",
      "Coordinate OT, behavior analyst, medical provider, and family for unified plan"
    ]
  },

  // ═══════════════════════════════════════════
  // TANTRUMS
  // ═══════════════════════════════════════════
  tantrums_attention: {
    tier1: [
      "Provide high rates of positive attention during calm, appropriate behavior",
      "Teach feeling vocabulary and appropriate expression to the whole class",
      "Use planned ignoring during minor tantrum behavior (when safe)",
      "Implement class-wide social-emotional learning curriculum"
    ],
    tier2: [
      "Implement CICO focused on emotional regulation and appropriate attention-seeking",
      "Teach alternative attention-seeking behaviors and practice in structured settings",
      "Schedule predictable positive attention throughout the day",
      "Use a feelings check-in system (visual mood meter, check-in board)"
    ],
    tier3: [
      "Conduct an FBA and develop a BIP for attention-maintained tantrums",
      "Implement noncontingent attention on a dense schedule",
      "Develop a de-escalation plan with specific staff responses at each stage",
      "Provide intensive social skills and emotional regulation instruction",
      "Coordinate with mental health provider for therapeutic support"
    ]
  },
  tantrums_escape: {
    tier1: [
      "Provide clear, predictable routines and expectations",
      "Offer choices within tasks to increase autonomy",
      "Use visual timers and schedules to reduce uncertainty",
      "Pre-teach coping strategies before challenging tasks"
    ],
    tier2: [
      "Teach and reinforce calm-down strategies (breathing, counting, safe space)",
      "Modify tasks to reduce frustration while maintaining expectations",
      "Implement a structured break system the student can access proactively",
      "Use first/then boards with strong reinforcers"
    ],
    tier3: [
      "Conduct an FBA identifying specific escape triggers and escalation patterns",
      "Develop a BIP with de-escalation protocols and environmental modifications",
      "Implement intensive FCT for communicating frustration and need for breaks",
      "Create a graduated exposure plan for non-preferred demands",
      "Develop a comprehensive crisis plan with trained staff"
    ]
  },
  tantrums_tangible: {
    tier1: [
      "Establish consistent classroom rules about earning and accessing privileges",
      "Teach the whole class about waiting, turn-taking, and handling disappointment",
      "Use visual schedules to show when preferred items/activities are available",
      "Provide consistent follow-through — tantrums do not lead to access"
    ],
    tier2: [
      "Create an individualized reinforcement system for appropriate requesting and waiting",
      "Use social stories about managing disappointment and waiting",
      "Implement visual countdown timers for transitioning from preferred to non-preferred",
      "Teach coping strategies specific to denied access situations"
    ],
    tier3: [
      "Conduct an FBA and develop a BIP for tangible-maintained tantrums",
      "Implement intensive FCT for requesting, waiting, and accepting 'no'",
      "Create a dense schedule of preferred item access contingent on regulation",
      "Develop a crisis plan for severe tantrum episodes",
      "Coordinate with family for consistent contingency management across settings"
    ]
  },
  tantrums_sensory: {
    tier1: [
      "Provide regular sensory and movement breaks throughout the day",
      "Maintain a calm, predictable sensory environment",
      "Teach whole-class self-regulation strategies (Zones of Regulation, mindfulness)",
      "Offer sensory tools and flexible seating options"
    ],
    tier2: [
      "Develop a sensory diet with OT addressing sensory triggers for tantrums",
      "Create a calm-down kit with sensory items (weighted lap pad, stress ball, headphones)",
      "Implement proactive sensory regulation activities before known triggers",
      "Teach the student to recognize sensory overload and request help"
    ],
    tier3: [
      "Conduct a comprehensive sensory and behavioral assessment",
      "Develop an intensive sensory regulation plan aligned with the daily schedule",
      "Create a safe, sensory-rich calm-down space with staff support",
      "Implement environmental modifications to reduce sensory triggers",
      "Coordinate OT, behavior analyst, mental health provider, and family"
    ]
  }
};

// ─────────────────────────────────────────────
// DATA-COLLECTION TEMPLATES
// ─────────────────────────────────────────────
const DATA_COLLECTION = {
  frequency: {
    label: "Frequency / Event Recording",
    description: "Tally each time the behavior occurs. Best for discrete behaviors with a clear start and end.",
    template: "Date: ___ | Observer: ___ | Setting: ___\n\nTime | Tally | Antecedent | Consequence\n-----|-------|-----------|------------\n     |       |           |\n     |       |           |\n\nTotal occurrences: ___"
  },
  duration: {
    label: "Duration Recording",
    description: "Record how long each episode lasts. Best for behaviors that vary in length.",
    template: "Date: ___ | Observer: ___ | Setting: ___\n\nEpisode | Start Time | End Time | Duration | Notes\n--------|-----------|----------|----------|------\n   1    |           |          |          |\n   2    |           |          |          |\n\nTotal duration: ___ | Average duration: ___"
  },
  interval: {
    label: "Interval Recording",
    description: "Divide observation into equal intervals and note if behavior occurs. Best for ongoing behaviors.",
    template: "Date: ___ | Observer: ___ | Setting: ___\nInterval length: ___ minutes | Total observation: ___ minutes\n\nInterval | Occurred (✓/✗) | Notes\n---------|----------------|------\n  1      |                |\n  2      |                |\n  3      |                |\n\n% of intervals with behavior: ___"
  },
  abc: {
    label: "ABC (Antecedent-Behavior-Consequence)",
    description: "Document what happens before, during, and after the behavior. Best for identifying function.",
    template: "Date: ___ | Observer: ___ | Student: ___\n\nTime | Antecedent (what happened before) | Behavior (what the student did) | Consequence (what happened after)\n-----|-----------------------------------|--------------------------------|----------------------------------\n     |                                   |                                |\n     |                                   |                                |\n\nPossible function: □ Attention  □ Escape  □ Tangible  □ Sensory"
  }
};

// Quick-mode presets for common scenarios
const QUICK_PRESETS = [
  {
    id: "elem_elopement",
    label: "Elementary student who runs from class",
    behavior: "elopement",
    func: "escape",
    studentAge: "Elementary (K-5)",
    setting: "General Education Classroom"
  },
  {
    id: "elem_aggression",
    label: "Young student who hits when frustrated",
    behavior: "aggression",
    func: "escape",
    studentAge: "Elementary (K-5)",
    setting: "General Education Classroom"
  },
  {
    id: "ms_disruption",
    label: "Middle schooler disrupting for peer attention",
    behavior: "disruption",
    func: "attention",
    studentAge: "Middle School (6-8)",
    setting: "General Education Classroom"
  },
  {
    id: "sped_sib",
    label: "Student with disabilities engaging in self-injury",
    behavior: "selfInjury",
    func: "sensory",
    studentAge: "Elementary (K-5)",
    setting: "Self-Contained Special Education"
  },
  {
    id: "tantrum_denied",
    label: "Student tantrums when told 'no'",
    behavior: "tantrums",
    func: "tangible",
    studentAge: "Elementary (K-5)",
    setting: "General Education Classroom"
  },
  {
    id: "hs_refusal",
    label: "High schooler refusing to do work",
    behavior: "noncompliance",
    func: "escape",
    studentAge: "High School (9-12)",
    setting: "General Education Classroom"
  }
];
