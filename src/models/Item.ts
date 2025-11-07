import mongoose, { Schema } from 'mongoose';
import { IItem } from '../types';

/**
 * Item Schema
 * Represents a menu item under a category or sub-category
 */
const itemSchema = new Schema<IItem>({
  name: {
    type: String,
    required: [true, 'Item name is required'],
    trim: true
  },
  image: {
    type: String,
    required: [true, 'Item image URL is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Item description is required'],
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
  baseAmount: {
    type: Number,
    required: [true, 'Base amount is required'],
    min: [0, 'Base amount cannot be negative']
  },
  discount: {
    type: Number,
    default: 0,
    min: [0, 'Discount cannot be negative']
  },
  totalAmount: {
    type: Number,
    required: true
  },
  categoryId: {
    type: String,
    ref: 'Category'
  },
  subCategoryId: {
    type: String,
    ref: 'SubCategory'
  }
}, {
  timestamps: true
});

// Calculate total amount before saving
itemSchema.pre('save', function(next) {
  this.totalAmount = this.baseAmount - this.discount;
  next();
});

// Index for faster search
itemSchema.index({ name: 'text' });
itemSchema.index({ categoryId: 1 });
itemSchema.index({ subCategoryId: 1 });

export default mongoose.model<IItem>('Item', itemSchema);
