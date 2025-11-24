import Recipe from '../models/Recipe.js';

// GET /api/recipes
export const getRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find().sort({ createdAt: -1 });
    res.json(recipes.map(r => ({
      dishId: r._id,
      title: r.title,
      description: r.description,
      imageUrl: r.imageUrl,
      isPublished: r.isPublished,
      createdAt: r.createdAt
    })));
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/recipes/:id
export const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    res.json(recipe);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/recipes (auth)
export const createRecipe = async (req, res) => {
  try {
    const { title, description, imageUrl, isPublished } = req.body;
    const recipe = await Recipe.create({
      title,
      description,
      imageUrl,
      isPublished: !!isPublished,
      createdBy: req.user ? req.user._id : undefined
    });
    res.status(201).json(recipe);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// PUT /api/recipes/:id/toggle (auth)
export const togglePublish = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    recipe.isPublished = !recipe.isPublished;
    await recipe.save();
    res.json({
      dishId: recipe._id,
      isPublished: recipe.isPublished
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// DELETE (optional)
export const deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    await recipe.remove();
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
