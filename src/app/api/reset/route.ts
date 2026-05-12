import { NextResponse } from "next/server";
import { resetState, getRedirectState } from "@/lib/kv";

export async function POST() {
  await resetState();
  const newState = await getRedirectState();
  return NextResponse.json(newState);
}
