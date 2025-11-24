import express from 'express';
import {
  getRecipes,
  getRecipeById,
  createRecipe,
  togglePublish,
  deleteRecipe
} from '../controllers/recipeController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getRecipes);
router.get('/:id', getRecipeById);
router.post('/', protect, createRecipe);
router.put('/:id/toggle', protect, togglePublish);
router.delete('/:id', protect, deleteRecipe);

export default router;
