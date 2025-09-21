// -----------------------------
// PART 1: Variable Declarations and Conditionals
// -----------------------------

let recipes = [
  "Korean Bulgogi Beef Bowls",
  "Mediterranean Chickpea Wraps",
  "Gochujang Butter Noodles",
  "Greek Sheet-Pan Chicken",
  "Shakshuka with Feta"
];

let isHungry = true;

if (isHungry) {
  console.log("You must be hungry! Let's plan dinner.");
} else {
  console.log("Maybe just a snack tonight.");
}

// -----------------------------
// PART 2: Custom Functions
// -----------------------------

// Function 1: Get a random recipe
function getRandomRecipe() {
  let index = Math.floor(Math.random() * recipes.length);
  return recipes[index];
}

// Function 2: Add a custom recipe
function addRecipe(newRecipe) {
  if (newRecipe) {
    recipes.push(newRecipe);
    displayRecipes();
  }
}

// -----------------------------
// PART 3: Loops Examples
// -----------------------------

// Loop 1: For loop to display all recipes in console
for (let i = 0; i < recipes.length; i++) {
  console.log("Recipe " + (i + 1) + ": " + recipes[i]);
}

// Loop 2: For...of loop to display recipes in uppercase
for (let recipe of recipes) {
  console.log(recipe.toUpperCase());
}

// -----------------------------
// PART 4: DOM Interactions
// -----------------------------

// DOM Interaction 1: Display all recipes on page
function displayRecipes() {
  let list = document.getElementById("recipeList");
  list.innerHTML = ""; // clear old list
  recipes.forEach((recipe) => {
    let li = document.createElement("li");
    li.textContent = recipe;
    list.appendChild(li);
  });
}

// DOM Interaction 2: Show random recipe suggestion
document.getElementById("suggestBtn").addEventListener("click", function () {
  let recipe = getRandomRecipe();
  document.getElementById("recipeOutput").textContent = "Try: " + recipe;
});

// DOM Interaction 3: Add custom recipe from input
document.getElementById("addBtn").addEventListener("click", function () {
  let customInput = document.getElementById("customInput").value;
  addRecipe(customInput);
  document.getElementById("customInput").value = "";
});

// Initialize page with recipes listed
displayRecipes();
