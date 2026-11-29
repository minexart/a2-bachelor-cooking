/**
 * Recipe data grouped into 3 categories with 2 recipes each (6 total).
 * - Ingredient amounts (number) and units (text) are stored separately so Feature 4 can scale them.
 * - Images are bundled locally in assets/images/ and loaded with require().
 * - Recipes adapted in our own words from RecipeTin Eats, MAGGI Malaysia,
 *   Delightful Plate, Curious Cuisiniere, Sift & Simmer, and What To Cook Today.
 */
export const categories = [
  {
    id: "c1",
    name: "Noodles",
    recipes: [
      {
        id: "r1",
        name: "Char Kway Teow",
        image: require("../../assets/images/char-kway-teow.jpg"),
        prepTime: "20 min",
        difficulty: "Medium",
        servings: 2,
        ingredients: [
          { name: "flat rice noodles", amount: 500, unit: "g" },
          { name: "lard", amount: 2, unit: "tbsp" },
          { name: "vegetable oil", amount: 2, unit: "tbsp" },
          { name: "small prawns", amount: 10, unit: "" },
          { name: "garlic cloves", amount: 2, unit: "" },
          { name: "Chinese sausage (lap cheong)", amount: 1, unit: "" },
          { name: "fried fish cake", amount: 1, unit: "piece" },
          { name: "garlic chives", amount: 20, unit: "stems" },
          { name: "bean sprouts", amount: 2, unit: "cups" },
          { name: "eggs", amount: 2, unit: "" },
          { name: "dark soy sauce", amount: 5, unit: "tsp" },
          { name: "light soy sauce", amount: 4, unit: "tsp" },
          { name: "oyster sauce", amount: 2, unit: "tsp" },
          { name: "sweet soy sauce", amount: 4, unit: "tsp" },
        ],
        steps: [
          "Mix the dark soy, light soy, oyster and sweet soy sauces in a small bowl.",
          "Warm the noodles in the microwave for about 2 minutes, then gently separate them so they do not break.",
          "Heat the lard and half the oil in a wok on high heat. Cook the prawns for 30 seconds, then add the garlic.",
          "Add the noodles, sausage and fish cake, and toss until coated in oil.",
          "Add the bean sprouts and chives. Push everything to one side, add the rest of the oil and scramble the eggs.",
          "Pour in the sauce and toss until the noodles are coated and slightly charred. Serve hot.",
        ],
      },
      {
        id: "r2",
        name: "Maggi Goreng Mamak",
        image: require("../../assets/images/maggi-goreng.jpg"),
        prepTime: "10 min",
        difficulty: "Easy",
        servings: 1,
        ingredients: [
          { name: "curry instant noodles", amount: 1, unit: "packet" },
          { name: "corn oil", amount: 1, unit: "tbsp" },
          { name: "egg", amount: 1, unit: "" },
          { name: "prawns", amount: 3, unit: "" },
          { name: "chilli sauce", amount: 2, unit: "tbsp" },
          { name: "tomato ketchup", amount: 1, unit: "tbsp" },
          { name: "dark soy sauce (kicap pekat)", amount: 1, unit: "tsp" },
          { name: "mustard greens", amount: 1, unit: "bunch" },
          { name: "tomato", amount: 1, unit: "" },
          { name: "fried tofu (tauhu)", amount: 1, unit: "" },
          { name: "calamansi lime", amount: 1, unit: "" },
        ],
        steps: [
          "Boil the noodles for 2 minutes without the seasoning, then drain.",
          "Heat the oil in a wok, crack in the egg and add the chilli sauce, ketchup and dark soy sauce. Stir well.",
          "Add the noodles, the seasoning packet, mustard greens, tomato and tofu.",
          "Add the prawns and stir-fry for 2 to 3 minutes until cooked.",
          "Serve with calamansi lime on the side.",
        ],
      },
    ],
  },
  {
    id: "c2",
    name: "Western",
    recipes: [
      {
        id: "r3",
        name: "Aglio e Olio (Garlic Spaghetti)",
        image: require("../../assets/images/aglio-e-olio.jpg"),
        prepTime: "18 min",
        difficulty: "Easy",
        servings: 4,
        ingredients: [
          { name: "spaghetti", amount: 500, unit: "g" },
          { name: "salt (for pasta water)", amount: 2, unit: "tsp" },
          { name: "olive oil", amount: 0.5, unit: "cup" },
          { name: "large garlic cloves", amount: 6, unit: "" },
          { name: "red chilli flakes", amount: 2, unit: "tsp" },
          { name: "salt (to season)", amount: 1, unit: "tsp" },
          { name: "chopped parsley", amount: 1, unit: "cup" },
          { name: "pasta cooking water", amount: 1, unit: "cup" },
        ],
        steps: [
          "Boil a big pot of water with the salt and cook the spaghetti for 1 minute less than the packet time.",
          "Save 1 cup of the pasta water, then drain the spaghetti.",
          "Gently fry the sliced garlic in the olive oil until light golden, then stir in the chilli flakes for 20 seconds.",
          "Add the spaghetti, half the pasta water and the salt. Toss until a glossy sauce coats the pasta.",
          "Stir in the parsley and serve immediately.",
        ],
      },
      {
        id: "r4",
        name: "Fluffy Pancakes",
        image: require("../../assets/images/pancakes.jpg"),
        prepTime: "20 min",
        difficulty: "Easy",
        servings: 4,
        ingredients: [
          { name: "plain flour", amount: 2, unit: "cups" },
          { name: "baking powder", amount: 4, unit: "tsp" },
          { name: "white sugar", amount: 0.25, unit: "cup" },
          { name: "salt", amount: 1, unit: "pinch" },
          { name: "milk", amount: 1.75, unit: "cups" },
          { name: "large egg", amount: 1, unit: "" },
          { name: "vanilla essence", amount: 1, unit: "tsp" },
          { name: "butter (for the pan)", amount: 1, unit: "tsp" },
        ],
        steps: [
          "Whisk the flour, baking powder, sugar and salt in a bowl.",
          "Add the egg, milk and vanilla and whisk until smooth (no longer than 30 seconds).",
          "Heat a non-stick pan on medium and wipe it with a little butter.",
          "Pour in 1/4 cup of batter. When bubbles appear, flip and cook until golden.",
          "Repeat with the rest of the batter and serve with your favourite toppings.",
        ],
      },
    ],
  },
  {
    id: "c3",
    name: "Malaysian Classics",
    recipes: [
      {
        id: "r5",
        name: "Bak Kut Teh (Pork Rib Soup)",
        image: require("../../assets/images/bak-kut-teh.jpg"),
        prepTime: "1 hr 45 min",
        difficulty: "Medium",
        servings: 4,
        ingredients: [
          { name: "pork ribs", amount: 900, unit: "g" },
          { name: "water", amount: 6, unit: "cups" },
          { name: "garlic bulbs", amount: 2, unit: "" },
          { name: "white peppercorns", amount: 35, unit: "g" },
          { name: "black peppercorns", amount: 4, unit: "g" },
          { name: "salt", amount: 2, unit: "tsp" },
        ],
        steps: [
          "Lightly crush the peppercorns. Rinse the garlic bulbs and cut off the bottoms.",
          "Toast the peppercorns and garlic in a dry pan until fragrant.",
          "Boil the ribs for 2 minutes, then drain and rinse them.",
          "Put the ribs in a clean pot with the water and half the salt. Bring to a boil and add the peppercorns and garlic.",
          "Simmer gently for about 90 minutes until the ribs are tender. Add the rest of the salt to taste.",
          "Serve hot with steamed rice.",
        ],
      },
      {
        id: "r6",
        name: "Cendol",
        image: require("../../assets/images/cendol.jpg"),
        prepTime: "40 min",
        difficulty: "Medium",
        servings: 6,
        ingredients: [
          { name: "cornstarch", amount: 50, unit: "g" },
          { name: "mung bean starch", amount: 10, unit: "g" },
          { name: "wheat starch", amount: 10, unit: "g" },
          { name: "sugar", amount: 30, unit: "g" },
          { name: "water (for the jelly)", amount: 400, unit: "ml" },
          { name: "pandan extract", amount: 0.25, unit: "tsp" },
          { name: "palm sugar (gula melaka)", amount: 100, unit: "g" },
          { name: "water (for the syrup)", amount: 60, unit: "ml" },
          { name: "cooked red beans", amount: 1, unit: "cup" },
          { name: "cooked mung beans", amount: 1, unit: "cup" },
          { name: "coconut milk", amount: 500, unit: "ml" },
          { name: "crushed ice", amount: 3, unit: "cups" },
        ],
        steps: [
          "Fill a large bowl with ice and water.",
          "Cook the starches, sugar, water and pandan extract in a pan on high heat, stirring, until it becomes a thick, see-through paste.",
          "Press the hot paste through a potato ricer (or a colander with big holes) into the ice water. Leave for 15 minutes.",
          "Heat the palm sugar and water for about 5 minutes to make a syrup, then let it cool.",
          "Layer the beans, cendol and crushed ice in a bowl, then pour over the coconut milk and syrup.",
        ],
      },
    ],
  },
];

/**
 * Flat array of all 6 recipes across all categories.
 * Used by Feature 2 (Surprise Me) and findRecipe().
 */
export const allRecipes = categories.flatMap((category) => category.recipes);

/**
 * Looks up a single recipe by its unique id.
 * Returns undefined when the id is missing or invalid so the details screen can show a safe fallback.
 */
export function findRecipe(id: string) {
    return allRecipes.find((recipe) => recipe.id == id);
}