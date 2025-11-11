# 🖤 BLACK LEGAL E-SHOP

> *A dark, elegant, and modern e-commerce experience for gothic fashion lovers.*

---

## 🕸️ Overview

**Black Legacy** is a full-stack e-commerce web application built for a client who sells **gothic-style clothing** — from hoodies and shirts to hats, pants, and accessories.  
It delivers a sleek, modern shopping experience for customers and a powerful dashboard for administrators.

---

## 🛠️ Tech Stack

| Layer | Technologies Used |
|:------|:------------------|
| **Frontend** | [Next.js](https://nextjs.org/) + [TypeScript](https://www.typescriptlang.org/) + [Tailwind CSS](https://tailwindcss.com/) + [Shadcn/UI](https://ui.shadcn.com/) |
| **Backend** | [Supabase](https://supabase.com/) (PostgreSQL + Auth + Storage) |
| **Admin Dashboard** | Built with Shadcn components and chart libraries for analytics |
| **Deployment** | Vercel / Supabase Hosting |

---

## 🕶️ Key Features

### 🛍️ Storefront
- Browse gothic-inspired products (hoodies, shirts, hats, pants, etc.)
- Dynamic **size** and **color filtering**
- Clean and responsive UI with Tailwind CSS
- Smooth product detail and cart pages

### ⚙️ Admin Dashboard
- Built with **Shadcn UI** for a professional dark aesthetic
- **Data analytics** (sales insights, user trends, stock levels)
- Add, edit, and remove products
- Manage product images, colors, sizes, and pricing

### 🔒 Authentication
- User login & registration powered by **Supabase Auth**
- Admin-only access to management features

### 📦 Inventory Management
- Track stock by **size** and **color**
- Automatic updates on purchases
- Variant-based product structure

---

## 📊 Analytics & Insights
Admins can view:
- Daily / weekly sales trends
- Top-selling gothic collections
- Low-stock alerts
- User activity overview

---

## 🖤 Design Philosophy
> *Dark. Minimal. Bold.*

Black Legacy embraces the aesthetic of gothic culture — deep blacks, smooth gradients, and timeless design with clean typography.  
The interface blends the elegance of the gothic theme with modern e-commerce usability.Inspired by vogue.

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/yourusername/black-legacy-eshop.git
cd black-legacy-eshop

database model

-- Users
- id: SERIAL PRIMARY KEY
- email: VARCHAR(255) UNIQUE NOT NULL
- password_hash: VARCHAR(255) NOT NULL
- region: VARCHAR(100)
- town: VARCHAR(100)
- created_at: TIMESTAMP DEFAULT NOW()

-- Products
- id: SERIAL PRIMARY KEY
- name: VARCHAR(255) NOT NULL
- images: TEXT[]
- price: DECIMAL(10,2) NOT NULL
- description: TEXT
- is_active: BOOLEAN DEFAULT true
- created_at: TIMESTAMP DEFAULT NOW()
- updated_at: TIMESTAMP DEFAULT NOW()

-- Stock
- product_id: INTEGER FK → Products(id)
- size: size_enum
- color: VARCHAR(100)
- quantity: INTEGER NOT NULL DEFAULT 0
- PRIMARY KEY (product_id, size)

-- Categories
- id: SERIAL PRIMARY KEY
- name: VARCHAR(100) UNIQUE NOT NULL

-- ProductCategories
- product_id: INTEGER FK → Products(id)
- category_id: INTEGER FK → Categories(id)
- PRIMARY KEY (product_id, category_id)

-- Cart
- id: SERIAL PRIMARY KEY
- user_id: INTEGER FK → Users(id)
- product_id: INTEGER FK → Products(id)
- size: size_enum NOT NULL
- quantity: INTEGER NOT NULL CHECK (quantity > 0)
- created_at: TIMESTAMP DEFAULT NOW()
- UNIQUE (user_id, product_id, size)

-- Transactions
- id: SERIAL PRIMARY KEY`
- user_id: INTEGER FK → Users(id)
- product_id: INTEGER FK → Products(id)
- size: size_enum NOT NULL
- quantity: INTEGER NOT NULL
- color: VARCHAR(100)
- paystack_id: VARCHAR(100)
- unit_price: DECIMAL(10,2) NOT NULL
- total_price: DECIMAL(10,2) NOT NULL
- created_at: TIMESTAMP DEFAULT NOW()



TODO:
  - Add username
  - Add colors tables with hex color and color name like with categories