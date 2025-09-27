"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { OrdersTable } from "@/components/orders-table"
import { salesOrders } from "@/lib/mock-orders"

export default function SalesOrdersPage() {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-balance">Sales Orders</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">All Sales Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <OrdersTable rows={salesOrders} kind="sales" />
        </CardContent>
      </Card>
    </section>
  )
}
