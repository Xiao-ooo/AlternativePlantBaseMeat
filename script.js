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
      { id:'b1',  name:'Plant-Based Lap Cheong Congee', zh:'植物腊肠粥',
        emoji:'🌱', price:7,  protein:12, co2:0.35, type:'plant',
        desc:'Rice porridge with plant-based Chinese sausage, ginger & scallion',
        nutritionQuery:'sausage meatless cooked' },
      { id:'b2',  name:'Lap Cheong Congee', zh:'腊肠粥',
        emoji:'🥣', price:6,  protein:13, co2:1.8,  type:'meat',
        desc:'Traditional rice porridge with dried Chinese pork sausage',
        nutritionQuery:'pork sausage fresh cooked' },
      { id:'b3',  name:'Impossible Pork Bao', zh:'素猪肉包',
        emoji:'🥟', price:8,  protein:14, co2:0.3,  type:'plant',
        desc:'Fluffy steamed bun with seasoned plant-based pork filling',
        nutritionQuery:'tofu firm prepared calcium sulfate' },
      { id:'b4',  name:'Char Siu Bao', zh:'叉烧包',
        emoji:'🫓', price:7,  protein:15, co2:1.5,  type:'meat',
        desc:'Classic BBQ pork steamed bun — a beloved dim sum staple',
        nutritionQuery:'pork fresh loin roasted' },
      { id:'b5',  name:'Silken Tofu Congee', zh:'豆腐粥',
        emoji:'🍶', price:5,  protein:10, co2:0.10, type:'plant',
        desc:'Light rice porridge with silken tofu, ginger & sesame oil',
        nutritionQuery:'tofu silken soft' },
      { id:'b6',  name:'Pork & Century Egg Congee', zh:'皮蛋瘦肉粥',
        emoji:'🥚', price:6,  protein:14, co2:1.2,  type:'meat',
        desc:'Cantonese-style congee with lean pork slices & preserved egg',
        nutritionQuery:'pork fresh leg cooked' },
      { id:'b7',  name:'Vegetarian Jianbing', zh:'素煎饼',
        emoji:'🫔', price:5,  protein:9,  co2:0.12, type:'plant',
        desc:"Thin crispy crepe with hoisin, scallion, sesame & crispy wonton — China's iconic street breakfast",
        nutritionQuery:'pancake whole wheat' },
      { id:'b8',  name:'Pork & Egg Jianbing', zh:'猪肉鸡蛋煎饼',
        emoji:'🥞', price:7,  protein:16, co2:1.6,  type:'meat',
        desc:'Beijing street crepe loaded with minced pork, egg, crispy fritter & spicy doubanjiang',
        nutritionQuery:'pork egg omelet cooked' },
      { id:'b9',  name:'Crystal Veggie Dumpling', zh:'蒸素饺',
        emoji:'🥬', price:6,  protein:8,  co2:0.14, type:'plant',
        desc:'Translucent har gow-style dumplings filled with chives, mushroom & glass noodles',
        nutritionQuery:'mushrooms shiitake cooked' },
      { id:'b10', name:'Xiao Long Bao', zh:'小笼包',
        emoji:'🫙', price:9,  protein:16, co2:1.7,  type:'meat',
        desc:'Shanghai soup dumplings — thin skin, seasoned pork filling, scalding broth inside',
        nutritionQuery:'pork ground cooked' },
      { id:'b11', name:'Black Sesame Tang Yuan', zh:'黑芝麻汤圆',
        emoji:'🖤', price:4,  protein:6,  co2:0.08, type:'plant',
        desc:'Soft glutinous rice balls filled with rich black sesame paste, served in warm ginger syrup',
        nutritionQuery:'sesame seeds whole dried' },
      { id:'b12', name:'Siu Mai (Pork & Shrimp)', zh:'猪肉烧卖',
        emoji:'🍢', price:8,  protein:17, co2:1.9,  type:'meat',
        desc:'Open-top dim sum parcels of minced pork, shrimp & water chestnut, topped with roe',
        nutritionQuery:'pork sausage fresh cooked' },
    ]
  },
  Lunch: {
    emoji: '☀️',
    foods: [
      { id:'l1',  name:'Beyond Char Siu Fried Rice', zh:'素叉烧炒饭',
        emoji:'🌿', price:11, protein:17, co2:0.45, type:'plant',
        desc:'Wok-fried rice with plant-based BBQ pork, egg & scallion',
        nutritionQuery:'sausage meatless cooked' },
      { id:'l2',  name:'Char Siu Fried Rice', zh:'叉烧炒饭',
        emoji:'🍳', price:10, protein:19, co2:2.8,  type:'meat',
        desc:'Classic Cantonese BBQ pork fried rice — smoky, wok-charred & savory',
        nutritionQuery:'pork fresh loin roasted' },
      { id:'l3',  name:'Mapo Tofu (No Meat)', zh:'素麻婆豆腐',
        emoji:'🌶️', price:8,  protein:13, co2:0.2,  type:'plant',
        desc:'Silken tofu in Sichuan spiced doubanjiang bean paste — naturally plant-based',
        nutritionQuery:'tofu firm' },
      { id:'l4',  name:'Mapo Tofu with Pork', zh:'麻婆豆腐',
        emoji:'🍲', price:9,  protein:20, co2:1.9,  type:'meat',
        desc:'Traditional Chengdu recipe with minced pork & tofu in numbing spiced sauce',
        nutritionQuery:'pork ground cooked' },
      { id:'l5',  name:'King Oyster Mushroom Stir-Fry', zh:'杏鲍菇炒',
        emoji:'🍄', price:7,  protein:8,  co2:0.10, type:'plant',
        desc:'Thick-cut king oyster mushrooms in garlic oyster sauce with bok choy',
        nutritionQuery:'mushrooms oyster raw' },
      { id:'l6',  name:'Pork Belly Stir-Fry', zh:'五花肉炒',
        emoji:'🥘', price:11, protein:22, co2:2.5,  type:'meat',
        desc:'Caramelized pork belly slices with garlic, ginger & seasonal greens',
        nutritionQuery:'pork fresh belly raw' },
      { id:'l7',  name:'Red-Braised Tofu', zh:'红烧豆腐',
        emoji:'🟫', price:7,  protein:12, co2:0.18, type:'plant',
        desc:'Firm tofu slow-braised in soy, rock sugar & five-spice — a vegetarian homage to red-braised pork',
        nutritionQuery:'tofu firm' },
      { id:'l8',  name:'Braised Pork Spare Ribs', zh:'红烧排骨',
        emoji:'🍖', price:13, protein:24, co2:3.2,  type:'meat',
        desc:'Cantonese sweet-soy braised ribs with rock sugar, Shaoxing wine & star anise',
        nutritionQuery:'pork spareribs cooked' },
      { id:'l9',  name:'Dan Dan Noodles (Vegan)', zh:'素担担面',
        emoji:'🍜', price:8,  protein:11, co2:0.22, type:'plant',
        desc:'Sichuan noodles in sesame-chili broth with peanuts, ya cai & crispy soy crumbles',
        nutritionQuery:'noodles chinese chow mein' },
      { id:'l10', name:'Dan Dan Noodles with Pork', zh:'担担面',
        emoji:'🥢', price:9,  protein:18, co2:1.8,  type:'meat',
        desc:'Classic Chengdu dan dan noodles crowned with crispy minced pork & preserved mustard greens',
        nutritionQuery:'pork ground cooked' },
      { id:'l11', name:'Smashed Cucumber & Tofu', zh:'拍黄瓜豆腐',
        emoji:'🥒', price:6,  protein:9,  co2:0.09, type:'plant',
        desc:'Chilled smashed cucumber with silken tofu in garlic-chili sesame dressing',
        nutritionQuery:'tofu silken soft' },
      { id:'l12', name:'Char Siu Noodle Soup', zh:'叉烧汤面',
        emoji:'🍝', price:11, protein:21, co2:2.2,  type:'meat',
        desc:'Cantonese BBQ pork over springy egg noodles in a rich pork bone broth',
        nutritionQuery:'pork fresh loin roasted' },
    ]
  },
  Dinner: {
    emoji: '🌙',
    foods: [
      { id:'d1',  name:'Impossible Pork Dumplings', zh:'素猪肉饺子',
        emoji:'🥟', price:11, protein:17, co2:0.4,  type:'plant',
        desc:'Hand-folded jiaozi with plant-based pork & napa cabbage filling',
        nutritionQuery:'sausage meatless cooked' },
      { id:'d2',  name:'Traditional Pork Dumplings', zh:'猪肉饺子',
        emoji:'🫔', price:9,  protein:20, co2:2.2,  type:'meat',
        desc:'Classic pork & cabbage jiaozi — the centerpiece of a Chinese family table',
        nutritionQuery:'pork ground cooked' },
      { id:'d3',  name:'Braised Jackfruit (Red-Braised Style)', zh:'红烧菠萝蜜',
        emoji:'🫙', price:9,  protein:10, co2:0.15, type:'plant',
        desc:'Young jackfruit in soy, sugar & rice wine — mirrors the pull-apart texture of 红烧肉',
        nutritionQuery:'jackfruit raw' },
      { id:'d4',  name:'Hong Shao Rou', zh:'红烧肉',
        emoji:'🥩', price:13, protein:22, co2:3.8,  type:'meat',
        desc:'Chairman Mao\'s favourite — pork belly slow-braised in soy, sugar & Shaoxing wine',
        nutritionQuery:'pork fresh belly raw' },
      { id:'d5',  name:'Mushroom & Tofu Hot Pot', zh:'菌菇豆腐锅',
        emoji:'🫕', price:10, protein:14, co2:0.15, type:'plant',
        desc:'Kombu-mushroom broth with tofu puffs, enoki, shiitake & leafy greens',
        nutritionQuery:'tofu firm prepared calcium sulfate' },
      { id:'d6',  name:'Pork Bone Hot Pot', zh:'猪骨汤锅',
        emoji:'🍖', price:14, protein:24, co2:3.5,  type:'meat',
        desc:'Eight-hour pork bone broth with seasonal vegetables, glass noodles & dipping sauce',
        nutritionQuery:'pork spareribs cooked' },
      { id:'d7',  name:"Buddha's Delight", zh:'罗汉斋',
        emoji:'🪷', price:10, protein:11, co2:0.12, type:'plant',
        desc:'18-ingredient Buddhist stew — tofu skin, lotus root, black mushrooms, lily buds & glass noodles',
        nutritionQuery:'tofu firm prepared calcium sulfate' },
      { id:'d8',  name:'Dongpo Pork', zh:'东坡肉',
        emoji:'🫙', price:14, protein:20, co2:3.6,  type:'meat',
        desc:'Song Dynasty recipe: pork belly braised until silk-soft, glazed in soy & Shaoxing wine',
        nutritionQuery:'pork fresh belly raw' },
      { id:'d9',  name:'Yu Xiang Eggplant', zh:'鱼香茄子',
        emoji:'🍆', price:8,  protein:7,  co2:0.10, type:'plant',
        desc:'Silky wok-charred eggplant in Sichuan garlic-ginger-chili fish-fragrant sauce — no fish',
        nutritionQuery:'eggplant cooked boiled drained' },
      { id:'d10', name:'Twice-Cooked Pork', zh:'回锅肉',
        emoji:'🥬', price:11, protein:21, co2:2.9,  type:'meat',
        desc:'Sichuan classic: pork belly boiled then wok-fried with leek, capsicum & spicy bean paste',
        nutritionQuery:'pork fresh belly raw' },
      { id:'d11', name:'Steamed Tofu with Chili Soy', zh:'香辣蒸豆腐',
        emoji:'🌶️', price:7,  protein:12, co2:0.10, type:'plant',
        desc:'Silken tofu steamed and draped in fresh chili, minced garlic, soy sauce & sesame oil',
        nutritionQuery:'tofu silken soft' },
      { id:'d12', name:"Lion's Head Meatballs", zh:'狮子头',
        emoji:'🍡', price:12, protein:23, co2:2.8,  type:'meat',
        desc:'Jiangnan-style giant pork meatballs braised in clear broth with napa cabbage',
        nutritionQuery:'pork ground cooked' },
    ]
  }
};

// ── USDA FoodData Central API ────────────────────────
// Source: api.nal.usda.gov · SR Legacy + Foundation foods · cached in localStorage

const USDA_KEY   = 'DEMO_KEY';
const _nutrCache = {};

// Nutrient IDs per USDA FoodData Central specification
const NUTR_IDS = { 1008:'calories', 1003:'protein', 1004:'fat', 1005:'carbs', 1079:'fiber', 1093:'sodium', 2000:'sugar' };

async function fetchNutrition(query) {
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
function goTo(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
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

// ── Results ──────────────────────────────────────────
function finish() {
  const items      = Object.values(selected);
  const spent      = parseFloat((startBudget - budget).toFixed(2));
  const plantCount = items.filter(f => f.type === 'plant').length;
  const meatCount  = items.filter(f => f.type === 'meat').length;
  const metBudget  = budget >= 0;
  const metProtein = protein >= goal;

  // Header
  let title;
  if (!items.length)                                          { title = 'No Data'; }
  else if (metBudget && metProtein && plantCount > meatCount) { title = 'Eco-Optimal'; }
  else if (metBudget && metProtein)                           { title = 'Goals Met'; }
  else if (!metBudget && !metProtein)                         { title = 'Over Budget'; }
  else if (!metBudget)                                        { title = 'Over Budget'; }
  else                                                        { title = 'Protein Gap'; }

  document.getElementById('r-header').innerHTML = `
    <div class="r-cyber-header">
      <div class="r-status-chip">ANALYSIS COMPLETE</div>
      <div class="r-title">${title}</div>
      <div class="r-sub">${items.length} item${items.length !== 1 ? 's' : ''} &nbsp;·&nbsp; ${plantCount} plant &nbsp;·&nbsp; ${meatCount} meat</div>
    </div>
  `;

  // Stat cards
  document.getElementById('r-stats').innerHTML = `
    <div class="r-grid">
      <div class="rsc ${metBudget ? 'good' : 'bad'}">
        <div class="rsc-label">BUDGET USED</div>
        <div class="rsc-value">$${spent.toFixed(2)}</div>
        <div class="rsc-sub">of $${startBudget} · ${budget >= 0 ? '$'+budget.toFixed(2)+' remaining' : '$'+Math.abs(budget).toFixed(2)+' over'}</div>
      </div>
      <div class="rsc ${metProtein ? 'good' : 'warn'}">
        <div class="rsc-label">PROTEIN</div>
        <div class="rsc-value">${protein}g</div>
        <div class="rsc-sub">goal: ${goal}g · ${metProtein ? 'TARGET MET' : (goal-protein)+'g short'}</div>
      </div>
      <div class="rsc ${co2Total < AVG_DIET_CO2*0.5 ? 'good' : co2Total < AVG_DIET_CO2 ? 'warn' : 'bad'}">
        <div class="rsc-label">CO₂ IMPACT</div>
        <div class="rsc-value">${co2Total.toFixed(1)}</div>
        <div class="rsc-sub">kg CO₂e · avg diet ${AVG_DIET_CO2} kg/day</div>
      </div>
      <div class="rsc info">
        <div class="rsc-label">PLANT : MEAT</div>
        <div class="rsc-value">${plantCount} : ${meatCount}</div>
        <div class="rsc-sub">${plantCount > meatCount ? 'Plant-leaning' : plantCount < meatCount ? 'Meat-leaning' : 'Even split'}</div>
      </div>
    </div>
  `;

  // CO2 comparison
  const maxRef  = AVG_DIET_CO2 + 2;
  const yourPct  = Math.min(100, (co2Total     / maxRef) * 100);
  const avgPct   = Math.min(100, (AVG_DIET_CO2  / maxRef) * 100);
  const plantPct = Math.min(100, (PLANT_DIET_CO2 / maxRef) * 100);

  document.getElementById('r-co2').innerHTML = `
    <div class="co2-panel">
      <div class="panel-title">🌍 Carbon Footprint Comparison</div>
      <div class="co2-row">
        <div class="co2-labels"><span>Your Plan</span><span>${co2Total.toFixed(1)} kg CO₂e</span></div>
        <div class="co2-track"><div class="co2-bar cb-you" style="width:${yourPct}%"></div></div>
      </div>
      <div class="co2-row">
        <div class="co2-labels"><span>Avg. American Diet / Day</span><span>${AVG_DIET_CO2} kg CO₂e</span></div>
        <div class="co2-track"><div class="co2-bar cb-avg" style="width:${avgPct}%"></div></div>
      </div>
      <div class="co2-row">
        <div class="co2-labels"><span>Plant-Based Diet / Day</span><span>~${PLANT_DIET_CO2} kg CO₂e</span></div>
        <div class="co2-track"><div class="co2-bar cb-plant" style="width:${plantPct}%"></div></div>
      </div>
    </div>
  `;

  // Meal breakdown
  const byMeal = {};
  items.forEach(item => {
    const key = Object.keys(MEALS).find(k => MEALS[k].foods.some(f => f.id === item.id));
    if (!byMeal[key]) byMeal[key] = [];
    byMeal[key].push(item);
  });

  let breaksHtml = `<div class="meals-panel"><h3>Your Meal Plan</h3>`;
  if (!items.length) {
    breaksHtml += `<p style="color:var(--text-3);font-size:13px;">No meals selected.</p>`;
  } else {
    Object.entries(byMeal).forEach(([meal, mi]) => {
      breaksHtml += `<div class="bd-section"><div class="bd-label">${meal}</div>`;
      mi.forEach(item => {
        breaksHtml += `
          <div class="bd-row">
            <div class="bd-dot ${item.type}"></div>
            <span class="bd-name">${item.emoji} ${item.name}</span>
            <span class="bd-price">$${item.price}</span>
            <span class="bd-prot">${item.protein}g</span>
          </div>
        `;
      });
      breaksHtml += `</div>`;
    });
  }
  breaksHtml += `</div>`;
  document.getElementById('r-meals').innerHTML = breaksHtml;

  // Reflection
  let text = '';
  if (!items.length) {
    text = `You didn't select any meals. Go back and build a plan — pay attention to how the CO₂ footprint and price compare between traditional pork dishes and their plant-based counterparts.`;
  } else {
    if (awareness === 'no') {
      text += `You said you've <strong>never seen</strong> plant-based pork alternatives in stores near you. This experience may be the first time you've encountered options like plant-based lap cheong or Impossible Pork dumplings.<br><br><strong>You cannot choose what you don't know exists.</strong> Awareness is not evenly distributed — availability at local markets, cultural exposure, and price all determine whether an alternative is a real option for you.<br><br>`;
    } else if (awareness === 'seen') {
      text += `You've seen plant-based alternatives but haven't tried them. Familiarity creates a barrier as real as price or availability — and habit shapes our sense of what "counts" as food.<br><br>`;
    }

    const saved = parseFloat((AVG_DIET_CO2 - co2Total).toFixed(1));
    if (plantCount > meatCount) {
      text += `Your plan leaned plant-based — producing <strong>${co2Total.toFixed(1)} kg CO₂e</strong>, ${saved > 0 ? saved + ' kg less than' : 'comparable to'} the average American daily diet. Dishes like mapo tofu without pork, or plant-based lap cheong congee, sit inside the same culinary tradition — just with a lighter footprint.`;
    } else if (meatCount > plantCount) {
      const pot = parseFloat((co2Total - PLANT_DIET_CO2).toFixed(1));
      text += `Your plan leaned toward traditional meat dishes, totalling <strong>${co2Total.toFixed(1)} kg CO₂e</strong>. ${pot > 0 ? `Swapping even one dish — say, choosing mapo tofu without pork, or plant-based lap cheong — could cut your daily food emissions by up to <strong>${pot} kg CO₂e</strong>.` : ''}`;
    } else {
      text += `A mixed plan — <strong>${co2Total.toFixed(1)} kg CO₂e</strong>. Every plant-based swap you made reduced your footprint compared to its meat counterpart, often without a meaningful difference in price or protein.`;
    }

    if (!metProtein) text += `<br><br>You fell ${goal-protein}g short of your protein goal. Plant-based staples like tofu, mushrooms, and Impossible Pork close that gap affordably.`;
    if (budget < 0)  text += `<br><br>You went over budget by <strong>$${Math.abs(budget).toFixed(2)}</strong>. Traditional pork dishes and plant-based alternatives are often similar in cost — staples like tofu congee and mapo tofu are among the most affordable options.`;

    text += `<br><br><em>Was your choice shaped by preference, or by what was familiar, available, and affordable? That's the question at the heart of every food decision.</em>`;
  }

  document.getElementById('r-reflect').innerHTML = `
    <div class="reflect-card">
      <h3>Reflection</h3>
      <p>${text}</p>
    </div>
  `;

  goTo('result');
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
document.addEventListener('DOMContentLoaded', initThreeJS);
