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

Domain: **robotics**

<past_milestones>
[
 {
  "id": "rob-2006-nao",
  "year": 2006,
  "name": "Nao",
  "maker": "Aldebaran Robotics (France), later SoftBank Robotics",
  "what_it_does": "Small programmable humanoid used in universities, schools and the RoboCup robot football league",
  "key_tech": [
   "25 motorised joints",
   "cameras and microphones",
   "speech recognition",
   "programmable by students"
  ],
  "metrics": [
   {
    "name": "height",
    "value": 58,
    "unit": "cm"
   },
   {
    "name": "joints (DOF)",
    "value": 25,
    "unit": "joints"
   }
  ],
  "limits": [
   "Too small and weak to do useful physical work",
   "Short battery life",
   "Expensive for a toy, simple for a worker"
  ],
  "impact": "Became the standard humanoid for teaching and research worldwide, and a French robotics success story",
  "visual_description": "Knee-high humanoid (58 cm) in glossy white plastic with red panels on the head, chest, shoulders and feet. Large round head with glowing blue LED eyes; rounded, toy-like proportions and small jointed fingers."
 },
 {
  "id": "rob-2008-ur5",
  "year": 2008,
  "name": "UR5 collaborative robot arm",
  "maker": "Universal Robots (Denmark)",
  "what_it_does": "Light industrial arm that can work next to people without a safety cage",
  "key_tech": [
   "force sensing that stops the arm on contact",
   "programming by moving the arm by hand",
   "lightweight design"
  ],
  "metrics": [
   {
    "name": "payload",
    "value": 5,
    "unit": "kg"
   },
   {
    "name": "reach",
    "value": 850,
    "unit": "mm"
   }
  ],
  "limits": [
   "Slower and weaker than caged industrial robots",
   "Only safe for light tasks"
  ],
  "impact": "Started the 'cobot' category, bringing robots to small factories that could not afford caged robot cells",
  "visual_description": "Slim six-joint robot arm made of brushed-aluminium tubes linked by round grey joint caps with light-blue rings. Bolted to a table or wheeled case, with a tablet-style teaching screen and black cable hoses to its gripper."
 },
 {
  "id": "rob-2010-ros",
  "year": 2010,
  "name": "Robot Operating System (ROS) 1.0",
  "maker": "Willow Garage (USA), now Open Robotics",
  "what_it_does": "Free software framework that lets robot builders share code for movement, vision and navigation",
  "key_tech": [
   "open-source software",
   "reusable modules",
   "simulation tools"
  ],
  "metrics": [],
  "limits": [
   "Hard to learn",
   "Not designed for safety-critical commercial products at first"
  ],
  "impact": "Labs stopped rewriting the same code; most robotics research and many start-ups now build on ROS",
  "visual_description": "Not a physical robot: a computer screen showing a 3D view of a robot, its sensor readings as coloured dots and its planned path as arrows."
 },
 {
  "id": "rob-2011-robonaut2",
  "year": 2011,
  "name": "Robonaut 2 on the International Space Station",
  "maker": "NASA and General Motors (USA)",
  "what_it_does": "First humanoid robot in space, built to use the same tools as astronauts",
  "key_tech": [
   "dexterous human-like hands",
   "torso humanoid design",
   "remote control from Earth"
  ],
  "metrics": [
   {
    "name": "weight",
    "value": 150,
    "unit": "kg"
   }
  ],
  "limits": [
   "Legs added later never worked reliably",
   "Sent back to Earth for repairs in 2018"
  ],
  "impact": "Showed humanoid robots could work beside astronauts; its hand technology went into GM factory tools",
  "visual_description": "Human-sized torso robot with white padded arms and chest and a gold, visor-like head. Five-fingered hands hold ordinary astronaut tools; NASA and GM logos on the chest; no legs in the first version."
 },
 {
  "id": "rob-2012-kiva",
  "year": 2012,
  "name": "Amazon buys Kiva Systems",
  "maker": "Kiva Systems (USA), now Amazon Robotics",
  "what_it_does": "Small orange robots that lift whole warehouse shelves and bring them to human pickers",
  "key_tech": [
   "floor barcode navigation",
   "fleet coordination software",
   "goods-to-person picking"
  ],
  "metrics": [
   {
    "name": "acquisition price",
    "value": 775000000,
    "unit": "USD"
   }
  ],
  "limits": [
   "Needs specially designed warehouses",
   "Humans still do the picking by hand"
  ],
  "impact": "Turned warehouses into the biggest market for mobile robots and triggered a race in logistics automation",
  "visual_description": "Squat, knee-high orange robots shaped like flat round-cornered boxes. They drive under tall blue shelving pods and lift them off the floor, in a warehouse with yellow floor lines and grid markers."
 },
 {
  "id": "rob-2012-baxter",
  "year": 2012,
  "name": "Baxter",
  "maker": "Rethink Robotics (USA)",
  "what_it_does": "Two-armed factory robot with a screen face, taught by demonstration instead of code",
  "key_tech": [
   "elastic actuators for safe contact",
   "teaching by demonstration",
   "screen with animated eyes"
  ],
  "metrics": [
   {
    "name": "price",
    "value": 22000,
    "unit": "USD"
   },
   {
    "name": "joints per arm",
    "value": 7,
    "unit": "joints"
   }
  ],
  "limits": [
   "Not precise enough for many factory jobs",
   "Company closed in 2018"
  ],
  "impact": "Proved there was demand for cheap, friendly robots, and showed that being friendly is not enough without precision",
  "visual_description": "Bright red two-armed robot on a black wheeled pedestal. A flat screen acts as its face and shows cartoon eyes; thick red-and-black arms end in simple grippers, working at ordinary workbenches."
 },
 {
  "id": "rob-2013-atlas",
  "year": 2013,
  "name": "Atlas (hydraulic)",
  "maker": "Boston Dynamics (USA), funded by DARPA",
  "what_it_does": "Full-size humanoid built for disaster response research",
  "key_tech": [
   "hydraulic actuators",
   "lidar and stereo vision",
   "dynamic balance control"
  ],
  "metrics": [
   {
    "name": "height",
    "value": 1.88,
    "unit": "m"
   },
   {
    "name": "weight",
    "value": 150,
    "unit": "kg"
   }
  ],
  "limits": [
   "First version needed a power tether",
   "Slow and very expensive",
   "Hydraulics leak and are noisy"
  ],
  "impact": "Became the reference humanoid; later videos of it running and doing parkour shaped public expectations",
  "visual_description": "Tall, heavy dark humanoid (1.88 m) with an exposed metal frame, black hydraulic limbs and hoses, a glowing blue chest light and a sensor head with lidar. Industrial look, often hung from a safety rope."
 },
 {
  "id": "rob-2014-pepper",
  "year": 2014,
  "name": "Pepper",
  "maker": "SoftBank Robotics and Aldebaran (Japan / France)",
  "what_it_does": "Wheeled humanoid designed to recognise emotions and greet customers in shops and banks",
  "key_tech": [
   "emotion recognition from face and voice",
   "chest tablet",
   "wheeled base"
  ],
  "metrics": [
   {
    "name": "height",
    "value": 1.2,
    "unit": "m"
   },
   {
    "name": "price in Japan",
    "value": 198000,
    "unit": "JPY"
   }
  ],
  "limits": [
   "Conversations were shallow",
   "Few useful tasks",
   "Production paused around 2021"
  ],
  "impact": "The first mass-market social robot; its struggles showed that a friendly face needs real usefulness behind it",
  "visual_description": "White humanoid 1.2 m tall that glides on a rounded wheeled base instead of legs. Smooth glossy plastic, big round head with large dark eyes and blue-lit ears, and a tablet screen on its chest. Child-like and friendly."
 },
 {
  "id": "rob-2015-drc",
  "year": 2015,
  "name": "DARPA Robotics Challenge finals",
  "maker": "DARPA (USA); won by team KAIST (South Korea) with DRC-HUBO",
  "what_it_does": "Competition inspired by Fukushima: robots had to drive, open doors, turn valves and climb stairs",
  "key_tech": [
   "semi-autonomous control",
   "humanoid and hybrid wheeled designs",
   "operation with poor communications"
  ],
  "metrics": [
   {
    "name": "first prize",
    "value": 2000000,
    "unit": "USD"
   }
  ],
  "limits": [
   "Robots were slow and fell often",
   "Tasks took close to an hour that a person does in minutes"
  ],
  "impact": "Showed honestly how far robots were from human ability; the videos of falling robots became famous",
  "visual_description": "Bulky robots built for disaster zones. Team Tartan Rescue's CHIMP is a squat red humanoid with tank-like tracks on its limbs; other teams used Atlas with black-and-red covers and a cage-like sensor head. Settings: rubble, cinder blocks, ladders, valves."
 },
 {
  "id": "rob-2016-sophia",
  "year": 2016,
  "name": "Sophia",
  "maker": "Hanson Robotics (Hong Kong)",
  "what_it_does": "Humanoid head and torso with a realistic face, shown at conferences and on TV",
  "key_tech": [
   "realistic facial expressions",
   "scripted and chatbot conversation"
  ],
  "metrics": [],
  "limits": [
   "Much of its talk was scripted",
   "Experts criticised it as misleading about AI ability"
  ],
  "impact": "Given citizenship by Saudi Arabia in 2017; started a public debate about robot rights and AI hype",
  "visual_description": "Realistic human face in skin-coloured rubber with expressive eyes and lips. The back of the head is a transparent shell showing the electronics; dressed in clothes, with a camera in the chest."
 },
 {
  "id": "rob-2019-rubiks-hand",
  "year": 2019,
  "name": "Robot hand solves a Rubik's cube",
  "maker": "OpenAI (USA)",
  "what_it_does": "A human-like robot hand learned in simulation to solve a Rubik's cube one-handed",
  "key_tech": [
   "reinforcement learning",
   "training in simulation, then transfer to the real hand",
   "randomised simulations"
  ],
  "metrics": [
   {
    "name": "success rate",
    "value": 60,
    "unit": "%"
   }
  ],
  "limits": [
   "Failed often on the hardest scrambles",
   "Huge computing cost",
   "Research demo, not a product"
  ],
  "impact": "Showed that robots can learn skills by practising in simulation instead of being programmed",
  "visual_description": "Dark five-fingered robot hand with tendon cables running down the wrist (the Shadow Hand). In OpenAI's experiment it wears coloured tracking markers and turns a Rubik's cube, mounted on a lab rig."
 },
 {
  "id": "rob-2020-spot",
  "year": 2020,
  "name": "Spot goes on sale",
  "maker": "Boston Dynamics (USA)",
  "what_it_does": "Four-legged robot that inspects factories, power plants and building sites",
  "key_tech": [
   "legged locomotion on rough ground",
   "360° cameras",
   "add-on arm and sensors"
  ],
  "metrics": [
   {
    "name": "price",
    "value": 74500,
    "unit": "USD"
   },
   {
    "name": "payload",
    "value": 14,
    "unit": "kg"
   },
   {
    "name": "battery life",
    "value": 90,
    "unit": "minutes"
   }
  ],
  "limits": [
   "Expensive",
   "Short battery life",
   "Mostly inspection, little manipulation"
  ],
  "impact": "First legged robot sold commercially at scale; legs moved from research labs to real jobs",
  "visual_description": "Yellow-and-black four-legged robot the size of a large dog. Boxy body with camera arrays at the front and sides, thin black jointed legs, no head; an optional arm can be mounted on top."
 },
 {
  "id": "rob-2021-ingenuity",
  "year": 2021,
  "name": "Ingenuity flies on Mars",
  "maker": "NASA Jet Propulsion Laboratory (USA)",
  "what_it_does": "Small robotic helicopter: first powered, controlled flight on another planet",
  "key_tech": [
   "autonomous flight control",
   "ultra-light rotors for thin air",
   "phone-grade processor"
  ],
  "metrics": [
   {
    "name": "mass",
    "value": 1.8,
    "unit": "kg"
   },
   {
    "name": "flights",
    "value": 72,
    "unit": "flights"
   }
  ],
  "limits": [
   "Planned for 5 flights only",
   "Ended after rotor damage in 2024"
  ],
  "impact": "Proved flying robots can explore other planets; links the Robotics and Aerospace rooms",
  "visual_description": "Tiny helicopter: a small box-shaped body wrapped in silver insulation, two stacked carbon-fibre rotors about 1.2 m across, a solar panel on top and four thin, spindly legs."
 },
 {
  "id": "rob-2022-optimus",
  "year": 2022,
  "name": "Tesla Optimus prototype",
  "maker": "Tesla (USA)",
  "what_it_does": "General-purpose humanoid aimed at factory work and, later, homes",
  "key_tech": [
   "electric actuators",
   "camera-based vision from Tesla cars",
   "AI training on video"
  ],
  "metrics": [
   {
    "name": "target price (company claim)",
    "value": 20000,
    "unit": "USD"
   }
  ],
  "limits": [
   "Early demos were slow or partly remote-controlled",
   "Price and dates are claims, not facts"
  ],
  "impact": "A big carmaker entering humanoids pulled investment into the whole field",
  "visual_description": "Slim adult-sized humanoid with glossy white and black panels, a black glass-like face plate and exposed joints at the hips and knees. Shown on a pedestal like a product in a car showroom."
 },
 {
  "id": "rob-2023-rt2",
  "year": 2023,
  "name": "RT-2: robots that understand plain language",
  "maker": "Google DeepMind (USA / UK)",
  "what_it_does": "AI model that turns camera images and spoken instructions directly into robot actions",
  "key_tech": [
   "vision-language-action model",
   "learning from web images and text",
   "transfer to new objects"
  ],
  "metrics": [
   {
    "name": "success on new, unseen tasks",
    "value": 62,
    "unit": "%"
   },
   {
    "name": "previous model (RT-1) on the same tests",
    "value": 32,
    "unit": "%"
   }
  ],
  "limits": [
   "Slow decisions",
   "Only simple pick-and-place movements",
   "Research system"
  ],
  "impact": "Started the 'robot foundation model' wave: the same AI behind chatbots now controls robots",
  "visual_description": "White, rounded one-armed robot with a tall column holding a row of cameras at the top. Its gripper picks small toy animals and everyday objects off a table."
 },
 {
  "id": "rob-2023-digit",
  "year": 2023,
  "name": "Amazon tests the Digit humanoid",
  "maker": "Agility Robotics (USA)",
  "what_it_does": "Two-legged robot that moves plastic totes in warehouses",
  "key_tech": [
   "bird-like legs",
   "simple arms for carrying boxes",
   "fleet management software"
  ],
  "metrics": [
   {
    "name": "payload",
    "value": 16,
    "unit": "kg"
   }
  ],
  "limits": [
   "Slower than human workers",
   "Few tasks",
   "Pilot projects, not mass use"
  ],
  "impact": "One of the first humanoids tested in real commercial warehouses",
  "visual_description": "Teal-and-grey two-legged robot with bird-like backward-bending knees and thin legs. Simple arms carry a yellow plastic tote; white rounded head with two square LED eyes. Works in a warehouse beside people."
 },
 {
  "id": "rob-2024-electric-atlas",
  "year": 2024,
  "name": "Electric Atlas",
  "maker": "Boston Dynamics (USA)",
  "what_it_does": "All-electric redesign of Atlas, built for car factories (tested with Hyundai)",
  "key_tech": [
   "electric actuators",
   "joints that rotate beyond human range",
   "AI-based control"
  ],
  "metrics": [],
  "limits": [
   "Not yet sold",
   "Real factory performance still being proven"
  ],
  "impact": "The end of hydraulic humanoids: the industry switched to quieter, cheaper electric designs",
  "visual_description": "Sleek grey-and-silver humanoid with smooth covered panels and a machined-aluminium look. Round head with a ring light like a desk lamp; joints that can rotate further than a human's."
 },
 {
  "id": "rob-2024-unitree-g1",
  "year": 2024,
  "name": "Unitree G1",
  "maker": "Unitree Robotics (China)",
  "what_it_does": "Small, low-cost humanoid for research and developers",
  "key_tech": [
   "low-cost electric joints",
   "3D lidar and depth camera",
   "learning-based walking"
  ],
  "metrics": [
   {
    "name": "starting price",
    "value": 16000,
    "unit": "USD"
   }
  ],
  "limits": [
   "Limited strength and battery life",
   "Needs developers to make it useful"
  ],
  "impact": "Cut humanoid prices sharply and showed China's lead in robot manufacturing",
  "visual_description": "Small, child-sized grey humanoid with slim metallic limbs, a dark round head with a glowing blue visor band, and the Unitree logo on its chest."
 },
 {
  "id": "rob-2025-figure-03",
  "year": 2025,
  "name": "Figure 03",
  "maker": "Figure AI (USA)",
  "what_it_does": "Humanoid designed for household chores as well as factory work",
  "key_tech": [
   "in-house AI model for robot control",
   "soft fabric covering",
   "tactile sensors in the hands"
  ],
  "metrics": [],
  "limits": [
   "Not yet in ordinary homes",
   "Safety and price for households unproven"
  ],
  "impact": "Marks the shift from factory humanoids to robots designed for homes",
  "visual_description": "Matte dark-grey humanoid with clean panelling and a black glossy face plate (seen on the earlier Figure 02). The maker says Figure 03 adds a soft fabric covering: check against official photos."
 }
]
</past_milestones>

<trends>
[
 {
  "metric": "industrial robots installed per year",
  "unit": "robots",
  "real_data_years": [
   2012,
   2024
  ],
  "better_future_when": "higher",
  "last_real_value": 542000,
  "growth_pct_per_year": {
   "whole_period": 10.8,
   "last_5_years": 7.0
  },
  "models": {
   "fast": "today's growth (7.0%/year) continues, fading by half every 10 years",
   "steady": "from today's level, the same amount is added every year, as on average over the last 10 years",
   "slowing": "growth slows down towards a ceiling (S-curve)"
  }
 },
 {
  "metric": "robotics research papers on arXiv per year",
  "unit": "papers",
  "real_data_years": [
   2006,
   2026
  ],
  "better_future_when": "higher",
  "last_real_value": 17533,
  "growth_pct_per_year": {
   "whole_period": 36.5,
   "last_5_years": 30.1
  },
  "models": {
   "fast": "today's growth (30.1%/year) continues, fading by half every 10 years",
   "steady": "from today's level, the same amount is added every year, as on average over the last 10 years",
   "slowing": "no ceiling visible in the data yet: assumes growth starts slowing now and levels off at twice today's level"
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
    "metric": "industrial robots installed per year",
    "unit": "robots",
    "value": 735745,
    "range": [
     603227,
     765592
    ],
    "last_real_value": 542000,
    "last_real_year": 2024
   },
   {
    "metric": "robotics research papers on arXiv per year",
    "unit": "papers",
    "value": 31258,
    "range": [
     23480,
     45887
    ],
    "last_real_value": 17533,
    "last_real_year": 2026
   }
  ]
 },
 {
  "slot_id": "2036-likely",
  "year": 2036,
  "scenario": "likely",
  "fixed_numbers": [
   {
    "metric": "industrial robots installed per year",
    "unit": "robots",
    "value": 929491,
    "range": [
     613312,
     963684
    ],
    "last_real_value": 542000,
    "last_real_year": 2024
   },
   {
    "metric": "robotics research papers on arXiv per year",
    "unit": "papers",
    "value": 34885,
    "range": [
     32401,
     132259
    ],
    "last_real_value": 17533,
    "last_real_year": 2026
   }
  ]
 },
 {
  "slot_id": "2046-likely",
  "year": 2046,
  "scenario": "likely",
  "fixed_numbers": [
   {
    "metric": "industrial robots installed per year",
    "unit": "robots",
    "value": 1206660,
    "range": [
     615577,
     1252400
    ],
    "last_real_value": 542000,
    "last_real_year": 2024
   },
   {
    "metric": "robotics research papers on arXiv per year",
    "unit": "papers",
    "value": 47269,
    "range": [
     35065,
     382864
    ],
    "last_real_value": 17533,
    "last_real_year": 2026
   }
  ]
 },
 {
  "slot_id": "2046-hopeful",
  "year": 2046,
  "scenario": "hopeful",
  "fixed_numbers": [
   {
    "metric": "industrial robots installed per year",
    "unit": "robots",
    "value": 1252400,
    "range": [
     615577,
     1252400
    ],
    "last_real_value": 542000,
    "last_real_year": 2024
   },
   {
    "metric": "robotics research papers on arXiv per year",
    "unit": "papers",
    "value": 382864,
    "range": [
     35065,
     382864
    ],
    "last_real_value": 17533,
    "last_real_year": 2026
   }
  ]
 },
 {
  "slot_id": "2046-worst",
  "year": 2046,
  "scenario": "worst",
  "fixed_numbers": [
   {
    "metric": "industrial robots installed per year",
    "unit": "robots",
    "value": 615577,
    "range": [
     615577,
     1252400
    ],
    "last_real_value": 542000,
    "last_real_year": 2024
   },
   {
    "metric": "robotics research papers on arXiv per year",
    "unit": "papers",
    "value": 35065,
    "range": [
     35065,
     382864
    ],
    "last_real_value": 17533,
    "last_real_year": 2026
   }
  ]
 }
]
</exhibits_to_write>

Write one exhibit for each slot above, in that order. Use each slot's fixed numbers.

## The photos

The attached photos show the real past milestones. Each file is named after the milestone's `id` (for example `rob-2006-nao.jpg`). Use them together with `visual_description` for design continuity. Milestones without a photo are described by `visual_description` only. Note: `rob-2025-figure-03` shows the earlier Figure 02.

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

House style: `Museum exhibit photograph, realistic product-photography style, soft studio lighting, neutral warm-grey backdrop, three-quarter view, sharp detail, no text, no logos, no recognisable faces.`
Closing sentence (only when photos are attached): `The attached photos show real designs from the past that this future design evolved from. Use them only for design lineage (proportions, materials, joints). Create a new, original design: do not copy them, and show no logos, text or faces.`
