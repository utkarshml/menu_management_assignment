import express from 'express';
import {
  createCategory,
  getAllCategories,
  getCategoryByIdentifier,
  updateCategory
} from '../controllers/categoryController';

const router = express.Router();

/**
 * @route   POST /api/categories
 * @desc    Create a new category
 * @access  Public
 */
router.post('/', createCategory);

/**
 * @route   GET /api/categories
 * @desc    Get all categories
 * @access  Public
 */
router.get('/', getAllCategories);

/**
 * @route   GET /api/categories/:identifier
 * @desc    Get category by ID or name
 * @access  Public
 */
router.get('/:identifier', getCategoryByIdentifier);


/**
 * @route   PUT /api/categories/:id
 * @desc    Update category
 * @access  Public
 */
router.put('/:id', updateCategory);

export default router;
