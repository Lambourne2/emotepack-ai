// app/api/waitlist/route.ts
// POST /api/waitlist — add email to Supabase waitlist table

import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(req: Request) {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    console.error("[waitlist] Missing Supabase env vars");
    return NextResponse.json({ error: "server config" }, { status: 500 });
  }

  const supa = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  try {
    const { email } = await req.json();
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return NextResponse.json({ error: "invalid email" }, { status: 400 });
    }
    const { error } = await supa
      .from("waitlist")
      .upsert({ email: email.toLowerCase(), source: "landing" }, { onConflict: "email" });
    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    console.error("[waitlist]", e);
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
