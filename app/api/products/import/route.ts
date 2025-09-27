import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const body = await req.json()
  console.log(" Import rows received:", Array.isArray(body?.rows) ? body.rows.length : 0)
  // TODO: Validate, upsert into DB with Supabase
  return NextResponse.json({ status: "ok" })
}
