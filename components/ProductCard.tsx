"use client";

import { useState, useEffect } from "react";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Heart, HeartMinus } from "lucide-react";

interface ProductCardProps {
  id: string;
  title: string;
  image: string;
  price: number;
}

export default function ProductCard({ id, title, price, image }: ProductCardProps) {
  const [isInCart, setIsInCart] = useState(false);

  useEffect(() => {
    const checkCartStatus = async () => {
      const dummyCart = ["2", "5"];
      const inCart = dummyCart.includes(String(id));
      setIsInCart(inCart);
    };

    checkCartStatus();
  }, [id]);

  const handleToggleIsInCart = async () => {
    try {
      if (isInCart) {
        setIsInCart(false);
      } else {
        setIsInCart(true);
      }
    } catch (error) {
      console.error("Cart toggle failed:", error);
    }
  };

  return (
    <div className="relative flex flex-col gap-2">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-muted">
        <Link href={`/products/${id}`}>
          <Image src={image} alt={title} fill className="object-cover" />
        </Link>
        <Button
          size="icon"
          onClick={handleToggleIsInCart}
          variant="secondary"
          className={`absolute top-2 right-2 p-6 rounded-full transition-colors ${
            isInCart
              ? "bg-red-100 text-black hover:bg-red-500 hover:text-white"
              : "bg-background hover:bg-primary hover:text-primary-foreground"
          }`}
        >
          {isInCart ? <HeartMinus className="w-4 h-4" /> : <Heart className="w-4 h-4" />}
        </Button>
      </div>

      <Link href={`/products/${id}`}>
        <div className="flex flex-col">
          <h3 className="text-sm truncate">{title}</h3>
          <p className="text-lg font-bold">${price}</p>
        </div>
      </Link>
    </div>
  );
}
