"use client"

import { useState } from "react"
import type { Product } from "@/lib/types"
import { products as seedProducts } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { ProductsTable } from "@/components/products-table"
import { GlobalAlerts } from "@/components/global-alerts"
import { AddProductDialog } from "@/components/dialogs/add-product-dialog"
import { load, save } from "@/lib/storage"

const KEY = "products"

export default function ProductsPage() {
  const initial = load<Product[]>(KEY, seedProducts)
  const [rows, setRows] = useState<Product[]>(initial)

  function handleImport(imported: Product[]) {
    const map = new Map<string, Product>(rows.map((p) => [p.id, p]))
    for (const p of imported) map.set(p.id, p)
    const next = Array.from(map.values())
    setRows(next)
    save(KEY, next)
  }

  function handleAdded(row: any) {
    const next = [row as Product, ...rows]
    setRows(next)
    save(KEY, next)
  }

  return (
    <section className="space-y-4">
      <GlobalAlerts />
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-balance">Products</h1>
        <AddProductDialog
          onAdded={handleAdded}
          trigger={
            <Button className="bg-primary text-primary-foreground hover:opacity-90">
              <Plus className="h-4 w-4 mr-1" aria-hidden="true" />
              New Product
            </Button>
          }
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Catalog</CardTitle>
        </CardHeader>
        <CardContent>
          <ProductsTable rows={rows} onImport={handleImport} />
        </CardContent>
      </Card>
    </section>
  )
}
