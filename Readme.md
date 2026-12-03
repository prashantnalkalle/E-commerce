 
# Flipkart Product Management API

A RESTful backend API for an e-commerce product management system built using **Node.js, Express.js, and MongoDB**. This project provides complete product management functionality, including product listing, searching, filtering, sorting, pagination, and CRUD operations.

The API is designed to manage product information efficiently and can be integrated with an Angular or any other frontend application.

##  Features

- **Product Management (CRUD)**
  - Create new products.
  - Retrieve all products.
  - Retrieve a single product by ID.
  - Update existing products.
  - Partially update product information.
  - Delete products.

- **Product Search**
  - Search products by keyword.
  - Search across product name, description, brand, category, specifications, and product ID.
  - Case-insensitive search.

- **Product Filtering**
  - Filter products by category.
  - Filter products by brand.
  - Filter products by minimum and maximum price.
  - Combine multiple filters with keyword search.

- **Product Sorting**
  - Sort by price.
  - Sort by product name.
  - Sort by rating.
  - Sort by crawl date.
  - Support ascending and descending order.

- **Pagination**
  - Retrieve products page by page.
  - Customize the number of products per page.

- **Database Integration**
  - MongoDB database integration.
  - Mongoose schema and model.
  - Data validation.

- **Error Handling**
  - Validation error handling.
  - Invalid MongoDB ObjectId handling.
  - Product not found handling.
  - Server error handling.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB ODM |
| dotenv | Environment variable management |
| CORS | Cross-Origin Resource Sharing |

##  Project Structure

```text
backend/
│
├── node_modules/
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
│
└── README.md
```

*Note: This structure represents the current backend setup. It can be expanded into MVC architecture as the project grows.*

##  Installation and Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the Project

```bash
cd backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
```

### 5. Start the Server

```bash
node server.js
```

The server will start at:

```text
http://localhost:3000
```

## 🔗 API Documentation

Base URL:

```text
http://localhost:3000/api/products
```

### 1. Get All Products

**GET** `/api/products`

Fetch products with pagination.

Query Parameters:

| Parameter | Description | Default |
|---|---|---|
| page | Page number | 1 |
| limit | Products per page | 26 |

Example:

```http
GET /api/products?page=1&limit=26
```

### 2. Search Products

**GET** `/api/products/search`

Search products using keywords across multiple fields.

Query Parameters:

| Parameter | Description |
|---|---|
| keyword | Search keyword |
| page | Page number |
| limit | Products per page |

Example:

```http
GET /api/products/search?keyword=mobile&page=1&limit=26
```

### 3. Filter Products

**GET** `/api/products/filter`

Filter products using different criteria.

Query Parameters:

| Parameter | Description |
|---|---|
| category | Filter by category |
| brand | Filter by brand |
| minprice | Minimum retail price |
| maxprice | Maximum retail price |
| keyword | Search keyword |
| page | Page number |
| limit | Products per page |

Example:

```http
GET /api/products/filter?category=electronics&brand=Samsung&minprice=1000&maxprice=50000
```

### 4. Sort Products

**GET** `/api/products/sort`

Sort products based on selected fields.

Query Parameters:

| Parameter | Description | Values |
|---|---|---|
| sortBy | Sorting field | price, name, rating, date |
| order | Sorting order | asc, desc |
| page | Page number | Number |
| limit | Products per page | Number |

Examples:

```http
GET /api/products/sort?sortBy=price&order=asc
```

```http
GET /api/products/sort?sortBy=rating&order=desc
```

### 5. Get Single Product

**GET** `/api/products/:id`

Fetch a particular product using its MongoDB ObjectId.

Example:

```http
GET /api/products/PRODUCT_ID
```

### 6. Create Product

**POST** `/api/products`

Create a new product.

Request Body:

```json
{
  "uniq_id": "product-101",
  "product_name": "Sample Product",
  "product_category_tree": ["Electronics", "Mobiles"],
  "retail_price": 25000,
  "discounted_price": 22000,
  "image": [
    "https://example.com/image1.jpg",
    "https://example.com/image2.jpg"
  ],
  "description": "Product description",
  "product_rating": "4",
  "overall_rating": "4.2",
  "brand": "Samsung",
  "product_specifications": [
    {
      "key": "RAM",
      "value": "8 GB"
    },
    {
      "key": "Storage",
      "value": "128 GB"
    }
  ]
}
```

### 7. Update Product

**PUT** `/api/products/:id`

Update an existing product.

```http
PUT /api/products/PRODUCT_ID
```

Send the updated product fields in the request body.

### 8. Partially Update Product

**PATCH** `/api/products/:id`

Update selected product fields without sending the entire product object.

```http
PATCH /api/products/PRODUCT_ID
```

Example Request Body:

```json
{
  "retail_price": 28000,
  "discounted_price": 24000
}
```

### 9. Delete Product

**DELETE** `/api/products/:id`

Delete a product using its MongoDB ObjectId.

```http
DELETE /api/products/PRODUCT_ID
```

## 📦 Product Data Model

The product schema contains the following fields:

| Field | Data Type | Description |
|---|---|---|
| uniq_id | String | Unique product identifier |
| crawl_timestamp | String | Product crawl timestamp |
| product_url | String | Product URL |
| product_name | String | Product name |
| product_category_tree | Array | Product categories |
| pid | String | Product identifier |
| retail_price | Number | Original retail price |
| discounted_price | Number | Discounted price |
| image | Array | Product image URLs |
| is_FK_Advantage_product | Boolean | Flipkart Advantage status |
| description | String | Product description |
| product_rating | String | Product rating |
| overall_rating | String | Overall product rating |
| brand | String | Product brand |
| product_specifications | Array of Objects | Product specifications |

## 🧪 API Testing

You can test the API endpoints using:

- Postman
- Thunder Client
- Insomnia

Make sure the backend server and MongoDB connection are running before sending requests.

## 🔮 Future Enhancements

- User authentication and authorization.
- Shopping cart management.
- Order management.
- Wishlist functionality.
- Product reviews and ratings.
- Advanced product recommendations.
- API response optimization.
- Centralized error-handling middleware.

## 👨‍💻 Author

Developed as an e-commerce backend project using Node.js, Express.js, and MongoDB.

---

**If you find this project useful, consider giving the repository a ⭐ on GitHub.**
