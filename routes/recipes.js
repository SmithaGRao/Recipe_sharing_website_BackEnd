const express = require('express');
const router = express.Router();
const Recipe = require('../models/Recipe');

// GET all recipes
router.get('/', async (req, res) => {
    console.log('\n📥 GET /api/recipes - Fetching all recipes...');
    try {
        console.log('🔍 Querying MongoDB for recipes...');
        const recipes = await Recipe.find().sort({ createdAt: -1 });
        console.log(`✅ Found ${recipes.length} recipes`);
        res.json(recipes);
    } catch (err) {
        console.error('❌ Error fetching recipes:', err.message);
        console.error('Stack trace:', err.stack);
        res.status(500).json({ message: 'Failed to fetch recipes', error: err.message });
    }
});

// POST a new recipe
router.post('/', async (req, res) => {
    console.log('\n📥 POST /api/recipes - Creating new recipe...');
    console.log('📦 Request body received:', req.body);
    
    // Validate required fields
    if (!req.body.title || !req.body.desc) {
        console.warn('⚠️ Validation failed - Missing required fields');
        console.warn('  - title:', req.body.title || 'MISSING');
        console.warn('  - desc:', req.body.desc || 'MISSING');
        return res.status(400).json({ message: 'Title and description are required' });
    }

    console.log('✅ Validation passed - All required fields present');
    
    const recipe = new Recipe({
        title: req.body.title,
        desc: req.body.desc,
        image: req.body.image,
    });

    try {
        console.log('💾 Saving recipe to MongoDB...');
        const newRecipe = await recipe.save();
        console.log('✅ Recipe saved successfully with ID:', newRecipe._id);
        res.status(201).json(newRecipe);
    } catch (err) {
        console.error('❌ Error creating recipe:', err.message);
        console.error('Stack trace:', err.stack);
        res.status(400).json({ message: 'Failed to create recipe', error: err.message });
    }
});

module.exports = router;
