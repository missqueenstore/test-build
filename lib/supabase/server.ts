import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"

let serverClient: ReturnType<typeof createServerClient> | null = null

export function getSupabaseServer() {
  if (serverClient) return serverClient
  serverClient = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies },
  )
  return serverClient
}
