"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TopSkusChart } from "@/components/charts/top-skus-chart"
import { OrderStatusChart } from "@/components/charts/order-status-chart"
import { movements } from "@/lib/mock-orders"
import { purchaseOrders, salesOrders } from "@/lib/mock-orders"

const top = Object.values(
  movements.reduce<Record<string, number>>((acc, m) => {
    acc[m.sku] = (acc[m.sku] ?? 0) + Math.abs(m.qty)
    return acc
  }, {}),
)
  .map((qty, i) => ({ sku: `SKU-${i + 1}`, qty }))
  .slice(0, 8)

const statusData = (() => {
  const all = [...purchaseOrders, ...salesOrders]
  const map = new Map<string, number>()
  all.forEach((o) => map.set(o.status, (map.get(o.status) ?? 0) + 1))
  return Array.from(map.entries()).map(([status, count]) => ({ status, count }))
})()

export default function ReportsPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-xl font-semibold text-balance">Reports</h1>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <TopSkusChart data={top} />
            <OrderStatusChart data={statusData} />
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
