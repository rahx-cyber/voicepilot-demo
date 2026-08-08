export default function sitemap() {
  const base = "https://voicepilot.example.com";
  const routes = [
    "",
    "/solutions",
    "/pricing",
    "/faq",
    "/demo",
    "/request-demo",
    "/contact",
    "/privacy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
