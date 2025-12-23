import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeSchema, createRecipe } from './sqlite';

// Clears existing stored data and populates AsyncStorage with demo recipes.
// Safe to call multiple times – it will overwrite existing data.
export async function populateDemoDatabase() {
  // Keys must match sqlite.js constants
  const RECIPES_KEY = '@recipes';
  const INGREDIENTS_KEY = '@ingredients';
  const INSTRUCTIONS_KEY = '@instructions';

  try {
    // Reset storage to a clean state
    await AsyncStorage.multiRemove([
      '@db_initialized',
      RECIPES_KEY,
      INGREDIENTS_KEY,
      INSTRUCTIONS_KEY,
    ]);

    // Recreate schema/keys
    await initializeSchema();

    // Demo data
    const demoRecipes = [
      {
        title: 'Chicken Adobo',
        recipe_description: 'Classic Filipino adobo with soy sauce and vinegar.',
        cooking_time: '50 minutes',
        servings: 4,
        ingredients: [
          { name: 'Chicken thighs', quantity: '1', unit: 'kg' },
          { name: 'Soy sauce', quantity: '1/2', unit: 'cup' },
          { name: 'Vinegar', quantity: '1/3', unit: 'cup' },
          { name: 'Garlic', quantity: '6', unit: 'cloves' },
          { name: 'Bay leaves', quantity: '3', unit: '' },
          { name: 'Peppercorns', quantity: '1', unit: 'tsp' },
        ],
        instructions: [
          'Marinate chicken in soy sauce, garlic, and peppercorns for 30 minutes.',
          'Simmer chicken with marinade, vinegar, and bay leaves for 35–40 minutes.',
          'Reduce sauce to desired thickness and serve with rice.',
        ],
      },
      {
        title: 'Sinigang na Baboy',
        recipe_description: 'Sour pork soup with tamarind base and vegetables.',
        cooking_time: '60 minutes',
        servings: 5,
        ingredients: [
          { name: 'Pork ribs', quantity: '800', unit: 'g' },
          { name: 'Sinigang mix (tamarind)', quantity: '1', unit: 'packet' },
          { name: 'Tomatoes', quantity: '2', unit: 'pcs' },
          { name: 'Onion', quantity: '1', unit: 'pc' },
          { name: 'Radish', quantity: '1', unit: 'pc' },
          { name: 'Kangkong', quantity: '1', unit: 'bunch' },
        ],
        instructions: [
          'Boil pork until tender, skimming scum.',
          'Add tomatoes and onion; simmer 10 minutes.',
          'Stir in sinigang mix and vegetables; cook until just tender.',
        ],
      },
      {
        title: 'Pancit Bihon',
        recipe_description: 'Stir-fried rice noodles with chicken and vegetables.',
        cooking_time: '40 minutes',
        servings: 4,
        ingredients: [
          { name: 'Bihon noodles', quantity: '250', unit: 'g' },
          { name: 'Chicken breast', quantity: '300', unit: 'g' },
          { name: 'Cabbage', quantity: '2', unit: 'cups' },
          { name: 'Carrots', quantity: '1', unit: 'pc' },
          { name: 'Soy sauce', quantity: '1/4', unit: 'cup' },
        ],
        instructions: [
          'Soak noodles in water until pliable.',
          'Stir-fry chicken and vegetables, add soy sauce.',
          'Toss in noodles and cook until tender and coated.',
        ],
      },
    ];

    // Insert demo recipes
    for (const recipe of demoRecipes) {
      await createRecipe(recipe);
    }

    return { ok: true, inserted: demoRecipes.length };
  } catch (error) {
    console.error('Failed to populate demo database:', error);
    throw error;
  }
}

// Convenience for debugging in development via console
export async function populateIfEmpty() {
  const data = await AsyncStorage.getItem('@recipes');
  if (!data) {
    await populateDemoDatabase();
  }
}


