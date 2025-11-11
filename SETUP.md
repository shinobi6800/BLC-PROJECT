# 🖤 Black Legacy E-Shop Setup Guide

This guide will help you set up the complete e-commerce platform with Supabase backend.

## Prerequisites

- Node.js 24+ (use `nix-shell -p nodejs_24` if on NixOS)
- Supabase account and project
- Supabase CLI (optional, for local development)

## Step 1: Supabase Setup

### 1.1 Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Note down your project URL and anon key from Settings > API

### 1.2 Set Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_anon_key
```

### 1.3 Run Database Setup Scripts

1. Open the Supabase SQL Editor in your dashboard
2. Run the following scripts in order:

   **a. Schema (`supabase/schema.sql`)**
   - Creates all tables, enums, and indexes
   - Sets up triggers for updated_at fields

   **b. RLS Policies (`supabase/rls.sql`)**
   - Enables Row Level Security
   - Creates admin check function
   - Sets up access policies for all tables

   **c. Storage (`supabase/storage.sql`)**
   - Creates product-images bucket
   - Sets up storage policies for image uploads

   **d. Seed Data (`supabase/seed.sql`)**
   - Creates placeholder UUIDs for users (you'll need to replace these)
   - Inserts categories, colors, products, and stock
   - **Important:** Update the user UUIDs in seed.sql with actual auth user IDs after creating users

### 1.4 Create Admin User

1. Go to Authentication > Users in Supabase dashboard
2. Click "Add user" > "Create new user"
3. Enter admin email (e.g., `admin@blacklegacy.com`)
4. Copy the user ID (UUID)
5. Go to SQL Editor and run:

```sql
UPDATE users
SET is_admin = true
WHERE id = 'paste-user-id-here';
```

### 1.5 Upload Placeholder Image

1. Go to Storage > product-images bucket
2. Upload `public/placeholder.png` to the bucket
3. Make it public by clicking on it and setting it to public

## Step 2: Install Dependencies

```bash
# If on NixOS, enter the shell first
nix-shell -p nodejs_24

# Install dependencies
npm install
```

## Step 3: Run Development Server

```bash
npm run dev
```

## Step 4: Verify Setup

1. Visit `http://localhost:3000`
2. Go to `/auth/signup` and create a test user
3. Go to `/auth/login` and sign in with the admin account (using OTP)
4. Go to `/dashboard` to access the admin panel

## Database Schema Overview

- **users**: Extended Supabase auth users with admin flag
- **products**: Product information
- **categories**: Product categories
- **colors**: Color options with hex codes
- **product_categories**: Many-to-many relationship
- **stock**: Stock levels by product, size, and color
- **cart**: User shopping carts
- **transactions**: Purchase history

## API Routes

All API routes are located in `app/api/`:
- `/api/admin/*` - Admin-only endpoints (products, stock, categories, colors, analytics)
- `/api/products` - Public product listing
- `/api/cart` - User cart management
- `/api/transactions` - Transaction creation and retrieval

## Authentication Flow

1. User enters email
2. System sends OTP via Supabase Auth
3. User enters 6-digit OTP
4. System verifies OTP and creates/updates user profile
5. Admin check is performed via `is_admin` field in users table

## Admin Dashboard Features

- **Analytics**: Revenue, sales, popular products/categories/colors/sizes, price range analysis
- **Management**: CRUD operations for products, stock, categories, and colors
- **Transactions**: View all purchase history

## Security Notes

- All tables use Row Level Security (RLS)
- Admin functions are protected by `requireAdmin()` helper
- Storage bucket policies restrict uploads to admins only
- Public can only view active products and their images

## Troubleshooting

### RLS Errors
- Ensure RLS policies are created correctly
- Check that user is authenticated
- Verify admin status in users table

### Storage Errors
- Confirm bucket exists and policies are set
- Check file size limits (5MB default)
- Verify MIME types are allowed

### OTP Not Sending
- Check Supabase project email settings
- Verify SMTP configuration if using custom email
- Check Supabase logs for errors

## Next Steps

1. Replace placeholder images with actual product images
2. Set up payment integration (Paystack mentioned in transactions)
3. Configure email templates for OTP
4. Set up production environment variables
5. Deploy to Vercel or your preferred hosting

