const siteUrl = "https://www.enrilotechnologies.com";

export default function sitemap() {
  const routes = ["", "/privacy", "/terms-of-service"];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "yearly",
    priority: route === "" ? 1 : 0.3,
  }));
}
