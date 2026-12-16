window.LESSONS=[
 {
  "title": "Aircraft overview & applicability",
  "group": "01 · Airplane",
  "source": "POH 1-1–1-4, 2-1–2-2; applicability page iii",
  "amt": "Airframe ch. 1; Powerplant ch. 1",
  "body": [
   "The Seneca I is an all-metal, low-wing, six-place, retractable-gear twin. Its two normally aspirated Lycoming opposed engines are installed on the wing; the left IO-360-C1E6 and right LIO-360-C1E6 turn their propellers in opposite directions. The airframe has a main wing spar and stressed skin; aerodynamic loads pass from the wing through the spar and attachment structure into the fuselage. The control system uses mechanical linkages rather than a fly-by-wire architecture.",
   "Certification and source discipline. The uploaded Information Manual 761-577 applies to serial numbers 34-7450001 through 34-7450220. Report VB-563 contains the approved AFM portion; VB-552 is weight and balance. The school FSM is a training standard, not a replacement for the AFM. A later serial, propeller change, avionics modification or STC can change the applicable operating information. Always match the data to the aircraft registration, serial, supplements and actual placards.",
   "Engineering context: a semimonocoque structure shares loads among skin, frames and stringers. Wing lift creates bending and torsion; concentrated fuselage loads and wing fuel produce different root bending moments. Inspect structural skin for buckles, fastener movement and cracks; report defects rather than assuming cosmetic damage."
  ],
  "facts": [
   [
    "Maximum takeoff weight",
    "4,200 lb"
   ],
   [
    "Maximum landing weight",
    "4,000 lb"
   ],
   [
    "Engine rating",
    "200 hp each at 2,700 RPM"
   ],
   [
    "Seats",
    "6 (configuration dependent)"
   ],
   [
    "Manual applicability",
    "34-7450001–34-7450220"
   ]
  ],
  "questions": [
   [
    "What are the engine models?",
    "Left IO-360-C1E6; right LIO-360-C1E6."
   ],
   [
    "Why must serial applicability be checked?",
    "A model name alone does not establish the correct AFM, limitations or modifications."
   ],
   [
    "Where is the approved AFM in this manual?",
    "Section 3, Report VB-563."
   ],
   [
    "What carries wing bending loads?",
    "The spar and associated stressed-skin structure transmit loads into the fuselage."
   ],
   [
    "What is the difference between a POH and the PEA FSM?",
    "The AFM/POH controls approved aircraft operation; the FSM adds training methods and standards."
   ]
  ],
  "figs": [
   14
  ],
  "flow": []
 },
 {
  "title": "Airspeeds, instrument markings & limits",
  "group": "01 · Airplane",
  "source": "AFM 3-1–3-6; POH 1-1, 7-12",
  "amt": "Airframe ch. 10; FAA flight handbooks",
  "body": [
   "The original manual uses MPH calibrated airspeed. Do not mix the MPH figures with knots on a modified panel. VNE is a never-exceed limit; VNO is the top of the normal structural operating range, with the yellow arc reserved for smooth air and caution. VA is weight dependent: at lower weight the aircraft reaches the critical angle of attack at a lower speed for the same limiting load factor. VA is not protection against repeated or combined abrupt inputs, or all gusts.",
   "VMC is the certification reference for minimum directional control with an engine inoperative under prescribed conditions, not a climb speed. VYSE is the best single-engine rate-of-climb reference. VLE concerns flight with gear extended; VLO concerns operating it. High airspeed increases aerodynamic loads roughly with dynamic pressure q = ½ρV².",
   "Source conflict: the PEA FSM uses staged flap deployment thresholds of 160/140/125 MPH, but this AFM 3-2 lists VFE 125 MPH. Do not assume the higher figures are approved for this airplane. Verify the specific AFM and placards; use the more restrictive limit until resolved."
  ],
  "facts": [
   [
    "VSO / VS reference",
    "69 / 76 MPH (76 gear down, flaps up)"
   ],
   [
    "VMC / VYSE",
    "80 / 105 MPH"
   ],
   [
    "VX / VXSE / VY",
    "90 / 93 / 105 MPH"
   ],
   [
    "VFE / VLO retract",
    "125 / 125 MPH"
   ],
   [
    "VLO extend / VLE",
    "150 / 150 MPH"
   ],
   [
    "VA at 2,743 / 4,200 lb",
    "133 / 146 MPH"
   ],
   [
    "VNO / VNE",
    "190 / 217 MPH"
   ],
   [
    "Emergency extension",
    "100 MPH max"
   ],
   [
    "Demonstrated crosswind",
    "15 MPH; distinguish demonstration from hard limit"
   ],
   [
    "Positive load factor, flaps up",
    "+3.8 G"
   ]
  ],
  "questions": [
   [
    "What is VMC?",
    "80 MPH CAS published minimum control speed; not a guarantee of climb."
   ],
   [
    "What are the gear operating speeds?",
    "125 MPH retract; 150 MPH extend; 150 MPH gear extended."
   ],
   [
    "Why does VA decrease with weight?",
    "A lighter aircraft reaches its critical angle of attack at a lower speed for the same load factor."
   ],
   [
    "What are the red and blue lines?",
    "80 MPH VMC, 105 MPH VYSE, and 217 MPH VNE redline."
   ],
   [
    "Is service ceiling an operating altitude limit?",
    "No; it is a climb performance reference, unless a separate approved limit applies."
   ],
   [
    "Which flap limit controls if school notes disagree?",
    "The aircraft-specific approved AFM and placards, not a generic training note."
   ]
  ],
  "figs": [
   57
  ],
  "flow": []
 },
 {
  "title": "Reciprocating engine & combustion",
  "group": "02 · Powerplant",
  "source": "POH 1-2, 2-2–2-3; AFM 3-1–3-2",
  "amt": "Powerplant ch. 1, 3, 10",
  "body": [
   "Each engine uses four horizontally opposed cylinders. In a four-stroke cycle the intake stroke draws in a mixture, compression raises pressure and temperature, ignition occurs near the end of compression, the power stroke converts combustion pressure to torque, and exhaust expels combustion products. One cycle requires two crankshaft revolutions. The camshaft rotates at half crankshaft speed to time the valves; tappets, pushrods and rocker arms transmit motion.",
   "The throttle governs induction restriction and manifold pressure, the mixture control changes fuel-air ratio and the propeller governor sets RPM. Horsepower depends on torque and speed. A normally aspirated engine cannot maintain sea-level manifold pressure as ambient pressure falls. The power table, rather than a fixed MP/RPM shortcut, establishes a cruise setting for conditions.",
   "Detonation is abnormal rapid combustion of the remaining end gas after normal ignition; it can create damaging pressure waves and heat. Preignition is ignition before the scheduled spark, often from a hot spot. Both can damage pistons, rings and valves. Fuel grade, temperature, power and mixture matter. Cooling airflow and approved power/mixture procedures are operational defenses. The C1E6 suffix identifies configuration, not cylinder count; consult the Lycoming model list and installed engine records for exact accessory configuration."
  ],
  "facts": [
   [
    "Displacement",
    "Nominal 360 cubic inches"
   ],
   [
    "Compression ratio",
    "8.7:1"
   ],
   [
    "Rated power",
    "200 hp at 2,700 RPM each"
   ],
   [
    "Cooling",
    "Air cooled"
   ],
   [
    "Induction",
    "Normally aspirated, fuel injected"
   ]
  ],
  "questions": [
   [
    "How many crankshaft revolutions per four-stroke cycle?",
    "Two (720 degrees)."
   ],
   [
    "What drives the valves?",
    "Camshaft, tappets, pushrods and rocker arms."
   ],
   [
    "How do detonation and preignition differ?",
    "Detonation is abnormal end-gas combustion after ignition; preignition begins before the commanded spark."
   ],
   [
    "Why does power decrease at altitude?",
    "Less air mass is inducted as ambient pressure and density decrease."
   ],
   [
    "What does L in LIO signify?",
    "Opposite/left-hand rotation, not the aircraft's left engine position."
   ],
   [
    "Does C1E6 mean six cylinders?",
    "No. It designates an engine configuration; this engine has four cylinders."
   ]
  ],
  "figs": [],
  "flow": [
   "Intake",
   "Compression",
   "Power",
   "Exhaust"
  ]
 },
 {
  "title": "Fuel storage, pumps & crossfeed",
  "group": "02 · Powerplant",
  "source": "POH 2-10–2-11; AFM 3-8–3-9, 3-12",
  "amt": "Airframe ch. 14; Powerplant ch. 2",
  "body": [
   "Each wing contains two interconnected 24.5-gallon aluminum tanks. Fuel enters through one cap per wing; the outboard tank supplies the inboard tank as fuel is consumed. Each engine normally draws from its own wing. A selector permits ON, OFF or crossfeed. The crossfeed pipes let an engine draw from the opposite wing, not transfer fuel into the other tank. Both engines can use one wing in permitted cruise with one selector ON and the other X-FEED. Never both X-FEED. Crossfeed in level flight only; normal takeoff and landing use ON.",
   "The gascolator combines a screen and sediment collection chamber. Water settles because it is denser than avgas, while particles may be trapped by the screen. The auxiliary electric pump provides backup to the engine-driven diaphragm pump; it is downstream of the gascolator, so a completely obstructed upstream supply cannot be cured just by switching on the pump. Fuel vents admit air as fuel is consumed, preventing a vacuum in the tanks; blocked vents may restrict fuel delivery.",
   "The engine-driven pump provides supply pressure and the RSA servo meters the flow. The original flow indication is pressure-derived: a nozzle obstruction can raise manifold pressure and indicate deceptively high flow even when actual cylinder fuel delivery is reduced. Check fuel pressure, quantity, flow and engine behavior together.",
   "Fuel system architecture: distinguish source availability, transfer between interconnected tanks on one wing, selector routing, pressure generation and metering. The vent path lets air replace consumed fuel and prevents a growing pressure deficit; a blocked vent can imitate a fuel supply fault. Crossfeed redirects an engine's supply, not fuel transfer into the opposite wing. A quantity indication does not establish that fuel is reaching the engine.",
   "At equal tank quantities, using one wing for both engines consumes fuel asymmetrically. Think through the new lateral weight distribution, usable fuel on the selected side and independence lost when two engines depend on one source. Crossfeed decisions are governed by the AFM."
  ],
  "facts": [
   [
    "Total / usable / unusable",
    "98 / 93 / 5 US gal"
   ],
   [
    "Per wing usable",
    "46.5 gal"
   ],
   [
    "Tanks / caps / drains",
    "4 / 2 / 8"
   ],
   [
    "Drains",
    "4 tanks, 2 gascolators, 2 crossfeed"
   ],
   [
    "Fuel pressure",
    "14–35 PSI"
   ],
   [
    "Fuel flow redline",
    "19.2 GPH each"
   ],
   [
    "Electric pumps",
    "ON takeoff/landing; OFF normal cruise"
   ]
  ],
  "questions": [
   [
    "Can both engines use the same wing?",
    "Yes in permitted cruise: same-side selector ON, opposite selector X-FEED."
   ],
   [
    "Does crossfeed transfer fuel?",
    "No, it changes the fuel source for an engine."
   ],
   [
    "How many drains and where?",
    "Four tank drains, two gascolators, two crossfeed drains."
   ],
   [
    "What is starvation versus exhaustion?",
    "Starvation is inability to deliver available fuel; exhaustion is depletion of usable fuel."
   ],
   [
    "Why do we vent fuel tanks?",
    "To admit replacement air and avoid a pressure differential restricting flow."
   ],
   [
    "Can the electric pump overcome a fully clogged gascolator?",
    "No; it is downstream of the obstruction."
   ],
   [
    "Does crossfeed move fuel between tanks?",
    "No; it changes which side supplies an engine."
   ],
   [
    "Why is venting essential?",
    "Air must replace fuel withdrawn to avoid a pressure deficit."
   ],
   [
    "Why is fuel quantity distinct from fuel availability?",
    "Selection, venting, contamination, usable volume and delivery can prevent fuel reaching the engine."
   ]
  ],
  "figs": [
   27
  ],
  "flow": [
   "Wing tanks",
   "Selector",
   "Gascolator",
   "Electric pump",
   "Engine pump",
   "RSA servo",
   "Flow divider",
   "Nozzles"
  ]
 },
 {
  "title": "Bendix RSA-5 — fuel metering",
  "group": "02 · Powerplant",
  "source": "POH 2-3, 2-10, 7-9; FAA AMT Powerplant ch. 2, RSA section",
  "amt": "Powerplant ch. 2 (engine fuel and metering)",
  "body": [
   "The RSA-5 is a mechanical continuous-flow fuel-injection servo. Think of three functions: sense airflow, regulate the pressure differential across fuel metering restrictions, and adjust mixture/idle flow. The system does not directly time each injector to the intake stroke. Fuel exits calibrated nozzles into the intake ports; the intake valve controls admission into each cylinder.",
   "Air entering the servo creates an impact pressure and a lower venturi throat pressure. The difference acts across the air diaphragm. Fuel supply upstream of the metering restrictions is unmetered fuel; fuel after those restrictions is metered fuel. The fuel diaphragm feels the difference between those pressures, opposing the air diaphragm. The common regulator linkage moves the ball valve to control fuel pressure downstream of the metering jet. As the throttle opens, greater air differential tends to open the regulator outlet, momentarily reducing metered pressure upstream of the ball valve. This increases the pressure drop across the fuel restriction and therefore fuel flow. Fuel force then balances air force at a new operating point. The simplified orifice equation is Q = Cd A √(2ΔP/ρ). The idle spring supplies a bias when the airflow signal is weak; the throttle-linked idle valve and manual mixture valve alter metering restriction.",
   "The flow divider receives metered fuel and distributes it to the four nozzles. At low flow the spring-loaded diaphragm valve helps distribute and shut off fuel; at higher flow the calibrated nozzle restrictions dominate distribution. Air bleed assists atomization. The boost pump changes available supply pressure, but the servo regulates flow within its design range; excessive or inadequate pressure can still compromise operation. Do not diagnose an internal servo defect from one gauge alone. The exact RSA variant and adjustments must come from approved maintenance documents.",
   "Think of the servo as a mechanical closed-loop controller rather than a pump. Its input is the airflow signal, its actuator is the regulator ball valve, its feedback is fuel differential pressure, and its output is fuel delivery. The throttle is the pilot's air-demand control; the mixture lever is the fuel-to-air ratio control. Neither is a direct GPH selector. Manifold pressure, venturi throat pressure and impact pressure are different measurements at different locations.",
   "The following advanced chapters separate the air path, fuel path, pressure feedback, operating regimes and fault interpretation. Use the dedicated RSA lab for a visual demonstration and compare it to the manufacturer schematic. The original Seneca manual identifies RSA-5 but does not establish the exact dash model on the aircraft today; some RSA variants have automatic mixture or enrichment features, which must not be assumed on every installation."
  ],
  "facts": [
   [
    "Servo sections",
    "Airflow, regulator, fuel metering"
   ],
   [
    "Air differential",
    "Impact pressure − venturi pressure"
   ],
   [
    "Fuel differential",
    "Unmetered pressure − metered pressure"
   ],
   [
    "Nozzles",
    "4 per engine"
   ],
   [
    "Main principle",
    "Opposing diaphragm forces regulate metering head"
   ]
  ],
  "questions": [
   [
    "Name the four regulator pressures.",
    "Impact, venturi throat, unmetered fuel and metered fuel."
   ],
   [
    "What happens when the throttle is advanced?",
    "Air differential increases, regulator opens, fuel metering head and fuel flow increase until forces rebalance."
   ],
   [
    "Why does a momentary reduction in metered pressure increase flow?",
    "It increases the pressure drop across the metering restriction."
   ],
   [
    "What is the idle spring for?",
    "A pressure-force bias when airflow differential is small at idle."
   ],
   [
    "What is the function of the spider?",
    "Distribution of metered fuel and low-flow shutoff, not determination of total engine demand."
   ],
   [
    "Why can an obstructed injector indicate high fuel flow?",
    "The original indicator infers flow from fuel pressure; restriction can increase the sensed pressure."
   ],
   [
    "What does the mixture control do?",
    "Changes fuel metering relative to airflow; idle cutoff stops metered supply."
   ],
   [
    "Why is an electric pump not the primary metering device?",
    "It supplies pressure; the servo regulates metered fuel flow."
   ],
   [
    "What makes the RSA a closed-loop controller?",
    "The fuel pressure differential produces a feedback force opposing the air signal; the valve position changes until the forces rebalance."
   ],
   [
    "Is manifold pressure the same as venturi depression?",
    "No. Manifold pressure is an absolute pressure in the induction manifold; venturi depression is a local difference used for airflow sensing."
   ]
  ],
  "figs": [],
  "flow": [
   "Impact and venturi pressures",
   "Air diaphragm → regulator",
   "Fuel diaphragm feedback",
   "Metered fuel",
   "Divider and nozzles"
  ]
 },
 {
  "title": "Induction, alternate air & exhaust",
  "group": "02 · Powerplant",
  "source": "POH 2-2–2-3, 7-5; AFM 3-5",
  "amt": "Powerplant ch. 3",
  "body": [
   "Primary induction air enters the cowling scoop, passes through the filter and enters the RSA servo. The throttle restricts this airflow and the manifold distributes it to the cylinders. The alternate-air valve is in the induction airbox between the filter and servo; it admits heated, unfiltered air from within the engine cowling, heated by the crossover exhaust tube. It does not admit exhaust gas itself. The system is manually controlled. The warm air is less dense and the engine may lose some power or RPM at a fixed throttle setting. Primary induction air is used for takeoff; avoid testing alternate air in dusty ground conditions.",
   "The exhaust system routes hot gases away from cylinders and provides a heat source for the cabin heater muffs. A crack in an exhaust heat exchanger can contaminate heated cabin air with carbon monoxide. CO is odorless and may cause headache, dizziness or impaired judgment. Treat suspected contamination as a serious abnormality using the aircraft procedures. The combustion heater, if installed, is a separate optional system.",
   "Induction icing in a fuel-injected engine can still obstruct a filter or intake. Fuel injection reduces the classic carburetor fuel-vaporization icing mechanism but does not make the aircraft immune to induction ice or airframe icing."
  ],
  "facts": [
   [
    "Alternate air source",
    "Heated cowling air around crossover exhaust tube"
   ],
   [
    "Alternate air operation",
    "Manual, unfiltered"
   ],
   [
    "Normal takeoff",
    "Primary induction air"
   ],
   [
    "PEA run-up check",
    "2,000 RPM; observe RPM drop"
   ]
  ],
  "questions": [
   [
    "Where does alternate air come from?",
    "Inside the cowling, heated by the crossover exhaust tube."
   ],
   [
    "Does alternate air bypass the servo?",
    "No, only the primary filter path."
   ],
   [
    "Why can RPM decrease?",
    "Warmer, less dense air reduces inducted mass and available power."
   ],
   [
    "Can an injected engine suffer induction icing?",
    "Yes, the air filter/intake may still be obstructed."
   ],
   [
    "Why are exhaust muff defects dangerous?",
    "CO may enter cabin heating air."
   ]
  ],
  "figs": [
   19
  ],
  "flow": [
   "Outside scoop",
   "Filter OR alternate heated air",
   "RSA servo",
   "Intake manifold",
   "Intake ports"
  ]
 },
 {
  "title": "Magnetos, starting & ignition",
  "group": "02 · Powerplant",
  "source": "POH 7-3–7-5; PEA FSM 3.5.1 pp. 67–69",
  "amt": "Powerplant ch. 4–5",
  "body": [
   "The magneto is engine-driven and generates ignition energy independently of the battery. A rotating permanent magnet changes the magnetic field through a coil. When breaker points open, the primary field collapses rapidly, inducing high voltage in a secondary winding. The distributor routes this pulse to the correct spark plug; the capacitor helps reduce arcing and accelerate field collapse. Two independent ignition paths improve redundancy and flame propagation. The P-lead grounds the primary circuit to disable ignition; a broken grounding lead can leave a magneto live even with its switch OFF.",
   "At low cranking speed the ignition system needs suitable starting assistance depending on the installed magneto arrangement; do not assume an impulse coupling or shower-of-sparks installation without checking. The starter uses battery power to rotate the engine; the ignition system supplies the spark. A run-up on one magneto normally reduces RPM because only one plug per cylinder fires, slowing combustion. Excessive drop, roughness or a large differential requires investigation. A zero drop can indicate a magneto that is not being grounded.",
   "The FSM's startup procedures use temperature-dependent priming and warn against excessive throttle opening. Oil pressure should rise promptly after start. If abnormal indications occur, stop and follow the current aircraft checklist rather than repeatedly attempting starts."
  ],
  "facts": [
   [
    "Run-up magneto check",
    "2,000 RPM"
   ],
   [
    "Maximum drop",
    "175 RPM"
   ],
   [
    "Maximum differential",
    "50 RPM"
   ],
   [
    "Normal reference drop",
    "100 RPM"
   ],
   [
    "Oil pressure rise",
    "Normally within 30 seconds; cold conditions per checklist"
   ]
  ],
  "questions": [
   [
    "Why do engines continue after a total electrical failure?",
    "Magnetos are mechanically driven; engine-driven fuel pumps can continue delivering fuel."
   ],
   [
    "What is a P-lead?",
    "A grounding circuit used to disable a magneto."
   ],
   [
    "Why does RPM drop on one magneto?",
    "Single-plug combustion is less efficient and slower than dual ignition."
   ],
   [
    "What is a zero RPM drop warning?",
    "The selected magneto may not be grounding; investigate per procedures."
   ],
   [
    "What is the maximum magneto differential?",
    "50 RPM."
   ],
   [
    "Does a starter power the ignition in flight?",
    "No; starter cranks the engine during starting."
   ]
  ],
  "figs": [],
  "flow": [
   "Rotating magnet",
   "Primary winding",
   "Breaker points open",
   "Secondary high voltage",
   "Distributor",
   "Spark plug"
  ]
 },
 {
  "title": "Lubrication & engine cooling",
  "group": "02 · Powerplant",
  "source": "POH 2-2–2-3, 10-7; AFM 3-1–3-2",
  "amt": "Powerplant ch. 6",
  "body": [
   "Wet-sump lubrication stores oil in the engine sump. A mechanically driven pump circulates oil through pressure regulation and filtration/cooling paths to bearings and other lubricated components. Oil reduces friction, carries heat, helps remove contaminants and provides hydraulic power for the propeller governor. The exact sequence of filter, bypass and cooler passages is installation-dependent. Pressure is resistance to flow, not a direct measurement of total oil quantity. A relief valve controls excessive pressure; a thermostatic cooler-bypass arrangement in typical Lycoming systems directs oil toward cooling as temperature increases. Verify the actual vernatherm or bypass configuration in the engine manual.",
   "The Seneca's oil cooler is mounted forward of the firewall; ram air through cowling scoops removes oil heat and exits the lower cowling. Cylinder fins and baffles direct cooling air across the engine; cowl flaps control exit area. Open cowl flaps generally improve airflow but add drag. High-power, low-speed climb is a challenging cooling condition. Low pressure combined with rising oil temperature can indicate loss of lubrication and requires the approved abnormal procedure. A gauge fault is possible, but must not be assumed.",
   "The information manual lists 2 quarts as a minimum safe quantity in its servicing discussion, not a recommended preflight dispatch quantity; it calls for 6–8 quarts for preflight. The minimum oil-pressure redline is installation dependent (25 or 60 PSI)."
  ],
  "facts": [
   [
    "Capacity",
    "8 qt per engine"
   ],
   [
    "Preflight quantity",
    "6–8 qt per engine"
   ],
   [
    "Normal oil pressure",
    "60–90 PSI"
   ],
   [
    "Minimum pressure redline",
    "25 or 60 PSI, as installed"
   ],
   [
    "Oil temperature",
    "75–245 °F"
   ],
   [
    "CHT",
    "200–475 °F"
   ],
   [
    "Winterization plate",
    "Remove above 50 °F"
   ]
  ],
  "questions": [
   [
    "What does a wet sump mean?",
    "Oil is stored in the engine sump rather than a separate reservoir."
   ],
   [
    "What does a relief valve do?",
    "Limits oil pressure by diverting flow when its setting is exceeded."
   ],
   [
    "Why is oil pressure not oil quantity?",
    "Pressure reflects pump output and resistance to flow, not volume remaining."
   ],
   [
    "What do cowl flaps control?",
    "Cooling-air exit area and associated pressure differential/drag."
   ],
   [
    "Is 2 qt an appropriate normal dispatch quantity?",
    "No; POH preflight guidance is 6–8 qt."
   ],
   [
    "Where is the oil cooler?",
    "Forward side of engine firewall."
   ]
  ],
  "figs": [],
  "flow": [
   "Sump",
   "Pump / regulation",
   "Filter and cooling paths",
   "Bearings & governor supply",
   "Return to sump"
  ]
 },
 {
  "title": "Hartzell propeller & governor",
  "group": "02 · Powerplant",
  "source": "POH 2-4; AFM 3-1–3-2, 3-11–3-12, 3-20; FSM 3.5.1",
  "amt": "Powerplant ch. 7",
  "body": [
   "The two-blade full-feathering constant-speed propellers change blade angle to match the selected RPM. The governor is driven by the engine and incorporates flyweights, a speeder spring, a pilot valve and oil pressure supply. The propeller lever changes speeder-spring compression. Flyweights respond to actual RPM. In an on-speed condition, centrifugal flyweight force balances the spring and the pilot valve blocks commanded oil movement. The hydraulic piston controls blade angle. In this Hartzell design oil moves blades toward fine pitch and unfeather; the nitrogen/dry-air charge and blade counterweights favor coarse pitch and feather.",
   "Overspeed: flyweights move outward, pilot valve rises and oil is released from the hub. Blade angle increases, increasing propeller torque load and reducing RPM. Underspeed: flyweights move inward, spring lowers the valve and oil flows to the hub; blades go finer and RPM increases. Control authority is bounded by mechanical pitch stops and available oil pressure. Selecting higher RPM compresses the spring, creating a temporary underspeed command. In a windmilling engine the airflow supplies torque instead of the engine; extracting that energy increases drag. Feathering turns blades toward alignment with airflow, reducing drag. Centrifugal locks prevent normal shutdown feathering below about 800 RPM. If already feathered, stopping rotation does not automatically unfeather the propeller.",
   "Loss of dome charge can cause overspeed or failure to feather; loss of oil pressure tends toward coarse/feather if locks and mechanism permit. The POH specifies an approximately six-second feathering time. The PEA governor exercise is at 2,000 RPM, followed by a separate 1,900 RPM governing check with ±1 inch MP. The original POH describes a slightly different check; use the aircraft checklist.",
   "Governor control loop: selected RPM is represented by speeder spring force, actual RPM by centrifugal flyweight force. A mismatch moves a pilot valve, changing oil flow to the hub. For this feathering propeller design, oil drives toward lower blade pitch; dome charge drives toward coarse/feather. When RPM returns toward the selected value, the valve returns toward its neutral position. At a pitch stop the governor has no further blade-angle authority.",
   "Consider a throttle increase at constant selected RPM: torque rises, RPM initially tends upward, the governor commands coarser pitch, and the blades absorb more torque. Conversely, a throttle reduction tends to produce underspeed and finer pitch. At low power or low airspeed, a low-pitch stop may prevent the governor holding the selected RPM. This is a power-management explanation rather than a substitute for run-up instructions."
  ],
  "facts": [
   [
    "RPM max",
    "2,700"
   ],
   [
    "Feather threshold",
    "Above 800 RPM"
   ],
   [
    "Feather time",
    "Approximately 6 s"
   ],
   [
    "Diameter",
    "74–76 in"
   ],
   [
    "Restricted continuous RPM",
    "2,200–2,400 for applicable non-damper propellers"
   ],
   [
    "Feather check",
    "1,500 → 1,000 in 1–3 s"
   ],
   [
    "Governor exercise",
    "2,000; drop 200–300 RPM"
   ],
   [
    "PEA governor test",
    "1,900 RPM; ±1 in Hg MP"
   ]
  ],
  "questions": [
   [
    "What does oil pressure do on this propeller?",
    "Moves blades toward fine pitch and unfeather."
   ],
   [
    "Describe overspeed governing.",
    "Flyweights out, pilot valve up, oil out, pitch coarser, RPM decreases."
   ],
   [
    "Describe underspeed governing.",
    "Flyweights in, pilot valve down, oil in, pitch finer, RPM increases."
   ],
   [
    "Why feather above 800 RPM?",
    "Centrifugal locks engage as rotation slows, preventing feathering during normal shutdown."
   ],
   [
    "What happens if nitrogen charge is lost?",
    "Possible overspeed and loss of feathering capability."
   ],
   [
    "Why does windmilling cost climb performance?",
    "The airflow turns the propeller and engine, extracting energy and increasing drag."
   ],
   [
    "How is the PEA governing test done?",
    "At 1,900 RPM change MP up and down by 1 inch and verify RPM remains steady."
   ],
   [
    "Is the restricted RPM range universal?",
    "No, specific damper-equipped models are exempt per AFM."
   ],
   [
    "Why does RPM remain nearly constant while throttle increases in governing range?",
    "Blade pitch increases to absorb the additional torque."
   ],
   [
    "What is governor authority?",
    "Its available ability to change blade angle before reaching mechanical or operating limits."
   ],
   [
    "Why does the pilot valve return toward neutral?",
    "The actual-speed feedback force rebalances the selected-speed spring."
   ]
  ],
  "figs": [
   20
  ],
  "flow": [
   "RPM setpoint",
   "Flyweights vs speeder spring",
   "Pilot valve",
   "Hub oil / blade angle",
   "RPM feedback"
  ]
 },
 {
  "title": "Landing gear, hydraulics & brakes",
  "group": "03 · Airframe systems",
  "source": "POH 2-4–2-8, 10-6; AFM 3-15–3-16; PEA FSM 4.15–4.16",
  "amt": "Airframe ch. 12–13",
  "body": [
   "An electric reversible pump in the nose baggage compartment moves fluid to the gear actuators. When selected UP with the ground interlock satisfied, pressure unlocks the mechanical downlocks and retracts the gear. Main wheels retract inward; nose gear retracts forward. Limit switches stop motor operation at the corresponding end position. A pressure-retaining circuit holds the gear up without continuous pump operation. Check valves help isolate pressure; relief valves protect against excessive pressure. The AFM does not provide a pilot operating pressure threshold; consult the maintenance manual for test specifications.",
   "Gear down is secured by spring-loaded mechanical downlock hooks. In a pump failure the manual free-fall valve releases hydraulic pressure holding the gear up. Gravity, springs and aerodynamic forces assist extension, with airflow assisting nose gear once it begins extending. Electrical power is not required to release pressure but indications need power. A left-main squat switch closes when oleo extension exceeds eight inches, allowing retraction. An oleo strut uses gas as a spring and restricted oil flow as damping; it is not the gear actuator.",
   "Three green lights show downlock, a red light shows transit or a warning condition. Navigation lights dim green indicators. A missing green can indicate a bulb, switch/circuit, or real gear problem. The mirror confirms nose gear position, not necessarily downlock. Gear horn with gear up and either engine below 14 in Hg, or selector UP on ground. The brake system has its own reservoir; toe brakes create hydraulic pressure in the wheel brake cylinders. Never reverse the selector in transit unnecessarily. Emergency extension requires the AFM checklist: max 100 MPH, selector DOWN, release knob pulled, verify downlock when indications available; leave knob out after an actual malfunction.",
   "A hydraulic actuator converts fluid pressure into force: ideal F = pressure × effective piston area. Oil is nearly incompressible, so displaced volume moves the piston; an electrically driven reversible pump provides the pressure and flow. The oleo shock strut is a separate energy-absorption device: compressed gas supplies spring action while restricted fluid flow dissipates energy. It does not retract the gear.",
   "With gear up, trapped hydraulic pressure maintains position without conventional mechanical uplocks. Downlocks provide a distinct mechanical safety function. A green light reports a switch state associated with downlock, not a pressure measurement. The nose mirror is an additional visual check, not proof of all three downlocks."
  ],
  "facts": [
   [
    "Gear cycle",
    "6–7 s"
   ],
   [
    "Squat switch",
    "Left main; >8 in extension"
   ],
   [
    "Warning horn",
    "Below 14 in Hg with gear up; selector UP on ground"
   ],
   [
    "UP retention",
    "Hydraulic; no mechanical uplock"
   ],
   [
    "DOWN retention",
    "Mechanical spring-loaded hooks"
   ],
   [
    "Emergency extension",
    "100 MPH max"
   ],
   [
    "Nosewheel steering",
    "27° each side total steering range per POH (verify mechanism)"
   ],
   [
    "Static oleo extensions",
    "Nose 2.5 in; main 3.5 in"
   ]
  ],
  "questions": [
   [
    "What holds gear up?",
    "Retained hydraulic pressure."
   ],
   [
    "What holds it down?",
    "Spring-loaded mechanical downlock hooks."
   ],
   [
    "Will total electrical failure automatically extend gear?",
    "Not necessarily; retained hydraulic pressure may remain."
   ],
   [
    "Why select DOWN before manual release?",
    "Avoid commanding the powered pump to retract while pressure is released."
   ],
   [
    "What if two greens illuminate?",
    "Possible unlocked gear, failed bulb or indication circuit; follow unsafe-gear checklist."
   ],
   [
    "How does an oleo absorb landing energy?",
    "Gas compresses and oil flowing through a restriction dissipates energy."
   ],
   [
    "Is brake fluid shared with gear reservoir?",
    "No, separate systems."
   ],
   [
    "Where is squat switch and when does it close?",
    "Left main gear; oleo extended more than eight inches."
   ],
   [
    "How is a gear actuator different from an oleo strut?",
    "One moves the gear; the other absorbs landing and taxi loads."
   ],
   [
    "Why does a green light not prove hydraulic pressure?",
    "It is controlled by a position/downlock indication switch."
   ],
   [
    "Why does a reversible pump need directional plumbing?",
    "Pressure must act on the correct actuator side for extension or retraction."
   ]
  ],
  "figs": [
   22,
   23,
   24
  ],
  "flow": [
   "Selector + squat interlock",
   "Motor and reversible pump",
   "Hydraulic actuators",
   "UP retained / DOWN mechanical lock"
  ]
 },
 {
  "title": "Electrical generation & distribution",
  "group": "03 · Airframe systems",
  "source": "POH 2-12–2-16; AFM 3-7–3-8, 3-16–3-17",
  "amt": "Airframe ch. 9; Powerplant ch. 4",
  "body": [
   "The original airplane has a 14-volt DC bus, a 12-volt 35-Ah battery and two 60-A alternators. Alternators generate AC internally, rectified to DC by diodes. Regulators control rotor field current to maintain voltage and promote load sharing. The battery provides cranking energy and a reserve if both alternators fail; ampere-hours are nominal capacity, not guaranteed endurance. The loadmeters indicate alternator output rather than direct battery charge current.",
   "The overvoltage protection circuit removes alternator field power when voltage becomes excessive. A tripped overvoltage light is not a universal alternator-failure indication: a failed drive, open field or rectifier fault may simply show low/no output. In a single alternator failure, the remaining unit can support loads within limits; the POH recommends keeping its load at or below 50 A. With both failed, load-shed using the actual checklist, preserve electrical capability for communications and landing, and account for installed avionics. Engine ignition and mechanical fuel supply do not rely on the bus.",
   "PEA checks each alternator separately at run-up, observes load transfer and tests overvoltage lamps. The original AFM notes about 1500 RPM or higher for load sharing and 60 A rating. The original aircraft may have vacuum-powered instruments, whereas a G5/G3X or other modified panel can have different backup power and failure indications.",
   "Electrical generation is an energy conversion process. The alternator rotor magnetic field and stator windings create alternating voltage; rectification produces DC at the aircraft bus. Regulators vary field excitation to control voltage, and load sharing helps prevent one alternator carrying an undue fraction. Electrical loads draw current in response to applied voltage and their impedance; a 60 A rating is a capability, not a constant output.",
   "Think in watts as well as amperes: P = VI, so an illustrative 14 V × 20 A load uses approximately 280 W. Battery capacity in Ah is not an exact endurance forecast; usable capacity depends on condition, temperature, discharge rate and voltage needed by essential equipment. Do not calculate dispatch endurance from a nameplate alone."
  ],
  "facts": [
   [
    "Bus / battery",
    "14 V DC / 12 V 35 Ah"
   ],
   [
    "Alternators",
    "2 × 60 A"
   ],
   [
    "Recommended load",
    "50 A each; single remaining alternator ≤50 A"
   ],
   [
    "Load sharing check",
    "1,500 RPM or more"
   ],
   [
    "Overvoltage light",
    "Protection relay indication, not all failure modes"
   ]
  ],
  "questions": [
   [
    "Why 14 V on a 12 V battery?",
    "Charging requires bus voltage above nominal battery voltage."
   ],
   [
    "What does the loadmeter show?",
    "Alternator output current."
   ],
   [
    "What regulates voltage?",
    "Field-current regulation."
   ],
   [
    "Can one alternator carry both systems?",
    "Yes within load rating/recommended limits; shed loads per checklist."
   ],
   [
    "Does an unlit overvoltage lamp prove alternator health?",
    "No; other failures may show zero output without tripping it."
   ],
   [
    "How long does a 35 Ah battery last at 20 A?",
    "Ideal arithmetic 1.75 h, but actual endurance is uncertain and must not be relied on as guaranteed."
   ],
   [
    "Does a 60 A alternator always deliver 60 A?",
    "No; output depends on load, speed and operating conditions."
   ],
   [
    "Why is a rectifier required?",
    "To convert generated AC to usable DC."
   ],
   [
    "Why can't a 35 Ah rating guarantee exactly 35 minutes at 60 A?",
    "Capacity and usable voltage vary with discharge rate and condition."
   ]
  ],
  "figs": [
   29,
   31
  ],
  "flow": [
   "Engine drives alternators",
   "Rectifiers + regulators",
   "14 V bus",
   "Battery and electrical loads"
  ]
 },
 {
  "title": "Flight controls, trim & stall warning",
  "group": "03 · Airframe systems",
  "source": "POH 2-9, 2-29; AFM 3-3",
  "amt": "Airframe ch. 1–2",
  "body": [
   "The Seneca uses cable-operated controls, differential ailerons lightly spring-interconnected with the rudder, and an all-moving stabilator. Differential ailerons reduce adverse yaw by using unequal upward and downward deflection. The anti-servo tab on the stabilator moves in the same direction as its trailing edge, with additional relative deflection, producing a hinge moment that opposes control movement. It increases pitch control forces and reduces sensitivity. As dynamic pressure rises, the aerodynamic force increases. The same tab provides longitudinal trim by changing the tab bias relative to the stabilator. A nose-up trim command biases the tab to create a moment that helps hold the stabilator at the desired angle, relieving sustained yoke force.",
   "Flaps are manually operated by the floor lever, spring-loaded toward retraction. They increase wing camber and lift at a given angle of attack, but also add drag, especially at large extension angles. Never exceed the approved flap speed. The original airplane uses two stall-warning lift detectors, with indications tied to configuration. Stall warning signals impending stall, not a calibrated angle-of-attack display. A wing can stall at any speed when critical AOA is exceeded. A loose or disconnected control tab can materially change handling and create a flutter hazard; report it before flight."
  ],
  "facts": [
   [
    "Flap detents",
    "0°, 10°, 25°, 40°"
   ],
   [
    "VFE in supplied AFM",
    "125 MPH"
   ],
   [
    "Stabilator",
    "All-moving horizontal tail"
   ],
   [
    "Stall warning",
    "Two lift detectors, horn/light"
   ]
  ],
  "questions": [
   [
    "Why is there an anti-servo tab?",
    "To increase control force and reduce pitch sensitivity; also provides trim."
   ],
   [
    "Which direction does it move?",
    "Same direction as stabilator trailing-edge movement, with relative deflection."
   ],
   [
    "Does trim change aircraft CG?",
    "No; it changes aerodynamic control equilibrium."
   ],
   [
    "What is adverse yaw?",
    "Yaw opposite the intended roll due to unequal drag."
   ],
   [
    "What fundamentally causes a stall?",
    "Exceeding critical angle of attack, not reaching a specific airspeed alone."
   ]
  ],
  "figs": [
   25
  ],
  "flow": []
 },
 {
  "title": "Pitot-static, vacuum & instrumentation",
  "group": "03 · Airframe systems",
  "source": "POH 2-16–2-19; AFM 3-6, 3-18; FSM 5.2",
  "amt": "Airframe ch. 10",
  "body": [
   "Pitot-static instruments use pressure differences. The airspeed indicator compares pitot total pressure with static pressure; the altimeter senses static pressure through aneroid capsules; the VSI responds to the rate of change of static pressure through a calibrated restriction. With pitot inlet and drain blocked, trapped pitot pressure causes ASI indications to behave like an altimeter; with pitot inlet blocked but drain open, ASI tends to zero. With static pressure trapped, the altimeter freezes, VSI trends to zero, and the ASI generally underreads in a climb and overreads in a descent compared with the actual value. Use the aircraft's approved alternate static procedures if installed; electronic installations differ.",
   "The original vacuum system uses engine-driven pumps, regulators, check valves and a manifold serving pneumatic gyros. Check valves isolate a failed source, and the regulator maintains suction in the normal range. A vacuum-driven gyro may degrade gradually and can mislead before complete failure. Crosscheck against independent sources; do not treat a healthy-looking display as proof of a healthy vacuum source. The optional equipment and modifications must be checked against the real panel."
  ],
  "facts": [
   [
    "Vacuum range",
    "4.5–5.2 in Hg"
   ],
   [
    "Vacuum pumps",
    "Engine-driven sources in original configuration"
   ],
   [
    "ASI",
    "Total − static pressure"
   ],
   [
    "Altimeter / VSI",
    "Static pressure / static pressure change"
   ]
  ],
  "questions": [
   [
    "What happens if static is completely blocked?",
    "Altimeter freezes, VSI trends zero, ASI becomes altitude-dependent erroneous."
   ],
   [
    "What if pitot inlet and drain are blocked?",
    "ASI changes with altitude like an altimeter."
   ],
   [
    "What does a vacuum check valve do?",
    "Isolates a failed source from the shared manifold."
   ],
   [
    "Can vacuum failure be gradual?",
    "Yes; gyro performance may degrade before obvious failure."
   ],
   [
    "Does the original instrument panel establish the installed equipment today?",
    "No, verify modifications and supplements."
   ]
  ],
  "figs": [
   33,
   35
  ],
  "flow": [
   "Pitot pressure → ASI",
   "Static pressure → ASI / altimeter / VSI",
   "Independent instrument crosscheck"
  ]
 },
 {
  "title": "Heating, ventilation, ice protection & doors",
  "group": "03 · Airframe systems",
  "source": "POH 2-20–2-29; AFM 3-6, 3-9, 3-20a/b, 3-30–3-31",
  "amt": "Airframe ch. 15–17; Powerplant ch. 3, 9",
  "body": [
   "The standard cabin heat comes from exhaust-manifold heat exchangers on both engines. Fresh air is mixed with warmed air, then routed to cabin outlets or windshield defrost. An optional Janitrol heater in the aft fuselage supplements cabin heat and has separate fuel, ignition and overheat safeguards. The optional heater supplement prohibits operation above 20,000 feet and simultaneous use with the electric windshield anti-ice because of compass error. A suspected exhaust leak or CO exposure is serious; refer to current emergency procedures.",
   "The optional known-icing equipment package includes pneumatic wing and tail boots, electrothermal propeller pads, electric windshield panel, heated pitot, anti-icing fuel vents, governor shields/deflectors, wing ice light and heated stall detectors. Boots are pneumatic deicers: inflation breaks accumulated ice, then suction returns boots to their streamlined shape. Electrical heating can prevent or remove ice depending on the device. Ice degrades lift, increases drag, increases stall speed and reduces climb performance. Presence of one heated component does not establish known-icing approval. Old manual procedures, especially boot timing, must not be generalized to other aircraft or installations; verify current approved supplements.",
   "Door removal is a specific approved configuration with restrictions, not permission to remove doors for normal operation. Standard and optional equipment must be identified before applying a supplement."
  ],
  "facts": [
   [
    "Known icing",
    "Only approved, properly equipped configuration"
   ],
   [
    "Cabin combustion heater limit",
    "20,000 ft (if installed)"
   ],
   [
    "Heater + electric windshield heat",
    "Simultaneous use prohibited under supplement"
   ],
   [
    "Rear doors removed",
    "150 MPH max; VMC 81 MPH; VFR non-icing only"
   ],
   [
    "Storm window",
    "Do not open above 150 MPH"
   ]
  ],
  "questions": [
   [
    "Where does normal cabin heat originate?",
    "Exhaust heat exchangers, with fresh air mixed into the cabin flow."
   ],
   [
    "What is the risk of a cracked heater muff?",
    "Carbon monoxide contamination."
   ],
   [
    "Does pitot heat alone permit known icing flight?",
    "No; full approved equipment and supplement are required."
   ],
   [
    "What is the difference between anti-ice and deice?",
    "Anti-ice prevents accumulation; deice removes ice already formed."
   ],
   [
    "What does icing do to performance?",
    "Reduces lift, increases drag and stall speed, and worsens climb."
   ],
   [
    "Can the optional heater and windshield heat be used together?",
    "Not under the cited combustion-heater supplement."
   ]
  ],
  "figs": [
   38,
   41,
   43
  ],
  "flow": []
 },
 {
  "title": "Weight, balance & loading",
  "group": "04 · AFM & performance",
  "source": "AFM 3-3–3-5; VB-552 5-1–5-12",
  "amt": "FAA AMT General ch. 6",
  "body": [
   "Moment is weight times arm, measured about the specified datum. Loaded CG is total moment divided by total weight. Begin with the actual aircraft weight-and-balance record, not the sample aircraft or brochure empty weight. Add occupants, baggage, usable fuel and other loads using their approved arms. Check ramp/takeoff, landing and fuel-burn conditions as appropriate. A shift in loading changes the moment by shifted weight times distance moved; it does not change total weight.",
   "All weight above 4,000 pounds must be fuel. Wing fuel offsets part of the upward wing lift in flight, while fuselage loads increase wing-root bending. The effective zero-fuel-weight restriction is not a substitute for checking landing weight. CG limits vary linearly between published points. A forward CG tends to increase pitch stability and rotation/control force; an aft CG reduces longitudinal stability and rudder moment arm, generally raising VMC. Loading should never be justified merely because each baggage bay is individually under its limit.",
   "Worked arithmetic (not a dispatch calculation): if 62 lb is shifted from arm 153 in to 15 in on an aircraft weighing 5,700 lb, CG shifts forward by 62×138/5700 ≈ 1.50 in. For the Seneca use its own arms, weights and charts."
  ],
  "facts": [
   [
    "MTOW / MLW",
    "4,200 / 4,000 lb"
   ],
   [
    "Weight above 4,000 lb",
    "Must be fuel"
   ],
   [
    "Forward / rear baggage",
    "100 lb each"
   ],
   [
    "CG at 2,780 lb",
    "80.7–94.6 in"
   ],
   [
    "CG at 3,400 lb",
    "82.0–94.6 in"
   ],
   [
    "CG at 4,200 lb",
    "87.9–94.6 in"
   ],
   [
    "Datum",
    "78.4 in ahead of specified wing leading-edge reference"
   ]
  ],
  "questions": [
   [
    "How do you calculate loaded CG?",
    "Total moment divided by total weight."
   ],
   [
    "Why is there an effective zero-fuel limit?",
    "To control fuselage-to-wing loading and wing-root bending."
   ],
   [
    "What is maximum aft CG?",
    "94.6 in aft of datum in the published envelope."
   ],
   [
    "Can you use the sample basic empty weight for dispatch?",
    "No, use the specific aircraft's current record."
   ],
   [
    "What happens to VMC with aft CG?",
    "It generally increases because the rudder moment arm decreases."
   ],
   [
    "At 3,800 lb what is the interpolated forward CG limit?",
    "84.95 in (halfway between 82.0 and 87.9)."
   ]
  ],
  "figs": [
   106,
   107
  ],
  "flow": []
 },
 {
  "title": "Performance charts & flight planning",
  "group": "04 · AFM & performance",
  "source": "POH 1-1–1-2, 9-1–9-16; AFM 3-21",
  "amt": "FAA flight handbooks; AMT General physics",
  "body": [
   "Performance figures are conditional, not guaranteed. Start with pressure altitude, outside air temperature, weight, wind, runway surface/slope and aircraft configuration. Use the chart's own inputs and assumptions. Convert to density altitude only when the chart requires it; do not apply a correction twice. Follow chart guide lines in the specified order. Do not extrapolate beyond chart limits or assume a dry paved chart is valid for a contaminated runway.",
   "Distinguish ground roll, distance over a 50-ft obstacle, and accelerate-stop. The accelerate-stop chart in this manual uses acceleration to 80 MPH, not a transport-aircraft V1 concept. Climb charts depend on configuration, power, weight, density altitude and, for OEI, a feathered inoperative propeller. Rate of climb in FPM is not climb gradient: gradient in ft/NM = FPM×60 / groundspeed in knots. Obstacle clearance depends on gradient. The range chart uses statute miles, not nautical miles. Fuel reserves, taxi, climb and descent assumptions must be read from the actual chart, not copied from another airplane.",
   "At gross weight and standard conditions the reference two-engine climb is 1,360 FPM and single-engine 190 FPM; losing half of installed power removes about 86% of excess climb performance. At service ceiling climb is 100 FPM with both engines or 50 FPM with one; at absolute ceiling maximum climb is zero. Higher density altitude reduces normally aspirated available power. Actual OEI climb may be zero or negative even below the published ceiling."
  ],
  "facts": [
   [
    "Both-engine climb",
    "1,360 FPM"
   ],
   [
    "OEI climb",
    "190 FPM"
   ],
   [
    "Both service / absolute",
    "17,900 / 19,400 ft"
   ],
   [
    "OEI service / absolute",
    "3,650 / 5,000 ft"
   ],
   [
    "Fuel at 75% / 65% reference",
    "20.6 / 18.3 GPH combined"
   ],
   [
    "Range chart units",
    "Statute miles"
   ]
  ],
  "questions": [
   [
    "What is absolute ceiling?",
    "Altitude where maximum rate of climb is zero."
   ],
   [
    "Why does half power remove much more than half climb?",
    "Climb depends on excess power after level-flight requirements."
   ],
   [
    "What is accelerate-stop?",
    "Distance to accelerate to the charted speed, then stop under stated conditions."
   ],
   [
    "Can you extrapolate a chart beyond its boundaries?",
    "No; the manual warns against extrapolation for flight planning."
   ],
   [
    "At 190 FPM and 90 kt groundspeed what is climb gradient?",
    "About 127 ft/NM, before considering changing speed and conditions."
   ],
   [
    "Are the range charts in nautical miles?",
    "The supplied Seneca chart uses statute miles; verify the axis."
   ]
  ],
  "figs": [
   137,
   138,
   140,
   142,
   143,
   144,
   146,
   147,
   148,
   149,
   150,
   152
  ],
  "flow": []
 },
 {
  "title": "Multiengine aerodynamics & VMC",
  "group": "04 · AFM & performance",
  "source": "POH 1-1, 7-12–7-13; AFM 3-11, 3-13, 3-21",
  "amt": "FAA Airplane Flying Handbook, multiengine chapter; AMT Airframe ch. 2",
  "body": [
   "A conventional twin's left engine is usually critical when both propellers turn clockwise as viewed from the cockpit, because P-factor shifts effective thrust to the descending blades and changes the moment arms. PAST summarizes P-factor, accelerated slipstream, spiraling slipstream and torque. The Seneca's counter-rotating propellers place descending blades inboard, making the effective thrust moment arms approximately symmetrical. Asymmetric thrust and roll still exist after either failure.",
   "VMC is directional control under prescribed certification conditions, not a promise of altitude maintenance. More operating-engine thrust, an aft CG and an unfeathered failed propeller tend to raise actual VMC; bank toward the operating engine generally lowers it. Less thrust at higher density altitude can lower VMC while making performance worse. Certification and actual zero-sideslip bank are distinct. The PEA FSM specifies a training technique with bank toward the operating engine; use the applicable maneuver and instructor direction. Avoid trying to maintain altitude by pitching up when insufficient excess power exists. Preserve control and a safe airspeed.",
   "A VMC demonstration requires instructor/evaluator-directed setup, altitude and recovery limits. At first loss of directional control, stall warning or buffet, reduce power on the operating engine and reduce AOA as necessary to regain control, then restore power appropriately. Do not continue below the recovery trigger just to demonstrate a dramatic yaw.",
   "For a level coordinated turn the vertical component of lift must equal weight: L cos φ = W. Thus n = 1/cos φ and stall speed scales with √n for the same configuration and weight. At 50° the ideal factor is about 1.56 G and stall speed rises about 25%. In asymmetric flight, a small bank into the operating engine can reduce sideslip and rudder demand; the level-turn formula alone does not describe that condition.",
   "Distinguish controllability from performance: VMC relates to maintaining directional control under defined conditions, while climb depends on excess power. A twin above published VMC can still descend with one engine inoperative. Density altitude can decrease available thrust and published-control-speed relationships without making the climb safer."
  ],
  "facts": [
   [
    "VMC",
    "80 MPH"
   ],
   [
    "VXSE / VYSE",
    "93 / 105 MPH"
   ],
   [
    "PAST",
    "P-factor, accelerated slipstream, spiraling slipstream, torque"
   ],
   [
    "Critical engine",
    "No conventional critical engine on counter-rotating Seneca"
   ]
  ],
  "questions": [
   [
    "Why no conventional critical engine?",
    "Descending blades are inboard, yielding similar effective thrust arms."
   ],
   [
    "Does VMC guarantee positive climb?",
    "No, it measures directional control."
   ],
   [
    "What does aft CG do to VMC?",
    "Generally raises it by reducing rudder moment arm."
   ],
   [
    "What does increased operating engine power do?",
    "Raises asymmetric yaw and generally raises VMC."
   ],
   [
    "What is zero sideslip used for?",
    "Minimizing drag and optimizing OEI performance."
   ],
   [
    "Why is VMC lower at higher density altitude in this normally aspirated twin?",
    "Available thrust falls; OEI climb also worsens."
   ],
   [
    "What is first priority after engine failure?",
    "Aircraft control, appropriate airspeed and landing/climb assessment."
   ],
   [
    "At 50° bank, what is ideal level-turn load factor?",
    "About 1.56 G."
   ],
   [
    "Why can an aircraft be above VMC and still descend?",
    "Directional control does not guarantee excess power for climb."
   ],
   [
    "Does the level-turn lift formula directly predict OEI sideslip?",
    "No; asymmetric thrust, rudder and lateral forces change the problem."
   ]
  ],
  "figs": [],
  "flow": [
   "Asymmetric thrust → yaw",
   "Rudder + bank",
   "Directional control",
   "Performance assessment"
  ]
 },
 {
  "title": "Normal operation & PEA run-up",
  "group": "05 · Operations",
  "source": "POH 7-1–7-12; AFM 3-7–3-9; FSM 1, 2, 3",
  "amt": "Powerplant ch. 10",
  "body": [
   "PEA uses a flow followed by checklist verification for normal operations, with challenge-response or do/verify discipline; abnormal procedures are read/do. Preflight includes documents, discrepancies, fuel grade/quantity, all drains, oil quantity, propellers, controls, landing gear, vents and pitot/static openings. Check the specific aircraft's equipment and placards. The FSM includes priming, hot start and flooded-start procedures; use the correct checklist for engine temperature. After starting, verify oil pressure, charging and engine indications.",
   "For the PEA run-up, set mixtures and propellers forward with engine instruments in range. Feather check at 1,500 RPM: one propeller lever at a time, feather then forward, verify 1,000 RPM in 1–3 seconds. Exercise governor at 2,000 RPM: 200–300 RPM drop, slight MP increase, monitor RPM, oil pressure and visible abnormalities; three cycles on first flight, left then right. Set 1,900 RPM and change MP by +1 inch then −1 inch one engine at a time, confirm RPM constant. Props full forward at 2,000; alternate air, magnetos, alternators, engine gauges and idle check. The exact flow is in FSM pp. 65–69.",
   "Normal flight: fuel selectors ON, pumps ON takeoff/landing, normal cruise OFF. PEA normal departure calls out runway clear, engine indications, airspeed alive, rotation and gear position. Gear retraction requires positive rate, insufficient runway remaining and speed below the approved retract limit. PEA climb schedule is approximately 120 MPH, 25 in Hg/2500 RPM after safe altitude; cruise varies with desired performance. For landing, use GUMPS and verify three greens/no red/one in mirror. Normal final training target 105 MPH with 40°; short-field 90 MPH with 40°. The POH short-field reference is 87 MPH CAS; verify applicable procedure and chart."
  ],
  "facts": [
   [
    "PEA feather / exercise / governor",
    "1,500 / 2,000 / 1,900 RPM"
   ],
   [
    "Magnetos",
    "175 RPM max / 50 RPM differential"
   ],
   [
    "PEA normal final",
    "105 MPH, 40°"
   ],
   [
    "PEA short-field final",
    "90 MPH, 40°"
   ],
   [
    "POH short-field reference",
    "87 MPH CAS"
   ],
   [
    "Visual stabilized approach",
    "By 300 ft AGL per FSM"
   ]
  ],
  "questions": [
   [
    "Why feather-check at 1,500 rather than 2,000?",
    "It is the specified manufacturer/school setting; verify feather response without unnecessary high-RPM loads."
   ],
   [
    "What is the exact PEA governor test?",
    "1,900 RPM, vary MP by ±1 inch, confirm RPM remains constant."
   ],
   [
    "What is the maximum magneto drop?",
    "175 RPM; 50 differential."
   ],
   [
    "What is GUMPS checking?",
    "Fuel, gear, mixture, propellers and safety items per actual PEA flow."
   ],
   [
    "Why are pumps ON for takeoff and landing?",
    "Backup pressure if the engine-driven pump fails during critical phases."
   ],
   [
    "When may flaps 25° be used for landing?",
    "POH permits reduced flaps in crosswind/high wind; PEA OEI landing max 25°; coordinate deviations from normal school standard."
   ]
  ],
  "figs": [],
  "flow": []
 },
 {
  "title": "Emergency & abnormal procedures",
  "group": "05 · Operations",
  "source": "AFM 3-11–3-20; FSM 4–5",
  "amt": "FAA flight handbooks; Powerplant ch. 9",
  "body": [
   "Study the actual aircraft checklist for engine failure during the roll, failure after liftoff, failure in flight, troubleshooting, feathering, restart, OEI approach, fire, gear malfunction, overspeed, electrical and pitot/static failures. The original AFM places emergency procedures inside Section 3; Section 4 is marked not applicable. The PEA FSM separates emergency and abnormal checklists. Do not blend an abbreviated memory flow into an approved checklist.",
   "Engine failure: directional control, appropriate airspeed and decision to land or continue based on actual performance and runway remaining. Identify the suspect engine from yaw and required rudder, verify by retarding its throttle, then feather/secure only the verified engine when appropriate. Do not assume the aircraft will climb just because VYSE is maintained. Troubleshooting must not distract from flightpath and landing options. A single-engine go-around may be impossible. The FSM explicitly warns against it, and simulated OEI go-arounds are restricted. For a simulated failure, use the school minimum altitudes, instructor-approved simulation technique and specified zero-thrust settings, not an actual shutdown at low altitude.",
   "Gear malfunction: check indications and follow the AFM manual-extension procedure. Propeller overspeed: use approved checklist and account for potential dome-charge loss; do not assume feather capability. Fire: use the actual applicable checklist, land as required. Alternator failure: diagnose from load and indications, reduce electrical load and plan landing. The FAA maintenance handbooks explain component failure modes but are not flight emergency checklists."
  ],
  "facts": [
   [
    "PEA simulated zero thrust",
    "11 in Hg / 2,000 RPM (per specified maneuver)"
   ],
   [
    "PEA full-feather training",
    "Recovery ≥3,000 ft AGL, near airport"
   ],
   [
    "PEA simulated failure after liftoff",
    "Not below 500 ft AGL"
   ],
   [
    "OEI final",
    "105 MPH; maximum 25° flaps per FSM"
   ],
   [
    "Emergency gear release",
    "100 MPH max; approved checklist"
   ]
  ],
  "questions": [
   [
    "What is the priority after failure?",
    "Maintain control and safe airspeed; assess landing or climb capability."
   ],
   [
    "How verify failed engine?",
    "Retard the suspect engine's throttle and verify no corresponding power response, per procedure."
   ],
   [
    "Why avoid OEI go-around?",
    "Remaining excess power may be insufficient with gear and flaps extended."
   ],
   [
    "What is the purpose of zero thrust?",
    "Simulate reduced drag of a feathered propeller without actually shutting down the engine."
   ],
   [
    "What if a prop overspeed accompanies lost dome charge?",
    "Feathering may be unavailable; follow aircraft overspeed checklist."
   ],
   [
    "What controls actual emergency actions?",
    "Approved aircraft AFM and current checklist, with school procedures as applicable."
   ]
  ],
  "figs": [],
  "flow": []
 },
 {
  "title": "Maneuvers — stalls, turns & landings",
  "group": "05 · Operations",
  "source": "PEA FSM 6.2, 6.4.6, 6.5.3–6.5.6, 6.6.1",
  "amt": "FAA Airplane Flying Handbook & Commercial ACS",
  "body": [
   "The separate maneuver trainer preserves the detailed sequences previously developed for four stall configurations, steep turns and short-field landing. All these stall/turn maneuvers use recovery no lower than 3,000 ft AGL under the FSM. Conduct pre-maneuver checks, clearing turns and position report. The PEA stall recovery trigger is first indication; the examiner's ACS briefing may specify impending or full stall, within safe applicable procedures. Reducing angle of attack is always the first aerodynamic recovery priority.",
   "Clean stalls: gear/flaps up, initial 12 in Hg. Configured stalls: 15 in Hg, gear down and flaps 25° for power-on or 40° for power-off; remain within approved VFE. Props full forward approaching 105 MPH. Power-on: at 85 MPH increase to approximately 22 in Hg (at least 65% power) and increase pitch; power-off: establish descent at 105 MPH, then idle and increase pitch. Recover with reduced AOA/full power and coordinated flight. Configured power-on: flaps 10°, positive rate approaching 105, gear up, then flaps up. Configured power-off: flaps 25°, positive rate approaching 90, flaps 10°, gear up approaching 105, then flaps up. Return to approximately 120 MPH, 21 in Hg/2400 RPM and cruise checklist.",
   "Steep turns: 17 in Hg, roll in approaching 125 MPH; passing 30° add backpressure and roughly 20 in Hg, stabilize 50° bank and 120 MPH. Lead rollout by 25°; repeat opposite direction. At 50°, n=1/cos50°≈1.56; stall speed rises by √n≈1.25. Short-field landing: PEA 90 MPH, 40°, stable by 300 ft AGL; touchdown no short and within 100 ft beyond commercial target. Braking/flap retraction per training checklist and actual field conditions."
  ],
  "facts": [
   [
    "Power-on clean/configured",
    "12/15 → 22 in Hg"
   ],
   [
    "Power-off clean/configured",
    "12/15 → idle"
   ],
   [
    "Steep turns",
    "17 → 20 in Hg; 50°; 120 MPH"
   ],
   [
    "Short field",
    "90 MPH, 40°, +100 ft"
   ],
   [
    "Recovery cruise",
    "120 MPH, 21 in Hg / 2,400 RPM"
   ]
  ],
  "questions": [
   [
    "What flap setting for PEA power-on takeoff stall?",
    "25°, gear down."
   ],
   [
    "What initial power for clean stalls?",
    "12 in Hg."
   ],
   [
    "At what speed add 22 in Hg for power-on stall?",
    "85 MPH."
   ],
   [
    "What is the configured power-off flap recovery sequence?",
    "40→25 immediately, positive rate near 90→10, gear up near 105, then flaps up."
   ],
   [
    "What is steep turn commercial bank?",
    "50°, rollout lead approximately 25°."
   ],
   [
    "What is PEA short-field final speed?",
    "90 MPH, full flaps."
   ],
   [
    "What is first action to recover from a stall?",
    "Reduce angle of attack."
   ]
  ],
  "figs": [],
  "flow": []
 },
 {
  "title": "Supplements, equipment & operating tips",
  "group": "06 · Reference & care",
  "source": "AFM 3-23–3-31; POH 8-1–8-2",
  "amt": "Airframe ch. 10–11, 15–16",
  "body": [
   "An AFM supplement is required for applicable optional installations. The original manual lists electric pitch trim, AutoControl III, AltiMatic IIIB-1, AltiMatic V/FD-1 or V-1, windshield heating and combustion heater. Verify installed equipment before applying a specific limit. Modern autopilots and displays have their own AFMS and power architecture; an old POH diagram is not evidence that equipment remains installed. An electric-trim malfunction can create substantial control forces; know the specific disconnect and manual override provisions before flying.",
   "The operating tips emphasize trimming, fuel management and sensible engine handling. Review the two pages in the full manual; distinguish advice from certified limits. Avoid abrupt unnecessary power changes, monitor temperatures and do not rely on a fuel gauge alone. A checklist is a verification device, not a replacement for judgment or outside scan. The exact approved supplement and current cockpit placards govern."
  ],
  "facts": [
   [
    "AutoControl III / AltiMatic IIIB-1",
    "195 MPH CAS max, as applicable"
   ],
   [
    "AltiMatic V family",
    "207 MPH CAS max, as applicable"
   ],
   [
    "Autopilot takeoff/landing",
    "OFF for listed installations"
   ],
   [
    "Optional installations",
    "Verify actual AFMS and placards"
   ]
  ],
  "questions": [
   [
    "Does the basic POH prove which autopilot is installed?",
    "No; verify equipment list and supplement."
   ],
   [
    "What is an AFMS?",
    "An approved supplement covering installed configuration or equipment."
   ],
   [
    "What is maximum speed for AutoControl III?",
    "195 MPH CAS per cited supplement."
   ],
   [
    "Why review operating tips separately?",
    "They give operating recommendations, not necessarily mandatory limitations."
   ]
  ],
  "figs": [],
  "flow": []
 },
 {
  "title": "Handling, servicing & maintenance awareness",
  "group": "06 · Reference & care",
  "source": "POH 10-1–10-9, lubrication chart; VB-552",
  "amt": "AMT General ch. 1–2, 8, 10, 13; Airframe ch. 13; Powerplant ch. 10",
  "body": [
   "Ground handling, parking, tie-down, cleaning and servicing are covered in Section 10. Use approved tow and jacking points; do not improvise towing or lifting. Oleo extension and tire condition affect ground handling and gear clearance; fluid leaks, exposed strut damage or unusual extension are discrepancies. Brake and gear reservoirs are separate. The POH lists MIL-H-5606 brake fluid and a lubrication chart, but the aircraft service manual and current approved material specifications govern actual servicing. The old manual has differing main tire pressure references (50 versus 53 PSI); verify tire/aircraft maintenance data, not an arbitrary compromise.",
   "Propeller inspection includes nicks, cracks, leaks, loose hardware and spinner condition. Oil leaks, deteriorated hoses, exhaust cracks, baffle damage or loose controls require assessment by qualified maintenance personnel. A pilot's preflight is not an annual inspection. A&P maintenance procedures include approved torque, timing, rigging, leak and functional tests; these are not tasks to perform solely from a study website. Check records, required inspections, applicable AD compliance and equipment status before dispatch. Report discrepancies to dispatch/maintenance and do not fly an unairworthy airplane."
  ],
  "facts": [
   [
    "Brake fluid in original manual",
    "MIL-H-5606"
   ],
   [
    "Oil capacity",
    "8 qt each; preflight 6–8 qt"
   ],
   [
    "Main tire pressure discrepancy",
    "50 vs 53 PSI in different sections; verify approved data"
   ],
   [
    "Lubrication chart",
    "See source pages 164–165"
   ]
  ],
  "questions": [
   [
    "Why are tire pressure discrepancies not resolved by averaging?",
    "Only approved applicable maintenance data establishes the correct value."
   ],
   [
    "Who determines approved repair/rigging procedures?",
    "Applicable manufacturer manuals and qualified maintenance personnel."
   ],
   [
    "What should you do with suspected exhaust cracks?",
    "Report and resolve the discrepancy before flight."
   ],
   [
    "Does a passing preflight establish AD compliance?",
    "No, verify maintenance records and applicable ADs."
   ],
   [
    "What is the purpose of the lubrication chart?",
    "Identifies service points and approved lubrication guidance; not a substitute for current maintenance instructions."
   ]
  ],
  "figs": [
   156,
   165
  ],
  "flow": []
 },
 {
  "title": "RSA-5 A — Airflow and venturi physics",
  "group": "07 · RSA-5 advanced engineering",
  "source": "Piper 761-577 pp. 2-3, 2-10, 7-8–7-9, 8-1; Precision Airmotive 15-338E §§1-3–1-12",
  "amt": "FAA-H-8083-32B Powerplant ch. 2, figs. 2-30–2-38",
  "body": [
   "Follow one parcel of induction air: it enters the scoop and filter, travels through the servo's sensing region and throttle bore, then enters the manifold and individual intake runners. The servo is upstream of the intake valves. The airflow measuring section is not a fuel spray bar; the liquid fuel takes a separate route to the cylinder heads.",
   "Consider two pressure taps: Pᵢ at an impact tube facing the airstream and Pᵥ at the venturi throat. The throat has a smaller effective area, so local velocity rises and static pressure falls. The resulting differential ΔPₐ = Pᵢ − Pᵥ is transmitted to opposite faces of a flexible air diaphragm. Equal pressures would exert no net pressure force on an ideal diaphragm of equal effective areas. A positive differential produces a force Fₐ ≈ AₐΔPₐ.",
   "For an ideal incompressible flow, continuity gives A₁v₁ ≈ A₂v₂ and Bernoulli relates pressure and velocity. Real induction flow is pulsating, compressible and affected by geometry, temperature and losses. Do not confuse the ideal relation with a manufacturer calibration equation. As a thought experiment, if the effective diaphragm area is 2 in² and differential is 0.5 psi, the pressure force is 1 lbf. These are invented classroom numbers, not RSA specifications.",
   "Throttle opening reduces restriction to the engine, normally increasing air consumption at comparable operating conditions. The venturi signal changes with the new airflow. If altitude increases, density and engine breathing change, so a lever position cannot uniquely determine fuel flow. An RSA-family airflow regulator is not an oxygen sensor or a FADEC; mixture still has to be managed according to the approved engine/aircraft procedures."
  ],
  "facts": [
   [
    "Air signal",
    "Pᵢ − Pᵥ"
   ],
   [
    "Pressure force",
    "F = AΔP"
   ],
   [
    "Impact pressure",
    "Pressure sensed facing the inlet stream"
   ],
   [
    "Venturi pressure",
    "Local throat static pressure"
   ],
   [
    "Illustrative force",
    "2 in² × 0.5 psi = 1 lbf (not actual data)"
   ]
  ],
  "questions": [
   [
    "Where does impact pressure originate?",
    "At forward-facing sensing tubes in the airflow body."
   ],
   [
    "Why is the throat pressure lower?",
    "The airflow accelerates through the constricted passage, reducing local static pressure."
   ],
   [
    "What does the air diaphragm convert pressure into?",
    "A mechanical force."
   ],
   [
    "What is the distinction between pressure and differential pressure?",
    "A pressure has a reference; differential pressure is the difference between two pressures."
   ],
   [
    "If both diaphragm chambers rise equally by 1 psi, what happens to their differential?",
    "It is unchanged in the ideal model."
   ],
   [
    "Why does the throttle affect fuel even without directly moving the main fuel jet?",
    "The altered airflow changes the pressure signal to the regulator."
   ],
   [
    "Why does a given MP not specify a unique fuel flow?",
    "RPM, temperature, density, mixture and engine breathing also affect consumption."
   ],
   [
    "Is the venturi an injector nozzle?",
    "No. It senses airflow; the nozzles discharge fuel at the intake ports."
   ]
  ],
  "figs": [],
  "flow": [
   "Air inlet",
   "Impact tubes + venturi",
   "Air diaphragm",
   "Regulator stem",
   "Fuel feedback"
  ]
 },
 {
  "title": "RSA-5 B — Four pressures and regulator force balance",
  "group": "07 · RSA-5 advanced engineering",
  "source": "Piper 761-577 pp. 2-3, 2-10, 7-8–7-9, 8-1; Precision Airmotive 15-338E §§1-3–1-12",
  "amt": "FAA-H-8083-32B Powerplant ch. 2, figs. 2-30–2-38",
  "body": [
   "Draw two diaphragms connected by a stem. One side converts the air differential into an opening command; the other converts fuel pressure drop into an opposing force. Label four nodes before trying to explain any transient: Pᵢ, Pᵥ, Pᵤ (inlet/unmetered fuel) and Pₘ (fuel after metering restrictions, before the regulating ball outlet). Downstream delivery pressure is a separate node; do not substitute the cockpit nozzle-pressure indication for Pₘ.",
   "At a stable operating point above the idle-dominated range, the idealized balance is Aₐ(Pᵢ − Pᵥ) ≈ A_f(Pᵤ − Pₘ), where A_f denotes effective fuel diaphragm area. Spring and friction terms are omitted. The ball valve adjusts the outlet from the metered chamber, so Pₘ can move in response to changed demand. The engine-driven pump supplies energy; the regulator converts pressure energy into a controlled metering differential.",
   "Throttle advance thought experiment: start with a balanced servo. Greater airflow produces a larger air-side force; the ball valve opens farther. Fuel leaving the metered chamber temporarily exceeds inflow, lowering Pₘ. With Pᵤ approximately unchanged, ΔP_f rises. Fuel flow through the upstream metering restriction rises and the fuel diaphragm's counterforce increases. A new balance is established. Notice that Pₘ may fall during this transient while delivered fuel flow rises. Pressure and flow are not interchangeable.",
   "Throttle retard is the reverse experiment: less airflow weakens the opening force; the ball moves toward its seat, reducing outlet area. The metered chamber pressure rises relative to its previous value, shrinking the fuel differential and reducing metering flow. This does not mean all pressures downstream of the servo rise. Actual pressure histories depend on the pump, restrictions, engine breathing and the dynamic response.",
   "An ideal restriction behaves approximately as Q = C_d A√(2ΔP/ρ). At fixed area and density, a fourfold pressure differential gives twice the volume flow, not four times. An illustrative Pᵤ of 20 psi and Pₘ of 16 psi gives a 4 psi head; dropping Pₘ to 11 psi gives 9 psi head and a theoretical flow ratio √(9/4) = 1.5. These invented values are only a physics exercise; never use them for test-bench settings.",
   "The regulator is negative feedback: if its opening command were unopposed, a tiny change could drive the valve to its stop. Fuel-side feedback opposes the initiating change and stabilizes operation. A leaking diaphragm or contaminated valve is not equivalent to a simple change in throttle. Internal fault results depend on the leak path, pressure relationships and condition of other components."
  ],
  "facts": [
   [
    "Air force",
    "Aₐ × (Pᵢ − Pᵥ)"
   ],
   [
    "Fuel force",
    "A_f × (Pᵤ − Pₘ)"
   ],
   [
    "Regulator output",
    "Ball valve opening controls Pₘ"
   ],
   [
    "Flow relation",
    "Q ∝ A√ΔP at fixed density"
   ],
   [
    "Feedback",
    "Negative feedback; idle bias omitted in ideal model"
   ]
  ],
  "questions": [
   [
    "List all four regulator pressures.",
    "Impact air, venturi throat, unmetered fuel and metered fuel."
   ],
   [
    "Which pressure is controlled by the ball valve?",
    "Metered chamber pressure, through the outlet restriction."
   ],
   [
    "What direction does Pₘ initially move when the ball opens?",
    "Downward, other conditions held fixed."
   ],
   [
    "Why does that increase metered flow?",
    "It increases ΔP_f across the metering restrictions."
   ],
   [
    "What force eventually opposes the increased air force?",
    "The larger fuel diaphragm differential force."
   ],
   [
    "What happens during throttle reduction?",
    "The valve tends to close, metered chamber pressure rises relative to the prior state, and fuel metering head decreases."
   ],
   [
    "If Pᵤ is 20 and Pₘ is 16 psi, what is the fuel head?",
    "4 psi; illustrative only."
   ],
   [
    "If the head quadruples, what happens to ideal flow?",
    "Doubles with unchanged area and fuel density."
   ],
   [
    "Is Pₘ necessarily the pressure on the flow indicator?",
    "No. The indicator may sense nozzle/feed pressure downstream of the regulator."
   ],
   [
    "Why is the air/fuel diaphragm linkage called feedback?",
    "The delivered pressure differential opposes the command that changes valve opening."
   ]
  ],
  "figs": [],
  "flow": [
   "Air signal rises",
   "Ball valve opens",
   "Pₘ falls transiently",
   "ΔP_f increases",
   "Fuel force rises",
   "New equilibrium"
  ]
 },
 {
  "title": "RSA-5 C — Fuel metering, idle and mixture controls",
  "group": "07 · RSA-5 advanced engineering",
  "source": "Piper 761-577 pp. 2-3, 2-10, 7-8–7-9, 8-1; Precision Airmotive 15-338E §§1-3–1-12",
  "amt": "FAA-H-8083-32B Powerplant ch. 2, figs. 2-30–2-38",
  "body": [
   "Trace the fuel from the engine pump into the servo inlet and strainer, then through the mixture-controlled and calibrated metering passages. The fuel-side pressure taps are defined by their position relative to the restrictions. Unmetered does not mean dirty or unfiltered. Metered does not mean the pressure is fixed; the quantity is determined by the restriction and pressure head. The regulator outlet feeds the external line to the divider.",
   "The inlet strainer protects small passages. A main metering jet is a calibrated restriction, not an adjustable cockpit needle. A throttle-linked idle valve changes the effective restriction near idle. Its relationship to throttle angle is mechanical and calibrated. The mixture lever changes the amount of fuel permitted relative to the air signal and provides idle cutoff. The throttle stop and idle mixture adjustment have different jobs: one sets minimum air opening, the other changes fuel scheduling at idle. Neither is a pilot adjustment.",
   "At idle, an almost closed throttle does not mean zero airflow. The venturi signal can be too weak for consistent metering if it is the only force. A constant-head idle spring adds a mechanical bias to sustain a usable fuel differential. As airflow increases, the regulator transitions out of the spring-dominated regime. The exact take-up characteristic and jet schedule are variant-specific.",
   "Consider leaning at fixed air demand: reducing effective fuel passage area tends to reduce fuel flow. Exhaust gas temperature can rise toward peak as an initially rich mixture is leaned, and fall on the lean side. Cylinder-to-cylinder differences mean they do not all peak together. Use approved mixture guidance; this is an explanation of the combustion trend, not authorization to operate at any particular mixture setting.",
   "Idle cutoff is not simply a very lean combustion setting. It interrupts the metered supply; residual fuel may persist briefly in lines and the spring-loaded divider closes when pressure can no longer keep it open. Moving the throttle to idle without moving mixture to cutoff leaves the engine's idle circuit functioning. Some RSA variants use a power enrichment or automatic mixture device; identify the fitted part number before assigning any additional valve or adjustment."
  ],
  "facts": [
   [
    "Strainer",
    "Protects small passages"
   ],
   [
    "Idle valve",
    "Mechanically linked to throttle"
   ],
   [
    "Constant-head spring",
    "Maintains usable metering head at idle"
   ],
   [
    "Mixture valve",
    "Ratio control and cutoff"
   ],
   [
    "Main jet",
    "Calibrated fuel restriction"
   ]
  ],
  "questions": [
   [
    "Does unmetered mean unfiltered?",
    "No; it describes position relative to the metering restriction."
   ],
   [
    "What is the main jet?",
    "A calibrated restriction that participates in setting fuel flow."
   ],
   [
    "What links the idle valve to the throttle?",
    "An external mechanical linkage."
   ],
   [
    "Why is idle spring bias needed?",
    "Air differential is weak at low airflow."
   ],
   [
    "What is the difference between idle speed and idle mixture?",
    "Idle speed adjusts minimum airflow; idle mixture adjusts fuel scheduling."
   ],
   [
    "What does the mixture lever do at cutoff?",
    "Interrupts metered fuel supply, allowing the divider shutoff to close."
   ],
   [
    "Is idle with mixture rich equivalent to idle cutoff?",
    "No; the idle circuit still supplies fuel."
   ],
   [
    "Does every RSA have automatic mixture control?",
    "No; equipment varies with model and installation."
   ],
   [
    "Can pilot adjust the servo linkage from a study diagram?",
    "No; rigging/calibration require approved maintenance data and qualified personnel."
   ]
  ],
  "figs": [],
  "flow": [
   "Pump supply",
   "Inlet strainer",
   "Mixture / main / idle metering",
   "Regulator outlet",
   "Flow divider"
  ]
 },
 {
  "title": "RSA-5 D — Flow divider, nozzles and pressure gauges",
  "group": "07 · RSA-5 advanced engineering",
  "source": "Piper 761-577 pp. 2-3, 2-10, 7-8–7-9, 8-1; Precision Airmotive 15-338E §§1-3–1-12",
  "amt": "FAA-H-8083-32B Powerplant ch. 2, figs. 2-30–2-38",
  "body": [
   "The spider is mounted above the Seneca engine and has four outlet lines. It is a passive, pressure-operated device, not a rotating distributor synchronized to crankshaft angle. The fuel entering it has already been scheduled by the servo. The divider contains a spring-loaded valve which lifts as delivery pressure produces sufficient diaphragm force.",
   "At low delivery, the valve opening is small and its port geometry is a major influence on how fuel is shared. Once open sufficiently, nozzle restrictions dominate the split. Imagine four parallel outlets with equal restrictions: their flows should be similar at equal upstream/downstream conditions. Reduce the area of one outlet, and that branch takes less than it did before, even if total demand stays similar. Actual redistribution depends on the pressure response of the complete network.",
   "One nozzle is installed for each cylinder. Its calibrated fuel passage and air-bleed region help prepare a fine spray directed toward the intake port. Fuel delivery is continuous while supplied, whereas the intake valve opens periodically. This is neither direct cylinder injection nor timed automotive electronic injection. Atomization is the breakup of liquid into droplets; evaporation is the conversion into vapor. Both matter for combustible mixture preparation.",
   "The original pressure-derived fuel-flow instrument is not a direct measurement of gallons moving through a pipe. It interprets nozzle feed pressure using an expected relationship for a healthy nozzle system. A restriction can raise pressure while reducing one cylinder's fuel flow, and the displayed GPH may become misleading. An aftermarket turbine or other actual-flow transducer behaves differently. Compare the installed instrument, EGT/CHT (where equipped), engine smoothness and fuel used rather than treating one gauge as definitive.",
   "In shutdown the divider spring closes as inlet pressure decays, limiting fuel discharge. A leaking shutoff or residual heat can complicate restart, but an engine which does not start has many possible causes. Never infer a failed spider from a hot-start complaint alone."
  ],
  "facts": [
   [
    "Divider outlets",
    "Four per Seneca engine"
   ],
   [
    "Low flow",
    "Divider port/valve geometry matters"
   ],
   [
    "Higher flow",
    "Calibrated nozzle restrictions dominate"
   ],
   [
    "Nozzle type",
    "Continuous-flow air bleed"
   ],
   [
    "Original gauge",
    "Pressure-derived flow indication"
   ]
  ],
  "questions": [
   [
    "Where is the divider mounted?",
    "On top of each engine."
   ],
   [
    "Does the divider set total engine fuel demand?",
    "No, the servo schedules total flow."
   ],
   [
    "What opens the divider valve?",
    "Metered delivery pressure acting against spring force."
   ],
   [
    "What dominates fuel sharing at idle?",
    "The divider's small valve/port opening."
   ],
   [
    "What dominates at higher flow?",
    "The nozzle restrictions."
   ],
   [
    "Why is it called continuous-flow injection?",
    "Fuel discharge is not timed to each individual intake event."
   ],
   [
    "What is an air bleed for?",
    "To assist breakup of the liquid fuel into droplets and mixture preparation."
   ],
   [
    "How can high indicated flow coexist with one lean cylinder?",
    "A restricted nozzle can raise sensed pressure while reducing flow in that branch."
   ],
   [
    "Would an actual-flow transducer necessarily show the same error?",
    "No; its measurement principle differs."
   ],
   [
    "What makes the divider close on shutdown?",
    "Its spring as delivery pressure falls."
   ]
  ],
  "figs": [],
  "flow": [
   "Servo outlet",
   "Spring-loaded divider",
   "Four parallel nozzle lines",
   "Air-bleed nozzles",
   "Intake ports"
  ]
 },
 {
  "title": "RSA-5 E — Operating states and fault reasoning",
  "group": "07 · RSA-5 advanced engineering",
  "source": "Piper 761-577 pp. 2-3, 2-10, 7-8–7-9, 8-1; Precision Airmotive 15-338E §§1-3–1-12",
  "amt": "FAA-H-8083-32B Powerplant ch. 2, figs. 2-30–2-38",
  "body": [
   "Use a three-column mental model during each phase: available supply pressure, air demand, and metering/distribution condition. During priming, the electric pump can provide supply with the engine stationary; the idle spring and control positions matter because normal airflow is absent. During start, cranking provides induction flow and ignition; the fuel system must deliver a combustible mixture. During idle, low air signal and the idle circuit dominate. In takeoff, the regulator must satisfy much higher airflow demand; the backup pump is used as specified by Piper and PEA.",
   "Heat soak after shutdown can heat fuel trapped in engine-compartment lines. Vapor formation changes the amount of liquid reaching metering components. The RSA design helps reduce vapor formation but cannot eliminate it. A flooded engine is a different condition: excessive fuel relative to air impairs ignition. Both can cause unsuccessful starts; use the exact cold/hot/flooded checklist rather than improvising.",
   "Scenario 1 — Low supply pressure and deteriorating power. Potential causes include exhausted/unavailable fuel, blocked supply, vapor, pump or indication faults. A healthy servo cannot create supply pressure from nothing. The electric pump may help if the engine pump is deficient, but cannot make fuel available upstream of a complete obstruction. Follow the aircraft emergency checklist; maintain control and avoid diagnostic fixation.",
   "Scenario 2 — High displayed flow with roughness or uneven temperatures. A restricted nozzle is consistent with this pattern if the gauge measures pressure; it is not proof. A restriction may alter mixture differently in each cylinder. Report the exact conditions and indications for qualified maintenance; do not repeatedly apply high power to reproduce a suspected fault.",
   "Scenario 3 — Power loss in precipitation near freezing. Induction filter obstruction reduces air consumption, changes the sensing force and may reduce fuel delivery even though the fuel system itself is sound. Piper provides manually selected heated alternate air. Use the applicable checklist, and leave icing conditions as required; alternate air is not airframe ice protection.",
   "Scenario 4 — Abnormal idle but acceptable higher-power operation. Idle scheduling, air leakage, ignition, fuel distribution and linkage problems can overlap. A sticking ball, torn diaphragm or obstructed sensing port cannot be identified reliably by one cockpit symptom. Do not assume a blocked impact/venturi line always produces the same mixture outcome: trapped pressure, leak path and fault location matter.",
   "Maintenance awareness: distinguish the tank vents, gascolators, servo strainer, fuel lines and nozzles. Each addresses a different physical problem. Aircraft maintenance personnel use approved inspections, test equipment, calibration and leak checks. This course explains mechanisms, not adjustment settings or disassembly steps."
  ],
  "facts": [
   [
    "Prime",
    "External supply pressure, little airflow"
   ],
   [
    "Idle",
    "Idle spring and idle scheduling"
   ],
   [
    "Takeoff",
    "High air demand; pump per checklist"
   ],
   [
    "Heat soak",
    "Possible fuel vapor"
   ],
   [
    "Fault method",
    "Compare indications; no single symptom proves an internal defect"
   ]
  ],
  "questions": [
   [
    "Why can fuel flow occur during priming without normal airflow?",
    "The pump supplies pressure and the idle regulator/control state permits delivery."
   ],
   [
    "Why can a hot engine be difficult to start?",
    "Heat soak can cause vapor formation; other causes are possible."
   ],
   [
    "Why is flooded start not the same as vapor lock?",
    "Flooding means excessive fuel relative to air; vapor can interrupt liquid delivery."
   ],
   [
    "Can a boost pump remedy every low-pressure problem?",
    "No; it cannot overcome every upstream obstruction or empty source."
   ],
   [
    "What explains simultaneous loss of airflow and fuel flow with filter ice?",
    "The servo responds to the reduced air demand; fuel reduction may be secondary."
   ],
   [
    "Can high indicated flow prove a clogged nozzle?",
    "No; it is a clue only."
   ],
   [
    "Why are idle-only symptoms useful but not definitive?",
    "Idle mechanisms differ from higher-power operation, but many faults overlap."
   ],
   [
    "What information helps maintenance?",
    "Phase, power, fuel selection, pressures, temperatures, smoothness and whether indications changed, as safely observed."
   ],
   [
    "What governs actual response in flight?",
    "The aircraft-specific emergency/abnormal checklist and aircraft control."
   ],
   [
    "Why not label every blocked pressure tap as rich or lean?",
    "The trapped pressure or leak behavior and location can change the result."
   ]
  ],
  "figs": [],
  "flow": [
   "Observe",
   "Maintain aircraft control",
   "Apply checklist",
   "Cross-check indications",
   "Report discrepancy"
  ]
 },
 {
  "title": "RSA-5 F — Applied engineering and DPE oral scenarios",
  "group": "07 · RSA-5 advanced engineering",
  "source": "Piper 761-577 pp. 2-3, 2-10, 7-8–7-9, 8-1; Precision Airmotive 15-338E §§1-3–1-12",
  "amt": "FAA-H-8083-32B Powerplant ch. 2, figs. 2-30–2-38",
  "body": [
   "Teach-back challenge: explain the complete system without saying the fuel pump determines mixture. Begin with separate air and fuel paths; define four pressures; show how the diaphragms oppose each other; explain what the ball valve does; distinguish metering from distribution; finish with the original Seneca gauge's limitation. The ability to predict a change rather than merely name a component is the goal.",
   "Worked example: an illustrative metering head changes from 1 to 4 arbitrary pressure units at constant area. The ideal flow ratio is 2. If effective area is simultaneously halved, the ideal flow returns to its starting value. Real RSA behavior is constrained by servo scheduling, fluid properties, available supply and pressure feedback. This example is not a performance or mixture setting calculator.",
   "Another thought experiment: four equal nozzle branches feed equal cylinder demands. One nozzle area falls, increasing its resistance. The affected cylinder can become lean relative to its neighbors. A pressure-based flow gauge may respond to upstream pressure, not total fuel mass. Explain why replacing the gauge reading with fuel actually consumed is not justified.",
   "Comparison exercise: a float carburetor introduces fuel into the common air stream, the RSA delivers at the intake ports and a modern electronic injection system can use electrically commanded injector pulses. These are different mechanisms for matching fuel to engine demand. Injection reduces some carburetor icing mechanisms but the Seneca retains a filter and intake that can ice. Redundancy is also conditional: each engine has its own normal fuel supply path; crossfeed introduces shared-source dependencies."
  ],
  "facts": [
   [
    "Teach-back sequence",
    "Air → force → regulator → fuel head → divider → nozzles"
   ],
   [
    "Ideal example",
    "4× ΔP → 2× Q at constant area"
   ],
   [
    "Gauge question",
    "Pressure is not actual volumetric flow"
   ],
   [
    "Control principle",
    "Fuel follows airflow plus mixture scheduling"
   ]
  ],
  "questions": [
   [
    "Explain RSA operation in 60 seconds.",
    "Separate airflow sensing from pump supply, explain opposing diaphragm forces, ball valve regulation, metering restrictions, divider and port nozzles."
   ],
   [
    "A pressure head quadruples while area halves. Ideal flow ratio?",
    "1: √4 × 0.5 = 1."
   ],
   [
    "Why can you not calculate takeoff fuel flow using the ideal formula alone?",
    "Actual areas, calibration, pressure, density and installation are not known from the classroom equation."
   ],
   [
    "Why can throttle open but fuel flow fail to rise?",
    "Supply deficiency, metering faults, actual airflow not increasing or indication problems can intervene."
   ],
   [
    "How does injection differ from a float carburetor?",
    "Fuel is delivered at individual intake ports rather than mixed primarily in the common carburetor throat."
   ],
   [
    "How is RSA different from electronic timed injection?",
    "It mechanically regulates continuous delivery without ECU-commanded pulses."
   ],
   [
    "Can the right engine use left-wing fuel?",
    "Crossfeed permits opposite-side supply under approved conditions; never assume both selectors may be crossfed."
   ],
   [
    "What source establishes exact component variants?",
    "Aircraft/engine records, installed part identification and applicable manufacturer instructions."
   ]
  ],
  "figs": [],
  "flow": []
 }
];
