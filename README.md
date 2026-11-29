# Bachelor Cooking Recipes (DIT2163N Assignment 2)

A beginner-friendly mobile recipe app built with **React Native**, **Expo**, and **React Navigation** for students and young adults cooking on their own.

## Screens
1. **Home Screen** (`src/screens/HomeScreen.tsx`) — App title, welcome message, navigation to Recipe List and About Us, plus Surprise Me.
2. **Recipe List Screen** (`src/screens/RecipeListScreen.tsx`) — Displays 3 categories (**Noodles**, **Western**, **Malaysian Classics**) with 2 recipes each, local photos, prep time, difficulty, and live search.
3. **Recipe Details Screen** (`src/screens/RecipeDetailsScreen.tsx`) — Shows full recipe photo, quick facts, servings adjuster, interactive ingredient checklist, step-by-step instructions, and a fallback message for missing/invalid recipe IDs.
4. **About Us Screen** (`src/screens/AboutScreen.tsx`) — App description, feature overview card, and Back to Home navigation.

## New Features (Features 1–4)
- **Feature 1: Search** — Filter recipes by name (case-insensitive) in `RecipeListScreen.tsx`, hiding empty categories and showing a clear message when nothing matches.
- **Feature 2: Surprise Me** — Pick a random recipe from `allRecipes` on `HomeScreen.tsx` and jump straight to its details.
- **Feature 3: Ingredient Checklist** — Tap ingredients in `src/components/IngredientChecklist.tsx` to tick them off with a live `"X of Y ingredients ready"` counter.
- **Feature 4: Servings Adjuster** — Increase or decrease servings (1–10) in `src/components/ServingsAdjuster.tsx` and automatically recalculate all ingredient amounts.

## Team Members & Contributions
| Member | Responsibilities |
|---|---|
| **Olaide Aminat** (Lead) | Project setup, React Navigation stack (`App.tsx`), recipe data (`src/data/recipes.tsx`), `RecipeListScreen`, `RecipeDetailsScreen`, GitHub, Expo Go publishing, report compilation |
| **Kavenash** | `HomeScreen`, `AboutScreen`, shared styling integration, Feature 1 (Search), Feature 2 (Surprise Me) |
| **Jia Yan** | Feature 3 (`IngredientChecklist.tsx`), Feature 4 (`ServingsAdjuster.tsx`) |
| **Lee Zheng Shen** | Recipe content, app testing, and screenshots |

## Project Structure
```text
a2-bachelor-cooking/
├─ App.tsx                        # Stack navigator and shared header styling
├─ assets/images/                 # Local recipe photos loaded with require()
└─ src/
   ├─ data/recipes.tsx            # 3 categories x 2 recipes + allRecipes + findRecipe
   ├─ styles/theme.tsx            # Shared COLORS palette
   ├─ screens/
   │  ├─ HomeScreen.tsx
   │  ├─ AboutScreen.tsx
   │  ├─ RecipeListScreen.tsx
   │  └─ RecipeDetailsScreen.tsx
   └─ components/
      ├─ IngredientChecklist.tsx
      └─ ServingsAdjuster.tsx
```

## How to Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the Expo server:
   ```bash
   npm start
   ```
3. Scan the QR code with **Expo Go** on Android or iOS.

## Recipe & Photo Sources
- **Recipes:** Adapted and rewritten from RecipeTin Eats, MAGGI Malaysia, Delightful Plate, Curious Cuisiniere, Sift & Simmer, and What To Cook Today.
- **Photos (stored locally in `assets/images/`):**
  - **Char Kway Teow:** [Unsplash — Shrimp and veggies plate](https://unsplash.com/photos/a-white-plate-topped-with-shrimp-and-veggies-_aePGhfNhhI)
  - **Maggi Goreng Mamak:** [Wikimedia Commons — Maggi_Goreng.jpg](https://commons.wikimedia.org/wiki/File:Maggi_Goreng.jpg)
  - **Aglio e Olio:** [Unsplash — Bowl of spaghetti](https://unsplash.com/photos/a-person-holding-a-bowl-of-spaghetti-in-their-hand-FEXXkt2eINI)
  - **Fluffy Pancakes:** [Unsplash — Stack of pancakes with syrup](https://unsplash.com/photos/a-stack-of-pancakes-with-syrup-being-poured-on-top-UfdfJOWhJ38)
  - **Bak Kut Teh:** [Wikimedia Commons — Category: Bak kut teh](https://commons.wikimedia.org/wiki/Category:Bak_kut_teh)
  - **Cendol:** [Wikimedia Commons — Category: Cendol](https://commons.wikimedia.org/wiki/Category:Cendol)
