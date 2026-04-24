-- FabricateX PostgreSQL Schema

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'customer',
  joined DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS materials (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price_per_kg NUMERIC(10,2) NOT NULL,
  density NUMERIC(6,3),
  tensile VARCHAR(50),
  hardness VARCHAR(50),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id VARCHAR(20) PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  material VARCHAR(100),
  process VARCHAR(100),
  finish VARCHAR(100),
  size VARCHAR(100),
  complexity VARCHAR(50),
  quantity INTEGER DEFAULT 1,
  material_cost NUMERIC(12,2),
  process_cost NUMERIC(12,2),
  labor_cost NUMERIC(12,2),
  finish_cost NUMERIC(12,2),
  total_cost NUMERIC(12,2),
  delivery_days INTEGER,
  file_name VARCHAR(255),
  status VARCHAR(50) DEFAULT 'Order Received',
  date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Seed default admin
INSERT INTO users (name, email, password, role)
VALUES ('Admin User', 'admin@fabricatex.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin')
ON CONFLICT (email) DO NOTHING;

-- Seed materials
INSERT INTO materials (name, price_per_kg, density, tensile, hardness) VALUES
  ('Stainless Steel', 8.50, 7.9, '515 MPa', 'HRB 80'),
  ('Aluminum', 3.20, 2.7, '310 MPa', 'HB 95'),
  ('Mild Steel', 1.80, 7.85, '400 MPa', 'HB 120'),
  ('Brass', 6.50, 8.5, '340 MPa', 'HB 100'),
  ('Plastic (ABS)', 2.10, 1.05, '40 MPa', 'HRR 105')
ON CONFLICT DO NOTHING;
