export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://voicepilot.example.com/sitemap.xml",
  };
}
