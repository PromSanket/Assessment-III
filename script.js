const recipes = [
  {
    title: "Spaghetti Carbonara",
    ingredients: ["spaghetti", "egg", "cheese", "bacon", "pepper"],
    instructions:
      "Cook spaghetti. Fry bacon until crisp. Mix eggs and cheese in a bowl. Combine everything and season with pepper.",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b"
  },
  {
    title: "Chicken Salad",
    ingredients: ["chicken", "lettuce", "tomato", "cucumber", "olive oil"],
    instructions:
      "Grill chicken. Chop vegetables. Mix all ingredients and drizzle olive oil on top.",
    image: "./8499-Best-Chicken-Salad-DDMFS-3X4-11915-d36a5b98b1e041b3b48b62ecdfa6029e.jpg"
  },
  {
    title: "Vegetable Stir Fry",
    ingredients: ["broccoli", "carrot", "capsicum", "soy sauce", "ginger"],
    instructions:
      "Heat oil in a pan. Add chopped vegetables and stir-fry for 5 minutes. Add soy sauce and ginger for flavor.",
    image: "./th.jpg"
  },
  {
    title: "Pancakes",
    ingredients: ["flour", "egg", "milk", "sugar", "butter"],
    instructions:
      "Mix flour, milk, egg, and sugar. Pour batter on pan and cook both sides. Serve with butter or syrup.",
    image: "./th (1).jpg"
  }
];

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const recipeList = document.getElementById("recipeList");
const modal = document.getElementById("recipeModal");
const closeModal = document.getElementById("closeModal");

// Display filtered recipes
function displayRecipes(filteredRecipes) {
  recipeList.innerHTML = "";

  if (filteredRecipes.length === 0) {
    recipeList.innerHTML = "<p>No recipes found!</p>";
    return;
  }

  filteredRecipes.forEach(recipe => {
    const card = document.createElement("div");
    card.classList.add("recipe-card");

    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.title}">
      <h3>${recipe.title}</h3>
      <p>Ingredients: ${recipe.ingredients.join(", ")}</p>
    `;

    card.addEventListener("click", () => showRecipeDetails(recipe));
    recipeList.appendChild(card);
  });
}

function showRecipeDetails(recipe) {
  document.getElementById("recipeTitle").innerText = recipe.title;
  document.getElementById("recipeImage").src = recipe.image;
  document.getElementById("recipeInstructions").innerText = recipe.instructions;

  const ingredientsList = document.getElementById("recipeIngredients");
  ingredientsList.innerHTML = "";
  recipe.ingredients.forEach(ing => {
    const li = document.createElement("li");
    li.innerText = ing;
    ingredientsList.appendChild(li);
  });

  modal.style.display = "block";
}

closeModal.onclick = () => {
  modal.style.display = "none";
};

window.onclick = event => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
};

// Search recipes by ingredient
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.toLowerCase().trim();
  const filteredRecipes = recipes.filter(recipe =>
    recipe.ingredients.some(ingredient => ingredient.toLowerCase().includes(query))
  );
  displayRecipes(filteredRecipes);
});

displayRecipes(recipes);
