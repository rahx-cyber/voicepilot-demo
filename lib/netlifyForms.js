"use client";

/**
 * Netlify Forms helper.
 *
 * Netlify Forms lets you see submissions in the Netlify dashboard
 * (Site → Forms) plus optional email/Slack notifications. It works by
 * detecting any <form> with `data-netlify="true"` at build time, then
 * capturing POSTs to that form's endpoint.
 *
* Because this is a client-rendered form, we (a) include a hidden
 * "control" form with `data-netlify="true"` so Netlify detects the form
 * name at build, and (b) submit via fetch() to the current path with the
 * `form-name` field included.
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
