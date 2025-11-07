import { Document } from 'mongoose';

/**
 * Tax type enumeration
 */
export enum TaxType {
  PERCENTAGE = 'percentage',
  FIXED = 'fixed',
  NONE = 'none'
}

/**
 * Category Interface
 */
export interface ICategory extends Document {
  name: string;
  image: string;
  description: string;
  taxApplicability: boolean;
  tax: number;
  taxType: TaxType;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * SubCategory Interface
 */
export interface ISubCategory extends Document {
  name: string;
  image: string;
  description: string;
  taxApplicability?: boolean;
  tax?: number;
  taxType?: TaxType;
  categoryId: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Item Interface
 */
export interface IItem extends Document {
  name: string;
  image: string;
  description: string;
  taxApplicability: boolean;
  tax: number;
  baseAmount: number;
  discount: number;
  totalAmount: number;
  categoryId?: string;
  subCategoryId?: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Request body types
 */
export interface CreateCategoryBody {
  name: string;
  image: string;
  description: string;
  taxApplicability: boolean;
  tax?: number;
  taxType?: TaxType;
}

export interface CreateSubCategoryBody {
  name: string;
  image: string;
  description: string;
  categoryId: string;
  taxApplicability?: boolean;
  tax?: number;
  taxType?: TaxType;
}

export interface CreateItemBody {
  name: string;
  image: string;
  description: string;
  taxApplicability: boolean;
  tax?: number;
  baseAmount: number;
  discount: number;
  categoryId?: string;
  subCategoryId?: string;
}
