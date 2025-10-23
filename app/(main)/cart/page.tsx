"use client";

import { Button } from "@/components/ui/button";
import CartItem from "@/components/CartItem";

export default function CartPage() {
  const cartItems = [
    { id: "1", title: "Drip Hoodie", image: "/placeholder.svg", price: 59.99, quantity: 2 },
    { id: "2", title: "Drip Cap", image: "/placeholder.svg", price: 19.99, quantity: 1 },
    { id: "3", title: "Drip Pants", image: "/placeholder.svg", price: 39.99, quantity: 3 },
  ];

  const total = cartItems
    .reduce((sum, item) => sum + item.price * item.quantity, 0)
    .toFixed(2);

  const handleCheckout = () => {
    console.log("Proceeding to checkout with:", cartItems);
  };

  return (
    <main className="container mx-auto p-4 pb-24">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-center text-muted-foreground">
          <p>Your cart is empty</p>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left: Cart items */}
          <div className="flex-1 flex flex-col gap-4">
            {cartItems.map((item) => (
              <CartItem key={item.id} {...item} />
            ))}
          </div>

          {/* Right: Sidebar (desktop only) */}
          <aside className="hidden lg:block w-full max-w-sm">
            <div className="sticky top-24 border rounded-xl p-6 shadow-sm bg-background">
              <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
              <div className="flex items-center justify-between mb-2">
                <p className="text-muted-foreground">Items ({cartItems.length})</p>
                <p>${total}</p>
              </div>
              <div className="border-t my-4"></div>
              <div className="flex items-center justify-between mb-4">
                <p className="font-semibold text-lg">Total</p>
                <p className="text-xl font-bold">${total}</p>
              </div>
              <Button size="lg" className="w-full py-6 text-base" onClick={handleCheckout}>
                Checkout
              </Button>
            </div>
          </aside>
        </div>
      )}

      {/* Mobile total bar */}
      {cartItems.length > 0 && (
        <div className="lg:hidden fixed bottom-0 left-0 w-full bg-background border-t shadow-lg p-4 flex items-center justify-between">
          <div>
            <p className="text-muted-foreground text-sm">Total</p>
            <p className="text-xl font-bold">${total}</p>
          </div>
          <Button size="lg" className="px-8 py-6 text-base" onClick={handleCheckout}>
            Checkout
          </Button>
        </div>
      )}
    </main>
  );
}
