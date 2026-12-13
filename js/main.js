const recipes = [
  {
    title: "French Onion Soup",
    subtitle: "Rich beef broth with caramelized onions and melted cheese",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=900&auto=format&fit=crop&q=80",
    rating: "4.7",
    reviews: 267,
    difficulty: "Intermediate",
    category: "Mediterranean",
    prepTime: 15,
    cookTime: 60,
    servings: "4 people",
    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white grape juice or broth",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruyère cheese, grated"
    ],
    instructions: [
      "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
      "Add liquid and deglaze the pot, scraping up brown bits.",
      "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
      "Meanwhile, toast baguette slices until golden.",
      "Ladle soup into oven-safe bowls. Top with toasted bread and cheese, then broil until bubbly."
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "18g",
      carbs: "36g",
      fat: "18g",
      fiber: "4g",
      sodium: "980mg"
    },
    tips: [
      "Patience is key - don't rush the onion caramelization",
      "Use good quality beef broth for best flavor",
      "Gruyère can be substituted with Swiss cheese",
      "Watch carefully when broiling to avoid burning"
    ]
  },
  {
    title: "Creamy Tuscan Chicken",
    subtitle: "Pan-seared chicken breasts with sun-dried tomatoes and spinach cream sauce",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=900&auto=format&fit=crop&q=80",
    rating: "4.8",
    reviews: 318,
    difficulty: "Intermediate",
    category: "Italian",
    prepTime: 15,
    cookTime: 25,
    servings: "4 people",
    ingredients: [
      "4 boneless skinless chicken breasts",
      "1 cup heavy cream",
      "1/2 cup chicken broth",
      "1/2 cup sun-dried tomatoes, chopped",
      "3 cups fresh baby spinach",
      "1/2 cup grated Parmesan cheese",
      "4 cloves garlic, minced",
      "1 teaspoon Italian seasoning",
      "2 tablespoons olive oil"
    ],
    instructions: [
      "Season chicken breasts with salt, pepper, and Italian seasoning, then sear in olive oil for 6 minutes per side until golden and cooked through.",
      "Remove chicken and set aside. In the same skillet, sauté garlic and sun-dried tomatoes for 1 minute.",
      "Pour in chicken broth and heavy cream, scraping up browned bits, and simmer for 3 minutes.",
      "Stir in grated Parmesan and baby spinach until wilted into a smooth sauce.",
      "Return chicken to the skillet to warm through and spoon sauce over the top."
    ],
    nutrition: {
      calories: "490 kcal",
      protein: "41g",
      carbs: "11g",
      fat: "31g",
      fiber: "2g",
      sodium: "640mg"
    },
    tips: [
      "Slice thick chicken breasts horizontally into cutlets for faster, even cooking",
      "Use sun-dried tomatoes packed in oil for extra rich flavor",
      "Serve with crusty bread or mashed potatoes to soak up the sauce"
    ]
  },
  {
    title: "Beef Tacos Al Pastor Style",
    subtitle: "Spiced marinated beef strips with pineapple, cilantro, and lime",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=900&auto=format&fit=crop&q=80",
    rating: "4.7",
    reviews: 245,
    difficulty: "Easy",
    category: "Mexican",
    prepTime: 20,
    cookTime: 15,
    servings: "4 people",
    ingredients: [
      "500g flank steak, thinly sliced",
      "8 small corn tortillas",
      "1 cup fresh pineapple, diced",
      "1/2 cup white onion, finely diced",
      "1/3 cup fresh cilantro, chopped",
      "2 tablespoons chili powder",
      "1 teaspoon ground cumin",
      "2 limes, cut into wedges",
      "1 tablespoon vegetable oil"
    ],
    instructions: [
      "Toss sliced beef with chili powder, cumin, salt, black pepper, and oil.",
      "Heat a heavy skillet over high heat and sear the beef in batches for 4-5 minutes until browned.",
      "Warm corn tortillas in a dry pan or directly over low flame for 20 seconds per side.",
      "Fill each tortilla with beef, pineapple chunks, diced onion, and cilantro.",
      "Serve immediately with fresh lime wedges."
    ],
    nutrition: {
      calories: "410 kcal",
      protein: "31g",
      carbs: "34g",
      fat: "16g",
      fiber: "5g",
      sodium: "520mg"
    },
    tips: [
      "Slice the beef against the grain so every bite stays tender",
      "Char the pineapple slightly in the pan for sweeter, smokier flavor",
      "Keep warm tortillas wrapped in a clean towel while assembling"
    ]
  },
  {
    title: "Classic Margherita Pizza",
    subtitle: "Crispy crust with crushed tomatoes, fresh mozzarella, and sweet basil",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900&auto=format&fit=crop&q=80",
    rating: "4.9",
    reviews: 510,
    difficulty: "Intermediate",
    category: "Italian",
    prepTime: 25,
    cookTime: 15,
    servings: "3 people",
    ingredients: [
      "1 store-bought or homemade pizza dough ball",
      "3/4 cup crushed San Marzano tomatoes",
      "200g fresh mozzarella cheese, sliced",
      "12 fresh basil leaves",
      "2 tablespoons extra-virgin olive oil",
      "1/2 teaspoon dried oregano",
      "Salt to taste"
    ],
    instructions: [
      "Preheat oven to 240°C (465°F) with a baking sheet or pizza stone inside.",
      "Stretch dough into a 12-inch circle on parchment paper.",
      "Spread crushed tomatoes evenly, leaving a small border for the crust, and sprinkle salt and oregano.",
      "Arrange mozzarella slices over the sauce and bake for 12-15 minutes until bubbly and golden.",
      "Top with fresh basil leaves and a drizzle of olive oil before slicing."
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "22g",
      carbs: "62g",
      fat: "22g",
      fiber: "3g",
      sodium: "890mg"
    },
    tips: [
      "Drain excess moisture from fresh mozzarella so the center doesn't get soggy",
      "Add fresh basil after baking so the leaves stay vibrant and fragrant",
      "Let the dough rest at room temperature for 20 minutes before stretching"
    ]
  },
  {
    title: "Chicken Tikka Masala",
    subtitle: "Tender spiced chicken pieces in a creamy tomato curry sauce",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=900&auto=format&fit=crop&q=80",
    rating: "4.8",
    reviews: 389,
    difficulty: "Intermediate",
    category: "Indian",
    prepTime: 20,
    cookTime: 30,
    servings: "4 people",
    ingredients: [
      "600g chicken thighs, cut into bite-sized chunks",
      "1/2 cup plain yogurt",
      "1 can (400g) crushed tomatoes",
      "1/2 cup heavy cream",
      "1 medium onion, finely chopped",
      "3 cloves garlic, minced",
      "1 tablespoon fresh ginger, grated",
      "2 tablespoons garam masala",
      "Fresh cilantro for garnish"
    ],
    instructions: [
      "Marinate chicken chunks with yogurt, half the garam masala, salt, and ginger for at least 15 minutes.",
      "Cook marinated chicken in a hot skillet for 6-8 minutes until browned, then set aside.",
      "Sauté chopped onion and garlic until soft, add remaining spices, and stir in crushed tomatoes.",
      "Simmer the sauce for 12 minutes, then stir in heavy cream and return the chicken.",
      "Simmer gently for 5 more minutes and garnish with fresh cilantro."
    ],
    nutrition: {
      calories: "465 kcal",
      protein: "36g",
      carbs: "16g",
      fat: "28g",
      fiber: "3g",
      sodium: "610mg"
    },
    tips: [
      "Boneless chicken thighs stay juicier than breasts in simmered curries",
      "Toast the spices briefly with the onion and garlic to unlock full aroma",
      "Serve alongside steamed basmati rice and warm naan bread"
    ]
  },
  {
    title: "Mediterranean Chickpea Bowl",
    subtitle: "Crisp cucumber, cherry tomatoes, feta, olives, and lemon herb dressing",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop&q=80",
    rating: "4.6",
    reviews: 194,
    difficulty: "Easy",
    category: "Vegetarian",
    prepTime: 15,
    cookTime: 10,
    servings: "2 people",
    ingredients: [
      "1 can (400g) chickpeas, rinsed and drained",
      "1 cup cooked quinoa or rice",
      "1 cup cherry tomatoes, halved",
      "1/2 English cucumber, diced",
      "80g crumbled feta cheese",
      "1/4 cup Kalamata olives",
      "3 tablespoons olive oil",
      "Juice of 1 lemon and 1 teaspoon dried oregano"
    ],
    instructions: [
      "Warm chickpeas in a skillet with a splash of olive oil and oregano for 5-7 minutes until lightly crisp.",
      "Whisk olive oil, lemon juice, salt, and black pepper to make the dressing.",
      "Divide quinoa or rice between two bowls.",
      "Top with warm chickpeas, cherry tomatoes, cucumber, olives, and feta cheese.",
      "Drizzle with lemon dressing and serve."
    ],
    nutrition: {
      calories: "430 kcal",
      protein: "16g",
      carbs: "45g",
      fat: "21g",
      fiber: "9g",
      sodium: "680mg"
    },
    tips: [
      "Dry the chickpeas with a paper towel before pan-roasting for better crunch",
      "Prep the chopped veggies ahead of time for a super fast weeknight meal",
      "Add avocado slices right before serving for extra creaminess"
    ]
  },
  {
    title: "Teriyaki Chicken Stir-Fry",
    subtitle: "Glazed chicken and crisp broccoli florets in homemade sweet-savory sauce",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=900&auto=format&fit=crop&q=80",
    rating: "4.7",
    reviews: 278,
    difficulty: "Easy",
    category: "Asian",
    prepTime: 15,
    cookTime: 15,
    servings: "3 people",
    ingredients: [
      "450g chicken breast, sliced thin",
      "3 cups broccoli florets",
      "1 red bell pepper, sliced",
      "1/3 cup soy sauce",
      "2 tablespoons honey",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "1 teaspoon cornstarch mixed with 2 tbsp water",
      "Sesame seeds for garnish"
    ],
    instructions: [
      "Whisk soy sauce, honey, minced garlic, and the cornstarch slurry in a small bowl.",
      "Heat sesame oil in a wok or large skillet over high heat and cook chicken slices for 5 minutes.",
      "Add broccoli and bell pepper and stir-fry for 4-5 minutes until tender-crisp.",
      "Pour in the teriyaki sauce and toss for 1-2 minutes until thick and glossy.",
      "Sprinkle with sesame seeds and serve hot."
    ],
    nutrition: {
      calories: "395 kcal",
      protein: "35g",
      carbs: "26g",
      fat: "15g",
      fiber: "4g",
      sodium: "920mg"
    },
    tips: [
      "Cut chicken and vegetables into uniform sizes so everything cooks at the same pace",
      "Keep the heat high during stir-frying to preserve the bright green color of broccoli",
      "Adjust honey slightly if you prefer a less sweet glaze"
    ]
  },
  {
    title: "Classic Beef Lasagna",
    subtitle: "Layered pasta sheets, rich meat marinara, ricotta, and melted mozzarella",
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=900&auto=format&fit=crop&q=80",
    rating: "4.9",
    reviews: 430,
    difficulty: "Intermediate",
    category: "Italian",
    prepTime: 25,
    cookTime: 45,
    servings: "6 people",
    ingredients: [
      "500g ground beef",
      "9 lasagna noodles, boiled and drained",
      "2 cups marinara sauce",
      "1.5 cups ricotta cheese",
      "2 cups shredded mozzarella cheese",
      "1/2 cup grated Parmesan cheese",
      "1 small onion, finely chopped",
      "1 egg"
    ],
    instructions: [
      "Brown ground beef with chopped onion in a skillet, drain excess fat, and stir in marinara sauce.",
      "Mix ricotta cheese, egg, and half of the Parmesan in a separate bowl.",
      "Spread a thin layer of meat sauce in a baking dish, then layer noodles, ricotta mix, meat sauce, and mozzarella.",
      "Repeat layers and finish with remaining mozzarella and Parmesan on top.",
      "Bake covered at 190°C (375°F) for 30 minutes, uncover for 15 minutes until bubbly, and rest 10 minutes before slicing."
    ],
    nutrition: {
      calories: "560 kcal",
      protein: "33g",
      carbs: "42g",
      fat: "28g",
      fiber: "4g",
      sodium: "840mg"
    },
    tips: [
      "Let the lasagna rest for 10 minutes after baking so the layers hold cleanly when cut",
      "Cover with foil for the first part of baking to keep the cheese from browning too fast",
      "Lay cooked noodles flat on parchment paper so they don't stick together"
    ]
  },
  {
    title: "Shrimp Scampi",
    subtitle: "Garlicky shrimp in lemon butter herb sauce over pasta",
    image: "https://images.unsplash.com/photo-1633504581786-316c8002b1b9?w=900&auto=format&fit=crop&q=80",
    rating: "4.8",
    reviews: 356,
    difficulty: "Easy",
    category: "Seafood",
    prepTime: 10,
    cookTime: 15,
    servings: "2 people",
    ingredients: [
      "400g large shrimp, peeled and deveined",
      "300g linguine pasta",
      "6 cloves garlic, minced",
      "1/2 cup chicken or vegetable broth",
      "4 tablespoons butter",
      "2 tablespoons olive oil",
      "Fresh parsley, chopped",
      "Lemon juice and zest",
      "Red pepper flakes"
    ],
    instructions: [
      "Boil salted water and cook linguine pasta until al dente. Reserve 1/2 cup of pasta water.",
      "Heat olive oil and 2 tablespoons butter in a large skillet over medium-high heat.",
      "Sauté minced garlic and red pepper flakes for 30 seconds until fragrant.",
      "Add shrimp and cook for 2 minutes per side until pink.",
      "Pour in broth and lemon juice, simmer for 2 minutes, then toss with pasta, remaining butter, and parsley."
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "34g",
      carbs: "54g",
      fat: "19g",
      fiber: "3g",
      sodium: "760mg"
    },
    tips: [
      "Pat shrimp dry before cooking so they sear nicely",
      "Do not overcook shrimp—remove them as soon as they turn pink and curl into a C-shape",
      "Use fresh lemon juice rather than bottled for bright acidity"
    ]
  },
  {
    title: "Grilled Herb Salmon",
    subtitle: "Pan-seared salmon fillet with garlic butter asparagus",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=900&auto=format&fit=crop&q=80",
    rating: "4.9",
    reviews: 412,
    difficulty: "Easy",
    category: "Healthy",
    prepTime: 10,
    cookTime: 15,
    servings: "2 people",
    ingredients: [
      "2 salmon fillets (200g each)",
      "1 bunch fresh asparagus, trimmed",
      "2 tablespoons olive oil",
      "3 cloves garlic, crushed",
      "1 tablespoon fresh dill, chopped",
      "1 lemon, sliced",
      "Salt and freshly cracked black pepper"
    ],
    instructions: [
      "Season salmon fillets generously with salt, pepper, and chopped dill.",
      "Heat olive oil in a non-stick skillet over medium-high heat.",
      "Place salmon skin-side down and sear for 4-5 minutes until crispy.",
      "Flip salmon, add asparagus and crushed garlic to the pan, and cook for 4 more minutes.",
      "Squeeze fresh lemon juice over the pan and serve immediately."
    ],
    nutrition: {
      calories: "440 kcal",
      protein: "42g",
      carbs: "9g",
      fat: "26g",
      fiber: "4g",
      sodium: "490mg"
    },
    tips: [
      "Bring salmon to room temperature 15 minutes before cooking for even doneness",
      "Press gently on the fillet with a spatula for the first 10 seconds to prevent curling",
      "Snap the woody ends off asparagus naturally by bending them"
    ]
  }
];

let currentRecipeIndex = -1;

function displayRecipe(recipe) {
  document.getElementById("mealImage").src = recipe.image;
  document.getElementById("mealRating").textContent = recipe.rating;
  document.getElementById("mealReviews").textContent = `(${recipe.reviews} reviews)`;
  document.getElementById("mealDifficulty").textContent = recipe.difficulty;
  document.getElementById("mealCategory").textContent = recipe.category;
  document.getElementById("mealTitle").textContent = recipe.title;
  document.getElementById("mealSubtitle").textContent = recipe.subtitle;

  document.getElementById("prepTime").textContent = `${recipe.prepTime} min`;
  document.getElementById("cookTime").textContent = `${recipe.cookTime} min`;
  document.getElementById("servings").textContent = recipe.servings;

  const totalTime = recipe.prepTime + recipe.cookTime;
  const warningBox = document.getElementById("timeWarning");
  if (totalTime > 45) {
    warningBox.classList.remove("hidden");
  } else {
    warningBox.classList.add("hidden");
  }

  const ingredientsList = document.getElementById("ingredientsList");
  ingredientsList.innerHTML = "";
  for (let i = 0; i < recipe.ingredients.length; i++) {
    ingredientsList.innerHTML += `
      <li>
        <span class="step-circle">${i + 1}</span>
        <span>${recipe.ingredients[i]}</span>
      </li>
    `;
  }

  const instructionsList = document.getElementById("instructionsList");
  instructionsList.innerHTML = "";
  for (let i = 0; i < recipe.instructions.length; i++) {
    instructionsList.innerHTML += `
      <li>
        <span class="step-square">${i + 1}</span>
        <p>${recipe.instructions[i]}</p>
      </li>
    `;
  }

  document.getElementById("nutriCalories").textContent = recipe.nutrition.calories;
  document.getElementById("nutriProtein").textContent = recipe.nutrition.protein;
  document.getElementById("nutriCarbs").textContent = recipe.nutrition.carbs;
  document.getElementById("nutriFat").textContent = recipe.nutrition.fat;
  document.getElementById("nutriFiber").textContent = recipe.nutrition.fiber;
  document.getElementById("nutriSodium").textContent = recipe.nutrition.sodium;

  const tipsList = document.getElementById("tipsList");
  tipsList.innerHTML = "";
  for (let i = 0; i < recipe.tips.length; i++) {
    tipsList.innerHTML += `
      <li>
        <i class="fa-solid fa-circle-check"></i>
        <span>${recipe.tips[i]}</span>
      </li>
    `;
  }
}

function getRandomRecipe() {
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * recipes.length);
  } while (randomIndex === currentRecipeIndex && recipes.length > 1);

  currentRecipeIndex = randomIndex;
  displayRecipe(recipes[currentRecipeIndex]);
}

const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    tabPanels.forEach((p) => p.classList.remove("active"));

    btn.classList.add("active");
    const targetTab = btn.getAttribute("data-tab");
    document.getElementById(`tab-${targetTab}`).classList.add("active");
  });
});

document.getElementById("randomBtn").addEventListener("click", getRandomRecipe);

getRandomRecipe();