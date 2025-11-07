import express from 'express';
import {
  createSubCategory,
  getAllSubCategories,
  getSubCategoriesByCategory,
  getSubCategoryByIdentifier,
  updateSubCategory
} from '../controllers/subCategoryController';

const router = express.Router();

/**
 * @route   POST /api/subcategories
 * @desc    Create a new sub-category
 * @access  Public
 */
router.post('/', createSubCategory);

/**
 * @route   GET /api/subcategories
 * @desc    Get all sub-categories
 * @access  Public
 */
router.get('/', getAllSubCategories);

/**
 * @route   GET /api/subcategories/:identifier
 * @desc    Get sub-category by ID or name
 * @access  Public
 */
router.get('/:identifier', getSubCategoryByIdentifier);

/**
 * @route   PUT /api/subcategories/:id
 * @desc    Update sub-category
 * @access  Public
 */
router.put('/:id', updateSubCategory);

export default router;
