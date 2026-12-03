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

Domain: **fashion**

<past_milestones>
[
 {
  "id": "fas-2008-vinted",
  "year": 2008,
  "name": "Vinted is founded",
  "maker": "Milda Mitkutė and Justas Janauskas (Lithuania)",
  "what_it_does": "Website, later an app, where people sell and buy second-hand clothes from each other",
  "key_tech": [
   "peer-to-peer marketplace",
   "smartphone photos and listings",
   "built-in shipping and payment"
  ],
  "metrics": [],
  "limits": [
   "Every resold item still travels by post",
   "Cheap new clothes compete with second-hand prices",
   "Sellers spend time photographing and posting"
  ],
  "impact": "Made buying second-hand normal across Europe, a first step towards keeping clothes in use longer",
  "visual_description": "A smartphone screen showing a grid of second-hand clothes photographed flat on beds and floors, each with a small price tag; a folded jumper in a padded postal bag beside it."
 },
 {
  "id": "fas-2009-rent-the-runway",
  "year": 2009,
  "name": "Rent the Runway starts renting designer clothes",
  "maker": "Jennifer Hyman and Jennifer Fleiss (USA)",
  "what_it_does": "Rents designer dresses by post, then a monthly subscription to a rotating wardrobe",
  "key_tech": [
   "online rental and returns",
   "industrial dry-cleaning and repair at scale",
   "subscription model"
  ],
  "metrics": [],
  "limits": [
   "Cleaning and two-way shipping have their own environmental cost",
   "Hard to make profitable",
   "Mostly for special occasions and big cities"
  ],
  "impact": "Showed that people will pay to use clothes without owning them",
  "visual_description": "Evening dresses in plastic garment covers hanging on long rails in a warehouse, each with a barcode tag, next to reusable shipping garment bags."
 },
 {
  "id": "fas-2011-3d-printed-couture",
  "year": 2011,
  "name": "3D-printed couture on the Paris runway",
  "maker": "Iris van Herpen with architect Daniel Widrig, printed by Materialise (Netherlands, Belgium)",
  "what_it_does": "Iris van Herpen shows tops printed layer by layer from polyamide powder in Paris haute couture, after her first 3D-printed piece in 2010 (Crystallization)",
  "key_tech": [
   "3D printing (laser sintering)",
   "computer-aided design of organic shapes"
  ],
  "metrics": [],
  "limits": [
   "Stiff and not comfortable for daily wear",
   "Very slow and expensive to make",
   "One-off couture, not clothing for everyone"
  ],
  "impact": "Brought 3D printing onto the runway and opened a new way to design clothes",
  "visual_description": "A sculptural top of 3D-printed white polyamide in the form of spiralling shells, worn over a white leather skirt with a clear acrylic fringe."
 },
 {
  "id": "fas-2011-dont-buy-this-jacket",
  "year": 2011,
  "name": "Patagonia's \"Don't Buy This Jacket\" advert",
  "maker": "Patagonia (USA)",
  "what_it_does": "A full-page Black Friday advert in The New York Times asking people not to buy a new jacket they don't need",
  "key_tech": [
   "repair service",
   "resale of used gear (later Worn Wear)"
  ],
  "metrics": [],
  "limits": [
   "Sales grew anyway; the message did not reduce buying",
   "Only works for brands making long-lasting products"
  ],
  "impact": "Put repairing and buying less into mainstream fashion marketing",
  "visual_description": "A newspaper page with a large photo of a grey fleece jacket under a bold headline telling readers not to buy it, followed by columns of text about its environmental cost."
 },
 {
  "id": "fas-2012-flyknit",
  "year": 2012,
  "name": "Nike Flyknit: shoes knitted in one piece",
  "maker": "Nike (USA)",
  "what_it_does": "Running shoe whose upper is knitted to shape by machine instead of cut and sewn from many parts",
  "key_tech": [
   "computerised flat knitting",
   "engineered yarn zones for support and stretch"
  ],
  "metrics": [
   {
    "name": "less waste than cut-and-sew (Nike figure)",
    "value": 60,
    "unit": "%"
   }
  ],
  "limits": [
   "Still made from fossil-based polyester",
   "Glued to a foam sole, so hard to recycle",
   "Needs costly machines"
  ],
  "impact": "Proved that garments can be made to shape with almost no offcuts; knitted uppers spread across the industry",
  "visual_description": "A very light running shoe whose whole upper is one piece of fine, tight knit in grey and black, with a black sock-like collar, turquoise laces threaded through knitted loops, and a thin white foam sole with black speckles."
 },
 {
  "id": "fas-2013-rana-plaza",
  "year": 2013,
  "name": "Rana Plaza factory collapse",
  "maker": "Savar, Bangladesh",
  "what_it_does": "An eight-storey building housing garment factories collapsed after workers were ordered back in despite cracks in the walls",
  "key_tech": [],
  "metrics": [
   {
    "name": "people killed",
    "value": 1134,
    "unit": "people"
   }
  ],
  "limits": [
   "Brands did not know or check where their clothes were made",
   "Low prices pushed costs down to unsafe factories"
  ],
  "impact": "Led to the Bangladesh Accord on building safety and the Fashion Revolution movement asking \"Who made my clothes?\"",
  "visual_description": "Shown without a photo: a plain memorial label with the date 24 April 2013 and the question \"Who made my clothes?\"."
 },
 {
  "id": "fas-2015-jacquard",
  "year": 2015,
  "name": "Project Jacquard: touch-sensitive fabric",
  "maker": "Google ATAP, with Levi's for the 2017 Commuter Trucker Jacket (USA)",
  "what_it_does": "Conductive threads woven into fabric turn a jacket cuff into a touch pad that controls a phone",
  "key_tech": [
   "conductive yarn woven on ordinary looms",
   "small removable electronic tag",
   "gesture recognition"
  ],
  "metrics": [
   {
    "name": "price of the Levi's jacket (2017)",
    "value": 350,
    "unit": "USD"
   }
  ],
  "limits": [
   "Few useful things to control from a sleeve",
   "The electronic tag must be removed and charged",
   "Electronics make clothes harder to recycle"
  ],
  "impact": "Showed that electronics can be woven into everyday clothes made in normal factories",
  "visual_description": "A classic blue denim trucker jacket; the left cuff has a slightly different woven patch and a small black snap-on tag the size of a matchbox."
 },
 {
  "id": "fas-2016-parley",
  "year": 2016,
  "name": "Running shoes made from ocean plastic",
  "maker": "Adidas with Parley for the Oceans (Germany, USA)",
  "what_it_does": "Running shoes whose knitted upper is made from plastic waste collected on beaches and coasts",
  "key_tech": [
   "recycled polyester yarn from plastic waste",
   "knitted upper"
  ],
  "metrics": [
   {
    "name": "pairs in the first release",
    "value": 7000,
    "unit": "pairs"
   },
   {
    "name": "plastic bottles per pair",
    "value": 11,
    "unit": "bottles"
   },
   {
    "name": "pairs sold in 2017",
    "value": 1000000,
    "unit": "pairs"
   }
  ],
  "limits": [
   "Recycles bottles into shoes, but the shoes themselves are not recycled again",
   "Ocean plastic is a tiny share of all polyester",
   "Mixed materials end up in landfill"
  ],
  "impact": "Made recycled materials a selling point for big sports brands",
  "visual_description": "A white and deep-blue knitted running shoe with wavy blue lines across the upper like waves, a chunky white bubbly foam sole and a heel cup."
 },
 {
  "id": "fas-2019-fabricant-dress",
  "year": 2019,
  "name": "First digital-only dress sold",
  "maker": "The Fabricant (Netherlands)",
  "what_it_does": "A dress that exists only as a 3D file, fitted onto the buyer's photo; sold at auction",
  "key_tech": [
   "3D garment simulation",
   "blockchain certificate of ownership"
  ],
  "metrics": [
   {
    "name": "auction price",
    "value": 9500,
    "unit": "USD"
   }
  ],
  "limits": [
   "Can only be worn in photos and online",
   "Hype around crypto faded",
   "Does not replace real clothes"
  ],
  "impact": "Started digital fashion: clothes for avatars, games and social media without fabric or waste",
  "visual_description": "A shimmering, translucent dress that shifts between pink, gold and blue like a soap bubble, with flowing, impossible folds, shown as a computer render."
 },
 {
  "id": "fas-2019-restore-exosuit",
  "year": 2019,
  "name": "First soft exosuit approved for patients",
  "maker": "ReWalk Robotics, based on research at Harvard's Wyss Institute (USA, Israel)",
  "what_it_does": "A soft suit worn on the leg with cables pulled by a motor at the waist, helping stroke patients lift the foot as they walk",
  "key_tech": [
   "textile straps and anchors",
   "cable drive from a belt-worn motor",
   "sensors that time the help with each step"
  ],
  "metrics": [],
  "limits": [
   "Used in clinics with a therapist",
   "Belt motor and battery are heavy",
   "Expensive"
  ],
  "impact": "First step towards clothes that help people move: links fashion and robotics",
  "visual_description": "A dark textile calf wrap and ankle strap linked by a thin cable to a compact motor pack on a padded waist belt, worn over ordinary trousers."
 },
 {
  "id": "fas-2020-mylo",
  "year": 2020,
  "name": "Mylo: leather grown from mushroom roots",
  "maker": "Bolt Threads, with adidas, Kering, lululemon and Stella McCartney (USA)",
  "what_it_does": "A leather-like material grown from mycelium (the root network of fungi) in days instead of years",
  "key_tech": [
   "mycelium grown on agricultural waste",
   "tanning-free finishing"
  ],
  "metrics": [],
  "limits": [
   "Could not be produced cheaply at large scale",
   "Production paused in 2023 for lack of funding",
   "Still needs a coating for strength"
  ],
  "impact": "Showed fashion's interest in biomaterials, and how hard it is to scale them",
  "visual_description": "A soft, slightly textured sheet of brown leather-like material with a suede feel, next to a small structured handbag in the same material."
 },
 {
  "id": "fas-2022-agec",
  "year": 2022,
  "name": "France bans destroying unsold clothes",
  "maker": "French AGEC law (anti-waste and circular economy law)",
  "what_it_does": "From 1 January 2022, brands in France must donate, resell or recycle unsold clothes instead of burning or dumping them",
  "key_tech": [],
  "metrics": [],
  "limits": [
   "Does not reduce how much is produced in the first place",
   "Hard to check abroad",
   "Recycling capacity is limited"
  ],
  "impact": "One of the first laws making overproduction a brand's problem; the EU followed with its textile strategy the same year",
  "visual_description": "Shown as a document: the French legal text with a stamp-like date, next to a stack of new clothes with tags being sorted into donation boxes."
 },
 {
  "id": "fas-2022-circulose",
  "year": 2022,
  "name": "First large plant recycling old clothes into new fibre",
  "maker": "Renewcell (Sweden)",
  "what_it_does": "Dissolves worn-out cotton clothes into a pulp (Circulose) that is spun into new viscose fibre",
  "key_tech": [
   "chemical recycling of cotton",
   "pulp for viscose and lyocell spinning"
  ],
  "metrics": [
   {
    "name": "starting capacity",
    "value": 60000,
    "unit": "tonnes per year"
   }
  ],
  "limits": [
   "Brands bought too little; virgin fibre stayed cheaper",
   "The company went bankrupt in 2024 (restarted under new owners)",
   "Works best for cotton-rich clothes, not blends"
  ],
  "impact": "Proved textile-to-textile recycling works industrially; its bankruptcy showed it needs demand and rules to survive",
  "visual_description": "Sheets of off-white cellulose pulp stacked like thick cardboard, beside a heap of shredded old denim and a skein of new shiny fibre."
 },
 {
  "id": "fas-2022-shein",
  "year": 2022,
  "name": "Ultra-fast fashion goes global",
  "maker": "Shein (founded in China, 2008)",
  "what_it_does": "An app that adds thousands of new low-priced styles every day, made in small batches and scaled up when data shows they sell",
  "key_tech": [
   "data-driven design from app and social-media trends",
   "small test batches",
   "direct shipping from factory to customer"
  ],
  "metrics": [],
  "limits": [
   "Clothes are worn a few times then thrown away",
   "Concerns about working conditions and copied designs",
   "Huge shipping and waste footprint"
  ],
  "impact": "Became one of the world's biggest fashion sellers and the symbol of the waste problem fashion must solve",
  "visual_description": "An endless scroll of very cheap clothes on a phone screen, and a pile of small grey plastic delivery bags each holding one cheap top."
 },
 {
  "id": "fas-2022-spray-dress",
  "year": 2022,
  "name": "A dress sprayed onto the body live on the runway",
  "maker": "Coperni with Fabrican, invented by Manel Torres (France, UK)",
  "what_it_does": "Liquid fibres sprayed from a can dry into a non-woven fabric directly on the model, then can be cut and re-worn",
  "key_tech": [
   "sprayable fibre solution",
   "non-woven fabric formed on the body"
  ],
  "metrics": [],
  "limits": [
   "A show piece, not a production method yet",
   "Durability and washing are limited",
   "The fabric is not as strong as woven cloth"
  ],
  "impact": "Imagined clothes made to measure on the spot, with no sewing and no leftover stock",
  "visual_description": "A white, soft, slightly matte slip dress with a thigh-high slit, made of a seamless fabric that looks like felted paper, with fine texture where it was sprayed."
 },
 {
  "id": "fas-2023-virtual-try-on",
  "year": 2023,
  "name": "AI virtual try-on in online shopping",
  "maker": "Google Shopping (USA)",
  "what_it_does": "Generative AI shows how a top looks on real models of different body sizes and skin tones, from one product photo",
  "key_tech": [
   "diffusion image models",
   "garment draping and wrinkle simulation",
   "photos of models from size XXS to 4XL"
  ],
  "metrics": [],
  "limits": [
   "Shows the look, not the exact fit",
   "Started with women's tops only",
   "Can raise expectations that real clothes don't meet"
  ],
  "impact": "AI began to replace returns-heavy guesswork in online shopping, and to design and market clothes",
  "visual_description": "A shopping screen showing the same blouse on a row of models with different body sizes and skin tones, the fabric folding naturally on each."
 },
 {
  "id": "fas-2024-digital-passport",
  "year": 2024,
  "name": "EU law brings the digital product passport",
  "maker": "European Union (Ecodesign for Sustainable Products Regulation)",
  "what_it_does": "Sets rules for durable, repairable products and a digital passport (scannable code) telling what a product is made of; textiles are among the first products covered",
  "key_tech": [
   "QR code or chip on the label",
   "shared product database"
  ],
  "metrics": [],
  "limits": [
   "Detailed rules for clothes still being written",
   "Small brands worry about the cost",
   "Only as good as the data brands enter"
  ],
  "impact": "Prepares a future where every garment carries its story: materials, factory, repair and recycling",
  "visual_description": "A woven clothing label with a small printed QR code, being scanned by a phone that shows the garment's materials and origin."
 },
 {
  "id": "fas-2025-textile-collection",
  "year": 2025,
  "name": "EU countries must collect old textiles separately",
  "maker": "European Union (Waste Framework Directive)",
  "what_it_does": "From 1 January 2025, every EU country must collect used clothes and textiles separately from other waste",
  "key_tech": [
   "sorting by fibre type (near-infrared scanners)",
   "collection containers and take-back schemes"
  ],
  "metrics": [],
  "limits": [
   "Too few recycling plants for what is collected",
   "Much is exported or downcycled into rags and insulation",
   "Blended fabrics are hard to sort"
  ],
  "impact": "Turns old clothes into a resource the industry must deal with, pushing recycling and repair",
  "visual_description": "A street collection container for used clothes, and a conveyor belt in a sorting plant where old garments pass under a scanner."
 }
]
</past_milestones>

<trends>
[
 {
  "metric": "global fibre production per year",
  "unit": "million tonnes",
  "real_data_years": [
   2005,
   2025
  ],
  "better_future_when": "lower",
  "last_real_value": 139,
  "growth_pct_per_year": {
   "whole_period": 3.3,
   "last_5_years": 5.0
  },
  "models": {
   "fast": "today's growth (5.0%/year) continues, fading by half every 10 years",
   "steady": "from today's level, the same amount is added every year, as on average over the last 10 years",
   "slowing": "growth slows down towards a ceiling (S-curve)"
  }
 },
 {
  "metric": "recycled share of global fibre production",
  "unit": "%",
  "real_data_years": [
   2016,
   2024
  ],
  "better_future_when": "higher",
  "last_real_value": 7.6,
  "growth_pct_per_year": {
   "whole_period": 1.2,
   "last_5_years": 0.0
  },
  "models": {
   "fast": "today's growth (0.0%/year) continues, fading by half every 10 years",
   "steady": "from today's level, the same amount is added every year, as on average over the last 8 years",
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
    "metric": "global fibre production per year",
    "unit": "million tonnes",
    "value": 159,
    "range": [
     157,
     172
    ],
    "last_real_value": 139,
    "last_real_year": 2025
   },
   {
    "metric": "recycled share of global fibre production",
    "unit": "%",
    "value": 8.4,
    "range": [
     7.6,
     8.4
    ],
    "last_real_value": 7.6,
    "last_real_year": 2024
   }
  ]
 },
 {
  "slot_id": "2036-likely",
  "year": 2036,
  "scenario": "likely",
  "fixed_numbers": [
   {
    "metric": "global fibre production per year",
    "unit": "million tonnes",
    "value": 191,
    "range": [
     184,
     205
    ],
    "last_real_value": 139,
    "last_real_year": 2025
   },
   {
    "metric": "recycled share of global fibre production",
    "unit": "%",
    "value": 8.5,
    "range": [
     7.6,
     9.2
    ],
    "last_real_value": 7.6,
    "last_real_year": 2024
   }
  ]
 },
 {
  "slot_id": "2046-likely",
  "year": 2046,
  "scenario": "likely",
  "fixed_numbers": [
   {
    "metric": "global fibre production per year",
    "unit": "million tonnes",
    "value": 244,
    "range": [
     225,
     261
    ],
    "last_real_value": 139,
    "last_real_year": 2025
   },
   {
    "metric": "recycled share of global fibre production",
    "unit": "%",
    "value": 8.5,
    "range": [
     7.6,
     10.5
    ],
    "last_real_value": 7.6,
    "last_real_year": 2024
   }
  ]
 },
 {
  "slot_id": "2046-hopeful",
  "year": 2046,
  "scenario": "hopeful",
  "fixed_numbers": [
   {
    "metric": "global fibre production per year",
    "unit": "million tonnes",
    "value": 225,
    "range": [
     225,
     261
    ],
    "last_real_value": 139,
    "last_real_year": 2025
   },
   {
    "metric": "recycled share of global fibre production",
    "unit": "%",
    "value": 10.5,
    "range": [
     7.6,
     10.5
    ],
    "last_real_value": 7.6,
    "last_real_year": 2024
   }
  ]
 },
 {
  "slot_id": "2046-worst",
  "year": 2046,
  "scenario": "worst",
  "fixed_numbers": [
   {
    "metric": "global fibre production per year",
    "unit": "million tonnes",
    "value": 261,
    "range": [
     225,
     261
    ],
    "last_real_value": 139,
    "last_real_year": 2025
   },
   {
    "metric": "recycled share of global fibre production",
    "unit": "%",
    "value": 7.6,
    "range": [
     7.6,
     10.5
    ],
    "last_real_value": 7.6,
    "last_real_year": 2024
   }
  ]
 }
]
</exhibits_to_write>

Write one exhibit for each slot above, in that order. Use each slot's fixed numbers.

## The photos

The attached photos show the real past milestones. Each file is named after the milestone's `id` (for example `fas-2009-rent-the-runway.jpg`). Use them together with `visual_description` for design continuity. Milestones without a photo are described by `visual_description` only. Note: `fas-2019-restore-exosuit` shows the 2014 Harvard research exosuit that ReStore came from; `fas-2020-mylo` is a figure of four mycelium materials, Mylo is panel (C).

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
