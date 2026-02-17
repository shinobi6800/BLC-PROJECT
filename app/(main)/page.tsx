"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import SidebarFilters from "@/components/SidebarFilters";

interface Product {
  id: string;
  name: string;
  price: number;
  images: string[];
  category_names?: string[];
}

function Products() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const pageSize = 12;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/products");
        if (response.ok) {
          const data = await response.json();
          setProducts(data || []);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter products based on search params
  const filteredProducts = products.filter((product) => {
    const search = searchParams.get("search");
    const category = searchParams.get("category");
    const priceMin = Number(searchParams.get("price_min"));
    const priceMax = Number(searchParams.get("price_max"));

    if (search && !product.name.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }

    if (category) {
      const categories = category.split(",");
      const productCategories = product.category_names || [];
      if (!categories.some((cat) => productCategories.includes(cat))) {
        return false;
      }
    }

    if (priceMin && product.price < priceMin) {
      return false;
    }

    if (priceMax && product.price > priceMax) {
      return false;
    }

    return true;
  });

  const total = filteredProducts.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const pageClamped = Math.min(Math.max(1, page), totalPages);
  const start = (pageClamped - 1) * pageSize;
  const end = start + pageSize;
  const paged = filteredProducts.slice(start, end);

  return (
    <section className="flex-1 ">
      {loading ? (
        <div className="text-center py-12">Loading products...</div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          No products found
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 container mx-auto">
          {paged.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              title={product.name}
              price={parseFloat(product.price.toString())}
              image={
                product.images && product.images.length > 0
                  ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/product-images/${product.images[0]}`
                  : "/placeholder.png"
              }
            />
          ))}
        </div>
      )}
      {!loading && totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-6">
          <button
            className="px-3 py-2 border rounded disabled:opacity-50"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={pageClamped === 1}
          >
            Prev
          </button>
          <span className="text-sm">
            Page {pageClamped} of {totalPages}
          </span>
          <button
            className="px-3 py-2 border rounded disabled:opacity-50"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={pageClamped === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
}

export default function Home() {
  return (
    <main className="container mx-auto flex gap-4 p-4 mt-10">
      <Suspense fallback={<div>Loading filters...</div>}>
        <SidebarFilters  />
      </Suspense>
      <Suspense fallback={<div>Loading products...</div>}>
        <Products />
      </Suspense>
    </main>
  );
}
