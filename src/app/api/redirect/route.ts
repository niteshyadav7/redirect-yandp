import { NextResponse } from "next/server";
import { getRedirectState, updateNextIndex } from "@/lib/kv";

export async function GET() {
  const { productUrls, nextIndex } = await getRedirectState();
  
  if (productUrls.length === 0) {
    return NextResponse.json({ error: "No URLs configured" }, { status: 400 });
  }

  const redirectUrl = productUrls[nextIndex];
  const followingIndex = (nextIndex + 1) % productUrls.length;

  await updateNextIndex(followingIndex);

  return NextResponse.redirect(redirectUrl);
}
