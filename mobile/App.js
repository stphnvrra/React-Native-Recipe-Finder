import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RecipeListScreen from './src/screens/RecipeListScreen';
import RecipeDetailScreen from './src/screens/RecipeDetailScreen';
import AddRecipeScreen from './src/screens/AddRecipeScreen';
import EditRecipeScreen from './src/screens/EditRecipeScreen';
import { initializeSchema } from './src/db/sqlite';

const Stack = createNativeStackNavigator();

export default function App() {
  useEffect(() => {
    // Initialize database schema once on app start
    const init = async () => {
      await initializeSchema();
    };
    init();
  }, []);
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="RecipeList"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#FF6347',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="RecipeList" 
          component={RecipeListScreen}
          options={{ title: 'Recipe Finder' }}
        />
        <Stack.Screen 
          name="RecipeDetail" 
          component={RecipeDetailScreen}
          options={{ title: 'Recipe Details' }}
        />
        <Stack.Screen 
          name="AddRecipe" 
          component={AddRecipeScreen}
          options={{ title: 'Add New Recipe' }}
        />
        <Stack.Screen 
          name="EditRecipe" 
          component={EditRecipeScreen}
          options={{ title: 'Edit Recipe' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

