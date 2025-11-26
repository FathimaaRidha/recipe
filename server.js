// index.js
const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json()); // Parses incoming JSON requests

// In-memory data store (mock database)
let recipes = [];

// CREATE: POST /api/recipes
app.post('/api/recipes', (req, res) => {
    const { name, ingredients, instructions,cookTime, difficulty } = req.body;

    // Validation
    if (!name || !Array.isArray(ingredients)|| !instructions || typeof cookTime !== 'number' || !['easy', 'medium', 'hard'].includes(difficulty)) {
        return res.status(400).json({ error: 'Invalid data format. Ensure all fields are correctly filled.' });
    }

    // Create new recipe
    const newRecipe = { id: Date.now().toString(), name, ingredients, instructions,cookTime, difficulty };
    recipes.push(newRecipe);
    
    res.status(201).json(newRecipe);
});

// READ: GET /api/recipes
app.get('/api/recipes', (req, res) => {
    res.status(200).json(recipes);
});

// UPDATE: PUT /api/recipes/:id
app.put('/api/recipes/:id', (req, res) => {
    const { id } = req.params;
    const { name, ingredients, cookTime, difficulty } = req.body;

    const recipeIndex = recipes.findIndex(r => r.id === id);
    
    if (recipeIndex === -1) {
        return res.status(404).json({ error: 'Recipe not found.' });
    }

    // Validation
    if (!name || !Array.isArray(ingredients) || typeof cookTime !== 'number' || !['easy', 'medium', 'hard'].includes(difficulty)) {
        return res.status(400).json({ error: 'Invalid data format.' });
    }

    // Update recipe
    recipes[recipeIndex] = { id, name, ingredients, cookTime, difficulty };
    res.status(200).json(recipes[recipeIndex]);
});

// DELETE: DELETE /api/recipes/:id
app.delete('/api/recipes/:id', (req, res) => {
    const { id } = req.params;
    
    const recipeIndex = recipes.findIndex(r => r.id === id);
    
    if (recipeIndex === -1) {
        return res.status(404).json({ error: 'Recipe not found.' });
    }

    recipes.splice(recipeIndex, 1);
    res.status(204).send(); // No content
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
