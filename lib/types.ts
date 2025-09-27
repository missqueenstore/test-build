export type Warehouse = {
  id: string
  name: string
  code: string
  address?: string
}

export type Supplier = {
  id: string
  name: string
  email?: string
  phone?: string
}

export type Product = {
  id: string
  sku: string
  name: string
  category?: string
  unit: string
  cost: number
  price: number
  stockByWarehouse: Record<string, number> // warehouseId -> qty
  reorderPoint?: number
  supplierId?: string
  barcode?: string
  active: boolean
  updatedAt: string
}
