import express from 'express';
import { getSubCategoriesByCategory } from '../controllers/subCategoryController';
import { getItemsByCategory, getItemsBySubCategory } from '../controllers/itemController';

const router = express.Router();

/**
 * @route   GET /api/categories/:categoryId/subcategories
 * @desc    Get all sub-categories under a category
 * @access  Public
 */
router.get('/categories/:categoryId/subcategories', getSubCategoriesByCategory);

/**
 * @route   GET /api/categories/:categoryId/items
 * @desc    Get all items under a category
 * @access  Public
 */
router.get('/categories/:categoryId/items', getItemsByCategory);

/**
 * @route   GET /api/subcategories/:subCategoryId/items
 * @desc    Get all items under a sub-category
 * @access  Public
 */
router.get('/subcategories/:subCategoryId/items', getItemsBySubCategory);

export default router;
