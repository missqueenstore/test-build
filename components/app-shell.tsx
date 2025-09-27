"use client"

import { Sidebar } from "./sidebar"
import { Topbar } from "./topbar"
import type React from "react"

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh grid grid-cols-1 lg:grid-cols-[240px_1fr]">
      <aside className="hidden lg:block border-r bg-background">
        <Sidebar />
      </aside>
      <div className="flex flex-col">
        <Topbar />
        <div className="flex-1">{children}</div>
      </div>
    </div>
  )
}
