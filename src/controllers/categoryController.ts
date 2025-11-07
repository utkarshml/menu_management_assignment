import { Request, Response } from 'express';
import Category from '../models/Category';
import { CreateCategoryBody } from '../types';
import mongoose from 'mongoose';

/**
 * Create a new category
 * @route POST /api/categories
 */
export const createCategory = async (req: Request<{}, {}, CreateCategoryBody>, res: Response): Promise<void> => {
  try {
    const { name, image, description, taxApplicability, tax, taxType } = req.body;

    // Validate required fields
    if (!name || !image || !description) {
      res.status(400).json({ 
        success: false, 
        message: 'Name, image, and description are required' 
      });
      return;
    }

    // Create category
    const category = await Category.create({
      name,
      image,
      description,
      taxApplicability: taxApplicability || false,
      tax: taxApplicability ? (tax || 0) : 0,
      taxType: taxType || 'none'
    });

    res.status(201).json({
      success: true,
      data: category
    });
  } catch (error: any) {
    // Handle duplicate key error
    if (error.code === 11000) {
      res.status(400).json({
        success: false,
        message: 'Category with this name already exists'
      });
      return;
    }

    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

/**
 * Get all categories
 * @route GET /api/categories
 */
export const getAllCategories = async (req: Request, res: Response): Promise<void> => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: categories.length,
      data: categories
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

/**
 * Get category by ID or name
 * @route GET /api/categories/:identifier
 */
export const getCategoryByIdentifier = async (req: Request, res: Response): Promise<void> => {
  try {
    const { identifier } = req.params;
    
    if(mongoose.Types.ObjectId.isValid(identifier)){
          // Try to find by ID first, then by name
    let category = await Category.findById(identifier);
       if (!category) {
      category = await Category.findOne({ name: identifier });
    }

    if (!category) {
      res.status(404).json({
        success: false,
        message: 'Category not found'
      });
      return;
    }
   res.status(200).json({
      success: true,
      data: category
    });
    
    } else{
      const category = await Category.findOne({ name: identifier });
      if (!category) {
        res.status(404).json({
          success: false,
          message: 'Category not found'
        });
        return;
      }
      res.status(200).json({
        success: true,
        data: category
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
 * Update category
 * @route PUT /api/categories/:id
 */
export const updateCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    
    const category = await Category.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!category) {
      res.status(404).json({
        success: false,
        message: 'Category not found'
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: category
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};
