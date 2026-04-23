let budget = 50;
let protein = 0;
let goal = 0;
let aware = true;

// track selections
let selected = new Set();

function goTo(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function setGoal() {
  const input = document.getElementById("goalInput").value;
  goal = parseInt(input);

  if (!goal) {
    alert("Enter a valid number");
    return;
  }

  goTo("awareness");
}

function setAwareness(val) {
  aware = val;
  goTo("meals");
  renderMeals();
}

function updateStats() {
  document.getElementById("budget").innerText = budget;
  document.getElementById("protein").innerText = protein;
}

function toggleFood(el, price, prot, id) {
  if (selected.has(id)) {
    selected.delete(id);
    budget += price;
    protein -= prot;
    el.classList.remove("selected");
  } else {
    selected.add(id);
    budget -= price;
    protein += prot;
    el.classList.add("selected");
  }

  updateStats();
}

function renderMeals() {
  const meals = ["Breakfast", "Lunch", "Dinner"];

  const foods = [
    {name:"Plant Sausage", price:8, protein:14, type:"vegan"},
    {name:"Tofu Bowl", price:9, protein:18, type:"vegan"},
    {name:"Vegan Burger", price:11, protein:20, type:"vegan"},
    {name:"Eggs", price:5, protein:12, type:"regular"},
    {name:"Chicken", price:7, protein:20, type:"regular"},
    {name:"Pork", price:8, protein:18, type:"regular"},
    {name:"Milk", price:3, protein:8, type:"regular"},
    {name:"Almond Milk", price:4, protein:4, type:"vegan"},
    {name:"Fruit", price:2, protein:2, type:"neutral"}
  ];

  const container = document.getElementById("mealContainer");
  container.innerHTML = "";

  meals.forEach(meal => {
    const section = document.createElement("div");
    section.innerHTML = `<h2>${meal}</h2>`;

    foods.forEach(food => {
      const dim = (!aware && food.type === "vegan") ? "dim" : "";

      const id = `${meal}-${food.name}`;

      section.innerHTML += `
        <div class="food ${food.type} ${dim}"
             onclick="toggleFood(this, ${food.price}, ${food.protein}, '${id}')">
          <strong>${food.name}</strong><br>
          $${food.price} — ${food.protein}g

          <div class="tooltip">
            ${food.type} option<br>
            Protein: ${food.protein}g<br>
            Cost: $${food.price}
          </div>
        </div>
      `;
    });

    container.appendChild(section);
  });

  updateStats();
}

function finish() {
  goTo("result");

  const spent = 50 - budget;

  let summary = `
    You spent $${spent}.<br>
    You reached ${protein}g protein.<br>
    Your goal was ${goal}g.
  `;

  let reflection = "";

  if (budget < 0) {
    reflection += "You exceeded your budget.<br>";
  }

  if (protein < goal) {
    reflection += "You did not meet your protein goal.<br>";
  }

  reflection += "<br>Were these choices—or constraints shaped by cost and familiarity?";

  document.getElementById("summary").innerHTML = summary;
  document.getElementById("reflection").innerHTML = reflection;
}