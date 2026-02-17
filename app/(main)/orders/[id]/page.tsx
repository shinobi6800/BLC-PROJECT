import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const mockOrder = {
  id: "ORD-1001",
  status: "delivered",
  amount_paid: 450,
  delivery_fee: 20,
  location: "East Legon, Accra",
  date_bought: "2026-01-10",
  expected_delivery: "2026-01-13",
  items: [
    {
      name: "Band Hoodie",
      quantity: 2,
      size: "L",
      color: "Black",
      price: 200,
    },
    {
      name: "Band Cap",
      quantity: 1,
      size: "One Size",
      color: "Red",
      price: 50,
    },
  ],
}

function getStatusMeta(status: string) {
  if (status === "delivered")
    return {
      label: "Delivered",
      dot: "bg-green-500",
      variant: "default" as const,
    }

  if (status === "failed")
    return {
      label: "Failed / Refund",
      dot: "bg-red-500",
      variant: "destructive" as const,
    }

  return {
    label: "In Progress",
    dot: "bg-yellow-500",
    variant: "secondary" as const,
  }
}

export default function OrderDetailsPage() {
  const meta = getStatusMeta(mockOrder.status)

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold flex items-center gap-3">
            Order Details
            <span className={`h-2.5 w-2.5 rounded-full ${meta.dot}`} />
            <Badge variant={meta.variant}>{meta.label}</Badge>
          </h1>
          <p className="text-sm text-muted-foreground font-mono">
            {mockOrder.id}
          </p>
        </div>

        <Button variant="outline" asChild>
          <Link href="/orders">Back to Orders</Link>
        </Button>
      </div>

      {/* Summary */}
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="text-base">Order Summary</CardTitle>
        </CardHeader>

        <CardContent className="grid gap-4 md:grid-cols-2 text-sm">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">
                Date Bought
              </span>
              <span>{mockOrder.date_bought}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-muted-foreground">
                Expected Delivery
              </span>
              <span>{mockOrder.expected_delivery}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-muted-foreground">
                Location
              </span>
              <span>{mockOrder.location}</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">
                Amount Paid
              </span>
              <span className="font-medium">
                GHS {mockOrder.amount_paid}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-muted-foreground">
                Delivery Fee
              </span>
              <span>GHS {mockOrder.delivery_fee}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Items */}
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="text-base">
            Products in Order
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {mockOrder.items.map((item, index) => (
            <div
              key={index}
              className="rounded-xl border p-4 space-y-2"
            >
              <div className="flex justify-between">
                <span className="font-medium">{item.name}</span>
                <span>GHS {item.price}</span>
              </div>

              <Separator />

              <div className="text-sm text-muted-foreground">
                Quantity: {item.quantity} • Size: {item.size} • Color:{" "}
                {item.color}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
