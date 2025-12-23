import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from 'react-native';
import { getAllRecipes } from '../db/sqlite';
import { populateDemoDatabase } from '../db/seed';
import { useFocusEffect } from '@react-navigation/native';

export default function RecipeListScreen({ navigation }) {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [populating, setPopulating] = useState(false);

  useEffect(() => {
    fetchRecipes();
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      fetchRecipes();
      return () => {};
    }, [])
  );

  const fetchRecipes = async () => {
    try {
      setLoading(true);
      const data = await getAllRecipes();
      setRecipes(data);
    } catch (error) {
      console.error('Error loading recipes:', error);
      alert('Failed to load recipes.');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchRecipes();
    setRefreshing(false);
  };

  const handlePopulateDatabase = async () => {
    Alert.alert(
      'Populate Database',
      'This will clear all existing recipes and add demo recipes. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Populate',
          onPress: async () => {
            try {
              setPopulating(true);
              await populateDemoDatabase();
              await fetchRecipes();
              Alert.alert('Success', 'Database populated with demo recipes!');
            } catch (error) {
              console.error('Error populating database:', error);
              Alert.alert('Error', 'Failed to populate database. Please try again.');
            } finally {
              setPopulating(false);
            }
          },
        },
      ]
    );
  };

  const renderRecipeItem = ({ item }) => (
    <TouchableOpacity
      style={styles.recipeCard}
      onPress={() => navigation.navigate('RecipeDetail', { recipeId: item.recipe_id })}
    >
      <Text style={styles.recipeTitle}>{item.title}</Text>
      <Text style={styles.recipeDescription} numberOfLines={2}>
        {item.recipe_description}
      </Text>
      <View style={styles.recipeInfo}>
        <Text style={styles.infoText}>⏱️ {item.cooking_time || 'N/A'}</Text>
        <Text style={styles.infoText}>🍽️ {item.servings || 'N/A'} servings</Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#FF6347" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {recipes.length === 0 && (
        <View style={styles.headerButtons}>
          <TouchableOpacity
            style={[styles.populateButton, populating && styles.populateButtonDisabled]}
            onPress={handlePopulateDatabase}
            disabled={populating}
          >
            <Text style={styles.populateButtonText}>
              {populating ? 'Populating...' : '📚 Populate Demo Data'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
      <FlatList
        data={recipes}
        renderItem={renderRecipeItem}
        keyExtractor={(item) => item.recipe_id.toString()}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No recipes found</Text>
            <Text style={styles.emptySubtext}>Add your first recipe!</Text>
          </View>
        }
      />
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddRecipe')}
      >
        <Text style={styles.addButtonText}>+ Add Recipe</Text>
      </TouchableOpacity>
    </View>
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
  headerButtons: {
    padding: 16,
    paddingBottom: 8,
  },
  populateButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  populateButtonDisabled: {
    backgroundColor: '#81C784',
    opacity: 0.7,
  },
  populateButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  listContainer: {
    padding: 16,
    paddingTop: 8,
  },
  recipeCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  recipeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  recipeDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  recipeInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoText: {
    fontSize: 14,
    color: '#FF6347',
    fontWeight: '600',
  },
  addButton: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    backgroundColor: '#FF6347',
    borderRadius: 30,
    paddingVertical: 16,
    paddingHorizontal: 24,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 50,
  },
  emptyText: {
    fontSize: 18,
    color: '#999',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#bbb',
  },
});

