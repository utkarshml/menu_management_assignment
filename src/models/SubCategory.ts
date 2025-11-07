import mongoose, { Schema } from 'mongoose';
import { ISubCategory, TaxType } from '../types';

/**
 * SubCategory Schema
 * Represents a sub-category under a category
 * Tax settings inherit from parent category by default
 */
const subCategorySchema = new Schema<ISubCategory>({
  name: {
    type: String,
    required: [true, 'Sub-category name is required'],
    trim: true
  },
  image: {
    type: String,
    required: [true, 'Sub-category image URL is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Sub-category description is required'],
    trim: true
  },
  taxApplicability: {
    type: Boolean
  },
  tax: {
    type: Number,
    min: [0, 'Tax cannot be negative']
  },
  taxType: {
    type: String,
    enum: Object.values(TaxType)
  },
  categoryId: {
    type: String,
    required: [true, 'Category ID is required'],
    ref: 'Category'
  }
}, {
  timestamps: true
});

// Index for faster search and queries
subCategorySchema.index({ name: 'text' });
subCategorySchema.index({ categoryId: 1 });

export default mongoose.model<ISubCategory>('SubCategory', subCategorySchema);
