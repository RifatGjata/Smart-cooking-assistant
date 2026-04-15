const express = require("express");
const router = express.Router();
const Recipe = require("../models/recipe");

// GET all recipes
router.get("/", async (req, res) => {
  try {
    const recipes = await Recipe.find();
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new recipe
router.post('/', async (req, res) => {
  try {
    const { title, ingredients, steps } = req.body;

    if (!title || !ingredients || !steps) {
      return res.status(400).json({ message: 'Title, ingredients, and steps are required.' });
    }

    const cleanedIngredients = Array.isArray(ingredients)
      ? ingredients.map(item => item.trim()).filter(Boolean)
      : [];

    const cleanedSteps = Array.isArray(steps)
      ? steps.map(item => item.trim()).filter(Boolean)
      : [];

    if (!title.trim() || cleanedIngredients.length === 0 || cleanedSteps.length === 0) {
      return res.status(400).json({ message: 'Please provide valid recipe data.' });
    }

    const recipe = new Recipe({
      title: title.trim(),
      ingredients: cleanedIngredients,
      steps: cleanedSteps,
    });

    const savedRecipe = await recipe.save();
    res.status(201).json(savedRecipe);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create recipe.', error: error.message });
  }
});

// DELETE recipe
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Recipe.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ msg: "Recipe not found" });
    res.json({ msg: "Recipe deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// SUGGEST recipes
router.post("/suggest", async (req, res) => {
  const { ingredients } = req.body;

  if (!Array.isArray(ingredients)) {
    return res.status(400).json({ error: "Ingredients must be an array" });
  }

  try {
    const recipes = await Recipe.find({
      ingredients: { $in: ingredients },
    });
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
