# Food Delivery App - CRUD API Documentation

## API Endpoints

### FOODS CRUD

#### 1. GET All Foods
```
GET /api/foods
Response: [{ id, name, price, category, description }, ...]
```

#### 2. GET Single Food
```
GET /api/foods/[id]
Response: { id, name, price, category, description, created_at }
```

#### 3. CREATE Food
```
POST /api/foods
Body: { name, price, category, description }
Response: { id, name, price, category, description, created_at }
Example:
{
  "name": "Masala Dosa",
  "price": 250,
  "category": "Veg",
  "description": "Spicy dosa with sambar"
}
```

#### 4. UPDATE Food
```
PUT /api/foods/[id]
Body: { name, price, category, description }
Response: { id, name, price, category, description, created_at }
Example:
{
  "name": "Masala Dosa",
  "price": 280,
  "category": "Veg",
  "description": "Extra spicy dosa with sambar and chutney"
}
```

#### 5. DELETE Food
```
DELETE /api/foods/[id]
Response: { message: "Food deleted successfully", data: {...} }
```

---

### USERS CRUD

#### 1. GET All Users
```
GET /api/users
Response: [{ id, name, email, phone, address }, ...]
```

#### 2. GET Single User
```
GET /api/users/[id]
Response: { id, name, email, phone, address, created_at }
```

#### 3. CREATE User
```
POST /api/users
Body: { name, email, phone, address }
Response: { id, name, email, phone, address, created_at }
Example:
{
  "name": "Alice",
  "email": "alice@example.com",
  "phone": "9876543210",
  "address": "123 Main St"
}
```

#### 4. UPDATE User
```
PUT /api/users/[id]
Body: { name, email, phone, address }
Response: { id, name, email, phone, address, created_at }
```

#### 5. DELETE User
```
DELETE /api/users/[id]
Response: { message: "User deleted successfully", data: {...} }
```

---

### ORDERS CRUD

#### 1. GET All Orders
```
GET /api/orders
Response: [{ id, user_id, total_price, status, created_at }, ...]
```

#### 2. GET Single Order
```
GET /api/orders/[id]
Response: { id, user_id, total_price, status, created_at }
```

#### 3. CREATE Order
```
POST /api/orders
Body: { user_id, total_price, status }
Response: { id, user_id, total_price, status, created_at }
Example:
{
  "user_id": 1,
  "total_price": 550,
  "status": "pending"
}
```

#### 4. UPDATE Order
```
PUT /api/orders/[id]
Body: { total_price, status }
Response: { id, user_id, total_price, status, created_at }
Example:
{
  "total_price": 550,
  "status": "completed"
}
```

#### 5. DELETE Order
```
DELETE /api/orders/[id]
Response: { message: "Order deleted successfully", data: {...} }
```

---

### CART ITEMS CRUD

#### 1. GET All Cart Items
```
GET /api/cart
Response: [{ id, user_id, food_id, quantity }, ...]
```

#### 2. GET Single Cart Item
```
GET /api/cart/[id]
Response: { id, user_id, food_id, quantity, created_at }
```

#### 3. ADD Item to Cart
```
POST /api/cart
Body: { user_id, food_id, quantity }
Response: { id, user_id, food_id, quantity, created_at }
Example:
{
  "user_id": 1,
  "food_id": 2,
  "quantity": 2
}
```

#### 4. UPDATE Cart Item Quantity
```
PUT /api/cart/[id]
Body: { quantity }
Response: { id, user_id, food_id, quantity, created_at }
Example:
{
  "quantity": 3
}
```

#### 5. REMOVE Item from Cart
```
DELETE /api/cart/[id]
Response: { message: "Cart item removed successfully", data: {...} }
```

---

## Testing CRUD Operations with cURL

### CREATE Food
```bash
curl -X POST http://localhost:3000/api/foods \
  -H "Content-Type: application/json" \
  -d '{"name":"Samosa","price":50,"category":"Veg","description":"Crispy samosa"}'
```

### READ All Foods
```bash
curl http://localhost:3000/api/foods
```

### READ Single Food
```bash
curl http://localhost:3000/api/foods/1
```

### UPDATE Food
```bash
curl -X PUT http://localhost:3000/api/foods/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Samosa","price":60,"category":"Veg","description":"Crispy hot samosa"}'
```

### DELETE Food
```bash
curl -X DELETE http://localhost:3000/api/foods/1
```

---

## File Structure

```
app/
├── api/
│   ├── foods/
│   │   ├── route.ts         (GET all, POST)
│   │   └── [id]/route.ts    (GET, PUT, DELETE)
│   ├── users/
│   │   ├── route.ts         (GET all, POST)
│   │   └── [id]/route.ts    (GET, PUT, DELETE)
│   ├── orders/
│   │   ├── route.ts         (GET all, POST)
│   │   └── [id]/route.ts    (GET, PUT, DELETE)
│   └── cart/
│       ├── route.ts         (GET all, POST)
│       └── [id]/route.ts    (GET, PUT, DELETE)
```

---

## Status Codes

- `200` - OK (GET, PUT)
- `201` - Created (POST)
- `400` - Bad Request (missing fields)
- `404` - Not Found (resource doesn't exist)
- `500` - Internal Server Error (database error)
