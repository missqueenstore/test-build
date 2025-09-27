import { NextResponse } from "next/server"

const items = [
  {
    id: "1",
    sku: "SKU-001",
    name: "Widget A",
    category: "Hardware",
    warehouse: "Warehouse A",
    qty: 120,
    reorderPoint: 80,
    unitCost: 4.2,
  },
  {
    id: "2",
    sku: "SKU-002",
    name: "Widget B",
    category: "Hardware",
    warehouse: "Warehouse A",
    qty: 60,
    reorderPoint: 75,
    unitCost: 6.5,
  },
  {
    id: "3",
    sku: "SKU-003",
    name: "Tee - Blue L",
    category: "Apparel",
    warehouse: "Warehouse B",
    qty: 40,
    reorderPoint: 40,
    unitCost: 3.1,
  },
  {
    id: "4",
    sku: "SKU-004",
    name: "Cap - Black",
    category: "Accessories",
    warehouse: "Warehouse B",
    qty: 22,
    reorderPoint: 30,
    unitCost: 2.3,
  },
]

export async function GET() {
  return NextResponse.json({ items })
}
