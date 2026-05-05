/* ══════════════════════════════════════════════════════
   PLATE & PLANET — Script
   Three.js crystal network · Tab navigation · Game logic
══════════════════════════════════════════════════════ */

// ── State ────────────────────────────────────────────
let startBudget = 50;
let budget      = 50;
let protein     = 0;
let co2Total    = 0;
let goal        = 80;
let awareness   = 'yes';
let selected    = {};
let activeTab   = 'Breakfast';

const AVG_DIET_CO2   = 7.0;
const PLANT_DIET_CO2 = 1.8;

// ── Meal Data ────────────────────────────────────────
const MEALS = {
  Breakfast: {
    emoji: '🌅',
    foods: [
      // Prices: 2024 US Chinese restaurant averages (takeout/casual dining)
      { id:'b1',  name:'Plant-Based Lap Cheong Congee', zh:'植物腊肠粥',
        emoji:'🌱', price:8,  protein:12, co2:0.35, type:'plant',
        desc:'Rice porridge with plant-based Chinese sausage, ginger & scallion',
        nutritionQuery:'sausage meatless cooked' },
      { id:'b2',  name:'Lap Cheong Congee', zh:'腊肠粥',
        emoji:'🥣', price:7,  protein:13, co2:1.8,  type:'meat',
        desc:'Traditional rice porridge with dried Chinese pork sausage',
        nutritionQuery:'pork sausage fresh cooked' },
      { id:'b3',  name:'Impossible Pork Bao', zh:'素猪肉包',
        emoji:'🥟', price:10, protein:14, co2:0.3,  type:'plant',
        desc:'Fluffy steamed bun with seasoned plant-based pork filling',
        nutritionQuery:'tofu firm prepared calcium sulfate' },
      { id:'b4',  name:'Char Siu Bao', zh:'叉烧包',
        emoji:'🫓', price:8,  protein:15, co2:1.5,  type:'meat',
        desc:'Classic BBQ pork steamed bun — a beloved dim sum staple',
        nutritionQuery:'pork fresh loin roasted' },
      { id:'b5',  name:'Silken Tofu Congee', zh:'豆腐粥',
        emoji:'🍶', price:6,  protein:10, co2:0.10, type:'plant',
        desc:'Light rice porridge with silken tofu, ginger & sesame oil',
        nutritionQuery:'tofu silken soft' },
      { id:'b6',  name:'Pork & Century Egg Congee', zh:'皮蛋瘦肉粥',
        emoji:'🥚', price:8,  protein:14, co2:1.2,  type:'meat',
        desc:'Cantonese-style congee with lean pork slices & preserved egg',
        nutritionQuery:'pork fresh leg cooked' },
      { id:'b7',  name:'Vegetarian Jianbing', zh:'素煎饼',
        emoji:'🫔', price:8,  protein:9,  co2:0.12, type:'plant',
        desc:"Thin crispy crepe with hoisin, scallion, sesame & crispy wonton — China's iconic street breakfast",
        nutritionQuery:'pancake whole wheat' },
      { id:'b8',  name:'Pork & Egg Jianbing', zh:'猪肉鸡蛋煎饼',
        emoji:'🥞', price:9,  protein:16, co2:1.6,  type:'meat',
        desc:'Beijing street crepe loaded with minced pork, egg, crispy fritter & spicy doubanjiang',
        nutritionQuery:'pork egg omelet cooked' },
      { id:'b9',  name:'Crystal Veggie Dumpling', zh:'蒸素饺',
        emoji:'🥬', price:9,  protein:8,  co2:0.14, type:'plant',
        desc:'Translucent har gow-style dumplings filled with chives, mushroom & glass noodles',
        nutritionQuery:'mushrooms shiitake cooked' },
      { id:'b10', name:'Xiao Long Bao', zh:'小笼包',
        emoji:'🫙', price:11, protein:16, co2:1.7,  type:'meat',
        desc:'Shanghai soup dumplings — thin skin, seasoned pork filling, scalding broth inside',
        nutritionQuery:'pork ground cooked' },
      { id:'b11', name:'Black Sesame Tang Yuan', zh:'黑芝麻汤圆',
        emoji:'🖤', price:5,  protein:6,  co2:0.08, type:'plant',
        desc:'Soft glutinous rice balls filled with rich black sesame paste, served in warm ginger syrup',
        nutritionQuery:'sesame seeds whole dried' },
      { id:'b12', name:'Siu Mai (Pork & Shrimp)', zh:'猪肉烧卖',
        emoji:'🍢', price:9,  protein:17, co2:1.9,  type:'meat',
        desc:'Open-top dim sum parcels of minced pork, shrimp & water chestnut, topped with roe',
        nutritionQuery:'pork sausage fresh cooked' },
    ]
  },
  Lunch: {
    emoji: '☀️',
    foods: [
      // Prices: 2024 US Chinese restaurant averages
      { id:'l1',  name:'Beyond Char Siu Fried Rice', zh:'素叉烧炒饭',
        emoji:'🌿', price:14, protein:17, co2:0.45, type:'plant',
        desc:'Wok-fried rice with plant-based BBQ pork, egg & scallion',
        nutritionQuery:'sausage meatless cooked' },
      { id:'l2',  name:'Char Siu Fried Rice', zh:'叉烧炒饭',
        emoji:'🍳', price:12, protein:19, co2:2.8,  type:'meat',
        desc:'Classic Cantonese BBQ pork fried rice — smoky, wok-charred & savory',
        nutritionQuery:'pork fresh loin roasted' },
      { id:'l3',  name:'Mapo Tofu (No Meat)', zh:'素麻婆豆腐',
        emoji:'🌶️', price:12, protein:13, co2:0.2,  type:'plant',
        desc:'Silken tofu in Sichuan spiced doubanjiang bean paste — naturally plant-based',
        nutritionQuery:'tofu firm' },
      { id:'l4',  name:'Mapo Tofu with Pork', zh:'麻婆豆腐',
        emoji:'🍲', price:13, protein:20, co2:1.9,  type:'meat',
        desc:'Traditional Chengdu recipe with minced pork & tofu in numbing spiced sauce',
        nutritionQuery:'pork ground cooked' },
      { id:'l5',  name:'King Oyster Mushroom Stir-Fry', zh:'杏鲍菇炒',
        emoji:'🍄', price:13, protein:8,  co2:0.10, type:'plant',
        desc:'Thick-cut king oyster mushrooms in garlic oyster sauce with bok choy',
        nutritionQuery:'mushrooms oyster raw' },
      { id:'l6',  name:'Pork Belly Stir-Fry', zh:'五花肉炒',
        emoji:'🥘', price:15, protein:22, co2:2.5,  type:'meat',
        desc:'Caramelized pork belly slices with garlic, ginger & seasonal greens',
        nutritionQuery:'pork fresh belly raw' },
      { id:'l7',  name:'Red-Braised Tofu', zh:'红烧豆腐',
        emoji:'🟫', price:11, protein:12, co2:0.18, type:'plant',
        desc:'Firm tofu slow-braised in soy, rock sugar & five-spice — a vegetarian homage to red-braised pork',
        nutritionQuery:'tofu firm' },
      { id:'l8',  name:'Braised Pork Spare Ribs', zh:'红烧排骨',
        emoji:'🍖', price:16, protein:24, co2:3.2,  type:'meat',
        desc:'Cantonese sweet-soy braised ribs with rock sugar, Shaoxing wine & star anise',
        nutritionQuery:'pork spareribs cooked' },
      { id:'l9',  name:'Dan Dan Noodles (Vegan)', zh:'素担担面',
        emoji:'🍜', price:11, protein:11, co2:0.22, type:'plant',
        desc:'Sichuan noodles in sesame-chili broth with peanuts, ya cai & crispy soy crumbles',
        nutritionQuery:'noodles chinese chow mein' },
      { id:'l10', name:'Dan Dan Noodles with Pork', zh:'担担面',
        emoji:'🥢', price:12, protein:18, co2:1.8,  type:'meat',
        desc:'Classic Chengdu dan dan noodles crowned with crispy minced pork & preserved mustard greens',
        nutritionQuery:'pork ground cooked' },
      { id:'l11', name:'Smashed Cucumber & Tofu', zh:'拍黄瓜豆腐',
        emoji:'🥒', price:9,  protein:9,  co2:0.09, type:'plant',
        desc:'Chilled smashed cucumber with silken tofu in garlic-chili sesame dressing',
        nutritionQuery:'tofu silken soft' },
      { id:'l12', name:'Char Siu Noodle Soup', zh:'叉烧汤面',
        emoji:'🍝', price:13, protein:21, co2:2.2,  type:'meat',
        desc:'Cantonese BBQ pork over springy egg noodles in a rich pork bone broth',
        nutritionQuery:'pork fresh loin roasted' },
    ]
  },
  Dinner: {
    emoji: '🌙',
    foods: [
      // Prices: 2024 US Chinese restaurant averages
      { id:'d1',  name:'Impossible Pork Dumplings', zh:'素猪肉饺子',
        emoji:'🥟', price:14, protein:17, co2:0.4,  type:'plant',
        desc:'Hand-folded jiaozi with plant-based pork & napa cabbage filling',
        nutritionQuery:'sausage meatless cooked' },
      { id:'d2',  name:'Traditional Pork Dumplings', zh:'猪肉饺子',
        emoji:'🫔', price:11, protein:20, co2:2.2,  type:'meat',
        desc:'Classic pork & cabbage jiaozi — the centerpiece of a Chinese family table',
        nutritionQuery:'pork ground cooked' },
      { id:'d3',  name:'Braised Jackfruit (Red-Braised Style)', zh:'红烧菠萝蜜',
        emoji:'🫙', price:12, protein:10, co2:0.15, type:'plant',
        desc:'Young jackfruit in soy, sugar & rice wine — mirrors the pull-apart texture of 红烧肉',
        nutritionQuery:'jackfruit raw' },
      { id:'d4',  name:'Hong Shao Rou', zh:'红烧肉',
        emoji:'🥩', price:16, protein:22, co2:3.8,  type:'meat',
        desc:'Chairman Mao\'s favourite — pork belly slow-braised in soy, sugar & Shaoxing wine',
        nutritionQuery:'pork fresh belly raw' },
      { id:'d5',  name:'Mushroom & Tofu Hot Pot', zh:'菌菇豆腐锅',
        emoji:'🫕', price:15, protein:14, co2:0.15, type:'plant',
        desc:'Kombu-mushroom broth with tofu puffs, enoki, shiitake & leafy greens',
        nutritionQuery:'tofu firm prepared calcium sulfate' },
      { id:'d6',  name:'Pork Bone Hot Pot', zh:'猪骨汤锅',
        emoji:'🍖', price:19, protein:24, co2:3.5,  type:'meat',
        desc:'Eight-hour pork bone broth with seasonal vegetables, glass noodles & dipping sauce',
        nutritionQuery:'pork spareribs cooked' },
      { id:'d7',  name:"Buddha's Delight", zh:'罗汉斋',
        emoji:'🪷', price:14, protein:11, co2:0.12, type:'plant',
        desc:'18-ingredient Buddhist stew — tofu skin, lotus root, black mushrooms, lily buds & glass noodles',
        nutritionQuery:'tofu firm prepared calcium sulfate' },
      { id:'d8',  name:'Dongpo Pork', zh:'东坡肉',
        emoji:'🫙', price:17, protein:20, co2:3.6,  type:'meat',
        desc:'Song Dynasty recipe: pork belly braised until silk-soft, glazed in soy & Shaoxing wine',
        nutritionQuery:'pork fresh belly raw' },
      { id:'d9',  name:'Yu Xiang Eggplant', zh:'鱼香茄子',
        emoji:'🍆', price:12, protein:7,  co2:0.10, type:'plant',
        desc:'Silky wok-charred eggplant in Sichuan garlic-ginger-chili fish-fragrant sauce — no fish',
        nutritionQuery:'eggplant cooked boiled drained' },
      { id:'d10', name:'Twice-Cooked Pork', zh:'回锅肉',
        emoji:'🥬', price:14, protein:21, co2:2.9,  type:'meat',
        desc:'Sichuan classic: pork belly boiled then wok-fried with leek, capsicum & spicy bean paste',
        nutritionQuery:'pork fresh belly raw' },
      { id:'d11', name:'Steamed Tofu with Chili Soy', zh:'香辣蒸豆腐',
        emoji:'🌶️', price:9,  protein:12, co2:0.10, type:'plant',
        desc:'Silken tofu steamed and draped in fresh chili, minced garlic, soy sauce & sesame oil',
        nutritionQuery:'tofu silken soft' },
      { id:'d12', name:"Lion's Head Meatballs", zh:'狮子头',
        emoji:'🍡', price:15, protein:23, co2:2.8,  type:'meat',
        desc:'Jiangnan-style giant pork meatballs braised in clear broth with napa cabbage',
        nutritionQuery:'pork ground cooked' },
    ]
  }
};

// ── Bundled USDA SR Legacy data (per 100 g) ──────────
// Pre-fetched from api.nal.usda.gov so the app works without live API calls.

const NUTRITION_BUNDLE = {
  'sausage meatless cooked': {
    name: 'Meatless sausage, cooked', dataType: 'SR Legacy',
    nutrients: { calories: 172, protein: 16.3, fat: 8.1, carbs: 7.9, fiber: 1.8, sodium: 697 }
  },
  'pork sausage fresh cooked': {
    name: 'Pork sausage, fresh, cooked', dataType: 'SR Legacy',
    nutrients: { calories: 325, protein: 19.4, fat: 27.3, carbs: 0.9, fiber: 0, sodium: 758 }
  },
  'tofu firm prepared calcium sulfate': {
    name: 'Tofu, firm, prepared with calcium sulfate', dataType: 'SR Legacy',
    nutrients: { calories: 76, protein: 8.1, fat: 4.8, carbs: 1.9, fiber: 0.3, sodium: 7 }
  },
  'pork fresh loin roasted': {
    name: 'Pork, fresh, loin, whole, roasted', dataType: 'SR Legacy',
    nutrients: { calories: 215, protein: 26.9, fat: 11.1, carbs: 0, fiber: 0, sodium: 62 }
  },
  'tofu silken soft': {
    name: 'Tofu, silken, soft', dataType: 'SR Legacy',
    nutrients: { calories: 55, protein: 4.8, fat: 2.7, carbs: 2.5, fiber: 0, sodium: 5 }
  },
  'pork fresh leg cooked': {
    name: 'Pork, fresh, leg (ham), whole, roasted', dataType: 'SR Legacy',
    nutrients: { calories: 237, protein: 29.1, fat: 12.6, carbs: 0, fiber: 0, sodium: 71 }
  },
  'pancake whole wheat': {
    name: 'Pancakes, whole wheat', dataType: 'SR Legacy',
    nutrients: { calories: 227, protein: 7.9, fat: 9.0, carbs: 29.7, fiber: 2.2, sodium: 515 }
  },
  'pork egg omelet cooked': {
    name: 'Egg omelet with pork', dataType: 'SR Legacy',
    nutrients: { calories: 185, protein: 13.6, fat: 14.1, carbs: 0.8, fiber: 0, sodium: 276 }
  },
  'mushrooms shiitake cooked': {
    name: 'Mushrooms, shiitake, cooked, without salt', dataType: 'SR Legacy',
    nutrients: { calories: 44, protein: 1.6, fat: 0.2, carbs: 11.3, fiber: 1.8, sodium: 6 }
  },
  'pork ground cooked': {
    name: 'Pork, ground, cooked', dataType: 'SR Legacy',
    nutrients: { calories: 297, protein: 25.7, fat: 20.8, carbs: 0, fiber: 0, sodium: 82 }
  },
  'sesame seeds whole dried': {
    name: 'Seeds, sesame seeds, whole, dried', dataType: 'SR Legacy',
    nutrients: { calories: 573, protein: 17.7, fat: 49.7, carbs: 23.5, fiber: 11.8, sodium: 11 }
  },
  'tofu firm': {
    name: 'Tofu, firm', dataType: 'SR Legacy',
    nutrients: { calories: 76, protein: 8.1, fat: 4.8, carbs: 1.9, fiber: 0.3, sodium: 7 }
  },
  'mushrooms oyster raw': {
    name: 'Mushrooms, oyster, raw', dataType: 'SR Legacy',
    nutrients: { calories: 33, protein: 3.3, fat: 0.4, carbs: 6.1, fiber: 2.3, sodium: 18 }
  },
  'pork fresh belly raw': {
    name: 'Pork, fresh, belly, raw', dataType: 'SR Legacy',
    nutrients: { calories: 518, protein: 9.3, fat: 53.0, carbs: 0, fiber: 0, sodium: 40 }
  },
  'pork spareribs cooked': {
    name: 'Pork, fresh, spareribs, cooked, roasted', dataType: 'SR Legacy',
    nutrients: { calories: 397, protein: 29.1, fat: 30.3, carbs: 0, fiber: 0, sodium: 93 }
  },
  'noodles chinese chow mein': {
    name: 'Noodles, chinese, chow mein', dataType: 'SR Legacy',
    nutrients: { calories: 237, protein: 5.8, fat: 10.4, carbs: 33.0, fiber: 1.8, sodium: 402 }
  },
  'jackfruit raw': {
    name: 'Jackfruit, raw', dataType: 'SR Legacy',
    nutrients: { calories: 95, protein: 1.7, fat: 0.6, carbs: 23.3, fiber: 1.5, sodium: 3 }
  },
  'eggplant cooked boiled drained': {
    name: 'Eggplant, cooked, boiled, drained, without salt', dataType: 'SR Legacy',
    nutrients: { calories: 35, protein: 0.8, fat: 0.2, carbs: 8.6, fiber: 2.5, sodium: 1 }
  },
};

// ── USDA FoodData Central API (fallback) ─────────────
const USDA_KEY   = 'DEMO_KEY';
const _nutrCache = {};
const NUTR_IDS   = { 1008:'calories', 1003:'protein', 1004:'fat', 1005:'carbs', 1079:'fiber', 1093:'sodium' };

async function fetchNutrition(query) {
  // Use bundled data first — works offline, no rate limits
  if (NUTRITION_BUNDLE[query]) return NUTRITION_BUNDLE[query];

  // Fallback: live API (for any future foods not in the bundle)
  const cKey = 'pp_nutr3_' + query;
  if (_nutrCache[cKey]) return _nutrCache[cKey];
  try {
    const stored = localStorage.getItem(cKey);
    if (stored) { _nutrCache[cKey] = JSON.parse(stored); return _nutrCache[cKey]; }
  } catch(e) {}
  try {
    const url = `https://api.nal.usda.gov/fdc/v1/foods/search?query=${encodeURIComponent(query)}&dataType=Foundation,SR%20Legacy&pageSize=1&api_key=${USDA_KEY}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(res.status);
    const json = await res.json();
    if (!json.foods?.length) return null;
    const f = json.foods[0];
    const nutrients = {};
    (f.foodNutrients || []).forEach(n => {
      const k = NUTR_IDS[n.nutrientId];
      if (k) nutrients[k] = Math.round(n.value * 10) / 10;
    });
    const result = { name: f.description, fdcId: f.fdcId, dataType: f.dataType, nutrients };
    _nutrCache[cKey] = result;
    try { localStorage.setItem(cKey, JSON.stringify(result)); } catch(e) {}
    return result;
  } catch(e) {
    return null;
  }
}

// ── Individual nutrition panel per card ──────────────

function buildSingleNutrPanel(food, data) {
  const typeColor = food.type === 'plant' ? 'var(--neon)' : 'var(--amber)';
  const maxV = { calories:700, protein:55, fat:50, carbs:80, fiber:15, sodium:2000 };
  const closeFn = `event.stopPropagation();` +
    `document.getElementById('nutr-${food.id}').classList.remove('open');` +
    `document.getElementById('card-${food.id}').classList.remove('nutr-open');`;

  if (!data) return `
    <div class="nps-inner">
      <div class="nps-header">
        <div class="nps-title">USDA Nutrition Facts</div>
        <button class="npc-close" onclick="${closeFn}">✕</button>
      </div>
      <div class="npc-nodata">USDA data unavailable<br>
        <small>API offline or rate limited (30 req/hr on DEMO_KEY)</small></div>
    </div>`;

  const n = data.nutrients;
  const row = (lbl, key, unit) => {
    if (n[key] === undefined) return '';
    const pct = Math.min(100, (n[key] / maxV[key]) * 100);
    return `<div class="npc-row">
      <div class="npc-label">${lbl}</div>
      <div class="npc-track"><div class="npc-fill" style="width:${pct}%;background:${typeColor};opacity:0.68"></div></div>
      <div class="npc-val">${n[key]}${unit}</div>
    </div>`;
  };

  return `
    <div class="nps-inner">
      <div class="nps-header">
        <div class="nps-title">⊞ Nutrition Facts · USDA FoodData Central · per 100 g</div>
        <button class="npc-close" onclick="${closeFn}">✕ Close</button>
      </div>
      <div class="nps-body">
        <div class="nps-cal-row">
          <div class="nps-cal">${n.calories ?? '—'} <span>kcal</span></div>
          <div class="nps-food-ref">${data.name}</div>
        </div>
        <div class="npc-bars">
          ${row('Protein', 'protein', 'g')}
          ${row('Fat',     'fat',     'g')}
          ${row('Carbs',   'carbs',   'g')}
          ${row('Fiber',   'fiber',   'g')}
          ${row('Sodium',  'sodium',  'mg')}
        </div>
        <div class="npc-footprint">
          <span class="npc-co2">🌍 ${food.co2} kg CO₂e</span>
          <span class="npc-price">＄${food.price} · ${food.protein}g protein</span>
        </div>
      </div>
    </div>`;
}

async function toggleSingleNutr(foodId) {
  const panelEl = document.getElementById('nutr-' + foodId);
  const cardEl  = document.getElementById('card-' + foodId);
  if (!panelEl || !cardEl) return;

  const isOpen = panelEl.classList.contains('open');

  if (isOpen) {
    panelEl.classList.remove('open');
    cardEl.classList.remove('nutr-open');
  } else {
    panelEl.classList.add('open');
    cardEl.classList.add('nutr-open');

    if (!panelEl.dataset.loaded) {
      panelEl.dataset.loaded = '1';
      panelEl.innerHTML = '<div class="npc-loading">Loading nutrition data…</div>';
      const food = JSON.parse(panelEl.dataset.food);
      const data = await fetchNutrition(food.nutritionQuery);
      panelEl.innerHTML = buildSingleNutrPanel(food, data);
    }
  }
}

// ── Three.js — Crystal Network ───────────────────────
function initThreeJS() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const W = window.innerWidth, H = window.innerHeight;
  const scene    = new THREE.Scene();
  const camera   = new THREE.PerspectiveCamera(60, W / H, 0.1, 200);
  camera.position.z = 38;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(W, H);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  // ── Floating wireframe crystals (icosahedra) ──
  const crystals = [];
  const configs = [
    { r: 4.5, pos: [-22,  9, -10] },
    { r: 2.8, pos: [ 20, -7,  -5] },
    { r: 6.0, pos: [  6, 14, -14] },
    { r: 3.2, pos: [-14,-11,  -7] },
    { r: 2.2, pos: [ 28,  6,  -4] },
    { r: 5.0, pos: [-30,  2, -12] },
    { r: 1.8, pos: [ 10, -16, -3] },
  ];

  // Neon green cyber palette
  const crystalColors = [0x00e88e, 0x00cc7a, 0x33ffaa, 0x00b870, 0x55ffbb];

  configs.forEach((cfg, i) => {
    const geo   = new THREE.IcosahedronGeometry(cfg.r, 1);
    const edges = new THREE.EdgesGeometry(geo);
    const mat   = new THREE.LineBasicMaterial({
      color: crystalColors[i % crystalColors.length],
      transparent: true,
      opacity: 0.10 + Math.random() * 0.10
    });
    const mesh = new THREE.LineSegments(edges, mat);
    mesh.position.set(...cfg.pos);
    mesh.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
    mesh.userData.rot = {
      x: (Math.random() - 0.5) * 0.005,
      y: (Math.random() - 0.5) * 0.005,
      z: (Math.random() - 0.5) * 0.003,
    };
    scene.add(mesh);
    crystals.push(mesh);
  });

  // ── Particle field ──
  const P = 160;
  const pPos = new Float32Array(P * 3);
  const pVel = new Float32Array(P * 3);

  for (let i = 0; i < P; i++) {
    pPos[i*3]   = (Math.random() - 0.5) * 90;
    pPos[i*3+1] = (Math.random() - 0.5) * 55;
    pPos[i*3+2] = (Math.random() - 0.5) * 10 - 5;
    pVel[i*3]   = (Math.random() - 0.5) * 0.04;
    pVel[i*3+1] = (Math.random() - 0.5) * 0.04;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  scene.add(new THREE.Points(pGeo, new THREE.PointsMaterial({
    color: 0x00e88e, size: 0.07, transparent: true, opacity: 0.50, sizeAttenuation: true
  })));

  // ── Connection lines (pre-allocated) ──
  const MAX_LINES   = 500;
  const CONNECT_D   = 13;
  const linePos = new Float32Array(MAX_LINES * 6);
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
  lineGeo.setDrawRange(0, 0);
  const lineSegs = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({
    color: 0x00cc78, transparent: true, opacity: 0.10
  }));
  scene.add(lineSegs);

  // ── Mouse ──
  let mx = 0, my = 0;
  window.addEventListener('mousemove', e => {
    mx = (e.clientX / window.innerWidth  - 0.5) * 75;
    my = -(e.clientY / window.innerHeight - 0.5) * 48;
  });

  // ── Animation loop ──
  function animate() {
    requestAnimationFrame(animate);

    // Rotate crystals
    crystals.forEach(c => {
      c.rotation.x += c.userData.rot.x;
      c.rotation.y += c.userData.rot.y;
      c.rotation.z += c.userData.rot.z;
    });

    // Move particles + mouse influence
    const pos = pGeo.attributes.position.array;
    for (let i = 0; i < P; i++) {
      const ix = i*3, iy = i*3+1;
      const dx = mx - pos[ix], dy = my - pos[iy];
      const d2 = dx*dx + dy*dy;
      if (d2 < 700) {
        pVel[ix] += dx * 0.00007;
        pVel[iy] += dy * 0.00007;
      }
      pVel[ix] *= 0.997;
      pVel[iy] *= 0.997;
      pos[ix] += pVel[ix];
      pos[iy] += pVel[iy];
      if (Math.abs(pos[ix]) > 46) pVel[ix] *= -1;
      if (Math.abs(pos[iy]) > 29) pVel[iy] *= -1;
    }
    pGeo.attributes.position.needsUpdate = true;

    // Build connection lines
    let lc = 0;
    for (let i = 0; i < P && lc < MAX_LINES; i++) {
      for (let j = i+1; j < P && lc < MAX_LINES; j++) {
        const dx = pos[i*3]-pos[j*3], dy = pos[i*3+1]-pos[j*3+1];
        if (dx*dx + dy*dy < CONNECT_D*CONNECT_D) {
          const b = lc*6;
          linePos[b]   = pos[i*3];   linePos[b+1] = pos[i*3+1]; linePos[b+2] = pos[i*3+2];
          linePos[b+3] = pos[j*3];   linePos[b+4] = pos[j*3+1]; linePos[b+5] = pos[j*3+2];
          lc++;
        }
      }
    }
    lineGeo.attributes.position.needsUpdate = true;
    lineGeo.setDrawRange(0, lc * 2);

    renderer.render(scene, camera);
  }

  animate();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// ── Navigation ───────────────────────────────────────
const PAGE_LABELS = {
  setup:  'CONFIGURE · 设置',
  meals:  'MEAL PLANNER · 选餐',
  result: 'ANALYSIS · 分析结果',
};

function goTo(id) {
  const outgoing = document.querySelector('.screen.active');

  const activate = () => {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active', 'screen-leaving'));
    document.getElementById(id).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Top nav: show/hide + update label
    const nav = document.getElementById('top-nav');
    if (nav) {
      if (id === 'intro') {
        nav.classList.remove('visible');
        document.body.classList.remove('nav-visible');
      } else {
        nav.classList.add('visible');
        document.body.classList.add('nav-visible');
        const lbl = document.getElementById('top-nav-label');
        if (lbl) lbl.textContent = PAGE_LABELS[id] || '';
      }
    }
  };

  if (outgoing && outgoing.id !== id) {
    outgoing.classList.add('screen-leaving');
    setTimeout(activate, 220);
  } else {
    activate();
  }
}

// ── Counter animation ─────────────────────────────────
function animateCount(el) {
  if (el.dataset.counted) return;
  el.dataset.counted = '1';
  const target = parseFloat(el.dataset.target || el.textContent.replace(/[^0-9.]/g, ''));
  const suffix = el.dataset.suffix || '';
  const prefix = el.dataset.prefix || '';
  if (isNaN(target)) return;
  const duration = 1500;
  let start = null;
  function step(ts) {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = prefix + Math.round(target * ease) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// ── Scroll reveal (IntersectionObserver) ─────────────
function initScrollReveal() {
  // Reveal the main section containers
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const target = entry.target;
      target.classList.add('revealed');

      // Animate bar chart fills
      target.querySelectorAll('[data-w]').forEach(el => {
        setTimeout(() => { el.style.width = el.dataset.w; }, 120);
      });

      // Stagger any .stagger-item children
      target.querySelectorAll('.stagger-item').forEach((item, i) => {
        setTimeout(() => {
          item.classList.add('revealed');
          // Trigger count-up on numbers inside stagger items
          item.querySelectorAll('.count-up').forEach(animateCount);
        }, 80 + i * 130);
      });

      // Count-up for direct .count-up children (footer stats)
      target.querySelectorAll(':scope > .count-up').forEach(animateCount);

      obs.unobserve(target);
    });
  }, { threshold: 0.10 });

  document.querySelectorAll('.reveal-on-scroll').forEach(el => obs.observe(el));

  // Also stagger the footer stats (they're not inside reveal-on-scroll)
  const footerObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('.stagger-item').forEach((item, i) => {
        setTimeout(() => {
          item.classList.add('revealed');
          item.querySelectorAll('.count-up').forEach(animateCount);
        }, i * 150);
      });
      footerObs.unobserve(entry.target);
    });
  }, { threshold: 0.2 });

  const footer = document.querySelector('.intro-footer');
  if (footer) footerObs.observe(footer);
}

// ── Parallax hero ─────────────────────────────────────
function initParallax() {
  const heading = document.querySelector('.intro-heading');
  if (!heading) return;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        if (document.getElementById('intro').classList.contains('active')) {
          const y = window.scrollY;
          heading.style.transform = `translateY(${y * 0.16}px)`;
        } else {
          heading.style.transform = '';
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

// ── Scroll progress bar ───────────────────────────────
function initScrollProgress() {
  const fill = document.getElementById('scrollProgressFill');
  if (!fill) return;
  window.addEventListener('scroll', () => {
    const intro = document.getElementById('intro');
    if (!intro || !intro.classList.contains('active')) {
      fill.style.transform = 'scaleX(0)';
      return;
    }
    const eduScroll = intro.querySelector('.edu-scroll');
    if (!eduScroll) return;
    const rect = eduScroll.getBoundingClientRect();
    const eduHeight = eduScroll.offsetHeight;
    const scrolledIn = -rect.top;
    const progress = Math.max(0, Math.min(1, scrolledIn / (eduHeight - window.innerHeight * 0.5)));
    fill.style.transform = `scaleX(${progress})`;
  }, { passive: true });
}

// ── Setup controls ───────────────────────────────────
function selectBudget(btn, amount) {
  document.querySelectorAll('.budget-card').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  startBudget = amount;
}

function setActivity(btn, grams) {
  document.querySelectorAll('.al-card').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('goalInput').value = grams;
}

function setProteinPreset(val) {
  document.getElementById('goalInput').value = val;
}

function setAwareness(val) {
  awareness = val;
  ['yes','seen','no'].forEach(k => document.getElementById('aw-'+k).classList.remove('active'));
  document.getElementById('aw-'+val).classList.add('active');
}

function dismissMealHint() {
  const bar = document.getElementById('meal-hint-bar');
  if (bar) {
    bar.style.opacity = '0';
    bar.style.transition = 'opacity 0.3s ease';
    setTimeout(() => { bar.style.display = 'none'; }, 300);
  }
  try { localStorage.setItem('pp_hint_v1', '1'); } catch(e) {}
}

function beginMealPrep() {
  const raw = parseInt(document.getElementById('goalInput').value);
  if (!raw || raw < 20) {
    alert('Please enter a valid protein goal (at least 20g).');
    return;
  }
  goal     = raw;
  budget   = startBudget;
  protein  = 0;
  co2Total = 0;
  selected = {};

  document.getElementById('goalDisplay').textContent = goal;

  // Show hint bar only on first visit
  const bar = document.getElementById('meal-hint-bar');
  if (bar) {
    let dismissed = false;
    try { dismissed = !!localStorage.getItem('pp_hint_v1'); } catch(e) {}
    bar.style.display = dismissed ? 'none' : '';
    bar.style.opacity = '1';
  }

  goTo('meals');
  switchTab('Breakfast', document.querySelector('.tab'));
  updateTrackers();
}

// ── Trackers ─────────────────────────────────────────
function updateTrackers() {
  document.getElementById('budget').textContent  = budget.toFixed(2);
  document.getElementById('protein').textContent = protein;
  document.getElementById('co2').textContent     = co2Total.toFixed(1);

  const bPct = Math.max(0, (budget / startBudget) * 100);
  const pPct = Math.min(100, (protein / goal) * 100);
  const cPct = Math.min(100, (co2Total / AVG_DIET_CO2) * 100);

  document.getElementById('budgetBar').style.width  = bPct + '%';
  document.getElementById('proteinBar').style.width = pPct + '%';
  document.getElementById('co2Bar').style.width     = cPct + '%';

  const bBar = document.getElementById('budgetBar');
  if (budget < 0) bBar.style.background = 'linear-gradient(90deg,#b91c1c,#ef4444)';
  else if (budget < startBudget * 0.2) bBar.style.background = 'linear-gradient(90deg,#f97316,#fb923c)';
  else bBar.style.background = '';

  const bEl = document.getElementById('budget');
  bEl.className = budget < 0 ? 'text-red' : '';

  document.getElementById('proteinBar').style.background =
    protein >= goal ? '' : 'linear-gradient(90deg,#3b82f6,#60a5fa)';
}

// ── Tab switching ────────────────────────────────────
function switchTab(mealName, btn) {
  activeTab = mealName;

  // Update tab buttons
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');

  renderTabContent(mealName);
}

function makeCompareCell(food) {
  const id = food.id;
  const isUnfamiliar = awareness === 'no' && food.type === 'plant';
  const isSelected   = !!selected[id];

  const cell = document.createElement('div');
  cell.className = `compare-cell ${food.type}${isUnfamiliar ? ' unfamiliar' : ''}${isSelected ? ' selected' : ''}`;
  cell.id = 'card-' + id;
  cell.onclick = () => toggleFood(id, food);

  const co2Class    = food.co2 <= 0.4 ? 'pill-co2-low' : food.co2 <= 1.5 ? 'pill-co2-med' : 'pill-co2-hi';
  const zhHtml      = food.zh ? `<div class="cc-zh">${food.zh}</div>` : '';
  const unavailBadge = isUnfamiliar ? `<span class="unfamiliar-badge">未在附近售出</span>` : '';

  cell.innerHTML = `
    <div class="cc-badge ${food.type}">${food.type === 'plant' ? '✿ PLANT-BASED' : '◈ TRADITIONAL'}</div>
    <div class="cc-top">
      <div class="cc-emoji">${food.emoji}</div>
      <div class="cc-check">✓</div>
    </div>
    <div class="cc-name">${food.name}</div>
    ${zhHtml}
    <div class="cc-desc">${food.desc}</div>
    <div class="cc-pills">
      <span class="pill pill-price">$${food.price}</span>
      <span class="pill pill-prot">${food.protein}g protein</span>
      <span class="pill ${co2Class}">${food.co2}kg CO₂</span>
      ${unavailBadge}
    </div>
    <button class="nutr-btn" onclick="event.stopPropagation(); toggleSingleNutr('${id}')">
      <span class="nutr-btn-icon">⊞</span> See Nutrients
    </button>
  `;

  const panel = document.createElement('div');
  panel.className = 'nutr-panel-single';
  panel.id = 'nutr-' + id;
  panel.dataset.food = JSON.stringify(food);
  cell.appendChild(panel);

  return cell;
}

function renderTabContent(mealName) {
  const mealData = MEALS[mealName];
  const content  = document.getElementById('tabContent');
  content.innerHTML = '';

  const wrap = document.createElement('div');
  wrap.className = 'tab-content';

  const pairs = document.createElement('div');
  pairs.className = 'compare-pairs';

  for (let i = 0; i < mealData.foods.length; i += 2) {
    const plant = mealData.foods[i];
    const meat  = mealData.foods[i + 1];
    if (!plant || !meat) continue;

    const group = document.createElement('div');
    group.className = 'compare-group';

    const row = document.createElement('div');
    row.className = 'compare-row';

    row.appendChild(makeCompareCell(plant));

    const vs = document.createElement('div');
    vs.className = 'compare-vs';
    vs.textContent = 'VS';
    row.appendChild(vs);

    row.appendChild(makeCompareCell(meat));
    group.appendChild(row);

    pairs.appendChild(group);
  }

  wrap.appendChild(pairs);
  content.appendChild(wrap);
}

// ── Toggle food ──────────────────────────────────────
function toggleFood(id, food) {
  const card = document.getElementById('card-' + id);
  if (!card) return;

  if (selected[id]) {
    delete selected[id];
    budget   += food.price;
    protein  -= food.protein;
    co2Total  = Math.max(0, parseFloat((co2Total - food.co2).toFixed(2)));
    card.classList.remove('selected');
  } else {
    if (budget < food.price) {
      // Flash budget red
      const el = document.getElementById('budget');
      el.classList.add('text-red');
      setTimeout(() => { if (budget >= 0) el.classList.remove('text-red'); }, 800);
      return;
    }
    selected[id] = { ...food };
    budget   -= food.price;
    protein  += food.protein;
    co2Total  = parseFloat((co2Total + food.co2).toFixed(2));
    card.classList.add('selected');
  }
  updateTrackers();
}

// ── Macro / nutrition estimation ──────────────────────
function getMacros(item) {
  const p = item.type === 'plant';
  return {
    cal:   Math.round(item.protein * 4.1 + (p ? 295 : 345)),
    carbs: Math.round((p ? 54 : 38) + item.price * (p ? 0.75 : 0.55)),
    fat:   Math.round((p ? 9  : 16) + item.protein * (p ? 0.20 : 0.34)),
    fiber: Math.round((p ? 5.0 : 1.2) + item.price * (p ? 0.14 : 0.04)),
    satFat: Math.round(p ? 1.5 : item.protein * 0.16)
  };
}

function getEcoScore(plantCount, meatCount, co2) {
  const total = plantCount + meatCount;
  if (!total) return 0;
  const plantRatio = plantCount / total;
  const co2Score   = Math.max(0, 1 - co2 / AVG_DIET_CO2);
  return Math.min(100, Math.round(plantRatio * 52 + co2Score * 48));
}

// ── Result page animation engine ─────────────────────
function animateResultPage() {
  // Stat cards stagger in
  document.querySelectorAll('.rsc').forEach((el, i) => {
    setTimeout(() => el.classList.add('rsc-in'), 60 + i * 100);
  });

  // Panels fade up
  document.querySelectorAll('.r-panel-new, .r-meals-panel, .r-spend-panel, .r-reflect-panel').forEach((el, i) => {
    setTimeout(() => el.classList.add('r-in'), 280 + i * 160);
  });

  // Animate bars (data-w-anim attribute)
  setTimeout(() => {
    document.querySelectorAll('[data-w-anim]').forEach((el, i) => {
      setTimeout(() => { el.style.width = el.dataset.wAnim; }, i * 80);
    });
  }, 480);

  // Macro stacked bar segments (data-flex-anim)
  setTimeout(() => {
    document.querySelectorAll('[data-flex-anim]').forEach(el => {
      el.style.flex = el.dataset.flexAnim;
    });
  }, 540);

  // Count-up numbers
  setTimeout(() => {
    document.querySelectorAll('.r-count-up').forEach(animateCount);
  }, 160);

  // Stat card bottom bars
  setTimeout(() => {
    document.querySelectorAll('.rsc-bar-fill[data-w-anim]').forEach((el, i) => {
      setTimeout(() => { el.style.width = el.dataset.wAnim; }, i * 90);
    });
  }, 350);

  // Meal rows slide in
  setTimeout(() => {
    document.querySelectorAll('.bd-row').forEach((el, i) => {
      setTimeout(() => el.classList.add('bd-in'), i * 55);
    });
  }, 900);
}

// ── Chart helpers ────────────────────────────────────

function buildDonutChart(plantCount, meatCount) {
  const total = plantCount + meatCount;
  if (!total) return '<p class="vis-empty">No meals selected.</p>';

  const r = 40, cx = 60, cy = 60, sw = 14;
  const circ = 2 * Math.PI * r;
  const gap  = total > 1 ? 5 : 0;
  const pLen = plantCount > 0 ? Math.max(2, (plantCount / total) * circ - gap) : 0;
  const mLen = meatCount  > 0 ? Math.max(2, (meatCount  / total) * circ - gap) : 0;
  const pPct = Math.round((plantCount / total) * 100);

  return `
    <div class="donut-chart-wrap">
      <svg viewBox="0 0 120 120" class="donut-svg">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--border-2)" stroke-width="${sw}"/>
        ${plantCount > 0 ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none"
          stroke="var(--neon)" stroke-width="${sw}" stroke-linecap="butt"
          stroke-dasharray="${pLen} ${circ}" stroke-dashoffset="0"
          transform="rotate(-90 ${cx} ${cy})"/>` : ''}
        ${meatCount > 0 ? `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none"
          stroke="var(--amber)" stroke-width="${sw}" stroke-linecap="butt"
          stroke-dasharray="${mLen} ${circ}" stroke-dashoffset="${-(pLen + gap)}"
          transform="rotate(-90 ${cx} ${cy})"/>` : ''}
        <text x="${cx}" y="${cy - 3}" text-anchor="middle"
          style="font-family:'JetBrains Mono',monospace;font-size:22px;font-weight:700;fill:var(--text)">${total}</text>
        <text x="${cx}" y="${cy + 13}" text-anchor="middle"
          style="font-family:'JetBrains Mono',monospace;font-size:7.5px;fill:var(--text-3);letter-spacing:2px">MEALS</text>
      </svg>
      <div class="donut-legend">
        <div class="dl-row">
          <span class="dl-dot" style="background:var(--neon)"></span>
          <span class="dl-label">Plant-based</span>
          <span class="dl-count" style="color:var(--neon)">${plantCount}</span>
        </div>
        <div class="dl-row">
          <span class="dl-dot" style="background:var(--amber)"></span>
          <span class="dl-label">Traditional</span>
          <span class="dl-count" style="color:var(--amber)">${meatCount}</span>
        </div>
        <div class="dl-pct">${pPct}% plant-based</div>
      </div>
    </div>`;
}

function buildSpendChart(items) {
  if (!items.length) return '<p class="vis-empty">No items selected.</p>';

  const mealKeys = ['Breakfast', 'Lunch', 'Dinner'];
  const emojis   = { Breakfast: '🌅', Lunch: '☀️', Dinner: '🌙' };
  const byMeal   = {};
  mealKeys.forEach(k => { byMeal[k] = { plant: 0, meat: 0 }; });

  items.forEach(item => {
    const meal = Object.keys(MEALS).find(k => MEALS[k].foods.some(f => f.id === item.id));
    if (meal && byMeal[meal]) byMeal[meal][item.type] += item.price;
  });

  const maxSpend = Math.max(...mealKeys.map(k => byMeal[k].plant + byMeal[k].meat), 0.01);

  const rows = mealKeys.map(meal => {
    const v = byMeal[meal];
    const total = v.plant + v.meat;
    if (!total) return '';
    const pW = (v.plant / maxSpend) * 100;
    const mW = (v.meat  / maxSpend) * 100;
    return `
      <div class="sc-row">
        <div class="sc-label">${emojis[meal]} ${meal.toUpperCase()}</div>
        <div class="sc-track">
          ${v.plant > 0 ? `<div class="sc-seg plant" style="width:${pW}%"><span>$${v.plant.toFixed(0)}</span></div>` : ''}
          ${v.meat  > 0 ? `<div class="sc-seg meat"  style="width:${mW}%"><span>$${v.meat.toFixed(0)}</span></div>`  : ''}
        </div>
        <div class="sc-total">$${total.toFixed(0)}</div>
      </div>`;
  }).filter(Boolean).join('');

  const totalPlant = items.filter(i => i.type === 'plant').reduce((s,i) => s + i.price, 0);
  const totalMeat  = items.filter(i => i.type === 'meat' ).reduce((s,i) => s + i.price, 0);
  const totalAll   = totalPlant + totalMeat || 1;

  return `
    <div class="sc-rows">${rows}</div>
    <div class="sc-summary">
      <div class="sc-sum-bar">
        <div class="sc-sum-seg plant" style="width:${(totalPlant/totalAll)*100}%"></div>
        <div class="sc-sum-seg meat"  style="width:${(totalMeat /totalAll)*100}%"></div>
      </div>
      <div class="sc-sum-labels">
        <span style="color:var(--neon)">🌱 $${totalPlant.toFixed(2)} plant</span>
        <span style="color:var(--amber)">🥩 $${totalMeat.toFixed(2)} meat</span>
      </div>
    </div>`;
}

function buildProteinChart(items) {
  if (!items.length) return '<p class="vis-empty">No items selected.</p>';
  const sorted = [...items].sort((a, b) => b.protein - a.protein);
  const maxP   = sorted[0].protein || 1;

  return sorted.map(item => {
    const pct = (item.protein / maxP) * 100;
    return `
      <div class="pc-row">
        <div class="pc-info">
          <span class="pc-emoji">${item.emoji}</span>
          <span class="pc-name">${item.zh || item.name}</span>
        </div>
        <div class="pc-track">
          <div class="pc-fill ${item.type}" style="width:${pct}%"></div>
        </div>
        <div class="pc-vals">
          <span class="pc-g">${item.protein}g</span>
          <span class="pc-price">$${item.price}</span>
        </div>
      </div>`;
  }).join('');
}

// ── Results ──────────────────────────────────────────
function finish() {
  const items      = Object.values(selected);
  const spent      = parseFloat((startBudget - budget).toFixed(2));
  const plantCount = items.filter(f => f.type === 'plant').length;
  const meatCount  = items.filter(f => f.type === 'meat').length;
  const metBudget  = budget >= 0;
  const metProtein = protein >= goal;

  // Aggregate macros
  const macros = items.reduce((acc, item) => {
    const m = getMacros(item);
    acc.cal   += m.cal;
    acc.carbs += m.carbs;
    acc.fat   += m.fat;
    acc.fiber += m.fiber;
    acc.satFat += m.satFat;
    return acc;
  }, { cal:0, carbs:0, fat:0, fiber:0, satFat:0 });

  const ecoScore = getEcoScore(plantCount, meatCount, co2Total);
  const co2Delta = parseFloat((co2Total - AVG_DIET_CO2).toFixed(1));
  const milesSaved = Math.abs(parseFloat((co2Delta * -2.47).toFixed(1)));

  // Title
  let title;
  if (!items.length)                                          { title = 'No Data'; }
  else if (metBudget && metProtein && plantCount > meatCount) { title = 'Eco-Optimal'; }
  else if (metBudget && metProtein)                           { title = 'Goals Met'; }
  else if (!metBudget && !metProtein)                         { title = 'Over Budget'; }
  else if (!metBudget)                                        { title = 'Over Budget'; }
  else                                                        { title = 'Protein Gap'; }

  // ── Eco score ring ──────────────────────────────────
  const sr = 44, scx = 56, scy = 56, ssw = 10;
  const scirc = 2 * Math.PI * sr;
  const sLen  = (ecoScore / 100) * scirc;
  const scoreColor = ecoScore >= 70 ? 'var(--neon)' : ecoScore >= 40 ? 'var(--gold)' : 'var(--amber)';

  // ── Hero ────────────────────────────────────────────
  document.getElementById('r-header').innerHTML = `
    <div class="r-hero">
      <div class="r-hero-inner">
        <div class="r-hero-left">
          <div class="r-hero-chip">
            <span class="r-hero-chip-dot"></span>
            ANALYSIS COMPLETE
          </div>
          <div class="r-hero-title">${title}</div>
          <div class="r-hero-kpis">
            <div class="r-hero-kpi">
              <span class="r-kpi-val">$${spent.toFixed(2)}</span>
              <span class="r-kpi-label">Spent</span>
            </div>
            <div class="r-kpi-div"></div>
            <div class="r-hero-kpi">
              <span class="r-kpi-val">${protein}g</span>
              <span class="r-kpi-label">Protein</span>
            </div>
            <div class="r-kpi-div"></div>
            <div class="r-hero-kpi">
              <span class="r-kpi-val">${macros.cal}</span>
              <span class="r-kpi-label">Calories</span>
            </div>
            <div class="r-kpi-div"></div>
            <div class="r-hero-kpi">
              <span class="r-kpi-val">${co2Total.toFixed(1)} kg</span>
              <span class="r-kpi-label">CO₂ Today</span>
            </div>
            <div class="r-kpi-div"></div>
            <div class="r-hero-kpi">
              <span class="r-kpi-val">${plantCount}🌱 · ${meatCount}🥩</span>
              <span class="r-kpi-label">Plant · Meat</span>
            </div>
          </div>
        </div>
        <div class="r-score-wrap">
          <svg viewBox="0 0 112 112" class="r-score-svg">
            <circle cx="${scx}" cy="${scy}" r="${sr}" fill="none" stroke="rgba(253,250,243,0.08)" stroke-width="${ssw}"/>
            <circle cx="${scx}" cy="${scy}" r="${sr}" fill="none"
              stroke="${scoreColor}" stroke-width="${ssw}" stroke-linecap="round"
              stroke-dasharray="${sLen} ${scirc}" stroke-dashoffset="0"
              transform="rotate(-90 ${scx} ${scy})"
              style="transition:stroke-dasharray 1.4s cubic-bezier(0.4,0,0.2,1) 0.5s"
              data-score-len="${sLen}" data-score-circ="${scirc}"/>
            <text x="${scx}" y="${scy - 4}" text-anchor="middle"
              style="font-family:'JetBrains Mono',monospace;font-size:26px;font-weight:700;fill:#FDFAF3">${ecoScore}</text>
            <text x="${scx}" y="${scy + 13}" text-anchor="middle"
              style="font-family:'JetBrains Mono',monospace;font-size:7px;fill:rgba(253,250,243,0.4);letter-spacing:2px">ECO SCORE</text>
          </svg>
          <div class="r-score-label">out of 100</div>
        </div>
      </div>
    </div>
  `;

  // ── Stat cards ──────────────────────────────────────
  const budgetPct = Math.min(100, (spent / startBudget) * 100);
  const protPct   = Math.min(100, (protein / goal) * 100);
  const co2Pct    = Math.min(100, (co2Total / AVG_DIET_CO2) * 100);
  const co2Class  = co2Total < AVG_DIET_CO2 * 0.5 ? 'good' : co2Total < AVG_DIET_CO2 ? 'warn' : 'bad';

  document.getElementById('r-stats').innerHTML = `
    <div class="r-grid">
      <div class="rsc ${metBudget ? 'good' : 'bad'}">
        <span class="rsc-icon">💰</span>
        <div class="rsc-label">Budget Used</div>
        <div class="rsc-value r-count-up" data-target="${spent}" data-prefix="$" data-decimals="2">$${spent.toFixed(2)}</div>
        <div class="rsc-sub">of $${startBudget} · ${budget >= 0 ? '$'+budget.toFixed(2)+' left' : '$'+Math.abs(budget).toFixed(2)+' over'}</div>
        <div class="rsc-bar"><div class="rsc-bar-fill" style="background:${metBudget?'var(--neon)':'var(--red)'}" data-w-anim="${budgetPct}%"></div></div>
      </div>
      <div class="rsc ${metProtein ? 'good' : 'warn'}">
        <span class="rsc-icon">💪</span>
        <div class="rsc-label">Protein</div>
        <div class="rsc-value r-count-up" data-target="${protein}" data-suffix="g">${protein}g</div>
        <div class="rsc-sub">goal ${goal}g · ${metProtein ? '✓ target met' : (goal-protein)+'g short'}</div>
        <div class="rsc-bar"><div class="rsc-bar-fill" style="background:${metProtein?'var(--neon)':'#A0661A'}" data-w-anim="${protPct}%"></div></div>
      </div>
      <div class="rsc ${co2Class}">
        <span class="rsc-icon">🌍</span>
        <div class="rsc-label">CO₂ Impact</div>
        <div class="rsc-value r-count-up" data-target="${co2Total}" data-suffix=" kg" data-decimals="1">${co2Total.toFixed(1)} kg</div>
        <div class="rsc-sub">avg diet ${AVG_DIET_CO2} kg/day · ${co2Delta <= 0 ? '↓ below avg' : '↑ above avg'}</div>
        <div class="rsc-bar"><div class="rsc-bar-fill" style="background:${co2Class==='good'?'var(--neon)':co2Class==='warn'?'#A0661A':'var(--red)'}" data-w-anim="${co2Pct}%"></div></div>
      </div>
      <div class="rsc info">
        <span class="rsc-icon">⚖️</span>
        <div class="rsc-label">Eco Score</div>
        <div class="rsc-value r-count-up" data-target="${ecoScore}">${ecoScore}</div>
        <div class="rsc-sub">${plantCount} plant · ${meatCount} meat · ${plantCount > meatCount ? 'plant-leaning' : plantCount < meatCount ? 'meat-leaning' : 'even split'}</div>
        <div class="rsc-bar"><div class="rsc-bar-fill" style="background:var(--blue)" data-w-anim="${ecoScore}%"></div></div>
      </div>
    </div>
  `;

  // ── Body Impact + Climate (two-column) ──────────────
  const totalMacroG = macros.carbs + macros.fat + Math.round(protein);
  const pFlex  = totalMacroG > 0 ? Math.round((protein / totalMacroG) * 100) : 33;
  const cFlex  = totalMacroG > 0 ? Math.round((macros.carbs / totalMacroG) * 100) : 34;
  const fFlex  = totalMacroG > 0 ? Math.round((macros.fat  / totalMacroG) * 100) : 33;

  const DV = { cal:2000, protein:50, carbs:300, fat:65, fiber:25 };
  const calPct    = Math.min(100, Math.round((macros.cal / DV.cal)     * 100));
  const protDvPct = Math.min(100, Math.round((protein    / DV.protein) * 100));
  const carbDvPct = Math.min(100, Math.round((macros.carbs/ DV.carbs)  * 100));
  const fatDvPct  = Math.min(100, Math.round((macros.fat  / DV.fat)    * 100));
  const fiberPct  = Math.min(100, Math.round((macros.fiber/ DV.fiber)  * 100));

  // Health chips
  const chips = [];
  if (protein >= goal)        chips.push({ cls:'rhc-good', txt:'✓ Protein goal met' });
  if (macros.fiber >= 20)     chips.push({ cls:'rhc-good', txt:'✓ High fiber' });
  if (plantCount >= meatCount) chips.push({ cls:'rhc-good', txt:'✓ Plant-forward' });
  if (macros.satFat > 20)     chips.push({ cls:'rhc-warn', txt:'↑ Saturated fat' });
  if (macros.cal < 1200)      chips.push({ cls:'rhc-warn', txt:'↓ Low calories' });
  if (macros.carbs > 250)     chips.push({ cls:'rhc-info', txt:'Carb-rich day' });
  if (meatCount === 0 && items.length > 0) chips.push({ cls:'rhc-good', txt:'🌱 Fully plant-based' });
  const chipsHtml = chips.map(c => `<span class="r-health-chip ${c.cls}">${c.txt}</span>`).join('');

  // Climate equivalencies
  const maxRef   = Math.max(AVG_DIET_CO2 + 1.5, co2Total + 0.5);
  const yourPct  = Math.round((co2Total      / maxRef) * 100);
  const avgPct   = Math.round((AVG_DIET_CO2   / maxRef) * 100);
  const plantPct = Math.round((PLANT_DIET_CO2  / maxRef) * 100);
  const equivMsg = co2Delta <= 0
    ? `Like <strong>not driving ${milesSaved} miles</strong> today — your plan sits ${Math.abs(co2Delta)} kg below the average American daily diet.`
    : `Your plan is ${co2Delta} kg above the average diet. Swapping one meat dish for its plant-based twin could bring you below average.`;

  document.getElementById('r-charts').innerHTML = `
    <div class="r-two-col">

      <div class="r-panel-new">
        <div class="r-panel-title">🫀 Body Impact</div>
        <div class="r-cal-big r-count-up" data-target="${macros.cal}">${macros.cal}</div>
        <div class="r-cal-label">estimated calories today</div>
        <div class="r-cal-bar"><div class="r-cal-bar-fill" data-w-anim="${calPct}%"></div></div>
        <div class="r-cal-pct">${calPct}% of 2,000 kcal daily value</div>

        <div class="r-macro-stack">
          <div class="r-macro-seg ms-p" style="flex:0" data-flex-anim="${pFlex}"></div>
          <div class="r-macro-seg ms-c" style="flex:0" data-flex-anim="${cFlex}"></div>
          <div class="r-macro-seg ms-f" style="flex:0" data-flex-anim="${fFlex}"></div>
        </div>
        <div class="r-macro-legend">
          <span class="r-macro-dot md-p">Protein ${pFlex}%</span>
          <span class="r-macro-dot md-c">Carbs ${cFlex}%</span>
          <span class="r-macro-dot md-f">Fat ${fFlex}%</span>
        </div>

        <div class="r-macro-rows">
          <div class="r-macro-row">
            <span class="r-macro-name">Protein</span>
            <div class="r-macro-track"><div class="r-macro-fill mf-p" data-w-anim="${protDvPct}%"></div></div>
            <div class="r-macro-vals"><span class="r-macro-g">${protein}g</span><span class="r-macro-dv">${protDvPct}% DV</span></div>
          </div>
          <div class="r-macro-row">
            <span class="r-macro-name">Carbs</span>
            <div class="r-macro-track"><div class="r-macro-fill mf-c" data-w-anim="${carbDvPct}%"></div></div>
            <div class="r-macro-vals"><span class="r-macro-g">${macros.carbs}g</span><span class="r-macro-dv">${carbDvPct}% DV</span></div>
          </div>
          <div class="r-macro-row">
            <span class="r-macro-name">Fat</span>
            <div class="r-macro-track"><div class="r-macro-fill mf-f" data-w-anim="${fatDvPct}%"></div></div>
            <div class="r-macro-vals"><span class="r-macro-g">${macros.fat}g</span><span class="r-macro-dv">${fatDvPct}% DV</span></div>
          </div>
          <div class="r-macro-row">
            <span class="r-macro-name">Fiber</span>
            <div class="r-macro-track"><div class="r-macro-fill mf-fi" data-w-anim="${fiberPct}%"></div></div>
            <div class="r-macro-vals"><span class="r-macro-g">${macros.fiber}g</span><span class="r-macro-dv">${fiberPct}% DV</span></div>
          </div>
        </div>
        ${chips.length ? `<div class="r-health-chips">${chipsHtml}</div>` : ''}
      </div>

      <div class="r-panel-new">
        <div class="r-panel-title">🌍 Climate Impact</div>
        <div class="r-co2-big r-count-up" style="color:${co2Delta<=0?'var(--neon)':'var(--amber)'}" data-target="${co2Total}" data-suffix=" kg" data-decimals="1">${co2Total.toFixed(1)} kg</div>
        <div class="r-co2-unit">CO₂ equivalent today</div>
        <div class="r-co2-rows">
          <div>
            <div class="r-co2-row-header">
              <span class="r-co2-who">🫵 Your Plan</span>
              <span class="r-co2-num co2-val-badge ${co2Delta<=0?'good':'bad'}">${co2Total.toFixed(1)} kg</span>
            </div>
            <div class="r-co2-track"><div class="r-co2-fill r-co2-you" data-w-anim="${yourPct}%"></div></div>
          </div>
          <div>
            <div class="r-co2-row-header">
              <span class="r-co2-who">🇺🇸 Avg. US Diet</span>
              <span class="r-co2-num co2-val-badge neutral">${AVG_DIET_CO2} kg</span>
            </div>
            <div class="r-co2-track"><div class="r-co2-fill r-co2-avg" data-w-anim="${avgPct}%"></div></div>
          </div>
          <div>
            <div class="r-co2-row-header">
              <span class="r-co2-who">🌱 Full Plant-Based</span>
              <span class="r-co2-num co2-val-badge good">~${PLANT_DIET_CO2} kg</span>
            </div>
            <div class="r-co2-track"><div class="r-co2-fill r-co2-plant" data-w-anim="${plantPct}%"></div></div>
          </div>
        </div>
        <div class="r-co2-note ${co2Delta<=0?'cn-good':'cn-warn'}">
          ${co2Delta<=0 ? `✓ ${Math.abs(co2Delta)} kg below the average daily diet` : `↑ ${co2Delta} kg above the average daily diet`}
        </div>
        <div class="r-co2-equiv">${equivMsg}</div>
      </div>

    </div>
  `;

  // ── Spending breakdown ──────────────────────────────
  document.getElementById('r-spend').innerHTML = items.length ? `
    <div class="r-spend-panel">
      <div class="r-panel-title">💰 Spending Breakdown</div>
      ${buildSpendChart(items)}
    </div>
  ` : '';

  // ── Meal plan with macros ───────────────────────────
  const byMeal = {};
  items.forEach(item => {
    const key = Object.keys(MEALS).find(k => MEALS[k].foods.some(f => f.id === item.id));
    if (key) { if (!byMeal[key]) byMeal[key] = []; byMeal[key].push(item); }
  });

  let mealsHtml = `<div class="r-meals-panel"><div class="r-panel-title">📋 Your Meal Plan</div>`;
  if (!items.length) {
    mealsHtml += `<p style="color:var(--text-3);font-family:var(--mono);font-size:12px">No meals selected.</p>`;
  } else {
    Object.entries(byMeal).forEach(([meal, mi]) => {
      const mEmoji = MEALS[meal]?.emoji || '';
      mealsHtml += `<div class="bd-section"><div class="bd-label">${mEmoji} ${meal.toUpperCase()}</div>`;
      mi.forEach(item => {
        const m = getMacros(item);
        const co2Cls = item.co2 <= 0.4 ? 'low' : item.co2 <= 1.5 ? 'med' : 'hi';
        mealsHtml += `
          <div class="bd-row">
            <div class="bd-dot ${item.type}"></div>
            <span class="bd-name">${item.emoji} ${item.name} <span style="font-size:12px;color:var(--text-3);font-weight:400">· ${item.zh}</span></span>
            <div class="bd-macros">
              <span class="bd-macro-pill bmp-cal">~${m.cal} cal</span>
              <span class="bd-macro-pill bmp-prot">${item.protein}g protein</span>
              <span class="bd-macro-pill bmp-prot" style="background:rgba(184,144,42,0.10);color:#8A6A10">${m.carbs}g carbs</span>
              <span class="bd-macro-pill bmp-co2 ${co2Cls}">${item.co2}kg CO₂</span>
            </div>
          </div>`;
      });
      mealsHtml += `</div>`;
    });
  }
  mealsHtml += `</div>`;
  document.getElementById('r-meals').innerHTML = mealsHtml;

  // ── Reflection ──────────────────────────────────────
  document.getElementById('r-protein').innerHTML = '';  // no longer used separately

  let text = '';
  if (!items.length) {
    text = `You didn't select any meals. Go back and build a plan — pay attention to how CO₂ footprint and price compare between traditional dishes and their plant-based counterparts.`;
  } else {
    if (awareness === 'no') {
      text += `You said you've <strong>never seen</strong> plant-based pork alternatives in stores near you. This may be the first time you've encountered options like plant-based lap cheong or Impossible Pork dumplings.<br><br><strong>You cannot choose what you don't know exists.</strong> Awareness is not evenly distributed — availability, cultural exposure, and price all determine whether an alternative is a real option for you.<br><br>`;
    } else if (awareness === 'seen') {
      text += `You've seen plant-based alternatives but haven't tried them. Familiarity creates a barrier as real as price or availability — and habit shapes our sense of what "counts" as food.<br><br>`;
    }
    const saved = parseFloat((AVG_DIET_CO2 - co2Total).toFixed(1));
    if (plantCount > meatCount) {
      text += `Your plan leaned plant-based — generating <strong>${co2Total.toFixed(1)} kg CO₂e</strong>, ${saved > 0 ? saved+' kg below' : 'comparable to'} the average American daily diet. Dishes like mapo tofu and plant-based congee sit inside the same culinary tradition — just with a lighter footprint.`;
    } else if (meatCount > plantCount) {
      const pot = parseFloat((co2Total - PLANT_DIET_CO2).toFixed(1));
      text += `Your plan leaned traditional, generating <strong>${co2Total.toFixed(1)} kg CO₂e</strong>. ${pot > 0 ? `Swapping even one dish for its plant-based twin could cut your daily emissions by up to <strong>${pot} kg CO₂e</strong> — roughly not driving ${Math.round(pot * 2.47)} miles.` : ''}`;
    } else {
      text += `A balanced plan — <strong>${co2Total.toFixed(1)} kg CO₂e</strong>. Every plant-based swap you made reduced your footprint compared to its meat counterpart, often with no meaningful difference in price or protein.`;
    }
    if (!metProtein) text += `<br><br>You fell <strong>${goal-protein}g short</strong> of your protein goal (${goal}g). Plant-based staples like tofu, edamame, and Impossible Pork are affordable ways to close that gap.`;
    if (budget < 0)  text += `<br><br>You went over budget by <strong>$${Math.abs(budget).toFixed(2)}</strong>. Staples like tofu congee, mapo tofu, and crystal dumplings are among the most affordable options on either menu.`;
    text += `<br><br><em>Was your choice shaped by preference — or by what was familiar, available, and affordable? That's the question at the heart of every food decision.</em>`;
  }

  document.getElementById('r-reflect').innerHTML = `
    <div class="r-reflect-panel">
      <div class="r-reflect-eyebrow">Reflection · 思考</div>
      <div class="r-reflect-text">${text}</div>
    </div>
  `;

  goTo('result');
  setTimeout(animateResultPage, 150);
}

// ── Restart ──────────────────────────────────────────
function restart() {
  budget   = startBudget;
  protein  = 0;
  co2Total = 0;
  selected = {};
  goTo('intro');
}

// ── Init ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initThreeJS();
  initScrollReveal();
  initParallax();
  initScrollProgress();
});
