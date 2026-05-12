import { kv } from "@vercel/kv";

const DEFAULT_PRODUCTS = [
  "https://www.apple.com/iphone-15-pro/",
  "https://www.sony.com/electronics/headphones/wh-1000xm5",
  "https://www.nike.com/t/air-jordan-1-low-mens-shoes-060S6H",
  "https://www.adobe.com/creativecloud.html",
  "https://www.tesla.com/model3"
];

// Local state for development when KV is not connected
let localNextIndex = 0;

// Helper to check if KV is actually configured
const isKvConfigured = !!(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);

export async function getRedirectState() {
  // If KV is not configured, use local memory state (Development Mode)
  if (!isKvConfigured) {
    return { productUrls: DEFAULT_PRODUCTS, nextIndex: localNextIndex };
  }

  try {
    const productUrls = await kv.get<string[]>("product_urls") || DEFAULT_PRODUCTS;
    const nextIndex = await kv.get<number>("next_index") || 0;
    
    return { productUrls, nextIndex };
  } catch (error) {
    console.warn("KV Error:", error);
    return { productUrls: DEFAULT_PRODUCTS, nextIndex: 0 };
  }
}

export async function updateNextIndex(newIndex: number) {
  if (!isKvConfigured) {
    localNextIndex = newIndex;
    return;
  }

  try {
    await kv.set("next_index", newIndex);
  } catch (error) {
    console.warn("Failed to update KV:", error);
  }
}

export async function resetState() {
  if (!isKvConfigured) {
    localNextIndex = 0;
    return;
  }

  try {
    await kv.set("next_index", 0);
  } catch (error) {
    console.warn("Failed to reset KV:", error);
  }
}

