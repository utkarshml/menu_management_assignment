# Menu Management Backend (TypeScript)

A comprehensive Node.js + TypeScript + Express + MongoDB backend API for managing a hierarchical menu system with Categories, Sub-Categories, and Items.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Testing with Postman](#testing-with-postman)
- [Database Choice](#database-choice)
- [Learning Outcomes](#learning-outcomes)

## ✨ Features

- **Category Management**: Create, read, update categories with tax information
- **Sub-Category Management**: Create sub-categories under categories with inherited tax settings
- **Item Management**: Create items under categories or sub-categories with pricing
- **Search Functionality**: Search items by name
- **Hierarchical Structure**: Category → Sub-Category → Items
- **Tax Management**: Flexible tax settings at each level
- **Automatic Calculations**: Total amount calculated automatically (Base - Discount)

## 🛠 Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Environment**: dotenv for configuration

## 📁 Project Structure

```
menu-management-backend/
├── src/
│   ├── config/
│   │   └── database.ts          # Database connection
│   ├── controllers/
│   │   ├── categoryController.ts
│   │   ├── subCategoryController.ts
│   │   └── itemController.ts
│   ├── models/
│   │   ├── Category.ts
│   │   ├── SubCategory.ts
│   │   └── Item.ts
│   ├── routes/
│   │   ├── categoryRoutes.ts
│   │   ├── subCategoryRoutes.ts
│   │   ├── itemRoutes.ts
│   │   └── nestedRoutes.ts
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   └── server.ts                # Main application file
├── .env                         # Environment variables
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## 🚀 Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

### Step 1: Clone or Extract the Project

```bash
# If you have the setup script
chmod +x setup.sh
./setup.sh
cd menu-management-backend
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment

Edit the `.env` file with your settings:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/menu_management
NODE_ENV=development
```

For MongoDB Atlas, use:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/menu_management
```

## 🏃 Running the Application

### Development Mode (with auto-reload)

```bash
npm run dev
```

### Build TypeScript

```bash
npm run build
```

### Production Mode

```bash
npm start
```

The server will start on `http://localhost:3000`

## 📚 API Documentation

### Base URL
```
http://localhost:3000/api
```

### Category Endpoints

#### 1. Create Category
```http
POST /api/categories
Content-Type: application/json

{
  "name": "Beverages",
  "image": "https://example.com/beverages.jpg",
  "description": "Hot and cold drinks",
  "taxApplicability": true,
  "tax": 5,
  "taxType": "percentage"
}
```

#### 2. Get All Categories
```http
GET /api/categories
```

#### 3. Get Category by ID or Name
```http
GET /api/categories/:identifier
# Example: GET /api/categories/Beverages
# Example: GET /api/categories/507f1f77bcf86cd799439011
```

#### 4. Update Category
```http
PUT /api/categories/:id
Content-Type: application/json

{
  "description": "Updated description",
  "tax": 7
}
```

### Sub-Category Endpoints

#### 1. Create Sub-Category
```http
POST /api/subcategories
Content-Type: application/json

{
  "name": "Coffee",
  "image": "https://example.com/coffee.jpg",
  "description": "Various coffee types",
  "categoryId": "507f1f77bcf86cd799439011",
  "taxApplicability": true,
  "tax": 5
}
```

**Note**: Tax settings are inherited from parent category if not specified.

#### 2. Get All Sub-Categories
```http
GET /api/subcategories
```

#### 3. Get Sub-Categories by Category
```http
GET /api/categories/:categoryId/subcategories
```

#### 4. Get Sub-Category by ID or Name
```http
GET /api/subcategories/:identifier
```

#### 5. Update Sub-Category
```http
PUT /api/subcategories/:id
Content-Type: application/json

{
  "description": "Updated description"
}
```

### Item Endpoints

#### 1. Create Item
```http
POST /api/items
Content-Type: application/json

{
  "name": "Espresso",
  "image": "https://example.com/espresso.jpg",
  "description": "Strong coffee shot",
  "taxApplicability": true,
  "tax": 5,
  "baseAmount": 100,
  "discount": 10,
  "subCategoryId": "507f1f77bcf86cd799439011"
}
```

**Note**: Provide either `categoryId` or `subCategoryId`. Total amount is calculated automatically.

#### 2. Get All Items
```http
GET /api/items
```

#### 3. Get Items by Category
```http
GET /api/categories/:categoryId/items
```

#### 4. Get Items by Sub-Category
```http
GET /api/subcategories/:subCategoryId/items
```

#### 5. Get Item by ID or Name
```http
GET /api/items/:identifier
```

#### 6. Update Item
```http
PUT /api/items/:id
Content-Type: application/json

{
  "baseAmount": 120,
  "discount": 15
}
```

#### 7. Search Items by Name
```http
GET /api/items/search/:name
# Example: GET /api/items/search/coffee
```

### Response Format

#### Success Response
```json
{
  "success": true,
  "data": { ... },
  "count": 10  // For list endpoints
}
```

#### Error Response
```json
{
  "success": false,
  "message": "Error description"
}
```

## 🧪 Testing with Postman

### Import Collection

1. Open Postman
2. Create a new Collection named "Menu Management API"
3. Add requests for each endpoint listed above

### Sample Test Flow

1. **Create a Category**
   - POST `/api/categories`
   - Save the returned `_id`

2. **Create a Sub-Category**
   - POST `/api/subcategories`
   - Use the category `_id` as `categoryId`
   - Save the returned sub-category `_id`

3. **Create an Item**
   - POST `/api/items`
   - Use the sub-category `_id` as `subCategoryId`

4. **Get All Items**
   - GET `/api/items`
   - Verify your item appears

5. **Search Item**
   - GET `/api/items/search/ItemName`

6. **Update Item**
   - PUT `/api/items/:id`

### Environment Variables in Postman

Create a Postman environment with:
- `base_url`: `http://localhost:3000/api`
- `category_id`: (set after creating category)
- `subcategory_id`: (set after creating sub-category)
- `item_id`: (set after creating item)

## 🗄️ Database Choice

### Why MongoDB?

I chose **MongoDB** for this project for the following reasons:

1. **Flexible Schema**: MongoDB's document-based structure is perfect for hierarchical data like our menu system. Categories, sub-categories, and items can have varying attributes without rigid schema constraints.

2. **JSON-like Documents**: Since we're working with a REST API returning JSON, MongoDB's BSON format aligns naturally with our data flow, eliminating impedance mismatch.

3. **Scalability**: MongoDB scales horizontally with ease, which is important for menu systems that might grow to thousands of items across multiple locations/franchises.

4. **Fast Reads**: Menu data is read-heavy (customers browsing menus), and MongoDB excels at read operations with proper indexing.

5. **Rich Query Capabilities**: Features like text search, regex matching, and aggregation pipelines make it easy to implement search functionality and complex queries.

6. **Mongoose ODM**: Provides excellent TypeScript support, schema validation, and middleware hooks (like our automatic totalAmount calculation).

**Alternative Considerations**:
- **PostgreSQL**: Would be great if we needed complex transactions or strict relationships
- **MySQL**: Good for structured data but less flexible for evolving schemas
- **Redis**: Excellent for caching but not ideal as primary database

## 📖 Learning Outcomes

### 3 Things I Learned from This Assignment

1. **TypeScript Best Practices with Express**: 
   - Learned how to properly type Express Request/Response objects
   - Using interfaces for request bodies and document schemas
   - Handling async/await with proper error types in TypeScript
   - Configuring tsconfig.json for Node.js projects

2. **Hierarchical Data Modeling**:
   - Designing flexible schemas that support optional relationships
   - Implementing inheritance patterns (sub-categories inheriting tax from categories)
   - Using pre-save hooks for automatic calculations
   - Creating efficient indexes for search and nested queries

3. **RESTful API Design Patterns**:
   - Structuring nested routes (`/categories/:id/subcategories`)
   - Implementing search functionality with flexible identifiers (ID or name)
   - Proper HTTP status codes and consistent response formats
   - Separation of concerns with controller/route/model architecture

## 🎯 Most Difficult Part

The most challenging aspect was **handling the flexible relationships between items, categories, and sub-categories** while maintaining data integrity. Specifically:

- Items can belong to either a category OR a sub-category (not both)
- Sub-categories should inherit tax settings from categories by default
- Ensuring automatic recalculation of totalAmount when base or discount changes
- Implementing search that works across the hierarchy

The solution required careful validation logic, Mongoose middleware hooks, and proper error handling to maintain consistency.

## 💡 What I Would Do Differently with More Time

1. **Authentication & Authorization**:
   - Add JWT-based authentication
   - Role-based access control (admin, manager, viewer)
   - Protect create/update/delete endpoints

2. **Advanced Features**:
   - Pagination for list endpoints
   - Filtering and sorting options
   - Bulk operations (create multiple items at once)
   - Soft delete functionality instead of permanent deletion
   - Upload actual images (integrate with AWS S3 or Cloudinary)

3. **Testing**:
   - Unit tests with Jest
   - Integration tests for all endpoints
   - Test coverage reporting
   - Load testing for performance optimization

4. **Enhanced Validation**:
   - Use Joi or Zod for request validation
   - Custom validators for URLs, tax ranges
   - More detailed error messages

5. **Performance Optimization**:
   - Implement Redis caching for frequently accessed data
   - Add database query optimization with explain plans
   - Implement rate limiting and request throttling

6. **Documentation**:
   - Auto-generate API docs with Swagger/OpenAPI
   - Add JSDoc comments for all functions
   - Create Postman collection export

7. **DevOps**:
   - Docker containerization
   - CI/CD pipeline setup
   - Deploy to cloud (AWS, Heroku, or Vercel)
   - Environment-specific configurations

8. **Monitoring & Logging**:
   - Add Winston or Pino for structured logging
   - Error tracking with Sentry
   - Performance monitoring with New Relic

## 🤝 Contributing

This is an assignment project, but feel free to fork and enhance!

## 📝 License

ISC

## 👤 Author

Created as part of a backend development assignment.

---

**Happy Coding! ☕**
