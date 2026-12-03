# 3D figures: prompts for ChatGPT

Do the 2D pictures first (`2_gemini_2d_prompts.md`): each 3D prompt uses the matching 2D picture as its reference, so the 3D model looks like the picture.

Each exhibit has two prompts. **Use A. Use B only if you can't use an image-to-3D tool.**

**A. Turnaround sheet → image-to-3D tool (best quality)**
1. In ChatGPT, attach the exhibit's 2D picture (for example `2036-likely.png`) and paste prompt A.
2. Save the result as `<exhibit>-turnaround.png`.
3. Upload it to an image-to-3D tool with a free tier: Meshy (meshy.ai), Tripo (tripo3d.ai) or TRELLIS / Hunyuan3D-2 on Hugging Face. If the tool has a "multi-view" mode, give it the separate views.
4. Download the result as **.glb**, under about 10 MB, and save it as `<exhibit>.glb`.

**B. Built by ChatGPT with code (fallback, looks simple and toy-like)**
1. In the same ChatGPT chat, paste prompt B.
2. Download the .glb file it gives you.

Two exhibits are scenes in 2D (several robots, a toolbox). 3D tools can't handle scenes, so their 3D version is **one robot only**.

---

## 2030-likely: mobile cobot

**A. Turnaround sheet**
```
Using the attached picture as the design reference, create one image: a turnaround sheet of this mobile collaborative robot for 3D modelling. Show the robot alone, four times in one row on a pure white background: front view, right side view, back view, and three-quarter front view. Same robot, same size and proportions in every view, orthographic, even flat lighting, no shadows, whole robot visible, nothing cropped. No workbench, no plinth, no props, no text, no labels, no logos. The robot: a low, rounded light-grey wheeled base carrying a slim six-joint brushed-aluminium arm with soft blue joint rings, raised in a relaxed pose, a three-fingered gripper with dark rubber tactile pads, and a tall white column with a row of camera lenses at the top.
```

**B. Built with code**
```
Use Python to build a low-poly 3D model of this robot from simple shapes (boxes, cylinders, spheres, capsules) and export it as a .glb file I can download. Use the trimesh library if it is available; otherwise write the glTF yourself with numpy. Rules: real-world size in metres (total height about 1.6 m), Y axis up, standing on the floor at the origin, under 20,000 triangles, plain PBR colours, every part named (base, wheel_1, arm_segment_1, gripper, camera_column, and so on). The robot: a low rounded light-grey wheeled base (#C9CCD1), a slim six-joint arm in brushed aluminium (#B8BEC6, metallic) with soft blue joint rings (#7FB3E6), a three-fingered gripper with dark rubber pads (#2B2B2B), and a tall white column (#F2F2F2) with a row of small dark camera lenses at the top. Then render a quick preview image from a three-quarter view so I can check it, and give me the download link.
```
**Save as:** 2030-likely.glb

---

## 2036-likely: night-shift humanoid ★ best pick for 3D

**A. Turnaround sheet**
```
Using the attached picture as the design reference, create one image: a turnaround sheet of this humanoid robot for 3D modelling. Show the robot alone, four times in one row on a pure white background: front view, right side view, back view, and three-quarter front view. Standing in a neutral A-pose, arms slightly away from the body, empty hands. Same robot, same size and proportions in every view, orthographic, even flat lighting, no shadows, whole body visible, nothing cropped. No linen, no plinth, no props, no text, no labels, no logos. The robot: a slim, adult-sized two-legged humanoid covered in soft pale-grey woven fabric, brushed-aluminium joints showing at the elbows and knees, a round head with a soft white ring light and no face, slim five-fingered hands, and a rectangular battery pack fitted flush into a slot in its back.
```

**B. Built with code**
```
Use Python to build a low-poly 3D model of this humanoid robot from simple shapes (boxes, cylinders, spheres, capsules) and export it as a .glb file I can download. Use the trimesh library if it is available; otherwise write the glTF yourself with numpy. Rules: real-world size in metres (height about 1.75 m), Y axis up, standing on the floor at the origin in a neutral A-pose, under 20,000 triangles, plain PBR colours, every part named (head, ring_light, torso, battery_pack, upper_arm_left, and so on). The robot: a slim humanoid body in pale-grey fabric (#C8C9CC, rough, not metallic), brushed-aluminium elbow and knee joints (#B8BEC6, metallic), a round head with a soft white glowing ring (#FFFFFF, emissive) and no face, slim five-fingered hands, and a rectangular battery pack (#8A8F96) in its back. Then render a quick preview image from a three-quarter view so I can check it, and give me the download link.
```
**Save as:** 2036-likely.glb

---

## 2046-likely: home-care robot

**A. Turnaround sheet**
```
Using the attached picture as the design reference, create one image: a turnaround sheet of this home-care robot for 3D modelling. Show the robot alone, four times in one row on a pure white background: front view, right side view, back view, and three-quarter front view. Standing, arms slightly forward, empty hands. Same robot, same size and proportions in every view, orthographic, even flat lighting, no shadows, whole body visible, nothing cropped. No towel, no table, no armchair, no props, no text, no labels, no logos. The robot: a rounded humanoid about 1.2 m tall, covered in warm off-white knit fabric with soft padded limbs, a large round head with two gentle glowing eyes and no other facial features, and slim tactile hands.
```

**B. Built with code**
```
Use Python to build a low-poly 3D model of this home-care robot from simple shapes (boxes, cylinders, spheres, capsules) and export it as a .glb file I can download. Use the trimesh library if it is available; otherwise write the glTF yourself with numpy. Rules: real-world size in metres (height about 1.2 m), Y axis up, standing on the floor at the origin, under 20,000 triangles, plain PBR colours, every part named (head, eye_left, eye_right, torso, arm_left, and so on). The robot: a rounded, friendly body with soft padded limbs in warm off-white knit fabric (#EFE8DC, rough, not metallic), a large round head with two softly glowing eyes (#9FD3FF, emissive) and no other facial features, and slim hands (#D9D2C5). Then render a quick preview image from a three-quarter view so I can check it, and give me the download link.
```
**Save as:** 2046-likely.glb

---

## 2046-hopeful: open modular four-legged robot (one robot only)

**A. Turnaround sheet**
```
Using the attached picture as the design reference, create one image: a turnaround sheet of the four-legged robot only, for 3D modelling. Show it alone, four times in one row on a pure white background: front view, right side view, back view, and three-quarter front view. Same robot, same size and proportions in every view, orthographic, even flat lighting, no shadows, whole robot visible, nothing cropped. No second robot, no toolbox, no plinth, no props, no text, no labels, no logos. The robot: a dog-sized four-legged robot built from identical visible joint modules in recycled grey aluminium, with mismatched teal and orange body panels, and light mud splashes on its feet.
```

**B. Built with code**
```
Use Python to build a low-poly 3D model of this four-legged robot from simple shapes (boxes, cylinders, spheres, capsules) and export it as a .glb file I can download. Use the trimesh library if it is available; otherwise write the glTF yourself with numpy. Rules: real-world size in metres (about 0.9 m long and 0.6 m tall), Y axis up, standing on the floor at the origin, under 20,000 triangles, plain PBR colours, every part named (body, panel_teal, panel_orange, leg_front_left_upper, joint_module_1, and so on). The robot: a box-shaped body, four legs made of identical cylindrical joint modules in grey aluminium (#9DA3AA, metallic), mismatched body panels in teal (#2A9D8F) and orange (#E76F51), and brown mud on the feet (#6B4F3A). Then render a quick preview image from a three-quarter view so I can check it, and give me the download link.
```
**Save as:** 2046-hopeful.glb

---

## 2046-worst: locked home robot (one robot only)

**A. Turnaround sheet**
```
Using the attached picture as the design reference, create one image: a turnaround sheet of one of these robots, for 3D modelling. Show it alone, four times in one row on a pure white background: front view, right side view, back view, and three-quarter front view. Standing motionless, arms hanging down. Same robot, same size and proportions in every view, orthographic, even flat lighting, no shadows, whole body visible, nothing cropped. No other robots, no dust sheet, no floor, no props, no text, no labels, no logos. The robot: a fabric-covered home humanoid, its pale fabric faded and dusty, its head light dark, and a sealed, screwed-shut panel on its back.
```

**B. Built with code**
```
Use Python to build a low-poly 3D model of this humanoid robot from simple shapes (boxes, cylinders, spheres, capsules) and export it as a .glb file I can download. Use the trimesh library if it is available; otherwise write the glTF yourself with numpy. Rules: real-world size in metres (height about 1.7 m), Y axis up, standing on the floor at the origin, arms hanging down, under 20,000 triangles, plain PBR colours, every part named (head, dead_light, torso, sealed_back_panel, screw_1, and so on). The robot: a humanoid body in faded, dusty pale fabric (#B5B1A8, rough, not metallic), a round head with a dark, switched-off light (#3A3A3A), and a flat sealed panel on its back (#7D7D7D) held by visible screws. Then render a quick preview image from a three-quarter view so I can check it, and give me the download link.
```
**Save as:** 2046-worst.glb
