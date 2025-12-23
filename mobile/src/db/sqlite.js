import AsyncStorage from '@react-native-async-storage/async-storage';

const RECIPES_KEY = '@recipes';
const INGREDIENTS_KEY = '@ingredients';
const INSTRUCTIONS_KEY = '@instructions';

// Initialize database schema - check if initialized
export async function initializeSchema() {
  try {
    const initialized = await AsyncStorage.getItem('@db_initialized');
    if (!initialized) {
      await AsyncStorage.setItem('@db_initialized', 'true');
      await AsyncStorage.setItem(RECIPES_KEY, JSON.stringify([]));
      await AsyncStorage.setItem(INGREDIENTS_KEY, JSON.stringify([]));
      await AsyncStorage.setItem(INSTRUCTIONS_KEY, JSON.stringify([]));
    }
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
}

// Helper to get all data
async function getAllRecipesData() {
  const recipesData = await AsyncStorage.getItem(RECIPES_KEY);
  return recipesData ? JSON.parse(recipesData) : [];
}

async function getAllIngredientsData() {
  const ingredientsData = await AsyncStorage.getItem(INGREDIENTS_KEY);
  return ingredientsData ? JSON.parse(ingredientsData) : [];
}

async function getAllInstructionsData() {
  const instructionsData = await AsyncStorage.getItem(INSTRUCTIONS_KEY);
  return instructionsData ? JSON.parse(instructionsData) : [];
}

// Helper to save all data
async function saveAllRecipes(recipes) {
  await AsyncStorage.setItem(RECIPES_KEY, JSON.stringify(recipes));
}

async function saveAllIngredients(ingredients) {
  await AsyncStorage.setItem(INGREDIENTS_KEY, JSON.stringify(ingredients));
}

async function saveAllInstructions(instructions) {
  await AsyncStorage.setItem(INSTRUCTIONS_KEY, JSON.stringify(instructions));
}

// Generate next ID
function getNextId(items) {
  if (items.length === 0) return 1;
  const maxId = Math.max(...items.map(item => item.recipe_id || item.ingredient_id || item.instruction_id || 0));
  return maxId + 1;
}

// Data access helpers
export async function getAllRecipes() {
  try {
    const recipes = await getAllRecipesData();
    return recipes.sort((a, b) => b.recipe_id - a.recipe_id);
  } catch (error) {
    console.error('Error getting all recipes:', error);
    throw error;
  }
}

export async function getRecipeDetail(recipeId) {
  try {
    const recipes = await getAllRecipesData();
    const recipe = recipes.find(r => r.recipe_id === parseInt(recipeId));
    
    if (!recipe) return null;

    const ingredients = await getAllIngredientsData();
    const instructions = await getAllInstructionsData();

    return {
      ...recipe,
      ingredients: ingredients.filter(i => i.recipe_id === recipe.recipe_id).sort((a, b) => a.ingredient_id - b.ingredient_id),
      instructions: instructions.filter(i => i.recipe_id === recipe.recipe_id).sort((a, b) => a.step_number - b.step_number)
    };
  } catch (error) {
    console.error('Error getting recipe detail:', error);
    throw error;
  }
}

export async function createRecipe(recipeData) {
  try {
    const { title, recipe_description, cooking_time, servings, ingredients, instructions } = recipeData;

    const recipes = await getAllRecipesData();
    const allIngredients = await getAllIngredientsData();
    const allInstructions = await getAllInstructionsData();

    const recipeId = getNextId(recipes);
    const newRecipe = {
      recipe_id: recipeId,
      title: title.trim(),
      recipe_description: recipe_description || null,
      cooking_time: cooking_time || null,
      servings: Number.isFinite(servings) ? servings : 1
    };

    recipes.push(newRecipe);
    await saveAllRecipes(recipes);

    // Add ingredients
    let currentIngredientId = getNextId(allIngredients);
    ingredients.forEach((ing, index) => {
      allIngredients.push({
        ingredient_id: currentIngredientId,
        recipe_id: recipeId,
        name: ing.name.trim(),
        quantity: ing.quantity || null,
        unit: ing.unit || null
      });
      currentIngredientId++;
    });
    await saveAllIngredients(allIngredients);

    // Add instructions
    let currentInstructionId = getNextId(allInstructions);
    instructions.forEach((desc, idx) => {
      allInstructions.push({
        instruction_id: currentInstructionId,
        recipe_id: recipeId,
        step_number: idx + 1,
        description: desc.trim()
      });
      currentInstructionId++;
    });
    await saveAllInstructions(allInstructions);

    return recipeId;
  } catch (error) {
    console.error('Error creating recipe:', error);
    throw error;
  }
}

export async function updateRecipe(recipeId, recipeData) {
  try {
    const { title, recipe_description, cooking_time, servings, ingredients, instructions } = recipeData;

    const recipes = await getAllRecipesData();
    const recipeIndex = recipes.findIndex(r => r.recipe_id === parseInt(recipeId));
    
    if (recipeIndex === -1) {
      throw new Error('Recipe not found');
    }

    // Update recipe
    recipes[recipeIndex] = {
      ...recipes[recipeIndex],
      title: title.trim(),
      recipe_description: recipe_description || null,
      cooking_time: cooking_time || null,
      servings: Number.isFinite(servings) ? servings : 1
    };
    await saveAllRecipes(recipes);

    // Update ingredients and instructions
    const allIngredients = await getAllIngredientsData();
    const allInstructions = await getAllInstructionsData();

    // Remove old ingredients and instructions
    const filteredIngredients = allIngredients.filter(i => i.recipe_id !== parseInt(recipeId));
    const filteredInstructions = allInstructions.filter(i => i.recipe_id !== parseInt(recipeId));

    // Add new ingredients
    let currentIngredientId = getNextId(filteredIngredients);
    ingredients.forEach((ing) => {
      filteredIngredients.push({
        ingredient_id: currentIngredientId,
        recipe_id: parseInt(recipeId),
        name: ing.name.trim(),
        quantity: ing.quantity || null,
        unit: ing.unit || null
      });
      currentIngredientId++;
    });
    await saveAllIngredients(filteredIngredients);

    // Add new instructions
    let currentInstructionId = getNextId(filteredInstructions);
    instructions.forEach((desc, idx) => {
      filteredInstructions.push({
        instruction_id: currentInstructionId,
        recipe_id: parseInt(recipeId),
        step_number: idx + 1,
        description: desc.trim()
      });
      currentInstructionId++;
    });
    await saveAllInstructions(filteredInstructions);

    return parseInt(recipeId);
  } catch (error) {
    console.error('Error updating recipe:', error);
    throw error;
  }
}

export async function deleteRecipe(recipeId) {
  try {
    const recipes = await getAllRecipesData();
    const filteredRecipes = recipes.filter(r => r.recipe_id !== parseInt(recipeId));
    await saveAllRecipes(filteredRecipes);

    const allIngredients = await getAllIngredientsData();
    const allInstructions = await getAllInstructionsData();

    const filteredIngredients = allIngredients.filter(i => i.recipe_id !== parseInt(recipeId));
    const filteredInstructions = allInstructions.filter(i => i.recipe_id !== parseInt(recipeId));

    await saveAllIngredients(filteredIngredients);
    await saveAllInstructions(filteredInstructions);

    return 1;
  } catch (error) {
    console.error('Error deleting recipe:', error);
    throw error;
  }
}

// Dummy db object for compatibility with existing code
export function openDatabase() {
  return {};
}
