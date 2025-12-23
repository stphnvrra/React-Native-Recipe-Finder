import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { createRecipe } from '../db/sqlite';

export default function AddRecipeScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [cookingTime, setCookingTime] = useState('');
  const [servings, setServings] = useState('');
  const [ingredients, setIngredients] = useState([{ name: '', quantity: '', unit: '' }]);
  const [instructions, setInstructions] = useState(['']);
  const [loading, setLoading] = useState(false);

  const addIngredientField = () => {
    setIngredients([...ingredients, { name: '', quantity: '', unit: '' }]);
  };

  const removeIngredientField = (index) => {
    const newIngredients = ingredients.filter((_, i) => i !== index);
    setIngredients(newIngredients);
  };

  const updateIngredient = (index, field, value) => {
    const newIngredients = [...ingredients];
    newIngredients[index][field] = value;
    setIngredients(newIngredients);
  };

  const addInstructionField = () => {
    setInstructions([...instructions, '']);
  };

  const removeInstructionField = (index) => {
    const newInstructions = instructions.filter((_, i) => i !== index);
    setInstructions(newInstructions);
  };

  const updateInstruction = (index, value) => {
    const newInstructions = [...instructions];
    newInstructions[index] = value;
    setInstructions(newInstructions);
  };

  const handleSubmit = async () => {
    // Validation
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a recipe title');
      return;
    }

    // Filter out empty ingredients
    const validIngredients = ingredients.filter(
      (ing) => ing.name.trim() !== ''
    );

    // Filter out empty instructions
    const validInstructions = instructions.filter(
      (inst) => inst.trim() !== ''
    );

    if (validIngredients.length === 0) {
      Alert.alert('Error', 'Please add at least one ingredient');
      return;
    }

    if (validInstructions.length === 0) {
      Alert.alert('Error', 'Please add at least one instruction');
      return;
    }

    const recipeData = {
      title: title.trim(),
      recipe_description: description.trim(),
      cooking_time: cookingTime.trim(),
      servings: servings ? parseInt(servings) : 1,
      ingredients: validIngredients,
      instructions: validInstructions,
    };

    try {
      setLoading(true);
      await createRecipe(recipeData);
      Alert.alert('Success', 'Recipe added successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() },
      ]);
    } catch (error) {
      console.error('Error creating recipe:', error);
      Alert.alert('Error', 'Failed to add recipe. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        {/* Basic Info Section */}
        <Text style={styles.sectionTitle}>Basic Information</Text>
        
        <Text style={styles.label}>Recipe Title *</Text>
        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="Enter recipe title"
          placeholderTextColor="#999"
        />

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={description}
          onChangeText={setDescription}
          placeholder="Enter recipe description"
          placeholderTextColor="#999"
          multiline
          numberOfLines={3}
        />

        <View style={styles.row}>
          <View style={styles.halfWidth}>
            <Text style={styles.label}>Cooking Time</Text>
            <TextInput
              style={styles.input}
              value={cookingTime}
              onChangeText={setCookingTime}
              placeholder="e.g., 30 minutes"
              placeholderTextColor="#999"
            />
          </View>
          <View style={styles.halfWidth}>
            <Text style={styles.label}>Servings</Text>
            <TextInput
              style={styles.input}
              value={servings}
              onChangeText={setServings}
              placeholder="e.g., 4"
              placeholderTextColor="#999"
              keyboardType="numeric"
            />
          </View>
        </View>

        {/* Ingredients Section */}
        <Text style={styles.sectionTitle}>Ingredients *</Text>
        {ingredients.map((ingredient, index) => (
          <View key={index} style={styles.ingredientRow}>
            <View style={styles.ingredientInputs}>
              <TextInput
                style={[styles.input, styles.ingredientName]}
                value={ingredient.name}
                onChangeText={(value) => updateIngredient(index, 'name', value)}
                placeholder="Ingredient name"
                placeholderTextColor="#999"
              />
              <TextInput
                style={[styles.input, styles.ingredientQuantity]}
                value={ingredient.quantity}
                onChangeText={(value) => updateIngredient(index, 'quantity', value)}
                placeholder="Qty"
                placeholderTextColor="#999"
              />
              <TextInput
                style={[styles.input, styles.ingredientUnit]}
                value={ingredient.unit}
                onChangeText={(value) => updateIngredient(index, 'unit', value)}
                placeholder="Unit"
                placeholderTextColor="#999"
              />
            </View>
            {ingredients.length > 1 && (
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removeIngredientField(index)}
              >
                <Text style={styles.removeButtonText}>✕</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
        <TouchableOpacity style={styles.addFieldButton} onPress={addIngredientField}>
          <Text style={styles.addFieldButtonText}>+ Add Ingredient</Text>
        </TouchableOpacity>

        {/* Instructions Section */}
        <Text style={styles.sectionTitle}>Instructions *</Text>
        {instructions.map((instruction, index) => (
          <View key={index} style={styles.instructionRow}>
            <Text style={styles.stepLabel}>Step {index + 1}</Text>
            <TextInput
              style={[styles.input, styles.instructionInput]}
              value={instruction}
              onChangeText={(value) => updateInstruction(index, value)}
              placeholder="Enter instruction"
              placeholderTextColor="#999"
              multiline
            />
            {instructions.length > 1 && (
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removeInstructionField(index)}
              >
                <Text style={styles.removeButtonText}>✕</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
        <TouchableOpacity style={styles.addFieldButton} onPress={addInstructionField}>
          <Text style={styles.addFieldButtonText}>+ Add Step</Text>
        </TouchableOpacity>

        {/* Submit Button */}
        <TouchableOpacity
          style={[styles.submitButton, loading && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={loading}
        >
          <Text style={styles.submitButtonText}>
            {loading ? 'Adding Recipe...' : 'Add Recipe'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  form: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfWidth: {
    width: '48%',
  },
  ingredientRow: {
    marginBottom: 12,
  },
  ingredientInputs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ingredientName: {
    flex: 2,
    marginRight: 8,
    marginBottom: 0,
  },
  ingredientQuantity: {
    flex: 1,
    marginRight: 8,
    marginBottom: 0,
  },
  ingredientUnit: {
    flex: 1,
    marginBottom: 0,
  },
  instructionRow: {
    marginBottom: 12,
  },
  stepLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF6347',
    marginBottom: 6,
  },
  instructionInput: {
    minHeight: 60,
    textAlignVertical: 'top',
    marginBottom: 0,
  },
  removeButton: {
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  removeButtonText: {
    color: '#FF6347',
    fontSize: 20,
    fontWeight: 'bold',
  },
  addFieldButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#FF6347',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  addFieldButtonText: {
    color: '#FF6347',
    fontSize: 16,
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#FF6347',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  submitButtonDisabled: {
    backgroundColor: '#ffaa99',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

