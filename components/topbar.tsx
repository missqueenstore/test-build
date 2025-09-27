"use client"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Bell } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { useEffect, useRef } from "react"

export function Topbar() {
  const searchRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase()
      if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey && tag !== "input" && tag !== "textarea") {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <header className="sticky top-0 z-10 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="h-14 px-4 flex items-center justify-between gap-3">
        <form
          role="search"
          aria-label="Global search"
          className="flex-1 md:flex-none"
          onSubmit={(e) => e.preventDefault()}
        >
          <Input
            ref={searchRef}
            className="w-full md:max-w-md"
            placeholder="Search products, orders, suppliers..."
            aria-label="Global search"
          />
        </form>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" aria-label="Notifications">
            <Bell className="h-4 w-4" />
          </Button>
          {/* Theme toggle */}
          <ThemeToggle />
          <div
            className="h-8 w-8 rounded-full bg-primary text-primary-foreground grid place-items-center text-sm font-medium"
            aria-label="User avatar"
          >
            U
          </div>
        </div>
      </div>
    </header>
  )
}
