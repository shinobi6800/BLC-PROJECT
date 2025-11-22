import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/supabase/admin";

interface Product {
  id: string;
  name: string;
  price: number;
  is_active: boolean;
  category_names: string[] | null;
  created_at: string;
  description: string;
  images: string[];
}

interface PostBody {
  name: string;
  description?: string;
  price: number;
  images?: string[];
  categoryIds?: string[];
}

// GET all products
export async function GET() {
  try {
    await requireAdmin();
    const supabase = await createClient();

    const { data: products, error: productsError } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (productsError) throw productsError;

    // Get categories for each product
    const productsWithCategories = await Promise.all(
      (products || []).map(async (product: Product) => {
        const { data: categories } = await supabase
          .from("product_categories")
          .select("category_id, categories(name)")
          .eq("product_id", product.id);

        return {
          ...product,
          category_ids: categories?.map((c: { category_id: string }) => c.category_id) || [],
          category_names:
            categories
              ?.map((c: { categories: { name: string } | { name: string }[] | null }) => {
                const cat = c.categories
                return Array.isArray(cat) ? cat[0]?.name : (cat as { name: string } | null)?.name
              })
              .filter(Boolean) || [],
        };
      }),
    );

    return NextResponse.json(productsWithCategories);
  } catch (error) {
    if (error instanceof Error && error.message === "Admin access required") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error("GET products error:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 },
    );
  }
}

// POST create product
export async function POST(request: NextRequest) {
  try {
    await requireAdmin();
    const supabase = await createClient();

    const body: PostBody = await request.json();
    const { name, description, price, images, categoryIds } = body;

    if (!name || !price) {
      return NextResponse.json(
        { error: "Name and price are required" },
        { status: 400 },
      );
    }

    // Create product
    const { data: product, error: productError } = await supabase
      .from("products")
      .insert([
        {
          name,
          description: description || "",
          price: parseFloat(price.toString()),
          images: images || [],
        },
      ])
      .select()
      .single();

    if (productError) throw productError;

    // Add categories if provided
    if (categoryIds && categoryIds.length > 0 && product) {
      const categoryInserts = categoryIds.map((categoryId: string) => ({
        product_id: product.id,
        category_id: categoryId,
      }));

      const { error: categoryError } = await supabase
        .from("product_categories")
        .insert(categoryInserts);

      if (categoryError) throw categoryError;
    }

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === "Admin access required") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    console.error("POST product error:", error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 },
    );
  }
}