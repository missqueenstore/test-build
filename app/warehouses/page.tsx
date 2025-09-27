"use client"

import { useMemo, useState } from "react"
import { warehouses as seedWarehouses } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { AddWarehouseDialog, type WarehouseRow } from "@/components/dialogs/add-warehouse-dialog"
import { load, save } from "@/lib/storage"

const KEY = "warehouses"

export default function WarehousesPage() {
  const initial = load<WarehouseRow[]>(KEY, seedWarehouses as unknown as WarehouseRow[])
  const [rows, setRows] = useState<WarehouseRow[]>(initial)
  const [q, setQ] = useState("")

  const filtered = useMemo(() => {
    const term = q.toLowerCase()
    return rows.filter(
      (w) =>
        w.name.toLowerCase().includes(term) ||
        w.code.toLowerCase().includes(term) ||
        (w.address?.toLowerCase().includes(term) ?? false),
    )
  }, [q, rows])

  function handleAdded(row: WarehouseRow) {
    const next = [row, ...rows]
    setRows(next)
    save(KEY, next)
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-balance">Warehouses</h1>
        <AddWarehouseDialog
          onAdded={handleAdded}
          trigger={
            <Button className="bg-primary text-primary-foreground hover:opacity-90">
              <Plus className="h-4 w-4 mr-1" aria-hidden="true" />
              New Warehouse
            </Button>
          }
        />
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm">Locations</CardTitle>
            <div className="w-64">
              <Input placeholder="Search warehouses..." value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-auto rounded-md border">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-2">Code</th>
                  <th className="text-left p-2">Name</th>
                  <th className="text-left p-2">Address</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((w) => (
                  <tr key={w.id} className="border-t">
                    <td className="p-2 font-medium">{w.code}</td>
                    <td className="p-2">{w.name}</td>
                    <td className="p-2">{w.address ?? "-"}</td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td className="p-3 text-muted-foreground" colSpan={3}>
                      No warehouses. Add one to get started.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
