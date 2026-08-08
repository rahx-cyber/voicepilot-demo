"use client";

import Vapi from "@vapi-ai/web";

let vapiInstance = null;

/**
 * Returns a singleton Vapi Web SDK client, initialized with the public key
 * from the environment. Call this only in client components (it touches
 * window / mic APIs).
 *
 * Required env vars (set in Netlify → Site settings → Environment variables):
 *   NEXT_PUBLIC_VAPI_PUBLIC_KEY   - your Vapi public API key
 *   NEXT_PUBLIC_VAPI_ASSISTANT_ID - the assistant ID for this demo
 */
export function getVapiClient() {
  if (typeof window === "undefined") return null;

  const publicKey = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY;
  if (!publicKey) {
    console.warn(
      "[VoicePilot] NEXT_PUBLIC_VAPI_PUBLIC_KEY is not set. The live demo button will not work until it is configured."
    );
    return null;
  }

  if (!vapiInstance) {
    vapiInstance = new Vapi(publicKey);
  }
  return vapiInstance;
}

export function getAssistantId() {
  return process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID || null;
}
