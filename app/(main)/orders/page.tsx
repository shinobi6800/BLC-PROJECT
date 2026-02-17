import Link from "next/link"
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const mockOrders = [
  {
    id: "ORD-1001",
    status: "delivered",
    amount_paid: 450,
    delivery_fee: 20,
    location: "East Legon, Accra",
    date_bought: "2026-01-10",
    expected_delivery: "2026-01-13",
  },
  {
    id: "ORD-1002",
    status: "in_progress",
    amount_paid: 300,
    delivery_fee: 15,
    location: "Tema",
    date_bought: "2026-01-14",
    expected_delivery: "2026-01-18",
  },
  {
    id: "ORD-1003",
    status: "failed",
    amount_paid: 600,
    delivery_fee: 25,
    location: "Kumasi",
    date_bought: "2026-01-05",
    expected_delivery: "2026-01-09",
  },
    {
    id: "ORD-1004",
    status: "failed",
    amount_paid: 600,
    delivery_fee: 25,
    location: "Kumasi",
    date_bought: "2026-01-05",
    expected_delivery: "2026-01-09",
  }
]

function getStatusMeta(status: string) {
  if (status === "delivered")
    return { label: "Delivered", dot: "bg-green-500", variant: "default" as const }

  if (status === "failed")
    return { label: "Failed / Refund", dot: "bg-red-500", variant: "destructive" as const }

  return { label: "In Progress", dot: "bg-yellow-500", variant: "secondary" as const }
}

export default function OrdersPage() {
  return (
    <div className="container mx-auto px-4 py-6">
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle className="text-xl">Customer Orders</CardTitle>
        </CardHeader>

        <CardContent>

          {/* ================= DESKTOP TABLE ================= */}
          <div className="hidden md:block rounded-xl border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Status</TableHead>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead />
                </TableRow>
              </TableHeader>

              <TableBody>
                {mockOrders.map((order) => {
                  const meta = getStatusMeta(order.status)

                  return (
                    <TableRow key={order.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className={`h-2.5 w-2.5 rounded-full ${meta.dot}`} />
                          <Badge variant={meta.variant}>{meta.label}</Badge>
                        </div>
                      </TableCell>

                      <TableCell className="font-mono text-xs">
                        {order.id}
                      </TableCell>

                      <TableCell>GHS {order.amount_paid}</TableCell>
                      <TableCell>{order.location}</TableCell>
                      <TableCell>{order.date_bought}</TableCell>

                      <TableCell className="text-right">
                        <Button size="sm" variant="secondary" asChild>
                          <Link href={`/orders/${order.id}`}>View</Link>
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>

          {/* ================= MOBILE CARDS ================= */}
          <div className="md:hidden space-y-4">
            {mockOrders.map((order) => {
              const meta = getStatusMeta(order.status)

              return (
                <div
                  key={order.id}
                  className="rounded-xl border p-4 space-y-3 shadow-sm"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-xs">{order.id}</span>

                    <div className="flex items-center gap-2">
                      <span className={`h-2.5 w-2.5 rounded-full ${meta.dot}`} />
                      <Badge variant={meta.variant}>{meta.label}</Badge>
                    </div>
                  </div>

                  <div className="text-sm space-y-1 text-muted-foreground">
                    <p><span className="font-medium text-foreground">Amount:</span> GHS {order.amount_paid}</p>
                    <p><span className="font-medium text-foreground">Delivery:</span> GHS {order.delivery_fee}</p>
                    <p><span className="font-medium text-foreground">Location:</span> {order.location}</p>
                    <p><span className="font-medium text-foreground">Bought:</span> {order.date_bought}</p>
                    <p><span className="font-medium text-foreground">Expected:</span> {order.expected_delivery}</p>
                  </div>

                  <Button size="sm" className="w-full" asChild>
                    <Link href={`/orders/${order.id}`}>View Order</Link>
                  </Button>
                </div>
              )
            })}
          </div>

        </CardContent>
      </Card>
    </div>
  )
}
