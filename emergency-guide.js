window.LESSONS.push(...[
 {
  "title": "Troubleshooting 01 — Engine failure on takeoff / rejected takeoff",
  "group": "08 · Seneca — emergencies & troubleshooting",
  "source": "PEA FSM 4.5–4.6, pp. 98–102; AFM VB-563 §II",
  "amt": "Aircraft-specific procedure rationale plus clearly identified engineering interpretation; not an approved checklist",
  "sourceUrl": "POH-761-577.pdf",
  "body": [
   "Recognition — unexpected yaw, acceleration loss, asymmetric engine indications, sound or vibration during takeoff are cues. A constant-speed propeller can mask a power decrease on the tachometer, so do not wait for zero RPM. Maintain directional control and assess actual runway/flightpath.",
   "Before departure — calculate accelerate-stop, takeoff distance and OEI performance for actual weight, temperature, pressure altitude and runway conditions. Brief available landing area, obstacles, and the conditions that make continuation unacceptable. A light twin's 100 MPH CAS checklist division is not a transport V1 or a guarantee of climb.",
   "Ground roll below 100 MPH CAS — the PEA checklist calls for closing both throttles and stopping straight ahead. Where runway is adequate, confirm gear down; where inadequate, apply maximum effective braking and follow checklist actions for master and fuel selectors. Closing both throttles removes the thrust asymmetry and prevents continued acceleration.",
   "At or above 100 MPH CAS — PEA distinguishes adequate runway from inadequate runway/decision to continue. If usable runway remains, close throttles and land straight ahead if airborne; stop using effective braking. A speed alone does not justify continuation.",
   "If continuation is chosen and achievable — the referenced checklist prioritizes heading, 105 MPH, full available power, climb attitude, drag reduction at the specified conditions, identification, verification, feather and mixture cutoff. Use the complete checklist; do not spend low-altitude time on fuel/ignition diagnosis. Gear retraction requires attention to remaining landing area, positive climb and applicable speed limitations.",
   "Why a low-altitude failure is critical — windmilling drag and asymmetric thrust can consume the small excess power available. Pulling to maintain altitude while speed decays increases AOA and may compromise control. If climb performance is inadequate, prioritize controlled landing options over a forced climb.",
   "Training safety — PEA's simulated ground-roll failure limit is 40 MPH, and simulated failure after liftoff is not below 500 ft AGL (FSM 6.10.1–2). These are simulation restrictions, not thresholds for actual failures. No student-initiated failure testing."
  ],
  "questions": [
   [
    "What is the 100 MPH division?",
    "A PEA checklist classification, not V1 or guaranteed continuation speed."
   ],
   [
    "Why close both throttles in a reject?",
    "Remove asymmetric thrust and stop acceleration."
   ],
   [
    "Why not troubleshoot after liftoff at low altitude?",
    "It consumes the time and attention needed for control, drag reduction and landing decisions."
   ],
   [
    "What determines actual OEI climb?",
    "Weight, density altitude, engine output, drag/configuration and technique."
   ]
  ],
  "facts": [
   [
    "Priority",
    "Aircraft control and required immediate actions"
   ],
   [
    "Diagnostic limit",
    "Only when time, altitude and aircraft condition allow"
   ],
   [
    "Authority",
    "Current aircraft AFM, supplements and approved checklist; PEA FSM for training"
   ]
  ],
  "figs": [],
  "flow": [
   "Recognize",
   "Control",
   "Reject if landing area available",
   "If continuation appropriate: approved OEI procedure",
   "Land/communicate"
  ],
  "guide": true,
  "emergency": true
 },
 {
  "title": "Troubleshooting 02 — In-flight engine failure: identify, verify, decide",
  "group": "08 · Seneca — emergencies & troubleshooting",
  "source": "PEA FSM 4.7, pp. 103–104; AFH ch. 13",
  "amt": "Aircraft-specific procedure rationale plus clearly identified engineering interpretation; not an approved checklist",
  "sourceUrl": "POH-761-577.pdf",
  "body": [
   "Recognition — yaw toward the weaker engine, performance deterioration and engine indication changes support suspicion. Partial power can be harder to identify than total failure; RPM alone is not definitive when the governor is working.",
   "Control — maintain heading and airspeed; PEA uses VYSE 105 MPH for best OEI performance. Use rudder and the appropriate bank to control sideslip, and assess whether altitude can be maintained. Directional control takes precedence over holding an assigned altitude.",
   "Configuration — PEA 4.7 establishes full-forward mixtures, props and throttles, flaps retracted, gear up within limits, fuel selectors ON and pumps ON. Why: maximize available thrust, reduce drag and restore ordinary fuel routing and backup pressure. Verify actual aircraft conditions and follow the aircraft-approved procedure.",
   "Identify — the foot not applying rudder pressure points toward the suspected failed engine (dead foot, dead engine). Bank, trim, wind and partial power can complicate recognition, so this is only a clue.",
   "Verify — the PEA procedure calls for retarding the suspected engine throttle and assessing the change in yaw/power, then restoring as directed. A lack of significant change supports the diagnosis. Protect the only operating engine: verify before feathering or shutting off fuel.",
   "Decide — if time/altitude do not permit fault isolation, PEA directs securing the failed engine. If conditions allow and there are no indications that make restart unsafe, follow 4.8. Smoke, fire, major vibration, mechanical damage or serious lubrication problems require a different decision and checklist.",
   "Communication and landing — declare the emergency when appropriate, request assistance and choose a suitable landing airport based on actual OEI performance and terrain/weather. Reevaluate as conditions change. Do not treat troubleshooting success as proof of continued airworthiness."
  ],
  "questions": [
   [
    "Why can RPM stay normal after a power loss?",
    "A governing propeller can adjust pitch to hold selected RPM while torque falls."
   ],
   [
    "What does dead foot/dead engine establish?",
    "A suspected engine, not final verification."
   ],
   [
    "When do you skip troubleshooting?",
    "When time, altitude, aircraft control or hazard severity makes it unsafe."
   ],
   [
    "Does VYSE ensure positive climb?",
    "No; it provides best available OEI rate under defined conditions."
   ]
  ],
  "facts": [
   [
    "Priority",
    "Aircraft control and required immediate actions"
   ],
   [
    "Diagnostic limit",
    "Only when time, altitude and aircraft condition allow"
   ],
   [
    "Authority",
    "Current aircraft AFM, supplements and approved checklist; PEA FSM for training"
   ]
  ],
  "figs": [],
  "flow": [
   "Control",
   "Configure",
   "Identify",
   "Verify",
   "Decide: secure or troubleshoot",
   "Land"
  ],
  "guide": true,
  "emergency": true
 },
 {
  "title": "Troubleshooting 03 — Inoperative engine troubleshooting: fuel, air, mixture, ignition",
  "group": "08 · Seneca — emergencies & troubleshooting",
  "source": "PEA FSM 4.8 p. 105; Piper POH pp. 2-3, 2-10; RSA lab",
  "amt": "Aircraft-specific procedure rationale plus clearly identified engineering interpretation; not an approved checklist",
  "sourceUrl": "POH-761-577.pdf",
  "body": [
   "Entry condition — first establish control, complete the in-flight engine-failure checklist and verify the affected engine. Troubleshoot only if adequate time, altitude and aircraft condition permit. This lesson explains the approved sequence, not a substitute for the actual checklist.",
   "1. Fuel selector (affected engine) — PEA calls for selecting CROSSFEED if on normal supply, or ON if already crossfeeding. This tests whether the usual supply path is unavailable: fuel quantity, selector, venting and upstream restriction are possible factors. Crossfeed changes supply routing; it does not transfer fuel between wing tanks. Never select both to CROSSFEED, and observe AFM crossfeed restrictions.",
   "2. Alternate air (affected engine) — selecting the alternate induction source bypasses the primary air filter. A blocked or iced filter may reduce airflow and therefore the RSA airflow demand signal. Recovery is evidence consistent with intake restriction, not proof of the exact cause; heated alternate air does not protect the airframe from ice.",
   "3. Mixture (affected engine) — PEA specifies rich. This restores the normal fuel-metering command if a mixture control was incorrectly positioned. It cannot correct an empty fuel source or mechanical failure. Use the actual approved checklist rather than experimenting with mixture positions.",
   "4. Electric fuel pumps — PEA directs both ON and fuel-flow check. Backup pressure can compensate for certain engine-driven pump failures, but a downstream metering fault or complete upstream blockage may persist. A pressure-derived flow indication does not prove each cylinder has fuel.",
   "5. Magnetos (affected engine) — PEA calls for selecting left or right ignition individually to isolate a possible ignition-side problem. A rough-running engine may improve when an impaired ignition path is isolated. Exact switch operation and subsequent settings follow the checklist; never confuse the affected engine's switches with the operating engine.",
   "Interpret the outcome — a recovery after one action is a clue, not a definitive diagnosis. Changes can coincide with intermittent faults. If no recovery, or if conditions deteriorate, discontinue diagnosis, use the appropriate securing checklist and plan a safe landing. Log sequence, indications and response for maintenance.",
   "Boundary — do not diagnose internal RSA diaphragms, adjust jets, open fuel lines or manipulate engine controls outside approved procedures in flight. Do not try to reproduce a suspected failure after landing without maintenance authorization."
  ],
  "questions": [
   [
    "Why is crossfeed first in this checklist?",
    "It tests whether changing the fuel source restores delivery."
   ],
   [
    "Why use alternate air?",
    "It bypasses a potentially obstructed primary filter."
   ],
   [
    "What can an electric pump compensate for?",
    "Certain failures of normal fuel pressure generation, not every restriction or empty tank."
   ],
   [
    "Why check magnetos individually?",
    "To isolate an ignition path that may be contributing to roughness or failure."
   ],
   [
    "If engine restarts after crossfeed, does that prove a blocked vent?",
    "No; several source-path problems remain possible."
   ]
  ],
  "facts": [
   [
    "Priority",
    "Aircraft control and required immediate actions"
   ],
   [
    "Diagnostic limit",
    "Only when time, altitude and aircraft condition allow"
   ],
   [
    "Authority",
    "Current aircraft AFM, supplements and approved checklist; PEA FSM for training"
   ]
  ],
  "figs": [],
  "flow": [
   "Fuel selector",
   "Alternate air",
   "Mixture",
   "Electric pumps",
   "Magnetos",
   "Evaluate/secure"
  ],
  "guide": true,
  "emergency": true
 },
 {
  "title": "Troubleshooting 04 — Feathering, securing and restart decisions",
  "group": "08 · Seneca — emergencies & troubleshooting",
  "source": "PEA FSM 4.9–4.10 pp. 106–110; Piper POH pp. 2-4, AFM §II",
  "amt": "Aircraft-specific procedure rationale plus clearly identified engineering interpretation; not an approved checklist",
  "sourceUrl": "POH-761-577.pdf",
  "body": [
   "Feathering purpose — an unpowered windmilling propeller extracts energy from airflow and generates considerable drag. Coarse feathered blade angle reduces windmilling drag and improves available OEI performance.",
   "Verification before securing — PEA requires throttle verification, followed by feather and mixture cutoff on the verified engine. Use correct lever identification and verbal confirmation when operating as a crew. Partial-power decisions depend on actual aircraft performance and checklist guidance.",
   "Propeller mechanics — the original Seneca Hartzell uses oil toward fine/high RPM and charged dome gas toward feather. Centrifugal locks prevent feather selection from moving the blades to feather below about 800 RPM during shutdown. Do not wait unnecessarily for a failed engine to stop if feathering is required.",
   "Securing logic — the PEA procedure then addresses trim, bank toward operative engine, affected fuel selector, cowl flaps, alternator, fuel pumps, magnetos and electrical load. Each reduces unnecessary fuel/ignition, drag or load while preserving cooling and power from the operating engine. Refer to the full checklist for exact order and phase-specific pump positions.",
   "Restart decision — restart only if the cause and aircraft condition support it under the applicable AFM/FSM and sufficient altitude exists. Do not restart following fire or suspected severe mechanical damage. Preserve the ability to land; a restart attempt costs time, drag and electrical energy.",
   "Restart mechanism — advancing prop control and starter-assisted rotation can restore oil pressure and unfeathering as prescribed. PEA 4.10 includes mixture/fuel/ignition setup, starter until windmilling, warm-up at 15 in MP, cowl flap and alternator checks, with a defined no-start priming branch. Use the exact approved checklist, not this explanatory summary.",
   "After restart — verify stable oil pressure, RPM, fuel indications, temperature and useful power; follow warm-up and checklist requirements. A temporary recovery does not establish reliability. Land appropriately and report the failure."
  ],
  "questions": [
   [
    "Why does a windmilling prop create drag?",
    "Airflow drives it and the engine, extracting energy from the aircraft."
   ],
   [
    "What prevents feathering below about 800 RPM in the original design?",
    "Centrifugal feather locks."
   ],
   [
    "When is restart inappropriate?",
    "When prohibited by the checklist or fire, major damage, severe vibration or lubrication failure is suspected."
   ],
   [
    "Why warm a restarted engine before returning to cruise power?",
    "To allow lubrication and temperature conditions to stabilize as specified."
   ]
  ],
  "facts": [
   [
    "Priority",
    "Aircraft control and required immediate actions"
   ],
   [
    "Diagnostic limit",
    "Only when time, altitude and aircraft condition allow"
   ],
   [
    "Authority",
    "Current aircraft AFM, supplements and approved checklist; PEA FSM for training"
   ]
  ],
  "figs": [],
  "flow": [
   "Verify",
   "Feather",
   "Secure",
   "Monitor good engine",
   "Restart only if safe/authorized"
  ],
  "guide": true,
  "emergency": true
 },
 {
  "title": "Troubleshooting 05 — OEI approach, landing and go-around decision",
  "group": "08 · Seneca — emergencies & troubleshooting",
  "source": "PEA FSM 4.11–4.12 pp. 111–113; 6.10.4 p. 196",
  "amt": "Aircraft-specific procedure rationale plus clearly identified engineering interpretation; not an approved checklist",
  "sourceUrl": "POH-761-577.pdf",
  "body": [
   "Planning — choose a suitable runway and approach considering actual OEI climb/descent ability, terrain, wind, runway length, traffic and weather. Give yourself time to establish a stable approach and minimize configuration changes.",
   "Landing configuration — PEA specifies propeller feathered on the failed engine; when the landing field is made, lower gear within limits and select no more than 25° flap as required. Target final speed is 105 MPH. These values are for the referenced PEA PA-34-200 procedure, not all twins.",
   "Why delay gear/flaps — both increase drag and can eliminate any residual climb capability. Extension before landing is assured may make reaching the runway impossible; avoid stretching the glide or sacrificing directional control.",
   "Fuel and cooling — review approved fuel-selector/pump positions for landing and operating-engine temperature management. The good engine is the remaining source of thrust; monitor it instead of focusing exclusively on the failed side.",
   "Go-around — PEA labels actual OEI go-around as avoid if possible and does not recommend initiation below 800 ft AGL. This is not a guarantee above 800 ft. If required and achievable, follow the actual approved checklist, coordinating gradual power increase, flap/gear sequence, VYSE and trim. Insufficient climb performance may make an attempted go-around unsafe.",
   "Training restrictions — simulated OEI go-around following simulated OEI approach is generally prohibited without specified authorization; PEA 6.10.4 provides a two-engine simulated go-around above 500 ft AGL. Do not interpret those training rules as an actual-failure recovery guarantee.",
   "Common error — assuming a twin behaves like a two-engine normal approach after a failure, or continuing an unstable approach because go-around capability is limited. Plan well ahead to avoid being forced into that choice."
  ],
  "questions": [
   [
    "What are the PEA OEI final speed and maximum flap?",
    "105 MPH and 25° maximum."
   ],
   [
    "Why wait until the field is made?",
    "Gear and flaps can consume the small excess power available."
   ],
   [
    "Does 800 ft assure a safe OEI go-around?",
    "No; performance and circumstances govern."
   ],
   [
    "Why monitor the good engine?",
    "It is the remaining source of thrust and may be operating at high load."
   ]
  ],
  "facts": [
   [
    "Priority",
    "Aircraft control and required immediate actions"
   ],
   [
    "Diagnostic limit",
    "Only when time, altitude and aircraft condition allow"
   ],
   [
    "Authority",
    "Current aircraft AFM, supplements and approved checklist; PEA FSM for training"
   ]
  ],
  "figs": [],
  "flow": [
   "Select field",
   "Plan stable approach",
   "Gear/flaps when assured",
   "105 MPH per FSM",
   "Land"
  ],
  "guide": true,
  "emergency": true
 },
 {
  "title": "Troubleshooting 06 — Rough running, low fuel pressure and RSA symptoms",
  "group": "08 · Seneca — emergencies & troubleshooting",
  "source": "Piper POH pp. 2-3, 2-10, 7-9, 8-1; PEA FSM 4.7–4.8; engineering interpretation",
  "amt": "Aircraft-specific procedure rationale plus clearly identified engineering interpretation; not an approved checklist",
  "sourceUrl": "POH-761-577.pdf",
  "body": [
   "Recognition — roughness, reduced manifold pressure or performance, abnormal fuel indication, temperature asymmetry or vibration can have different causes. Identify the affected engine only after cross-checking and maintaining control.",
   "Low supply pressure — think tank availability, vent, selector, filter/gascolator, pumps, vapor or indication fault. An electric pump provides backup pressure in the approved checklist; a normal flow indication alone cannot establish actual cylinder fuel delivery.",
   "High indicated flow with roughness — the original Seneca pressure-derived gauge can show high indicated GPH when a nozzle is restricted. Affected cylinder delivery may be reduced despite increased sensed pressure. An actual-flow aftermarket transducer may behave differently.",
   "Induction obstruction — icing or filter blockage can reduce air consumption and consequently metered flow. The alternate-air path bypasses the filter. If checklist action improves power, the evidence supports an induction restriction but does not identify its exact location.",
   "Ignition — single-magneto roughness or excessive run-up drop can be related to plug fouling, lead, timing or magneto issues. In flight use the verified affected-engine troubleshooting checklist when safe. During ground run-up, an unresolved abnormal result is a no-go.",
   "Mechanical concerns — strong vibration, metallic noise, abnormal oil pressure or fire are not routine fuel-troubleshooting problems. Use appropriate abnormal/emergency response and avoid reintroducing power to a potentially damaged engine merely to diagnose it.",
   "Maintenance report — record RPM, MP, fuel pressure/flow, oil pressure/temp, CHT/EGT if installed, weather, selector/pump state and sequence of changes. These are diagnostic observations, not permission to perform adjustments."
  ],
  "questions": [
   [
    "How can a blocked nozzle indicate high flow?",
    "Pressure-derived gauge interpretation can be misleading when nozzle resistance rises."
   ],
   [
    "Does normal pressure guarantee normal fuel metering?",
    "No; downstream distribution and metering faults can remain."
   ],
   [
    "What is the safe response to an unresolved abnormal run-up?",
    "Do not depart; obtain appropriate maintenance evaluation."
   ],
   [
    "Why not assume a rough engine has a clogged injector?",
    "Ignition, fuel, induction and mechanical faults can overlap."
   ]
  ],
  "facts": [
   [
    "Priority",
    "Aircraft control and required immediate actions"
   ],
   [
    "Diagnostic limit",
    "Only when time, altitude and aircraft condition allow"
   ],
   [
    "Authority",
    "Current aircraft AFM, supplements and approved checklist; PEA FSM for training"
   ]
  ],
  "figs": [],
  "flow": [
   "Observe",
   "Confirm affected engine",
   "Use applicable checklist",
   "Assess change",
   "Land and report"
  ],
  "guide": true,
  "emergency": true
 },
 {
  "title": "Troubleshooting 07 — Engine fire during start and fire in flight",
  "group": "08 · Seneca — emergencies & troubleshooting",
  "source": "PEA FSM 4.13–4.14 pp. 114–116; applicable AFM emergency procedures",
  "amt": "Aircraft-specific procedure rationale plus clearly identified engineering interpretation; not an approved checklist",
  "sourceUrl": "POH-761-577.pdf",
  "body": [
   "Distinguish scenarios — during start, pooled fuel or an induction fire may be involved; in-flight fire is an immediate threat to structure, systems and occupants. Do not use an engine-start fire procedure as an airborne fire checklist.",
   "During start — PEA first directs continued cranking to draw flame/fuel into the engine, with a no-start branch specifying mixture cutoff, throttle full and continued cranking. If engine starts, the procedure addresses continued operation to ingest the flame, then shutdown/inspection; if the fire persists, shut down and evacuate. Read the complete checklist and observe starter limits and actual hazard.",
   "Why the start procedure works — airflow can draw an induction flame inward; mixture cutoff reduces additional fuel. But an external fuel leak, fire elsewhere or persistent flames may not respond. Do not remain in an unsafe airplane attempting to save equipment.",
   "In-flight fire — PEA 4.14 directs isolation of the affected engine fuel selector, throttle closure, feather, mixture cutoff, heater/defroster off and affected pump off, then land as soon as possible. These actions remove fuel/power sources, reduce drag and limit possible smoke entry. Use the complete aircraft checklist promptly.",
   "Priority — aircraft control and prompt landing take precedence over finding the original leak or identifying the precise failed component. Declare emergency, brief occupants as able and select the safest available landing option; do not delay landing simply because visible flame disappears.",
   "Restart — do not attempt restart of a fire-affected engine. Damage may remain after flames disappear; after landing evacuate as required and arrange emergency response and maintenance inspection."
  ],
  "questions": [
   [
    "Why not troubleshoot fuel/ignition during a confirmed engine fire?",
    "Isolate the fire and land promptly; diagnostic delay increases exposure."
   ],
   [
    "Why turn heater/defroster off in the PEA fire checklist?",
    "To limit possible smoke/fume entry through those paths."
   ],
   [
    "Why can a fire disappear without the aircraft becoming safe?",
    "Heat damage and leaks may remain."
   ],
   [
    "What is the first action in the referenced start-fire checklist?",
    "Continue cranking as specified, unless immediate evacuation is required by the hazard."
   ]
  ],
  "facts": [
   [
    "Priority",
    "Aircraft control and required immediate actions"
   ],
   [
    "Diagnostic limit",
    "Only when time, altitude and aircraft condition allow"
   ],
   [
    "Authority",
    "Current aircraft AFM, supplements and approved checklist; PEA FSM for training"
   ]
  ],
  "figs": [],
  "flow": [
   "Fire recognition",
   "Approved fire checklist",
   "Control and land promptly",
   "Evacuate/inspect"
  ],
  "guide": true,
  "emergency": true
 },
 {
  "title": "Troubleshooting 08 — Gear unsafe, missing green or abnormal transit",
  "group": "08 · Seneca — emergencies & troubleshooting",
  "source": "PEA FSM 4.15 pp. 117–118; Piper POH landing gear systems",
  "amt": "Aircraft-specific procedure rationale plus clearly identified engineering interpretation; not an approved checklist",
  "sourceUrl": "POH-761-577.pdf",
  "body": [
   "Normal indications — three greens indicate downlocked switch states; red illuminates in transit and with gear-warning horn logic. All dark normally indicates retracted gear when electrical indications are functional. Selector position alone proves only command.",
   "Initial clues — persistent red, absent green, pump running too long, asymmetric visual position or warning horn at low power can indicate an actual extension issue or failed indication. A dim green with nav lights on may be mistaken for an extinguished light.",
   "PEA troubleshooting — stabilize flight; examine green/red indications and mirror, recycle only as directed and within limitations, check interchangeable indication bulbs where installed, and turn navigation lights off for daytime indication check as specified. PEA includes a low-power warning-horn check; horn behavior is supplementary, not conclusive proof of lock.",
   "Electrical versus hydraulic — a power supply, circuit breaker, switch or motor failure can prevent pump operation; a leak or actuator/lock problem can prevent motion despite pump operation. The mirror shows nose gear extension, not all locks. Do not assume an audible pump means the gear is locked.",
   "If normal checks fail — proceed to the emergency extension checklist rather than endlessly cycling the system. If indications remain uncertain, communicate with ATC/dispatch and request assistance; plan a safe landing according to actual AFM/PEA procedure.",
   "Suspected indication-only issue — PEA directs landing and stopping on the runway when gear appears extended but indication remains suspect, and qualified personnel verifying gear before taxi. If actual partial extension persists, the FSM references gear-up landing planning; do not invent an alternative configuration."
  ],
  "questions": [
   [
    "Why can lights be dim with navigation lights on?",
    "The system dims gear indication lighting for night operation."
   ],
   [
    "Does a visible nosewheel prove all gear downlocked?",
    "No."
   ],
   [
    "Why avoid repeated gear cycling?",
    "It can increase workload, consume electrical/hydraulic resources and worsen a malfunction."
   ],
   [
    "What follows unsuccessful normal gear checks?",
    "The approved emergency gear extension checklist."
   ]
  ],
  "facts": [
   [
    "Priority",
    "Aircraft control and required immediate actions"
   ],
   [
    "Diagnostic limit",
    "Only when time, altitude and aircraft condition allow"
   ],
   [
    "Authority",
    "Current aircraft AFM, supplements and approved checklist; PEA FSM for training"
   ]
  ],
  "figs": [],
  "flow": [
   "Check indications",
   "Check electrical/visual evidence",
   "Approved recycle if appropriate",
   "Emergency extension",
   "Landing plan"
  ],
  "guide": true,
  "emergency": true
 },
 {
  "title": "Troubleshooting 09 — Emergency gear extension and gear-up landing",
  "group": "08 · Seneca — emergencies & troubleshooting",
  "source": "PEA FSM 4.16–4.17 pp. 119–121; applicable AFM §II",
  "amt": "Aircraft-specific procedure rationale plus clearly identified engineering interpretation; not an approved checklist",
  "sourceUrl": "POH-761-577.pdf",
  "body": [
   "System principle — the original gear is held up by hydraulic pressure without mechanical uplocks. Pulling the emergency extension control releases that pressure so the gear can extend by its designed free-fall mechanism. It does not create hydraulic power or guarantee a damaged lock will engage.",
   "Preliminary checks — PEA specifies gear circuit breaker check, master ON, alternators checked and daytime nav lights OFF. These distinguish supply/indication problems from mechanical or hydraulic faults. Do not reset repeatedly or reenergize suspected fire-related faults.",
   "Extension — PEA requires below 100 MPH, selector DOWN, pull emergency knob, verify three greens and red extinguished. Lower speed reduces aerodynamic loads on the gear. Use actual approved checklist and aircraft configuration; do not apply these numbers to another Seneca variant.",
   "After successful emergency extension due to malfunction — leave the emergency knob pulled until maintenance has aircraft on jacks to assess hydraulic/electrical system. Do not retract to test whether the problem is solved.",
   "If extension fails — follow the approved gear-up/partial-gear procedure and coordinate emergency services. PEA 4.17 uses normal approach speed, flaps up, close throttles prior to touchdown, isolation of electrical/ignition/fuel as conditions permit, and minimum practical touchdown speed. Use full checklist for timing; premature shutdown can remove needed control or power.",
   "After landing — stop safely, evacuate if needed and arrange inspection. Gear indication or extension problems are maintenance discrepancies, not problems solved by a successful landing alone."
  ],
  "questions": [
   [
    "Why does the emergency gear knob work without pump pressure?",
    "It releases pressure holding gear up; the designed mechanism can free-fall."
   ],
   [
    "What speed does PEA specify for emergency extension?",
    "Below 100 MPH."
   ],
   [
    "Why leave the knob out after actual malfunction?",
    "Prevent inadvertent pressure reapplication and preserve configuration for inspection."
   ],
   [
    "Can free-fall guarantee a mechanically damaged gear locks?",
    "No."
   ]
  ],
  "facts": [
   [
    "Priority",
    "Aircraft control and required immediate actions"
   ],
   [
    "Diagnostic limit",
    "Only when time, altitude and aircraft condition allow"
   ],
   [
    "Authority",
    "Current aircraft AFM, supplements and approved checklist; PEA FSM for training"
   ]
  ],
  "figs": [],
  "flow": [
   "Preliminary checks",
   "Below 100 MPH",
   "Selector DOWN",
   "Pull knob",
   "Verify indications",
   "If unresolved: approved landing procedure"
  ],
  "guide": true,
  "emergency": true
 },
 {
  "title": "Troubleshooting 10 — Propeller overspeed and governor malfunction",
  "group": "08 · Seneca — emergencies & troubleshooting",
  "source": "PEA FSM 4.18 p. 122; Piper AFM propeller limitations; POH p. 2-4",
  "amt": "Aircraft-specific procedure rationale plus clearly identified engineering interpretation; not an approved checklist",
  "sourceUrl": "POH-761-577.pdf",
  "body": [
   "Recognition — RPM above selected speed or above approved limit, especially with increasing noise or vibration. A temporary indication can be instrument error, but treat a credible overspeed seriously. Cross-check MP, RPM and aircraft behavior without delaying corrective action.",
   "Physics — governor flyweights sense actual speed and pilot valve regulates oil. In the original feathering design, oil moves blades finer and charged dome gas tends toward coarse/feather. Loss of charge, a stuck mechanism or control fault can impair coarse-pitch authority; exact cause cannot be diagnosed from RPM alone.",
   "PEA overspeed checklist logic — reduce affected throttle, establish 90–105 MPH as specified, select full decrease RPM if control remains, and use affected throttle as required to keep below 2700 RPM. Reducing torque and airspeed can reduce the energy driving overspeed. Follow the aircraft-approved procedure and monitor control in asymmetric power.",
   "Feather decision — overspeed is not automatically equivalent to complete engine failure. If RPM cannot be controlled, severe vibration or other hazard develops, use applicable emergency procedures and consider whether securing is required; do not invent a universal feather trigger.",
   "Landing — PEA calls for landing as soon as practicable following overspeed. Mechanical stress may persist after the indicated RPM returns to limits; do not continue simply because the gauge appears normal.",
   "Run-up prevention — a slow feather response or failure to govern requires maintenance before departure. Do not use intentional overspeed as a test; approved inspections determine whether a propeller or engine has exceeded allowable loads."
  ],
  "questions": [
   [
    "What is the referenced maximum RPM?",
    "2700 RPM for the original engine/propeller limits."
   ],
   [
    "Why reduce throttle?",
    "Reduce driving engine torque to help limit RPM."
   ],
   [
    "Why can low dome pressure be hazardous?",
    "It can reduce the ability to move toward coarse/feather pitch."
   ],
   [
    "What does a normal RPM afterward prove?",
    "Only the current indication, not absence of damage."
   ]
  ],
  "facts": [
   [
    "Priority",
    "Aircraft control and required immediate actions"
   ],
   [
    "Diagnostic limit",
    "Only when time, altitude and aircraft condition allow"
   ],
   [
    "Authority",
    "Current aircraft AFM, supplements and approved checklist; PEA FSM for training"
   ]
  ],
  "figs": [],
  "flow": [
   "Reduce driving power",
   "Approved speed/RPM actions",
   "Monitor controllability",
   "Land and inspect"
  ],
  "guide": true,
  "emergency": true
 },
 {
  "title": "Troubleshooting 11 — Overvoltage: one or both warning lights",
  "group": "08 · Seneca — emergencies & troubleshooting",
  "source": "PEA FSM 4.19 pp. 123–125; Piper AFM alternator operation",
  "amt": "Aircraft-specific procedure rationale plus clearly identified engineering interpretation; not an approved checklist",
  "sourceUrl": "POH-761-577.pdf",
  "body": [
   "Normal architecture — two nominal 60 A alternators, voltage regulation and load sharing feed a nominal 14 V system; original guidance limits normal load to about 50 A per alternator to preserve charging margin. Check installed avionics/voltmeter rather than assuming original panel.",
   "Recognition — an overvoltage light signals a protective event, not necessarily an alternator that has stopped mechanically. High voltage can damage multiple devices. An unequal loadmeter indication alone is not a voltmeter reading.",
   "One warning light — PEA directs shedding loads except master, switching the affected alternator off, momentarily on and checking output as specified. If excessive output persists, isolate that alternator and reestablish essential load within 50 A. The momentary check is a specified procedure, not permission to repeatedly reset a fault.",
   "Both warning lights — PEA calls for load reduction, both alternators off, then testing one at a time and retaining the lower-load source while isolating the high-load source as directed. Read actual checklist and confirm indications; if smoke/fire is present use the appropriate fire procedure instead.",
   "No source restored — PEA directs both alternators off, minimizing electrical load and landing promptly. Battery endurance is uncertain and depends on condition, load and required voltage. Prioritize essential flight instruments, communication and landing systems according to aircraft equipment.",
   "After event — document warning lights, load/voltage indications, configuration and what changed. A reset that restores normal indication does not establish serviceability. Do not dispatch with unresolved charging-system discrepancies."
  ],
  "questions": [
   [
    "What is an overvoltage relay for?",
    "Protect equipment by isolating excessive charging voltage."
   ],
   [
    "Why test alternators one at a time?",
    "To distinguish a suspect source from the available healthy source."
   ],
   [
    "Is a loadmeter a voltmeter?",
    "No; current and voltage are distinct."
   ],
   [
    "What is the PEA single-source reestablished load limit?",
    "50 amps, subject to actual aircraft procedure."
   ]
  ],
  "facts": [
   [
    "Priority",
    "Aircraft control and required immediate actions"
   ],
   [
    "Diagnostic limit",
    "Only when time, altitude and aircraft condition allow"
   ],
   [
    "Authority",
    "Current aircraft AFM, supplements and approved checklist; PEA FSM for training"
   ]
  ],
  "figs": [],
  "flow": [
   "Load shed",
   "Isolate/test as specified",
   "Retain healthy source",
   "If none: battery conservation and landing"
  ],
  "guide": true,
  "emergency": true
 },
 {
  "title": "Troubleshooting 12 — Alternator output loss, dual electrical failure, smoke",
  "group": "08 · Seneca — emergencies & troubleshooting",
  "source": "PEA FSM 4.20 p. 126 and 4.19 pp. 123–125; electrical system chapter; AFH 18",
  "amt": "Aircraft-specific procedure rationale plus clearly identified engineering interpretation; not an approved checklist",
  "sourceUrl": "POH-761-577.pdf",
  "body": [
   "Recognition — zero or low alternator load, battery discharge, falling voltage or avionics resets can indicate source loss. The absence of an overvoltage light does not guarantee normal alternator output. Confirm instruments and which equipment shares a source.",
   "PEA alternator-loss procedure — reduce load, check alternator circuit breakers/reset as directed, and recycle alternator switches as specified. If output is not restored, its single-source load guidance is below 50 A. Never repeatedly reset a tripping breaker or reset when smoke/heat/fire suggests a fault.",
   "Single failure — the remaining alternator may sustain essential equipment within capacity. Do not assume normal redundancy or an indefinite flight is safe; weather, night, electrical gear operation and equipment dependence influence the landing plan.",
   "Dual generation loss — battery supplies remaining electrical equipment until capacity/voltage becomes inadequate. A 35 Ah battery rating is not a reliable endurance timer. Load shedding must preserve flight-critical equipment; notify ATC early while radio power remains.",
   "Magnetos — original engines generate ignition independently of the bus, so electrical loss does not necessarily stop engines. Electric fuel pumps, gear pump, lights and many modern instruments may be affected. Understand exact installed backup power and emergency gear extension.",
   "Smoke or burning odor — treat as a different emergency, use aircraft-specific smoke/fire procedure, avoid reenergizing suspect circuits and land with appropriate urgency. Do not apply a routine alternator-reset procedure to suspected electrical fire.",
   "After landing — arrange maintenance evaluation, including charging sources, wiring, protection and battery condition. Do not assume the battery caused the event merely because it later became discharged."
  ],
  "questions": [
   [
    "Why might engines continue after bus failure?",
    "Magnetos are mechanically driven independent ignition sources."
   ],
   [
    "Does overvoltage warning illuminate for all alternator failures?",
    "No."
   ],
   [
    "Why is battery endurance uncertain?",
    "Actual capacity, load, temperature, age and minimum operating voltage vary."
   ],
   [
    "What changes if smoke is present?",
    "Use the applicable fire/smoke checklist rather than routine reset testing."
   ]
  ],
  "facts": [
   [
    "Priority",
    "Aircraft control and required immediate actions"
   ],
   [
    "Diagnostic limit",
    "Only when time, altitude and aircraft condition allow"
   ],
   [
    "Authority",
    "Current aircraft AFM, supplements and approved checklist; PEA FSM for training"
   ]
  ],
  "figs": [],
  "flow": [
   "Confirm generation loss",
   "Load shed",
   "Approved checks",
   "Plan landing before battery depletion"
  ],
  "guide": true,
  "emergency": true
 },
 {
  "title": "Troubleshooting 13 — Pitot-static blockage and unreliable airspeed",
  "group": "08 · Seneca — emergencies & troubleshooting",
  "source": "PEA FSM 5.2 p. 129; PHAK ch. 8",
  "amt": "Aircraft-specific procedure rationale plus clearly identified engineering interpretation; not an approved checklist",
  "sourceUrl": "POH-761-577.pdf",
  "body": [
   "Normal operation — ASI uses total minus static pressure, altimeter uses static and VSI uses static-pressure rate. Different sensors or displays may share one source, so agreement is not always independence.",
   "Pitot inlet blocked, drain open — pressure in the pitot line vents toward ambient and ASI usually trends toward zero; altitude and VSI can remain normal if static path works. Pitot heat may remove ice but cannot solve every obstruction.",
   "Pitot inlet and drain blocked — trapped total pressure causes ASI to behave like an altimeter: an increase in indicated speed with climb and a decrease with descent, if static remains available. Actual speed may be doing something entirely different.",
   "Static source blocked — altimeter freezes and VSI tends to zero; with an open pitot path the ASI generally underreads in climb and overreads in descent relative to blockage altitude. At the same altitude the error may be less obvious.",
   "PEA procedure — select alternate static source and switch pitot heat ON. The alternate source valve is below the instrument panel right of the quadrant in the described installation. Use the actual aircraft checklist and correction data; cabin pressure can change instrument indications.",
   "Control and cross-check — use reliable attitude, approved pitch/power references and available independent instruments; do not chase a false ASI. GPS groundspeed is not airspeed and is not an interchangeable substitute. Seek ATC support and land if reliable instrument information cannot be maintained.",
   "Training — do not simulate actual blockage by covering ports or disabling required instruments without qualified instruction. Diagnose the indication pattern academically and record environmental conditions for maintenance."
  ],
  "questions": [
   [
    "ASI trends to zero while altimeter/VSI normal: what could cause it?",
    "Pitot inlet blockage with drain open."
   ],
   [
    "If pitot inlet and drain blocked, what can ASI do in climb?",
    "Increase erroneously as static pressure falls."
   ],
   [
    "What is the PEA abnormal checklist action?",
    "Alternate static source select and pitot heat ON."
   ],
   [
    "Can GPS groundspeed replace IAS?",
    "No; wind and density relationships differ."
   ]
  ],
  "facts": [
   [
    "Priority",
    "Aircraft control and required immediate actions"
   ],
   [
    "Diagnostic limit",
    "Only when time, altitude and aircraft condition allow"
   ],
   [
    "Authority",
    "Current aircraft AFM, supplements and approved checklist; PEA FSM for training"
   ]
  ],
  "figs": [],
  "flow": [
   "Maintain attitude",
   "Cross-check instrument pattern",
   "Alternate static / pitot heat per checklist",
   "Reassess and land"
  ],
  "guide": true,
  "emergency": true
 },
 {
  "title": "Troubleshooting 14 — Hot start, flooding and failed ground start",
  "group": "08 · Seneca — emergencies & troubleshooting",
  "source": "PEA FSM 5.3 pp. 130–131; Piper POH operating instructions; RSA lab",
  "amt": "Aircraft-specific procedure rationale plus clearly identified engineering interpretation; not an approved checklist",
  "sourceUrl": "POH-761-577.pdf",
  "body": [
   "Heat soak — after shutdown, residual engine heat warms fuel lines and components. Vapor may displace liquid fuel, complicating combustible mixture formation. A hot-start problem can also arise from ignition, starter, electrical or other faults.",
   "PEA hot start — begins mixture cutoff, throttle open about half an inch, prop forward, master/magnetos on, pumps OFF, prop area clear and engage starter. As the engine starts, advance mixture slowly, set 800–1000 RPM, check oil pressure/alternator and lean as specified. Consult the full checklist and starter duty-cycle limits.",
   "Why omit priming initially — a warm engine may already have enough residual fuel; adding more can worsen excessive richness. Flooded and vapor-affected conditions are distinct even if both present as unsuccessful cranking.",
   "Flooded start — use the specific aircraft approved flooded-start procedure, not repeated ordinary priming. Excess fuel may increase fire risk; recognize smoke/flame and use the separate engine-start fire checklist promptly.",
   "Failure to crank versus no firing — a nonrotating starter points toward electrical/start system or mechanical issues, whereas normal cranking without ignition may involve air, fuel or ignition. Do not repeatedly engage starter to test a suspected mechanical obstruction.",
   "Post-start oil pressure — Piper's original procedure expects indication within 30 seconds except very cold conditions where it may take longer; the actual applicable checklist controls. Lack of oil pressure requires shutdown and inspection, not extended running.",
   "Ground decision — respect starter cooling and battery limitations, clear prop area throughout and stop attempts when procedure limits or abnormal indications occur. Report to dispatch/maintenance instead of improvising engine-control combinations."
  ],
  "questions": [
   [
    "Why might extra priming be counterproductive on a hot start?",
    "Residual fuel can make the mixture excessively rich."
   ],
   [
    "Are flooding and vapor formation identical?",
    "No; excess liquid fuel versus impaired liquid delivery from vapor."
   ],
   [
    "What should you do with unresolved failure to start?",
    "Stop within procedure limits and arrange maintenance evaluation."
   ],
   [
    "Why is no oil pressure after start serious?",
    "Lubrication failure can damage the engine rapidly."
   ]
  ],
  "facts": [
   [
    "Priority",
    "Aircraft control and required immediate actions"
   ],
   [
    "Diagnostic limit",
    "Only when time, altitude and aircraft condition allow"
   ],
   [
    "Authority",
    "Current aircraft AFM, supplements and approved checklist; PEA FSM for training"
   ]
  ],
  "figs": [],
  "flow": [
   "Distinguish hot/flooded/no-crank",
   "Use correct approved checklist",
   "Monitor starter and oil pressure",
   "Stop if unresolved"
  ],
  "guide": true,
  "emergency": true
 },
 {
  "title": "Troubleshooting 15 — Oil pressure, temperature, cooling and vibration",
  "group": "08 · Seneca — emergencies & troubleshooting",
  "source": "Piper AFM engine limits and POH engine systems; general AMT engineering; no new aircraft-specific checklist claimed",
  "amt": "Aircraft-specific procedure rationale plus clearly identified engineering interpretation; not an approved checklist",
  "sourceUrl": "POH-761-577.pdf",
  "body": [
   "Low oil pressure — possible low oil, pump or relief fault, leak, high temperature/thin oil, bearing clearance or indication error. Oil pressure represents the pressure at a measurement point, not direct verification of flow at every bearing. A low-pressure indication warrants prompt approved abnormal/emergency response.",
   "High oil temperature — increased engine load, inadequate cooling, low oil, cooler/vernatherm issues or indication fault can contribute. Temperature may lag damage; a normal temperature does not make low pressure harmless. Compare trends and other indications without delaying required action.",
   "CHT rise — cylinder temperature reflects combustion heat versus cooling. Airflow, cowl flap setting, baffles, power and mixture affect it. Use approved power/cooling/mixture guidance rather than a generic arbitrary mixture experiment; persistent abnormal temperature requires landing/maintenance assessment.",
   "Severe vibration — distinguish engine roughness from propeller imbalance or structural/mechanical damage only to the extent safe. A badly vibrating propeller can threaten mount and airframe. Do not repeatedly increase power to identify a suspected mechanical failure.",
   "Action boundary — if engine failure, fire or overspeed develops, use that approved checklist. Where no dedicated checklist exists in your manual, contact appropriate assistance, prioritize control and landing, and do not invent a switch sequence. No restart following suspected severe damage unless explicitly safe under approved guidance.",
   "Maintenance awareness — qualified personnel assess oil leaks, filter findings, oil consumption, pressure relief, instrumentation, baffles and propeller condition using approved procedures. Pilot observations support diagnosis but do not authorize repair or continued operation."
  ],
  "questions": [
   [
    "Can normal temperature disprove low oil pressure?",
    "No; temperature can lag or be measured elsewhere."
   ],
   [
    "What does the oil pressure gauge actually indicate?",
    "Pressure at its sensing point, not every bearing's flow."
   ],
   [
    "Why avoid repeated high-power checks during vibration?",
    "They can aggravate mechanical or propeller damage."
   ],
   [
    "Does this lesson create a Seneca oil failure checklist?",
    "No; use applicable AFM/approved procedure and safe landing judgment."
   ]
  ],
  "facts": [
   [
    "Priority",
    "Aircraft control and required immediate actions"
   ],
   [
    "Diagnostic limit",
    "Only when time, altitude and aircraft condition allow"
   ],
   [
    "Authority",
    "Current aircraft AFM, supplements and approved checklist; PEA FSM for training"
   ]
  ],
  "figs": [],
  "flow": [
   "Detect trend",
   "Maintain control",
   "Use applicable abnormal checklist",
   "Land / maintenance"
  ],
  "guide": true,
  "emergency": true
 },
 {
  "title": "Troubleshooting 16 — Vacuum, avionics and instrument disagreement",
  "group": "08 · Seneca — emergencies & troubleshooting",
  "source": "Piper POH instrument/vacuum system; PHAK ch. 8; AFH ch. 18; installed avionics supplements",
  "amt": "Aircraft-specific procedure rationale plus clearly identified engineering interpretation; not an approved checklist",
  "sourceUrl": "POH-761-577.pdf",
  "body": [
   "Recognition — low suction, slowly drifting gyro indications, warning flags, blank display or disagreeing heading/attitude. A vacuum gauge can indicate system suction but does not prove each individual instrument is functioning correctly.",
   "Common-mode failure — multiple instruments may share a vacuum pump, electrical bus, pitot-static source, AHRS or ADC. Two displays using one failed sensor are not independent confirmation. Identify which backups are actually independent in your aircraft.",
   "Traditional gyros — an attitude or heading gyro can deteriorate gradually after vacuum loss. Cross-check with an independently powered turn instrument and reliable standby references as appropriate. Avoid using a failed instrument because it initially looks plausible.",
   "Glass avionics — use manufacturer reversionary modes and standby instruments, respect failure flags and check backup power status. Do not assume every G3X/G1000/retrofit installation has identical behavior; follow its approved supplement.",
   "Operational response — maintain aircraft control on reliable sources, reduce workload, request assistance or vectors as appropriate, avoid entering or continuing conditions beyond capability, and land suitably. In IMC use trained partial-panel procedures and appropriate ATC support.",
   "After landing — record source and display warnings, timing and conditions. Do not clear faults to make a display appear normal for dispatch without resolving the cause."
  ],
  "questions": [
   [
    "Why can two attitude displays both be wrong?",
    "They may share the same failed attitude sensor or power source."
   ],
   [
    "Does normal vacuum prove every gyro is good?",
    "No."
   ],
   [
    "What governs glass-panel reversion?",
    "The installed avionics supplement and aircraft-specific procedure."
   ]
  ],
  "facts": [
   [
    "Priority",
    "Aircraft control and required immediate actions"
   ],
   [
    "Diagnostic limit",
    "Only when time, altitude and aircraft condition allow"
   ],
   [
    "Authority",
    "Current aircraft AFM, supplements and approved checklist; PEA FSM for training"
   ]
  ],
  "figs": [],
  "flow": [
   "Recognize disagreement",
   "Identify independent source",
   "Use trained partial-panel procedure",
   "Land"
  ],
  "guide": true,
  "emergency": true
 },
 {
  "title": "Troubleshooting 17 — Icing, carbon monoxide, doors and control abnormalities",
  "group": "08 · Seneca — emergencies & troubleshooting",
  "source": "Piper POH icing/induction/operating tips; AFH ch. 18; PHAK chs. 6, 12, 17",
  "amt": "Aircraft-specific procedure rationale plus clearly identified engineering interpretation; not an approved checklist",
  "sourceUrl": "POH-761-577.pdf",
  "body": [
   "Icing — airframe ice can increase stall speed, drag and control forces; induction ice can reduce engine air supply. If not approved/equipped for icing, leave icing conditions promptly using applicable procedures. Installed boots or heat alone do not establish known-icing approval.",
   "Induction ice — the Seneca alternate-air valve bypasses primary filter and provides heated nacelle air. It is not wing/tail protection. Use approved procedures and reassess power; avoid interpreting improved engine power as evidence that airframe ice is gone.",
   "Carbon monoxide — exhaust/heater leakage can reduce blood oxygen transport; detector alarm or headache/dizziness is a warning. Follow applicable procedure, stop suspected contaminated heat source, obtain fresh air/oxygen as appropriate, land and seek medical evaluation. Do not rely on smell.",
   "Open door — noise and airflow can be startling; do not sacrifice control attempting to latch a door in flight. Use actual POH door-open procedure and land as appropriate. The exact handling effect depends on door and aircraft design.",
   "Flap asymmetry/control abnormality — uncommanded roll, abnormal control forces or failure to reach intended configuration are serious cues. Maintain control, avoid unnecessary configuration cycling and use approved type-specific guidance. Do not use a generic flap speed or invented recovery procedure.",
   "Autopilot/trim malfunction — recognize unexpected control inputs, mode divergence or rising force; use the approved disconnect and trim malfunction procedure. Maintain manual control and verify system disengagement. Avoid fighting a servo indefinitely.",
   "Decision principle — no checklist can enumerate every combination of faults. Use aircraft control, applicable approved procedure, timely ATC assistance and landing judgment rather than attempting engineering troubleshooting in flight."
  ],
  "questions": [
   [
    "Does alternate air remove airframe ice?",
    "No."
   ],
   [
    "Can CO be identified by smell?",
    "No; use a detector and treat symptoms seriously."
   ],
   [
    "What is the priority with an open door?",
    "Control the aircraft and use the approved door-open procedure."
   ],
   [
    "Why avoid generic flap-malfunction instructions?",
    "Different mechanisms and approved recovery actions vary by aircraft."
   ]
  ],
  "facts": [
   [
    "Priority",
    "Aircraft control and required immediate actions"
   ],
   [
    "Diagnostic limit",
    "Only when time, altitude and aircraft condition allow"
   ],
   [
    "Authority",
    "Current aircraft AFM, supplements and approved checklist; PEA FSM for training"
   ]
  ],
  "figs": [],
  "flow": [
   "Recognize hazard",
   "Control",
   "Approved procedure",
   "Exit hazard / land",
   "Maintenance"
  ],
  "guide": true,
  "emergency": true
 },
 {
  "title": "Troubleshooting 18 — Emergency scenario drills and decision tree",
  "group": "08 · Seneca — emergencies & troubleshooting",
  "source": "PEA FSM 4.3–4.4, 4.7–4.8; AFH 13 and 18; original study scenarios",
  "amt": "Aircraft-specific procedure rationale plus clearly identified engineering interpretation; not an approved checklist",
  "sourceUrl": "POH-761-577.pdf",
  "body": [
   "Scenario A — yaw and declining performance after departure, no positive OEI climb. First question: can the aircraft be controlled and landed? Do not choose fuel troubleshooting because the engine may be recoverable. Use takeoff failure procedure and reachable landing options.",
   "Scenario B — cruise roughness, high pressure-derived indicated GPH on one engine. Think restricted nozzle as one possibility, but also ignition/other faults. Maintain control, cross-check, use approved affected-engine procedure if conditions permit, land appropriately and report.",
   "Scenario C — one green missing with navigation lights on during daytime approach. Recognize possible dimming/bulb versus actual lock problem. Stabilize and use 4.15; if unresolved follow emergency extension and landing plan. Do not assume the selector or mirror proves the missing gear.",
   "Scenario D — both alternator outputs fall with no smoke. Protect electrical reserves and use approved electrical-loss procedure. Decide which instruments and communication systems will survive, inform ATC before power loss and plan landing and gear extension as appropriate.",
   "Scenario E — ASI rising during climb despite fixed attitude/power and abnormal pitot behavior. Consider trapped pressure; check other independent indications and use pitot-static procedure. Do not follow the rising ASI into an unsafe pitch change.",
   "Scenario F — visible engine fire in cruise. The right response category is fire, not ordinary engine failure troubleshooting. Apply applicable fire checklist, control and land with emergency urgency. Do not restart after the flame disappears.",
   "Debrief every scenario — state the symptoms, identify the most immediate hazard, name the source checklist, explain each action's physical purpose, define when to stop diagnosing, choose a landing plan and specify information maintenance needs."
  ],
  "questions": [
   [
    "Which scenario is unsuitable for extended troubleshooting?",
    "Confirmed fire, low-altitude loss of control/performance or suspected severe mechanical damage."
   ],
   [
    "What is the difference between a hypothesis and a confirmed fault?",
    "A hypothesis is consistent with symptoms; confirmation requires sufficient evidence and often maintenance tests."
   ],
   [
    "Why choose a landing plan early?",
    "Available altitude, time, power, battery and weather may deteriorate."
   ],
   [
    "What is the final step after a successful landing?",
    "Secure/evacuate if needed and report the discrepancy for evaluation."
   ]
  ],
  "facts": [
   [
    "Priority",
    "Aircraft control and required immediate actions"
   ],
   [
    "Diagnostic limit",
    "Only when time, altitude and aircraft condition allow"
   ],
   [
    "Authority",
    "Current aircraft AFM, supplements and approved checklist; PEA FSM for training"
   ]
  ],
  "figs": [],
  "flow": [
   "Control",
   "Identify hazard",
   "Select checklist",
   "Assess response",
   "Stop diagnosis if unsafe",
   "Land/report"
  ],
  "guide": true,
  "emergency": true
 }
]);
