"use client"

import type React from "react"

import { useState } from "react"
import { AppSidebar } from "./app-sidebar"
import { Topbar } from "./topbar"

export function LayoutShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" aria-hidden="true" onClick={() => setOpen(false)} />
      )}

      <div className="flex">
        {/* Sidebar: visible on lg+, slide-in on mobile */}
        <AppSidebar open={open} onClose={() => setOpen(false)} />
        <div className="flex-1 min-w-0">
          <Topbar onMenu={() => setOpen((v) => !v)} />
          <main className="p-4 md:p-6">{children}</main>
        </div>
      </div>
    </div>
  )
}
