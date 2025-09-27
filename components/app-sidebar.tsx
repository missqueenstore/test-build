"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Package2,
  Warehouse,
  Users2,
  Truck,
  ShoppingCart,
  Boxes,
  History,
  BarChart3,
  Settings,
} from "lucide-react"

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/inventory/products", label: "Products", icon: Package2 },
  { href: "/warehouses", label: "Warehouses", icon: Warehouse },
  { href: "/suppliers", label: "Suppliers", icon: Users2 },
  { href: "/purchase-orders", label: "Purchase Orders", icon: Truck },
  { href: "/sales-orders", label: "Sales Orders", icon: ShoppingCart },
  { href: "/movements", label: "Movements", icon: Boxes },
  { href: "/adjustments", label: "Adjustments", icon: History },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
]

export function AppSidebar({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const pathname = usePathname()

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:shrink-0 lg:border-r lg:border-sidebar-border bg-sidebar text-sidebar-foreground min-h-screen">
        <div className="h-14 border-b border-sidebar-border px-4 flex items-center">
          <Link href="/dashboard" className="font-semibold">
            InventoPro
          </Link>
        </div>
        <nav className="p-2">
          <ul className="space-y-1">
            {nav.map((item) => {
              const Icon = item.icon
              const active = pathname?.startsWith(item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                      active ? "bg-primary/20 text-foreground" : "hover:bg-muted",
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span className="text-pretty">{item.label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>

      {/* Mobile drawer */}
      <aside
        className={cn(
          "fixed z-40 inset-y-0 left-0 w-72 bg-sidebar text-sidebar-foreground border-r border-sidebar-border p-2 transition-transform lg:hidden",
          open ? "translate-x-0" : "-translate-x-full",
        )}
        aria-hidden={!open}
        aria-label="Navigation"
      >
        <div className="h-14 border-b border-sidebar-border px-4 flex items-center justify-between">
          <Link href="/dashboard" className="font-semibold" onClick={onClose}>
            InventoPro
          </Link>
          <button
            onClick={onClose}
            className="h-8 w-8 inline-flex items-center justify-center rounded-md hover:bg-white/10"
            aria-label="Close navigation"
          >
            ×
          </button>
        </div>
        <nav className="pt-2">
          <ul className="space-y-1">
            {nav.map((item) => {
              const Icon = item.icon
              const active = pathname?.startsWith(item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                      active ? "bg-primary/20 text-foreground" : "hover:bg-muted",
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span className="text-pretty">{item.label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>
    </>
  )
}
