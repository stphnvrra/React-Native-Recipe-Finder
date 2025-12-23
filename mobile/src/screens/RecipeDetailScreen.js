import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { getRecipeDetail, deleteRecipe } from '../db/sqlite';

export default function RecipeDetailScreen({ route, navigation }) {
  const { recipeId } = route.params;
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecipeDetailData();
  }, []);

  const fetchRecipeDetailData = async () => {
    try {
      setLoading(true);
      const data = await getRecipeDetail(recipeId);
      setRecipe(data);
    } catch (error) {
      console.error('Error loading recipe detail:', error);
      alert('Failed to load recipe details');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteRecipe(recipeId);
      navigation.goBack();
    } catch (e) {
      console.error('Delete failed', e);
      alert('Failed to delete recipe');
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#FF6347" />
      </View>
    );
  }

  if (!recipe) {
    return (
      <View style={styles.centerContainer}>
        <Text>Recipe not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{recipe.title}</Text>
        <Text style={styles.description}>{recipe.recipe_description}</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoText}>⏱️ {recipe.cooking_time || 'N/A'}</Text>
          <Text style={styles.infoText}>🍽️ {recipe.servings || 'N/A'} servings</Text>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 }}>
          <Text onPress={() => navigation.navigate('EditRecipe', { recipeId })} style={{ color: '#FF6347', fontWeight: '600' }}>Edit</Text>
          <Text onPress={handleDelete} style={{ color: '#d11a2a', fontWeight: '600' }}>Delete</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📝 Ingredients</Text>
        {recipe.ingredients && recipe.ingredients.length > 0 ? (
          recipe.ingredients.map((ingredient, index) => (
            <View key={index} style={styles.ingredientItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.ingredientText}>
                {ingredient.quantity} {ingredient.unit} {ingredient.name}
              </Text>
            </View>
          ))
        ) : (
          <Text style={styles.emptyText}>No ingredients listed</Text>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>👨‍🍳 Instructions</Text>
        {recipe.instructions && recipe.instructions.length > 0 ? (
          recipe.instructions.map((instruction, index) => (
            <View key={index} style={styles.instructionItem}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{instruction.step_number}</Text>
              </View>
              <Text style={styles.instructionText}>{instruction.description}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.emptyText}>No instructions provided</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
    lineHeight: 22,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  infoText: {
    fontSize: 16,
    color: '#FF6347',
    fontWeight: '600',
  },
  section: {
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  ingredientItem: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  bullet: {
    fontSize: 16,
    color: '#FF6347',
    marginRight: 8,
  },
  ingredientText: {
    fontSize: 16,
    color: '#555',
    flex: 1,
  },
  instructionItem: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FF6347',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepNumberText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  instructionText: {
    fontSize: 16,
    color: '#555',
    flex: 1,
    lineHeight: 24,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
  },
});

