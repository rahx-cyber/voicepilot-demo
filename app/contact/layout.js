export const metadata = {
  title: "Contact Us",
  description: "Get in touch with the VoicePilot team — email, phone, or send us a message.",
};

export default function ContactLayout({ children }) {
  return (
    <>
      {children}
      {/* Netlify Forms detects forms at build time by scanning static HTML.
          This hidden static form ensures the "contact" form is registered
          even though the visible form is client-rendered. */}
      <form
        name="contact"
        method="POST"
        data-netlify="true"
        netlify-honeypot="bot-field"
        hidden
      >
        <input type="hidden" name="form-name" value="contact" />
        <input type="hidden" name="name" />
        <input type="hidden" name="email" />
        <input type="hidden" name="message" />
        <p>
          <label>
            Don&rsquo;t fill this out: <input name="bot-field" />
          </label>
        </p>
      </form>
    </>
  );
}
