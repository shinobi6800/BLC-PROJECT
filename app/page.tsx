import ProductCard from "@/components/ProductCard";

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
    <main>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 p-4 container mx-auto p-4">
        {products.map((p, idx) => (
          <ProductCard key={idx} {...p} />
        ))}
      </div>
    </main>
  )
}
