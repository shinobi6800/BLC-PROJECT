import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/supabase/admin";

export async function GET() {
  const result = await isAdmin();
  return NextResponse.json({ isAdmin: result });
}
