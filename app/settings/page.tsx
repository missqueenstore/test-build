"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { clearAuditLog, getAuditLog } from "@/lib/audit-log"
import { useEffect, useState } from "react"

export default function SettingsPage() {
  const [log, setLog] = useState(() => getAuditLog())

  useEffect(() => {
    setLog(getAuditLog())
  }, [])

  function clearLog() {
    clearAuditLog()
    setLog([])
  }

  return (
    <section className="space-y-4">
      <h1 className="text-xl font-semibold text-balance">Settings</h1>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Appearance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm text-muted-foreground">
            Theme can be toggled from the top bar. Additional preferences will be added here.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Audit Log</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button variant="outline" onClick={clearLog}>
            Clear Audit Log
          </Button>
          <div className="overflow-auto rounded-md border">
            <table className="w-full text-sm">
              <thead className="bg-muted">
                <tr>
                  <th className="text-left p-2">When</th>
                  <th className="text-left p-2">Action</th>
                  <th className="text-left p-2">Actor</th>
                  <th className="text-left p-2">Meta</th>
                </tr>
              </thead>
              <tbody>
                {log.map((e) => (
                  <tr key={e.id} className="border-t">
                    <td className="p-2">{new Date(e.ts).toLocaleString()}</td>
                    <td className="p-2">{e.action}</td>
                    <td className="p-2">{e.actor}</td>
                    <td className="p-2">
                      <pre className="text-xs whitespace-pre-wrap">{JSON.stringify(e.meta ?? {}, null, 0)}</pre>
                    </td>
                  </tr>
                ))}
                {log.length === 0 && (
                  <tr>
                    <td className="p-3 text-muted-foreground" colSpan={4}>
                      No audit entries yet.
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
