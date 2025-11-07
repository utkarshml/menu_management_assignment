# Postman Testing Guide

## Quick Start Collection

### 1. Create Category
```http
POST http://localhost:3000/api/categories
Content-Type: application/json

{
  "name": "Beverages",
  "image": "https://images.unsplash.com/photo-1556679343-c7306c1976bc",
  "description": "Hot and cold beverages including coffee, tea, and soft drinks",
  "taxApplicability": true,
  "tax": 5,
  "taxType": "percentage"
}
```

### 2. Create Another Category
```http
POST http://localhost:3000/api/categories
Content-Type: application/json

{
  "name": "Food",
  "image": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445",
  "description": "Delicious food items including appetizers, mains, and desserts",
  "taxApplicability": true,
  "tax": 8,
  "taxType": "percentage"
}
```

### 3. Create Sub-Category (Copy category _id from step 1)
```http
POST http://localhost:3000/api/subcategories
Content-Type: application/json

{
  "name": "Hot Coffee",
  "image": "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
  "description": "Freshly brewed hot coffee varieties",
  "categoryId": "PUT_CATEGORY_ID_HERE"
}
```

### 4. Create Item (Copy subcategory _id from step 3)
```http
POST http://localhost:3000/api/items
Content-Type: application/json

{
  "name": "Cappuccino",
  "image": "https://images.unsplash.com/photo-1534778101976-62847782c213",
  "description": "Classic Italian coffee with steamed milk foam",
  "taxApplicability": true,
  "tax": 5,
  "baseAmount": 150,
  "discount": 10,
  "subCategoryId": "PUT_SUBCATEGORY_ID_HERE"
}
```

### 5. Get All Categories
```http
GET http://localhost:3000/api/categories
```

### 6. Get Specific Category by Name
```http
GET http://localhost:3000/api/categories/Beverages
```

### 7. Get Sub-Categories under a Category
```http
GET http://localhost:3000/api/categories/PUT_CATEGORY_ID_HERE/subcategories
```

### 8. Get Items under a Sub-Category
```http
GET http://localhost:3000/api/subcategories/PUT_SUBCATEGORY_ID_HERE/items
```

### 9. Search Item by Name
```http
GET http://localhost:3000/api/items/search/Cappuccino
```

### 10. Update Item
```http
PUT http://localhost:3000/api/items/PUT_ITEM_ID_HERE
Content-Type: application/json

{
  "baseAmount": 180,
  "discount": 20
}
```

## Complete Test Data Set

### Categories
1. Beverages (5% tax)
2. Food (8% tax)
3. Desserts (6% tax)

### Sub-Categories
1. Hot Coffee (under Beverages)
2. Cold Coffee (under Beverages)
3. Appetizers (under Food)
4. Main Course (under Food)

### Items
1. Cappuccino (under Hot Coffee)
2. Espresso (under Hot Coffee)
3. Iced Latte (under Cold Coffee)
4. Spring Rolls (under Appetizers)
5. Pasta (under Main Course)

## Expected Responses

### Successful Creation
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Beverages",
    ...
  }
}
```

### Successful List
```json
{
  "success": true,
  "count": 5,
  "data": [...]
}
```

### Error Response
```json
{
  "success": false,
  "message": "Category not found"
}
```
