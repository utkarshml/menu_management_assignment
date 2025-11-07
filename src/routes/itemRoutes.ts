import express from 'express';
import {
  createItem,
  getAllItems,
  getItemsByCategory,
  getItemsBySubCategory,
  getItemByIdentifier,
  updateItem,
  searchItemsByName
} from '../controllers/itemController';

const router = express.Router();

/**
 * @route   POST /api/items
 * @desc    Create a new item
 * @access  Public
 */
router.post('/', createItem);

/**
 * @route   GET /api/items
 * @desc    Get all items
 * @access  Public
 */
router.get('/', getAllItems);

/**
 * @route   GET /api/items/search/:name
 * @desc    Search items by name
 * @access  Public
 */
router.get('/search/:name', searchItemsByName);

/**
 * @route   GET /api/items/:identifier
 * @desc    Get item by ID or name
 * @access  Public
 */
router.get('/:identifier', getItemByIdentifier);

/**
 * @route   PUT /api/items/:id
 * @desc    Update item
 * @access  Public
 */
router.put('/:id', updateItem);

export default router;
