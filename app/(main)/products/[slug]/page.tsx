"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const dummyProduct = {
  id: "xyz",
  title: "Drip Hoodie",
  description: "A comfy hoodie that makes you feel like a trendsetter.",
  images: ["/placeholder.svg", "/placeholder.svg", "/placeholder.svg"],
  price: 59.99,
  colors: ["Black", "White", "Red"],
  sizes: ["S", "M", "L", "XL"],
  related: [
    { id: "a", title: "Drip T-shirt", image: "/placeholder.svg", price: 29.99 },
    { id: "b", title: "Drip Cap", image: "/placeholder.svg", price: 19.99 },
    { id: "c", title: "Drip Hoodie", image: "/placeholder.svg", price: 49.99 },
    { id: "d", title: "Drip Pants", image: "/placeholder.svg", price: 39.99 },
  ],
};

export default function ProductPage() {
  const [selectedSize, setSelectedSize] = useState(dummyProduct.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(dummyProduct.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [cartStatus, setCartStatus] = useState<"notInCart" | "isAdding" | "inCart">("notInCart");

  const totalPrice = (dummyProduct.price * quantity).toFixed(2);

  useEffect(() => {
    if (cartStatus === "inCart") {
      console.log(
        `Auto-updating cart with color: ${selectedColor}, size: ${selectedSize}, quantity: ${quantity}`
      );
    }
  }, [selectedColor, selectedSize, quantity, cartStatus]);

  const handleToggleCart = async () => {
    if (cartStatus === "isAdding") return;

    if (cartStatus === "inCart") {
      console.log("Removed from cart:", dummyProduct.id);
      setCartStatus("notInCart");
      return;
    }

    setCartStatus("isAdding");

    try {
      await new Promise((r) => setTimeout(r, 1000));
      console.log("Added to cart:", {
        id: dummyProduct.id,
        color: selectedColor,
        size: selectedSize,
        quantity,
      });
      setCartStatus("inCart");
    } catch (error) {
      console.error("Failed to update cart:", error);
      setCartStatus("notInCart");
    }
  };

  const handleCheckout = () => {
    console.log("Proceeding to checkout with:", dummyProduct.id);
  };

  return (
    <main className="pb-24 container mx-auto p-4">
      {/* Product section */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left: Carousel */}
        <div className="flex-1">
          <div className="aspect-square bg-muted rounded-lg overflow-hidden">
            <Carousel className="h-full">
              <CarouselContent>
                {dummyProduct.images.map((img, idx) => (
                  <CarouselItem key={idx} className="relative">
                    <Image
                      src={img}
                      alt={dummyProduct.title}
                      fill
                      className="object-cover"
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-2" />
              <CarouselNext className="right-2" />
            </Carousel>
          </div>
        </div>

        {/* Right: Product details */}
        <div className="flex-1 flex flex-col gap-4">
          <h1 className="text-2xl font-bold">{dummyProduct.title}</h1>
          <p className="text-muted-foreground">{dummyProduct.description}</p>

          <p className="text-xl">
            Price:{" "}
            <span className="text-2xl font-semibold text-primary">
              ${totalPrice}
            </span>
          </p>

          <div>
            <p className="font-semibold mt-2">Quantity</p>
            <Input
              type="number"
              min={1}
              max={100}
              value={quantity}
              onChange={(e) =>
                setQuantity(Math.max(1, Number(e.target.value)))
              }
              className="w-20 border rounded-md p-2"
            />
          </div>

          <div>
            <p className="font-semibold">Color</p>
            <div className="flex gap-2 flex-wrap">
              {dummyProduct.colors.map((c) => (
                <Button
                  key={c}
                  variant={c === selectedColor ? "default" : "outline"}
                  onClick={() => setSelectedColor(c)}
                >
                  {c}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-semibold">Size</p>
            <div className="flex gap-2 flex-wrap">
              {dummyProduct.sizes.map((s) => (
                <Button
                  key={s}
                  variant={s === selectedSize ? "default" : "outline"}
                  onClick={() => setSelectedSize(s)}
                >
                  {s}
                </Button>
              ))}
            </div>
          </div>

          {/* Desktop-only buttons */}
          <div className="hidden lg:flex gap-3 mt-6">
            <Button
              variant="outline"
              onClick={handleToggleCart}
              disabled={cartStatus === "isAdding"}
              className={`py-3 px-6 border-2 ${
                cartStatus === "inCart"
                  ? "text-red-600 bg-red-50 border-red-600 hover:text-red-600 hover:bg-red-50"
                  : "border-primary"
              }`}
            >
              {cartStatus === "isAdding"
                ? "Updating..."
                : cartStatus === "inCart"
                ? "Remove from Cart"
                : "Add to Cart"}
            </Button>

            <Button variant="default" className="py-3 px-6" onClick={handleCheckout}>
              Checkout
            </Button>
          </div>
        </div>
      </div>

      {/* Related products */}
      <div className="mt-12">
        <h2 className="text-xl font-semibold mb-4">Related Products</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {dummyProduct.related.map((p, idx) => (
            <ProductCard key={idx} {...p} />
          ))}
        </div>
      </div>

      {/* Mobile floating buttons */}
      <div className="lg:hidden fixed bottom-0 left-0 w-full flex gap-2 p-2 bg-background border-t-2">
        <Button
          variant="outline"
          onClick={handleToggleCart}
          disabled={cartStatus === "isAdding"}
          className={`flex-grow py-6 border-2 ${
            cartStatus === "inCart"
              ? "text-red-600 bg-red-50 border-red-600 hover:text-red-600 hover:bg-red-50"
              : "border-primary"
          }`}
        >
          {cartStatus === "isAdding"
            ? "Updating..."
            : cartStatus === "inCart"
            ? "Remove from Cart"
            : "Add to Cart"}
        </Button>

        <Button variant="default" className="py-6 px-8" onClick={handleCheckout}>
          Checkout
        </Button>
      </div>
    </main>
  );
}
