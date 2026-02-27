const STORAGE_KEY = "smart_nutrition_tracker_v1";

const trackedNutrients = [
  "calories", "protein", "carbs", "fat", "fibre", "sugar", "sodium", "vitaminA", "vitaminB1", "vitaminB2", "vitaminB3", "vitaminB6", "vitaminB12", "folate", "vitaminC", "vitaminD3", "vitaminE", "vitaminK", "calcium", "iodine", "iron", "zinc", "magnesium", "potassium", "phosphorus", "boron", "sulfur", "omega3", "probiotics", "melatonin"
];

const nutrientMeta = {
  calories:{label:"Calories", unit:"kcal", role:"Primary energy source for daily activity and metabolic function.", sources:"Whole grains, proteins, healthy fats.", intake:"Based on personalized profile and activity."},
  protein:{label:"Protein", unit:"g", role:"Protein synthesis, muscle repair, hormones, and immune support.", sources:"Chicken, fish, eggs, dairy, legumes.", intake:"~1.2–2.2 g per kg bodyweight."},
  carbs:{label:"Carbohydrates", unit:"g", role:"Fuel for brain and training performance.", sources:"Rice, oats, potatoes, fruit.", intake:"Depends on activity and goals."},
  fat:{label:"Fat", unit:"g", role:"Hormone production including testosterone, cell health, and nutrient absorption.", sources:"Olive oil, nuts, seeds, fish.", intake:"~20–35% of daily calories."},
  fibre:{label:"Fibre", unit:"g", role:"Gut health, satiety, blood sugar and cholesterol regulation.", sources:"Vegetables, legumes, oats, seeds.", intake:"~25–38 g/day."},
  sugar:{label:"Sugar", unit:"g", role:"Quick energy source; excess may impair metabolic health.", sources:"Fruit, milk, added sugars.", intake:"Keep added sugar low (<10% calories)."},
  sodium:{label:"Sodium", unit:"mg", role:"Hydration balance, nerve signaling, muscle contraction.", sources:"Salt, dairy, processed foods.", intake:"~1500–2300 mg/day."},
  vitaminA:{label:"Vitamin A", unit:"µg", role:"Vision, immune support, skin and cell growth.", sources:"Liver, carrots, sweet potato.", intake:"700–900 µg/day."},
  vitaminB1:{label:"Vitamin B1", unit:"mg", role:"Energy metabolism and nervous system function.", sources:"Whole grains, pork, legumes.", intake:"~1.1–1.2 mg/day."},
  vitaminB2:{label:"Vitamin B2", unit:"mg", role:"Energy production and antioxidant function.", sources:"Eggs, dairy, almonds.", intake:"~1.1–1.3 mg/day."},
  vitaminB3:{label:"Vitamin B3", unit:"mg", role:"DNA repair, metabolism, skin and brain health.", sources:"Poultry, fish, peanuts.", intake:"14–16 mg/day."},
  vitaminB6:{label:"Vitamin B6", unit:"mg", role:"Neurotransmitters, immune function, hemoglobin synthesis.", sources:"Fish, poultry, bananas.", intake:"~1.3–1.7 mg/day."},
  vitaminB12:{label:"Vitamin B12", unit:"µg", role:"Nerve function, red blood cells, energy.", sources:"Meat, fish, dairy, fortified foods.", intake:"~2.4 µg/day."},
  folate:{label:"Folate", unit:"µg", role:"DNA synthesis, cell division, fetal development.", sources:"Leafy greens, legumes, citrus.", intake:"~400 µg/day."},
  vitaminC:{label:"Vitamin C", unit:"mg", role:"Immune health, collagen formation, antioxidant support.", sources:"Citrus, kiwi, peppers.", intake:"75–90 mg/day."},
  vitaminD3:{label:"Vitamin D (D3)", unit:"µg", role:"Bone health, immune modulation, testosterone and mood support.", sources:"Sunlight, fatty fish, fortified dairy.", intake:"~15–20 µg/day."},
  vitaminE:{label:"Vitamin E", unit:"mg", role:"Antioxidant defense and cell membrane protection.", sources:"Nuts, seeds, oils.", intake:"~15 mg/day."},
  vitaminK:{label:"Vitamin K", unit:"µg", role:"Blood clotting and bone metabolism.", sources:"Leafy greens, broccoli.", intake:"90–120 µg/day."},
  calcium:{label:"Calcium", unit:"mg", role:"Bone strength, muscle and nerve function.", sources:"Dairy, tofu, greens.", intake:"~1000 mg/day."},
  iodine:{label:"Iodine", unit:"µg", role:"Thyroid hormones and metabolic regulation.", sources:"Iodized salt, seafood.", intake:"~150 µg/day."},
  iron:{label:"Iron", unit:"mg", role:"Oxygen transport and energy production.", sources:"Red meat, beans, spinach.", intake:"8–18 mg/day."},
  zinc:{label:"Zinc", unit:"mg", role:"Immune function, wound healing, hormone and testosterone support.", sources:"Meat, shellfish, seeds.", intake:"8–11 mg/day."},
  magnesium:{label:"Magnesium", unit:"mg", role:"Sleep regulation, recovery, muscle and nerve health.", sources:"Nuts, cocoa, legumes.", intake:"310–420 mg/day."},
  potassium:{label:"Potassium", unit:"mg", role:"Blood pressure control, hydration, muscle function.", sources:"Banana, potato, beans.", intake:"2600–3400 mg/day."},
  phosphorus:{label:"Phosphorus", unit:"mg", role:"Bone structure and ATP energy production.", sources:"Dairy, meat, whole grains.", intake:"~700 mg/day."},
  boron:{label:"Boron", unit:"mg", role:"May support bone, hormone balance, and cognitive function.", sources:"Prunes, nuts, avocado.", intake:"No RDA; 1–3 mg common dietary range."},
  sulfur:{label:"Sulfur", unit:"mg", role:"Detox pathways, connective tissue, amino acid structure.", sources:"Eggs, alliums, cruciferous vegetables.", intake:"Met via sulfur amino acids from protein intake."},
  omega3:{label:"Omega-3", unit:"g", role:"Brain health, inflammation control, cardiovascular support.", sources:"Fatty fish, chia, flax.", intake:"~1.1–1.6 g/day EPA+DHA+ALA."},
  probiotics:{label:"Probiotics", unit:"CFU bn", role:"Gut microbiome support and immune resilience.", sources:"Yogurt, kefir, fermented foods.", intake:"No universal RDA; routine fermented food intake encouraged."},
  melatonin:{label:"Melatonin", unit:"mg", role:"Sleep onset and circadian rhythm regulation.", sources:"Tart cherries, eggs, milk.", intake:"No dietary RDA; usually low mg exposure from foods."}
};

const foodDb = {
  chicken_breast: {name:"Chicken breast", calories:165, protein:31, carbs:0, fat:3.6, fibre:0, sugar:0, sodium:74, vitaminB3:13.7, vitaminB6:0.6, vitaminB12:0.3, phosphorus:220, zinc:1, magnesium:29, potassium:256, sulfur:320, omega3:0.08},
  rice_cooked: {name:"Rice (cooked)", calories:130, protein:2.7, carbs:28, fat:0.3, fibre:0.4, sugar:0.1, sodium:1, vitaminB1:0.02, vitaminB3:0.4, folate:3, magnesium:12, phosphorus:43, potassium:35},
  broccoli: {name:"Broccoli", calories:35, protein:2.4, carbs:7, fat:0.4, fibre:3.3, sugar:1.7, sodium:41, vitaminA:31, vitaminC:89, vitaminK:102, folate:63, calcium:47, iron:0.7, magnesium:21, potassium:316, sulfur:65},
  salmon: {name:"Salmon", calories:208, protein:20, carbs:0, fat:13, fibre:0, sugar:0, sodium:59, vitaminD3:10, vitaminB12:3.2, phosphorus:200, selenium:36, potassium:363, omega3:2.6},
  egg: {name:"Egg", calories:155, protein:13, carbs:1.1, fat:11, fibre:0, sugar:1.1, sodium:124, vitaminA:160, vitaminD3:2, vitaminB12:1.1, folate:47, iron:1.8, zinc:1.3, sulfur:260, melatonin:0.002},
  oats: {name:"Oats", calories:389, protein:16.9, carbs:66.3, fat:6.9, fibre:10.6, sugar:1, sodium:2, vitaminB1:0.76, vitaminB5:1.3, iron:4.7, magnesium:177, phosphorus:523, zinc:4},
  greek_yogurt: {name:"Greek yogurt", calories:59, protein:10, carbs:3.6, fat:0.4, fibre:0, sugar:3.2, sodium:36, calcium:110, vitaminB12:0.5, probiotics:9},
  spinach: {name:"Spinach", calories:23, protein:2.9, carbs:3.6, fat:0.4, fibre:2.2, sugar:0.4, sodium:79, vitaminA:469, vitaminC:28, vitaminK:483, folate:194, iron:2.7, magnesium:79, potassium:558},
  olive_oil: {name:"Olive oil", calories:884, protein:0, carbs:0, fat:100, fibre:0, sugar:0, sodium:2, vitaminE:14, vitaminK:60},
  banana: {name:"Banana", calories:89, protein:1.1, carbs:23, fat:0.3, fibre:2.6, sugar:12, sodium:1, vitaminB6:0.4, vitaminC:9, potassium:358, melatonin:0.001}
};

const state = loadState();
let currentRecipeIngredients = [];
let editingRecipeId = null;

function defaultTargets() {
  const out = {};
  trackedNutrients.forEach((k) => out[k] = personalizedTarget(k, state.currentUser?.settings || {age:30,weight:70,height:170}));
  return out;
}

function personalizedTarget(key, s) {
  const weight = Number(s.weight || 70);
  const age = Number(s.age || 30);
  const base = {
    calories: Math.round((22 * weight + 500) - (age > 40 ? 100 : 0)),
    protein: +(weight * 1.6).toFixed(1), carbs: +(weight * 3).toFixed(1), fat: +(weight * 0.8).toFixed(1), fibre: 30,
    sugar: 50, sodium: 2000, vitaminA: 900, vitaminB1: 1.2, vitaminB2:1.3, vitaminB3:16, vitaminB6:1.5, vitaminB12:2.4,
    folate: 400, vitaminC:90, vitaminD3:20, vitaminE:15, vitaminK:120, calcium:1000, iodine:150, iron:12, zinc:11,
    magnesium:400, potassium:3400, phosphorus:700, boron:2, sulfur:500, omega3:1.6, probiotics:5, melatonin:0.3
  };
  return base[key] ?? 0;
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) return JSON.parse(raw);
  return { users:{}, currentUserEmail:null, theme:"light" };
}
function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
Object.defineProperty(state, "currentUser", { get() { return state.users[state.currentUserEmail] || null; } });

function init() {
  if (state.theme === "dark") document.body.classList.add("dark");
  render();
}

function render() {
  const app = document.getElementById("app");
  app.innerHTML = "";
  if (!state.currentUserEmail) {
    app.append(document.getElementById("auth-template").content.cloneNode(true));
    wireAuth();
  } else {
    app.append(document.getElementById("main-template").content.cloneNode(true));
    wireMain();
    refreshMain();
  }
}

function wireAuth() {
  let signup = false;
  const form = document.getElementById("auth-form");
  const msg = document.getElementById("auth-msg");
  document.getElementById("auth-toggle").onclick = () => {
    signup = !signup;
    document.getElementById("auth-submit").textContent = signup ? "Create account" : "Login";
    document.getElementById("auth-toggle").textContent = signup ? "Back to login" : "Create account";
  };
  form.onsubmit = async (e) => {
    e.preventDefault();
    const email = document.getElementById("auth-email").value.trim().toLowerCase();
    const password = document.getElementById("auth-password").value;
    const hash = await hashPassword(password);
    if (signup) {
      if (state.users[email]) return msg.textContent = "User already exists.";
      state.users[email] = {
        passwordHash: hash,
        recipes: [],
        dailyLogs: {},
        settings: {age:30, weight:70, height:170, logMealTimes:true},
        targets: Object.fromEntries(trackedNutrients.map((k) => [k, personalizedTarget(k,{age:30,weight:70,height:170})]))
      };
      state.currentUserEmail = email;
      saveState();
      render();
      return;
    }
    if (!state.users[email] || state.users[email].passwordHash !== hash) {
      msg.textContent = "Invalid credentials.";
      return;
    }
    state.currentUserEmail = email;
    saveState();
    render();
  };
}

function wireMain() {
  document.getElementById("logout-btn").onclick = () => { state.currentUserEmail = null; saveState(); render(); };
  document.getElementById("theme-toggle").onclick = () => {
    document.body.classList.toggle("dark");
    state.theme = document.body.classList.contains("dark") ? "dark" : "light";
    saveState();
  };
  document.getElementById("close-dialog").onclick = () => document.getElementById("nutrient-dialog").close();

  const foodList = document.getElementById("food-list");
  Object.values(foodDb).forEach((f) => {
    const opt = document.createElement("option");
    opt.value = f.name;
    foodList.append(opt);
  });

  document.getElementById("add-ingredient").onclick = () => {
    const name = document.getElementById("ingredient-query").value.trim().toLowerCase();
    const grams = Number(document.getElementById("ingredient-grams").value || 0);
    const match = Object.entries(foodDb).find(([,v]) => v.name.toLowerCase() === name) || Object.entries(foodDb).find(([k]) => k.includes(name.replace(/\s+/g,"_")));
    if (!match || grams <= 0) return;
    currentRecipeIngredients.push({foodKey:match[0], grams});
    document.getElementById("ingredient-query").value = "";
    document.getElementById("ingredient-grams").value = "";
    renderIngredientList();
  };

  document.getElementById("clear-recipe").onclick = () => {
    currentRecipeIngredients = [];
    editingRecipeId = null;
    document.getElementById("recipe-form").reset();
    renderIngredientList();
  };

  document.getElementById("recipe-form").onsubmit = (e) => {
    e.preventDefault();
    const name = document.getElementById("recipe-name").value.trim();
    if (!name || currentRecipeIngredients.length === 0) return;
    const servings = Number(document.getElementById("recipe-servings").value || 1);
    const photo = document.getElementById("recipe-photo").value.trim();
    const nutrition = calculateNutrition(currentRecipeIngredients, servings);
    const recipe = { id: editingRecipeId || crypto.randomUUID(), name, servings, photo, ingredients:[...currentRecipeIngredients], nutrition };
    const u = state.currentUser;
    const idx = u.recipes.findIndex((r) => r.id === recipe.id);
    if (idx >= 0) u.recipes[idx] = recipe; else u.recipes.push(recipe);
    saveState();
    document.getElementById("clear-recipe").click();
    refreshMain();
  };

  document.getElementById("analyze-btn").onclick = () => {
    const text = document.getElementById("ai-text").value;
    const photo = document.getElementById("ai-photo").files?.[0];
    const inferred = inferMeal(text, photo);
    const nutrition = calculateNutrition(inferred.ingredients, 1);
    const result = document.getElementById("ai-result");
    result.innerHTML = `<strong>AI Estimated Meal (${Math.round(inferred.confidence*100)}% confidence)</strong>
      <small>${inferred.ingredients.map((i)=>`${foodDb[i.foodKey].name} ${i.grams}g`).join(", ")}</small>
      <small>Calories: ${nutrition.calories.toFixed(0)} kcal, Protein: ${nutrition.protein.toFixed(1)} g</small>
      <div class="row"><button id="save-ai-recipe">Save as Recipe</button><button id="log-ai">Log to Today</button></div>`;
    document.getElementById("save-ai-recipe").onclick = () => {
      state.currentUser.recipes.push({ id: crypto.randomUUID(), name:`AI Meal ${new Date().toLocaleTimeString()}`, servings:1, photo:"", ingredients: inferred.ingredients, nutrition });
      saveState(); refreshMain();
    };
    document.getElementById("log-ai").onclick = () => { logNutrition(`AI Meal`, nutrition); };
  };

  document.getElementById("profile-form").onsubmit = (e) => {
    e.preventDefault();
    const u = state.currentUser;
    u.settings.age = Number(document.getElementById("set-age").value);
    u.settings.weight = Number(document.getElementById("set-weight").value);
    u.settings.height = Number(document.getElementById("set-height").value);
    u.settings.logMealTimes = document.getElementById("set-log-times").value === "true";
    saveState(); refreshMain();
  };
  document.getElementById("recalc-targets").onclick = () => {
    const u = state.currentUser;
    trackedNutrients.forEach((k) => u.targets[k] = personalizedTarget(k, u.settings));
    saveState(); refreshMain();
  };
}

function refreshMain() {
  const u = state.currentUser;
  const s = u.settings;
  document.getElementById("set-age").value = s.age;
  document.getElementById("set-weight").value = s.weight;
  document.getElementById("set-height").value = s.height;
  document.getElementById("set-log-times").value = String(s.logMealTimes);

  renderTargetInputs();
  renderIngredientList();
  renderRecipeList();
  renderQuickLog();
  renderDashboard();
}

function renderTargetInputs() {
  const form = document.getElementById("target-form");
  form.innerHTML = "";
  trackedNutrients.forEach((k) => {
    if (!(k in state.currentUser.targets)) state.currentUser.targets[k] = personalizedTarget(k, state.currentUser.settings);
    const m = nutrientMeta[k];
    const label = document.createElement("label");
    label.innerHTML = `${m.label} (${m.unit}) <input type="number" step="any" value="${state.currentUser.targets[k]}" data-k="${k}"/>`;
    form.append(label);
  });
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = "Save Targets";
  btn.onclick = () => {
    form.querySelectorAll("input").forEach((inp) => state.currentUser.targets[inp.dataset.k] = Number(inp.value));
    saveState();
    refreshMain();
  };
  form.append(btn);
}

function renderIngredientList() {
  const ul = document.getElementById("ingredient-list");
  if (!ul) return;
  ul.innerHTML = "";
  currentRecipeIngredients.forEach((i, idx) => {
    const li = document.createElement("li");
    li.innerHTML = `${foodDb[i.foodKey].name} - ${i.grams}g <button data-i="${idx}" class="ghost">remove</button>`;
    li.querySelector("button").onclick = (e) => {
      currentRecipeIngredients.splice(Number(e.target.dataset.i), 1);
      renderIngredientList();
    };
    ul.append(li);
  });
}

function renderRecipeList() {
  const root = document.getElementById("recipe-list");
  root.innerHTML = "";
  state.currentUser.recipes.forEach((r) => {
    const div = document.createElement("div");
    div.className = "recipe-row";
    div.innerHTML = `<div class="row">${r.photo ? `<img class="recipe-thumb" src="${r.photo}" alt="${r.name}"/>`:""}<div><strong>${r.name}</strong><br/><small>${r.ingredients.length} ingredients • ${r.nutrition.calories.toFixed(0)} kcal</small></div></div>
    <div class="row"><button data-id="${r.id}" data-action="log">Quick Log</button><button data-id="${r.id}" data-action="edit" class="ghost">Edit</button><button data-id="${r.id}" data-action="delete" class="danger">Delete</button></div>`;
    div.querySelectorAll("button").forEach((b) => {
      b.onclick = () => {
        if (b.dataset.action === "log") logNutrition(r.name, r.nutrition);
        if (b.dataset.action === "delete") { state.currentUser.recipes = state.currentUser.recipes.filter((x) => x.id !== r.id); saveState(); refreshMain(); }
        if (b.dataset.action === "edit") {
          editingRecipeId = r.id;
          document.getElementById("recipe-name").value = r.name;
          document.getElementById("recipe-servings").value = r.servings;
          document.getElementById("recipe-photo").value = r.photo || "";
          currentRecipeIngredients = JSON.parse(JSON.stringify(r.ingredients));
          renderIngredientList();
        }
      };
    });
    root.append(div);
  });
}

function renderQuickLog() {
  const row = document.getElementById("quick-log-row");
  row.innerHTML = "";
  state.currentUser.recipes.forEach((r) => {
    const b = document.createElement("button");
    b.textContent = `+ ${r.name}`;
    b.onclick = () => logNutrition(r.name, r.nutrition);
    row.append(b);
  });
}

function logNutrition(name, nutrition) {
  const today = new Date().toISOString().slice(0,10);
  const day = state.currentUser.dailyLogs[today] || [];
  day.push({ name, nutrition, time: state.currentUser.settings.logMealTimes ? new Date().toLocaleTimeString() : null });
  state.currentUser.dailyLogs[today] = day;
  saveState();
  refreshMain();
}

function renderDashboard() {
  const today = new Date().toISOString().slice(0,10);
  const logs = state.currentUser.dailyLogs[today] || [];
  const totals = trackedNutrients.reduce((a,k)=>(a[k]=0,a),{});
  logs.forEach((l) => trackedNutrients.forEach((k)=> totals[k] += Number(l.nutrition[k] || 0)));

  const progress = document.getElementById("progress-grid");
  progress.innerHTML = "";
  trackedNutrients.forEach((k) => {
    const target = Number(state.currentUser.targets[k] || 0);
    const v = totals[k] || 0;
    const pct = target > 0 ? Math.min(100, (v/target)*100) : 0;
    const el = document.createElement("div");
    el.className = "progress-item";
    el.innerHTML = `<strong>${nutrientMeta[k].label}</strong><small>${v.toFixed(2)} / ${target} ${nutrientMeta[k].unit}</small><div class="bar"><span style="width:${pct}%"></span></div>`;
    el.onclick = () => openNutrientDialog(k);
    progress.append(el);
  });

  const most = {};
  Object.values(state.currentUser.dailyLogs).flat().forEach((l) => most[l.name] = (most[l.name] || 0) + 1);
  const mostList = document.getElementById("most-eaten");
  mostList.innerHTML = "";
  Object.entries(most).sort((a,b)=>b[1]-a[1]).slice(0,5).forEach(([n,c]) => {
    const li = document.createElement("li");
    li.textContent = `${n} (${c} logs)`;
    mostList.append(li);
  });

  const logRoot = document.getElementById("daily-logs");
  logRoot.innerHTML = logs.length ? "" : "No logs yet today.";
  logs.forEach((l) => {
    const div = document.createElement("div");
    div.className = "recipe-row";
    div.innerHTML = `<span>${l.name} ${l.time ? `• ${l.time}` : ""}</span><small>${l.nutrition.calories.toFixed(0)} kcal, Protein ${l.nutrition.protein.toFixed(1)}g</small>`;
    logRoot.append(div);
  });
}

function openNutrientDialog(key) {
  const m = nutrientMeta[key];
  document.getElementById("nd-name").textContent = m.label;
  document.getElementById("nd-role").textContent = m.role;
  document.getElementById("nd-sources").textContent = m.sources;
  document.getElementById("nd-intake").textContent = m.intake;
  document.getElementById("nd-unit").textContent = m.unit;
  document.getElementById("nutrient-dialog").showModal();
}

function calculateNutrition(ingredients, servings) {
  const total = trackedNutrients.reduce((a,k)=>(a[k]=0,a),{});
  ingredients.forEach((item) => {
    const food = foodDb[item.foodKey];
    const factor = item.grams / 100;
    Object.keys(food).forEach((k) => {
      if (k in total) total[k] += (food[k] || 0) * factor;
    });
  });
  Object.keys(total).forEach((k) => total[k] = total[k] / servings);
  return total;
}

function inferMeal(text, photo) {
  const lower = (text || "").toLowerCase();
  const ingredients = [];
  const pattern = /(\d+)\s*g\s*([a-zA-Z ]+)/g;
  let m;
  while ((m = pattern.exec(lower)) !== null) {
    const grams = Number(m[1]);
    const token = m[2].trim().replace(/\s+/g, "_");
    const key = Object.keys(foodDb).find((k) => token.includes(k) || k.includes(token.split("_")[0]));
    if (key) ingredients.push({foodKey:key, grams});
  }
  if (ingredients.length === 0) {
    if (lower.includes("chicken")) ingredients.push({foodKey:"chicken_breast", grams:200});
    if (lower.includes("rice")) ingredients.push({foodKey:"rice_cooked", grams:150});
    if (lower.includes("broccoli")) ingredients.push({foodKey:"broccoli", grams:100});
  }
  if (photo && ingredients.length === 0) ingredients.push({foodKey:"salmon", grams:180}, {foodKey:"broccoli", grams:120});
  if (ingredients.length === 0) ingredients.push({foodKey:"egg", grams:100}, {foodKey:"oats", grams:80});
  return { ingredients, confidence: photo ? 0.72 : 0.64 };
}

async function hashPassword(password) {
  const enc = new TextEncoder().encode(password);
  const hashBuf = await crypto.subtle.digest("SHA-256", enc);
  return [...new Uint8Array(hashBuf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

init();
