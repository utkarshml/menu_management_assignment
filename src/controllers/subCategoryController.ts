import { Request, Response } from 'express';
import SubCategory from '../models/SubCategory';
import Category from '../models/Category';
import { CreateSubCategoryBody } from '../types';
import mongoose, { Mongoose } from 'mongoose';

/**
 * Create a new sub-category
 * @route POST /api/subcategories
 */
export const createSubCategory = async (req: Request<{}, {}, CreateSubCategoryBody>, res: Response): Promise<void> => {
  try {
    const { name, image, description, categoryId, taxApplicability, tax, taxType } = req.body;

    // Validate required fields
    if (!name || !image || !description || !categoryId) {
      res.status(400).json({ 
        success: false, 
        message: 'Name, image, description, and categoryId are required' 
      });
      return;
    }

    // Check if category exists
    const category = await Category.findById(categoryId);
    if (!category) {
      res.status(404).json({
        success: false,
        message: 'Category not found'
      });
      return;
    }

    // Use category tax settings as default if not provided
    const subCategory = await SubCategory.create({
      name,
      image,
      description,
      categoryId,
      taxApplicability: taxApplicability !== undefined ? taxApplicability : category.taxApplicability,
      tax: tax !== undefined ? tax : category.tax,
      taxType: taxType || category.taxType
    });

    res.status(201).json({
      success: true,
      data: subCategory
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

/**
 * Get all sub-categories
 * @route GET /api/subcategories
 */
export const getAllSubCategories = async (req: Request, res: Response): Promise<void> => {
  try {
    const subCategories = await SubCategory.find().sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: subCategories.length,
      data: subCategories
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

/**
 * Get all sub-categories under a category
 * @route GET /api/categories/:categoryId/subcategories
 */
export const getSubCategoriesByCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { categoryId } = req.params;
    
    const subCategories = await SubCategory.find({ categoryId }).sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: subCategories.length,
      data: subCategories
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

/**
 * Get sub-category by ID or name
 * @route GET /api/subcategories/:identifier
 */
export const getSubCategoryByIdentifier = async (req: Request, res: Response): Promise<void> => {
  try {
    const { identifier } = req.params;
   if(mongoose.Types.ObjectId.isValid(identifier)){
      // Try to find by ID first, then by name
    let subCategory = await SubCategory.findById(identifier);
    
    if (!subCategory) {
      subCategory = await SubCategory.findOne({ name: identifier });
    }

    if (!subCategory) {
      res.status(404).json({
        success: false,
        message: 'Sub-category not found'
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: subCategory
    });
   } else{
    const subCategory = await SubCategory.findOne({ name: identifier });
      if (!subCategory) {
      res.status(404).json({
        success: false,
        message: 'Sub-category not found'
      });
      return;
    }
    res.status(200).json({
      success: true,
      data: subCategory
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
 * Update sub-category
 * @route PUT /api/subcategories/:id
 */
export const updateSubCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    
    const subCategory = await SubCategory.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!subCategory) {
      res.status(404).json({
        success: false,
        message: 'Sub-category not found'
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: subCategory
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};
