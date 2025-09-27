import { NextResponse } from "next/server"

export async function GET() {
  const rows = [
    ["id", "sku", "name", "category", "warehouse", "qty", "reorderPoint", "unitCost"],
    ["1", "SKU-001", "Widget A", "Hardware", "Warehouse A", "120", "80", "4.2"],
    ["2", "SKU-002", "Widget B", "Hardware", "Warehouse A", "60", "75", "6.5"],
  ]
  const csv = rows.map((r) => r.join(",")).join("\n")
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": 'attachment; filename="products.csv"',
    },
  })
}
