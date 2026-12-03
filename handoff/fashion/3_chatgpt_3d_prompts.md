# 3D figures: prompts for ChatGPT (fashion)

Do the 2D pictures first (`2_gemini_2d_prompts.md`): each 3D prompt uses the matching 2D picture as its reference.

**Best picks for 3D:** ★ **2046-likely, the walking trousers.** It's the Exo-wear exhibit that links robotics and fashion, so one model serves both rooms. Second choice: 2036, the knitting machine, a hard object that 3D tools handle well.

Each exhibit has two prompts. **Use A. Use B only if you can't use an image-to-3D tool.** Clothes made with B look very simple, so B is mainly useful for the knitting machine.

**A. Turnaround sheet → image-to-3D tool**
1. New ChatGPT chat: attach the exhibit's 2D picture (for example `2046-likely.png`), paste prompt A.
2. Save the result as `<exhibit>-turnaround.png`.
3. Upload it to Meshy (meshy.ai), Tripo (tripo3d.ai) or TRELLIS / Hunyuan3D-2 on Hugging Face. Download **.glb** (under about 10 MB).
4. Save it as `handoff/fashion/<exhibit>.glb`.

**B. Built by ChatGPT with code (fallback)**: same chat, paste prompt B, download the .glb.

Scenes become **one object** in 3D: no plinths, workbenches or delivery pouches.

---

## 2030-likely: the jacket made of one fibre

**A. Turnaround sheet**
```
Using the attached picture as the design reference, create one image: a turnaround sheet of this knitted jacket on its headless dress form, for 3D modelling. Show it four times in one row on a pure white background: front view, right side view, back view, and three-quarter front view. Same jacket, same size and proportions in every view, orthographic, even flat lighting, no shadows, whole object visible, nothing cropped. No plinth, no props, no text, no labels, no logos. The object: a hip-length sage grey-green knitted jacket with a soft stand-up collar, dropped shoulders, ribbed zones at shoulders and elbows, five oval off-white toggle buttons on knitted loops and two knitted patch pockets, on a headless armless pale birch-wood dress form with a slim steel stand.
```

**B. Built with code**
```
Use Python to build a simple low-poly 3D model of a jacket on a dress form from basic shapes and export it as a .glb file I can download. Use the trimesh library if available; otherwise write the glTF with numpy. Rules: real-world size in metres (total height about 1.5 m including the stand), Y axis up, standing on the floor at the origin, under 20,000 triangles, plain PBR colours, every part named (dress_form, stand, jacket_body, sleeve_left, collar, button_1, and so on). The jacket: a slightly flared tube for the body and two tapered tubes for sleeves in sage grey-green (#8FA08A, rough, not metallic), a short collar band, five small off-white oval buttons (#EDE6D6). The dress form: pale birch (#D9C6A5) on a thin steel pole (#A8ADB3, metallic) with a round base. Then render a quick three-quarter preview so I can check it, and give me the download link.
```
**Save as:** 2030-likely.glb

---

## 2036-likely: the neighbourhood knitting machine

**A. Turnaround sheet**
```
Using the attached picture as the design reference, create one image: a turnaround sheet of this knitting machine alone, for 3D modelling. Show it four times in one row on a pure white background: front view, right side view, back view, and three-quarter front view. Same machine, same size and proportions in every view, orthographic, even flat lighting, no shadows, whole machine visible, nothing cropped. No workbench, no bicycle wheel, no wall, no floor, no text, no labels, no logos, no screen text. The machine: a wardrobe-sized whole-garment knitting machine with softly rounded vertical edges, a brushed-aluminium frame, pale birch plywood side panels and top cap, a large glass front door showing a needle bed, a half-finished oatmeal jumper hanging out below the glass, eight cones of yarn in muted colours on a slatted rack on top, a small blank touch screen on the right side panel and four levelling feet.
```

**B. Built with code**
```
Use Python to build a low-poly 3D model of this knitting machine from simple shapes (boxes, cylinders, cones) and export it as a .glb file I can download. Use the trimesh library if available; otherwise write the glTF with numpy. Rules: real-world size in metres (2.0 m tall, 1.4 m wide, 0.7 m deep), Y axis up, standing on the floor at the origin, under 20,000 triangles, plain PBR colours, every part named (frame, side_panel_left, top_cap, glass_door, needle_bed, jumper, yarn_cone_1, screen, foot_1, and so on). Frame in brushed aluminium (#B8BEC6, metallic), side panels and top in pale birch (#D9C6A5), a glass door (#BFD8E0, 30% opacity), a dark needle bed (#3A3F45, metallic) behind it, a simple oatmeal jumper shape (#D8CBB3) hanging below, eight yarn cones on top in oatmeal, sage, rust, slate blue, charcoal, ochre, off-white and terracotta, and a small dark screen with a soft glow on the right side. Then render a quick three-quarter preview so I can check it, and give me the download link.
```
**Save as:** 2036-likely.glb

---

## 2046-likely: the trousers that help you walk ★ best pick (also the Exo-wear centerpiece)

**A. Turnaround sheet**
```
Using the attached picture as the design reference, create one image: a turnaround sheet of these assistive knitted trousers on a full-length featureless mannequin, for 3D modelling. Show it four times in one row on a pure white background: front view, right side view, back view, and three-quarter front view. The mannequin stands straight with legs slightly apart (not mid-stride), so the trousers are fully visible from every side. Same object, same size and proportions in every view, orthographic, even flat lighting, no shadows, whole figure visible, nothing cropped. No plinth, no props, no text, no labels, no logos, no facial features. The object: slim deep-navy knitted trousers with darker ribbed anchor bands below each knee and above each ankle, a thin cable channel running down the outer side of each leg, a soft padded quilted waistband with a flat smartphone-sized charcoal motor module at the right hip with a small amber light, on a matte warm-grey mannequin with an egg-shaped featureless head, grey socks and plain off-white walking shoes.
```

**B. Built with code**
```
Use Python to build a simple low-poly 3D model of a mannequin wearing assistive trousers from basic shapes (capsules, cylinders, boxes) and export it as a .glb file I can download. Use the trimesh library if available; otherwise write the glTF with numpy. Rules: real-world size in metres (height about 1.75 m), Y axis up, standing on the floor at the origin, under 20,000 triangles, plain PBR colours, every part named (mannequin_head, mannequin_torso, trouser_leg_left, knee_band_left, ankle_band_left, cable_left, waistband, motor_module, status_light, shoe_left, and so on). Mannequin in matte warm grey (#9C9890). Trousers in deep navy (#1F2A44, rough), slightly darker raised bands (#18213A) below the knees and above the ankles, a thin dark grey cable (#3A3A3A) down the outer side of each leg, a padded waistband, a flat charcoal box (#2E2E2E) at the right hip with a small amber glowing dot (#FFB347, emissive), and off-white shoes (#EEE9E0). Then render a quick three-quarter preview so I can check it, and give me the download link.
```
**Save as:** 2046-likely.glb

---

## 2046-hopeful: the coat that comes back

**A. Turnaround sheet**
```
Using the attached picture as the design reference, create one image: a turnaround sheet of this knitted coat on its headless dress form, for 3D modelling. Show it four times in one row on a pure white background: front view, right side view, back view, and three-quarter front view. Same coat, same size and proportions in every view, orthographic, even flat lighting, no shadows, whole object visible, nothing cropped. No plinth, no props, no text, no labels, no logos. The object: a knee-length, slightly A-line oatmeal knitted coat with dropped shoulders, a wide notched collar and oval elbow patches in dark charcoal pebble-grained mycelium leather fixed with small dark-bronze clips, four large off-white buttons on knitted loops, two knitted pockets, and neat cream darning on the left cuff, on a headless linen dress form with a turned birch stand.
```

**B. Built with code**
```
Use Python to build a simple low-poly 3D model of a coat on a dress form from basic shapes and export it as a .glb file I can download. Use the trimesh library if available; otherwise write the glTF with numpy. Rules: real-world size in metres (total height about 1.6 m including the stand), Y axis up, standing on the floor at the origin, under 20,000 triangles, plain PBR colours, every part named (dress_form, stand, coat_body, sleeve_left, collar, elbow_patch_left, clip_1, button_1, darning_patch, and so on). The coat: a flared cone-like body to the knee and two long sleeves in oatmeal (#D8CBB3, rough), a wide collar and oval elbow patches in charcoal (#3B3936, slightly waxy), small dark-bronze clips (#6E5A3E, metallic), four large off-white buttons (#EDE6D6), a small cream patch on the left cuff (#F2EAD8). Linen dress form (#CFC6B4) on a birch stand (#D9C6A5). Then render a quick three-quarter preview so I can check it, and give me the download link.
```
**Save as:** 2046-hopeful.glb

---

## 2046-worst: the top worn three times (top only)

**A. Turnaround sheet**
```
Using the attached picture as the design reference, create one image: a turnaround sheet of this top on its headless mannequin torso, for 3D modelling. Show it four times in one row on a pure white background: front view, right side view, back view, and three-quarter front view. Same object, same size and proportions in every view, orthographic, even flat lighting, no shadows, whole object visible, nothing cropped. No delivery pouches, no plinth, no props, no text, no labels, no logos. The object: a short, close-fitting spaghetti-strap top with a cowl neckline and a cropped asymmetric hem, in thin glossy iridescent synthetic jersey with a swirling marbled pink, electric-blue and acid-green print, a loose thread at the hem, on a glossy white headless armless mannequin torso on a thin chrome pole.
```

**B. Built with code**
```
Use Python to build a simple low-poly 3D model of a top on a mannequin torso from basic shapes and export it as a .glb file I can download. Use the trimesh library if available; otherwise write the glTF with numpy. Rules: real-world size in metres (total height about 1.5 m including the pole), Y axis up, standing on the floor at the origin, under 20,000 triangles, plain PBR colours, every part named (torso, pole, base, top_body, strap_left, strap_right, loose_thread). Mannequin torso in glossy white (#F4F4F4, smooth), chrome pole and base (#C9CCD1, metallic). The top: a short tight band around the chest in glossy violet-teal (#6B5FB5, low roughness, slightly metallic to suggest iridescence), two thin straps, and a thin loose thread hanging from the hem. Then render a quick three-quarter preview so I can check it, and give me the download link.
```
**Save as:** 2046-worst.glb
