"use client"

import { useEffect, useMemo, useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table"
import { Loader2, RefreshCcw } from "lucide-react"

type OrderRow = {
  id: string
  status: "delivered" | "in_progress" | "failed_refund" | string
  created_at: string | null
  expected_delivery_date: string | null

  // user info snapshot (from orders)
  user_id: string | null
  username: string | null
  email?: string | null
  phone?: string | null

  // delivery info
  location: string | null
  region: string | null

  // money
  amount_paid: number | null
  delivery_fee: number | null
  reference?: string | null
  paystack_id?: string | null

  // product info
  product_id: string | null
  product_name?: string | null
  quantity?: number | null
}

function fmt(v: any) {
  const s = (v ?? "").toString().trim()
  return s.length ? s : "—"
}

function statusMeta(status: string) {
  const s = (status || "").toLowerCase()
  if (s === "delivered") return { label: "Delivered", dot: "bg-green-500", badge: "default" as const }
  if (s === "failed_refund" || s === "failed" || s.includes("refund"))
    return { label: "Failed / Refund", dot: "bg-red-500", badge: "destructive" as const }
  return { label: "In Progress", dot: "bg-yellow-500", badge: "secondary" as const }
}

export default function OrdersManager() {
  const [loading, setLoading] = useState(true)
  const [orders, setOrders] = useState<OrderRow[]>([])
  const [q, setQ] = useState("")

  async function fetchOrders() {
    setLoading(true)
    try {
      const res = await fetch("/api/admin/orders", { cache: "no-store" })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || "Failed to fetch orders")
      setOrders(Array.isArray(data) ? data : [])
    } catch (e) {
      console.error(e)
      setOrders([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase()
    if (!query) return orders
    return orders.filter((o) =>
      [
        o.id,
        o.username,
        o.email,
        o.user_id,
        o.location,
        o.region,
        o.reference,
        o.paystack_id,
        o.product_name,
      ]
        .filter(Boolean)
        .some((x) => String(x).toLowerCase().includes(query))
    )
  }, [q, orders])

  return (
    <Card className="bg-zinc-900 border-zinc-800 border-[1px] border-solid text-white rounded-2xl">
      <CardHeader className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <CardTitle className="text-xl">Orders</CardTitle>
          <Button variant="outline" size="sm" onClick={fetchOrders} className="border-zinc-700 border-[1px] border-solid">
            <RefreshCcw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>

        <Input
          className="bg-zinc-950 border-zinc-800 border-[1px] border-solid"
          placeholder="Search by user, order id, location, reference, product..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </CardHeader>

      <CardContent>
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="animate-spin" />
          </div>
        ) : (
          <>
            {/* DESKTOP TABLE */}
            <div className="hidden lg:block rounded-xl border border-zinc-800 border-solid overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="border-zinc-800 border-[1px] border-solid">
                    <TableHead className="text-zinc-300">Status</TableHead>
                    <TableHead className="text-zinc-300">Order ID</TableHead>
                    <TableHead className="text-zinc-300">User</TableHead>
                    <TableHead className="text-zinc-300">Location</TableHead>
                    <TableHead className="text-zinc-300">Amount</TableHead>
                    <TableHead className="text-zinc-300">Paid Ref</TableHead>
                    <TableHead className="text-zinc-300">Bought</TableHead>
                    <TableHead className="text-zinc-300">Expected</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {filtered.map((o) => {
                    const meta = statusMeta(o.status)
                    return (
                      <TableRow key={o.id} className="border-zinc-800 border-[1px] border-solid">
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className={`h-2.5 w-2.5 rounded-full ${meta.dot}`} />
                            <Badge variant={meta.badge}>{meta.label}</Badge>
                          </div>
                        </TableCell>

                        <TableCell className="font-mono text-xs">{o.id}</TableCell>

                        <TableCell className="max-w-[240px]">
                          <div className="font-medium truncate">{fmt(o.username)}</div>
                          <div className="text-xs text-zinc-400 truncate">{fmt(o.email)}</div>
                          <div className="text-xs text-zinc-400">{fmt(o.phone)}</div>
                        </TableCell>

                        <TableCell className="max-w-[240px]">
                          <div className="truncate">{fmt(o.location)}</div>
                          <div className="text-xs text-zinc-400">{fmt(o.region)}</div>
                        </TableCell>

                        <TableCell>
                          <div>GHS {o.amount_paid ?? 0}</div>
                          <div className="text-xs text-zinc-400">Delivery: GHS {o.delivery_fee ?? 0}</div>
                        </TableCell>

                        <TableCell className="text-xs">
                          <div className="font-mono truncate max-w-[180px]">{fmt(o.reference)}</div>
                          <div className="font-mono text-zinc-400 truncate max-w-[180px]">{fmt(o.paystack_id)}</div>
                        </TableCell>

                        <TableCell className="text-sm text-zinc-300">
                          {o.created_at ? new Date(o.created_at).toLocaleString() : "—"}
                        </TableCell>

                        <TableCell className="text-sm text-zinc-300">
                          {o.expected_delivery_date ? new Date(o.expected_delivery_date).toLocaleDateString() : "—"}
                        </TableCell>
                      </TableRow>
                    )
                  })}

                  {filtered.length === 0 && (
                    <TableRow className="border-zinc-800 border-[1px] border-solid">
                      <TableCell colSpan={8} className="text-center py-10 text-zinc-400">
                        No orders found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>

            {/* MOBILE CARDS */}
            <div className="lg:hidden space-y-4">
              {filtered.map((o) => {
                const meta = statusMeta(o.status)
                return (
                  <div key={o.id} className="rounded-xl border border-zinc-800 border-solid bg-zinc-950 p-4 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="font-mono text-xs break-all">{o.id}</div>
                      <div className="flex items-center gap-2">
                        <span className={`h-2.5 w-2.5 rounded-full ${meta.dot}`} />
                        <Badge variant={meta.badge}>{meta.label}</Badge>
                      </div>
                    </div>

                    <div className="text-sm">
                      <div className="font-medium">{fmt(o.username)}</div>
                      <div className="text-zinc-400 break-all">{fmt(o.email)}</div>
                      <div className="text-zinc-400">{fmt(o.phone)}</div>
                    </div>

                    <div className="text-sm space-y-1">
                      <div><span className="text-zinc-400">Location:</span> {fmt(o.location)}</div>
                      <div><span className="text-zinc-400">Region:</span> {fmt(o.region)}</div>
                      <div><span className="text-zinc-400">Amount:</span> GHS {o.amount_paid ?? 0}</div>
                      <div><span className="text-zinc-400">Delivery:</span> GHS {o.delivery_fee ?? 0}</div>
                      <div className="break-all"><span className="text-zinc-400">Ref:</span> {fmt(o.reference)}</div>
                      <div className="text-zinc-400">
                        Bought: {o.created_at ? new Date(o.created_at).toLocaleString() : "—"}
                      </div>
                      <div className="text-zinc-400">
                        Expected: {o.expected_delivery_date ? new Date(o.expected_delivery_date).toLocaleDateString() : "—"}
                      </div>
                    </div>
                  </div>
                )
              })}

              {filtered.length === 0 && (
                <div className="text-center py-10 text-zinc-400">
                  No orders found.
                </div>
              )}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
