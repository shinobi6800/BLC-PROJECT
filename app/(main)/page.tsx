import ProductCard from "@/components/ProductCard";
import SidebarFilters from "@/components/SidebarFilters";

export default function Home() {
  const products = [
    { id: "1", title: "Hoodie", price: 49.99, image: "/images/hoodie.jpg" },
    { id: "1", title: "Hoodie", price: 49.99, image: "/images/hoodie.jpg" },
    { id: "1", title: "Hoodie", price: 49.99, image: "/images/hoodie.jpg" },
    { id: "1", title: "Hoodie", price: 49.99, image: "/images/hoodie.jpg" },
    { id: "1", title: "Hoodie", price: 49.99, image: "/images/hoodie.jpg" },
    { id: "1", title: "Hoodie", price: 49.99, image: "/images/hoodie.jpg" },
    { id: "2", title: "Sneakers", price: 89.99, image: "/images/sneakers.jpg" },
    { id: "2", title: "Sneakers", price: 89.99, image: "/images/sneakers.jpg" },
    { id: "2", title: "Sneakers", price: 89.99, image: "/images/sneakers.jpg" },
    { id: "2", title: "Sneakers", price: 89.99, image: "/images/sneakers.jpg" },
    { id: "2", title: "Sneakers", price: 89.99, image: "/images/sneakers.jpg" },
    { id: "2", title: "Sneakers", price: 89.99, image: "/images/sneakers.jpg" },
    { id: "1", title: "Hoodie", price: 49.99, image: "/images/hoodie.jpg" },
    { id: "2", title: "Sneakers", price: 89.99, image: "/images/sneakers.jpg" },
  ];

  return (
    <main className="container mx-auto flex gap-4 mt-4">
      <SidebarFilters />
      <section className="flex-1">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 container mx-auto">
          {products.map((p, idx) => (
            <ProductCard key={idx} {...p} />
          ))}
        </div>
      </section>
    </main>
  )
}
