"use client";

/**
 * Netlify Forms helper (Netlify Next.js Runtime v5 migration).
 *
 * Netlify lets you see submissions in the dashboard (Site → Forms) plus
 * optional email/Slack notifications. With the Next.js Runtime v5, forms
 * must be DEFINED in a static HTML file so the build can register them.
 * That blueprint lives in `public/forms.html` (both "request-demo" and
 * "contact", with matching field `name` attributes).
 *
 * The visible React forms are client-rendered, so they do NOT carry
 * `data-netlify` attributes. Instead this helper submits via fetch() to
 * the current path with the `form-name` field included, which is the
 * required AJAX pattern for Runtime v5.
 */

/**
 * Submit form data to Netlify Forms.
 * @param {HTMLFormElement} formEl - the form element (for the action URL)
 * @param {string} formName - the exact `name` of the Netlify form
 * @param {Record<string, string>} data - field name → value mapping
 * @returns {Promise<void>}
 */
export async function submitNetlifyForm(formEl, formName, data) {
  const payload = new FormData();
  payload.append("form-name", formName);
  Object.entries(data).forEach(([key, value]) => {
    payload.append(key, value == null ? "" : String(value));
  });

  const res = await fetch(formEl.getAttribute("action") || "/", {
    method: "POST",
    headers: { Accept: "application/json" },
    body: payload,
  });

  if (!res.ok) {
    throw new Error(`Form submission failed (${res.status})`);
  }
}
