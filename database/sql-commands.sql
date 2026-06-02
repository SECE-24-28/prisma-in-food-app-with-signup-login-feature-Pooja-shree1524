-- Create users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  address TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create foods table
CREATE TABLE foods (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  category VARCHAR(100) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create orders table
CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  total_price DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create cart_items table
CREATE TABLE cart_items (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  food_id INTEGER NOT NULL REFERENCES foods(id) ON DELETE CASCADE,
  quantity INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert food data
INSERT INTO foods (name, price, category, description) VALUES
  ('Pizza', 100, 'Veg', 'Delicious cheese pizza'),
  ('Dosa', 200, 'Veg', 'Crispy south Indian dosa'),
  ('Biryani', 300, 'Non-Veg', 'Fragrant rice and meat dish'),
  ('Chicken Pasta', 150, 'Non-Veg', 'Creamy pasta with chicken'),
  ('Shahi Paneer', 500, 'Veg', 'Rich paneer in creamy sauce');

-- Query all foods
SELECT * FROM foods;

-- Query all users
SELECT * FROM users;

-- Query all orders
SELECT * FROM orders;

-- Query all cart items
SELECT * FROM cart_items;

-- Get foods by category
SELECT * FROM foods WHERE category = 'Veg';
SELECT * FROM foods WHERE category = 'Non-Veg';

-- Search foods by name
SELECT * FROM foods WHERE name ILIKE '%pizza%';
SELECT * FROM foods WHERE name ILIKE '%dosa%';

-- Get foods sorted by price (ascending)
SELECT * FROM foods ORDER BY price ASC;

-- Get foods sorted by price (descending)
SELECT * FROM foods ORDER BY price DESC;

-- Get foods sorted by name
SELECT * FROM foods ORDER BY name ASC;

-- Get user cart items with food details
SELECT ci.id, ci.user_id, f.name, f.price, ci.quantity, (f.price * ci.quantity) AS total
FROM cart_items ci
JOIN foods f ON ci.food_id = f.id
WHERE ci.user_id = 1;

-- Get order details with items
SELECT o.id, o.user_id, o.total_price, o.status, o.created_at
FROM orders o
WHERE o.user_id = 1;

-- Insert sample user
INSERT INTO users (name, email, phone, address) VALUES
  ('John Doe', 'john@example.com', '9876543210', '123 Main St, City');

-- Insert sample order
INSERT INTO orders (user_id, total_price, status) VALUES
  (1, 450, 'pending');

-- Insert sample cart item
INSERT INTO cart_items (user_id, food_id, quantity) VALUES
  (1, 1, 2),
  (1, 3, 1);

-- Delete a food item
DELETE FROM foods WHERE id = 1;

-- Update food price
UPDATE foods SET price = 120 WHERE name = 'Pizza';

-- Update order status
UPDATE orders SET status = 'completed' WHERE id = 1;
