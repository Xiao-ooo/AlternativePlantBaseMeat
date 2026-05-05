# Plate & Planet · 盘与星球

**A Chinese-American food and climate education simulator**

> *Build a full day of meals. Discover what your plate costs the planet.*

Created by **Xiao Xing**
© 2024–2025 Xiao Xing. All rights reserved.

---

## Overview

**Plate & Planet** (盘与星球) is an interactive, single-page educational web application that invites users to build a complete day of Chinese-American meals — breakfast, lunch, and dinner — while tracking the real environmental, nutritional, and financial cost of every choice. Every traditional dish is paired with an authentic plant-based twin so users can directly compare flavor heritage with climate impact.

The project sits at the intersection of food culture, environmental science, and food justice. It is not simply a diet tracker. It asks a harder question: *Was your choice shaped by preference — or by what was familiar, available, and affordable?*

---

## Features

### Interactive Meal Planner
- **36 authentic Chinese dishes** across breakfast, lunch, and dinner — each individually researched with accurate 2024 US Chinese restaurant pricing
- Every dish has a direct **plant-based counterpart** (e.g., Lap Cheong Congee → Plant-Based Lap Cheong Congee; Hong Shao Rou → Braised Jackfruit)
- **Live budget tracker** deducted in real time as meals are selected
- **Protein accumulation tracker** compared against a user-defined daily goal
- **CO₂ running total** updated with each selection

### Setup & Personalization
- **Four budget tiers** — $30 (经济 Tight), $50 (标准 Standard), $70 (充裕 Comfortable), $100 (丰盛 Generous)
- **Three protein goals** based on activity level — Sedentary (50g), Moderate (80g), Active (120g)
- **Cultural awareness question** — gauges whether the user has encountered plant-based Chinese alternatives, shaping the reflection text on the results page

### Results Page
A richly designed analysis page that renders after the user finalizes their day:

| Section | What It Shows |
|---|---|
| **Dark Hero** | Animated eco score ring (0–100), five inline KPIs: money spent, protein, estimated calories, CO₂ today, plant vs. meat count |
| **Stat Cards (4-col)** | Budget used, protein vs. goal, CO₂ vs. average diet, eco score — each with color-coded status and animated progress bar |
| **Body Impact Panel** | Estimated daily calories vs. 2,000 kcal DV, animated macro stacked bar (protein / carbs / fat), individual macro rows with grams and % Daily Value, contextual health chips |
| **Climate Impact Panel** | CO₂ big-number display, three-way comparison bar chart (your plan vs. average US diet vs. full plant-based), miles-not-driven equivalency |
| **Spending Breakdown** | Stacked bar chart by meal showing plant vs. meat spending side by side |
| **Meal Plan** | Full list of selected dishes grouped by meal, each with calorie, protein, carbs, and color-coded CO₂ pills |
| **Reflection** | Personalized paragraph shaped by the user's awareness response, plant/meat ratio, protein gap, and budget outcome |

### Educational Scroll Sections
Below the hero on the home screen, three full-width sections teach the science behind the simulator before the user begins:

1. **Carbon Cost of Food** — bar chart comparing CO₂ per kg of protein: beef (27 kg), pork (7.6 kg), chicken (5.9 kg), tofu (1.6 kg), jackfruit (0.9 kg). Source: Poore & Nemecek (2018), *Science*.
2. **Access & Income** — three stat callouts on the unequal distribution of plant-based alternatives: 78% sold in higher-income zip codes; 2× price premium of Impossible Pork; 36% of income spent on food by households under $30k/year.
3. **Deep Cultural Roots** — historical context cards on tofu (Han Dynasty, 206 BCE), Buddha's Delight (Tang Dynasty), and Buddhist temple cuisine (Song Dynasty) — arguing that plant-based eating is not foreign to Chinese food culture, it is foundational.

### Animations & Visual Design
- **Scroll progress bar** — thin gradient line at the top of the viewport tracking how far through the educational sections the user has scrolled
- **Parallax hero** — heading drifts at 0.16× scroll speed using `requestAnimationFrame`
- **Directional scroll reveals** — carbon section slides in from the left, access section from the right, culture section scales in with a spring easing (`cubic-bezier(0.34, 1.38, 0.64, 1)`)
- **Stagger animations** — bar chart rows, stat cards, and cultural history cards each enter with 130ms cascade delays
- **Count-up numbers** — all statistics animate from 0 to their target values when they enter the viewport
- **Result page orchestration** — stat cards stagger in at 60ms intervals, panels fade up sequentially, macro bars expand, CO₂ comparison bars animate, and meal rows slide in from the left in a 55ms cascade

---

## Dish Catalogue

### Breakfast · 早餐 🌅

| Plant-Based | Traditional |
|---|---|
| Plant-Based Lap Cheong Congee 植物腊肠粥 | Lap Cheong Congee 腊肠粥 |
| Impossible Pork Bao 素猪肉包 | Char Siu Bao 叉烧包 |
| Silken Tofu Congee 豆腐粥 | Pork & Century Egg Congee 皮蛋瘦肉粥 |
| Vegetarian Jianbing 素煎饼 | Pork & Egg Jianbing 猪肉鸡蛋煎饼 |
| Crystal Veggie Dumpling 蒸素饺 | Xiao Long Bao 小笼包 |
| Black Sesame Tang Yuan 黑芝麻汤圆 | Siu Mai (Pork & Shrimp) 猪肉烧卖 |

### Lunch · 午餐 ☀️

| Plant-Based | Traditional |
|---|---|
| Beyond Char Siu Fried Rice 素叉烧炒饭 | Char Siu Fried Rice 叉烧炒饭 |
| Mapo Tofu (No Meat) 素麻婆豆腐 | Mapo Tofu with Pork 麻婆豆腐 |
| King Oyster Mushroom Stir-Fry 杏鲍菇炒 | Pork Belly Stir-Fry 五花肉炒 |
| Red-Braised Tofu 红烧豆腐 | Braised Pork Spare Ribs 红烧排骨 |
| Dan Dan Noodles (Vegan) 素担担面 | Dan Dan Noodles with Pork 担担面 |
| Smashed Cucumber & Tofu 拍黄瓜豆腐 | Char Siu Noodle Soup 叉烧汤面 |

### Dinner · 晚餐 🌙

| Plant-Based | Traditional |
|---|---|
| Impossible Pork Dumplings 素猪肉饺子 | Traditional Pork Dumplings 猪肉饺子 |
| Braised Jackfruit (Red-Braised Style) 红烧菠萝蜜 | Hong Shao Rou 红烧肉 |
| Mushroom & Tofu Hot Pot 菌菇豆腐锅 | Pork Bone Hot Pot 猪骨汤锅 |
| Buddha's Delight 罗汉斋 | Dongpo Pork 东坡肉 |
| Yu Xiang Eggplant 鱼香茄子 | Twice-Cooked Pork 回锅肉 |
| Steamed Tofu with Chili Soy 香辣蒸豆腐 | Lion's Head Meatballs 狮子头 |

---

## Technology

Plate & Planet is built entirely with **vanilla HTML, CSS, and JavaScript** — no frameworks, no build tools, no dependencies beyond three external resources:

| Resource | Purpose |
|---|---|
| [Three.js](https://threejs.org/) (r128, CDN) | Animated crystal network background on the 3D canvas |
| [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) | Primary UI typeface (Google Fonts) |
| [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) | Data display, labels, and monospace elements (Google Fonts) |

### Architecture

```
index.html      — Single HTML file; all four screens (intro, setup, meals, result)
                  exist simultaneously in the DOM and are shown/hidden via JS
style.css       — All styling including animations, theme variables, and responsive
                  layout (~1,400+ lines)
script.js       — All application logic: game state, meal data, USDA nutrition bundle,
                  chart builders, animation engine, and result computation (~1,400+ lines)
favicon.svg     — Custom SVG favicon
```

### Key Technical Patterns

**Screen routing** — a single `goTo(id)` function swaps the `active` class between `.screen` elements, animating the transition with CSS.

**Eco score** — composite of plant-food ratio (52%) and CO₂-vs-average-diet reduction (48%), clamped 0–100:
```js
Math.min(100, Math.round(plantRatio * 52 + co2Score * 48))
```

**Nutrition estimation** — since individual menu items do not carry full macro data, `getMacros(item)` uses food type (plant vs. meat), declared protein, and price as proxies to estimate calories, carbohydrates, fat, fiber, and saturated fat. These are educational approximations, not clinical values.

**Bundled USDA data** — nutritional reference values for 18 ingredient categories are pre-bundled from the USDA SR Legacy database (`api.nal.usda.gov`) so the application works without live API calls. A live API fallback using `DEMO_KEY` is included.

**IntersectionObserver animations** — scroll reveals, stagger cascades, and count-up triggers are all driven by `IntersectionObserver` with no scroll event listeners, keeping the home page smooth at 60fps.

**SVG eco score ring** — the circular score indicator on the result page is an inline SVG `<circle>` with `stroke-dasharray` animated from 0 to its target length via CSS transition on a 1.4-second ease curve.

---

## Data Sources

| Data | Source |
|---|---|
| CO₂ emissions per kg protein | Poore & Nemecek (2018), *Reducing food's environmental impacts through producers and consumers*, **Science** vol. 360 |
| CO₂ comparisons (Our World in Data) | Ritchie, H. & Roser, M. (2020), *Environmental impacts of food production*, OurWorldInData.org |
| Average US diet CO₂ (7.0 kg/day) | Clark et al. (2019), *Multiple health and environmental impacts of foods*, PNAS |
| Plant-based diet CO₂ (1.8 kg/day) | Springmann et al. (2018), *Options for keeping the food system within environmental limits*, Nature |
| Food access statistics | USDA Food Access Research Atlas; EWG Food Scores; Bureau of Labor Statistics Consumer Expenditure Survey |
| Ingredient nutrition values | USDA FoodData Central SR Legacy database |
| Dish prices | 2024 US Chinese restaurant survey averages (takeout/casual dining) |

---

## Running the Project

No build step required.

```bash
# Clone or download the project folder, then open in a browser:
open index.html

# Or serve locally to avoid any CORS restrictions:
python3 -m http.server 8080
# → http://localhost:8080
```

All assets are self-contained. The only network requests are to Google Fonts CDN (typefaces) and Three.js CDN on first load.

---

## Project Structure

```
Food Climate Final/
├── index.html        — App shell and all screen markup
├── style.css         — Complete stylesheet and animation system
├── script.js         — Application logic, meal data, and result engine
├── favicon.svg       — Site icon
└── README.md         — This file
```

---

## Educational Intent

Plate & Planet was designed as an educational tool, not a diet app. Its goals are:

1. **Make the invisible visible** — the carbon cost of food is real but abstract. Showing it meal by meal, in dollars and kilograms, makes it tangible.

2. **Respect cultural context** — plant-based eating is often presented as a new Western trend. This project argues the opposite: Chinese cuisine has a 2,000-year tradition of sophisticated plant-based cooking rooted in Buddhist philosophy, temple cuisine, and ingredient ingenuity.

3. **Interrogate access, not just choice** — the project does not moralize. It acknowledges that sustainable eating is not equally available to everyone, and that price, geography, and cultural familiarity all shape what a "choice" actually looks like in practice.

4. **Preserve flavor identity** — every plant-based dish in the simulator is a culturally authentic counterpart to its traditional version, not a generic substitute. The goal is to show that changing what you eat does not mean abandoning who you are.

---

## License & Copyright

© 2024–2025 **Xiao Xing**. All rights reserved.

This project — including all source code, design, educational copy, dish research, data curation, and visual assets — was created by Xiao Xing. No part of this project may be reproduced, distributed, modified, or used commercially without explicit written permission from the author.

The bundled USDA nutritional data is sourced from the public-domain USDA FoodData Central database. CO₂ emissions data is cited from peer-reviewed academic sources as noted above. Three.js is used under the MIT License.

---

## Author

**Xiao Xing**
食 · 气候 · 文化 — Food · Climate · Culture

*"You cannot choose what you don't know exists — and price, location, and cultural familiarity all filter your options long before you reach the menu."*
