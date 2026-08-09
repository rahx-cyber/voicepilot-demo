"use client";

/**
 * Netlify Forms helper (Netlify Next.js Runtime v5).
 *
 * Netlify detects the "contact" and "request-demo" forms from
 * `public/__forms.html` at build time (they appear under Netlify → Forms →
 * Active forms). The visible React forms submit via a URL-encoded POST to
 * `/__forms.html` — a dedicated STATIC HTML file, NOT a Next.js application
 * route. This ensures Netlify Forms intercepts the POST instead of the
 * Next.js runtime handling it.
 *
 * IMPORTANT: We must NOT send JSON. Netlify expects
 * `application/x-www-form-urlencoded` POST data like
 * `form-name=contact&name=...&email=...`.
 *
 * The returned promise only resolves when the request actually succeeds
 * (response.ok === true), so callers can gate the success UI on it.
 */

/**
 * Submit a form element to Netlify Forms via a URL-encoded POST.
 * The form must contain an `<input type="hidden" name="form-name"
 * value="<formName>" />`.
 *
 * @param {HTMLFormElement} formEl - the form element (fields are read from it)
 * @param {string} formName - the exact `name` of the Netlify form ("contact" | "request-demo")
 * @returns {Promise<void>} resolves only if the request succeeds
 */
export async function submitNetlifyForm(formEl, formName) {
  // new FormData(formEl) already captures the hidden <input name="form-name">
  // field inside the form, so we do NOT append a second one here. Netlify
  // requires exactly ONE form-name value.
  const formData = new FormData(formEl);

  if (formName === "contact") {
    console.log("Submitting contact form to Netlify");
  } else {
    console.log("Submitting request-demo form to Netlify");
  }
  console.log("Form data:", Object.fromEntries(formData.entries()));

  // Post to the dedicated static Netlify Forms endpoint. This path is NOT a
  // Next.js route, so the POST is intercepted by Netlify Forms rather than
  // being handled by the Next.js runtime (which would render the homepage).
  const res = await fetch("/__forms.html", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams(formData).toString(),
  });

  console.log(`Netlify response status: ${res.status} ${res.statusText}`);

  if (!res.ok) {
    throw new Error(`Netlify form submission failed: ${res.status}`);
  }
}
