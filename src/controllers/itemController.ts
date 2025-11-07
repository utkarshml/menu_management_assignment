import { Request, Response } from 'express';
import Item from '../models/Item';
import Category from '../models/Category';
import SubCategory from '../models/SubCategory';
import { CreateItemBody } from '../types';
import mongoose from 'mongoose';

/**
 * Create a new item
 * @route POST /api/items
 */
export const createItem = async (req: Request<{}, {}, CreateItemBody>, res: Response): Promise<void> => {
  try {
    const { 
      name, image, description, taxApplicability, tax, 
      baseAmount, discount, categoryId, subCategoryId 
    } = req.body;

    // Validate required fields
    if (!name || !image || !description || baseAmount === undefined) {
      res.status(400).json({ 
        success: false, 
        message: 'Name, image, description, and baseAmount are required' 
      });
      return;
    }

    // Validate that either categoryId or subCategoryId is provided
    if (!categoryId && !subCategoryId) {
      res.status(400).json({
        success: false,
        message: 'Either categoryId or subCategoryId must be provided'
      });
      return;
    }

    // Validate category or subcategory exists
    if (categoryId) {
      const category = await Category.findById(categoryId);
      if (!category) {
        res.status(404).json({
          success: false,
          message: 'Category not found'
        });
        return;
      }
    }

    if (subCategoryId) {
      const subCategory = await SubCategory.findById(subCategoryId);
      if (!subCategory) {
        res.status(404).json({
          success: false,
          message: 'Sub-category not found'
        });
        return;
      }
    }

    // Calculate total amount
    const totalAmount = baseAmount - (discount || 0);

    // Create item
    const item = await Item.create({
      name,
      image,
      description,
      taxApplicability: taxApplicability || false,
      tax: taxApplicability ? (tax || 0) : 0,
      baseAmount,
      discount: discount || 0,
      totalAmount,
      categoryId,
      subCategoryId
    });

    res.status(201).json({
      success: true,
      data: item
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

/**
 * Get all items
 * @route GET /api/items
 */
export const getAllItems = async (req: Request, res: Response): Promise<void> => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

/**
 * Get all items under a category
 * @route GET /api/categories/:categoryId/items
 */
export const getItemsByCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { categoryId } = req.params;
    
    const items = await Item.find({ categoryId }).sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

/**
 * Get all items under a sub-category
 * @route GET /api/subcategories/:subCategoryId/items
 */
export const getItemsBySubCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { subCategoryId } = req.params;
    
    const items = await Item.find({ subCategoryId }).sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

/**
 * Get item by ID or name
 * @route GET /api/items/:identifier
 */
export const getItemByIdentifier = async (req: Request, res: Response): Promise<void> => {
  try {
    const { identifier } = req.params;
    
   if(mongoose.Types.ObjectId.isValid(identifier)){
      // Try to find by ID first, then by name
    let item = await Item.findById(identifier);
    
    if (!item) {
      item = await Item.findOne({ name: identifier });
    }

    if (!item) {
      res.status(404).json({
        success: false,
        message: 'Item not found'
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: item
    });
   }else {
    const item = await Item.findOne({ name: identifier });
      if (!item) {
        res.status(404).json({
          success: false,
          message: 'Item not found'
        });
        return;
      }
      
      res.status(200).json({
        success: true,
        data: item
      });
   }
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

/**
 * Update item
 * @route PUT /api/items/:id
 */
export const updateItem = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    
    // If baseAmount or discount is being updated, recalculate totalAmount
    if (req.body.baseAmount !== undefined || req.body.discount !== undefined) {
      const currentItem = await Item.findById(id);
      if (currentItem) {
        const baseAmount = req.body.baseAmount !== undefined ? req.body.baseAmount : currentItem.baseAmount;
        const discount = req.body.discount !== undefined ? req.body.discount : currentItem.discount;
        req.body.totalAmount = baseAmount - discount;
      }
    }

    const item = await Item.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!item) {
      res.status(404).json({
        success: false,
        message: 'Item not found'
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: item
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

/**
 * Search items by name
 * @route GET /api/items/search/:name
 */
export const searchItemsByName = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name } = req.params;
    
    // Use text search or regex for partial matching
    const items = await Item.find({
      name: { $regex: name, $options: 'i' }
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};
