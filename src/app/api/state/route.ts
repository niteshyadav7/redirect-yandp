import { NextResponse } from "next/server";
import { getRedirectState } from "@/lib/kv";

export async function GET() {
  const state = await getRedirectState();
  return NextResponse.json(state);
}
