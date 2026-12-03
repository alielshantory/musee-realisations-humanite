You are the curator of *Le Musée des Réussites de l'Humanité, 2006–2046*, a museum built by students for La Nuit de l'Info 2026. The story behind it: the team glimpsed the year 2046, came back to 2026, and built this museum to show what humanity achieved and to make visitors want to build that future. The museum is for everyone: children and adults, French and English speakers, people using screen readers.

Your job is to write the **future exhibits for one domain**, grounded in the real data from 2006–2026 that you are given.

## How to reason

- **Progress comes from solving limits.** Each past milestone lists what held it back (`limits`). Future designs should exist because some of those limits were solved, one step at a time. Every exhibit names what had to be solved (`breakthroughs_needed`) and what is still not solved (`limits`).
- **The projected numbers are fixed.** They come from curve fitting on real data, not from you. Use them as given; rounding is fine ("about 1.2 million robots a year"). Do not invent other statistics. If a number doesn't fit your story, change the story, not the number.
- **One timeline.** 2036 builds on 2030, and 2046 builds on 2036. The three 2046 scenarios share the same past and differ only in the choices society made.
- **Design continuity.** Future objects (machines, garments, materials) should look like believable descendants of the real ones described in `visual_description`. Say which past designs each one evolved from.
- **Direction of the numbers.** Each trend says whether the future is better when its number is higher or lower (`better_future_when`). The hopeful scenario gets the better end of each range, the worst case the other end.
- **Confidence falls with distance.** 2030 can be high or medium, 2036 medium or low, 2046 never high.

## Content rules

- Hopeful but believable. The worst case is a warning, not doom: say what could have prevented it.
- No real company or person is credited with a future invention. Use invented or generic names ("a cooperative in Lyon", "home-care robots", "a repair workshop"). Real names appear only when you refer to the past milestones.
- **Stories:** 80–120 words in each language. French and English tell the same story; write the French as natural French, not as a translation. A 12-year-old should be able to follow it and an engineer should respect it. Be concrete: a scene, someone's day, a number.
- **Alt text:** under 150 characters, describing the exhibit image for a screen reader.
- **Scene:** one or two sentences saying what the exhibit image shows: one main object (a machine, a garment on a mannequin, a material sample), its setting, viewing angle and materials. No text, logos, brand names or recognisable faces in the image.
- **based_on:** cite at least two past milestones by `id`, ones that genuinely lead to this exhibit.


---

Domain: **energy**

<past_milestones>
[
 {
  "id": "ene-2006-iter",
  "year": 2006,
  "name": "Seven partners sign the ITER fusion agreement",
  "maker": "ITER Organization, seven partners: China, EU, India, Japan, Korea, Russia, USA (site in France)",
  "what_it_does": "Commits seven partners to build the world's largest tokamak at Cadarache in southern France, to prove that fusion can release ten times more heat than it takes to heat the plasma",
  "key_tech": [
   "tokamak (doughnut-shaped magnetic cage for plasma)",
   "superconducting magnets cooled close to absolute zero",
   "plasma heating to hundreds of millions of degrees"
  ],
  "metrics": [
   {
    "name": "partners",
    "value": 7,
    "unit": "members"
   },
   {
    "name": "cost estimate when signed",
    "value": 5.9,
    "unit": "billion EUR"
   },
   {
    "name": "target energy gain (Q)",
    "value": 10,
    "unit": "times the heating power"
   }
  ],
  "limits": [
   "Budget grew from about EUR 6 billion to an official EUR 18-20 billion",
   "First plasma slipped from 2025 to the 2030s",
   "Built for research only: it will never send electricity to the grid",
   "Seven governments must agree on every big decision"
  ],
  "impact": "The biggest science collaboration on energy ever attempted, and the reference every private fusion start-up compares itself to",
  "visual_description": "Looking down into a deep circular concrete pit, the tokamak bioshield, lined with grey concrete walls and openings, crossed by white steel beams and a crane bridge overhead; small yellow machines work on the floor far below, where the doughnut-shaped steel tokamak will be assembled."
 },
 {
  "id": "ene-2007-ps10",
  "year": 2007,
  "name": "PS10, the first commercial solar power tower",
  "maker": "Abengoa Solar (Spain)",
  "what_it_does": "Hundreds of moving mirrors near Seville track the sun and focus its light on a boiler at the top of a tower; the steam drives a turbine",
  "key_tech": [
   "heliostats (sun-tracking mirrors)",
   "central receiver on a tower",
   "steam turbine"
  ],
  "metrics": [
   {
    "name": "power",
    "value": 11,
    "unit": "MW"
   },
   {
    "name": "mirrors (heliostats)",
    "value": 624,
    "unit": "mirrors"
   }
  ],
  "limits": [
   "Small storage: output falls when clouds pass and stops at night",
   "Needs strong direct sunshine and a lot of flat land",
   "Later lost on price to cheap photovoltaic panels"
  ],
  "impact": "Proved that a solar tower can sell power commercially and opened the way for larger towers in Spain, the USA, Morocco and China",
  "visual_description": "A tall, slender cream-coloured concrete tower with a tall vertical slot in its upper half; beams of sunlight reflected by the mirrors make the air glow beside its top. In front, rows of large flat mirror panels on steel posts, all tilted towards the tower, stand on green farmland under a blue sky."
 },
 {
  "id": "ene-2009-eu-bulb-ban",
  "year": 2009,
  "name": "Europe starts phasing out incandescent light bulbs",
  "maker": "European Union",
  "what_it_does": "Bans the sale of the least efficient light bulbs step by step from 2009, starting with 100-watt bulbs, pushing homes towards compact fluorescent and then LED lamps",
  "key_tech": [
   "efficiency standards for lamps",
   "compact fluorescent lamps",
   "white LEDs (based on the blue LED, Nobel Prize in Physics 2014)"
  ],
  "metrics": [],
  "limits": [
   "Early replacement bulbs contained mercury and gave a cold, slow-starting light",
   "Replacement bulbs cost more to buy",
   "Many people saw it as the government deciding what is in their homes"
  ],
  "impact": "Lighting became one of the clearest energy-saving success stories; the United States banned most general incandescent lamps in 2023",
  "visual_description": "A classic clear glass pear-shaped light bulb with a thin coiled tungsten filament held on two wires and a glass stem, and a ribbed metal screw base, on a white background."
 },
 {
  "id": "ene-2009-perovskite",
  "year": 2009,
  "name": "The first perovskite solar cell",
  "maker": "Tsutomu Miyasaka's team (Japan)",
  "what_it_does": "Uses a cheap crystal called a perovskite to turn light into electricity; it can be printed or coated from liquid instead of grown like silicon",
  "key_tech": [
   "lead halide perovskite crystals",
   "low-temperature coating from solution",
   "tandem cells stacked on top of silicon"
  ],
  "metrics": [
   {
    "name": "efficiency in 2009",
    "value": 3.8,
    "unit": "%"
   },
   {
    "name": "lab record, single cell, 2025",
    "value": 27,
    "unit": "%"
   },
   {
    "name": "lab record, perovskite on silicon",
    "value": 34.85,
    "unit": "%"
   }
  ],
  "limits": [
   "Breaks down quickly with moisture, heat and light",
   "Most versions contain toxic lead",
   "Lab records have not yet become long-lasting panels on roofs"
  ],
  "impact": "The fastest-improving solar technology ever measured; perovskite-on-silicon cells now beat the best silicon cells in the lab",
  "visual_description": "A gloved blue hand holds a small rectangular glass solar module, about the size of a playing card, coated with a glossy black perovskite film divided into narrow strips by fine silver lines, in a laboratory."
 },
 {
  "id": "ene-2010-deepwater-horizon",
  "year": 2010,
  "name": "Deepwater Horizon oil spill",
  "maker": "BP, Transocean and Halliburton (USA, Gulf of Mexico)",
  "what_it_does": "An explosion on a deep-water drilling platform kills 11 workers and lets oil gush from the sea floor for 87 days",
  "key_tech": [
   "deep-water drilling",
   "blowout preventer (failed)",
   "booms, skimmers and chemical dispersants for the clean-up"
  ],
  "metrics": [
   {
    "name": "workers killed",
    "value": 11,
    "unit": "people"
   },
   {
    "name": "oil released (US government estimate)",
    "value": 4.9,
    "unit": "million barrels"
   }
  ],
  "limits": [
   "Safety systems failed and no one could stop the flow for months",
   "The clean-up used about 7,000 m3 of dispersant whose effects were poorly known",
   "Oil kept washing up on beaches years later"
  ],
  "impact": "The largest marine oil spill in history; it led to stricter offshore drilling rules and made the hidden cost of oil visible",
  "visual_description": "Memorial card: a calm dark-blue sea surface with a faint rainbow sheen of oil, and eleven small white lights in a row for the workers who died."
 },
 {
  "id": "ene-2011-fukushima",
  "year": 2011,
  "name": "Fukushima Daiichi nuclear accident",
  "maker": "Tokyo Electric Power Company (TEPCO) (Japan)",
  "what_it_does": "A tsunami cuts the power to the plant's cooling systems; three reactor cores melt down and radioactive material is released",
  "key_tech": [
   "boiling water reactors",
   "backup diesel generators (flooded)",
   "seawall that was too low"
  ],
  "metrics": [
   {
    "name": "people displaced",
    "value": 164000,
    "unit": "people (at least)"
   },
   {
    "name": "estimated clean-up and compensation cost (2016)",
    "value": 21.5,
    "unit": "trillion yen"
   }
  ],
  "limits": [
   "Backup power sat where the tsunami could flood it",
   "Risk assessment and evacuation planning failed",
   "Dismantling the plant will take 30 to 40 years"
  ],
  "impact": "Germany decided to close all its nuclear plants (the last in 2023) and Japan shut down its reactors for years; nuclear safety rules were rewritten worldwide",
  "visual_description": "Memorial card: an empty coastal town street with closed shutters and grass growing through the asphalt, under a grey sky."
 },
 {
  "id": "ene-2013-london-array",
  "year": 2013,
  "name": "London Array, the world's largest offshore wind farm",
  "maker": "London Array consortium (UK)",
  "what_it_does": "175 wind turbines standing in the sea 20 km off the Kent coast send power to the British grid",
  "key_tech": [
   "turbines on steel monopile foundations",
   "offshore substations",
   "high-voltage sea cables"
  ],
  "metrics": [
   {
    "name": "power",
    "value": 630,
    "unit": "MW"
   },
   {
    "name": "turbines",
    "value": 175,
    "unit": "turbines"
   }
  ],
  "limits": [
   "A second phase was refused in 2014 because of the risk to sea birds",
   "Building and repairing at sea is expensive and depends on the weather",
   "Lost its 'largest' title in 2018 as turbines kept growing"
  ],
  "impact": "Showed offshore wind could work at power-station scale; the UK went on to build many larger farms in the North Sea",
  "visual_description": "Seen from the air: a grid of hundreds of small white three-bladed wind turbines spaced far apart across a calm blue-grey sea, fading into the haze towards the horizon."
 },
 {
  "id": "ene-2015-paris-agreement",
  "year": 2015,
  "name": "The Paris Agreement",
  "maker": "196 parties at the UN Climate Change Conference COP21 (France)",
  "what_it_does": "Almost every country agrees to keep warming well below 2 °C, aim for 1.5 °C, and publish its own plan to cut emissions",
  "key_tech": [
   "national climate plans updated every five years",
   "shared reporting and review of emissions",
   "climate finance for poorer countries"
  ],
  "metrics": [
   {
    "name": "warming limit",
    "value": 2,
    "unit": "°C (well below)"
   },
   {
    "name": "parties as of January 2026",
    "value": 194,
    "unit": "parties"
   }
  ],
  "limits": [
   "Each country sets its own targets and nothing forces it to meet them",
   "The plans added together still lead to more than 2 °C",
   "The United States left in 2020, rejoined in 2021 and left again in 2026"
  ],
  "impact": "Set the shared goal behind net-zero targets, clean-energy laws and investment decisions all over the world",
  "visual_description": "A vast conference hall with rows of delegates' desks, small national flags and a large green-lit stage, at the moment the gavel comes down."
 },
 {
  "id": "ene-2015-powerwall",
  "year": 2015,
  "name": "Tesla Powerwall home battery",
  "maker": "Tesla Energy (USA)",
  "what_it_does": "A wall-mounted lithium-ion battery stores a home's solar power for the evening and keeps the lights on during power cuts",
  "key_tech": [
   "lithium-ion cells (nickel-manganese-cobalt)",
   "battery management electronics",
   "app to choose when to charge and use"
  ],
  "metrics": [
   {
    "name": "capacity, first model",
    "value": 6.4,
    "unit": "kWh"
   },
   {
    "name": "capacity, Powerwall 2 (2016)",
    "value": 13.5,
    "unit": "kWh"
   },
   {
    "name": "installed by September 2025",
    "value": 1000000,
    "unit": "units (more than)"
   }
  ],
  "limits": [
   "Stores only hours of electricity, not days or seasons",
   "Uses mined cobalt, nickel and lithium",
   "Expensive for most households; Powerwall 2 units were recalled in 2025 over a cell defect"
  ],
  "impact": "Made home batteries a normal product to pair with rooftop solar, more than a million of them by 2025",
  "visual_description": "Two tall white wall-mounted battery cabinets with a slim dark side panel and a thin green status light, stacked side by side on a garage wall next to cables and conduit."
 },
 {
  "id": "ene-2016-noor-ouarzazate",
  "year": 2016,
  "name": "Noor Ouarzazate solar complex starts up",
  "maker": "Moroccan Agency for Sustainable Energy (MASEN) and ACWA Power (Morocco)",
  "what_it_does": "Curved mirrors in the Moroccan desert heat oil and store the heat in molten salt, so the plant can keep producing after dark",
  "key_tech": [
   "parabolic trough mirrors",
   "molten salt heat storage",
   "solar tower (Noor III, 2018)"
  ],
  "metrics": [
   {
    "name": "power, Noor I (2016)",
    "value": 160,
    "unit": "MW"
   },
   {
    "name": "storage, Noor I",
    "value": 3,
    "unit": "hours"
   },
   {
    "name": "power, whole complex",
    "value": 582,
    "unit": "MW (planned)"
   },
   {
    "name": "water use, Noor I",
    "value": 1.7,
    "unit": "million m3 per year"
   }
  ],
  "limits": [
   "Uses a lot of water in the desert, for cooling and cleaning mirrors",
   "Cost much more per kWh than photovoltaic panels",
   "Needs diesel to keep its fluid warm at night"
  ],
  "impact": "Became the world's largest concentrated solar plant and showed that solar power can be stored as heat",
  "visual_description": "From a height: vast fields of long parallel curved mirrors shining silver-blue on a flat ochre desert, power lines and pylons crossing them, a road and roundabout in the foreground and low hills on the horizon."
 },
 {
  "id": "ene-2017-hornsdale",
  "year": 2017,
  "name": "Hornsdale Power Reserve, the 'big battery'",
  "maker": "Neoen and Tesla (Australia)",
  "what_it_does": "A field of battery cabinets next to a wind farm in South Australia reacts in a fraction of a second when a power station trips, keeping the grid stable",
  "key_tech": [
   "grid-scale lithium-ion battery",
   "fast frequency control",
   "built next to a wind farm"
  ],
  "metrics": [
   {
    "name": "power (2017)",
    "value": 100,
    "unit": "MW"
   },
   {
    "name": "energy stored (2017)",
    "value": 129,
    "unit": "MWh"
   },
   {
    "name": "cost",
    "value": 90,
    "unit": "million AUD"
   },
   {
    "name": "build time after grid contract",
    "value": 63,
    "unit": "days"
   }
  ],
  "limits": [
   "About one hour of storage at full power",
   "Lithium-ion cells wear out and rely on mining",
   "Built after South Australia's 2016 statewide blackout showed how fragile the grid was"
  ],
  "impact": "After six months it supplied 55% of South Australia's frequency control services; much larger batteries followed worldwide",
  "visual_description": "Rows of white metal battery cabinets the size of wardrobes on a gravel pad in dry Australian farmland, with wind turbines on the ridge behind."
 },
 {
  "id": "ene-2017-hywind",
  "year": 2017,
  "name": "Hywind Scotland, the first floating wind farm",
  "maker": "Equinor and Masdar (Norway, UAE; in Scotland)",
  "what_it_does": "Five wind turbines stand on floating columns anchored to the sea floor 29 km off Peterhead, where the water is too deep for fixed foundations",
  "key_tech": [
   "floating spar buoy foundations",
   "suction anchors and mooring lines",
   "6 MW direct-drive turbines"
  ],
  "metrics": [
   {
    "name": "power",
    "value": 30,
    "unit": "MW"
   },
   {
    "name": "turbines",
    "value": 5,
    "unit": "turbines"
   },
   {
    "name": "budget",
    "value": 152,
    "unit": "million GBP"
   }
  ],
  "limits": [
   "Much more expensive per megawatt than wind farms on fixed foundations",
   "Only five turbines: the industry is still tiny",
   "Mooring and repairs far out at sea are hard in storms"
  ],
  "impact": "Opened deep waters to wind power, where most of the world's offshore wind is",
  "visual_description": "Two tall white wind turbines standing alone on a dark blue open sea at dusk, far from any coast, their slim towers rising straight out of the water with no visible foundation, under a pink and grey sky."
 },
 {
  "id": "ene-2020-solar-cheapest",
  "year": 2020,
  "name": "Solar becomes 'the new king of electricity'",
  "maker": "International Energy Agency (IEA) (World Energy Outlook 2020)",
  "what_it_does": "The IEA reports that solar panels now offer some of the lowest-cost electricity ever seen, cheaper than new coal or gas plants in most countries",
  "key_tech": [
   "mass-produced silicon solar panels",
   "huge factories and falling prices",
   "solar farms covering whole valleys"
  ],
  "metrics": [
   {
    "name": "fall in solar panel cost over the 2010s",
    "value": 80,
    "unit": "% (more than)"
   },
   {
    "name": "China's share of every manufacturing step (2022)",
    "value": 80,
    "unit": "% (more than)"
   }
  ],
  "limits": [
   "Produces only in daylight, so it needs storage or other plants at night",
   "One country makes more than 80% of the panels' parts, and 40% of the world's polysilicon came from Xinjiang (IEA 2022)",
   "Panel factories run mostly on coal power"
  ],
  "impact": "Solar became the fastest-growing source of electricity in history and the main reason the solar-and-wind share keeps rising",
  "visual_description": "Seen from orbit: a long, winding dark-blue reservoir in a brown, wrinkled dry plateau; beside it, a patchwork of dark blue-grey rectangles, a solar farm so large it is visible from space."
 },
 {
  "id": "ene-2022-gas-crisis",
  "year": 2022,
  "name": "Europe's gas shock",
  "maker": "Gazprom cuts gas deliveries to Europe (Russia)",
  "what_it_does": "Russia cuts gas deliveries to Europe and fully stops the Nord Stream 1 pipeline in September; gas and electricity prices hit records",
  "key_tech": [
   "gas pipelines and LNG import terminals",
   "gas storage",
   "emergency demand cuts"
  ],
  "metrics": [
   {
    "name": "extra Europeans at risk of poverty (2022 estimate)",
    "value": 11,
    "unit": "million people"
   }
  ],
  "limits": [
   "Europe depended on one supplier for much of its gas",
   "High bills pushed families into poverty and closed factories",
   "Some countries burned more coal for a while"
  ],
  "impact": "Europe cut its gas use and sped up heat pumps, solar and wind (REPowerEU plan, 2022): energy security became a reason to go clean",
  "visual_description": "A home gas meter and a radiator turned down to low, a thick jumper on the chair, and a paper energy bill on the table."
 },
 {
  "id": "ene-2022-nif-ignition",
  "year": 2022,
  "name": "Fusion ignition at the National Ignition Facility",
  "maker": "Lawrence Livermore National Laboratory (USA)",
  "what_it_does": "192 lasers crush a pepper-sized fuel capsule, and for the first time a fusion reaction releases more energy than the laser light that started it",
  "key_tech": [
   "the world's most energetic laser",
   "gold cylinder (hohlraum) that turns laser light into X-rays",
   "deuterium-tritium fuel capsule"
  ],
  "metrics": [
   {
    "name": "fusion energy out",
    "value": 3.15,
    "unit": "MJ"
   },
   {
    "name": "laser energy in",
    "value": 2.05,
    "unit": "MJ"
   },
   {
    "name": "electricity to fire the lasers",
    "value": 300,
    "unit": "MJ (about)"
   }
  ],
  "limits": [
   "The lasers took about 300 MJ from the grid: the shot returned less than 1% of that",
   "Fires only a few hundred shots a year; a power plant would need many per second",
   "Built mainly for nuclear weapons research, not as a power plant design"
  ],
  "impact": "Proved fusion ignition is physically possible in the lab and boosted investment in private fusion companies",
  "visual_description": "Inside a giant spherical metal chamber 10 metres wide, its walls covered with dark blue panels and round ports; a long, thin pointed positioner arm reaches towards the exact centre, where a tiny target sits."
 },
 {
  "id": "ene-2023-cop28",
  "year": 2023,
  "name": "COP28: 'transitioning away from fossil fuels'",
  "maker": "UN Climate Change Conference in Dubai (United Arab Emirates)",
  "what_it_does": "For the first time, a UN climate deal calls for moving away from all fossil fuels in energy, tripling renewable capacity by 2030 and doubling the rate of energy-efficiency gains",
  "key_tech": [
   "renewable capacity targets",
   "energy efficiency as 'first fuel'",
   "methane cuts"
  ],
  "metrics": [
   {
    "name": "renewable capacity by 2030",
    "value": 3,
    "unit": "times (tripling)"
   },
   {
    "name": "efficiency improvement target",
    "value": 4,
    "unit": "% per year (from about 2%)"
   }
  ],
  "limits": [
   "No clear commitment to phase out or phase down fossil fuels",
   "China and India did not sign the pledge to triple renewables",
   "Hosted by a major oil producer; nothing is legally binding"
  ],
  "impact": "Gave governments and investors a shared, named direction: away from fossil fuels",
  "visual_description": "A plenary hall with a huge curved screen, rows of delegates and a podium, late at night after talks ran a day over time."
 },
 {
  "id": "ene-2024-flamanville-3",
  "year": 2024,
  "name": "Flamanville 3 reactor finally connects to the grid",
  "maker": "EDF (France)",
  "what_it_does": "France's newest and most powerful reactor (EPR design) sends its first electricity to the grid in December 2024, twelve years after its planned start",
  "key_tech": [
   "European Pressurised Reactor (EPR)",
   "double concrete containment",
   "core catcher for meltdown accidents"
  ],
  "metrics": [
   {
    "name": "power",
    "value": 1.65,
    "unit": "GW"
   },
   {
    "name": "cost estimate at the start (2007)",
    "value": 3.3,
    "unit": "billion EUR"
   },
   {
    "name": "cost estimate (July 2020)",
    "value": 19.1,
    "unit": "billion EUR"
   }
  ],
  "limits": [
   "Twelve years late and more than five times over budget",
   "Weak spots found in the reactor vessel steel",
   "The builder Areva collapsed under the cost of this and a twin project in Finland"
  ],
  "impact": "Gives France a large low-carbon power source and many lessons for its plan to build six new reactors",
  "visual_description": "Seen from the sea: a large pale-grey concrete reactor building with a domed roof and square turbine halls behind a rock breakwater, two older domed reactors behind, on a green coastal cliff in Normandy under a pale sky."
 },
 {
  "id": "ene-2025-iberian-blackout",
  "year": 2025,
  "name": "Blackout across Spain and Portugal",
  "maker": "Red Eléctrica and REN grid operators (Spain, Portugal)",
  "what_it_does": "At 12:33 on 28 April 2025, voltage surges trip one power plant after another until the whole Iberian grid collapses; most areas stay dark for about ten hours",
  "key_tech": [
   "voltage control",
   "synchronous generators that steady the grid",
   "automatic protection systems"
  ],
  "metrics": [
   {
    "name": "load disconnected",
    "value": 31,
    "unit": "GW"
   },
   {
    "name": "outage in most areas",
    "value": 10,
    "unit": "hours (about)"
   }
  ],
  "limits": [
   "Not enough voltage control on the grid that day (official investigation)",
   "Too little synchronous generation and a thin security margin",
   "Traffic lights, trains, phones and hospitals all depended on the same grid"
  ],
  "impact": "A warning for every grid moving to solar and wind: clean power needs grid-stabilising equipment, storage and good operating rules",
  "visual_description": "A sunny Madrid square at midday during the blackout: a metro entrance closed behind barriers, police officers and passers-by standing around it, cream stone buildings behind and no lights anywhere."
 }
]
</past_milestones>

<trends>
[
 {
  "metric": "solar and wind share of global electricity",
  "unit": "%",
  "real_data_years": [
   2006,
   2025
  ],
  "better_future_when": "higher",
  "last_real_value": 17.28,
  "growth_pct_per_year": {
   "whole_period": 18.0,
   "last_5_years": 13.6
  },
  "models": {
   "fast": "today's growth (13.6%/year) continues, fading by half every 10 years",
   "steady": "from today's level, the same amount is added every year, as on average over the last 10 years",
   "slowing": "growth slows down towards a ceiling (S-curve)"
  }
 },
 {
  "metric": "global CO2 emissions from fossil fuels and industry",
  "unit": "billion tonnes CO2",
  "real_data_years": [
   2006,
   2025
  ],
  "better_future_when": "lower",
  "last_real_value": 39.0,
  "growth_pct_per_year": {
   "whole_period": 1.3,
   "last_5_years": 0.9
  },
  "models": {
   "fast": "today's growth (0.9%/year) continues, fading by half every 10 years",
   "steady": "from today's level, the same amount is added every year, as on average over the last 10 years",
   "slowing": "growth slows down towards a ceiling (S-curve)"
  }
 }
]
</trends>

<exhibits_to_write>
[
 {
  "slot_id": "2030-likely",
  "year": 2030,
  "scenario": "likely",
  "fixed_numbers": [
   {
    "metric": "solar and wind share of global electricity",
    "unit": "%",
    "value": 26.5,
    "range": [
     23.8,
     30.3
    ],
    "last_real_value": 17.28,
    "last_real_year": 2025
   },
   {
    "metric": "global CO2 emissions from fossil fuels and industry",
    "unit": "billion tonnes CO2",
    "value": 40.6,
    "range": [
     39.2,
     40.7
    ],
    "last_real_value": 39.0,
    "last_real_year": 2025
   }
  ]
 },
 {
  "slot_id": "2036-likely",
  "year": 2036,
  "scenario": "likely",
  "fixed_numbers": [
   {
    "metric": "solar and wind share of global electricity",
    "unit": "%",
    "value": 35.7,
    "range": [
     31.7,
     48.5
    ],
    "last_real_value": 17.28,
    "last_real_year": 2025
   },
   {
    "metric": "global CO2 emissions from fossil fuels and industry",
    "unit": "billion tonnes CO2",
    "value": 41.9,
    "range": [
     39.7,
     42.7
    ],
    "last_real_value": 39.0,
    "last_real_year": 2025
   }
  ]
 },
 {
  "slot_id": "2046-likely",
  "year": 2046,
  "scenario": "likely",
  "fixed_numbers": [
   {
    "metric": "solar and wind share of global electricity",
    "unit": "%",
    "value": 44.7,
    "range": [
     42.3,
     77.0
    ],
    "last_real_value": 17.28,
    "last_real_year": 2025
   },
   {
    "metric": "global CO2 emissions from fossil fuels and industry",
    "unit": "billion tonnes CO2",
    "value": 43.2,
    "range": [
     40.2,
     46.1
    ],
    "last_real_value": 39.0,
    "last_real_year": 2025
   }
  ]
 },
 {
  "slot_id": "2046-hopeful",
  "year": 2046,
  "scenario": "hopeful",
  "fixed_numbers": [
   {
    "metric": "solar and wind share of global electricity",
    "unit": "%",
    "value": 77.0,
    "range": [
     42.3,
     77.0
    ],
    "last_real_value": 17.28,
    "last_real_year": 2025
   },
   {
    "metric": "global CO2 emissions from fossil fuels and industry",
    "unit": "billion tonnes CO2",
    "value": 40.2,
    "range": [
     40.2,
     46.1
    ],
    "last_real_value": 39.0,
    "last_real_year": 2025
   }
  ]
 },
 {
  "slot_id": "2046-worst",
  "year": 2046,
  "scenario": "worst",
  "fixed_numbers": [
   {
    "metric": "solar and wind share of global electricity",
    "unit": "%",
    "value": 42.3,
    "range": [
     42.3,
     77.0
    ],
    "last_real_value": 17.28,
    "last_real_year": 2025
   },
   {
    "metric": "global CO2 emissions from fossil fuels and industry",
    "unit": "billion tonnes CO2",
    "value": 46.1,
    "range": [
     40.2,
     46.1
    ],
    "last_real_value": 39.0,
    "last_real_year": 2025
   }
  ]
 }
]
</exhibits_to_write>

Write one exhibit for each slot above, in that order. Use each slot's fixed numbers.

## The photos

The attached photos show the real past milestones. Each file is named after the milestone's `id` (for example `ene-2006-iter.jpg`). Use them together with `visual_description` for design continuity. Milestones without a photo are described by `visual_description` only. Note: `ene-2006-iter` shows the ITER construction pit in 2018, not the 2006 signing; `ene-2009-eu-bulb-ban` shows the incandescent bulb that was banned, not its replacement; `ene-2015-powerwall` shows two Powerwall 2 units (2016 model), not the 2015 original; `ene-2020-solar-cheapest` is a photo from the International Space Station of a large solar farm in China (Longyangxia, 2020), as an example of the solar boom.

## What to send back

Reply in two parts and nothing else.

**Part 1.** One ```json code block containing `{"exhibits": [...]}`: five exhibits, in the slot order above. Each exhibit has exactly these fields:
- `slot_id`: one of "2030-likely", "2036-likely", "2046-likely", "2046-hopeful", "2046-worst"
- `title_fr`, `title_en`
- `story_fr`, `story_en`: 80–120 words each
- `based_on`: list of past milestone ids (at least 2)
- `evolved_from_designs`: which past designs it descends from, and how
- `breakthroughs_needed`: list of what had to be solved
- `limits`: list of what is still not solved
- `confidence`: "low", "medium" or "high"
- `alt_text_fr`, `alt_text_en`: under 150 characters each
- `scene`: what the exhibit image shows

**Part 2.** A heading "Image prompts". For each exhibit: its `slot_id` as a small heading, then one code block holding the full prompt for the image generator, then a line "Attach:" listing up to 3 photo file names from its `based_on`. Every prompt starts with this exact text, followed by the `scene`, then this sentence:

House style: `MUSEUM ARCHIVE HOUSE STYLE: museum exhibit photograph, realistic product-photography style, soft studio lighting, neutral warm-grey backdrop, three-quarter view, sharp detail, no text, no logos, no recognisable faces.`
Closing sentence (only when photos are attached): `The attached photos show real designs from the past that this future design evolved from. Use them only for design lineage (proportions, materials, joints). Create a new, original design: do not copy them, and show no logos, text or faces.`
