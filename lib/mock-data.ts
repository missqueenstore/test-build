import type { Product, Warehouse, Supplier } from "./types"

export const warehouses: Warehouse[] = [
  { id: "wh-ny", name: "New York DC", code: "NY-01", address: "123 Madison Ave, NY" },
  { id: "wh-sf", name: "San Francisco DC", code: "SF-01", address: "456 Market St, SF" },
]

export const suppliers: Supplier[] = [
  { id: "sup-1", name: "Acme Supplies", email: "sales@acme.com", phone: "+1-555-111-2222" },
  { id: "sup-2", name: "Northwind Traders", email: "orders@northwind.com", phone: "+1-555-333-4444" },
]

export const products: Product[] = [
  {
    id: "p-1",
    sku: "SKU-0001",
    name: "Thermal Label Roll",
    category: "Packaging",
    unit: "roll",
    cost: 2.5,
    price: 5.0,
    stockByWarehouse: { "wh-ny": 120, "wh-sf": 60 },
    reorderPoint: 50,
    supplierId: "sup-1",
    barcode: "0123456789012",
    active: true,
    updatedAt: new Date().toISOString(),
  },
  {
    id: "p-2",
    sku: "SKU-0002",
    name: "Shipping Box - Small",
    category: "Packaging",
    unit: "box",
    cost: 0.7,
    price: 1.8,
    stockByWarehouse: { "wh-ny": 45, "wh-sf": 20 },
    reorderPoint: 40,
    supplierId: "sup-2",
    barcode: "0234567890123",
    active: true,
    updatedAt: new Date().toISOString(),
  },
  {
    id: "p-3",
    sku: "SKU-0003",
    name: "Bubble Wrap",
    category: "Packaging",
    unit: "roll",
    cost: 3.0,
    price: 6.0,
    stockByWarehouse: { "wh-ny": 25, "wh-sf": 12 },
    reorderPoint: 30,
    supplierId: "sup-1",
    barcode: "0345678901234",
    active: true,
    updatedAt: new Date().toISOString(),
  },
]

// helpers
export function totalOnHand(product: Product) {
  return Object.values(product.stockByWarehouse).reduce((a, b) => a + b, 0)
}

export function lowStock(product: Product) {
  if (product.reorderPoint == null) return false
  return totalOnHand(product) <= product.reorderPoint
}
