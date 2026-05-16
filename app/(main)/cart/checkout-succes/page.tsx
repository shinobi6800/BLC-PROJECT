"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Loader2, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const reference = searchParams.get("reference");

  const [status, setStatus] = useState<"loading" | "success" | "failed">(
    "loading"
  );
  const [orderId, setOrderId] = useState<string | null>(null);

  useEffect(() => {
    if (!reference) {
      setStatus("failed");
      return;
    }

    fetch(`/api/paystack/verify?reference=${reference}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setOrderId(data.order_id);
          setStatus("success");
        } else {
          setStatus("failed");
        }
      })
      .catch(() => setStatus("failed"));
  }, [reference]);

  if (status === "loading") {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <Loader2 className="animate-spin h-10 w-10" />
        <p className="text-muted-foreground">
          Verifying your payment...
        </p>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4 text-center">
        <CheckCircle className="h-16 w-16 text-green-500" />
        <h1 className="text-2xl font-bold">Payment Successful!</h1>
        <p className="text-muted-foreground">
          Your order has been placed.
        </p>

        <div className="flex gap-3 mt-4">
          <Button
            onClick={() => router.push(`/orders/${orderId}`)}
          >
            View Order
          </Button>
          <Button
            variant="outline"
            onClick={() => router.push("/")}
          >
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-[60vh] gap-4 text-center">
      <XCircle className="h-16 w-16 text-red-500" />
      <h1 className="text-2xl font-bold">Payment Failed</h1>
      <p className="text-muted-foreground">
        Something went wrong with your payment.
      </p>
      <Button onClick={() => router.push("/cart")}>
        Back to Cart
      </Button>
    </div>
  );
}