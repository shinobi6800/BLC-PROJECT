"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface CartItemProps {
  id: string;
  title: string;
  image: string;
  price: number;
  quantity: number;
}

export default function CartItem({ id, title, image, price, quantity }: CartItemProps) {
  const subtotal = (price * quantity).toFixed(2);

  return (
    <Link href={`/cart/${id}`} className="block">
      <div className="flex justify-between p-3 rounded-xl border bg-card">
        <div className="flex gap-4">
          <div className="relative w-24 aspect-[4/5] rounded-md overflow-hidden bg-muted">
            <Image src={image} alt={title} fill className="object-cover" />
          </div>

          <div className="flex flex-col justify-between">
            <div className="flex flex-col gap-1">
              <h3 className="font-bold text-sm">{title}</h3>
              <p className="text-sm text-muted-foreground">Color: Blue</p>
              <p className="text-sm text-muted-foreground">Size: M</p>
            </div>

            <div className="flex items-center self-start border rounded-md overflow-hidden">
              <Button size="icon" className="h-8 w-8 rounded-none" disabled>
                <Minus />
              </Button>
              <Input
                type="number"
                value={quantity}
                readOnly
                className="w-12 h-8 text-center text-sm text-muted-foreground rounded-none"
              />
              <Button size="icon" className="h-8 w-8 rounded-none" disabled>
                <Plus />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between items-end">
          <p className="text-sm text-muted-foreground">Subtotal: ${subtotal}</p>
          <p className="font-bold text-lg">${price.toFixed(2)}</p>
        </div>
      </div>
    </Link>
  );
}
