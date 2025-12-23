# Recipe Finder App

A simple mobile application for viewing, adding, and managing recipes with ingredients and cooking instructions.

## Tech Stack

- **Frontend**: React Native with Expo Go
- **Backend**: Python Flask
- **Database**: SQLite

## Features

- 📱 View all recipes in a clean list
- 📖 View detailed recipe information including ingredients and step-by-step instructions
- ➕ Add new recipes with ingredients and cooking steps
- 🔄 Pull to refresh recipe list
- 💾 Local SQLite database following the provided ERD schema

## Project Structure

```
recipe-finder/
├── app.py                  # Main Flask application
├── database.py             # Database setup and initialization
├── requirements.txt        # Python dependencies
├── run.sh                  # Backend startup script
├── recipe_finder.db        # SQLite database (auto-generated)
│
└── mobile/                 # React Native Expo app
    ├── src/
    │   ├── screens/        # Screen components
    │   │   ├── RecipeListScreen.js
    │   │   ├── RecipeDetailScreen.js
    │   │   └── AddRecipeScreen.js
    │   └── config/
    │       └── api.js      # API configuration
    ├── App.js              # Main app component
    ├── app.json            # Expo configuration
    ├── package.json        # Node dependencies
    └── run.sh              # Frontend startup script
```

## Setup Instructions

### Backend Setup

1. Navigate to the project directory:
   ```bash
   cd recipe-finder
   ```

2. Create a virtual environment:
   ```bash
   python3 -m venv venv
   ```

3. Activate the virtual environment:
   ```bash
   source venv/bin/activate
   ```

4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. Initialize the database:
   ```bash
   python database.py
   ```

6. Run the Flask server:
   ```bash
   python app.py
   ```

   The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the mobile directory:
   ```bash
   cd mobile
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Update the API base URL in `src/config/api.js`:
   - For iOS Simulator: Use `http://localhost:5000/api`
   - For Android Emulator: Use `http://10.0.2.2:5000/api`
   - For Physical Device: Use your computer's IP address (e.g., `http://192.168.1.x:5000/api`)

4. Start the Expo development server:
   ```bash
   npm start
   ```

5. Scan the QR code with:
   - **iOS**: Camera app (opens in Expo Go)
   - **Android**: Expo Go app

## Database Schema

The application follows the ERD schema with the following tables:

- `tbl_users` - User accounts
- `tbl_profiles` - User profiles
- `tbl_recipes` - Recipe information
- `tbl_ingredients` - Ingredient list
- `tbl_recipe_ingredients` - Recipe-ingredient relationships
- `tbl_instructions` - Step-by-step cooking instructions
- `tbl_category` - Recipe categories
- `tbl_recipe_categories` - Recipe-category relationships
- `tbl_reviews` - Recipe reviews
- `tbl_favorites` - User favorite recipes

**Note**: For simplicity, this app focuses on core features (viewing and adding recipes). Authentication and other advanced features are not implemented.

## API Endpoints

### Get All Recipes
```
GET /api/recipes
```

### Get Recipe Detail
```
GET /api/recipes/<recipe_id>
```

### Create New Recipe
```
POST /api/recipes
Content-Type: application/json

{
  "title": "Recipe Title",
  "recipe_description": "Description",
  "cooking_time": "30 minutes",
  "servings": 4,
  "ingredients": [
    {
      "name": "Ingredient Name",
      "quantity": "100g",
      "unit": ""
    }
  ],
  "instructions": [
    "Step 1 description",
    "Step 2 description"
  ]
}
```

### Health Check
```
GET /api/health
```

## Sample Data

The database comes pre-loaded with two sample recipes:
1. **Spaghetti Carbonara** - Classic Italian pasta dish
2. **Chicken Adobo** - Filipino chicken dish

## Troubleshooting

### Backend Issues

- **Database not initializing**: Run `python database.py` manually
- **Port already in use**: Change the port in `app.py` (default: 5000)
- **Module not found**: Make sure virtual environment is activated and dependencies are installed

### Frontend Issues

- **Cannot connect to backend**: 
  - Make sure backend is running
  - Check the API_BASE_URL in `src/config/api.js`
  - Use correct IP address for physical devices
  
- **Expo Go not opening**:
  - Make sure Expo Go app is installed on your device
  - Check if your phone and computer are on the same network

- **Asset warnings**: 
  - Add placeholder images in `frontend/assets/` directory
  - See `frontend/assets/README.md` for required assets

## Development

### Adding New Features

The codebase is modular and well-organized:

- **Backend**: Add new routes in `app.py` or create new route files
- **Frontend**: Add new screens in `src/screens/` and update navigation in `App.js`
- **API calls**: Add new API methods in `src/config/api.js`

### Code Guidelines

- Use descriptive variable and function names
- Add comments for complex logic
- Keep files under 300 lines
- Follow existing code style and structure

## License

This project is for educational purposes.

