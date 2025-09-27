"use client"

import { KpiCard } from "@/components/kpi-card"
import { WeeklyMovementsChart } from "@/components/charts/weekly-movements-chart"
import { StockDistributionChart } from "@/components/charts/stock-distribution-chart"
import { kpis, weeklyMovements, stockDistribution } from "@/lib/demo-data"
import { GlobalAlerts } from "@/components/global-alerts"

export default function DashboardPage() {
  return (
    <section className="space-y-4">
      <GlobalAlerts />
      <h1 className="text-xl font-semibold text-balance">Dashboard</h1>
      <p className="text-sm text-muted-foreground">
        Welcome to InventoPro. Use the sidebar to navigate. KPIs and charts will appear here next.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KpiCard label="On-hand Units" value={kpis.onHandUnits} delta="+3.1% WoW" deltaType="up" />
        <KpiCard label="Open Purchase Orders" value={kpis.openPOs} delta="-1 this week" deltaType="up" />
        <KpiCard label="Low-stock SKUs" value={kpis.lowStockSkus} delta="+2 this week" deltaType="down" />
        <KpiCard label="Fulfillment Rate" value={kpis.fulfillmentRate} delta="+0.6%" deltaType="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <WeeklyMovementsChart data={weeklyMovements} />
        </div>
        <div>
          <StockDistributionChart data={stockDistribution} />
        </div>
      </div>
    </section>
  )
}
