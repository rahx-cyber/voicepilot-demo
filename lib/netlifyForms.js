"use client";

/**
 * Netlify Forms helper (Netlify Next.js Runtime v5).
 *
 * Netlify detects the "contact" and "request-demo" forms from
 * `public/forms.html` at build time (they show up under Netlify → Forms →
 * Active forms). The visible React forms submit via a POST to the site
 * root using `application/x-www-form-urlencoded` data that includes the
 * `form-name` field — the pattern required by the Next.js Runtime v5.
 *
 * IMPORTANT: We must NOT JSON.stringify() the body. Netlify expects
 * URL-encoded POST data (form-name=contact&field=value...).
 *
 * The returned promise only resolves when the netlify request actually
 * succeeds (response.ok === true), so callers can gate the success UI on it.
 */

/**
 * Submit form data to Netlify Forms via URL-encoded POST.
 * @param {string} formName - the exact `name` of the Netlify form ("contact" | "request-demo")
 * @param {Record<string, string>} data - field name → value mapping
 * @returns {Promise<void>} resolves only if the request succeeds
 */
export async function submitNetlifyForm(formName, data) {
  const body = new URLSearchParams();
  body.append("form-name", formName);
  Object.entries(data).forEach(([key, value]) => {
    body.append(key, value == null ? "" : String(value));
  });

  console.log("[Netlify Form] submitting:", formName);
  console.log("[Netlify Form] fields:", [...body.keys()]);

  const res = await fetch("/", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
  });

  console.log("[Netlify Form] status:", res.status, res.statusText);

  if (!res.ok) {
    throw new Error(`Form submission failed: ${res.status}`);
  }
}
