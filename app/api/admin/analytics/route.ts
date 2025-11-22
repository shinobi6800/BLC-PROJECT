import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { requireAdmin } from "@/lib/supabase/admin"

// Define interfaces for the data shapes
interface MonthTransaction {
  total_price: number;
}

interface CartData {
  user_id: string;
}

interface AllTransaction {
  product_id: string;
  quantity: number;
  products: { name: string }[];
}

interface CartItem {
  product_id: string;
  products: { name: string }[] | null;
}

interface SizeData {
  size: string;
}

interface TransactionColor {
  color_id: string;
  colors: { name: string }[] | null;
}

interface TransactionProduct {
  product_id: string;
  products: {
    product_categories: {
      categories: {
        name: string;
      }[];
    }[];
  }[];
}

interface PriceData {
  unit_price: number;
  quantity: number;
}

interface RecentTransaction {
  id: string;
  user_id: string;
  product_id: string;
  size: string;
  color_id: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  paystack_id: string | null;
  created_at: string;
  products: { name: string } | null;
  users: { email: string } | null;
  colors: { name: string } | null;
}


// GET analytics data
export async function GET() {
  try {
    await requireAdmin()
    const supabase = await createClient()

    // Get current month start
    const now = new Date()
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()

    // Total purchases (this month)
    const { data: monthTransactions, error: transactionsError } = await supabase
      .from("transactions")
      .select("total_price")
      .gte("created_at", monthStart)

    if (transactionsError) throw transactionsError

    const totalPurchases = {
      count: monthTransactions?.length || 0,
      revenue: monthTransactions?.reduce((sum, t: MonthTransaction) => sum + parseFloat(t.total_price.toString()), 0) || 0,
    }

    // Total purchases (all time)
    const { count: allTimeCount } = await supabase.from("transactions").select("*", { count: "exact", head: true })

    // Total cart additions
    const { data: cartData, count: cartCount } = await supabase
      .from("cart")
      .select("user_id", { count: "exact" })

    const uniqueUsers = new Set((cartData as CartData[])?.map((c) => c.user_id) || []).size
    const cartStats = {
      total_items: cartCount || 0,
      unique_users: uniqueUsers,
    }

    // Top products by purchases
    const { data: allTransactions } = await supabase
      .from("transactions")
      .select("product_id, quantity, products(name)")

    const productPurchaseMap = new Map<string, { id: string; name: string; count: number; quantity: number }>()
    allTransactions?.forEach((t: AllTransaction) => {
      const productId = t.product_id
      const productName = t.products[0]?.name || "Unknown"
      const existing = productPurchaseMap.get(productId) || { id: productId, name: productName, count: 0, quantity: 0 }
      productPurchaseMap.set(productId, {
        ...existing,
        count: existing.count + 1,
        quantity: existing.quantity + t.quantity,
      })
    })

    const topProductsPurchases = Array.from(productPurchaseMap.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 10)
      .map((p) => ({
        id: p.id,
        name: p.name,
        purchase_count: p.count,
        total_quantity: p.quantity,
      }))

    // Top products by cart additions
    const { data: cartItems } = await supabase.from("cart").select("product_id, products(name)")

    const productCartMap = new Map<string, { id: string; name: string; count: number }>()
    cartItems?.forEach((c: CartItem) => {
      const productId = c.product_id
      const productName = c.products?.[0]?.name || "Unknown"
      const existing = productCartMap.get(productId) || { id: productId, name: productName, count: 0 }
      productCartMap.set(productId, { ...existing, count: existing.count + 1 })
    })

    const topProductsCart = Array.from(productCartMap.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 10)
      .map((p) => ({
        id: p.id,
        name: p.name,
        cart_count: p.count,
      }))

    // Most demanded sizes
    const { data: sizeData } = await supabase.from("transactions").select("size")
    const sizeMap = new Map<string, number>()
    sizeData?.forEach((t: SizeData) => {
      sizeMap.set(t.size, (sizeMap.get(t.size) || 0) + 1)
    })
    const topSizes = Array.from(sizeMap.entries())
      .map(([size, count]) => ({ size, count }))
      .sort((a, b) => b.count - a.count)

    // Most demanded colors
    const { data: transactionColors } = await supabase
      .from("transactions")
      .select("color_id, colors(name)")

    const colorMap = new Map<string, { name: string; count: number }>()
    transactionColors?.forEach((t: TransactionColor) => {
      const colorId = t.color_id
      const colorName = t.colors?.[0]?.name || "Unknown"
      colorMap.set(colorId, { name: colorName, count: (colorMap.get(colorId)?.count || 0) + 1 })
    })
    const topColors = Array.from(colorMap.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 10)
      .map((c) => ({ name: c.name, count: c.count }))

    // Most demanded categories
    const { data: transactionProducts } = await supabase
      .from("transactions")
      .select("product_id, products!inner(product_categories(categories(name)))")

    const categoryMap = new Map<string, number>()
    transactionProducts?.forEach((tp: TransactionProduct) => {
      tp.products.forEach(p => {
        p.product_categories.forEach(pc => {
          pc.categories.forEach(cat => {
            if (cat.name) {
              categoryMap.set(cat.name, (categoryMap.get(cat.name) || 0) + 1)
            }
          })
        })
      })
    })
    const topCategories = Array.from(categoryMap.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)

    // Price range analysis
    const { data: priceData } = await supabase.from("transactions").select("unit_price, quantity")

    const priceRangeMap = new Map<string, { count: number; total_quantity: number }>()
    priceData?.forEach((t: PriceData) => {
      const price = parseFloat(t.unit_price.toString())
      let range = "Over $200"
      if (price < 50) range = "Under $50"
      else if (price < 100) range = "$50-$100"
      else if (price < 200) range = "$100-$200"

      const existing = priceRangeMap.get(range) || { count: 0, total_quantity: 0 }
      priceRangeMap.set(range, {
        count: existing.count + 1,
        total_quantity: existing.total_quantity + t.quantity,
      })
    })
        const priceRanges = Array.from(priceRangeMap.entries()).map(([price_range, data]) => ({
          price_range,
          ...data,
        }))
    
        // Recent transactions
        const { data: recentTransactionsData } = await supabase
          .from("transactions")
          .select(
            "*, products(name), users(email), colors(name)"
          )
          .order("created_at", { ascending: false })
          .limit(20)
    
        const recentTransactions =
          (recentTransactionsData as RecentTransaction[])?.map((t) => ({
            ...t,
            product_name: t.products?.name,
            email: t.users?.email,
            color_name: t.colors?.name,
          })) || []
    
        return NextResponse.json({
          totalPurchases: {
        ...totalPurchases,
        allTimeCount: allTimeCount || 0,
      },
      cartStats,
      topProductsPurchases,
      topProductsCart,
      topSizes,
      topColors,
      topCategories,
      priceRanges,
      recentTransactions,
    })
  } catch (error) {
    if (error instanceof Error && error.message === "Admin access required") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    console.error("GET analytics error:", error)
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 })
  }
}
