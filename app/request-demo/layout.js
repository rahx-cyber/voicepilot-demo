export const metadata = {
  title: "Request a Personalized Demo",
  description:
    "Tell us about your business and see exactly how VoicePilot would answer your calls, qualify leads, and book appointments.",
};

export default function RequestDemoLayout({ children }) {
  return (
    <>
      {children}
      {/* Netlify Forms detects forms at build time by scanning static HTML.
          This hidden static form ensures the "request-demo" form is
          registered even though the visible form is client-rendered. */}
      <form
        name="request-demo"
        method="POST"
        data-netlify="true"
        netlify-honeypot="bot-field"
        hidden
      >
        <input type="hidden" name="form-name" value="request-demo" />
        <input type="hidden" name="name" />
        <input type="hidden" name="businessName" />
        <input type="hidden" name="businessWebsite" />
        <input type="hidden" name="email" />
        <input type="hidden" name="phone" />
        <input type="hidden" name="industry" />
        <input type="hidden" name="reception" />
        <input type="hidden" name="volume" />
        <input type="hidden" name="challenge" />
        <p>
          <label>
            Don&rsquo;t fill this out: <input name="bot-field" />
          </label>
        </p>
      </form>
    </>
  );
}
