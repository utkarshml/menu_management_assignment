# Complete API Documentation

## Overview
This API manages a hierarchical menu structure with Categories, Sub-Categories, and Items.

## Base URL
```
http://localhost:3000/api
```

## Response Format
All responses follow this structure:

**Success:**
```json
{
  "success": true,
  "data": { ... },
  "count": 10  // Only for list endpoints
}
```

**Error:**
```json
{
  "success": false,
  "message": "Error description"
}
```

## HTTP Status Codes
- `200 OK`: Successful GET, PUT requests
- `201 Created`: Successful POST requests
- `400 Bad Request`: Invalid input data
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

---

## Categories API

### Create Category
Creates a new menu category.

**Endpoint:** `POST /api/categories`

**Request Body:**
```json
{
  "name": "string (required, unique)",
  "image": "string (required, URL)",
  "description": "string (required)",
  "taxApplicability": "boolean (optional, default: false)",
  "tax": "number (optional, default: 0)",
  "taxType": "string (optional, enum: percentage|fixed|none)"
}
```

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Beverages",
    "image": "https://example.com/beverages.jpg",
    "description": "Hot and cold drinks",
    "taxApplicability": true,
    "tax": 5,
    "taxType": "percentage",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Get All Categories
Retrieves all categories.

**Endpoint:** `GET /api/categories`

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 3,
  "data": [
    { ...category1 },
    { ...category2 },
    { ...category3 }
  ]
}
```

### Get Category by ID or Name
Retrieves a specific category.

**Endpoint:** `GET /api/categories/:identifier`

**Parameters:**
- `identifier`: Category ID (ObjectId) or name (string)

**Examples:**
- `/api/categories/507f1f77bcf86cd799439011`
- `/api/categories/Beverages`

**Response:** `200 OK`
```json
{
  "success": true,
  "data": { ...category }
}
```

### Update Category
Updates an existing category.

**Endpoint:** `PUT /api/categories/:id`

**Parameters:**
- `id`: Category ID (ObjectId)

**Request Body:** (all fields optional)
```json
{
  "name": "string",
  "image": "string",
  "description": "string",
  "taxApplicability": "boolean",
  "tax": "number",
  "taxType": "string"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": { ...updatedCategory }
}
```

---

## Sub-Categories API

### Create Sub-Category
Creates a new sub-category under a category.

**Endpoint:** `POST /api/subcategories`

**Request Body:**
```json
{
  "name": "string (required)",
  "image": "string (required, URL)",
  "description": "string (required)",
  "categoryId": "string (required, ObjectId)",
  "taxApplicability": "boolean (optional, inherits from category)",
  "tax": "number (optional, inherits from category)",
  "taxType": "string (optional, inherits from category)"
}
```

**Note:** If tax fields are not provided, they inherit from the parent category.

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Hot Coffee",
    "image": "https://example.com/coffee.jpg",
    "description": "Freshly brewed hot coffee",
    "categoryId": "507f1f77bcf86cd799439011",
    "taxApplicability": true,
    "tax": 5,
    "taxType": "percentage",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Get All Sub-Categories
Retrieves all sub-categories.

**Endpoint:** `GET /api/subcategories`

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 5,
  "data": [ ...subCategories ]
}
```

### Get Sub-Categories by Category
Retrieves all sub-categories under a specific category.

**Endpoint:** `GET /api/categories/:categoryId/subcategories`

**Parameters:**
- `categoryId`: Category ID (ObjectId)

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 2,
  "data": [ ...subCategories ]
}
```

### Get Sub-Category by ID or Name
Retrieves a specific sub-category.

**Endpoint:** `GET /api/subcategories/:identifier`

**Parameters:**
- `identifier`: Sub-Category ID (ObjectId) or name (string)

**Response:** `200 OK`
```json
{
  "success": true,
  "data": { ...subCategory }
}
```

### Update Sub-Category
Updates an existing sub-category.

**Endpoint:** `PUT /api/subcategories/:id`

**Parameters:**
- `id`: Sub-Category ID (ObjectId)

**Request Body:** (all fields optional)
```json
{
  "name": "string",
  "image": "string",
  "description": "string",
  "taxApplicability": "boolean",
  "tax": "number",
  "taxType": "string"
}
```

**Response:** `200 OK`
```json
{
  "success": true,
  "data": { ...updatedSubCategory }
}
```

---

## Items API

### Create Item
Creates a new item under a category or sub-category.

**Endpoint:** `POST /api/items`

**Request Body:**
```json
{
  "name": "string (required)",
  "image": "string (required, URL)",
  "description": "string (required)",
  "taxApplicability": "boolean (optional, default: false)",
  "tax": "number (optional, default: 0)",
  "baseAmount": "number (required, >= 0)",
  "discount": "number (optional, default: 0, >= 0)",
  "categoryId": "string (ObjectId, required if no subCategoryId)",
  "subCategoryId": "string (ObjectId, required if no categoryId)"
}
```

**Note:** 
- Either `categoryId` or `subCategoryId` must be provided (not both)
- `totalAmount` is calculated automatically as `baseAmount - discount`

**Response:** `201 Created`
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "name": "Cappuccino",
    "image": "https://example.com/cappuccino.jpg",
    "description": "Classic Italian coffee",
    "taxApplicability": true,
    "tax": 5,
    "baseAmount": 150,
    "discount": 10,
    "totalAmount": 140,
    "subCategoryId": "507f1f77bcf86cd799439012",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

### Get All Items
Retrieves all items.

**Endpoint:** `GET /api/items`

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 10,
  "data": [ ...items ]
}
```

### Get Items by Category
Retrieves all items under a specific category.

**Endpoint:** `GET /api/categories/:categoryId/items`

**Parameters:**
- `categoryId`: Category ID (ObjectId)

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 5,
  "data": [ ...items ]
}
```

### Get Items by Sub-Category
Retrieves all items under a specific sub-category.

**Endpoint:** `GET /api/subcategories/:subCategoryId/items`

**Parameters:**
- `subCategoryId`: Sub-Category ID (ObjectId)

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 3,
  "data": [ ...items ]
}
```

### Get Item by ID or Name
Retrieves a specific item.

**Endpoint:** `GET /api/items/:identifier`

**Parameters:**
- `identifier`: Item ID (ObjectId) or name (string)

**Response:** `200 OK`
```json
{
  "success": true,
  "data": { ...item }
}
```

### Update Item
Updates an existing item.

**Endpoint:** `PUT /api/items/:id`

**Parameters:**
- `id`: Item ID (ObjectId)

**Request Body:** (all fields optional)
```json
{
  "name": "string",
  "image": "string",
  "description": "string",
  "taxApplicability": "boolean",
  "tax": "number",
  "baseAmount": "number",
  "discount": "number"
}
```

**Note:** If `baseAmount` or `discount` is updated, `totalAmount` is recalculated automatically.

**Response:** `200 OK`
```json
{
  "success": true,
  "data": { ...updatedItem }
}
```

### Search Items by Name
Searches for items by name (case-insensitive, partial match).

**Endpoint:** `GET /api/items/search/:name`

**Parameters:**
- `name`: Search term (string)

**Example:** `/api/items/search/coffee`

**Response:** `200 OK`
```json
{
  "success": true,
  "count": 3,
  "data": [
    { name: "Hot Coffee", ... },
    { name: "Iced Coffee", ... },
    { name: "Coffee Latte", ... }
  ]
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Name, image, and description are required"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Category not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Server error"
}
```

---

## Data Validation Rules

### Category
- `name`: Required, unique, string
- `image`: Required, string (URL)
- `description`: Required, string
- `taxApplicability`: Boolean, default false
- `tax`: Number >= 0
- `taxType`: Enum (percentage, fixed, none)

### Sub-Category
- `name`: Required, string
- `image`: Required, string (URL)
- `description`: Required, string
- `categoryId`: Required, valid ObjectId
- `taxApplicability`: Optional, inherits from category
- `tax`: Optional, inherits from category
- `taxType`: Optional, inherits from category

### Item
- `name`: Required, string
- `image`: Required, string (URL)
- `description`: Required, string
- `taxApplicability`: Boolean, default false
- `tax`: Number >= 0
- `baseAmount`: Required, number >= 0
- `discount`: Number >= 0, default 0
- `categoryId` OR `subCategoryId`: One required, valid ObjectId
- `totalAmount`: Auto-calculated (baseAmount - discount)

---

## Tips for Testing

1. **Create in Order**: Always create Category → Sub-Category → Item
2. **Save IDs**: Copy the `_id` from responses to use in subsequent requests
3. **Check Inheritance**: Sub-categories inherit tax settings from categories
4. **Verify Calculations**: Items automatically calculate `totalAmount`
5. **Use Search**: Test partial and case-insensitive searches
6. **Test Updates**: Update items and verify `totalAmount` recalculation

---

## Common Use Cases

### Creating a Complete Menu Structure
1. Create categories (Beverages, Food, Desserts)
2. Create sub-categories under each category
3. Create items under sub-categories
4. Use search to find specific items
5. Update prices and tax settings as needed

### Querying Menu Data
1. Get all categories to display menu sections
2. For each category, get sub-categories
3. For each sub-category, get items
4. Display in hierarchical structure

### Searching
1. User enters "cof" in search box
2. Call `/api/items/search/cof`
3. Returns all items containing "cof" (coffee, cappuccino, etc.)
