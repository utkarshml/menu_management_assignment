import mongoose, { Schema } from 'mongoose';
import { ICategory, TaxType } from '../types';

/**
 * Category Schema
 * Represents a menu category with tax information
 */
const categorySchema = new Schema<ICategory>({
  name: {
    type: String,
    required: [true, 'Category name is required'],
    trim: true,
    unique: true
  },
  image: {
    type: String,
    required: [true, 'Category image URL is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Category description is required'],
    trim: true
  },
  taxApplicability: {
    type: Boolean,
    default: false
  },
  tax: {
    type: Number,
    default: 0,
    min: [0, 'Tax cannot be negative']
  },
  taxType: {
    type: String,
    enum: Object.values(TaxType),
    default: TaxType.NONE
  }
}, {
  timestamps: true
});

// Index for faster search
categorySchema.index({ name: 'text' });

export default mongoose.model<ICategory>('Category', categorySchema);
